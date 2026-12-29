import type {
  BilingualText,
  Chapter0ValiditySummary,
  ExtendedAxisId,
  Language,
  LikertValue,
  SexOption,
} from '../types/platform.ts';
import {
  applyGenderTokens,
  formatGenderText,
  pickByGender,
} from '../utils/genderPhrasing.ts';
import type { YouthAdultIllustrationKey } from '../utils/youthAdultIllustrations.ts';

export const YOUTH_ADULT_SUPPLEMENT_ID = 'youth_adult_supplement' as const;
export const YOUTH_ADULT_SCHEMA_VERSION = 'YOUTH_ADULT_V1' as const;

export type YouthAdultCohort = 'young_adult' | 'adult';

export type YouthAdultPillarId =
  | 'foundations_career'
  | 'relations_environment'
  | 'resilience_decisions'
  | 'integration_action';

export const YOUTH_ADULT_PILLAR_ORDER: YouthAdultPillarId[] = [
  'foundations_career',
  'relations_environment',
  'resilience_decisions',
  'integration_action',
];

export interface YouthAdultPillarMeta {
  id: YouthAdultPillarId;
  illustrationKey: YouthAdultIllustrationKey;
  label: BilingualText;
  description: BilingualText;
  highNote: BilingualText;
  moderateNote: BilingualText;
  lowNote: BilingualText;
}

export interface YouthAdultQuestionDef {
  id: string;
  pillarId: YouthAdultPillarId;
  /** When true, 0–4 normalized score uses `scored = 4 - raw`. */
  reverse: boolean;
  /** Indicates university/workplace/digital bullying risk screen trigger when elevated. */
  bullyingIndicator?: boolean;
  situationTag: BilingualText;
  text: BilingualText;
  eduComment: {
    high: BilingualText;
    moderate: BilingualText;
    low: BilingualText;
    skipped: BilingualText;
  };
}

export interface YouthAdultExerciseDef {
  id: string;
  pillarId: YouthAdultPillarId;
  illustrationKey: YouthAdultIllustrationKey;
  title: BilingualText;
  duration: BilingualText;
  goal: BilingualText;
  steps: BilingualText[];
  writePrompt: BilingualText;
}

export interface YouthAdultPillarScore {
  id: YouthAdultPillarId;
  label: BilingualText;
  description: BilingualText;
  score100: number | null;
  level: 'high' | 'moderate' | 'low' | 'unanswered';
  answeredCount: number;
  totalCount: number;
  summary: BilingualText;
}

export interface YouthAdultItemReview {
  id: string;
  pillarId: YouthAdultPillarId;
  pillarLabel: BilingualText;
  reverse: boolean;
  situationTag: BilingualText;
  text: BilingualText;
  selectedValue: LikertValue | undefined;
  raw0to4: number | null;
  scored0to4: number | null;
  band: 'high' | 'moderate' | 'low' | 'skipped' | 'unanswered';
  comment: BilingualText;
}

export interface YouthAdultBullyingTrigger {
  triggered: boolean;
  riskScore100: number | null;
  title: BilingualText;
  nonDiagnosticBadge: BilingualText;
  body: BilingualText;
  steps: BilingualText[];
  disclaimer: BilingualText;
}

export interface YouthAdultGeneratedReport {
  supplementId: typeof YOUTH_ADULT_SUPPLEMENT_ID;
  schemaVersion: typeof YOUTH_ADULT_SCHEMA_VERSION;
  cohort: YouthAdultCohort;
  scale: [0, 4];
  overallScore100: number | null;
  overallLevel: 'high' | 'moderate' | 'low' | 'unanswered';
  answeredCount: number;
  skippedCount: number;
  totalItems: number;
  pillars: Record<YouthAdultPillarId, YouthAdultPillarScore>;
  pillarOrder: YouthAdultPillarId[];
  top3Strengths: Array<{ id: string; label: BilingualText; score100: number; tag: BilingualText }>;
  growthPriorities: Array<{ id: string; label: BilingualText; score100: number; tag: BilingualText }>;
  chapter0Status: {
    key: 'quiet' | 'consistency_review' | 'defensive_perfectionism' | 'unanswered';
    label: BilingualText;
    note: BilingualText;
  };
  extendedAxesSnapshot: Array<{
    axisId: ExtendedAxisId;
    score100: number | null;
  }>;
  consistencyScore100: number | null;
  consistencyNote: BilingualText;
  itemReviews: YouthAdultItemReview[];
  openingLetter: BilingualText;
  companionLetter: BilingualText;
  bullyingSupplement: YouthAdultBullyingTrigger;
}

export function isYouthOrAdultCohort(ageCohort?: string): ageCohort is YouthAdultCohort {
  return ageCohort === 'young_adult' || ageCohort === 'adult';
}

export const YOUTH_ADULT_PILLARS: Record<YouthAdultPillarId, YouthAdultPillarMeta> = {
  foundations_career: {
    id: 'foundations_career',
    illustrationKey: 'youth_career_compass',
    label: {
      ar: 'الأساسيات والمسار الجامعي والمهني الأول',
      en: 'Foundations & Early Career Direction',
    },
    description: {
      ar: 'وضوح الهوية، الوعي الذاتي، تنظيم الانفعال، والعادات اليومية الداعمة للاستقلال التدريجي وبناء المسار الأول.',
      en: 'Identity clarity, self-awareness, emotional regulation, and daily habits supporting gradual autonomy and career direction.',
    },
    highNote: {
      ar: 'تظهر {{calm}} وقدرة عملية على تحويل قيمك إلى عادات يومية واضحة تدعم استقلالك التدريجي.',
      en: 'You translate core values into steady daily habits that support grounded autonomy.',
    },
    moderateNote: {
      ar: 'تمتلك قاعدة طيبة في المسار والوعي الذاتي؛ تحديد أولوية أسبوعية واحدة سيخفف التشتّت سريعاً.',
      en: 'Strong emerging clarity—anchoring one weekly habit will reduce decision scatter fast.',
    },
    lowNote: {
      ar: 'لا يُشترط أن تكون كل الخطوات واضحة دفعة واحدة؛ ابدأ بعادة يومية صغيرة وخطوة مسار واقعية.',
      en: 'Not every step needs full certainty at once—start with one small steady habit.',
    },
  },
  relations_environment: {
    id: 'relations_environment',
    illustrationKey: 'youth_boundaries_balance',
    label: {
      ar: 'العلاقات والبيئة والضغوط الرقمية',
      en: 'Relationships, Boundaries & Digital Pressure',
    },
    description: {
      ar: 'التواصل الواضح، الحدود الصحية في الزمالة والعلاقات العاطفية، وإدارة المقارنة الرقمية والضغوط الاجتماعية.',
      en: 'Clear communication, healthy boundaries in peer/work/romantic bonds, and managing digital comparison.',
    },
    highNote: {
      ar: 'تدير حدودك بوعي واحترام متبادل، ولا تسمح للمقارنة الرقمية بتعريف قيمتك.',
      en: 'You hold respectful boundaries while keeping online comparison in clear perspective.',
    },
    moderateNote: {
      ar: 'الوعي العلائقي حاضر؛ قد تفيدك جمل حدود جاهزة ومراجعة الحسابات المرهقة رقمياً.',
      en: 'Good relational awareness—ready boundary scripts and lighter feeds bring extra calm.',
    },
    lowNote: {
      ar: 'استنزاف العلاقات أو المقارنة الرقمية قابل للضبط؛ تذكّر أن حماية وقتك وكرامتك أولوية مشروعة.',
      en: 'Social and digital fatigue are manageable—protecting your time and dignity comes first.',
    },
  },
  resilience_decisions: {
    id: 'resilience_decisions',
    illustrationKey: 'youth_resilience_steps',
    label: {
      ar: 'المرونة والقرارات الأولى والاحتراق المبكر',
      en: 'Resilience, First Decisions & Early Burnout',
    },
    description: {
      ar: 'مواجهة الأزمات والشك المهني، رصد التحيزات المعرفية، القرارات المالية الأولى، والوقاية من الاحتراق المبكر.',
      en: 'Navigating setbacks, career doubt, cognitive biases, early financial choices, and burnout prevention.',
    },
    highNote: {
      ar: 'توازن متميّز بين الطموح الواقعي وحماية طاقتك من الاحتراق والقرارات المتسرّعة.',
      en: 'Healthy balance between ambition, calm decision pacing, and energy protection.',
    },
    moderateNote: {
      ar: 'تتعامل مع أغلب التحديات باتزان؛ مراجعة التحيزات والميزانية الشهرية البسيطة تعزز ثباتك.',
      en: 'Steady coping overall—a brief bias check and simple budget review sharpen clarity.',
    },
    lowNote: {
      ar: 'الشك المهني وضغط القرارات الأولى شائع جداً؛ قسّم القرار إلى تجربة صغيرة قابلة للتعديل.',
      en: 'Career doubt and early pressure are common—turn big choices into small reversible tests.',
    },
  },
  integration_action: {
    id: 'integration_action',
    illustrationKey: 'youth_career_compass',
    label: {
      ar: 'التكامل والتطبيق وخطة المتابعة',
      en: 'Integration, Review & Action Continuity',
    },
    description: {
      ar: 'تحويل قراءة التقارير إلى التزام واقعي عبر بطاقة عمل 7 أيام وخطة 90 يوماً قابلة للمراجعة الهادئة.',
      en: 'Turning self-knowledge into steady follow-through using the 7-day action card and 90-day roadmap.',
    },
    highNote: {
      ar: 'اتساق ممتاز بين الوعي والتنفيذ الهادئ، مع مرونة تحمي الاستمرارية.',
      en: 'Strong follow-through connecting reflection to flexible, sustainable execution.',
    },
    moderateNote: {
      ar: 'لديك استعداد عملي واضح؛ ثبت موعداً أسبوعياً قصيراً (10 دقائق) لمراجعة التقدّم.',
      en: 'Clear readiness—anchor one 10-minute weekly review to sustain momentum.',
    },
    lowNote: {
      ar: 'استبدل الخطط الضخمة بخطوة أسبوعية واحدة قابلة للقياس، واحتفل بثباتك الصغير.',
      en: 'Swap overwhelming plans for one measurable weekly action.',
    },
  },
};

