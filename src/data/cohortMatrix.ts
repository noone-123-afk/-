import type {
  AgeCohort,
  BilingualText,
  ChapterDefinition,
  CohortChapterRule,
  CohortNormAdjustment,
  ExtendedAxisId,
  Language,
  LikertValue,
  SexOption,
  UserDemographics,
} from '../types/platform.ts';

export const COHORT_MATRIX_VERSION = '2026.1.0';

export const AGE_COHORT_ORDER: AgeCohort[] = [
  'child',
  'adolescent',
  'youth',
  'young_adult',
  'adult',
  'older_adult',
];

export interface AgeCohortMeta {
  id: AgeCohort;
  label: BilingualText;
  rangeLabel: BilingualText;
  minAge: number;
  maxAge: number;
  description: BilingualText;
  toneGuidance: BilingualText;
  exampleContext: BilingualText;
}

export const AGE_COHORT_META: Record<AgeCohort, AgeCohortMeta> = {
  child: {
    id: 'child',
    label: { ar: 'أطفال', en: 'Children' },
    rangeLabel: { ar: '8–12 سنة', en: 'Ages 8–12' },
    minAge: 8,
    maxAge: 12,
    description: {
      ar: 'صياغة ميسّرة ولطيفة مع حماية الفصول الحساسة وعدد بنود مخفّف.',
      en: 'Gentle, age-appropriate wording with protected sensitive chapters and shorter item sets.',
    },
    toneGuidance: {
      ar: 'نبرة تربوية مبسّطة ودافئة تركز على المشاعر الأساسية والأمان اليومي، وتُبقي المحاور الحساسة أو المخصصة للراشدين اختيارية.',
      en: 'Warm, simplified guidance focused on basic feelings and everyday safety, keeping adult or sensitive items protected.',
    },
    exampleContext: {
      ar: 'المدرسة، الأسرة، الصداقات اليومية، واللعب.',
      en: 'School, family routines, everyday friendships, and play.',
    },
  },
  adolescent: {
    id: 'adolescent',
    label: { ar: 'مراهقون', en: 'Adolescents' },
    rangeLabel: { ar: '13–17 سنة', en: 'Ages 13–17' },
    minAge: 13,
    maxAge: 17,
    description: {
      ar: 'تركيز على الهوية والانتماء والأقران مع تكييف بنود الرشد والخبرات الحساسة.',
      en: 'Focuses on identity, belonging, and peers with adapted adulthood and sensitive sections.',
    },
    toneGuidance: {
      ar: 'نبرة تحترم الاستقلالية الناشئة والانتماء بين الأقران، وتعرض الخبرات الصعبة بلغة تأريض لطيفة وواضحة.',
      en: 'Tone respects emerging autonomy and peer belonging while framing difficult experiences with gentle grounding.',
    },
    exampleContext: {
      ar: 'الدراسة، الأقران، حدود التواصل، واستكشاف الهوية.',
      en: 'School life, peer circles, communication boundaries, and identity discovery.',
    },
  },
  youth: {
    id: 'youth',
    label: { ar: 'الشباب (نسخة مستقلة)', en: 'Youth (Dedicated Edition)' },
    rangeLabel: { ar: '18–29 سنة', en: 'Ages 18–29' },
    minAge: 18,
    maxAge: 29,
    description: {
      ar: 'نسخة مستقلة من 10 فصول (0–9 · 60 بنداً بمقياس 0–4 وتطبيع 0–100) تركّز على المسار المهني، الحدود الرقمية، القرارات المالية، والوقاية من الاحتراق.',
      en: 'Dedicated 10-chapter edition (Ch. 0–9 · 60 items on 0–4 Likert, 0–100 normalized) covering career path, digital boundaries, money choices, and burnout prevention.',
    },
    toneGuidance: {
      ar: 'نبرة عملية واقعية تدعم الاستقلال التدريجي والاتزان العاطفي دون أحكام أو قوالب جاهزة.',
      en: 'Practical, grounded tone supporting gradual autonomy and emotional steadiness without rigid labels.',
    },
    exampleContext: {
      ar: 'الجامعة، بداية العمل، الميزانية الأولى، العلاقات القريبة، والبيئة الرقمية.',
      en: 'University, early career, first budget, close relationships, and digital balance.',
    },
  },
  young_adult: {
    id: 'young_adult',
    label: { ar: 'شباب', en: 'Young Adults' },
    rangeLabel: { ar: '18–25 سنة', en: 'Ages 18–25' },
    minAge: 18,
    maxAge: 25,
    description: {
      ar: 'كامل البطارية مع إبراز القرارات المصيرية، الاستقلالية، وبناء العلاقات الأولى.',
      en: 'Full battery emphasizing life choices, autonomy, and early adult relationships.',
    },
    toneGuidance: {
      ar: 'نبرة عملية واقعية تربط الوعي الذاتي بالاختيار الدراسي والمهني وبداية الحدود العلائقية المستقلة.',
      en: 'Grounded, practical tone linking self-awareness to study, early career choices, and independent boundaries.',
    },
    exampleContext: {
      ar: 'الجامعة، بداية العمل، الاستقلالية، والصداقات والعلاقات القريبة.',
      en: 'University, early career, autonomy, and close friendships or partnerships.',
    },
  },
  adult: {
    id: 'adult',
    label: { ar: 'راشدون', en: 'Adults' },
    rangeLabel: { ar: '26–59 سنة', en: 'Ages 26–59' },
    minAge: 26,
    maxAge: 59,
    description: {
      ar: 'النسخة القياسية الكاملة لجميع الفصول التسعة والمحاور الموسّعة الستة.',
      en: 'Standard full edition across all nine chapters and six extended axes.',
    },
    toneGuidance: {
      ar: 'نبرة تحليلية متوازنة تناسب ضغوط العمل والأسرة وتوازن الأدوار المتعددة في منتصف الحياة.',
      en: 'Balanced reflective tone suited to work-family demands and multi-role navigation in adulthood.',
    },
    exampleContext: {
      ar: 'بيئة العمل، المسؤوليات الأسرية، الشراكة، وتوازن الطاقة.',
      en: 'Workplace, family stewardship, partnership, and sustainable energy.',
    },
  },
  older_adult: {
    id: 'older_adult',
    label: { ar: 'كبار السن', en: 'Older Adults' },
    rangeLabel: { ar: '60+ سنة', en: 'Ages 60+' },
    minAge: 60,
    maxAge: 110,
    description: {
      ar: 'قراءة استرجاعية هادئة تركّز على المعنى والحكمة والسكينة والعلاقات الممتدة.',
      en: 'Reflective, paced edition emphasizing meaning, life wisdom, peace, and enduring bonds.',
    },
    toneGuidance: {
      ar: 'نبرة تقدير ووقار تكيّف الفصول النمائية كقراءة تأملية لمسيرة الحياة والمعنى والإرث الشخصي.',
      en: 'Respectful, contemplative tone framing developmental chapters around life review, meaning, and legacy.',
    },
    exampleContext: {
      ar: 'الحصاد الحياتي، العلاقات الممتدة، العافية اليومية، ومشاركة الحكمة.',
      en: 'Life review, enduring family bonds, daily serenity, and shared wisdom.',
    },
  },
};

