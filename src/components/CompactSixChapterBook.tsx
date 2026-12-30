import { ChildIllustrationCard } from './ChildIllustrationCard';
import { TeenIllustrationCard } from './TeenIllustrationCard';
import {
  CHILD_CHAPTER_MODULES,
  computeStandaloneBullyingScore,
  getChildModuleByNumber,
  isBullyingModuleEligible,
  STANDALONE_BULLYING_PACKS,
} from '../data/childChapterRegistry';
import {
  CHILD_GUARDIAN_NOTE,
  CHILD_SEVEN_DAY_ROWS,
} from '../data/childEdition';
import {
  getStandaloneBullyingLetters,
  getStandaloneBullyingSafetyCard,
} from '../data/standaloneBullying';
import {
  computeTeenChapterScore,
  TEEN_CHAPTER_MODULES,
} from '../data/teenChapterRegistry';
import {
  computeTeenBodyExerciseScore,
  getTeenBodyBookCopy,
  TEEN_BODY_PRACTICAL_EXERCISES,
} from '../data/teenBodyExercise';
import {
  computeYouthAdultSupplement,
  isYouthOrAdultCohort,
  YOUTH_ADULT_EXERCISES,
} from '../data/youthAdultEdition';
import {
  computeYouthBookReport,
  isYouthCohort,
  selectYouthWisdomHighlights,
  YOUTH_CHAPTER_MODULES,
  YOUTH_CHAPTER_WISDOM,
  YOUTH_REFLECTIVE_PROMPTS,
} from '../data/youthChapterRegistry';
import {
  ADULT_90_DAY_IMPLEMENTATION_INTENTIONS,
  ADULT_EXTENDED_BATTERY_MAP,
  computeAdultOlderBookReport,
  getCohortChapterModules,
  isAdultOrOlderCohort,
} from '../data/adultOlderRegistry';
import { computeExtendedScoring } from '../utils/extendedScoring';
import { EXTENDED_AXES_META } from '../data/extendedBattery';
import { t } from '../data/uiStrings';
import type {
  BilingualText,
  ChapterDefinition,
  Language,
  LikertValue,
  UserDemographics,
} from '../types/platform';
import { SEVEN_DAY_TABLE_ROWS } from '../utils/exportCompactHtml';
import type {
  SixChapterNumber,
  SixChapterPack,
} from '../utils/sixChapterBlueprint';

const BRAND_LOGO_URL =
  '/assets/aistudio/c2f72a4f-8d8a-4dc1-b065-694116b8c717_6a89e507.webp';
const BOOK_COVER_IMG = '/src/assets/images/calm_modern_cover_1798159397337.jpg';

interface CompactSixChapterBookProps {
  lang: Language;
  fullName: string;
  bookPhrase: BilingualText;
  bookStartDate: string;
  chapters: ChapterDefinition[];
  pack: SixChapterPack;
  mode: 'print' | 'preview';
  activePage?: number;
  demographics?: UserDemographics;
  answers?: Record<string, LikertValue>;
}

const AR_ORDINALS: Record<SixChapterNumber, string> = {
  1: 'الفصل الأول',
  2: 'الفصل الثاني',
  3: 'الفصل الثالث',
  4: 'الفصل الرابع',
  5: 'الفصل الخامس',
  6: 'الفصل السادس',
};

const CHILD_COMPACT_MAP: Record<SixChapterNumber, 1 | 2 | 3 | 7 | 12 | 14> = {
  1: 1,
  2: 2,
  3: 3,
  4: 7,
  5: 12,
  6: 14,
};

const SEMANTIC_LEGACY_ID: Record<SixChapterNumber, string> = {
  1: 'personality',
  2: 'childhood',
  3: 'trauma-reflection',
  4: 'attachment',
  5: 'coping',
  6: 'adulthood',
};