export const YOUTH_ADULT_QUESTIONS: YouthAdultQuestionDef[] = [
  // Pillar 1: foundations_career (4 items: 2 direct + 2 reverse)
  {
    id: 'YA-01',
    pillarId: 'foundations_career',
    reverse: false,
    situationTag: { ar: 'استقلال ومسار أول', en: 'Early Path & Autonomy' },
    text: {
      ar: 'أمتلك تصوراً واقعياً ومرناً لخطوتي الدراسية أو المهنية القادمة، وأتعامل مع الغموض دون شلل.',
      en: 'I hold a realistic, flexible view of my next study or career step without freezing in uncertainty.',
    },
    eduComment: {
      high: { ar: 'نضج عملي واضح! المرونة تفتح أبواباً لا تتيحها الخطط الجامدة.', en: 'Clear practical maturity—flexibility beats rigid certainty.' },
      moderate: { ar: 'تصوّر متوازن؛ كتابة بديلين واقعيين يقلّل قلق القرار كثيراً.', en: 'Solid base—mapping two realistic options eases uncertainty.' },
      low: { ar: 'الغموض في بداية المسار طبيعي تماماً؛ جرّب استكشاف مجال واحد لمدة أسبوعين.', en: 'Early uncertainty is normal—test one small direction for two weeks.' },
      skipped: { ar: 'يمكنك العودة لهذا البند حين تتضح أولوياتك الحالية.', en: 'Revisit anytime as current priorities sharpen.' },
    },
  },
  {
    id: 'YA-02',
    pillarId: 'foundations_career',
    reverse: true,
    situationTag: { ar: 'عادات اليوم والانضباط', en: 'Daily Habits' },
    text: {
      ar: 'يضيع يومي بين التسويف والتشتّت الرقمي مما يضعف قدرتي على إنجاز عاداتي الأساسية.',
      en: 'My days slip into procrastination and digital distraction, disrupting core routines.',
    },
    eduComment: {
      high: { ar: 'إدارة واعية لانتباهك ووقتك تحمي إنجازك اليومي.', en: 'Strong attention stewardship protecting everyday momentum.' },
      moderate: { ar: 'التشتّت يزور الجميع؛ قاعدة 25 دقيقة تركيز مع إبعاد الهاتف تعيد السيطرة سريعاً.', en: 'Focus drifts sometimes—one 25-minute phone-away block resets rhythm.' },
      low: { ar: 'التسويف غالباً علامة إرهاق أو ضخامة المهمة لا كسلاً؛ قسّمها لأول 5 دقائق فقط.', en: 'Procrastination often signals overwhelm, not laziness—start with 5 minutes.' },
      skipped: { ar: 'راجع تمرين العادات اليومية أدناه عند الحاجة.', en: 'Check the daily rhythm exercise below anytime.' },
    },
  },
  {
    id: 'YA-03',
    pillarId: 'foundations_career',
    reverse: false,
    situationTag: { ar: 'تنظيم الانفعال', en: 'Emotional Regulation' },
    text: {
      ar: 'ألاحظ توتري أو غضبي مبكراً وأمنح نفسي وقفة هادئة قبل الرد أو اتخاذ قرار حاسم.',
      en: 'I notice tension or frustration early and take a calm pause before reacting or deciding.',
    },
    eduComment: {
      high: { ar: 'مهارة قيادية عالية تحمي قراراتك وعلاقاتك في لحظات الضغط.', en: 'Strong self-regulation protecting both choices and relationships.' },
      moderate: { ar: 'خطوة ممتازة؛ ثلاث أنفاس بطيئة قبل إرسال رسالة حساسة تصنع فرقاً كبيراً.', en: 'Good awareness—three slow breaths before sending sensitive replies help.' },
      low: { ar: 'تأجيل الرد 10 دقائق فقط في لحظات الانفعال يحميك من ندم طويل.', en: 'Pausing 10 minutes before replying protects your peace and credibility.' },
      skipped: { ar: 'لا بأس بتخطي أي بند ومراجعته لاحقاً.', en: 'Skipping any item is always okay.' },
    },
  },
  {
    id: 'YA-04',
    pillarId: 'foundations_career',
    reverse: true,
    situationTag: { ar: 'هوية وقيمة ذاتية', en: 'Identity Clarity' },
    text: {
      ar: 'أشعر أنني أسير في مسار اختاره الآخرون لإرضائهم، وليس لأنه يعكس قيمي وقدراتي.',
      en: 'I feel pushed down a path chosen to please others rather than my own values and strengths.',
    },
    eduComment: {
      high: { ar: 'استقلالية صادقة تحفظ توافقك الداخلي بين ما تؤمن به وما تفعله.', en: 'Healthy ownership aligning daily choices with real values.' },
      moderate: { ar: 'يمكنك الجمع بين احترام محيطك وترك مساحة واضحة لخياراتك الشخصية.', en: 'You can respect others while reserving clear space for your direction.' },
      low: { ar: 'إرضاء الجميع على حساب مسارك يستنزفك؛ حدّد قيمة واحدة غير قابلة للتنازل.', en: 'Living solely for approval drains energy—name one core value to protect.' },
      skipped: { ar: 'هذا البند للتأمل الهادئ غير التشخيصي.', en: 'Non-diagnostic reflection prompt—revisit anytime.' },
    },
  },

  // Pillar 2: relations_environment (4 items: 2 direct + 2 reverse, includes bullying screen)
  {
    id: 'YA-05',
    pillarId: 'relations_environment',
    reverse: false,
    situationTag: { ar: 'حدود الزمالة والعلاقات', en: 'Healthy Boundaries' },
    text: {
      ar: 'أستطيع قول «لا» بلطف ووضوح في الجامعة أو العمل أو العلاقات عندما يتجاوز الطلب طاقتي أو حدودي.',
      en: 'I can say a polite, clear “no” in study, work, or relationships when requests exceed my limits.',
    },
    eduComment: {
      high: { ar: 'حدود ناضجة تمنع الاستنزاف وتحافظ على الاحترام المتبادل.', en: 'Mature boundaries protecting both energy and mutual respect.' },
      moderate: { ar: 'ابدأ بجملة قصيرة ومباشرة دون مبالغة في التبرير: «لا يناسبني الآن، يمكننا الترتيب لاحقاً».', en: 'Keep boundaries brief without over-explaining.' },
      low: { ar: 'الموافقة الدائمة لحساب راحتك تزرع الاحتراق والاستياء الصامت.', en: 'Chronic people-pleasing breeds quiet burnout and resentment.' },
      skipped: { ar: 'راجع بطاقة الحدود داخل الملحق.', en: 'See the boundaries card in this supplement.' },
    },
  },
  {
    id: 'YA-06',
    pillarId: 'relations_environment',
    reverse: true,
    situationTag: { ar: 'المقارنة الرقمية', en: 'Digital Comparison' },
    text: {
      ar: 'عندما أرى إنجازات الآخرين أو صورهم على المنصات، أشعر بالتأخّر أو نقص القيمة سريعاً.',
      en: 'Seeing others’ highlights and achievements online quickly makes me feel behind or inadequate.',
    },
    eduComment: {
      high: { ar: 'وعي رقمي ناضج يفصل بين الواجهات المنتقاة وواقع الجهد الإنساني.', en: 'Sharp digital clarity separating highlights from real timelines.' },
      moderate: { ar: 'كتم الحسابات التي تثير التوتر لأسبوع يمنح عقلك هدوءاً ملموساً.', en: 'Muting trigger feeds for a week restores calm quickly.' },
      low: { ar: 'المقارنة تسرق التركيز دون أن تقدّم خطة؛ عُد إلى مقياس تقدّمك الشخصي قبل 6 أشهر.', en: 'Measure yourself against your own pace 6 months ago, never curated feeds.' },
      skipped: { ar: 'المنصات تعرض نتائج منتقاة لا الصورة الكاملة.', en: 'Feeds display highlights, never the full picture.' },
    },
  },
  {
    id: 'YA-07',
    pillarId: 'relations_environment',
    reverse: false,
    situationTag: { ar: 'تواصل واضح', en: 'Clear Communication' },
    text: {
      ar: 'أعبّر عن احتياجي أو خلافي بلغة هادئة تصف الموقف بدل الهجوم أو الصمت العقابي.',
      en: 'I voice needs or disagreements calmly by describing the issue instead of attacking or shutting down.',
    },
    eduComment: {
      high: { ar: 'مهارة تواصل راقية تخفّف سوء الفهم وتبني ثقة حقيقية.', en: 'Strong interpersonal clarity fostering trust and repair.' },
      moderate: { ar: 'استخدم صيغة «أشعر… عندما… وأفضّل…» ليبقى الحوار عملياً.', en: 'Try “I noticed… I feel… and I prefer…” to keep talks steady.' },
      low: { ar: 'كتابة نقطتين قبل الحوار تساعد على الهدوء وتمنع انفجار التوتر المكبوت.', en: 'Jotting two brief points beforehand eases tense talks.' },
      skipped: { ar: 'يمكنك مراجعة هذا البند لاحقاً.', en: 'Revisit whenever helpful.' },
    },
  },
  {
    id: 'YA-08',
    pillarId: 'relations_environment',
    reverse: true,
    bullyingIndicator: true,
    situationTag: { ar: 'تنمر جامعي أو مهني أو رقمي', en: 'Campus/Work/Digital Bullying' },
    text: {
      ar: 'أتعرض لتهميش أو سخرية أو ضغط رقمي متكرر في الجامعة أو بيئة العمل يجعلني أتوتر أو أتجنب المشاركة.',
      en: 'I face repeated exclusion, mocking, or digital pressure at university or work that triggers stress or avoidance.',
    },
    eduComment: {
      high: { ar: 'مطمئن أن بيئتك الحالية تخلو من مؤشرات التنمر المتكرر المرهقة.', en: 'Reassuring that your environment feels free of repeated harassment.' },
      moderate: { ar: 'رصد المضايقة مبكراً وتوثيقها الهادئ يحمي كرامتك ويمنع تفاقمها.', en: 'Early awareness and calm notes stop small pressure from escalating.' },
      low: { ar: 'هذا البند يفعّل ملحق الأمان المستقل أدناه (توثيق هادئ + حدود + قنوات دعم غير تشخيصية). التعرّض للتنمر ليس خطأك أبداً.', en: 'This triggers the optional Campus/Workplace Safety Card below. Repeated harm is never your fault.' },
      skipped: { ar: 'أمانك أولوية؛ بطاقة الأمان والإحالة متاحة دائماً في الملحق.', en: 'Your safety matters first—the referral card remains available anytime.' },
    },
  },

  // Pillar 3: resilience_decisions (4 items: 2 direct + 2 reverse)
  {
    id: 'YA-09',
    pillarId: 'resilience_decisions',
    reverse: false,
    situationTag: { ar: 'القرارات المالية الأولى', en: 'Early Financial Clarity' },
    text: {
      ar: 'أتابع مصاريفي والتزاماتي المالية الأساسية بواقعية وأحاول ترك هامش أمان ولو صغيراً.',
      en: 'I track core spending and obligations realistically and try to build even a small safety buffer.',
    },
    eduComment: {
      high: { ar: 'انضباط مالي واقعي يمنحك حرية قرار أكبر وهدوءاً نفسياً ملموساً.', en: 'Grounded financial discipline expanding real choices and calm.' },
      moderate: { ar: 'مراجعة أسبوعية لمدة 5 دقائق تمنع المفاجآت وتقوّي ثقتك.', en: 'A 5-minute weekly check prevents stress surprises.' },
      low: { ar: 'البدء بتتبّع 3 بنود إنفاق فقط أسهل وأكثر استدامة من الجداول المعقّدة.', en: 'Start tracking just 3 main categories—simple beats complex.' },
      skipped: { ar: 'القرارات المالية مهارة تُكتسب بالتدرّج لا بالكمال.', en: 'Financial stewardship grows gradually.' },
    },
  },
  {
    id: 'YA-10',
    pillarId: 'resilience_decisions',
    reverse: true,
    situationTag: { ar: 'الاحتراق المبكر', en: 'Early Burnout' },
    text: {
      ar: 'أشعر بإرهاق ذهني أو عاطفي شبه مستمر حتى بعد النوم أو عطلة نهاية الأسبوع.',
      en: 'I feel persistent mental or emotional exhaustion even after sleep or a weekend break.',
    },
    eduComment: {
      high: { ar: 'مؤشر تعافٍ جيد؛ حافظ على التوازن بين الجهد والراحة المخططة.', en: 'Strong recovery balance between effort and planned rest.' },
      moderate: { ar: 'احمِ مساءً واحداً أسبوعياً بلا شاشات أو مهام إنتاجية لتفريغ الحمل.', en: 'Protect one task-free evening weekly to discharge load.' },
      low: { ar: 'الإرهاق المتواصل علامة تستحق تخفيف الأحمال أو التحدّث مع داعم موثوق أو مختص.', en: 'Ongoing exhaustion merits load adjustment and trusted support.' },
      skipped: { ar: 'الراحة جزء من الاستمرار وليست ترفاً.', en: 'Rest protects continuity.' },
    },
  },
  {
    id: 'YA-11',
    pillarId: 'resilience_decisions',
    reverse: false,
    situationTag: { ar: 'مراجعة التحيزات المعرفية', en: 'Cognitive Bias Check' },
    text: {
      ar: 'عند القلق من الفشل، أتحقق من الدليل الواقعي قبل تصديق التوقّعات الكارثية عن مستقبلي.',
      en: 'When anxious about failure, I check real evidence before buying into catastrophic thoughts.',
    },
    eduComment: {
      high: { ar: 'مرونة فكرية ممتازة تحميك من الشك المهني المبالغ فيه.', en: 'Strong cognitive flexibility shielding against spirals.' },
      moderate: { ar: 'اسأل: «ما الدليل الفعلي؟ وما الاحتمال الأهدأ؟» لتقليص القلق فوراً.', en: 'Ask: “What is the real evidence and the calmer scenario?”' },
      low: { ar: 'العقل المتعب يميل للتهويل؛ كتابة الوقائع على ورقة تعيد التوازن بسرعة.', en: 'Tired minds catastrophize—writing concrete facts resets clarity.' },
      skipped: { ar: 'هذا البند أداة وعي معرفي غير تشخيصية.', en: 'Non-diagnostic cognitive reflection.' },
    },
  },
  {
    id: 'YA-12',
    pillarId: 'resilience_decisions',
    reverse: true,
    bullyingIndicator: true,
    situationTag: { ar: 'الشك المهني والضغط النفسي', en: 'Self-Doubt & Pressure' },
    text: {
      ar: 'أشعر بعدم الأمان في بيئتي الدراسية أو المهنية لدرجة تُضعف ثقتي بكفاءتي وتجعلني أخشى المبادرة.',
      en: 'I feel unsafe in my study or work environment enough to shake confidence and avoid initiative.',
    },
    eduComment: {
      high: { ar: 'شعور مطمئن بالأمان والكفاءة داخل بيئتك الحالية.', en: 'Healthy confidence and psychological safety in your setting.' },
      moderate: { ar: 'ميّز بين النقد البنّاء للمهمة وبين التقليل الشخصي من قيمتك.', en: 'Separate constructive task feedback from personal belittling.' },
      low: { ar: 'انعدام الأمان قد يشير إلى بيئة ضاغطة أو تنمر مؤسسي؛ راجع بطاقة الأمان والإحالة المخصّصة.', en: 'Persistent unsafety warrants review—see the Safety & Referral Card below.' },
      skipped: { ar: 'يمكنك مراجعة مؤشرات الأمان لاحقاً بهدوء.', en: 'Review safety notes whenever ready.' },
    },
  },

  // Pillar 4: integration_action (4 items: 2 direct + 2 reverse)
  {
    id: 'YA-13',
    pillarId: 'integration_action',
    reverse: false,
    situationTag: { ar: 'المتابعة الأسبوعية', en: 'Weekly Follow-Through' },
    text: {
      ar: 'أخصص وقتاً قصيراً أسبوعياً لمراجعة ما أنجزته وتعديل خطتي بهدوء دون لوم قاسٍ.',
      en: 'I take a brief weekly pause to review progress and adjust calmly without harsh self-blame.',
    },
    eduComment: {
      high: { ar: 'ثبات ممتاز يحوّل الوعي الذاتي إلى تقدّم واقعي ملموس.', en: 'Strong rhythm turning reflection into real progress.' },
      moderate: { ar: '10 دقائق كل نهاية أسبوع تكفي لمراجعة بطاقة 7 أيام وتحديث خطتك.', en: 'Just 10 minutes weekly keeps the 7-day card alive.' },
      low: { ar: 'لا تنتظر خطة مثالية؛ راقب خطوة واحدة صغيرة هذا الأسبوع فقط.', en: 'Skip perfection—track one tiny step this week.' },
      skipped: { ar: 'بطاقة الـ 7 أيام موجودة في ملحق الكتاب.', en: 'Your 7-day card sits in the book addendum.' },
    },
  },
  {
    id: 'YA-14',
    pillarId: 'integration_action',
    reverse: true,
    situationTag: { ar: 'كمالية التنفيذ', en: 'All-or-Nothing Trap' },
    text: {
      ar: 'إذا تعثّرت يوماً أو يومين في خطتي، أتركها بالكامل وأشعر أن الجهد ذهب هباءً.',
      en: 'If I miss a day or two on a plan, I drop it entirely and assume the effort failed.',
    },
    eduComment: {
      high: { ar: 'مرونة ناضجة! العودة الهادئة سر الاستمرارية طويلة المدى.', en: 'Wise resilience—calm restarts power long-term habits.' },
      moderate: { ar: 'اعتمد قاعدة «لا تقطع يومين متتاليين» كبديل عملي للكمال.', en: 'Use the “never miss twice” rule instead of perfection.' },
      low: { ar: 'فخ «الكل أو لا شيء» يرهق الإرادة؛ العودة بنصف خطوة إنجاز حقيقي.', en: 'Returning at 50% beats quitting 100%.' },
      skipped: { ar: 'التدرّج أصدق من القفزات المتقطّعة.', en: 'Steady pacing outperforms brief sprints.' },
    },
  },
  {
    id: 'YA-15',
    pillarId: 'integration_action',
    reverse: false,
    situationTag: { ar: 'قراءة التقارير والبيانات', en: 'Insight Literacy' },
    text: {
      ar: 'أتعامل مع نتائج الاختبارات كمرآة استكشافية تساعدني على التعلّم، لا كحكم نهائي أو تشخيص.',
      en: 'I treat assessment results as a mirror for reflection and growth, never a fixed label.',
    },
    eduComment: {
      high: { ar: 'فهم منهجي رصين يحمي استقلاليتك ومرونة تطوّرك.', en: 'Grounded literacy keeping assessments empowering and non-rigid.' },
      moderate: { ar: 'اربط كل نتيجة بموقف واحد حقيقي من الشهر الماضي لتصبح عملية.', en: 'Anchor every score to one concrete moment from last month.' },
      low: { ar: 'الأرقام لا تختصرك أبداً؛ هي مؤشر مؤقّت قابل للتطوّر بالوعي والممارسة.', en: 'Scores never define you—they highlight starting points.' },
      skipped: { ar: 'النتائج استرشادية تثقيفية دائماً.', en: 'Results remain strictly educational.' },
    },
  },
  {
    id: 'YA-16',
    pillarId: 'integration_action',
    reverse: true,
    situationTag: { ar: 'العزلة عن الدعم', en: 'Avoiding Support' },
    text: {
      ar: 'أؤجّل طلب الاستشارة أو الدعم من مرشد أو مختص أو صديق موثوق رغم تراكم الضغوط.',
      en: 'I delay asking for guidance from a mentor, specialist, or trusted peer even as pressure piles up.',
    },
    eduComment: {
      high: { ar: 'وعي شجاع بأهمية شبكة الدعم والمشورة المتزنة.', en: 'Wise openness to healthy mentorship and support.' },
      moderate: { ar: 'مشاركة سؤال واحد مع شخص موثوق تختصر أسابيع من التفكير الدائري.', en: 'One honest question shared saves weeks of rumination.' },
      low: { ar: 'طلب المشورة أو الدعم المهني دليل نضج وحسن إدارة للموارد لا ضعف.', en: 'Seeking guidance is mature resource stewardship, never weakness.' },
      skipped: { ar: 'مراجعة دليل الدعم المختص في الكتاب متاحة دوماً.', en: 'Professional support guidance sits in the closing section.' },
    },
  },
];