export interface SexOptionMeta {
  id: SexOption;
  label: BilingualText;
  description: BilingualText;
}

export const SEX_OPTION_META: Record<SexOption, SexOptionMeta> = {
  male: {
    id: 'male',
    label: { ar: 'ذكر', en: 'Male' },
    description: {
      ar: 'معايرة مرجعية وفق مؤشرات الفئة العمرية للذكور.',
      en: 'Reference calibration aligned with male cohort norms.',
    },
  },
  female: {
    id: 'female',
    label: { ar: 'أنثى', en: 'Female' },
    description: {
      ar: 'معايرة مرجعية وفق مؤشرات الفئة العمرية للإناث.',
      en: 'Reference calibration aligned with female cohort norms.',
    },
  },
  unspecified: {
    id: 'unspecified',
    label: { ar: 'معيار عام / أفضّل عدم التحديد', en: 'General Norm / Prefer not to specify' },
    description: {
      ar: 'يُستخدم المتوسط المرجعي المحايد والشامل للفئة العمرية.',
      en: 'Uses the neutral combined reference norm for the selected age cohort.',
    },
  },
};

export const DEFAULT_DEMOGRAPHICS: UserDemographics = {
  ageCohort: 'adult',
  age: null,
  sex: 'unspecified',
  cohortMatrixVersion: COHORT_MATRIX_VERSION,
};

export interface CohortMatrixEntry {
  version: string;
  cohort: AgeCohort;
  summary: BilingualText;
  chapters: Record<string, CohortChapterRule>;
}

const fullRule = (chapterId: string, minRequiredItems: number): CohortChapterRule => ({
  chapterId,
  availability: 'enabled',
  minRequiredItems,
});

/**
 * Versioned cohort matrix mapping each age cohort to enabled, adapted, or
 * restricted chapters and minimum required items per chapter.
 */