export function CompactSixChapterBook({
  lang,
  fullName,
  bookPhrase,
  bookStartDate,
  chapters,
  pack,
  mode,
  activePage,
  demographics,
  answers = {},
}: CompactSixChapterBookProps) {
  const s = t(lang);
  const isChild = demographics?.ageCohort === 'child';
  const isAdolescent = demographics?.ageCohort === 'adolescent';
  const isYouthOrAdult = isYouthOrAdultCohort(demographics?.ageCohort);
  const bullyingAudience = isBullyingModuleEligible(demographics?.ageCohort)
    ? demographics!.ageCohort
    : null;
  const showPage = (n: number) => activePage === undefined || activePage === n;
  const displayName =
    fullName.trim() || (lang === 'ar' ? 'القارئ الكريم' : 'Honored Reader');
  const [top1, top2] = pack.top_two_axes;
  const meta1 = EXTENDED_AXES_META[top1];
  const meta2 = EXTENDED_AXES_META[top2];
  const totalPages = 9;
  const pageClass =
    mode === 'print'
      ? 'print-page'
      : activePage !== undefined
        ? 'overflow-hidden'
        : 'border border-[#e2ddd2] rounded-md overflow-hidden book-sheet';

  const renderChrome = (
    pageNumber: number,
    runningLabel: string,
    children: React.ReactNode,
  ) => (
    <div key={`compact-p-${pageNumber}`} className={pageClass}>
      <div className="relative w-full max-w-full min-w-0 box-border h-full min-h-[680px] flex flex-col justify-between bg-white text-[#222629] p-6 sm:p-9 print:p-4 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
        >
          <img
            src={BRAND_LOGO_URL}
            alt=""
            referrerPolicy="no-referrer"
            className="w-[240px] sm:w-[290px] max-w-[60%] h-auto object-contain opacity-[0.038] print:opacity-[0.035]"
          />
        </div>

        <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[#e2ddd2] pb-3 text-[11px] text-[#5f6769] min-w-0">
          <span className="truncate">{runningLabel}</span>
          <span className="whitespace-nowrap shrink-0">{displayName}</span>
        </div>

        <div className="relative z-10 py-6 print:py-4 flex-1 flex flex-col justify-start space-y-4 min-w-0">
          {children}
        </div>

        <div className="relative z-10 flex items-center justify-between gap-4 border-t border-[#e2ddd2] pt-3 text-[11px] text-[#5f6769] tabular-nums min-w-0">
          <span className="truncate">
            {lang === 'ar'
              ? 'خريطة الذات والنشأة • إطار استكشاف ذاتي'
              : `${s.brand} • Exploratory Self-Map`}
          </span>
          <span className="whitespace-nowrap shrink-0">
            {s.pageOf}{' '}
            <span dir="ltr" className="bidi-ltr">
              {pageNumber}
            </span>{' '}
            {s.ofTotal}{' '}
            <span dir="ltr" className="bidi-ltr">
              {totalPages}
            </span>
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className={mode === 'preview' && activePage === undefined ? 'space-y-6' : 'w-full max-w-full'}
    >
      {/* Page 1: Cover (#1f3a3d teal gradient + #b88b4a matte gold border frame) */}
      {showPage(1) && (
      <div className={pageClass}>
        <div className="relative w-full max-w-full box-border h-full min-h-[760px] print:min-h-[260mm] flex flex-col justify-between p-10 sm:p-12 print:p-10 text-white overflow-hidden bg-gradient-to-b from-[#132c33] via-[#1c4048] to-[#11252b]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-5 sm:inset-7 border border-[#b88b4a]/40"
          />

          <div className="relative z-10 flex items-start justify-between gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-[#0d2026]/90 border border-[#b88b4a]/40 p-1.5 shadow-sm flex items-center justify-center shrink-0">
              <img
                src={BRAND_LOGO_URL}
                alt={s.brand}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div className={`text-xs font-bold text-[#d8be8a] text-end pt-1 ${lang === 'en' ? 'tracking-wider' : ''}`}>
              {lang === 'ar'
                ? 'نسخة تحليلية مخصّصة • إطار استكشاف ذاتي'
                : 'PERSONALIZED ANALYTICAL EDITION • SELF-EXPLORATION'}
            </div>
          </div>

          <div className="relative z-10 flex flex-col items-center text-center space-y-5 my-auto py-4">
            <div className="space-y-2">
              <h1 className="font-editorial text-4xl sm:text-5xl font-bold leading-snug text-white">
                {lang === 'ar' ? 'خريطة الذات والنشأة' : 'Map of Self & Origins'}
              </h1>
              <p className="text-sm sm:text-base text-[#d7e0e1] max-w-md leading-relaxed">
                {lang === 'ar'
                  ? 'قراءة منظّمة في جذور ردود الفعل، أنماط التعلّق، والمخططات الدفاعية المستخلصة من إجاباتك.'
                  : 'A structured reading of reaction roots, attachment patterns, and defensive habits drawn from your responses.'}
              </p>
            </div>

            <div className="w-full max-w-[340px] rounded-2xl overflow-hidden border border-[#b88b4a]/45 shadow-[0_14px_38px_-12px_rgba(0,0,0,0.45)] bg-[#142e35]">
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <img
                  src={BOOK_COVER_IMG}
                  alt={s.brand}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center scale-[1.03]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs text-[#b7c4c6]">
                {lang === 'ar' ? 'أُعِدَّ هذا الكتاب خصيصاً لـ:' : 'Prepared exclusively for:'}
              </div>
              <div className="text-2xl font-bold text-white">{displayName}</div>
              {bookPhrase[lang].trim() && (
                <p className="font-editorial text-sm text-[#e6dfd1] max-w-md pt-1">
                  «{bookPhrase[lang].trim()}»
                </p>
              )}
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#b7c4c6] border-t border-white/15 pt-4 tabular-nums">
            <span>
              {lang === 'ar' ? `تاريخ الإصدار: ${bookStartDate}` : `Issued: ${bookStartDate}`}
            </span>
            <span>
              {lang === 'ar'
                ? `المرجع: ${pack.final_ledger.book_id}`
                : `Ref: ${pack.final_ledger.book_id}`}
            </span>
          </div>
        </div>
      </div>
      )}

      {/* Page 2: Auto TOC */}
      {showPage(2) && renderChrome(
        2,
        lang === 'ar' ? 'فهرس الفصول' : 'Table of Contents',
        <>
          <h2 className="font-editorial text-3xl font-bold text-[#1f3a3d] border-b-2 border-[#b88b4a] pb-2">
            {lang === 'ar' ? 'فهرس الفصول' : 'Table of Contents'}
          </h2>

          <ul className="space-y-0 pt-2">
            {([1, 2, 3, 4, 5, 6] as SixChapterNumber[]).map((num) => {
              const ch = pack.chapters[num];
              const childMod = isChild ? getChildModuleByNumber(CHILD_COMPACT_MAP[num]) : null;
              return (
                <li
                  key={num}
                  className="flex items-baseline justify-between gap-4 py-2.5 border-b border-dashed border-[#e2ddd2] text-sm"
                >
                  <span>
                    <strong className="text-[#1f3a3d]">
                      {childMod
                        ? lang === 'ar'
                          ? `الفصل ${childMod.number}:`
                          : `Chapter ${childMod.number}:`
                        : lang === 'ar'
                          ? `${AR_ORDINALS[num]}:`
                          : `Chapter ${num}:`}
                    </strong>{' '}
                    <span className="text-[#222629]">
                      {childMod ? childMod.book.title[lang] : ch.title[lang]}
                    </span>
                  </span>
                  <span className="text-[#b88b4a] font-bold tabular-nums shrink-0">
                    {num + 2}
                  </span>
                </li>
              );
            })}
            {isChild && (
              <li className="py-2 border-b border-dashed border-[#e2ddd2] text-[11px] text-[#5f6769]">
                <strong className="text-[#1b6b52]">
                  {lang === 'ar'
                    ? `جميع فصول نسخة الأطفال (${CHILD_CHAPTER_MODULES.length} فصلاً: ${CHILD_CHAPTER_MODULES.map((m) => m.number).join('، ')}): `
                    : `Full Child Edition (${CHILD_CHAPTER_MODULES.length} chapters: ${CHILD_CHAPTER_MODULES.map((m) => m.number).join(', ')}): `}
                </strong>
                {lang === 'ar'
                  ? 'متوفّرة كاملةً في نسخة الطباعة/HTML والكتاب الكامل (200 صفحة).'
                  : 'All chapters render in full inside the printable HTML export and 200-page book.'}
              </li>
            )}
            <li className="flex items-baseline justify-between gap-4 py-2.5 border-b border-dashed border-[#e2ddd2] text-sm">
              <span>
                <strong className="text-[#1f3a3d]">
                  {lang === 'ar' ? 'ملحق تطبيقي:' : 'Practical Addendum:'}
                </strong>{' '}
                <span className="text-[#222629]">
                  {isChild
                    ? lang === 'ar'
                      ? 'بطاقة مغامرات 7 أيام'
                      : '7-Day Fun Card'
                    : lang === 'ar'
                      ? 'بطاقة الـ 7 أيام'
                      : '7-Day Action Card'}
                </span>
              </span>
              <span className="text-[#b88b4a] font-bold tabular-nums shrink-0">9</span>
            </li>
            {bullyingAudience && (
              <li className="flex items-baseline justify-between gap-4 py-2.5 border-b border-dashed border-[#e2ddd2] text-sm">
                <span>
                  <strong className="text-[#8e3b46]">
                    {lang === 'ar' ? 'ملحق مستقل:' : 'Supplement:'}
                  </strong>{' '}
                  <span className="text-[#222629]">
                    {STANDALONE_BULLYING_PACKS[bullyingAudience].book.title[lang]}
                  </span>
                </span>
                <span className="text-[#8e3b46] font-bold tabular-nums shrink-0">9</span>
              </li>
            )}
          </ul>

          <div className="mt-auto bg-[#f7f5f0] border-s-4 border-[#1f3a3d] rounded px-4 py-3.5 text-xs leading-6 text-[#5f6769] space-y-1.5">
            <div>
              <strong className="text-[#1f3a3d]">
                {lang === 'ar'
                  ? 'إخلاء المسؤولية العلمية والحدود الإرشادية: '
                  : 'Educational Guidance & Scientific Disclaimer: '}
              </strong>
              {isChild
                ? CHILD_GUARDIAN_NOTE.body[lang]
                : lang === 'ar'
                  ? 'هذا الكتاب مادة إرشادية وتثقيفية مخصّصة للتأمل والاستكشاف الذاتي، وليس تشخيصاً إكلينيكياً ولا بديلاً عن المرشد النفسي أو الطبيب المختص. تُحفظ إجاباتك محلياً في جهازك ولا ندّعي تقديم قياس سريري مرخّص؛ ولا تُرسل بيانات الطلب إلا عند اختيارك لطلب تجهيز الكتاب.'
                  : 'This book is a personalized educational and guidance resource—not a clinical diagnosis or substitute for a licensed counselor or physician. Responses remain local on your device unless you explicitly submit an order; no licensed clinical measurement is claimed.'}
            </div>
            <div className="text-[11px] text-[#1f3a3d]">
              {lang === 'ar'
                ? 'مراجعة منهجية وإرشادية وفق أطر الإرشاد التربوي والتثقيف النفسي — لا تُعدّ شهادة تشخيص فردي.'
                : 'Methodological review aligned with educational-counseling frameworks — not an individual diagnostic certificate.'}
            </div>
          </div>

          {pack.chapter0_validity?.readingAlert.triggered && (
            <div className="mt-3 rounded-md border border-[#d6b36c] border-s-4 border-s-[#a87524] bg-[#fbf4e6] px-4 py-3 text-xs leading-6 text-[#543b12] space-y-1">
              <div className="font-bold text-[#7a5211]">
                {pack.chapter0_validity.readingAlert.title[lang]}
              </div>
              <p>{pack.chapter0_validity.readingAlert.message[lang]}</p>
              <p className="font-medium text-[#6b4810]">
                {pack.chapter0_validity.readingAlert.suggestion[lang]}
              </p>
            </div>
          )}
        </>,
      )}

      {/* Pages 3–8: The 6 Merged Chapters */}
      {([1, 2, 3, 4, 5, 6] as SixChapterNumber[])
        .filter((num) => showPage(num + 2))
        .map((num) => {
        const ch = pack.chapters[num];
        const legacyCh = chapters.find((c) => c.id === SEMANTIC_LEGACY_ID[num]);
        if (isChild) {
          const childMod = getChildModuleByNumber(CHILD_COMPACT_MAP[num]);
          if (childMod) {
            const cScore = childMod.computeScore(answers);
            return renderChrome(
              num + 2,
              lang === 'ar'
                ? `الفصل ${childMod.number} — ${childMod.book.title.ar}`
                : `Chapter ${childMod.number} — ${childMod.book.title.en}`,
              <>
                <div className="border-b border-[#e2ddd2] pb-2.5 space-y-1">
                  <div className="text-[11px] font-bold text-[#b88b4a]">
                    {childMod.book.badge[lang]}
                  </div>
                  <h2 className="font-editorial text-2xl font-bold text-[#1f3a3d] leading-snug">
                    {childMod.book.title[lang]}
                  </h2>
                </div>

                <ChildIllustrationCard
                  illustrationKey={childMod.book.heroIllustration}
                  lang={lang}
                  compact
                  className="mx-auto w-full max-w-[230px]"
                />

                <div className="print-avoid-break break-inside-avoid [print-color-adjust:exact] [-webkit-print-color-adjust:exact] bg-[#f0f5f5] border border-[#d4e2e3] border-s-4 border-s-[#1f3a3d] rounded-md px-3.5 py-2.5 text-[11px] space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-[#1f3a3d]">
                    <span>{cScore.evaluationHeadline[lang]}</span>
                    <span dir="ltr" className="tabular-nums text-[#1b6b52]">
                      {cScore.overallScore100 !== null ? `${cScore.overallScore100}%` : '—'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {cScore.subscaleOrder.map((sid) => {
                      const sub = cScore.subscales[sid];
                      const pct = sub.score100 ?? 0;
                      const barColor =
                        pct >= 67 ? 'bg-[#1b6b52]' : pct >= 34 ? 'bg-[#c9a35f]' : 'bg-[#c8643c]';
                      return (
                        <div key={sid} className="bg-white border border-[#e2ddd2] rounded px-2 py-1.5 space-y-1">
                          <div className="flex items-center justify-between gap-1 text-[10px]">
                            <span className="truncate font-semibold text-[#1f3a3d]">
                              {sub.label[lang]}
                            </span>
                            <span dir="ltr" className="tabular-nums shrink-0 font-bold text-[#b88b4a]">
                              {sub.score100 !== null ? `${sub.score100}%` : '—'}
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-[#e6ebe9] overflow-hidden">
                            <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="print-avoid-break break-inside-avoid [print-color-adjust:exact] [-webkit-print-color-adjust:exact] bg-[#fffaf0] border border-[#eadcc0] border-s-4 border-s-[#b88b4a] rounded-md px-3.5 py-2.5 text-[11px] leading-6 text-[#222629] space-y-1">
                  <div className="font-bold text-[#1f3a3d]">
                    {lang === 'ar'
                      ? `حكاية قصيرة: ${childMod.book.story.title.ar}`
                      : `Short Story: ${childMod.book.story.title.en}`}
                  </div>
                  <p>{childMod.book.story.body[lang]}</p>
                  <p className="font-bold text-[#1b6b52]">{childMod.book.story.moral[lang]}</p>
                </div>

                <div className="print-avoid-break break-inside-avoid [print-color-adjust:exact] [-webkit-print-color-adjust:exact] grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[10.5px] leading-5">
                  {childMod.book.exercises.map((ex) => (
                    <div key={ex.id} className="bg-[#fffdf8] border border-dashed border-[#b88b4a] rounded-md p-2.5 space-y-1">
                      <div className="font-bold text-[#1f3a3d]">
                        {ex.title[lang]} ({ex.duration[lang]})
                      </div>
                      <p className="text-[#4a5759]">{ex.goal[lang]}</p>
                    </div>
                  ))}
                </div>

                <div className="print-avoid-break break-inside-avoid [print-color-adjust:exact] [-webkit-print-color-adjust:exact] bg-[#eef5f1] border border-[#c9dfd3] border-s-4 border-s-[#1b6b52] rounded-md px-3.5 py-2 text-[11px] leading-5 text-[#1f3a3d] font-medium">
                  {childMod.book.companionLetter(displayName)[lang]}
                </div>
              </>,
            );
          }
        }

        return renderChrome(
          num + 2,
          lang === 'ar'
            ? `${AR_ORDINALS[num]} — ${ch.title.ar}`
            : `Chapter ${num} — ${ch.title.en}`,
          <>
            <div className="border-b border-[#e2ddd2] pb-3 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#b88b4a] tabular-nums">
                <span>
                  {lang === 'ar' ? AR_ORDINALS[num] : `CHAPTER ${num}`} • {ch.feeds.join(' + ')}
                </span>
                {ch.evidence_callout.evidenceIds.length > 0 && (
                  <span className="text-[#5f6769] font-normal">
                    {ch.evidence_callout.evidenceIds.join(' · ')}
                  </span>
                )}
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1f3a3d] leading-snug">
                {ch.title[lang]}
              </h2>
            </div>

            {legacyCh && (
              <p className="text-xs leading-7 text-[#222629] text-justify">
                {legacyCh.summary[lang]}
              </p>
            )}

            {/* Slot 1: origin_bridge */}
            {ch.safety_gate_active ? (
              <div className="bg-[#f8ecef] border border-[#e2c1c7] border-s-4 border-s-[#8e3b46] rounded px-4 py-3 text-xs leading-7 text-[#6e2731] space-y-1">
                <div className="font-bold">
                  {lang === 'ar'
                    ? 'بوابة الأمان مفعّلة — إحالة لطيفة لمختص مرخّص'
                    : 'Safety Gate Active — Licensed Care Referral'}
                </div>
                <p>{ch.safety_referral?.[lang] ?? ch.origin_bridge.text[lang]}</p>
              </div>
            ) : (
              <div className="bg-[#faf9f6] border border-[#e2ddd2] border-s-4 border-s-[#b88b4a] rounded px-4 py-3 text-xs leading-7 text-[#222629] space-y-1">
                <div className="text-[11px] font-bold text-[#1f3a3d]">
                  {ch.origin_bridge.label[lang]}
                </div>
                <p>{ch.origin_bridge.text[lang]}</p>
              </div>
            )}

            {/* Slot 2: evidence_callout */}
            <div className="bg-[#f0f5f5] border border-[#d4e2e3] border-s-4 border-s-[#1f3a3d] rounded px-4 py-3 text-xs leading-7 text-[#222629] space-y-2">
              <div className="text-[11px] font-bold text-[#1f3a3d]">
                {ch.evidence_callout.label[lang]}
              </div>
              {ch.evidence_callout.axisTable && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-1">
                  {ch.evidence_callout.axisTable.map((row) => (
                    <div key={row.axis} className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="truncate font-medium text-[#1f3a3d]">
                          {row.axis} — {row.label[lang]}
                        </span>
                        <span
                          dir="ltr"
                          className="bidi-ltr tabular-nums text-[#b88b4a] font-bold shrink-0"
                        >
                          {row.mean !== null ? `${row.mean.toFixed(2)}/5` : '—'}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#dde6e7] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#1f3a3d]"
                          style={{ width: `${row.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {ch.evidence_callout.contradictionLines ? (
                <div className="space-y-1">
                  {ch.evidence_callout.contradictionLines.map((line, idx) => (
                    <p key={idx}>
                      {idx + 1}. {line[lang]}
                    </p>
                  ))}
                </div>
              ) : (
                <p>{ch.evidence_callout.text[lang]}</p>
              )}
            </div>

            {/* Slot 3: action_7d */}
            <div className="bg-[#fffdf8] border-[1.5px] border-dashed border-[#b88b4a] rounded-md px-4 py-3 text-xs leading-7 text-[#222629] space-y-2">
              <div className="text-[11px] font-bold text-[#1f3a3d]">
                {ch.action_7d.title[lang]}
              </div>
              {ch.action_7d.weeks ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ch.action_7d.weeks.map((wk) => (
                    <div
                      key={wk.week}
                      className="bg-white border border-[#e2ddd2] rounded p-2.5 space-y-0.5"
                    >
                      <div className="font-bold text-[#1f3a3d]">{wk.title[lang]}</div>
                      <p className="text-[#5f6769] leading-relaxed">{wk.action[lang]}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p>{ch.action_7d.instruction[lang]}</p>
              )}
            </div>
          </>,
        );
      })}

      {/* Page 9: Executive 7-Day Card Table */}
      {showPage(9) && renderChrome(
        9,
        lang === 'ar' ? 'بطاقة الـ 7 أيام — الخلاصة التنفيذية' : '7-Day Action Card',
        <div className="border-2 border-[#1f3a3d] rounded-lg bg-[#f7f5f0] p-6 space-y-4 my-auto">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1f3a3d] border-b border-[#b88b4a] pb-2">
            {isChild
              ? lang === 'ar'
                ? 'بطاقة مغامراتي لـ 7 أيام'
                : 'My 7-Day Fun Adventure Card'
              : lang === 'ar'
                ? 'بطاقة الـ 7 أيام — الخلاصة التنفيذية'
                : '7-Day Card — Executive Summary'}
          </h2>
          {isChild && (
            <ChildIllustrationCard
              illustrationKey="mission_badge"
              lang={lang}
              compact
              className="mx-auto max-w-[200px]"
            />
          )}
          <p className="text-xs leading-relaxed text-[#222629]">
            {isChild ? (
              lang === 'ar' ? (
                'أنجز خطوة صغيرة ممتعة كل يوم واحتفل بكل محاولة بابتسامة جميلة!'
              ) : (
                'Complete one tiny fun step each day and celebrate every try with a smile!'
              )
            ) : lang === 'ar' ? (
              <>
                تركّز هذه البطاقة على أعلى محورين ظهرا في نتائجك:{' '}
                <strong className="text-[#1f3a3d]">
                  {top1} — {meta1.label.ar}
                </strong>{' '}
                و
                <strong className="text-[#1f3a3d]">
                  {top2} — {meta2.label.ar}
                </strong>
                .
              </>
            ) : (
              <>
                This card focuses on your top two axes:{' '}
                <strong className="text-[#1f3a3d]">
                  {top1} — {meta1.label.en}
                </strong>{' '}
                and{' '}
                <strong className="text-[#1f3a3d]">
                  {top2} — {meta2.label.en}
                </strong>
                .
              </>
            )}
          </p>

          <div className="w-full max-w-full bg-white border border-[#e2ddd2] overflow-hidden">
            <table className="w-full table-fixed border-collapse text-xs">
              <colgroup>
                <col className="w-[16%]" />
                <col className="w-[20%]" />
                <col className="w-[64%]" />
              </colgroup>
              <thead>
                <tr className="bg-[#1f3a3d] text-white">
                  <th className="border border-[#e2ddd2] px-2.5 py-2 text-start font-bold break-words">
                    {lang === 'ar' ? 'اليوم' : 'Day'}
                  </th>
                  <th className="border border-[#e2ddd2] px-2.5 py-2 text-start font-bold break-words">
                    {lang === 'ar' ? 'التركيز' : 'Focus'}
                  </th>
                  <th className="border border-[#e2ddd2] px-2.5 py-2 text-start font-bold break-words">
                    {isChild
                      ? lang === 'ar'
                        ? 'الخطوة الممتعة اليوم'
                        : 'Fun Daily Step'
                      : lang === 'ar'
                        ? 'الإجراء السلوكي المختصر'
                        : 'Brief Action'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {(isChild ? CHILD_SEVEN_DAY_ROWS : SEVEN_DAY_TABLE_ROWS).map((row, idx) => (
                  <tr key={idx}>
                    <td className="border border-[#e2ddd2] px-2.5 py-2 font-medium text-[#1f3a3d] break-words">
                      {row.day[lang]}
                    </td>
                    <td className="border border-[#e2ddd2] px-2.5 py-2 font-medium text-[#b88b4a] break-words">
                      {row.focus[lang]}
                    </td>
                    <td className="border border-[#e2ddd2] px-2.5 py-2 text-[#222629] leading-relaxed break-words">
                      {row.action[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[11px] text-[#5f6769] text-center pt-1 tabular-nums">
            {lang === 'ar'
              ? `أُعدّت لـ ${displayName} · تاريخ الإصدار: ${bookStartDate} · المرجع: ${pack.final_ledger.book_id}`
              : `Prepared for ${displayName} · Issued: ${bookStartDate} · Ref: ${pack.final_ledger.book_id}`}
          </p>

          {isAdolescent && (() => {
            const tbScore = computeTeenBodyExerciseScore(answers, demographics?.sex);
            const tbCopy = getTeenBodyBookCopy(demographics?.sex);
            const weeklySchedule = TEEN_BODY_PRACTICAL_EXERCISES.find(
              (ex) => ex.id === 'weekly_movement_schedule',
            )?.scheduleTemplate;
            return (
              <div className="mt-3 pt-3 border-t border-dashed border-[#c9a35f]/60 space-y-2.5 print-avoid-break break-inside-avoid [print-color-adjust:exact] [-webkit-print-color-adjust:exact]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#1f3a3d]">
                    {tbCopy.title[lang]}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-[#c9a35f]/50 text-[#1b6b52] font-semibold">
                    {tbCopy.genderExamples.addressBadge[lang]}
                  </span>
                </div>
                <p className="text-[10.5px] leading-5 text-[#3e4c4e]">
                  {tbCopy.openingLetter(displayName)[lang]}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <TeenIllustrationCard illustrationKey="teen_body_balance" lang={lang} compact className="w-full" />
                  <TeenIllustrationCard illustrationKey="teen_movement_week" lang={lang} compact className="w-full" />
                  <TeenIllustrationCard illustrationKey="teen_digital_detox" lang={lang} compact className="w-full" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-[9.5px]">
                  {tbScore.subscaleOrder.map((sid) => {
                    const sub = tbScore.subscales[sid];
                    const pct = sub.score100 ?? 0;
                    const barColor =
                      pct >= 67 ? 'bg-[#1b6b52]' : pct >= 34 ? 'bg-[#c9a35f]' : 'bg-[#c8643c]';
                    return (
                      <div key={sid} className="bg-white border border-[#e2ddd2] rounded p-2 space-y-1">
                        <div className="font-semibold text-[#1f3a3d] leading-tight">
                          {sub.label[lang]}
                        </div>
                        <div dir="ltr" className="tabular-nums font-bold text-[#b88b4a]">
                          {sub.score100 !== null ? `${sub.score100}%` : '—'}
                        </div>
                        <div className="h-1 w-full rounded-full bg-[#e6ebe9] overflow-hidden">
                          <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
                {weeklySchedule && (
                  <div className="bg-white border border-[#e2ddd2] rounded overflow-hidden">
                    <table className="w-full border-collapse text-[9.5px]">
                      <thead>
                        <tr className="bg-[#1f3a3d] text-white">
                          <th className="px-2 py-1 text-start">{lang === 'ar' ? 'اليوم' : 'Day'}</th>
                          <th className="px-2 py-1 text-start">{lang === 'ar' ? 'الحركة الواقعية' : 'Realistic Movement'}</th>
                          <th className="px-2 py-1 text-start">{lang === 'ar' ? 'المدة' : 'Time'}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {weeklySchedule.map((row, i) => (
                          <tr key={i} className="border-t border-[#ece7dc]">
                            <td className="px-2 py-1 font-semibold text-[#1f3a3d]">{row.day[lang]}</td>
                            <td className="px-2 py-1 text-[#3e4c4e]">{row.suggestedType[lang]}</td>
                            <td className="px-2 py-1 text-[#b88b4a] font-semibold">{row.duration[lang]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                <div className="pt-2 border-t border-[#d8e0dc] space-y-1.5">
                  <div className="text-[10.5px] font-bold text-[#1f3a3d]">
                    {lang === 'ar'
                      ? `خريطة فصول المراهقين (${TEEN_CHAPTER_MODULES.length} فصلاً: 0–14)`
                      : `Teen Edition Chapters Map (${TEEN_CHAPTER_MODULES.length} Chapters: 0–14)`}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-[9px]">
                    {TEEN_CHAPTER_MODULES.map((mod) => {
                      const sc = computeTeenChapterScore(mod, answers, demographics?.sex);
                      return (
                        <div
                          key={mod.chapterId}
                          className="bg-white border border-[#e2ddd2] rounded px-2 py-1 flex items-center justify-between gap-1.5"
                        >
                          <span className="truncate text-[#1f3a3d] font-medium">
                            {mod.chapterNumber}. {mod.title[lang]}
                          </span>
                          <span dir="ltr" className="tabular-nums font-bold text-[#1b6b52] shrink-0">
                            {sc.overallScore100 !== null ? `${sc.overallScore100}%` : '—'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })()}

          {bullyingAudience && (() => {
            const bp = STANDALONE_BULLYING_PACKS[bullyingAudience];
            const bSafety = getStandaloneBullyingSafetyCard(bullyingAudience, demographics?.sex);
            const bScore = computeStandaloneBullyingScore(bullyingAudience, answers);
            const bLetters = getStandaloneBullyingLetters(bullyingAudience, displayName, demographics?.sex);
            return (
              <div className="mt-3 pt-3 border-t border-dashed border-[#d9b2b8] space-y-2.5 print-avoid-break break-inside-avoid [print-color-adjust:exact] [-webkit-print-color-adjust:exact]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#6e2731]">
                    {bp.book.title[lang]}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-[#d9b2b8] text-[#8e3b46] font-semibold">
                    {bSafety.nonDiagnosticBadge[lang]}
                  </span>
                </div>
                <p className="text-[10.5px] leading-5 text-[#4a5759]">
                  {bLetters.openingLetter[lang]}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 items-center">
                  <ChildIllustrationCard illustrationKey="shield_heart" lang={lang} compact className="w-full" />
                  <ChildIllustrationCard illustrationKey="helping_hands" lang={lang} compact className="w-full" />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-[9.5px]">
                  {bScore.subscaleOrder.map((sid) => {
                    const sub = bScore.subscales[sid];
                    const pct = sub.score100 ?? 0;
                    const barColor =
                      pct >= 67 ? 'bg-[#1b6b52]' : pct >= 34 ? 'bg-[#c9a35f]' : 'bg-[#c8643c]';
                    return (
                      <div key={sid} className="bg-white border border-[#e2ddd2] rounded p-1.5 space-y-1">
                        <div className="font-semibold text-[#1f3a3d] leading-tight line-clamp-2">
                          {sub.label[lang]}
                        </div>
                        <div dir="ltr" className="tabular-nums font-bold text-[#b88b4a]">
                          {sub.score100 !== null ? `${sub.score100}%` : '—'}
                        </div>
                        <div className="h-1 w-full rounded-full bg-[#e6ebe9] overflow-hidden">
                          <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="rounded-md bg-[#fcf3f4] border border-[#d9b2b8] border-s-4 border-s-[#8e3b46] p-2.5 text-[10px] leading-5 text-[#542229] space-y-1">
                  <div className="font-bold text-[#6e2731]">{bSafety.title[lang]}</div>
                  <p>{bSafety.body[lang]}</p>
                  <p className="text-[9.5px] text-[#543b12]">{bScore.validity.note[lang]}</p>
                </div>
              </div>
            );
          })()}

          {isYouthOrAdult && demographics && isYouthOrAdultCohort(demographics.ageCohort) && (() => {
            const ext = computeExtendedScoring(answers, {}, demographics);
            const extMap = {
              EC: ext.axes.EC?.norm_score_0_100 ?? ext.axes.EC?.raw_score_0_100 ?? null,
              EM: ext.axes.EM?.norm_score_0_100 ?? ext.axes.EM?.raw_score_0_100 ?? null,
              PR: ext.axes.PR?.norm_score_0_100 ?? ext.axes.PR?.raw_score_0_100 ?? null,
              TS: ext.axes.TS?.norm_score_0_100 ?? ext.axes.TS?.raw_score_0_100 ?? null,
              AB: ext.axes.AB?.norm_score_0_100 ?? ext.axes.AB?.raw_score_0_100 ?? null,
              DS: ext.axes.DS?.norm_score_0_100 ?? ext.axes.DS?.raw_score_0_100 ?? null,
            };
            const ya = computeYouthAdultSupplement({
              cohort: demographics.ageCohort,
              answers,
              displayName,
              sex: demographics.sex,
              validitySummary: ext.validitySummary,
              extendedAxisScores: extMap,
            });
            return (
              <div className="mt-3 pt-3 border-t border-dashed border-[#1b6b52]/40 space-y-2.5 print-avoid-break break-inside-avoid [print-color-adjust:exact] [-webkit-print-color-adjust:exact]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#1f3a3d]">
                    {lang === 'ar'
                      ? 'ملحق الشباب والراشدين التكميلي (محاور عملية)'
                      : 'Young Adult & Adult Additive Supplement'}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-[#c9dfd3] text-[#1b6b52] font-semibold">
                    {ya.chapter0Status.label[lang]}
                  </span>
                </div>
                <p className="text-[10.5px] leading-5 text-[#3e4c4e]">{ya.openingLetter[lang]}</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[9.5px]">
                  {ya.pillarOrder.map((pid) => {
                    const p = ya.pillars[pid];
                    const pct = p.score100 ?? 0;
                    const barColor =
                      pct >= 67 ? 'bg-[#1b6b52]' : pct >= 34 ? 'bg-[#c9a35f]' : 'bg-[#c8643c]';
                    return (
                      <div key={pid} className="bg-white border border-[#e2ddd2] rounded p-2 space-y-1">
                        <div className="font-semibold text-[#1f3a3d] leading-tight">{p.label[lang]}</div>
                        <div dir="ltr" className="tabular-nums font-bold text-[#b88b4a]">
                          {p.score100 !== null ? `${p.score100}%` : '—'}
                        </div>
                        <div className="h-1 w-full rounded-full bg-[#e6ebe9] overflow-hidden">
                          <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
                {ya.top3Strengths.length > 0 && (
                  <div className="text-[9.5px] text-[#1b6b52] font-medium">
                    <strong>{lang === 'ar' ? 'أعلى نقاط القوة: ' : 'Top Strengths: '}</strong>
                    {ya.top3Strengths.map((st) => `${st.label[lang]} (${st.score100}%)`).join(' · ')}
                  </div>
                )}
                <div className="text-[9.5px] text-[#4a5759]">
                  <strong>{lang === 'ar' ? 'التمارين التطبيقية: ' : 'Applied Exercises: '}</strong>
                  {YOUTH_ADULT_EXERCISES.map((ex) => ex.title[lang]).join(' · ')}
                </div>
                {ya.bullyingSupplement.triggered && (
                  <div className="rounded-md bg-[#fcf3f4] border border-[#d9b2b8] border-s-4 border-s-[#8e3b46] p-2.5 text-[10px] leading-5 text-[#542229] space-y-0.5">
                    <div className="font-bold text-[#6e2731]">{ya.bullyingSupplement.title[lang]}</div>
                    <p>{ya.bullyingSupplement.body[lang]}</p>
                  </div>
                )}
              </div>
            );
          })()}

          {isYouthCohort(demographics?.ageCohort) && (() => {
            const ext = computeExtendedScoring(answers, {}, demographics);
            const report = computeYouthBookReport({
              answers,
              sex: demographics?.sex,
              validitySummary: ext.validitySummary,
            });
            return (
              <div className="mt-3 pt-3 border-t border-dashed border-[#1b6b52]/45 space-y-2.5 print-avoid-break break-inside-avoid [print-color-adjust:exact] [-webkit-print-color-adjust:exact]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#1f3a3d]">
                    {lang === 'ar'
                      ? `خريطة نسخة الشباب المستقلة (${YOUTH_CHAPTER_MODULES.length} فصول: 0–9)`
                      : `Dedicated Youth Edition (${YOUTH_CHAPTER_MODULES.length} Chapters: 0–9)`}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-[#c9dfd3] text-[#1b6b52] font-semibold">
                    {report.chapter0Status.label[lang]}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-[9px]">
                  {report.chapterScores.map((cs) => {
                    const mod = YOUTH_CHAPTER_MODULES[cs.chapterNumber];
                    const pct = cs.overallScore100 ?? 0;
                    const barColor =
                      pct >= 67 ? 'bg-[#1b6b52]' : pct >= 34 ? 'bg-[#c9a35f]' : 'bg-[#c8643c]';
                    return (
                      <div key={cs.chapterId} className="bg-white border border-[#e2ddd2] rounded p-1.5 space-y-1">
                        <div className="truncate font-semibold text-[#1f3a3d]">
                          {cs.chapterNumber}. {mod?.title[lang]}
                        </div>
                        <div dir="ltr" className="tabular-nums font-bold text-[#b88b4a]">
                          {cs.overallScore100 !== null ? `${cs.overallScore100}%` : '—'}
                        </div>
                        <div className="h-1 w-full rounded-full bg-[#e6ebe9] overflow-hidden">
                          <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
                {report.top3Strengths.length > 0 && (
                  <div className="text-[9.5px] text-[#1b6b52] font-medium">
                    <strong>{lang === 'ar' ? 'أعلى نقاط القوة: ' : 'Top Strengths: '}</strong>
                    {report.top3Strengths.map((st) => `${st.label[lang]} (${st.score100}%)`).join(' · ')}
                  </div>
                )}
                {(() => {
                  const highlights = selectYouthWisdomHighlights(
                    report.growthPriorities.map((g) => g.chapterId),
                    report.top3Strengths.map((s) => s.chapterId),
                    2,
                  );
                  return (
                    <div className="bg-[#f4f7f5] border border-[#d8e0dc] rounded-lg p-2.5 space-y-1 text-[9.5px] text-[#1f3a3d]">
                      <div className="flex flex-wrap items-center justify-between gap-1 font-bold text-[#1b6b52]">
                        <span>{lang === 'ar' ? 'الهيكل السباعي (20 ص/فصل) · مقتطفات مخصّصة' : '7-Section Chapters (20 pp./ch) · Matched Wisdom'}</span>
                        <span dir="ltr" className="tabular-nums text-[#b88b4a] text-[9px]">1+2+3+3+3+4+4</span>
                      </div>
                      <p className="italic leading-4">“{YOUTH_CHAPTER_WISDOM.closing_191_200.quote[lang]}”</p>
                      <p className="text-[#4a5f5b] leading-4">
                        <strong>{lang === 'ar' ? 'سؤال التأمل: ' : 'Reflection: '}</strong>
                        {YOUTH_REFLECTIVE_PROMPTS.closing_191_200[lang]}
                      </p>
                      {highlights.map((entry) => (
                        <div key={entry.id} className="text-[9px] text-[#4a5f5b] leading-4">
                          <strong className="text-[#1f3a3d]">{entry.attribution[lang]}: </strong>
                          {entry.text[lang]}
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
            );
          })()}

          {isAdultOrOlderCohort(demographics?.ageCohort) && (() => {
            const cohortId = demographics.ageCohort;
            const isOlder = cohortId === 'older_adult';
            const ext = computeExtendedScoring(answers, {}, demographics);
            const report = computeAdultOlderBookReport({
              cohort: cohortId,
              answers,
              sex: demographics?.sex,
              validitySummary: ext.validitySummary,
            });
            const cohortModules = getCohortChapterModules(cohortId);
            return (
              <div className="mt-3 pt-3 border-t border-dashed border-[#1b6b52]/45 space-y-2.5 print-avoid-break break-inside-avoid [print-color-adjust:exact] [-webkit-print-color-adjust:exact]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#1f3a3d]">
                    {lang === 'ar'
                      ? `خريطة نسخة ${isOlder ? 'كبار السن (60+)' : 'الراشدين (26–59)'} (${report.totalChapters} فصول: 0–9)`
                      : `Dedicated ${isOlder ? 'Older Adult (60+)' : 'Adult (26–59)'} Edition (${report.totalChapters} Chapters: 0–9)`}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-[#c9dfd3] text-[#1b6b52] font-semibold">
                    {report.chapter0Status.label[lang]}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-[9px]">
                  {report.chapterScores.map((cs) => {
                    const mod = cohortModules[cs.chapterNumber];
                    const pct = cs.overallScore100 ?? 0;
                    const barColor =
                      pct >= 67 ? 'bg-[#1b6b52]' : pct >= 34 ? 'bg-[#c9a35f]' : 'bg-[#c8643c]';
                    return (
                      <div key={cs.chapterId} className="bg-white border border-[#e2ddd2] rounded p-1.5 space-y-1">
                        <div className="truncate font-semibold text-[#1f3a3d]">
                          {cs.chapterNumber}. {mod?.title[lang]}
                        </div>
                        <div className="flex items-center justify-between gap-1">
                          <span dir="ltr" className="tabular-nums font-bold text-[#b88b4a]">
                            {cs.overallScore100 !== null ? `${cs.overallScore100}%` : '—'}
                          </span>
                          {cs.ci95 && (
                            <span dir="ltr" className="tabular-nums text-[8px] text-[#4a5f5b]">
                              [{cs.ci95.lower}–{cs.ci95.upper}]
                            </span>
                          )}
                        </div>
                        <div className="h-1 w-full rounded-full bg-[#e6ebe9] overflow-hidden">
                          <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
                {report.profileBalance.mean !== null && (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[9.5px] text-[#1f3a3d] bg-[#f4f7f5] border border-[#d8e0dc] rounded-lg px-2.5 py-1.5">
                    <span>
                      <strong>{lang === 'ar' ? 'متوسط التوازن: ' : 'Profile Mean: '}</strong>
                      <span dir="ltr" className="tabular-nums">{report.profileBalance.mean}%</span>
                    </span>
                    <span>
                      <strong>{lang === 'ar' ? 'المدى: ' : 'Spread: '}</strong>
                      <span dir="ltr" className="tabular-nums">{report.profileBalance.spread ?? 0}</span>
                    </span>
                    <span>
                      <strong>{lang === 'ar' ? 'الانحراف (SD): ' : 'SD: '}</strong>
                      <span dir="ltr" className="tabular-nums">{report.profileBalance.sd ?? 0}</span>
                    </span>
                  </div>
                )}
                {report.top3Strengths.length > 0 && (
                  <div className="text-[9.5px] text-[#1b6b52] font-medium">
                    <strong>{lang === 'ar' ? 'أعلى نقاط القوة: ' : 'Top Strengths: '}</strong>
                    {report.top3Strengths.map((st) => `${st.label[lang]} (${st.score100}%)`).join(' · ')}
                  </div>
                )}
                {!isOlder && (
                  <div className="bg-[#f4f7f5] border border-[#d8e0dc] rounded-lg p-2.5 space-y-1 text-[9.5px] text-[#1f3a3d]">
                    <div className="flex flex-wrap items-center justify-between gap-1 font-bold text-[#1b6b52]">
                      <span>{lang === 'ar' ? 'الهيكل السباعي (20 ص/فصل) · البطارية الموسّعة (EC–DS)' : '7-Section Chapters (20 pp./ch) · Extended Battery (EC–DS)'}</span>
                      <span dir="ltr" className="tabular-nums text-[#b88b4a] text-[9px]">1+2+3+3+3+4+4</span>
                    </div>
                    <p className="text-[#4a5f5b] leading-4">
                      <strong>{lang === 'ar' ? 'محاور EC–DS: ' : 'EC–DS Axes: '}</strong>
                      {ADULT_EXTENDED_BATTERY_MAP.map((ax) => `${ax.code} (${ax.label[lang]})`).join(' · ')}
                    </p>
                    <p className="text-[#4a5f5b] leading-4">
                      <strong>{lang === 'ar' ? 'خطة 90 يوماً: ' : '90-Day Plan: '}</strong>
                      {ADULT_90_DAY_IMPLEMENTATION_INTENTIONS.map((p) => p.pillar[lang]).join(' · ')}
                    </p>
                  </div>
                )}
              </div>
            );
          })()}
        </div>,
      )}
    </div>
  );
}
