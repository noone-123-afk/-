import type { BilingualText } from '../types/platform.ts';
import {
  YOUTH_WISDOM_BANK,
  selectYouthWisdomForChapter,
  selectYouthWisdomHighlights,
  type YouthWisdomCategory,
  type YouthWisdomChapterKey,
  type YouthWisdomEntry,
} from './youthWisdomLibrary.ts';
import { OLDER_ADULT_PREPRINT_CHECKS } from './olderAdultBlueprintLibrary.ts';

/**
 * Unified Quality Assurance Matrix, Final Pre-Print Scientific Integrity Checklist,
 * and re-export of the unified 64-item wisdom bank shared across:
 *   - Youth Edition (ages 18–25)
 *   - Adult Edition (ages 26–59)
 *
 * Strict invariants:
 * - Zero duplication of the 64-item bank (`YOUTH_WISDOM_BANK` is the single source of truth).
 * - Pages 1–3 (`cover`, `disclaimer`, `dedication`) stay untouched across all cohorts.
 * - `standalone_bullying` remains strictly outside the core `0–14` numbering and links to p. 198.
 * - All EN fields contain strictly zero Arabic characters (`[\u0600-\u06FF]`).
 */

export const UNIFIED_WISDOM_BANK_64: readonly YouthWisdomEntry[] = YOUTH_WISDOM_BANK;
export const selectUnifiedWisdomForChapter = selectYouthWisdomForChapter;
export const selectUnifiedWisdomHighlights = selectYouthWisdomHighlights;
export type { YouthWisdomCategory, YouthWisdomChapterKey, YouthWisdomEntry };

export interface WisdomCategoryMeta {
  id: YouthWisdomCategory;
  rangeLabel: BilingualText;
  label: BilingualText;
  expectedCount: number;
}

export const UNIFIED_WISDOM_CATEGORY_META: readonly WisdomCategoryMeta[] = [
  {
    id: 'psychologist',
    rangeLabel: { ar: '1–15', en: '1–15' },
    label: { ar: 'أقوال علماء النفس', en: 'Psychologists' },
    expectedCount: 15,
  },
  {
    id: 'principle',
    rangeLabel: { ar: '16–27', en: '16–27' },
    label: { ar: 'قواعد ومبادئ نفسية', en: 'Psychological Principles' },
    expectedCount: 12,
  },
  {
    id: 'philosopher',
    rangeLabel: { ar: '28–40', en: '28–40' },
    label: { ar: 'فلاسفة وعلماء ومشاهير', en: 'Philosophers & Scholars' },
    expectedCount: 13,
  },
  {
    id: 'arabic_proverb',
    rangeLabel: { ar: '41–52', en: '41–52' },
    label: { ar: 'أمثال عربية وحكم معبّرة', en: 'Arabic Proverbs & Wisdom' },
    expectedCount: 12,
  },
  {
    id: 'world_proverb',
    rangeLabel: { ar: '53–64', en: '53–64' },
    label: { ar: 'أمثال وحكم عالمية', en: 'World Proverbs & Aphorisms' },
    expectedCount: 12,
  },
] as const;

export type AuditRowStatus = 'aligned' | 'consistent' | 'adult_precision_upgrade';

export interface UnifiedAuditMatrixRow {
  id: string;
  unit: BilingualText;
  youthSpec: BilingualText;
  adultSpec: BilingualText;
  olderAdultSpec: BilingualText;
  scoringRule: BilingualText;
  status: AuditRowStatus;
  statusLabel: BilingualText;
}

