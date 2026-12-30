import type { BilingualText } from '../types/platform.ts';
import type { PsychometricLicenseStatus } from './psychometricSpecs.ts';

/**
 * Peer-reviewed psychometric reference registry for BOTH:
 * - Adult Edition (`ageCohort === 'adult'`, ages 26–59) — Chapters 0–9
 * - Older Adult Edition (`ageCohort === 'older_adult'`, ages 60+) — Chapters 0–9
 *
 * COPYRIGHT & SCIENTIFIC INTEGRITY:
 * - Contains verified published citations, DOIs, reliability benchmarks, official
 *   scoring rules, and non-diagnostic interpretive framing.
 * - ZERO verbatim copyrighted questionnaire items are embedded here.
 * - Uniform cross-sex scoring is enforced on every chapter.
 */

export interface PeerReviewedChapterSpec {
  cohort: 'adult' | 'older_adult';
  chapterNumber: number;
  chapterId: string;
  instrumentCode: string;
  fullName: BilingualText;
  authors: string;
  primaryCitation: string;
  doi?: string;
  secondaryCitation?: string;
  secondaryDoi?: string;
  scaleDescription: BilingualText;
  reportedAlpha: string;
  scoringRuleSummary: BilingualText;
  constructFraming: BilingualText;
  nonDiagnosticDisclaimer: BilingualText;
  licenseStatus: PsychometricLicenseStatus;
  licenseNote: BilingualText;
  /** Published reference reliability coefficient used for CTT SEM / 95% CI estimates. */
  referenceReliabilityAlpha: number;
  /** Optional referral page in closing appendices (e.g., p. 198 Licensed Support Guide). */
  supportGuidePage: 198 | null;
}