export const YOUTH_ADULT_EXERCISES: YouthAdultExerciseDef[] = [
  {
    id: 'ya_career_clarity',
    pillarId: 'foundations_career',
    illustrationKey: 'youth_career_compass',
    title: { ar: 'خريطة الاستقلال والمسار الأول (تجربة أسبوعين)', en: 'First-Path Clarity & 2-Week Micro-Test' },
    duration: { ar: '10 دقائق تخطيط', en: '10 min setup' },
    goal: {
      ar: 'تحويل الحيرة المهنية أو الدراسية إلى تجربة صغيرة آمنة قابلة للقياس دون قرارات جذرية متسرّعة.',
      en: 'Turn career/study uncertainty into one safe, measurable two-week experiment.',
    },
    steps: [
      { ar: 'اكتب خياراً واحداً يثير فضولك ومهارة واحدة مرتبطة به.', en: 'Name one option that sparks curiosity and one skill it uses.' },
      { ar: 'تواصل مع شخص واحد يعمل/يدرس في المجال لطرح سؤالين واقعيين.', en: 'Ask one practitioner two grounded questions about daily reality.' },
      { ar: 'خصّص 20 دقيقة يومياً لمدة 14 يوماً لتجربة عملية قبل الحكم.', en: 'Invest 20 minutes daily for 14 days before drawing conclusions.' },
    ],
    writePrompt: {
      ar: 'التجربة الصغيرة التي سأختبرها خلال الأسبوعين القادمين هي:',
      en: 'My low-risk 2-week experiment will be:',
    },
  },
  {
    id: 'ya_boundary_financial_reset',
    pillarId: 'relations_environment',
    illustrationKey: 'youth_boundaries_balance',
    title: { ar: 'ميثاق الحدود الهادئة وهامش الأمان المالي', en: 'Calm Boundaries & Basic Safety-Buffer Check' },
    duration: { ar: '8 دقائق', en: '8 minutes' },
    goal: {
      ar: 'ضبط استنزاف الوقت والعلاقات وبناء هامش أمان مالي أولي ولو برقم بسيط.',
      en: 'Reduce social/time drain and set a realistic introductory savings buffer.',
    },
    steps: [
      { ar: 'اكتب جملة رفض مهذبة جاهزة لطلب متكرر يستنزف وقتك.', en: 'Draft one polite refusal line for a recurring energy drain.' },
      { ar: 'اكتم 3 مصادر مقارنة رقمية ترفع قلقك خلال هذا الأسبوع.', en: 'Mute 3 comparison-triggering feeds for one week.' },
      { ar: 'راجع أهم 3 مصاريف شهرية وحدد نسبة بسيطة (ولو 5%) لاحتياطي الأمان.', en: 'Review top 3 monthly costs and reserve a modest buffer (even 5%).' },
    ],
    writePrompt: {
      ar: 'جملتي الهادئة لحماية وقتي + أول عادة مالية واقعية:',
      en: 'My calm boundary phrase + first realistic money habit:',
    },
  },
  {
    id: 'ya_burnout_decision_audit',
    pillarId: 'resilience_decisions',
    illustrationKey: 'youth_resilience_steps',
    title: { ar: 'فحص التحيز المعرفي والوقاية من الاحتراق المبكر', en: 'Cognitive Bias & Early Burnout Reset' },
    duration: { ar: '7 دقائق', en: '7 minutes' },
    goal: {
      ar: 'فكّ التهويل عن القرارات الأولى واستعادة الطاقة الذهنية قبل بلوغ الإرهاق.',
      en: 'De-escalate catastrophic thinking and protect recovery before burnout hits.',
    },
    steps: [
      { ar: 'سمِّ الفكرة القلقة بصراحة: «أخشى أن…».', en: 'Name the worry plainly: “I fear that…”' },
      { ar: 'اكتب دليلين واقعيين ضد الفكرة الكارثية، وبديلاً عملياً أهدأ.', en: 'List two concrete facts countering it and one calmer alternative.' },
      { ar: 'احجز ساعة تعافٍ واحدة حقيقية هذا الأسبوع بلا شاشات أو شعور بالذنب.', en: 'Schedule one guilt-free offline recovery hour this week.' },
    ],
    writePrompt: {
      ar: 'القرار الذي أحتاجه بهدوء، والخطوة الأولى الأصغر له:',
      en: 'The decision I can approach calmly and its smallest first step:',
    },
  },
];

