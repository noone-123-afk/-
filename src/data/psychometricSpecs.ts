import type { BilingualText, Language } from '../types/platform.ts';

/**
 * Pure scientific metadata & validated scoring specifications extracted from
 * peer-reviewed instrument documentation submitted by the project owner.
 *
 * IMPORTANT COPYRIGHT & COMPLIANCE RULE:
 * Verbatim copyrighted questionnaire items (e.g., BFI-2-S © 2015 John & Soto)
 * are NOT embedded here until written commercial permission is documented.
 * Instead, this registry preserves exact psychometric structure, official
 * reverse-scoring keys, reliability stats, normative cautions, non-diagnostic
 * terminology, and facet-suppression guardrails.
 */

export type PsychometricLicenseStatus =
  | 'public_domain'
  | 'research_free_commercial_permission_required'
  | 'permission_required'
  | 'internal_educational';

export interface PsychometricDomainSpec {
  id: string;
  label: BilingualText;
  /** 1-based item numbers belonging to this domain (matching official form numbering). */
  itemNumbers: number[];
  /** Subset of 1-based item numbers that are reverse-keyed. */
  reverseItemNumbers: number[];
  /** Optional Arabic reliability alpha reported in peer-reviewed youth validation. */
  arabicAlpha?: number;
  /** Terminology note preventing clinical/diagnostic framing of normal traits. */
  safeTerminologyNote?: BilingualText;
}

export interface PsychometricReferenceSpec {
  chapterId: string;
  instrumentCode: string;
  fullName: BilingualText;
  authors: string;
  primaryCitation: string;
  secondaryCitation?: string;
  itemCount: number;
  scaleRange: [number, number];
  normalizedRange: [0, 100];
  reverseRuleFormula: string;
  acquiescenceBalanced: boolean;
  /** Official reverse-keyed 1-based item indices. */
  reverseItemNumbers: number[];
  /** Minimum sample size required before reporting facet-level (2-item) scores. */
  facetReportingMinSampleSize: number;
  /** When true, identical raw/mean scores must be shown across sexes without hidden offsets. */
  uniformCrossSexScoring: boolean;
  /** Optional construct framing warning (e.g., self-report vs ability test). */
  constructFramingNote?: BilingualText;
  /** Optional overall reliability/psychometric summary verified from attached peer-reviewed PDFs. */
  reliabilitySummary?: BilingualText;
  /** Optional flag noting all items are positively keyed (heightened acquiescence risk). */
  allPositivelyKeyed?: boolean;
  arabicValidationStudies: Array<{
    citation: string;
    sampleSummary: BilingualText;
    notes: BilingualText;
  }>;
  descriptiveBandsMean1to5: {
    low: { min: number; max: number; label: BilingualText };
    moderate: { min: number; max: number; label: BilingualText };
    high: { min: number; max: number; label: BilingualText };
    disclaimer: BilingualText;
  };
  license: {
    status: PsychometricLicenseStatus;
    copyrightNotice: string;
    commercialActionNote: BilingualText;
  };
  domains: PsychometricDomainSpec[];
}