export const ADULT_PSYCHOMETRIC_SPECS: Record<string, PeerReviewedChapterSpec> = {
  'ext-validity': {
    cohort: 'adult',
    chapterNumber: 0,
    chapterId: 'ext-validity',
    instrumentCode: 'BIDR-16 / MCSDS',
    fullName: {
      ar: 'مقياس الاستجابة المتوازنة الاجتماعية المختصر (BIDR-16)',
      en: 'Balanced Inventory of Desirable Responding – Short Form (BIDR-16)',
    },
    authors: 'Claire M. Hart, Timothy D. Ritchie, Erica G. Hepper, & Jochen E. Gebauer (2015)',
    primaryCitation:
      'Hart, C. M., Ritchie, T. D., Hepper, E. G., & Gebauer, J. E. (2015). The Balanced Inventory of Desirable Responding Short Form (BIDR-16). SAGE Open, 5(4).',
    doi: '10.1177/2158244015621113',
    secondaryCitation:
      'Crowne, D. P., & Marlowe, D. (1960). A new scale of social desirability independent of psychopathology. Journal of Consulting Psychology, 24(4), 349–354.',
    secondaryDoi: '10.1037/h0047358',
    scaleDescription: {
      ar: 'طبقة تحقق تمهيدية من 10 بنود (0–4) تفصل بين الصدق الظاهري والاتساق والمثالية الدفاعية.',
      en: '10-item preliminary validity layer (0–4) monitoring honesty, consistency, and defensive idealization.',
    },
    reportedAlpha: 'SDE α = .64–.76 · IM α = .66–.78',
    scoringRuleSummary: {
      ar: 'عكس البنود السالبة (4 − raw)، تطبيع خطي 0–100، مع فحص الانحراف المعياري الداخلي (SD ≤ 0.25) لرصد نمط الموافقة الدائمة.',
      en: 'Reverse negative items (4 − raw), normalize 0–100, and compute within-person SD (≤ 0.25) for straight-lining checks.',
    },
    constructFraming: {
      ar: 'أداة ضبط منهجي غير اتهامية تساعد الراشد على تمييز الصورة المهنية المثالية عن الواقع اليومي.',
      en: 'Non-accusatory response-style control helping adults separate a polished professional image from lived reality.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'ملاحظة منهجية لطيفة لا تمنع قراءة الكتاب ولا تشكّل حكماً أو تشخيصاً.',
      en: 'Gentle methodological note—never a judgment, label, or block to reading the book.',
    },
    licenseStatus: 'internal_educational',
    licenseNote: {
      ar: 'إطار داخلي تعليمي مستند لمبادئ BIDR-16 وMCSDS دون تضمين نصوص محمية حرفياً.',
      en: 'Internal educational framework informed by BIDR-16 and MCSDS principles with zero verbatim copyrighted items.',
    },
    referenceReliabilityAlpha: 0.72,
    supportGuidePage: null,
  },
  personality: {
    cohort: 'adult',
    chapterNumber: 1,
    chapterId: 'personality',
    instrumentCode: 'BFI-2',
    fullName: {
      ar: 'قائمة العوامل الخمسة الكبرى — النسخة الثانية الكاملة (BFI-2)',
      en: 'Big Five Inventory-2 (BFI-2)',
    },
    authors: 'Christopher J. Soto & Oliver P. John (2017)',
    primaryCitation:
      'Soto, C. J., & John, O. P. (2017). The next Big Five Inventory (BFI-2): Developing and assessing a hierarchical model with 15 facets to enhance bandwidth, fidelity, and predictive power. Journal of Personality and Social Psychology, 113(1), 117–143.',
    doi: '10.1037/pspp0000096',
    secondaryCitation:
      'Soto, C. J., & John, O. P. (2017). Short and extra-short forms of the BFI-2. Journal of Research in Personality, 68, 69–81.',
    secondaryDoi: '10.1016/j.jrp.2017.02.004',
    scaleDescription: {
      ar: 'نموذج العوامل الخمسة (60 بنداً، 5 مجالات × 3 جوانب فرعية، سلم 1–5) موحّد مع التطبيع 0–100.',
      en: 'Hierarchical Big Five model (60 items, 5 domains × 3 facets, 1–5 scale) normalized to 0–100.',
    },
    reportedAlpha: 'Domain mean α = .85–.86 (range .82–.90)',
    scoringRuleSummary: {
      ar: 'عكس متوازن لنصف البنود لضبط تحيّز الموافقة، وقراءة وصفية مع فترة ثقة 95% حول الدرجة الملاحظة.',
      en: 'Key-balanced reverse scoring to control acquiescence, displayed with descriptive bands and 95% CI.',
    },
    constructFraming: {
      ar: 'سمات شخصية طبيعية متصلة تؤثر في أسلوب العمل والتعاون وتنظيم الطاقة في منتصف العمر.',
      en: 'Continuous everyday traits shaping leadership, collaboration, and energy pacing across adulthood.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'إطار وصفي غير تشخيصي: لا توجد درجة «سليمة» أو «مريضة» للسمات؛ المعايير موحّدة بين الجنسين.',
      en: 'Non-diagnostic descriptive frame: there are no pathological trait cutoffs; scoring is uniform across sexes.',
    },
    licenseStatus: 'research_free_commercial_permission_required',
    licenseNote: {
      ar: 'النشر التجاري للنصوص الحرفية يتطلب إذناً كتابياً من مؤلفي BFI-2 (christopher.soto@colby.edu).',
      en: 'Commercial use of verbatim items requires written permission from BFI-2 authors (christopher.soto@colby.edu).',
    },
    referenceReliabilityAlpha: 0.85,
    supportGuidePage: null,
  },
  'emotional-intelligence': {
    cohort: 'adult',
    chapterNumber: 2,
    chapterId: 'emotional-intelligence',
    instrumentCode: 'WLEIS / TEIQue-SF',
    fullName: {
      ar: 'مقياس وونغ ولو للذكاء العاطفي المُدرَك (WLEIS) وإطار الذكاء العاطفي السِّمي (TEIQue-SF)',
      en: 'Wong & Law Emotional Intelligence Scale (WLEIS) & TEIQue-SF Reference',
    },
    authors: 'Chi-Sum Wong & Kenneth S. Law (2002) · K. V. Petrides (2009)',
    primaryCitation:
      'Wong, C.-S., & Law, K. S. (2002). The effects of leader and follower emotional intelligence on performance and attitude. The Leadership Quarterly, 13(3), 243–274.',
    doi: '10.1016/S1048-9843(02)00099-1',
    secondaryCitation:
      'Alkhalaileh, M., Ayasreh, I. R., et al. (2025). Psychometric evaluation of the Arabic version of WLEIS. IJBMC, 12(6), 13–21.',
    secondaryDoi: '10.61838/ijbmc.v12i6.1198',
    scaleDescription: {
      ar: '4 أبعاد منفصلة: تقييم مشاعر الذات، تقييم مشاعر الآخرين، توظيف المشاعر، وتنظيم المشاعر.',
      en: '4 distinct subscales: Self-Emotion Appraisal, Others’ Emotion Appraisal, Use, and Regulation of Emotion.',
    },
    reportedAlpha: 'Arabic total α = .87 · ICC = .941 (N = 630)',
    scoringRuleSummary: {
      ar: 'تحليل أنماط الأبعاد (مثل SEA مقابل ROE) أهم من الرقم الكلي، مع كاشف SD لرصد الموافقة الدائمة.',
      en: 'Dimension patterns (e.g., SEA vs. ROE) outweigh total score alone; includes SD straight-lining check.',
    },
    constructFraming: {
      ar: 'تقرير ذاتي للقدرات العاطفية المُدرَكة في بيئة العمل والأسرة، وليس اختبار أداء موضوعياً مثل MSCEIT.',
      en: 'Self-report of perceived emotional competencies at work and home—distinct from objective performance tests like MSCEIT.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'إطار وصفي تدريبي غير تشخيصي، موحّد بين الجنسين.',
      en: 'Non-diagnostic developmental frame, uniform across sexes.',
    },
    licenseStatus: 'permission_required',
    licenseNote: {
      ar: 'اطلب إذن النشر التجاري لـ WLEIS من أ.د. Chi-Sum Wong قبل إدراج أي نصوص حرفية.',
      en: 'Request written commercial permission from Prof. Chi-Sum Wong before publishing verbatim items.',
    },
    referenceReliabilityAlpha: 0.87,
    supportGuidePage: null,
  },
  attachment: {
    cohort: 'adult',
    chapterNumber: 3,
    chapterId: 'attachment',
    instrumentCode: 'ECR-R',
    fullName: {
      ar: 'مقياس الخبرات في العلاقات القريبة — النسخة المعدّلة (ECR-R)',
      en: 'Experiences in Close Relationships – Revised (ECR-R)',
    },
    authors: 'R. Chris Fraley, Niels G. Waller, & Kelly A. Brennan (2000)',
    primaryCitation:
      'Fraley, R. C., Waller, N. G., & Brennan, K. A. (2000). An item response theory analysis of self-report measures of adult attachment. Journal of Personality and Social Psychology, 78(2), 350–365.',
    doi: '10.1037/0022-3514.78.2.350',
    scaleDescription: {
      ar: 'نموذج ثنائي البُعد يقيس قلق التعلق (ANX) وتجنّب التعلق (AVD) منفصلَين في الشراكة والعلاقات الراشدة.',
      en: 'Two-dimensional IRT-refined model keeping Attachment Anxiety (ANX) and Avoidance (AVD) strictly separate.',
    },
    reportedAlpha: 'ANX α = .91–.94 · AVD α = .90–.94',
    scoringRuleSummary: {
      ar: 'يُحظر دمج ANX وAVD في درجة واحدة؛ تُقرأ الخريطة الثنائية مع ربط الاتساق بالفصل 0.',
      en: 'Never merge ANX and AVD into one number; read as a 2-axis profile paired with Chapter 0 consistency.',
    },
    constructFraming: {
      ar: 'يقيس أنماط الاستجابة العاطفية للقرب والاستقلال داخل الشراكة، الأسرة، والصداقات طويلة الأمد.',
      en: 'Examines emotional pacing around closeness and autonomy in partnerships, family, and long-term ties.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'توصيف مرن قابل للتطور (الأمان المكتسب) دون وصم أو تصنيف ثابت.',
      en: 'Flexible relational map reflecting earned security—never a fixed label or diagnosis.',
    },
    licenseStatus: 'research_free_commercial_permission_required',
    licenseNote: {
      ar: 'وثّق مرجع Fraley et al. (2000) قبل النشر التجاري لأي بنود حرفية.',
      en: 'Archive and verify Fraley et al. (2000) permissions before publishing verbatim items.',
    },
    referenceReliabilityAlpha: 0.91,
    supportGuidePage: null,
  },
  coping: {
    cohort: 'adult',
    chapterNumber: 4,
    chapterId: 'coping',
    instrumentCode: 'CBI + Brief-COPE',
    fullName: {
      ar: 'مقياس كوبنهاغن للاحتراق الوظيفي (CBI) ومقياس المواجهة المختصر (Brief-COPE)',
      en: 'Copenhagen Burnout Inventory (CBI) & Brief-COPE',
    },
    authors: 'Tage S. Kristensen et al. (2005) · Charles S. Carver (1997)',
    primaryCitation:
      'Kristensen, T. S., Borritz, M., Villadsen, E., & Christensen, K. B. (2005). The Copenhagen Burnout Inventory: A new tool for the assessment of burnout. Work & Stress, 19(3), 192–207.',
    doi: '10.1080/02678370500297720',
    secondaryCitation:
      'Carver, C. S. (1997). You want to measure coping but your protocol’s too long: Consider the Brief COPE. International Journal of Behavioral Medicine, 4(1), 92–100.',
    secondaryDoi: '10.1207/s15327558ijbm0401_6',
    scaleDescription: {
      ar: '3 أبعاد منفصلة للاحتراق في CBI (الشخصي، المرتبط بالعمل، المرتبط بالعملاء) + مجالات المواجهة الثلاثة في Brief-COPE.',
      en: '3 separate CBI burnout domains (Personal, Work, Client) plus 3 separate Brief-COPE domains.',
    },
    reportedAlpha: 'CBI α = .85–.87',
    scoringRuleSummary: {
      ar: 'تُحوَّل استجابات CBI الخماسية رسمياً إلى (100، 75، 50، 25، 0) وتبقى كل الأبعاد منفصلة دون جمع عشوائي.',
      en: 'Official CBI 5-point mapping (100, 75, 50, 25, 0); all burnout and coping domains remain strictly separate.',
    },
    constructFraming: {
      ar: 'يركّز على الإرهاق والاستنزاف العاطفي القابل للتدارك عبر حدود العمل والتعافي اليومي.',
      en: 'Tracks recoverable fatigue and depletion across work demands, caregiving, and daily recovery habits.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'مؤشر وقائي غير تشخيصي؛ عند ارتفاع الإرهاق المستمر يُنصح بمناقشته مع مختص مرخّص.',
      en: 'Preventive non-diagnostic index; persistent exhaustion merits a conversation with a licensed clinician.',
    },
    licenseStatus: 'public_domain',
    licenseNote: {
      ar: 'مقياس CBI متاح مجاناً للبحث العلمي والاستخدام المؤسسي مع الاستشهاد؛ راجع شروط Brief-COPE عند النشر التجاري.',
      en: 'CBI is publicly available for research and applied use with citation; confirm Brief-COPE terms for commercial text.',
    },
    referenceReliabilityAlpha: 0.86,
    supportGuidePage: null,
  },
  values: {
    cohort: 'adult',
    chapterNumber: 5,
    chapterId: 'values',
    instrumentCode: 'PWBS-42 + PVQ-21',
    fullName: {
      ar: 'مقياس رايف للرفاه النفسي (PWBS-42) واستبيان صورة القيم (PVQ-21)',
      en: 'Ryff Scales of Psychological Well-Being (PWBS-42) & PVQ-21',
    },
    authors: 'Carol D. Ryff (1989) · Shalom H. Schwartz (2003)',
    primaryCitation:
      'Ryff, C. D. (1989). Happiness is everything, or is it? Explorations on the meaning of psychological well-being. Journal of Personality and Social Psychology, 57(6), 1069–1081.',
    doi: '10.1037/0022-3514.57.6.1069',
    secondaryCitation:
      'Schwartz, S. H. (2003). A proposal for measuring value orientations across nations (ESS Core Module).',
    scaleDescription: {
      ar: '6 أبعاد منفصلة للرفاه النفسي (الاستقلالية، إتقان البيئة، النمو الشخصي، العلاقات الإيجابية، الهدف في الحياة، تقبّل الذات).',
      en: '6 distinct eudaimonic well-being dimensions: Autonomy, Environmental Mastery, Growth, Relations, Purpose, Self-Acceptance.',
    },
    reportedAlpha: 'PWBS α = .84–.90 (subscales .70–.86)',
    scoringRuleSummary: {
      ar: 'تُعرض الأبعاد الستة مستقلة دون إخفاء التباين، مع تمركز MRAT عند مقارنة أولويات القيم.',
      en: 'Displays all 6 well-being dimensions independently alongside MRAT-centered value priorities.',
    },
    constructFraming: {
      ar: 'يوازن بين السعادة اللحظية والرفاه العميق القائم على المعنى والقيم في مرحلة النضج والمسؤولية.',
      en: 'Balances momentary comfort with deeper eudaimonic meaning across midlife responsibilities.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'تأطير إرشادي قيمي غير تشخيصي، موحّد بين الجنسين.',
      en: 'Non-diagnostic values reflection frame, uniform across sexes.',
    },
    licenseStatus: 'research_free_commercial_permission_required',
    licenseNote: {
      ar: 'تحقق من شروط ترخيص PWBS-42 وESS PVQ-21 قبل الطباعة التجارية للنصوص الحرفية.',
      en: 'Verify licensing terms for PWBS-42 and ESS PVQ-21 before commercial publication of verbatim items.',
    },
    referenceReliabilityAlpha: 0.85,
    supportGuidePage: null,
  },
  childhood: {
    cohort: 'adult',
    chapterNumber: 6,
    chapterId: 'childhood',
    instrumentCode: 'PBI + ACEs-10',
    fullName: {
      ar: 'مقياس الارتباط الوالدي (PBI) ومؤشر الخبرات السلبية في الطفولة (ACEs-10)',
      en: 'Parental Bonding Instrument (PBI) & ACEs-10',
    },
    authors: 'Gordon Parker et al. (1979) · Vincent J. Felitti, Robert F. Anda et al. (1998)',
    primaryCitation:
      'Parker, G., Tupling, H., & Brown, L. B. (1979). A Parental Bonding Instrument. British Journal of Psychology, 52(1), 1–10.',
    doi: '10.1111/j.2044-8295.1979.tb01686.x',
    secondaryCitation:
      'Felitti, V. J., Anda, R. F., et al. (1998). Relationship of childhood abuse and household dysfunction to many of the leading causes of death in adults. American Journal of Preventive Medicine, 14(4), 245–258.',
    secondaryDoi: '10.1016/S0749-3797(98)00017-8',
    scaleDescription: {
      ar: 'فصل الرعاية (0–36) عن الحماية المفرطة (0–39) + مسح استكشافي غير تشخيصي للخبرات المبكرة (0–10).',
      en: 'Separates Care (0–36) from Overprotection (0–39) plus non-diagnostic early-experience screening (0–10).',
    },
    reportedAlpha: 'PBI α = .87–.93 (Care / Protection)',
    scoringRuleSummary: {
      ar: 'لا يُدمج بُعدا PBI في رقم واحد، ويُحيل ACEs-10 عند ارتفاعه تلقائياً لدليل الدعم المختص (ص 198).',
      en: 'Care and Overprotection remain separate; elevated ACEs-10 triggers referral to the Support Guide (p. 198).',
    },
    constructFraming: {
      ar: 'يضيء كيف تنتقل الأنماط الأسرية عبر الأجيال دون لوم الوالدين أو اختزال الحاضر في الماضي.',
      en: 'Illuminates intergenerational family patterns without blaming parents or reducing today to the past.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'مسح استكشافي للوعي فقط وليس تشخيصاً سريرياً أو حكماً قدرياً؛ راجع ص 198 عند استمرار الضيق.',
      en: 'Awareness screening only—never clinical diagnosis or destiny; see p. 198 for licensed support.',
    },
    licenseStatus: 'research_free_commercial_permission_required',
    licenseNote: {
      ar: 'راجع شروط Black Dog Institute لـ PBI ووثّق مرجع Felitti et al. (1998).',
      en: 'Confirm Black Dog Institute terms for PBI and retain Felitti et al. (1998) citation.',
    },
    referenceReliabilityAlpha: 0.88,
    supportGuidePage: 198,
  },
  adolescence: {
    cohort: 'adult',
    chapterNumber: 7,
    chapterId: 'adolescence',
    instrumentCode: 'SWLS + MLQ',
    fullName: {
      ar: 'مقياس الرضا عن الحياة (SWLS) واستبيان المعنى في الحياة (MLQ)',
      en: 'Satisfaction with Life Scale (SWLS) & Meaning in Life Questionnaire (MLQ)',
    },
    authors: 'Ed Diener et al. (1985) · Michael F. Steger et al. (2006)',
    primaryCitation:
      'Diener, E., Emmons, R. A., Larsen, R. J., & Griffin, S. (1985). The Satisfaction With Life Scale. Journal of Personality Assessment, 49(1), 71–75.',
    doi: '10.1207/s15327752jpa4901_13',
    secondaryCitation:
      'Steger, M. F., Frazier, P., Oishi, S., & Kaler, M. (2006). The Meaning in Life Questionnaire. Journal of Counseling Psychology, 53(1), 80–93.',
    secondaryDoi: '10.1037/0022-0167.53.1.80',
    scaleDescription: {
      ar: 'SWLS (5 بنود، سلم 1–7، المجموع 5–35) + MLQ (بُعدان منفصلان: حضور المعنى والبحث عن المعنى).',
      en: 'SWLS (5 items, 1–7, sum 5–35) + MLQ (Presence of Meaning & Search for Meaning kept separate).',
    },
    reportedAlpha: 'SWLS α = .87 · MLQ α = .82–.88',
    scoringRuleSummary: {
      ar: 'يستخدم SWLS فئات Diener الرسمية (5–35) مع التطبيع 0–100؛ وتُقرأ درجتا Presence وSearch في MLQ منفصلَتين.',
      en: 'Uses published Diener SWLS bands (5–35) + 0–100 normalization; MLQ Presence and Search stay separate.',
    },
    constructFraming: {
      ar: 'تقييم واعٍ لموازنة الأدوار (العمل، الأسرة، الذات) في منتصف العمر وتحديد ما يمنح المرحلة معناها الحقيقي.',
      en: 'Reflective check on work-family-self alignment and evolving meaning across adult life transitions.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'إطار تأملي غير تشخيصي يركز على الوضوح لا التقييم المطلق.',
      en: 'Non-diagnostic reflective frame emphasizing clarity over judgment.',
    },
    licenseStatus: 'public_domain',
    licenseNote: {
      ar: 'SWLS متاح مجاناً للاستخدام العلمي والتعليمي مع الاستشهاد؛ راجع شروط MLQ التجارية عند التضمين الحرفي.',
      en: 'SWLS is freely available with attribution; verify MLQ commercial terms for verbatim items.',
    },
    referenceReliabilityAlpha: 0.87,
    supportGuidePage: null,
  },
  adulthood: {
    cohort: 'adult',
    chapterNumber: 8,
    chapterId: 'adulthood',
    instrumentCode: 'PSS-10 + CAAS',
    fullName: {
      ar: 'مقياس الضغط المُدرَك (PSS-10) وقابلية التكيّف المهني (CAAS)',
      en: 'Perceived Stress Scale (PSS-10) & Career Adapt-Abilities Scale (CAAS)',
    },
    authors: 'Sheldon Cohen, Tom Kamarck, & Robin Mermelstein (1983) · Savickas & Porfeli (2012)',
    primaryCitation:
      'Cohen, S., Kamarck, T., & Mermelstein, R. (1983). A global measure of perceived stress. Journal of Health and Social Behavior, 24(4), 385–396.',
    doi: '10.2307/2136404',
    secondaryCitation:
      'Savickas, M. L., & Porfeli, E. J. (2012). Career Adapt-Abilities Scale. Journal of Vocational Behavior, 80(3), 661–673.',
    secondaryDoi: '10.1016/j.jvb.2012.01.011',
    scaleDescription: {
      ar: 'PSS-10 (10 بنود، سلم 0–4، المجموع 0–40، عكس [4، 5، 7، 8]) + أبعاد CAAS الأربعة المنفصلة.',
      en: 'PSS-10 (10 items, 0–4, sum 0–40, reverse [4, 5, 7, 8]) + 4 separate CAAS career dimensions.',
    },
    reportedAlpha: 'PSS-10 α = .78–.89 · CAAS α = .92',
    scoringRuleSummary: {
      ar: 'فئات PSS-10 المنشورة: 0–13 منخفض، 14–26 متوسط، 27–40 مرتفع، إضافةً إلى التحويل الخطي 0–100.',
      en: 'Published PSS-10 bands: 0–13 low, 14–26 moderate, 27–40 high, plus linear 0–100 normalization.',
    },
    constructFraming: {
      ar: 'يرصد درجة استنزاف الضغوط المهنية والمالية والقرارات اليومية مع موارد التكيّف والمرونة.',
      en: 'Tracks perceived load from work, finances, and decisions alongside career adaptability resources.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'أداة قياس وصفي للضغط المُدرَك وليست تشخيصاً لاضطراب القلق أو الاكتئاب.',
      en: 'Measures perceived everyday stress—not a clinical anxiety or depressive disorder diagnosis.',
    },
    licenseStatus: 'public_domain',
    licenseNote: {
      ar: 'PSS-10 متاح للاستخدام التعليمي والبحثي مع الاستشهاد؛ راجع شروط CAAS قبل النشر التجاري الحرفي.',
      en: 'PSS-10 is widely available for research/education with citation; verify CAAS terms before verbatim use.',
    },
    referenceReliabilityAlpha: 0.84,
    supportGuidePage: null,
  },
  'trauma-reflection': {
    cohort: 'adult',
    chapterNumber: 9,
    chapterId: 'trauma-reflection',
    instrumentCode: 'ERQ + SCS-SF',
    fullName: {
      ar: 'مقياس تنظيم الانفعال (ERQ) والتعاطف مع الذات المختصر (SCS-SF)',
      en: 'Emotion Regulation Questionnaire (ERQ) & Self-Compassion Scale–Short Form (SCS-SF)',
    },
    authors: 'James J. Gross & Oliver P. John (2003) · Filip Raes et al. (2011)',
    primaryCitation:
      'Gross, J. J., & John, O. P. (2003). Individual differences in two emotion regulation processes. Journal of Personality and Social Psychology, 85(2), 348–362.',
    doi: '10.1037/0022-3514.85.2.348',
    secondaryCitation:
      'Raes, F., Pommier, E., Neff, K. D., & Van Gucht, D. (2011). Construction and factorial validation of a short form of the Self-Compassion Scale. Clinical Psychology & Psychotherapy, 18(3), 250–255.',
    secondaryDoi: '10.1002/cpp.702',
    scaleDescription: {
      ar: 'فصل إعادة التقييم المعرفي عن الكبت التعبيري في ERQ + إطار التعاطف المتوازن مع الذات دون جلد.',
      en: 'Separates ERQ Cognitive Reappraisal and Expressive Suppression alongside balanced self-compassion.',
    },
    reportedAlpha: 'ERQ α = .73–.82 · SCS-SF total α = .86',
    scoringRuleSummary: {
      ar: 'لا تُجمع درجتا ERQ في رقم واحد؛ عند ارتفاع مؤشرات الضيق يُفعَّل توجيه مباشر لدليل الدعم المختص (ص 198).',
      en: 'Never merge ERQ subscales; elevated distress cues link directly to the Licensed Support Guide (p. 198).',
    },
    constructFraming: {
      ar: 'يفصل بين المعالجة الهادئة للخبرات الضاغطة وبين كتمها أو قسوة النقد الذاتي المستمر.',
      en: 'Distinguishes calm processing of heavy experiences from chronic suppression or harsh self-judgment.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'تنبيه أمان غير تشخيصي: عند استمرار الأعراض أو الضيق يُنصح بمراجعة مختص نفسي مرخّص (ص 198).',
      en: 'Non-diagnostic safety notice: persistent distress warrants consulting a licensed specialist (p. 198).',
    },
    licenseStatus: 'research_free_commercial_permission_required',
    licenseNote: {
      ar: 'وثّق مراجع Gross & John (2003) وRaes et al. (2011) وتجنّب إدراج نصوص حرفية قبل التحقق من الإذن.',
      en: 'Cite Gross & John (2003) and Raes et al. (2011); confirm commercial permissions before verbatim text.',
    },
    referenceReliabilityAlpha: 0.84,
    supportGuidePage: 198,
  },
};