/**
 * Formal JSON Schema describing the Youth & Adult question bank,
 * gender phrasing keys, and dynamically generated report payload.
 */
export const YOUTH_ADULT_JSON_SCHEMA = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  $id: 'discover-yourself/youth-adult-supplement-v1',
  title: 'Youth & Adult Dynamic Assessment & Report Schema',
  type: 'object',
  required: ['cohort', 'sex', 'answers', 'generatedReport'],
  properties: {
    cohort: { type: 'string', enum: ['young_adult', 'adult'] },
    sex: { type: 'string', enum: ['female', 'male', 'unspecified'] },
    genderTokens: {
      type: 'object',
      description: 'Resolved strictly neutral when sex=unspecified; no stereotyping for female/male.',
      properties: {
        you: { type: 'string' },
        calm: { type: 'string' },
        yourPace: { type: 'string' },
        forYou: { type: 'string' },
      },
    },
    answers: {
      type: 'object',
      additionalProperties: {
        oneOf: [
          { type: 'integer', minimum: 1, maximum: 5, description: 'Stored 1–5; mapped to raw 0–4; reverse uses 4 - raw.' },
          { type: 'string', enum: ['skip'] },
        ],
      },
    },
    generatedReport: {
      type: 'object',
      required: [
        'supplementId',
        'schemaVersion',
        'overallScore100',
        'pillars',
        'top3Strengths',
        'growthPriorities',
        'chapter0Status',
        'extendedAxesSnapshot',
        'bullyingSupplement',
      ],
      properties: {
        scale: { type: 'array', const: [0, 4] },
        formula: { type: 'string', const: 'score_100 = (sum(scored) / (N * 4)) * 100; scored = reverse ? (4 - raw) : raw' },
        overallScore100: { type: ['number', 'null'], minimum: 0, maximum: 100 },
        chapter0Status: {
          type: 'object',
          properties: {
            key: { type: 'string', enum: ['quiet', 'consistency_review', 'defensive_perfectionism', 'unanswered'] },
          },
        },
        extendedAxes: {
          type: 'array',
          items: { type: 'string', enum: ['EC', 'EM', 'PR', 'TS', 'AB', 'DS'] },
        },
      },
    },
  },
} as const;