export const PSYCHOMETRIC_SPECS: Record<string, PsychometricReferenceSpec> = {
  personality: {
    chapterId: 'personality',
    instrumentCode: 'BFI-2-S',
    fullName: {
      ar: 'قائمة العوامل الخمسة الكبرى — النسخة الثانية المختصرة (BFI-2-S)',
      en: 'Big Five Inventory-2, Short Form (BFI-2-S)',
    },
    authors: 'Christopher J. Soto (Colby College) & Oliver P. John (UC Berkeley)',
    primaryCitation:
      'Soto, C. J., & John, O. P. (2017). Short and extra-short forms of the Big Five Inventory–2: The BFI-2-S and BFI-2-XS. Journal of Research in Personality, 68, 69–81.',
    secondaryCitation:
      'Soto, C. J., & John, O. P. (2017). The next Big Five Inventory (BFI-2): Developing and assessing a hierarchical model with 15 facets to enhance bandwidth, fidelity, and predictive power. JPSP, 113, 117–143.',
    itemCount: 30,
    scaleRange: [1, 5],
    normalizedRange: [0, 100],
    reverseRuleFormula: 'corrected = 6 - raw (1↔5, 2↔4, 3 stays); normalized_100 = ((mean - 1) / 4) * 100',
    acquiescenceBalanced: true,
    reverseItemNumbers: [1, 3, 7, 8, 10, 14, 17, 19, 20, 21, 24, 26, 27, 28, 30],
    facetReportingMinSampleSize: 400,
    uniformCrossSexScoring: true,
    constructFramingNote: {
      ar: 'يقيس BFI-2-S سمات الشخصية الطبيعية المتصلة عبر التقرير الذاتي (مدة الإنجاز 3–5 دقائق)، ولا يُعدّ أداة تشخيص سريري.',
      en: 'BFI-2-S assesses continuous everyday personality traits via self-report (3–5 mins), never clinical diagnosis.',
    },
    reliabilitySummary: {
      ar: 'تحفظ النسخة المختصرة BFI-2-S نحو 90% من ثبات الصورة الكاملة (متوسط α = 0.77–0.78)، وارتباط جزء–كل 0.95، و93% من القوة التنبؤية (Soto & John, 2017، الجدول 1 و5).',
      en: 'Retains ~90% of full BFI-2 reliability (mean α = .77–.78), part-whole r = .95, and ~93% of predictive variance (Soto & John, 2017, Tables 1 & 5).',
    },
    arabicValidationStudies: [
      {
        citation: 'Alansari & Alali (2022). European Psychiatry, 65(S1), S668 (PMC9567356).',
        sampleSummary: {
          ar: '1,560 طالباً وطالبة من الكويت (متوسط العمر 22.75 ± 3.81 سنة — فئة الشباب).',
          en: '1,560 Kuwaiti university students (mean age 22.75 ± 3.81 years).',
        },
        notes: {
          ar: 'ألفا كرونباخ: الانفعالية السلبية 0.79، اليقظة 0.77، القبول 0.76، الانبساط 0.73، الانفتاح 0.73. صدق تقاربي مع NEO-PI-R بمتوسط ارتباط 0.62.',
          en: 'Cronbach’s α: Negative Emotionality .79, Conscientiousness .77, Agreeableness .76, Extraversion .73, Open-Mindedness .73. Convergent r = .62 with NEO-PI-R.',
        },
      },
      {
        citation: 'Attar et al. (2023). IJSSERS.',
        sampleSummary: {
          ar: 'تقنين عربي على شباب مغاربة (18–25 سنة).',
          en: 'Arabic validation among Moroccan youth (ages 18–25).',
        },
        notes: {
          ar: 'يدعم صلاحية البنية الخماسية للشباب العربي؛ يُنصح ببناء مئينات محلية بعينة لا تقل عن 300 مشارك.',
          en: 'Supports Big Five factor structure in Arabic youth; local norms recommended at N ≥ 300.',
        },
      },
    ],
    descriptiveBandsMean1to5: {
      low: { min: 1.0, max: 2.0, label: { ar: 'منخفض (وصفي)', en: 'Low (Descriptive)' } },
      moderate: { min: 2.1, max: 3.4, label: { ar: 'متوسط (وصفي)', en: 'Moderate (Descriptive)' } },
      high: { min: 3.5, max: 5.0, label: { ar: 'مرتفع (وصفي)', en: 'High (Descriptive)' } },
      disclaimer: {
        ar: 'إطار وصفي غير تشخيصي: سمات الشخصية أطياف طبيعية متصلة يتأثر ظهورها بالسياق، ولا توجد عتبات مرضية. لا تُعرض درجات الجوانب الفرعية (Facet) ذات البندين للفرد إلا في دراسات تقنين بعينة ≥ 400.',
        en: 'Non-diagnostic descriptive frame: personality traits are continuous everyday spectra shaped by context. Two-item facet scores are suppressed for individual readers (valid only at N ≥ 400).',
      },
    },
    license: {
      status: 'research_free_commercial_permission_required',
      copyrightNotice: '© 2015 Oliver P. John & Christopher J. Soto',
      commercialActionNote: {
        ar: 'النص الحرفي لبنود BFI-2-S متاح مجاناً للبحث والاستخدام الشخصي فقط؛ النشر التجاري يتطلب إذناً كتابياً من المؤلف (christopher.soto@colby.edu) وتوثيق النسخة العربية المعتمدة.',
        en: 'Verbatim BFI-2-S items are free for personal/research use; commercial publication requires written permission from Christopher J. Soto (christopher.soto@colby.edu) and verification of the chosen Arabic adaptation.',
      },
    },
    domains: [
      {
        id: 'extraversion',
        label: { ar: 'الانبساط والطاقة الاجتماعية', en: 'Extraversion' },
        itemNumbers: [1, 6, 11, 16, 21, 26],
        reverseItemNumbers: [1, 21, 26],
        arabicAlpha: 0.73,
      },
      {
        id: 'agreeableness',
        label: { ar: 'القبول والتعاطف والوداعة', en: 'Agreeableness' },
        itemNumbers: [2, 7, 12, 17, 22, 27],
        reverseItemNumbers: [7, 17, 27],
        arabicAlpha: 0.76,
      },
      {
        id: 'conscientiousness',
        label: { ar: 'اليقظة والتنظيم والمسؤولية', en: 'Conscientiousness' },
        itemNumbers: [3, 8, 13, 18, 23, 28],
        reverseItemNumbers: [3, 8, 28],
        arabicAlpha: 0.77,
      },
      {
        id: 'negative_emotionality',
        label: { ar: 'الانفعالية السلبية (الحساسية للضغط)', en: 'Negative Emotionality' },
        itemNumbers: [4, 9, 14, 19, 24, 29],
        reverseItemNumbers: [14, 19, 24],
        arabicAlpha: 0.79,
        safeTerminologyNote: {
          ar: 'استخدم «الميل إلى المزاج المنخفض» بدلاً من «الاكتئاب» لتجنب أي إيحاء تشخيصي.',
          en: 'Use “tendency toward low mood” rather than clinical “depression” to avoid diagnostic implication.',
        },
      },
      {
        id: 'open_mindedness',
        label: { ar: 'الانفتاح الذهني والفضول الإبداعي', en: 'Open-Mindedness' },
        itemNumbers: [5, 10, 15, 20, 25, 30],
        reverseItemNumbers: [10, 20, 30],
        arabicAlpha: 0.73,
      },
    ],
  },
  'emotional-intelligence': {
    chapterId: 'emotional-intelligence',
    instrumentCode: 'WLEIS',
    fullName: {
      ar: 'مقياس وونغ ولو للذكاء العاطفي المُدرَك (WLEIS)',
      en: 'Wong & Law Emotional Intelligence Scale (WLEIS)',
    },
    authors: 'Chi-Sum Wong & Kenneth S. Law (Chinese University of Hong Kong)',
    primaryCitation:
      'Wong, C.-S., & Law, K. S. (2002). The effects of leader and follower emotional intelligence on performance and attitude: An exploratory study. The Leadership Quarterly, 13(3), 243–274.',
    secondaryCitation:
      'Extremera, N., Rey, L., & Sánchez-Álvarez, N. (2019). Validation of the Spanish version of the Wong Law Emotional Intelligence Scale (WLEIS-S). Psicothema, 31(1), 94–100.',
    itemCount: 16,
    scaleRange: [1, 5],
    normalizedRange: [0, 100],
    reverseRuleFormula: 'no reverse items; normalized_100 = ((mean - scaleMin) / (scaleMax - scaleMin)) * 100',
    acquiescenceBalanced: false,
    allPositivelyKeyed: true,
    reverseItemNumbers: [],
    facetReportingMinSampleSize: 1,
    uniformCrossSexScoring: true,
    constructFramingNote: {
      ar: 'تقرير ذاتي عن «القدرات الانفعالية المُدرَكة» كما يراها الشخص في نفسه (مرتبط بنموذج Mayer & Salovey)، وليس اختبار أداء موضوعياً للذكاء مثل MSCEIT.',
      en: 'Self-report of perceived emotional abilities (grounded in Mayer & Salovey’s model), not an objective performance IQ test like MSCEIT.',
    },
    reliabilitySummary: {
      ar: 'التقنين العربي 2025 (N=630): ألفا الكلية = 0.87، ثبات إعادة التطبيق ICC = 0.941 (95% CI: 0.931–0.952)، KMO = 0.857، وأربعة عوامل تفسّر 66.435% من التباين.',
      en: 'Arabic validation 2025 (N=630): total α = .87, test-retest ICC = .941 (95% CI: .931–.952), KMO = .857, 4 factors explaining 66.435% of variance.',
    },
    arabicValidationStudies: [
      {
        citation:
          'Alkhalaileh, M., Ayasreh, I. R., Albalwi, A. A., Alharbi, A. A., Alghamdi, A. H., & Ablao, J. N. (2025). IJBMC, 12(6), 13–21. DOI: 10.61838/ijbmc.v12i6.1198',
        sampleSummary: {
          ar: '630 طالب علوم طبية (الأردن والسعودية؛ 57% ذكور؛ بروتوكول Beaton الكامل؛ سلم ليكرت خماسي 1–5).',
          en: '630 medical sciences students (Jordan & Saudi Arabia; 57% male; full Beaton protocol; 5-point Likert 1–5).',
        },
        notes: {
          ar: 'ألفا الأبعاد: SEA = 0.73، OEA = 0.83، UOE = 0.86، ROE = 0.84، والكلية = 0.87. جميع التشبعات العاملية > 0.65.',
          en: 'Subscale α: SEA = .73, OEA = .83, UOE = .86, ROE = .84, total = .87. All factor loadings > .65.',
        },
      },
      {
        citation:
          'El Ghoudani, K., Pulido-Martos, M., & López-Zafra, E. (2018). Revista de Psicología Social, 33(1), 174–194. DOI: 10.1080/02134748.2017.1385243',
        sampleSummary: {
          ar: '273 طالباً جامعياً مغربياً (متوسط العمر 22.17 ± 4.09 سنة — مطابق لفئة الشباب).',
          en: '273 Moroccan university students (mean age 22.17 ± 4.09 years).',
        },
        notes: {
          ar: 'أكد نموذج العوامل الأربعة من الرتبة الثانية؛ مسجل في APA PsycTests (DOI: 10.1037/t66005-000).',
          en: 'Confirmed second-order 4-factor model; archived in APA PsycTests (DOI: 10.1037/t66005-000).',
        },
      },
    ],
    descriptiveBandsMean1to5: {
      low: { min: 1.0, max: 2.4, label: { ar: 'منخفض (وصفي)', en: 'Low (Descriptive)' } },
      moderate: { min: 2.5, max: 3.9, label: { ar: 'متوسط (وصفي)', en: 'Moderate (Descriptive)' } },
      high: { min: 4.0, max: 5.0, label: { ar: 'مرتفع (وصفي)', en: 'High (Descriptive)' } },
      disclaimer: {
        ar: 'إطار وصفي غير تشخيصي: جميع بنود WLEIS موجبة الاتجاه (بلا بنود عكسية)، لذا يُفعّل فحص الانحراف المعياري الداخلي (رصد نمط الموافقة الدائمة) بالربط مع الفصل 0. نمط الأبعاد أهم من الدرجة الكلية، ولا تُطبّق إزاحات جنسانية خفية.',
        en: 'Non-diagnostic descriptive frame: all 16 WLEIS items are positively keyed, so within-person SD straight-lining checks link to Chapter 0. Dimension patterns matter more than total score; scoring is uniform across sexes.',
      },
    },
    license: {
      status: 'permission_required',
      copyrightNotice: '© 2002 Chi-Sum Wong & Kenneth S. Law (Elsevier / Leadership Quarterly)',
      commercialActionNote: {
        ar: 'قبل الطباعة التجارية: راسل أ.د. Chi-Sum Wong (CUHK) للإذن الكتابي (تثبت دراسة 2025 أن الإذن يُمنح عند الطلب)، واطلب النص العربي المقنّن من د. مراد الخلايلة (dr.alkhalaileh2009@gmail.com) أو أ.د. إستير لوبيث-ثافرا (elopez@ujaen.es) أو APA PsycTests.',
        en: 'Before commercial release: request written permission from Prof. Chi-Sum Wong (CUHK) and obtain the validated Arabic text from Dr. Murad Alkhalaileh (dr.alkhalaileh2009@gmail.com), Prof. Esther López-Zafra (elopez@ujaen.es), or APA PsycTests.',
      },
    },
    domains: [
      {
        id: 'SEA',
        label: { ar: 'تقييم مشاعر الذات (SEA)', en: 'Self-Emotion Appraisal (SEA)' },
        itemNumbers: [1, 2, 3, 4],
        reverseItemNumbers: [],
        arabicAlpha: 0.73,
      },
      {
        id: 'OEA',
        label: { ar: 'تقييم مشاعر الآخرين (OEA)', en: "Others' Emotion Appraisal (OEA)" },
        itemNumbers: [5, 6, 7, 8],
        reverseItemNumbers: [],
        arabicAlpha: 0.83,
      },
      {
        id: 'UOE',
        label: { ar: 'توظيف المشاعر والتحفيز الذاتي (UOE)', en: 'Use of Emotion (UOE)' },
        itemNumbers: [9, 10, 11, 12],
        reverseItemNumbers: [],
        arabicAlpha: 0.86,
      },
      {
        id: 'ROE',
        label: { ar: 'تنظيم المشاعر وتهدئتها (ROE)', en: 'Regulation of Emotion (ROE)' },
        itemNumbers: [13, 14, 15, 16],
        reverseItemNumbers: [],
        arabicAlpha: 0.84,
      },
    ],
  },
  attachment: {
    chapterId: 'attachment',
    instrumentCode: 'ECR-S',
    fullName: {
      ar: 'مقياس الخبرات في العلاقات القريبة — النسخة المختصرة (ECR-S)',
      en: 'Experiences in Close Relationships – Short Form (ECR-S)',
    },
    authors: 'Meifen Wei, Daniel W. Russell, Brent Mallinckrodt, & David L. Vogel (2007)',
    primaryCitation:
      'Wei, M., Russell, D. W., Mallinckrodt, B., & Vogel, D. L. (2007). The Experiences in Close Relationship Scale (ECR)-Short Form: Reliability, validity, and factor structure. Journal of Personality Assessment, 88(2), 187–204.',
    secondaryCitation:
      'Brennan, K. A., Clark, C. L., & Shaver, P. R. (1998). Self-report measurement of adult attachment. In Attachment theory and close relationships.',
    itemCount: 12,
    scaleRange: [1, 7],
    normalizedRange: [0, 100],
    reverseRuleFormula: '8 - raw on 1–7 (6 - raw on 1–5; 4 - raw on 0–4); linear normalized_100 = ((mean - scaleMin) / (scaleMax - scaleMin)) * 100',
    acquiescenceBalanced: true,
    reverseItemNumbers: [],
    facetReportingMinSampleSize: 1,
    uniformCrossSexScoring: true,
    constructFramingNote: {
      ar: 'نموذج ثنائي البُعد (قلق التعلق ANX وتجنّب التعلق AVD) مرتبط بالصداقات والعلاقات العاطفية والزمالة لدى الشباب — لا تُدمج الدرجتان في رقم واحد أو تصنيف قاطع.',
      en: 'Two-dimensional model (Anxiety ANX & Avoidance AVD) reflecting young-adult friendships, dating, and peer ties—never collapsed into a single score or rigid label.',
    },
    reliabilitySummary: {
      ar: '12 بنداً (6 لبُعد ANX + 6 لبُعد AVD) على سلم 1–7 الأصلي، مع عكس البنود وفق مفتاح Wei et al. (2007) فقط بعد توثيق المصدر المعتمد.',
      en: '12 items (6 ANX + 6 AVD) on the original 1–7 Likert scale; reverse items follow the verified Wei et al. (2007) key only after source archival.',
    },
    arabicValidationStudies: [
      {
        citation: 'Wei et al. (2007). Journal of Personality Assessment, 88(2), 187–204.',
        sampleSummary: {
          ar: 'الإطار المرجعي الأصلي لبُعدي قلق التعلق وتجنّبه (مفاتيح العكس لا تُفترَض قبل إرفاق النسخة الرسمية المترجمة والموثّقة).',
          en: 'Primary reference for the ANX/AVD structure; exact reverse-key indices are parameterized until the official Arabic source is archived.',
        },
        notes: {
          ar: 'يرتبط الفصل بفحص الصدق والاتساق في الفصل 0، وتُستخدم صياغة حيادية بالكامل عند اختيار «غير محدد».',
          en: 'Linked to Chapter 0 validity checks; uses strictly neutral phrasing when sex is unspecified.',
        },
      },
    ],
    descriptiveBandsMean1to5: {
      low: { min: 1.0, max: 2.4, label: { ar: 'منخفض (وصفي)', en: 'Low (Descriptive)' } },
      moderate: { min: 2.5, max: 3.9, label: { ar: 'متوسط (وصفي)', en: 'Moderate (Descriptive)' } },
      high: { min: 4.0, max: 5.0, label: { ar: 'مرتفع (وصفي)', en: 'High (Descriptive)' } },
      disclaimer: {
        ar: 'إطار وصفي غير تشخيصي: يُقرأ بُعدا قلق التعلق (ANX) وتجنّب التعلق (AVD) منفصلَين دون دمج أو وصم. المعايير موحّدة بين الجنسين، ولا تُدرَج نصوص بنود محمية قبل التوثيق.',
        en: 'Non-diagnostic descriptive frame: ANX and AVD are always interpreted separately without collapsing or labeling. Scoring is uniform across sexes; copyrighted verbatim items are withheld until verified.',
      },
    },
    license: {
      status: 'research_free_commercial_permission_required',
      copyrightNotice: '© 2007 Wei, Russell, Mallinckrodt, & Vogel',
      commercialActionNote: {
        ar: 'قبل النشر التجاري: أرفق النسخة الرسمية لـ ECR-S ومفتاح البنود العكسية المعتمد وراجع الترجمة العربية الموحّدة للخيارات الثلاثة للجنس.',
        en: 'Before commercial release: archive the official ECR-S scoring key and verify the Arabic translation across all three sex/gender phrasing modes.',
      },
    },
    domains: [
      {
        id: 'ANX',
        label: { ar: 'قلق التعلق (ANX)', en: 'Attachment Anxiety (ANX)' },
        itemNumbers: [1, 2, 3, 4, 5, 6],
        reverseItemNumbers: [],
      },
      {
        id: 'AVD',
        label: { ar: 'تجنّب التعلق (AVD)', en: 'Attachment Avoidance (AVD)' },
        itemNumbers: [7, 8, 9, 10, 11, 12],
        reverseItemNumbers: [],
      },
    ],
  },
  coping: {
    chapterId: 'coping',
    instrumentCode: 'Brief-COPE + CD-RISC-10',
    fullName: {
      ar: 'مقياس استراتيجيات المواجهة المختصر (Brief-COPE) ومؤشر المرونة النفسية (CD-RISC-10)',
      en: 'Brief-COPE & Connor-Davidson Resilience Scale (CD-RISC-10)',
    },
    authors: 'Charles S. Carver (1997) · Laura Campbell-Sills & Murray B. Stein (2007)',
    primaryCitation:
      'Carver, C. S. (1997). You want to measure coping but your protocol’s too long: Consider the Brief COPE. International Journal of Behavioral Medicine, 4(1), 92–100.',
    secondaryCitation:
      'Campbell-Sills, L., & Stein, M. B. (2007). Psychometric analysis and refinement of the Connor–Davidson Resilience Scale (CD-RISC): Validation of a 10-item measure of resilience. Journal of Traumatic Stress, 20(6), 1019–1028.',
    itemCount: 38,
    scaleRange: [1, 4],
    normalizedRange: [0, 100],
    reverseRuleFormula: 'all items positively keyed (no R); Brief-COPE = 3 separate domain means (0–100); CD-RISC-10 = (sum / 40) * 100',
    acquiescenceBalanced: false,
    allPositivelyKeyed: true,
    reverseItemNumbers: [],
    facetReportingMinSampleSize: 1,
    uniformCrossSexScoring: true,
    constructFramingNote: {
      ar: 'يقيس Brief-COPE (28 بنداً / 14 مقياساً فرعياً) ثلاثة مجالات مواجهة منفصلة وفق نموذج Lazarus & Folkman ولا تُجمع في درجة واحدة أبداً، بينما يقيس CD-RISC-10 (10 بنود) المرونة النفسية أحادية البُعد (0–40).',
      en: 'Brief-COPE (28 items / 14 subscales) reports 3 separate coping domains (Lazarus & Folkman) and is NEVER summed into one score; CD-RISC-10 (10 items) captures unidimensional resilience (0–40).',
    },
    reliabilitySummary: {
      ar: 'جميع البنود موجبة الاتجاه في الأداتين، لذا يُفعّل فحص الانحراف المعياري الداخلي (رصد نمط الموافقة الدائمة) بالربط مع الفصل 0 قبل التفسير.',
      en: 'All items in both instruments are positively keyed, so within-person SD straight-lining checks link directly to Chapter 0 before interpretation.',
    },
    arabicValidationStudies: [
      {
        citation: 'Carver (1997), IJBM 4(1), 92–100 · Campbell-Sills & Stein (2007), JTS 20(6), 1019–1028.',
        sampleSummary: {
          ar: 'Brief-COPE متاح للبحث والتعليم مع الاستشهاد؛ CD-RISC-10 محمي بحقوق نشر Connor & Davidson ويتطلب إذناً كتابياً للنشر التجاري.',
          en: 'Brief-COPE is free for research/education with citation; CD-RISC-10 is © Connor & Davidson and requires written commercial permission.',
        },
        notes: {
          ar: 'يُقرأ المجال التجنّبي (الإنكار، التشتيت، الانسحاب، لوم الذات، التعاطي المهدّئ) كمؤشر إنذار وصفي غير تشخيصي فقط.',
          en: 'Avoidant coping subscales are framed purely as non-diagnostic early reflection cues, never clinical labels.',
        },
      },
    ],
    descriptiveBandsMean1to5: {
      low: { min: 1.0, max: 2.0, label: { ar: 'منخفض (وصفي)', en: 'Low (Descriptive)' } },
      moderate: { min: 2.1, max: 3.0, label: { ar: 'متوسط (وصفي)', en: 'Moderate (Descriptive)' } },
      high: { min: 3.1, max: 4.0, label: { ar: 'مرتفع (وصفي)', en: 'High (Descriptive)' } },
      disclaimer: {
        ar: 'إطار وصفي غير تشخيصي: يُحظر جمع مقاييس Brief-COPE الـ 14 في رقم واحد؛ تُعرض المجالات الثلاثة ومؤشر CD-RISC-10 منفصلة مع توحيد المعايير بين الجنسين.',
        en: 'Non-diagnostic descriptive frame: never sum the 14 Brief-COPE subscales into one total; report the 3 domains and CD-RISC-10 separately with uniform cross-sex scoring.',
      },
    },
    license: {
      status: 'permission_required',
      copyrightNotice: 'Brief-COPE (Carver, 1997) · CD-RISC-10 © Connor & Davidson',
      commercialActionNote: {
        ar: 'قبل الطباعة التجارية: راجع شرط النشر التجاري لـ Brief-COPE واحصل على إذن كتابي رسمي من Connor & Davidson لاستخدام CD-RISC-10 أو نصه العربي المعتمد.',
        en: 'Before commercial release: confirm Brief-COPE commercial terms and obtain written permission from Connor & Davidson for CD-RISC-10.',
      },
    },
    domains: [
      {
        id: 'problem_focused',
        label: { ar: 'المواجهة المركّزة على المشكلة (4 مقاييس فرعية)', en: 'Problem-Focused Coping (4 subscales)' },
        itemNumbers: [1, 2, 3, 4, 5, 6, 7, 8],
        reverseItemNumbers: [],
      },
      {
        id: 'emotion_focused',
        label: { ar: 'المواجهة المركّزة على الانفعال (5 مقاييس فرعية)', en: 'Emotion-Focused Coping (5 subscales)' },
        itemNumbers: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
        reverseItemNumbers: [],
      },
      {
        id: 'avoidant_coping',
        label: { ar: 'المواجهة التجنّبية (5 مقاييس فرعية)', en: 'Avoidant Coping (5 subscales)' },
        itemNumbers: [19, 20, 21, 22, 23, 24, 25, 26, 27, 28],
        reverseItemNumbers: [],
        safeTerminologyNote: {
          ar: 'تُعرض مؤشرات الهروب والتسويف ولوم الذات كعادات قابلة للتغيير دون أحكام أو تشخيص.',
          en: 'Present avoidance and self-blame purely as changeable habits without judgment or diagnosis.',
        },
      },
    ],
  },
  values: {
    chapterId: 'values',
    instrumentCode: 'PVQ-21 + BPNSFS',
    fullName: {
      ar: 'استبيان صورة القيم (PVQ-21) ومؤشر الاحتياجات النفسية الأساسية (BPNSFS)',
      en: 'Portrait Values Questionnaire (PVQ-21) & Basic Psychological Need Satisfaction/Frustration (BPNSFS)',
    },
    authors: 'Shalom H. Schwartz (2003) · Beiwen Chen, Maarten Vansteenkiste et al. (2015)',
    primaryCitation:
      'Schwartz, S. H. (2003). A proposal for measuring value orientations across nations (ESS Core Module).',
    secondaryCitation:
      'Chen, B., Vansteenkiste, M., Beyers, W., Boone, L., Deci, E. L., et al. (2015). Basic psychological need satisfaction, need frustration, and need strength across four cultures. Motivation and Emotion, 39, 216–236.',
    itemCount: 45,
    scaleRange: [1, 6],
    normalizedRange: [0, 100],
    reverseRuleFormula: 'PVQ-21: scored = 7 - raw, then MRAT centering (scored - personMean); BPNSFS: 6 separate scores (Satisfaction & Frustration per need)',
    acquiescenceBalanced: false,
    reverseItemNumbers: [],
    facetReportingMinSampleSize: 1,
    uniformCrossSexScoring: true,
    constructFramingNote: {
      ar: 'PVQ-21 (21 بنداً، سلم 1–6 معكوس الأصل) يجمع 10 قيم ضمن 4 أبعاد عليا مع توصية بتمركز MRAT؛ وBPNSFS (24 بنداً، سلم 1–5) يحسب 6 درجات منفصلة (الإشباع والإحباط للاستقلالية والكفاءة والارتباط) دون دمج.',
      en: 'PVQ-21 (21 items, originally inverted 1–6 scale) spans 4 higher-order dimensions with MRAT centering; BPNSFS (24 items, 1–5) computes 6 separate scores (Satisfaction vs. Frustration) never merged into one.',
    },
    reliabilitySummary: {
      ar: 'يعكس PVQ-21 أولاً بقاعدة (7 − raw) ثم يُطبّق MRAT centering عند المقارنة بين القيم لتحييد تحيّز نمط الاستجابة. يرتبط الفصل بتنبيه المثالية الاجتماعية في الفصل 0.',
      en: 'PVQ-21 is reversed via (7 − raw) before optional MRAT centering to control scale-use bias. Linked to Chapter 0 social desirability checks.',
    },
    arabicValidationStudies: [
      {
        citation: 'Schwartz (2003), ESS Core Module · Chen et al. (2015), Motivation and Emotion, 39, 216–236.',
        sampleSummary: {
          ar: 'PVQ-21 متاح بحثياً وتعليمياً عبر المسح الاجتماعي الأوروبي (ESS)؛ BPNSFS متاح للاستخدام البحثي مع الاستشهاد بالمصدر الأصلي.',
          en: 'PVQ-21 is available for research/education via ESS; BPNSFS is available for research with proper citation.',
        },
        notes: {
          ar: 'نسخة PVQ-21 الأصلية تستخدم صيغاً جندرية؛ لذا يُراعى تكييف حيادي كامل عند اختيار «غير محدد».',
          en: 'Original PVQ-21 uses gendered wording; Youth edition enforces fully neutral phrasing when sex is unspecified.',
        },
      },
    ],
    descriptiveBandsMean1to5: {
      low: { min: 1.0, max: 2.5, label: { ar: 'منخفض (وصفي)', en: 'Low (Descriptive)' } },
      moderate: { min: 2.6, max: 4.4, label: { ar: 'متوسط (وصفي)', en: 'Moderate (Descriptive)' } },
      high: { min: 4.5, max: 6.0, label: { ar: 'مرتفع (وصفي)', en: 'High (Descriptive)' } },
      disclaimer: {
        ar: 'إطار وصفي غير تشخيصي: إشباع الاحتياجات النفسية وإحباطها مساران نفسيان مختلفان ولا يُجمعان في رقم واحد، وتُعرض الأبعاد القيمية الأربع منفصلة مع توحيد المعايير بين الجنسين.',
        en: 'Non-diagnostic descriptive frame: need satisfaction and frustration are distinct tracks (never merged), and the 4 higher-order value dimensions remain distinct across uniform cross-sex scoring.',
      },
    },
    license: {
      status: 'research_free_commercial_permission_required',
      copyrightNotice: 'PVQ-21 (ESS / Schwartz, 2003) · BPNSFS (Chen et al., 2015)',
      commercialActionNote: {
        ar: 'قبل النشر التجاري: تحقق من شروط النشر التجاري لـ ESS (PVQ-21) ومؤلفي BPNSFS، وراجع حيادية الصياغات العربية للخيارات الثلاثة للجنس.',
        en: 'Before commercial release: verify commercial terms for ESS PVQ-21 and BPNSFS and audit Arabic gender-neutral wording.',
      },
    },
    domains: [
      {
        id: 'openness_to_change',
        label: { ar: 'الانفتاح على التغيير (التوجيه الذاتي، التحفيز، المتعة)', en: 'Openness to Change' },
        itemNumbers: [1, 6, 10, 11, 15, 21],
        reverseItemNumbers: [],
      },
      {
        id: 'self_enhancement',
        label: { ar: 'تعزيز الذات (الإنجاز، القوة)', en: 'Self-Enhancement' },
        itemNumbers: [2, 4, 13, 17],
        reverseItemNumbers: [],
      },
      {
        id: 'self_transcendence',
        label: { ar: 'تجاوز الذات (الكونية، الإحسان)', en: 'Self-Transcendence' },
        itemNumbers: [3, 8, 12, 18, 19],
        reverseItemNumbers: [],
      },
      {
        id: 'conservation',
        label: { ar: 'المحافظة والاستقرار (الأمان، الامتثال، التقليد)', en: 'Conservation' },
        itemNumbers: [5, 7, 9, 14, 16, 20],
        reverseItemNumbers: [],
      },
    ],
  },
  childhood: {
    chapterId: 'childhood',
    instrumentCode: 'PBI + ACEs-10',
    fullName: {
      ar: 'مقياس الارتباط الوالدي (PBI) ومؤشر الخبرات السلبية في الطفولة (ACEs-10)',
      en: 'Parental Bonding Instrument (PBI) & Adverse Childhood Experiences (ACEs-10)',
    },
    authors: 'Gordon Parker, Hilary Tupling, & L. B. Brown (1979) · Vincent J. Felitti, Robert F. Anda et al. (1998)',
    primaryCitation:
      'Parker, G., Tupling, H., & Brown, L. B. (1979). A Parental Bonding Instrument. British Journal of Psychology, 52(1), 1–10.',
    secondaryCitation:
      'Felitti, V. J., Anda, R. F., et al. (1998). Relationship of childhood abuse and household dysfunction to many of the leading causes of death in adults. American Journal of Preventive Medicine, 14(4), 245–258.',
    itemCount: 35,
    scaleRange: [0, 3],
    normalizedRange: [0, 100],
    reverseRuleFormula: 'PBI: reverse = 3 - raw; Care (0–36) & Overprotection (0–39) separate. ACEs-10: binary sum (0–10), normalized (sum / 10) * 100',
    acquiescenceBalanced: true,
    reverseItemNumbers: [],
    facetReportingMinSampleSize: 1,
    uniformCrossSexScoring: true,
    constructFramingNote: {
      ar: 'تُقرأ الرعاية (Care) والحماية المفرطة (Overprotection) منفصلَتين ضمن خريطة الأنماط الأربعة دون لوم الأسرة. أما ACEs-10 فمسح استكشافي غير تشخيصي للوعي والدعم ويرتبط مباشرة بدليل الدعم (ص 198) عند ارتفاعه.',
      en: 'Care and Overprotection are always kept separate on the 4-quadrant bonding map without blaming family. ACEs-10 is strictly non-diagnostic awareness screening and links directly to the Support Guide (p. 198) when elevated.',
    },
    reliabilitySummary: {
      ar: 'يتيح الفصل اختيار «مقدّم الرعاية الرئيسي» (أم / أب / غير ذلك) مع ربط مباشر بتنبيه الفصل 0 عند رصد إجابات متطرفة متسقة أو مثالية دفاعية مبالغ فيها.',
      en: 'Supports choosing primary caregiver (mother / father / other) and links directly to Chapter 0 for extreme or overly idealized response patterns.',
    },
    arabicValidationStudies: [
      {
        citation: 'Parker et al. (1979), BJP 52(1), 1–10 · Felitti et al. (1998), AJPM 14(4), 245–258.',
        sampleSummary: {
          ar: 'PBI متاح بحثياً وأكاديمياً (مع مراجعة شروط Black Dog Institute للنشر التجاري)؛ ACEs-10 مؤشر مسح بحثي منشور في النطاق العلمي العام.',
          en: 'PBI is available for academic research (verify Black Dog Institute commercial terms); ACEs-10 is a published scientific screening index.',
        },
        notes: {
          ar: 'يُحظر عرض درجة ACEs-10 كحُكم أو قدرٍ حتمي أو تشخيص نفسي؛ تُعرض فقط كمدخل رقيق للوعي وإحالة للدعم عند الحاجة.',
          en: 'ACEs-10 must never be framed as destiny, judgment, or diagnosis—only as a gentle awareness prompt with support referral.',
        },
      },
    ],
    descriptiveBandsMean1to5: {
      low: { min: 0.0, max: 1.0, label: { ar: 'منخفض (وصفي)', en: 'Low (Descriptive)' } },
      moderate: { min: 1.1, max: 2.0, label: { ar: 'متوسط (وصفي)', en: 'Moderate (Descriptive)' } },
      high: { min: 2.1, max: 3.0, label: { ar: 'مرتفع (وصفي)', en: 'High (Descriptive)' } },
      disclaimer: {
        ar: 'تنبيه أمان غير تشخيصي: لا تُدمج الرعاية والحماية المفرطة في رقم واحد، ولا يُعد مؤشر ACEs-10 تشخيصاً سريرياً. عند ارتفاع المؤشرات يُحيل الكتاب تلقائياً لدليل الدعم المختص (ص 198).',
        en: 'Non-diagnostic safety notice: Care and Overprotection are never merged, and ACEs-10 is never a clinical diagnosis. Elevated indices link to the Support Guide (p. 198).',
      },
    },
    license: {
      status: 'research_free_commercial_permission_required',
      copyrightNotice: 'PBI (Parker et al., 1979 / Black Dog Institute) · ACEs-10 (Felitti et al., 1998)',
      commercialActionNote: {
        ar: 'قبل النشر التجاري: راجع شرط Black Dog Institute لاستخدام PBI ووثّق مصدر ACEs-10 وإطار الأمان غير التشخيصي وربط صفحة الدعم 198.',
        en: 'Before commercial release: confirm Black Dog Institute terms for PBI and retain the ACEs-10 citation and p. 198 support-guide referral.',
      },
    },
    domains: [
      {
        id: 'care',
        label: { ar: 'الرعاية والدفء العاطفي (PBI — 12 بنداً)', en: 'Parental Care (PBI — 12 items)' },
        itemNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        reverseItemNumbers: [],
      },
      {
        id: 'overprotection',
        label: { ar: 'الحماية المفرطة والتدخل (PBI — 13 بنداً)', en: 'Parental Overprotection (PBI — 13 items)' },
        itemNumbers: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
        reverseItemNumbers: [],
      },
    ],
  },
  adolescence: {
    chapterId: 'adolescence',
    instrumentCode: 'DIDS + EOM-EIS',
    fullName: {
      ar: 'مقياس أبعاد تطوّر الهوية (DIDS) وإطار حالات الهوية (EOM-EIS)',
      en: 'Dimensions of Identity Development Scale (DIDS) & Identity Status Frame (EOM-EIS)',
    },
    authors: 'Elisabetta Crocetti, Monica Rubini, & Wim Meeus (2008) · James E. Marcia (1966)',
    primaryCitation:
      'Crocetti, E., Rubini, M., & Meeus, W. (2008). Capturing the dynamics of identity formation in various ethnic groups: Development and validation of a three-dimensional model. Journal of Research on Adolescence, 18(4), 679–696.',
    secondaryCitation:
      'Marcia, J. E. (1966). Development and validation of ego-identity status. Journal of Personality and Social Psychology, 3(5), 551–558.',
    itemCount: 25,
    scaleRange: [1, 5],
    normalizedRange: [0, 100],
    reverseRuleFormula: '5 separate process means (Commitment, In-Depth Exploration, Reconsideration, Identification with Commitment, Ruminative Exploration); normalized_100 = ((mean - 1) / 4) * 100',
    acquiescenceBalanced: false,
    reverseItemNumbers: [],
    facetReportingMinSampleSize: 1,
    uniformCrossSexScoring: true,
    constructFramingNote: {
      ar: 'تُحسب العمليات الخمس في DIDS (5 × 5 بنود) مستقلة تماماً دون جمعها في رقم واحد، لأن «إعادة النظر» و«الاستكشاف المشتّت» يختلفان نوعياً عن «الالتزام»، مع إطار استكشافي لحالات الهوية لدى مارسيا.',
      en: 'All 5 DIDS identity processes (5 items each) are scored independently—NEVER summed into one score—because Reconsideration and Ruminative Exploration differ qualitatively from Commitment.',
    },
    reliabilitySummary: {
      ar: 'يرتبط الفصل بفحص الفصل 0 لرصد أي تناقض بين ادّعاء حسم عالٍ في الالتزام وارتفاع الاستكشاف المجترّ أو المشتّت.',
      en: 'Linked to Chapter 0 to flag tension between claimed strong Commitment and elevated Ruminative Exploration.',
    },
    arabicValidationStudies: [
      {
        citation: 'Crocetti et al. (2008), JRA 18(4), 679–696 · Marcia (1966), JPSP 3(5), 551–558.',
        sampleSummary: {
          ar: 'DIDS متاح للأغراض البحثية والأكاديمية مع الاستشهاد؛ يُراجع النشر التجاري لنسخة EOM-EIS / SIDQ مع أصحاب الحقوق.',
          en: 'DIDS is available for academic research with citation; verify commercial rights for any specific EOM-EIS / SIDQ adaptation.',
        },
        notes: {
          ar: 'تُفسَّر إعادة النظر في أوائل العشرينيات كمرحلة نضج طبيعية لا اضطراباً مزمناً.',
          en: 'Reconsideration in the early twenties is framed as healthy development, never chronic disorder.',
        },
      },
    ],
    descriptiveBandsMean1to5: {
      low: { min: 1.0, max: 2.4, label: { ar: 'منخفض (وصفي)', en: 'Low (Descriptive)' } },
      moderate: { min: 2.5, max: 3.9, label: { ar: 'متوسط (وصفي)', en: 'Moderate (Descriptive)' } },
      high: { min: 4.0, max: 5.0, label: { ar: 'مرتفع (وصفي)', en: 'High (Descriptive)' } },
      disclaimer: {
        ar: 'إطار وصفي غير تشخيصي: لا تُجمع عمليات الهوية الخمس في درجة واحدة؛ تُعرض مستقلة مع توحيد المعايير بين الجنسين وصياغة حيادية عند عدم التحديد.',
        en: 'Non-diagnostic descriptive frame: the 5 identity processes are never summed into one score; uniform cross-sex scoring and neutral wording apply.',
      },
    },
    license: {
      status: 'research_free_commercial_permission_required',
      copyrightNotice: 'DIDS (Crocetti et al., 2008) · EOM-EIS (Adams et al. / Marcia, 1966)',
      commercialActionNote: {
        ar: 'قبل النشر التجاري: راجع شروط الاستخدام التجاري مع مؤلفي DIDS وتحقق من حقوق نسخة EOM-EIS / SIDQ المحدّدة عند تضمين أي بنود حرفية.',
        en: 'Before commercial release: confirm commercial permissions with DIDS authors and check EOM-EIS / SIDQ rights before quoting verbatim items.',
      },
    },
    domains: [
      {
        id: 'commitment',
        label: { ar: 'الالتزام (Commitment)', en: 'Commitment' },
        itemNumbers: [1, 2, 3, 4, 5],
        reverseItemNumbers: [],
      },
      {
        id: 'in_depth_exploration',
        label: { ar: 'الاستكشاف المتعمّق (In-Depth Exploration)', en: 'In-Depth Exploration' },
        itemNumbers: [6, 7, 8, 9, 10],
        reverseItemNumbers: [],
      },
      {
        id: 'reconsideration',
        label: { ar: 'إعادة النظر (Reconsideration)', en: 'Reconsideration of Commitment' },
        itemNumbers: [11, 12, 13, 14, 15],
        reverseItemNumbers: [],
      },
      {
        id: 'identification_with_commitment',
        label: { ar: 'التماهي مع الالتزام (Identification)', en: 'Identification with Commitment' },
        itemNumbers: [16, 17, 18, 19, 20],
        reverseItemNumbers: [],
      },
      {
        id: 'ruminative_exploration',
        label: { ar: 'الاستكشاف المشتّت/المجترّ (Ruminative)', en: 'Ruminative Exploration' },
        itemNumbers: [21, 22, 23, 24, 25],
        reverseItemNumbers: [],
      },
    ],
  },
  'ext-validity': {
    chapterId: 'ext-validity',
    instrumentCode: 'BIDR-16 / MCSDS',
    fullName: {
      ar: 'طبقة الصدق والاتساق والمثالية الدفاعية (الفصل 0)',
      en: 'Validity, Consistency & Defensive Perfectionism Layer (Chapter 0)',
    },
    authors: 'Paulhus (BIDR-16) · Crowne & Marlowe (MCSDS) — reference framework',
    primaryCitation:
      'Paulhus, D. L. (1998). Balanced Inventory of Desirable Responding (BIDR-16) — reference framework for response-style control.',
    secondaryCitation:
      'Crowne, D. P., & Marlowe, D. (1960). A new scale of social desirability independent of psychopathology (MCSDS).',
    itemCount: 10,
    scaleRange: [0, 4],
    normalizedRange: [0, 100],
    reverseRuleFormula: 'reversed = 4 - raw; normalized_100 = (sum / (N * 4)) * 100; linked to within-person SD straight-lining checks',
    acquiescenceBalanced: true,
    reverseItemNumbers: [],
    facetReportingMinSampleSize: 1,
    uniformCrossSexScoring: true,
    constructFramingNote: {
      ar: 'طبقة تحقق تمهيدية غير اتهامية خارج ترقيم الفصول 1–9: ترصد التناقض الظاهري أو المثالية الدفاعية أو نمط الموافقة الدائمة (SD ≈ 0) وتفعّل تنبيه قراءة هادئاً دون إلغاء تجربة القارئ.',
      en: 'Non-accusatory preliminary verification layer outside Chapters 1–9 numbering: monitors opposing-item variance, defensive perfectionism, and straight-lining (SD ≈ 0) to trigger a gentle reading note without blocking the book.',
    },
    reliabilitySummary: {
      ar: '10 بنود بمقياس 0–4 تتحقق من الصدق والاتساق الداخلي وترتبط بكل الفصول 1–9 والبطارية الموسّعة (EC · EM · PR · TS · AB · DS).',
      en: '10 items on the 0–4 Likert scale checking honesty and internal consistency across Chapters 1–9 and the Extended Battery (EC · EM · PR · TS · AB · DS).',
    },
    arabicValidationStudies: [
      {
        citation: 'Paulhus (BIDR-16) / Crowne & Marlowe (MCSDS) — internal methodological adaptation.',
        sampleSummary: {
          ar: 'طبقة مرجعية داخلية مصمّمة خصيصاً لنسخة الشباب دون نسخ حرفي لبنود محمية.',
          en: 'Internal methodological layer designed for the Youth edition with zero verbatim copyrighted items.',
        },
        notes: {
          ar: 'تظهر النتائج بلغة الموقع المختارة (العربية أو الإنجليزية) وبصياغة حيادية عند عدم تحديد الجنس.',
          en: 'Outputs follow the active site language (AR or EN) with neutral phrasing when sex is unspecified.',
        },
      },
    ],
    descriptiveBandsMean1to5: {
      low: { min: 0.0, max: 1.3, label: { ar: 'منخفض (وصفي)', en: 'Low (Descriptive)' } },
      moderate: { min: 1.4, max: 2.6, label: { ar: 'متوسط (وصفي)', en: 'Moderate (Descriptive)' } },
      high: { min: 2.7, max: 4.0, label: { ar: 'مرتفع (وصفي)', en: 'High (Descriptive)' } },
      disclaimer: {
        ar: 'تنبيه منهجي لطيف لا يُعد حكماً أو اتهاماً أو تشخيصاً؛ يهدف فقط لتفسير الفصول 1–9 بوعي أهدأ ودقة أعلى.',
        en: 'Gentle methodological note—never a judgment, accusation, or diagnosis—supporting calmer, more accurate reading of Chapters 1–9.',
      },
    },
    license: {
      status: 'internal_educational',
      copyrightNotice: 'Internal educational layer inspired by BIDR-16 / MCSDS principles',
      commercialActionNote: {
        ar: 'لا يتضمن هذا الفصل أي نصوص حرفية محمية؛ يبقى إطار التحقق الداخلي مرتبطاً بالفصول 1–9 والبطارية الموسّعة.',
        en: 'Contains no verbatim copyrighted items; remains linked to Chapters 1–9 and the Extended Battery.',
      },
    },
    domains: [
      {
        id: 'surface_honesty',
        label: { ar: 'الصدق الظاهري', en: 'Surface Honesty' },
        itemNumbers: [1, 2, 3],
        reverseItemNumbers: [],
      },
      {
        id: 'internal_consistency',
        label: { ar: 'الاتساق الداخلي', en: 'Internal Consistency' },
        itemNumbers: [4, 5, 6],
        reverseItemNumbers: [],
      },
      {
        id: 'defensive_perfectionism',
        label: { ar: 'المثالية الدفاعية', en: 'Defensive Perfectionism' },
        itemNumbers: [7, 8, 9, 10],
        reverseItemNumbers: [],
      },
    ],
  },
  adulthood: {
    chapterId: 'adulthood',
    instrumentCode: 'CAAS + GSES',
    fullName: {
      ar: 'مقياس قابلية التكيّف المهني (CAAS) ومقياس الكفاءة الذاتية العامة (GSES)',
      en: 'Career Adapt-Abilities Scale (CAAS) & General Self-Efficacy Scale (GSES)',
    },
    authors: 'Mark L. Savickas & Erik J. Porfeli (2012) · Ralf Schwarzer & Matthias Jerusalem (1995)',
    primaryCitation:
      'Savickas, M. L., & Porfeli, E. J. (2012). Career Adapt-Abilities Scale: Construction, reliability, and measurement equivalence across 13 countries. Journal of Vocational Behavior, 80(3), 661–673.',
    secondaryCitation:
      'Schwarzer, R., & Jerusalem, M. (1995). Generalized Self-Efficacy Scale. In Measures in Health Psychology: A User’s Portfolio.',
    itemCount: 34,
    scaleRange: [1, 5],
    normalizedRange: [0, 100],
    reverseRuleFormula: 'CAAS: 4 separate dimensions (Concern, Control, Curiosity, Confidence) normalized 0–100; GSES: 10 items on 1–4 normalized 0–100',
    acquiescenceBalanced: false,
    reverseItemNumbers: [],
    facetReportingMinSampleSize: 1,
    uniformCrossSexScoring: true,
    constructFramingNote: {
      ar: 'تُحسب أبعاد التكيّف المهني الأربعة في CAAS (الاهتمام، السيطرة، الفضول، الثقة) منفصلة تماماً بجانب مؤشر GSES للكفاءة الذاتية العامة دون خلطها في رقم واحد.',
      en: 'The 4 CAAS dimensions (Concern, Control, Curiosity, Confidence) are scored separately alongside GSES general self-efficacy—never blurred into one composite score.',
    },
    reliabilitySummary: {
      ar: 'CAAS (24 بنداً = 4 × 6، سلم 1–5) + GSES (10 بنود أحادية البُعد، سلم 1–4) مع تحويل خطي موحّد إلى 0–100 وربط بفحص الفصل 0.',
      en: 'CAAS (24 items = 4 × 6, scale 1–5) + GSES (10 unidimensional items, scale 1–4), linearly normalized to 0–100 and linked to Chapter 0.',
    },
    arabicValidationStudies: [
      {
        citation: 'Savickas & Porfeli (2012), JVB 80(3), 661–673 · Schwarzer & Jerusalem (1995).',
        sampleSummary: {
          ar: 'إطار قياسي محكّم عالمياً لبناء المسار الدراسي والمهني واتخاذ القرار الأول لدى الشباب.',
          en: 'Internationally validated framework for young-adult academic, career, and decision readiness.',
        },
        notes: {
          ar: 'تُقدَّم التوصيات باللغة النشطة في الموقع (العربية أو الإنجليزية) وبصياغة حيادية عند عدم تحديد الجنس.',
          en: 'Guidance renders strictly in the active site language (AR or EN) with neutral phrasing when sex is unspecified.',
        },
      },
    ],
    descriptiveBandsMean1to5: {
      low: { min: 1.0, max: 2.4, label: { ar: 'منخفض (وصفي)', en: 'Low (Descriptive)' } },
      moderate: { min: 2.5, max: 3.9, label: { ar: 'متوسط (وصفي)', en: 'Moderate (Descriptive)' } },
      high: { min: 4.0, max: 5.0, label: { ar: 'مرتفع (وصفي)', en: 'High (Descriptive)' } },
      disclaimer: {
        ar: 'إطار وصفي غير تشخيصي: تبقى أبعاد CAAS الأربعة ومؤشر GSES منفصلة مع توحيد المعايير بين الجنسين ومراجعة التراخيص قبل إدراج نصوص حرفية.',
        en: 'Non-diagnostic descriptive frame: the 4 CAAS dimensions and GSES remain separate with uniform cross-sex scoring; verify permissions before verbatim publication.',
      },
    },
    license: {
      status: 'research_free_commercial_permission_required',
      copyrightNotice: 'CAAS (Savickas & Porfeli, 2012) · GSES (Schwarzer & Jerusalem, 1995)',
      commercialActionNote: {
        ar: 'قبل النشر التجاري: أرفق النسخ الرسمية المعتمدة لـ CAAS وGSES وراجع شروط الاستخدام التجاري مع أصحاب الحقوق.',
        en: 'Before commercial release: archive official CAAS and GSES forms and verify commercial permission terms.',
      },
    },
    domains: [
      {
        id: 'concern',
        label: { ar: 'الاهتمام بالمستقبل (Concern)', en: 'Career Concern' },
        itemNumbers: [1, 2, 3, 4, 5, 6],
        reverseItemNumbers: [],
      },
      {
        id: 'control',
        label: { ar: 'السيطرة والقرار (Control)', en: 'Career Control' },
        itemNumbers: [7, 8, 9, 10, 11, 12],
        reverseItemNumbers: [],
      },
      {
        id: 'curiosity',
        label: { ar: 'الفضول والاستكشاف (Curiosity)', en: 'Career Curiosity' },
        itemNumbers: [13, 14, 15, 16, 17, 18],
        reverseItemNumbers: [],
      },
      {
        id: 'confidence',
        label: { ar: 'الثقة وتجاوز العقبات (Confidence)', en: 'Career Confidence' },
        itemNumbers: [19, 20, 21, 22, 23, 24],
        reverseItemNumbers: [],
      },
    ],
  },
  'trauma-reflection': {
    chapterId: 'trauma-reflection',
    instrumentCode: 'ERQ + PCL-5 Frame',
    fullName: {
      ar: 'مقياس تنظيم الانفعال (ERQ) وإطار مسح استكشافي غير تشخيصي للخبرات الصعبة',
      en: 'Emotion Regulation Questionnaire (ERQ) & Non-Diagnostic Difficult-Experiences Frame',
    },
    authors: 'James J. Gross & Oliver P. John (2003) · Non-diagnostic educational screening frame',
    primaryCitation:
      'Gross, J. J., & John, O. P. (2003). Individual differences in two emotion regulation processes: Implications for affect, relationships, and well-being. Journal of Personality and Social Psychology, 85(2), 348–362.',
    secondaryCitation:
      'Non-diagnostic educational reference framing distinct from clinical PCL-5 assessment — mandatory Support Guide referral (p. 198).',
    itemCount: 10,
    scaleRange: [1, 7],
    normalizedRange: [0, 100],
    reverseRuleFormula: 'ERQ: 2 separate dimensions (Cognitive Reappraisal 6 items, Expressive Suppression 4 items) linearly normalized 0–100; NEVER summed',
    acquiescenceBalanced: false,
    reverseItemNumbers: [],
    facetReportingMinSampleSize: 1,
    uniformCrossSexScoring: true,
    constructFramingNote: {
      ar: 'تُحسب «إعادة التقييم المعرفي» (6 بنود) و«الكبت التعبيري» (4 بنود) منفصلَتين تماماً دون جمعهما. يُفصل المسح التثقيفي للخبرات الصعبة تماماً عن التشخيص السريري مع إحالة صريحة لدليل الدعم المختص (ص 198) عند ارتفاع مؤشرات الضيق.',
      en: 'Cognitive Reappraisal (6 items) and Expressive Suppression (4 items) are NEVER merged. Educational screening for difficult experiences is strictly separated from clinical diagnosis, with mandatory Support Guide referral (p. 198) when distress rises.',
    },
    reliabilitySummary: {
      ar: 'مقياس ليكرت سباعي (1–7) مع تحويل خطي إلى 0–100 وربط مباشر بالفصل 0 وإحالة إلزامية لدليل الدعم المختص (ص 198) عند الحاجة.',
      en: '7-point Likert scale (1–7) linearly normalized to 0–100, linked to Chapter 0 and paired with mandatory Support Guide referral (p. 198) when elevated.',
    },
    arabicValidationStudies: [
      {
        citation: 'Gross & John (2003), JPSP 85(2), 348–362.',
        sampleSummary: {
          ar: 'ERQ أداة بحثية واسعة الاستخدام لقياس أسلوبَي تنظيم الانفعال؛ يُصاحبها في الكتاب تأطير أمان غير تشخيصي فقط.',
          en: 'ERQ is a widely cited research tool for two distinct regulation strategies; paired here strictly with non-diagnostic safety framing.',
        },
        notes: {
          ar: 'تُحترم لغة الموقع المختارة (العربية أو الإنجليزية) بالكامل في جميع التنبيهات والإحالات، مع صياغة حيادية عند عدم تحديد الجنس.',
          en: 'All notices and referrals strictly follow the active site language (AR or EN), with neutral phrasing when sex is unspecified.',
        },
      },
    ],
    descriptiveBandsMean1to5: {
      low: { min: 1.0, max: 2.9, label: { ar: 'منخفض (وصفي)', en: 'Low (Descriptive)' } },
      moderate: { min: 3.0, max: 4.9, label: { ar: 'متوسط (وصفي)', en: 'Moderate (Descriptive)' } },
      high: { min: 5.0, max: 7.0, label: { ar: 'مرتفع (وصفي)', en: 'High (Descriptive)' } },
      disclaimer: {
        ar: 'تنبيه أمان إلزامي غير تشخيصي: لا يُجمع بُعدا ERQ في درجة واحدة، ولا يغني هذا الفصل عن تقييم مختص مرخّص. عند ارتفاع الضيق راجع دليل الدعم المختص (ص 198).',
        en: 'Mandatory non-diagnostic safety notice: never combine the two ERQ subscales, and never treat this chapter as clinical diagnosis. Consult the Support Guide (p. 198) when distress rises.',
      },
    },
    license: {
      status: 'research_free_commercial_permission_required',
      copyrightNotice: 'ERQ (Gross & John, 2003) · Internal non-diagnostic safety frame',
      commercialActionNote: {
        ar: 'قبل النشر التجاري: أرفق المرجع الرسمي لـ ERQ وتأكد من إبقاء الفصل غير تشخيصي مع إحالة صريحة لدليل الدعم (ص 198).',
        en: 'Before commercial release: archive the official ERQ source and preserve non-diagnostic framing with the p. 198 Support Guide referral.',
      },
    },
    domains: [
      {
        id: 'cognitive_reappraisal',
        label: { ar: 'إعادة التقييم المعرفي (6 بنود)', en: 'Cognitive Reappraisal (6 items)' },
        itemNumbers: [1, 3, 5, 7, 8, 10],
        reverseItemNumbers: [],
      },
      {
        id: 'expressive_suppression',
        label: { ar: 'الكبت التعبيري (4 بنود)', en: 'Expressive Suppression (4 items)' },
        itemNumbers: [2, 4, 6, 9],
        reverseItemNumbers: [],
      },
    ],
  },
};