export const COHORT_MATRIX: Record<AgeCohort, CohortMatrixEntry> = {
  child: {
    version: COHORT_MATRIX_VERSION,
    cohort: 'child',
    summary: {
      ar: 'تم تفعيل الفصول الأساسية بصياغة مبسّطة وحد أدنى مخفّف، وتقييد المحاور المخصصة للراشدين أو الخبرات الصعبة لحماية الطفل.',
      en: 'Core chapters use gentler phrasing and shorter minimums; adult and trauma-screening axes remain protected/restricted.',
    },
    chapters: {
      'ext-validity': {
        chapterId: 'ext-validity',
        availability: 'adapted',
        minRequiredItems: 3,
        altNote: {
          ar: 'طبقة تحقّق مبسّطة بحد أدنى 3 بنود.',
          en: 'Simplified validity check (3 items minimum).',
        },
      },
      personality: {
        chapterId: 'personality',
        availability: 'adapted',
        minRequiredItems: 6,
        altNote: {
          ar: 'صياغة ميسّرة حول الطباع والفضول في البيت والمدرسة (الحد الأدنى 6 بنود).',
          en: 'Child-friendly framing around everyday habits and curiosity (6 items minimum).',
        },
      },
      'emotional-intelligence': {
        chapterId: 'emotional-intelligence',
        availability: 'adapted',
        minRequiredItems: 7,
        altNote: {
          ar: 'تركيز على تسمية المشاعر الأساسية والتعبير عنها بهدوء (الحد الأدنى 7 بنود).',
          en: 'Focuses on naming basic feelings and calm expression (7 items minimum).',
        },
      },
      attachment: {
        chapterId: 'attachment',
        availability: 'adapted',
        minRequiredItems: 6,
        altTitle: {
          ar: 'الأمان الأسري والصداقات القريبة',
          en: 'Family Safety & Close Friendships',
        },
        altNote: {
          ar: 'أمثلة مكيّفة لعلاقة الطفل بالأسرة والأصدقاء بدلاً من العلاقات العاطفية للراشدين.',
          en: 'Adapted to family and peer friendships rather than adult romantic bonds.',
        },
      },
      coping: {
        chapterId: 'coping',
        availability: 'adapted',
        minRequiredItems: 6,
        altNote: {
          ar: 'مهارات تهدئة ومواجهة بسيطة لمواقف اليوم (الحد الأدنى 6 بنود).',
          en: 'Simple calming and coping tools for daily moments (6 items minimum).',
        },
      },
      values: {
        chapterId: 'values',
        availability: 'adapted',
        minRequiredItems: 6,
        altNote: {
          ar: 'استكشاف ما يحبّه الطفل وما يهمّه في تعامله اليومي (الحد الأدنى 6 بنود).',
          en: 'Explores kindness, fairness, and what matters daily (6 items minimum).',
        },
      },
      childhood: {
        chapterId: 'childhood',
        availability: 'adapted',
        minRequiredItems: 6,
        altTitle: {
          ar: 'مناخ البيت والأمان اليومي',
          en: 'Home Climate & Everyday Safety',
        },
        altNote: {
          ar: 'بصيغة حاضر ميسّرة وبحد أدنى 6 بنود مع إتاحة التخطي التام.',
          en: 'Gentle present-tense framing with 6-item minimum and full skip option.',
        },
      },
      adolescence: {
        chapterId: 'adolescence',
        availability: 'restricted',
        minRequiredItems: 0,
        altNote: {
          ar: 'فصل مخصّص لفئة المراهقين فما فوق — غير مطلوب لهذه الفئة العمرية.',
          en: 'Reserved for adolescents and older — not required for this age cohort.',
        },
      },
      adulthood: {
        chapterId: 'adulthood',
        availability: 'restricted',
        minRequiredItems: 0,
        altNote: {
          ar: 'فصل مخصّص للشباب والراشدين — مقيّد لحماية ملاءمة المحتوى العمري.',
          en: 'Reserved for young adults and adults — restricted for age appropriateness.',
        },
      },
      'trauma-reflection': {
        chapterId: 'trauma-reflection',
        availability: 'restricted',
        minRequiredItems: 0,
        altNote: {
          ar: 'مقيّد لحماية الطفل؛ لا يُعرض هذا الاستبيان ذاتياً لمن هم دون 13 سنة ويُستعاض عنه بدعم تربوي أو مختص عند الحاجة.',
          en: 'Restricted for safety under age 13; consult a guardian or licensed specialist instead of self-screening.',
        },
      },
      'ext-ec': { chapterId: 'ext-ec', availability: 'adapted', minRequiredItems: 6 },
      'ext-em': { chapterId: 'ext-em', availability: 'adapted', minRequiredItems: 6 },
      'ext-pr': {
        chapterId: 'ext-pr',
        availability: 'restricted',
        minRequiredItems: 0,
        altNote: { ar: 'مؤشر استرجاعي للراشدين — مقيّد لفئة الأطفال.', en: 'Retrospective adult axis — restricted for children.' },
      },
      'ext-ts': {
        chapterId: 'ext-ts',
        availability: 'restricted',
        minRequiredItems: 0,
        altNote: { ar: 'فرز ضغط حساس مقيّد دون سن 13 سنة.', en: 'Sensitive stress screening restricted under age 13.' },
      },
      'ext-ab': {
        chapterId: 'ext-ab',
        availability: 'restricted',
        minRequiredItems: 0,
        altNote: { ar: 'تعلّق الرشد مقيّد لفئة الأطفال.', en: 'Adult attachment axis restricted for children.' },
      },
      'ext-ds': {
        chapterId: 'ext-ds',
        availability: 'restricted',
        minRequiredItems: 0,
        altNote: { ar: 'مخططات الدفاع مقيّدة لفئة الأطفال.', en: 'Schema proxy axis restricted for children.' },
      },
    },
  },
  adolescent: {
    version: COHORT_MATRIX_VERSION,
    cohort: 'adolescent',
    summary: {
      ar: 'تم تفعيل الفصول الأساسية والهوية مع تكييف فصل الشباب والخبرات الصعبة بلغة لطيفة وآمنة.',
      en: 'Core and identity chapters are enabled; adulthood and sensitive stress chapters carry gentle adaptations.',
    },
    chapters: {
      'ext-validity': fullRule('ext-validity', 4),
      personality: fullRule('personality', 8),
      'emotional-intelligence': fullRule('emotional-intelligence', 9),
      attachment: {
        chapterId: 'attachment',
        availability: 'adapted',
        minRequiredItems: 8,
        altNote: {
          ar: 'صياغة مكيّفة تشمل علاقات الأسرة والأصدقاء والأقران (8 بنود على الأقل).',
          en: 'Adapted to cover family, friends, and peer bonds (8 items minimum).',
        },
      },
      coping: fullRule('coping', 8),
      values: fullRule('values', 8),
      childhood: {
        chapterId: 'childhood',
        availability: 'adapted',
        minRequiredItems: 8,
        altNote: {
          ar: 'تأمل آمن في سنوات النشأة مع إتاحة التخطي لأي بند حساس.',
          en: 'Safe reflection on early years with optional skipping.',
        },
      },
      adolescence: fullRule('adolescence', 8),
      adulthood: {
        chapterId: 'adulthood',
        availability: 'adapted',
        minRequiredItems: 7,
        altTitle: {
          ar: 'الاستعداد للمستقبل وتحديد المسار',
          en: 'Preparing for Future Choices & Direction',
        },
        altNote: {
          ar: 'يركّز على قرارات الدراسة والمهارات المبكرة بدلاً من مسؤوليات العمل الكاملة.',
          en: 'Focuses on study choices and emerging independence rather than full adult duties.',
        },
      },
      'trauma-reflection': {
        chapterId: 'trauma-reflection',
        availability: 'adapted',
        minRequiredItems: 6,
        altNote: {
          ar: 'فصل اختياري لطيف مع تأكيد التهدئة ومشاركة بالغ موثوق أو مختص عند الضيق.',
          en: 'Optional gentle chapter emphasizing grounding and trusted adult/specialist support.',
        },
      },
      'ext-ec': fullRule('ext-ec', 8),
      'ext-em': fullRule('ext-em', 8),
      'ext-pr': { chapterId: 'ext-pr', availability: 'adapted', minRequiredItems: 7 },
      'ext-ts': {
        chapterId: 'ext-ts',
        availability: 'adapted',
        minRequiredItems: 6,
        altNote: { ar: 'فرز اختياري مع حارس الأمان والتوجيه لمختص/مرشد مدرسي.', en: 'Optional screening with Safety Gate & counselor referral.' },
      },
      'ext-ab': { chapterId: 'ext-ab', availability: 'adapted', minRequiredItems: 7 },
      'ext-ds': { chapterId: 'ext-ds', availability: 'adapted', minRequiredItems: 7 },
    },
  },
  youth: {
    version: COHORT_MATRIX_VERSION,
    cohort: 'youth',
    summary: {
      ar: 'نسخة الشباب المستقلة مفعّلة بالكامل عبر الفصول 0–9 (60 بنداً بمقياس 0–4 وتطبيع 0–100)، مع التزام المعايير الموحدة عبر الجنسين.',
      en: 'Dedicated Youth edition enabled across Chapters 0–9 (60 items, 0–4 Likert, 0–100 normalized) with uniform cross-sex scoring.',
    },
    chapters: {
      'ext-validity': fullRule('ext-validity', 6),
      personality: fullRule('personality', 6),
      'emotional-intelligence': fullRule('emotional-intelligence', 6),
      attachment: fullRule('attachment', 6),
      coping: fullRule('coping', 6),
      values: fullRule('values', 6),
      childhood: fullRule('childhood', 6),
      adolescence: fullRule('adolescence', 6),
      adulthood: fullRule('adulthood', 6),
      'trauma-reflection': fullRule('trauma-reflection', 6),
      'ext-ec': fullRule('ext-ec', 6),
      'ext-em': fullRule('ext-em', 6),
      'ext-pr': fullRule('ext-pr', 6),
      'ext-ts': fullRule('ext-ts', 6),
      'ext-ab': fullRule('ext-ab', 6),
      'ext-ds': fullRule('ext-ds', 6),
    },
  },
  young_adult: {
    version: COHORT_MATRIX_VERSION,
    cohort: 'young_adult',
    summary: {
      ar: 'البطارية الكاملة مفعّلة بالكامل مع معايير مرجعية للشباب (18–25) وإبراز مسار الاستقلالية.',
      en: 'Full battery enabled with young-adult (18–25) reference norms highlighting autonomy and direction.',
    },
    chapters: {
      'ext-validity': fullRule('ext-validity', 4),
      personality: fullRule('personality', 10),
      'emotional-intelligence': fullRule('emotional-intelligence', 11),
      attachment: fullRule('attachment', 10),
      coping: fullRule('coping', 10),
      values: fullRule('values', 10),
      childhood: fullRule('childhood', 9),
      adolescence: fullRule('adolescence', 9),
      adulthood: fullRule('adulthood', 10),
      'trauma-reflection': fullRule('trauma-reflection', 8),
      'ext-ec': fullRule('ext-ec', 9),
      'ext-em': fullRule('ext-em', 9),
      'ext-pr': fullRule('ext-pr', 9),
      'ext-ts': fullRule('ext-ts', 8),
      'ext-ab': fullRule('ext-ab', 9),
      'ext-ds': fullRule('ext-ds', 9),
    },
  },
  adult: {
    version: COHORT_MATRIX_VERSION,
    cohort: 'adult',
    summary: {
      ar: 'النسخة القياسية الكاملة بجميع بنود الفصول التسعة والمحاور الموسّعة الستة (معيار الراشدين 26–59).',
      en: 'Standard full edition with all items required across nine chapters and six extended axes (ages 26–59).',
    },
    chapters: {
      'ext-validity': fullRule('ext-validity', 4),
      personality: fullRule('personality', 10),
      'emotional-intelligence': fullRule('emotional-intelligence', 11),
      attachment: fullRule('attachment', 10),
      coping: fullRule('coping', 10),
      values: fullRule('values', 10),
      childhood: fullRule('childhood', 10),
      adolescence: fullRule('adolescence', 10),
      adulthood: fullRule('adulthood', 10),
      'trauma-reflection': fullRule('trauma-reflection', 10),
      'ext-ec': fullRule('ext-ec', 10),
      'ext-em': fullRule('ext-em', 10),
      'ext-pr': fullRule('ext-pr', 10),
      'ext-ts': fullRule('ext-ts', 10),
      'ext-ab': fullRule('ext-ab', 10),
      'ext-ds': fullRule('ext-ds', 10),
    },
  },
  older_adult: {
    version: COHORT_MATRIX_VERSION,
    cohort: 'older_adult',
    summary: {
      ar: 'جميع الفصول مفعّلة مع تكييف الفصول النمائية كقراءة استرجاعية للحكمة والمعنى والإرث الشخصي.',
      en: 'All chapters enabled with developmental stages adapted for contemplative life review and wisdom.',
    },
    chapters: {
      'ext-validity': fullRule('ext-validity', 4),
      personality: fullRule('personality', 9),
      'emotional-intelligence': fullRule('emotional-intelligence', 10),
      attachment: fullRule('attachment', 9),
      coping: fullRule('coping', 9),
      values: {
        chapterId: 'values',
        availability: 'adapted',
        minRequiredItems: 9,
        altNote: {
          ar: 'تركيز أوسع على المعنى والإرث والعطاء الهادئ في هذه المرحلة.',
          en: 'Highlights meaning, legacy, and steady contribution in later life.',
        },
      },
      childhood: {
        chapterId: 'childhood',
        availability: 'adapted',
        minRequiredItems: 8,
        altNote: { ar: 'قراءة استرجاعية هادئة للجذور الأسرية المبكرة.', en: 'Calm retrospective lens on early family roots.' },
      },
      adolescence: {
        chapterId: 'adolescence',
        availability: 'adapted',
        minRequiredItems: 8,
        altNote: { ar: 'تأمل استرجاعي في محطات تشكّل الهوية الشبابية.', en: 'Retrospective lens on formative youth identity.' },
      },
      adulthood: {
        chapterId: 'adulthood',
        availability: 'adapted',
        minRequiredItems: 8,
        altTitle: {
          ar: 'حصاد المسيرة والسكينة العملية',
          en: 'Life Harvest & Practical Serenity',
        },
        altNote: {
          ar: 'مكيّف لقراءة ثمار المسيرة وتوازن الحاضر بدلاً من ضغوط بدايات الرشد.',
          en: 'Adapted to reflect on life accomplishments and present serenity.',
        },
      },
      'trauma-reflection': {
        chapterId: 'trauma-reflection',
        availability: 'adapted',
        minRequiredItems: 8,
        altNote: { ar: 'تأمل اختياري لطيف يقدّر الصمود والقدرة على التجاوز.', en: 'Optional gentle reflection honoring resilience across decades.' },
      },
      'ext-ec': fullRule('ext-ec', 8),
      'ext-em': fullRule('ext-em', 8),
      'ext-pr': fullRule('ext-pr', 8),
      'ext-ts': { chapterId: 'ext-ts', availability: 'adapted', minRequiredItems: 8 },
      'ext-ab': fullRule('ext-ab', 8),
      'ext-ds': fullRule('ext-ds', 8),
    },
  },
};