function clamp100(n: number): number {
  return Math.max(0, Math.min(100, Math.round(n)));
}

function getLevel(score100: number | null): 'high' | 'moderate' | 'low' | 'unanswered' {
  if (score100 === null || !Number.isFinite(score100)) return 'unanswered';
  if (score100 >= 67) return 'high';
  if (score100 >= 34) return 'moderate';
  return 'low';
}

export function getYouthAdultQuestionLiveComment(
  questionId: string,
  value: LikertValue | undefined,
  lang: Language,
  sex?: SexOption,
): string | null {
  if (value === undefined) return null;
  const q = YOUTH_ADULT_QUESTIONS.find((item) => item.id === questionId);
  if (!q) return null;
  if (value === 'skip') return applyGenderTokens(q.eduComment.skipped[lang], lang, sex);
  if (typeof value !== 'number' || value < 1 || value > 5) return null;
  const raw = Math.max(0, Math.min(4, Math.round(value) - 1));
  const scored = q.reverse ? 4 - raw : raw;
  const band: 'high' | 'moderate' | 'low' = scored >= 3 ? 'high' : scored === 2 ? 'moderate' : 'low';
  return applyGenderTokens(q.eduComment[band][lang], lang, sex);
}

export function computeYouthAdultBullyingTrigger(
  answers: Record<string, LikertValue>,
  sex?: SexOption,
): YouthAdultBullyingTrigger {
  const indicators = YOUTH_ADULT_QUESTIONS.filter((q) => q.bullyingIndicator);
  let riskSum = 0;
  let count = 0;
  for (const q of indicators) {
    const val = answers[q.id];
    if (typeof val === 'number' && val >= 1 && val <= 5) {
      const raw = Math.max(0, Math.min(4, Math.round(val) - 1));
      // Indicators are reverse-coded; higher raw means higher exposure/risk.
      riskSum += raw;
      count += 1;
    }
  }
  const riskScore100 = count > 0 ? clamp100((riskSum / (count * 4)) * 100) : null;
  const triggered = riskScore100 !== null && riskScore100 >= 50;

  return pickByGender(sex, {
    female: {
      triggered,
      riskScore100,
      title: {
        ar: 'ملحق الأمان الاختياري: التعامل مع التنمر الجامعي أو المهني أو الرقمي',
        en: 'Optional Safety Supplement: Campus, Workplace & Digital Harassment',
      },
      nonDiagnosticBadge: { ar: 'إرشاد غير تشخيصي', en: 'Non-Diagnostic Guidance' },
      body: {
        ar: triggered
          ? 'رُصدت مؤشرات تستحق الانتباه حول التهميش أو الضغط الرقمي أو انعدام الأمان في محيطكِ الدراسي أو المهني. من حقّكِ حماية كرامتكِ بهدوء وتنظيم دون لوم الذات.'
          : 'هذه البطاقة متاحة كملحق وقائي اختياري متى احتجتِ إلى خطوات هادئة لحماية حدودكِ في الجامعة أو العمل أو المنصات الرقمية.',
        en: triggered
          ? 'Signals suggest possible pressure, exclusion, or digital harassment in your study or work setting. Protecting your dignity calmly and structurally is your right.'
          : 'This optional preventive card remains ready whenever you need calm steps for campus, workplace, or digital boundaries.',
      },
      steps: [
        { ar: 'وثّقي الوقائع بهدوء (تواريخ، رسائل، لقطات شاشة) دون الانجرار لردّ تصعيدي.', en: 'Keep calm records (dates, messages, screenshots) without escalating arguments.' },
        { ar: 'استعيني بجهة محايدة مختصة (الإرشاد الجامعي، الموارد البشرية، أو شخص موثوق خارج الدائرة).', en: 'Reach a structured channel (campus counseling, HR, or a trusted mentor outside the circle).' },
        { ar: 'فعّلي أدوات الحظر أو الخصوصية عند الأذى الرقمي، واطلبي دعماً مهنياً مرخّصاً عند استمرار الضغط.', en: 'Use mute/block/privacy controls online and seek licensed support if stress persists.' },
      ],
      disclaimer: {
        ar: 'ملاحظة: هذه الوحدة تثقيفية وقائية ولا تغني عن الإجراءات المؤسسية أو القانونية أو الرعاية المتخصّصة.',
        en: 'Note: Preventive educational guidance only; does not replace institutional policy, legal advice, or licensed care.',
      },
    },
    male: {
      triggered,
      riskScore100,
      title: {
        ar: 'ملحق الأمان الاختياري: التعامل مع التنمر الجامعي أو المهني أو الرقمي',
        en: 'Optional Safety Supplement: Campus, Workplace & Digital Harassment',
      },
      nonDiagnosticBadge: { ar: 'إرشاد غير تشخيصي', en: 'Non-Diagnostic Guidance' },
      body: {
        ar: triggered
          ? 'رُصدت مؤشرات تستحق الانتباه حول التهميش أو الضغط الرقمي أو انعدام الأمان في محيطكَ الدراسي أو المهني. من حقّكَ حماية كرامتكَ بهدوء وتنظيم دون لوم الذات.'
          : 'هذه البطاقة متاحة كملحق وقائي اختياري متى احتجتَ إلى خطوات هادئة لحماية حدودكَ في الجامعة أو العمل أو المنصات الرقمية.',
        en: triggered
          ? 'Signals suggest possible pressure, exclusion, or digital harassment in your study or work setting. Protecting your dignity calmly and structurally is your right.'
          : 'This optional preventive card remains ready whenever you need calm steps for campus, workplace, or digital boundaries.',
      },
      steps: [
        { ar: 'وثّق الوقائع بهدوء (تواريخ، رسائل، لقطات شاشة) دون الانجرار لردّ تصعيدي.', en: 'Keep calm records (dates, messages, screenshots) without escalating arguments.' },
        { ar: 'استعن بجهة محايدة مختصة (الإرشاد الجامعي، الموارد البشرية، أو شخص موثوق خارج الدائرة).', en: 'Reach a structured channel (campus counseling, HR, or a trusted mentor outside the circle).' },
        { ar: 'فعّل أدوات الحظر أو الخصوصية عند الأذى الرقمي، واطلب دعماً مهنياً مرخّصاً عند استمرار الضغط.', en: 'Use mute/block/privacy controls online and seek licensed support if stress persists.' },
      ],
      disclaimer: {
        ar: 'ملاحظة: هذه الوحدة تثقيفية وقائية ولا تغني عن الإجراءات المؤسسية أو القانونية أو الرعاية المتخصّصة.',
        en: 'Note: Preventive educational guidance only; does not replace institutional policy, legal advice, or licensed care.',
      },
    },
    neutral: {
      triggered,
      riskScore100,
      title: {
        ar: 'ملحق الأمان الاختياري: التعامل مع التنمر الجامعي أو المهني أو الرقمي',
        en: 'Optional Safety Supplement: Campus, Workplace & Digital Harassment',
      },
      nonDiagnosticBadge: { ar: 'إرشاد غير تشخيصي', en: 'Non-Diagnostic Guidance' },
      body: {
        ar: triggered
          ? 'رُصدت مؤشرات تستحق الانتباه حول التهميش أو الضغط الرقمي أو انعدام الأمان في المحيط الدراسي أو المهني. حماية الكرامة بهدوء وتنظيم حقّ أساسي دون لوم الذات.'
          : 'تظل هذه البطاقة متاحة كملحق وقائي اختياري لحماية الحدود الصحية في الجامعة أو العمل أو المنصات الرقمية.',
        en: triggered
          ? 'Signals suggest possible pressure, exclusion, or digital harassment in your study or work setting. Protecting your dignity calmly and structurally is a basic right.'
          : 'This optional preventive card remains ready for calm campus, workplace, or digital boundary steps.',
      },
      steps: [
        { ar: 'توثيق الوقائع بهدوء (تواريخ، رسائل، لقطات شاشة) مع تجنّب الجدال التصعيدي.', en: 'Keep calm records (dates, messages, screenshots) without escalating arguments.' },
        { ar: 'الاستعانة بقناة محايدة مختصة (الإرشاد الجامعي، الموارد البشرية، أو مرشد موثوق).', en: 'Reach a structured channel (campus counseling, HR, or a trusted mentor).' },
        { ar: 'تفعيل أدوات الحظر والخصوصية الرقمية وطلب دعم مرخّص عند استمرار الأثر النفسي.', en: 'Use online privacy/block tools and seek licensed support if distress persists.' },
      ],
      disclaimer: {
        ar: 'ملاحظة: هذه الوحدة تثقيفية وقائية ولا تغني عن الإجراءات المؤسسية أو القانونية أو الرعاية المتخصّصة.',
        en: 'Note: Preventive educational guidance only; does not replace institutional policy, legal advice, or licensed care.',
      },
    },
  });
}