export interface Bfi2sDomainScore {
  id: string;
  label: BilingualText;
  answeredCount: number;
  totalItems: number;
  mean1to5: number | null;
  score0to100: number | null;
  descriptiveBand: 'low' | 'moderate' | 'high' | 'unanswered';
  arabicAlpha?: number;
  safeTerminologyNote?: BilingualText;
}

export interface Bfi2sScoreResult {
  instrumentCode: 'BFI-2-S';
  domains: Bfi2sDomainScore[];
  answeredCount: number;
  totalItems: 30;
  /** Strictly true unless caller explicitly passes a research sampleSize >= 400. */
  facetsSuppressed: boolean;
  uniformCrossSexScoring: true;
  disclaimer: BilingualText;
}

export function getBfi2sDescriptiveBand(
  mean1to5: number | null,
): 'low' | 'moderate' | 'high' | 'unanswered' {
  if (mean1to5 === null || !Number.isFinite(mean1to5)) return 'unanswered';
  if (mean1to5 >= 3.5) return 'high';
  if (mean1to5 <= 2.0) return 'low';
  return 'moderate';
}

export function getDescriptiveBandLabel(
  band: 'low' | 'moderate' | 'high' | 'unanswered',
  lang: Language,
): string {
  const map = {
    low: { ar: 'منخفض (وصفي)', en: 'Low (Descriptive)' },
    moderate: { ar: 'متوسط (وصفي)', en: 'Moderate (Descriptive)' },
    high: { ar: 'مرتفع (وصفي)', en: 'High (Descriptive)' },
    unanswered: { ar: 'لم يُجب بعد', en: 'Not Answered' },
  };
  return map[band][lang];
}