/**
 * Gentle, transparent normative offsets (points on 0–100 scale) and weight multipliers
 * indexed by `${ageCohort}:${sex}`. These are exploratory psychoeducational reference
 * calibrations — never clinical percentiles or diagnostic cutoffs.
 */
interface NormEntry {
  offset0to100: number;
  weightMultiplier: number;
  referenceMean0to100: number;
}

const COHORT_BASE_OFFSETS: Record<AgeCohort, Record<string, NormEntry>> = {
  child: {
    default: { offset0to100: 2, weightMultiplier: 0.95, referenceMean0to100: 54 },
    'emotional-intelligence': { offset0to100: 4, weightMultiplier: 1.05, referenceMean0to100: 50 },
    coping: { offset0to100: 3, weightMultiplier: 1.05, referenceMean0to100: 52 },
    EC: { offset0to100: -2, weightMultiplier: 1.05, referenceMean0to100: 48 },
    EM: { offset0to100: 2, weightMultiplier: 1.1, referenceMean0to100: 49 },
  },
  adolescent: {
    default: { offset0to100: 1, weightMultiplier: 1.0, referenceMean0to100: 52 },
    adolescence: { offset0to100: 3, weightMultiplier: 1.12, referenceMean0to100: 49 },
    'emotional-intelligence': { offset0to100: 2, weightMultiplier: 1.08, referenceMean0to100: 51 },
    attachment: { offset0to100: 2, weightMultiplier: 1.05, referenceMean0to100: 50 },
    AB: { offset0to100: 3, weightMultiplier: 1.1, referenceMean0to100: 53 },
    DS: { offset0to100: 2, weightMultiplier: 1.05, referenceMean0to100: 52 },
  },
  youth: {
    // Uniform unshifted reference norms (no hidden cross-sex or cohort offset bias).
    default: { offset0to100: 0, weightMultiplier: 1.0, referenceMean0to100: 55 },
    adulthood: { offset0to100: 0, weightMultiplier: 1.0, referenceMean0to100: 53 },
    values: { offset0to100: 0, weightMultiplier: 1.0, referenceMean0to100: 55 },
    coping: { offset0to100: 0, weightMultiplier: 1.0, referenceMean0to100: 54 },
  },
  young_adult: {
    default: { offset0to100: 0, weightMultiplier: 1.0, referenceMean0to100: 55 },
    adulthood: { offset0to100: 2, weightMultiplier: 1.1, referenceMean0to100: 53 },
    values: { offset0to100: 1, weightMultiplier: 1.08, referenceMean0to100: 56 },
    AB: { offset0to100: 1, weightMultiplier: 1.08, referenceMean0to100: 54 },
    PR: { offset0to100: 1, weightMultiplier: 1.05, referenceMean0to100: 52 },
  },
  adult: {
    default: { offset0to100: 0, weightMultiplier: 1.0, referenceMean0to100: 56 },
    coping: { offset0to100: 0, weightMultiplier: 1.05, referenceMean0to100: 57 },
    PR: { offset0to100: -1, weightMultiplier: 1.05, referenceMean0to100: 55 },
    TS: { offset0to100: 0, weightMultiplier: 1.0, referenceMean0to100: 48 },
  },
  older_adult: {
    default: { offset0to100: -2, weightMultiplier: 0.96, referenceMean0to100: 59 },
    values: { offset0to100: -3, weightMultiplier: 1.08, referenceMean0to100: 63 },
    coping: { offset0to100: -2, weightMultiplier: 1.05, referenceMean0to100: 61 },
    'emotional-intelligence': { offset0to100: -2, weightMultiplier: 1.02, referenceMean0to100: 60 },
    TS: { offset0to100: -2, weightMultiplier: 0.95, referenceMean0to100: 46 },
  },
};