export function computeYouthAdultSupplement(params: {
  cohort: YouthAdultCohort;
  answers: Record<string, LikertValue>;
  displayName?: string;
  sex?: SexOption;
  validitySummary?: Chapter0ValiditySummary;
  extendedAxisScores?: Partial<Record<ExtendedAxisId, number | null>>;
}): YouthAdultGeneratedReport {
  const {
    cohort,
    answers,
    displayName = '',
    sex,
    validitySummary,
    extendedAxisScores = {},
  } = params;

  const pillars = {} as Record<YouthAdultPillarId, YouthAdultPillarScore>;
  const itemReviews: YouthAdultItemReview[] = [];
  let totalAnswered = 0;
  let totalSkipped = 0;
  let totalScoredSum = 0;

  for (const pid of YOUTH_ADULT_PILLAR_ORDER) {
    const meta = YOUTH_ADULT_PILLARS[pid];
    const qs = YOUTH_ADULT_QUESTIONS.filter((q) => q.pillarId === pid);
    let pSum = 0;
    let pCount = 0;
    for (const q of qs) {
      const val = answers[q.id];
      if (val === 'skip') {
        totalSkipped += 1;
        continue;
      }
      if (typeof val === 'number' && Number.isFinite(val) && val >= 1 && val <= 5) {
        const raw = Math.max(0, Math.min(4, Math.round(val) - 1));
        const scored = q.reverse ? 4 - raw : raw;
        pSum += scored;
        pCount += 1;
        totalScoredSum += scored;
        totalAnswered += 1;
      }
    }
    const score100 = pCount > 0 ? clamp100((pSum / (pCount * 4)) * 100) : null;
    const level = getLevel(score100);
    const rawSummary =
      level === 'high'
        ? meta.highNote
        : level === 'moderate'
          ? meta.moderateNote
          : level === 'low'
            ? meta.lowNote
            : {
                ar: 'أجب عن بنود هذا المحور لتظهر خلاصته الشخصية هنا.',
                en: 'Answer this pillar’s items to unlock its personalized summary.',
              };

    pillars[pid] = {
      id: pid,
      label: formatGenderText(meta.label, sex),
      description: formatGenderText(meta.description, sex),
      score100,
      level,
      answeredCount: pCount,
      totalCount: qs.length,
      summary: formatGenderText(rawSummary, sex),
    };
  }

  for (const q of YOUTH_ADULT_QUESTIONS) {
    const meta = YOUTH_ADULT_PILLARS[q.pillarId];
    const val = answers[q.id];
    if (val === 'skip') {
      itemReviews.push({
        id: q.id,
        pillarId: q.pillarId,
        pillarLabel: formatGenderText(meta.label, sex),
        reverse: q.reverse,
        situationTag: formatGenderText(q.situationTag, sex),
        text: formatGenderText(q.text, sex),
        selectedValue: 'skip',
        raw0to4: null,
        scored0to4: null,
        band: 'skipped',
        comment: formatGenderText(q.eduComment.skipped, sex),
      });
      continue;
    }
    if (typeof val === 'number' && Number.isFinite(val) && val >= 1 && val <= 5) {
      const raw = Math.max(0, Math.min(4, Math.round(val) - 1));
      const scored = q.reverse ? 4 - raw : raw;
      const band: 'high' | 'moderate' | 'low' = scored >= 3 ? 'high' : scored === 2 ? 'moderate' : 'low';
      itemReviews.push({
        id: q.id,
        pillarId: q.pillarId,
        pillarLabel: formatGenderText(meta.label, sex),
        reverse: q.reverse,
        situationTag: formatGenderText(q.situationTag, sex),
        text: formatGenderText(q.text, sex),
        selectedValue: val,
        raw0to4: raw,
        scored0to4: scored,
        band,
        comment: formatGenderText(q.eduComment[band], sex),
      });
      continue;
    }
    itemReviews.push({
      id: q.id,
      pillarId: q.pillarId,
      pillarLabel: formatGenderText(meta.label, sex),
      reverse: q.reverse,
      situationTag: formatGenderText(q.situationTag, sex),
      text: formatGenderText(q.text, sex),
      selectedValue: undefined,
      raw0to4: null,
      scored0to4: null,
      band: 'unanswered',
      comment: formatGenderText(q.eduComment.skipped, sex),
    });
  }

  // Pairwise direct/reverse consistency per pillar
  let pairSum = 0;
  let pairCount = 0;
  for (const pid of YOUTH_ADULT_PILLAR_ORDER) {
    const dir = YOUTH_ADULT_QUESTIONS.find((q) => q.pillarId === pid && !q.reverse);
    const rev = YOUTH_ADULT_QUESTIONS.find((q) => q.pillarId === pid && q.reverse);
    if (!dir || !rev) continue;
    const vd = answers[dir.id];
    const vr = answers[rev.id];
    if (typeof vd !== 'number' || typeof vr !== 'number') continue;
    const ad = Math.max(0, Math.min(4, Math.round(vd) - 1));
    const ar = 4 - Math.max(0, Math.min(4, Math.round(vr) - 1));
    pairSum += Math.round(((4 - Math.abs(ad - ar)) / 4) * 100);
    pairCount += 1;
  }
  const consistencyScore100 = pairCount > 0 ? Math.round(pairSum / pairCount) : null;
  const consistencyNote: BilingualText =
    consistencyScore100 === null
      ? {
          ar: 'أجب عن البنود المباشرة والعكسية لتفعيل فحص الاتساق الهادئ.',
          en: 'Answer direct and reverse items to activate the calm consistency check.',
        }
      : consistencyScore100 >= 65
        ? {
            ar: 'اتساق جيد ومطمئن بين الإجابات المباشرة والعكسية.',
            en: 'Steady consistency across direct and reverse-phrased items.',
          }
        : {
            ar: 'ملاحظة هادئة: يوجد تباين بسيط بين بعض الإجابات المتقابلة؛ راجعها على مهلك دون تسرّع.',
            en: 'Gentle note: slight contrast appears across paired items—review calmly at your pace.',
          };

  // Top 3 strengths & growth priorities from answered items
  const scoredItems = itemReviews
    .filter((r) => r.scored0to4 !== null)
    .map((r) => ({
      id: r.id,
      label: r.situationTag,
      score100: clamp100(((r.scored0to4 ?? 0) / 4) * 100),
      tag: r.pillarLabel,
    }));
  const top3Strengths = [...scoredItems]
    .sort((a, b) => b.score100 - a.score100 || a.id.localeCompare(b.id))
    .slice(0, 3);
  const growthPriorities = [...scoredItems]
    .sort((a, b) => a.score100 - b.score100 || a.id.localeCompare(b.id))
    .slice(0, 3);

  // Chapter 0 reading alert state mapping
  const chapter0Status: YouthAdultGeneratedReport['chapter0Status'] = !validitySummary || validitySummary.answeredCount === 0
    ? {
        key: 'unanswered',
        label: { ar: 'لم يُجب الفصل 0 بعد', en: 'Chapter 0 Pending' },
        note: { ar: 'إكمال الفصل 0 (10 بنود) يفعّل فحص الصدق والاتساق والمثالية الدفاعية.', en: 'Completing Chapter 0 activates honesty, consistency & defensive checks.' },
      }
    : validitySummary.readingAlert.reasons.includes('high_defensive_perfectionism')
      ? {
          key: 'defensive_perfectionism',
          label: { ar: 'مثالية دفاعية — قراءة متأنية', en: 'Defensive Perfectionism Note' },
          note: validitySummary.readingAlert.message,
        }
      : validitySummary.readingAlert.triggered
        ? {
            key: 'consistency_review',
            label: { ar: 'مراجعة اتساق هادئة', en: 'Calm Consistency Review' },
            note: validitySummary.readingAlert.message,
          }
        : {
            key: 'quiet',
            label: { ar: 'هادئ ومتسق', en: 'Quiet & Consistent' },
            note: validitySummary.readingAlert.message,
          };

  const extendedAxesOrder: ExtendedAxisId[] = ['EC', 'EM', 'PR', 'TS', 'AB', 'DS'];
  const extendedAxesSnapshot = extendedAxesOrder.map((axisId) => ({
    axisId,
    score100:
      typeof extendedAxisScores[axisId] === 'number' && Number.isFinite(extendedAxisScores[axisId])
        ? clamp100(extendedAxisScores[axisId] as number)
        : null,
  }));

  const overallScore100 =
    totalAnswered > 0 ? clamp100((totalScoredSum / (totalAnswered * 4)) * 100) : null;
  const safeName = displayName.trim();

  const openingLetter = pickByGender(sex, {
    female: {
      ar: safeName
        ? `عزيزتي ${safeName}، صُمّم هذا الملحق المستقل لفئة الشباب والراشدين ليكمّل فصول الكتاب دون تغيير هيكلها؛ يسلّط الضوء على المسار المهني والاستقلال التدريجي، الحدود والمقارنة الرقمية، القرارات المالية الأولى، والوقاية من الاحتراق المبكر.`
        : 'عزيزتي، صُمّم هذا الملحق المستقل لفئة الشباب والراشدين ليركّز على المسار المهني والاستقلال التدريجي، الحدود والمقارنة الرقمية، القرارات المالية الأولى، والوقاية من الاحتراق المبكر.',
      en: safeName
        ? `Dear ${safeName}, this additive Young Adult & Adult supplement complements the existing book chapters—focusing on early career direction, boundaries, digital comparison, first financial choices, and burnout prevention.`
        : 'This additive Young Adult & Adult supplement complements the existing book chapters—focusing on early career direction, boundaries, digital comparison, first financial choices, and burnout prevention.',
    },
    male: {
      ar: safeName
        ? `عزيزي ${safeName}، صُمّم هذا الملحق المستقل لفئة الشباب والراشدين ليكمّل فصول الكتاب دون تغيير هيكلها؛ يسلّط الضوء على المسار المهني والاستقلال التدريجي، الحدود والمقارنة الرقمية، القرارات المالية الأولى، والوقاية من الاحتراق المبكر.`
        : 'عزيزي، صُمّم هذا الملحق المستقل لفئة الشباب والراشدين ليركّز على المسار المهني والاستقلال التدريجي، الحدود والمقارنة الرقمية، القرارات المالية الأولى، والوقاية من الاحتراق المبكر.',
      en: safeName
        ? `Dear ${safeName}, this additive Young Adult & Adult supplement complements the existing book chapters—focusing on early career direction, boundaries, digital comparison, first financial choices, and burnout prevention.`
        : 'This additive Young Adult & Adult supplement complements the existing book chapters—focusing on early career direction, boundaries, digital comparison, first financial choices, and burnout prevention.',
    },
    neutral: {
      ar: safeName
        ? `مرحباً ${safeName}، صُمّم هذا الملحق المستقل لفئة الشباب والراشدين ليكمّل فصول الكتاب دون تغيير هيكلها؛ يسلّط الضوء على المسار المهني والاستقلال التدريجي، الحدود والمقارنة الرقمية، القرارات المالية الأولى، والوقاية من الاحتراق المبكر.`
        : 'صُمّم هذا الملحق المستقل لفئة الشباب والراشدين ليركّز على المسار المهني والاستقلال التدريجي، الحدود والمقارنة الرقمية، القرارات المالية الأولى، والوقاية من الاحتراق المبكر.',
      en: safeName
        ? `Hello ${safeName}, this additive Young Adult & Adult supplement complements the existing book chapters—focusing on early career direction, boundaries, digital comparison, first financial choices, and burnout prevention.`
        : 'This additive Young Adult & Adult supplement complements the existing book chapters—focusing on early career direction, boundaries, digital comparison, first financial choices, and burnout prevention.',
    },
  });

  const companionLetter = pickByGender(sex, {
    female: {
      ar: 'ملاحظة مرافقة: ليست القرارات الأولى امتحان كمال؛ التقدّم الهادئ خطوة بخطوة يحفظ طاقتكِ واستقلالكِ معاً.',
      en: 'Companion note: early decisions are not a perfection test—calm, steady steps protect both momentum and peace.',
    },
    male: {
      ar: 'ملاحظة مرافقة: ليست القرارات الأولى امتحان كمال؛ التقدّم الهادئ خطوة بخطوة يحفظ طاقتكَ واستقلالكَ معاً.',
      en: 'Companion note: early decisions are not a perfection test—calm, steady steps protect both momentum and peace.',
    },
    neutral: {
      ar: 'ملاحظة مرافقة: ليست القرارات الأولى امتحان كمال؛ التقدّم الهادئ خطوة بخطوة يحفظ الطاقة والاستقلال معاً.',
      en: 'Companion note: early decisions are not a perfection test—calm, steady steps protect both momentum and peace.',
    },
  });

  return {
    supplementId: YOUTH_ADULT_SUPPLEMENT_ID,
    schemaVersion: YOUTH_ADULT_SCHEMA_VERSION,
    cohort,
    scale: [0, 4],
    overallScore100,
    overallLevel: getLevel(overallScore100),
    answeredCount: totalAnswered,
    skippedCount: totalSkipped,
    totalItems: YOUTH_ADULT_QUESTIONS.length,
    pillars,
    pillarOrder: YOUTH_ADULT_PILLAR_ORDER,
    top3Strengths,
    growthPriorities,
    chapter0Status,
    extendedAxesSnapshot,
    consistencyScore100,
    consistencyNote,
    itemReviews,
    openingLetter,
    companionLetter,
    bullyingSupplement: computeYouthAdultBullyingTrigger(answers, sex),
  };
}