/**
 * Pure, research-validated domain-level BFI-2-S scorer using official reverse keys
 * (`[1, 3, 7, 8, 10, 14, 17, 19, 20, 21, 24, 26, 27, 28, 30]`).
 * - Accepts 1–5 Likert responses keyed by 1..30 (`responses[itemNumber]`).
 * - Applies `corrected = 6 - raw` for reverse-keyed items.
 * - Reports domain-level mean (1–5) and normalized score (0–100) uniformly across sexes.
 * - Enforces Soto & John's N >= 400 rule by suppressing 2-item facet scores for individuals.
 */
export function scoreBfi2sResponses(
  responses: Record<number, number | undefined>,
  options?: { sampleSize?: number },
): Bfi2sScoreResult {
  const spec = PSYCHOMETRIC_SPECS.personality;
  const reverseSet = new Set(spec.reverseItemNumbers);
  const sampleSize = options?.sampleSize ?? 1;
  let totalAnswered = 0;

  const domains: Bfi2sDomainScore[] = spec.domains.map((domain) => {
    let sum = 0;
    let count = 0;
    for (const num of domain.itemNumbers) {
      const raw = responses[num];
      if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 1 || raw > 5) {
        continue;
      }
      const clamped = Math.round(raw);
      const corrected = reverseSet.has(num) ? 6 - clamped : clamped;
      sum += corrected;
      count += 1;
      totalAnswered += 1;
    }
    const mean1to5 = count > 0 ? Math.round((sum / count) * 100) / 100 : null;
    const score0to100 =
      mean1to5 !== null
        ? Math.max(0, Math.min(100, Math.round(((mean1to5 - 1) / 4) * 100)))
        : null;
    return {
      id: domain.id,
      label: domain.label,
      answeredCount: count,
      totalItems: domain.itemNumbers.length,
      mean1to5,
      score0to100,
      descriptiveBand: getBfi2sDescriptiveBand(mean1to5),
      ...(domain.arabicAlpha !== undefined ? { arabicAlpha: domain.arabicAlpha } : {}),
      ...(domain.safeTerminologyNote ? { safeTerminologyNote: domain.safeTerminologyNote } : {}),
    };
  });

  return {
    instrumentCode: 'BFI-2-S',
    domains,
    answeredCount: totalAnswered,
    totalItems: 30,
    facetsSuppressed: sampleSize < spec.facetReportingMinSampleSize,
    uniformCrossSexScoring: true,
    disclaimer: spec.descriptiveBandsMean1to5.disclaimer,
  };
}