const SEX_FINE_OFFSETS: Record<SexOption, Record<string, { delta: number; weightDelta: number }>> = {
  male: {
    default: { delta: 0, weightDelta: 0 },
    'emotional-intelligence': { delta: 2, weightDelta: 0.03 },
    attachment: { delta: 1, weightDelta: 0.02 },
    EM: { delta: 2, weightDelta: 0.04 },
    PR: { delta: -1, weightDelta: 0 },
  },
  female: {
    default: { delta: 0, weightDelta: 0 },
    'emotional-intelligence': { delta: -1, weightDelta: 0.02 },
    coping: { delta: 1, weightDelta: 0.03 },
    EM: { delta: -1, weightDelta: 0.02 },
    PR: { delta: 2, weightDelta: 0.04 },
    AB: { delta: 1, weightDelta: 0.02 },
  },
  unspecified: {
    default: { delta: 0, weightDelta: 0 },
  },
};

/** Materialized norm map keyed by `${ageCohort}:${sex}` for auditing/inspection. */
export const COHORT_NORMS: Record<string, { version: string; ageCohort: AgeCohort; sex: SexOption; domains: Record<string, NormEntry> }> = (() => {
  const out: Record<string, { version: string; ageCohort: AgeCohort; sex: SexOption; domains: Record<string, NormEntry> }> = {};
  for (const cohort of AGE_COHORT_ORDER) {
    for (const sex of ['male', 'female', 'unspecified'] as const) {
      const key = `${cohort}:${sex}`;
      const base = COHORT_BASE_OFFSETS[cohort];
      const fine = SEX_FINE_OFFSETS[sex];
      const domains: Record<string, NormEntry> = {};
      const allKeys = new Set([...Object.keys(base), ...Object.keys(fine)]);
      for (const dKey of allKeys) {
        const b = base[dKey] ?? base.default;
        const f = fine[dKey] ?? fine.default;
        domains[dKey] = {
          offset0to100: b.offset0to100 + f.delta,
          weightMultiplier: Math.round((b.weightMultiplier + f.weightDelta) * 100) / 100,
          referenceMean0to100: Math.max(0, Math.min(100, b.referenceMean0to100 - f.delta)),
        };
      }
      out[key] = { version: COHORT_MATRIX_VERSION, ageCohort: cohort, sex, domains };
    }
  }
  return out;
})();