export const OLDER_ADULT_PSYCHOMETRIC_SPECS: Record<string, PeerReviewedChapterSpec> = {
  'ext-validity': {
    cohort: 'older_adult',
    chapterNumber: 0,
    chapterId: 'ext-validity',
    instrumentCode: 'BIDR-16 Frame',
    fullName: {
      ar: 'مراجعة الوضوح والاطمئنان التمهيدية لكبار السن (الفصل 0)',
      en: 'Unrushed Reflection & Clarity Check for Older Adults (Chapter 0)',
    },
    authors: 'Hart et al. (2015) · Crowne & Marlowe (1960) — adapted calm pacing',
    primaryCitation:
      'Hart, C. M., Ritchie, T. D., Hepper, E. G., & Gebauer, J. E. (2015). The Balanced Inventory of Desirable Responding Short Form (BIDR-16). SAGE Open, 5(4).',
    doi: '10.1177/2158244015621113',
    scaleDescription: {
      ar: '10 بنود مبسطة دون ضغط وقت (مقياس 0–4) لتهيئة قراءة هادئة ومتسقة تحفظ الكرامة.',
      en: '10 unrushed, dignified items (0–4 scale) encouraging calm, consistent reflection.',
    },
    reportedAlpha: 'Methodological α ≈ .72',
    scoringRuleSummary: {
      ar: 'عكس البنود (4 − raw) مع تطبيع 0–100 وملاحظة اتساق لطيفة دون اتهام أو استعجال.',
      en: 'Reverse key (4 − raw), 0–100 normalization, and gentle consistency note without rushing.',
    },
    constructFraming: {
      ar: 'تراعي خصوصية التعبير في سن النضج والحكمة مع احترام وتيرة القارئ الخاصة.',
      en: 'Honors mature expression and lets every reader move comfortably at their own pace.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'تنبيه لطيف لا يوقف القراءة ولا يُعد اختباراً للذاكرة أو التشخيص المعرفي.',
      en: 'Gentle cue only—never a memory test, cognitive screening, or clinical diagnosis.',
    },
    licenseStatus: 'internal_educational',
    licenseNote: {
      ar: 'طبقة منهجية داخلية غير محمية بنصوص حرفية.',
      en: 'Internal educational framework containing zero verbatim copyrighted items.',
    },
    referenceReliabilityAlpha: 0.72,
    supportGuidePage: null,
  },
  personality: {
    cohort: 'older_adult',
    chapterNumber: 1,
    chapterId: 'personality',
    instrumentCode: 'BFI-2 Lifespan',
    fullName: {
      ar: 'استقرار السمات ونضج الشخصية عبر العمر (Roberts & Mroczek / BFI-2)',
      en: 'Lifespan Trait Continuity & Maturity (Roberts & Mroczek / BFI-2)',
    },
    authors: 'Brent W. Roberts & Daniel Mroczek (2008) · Soto & John (2017)',
    primaryCitation:
      'Roberts, B. W., & Mroczek, D. (2008). Personality trait change in adulthood. Current Directions in Psychological Science, 17(1), 31–35.',
    doi: '10.1111/j.1467-8721.2008.00543.x',
    secondaryCitation:
      'Soto, C. J., & John, O. P. (2017). The next Big Five Inventory (BFI-2). JPSP, 113(1), 117–143.',
    secondaryDoi: '10.1037/pspp0000096',
    scaleDescription: {
      ar: 'يبرز نضج القبول واليقظة والاتزان العاطفي المتراكم عبر عقود الخبرة.',
      en: 'Highlights accumulated agreeableness, steadiness, and emotional calm built across decades.',
    },
    reportedAlpha: 'BFI-2 domain mean α = .85–.86',
    scoringRuleSummary: {
      ar: 'مقياس 0–4 مع تطبيع 0–100 وفترة ثقة 95% حول الدرجة الملاحظة.',
      en: '0–4 Likert normalized to 0–100 with 95% confidence interval.',
    },
    constructFraming: {
      ar: 'يحتفي بثبات الجوهر ومرونة التكيّف كأدلة على الحكمة المكتسبة لا التصلّب.',
      en: 'Celebrates core continuity and gentle adaptability as earned wisdom rather than rigidity.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'إطار وصفي تكريمي غير تشخيصي، موحّد بين الجنسين.',
      en: 'Non-diagnostic descriptive frame, uniform across sexes.',
    },
    licenseStatus: 'research_free_commercial_permission_required',
    licenseNote: {
      ar: 'استُشهد بالدراسات المحكمة دون إدراج بنود حرفية محمية.',
      en: 'Cites peer-reviewed literature without embedding verbatim copyrighted items.',
    },
    referenceReliabilityAlpha: 0.85,
    supportGuidePage: null,
  },
  'emotional-intelligence': {
    cohort: 'older_adult',
    chapterNumber: 2,
    chapterId: 'emotional-intelligence',
    instrumentCode: 'SST + WLEIS',
    fullName: {
      ar: 'نظرية الانتقائية الاجتماعية-العاطفية (SST) والكفاءة العاطفية المُدرَكة',
      en: 'Socioemotional Selectivity Theory (SST) & Perceived Emotion Competence',
    },
    authors: 'Laura L. Carstensen, Derek M. Isaacowitz, & Susan T. Charles (1999)',
    primaryCitation:
      'Carstensen, L. L., Isaacowitz, D. M., & Charles, S. T. (1999). Taking time seriously: A theory of socioemotional selectivity. American Psychologist, 54(3), 165–181.',
    doi: '10.1037/0003-066X.54.3.165',
    secondaryCitation:
      'Wong, C.-S., & Law, K. S. (2002). Leadership Quarterly, 13(3), 243–274.',
    secondaryDoi: '10.1016/S1048-9843(02)00099-1',
    scaleDescription: {
      ar: 'يركّز على اختيار العلاقات الأعمق والأهدأ وإدارة المشاعر بحكمة وتقدير للوقت.',
      en: 'Focuses on deeper, calmer relationship choices and emotionally meaningful prioritization.',
    },
    reportedAlpha: 'WLEIS Arabic α = .87 · SST well-replicated',
    scoringRuleSummary: {
      ar: 'تقييم الأبعاد الأربعة للذكاء العاطفي المُدرَك مع تطبيع 0–100.',
      en: 'Assesses perceived emotional strengths on a normalized 0–100 scale.',
    },
    constructFraming: {
      ar: 'تُفسّر ميول كبار السن نحو الهدوء والانتقاء كعلامة نضج عاطفي وتفوّق في التنظيم الانفعالي.',
      en: 'Frames preference for calm, meaningful circles as mature emotional regulation strength.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'إطار وصفي غير تشخيصي، موحّد بين الجنسين.',
      en: 'Non-diagnostic descriptive frame, uniform across sexes.',
    },
    licenseStatus: 'internal_educational',
    licenseNote: {
      ar: 'إطار علمي مستند لنظرية SST مع الاستشهاد بالمصادر الأصلية.',
      en: 'Theoretical framework grounded in published SST research with citations.',
    },
    referenceReliabilityAlpha: 0.87,
    supportGuidePage: null,
  },
  attachment: {
    cohort: 'older_adult',
    chapterNumber: 3,
    chapterId: 'attachment',
    instrumentCode: 'MSPSS',
    fullName: {
      ar: 'المقياس متعدد الأبعاد للدعم الاجتماعي المُدرَك (MSPSS)',
      en: 'Multidimensional Scale of Perceived Social Support (MSPSS)',
    },
    authors: 'Gregory D. Zimet, Nancy W. Dahlem, Sara G. Zimet, & Gordon K. Farley (1988)',
    primaryCitation:
      'Zimet, G. D., Dahlem, N. W., Zimet, S. G., & Farley, G. K. (1988). The Multidimensional Scale of Perceived Social Support. Journal of Personality Assessment, 52(1), 30–41.',
    doi: '10.1207/s15327752jpa5201_2',
    scaleDescription: {
      ar: '12 بنداً على سلم 1–7 موزّعة على 3 مصادر مستقلة: الأسرة، الأصدقاء، والشخص المقرّب.',
      en: '12 items (1–7) across 3 distinct support pillars: Family, Friends, and Significant Other.',
    },
    reportedAlpha: 'Total α = .88 · Subscales α = .85–.91',
    scoringRuleSummary: {
      ar: 'تُعرض مصادر الدعم الثلاثة منفصلة لتحديد أين تتوفر الحماية وأين يفيد تعزيز التواصل.',
      en: 'Reports all 3 support sources separately to highlight both strong anchors and quiet gaps.',
    },
    constructFraming: {
      ar: 'الدعم الاجتماعي المُدرَك من أقوى عوامل الحماية الصحية والنفسية في مراحل العمر المتقدمة.',
      en: 'Perceived social support is among the strongest protective factors for well-being in later life.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'مؤشر وصفي للروابط الداعمة وليس تشخيصاً سريرياً.',
      en: 'Descriptive indicator of supportive ties—not a clinical diagnosis.',
    },
    licenseStatus: 'public_domain',
    licenseNote: {
      ar: 'MSPSS متاح للاستخدام البحثي والتعليمي مع الاستشهاد بالمرجع الأصلي (Zimet et al., 1988).',
      en: 'MSPSS is widely permitted for research and education with attribution to Zimet et al. (1988).',
    },
    referenceReliabilityAlpha: 0.88,
    supportGuidePage: null,
  },
  coping: {
    cohort: 'older_adult',
    chapterNumber: 4,
    chapterId: 'coping',
    instrumentCode: 'BRS + WHO-5',
    fullName: {
      ar: 'مقياس المرونة المختصر (BRS) ومؤشر الرفاه لمنظمة الصحة العالمية (WHO-5)',
      en: 'Brief Resilience Scale (BRS) & WHO-5 Well-Being Index',
    },
    authors: 'Bruce W. Smith et al. (2008) · World Health Organization (1998) / Topp et al. (2015)',
    primaryCitation:
      'Smith, B. W., Dalen, J., Wiggins, K., Tooley, E., Christopher, P., & Bernard, J. (2008). The Brief Resilience Scale: Assessing the ability to bounce back. International Journal of Behavioral Medicine, 15(3), 194–200.',
    doi: '10.1080/10705500802222972',
    secondaryCitation:
      'Topp, C. W., Østergaard, S. D., Søndergaard, S., & Bech, P. (2015). The WHO-5 Well-Being Index: A systematic review of the literature. Psychotherapy and Psychosomatics, 84(3), 167–176.',
    secondaryDoi: '10.1159/000376585',
    scaleDescription: {
      ar: 'BRS (6 بنود، سلم 1–5، عكس [2، 4، 6]) + WHO-5 (5 بنود، سلم 0–5، الدرجة الخام 0–25 × 4 = 0–100).',
      en: 'BRS (6 items, 1–5, reverse [2, 4, 6]) + WHO-5 (5 items, 0–5, raw 0–25 × 4 = 0–100).',
    },
    reportedAlpha: 'BRS α = .80–.91 · WHO-5 α = .82–.90',
    scoringRuleSummary: {
      ar: 'فئات BRS الرسمية: < 3.00 منخفضة، 3.00–4.30 طبيعية، > 4.30 مرتفعة. في WHO-5 تشير الدرجة < 52 لتوصية لطيفة بمراجعة الطبيب أو المختص.',
      en: 'Published BRS bands: < 3.00 low, 3.00–4.30 normal, > 4.30 high. WHO-5 < 52 gently suggests discussing well-being with a clinician.',
    },
    constructFraming: {
      ar: 'يوازن بين القدرة على التعافي بعد التحولات الصحية أو الأسرية وبين الإحساس اليومي بالحيوية والراحة.',
      en: 'Balances bounce-back resilience after transitions with everyday vitality and calm mood.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'مؤشر فحص عام غير تشخيصي: انخفاض WHO-5 لا يشخّص اكتئاباً، لكنه يدعو لاطمئنان مهني لطيف.',
      en: 'General well-being screener only: low WHO-5 never diagnoses depression, simply encouraging a friendly check-in.',
    },
    licenseStatus: 'public_domain',
    licenseNote: {
      ar: 'WHO-5 متاح في النطاق العام العالمي (WHO, 1998) وBRS متاح للبحث مع الاستشهاد.',
      en: 'WHO-5 is in the global public domain (WHO, 1998); BRS permits research use with attribution.',
    },
    referenceReliabilityAlpha: 0.85,
    supportGuidePage: null,
  },
  values: {
    cohort: 'older_adult',
    chapterNumber: 5,
    chapterId: 'values',
    instrumentCode: 'LGS + MLQ',
    fullName: {
      ar: 'مقياس العطاء والأثر الممتد (LGS) واستبيان المعنى في الحياة (MLQ)',
      en: 'Loyola Generativity Scale (LGS) & Meaning in Life Questionnaire (MLQ)',
    },
    authors: 'Dan P. McAdams & Ed de St. Aubin (1992) · Michael F. Steger et al. (2006)',
    primaryCitation:
      'McAdams, D. P., & de St. Aubin, E. (1992). A theory of generativity and its assessment through self-report, behavioral acts, and narrative themes. JPSP, 62(6), 1003–1015.',
    doi: '10.1037/0022-3514.62.6.1003',
    secondaryCitation:
      'Steger, M. F., et al. (2006). Meaning in Life Questionnaire. J. Counseling Psychology, 53(1), 80–93.',
    secondaryDoi: '10.1037/0022-0167.53.1.80',
    scaleDescription: {
      ar: 'يقيس نقل الخبرة والأثر الإيجابي للأجيال القادمة مع حضور المعنى والرضا عن القيم الشخصية.',
      en: 'Assesses mentoring, legacy, and Presence of Meaning separately from ongoing Search.',
    },
    reportedAlpha: 'LGS α = .83–.84 · MLQ α = .82–.88',
    scoringRuleSummary: {
      ar: 'فصل حضور المعنى عن البحث عنه في MLQ مع تطبيع 0–100 لقراءة الأثر والقيم.',
      en: 'Keeps MLQ Presence and Search separate with 0–100 normalization.',
    },
    constructFraming: {
      ar: 'يتناول مرحلة «الإثمار والأثر» عند إريكسون بوصفها مصدراً عميقاً للسكينة والانتماء.',
      en: 'Honors Erikson’s generativity and legacy stage as a deep anchor of serenity and belonging.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'إطار تأملي تكريمي غير تشخيصي، موحّد بين الجنسين.',
      en: 'Non-diagnostic legacy reflection frame, uniform across sexes.',
    },
    licenseStatus: 'research_free_commercial_permission_required',
    licenseNote: {
      ar: 'استُشهد بالمرجع العلمي دون نسخ بنود محمية حرفياً.',
      en: 'References published peer-reviewed work without embedding verbatim items.',
    },
    referenceReliabilityAlpha: 0.84,
    supportGuidePage: null,
  },
  childhood: {
    cohort: 'older_adult',
    chapterNumber: 6,
    chapterId: 'childhood',
    instrumentCode: 'Life Review (Butler)',
    fullName: {
      ar: 'إطار مراجعة الحياة وتكامل السيرة الذاتية (Butler / Erikson)',
      en: 'Life Review & Ego Integrity Framework (Butler, 1963 / Erikson, 1982)',
    },
    authors: 'Robert N. Butler (1963) · Erik H. Erikson (1982)',
    primaryCitation:
      'Butler, R. N. (1963). The life review: An interpretation of reminiscence in the aged. Psychiatry, 26(1), 65–76.',
    doi: '10.1080/00332747.1963.11023339',
    secondaryCitation:
      'Erikson, E. H. (1982). The Life Cycle Completed: A Review. W. W. Norton & Company.',
    scaleDescription: {
      ar: 'مراجعة دافئة للذكريات والأدوار السابقة لتحويل الحنين إلى تصالح وتكامل دون ندم خانق.',
      en: 'Warm reflection on past memories and chapters, turning reminiscence into calm integration.',
    },
    reportedAlpha: 'Validated qualitative/clinical frame',
    scoringRuleSummary: {
      ar: 'تقييم 6 بنود (0–4، تطبيع 0–100) مع ربط مباشر بدليل الدعم المختص (ص 198) عند ثقل الذكريات.',
      en: '6 reflection items (0–4, normalized 0–100) paired with Support Guide referral (p. 198) if memories feel heavy.',
    },
    constructFraming: {
      ar: 'يرى استدعاء الذكريات عملية نضج طبيعية تساعد على السلام الداخلي وتوثيق الحكمة للعائلة.',
      en: 'Frames reminiscence as a healthy developmental task supporting peace and family storytelling.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'إطار تأملي آمن غير تشخيصي؛ عند استثارة أحزان قديمة مؤلمة راجع ص 198.',
      en: 'Gentle non-diagnostic reflection; consult p. 198 if old grief feels overwhelming.',
    },
    licenseStatus: 'internal_educational',
    licenseNote: {
      ar: 'محتوى داخلي مستند إلى الأدبيات العلمية الكلاسيكية.',
      en: 'Internal educational content grounded in classic gerontology literature.',
    },
    referenceReliabilityAlpha: 0.80,
    supportGuidePage: 198,
  },
  adolescence: {
    cohort: 'older_adult',
    chapterNumber: 7,
    chapterId: 'adolescence',
    instrumentCode: 'ULS-8 + LSNS-6',
    fullName: {
      ar: 'مقياس الوحدة المختصر (ULS-8) وشبكة التواصل الاجتماعي (LSNS-6)',
      en: 'UCLA Loneliness Scale – Short Form (ULS-8) & Lubben Social Network Scale (LSNS-6)',
    },
    authors: 'Ron D. Hays & M. Robin DiMatteo (1987) · James Lubben et al. (2006)',
    primaryCitation:
      'Hays, R. D., & DiMatteo, M. R. (1987). A short-form measure of loneliness. Journal of Personality Assessment, 51(1), 69–81.',
    doi: '10.1207/s15327752jpa5101_6',
    secondaryCitation:
      'Lubben, J., Blozik, E., Gillmann, G., Iliffe, S., et al. (2006). Performance of an abbreviated version of the Lubben Social Network Scale among three European community-dwelling older adult populations. The Gerontologist, 46(4), 503–513.',
    secondaryDoi: '10.1093/geront/46.4.503',
    scaleDescription: {
      ar: 'ULS-8 (8 بنود، سلم 1–4، عكس [3، 6]) لرصد جودة التواصل والحماية من العزلة الاجتماعية.',
      en: 'ULS-8 (8 items, 1–4, reverse [3, 6]) assessing perceived connection and isolation risk.',
    },
    reportedAlpha: 'ULS-8 α = .84 · LSNS-6 α = .83',
    scoringRuleSummary: {
      ar: 'تُحوّل الدرجة إلى 0–100 (أعلى = شعور أكبر بالعزلة في ULS-8 الخام، أو أكبر بالتواصل بعد العكس).',
      en: 'Normalized 0–100 with clear labeling distinguishing raw isolation from connectedness.',
    },
    constructFraming: {
      ar: 'العزلة قابلة للتخفيف بخطوات تواصل صغيرة ومستمرة؛ جودة العلاقة أهم من كثرة اللقاءات.',
      en: 'Loneliness eases through small, regular ties—quality of connection matters far more than crowd size.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'مؤشر اجتماعي وقائي غير تشخيصي يهدف لتعزيز الروابط والدفء الأسري والمجتمعي.',
      en: 'Preventive social indicator—never a diagnosis—designed to nurture warm ties.',
    },
    licenseStatus: 'research_free_commercial_permission_required',
    licenseNote: {
      ar: 'استُشهد بالدراسات المنشورة دون إدراج بنود محمية حرفياً.',
      en: 'Cites published scales without verbatim copyrighted item text.',
    },
    referenceReliabilityAlpha: 0.84,
    supportGuidePage: null,
  },
  adulthood: {
    cohort: 'older_adult',
    chapterNumber: 8,
    chapterId: 'adulthood',
    instrumentCode: 'CASP-19',
    fullName: {
      ar: 'مقياس جودة الحياة في سن النضج والتقاعد (CASP-19)',
      en: 'Quality of Life in Older Age Scale (CASP-19)',
    },
    authors: 'Martin Hyde, Richard D. Wiggins, Paul Higgs, & David B. Blane (2003)',
    primaryCitation:
      'Hyde, M., Wiggins, R. D., Higgs, P., & Blane, D. B. (2003). A measure of quality of life in early old age: The theory, development and properties of a needs satisfaction model (CASP-19). Aging & Mental Health, 7(3), 186–194.',
    doi: '10.1080/1360786031000101157',
    scaleDescription: {
      ar: '4 مجالات مستقلة: السيطرة (Control)، الاستقلالية (Autonomy)، تحقيق الذات (Self-Realization)، والمتعة (Pleasure).',
      en: '4 separate pillars: Control, Autonomy, Self-Realization, and Pleasure.',
    },
    reportedAlpha: 'CASP-19 subscales α = .60–.77 (total ≈ .84)',
    scoringRuleSummary: {
      ar: 'تُقرأ الأبعاد الأربعة منفصلة لإبراز مصادر البهجة اليومية ومجالات الحاجة لمساندة مرنة.',
      en: 'Reports all 4 pillars separately to honor everyday joy and practical autonomy.',
    },
    constructFraming: {
      ar: 'ينظر لمرحلة التقاعد كفصلٍ جديد للحرية والفضول والخدمة الهادئة لا كهامش للحياة.',
      en: 'Reframes retirement and later life as a rich chapter of agency, curiosity, and quiet joy.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'مؤشر وصفي لجودة الحياة اليومية، غير تشخيصي.',
      en: 'Descriptive quality-of-life reflection, non-diagnostic.',
    },
    licenseStatus: 'research_free_commercial_permission_required',
    licenseNote: {
      ar: 'استُشهد بمرجع Hyde et al. (2003) دون إدراج بنود محمية حرفياً.',
      en: 'Cites Hyde et al. (2003) without verbatim copyrighted items.',
    },
    referenceReliabilityAlpha: 0.84,
    supportGuidePage: null,
  },
  'trauma-reflection': {
    cohort: 'older_adult',
    chapterNumber: 9,
    chapterId: 'trauma-reflection',
    instrumentCode: 'DPM + ICG Frame',
    fullName: {
      ar: 'النموذج الثنائي للتكيّف مع الفقد (DPM) وإطار الوعي بالحزن الممتد',
      en: 'Dual Process Model of Bereavement (DPM) & Gentle Grief Awareness Frame',
    },
    authors: 'Margaret Stroebe & Henk Schut (1999) · Holly G. Prigerson et al. (1995)',
    primaryCitation:
      'Stroebe, M., & Schut, H. (1999). The dual process model of coping with bereavement: Rationale and description. Death Studies, 23(3), 197–224.',
    doi: '10.1080/074811899201046',
    secondaryCitation:
      'Prigerson, H. G., Maciejewski, P. K., Reynolds, C. F., et al. (1995). Inventory of Complicated Grief. Psychiatry Research, 59(1–2), 65–79.',
    secondaryDoi: '10.1016/0165-1781(95)02757-2',
    scaleDescription: {
      ar: 'يفصل بلطف بين «التوجّه نحو الخسارة» و«التوجّه نحو ترميم الحياة اليومية»، مع إحالة إلزامية للدعم (ص 198).',
      en: 'Gently honors oscillation between loss-oriented grief and restoration-oriented living, linked to p. 198.',
    },
    reportedAlpha: 'ICG reference α = .94 (clinical context only)',
    scoringRuleSummary: {
      ar: 'مسح توعوي لطيف غير تشخيصي (0–4، تطبيع 0–100) مع توجيه صريح لدليل الدعم المختص (ص 198).',
      en: 'Gentle non-diagnostic awareness check (0–4, normalized 0–100) with explicit p. 198 referral.',
    },
    constructFraming: {
      ar: 'يعامل الحزن على الأحبّة والتحولات الكبرى باحترام عميق دون استعجال أو تصنيف مرضي.',
      en: 'Treats grief for loved ones and major losses with deep dignity—never rushing or pathologizing.',
    },
    nonDiagnosticDisclaimer: {
      ar: 'تنبيه أمان غير تشخيصي: إذا استمر الحزن معيقاً للراحة اليومية، راجع دليل الدعم المختص (ص 198).',
      en: 'Safety notice: when grief stays heavily disabling, please consult the Licensed Support Guide (p. 198).',
    },
    licenseStatus: 'internal_educational',
    licenseNote: {
      ar: 'إطار تثقيفي داعم مستند لأدبيات الفقد المحكمة دون إدراج بنود سريرية حرفية.',
      en: 'Supportive educational framing citing peer-reviewed bereavement research with zero clinical items.',
    },
    referenceReliabilityAlpha: 0.86,
    supportGuidePage: 198,
  },
};

export function getAdultOlderSpec(
  cohort: 'adult' | 'older_adult',
  chapterId: string,
): PeerReviewedChapterSpec | null {
  return cohort === 'older_adult'
    ? OLDER_ADULT_PSYCHOMETRIC_SPECS[chapterId] ?? null
    : ADULT_PSYCHOMETRIC_SPECS[chapterId] ?? null;
}

/**
 * Deduplicated peer-reviewed bibliography for the Adult & Older Adult editions
 * (rendered cleanly inside closing References pp. 196–197).
 */
export function getPeerReviewedBibliography(
  cohort: 'adult' | 'older_adult',
): PeerReviewedChapterSpec[] {
  const map =
    cohort === 'older_adult'
      ? OLDER_ADULT_PSYCHOMETRIC_SPECS
      : ADULT_PSYCHOMETRIC_SPECS;
  return Object.values(map).sort((a, b) => a.chapterNumber - b.chapterNumber);
}