export function getPsychometricSpecForChapter(
  chapterId: string,
): PsychometricReferenceSpec | null {
  return PSYCHOMETRIC_SPECS[chapterId] ?? null;
}

export interface WleisDomainScore {
  id: 'SEA' | 'OEA' | 'UOE' | 'ROE';
  label: BilingualText;
  answeredCount: number;
  totalItems: 4;
  mean: number | null;
  score0to100: number | null;
  descriptiveBand: 'low' | 'moderate' | 'high' | 'unanswered';
  arabicAlpha?: number;
}

export interface WleisPatternInsight {
  key: 'high_sea_low_roe' | 'high_oea_low_sea' | 'high_uoe_low_roe' | 'balanced_profile';
  title: BilingualText;
  note: BilingualText;
}

export interface WleisScoreResult {
  instrumentCode: 'WLEIS';
  scale: '1-5' | '1-7';
  domains: WleisDomainScore[];
  overallMean: number | null;
  overallScore0to100: number | null;
  answeredCount: number;
  totalItems: 16;
  /** Within-person SD across answered items (guards against acquiescence straight-lining). */
  withinPersonSD: number | null;
  /** True when answeredCount >= 8 and SD <= 0.25 across all positively-keyed items. */
  straightLineFlag: boolean;
  /** Actionable pattern-level insight (stronger than total score alone). */
  patternInsights: WleisPatternInsight[];
  uniformCrossSexScoring: true;
  disclaimer: BilingualText;
}