export function sanitizeDemographics(raw: unknown): UserDemographics | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const obj = raw as Record<string, unknown>;
  const cohort = obj.ageCohort;
  if (
    cohort !== 'child' &&
    cohort !== 'adolescent' &&
    cohort !== 'youth' &&
    cohort !== 'young_adult' &&
    cohort !== 'adult' &&
    cohort !== 'older_adult'
  ) {
    return undefined;
  }
  const sex: SexOption =
    obj.sex === 'male' || obj.sex === 'female' || obj.sex === 'unspecified'
      ? obj.sex
      : 'unspecified';

  let age: number | null = null;
  if (typeof obj.age === 'number' && Number.isFinite(obj.age)) {
    const rounded = Math.round(obj.age);
    if (rounded >= 8 && rounded <= 110) {
      age = rounded;
    }
  }

  const version =
    typeof obj.cohortMatrixVersion === 'string' && obj.cohortMatrixVersion.trim().length > 0
      ? obj.cohortMatrixVersion.trim().slice(0, 32)
      : COHORT_MATRIX_VERSION;

  const confirmedAt =
    typeof obj.confirmedAt === 'string' && obj.confirmedAt.trim().length > 0
      ? obj.confirmedAt.trim().slice(0, 40)
      : undefined;

  return {
    ageCohort: cohort,
    age,
    sex,
    cohortMatrixVersion: version,
    ...(confirmedAt ? { confirmedAt } : {}),
  };
}

