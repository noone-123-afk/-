#!/usr/bin/env python3
"""
فحص ملفات الترجمة (AR / EN) قبل الإطلاق مع:
- الحفاظ على جميع الفحوصات الأساسية: المفاتيح المفقودة/الزائدة، القيم الفارغة،
  تطابق المتغيرات، وكشف خلط الضمائر/اللغة.
- دعم قائمة استثناءات للكلمات التقنية الإنجليزية المسموحة داخل العربي (--allowlist).
- تقليل الإنذارات الكاذبة في فحص صيغ الخطاب العربية وتجاهل المتغيرات عند فحص الضمائر.
- تصدير تقرير JSON اختياري (--report) لدمجه في CI/CD.
- فصل واضح بين الأخطاء (Errors تمنع الإطلاق) والتحذيرات (Warnings للمراجعة البشرية).
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Any

PLACEHOLDER_RE = re.compile(r"(\{\{?\s*[\w.-]+\s*\}\}?|%[sdif]|%\(\w+\)s|\$\{\s*[\w.-]+\s*\})")

EN_PRONOUNS_RE = re.compile(
    r"\b(i|me|my|mine|myself|you|your|yours|yourself|yourselves|"
    r"we|us|our|ours|ourselves|they|them|their|theirs|themselves|"
    r"he|him|his|himself|she|her|hers|herself|it|its|itself)\b",
    re.IGNORECASE,
)

AR_CHARS_RE = re.compile(r"[\u0600-\u06FF]")

# أنماط دقيقة لتقليل الإنذارات الكاذبة في الخطاب العربي
AR_DIRECT_SINGULAR_RE = re.compile(r"(?:^|\s)[وف]?(أنت|أنتَ|أنتِ)(?=\s|$|[.,!؟،:؛\"'«»()\[\]])")
AR_DIRECT_PLURAL_RE = re.compile(r"(?:^|\s)[وف]?(أنتم|أنتن|أنتما)(?=\s|$|[.,!؟،:؛\"'«»()\[\]])")
AR_SUFFIX_WORD_SINGULAR_RE = re.compile(
    r"(?:^|\s)([\u0621-\u065F]{2,}(?:كَ|كِ|ك))(?=\s|$|[.,!؟،:؛\"'«»()\[\]])"
)
AR_SUFFIX_WORD_PLURAL_RE = re.compile(
    r"(?:^|\s)([\u0621-\u065F]{2,}(?:كم|كن|كما))(?=\s|$|[.,!؟،:؛\"'«»()\[\]])"
)

# كلمات عربية طبيعية تنتهي بحرف ك/كم/كن وليست ضمائر خطاب لتقليل الإنذارات الكاذبة
AR_NON_PRONOUN_WORDS = {
  "هناك",
  "ذلك",
  "تلك",
  "كذلك",
  "بذلك",
  "لذلك",
  "هنالك",
  "أولئك",
  "ملك",
  "فلك",
  "سلك",
  "شك",
  "فك",
  "حك",
  "صك",
  "تارك",
  "مبارك",
  "مشترك",
  "متحرك",
  "محرك",
  "مسلك",
  "مملك",
  "بكم",
  "حكم",
  "محكم",
  "تحكم",
  "متحكم",
  "رقم",
  "سكم",
  "يمكن",
  "لكن",
  "ولكن",
  "ممكن",
  "سكن",
  "مسكن",
  "تمكن",
  "يتمكن",
  "ركن",
  "تكن",
  "يكن",
  "نكن",
  "ساكن",
  "أماكن",
  "كما",
  "ربما",
  "إنما",
  "حينما",
  "كلما",
  "بينما",
  "عندما",
  "لما",
  "عما",
  "بما",
  "فيما",
  "كثيرا",
}

AR_FEMININE_MARKERS = (
  "عزيزتي",
  "أنتِ",
  "لستِ",
  "وحدكِ",
  "نفسكِ",
  "جسدكِ",
  "جسمكِ",
  "كرامتكِ",
  "حقّكِ",
  "تعرّضكِ",
  "بلدكِ",
  "صحتكِ",
  "راحتكِ",
  "وقتكِ",
  "مستقبلكِ",
  "لكِ",
  "معكِ",
  "عنكِ",
  "تذكّري",
  "اختاري",
  "جرّبي",
  "اكتبي",
  "احتفظي",
  "تواصلي",
  "استعيني",
)

AR_MASCULINE_MARKERS = (
  "عزيزي",
  "أنتَ",
  "لستَ",
  "وحدكَ",
  "نفسكَ",
  "جسدكَ",
  "جسمكَ",
  "كرامتكَ",
  "حقّكَ",
  "تعرّضكَ",
  "بلدكَ",
  "صحتكَ",
  "راحتكَ",
  "وقتكَ",
  "مستقبلكَ",
  "لكَ",
  "معكَ",
  "عنكَ",
  "أقرانكَ",
  "طولكَ",
  "صوتكَ",
  "بنيتكَ",
  "تكوينكَ",
  "قيمتكَ",
)

DEFAULT_ALLOWLIST = {"api", "otp", "id", "url", "email", "ui", "pdf", "csv", "json", "svg", "html", "rtl", "ltr", "usd"}


@dataclass
class Issue:
    severity: str  # "error" | "warning"
    code: str
    key: str
    message: str


def flatten_dict(data: dict[str, Any], prefix: str = "") -> dict[str, str]:
    flat: dict[str, str] = {}
    for key, value in data.items():
        full_key = f"{prefix}.{key}" if prefix else str(key)
        if isinstance(value, dict):
            flat.update(flatten_dict(value, full_key))
        elif isinstance(value, list):
            for idx, item in enumerate(value):
                item_key = f"{full_key}[{idx}]"
                if isinstance(item, dict):
                    flat.update(flatten_dict(item, item_key))
                elif item is None:
                    flat[item_key] = ""
                else:
                    flat[item_key] = str(item)
        elif value is None:
            flat[full_key] = ""
        else:
            flat[full_key] = str(value)
    return flat


def normalize_placeholder(token: str) -> str:
    return re.sub(r"\s+", "", token)


def extract_placeholders(text: str) -> set[str]:
    return {normalize_placeholder(m.group(0)) for m in PLACEHOLDER_RE.finditer(text)}


def strip_placeholders(text: str) -> str:
    return PLACEHOLDER_RE.sub(" ", text)


def has_unbalanced_braces(text: str) -> bool:
    depth = 0
    for ch in text:
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth < 0:
                return True
    return depth != 0


def _strip_diacritics_for_lookup(word: str) -> str:
    return re.sub(r"[\u064B-\u065F\u0670]", "", word)


def _is_non_pronoun_word(word: str) -> bool:
    bare = _strip_diacritics_for_lookup(word)
    if bare in AR_NON_PRONOUN_WORDS:
        return True
    # تجاهل بادئات العطف والجر الشائعة مثل (وحكم، وذلك، فكما، وكذلك)
    if len(bare) >= 4 and bare[0] in ("و", "ف", "ب", "ل", "ك") and bare[1:] in AR_NON_PRONOUN_WORDS:
        return True
    return False


def _has_real_suffix_pronoun(text: str, pattern: re.Pattern[str]) -> bool:
    for match in pattern.finditer(text):
        word = match.group(1)
        if _is_non_pronoun_word(word):
            continue
        return True
    return False


def check_pronoun_mixing(key: str, ar_text: str, en_text: str, allowlist: set[str]) -> list[Issue]:
    issues: list[Issue] = []

    ar_clean = strip_placeholders(ar_text)
    en_clean = strip_placeholders(en_text)

    en_matches = [
        m.group(0)
        for m in EN_PRONOUNS_RE.finditer(ar_clean)
        if m.group(0).lower() not in allowlist
    ]
    if en_matches:
        issues.append(
            Issue(
                severity="warning",
                code="AR_TO_EN_PRONOUN",
                key=key,
                message=f"ضمائر/كلمات إنجليزية داخل النص العربي: {', '.join(sorted(set(en_matches)))}",
            )
        )

    if AR_CHARS_RE.search(en_clean):
        issues.append(
            Issue(
                severity="warning",
                code="EN_TO_AR_CHARS",
                key=key,
                message="وجود أحرف عربية داخل النص الإنجليزي",
            )
        )

    has_singular = bool(
        AR_DIRECT_SINGULAR_RE.search(ar_clean)
        or _has_real_suffix_pronoun(ar_clean, AR_SUFFIX_WORD_SINGULAR_RE)
    )
    has_plural = bool(
        AR_DIRECT_PLURAL_RE.search(ar_clean)
        or _has_real_suffix_pronoun(ar_clean, AR_SUFFIX_WORD_PLURAL_RE)
    )
    if has_singular and has_plural:
        issues.append(
            Issue(
                severity="warning",
                code="AR_TONE_MIX",
                key=key,
                message="احتمال خلط بين صيغ المفرد والجمع في الخطاب العربي",
            )
        )

    fem_found = [m for m in AR_FEMININE_MARKERS if m in ar_clean]
    masc_found = [m for m in AR_MASCULINE_MARKERS if m in ar_clean]
    if fem_found and masc_found:
        issues.append(
            Issue(
                severity="warning",
                code="AR_GENDER_MIX",
                key=key,
                message=(
                    f"احتمال خلط بين صيغ التأنيث ({', '.join(sorted(set(fem_found)))}) "
                    f"والتذكير ({', '.join(sorted(set(masc_found)))}) داخل النص العربي"
                ),
            )
        )

    return issues


def load_allowlist(path: Path | None) -> set[str]:
    terms = set(DEFAULT_ALLOWLIST)
    if path is None:
        return terms
    data = json.loads(path.read_text(encoding="utf-8"))
    if isinstance(data, list):
        terms.update(str(item).strip().lower() for item in data if str(item).strip())
        return terms
    if isinstance(data, dict) and isinstance(data.get("allowlist"), list):
        terms.update(
            str(item).strip().lower() for item in data["allowlist"] if str(item).strip()
        )
        return terms
    raise ValueError("يجب أن يكون ملف --allowlist مصفوفة JSON أو كائناً يحتوي الحقل allowlist.")


def main() -> int:
    parser = argparse.ArgumentParser(description="فحص ملفات ترجمة AR و EN قبل الإطلاق")
    parser.add_argument("--ar", required=True, type=Path, help="مسار ملف JSON العربي")
    parser.add_argument("--en", required=True, type=Path, help="مسار ملف JSON الإنجليزي")
    parser.add_argument(
        "--allowlist",
        type=Path,
        help="ملف JSON يحتوي قائمة كلمات إنجليزية مسموحة في AR",
    )
    parser.add_argument("--report", type=Path, help="مسار حفظ تقرير JSON اختياري")
    parser.add_argument(
        "--strict-warnings",
        action="store_true",
        help="اعتبار التحذيرات فشلاً (exit 1)",
    )
    args = parser.parse_args()

    try:
        ar_raw = json.loads(args.ar.read_text(encoding="utf-8"))
        en_raw = json.loads(args.en.read_text(encoding="utf-8"))
        allowlist = load_allowlist(args.allowlist)
    except Exception as exc:
        print(f"❌ خطأ في قراءة الملفات: {exc}", file=sys.stderr)
        return 2

    if not isinstance(ar_raw, dict) or not isinstance(en_raw, dict):
        print("❌ يجب أن يكون الجذر في كلا الملفين كائن JSON.", file=sys.stderr)
        return 2

    ar_map = flatten_dict(ar_raw)
    en_map = flatten_dict(en_raw)

    ar_keys = set(ar_map.keys())
    en_keys = set(en_map.keys())

    issues: list[Issue] = []

    for k in sorted(en_keys - ar_keys):
        issues.append(Issue("error", "MISSING_AR", k, "المفتاح مفقود في AR"))
    for k in sorted(ar_keys - en_keys):
        issues.append(Issue("error", "MISSING_EN", k, "المفتاح مفقود في EN"))

    common_keys = sorted(ar_keys & en_keys)
    for k in common_keys:
        ar_val = ar_map[k].strip()
        en_val = en_map[k].strip()

        if not ar_val:
            issues.append(Issue("error", "EMPTY_AR", k, "قيمة فارغة في AR"))
        if not en_val:
            issues.append(Issue("error", "EMPTY_EN", k, "قيمة فارغة في EN"))

        if ar_val and has_unbalanced_braces(ar_val):
            issues.append(Issue("error", "UNBALANCED_BRACES_AR", k, "أقواس متغيرات غير متوازنة في AR"))
        if en_val and has_unbalanced_braces(en_val):
            issues.append(Issue("error", "UNBALANCED_BRACES_EN", k, "أقواس متغيرات غير متوازنة في EN"))

        ar_ph = extract_placeholders(ar_val)
        en_ph = extract_placeholders(en_val)
        if ar_ph != en_ph:
            issues.append(
                Issue(
                    "error",
                    "PLACEHOLDER_MISMATCH",
                    k,
                    f"عدم تطابق المتغيرات: AR={sorted(ar_ph)} vs EN={sorted(en_ph)}",
                )
            )

        if ar_val and en_val:
            issues.extend(check_pronoun_mixing(k, ar_val, en_val, allowlist))

    errors = [i for i in issues if i.severity == "error"]
    warnings = [i for i in issues if i.severity == "warning"]

    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        payload = {
            "summary": {
                "ar_keys": len(ar_keys),
                "en_keys": len(en_keys),
                "common_keys": len(common_keys),
                "errors": len(errors),
                "warnings": len(warnings),
            },
            "issues": [asdict(i) for i in issues],
        }
        args.report.write_text(
            json.dumps(payload, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )

    print(f"المفاتيح: AR={len(ar_keys)}, EN={len(en_keys)}, المشتركة={len(common_keys)}")
    print(f"الأخطاء (تمنع الإطلاق): {len(errors)} | التحذيرات (للمراجعة البشرية): {len(warnings)}")

    for item in errors:
        print(f"  ❌ [{item.code}] {item.key}: {item.message}")
    for item in warnings:
        print(f"  ⚠️  [{item.code}] {item.key}: {item.message}")

    if errors or (warnings and args.strict_warnings):
        return 1

    print("✅ الفحص ناجح.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