export const UNIFIED_EDITION_AUDIT_MATRIX: readonly UnifiedAuditMatrixRow[] = [
  {
    id: 'ch0',
    unit: { ar: 'الفصل 0 — الصدق والاتساق', en: 'Ch. 0 — Validity & Consistency' },
    youthSpec: { ar: 'BIDR-16 / MCSDS (10 بنود)', en: 'BIDR-16 / MCSDS (10 items)' },
    adultSpec: {
      ar: 'BIDR-16 / MCSDS (فصل الانطباع الإداري)',
      en: 'BIDR-16 / MCSDS (management impression split)',
    },
    olderAdultSpec: {
      ar: 'MCSDS / فحص اتساق ميسّر (فصل الوقار)',
      en: 'MCSDS / gentle check (dignity vs defensiveness)',
    },
    scoringRule: {
      ar: 'مقياس 0–4، عكس 4 − raw، تحويل 0–100',
      en: 'Scale 0–4, reverse (4 - raw), linear 0–100',
    },
    status: 'aligned',
    statusLabel: {
      ar: 'متطابق مع ثبات الصفحات 1–3',
      en: 'Aligned (Pages 1–3 locked)',
    },
  },
  {
    id: 'ch1',
    unit: { ar: 'الفصل 1 — الشخصية', en: 'Ch. 1 — Personality' },
    youthSpec: { ar: 'BFI-2-S (30 بنداً)', en: 'BFI-2-S (30 items)' },
    adultSpec: {
      ar: 'BFI-2 الكامل (60 بنداً) / بديل NEO-FFI-3',
      en: 'Full BFI-2 (60 items) / NEO-FFI-3 alt.',
    },
    olderAdultSpec: {
      ar: 'BFI-2 (قراءة مريحة) / NEO-FFI-3',
      en: 'BFI-2 (comfort reading) / NEO-FFI-3 alt.',
    },
    scoringRule: {
      ar: 'عدم دمج السمات الخمس + تحويل 0–100',
      en: 'Never merge 5 domains + linear 0–100',
    },
    status: 'adult_precision_upgrade',
    statusLabel: {
      ar: 'متناسق (مرجعية ثلاثية)',
      en: 'Consistent (3-cohort aligned)',
    },
  },
  {
    id: 'ch2',
    unit: { ar: 'الفصل 2 — الذكاء العاطفي', en: 'Ch. 2 — Emotional Intelligence' },
    youthSpec: { ar: 'WLEIS (16 بنداً)', en: 'WLEIS (16 items)' },
    adultSpec: {
      ar: 'WLEIS (معايير راشدين) / مرجع EQ-i 2.0',
      en: 'WLEIS (adult norms) / EQ-i 2.0 ref.',
    },
    olderAdultSpec: {
      ar: 'WLEIS (تأطير متقدمين في العمر)',
      en: 'WLEIS (older adult framing)',
    },
    scoringRule: {
      ar: 'الأبعاد الأربعة مستقلة + تحويل 0–100',
      en: '4 separate subscales + linear 0–100',
    },
    status: 'consistent',
    statusLabel: { ar: 'متناسق', en: 'Consistent' },
  },
  {
    id: 'ch3',
    unit: { ar: 'الفصل 3 — التعلق والعلاقات', en: 'Ch. 3 — Attachment & Relationships' },
    youthSpec: { ar: 'ECR-S (12 بنداً)', en: 'ECR-S (12 items)' },
    adultSpec: { ar: 'ECR-R (36 بنداً) / ECR-S', en: 'ECR-R (36 items) / ECR-S' },
    olderAdultSpec: { ar: 'ECR-R / ECR-S (شراكات طويلة/ترمل)', en: 'ECR-R / ECR-S (long-term & family bonds)' },
    scoringRule: {
      ar: 'فصل ANX عن AVD دون دمج',
      en: 'Keep ANX & AVD strictly separate',
    },
    status: 'adult_precision_upgrade',
    statusLabel: {
      ar: 'متناسق (مرجعية ثلاثية)',
      en: 'Consistent (3-cohort aligned)',
    },
  },
  {
    id: 'ch4',
    unit: { ar: 'الفصل 4 — المواجهة والمرونة', en: 'Ch. 4 — Coping & Resilience' },
    youthSpec: { ar: 'Brief-COPE + CD-RISC-10', en: 'Brief-COPE + CD-RISC-10' },
    adultSpec: { ar: 'Brief-COPE + CD-RISC-25 / 10', en: 'Brief-COPE + CD-RISC-25 / 10' },
    olderAdultSpec: { ar: 'Brief-COPE + CD-RISC (قبول وطلب عون)', en: 'Brief-COPE + CD-RISC (active acceptance)' },
    scoringRule: {
      ar: 'فصل التكيّفي عن التجنّبي (مراجعة ترخيص CD-RISC)',
      en: 'Separate adaptive vs avoidant (CD-RISC license check)',
    },
    status: 'consistent',
    statusLabel: { ar: 'متناسق', en: 'Consistent' },
  },
  {
    id: 'ch5',
    unit: { ar: 'الفصل 5 — القيم والدوافع', en: 'Ch. 5 — Values & Needs' },
    youthSpec: { ar: 'PVQ-21 + BPNSFS', en: 'PVQ-21 + BPNSFS' },
    adultSpec: { ar: 'PVQ-RR / PVQ-21 + BPNSFS', en: 'PVQ-RR / PVQ-21 + BPNSFS' },
    olderAdultSpec: { ar: 'PVQ-RR / PVQ-21 + BPNSFS (أثر وإرث)', en: 'PVQ-RR / PVQ-21 + BPNSFS (legacy)' },
    scoringRule: {
      ar: 'MRAT لـ PVQ، وفصل الإشباع عن الإحباط',
      en: 'MRAT centering for PVQ; separate satisfaction vs frustration',
    },
    status: 'consistent',
    statusLabel: { ar: 'متناسق', en: 'Consistent' },
  },
  {
    id: 'ch6',
    unit: { ar: 'الفصل 6 — الطفولة وجذور الأمان', en: 'Ch. 6 — Childhood & Safety Roots' },
    youthSpec: { ar: 'PBI + ACEs-10', en: 'PBI + ACEs-10' },
    adultSpec: { ar: 'PBI (راشدون) + ACEs-10', en: 'PBI (adults) + ACEs-10' },
    olderAdultSpec: { ar: 'PBI (استذكاري آمن) + ACEs-10', en: 'PBI (gentle reminiscence) + ACEs-10' },
    scoringRule: {
      ar: 'فصل الرعاية عن الحماية + إحالة ص 198',
      en: 'Separate Care vs Overprotection + p. 198 referral',
    },
    status: 'consistent',
    statusLabel: { ar: 'متناسق', en: 'Consistent' },
  },
  {
    id: 'ch7',
    unit: { ar: 'الفصل 7 — الهوية والتحولات', en: 'Ch. 7 — Identity & Transitions' },
    youthSpec: { ar: 'DIDS + EOM-EIS', en: 'DIDS + EOM-EIS' },
    adultSpec: { ar: 'DIDS + إطار التحولات الانتقالية', en: 'DIDS + Transition framework' },
    olderAdultSpec: { ar: 'DIDS + الهوية السردية للتقاعد', en: 'DIDS + Retirement narrative identity' },
    scoringRule: {
      ar: 'عدم دمج الالتزام مع الاجترار',
      en: 'Never merge commitment with ruminative exploration',
    },
    status: 'consistent',
    statusLabel: { ar: 'متناسق', en: 'Consistent' },
  },
  {
    id: 'ch8',
    unit: { ar: 'الفصل 8 — بناء المسار', en: 'Ch. 8 — Career & Path Building' },
    youthSpec: { ar: 'CAAS + GSES', en: 'CAAS + GSES' },
    adultSpec: { ar: 'CAAS + GSES (ترقٍ / تحول مهني)', en: 'CAAS + GSES (promotion / pivot)' },
    olderAdultSpec: { ar: 'بديل وظيفي: التطوّع والإرشاد وإدارة الوقت', en: 'Alt.: volunteering, mentoring & time balance' },
    scoringRule: {
      ar: 'الأبعاد مستقلة + تحويل 0–100',
      en: 'Keep dimensions separate + linear 0–100',
    },
    status: 'consistent',
    statusLabel: { ar: 'متناسق', en: 'Consistent' },
  },
  {
    id: 'ch9',
    unit: { ar: 'الفصل 9 — الخبرات الصعبة', en: 'Ch. 9 — Difficult Experiences' },
    youthSpec: { ar: 'ERQ + مسح غير تشخيصي', en: 'ERQ + non-diagnostic screening' },
    adultSpec: { ar: 'ERQ + مسح غير تشخيصي', en: 'ERQ + non-diagnostic screening' },
    olderAdultSpec: { ar: 'ERQ + مسح الفقد والاعتلالات الصحية', en: 'ERQ + grief & health-change screening' },
    scoringRule: {
      ar: 'فصل إعادة التقييم عن الكبت + ص 198',
      en: 'Separate Reappraisal vs Suppression + p. 198 referral',
    },
    status: 'consistent',
    statusLabel: { ar: 'متناسق', en: 'Consistent' },
  },
  {
    id: 'ext',
    unit: { ar: 'الباب الرابع — البطارية الموسّعة', en: 'Part IV — Extended Battery' },
    youthSpec: { ar: '60 بنداً (EC·EM·PR·TS·AB·DS)', en: '60 items (EC·EM·PR·TS·AB·DS)' },
    adultSpec: { ar: '60 بنداً (EC·EM·PR·TS·AB·DS)', en: '60 items (EC·EM·PR·TS·AB·DS)' },
    olderAdultSpec: { ar: '60 بنداً (استقرار يومي وأسري)', en: '60 items (daily & family stability)' },
    scoringRule: {
      ar: 'مقياس 0–4 → 0–100 مدمجة دون كسر الترقيم',
      en: '0–4 to 0–100 integrated without breaking numbering',
    },
    status: 'aligned',
    statusLabel: { ar: 'متطابق', en: 'Aligned' },
  },
  {
    id: 'bullying',
    unit: { ar: 'الوحدة المستقلة', en: 'Standalone Module' },
    youthSpec: { ar: 'standalone_bullying', en: 'standalone_bullying' },
    adultSpec: { ar: 'standalone_bullying', en: 'standalone_bullying' },
    olderAdultSpec: { ar: 'standalone_bullying (إساءة/إهمال/استغلال)', en: 'standalone_bullying (abuse/neglect/fraud)' },
    scoringRule: {
      ar: 'خارج الترقيم الأساسي (0–14) + إحالة ص 198',
      en: 'Outside core 0–14 numbering + p. 198 referral',
    },
    status: 'aligned',
    statusLabel: { ar: 'متطابق', en: 'Aligned' },
  },
  {
    id: 'closing',
    unit: { ar: 'الخاتمة والملاحق (191–200)', en: 'Closing & Appendices (pp. 191–200)' },
    youthSpec: { ar: 'خلاصة · 90 يوماً · مراجع · دعم · رسالة', en: 'Summary · 90-day · Refs · Support · Letter' },
    adultSpec: { ar: 'خلاصة · 90 يوماً · مراجع · دعم · رسالة', en: 'Summary · 90-day · Refs · Support · Letter' },
    olderAdultSpec: { ar: 'خطة ميسّرة (حركة، تواصل، ذاكرة، راحة)', en: 'Gentle plan (move, connect, memory, rest)' },
    scoringRule: {
      ar: 'ثبات الترقيم والربط بـ Implementation Intentions',
      en: 'Locked page budget + Implementation Intentions',
    },
    status: 'aligned',
    statusLabel: { ar: 'متطابق', en: 'Aligned' },
  },
] as const;