export function suggestCohortForAge(age: number): AgeCohort | null {
  if (!Number.isFinite(age)) return null;
  const rounded = Math.round(age);
  if (rounded < 8 || rounded > 110) return null;
  if (rounded <= 12) return 'child';
  if (rounded <= 17) return 'adolescent';
  if (rounded <= 25) return 'young_adult';
  if (rounded <= 59) return 'adult';
  return 'older_adult';
}

export function validateAgeForCohort(
  ageCohort: AgeCohort,
  age: number | null | undefined,
  lang: Language,
): { ok: true } | { ok: false; error: string; suggestedCohort?: AgeCohort } {
  if (age === null || age === undefined) {
    return { ok: true };
  }
  if (!Number.isFinite(age) || age < 8 || age > 110) {
    return {
      ok: false,
      error:
        lang === 'ar'
          ? 'يرجى إدخال عمر صحيح بين 8 و110 سنوات، أو ترك الحقل فارغاً.'
          : 'Please enter a valid age between 8 and 110, or leave it blank.',
    };
  }
  const rounded = Math.round(age);
  const meta = AGE_COHORT_META[ageCohort];
  if (rounded < meta.minAge || rounded > meta.maxAge) {
    const suggested = suggestCohortForAge(rounded) ?? undefined;
    const suggestedLabel = suggested ? AGE_COHORT_META[suggested].label[lang] : '';
    const suggestedRange = suggested ? AGE_COHORT_META[suggested].rangeLabel[lang] : '';
    return {
      ok: false,
      suggestedCohort: suggested,
      error:
        lang === 'ar'
          ? `العمر المدخل (${rounded}) لا يطابق فئة «${meta.label.ar} (${meta.rangeLabel.ar})». يُنصح باختيار فئة «${suggestedLabel} (${suggestedRange})».`
          : `Entered age (${rounded}) conflicts with “${meta.label.en} (${meta.rangeLabel.en})”. Suggested cohort: “${suggestedLabel} (${suggestedRange})”.`,
    };
  }
  return { ok: true };
}

export function getCohortChapterRule(
  demographics: UserDemographics | undefined,
  chapterId: string,
  fallbackTotalQuestions: number,
): CohortChapterRule {
  if (!demographics) {
    return {
      chapterId,
      availability: 'enabled',
      minRequiredItems: fallbackTotalQuestions,
    };
  }
  const matrix = COHORT_MATRIX[demographics.ageCohort];
  const rule = matrix?.chapters[chapterId];
  if (!rule) {
    return {
      chapterId,
      availability: 'enabled',
      minRequiredItems: fallbackTotalQuestions,
    };
  }
  return {
    ...rule,
    minRequiredItems:
      rule.availability === 'restricted'
        ? 0
        : Math.max(1, Math.min(fallbackTotalQuestions, rule.minRequiredItems)),
  };
}