/**
 * Pure WLEIS domain-level scorer (all 16 items positively keyed — zero reverse items).
 * - Supports either the Arabic 2025 validated 5-point scale (`'1-5'`, default) or the
 *   original 7-point scale (`'1-7'`). Never mixes scales inside one calculation.
 * - Computes within-person SD to detect acquiescence/straight-lining risk and link to Ch. 0.
 * - Surfaces actionable dimension-pattern insights (e.g., high SEA + lower ROE).
 */
export function scoreWleisResponses(
  responses: Record<number, number | undefined>,
  options?: { scale?: '1-5' | '1-7' },
): WleisScoreResult {
  const scale = options?.scale ?? '1-5';
  const minVal = 1;
  const maxVal = scale === '1-7' ? 7 : 5;
  const spec = PSYCHOMETRIC_SPECS['emotional-intelligence'];
  const allValues: number[] = [];

  const toBand = (norm100: number | null): 'low' | 'moderate' | 'high' | 'unanswered' => {
    if (norm100 === null) return 'unanswered';
    if (scale === '1-5') {
      const m = minVal + (norm100 / 100) * (maxVal - minVal);
      if (m >= 4.0) return 'high';
      if (m <= 2.4) return 'low';
      return 'moderate';
    }
    if (norm100 >= 67) return 'high';
    if (norm100 <= 33) return 'low';
    return 'moderate';
  };

  const domains: WleisDomainScore[] = spec.domains.map((domain) => {
    let sum = 0;
    let count = 0;
    for (const num of domain.itemNumbers) {
      const raw = responses[num];
      if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < minVal || raw > maxVal) {
        continue;
      }
      const clamped = Math.round(raw);
      sum += clamped;
      count += 1;
      allValues.push(clamped);
    }
    const mean = count > 0 ? Math.round((sum / count) * 100) / 100 : null;
    const score0to100 =
      mean !== null
        ? Math.max(0, Math.min(100, Math.round(((mean - minVal) / (maxVal - minVal)) * 100)))
        : null;
    return {
      id: domain.id as 'SEA' | 'OEA' | 'UOE' | 'ROE',
      label: domain.label,
      answeredCount: count,
      totalItems: 4,
      mean,
      score0to100,
      descriptiveBand: toBand(score0to100),
      ...(domain.arabicAlpha !== undefined ? { arabicAlpha: domain.arabicAlpha } : {}),
    };
  });

  const overallMean =
    allValues.length > 0
      ? Math.round((allValues.reduce((a, b) => a + b, 0) / allValues.length) * 100) / 100
      : null;
  const overallScore0to100 =
    overallMean !== null
      ? Math.max(0, Math.min(100, Math.round(((overallMean - minVal) / (maxVal - minVal)) * 100)))
      : null;

  let withinPersonSD: number | null = null;
  if (allValues.length >= 2 && overallMean !== null) {
    const variance =
      allValues.reduce((acc, v) => acc + Math.pow(v - overallMean, 2), 0) / allValues.length;
    withinPersonSD = Math.round(Math.sqrt(variance) * 100) / 100;
  }
  const straightLineFlag =
    allValues.length >= 8 && withinPersonSD !== null && withinPersonSD <= 0.25;

  const byId = Object.fromEntries(domains.map((d) => [d.id, d.score0to100])) as Record<
    'SEA' | 'OEA' | 'UOE' | 'ROE',
    number | null
  >;
  const patternInsights: WleisPatternInsight[] = [];

  if (byId.SEA !== null && byId.ROE !== null && byId.SEA - byId.ROE >= 20) {
    patternInsights.push({
      key: 'high_sea_low_roe',
      title: {
        ar: 'وعي ذاتي مرتفع مقابل تنظيم أبطأ (SEA > ROE)',
        en: 'High Self-Awareness, Lower Regulation (SEA > ROE)',
      },
      note: {
        ar: 'تفهم مشاعرك جيداً لكن تهدئتها وقت الغضب أو الضغط أصعب حالياً — نمط شائع وقابل للتطوير عبر وقفة الزفير البطيء وتأجيل الرد.',
        en: 'You recognize your feelings clearly, yet calming them under peak stress takes more effort—a common, trainable pattern.',
      },
    });
  }
  if (byId.OEA !== null && byId.SEA !== null && byId.OEA - byId.SEA >= 20) {
    patternInsights.push({
      key: 'high_oea_low_sea',
      title: {
        ar: 'قراءة عالية للآخرين مقابل إهمال إشارات الذات (OEA > SEA)',
        en: 'Strong Empathy for Others, Quieter Self-Check (OEA > SEA)',
      },
      note: {
        ar: 'تلتقط مشاعر من حولك سريعاً، وقد يفيدك تخصيص دقيقة يومية لتسمية شعورك الشخصي قبل مساندة الغير.',
        en: 'You read others quickly; a brief daily check-in on your own feeling helps protect balance.',
      },
    });
  }
  if (byId.UOE !== null && byId.ROE !== null && byId.UOE - byId.ROE >= 20) {
    patternInsights.push({
      key: 'high_uoe_low_roe',
      title: {
        ar: 'حماس وطموح عالٍ مع حاجة لتعزيز التهدئة (UOE > ROE)',
        en: 'High Drive, Lower Stress Reset (UOE > ROE)',
      },
      note: {
        ar: 'تنجح في تحفيز نفسك للأهداف، لكن إضافة أدوات تهدئة واستراحة تقلّل خطر الاحتراق المبكر.',
        en: 'Strong self-motivation benefits greatly from scheduled calming resets to avoid early burnout.',
      },
    });
  }
  if (patternInsights.length === 0 && allValues.length >= 12) {
    patternInsights.push({
      key: 'balanced_profile',
      title: {
        ar: 'ملف انفعالي متوازن نسبياً',
        en: 'Relatively Balanced Profile',
      },
      note: {
        ar: 'الأبعاد الأربعة متقاربة دون فجوة حادة، ما يتيح التركيز على عادة تطوير واحدة بسيطة أسبوعياً.',
        en: 'All four domains move closely together—focus on one small weekly growth habit.',
      },
    });
  }

  return {
    instrumentCode: 'WLEIS',
    scale,
    domains,
    overallMean,
    overallScore0to100,
    answeredCount: allValues.length,
    totalItems: 16,
    withinPersonSD,
    straightLineFlag,
    patternInsights,
    uniformCrossSexScoring: true,
    disclaimer: spec.descriptiveBandsMean1to5.disclaimer,
  };
}