export const UNIFIED_AUDIT_EXECUTION_NOTES: readonly BilingualText[] = [
  {
    ar: 'عدم الخلط بين السلالم: يُحفظ السلم الأصلي لكل مقياس في السجل العلمي، وتُعرض النتائج الموحّدة في الكتاب على مقياس 0–100 فقط.',
    en: 'Never mix raw scales: keep each instrument’s native scale in the scientific record and display unified book scores on 0–100 only.',
  },
  {
    ar: 'التراخيص التجارية: يُشترط مراجعة أذونات النشر التجاري في مجلد sources/ للمقاييس المحمية (مثل CD-RISC وNEO-FFI-3 وEQ-i 2.0) قبل الطباعة.',
    en: 'Commercial licensing: verify written commercial permissions in sources/ for protected instruments (CD-RISC, NEO-FFI-3, EQ-i 2.0) prior to print.',
  },
] as const;

export interface PrePrintChecklistItem {
  id: string;
  label: BilingualText;
  action: BilingualText;
}

export interface PrePrintChecklistSection {
  id: string;
  title: BilingualText;
  items: readonly PrePrintChecklistItem[];
}

export const FINAL_PREPRINT_CHECKLIST_SECTIONS: readonly PrePrintChecklistSection[] = [
  {
    id: 'licensing',
    title: {
      ar: '1. التراخيص وحقوق النشر للمقاييس',
      en: '1. Instrument Licensing & Copyright',
    },
    items: [
      {
        id: 'lic-commercial',
        label: { ar: 'المقاييس التجارية المحمية', en: 'Protected commercial instruments' },
        action: {
          ar: 'إرفاق تراخيص النشر الرسمية لـ CD-RISC وNEO-FFI-3 وEQ-i 2.0 في مجلد sources/.',
          en: 'Attach official commercial licenses for CD-RISC, NEO-FFI-3, and EQ-i 2.0 in sources/.',
        },
      },
      {
        id: 'lic-academic',
        label: { ar: 'المقاييس البحثية والأكاديمية', en: 'Research & academic instruments' },
        action: {
          ar: 'توثيق الأذونات والاقتباسات المعتمدة لـ BFI-2 وECR-R/S وPVQ-RR/21 وBPNSFS وPBI وWLEIS وDIDS وCAAS وGSES وBrief-COPE وERQ.',
          en: 'Document citations and permissions for BFI-2, ECR-R/S, PVQ-RR/21, BPNSFS, PBI, WLEIS, DIDS, CAAS, GSES, Brief-COPE, and ERQ.',
        },
      },
      {
        id: 'lic-verbatim',
        label: { ar: 'النصوص المحمية حرفياً', en: 'Verbatim protected text check' },
        action: {
          ar: 'التحقق من عدم إدراج بنود اختبارية محمية دون ترخيص، واعتماد بنك الـ 64 بنداً كإثراء إرشادي.',
          en: 'Confirm zero unlicensed verbatim test items are embedded and keep the 64-item bank strictly as guidance enrichment.',
        },
      },
    ],
  },
  {
    id: 'structure',
    title: {
      ar: '2. سلامة البنية والترقيم والحياد الجندري',
      en: '2. Structure, Numbering & Gender Neutrality',
    },
    items: [
      {
        id: 'str-p13',
        label: { ar: 'ثبات الصفحات 1–3', en: 'Pages 1–3 immutability' },
        action: {
          ar: 'التحقق من عدم تعديل الصفحات الثابتة أو مسارات النشر المعتمدة في أي من النسختين.',
          en: 'Confirm Pages 1–3 (cover, disclaimer, dedication) and approved publishing paths remain unchanged across editions.',
        },
      },
      {
        id: 'str-bullying',
        label: { ar: 'استقلالية وحدة التنمر', en: 'Standalone bullying isolation' },
        action: {
          ar: 'إبقاء standalone_bullying خارج الترقيم الأساسي (0–14) مع وضوح الإحالة إلى ص 198.',
          en: 'Keep standalone_bullying outside core 0–14 numbering with explicit referral to p. 198.',
        },
      },
      {
        id: 'str-7sec',
        label: { ar: 'الهيكل السباعي (20 صفحة/فصل)', en: '7-section template (20 pp./chapter)' },
        action: {
          ar: 'مطابقة الفصول 0–9 والبطارية الموسّعة (60 بنداً) لحد 200 صفحة في النسختين.',
          en: 'Verify Ch. 0–9 and the 60-item Extended Battery stay aligned within the 200-page ceiling in both editions.',
        },
      },
      {
        id: 'str-gender',
        label: { ar: 'مراعاة الجنس المختار (أنثى / ذكر / محايد)', en: 'Gender-adapted phrasing (female / male / neutral)' },
        action: {
          ar: 'استخدام المخاطبة المؤنثة عند اختيار «أنثى»، والمذكّرة عند اختيار «ذكر»، والصياغة الحيادية فقط عند اختيار «غير محدد».',
          en: 'Use feminine Arabic wording for female, masculine for male, and neutral phrasing only when unspecified is selected.',
        },
      },
    ],
  },
  {
    id: 'scoring',
    title: {
      ar: '3. قواعد القياس والتحويل والإحالة',
      en: '3. Scoring Rules, Transformations & Referrals',
    },
    items: [
      {
        id: 'sco-0to100',
        label: { ar: 'حفظ السلم والتحويل 0–100', en: 'Raw scale & 0–100 normalization' },
        action: {
          ar: 'حفظ الدرجة الخام والسلم الأصلي (0–4) وتطبيق التحويل الخطي الموحّد 0–100 دون خلط سلمين.',
          en: 'Preserve raw 0–4 scores alongside linear 0–100 normalization without mixing scales.',
        },
      },
      {
        id: 'sco-no-merge',
        label: { ar: 'حظر الدمج المضلّل', en: 'Ban misleading merges' },
        action: {
          ar: 'عدم دمج الأبعاد المتباينة (ANX/AVD، إشباع/إحباط BPNSFS، التزام/اجترار DIDS، تكيّفي/تجنّبي).',
          en: 'Never collapse distinct poles (ANX/AVD, BPNSFS satisfaction/frustration, DIDS commitment/rumination, adaptive/avoidant coping).',
        },
      },
      {
        id: 'sco-ch0',
        label: { ar: 'طبقة الصدق والاتساق', en: 'Validity & flatline layer' },
        action: {
          ar: 'ربط تنبيه الفصل 0 وفحص التسطيح (SD ≈ 0) بجميع الفصول والبطارية الموسّعة.',
          en: 'Link Chapter 0 consistency alerts and SD ≈ 0 flatline checks to all chapters and the Extended Battery.',
        },
      },
      {
        id: 'sco-referral',
        label: { ar: 'الإحالة غير التشخيصية', en: 'Non-diagnostic referral' },
        action: {
          ar: 'تأكيد الطابع الاستكشافي لـ ACEs-10 ووضوح إحالة دليل الدعم المختص (ص 198).',
          en: 'Confirm ACEs-10 stays explicitly exploratory with clear routing to the Licensed Support Guide (p. 198).',
        },
      },
    ],
  },
  {
    id: 'export',
    title: {
      ar: '4. جاهزية التصدير والطباعة',
      en: '4. Export & Print Readiness',
    },
    items: [
      {
        id: 'exp-offline',
        label: { ar: 'التصدير دون إنترنت', en: 'Offline RTL/LTR PDF export' },
        action: {
          ar: 'اختبار تصدير PDF للنسختين مع اتجاه RTL/LTR، خطوط مضمّنة، و break-inside: avoid.',
          en: 'Test offline PDF export for both editions with RTL/LTR direction, embedded fonts, and break-inside: avoid.',
        },
      },
      {
        id: 'exp-subcohorts',
        label: { ar: 'الشرائح العمرية للراشدين', en: 'Adult sub-cohort readiness' },
        action: {
          ar: 'التحقق من إتاحة مقارنة 26–39 و40–59 عند توفر المعايير المرجعية في السجل.',
          en: 'Verify 26–39 and 40–59 adult sub-cohort comparisons are enabled when reference norms exist.',
        },
      },
    ],
  },
  {
    id: 'older-adult-60',
    title: {
      ar: '5. اعتماد نسخة كبار السن (+60)',
      en: '5. Older Adult (60+) Edition Sign-Off',
    },
    items: OLDER_ADULT_PREPRINT_CHECKS,
  },
] as const;

export const TOTAL_PREPRINT_CHECKLIST_ITEMS = FINAL_PREPRINT_CHECKLIST_SECTIONS.reduce(
  (sum, s) => sum + s.items.length,
  0,
);