export function getChapterMinRequiredItems(
  chapter: ChapterDefinition,
  demographics: UserDemographics | undefined,
): number {
  return getCohortChapterRule(demographics, chapter.id, chapter.questions.length).minRequiredItems;
}

export function getNormativeCalibration(
  demographics: UserDemographics | undefined,
  domainId: string | ExtendedAxisId,
): CohortNormAdjustment {
  const safeDemo = demographics ?? DEFAULT_DEMOGRAPHICS;
  const key = `${safeDemo.ageCohort}:${safeDemo.sex}`;
  const table = COHORT_NORMS[key] ?? COHORT_NORMS['adult:unspecified'];
  const entry = table.domains[domainId] ?? table.domains.default;
  const cohortMeta = AGE_COHORT_META[safeDemo.ageCohort];
  const sexMeta = SEX_OPTION_META[safeDemo.sex];

  return {
    offset0to100: demographics ? entry.offset0to100 : 0,
    weightMultiplier: demographics ? entry.weightMultiplier : 1,
    referenceMean0to100: entry.referenceMean0to100,
    referenceBandNote: {
      ar: `مرجع استرشادي: ${cohortMeta.label.ar} (${cohortMeta.rangeLabel.ar}) · ${sexMeta.label.ar} · نسخة المصفوفة ${safeDemo.cohortMatrixVersion}`,
      en: `Exploratory reference: ${cohortMeta.label.en} (${cohortMeta.rangeLabel.en}) · ${sexMeta.label.en} · Matrix ${safeDemo.cohortMatrixVersion}`,
    },
  };
}

export function getCohortToneGuidance(demographics: UserDemographics | undefined): {
  cohort: AgeCohort;
  sex: SexOption;
  version: string;
  label: BilingualText;
  toneGuidance: BilingualText;
  exampleContext: BilingualText;
} {
  const safe = demographics ?? DEFAULT_DEMOGRAPHICS;
  const meta = AGE_COHORT_META[safe.ageCohort];
  const sexMeta = SEX_OPTION_META[safe.sex];
  return {
    cohort: safe.ageCohort,
    sex: safe.sex,
    version: safe.cohortMatrixVersion || COHORT_MATRIX_VERSION,
    label: {
      ar: `${meta.label.ar} (${meta.rangeLabel.ar}) · ${sexMeta.label.ar}`,
      en: `${meta.label.en} (${meta.rangeLabel.en}) · ${sexMeta.label.en}`,
    },
    toneGuidance: meta.toneGuidance,
    exampleContext: meta.exampleContext,
  };
}

export function findIncompatibleAnswers(
  answers: Record<string, LikertValue>,
  chapters: ChapterDefinition[],
  nextCohort: AgeCohort,
): { incompatibleQuestionIds: string[]; restrictedChapterIds: string[] } {
  const matrix = COHORT_MATRIX[nextCohort];
  const incompatibleQuestionIds: string[] = [];
  const restrictedChapterSet = new Set<string>();

  for (const ch of chapters) {
    const rule = matrix.chapters[ch.id];
    if (rule?.availability !== 'restricted') continue;
    for (const q of ch.questions) {
      if (answers[q.id] !== undefined) {
        incompatibleQuestionIds.push(q.id);
        restrictedChapterSet.add(ch.id);
      }
      // Handle legacy V-1..V-4 alias if ext-validity were ever restricted
      if (ch.id === 'ext-validity' && /^VL-[1-4]$/.test(q.id)) {
        const legacyId = `V-${q.id.slice(3)}`;
        if (answers[legacyId] !== undefined) {
          incompatibleQuestionIds.push(legacyId);
          restrictedChapterSet.add(ch.id);
        }
      }
    }
  }

  return {
    incompatibleQuestionIds,
    restrictedChapterIds: Array.from(restrictedChapterSet),
  };
}

export function formatDemographicsLabel(
  demographics: UserDemographics | undefined,
  lang: Language,
): string {
  const safe = demographics ?? DEFAULT_DEMOGRAPHICS;
  const meta = AGE_COHORT_META[safe.ageCohort];
  const sexMeta = SEX_OPTION_META[safe.sex];
  const agePart =
    typeof safe.age === 'number' && Number.isFinite(safe.age)
      ? lang === 'ar'
        ? ` · ${safe.age} سنة`
        : ` · age ${safe.age}`
      : '';
  return `${meta.label[lang]} (${meta.rangeLabel[lang]})${agePart} · ${sexMeta.label[lang]}`;
}

export function getAvailableChapterIdsForCohort(cohort: AgeCohort): string[] {
  const entry = COHORT_MATRIX[cohort];
  return Object.values(entry.chapters)
    .filter((rule) => rule.availability !== 'restricted')
    .map((rule) => rule.chapterId);
}

