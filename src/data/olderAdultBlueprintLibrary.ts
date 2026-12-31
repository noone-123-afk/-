import type {
  BilingualText,
  SexOption,
  YouthExerciseDef,
} from '../types/platform.ts';
import { makeYouthGenderLetter } from './youthCohortModels.ts';
import { resolveGenderMode } from '../utils/genderPhrasing.ts';

/**
 * Older Adult Edition (ages 60+ / `older_adult`) Blueprint Library.
 * Distilled from the complete 16-PDF Older Adult suite (Ch. 0–9, Part IV Extended
 * Battery, `standalone_bullying` for abuse/neglect/financial & digital exploitation,
 * Closing pp. 191–200, Standardization Framework & Scientific Accreditation Guide).
 *
 * CRITICAL GENDER RULE (per project owner instruction):
 *   - `sex === 'female'`      -> feminine Arabic phrasing (`أنتِ / لكِ / سيدتي الفاضلة`)
 *   - `sex === 'male'`        -> masculine Arabic phrasing (`أنتَ / لكَ / سيدي الفاضل`)
 *   - `sex === 'unspecified'` -> calm neutral Arabic phrasing
 *   English always remains pure English with ZERO Arabic characters (`[\u0600-\u06FF]`).
 *
 * Strict structural invariants:
 * - 7-section template: 1+2+3+3+3+4+4 = 20 pages/chapter (max 200 pages).
 * - Pages 1–3 (`cover`, `disclaimer`, `dedication`) stay untouched.
 * - `standalone_bullying` stays outside core `0–14` numbering and links to p. 198.
 */

function gText(
  sex: SexOption | undefined,
  arF: string,
  arM: string,
  arN: string,
  en: string,
): BilingualText {
  const mode = resolveGenderMode(sex);
  return {
    ar: mode === 'female' ? arF : mode === 'male' ? arM : arN,
    en,
  };
}

function mkLetter(arF: string, arM: string, arN: string, enText: string) {
  return (displayName: string, sex?: SexOption): BilingualText =>
    makeYouthGenderLetter(
      {
        female: { ar: arF, en: enText },
        male: { ar: arM, en: enText },
        neutral: { ar: arN, en: enText },
      },
      displayName,
      sex,
    );
}

function mkEx(
  id: string,
  illustrationKey: YouthExerciseDef['illustrationKey'],
  title: BilingualText,
  duration: BilingualText,
  goal: BilingualText,
  steps: BilingualText[],
  writePrompt: BilingualText,
): YouthExerciseDef {
  return { id, illustrationKey, title, duration, goal, steps, writePrompt };
}

export const OLDER_ADULT_READING_COMFORT = {
  baseFontPt: 13,
  lineHeight: 1.75,
  relaxedSpacing: true,
  note: (sex?: SexOption): BilingualText =>
    gText(
      sex,
      'قراءة مريحة لكِ: خط أكبر، وتباعد مريح بين الأسطر، ودون أي استعجال أو توقيت.',
      'قراءة مريحة لكَ: خط أكبر، وتباعد مريح بين الأسطر، ودون أي استعجال أو توقيت.',
      'قراءة مريحة: خط أكبر، وتباعد مريح بين الأسطر، ودون أي استعجال أو توقيت.',
      'Comfortable reading enabled: larger type, generous line spacing, and zero timer.',
    ),
} as const;

export interface OlderAdultChapterSectionSpec {
  sectionNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  pageCount: 1 | 2 | 3 | 4;
  title: BilingualText;
  contentFocus: BilingualText;
}

export const OLDER_ADULT_7_SECTION_PAGE_BUDGET = [1, 2, 3, 3, 3, 4, 4] as const;

export const OLDER_ADULT_7_SECTION_TEMPLATE: readonly OlderAdultChapterSectionSpec[] = [
  {
    sectionNumber: 1,
    pageCount: 1,
    title: { ar: 'الافتتاحية', en: 'Opening' },
    contentFocus: {
      ar: 'خاطرة دافئة ورسالة تحترم الوقار والخبرة بخط مريح',
      en: 'Warm opening reflection honoring dignity and lifelong experience',
    },
  },
  {
    sectionNumber: 2,
    pageCount: 2,
    title: { ar: 'نتائج الاختبار الشخصي', en: 'Personal Results' },
    contentFocus: {
      ar: 'عرض واضح ومبسّط للأبعاد المستقلة (0–100) + بطاقة الاعتماد',
      en: 'Clear, spacious view of independent subscales (0–100) & accreditation card',
    },
  },
  {
    sectionNumber: 3,
    pageCount: 3,
    title: { ar: 'مراجعة كل إجابة', en: 'Item-by-Item Review' },
    contentFocus: {
      ar: 'تعقيب لطيف مرتبط بالأسرة والصحة والروتين اليومي',
      en: 'Gentle commentary linked to family, health, and daily rhythm',
    },
  },
  {
    sectionNumber: 4,
    pageCount: 3,
    title: { ar: 'التقييم النهائي', en: 'Final Synthesis' },
    contentFocus: {
      ar: 'الخلاصة، التوازن الداخلي، وسجل الأدلة الواضح',
      en: 'Summary synthesis, inner balance, and clear evidence record',
    },
  },
  {
    sectionNumber: 5,
    pageCount: 3,
    title: { ar: 'المواكبة الداخلية', en: 'Compassionate Guidance' },
    contentFocus: {
      ar: 'توجيه لطيف، رسالة داعمة مخصّصة، حوار نفسي، وأثر عائلي',
      en: 'Kind guidance, gender-adapted letter, inner dialogue, and family impact',
    },
  },
  {
    sectionNumber: 6,
    pageCount: 4,
    title: { ar: 'التطبيق العملي', en: 'Practical Application' },
    contentFocus: {
      ar: '3 تمارين ميسّرة + متابعة أسبوعية مرنة دون إجهاد',
      en: '3 gentle, accessible exercises with flexible weekly check-in',
    },
  },
  {
    sectionNumber: 7,
    pageCount: 4,
    title: { ar: 'الإثراء الإرشادي', en: 'Reflective Enrichment' },
    contentFocus: {
      ar: 'بطاقات، قصة وعبرة، أقوال وحكم، وصفحة تأمل حر',
      en: 'Reflection cards, story & moral, wisdom quotes, and free journaling page',
    },
  },
] as const;

export interface OlderAdultChapterEnrichment {
  chapterNumber: number;
  chapterId: string;
  instrumentRef: BilingualText;
  featuredQuote: BilingualText;
  shortLetter: (displayName: string, sex?: SexOption) => BilingualText;
  practicalTip: (sex?: SexOption) => BilingualText;
  reflectivePrompt: (sex?: SexOption) => BilingualText;
  noMergeRule: BilingualText;
  thirdExercise: (sex?: SexOption) => YouthExerciseDef;
  supportGuidePage: 198 | null;
}

export const OLDER_ADULT_CHAPTER_ENRICHMENTS: Record<string, OlderAdultChapterEnrichment> = {
  'ext-validity': {
    chapterNumber: 0,
    chapterId: 'ext-validity',
    instrumentRef: {
      ar: 'MCSDS / فحص اتساق ميسّر (Crowne & Marlowe, 1960)',
      en: 'MCSDS / Gentle consistency check (Crowne & Marlowe, 1960)',
    },
    featuredQuote: {
      ar: 'الوقار الحقيقي لا يتعارض مع الاعتراف بلحظة تعب أو حيرة عابرة.',
      en: 'True dignity never conflicts with admitting a passing moment of fatigue or doubt.',
    },
    shortLetter: mkLetter(
      'سيدتي الفاضلة{name}، هذه البداية تحفظ وقاركِ وتفصل بين المجاملة الاجتماعية وبين صدقكِ المريح مع نفسكِ دون إبطال أي فصل قادم.',
      'سيدي الفاضل{name}، هذه البداية تحفظ وقاركَ وتفصل بين المجاملة الاجتماعية وبين صدقكَ المريح مع نفسكَ دون إبطال أي فصل قادم.',
      'قارئنا الكريم{name}، هذه البداية تحفظ الوقار وتفصل بين المجاملة الاجتماعية وبين الصدق المريح مع النفس دون إبطال أي فصل قادم.',
      'Honored reader{name}, this gentle opening honors your dignity and distinguishes polite social habit from calm honesty—without invalidating any chapter.',
    ),
    practicalTip: (sex) =>
      gText(
        sex,
        'إذا شعرتِ بتعب في العينين أو الذهن، توقفي للاستراحة؛ فالتأنّي لا ينقص من دقة قراءتكِ.',
        'إذا شعرتَ بتعب في العينين أو الذهن، توقف للاستراحة؛ فالتأنّي لا ينقص من دقة قراءتكَ.',
        'عند الشعور بتعب في العينين أو الذهن، خذ استراحة قصيرة؛ فالتأنّي يعزّز دقة القراءة.',
        'If your eyes or mind feel tired, pause for rest; going slowly never reduces accuracy.',
      ),
    reflectivePrompt: (sex) =>
      gText(
        sex,
        'ما الموقف الذي تشعرين فيه بأمان كامل للتحدث عن يومكِ كما هو فعلاً؟',
        'ما الموقف الذي تشعر فيه بأمان كامل للتحدث عن يومكَ كما هو فعلاً؟',
        'ما الموقف الذي يمنحك أماناً كاملاً للتحدث عن يومك كما هو فعلاً؟',
        'Which moment makes you feel completely safe to describe your day plainly?',
      ),
    noMergeRule: {
      ar: 'يُفصل الحرص على الوقار الاجتماعي عن المثالية الدفاعية، ويُراعى الإجهاد الذهني أو البصري قبل إطلاق أي تنبيه اتساق (SD ≈ 0).',
      en: 'Social dignity is distinguished from defensive idealization; visual or mental fatigue is weighed before raising any consistency note (SD ≈ 0).',
    },
    thirdExercise: (sex) =>
      mkEx(
        'oa0-ex-3',
        'youth_boundaries_balance',
        gText(sex, 'استراحة كوب دافئ لكِ', 'استراحة كوب دافئ لكَ', 'استراحة كوب دافئ', 'Warm Cup Pause'),
        { ar: 'دقيقتان', en: '2 mins' },
        { ar: 'تهدئة البصر والذهن قبل استكمال القراءة.', en: 'Settle eyes and mind before continuing.' },
        [
          gText(sex, 'أبعدي نظركِ عن الشاشة نصف دقيقة وانظري لنقطة مريحة بعيدة.', 'أبعد نظركَ عن الشاشة نصف دقيقة وانظر لنقطة مريحة بعيدة.', 'أبعد النظر عن الشاشة نصف دقيقة نحو نقطة مريحة بعيدة.', 'Rest your eyes away from the screen for thirty seconds toward a calm distant spot.'),
          gText(sex, 'خذي نفَساً هادئاً وذكّري نفسكِ أنه لا يوجد أي اختبار للذاكرة هنا.', 'خذ نفَساً هادئاً وذكّر نفسكَ أنه لا يوجد أي اختبار للذاكرة هنا.', 'خذ نفَساً هادئاً وتذكّر أنه لا يوجد أي اختبار للذاكرة هنا.', 'Take one calm breath and remind yourself this is never a memory test.'),
        ],
        gText(sex, 'ما أكثر تفصيل مريح ساعدكِ اليوم أثناء القراءة؟', 'ما أكثر تفصيل مريح ساعدكَ اليوم أثناء القراءة؟', 'ما أكثر تفصيل مريح ساعدك اليوم أثناء القراءة؟', 'What small comfort made reading easier today?'),
      ),
    supportGuidePage: null,
  },
  personality: {
    chapterNumber: 1,
    chapterId: 'personality',
    instrumentRef: {
      ar: 'BFI-2 (Soto & John, 2017) / بديل NEO-FFI-3 بعد الترخيص',
      en: 'BFI-2 (Soto & John, 2017) / licensed NEO-FFI-3 alt.',
    },
    featuredQuote: {
      ar: 'السمات التي رافقتك عبر العقود تتحوّل بالخبرة إلى اتزان عميق وبصيرة هادئة.',
      en: 'Traits carried across decades ripen through experience into deep balance and quiet discernment.',
    },
    shortLetter: mkLetter(
      'سيدتي الفاضلة{name}، طبعكِ الهادئ أو حيويتكِ الدافئة كلاهما ثروة صقلتها السنوات. هذا الفصل يقرأ كيف يخدمكِ جوهركِ في يومكِ الحالي.',
      'سيدي الفاضل{name}، طبعكَ الهادئ أو حيويتكَ الدافئة كلاهما ثروة صقلتها السنوات. هذا الفصل يقرأ كيف يخدمكَ جوهركَ في يومكَ الحالي.',
      'قارئنا الكريم{name}، الطبع الهادئ والحيوية الدافئة كلاهما ثروة صقلتها السنوات لخدمة التوازن اليومي.',
      'Honored reader{name}, steady calm and warm liveliness are both treasures refined by decades to serve everyday balance.',
    ),
    practicalTip: (sex) =>
      gText(
        sex,
        'اعتمدي على أكثر سمة تمنحكِ السكينة لترتيب روتينكِ الصباحي هذا الأسبوع.',
        'اعتمد على أكثر سمة تمنحكَ السكينة لترتيب روتينكَ الصباحي هذا الأسبوع.',
        'استثمر أكثر سمة تمنحك السكينة لترتيب الروتين الصباحي هذا الأسبوع.',
        'Build this week’s calm morning routine around the trait that brings you the greatest steadiness.',
      ),
    reflectivePrompt: (sex) =>
      gText(
        sex,
        'أي جانب من طبعكِ تشعرين أنكِ أصبحتِ أكثر رضا وانسجاماً معه اليوم؟',
        'أي جانب من طبعكَ تشعر أنكَ أصبحتَ أكثر رضا وانسجاماً معه اليوم؟',
        'أي جانب من الطبع تشعر اليوم بانسجام ورضا أكبر معه؟',
        'Which side of your temperament feels most peaceful and harmonious to you today?',
      ),
    noMergeRule: {
      ar: 'تُحسب السمات الخمس بشكل مستقل مع عكس البنود العكسية والتحويل الخطي 0–100 دون دمجها في رقم واحد.',
      en: 'Each Big Five domain is scored separately with reverse scoring and linear 0–100 conversion—never merged into one total.',
    },
    thirdExercise: (sex) =>
      mkEx(
        'oa1-ex-3',
        'youth_career_compass',
        gText(sex, 'لمسة تجدّد صغيرة في روتينكِ', 'لمسة تجدّد صغيرة في روتينكَ', 'لمسة تجدّد صغيرة في الروتين', 'One Small Daily Spark'),
        { ar: '4 دقائق', en: '4 mins' },
        { ar: 'توظيف الفضول الهادئ دون إرهاق الروتين المريح.', en: 'Welcome gentle curiosity without disrupting comforting routines.' },
        [
          gText(sex, 'اختاري نشاطاً خفيفاً مألوفاً (قراءة، نبات، اتصال ودي).', 'اختر نشاطاً خفيفاً مألوفاً (قراءة، نبات، اتصال ودي).', 'اختر نشاطاً خفيفاً مألوفاً (قراءة، نبات، اتصال ودي).', 'Pick one gentle familiar activity (reading, gardening, a warm call).'),
          gText(sex, 'أضيفي إليه تفصيلاً واحداً مختلفاً يبعث فيكِ السرور.', 'أضف إليه تفصيلاً واحداً مختلفاً يبعث فيكَ السرور.', 'أضف إليه تفصيلاً واحداً مختلفاً يبعث السرور.', 'Add one tiny fresh twist that brings simple delight.'),
        ],
        gText(sex, 'ما عادة اليوم التي تحبين الحفاظ عليها كما هي؟', 'ما عادة اليوم التي تحب الحفاظ عليها كما هي؟', 'ما العادة اليومية التي تفضل الحفاظ عليها كما هي؟', 'Which daily habit do you most cherish keeping just as it is?'),
      ),
    supportGuidePage: null,
  },
  'emotional-intelligence': {
    chapterNumber: 2,
    chapterId: 'emotional-intelligence',
    instrumentRef: {
      ar: 'WLEIS — معايير متقدمين في العمر (Wong & Law, 2002)',
      en: 'WLEIS — Older adult framing (Wong & Law, 2002)',
    },
    featuredQuote: {
      ar: 'التسامح وتنظيم الانفعال في سنّ النضج هديّة للقلب قبل أن يكونا هديّة للآخرين.',
      en: 'Forgiveness and calm emotion regulation in later life are a gift to your own heart first.',
    },
    shortLetter: mkLetter(
      'سيدتي الفاضلة{name}، قدرتكِ على فهم مشاعر الأبناء والأحفاد دون أن تستنزفكِ هي إحدى أجمل ثمار الحكمة الانفعالية.',
      'سيدي الفاضل{name}، قدرتكَ على فهم مشاعر الأبناء والأحفاد دون أن تستنزفكَ هي إحدى أجمل ثمار الحكمة الانفعالية.',
      'قارئنا الكريم{name}، القدرة على فهم مشاعر الأسرة دون استنزاف هي إحدى أجمل ثمار الحكمة الانفعالية.',
      'Honored reader{name}, understanding family members’ feelings without draining your own peace is one of maturity’s finest gifts.',
    ),
    practicalTip: (sex) =>
      gText(
        sex,
        'انتبهي مبكّراً لإشارات الإرهاق الجسدي، واسمحي لنفسكِ بساعة صمت وراحة قبل أن تتضاعف.',
        'انتبه مبكّراً لإشارات الإرهاق الجسدي، واسمح لنفسكَ بساعة صمت وراحة قبل أن تتضاعف.',
        'انتبه مبكّراً لإشارات الإرهاق الجسدي، وامنح النفس ساعة صمت وراحة قبل أن تتراكم.',
        'Notice early physical signs of tiredness and grant yourself an hour of quiet rest before strain builds.',
      ),
    reflectivePrompt: (sex) =>
      gText(
        sex,
        'متى شعرتِ مؤخراً بأن صبركِ وهدوءكِ حفظا دفء المجلس العائلي؟',
        'متى شعرتَ مؤخراً بأن صبركَ وهدوءكَ حفظا دفء المجلس العائلي؟',
        'متى شعرت مؤخراً بأن الصبر والهدوء حفظا دفء المجلس العائلي؟',
        'When did your patience recently protect the warmth of a family gathering?',
      ),
    noMergeRule: {
      ar: 'تبقى الأبعاد الأربعة للذكاء العاطفي مستقلة دون دمج، مع حفظ السلم الأصلي 0–4 والتحويل الخطي 0–100.',
      en: 'All four emotional intelligence dimensions remain separate with native 0–4 scores and linear 0–100 normalization.',
    },
    thirdExercise: (sex) =>
      mkEx(
        'oa2-ex-3',
        'youth_boundaries_balance',
        gText(sex, 'دفتر الامتنان اليومي القصير لكِ', 'دفتر الامتنان اليومي القصير لكَ', 'دفتر الامتنان اليومي القصير', 'Short Daily Gratitude Note'),
        { ar: '3 دقائق', en: '3 mins' },
        { ar: 'توظيف الامتنان لتهدئة الانفعال وحفظ السكينة.', en: 'Channel gratitude to soothe tension and sustain calm.' },
        [
          gText(sex, 'اكتبي سطراً واحداً عن شخص أو لحظة أدخلتِ بها سروراً أو تلقيتِ منها دفئاً.', 'اكتب سطراً واحداً عن شخص أو لحظة أدخلتَ بها سروراً أو تلقيتَ منها دفئاً.', 'اكتب سطراً واحداً عن شخص أو لحظة جميلة منحك اليوم دفئها.', 'Write one line about a person or moment that brought warmth today.'),
          gText(sex, 'توقفي عند الشعور الجميل بضع ثوانٍ قبل النوم.', 'توقف عند الشعور الجميل بضع ثوانٍ قبل النوم.', 'توقف عند الشعور الجميل بضع ثوانٍ قبل النوم.', 'Savor that gentle warmth for a few seconds before rest.'),
        ],
        gText(sex, 'أي كلمة طيبة سمعتِها أو قلتِها بقيت أثرها معكِ؟', 'أي كلمة طيبة سمعتَها أو قلتَها بقي أثرها معكَ؟', 'أي كلمة طيبة بقي أثرها الدافئ معك هذا الأسبوع؟', 'Which kind word lingered warmly with you this week?'),
      ),
    supportGuidePage: null,
  },
  attachment: {
    chapterNumber: 3,
    chapterId: 'attachment',
    instrumentRef: {
      ar: 'ECR-R / ECR-S — تأطير كبار السن (Fraley et al., 2000)',
      en: 'ECR-R / ECR-S — Older adult framing (Fraley et al., 2000)',
    },
    featuredQuote: {
      ar: 'طلب الصحبة أو المساعدة العملية ليس ضعفاً أبداً، بل ثقة كريمة بالآخرين.',
      en: 'Welcoming company or practical help is never weakness—it is gracious trust in shared humanity.',
    },
    shortLetter: mkLetter(
      'سيدتي الفاضلة{name}، تتبدّل الأدوار في هذه المرحلة بين العطاء والأخذ، ولا يُنقص من قدركِ أبداً أن تطلبي قرباً دافئاً أو عوناً صادقاً.',
      'سيدي الفاضل{name}، تتبدّل الأدوار في هذه المرحلة بين العطاء والأخذ، ولا يُنقص من قدركَ أبداً أن تطلبَ قرباً دافئاً أو عوناً صادقاً.',
      'قارئنا الكريم{name}، تتبدّل الأدوار بين العطاء والأخذ، وطلب القرب الدافئ أو العون الصادق يحفظ الكرامة والوفاء.',
      'Honored reader{name}, roles naturally shift between giving and receiving—asking for warm company or practical help always preserves dignity.',
    ),
    practicalTip: (sex) =>
      gText(
        sex,
        'حدّدي يوم تواصل ثابت مع شخص تحبينه؛ الوضوح يخفف أي حساسية تجاه تغيّر الانشغالات.',
        'حدّد يوم تواصل ثابت مع شخص تحبه؛ الوضوح يخفف أي حساسية تجاه تغيّر الانشغالات.',
        'حدّد موعد تواصل ثابت مع شخص قريب لتخفيف أي حساسية تجاه الانشغالات اليومية.',
        'Set one steady catch-up day with someone dear; predictability eases sensitivity to busy schedules.',
      ),
    reflectivePrompt: (sex) =>
      gText(
        sex,
        'كيف تحبين أن يوازن أبناؤكِ وأقاربكِ بين الاهتمام بكِ وبين احترام استقلاليتكِ؟',
        'كيف تحب أن يوازن أبناؤكَ وأقاربكَ بين الاهتمام بكَ وبين احترام استقلاليتكَ؟',
        'كيف تفضل أن يوازن المقربون بين الاهتمام وبين احترام الاستقلالية؟',
        'How do you like loved ones to balance caring attention with respect for your independence?',
      ),
    noMergeRule: {
      ar: 'يُقرأ قلق التعلق (ANX) وتجنب التعلق (AVD) كبُعدين مستقلين تماماً دون دمجهما في تصنيف قاطع واحد.',
      en: 'Attachment anxiety (ANX) and avoidance (AVD) are read strictly as two separate dimensions—never collapsed into one label.',
    },
    thirdExercise: (sex) =>
      mkEx(
        'oa3-ex-3',
        'youth_digital_safety',
        gText(sex, 'طلب واضح ولطيف للصحبة', 'طلب واضح ولطيف للصحبة', 'طلب واضح ولطيف للصحبة', 'Warm, Clear Invitation'),
        { ar: '5 دقائق', en: '5 mins' },
        { ar: 'مبادرة بسيطة تُحفظ بها جسور القرب والوفاء.', en: 'A simple outreach that keeps cherished bridges warm.' },
        [
          gText(sex, 'اختاري قريباً أو صديقاً تثقين به.', 'اختر قريباً أو صديقاً تثق به.', 'اختر قريباً أو صديقاً موثوقاً.', 'Choose one trusted relative or friend.'),
          gText(sex, 'أرسلي تحية قصيرة أو اطلبي مكالمة هادئة لمدة 10 دقائق هذا الأسبوع.', 'أرسل تحية قصيرة أو اطلب مكالمة هادئة لمدة 10 دقائق هذا الأسبوع.', 'أرسل تحية قصيرة أو اقترح مكالمة هادئة لمدة 10 دقائق هذا الأسبوع.', 'Send a brief greeting or suggest a calm ten-minute call this week.'),
        ],
        gText(sex, 'من الذي يُسعدكِ سماع صوته هذه الأيام؟', 'من الذي يُسعدكَ سماع صوته هذه الأيام؟', 'من الذي يُسعد سماع صوته هذه الأيام؟', 'Whose voice would bring quiet joy to hear this week?'),
      ),
    supportGuidePage: null,
  },
  coping: {
    chapterNumber: 4,
    chapterId: 'coping',
    instrumentRef: {
      ar: 'Brief-COPE (Carver, 1997) + CD-RISC بعد الترخيص',
      en: 'Brief-COPE (Carver, 1997) + licensed CD-RISC alt.',
    },
    featuredQuote: {
      ar: 'المرونة في سنوات الحكمة هي القبول الفعّال: أن تتكيّف بكرامة دون أن تستسلم للعزلة.',
      en: 'Resilience in later life is active acceptance: adapting with grace without retreating into isolation.',
    },
    shortLetter: mkLetter(
      'سيدتي الفاضلة{name}، لقد تجاوزتِ من قبل مواقف ظننتِ أنها ثقيلة؛ اليوم يكفيكِ التكيّف الهادئ وقبول المساعدة الطبية أو الأسرية دون حرج.',
      'سيدي الفاضل{name}، لقد تجاوزتَ من قبل مواقف ظننتَ أنها ثقيلة؛ اليوم يكفيكَ التكيّف الهادئ وقبول المساعدة الطبية أو الأسرية دون حرج.',
      'قارئنا الكريم{name}، الخبرة الطويلة تشهد بقدرة التكيّف الهادئ؛ اليوم يكفي قبول المساندة الصحية والأسرية دون حرج.',
      'Honored reader{name}, decades of endurance already prove your steadiness—today calm adaptation and welcoming support without hesitation are enough.',
    ),
    practicalTip: (sex) =>
      gText(
        sex,
        'دوّني مواعيدكِ الصحية وأسئلتكِ في ورقة واضحة قبل الزيارة؛ هذا يمنحكِ طمأنينة وشعوراً بالسيطرة.',
        'دوّن مواعيدكَ الصحية وأسئلتكَ في ورقة واضحة قبل الزيارة؛ هذا يمنحكَ طمأنينة وشعوراً بالسيطرة.',
        'دوّن المواعيد الصحية والأسئلة في ورقة واضحة قبل الزيارة لتعزيز الطمأنينة والسيطرة.',
        'Jot medical appointments and questions on one clear note beforehand for calm readiness and peace of mind.',
      ),
    reflectivePrompt: (sex) =>
      gText(
        sex,
        'أي مساعدة صغيرة تريحكِ فعلاً لو قبلتِها من قريب أو مختص هذا الشهر؟',
        'أي مساعدة صغيرة تريحكَ فعلاً لو قبلتَها من قريب أو مختص هذا الشهر؟',
        'أي مساعدة صغيرة ستجلب راحة حقيقية عند قبولها هذا الشهر؟',
        'What one small offer of help would bring genuine relief if accepted this month?',
      ),
    noMergeRule: {
      ar: 'تُحسب المواجهة التكيّفية والمواجهة التجنّبية ومؤشر المرونة بشكل مستقل دون دمجها في درجة واحدة.',
      en: 'Adaptive coping, avoidant coping, and resilience remain strictly separate—never collapsed into one total.',
    },
    thirdExercise: (sex) =>
      mkEx(
        'oa4-ex-3',
        'youth_resilience_steps',
        gText(sex, 'بطاقة الأمان عند التعب لكِ', 'بطاقة الأمان عند التعب لكَ', 'بطاقة الأمان عند التعب', 'Comfort Card for Tired Days'),
        { ar: '4 دقائق', en: '4 mins' },
        { ar: 'تقليل العزلة وإهمال المتابعة عند الضيق.', en: 'Prevent withdrawal and delayed care on harder days.' },
        [
          gText(sex, 'اكتبي اسم شخصين يمكنكِ الاتصال بهما عند حاجتكِ لصحبة أو مساعدة.', 'اكتب اسم شخصين يمكنك الاتصال بهما عند حاجتكَ لصحبة أو مساعدة.', 'اكتب اسم شخصين يمكن الاتصال بهما عند الحاجة لصحبة أو مساعدة.', 'Write down two people you can comfortably call for company or practical aid.'),
          gText(sex, 'احفظي رقم الطبيب أو العيادة في مكان بارز يسهل الوصول إليه.', 'احفظ رقم الطبيب أو العيادة في مكان بارز يسهل الوصول إليه.', 'احفظ رقم الطبيب أو العيادة في مكان بارز يسهل الوصول إليه.', 'Keep your clinic or doctor’s number in one clear, easy-to-reach spot.'),
        ],
        gText(sex, 'ما الطمأنينة الصغيرة التي تعيد توازنكِ في يوم صعب؟', 'ما الطمأنينة الصغيرة التي تعيد توازنكَ في يوم صعب؟', 'ما الطمأنينة الصغيرة التي تعيد التوازن في يوم صعب؟', 'What small comfort restores steadiness on a demanding day?'),
      ),
    supportGuidePage: null,
  },
  values: {
    chapterNumber: 5,
    chapterId: 'values',
    instrumentRef: {
      ar: 'PVQ-RR / PVQ-21 (Schwartz, 2012) + BPNSFS (Chen et al., 2015)',
      en: 'PVQ-RR / PVQ-21 (Schwartz, 2012) + BPNSFS (Chen et al., 2015)',
    },
    featuredQuote: {
      ar: 'أجمل ما تزرعه السنوات هو الأثر الطيّب الذي يبقى مضيئاً في ذاكرة من نحب.',
      en: 'The finest harvest of the years is a gentle legacy that stays luminous in loved ones’ hearts.',
    },
    shortLetter: mkLetter(
      'سيدتي الفاضلة{name}، قيمكِ الراسخة وإرثكِ العائلي هما البوصلة التي تمنح يومكِ معنى هادئاً واستقلالية كريمة.',
      'سيدي الفاضل{name}، قيمكَ الراسخة وإرثكَ العائلي هما البوصلة التي تمنح يومكَ معنى هادئاً واستقلالية كريمة.',
      'قارئنا الكريم{name}، القيم الراسخة والإرث العائلي يمنحان اليوم معنى هادئاً واستقلالية كريمة.',
      'Honored reader{name}, steady values and family legacy act as a gentle compass bringing quiet meaning and dignified independence.',
    ),
    practicalTip: (sex) =>
      gText(
        sex,
        'شاركي قصة قصيرة أو حكمة من تجربتكِ مع أحد الأبناء أو الأحفاد هذا الأسبوع لتجديد شعور الأثر والانتماء.',
        'شارك قصة قصيرة أو حكمة من تجربتكَ مع أحد الأبناء أو الأحفاد هذا الأسبوع لتجديد شعور الأثر والانتماء.',
        'شارك قصة قصيرة أو حكمة من الخبرة مع الأجيال الأصغر لتجديد شعور الأثر والانتماء.',
        'Share one short memory or piece of wisdom with a younger relative this week to renew belonging and legacy.',
      ),
    reflectivePrompt: (sex) =>
      gText(
        sex,
        'أي قيمة تتمنين أن يتذكّركِ بها من حولكِ دائماً؟',
        'أي قيمة تتمنى أن يتذكّركَ بها من حولكَ دائماً؟',
        'أي قيمة يتمنّى القلب أن يبقى أثرها حاضراً لدى الآخرين؟',
        'Which value do you most hope stays warmly remembered by those around you?',
      ),
    noMergeRule: {
      ar: 'يُطبَّق تمركز MRAT على PVQ، ويُفصل إشباع الاحتياجات (BPNSFS) تماماً عن إحباطها دون دمجهما.',
      en: 'MRAT centering is applied to PVQ, and BPNSFS need satisfaction and frustration are kept strictly separate.',
    },
    thirdExercise: (sex) =>
      mkEx(
        'oa5-ex-3',
        'youth_career_compass',
        gText(sex, 'رسالة قيمة واحدة للإرث العائلي', 'رسالة قيمة واحدة للإرث العائلي', 'رسالة قيمة واحدة للإرث العائلي', 'One-Value Legacy Note'),
        { ar: '5 دقائق', en: '5 mins' },
        { ar: 'توثيق قيمة جوهرية ونقلها بدفء ووضوح.', en: 'Capture one enduring value and pass it on warmly.' },
        [
          gText(sex, 'اختاري قيمة واحدة صمدت معكِ عبر كل المراحل.', 'اختر قيمة واحدة صمدت معكَ عبر كل المراحل.', 'اختر قيمة واحدة صمدت عبر كل المراحل.', 'Choose one value that endured across every season.'),
          gText(sex, 'اكتبي سطرين تشرحين فيهما كيف حمتْكِ وأثرتْ حياتكِ.', 'اكتب سطرين تشرح فيهما كيف حمتْكَ وأثرتْ حياتكَ.', 'اكتب سطرين تشرح فيهما كيف أثرتْ الحياة وأسندت الخطوات.', 'Write two lines sharing how it steadied and enriched your path.'),
        ],
        gText(sex, 'ما النصيحة الوحيدة التي تحبين إهداءها للجيل القادم؟', 'ما النصيحة الوحيدة التي تحب إهداءها للجيل القادم؟', 'ما النصيحة الوحيدة التي تودّ إهداءها للجيل القادم؟', 'What single piece of wisdom would you love to gift the next generation?'),
      ),
    supportGuidePage: null,
  },
  childhood: {
    chapterNumber: 6,
    chapterId: 'childhood',
    instrumentRef: {
      ar: 'PBI (Parker et al., 1979) + ACEs-10 استذكاري غير تشخيصي (Felitti et al.)',
      en: 'PBI (Parker et al., 1979) + non-diagnostic ACEs-10 (Felitti et al.)',
    },
    featuredQuote: {
      ar: 'استرجاع البدايات برحمة لا يفتح جرحاً، بل يهدّئ الذاكرة ويمنح القلب تصالحاً كريماً.',
      en: 'Looking back with compassion never reopens wounds—it softens memory and invites gracious peace.',
    },
    shortLetter: mkLetter(
      'سيدتي الفاضلة{name}، تذكّري أن هذا الفصل ليس اختباراً للذاكرة ولا تشخيصاً، بل مساحة رحيمة لكِ للتصالح مع الماضي مع إحالة واضحة لص 198 عند الضيق.',
      'سيدي الفاضل{name}، تذكّر أن هذا الفصل ليس اختباراً للذاكرة ولا تشخيصاً، بل مساحة رحيمة لكَ للتصالح مع الماضي مع إحالة واضحة لص 198 عند الضيق.',
      'قارئنا الكريم{name}، هذا الفصل ليس اختباراً للذاكرة ولا تشخيصاً، بل مساحة رحيمة للتصالح مع الماضي مع إحالة واضحة لص 198 عند الضيق.',
      'Honored reader{name}, this chapter is never a memory exam or diagnosis—only a gentle space for reconciliation, linked directly to the Support Guide (p. 198).',
    ),
    practicalTip: (sex) =>
      gText(
        sex,
        'تخطّي أي ذكرى تثقلكِ الآن دون أي حرج، وتواصلي مع مختص أو قريب موثوق متى رغبتِ (ص 198).',
        'تخطَّ أي ذكرى تثقلكَ الآن دون أي حرج، وتواصل مع مختص أو قريب موثوق متى رغبتَ (ص 198).',
        'تخطَّ أي ذكرى ثقيلة دون حرج، واستعن بمختص أو قريب موثوق عند الحاجة (ص 198).',
        'Skip any heavy memory freely, and reach out to a trusted loved one or licensed specialist whenever needed (p. 198).',
      ),
    reflectivePrompt: (sex) =>
      gText(
        sex,
        'ما الذكرى الدافئة البسيطة من طفولتكِ التي ما زالت تبتسم لها روحكِ؟',
        'ما الذكرى الدافئة البسيطة من طفولتكَ التي ما زالت تبتسم لها روحكَ؟',
        'ما الذكرى الدافئة البسيطة التي ما زال القلب يبتسم لها؟',
        'What simple warm memory from childhood still brings a quiet smile today?',
      ),
    noMergeRule: {
      ar: 'يُفصل بُعد الرعاية عن الحماية المفرطة في PBI دون دمج، ويبقى ACEs-10 استكشافياً غير تشخيصي مع إحالة ص 198.',
      en: 'PBI Care and Overprotection remain strictly separate, and ACEs-10 stays non-diagnostic with explicit referral to p. 198.',
    },
    thirdExercise: (sex) =>
      mkEx(
        'oa6-ex-3',
        'youth_boundaries_balance',
        gText(sex, 'ذكرى دافئة تُحفظ باسمكِ', 'ذكرى دافئة تُحفظ باسمكَ', 'ذكرى دافئة تُحفظ', 'A Warm Keepsake Memory'),
        { ar: '4 دقائق', en: '4 mins' },
        { ar: 'موازنة الذكريات بلحظة أمان حقيقية من الماضي.', en: 'Anchor reminiscence in one genuinely warm memory.' },
        [
          gText(sex, 'استحضري مكاناً أو رائحة أو ضحكة مريحة من سنواتكِ الأولى.', 'استحضر مكاناً أو رائحة أو ضحكة مريحة من سنواتكَ الأولى.', 'استحضر مكاناً أو رائحة أو ضحكة مريحة من السنوات الأولى.', 'Recall a comforting place, scent, or laugh from earlier years.'),
          gText(sex, 'سجّلي اسم الشخص أو التفصيل الذي منحكِ هذا الدفء.', 'سجّل اسم الشخص أو التفصيل الذي منحكَ هذا الدفء.', 'سجّل الشخص أو التفصيل الذي منح ذلك الدفء.', 'Note the person or small detail that offered that warmth.'),
        ],
        gText(sex, 'ما الشيء الجميل الذي ورثتِه عن بيتكِ الأول وتفخرين به؟', 'ما الشيء الجميل الذي ورثتَه عن بيتكَ الأول وتفخر به؟', 'ما الشيء الجميل الموروث من البيت الأول؟', 'What gentle gift from your earliest home still fills you with gratitude?'),
      ),
    supportGuidePage: 198,
  },
  adolescence: {
    chapterNumber: 7,
    chapterId: 'adolescence',
    instrumentRef: {
      ar: 'DIDS (Crocetti et al., 2008) + إطار الهوية السردية للتقاعد',
      en: 'DIDS (Crocetti et al., 2008) + Narrative retirement identity',
    },
    featuredQuote: {
      ar: 'التقاعد وتغيّر الدور ليسا فراغاً، بل إعادة تعريف حرة وهادئة لمن تكونه خارج اللقب الوظيفي.',
      en: 'Retirement and shifting roles are never emptiness—they are a gentle redefinition beyond any single title.',
    },
    shortLetter: mkLetter(
      'سيدتي الفاضلة{name}، لم تكوني يوماً مجرّد دور أو لقب واحد؛ هويتكِ اليوم أرحب وأعمق وأكثر حرية في اختيار إيقاعها.',
      'سيدي الفاضل{name}، لم تكن يوماً مجرّد دور أو لقب واحد؛ هويتكَ اليوم أرحب وأعمق وأكثر حرية في اختيار إيقاعها.',
      'قارئنا الكريم{name}، الهوية ليست دوراً أو لقباً واحداً؛ هذه المرحلة أرحب وأكثر حرية في اختيار إيقاعها.',
      'Honored reader{name}, you have never been defined by one role or title alone; this season holds wider freedom to shape your rhythm.',
    ),
    practicalTip: (sex) =>
      gText(
        sex,
        'عرّفي نفسكِ بثلاثة أوصاف لا تتعلّق بالعمل أو الدور المنزلي فقط (مثل: محبة للقراءة، صديقة مخلصة، راوية قصص).',
        'عرّف نفسكَ بثلاثة أوصاف لا تتعلّق بالعمل أو اللقب الوظيفي فقط (مثل: محب للقراءة، صديق مخلص، صاحب حكمة).',
        'اكتب ثلاثة أوصاف ذاتية خارج نطاق اللقب الوظيفي أو الدور المعتاد.',
        'Name three ways you describe yourself beyond any job title or fixed family label.',
      ),
    reflectivePrompt: (sex) =>
      gText(
        sex,
        'أي فصل من قصة حياتكِ تشعرين أنه علّمكِ أعظم درس في السكينة؟',
        'أي فصل من قصة حياتكَ تشعر أنه علّمكَ أعظم درس في السكينة؟',
        'أي فصل من قصة الحياة علّم أعظم درس في السكينة؟',
        'Which chapter of your life story taught your deepest lesson in peace?',
      ),
    noMergeRule: {
      ar: 'يُفصل الالتزام والرضا عن الاستكشاف والاجترار المرهق في DIDS دون دمجهما في رقم واحد.',
      en: 'DIDS commitment and ruminative exploration remain strictly separate—never merged into one total.',
    },
    thirdExercise: (sex) =>
      mkEx(
        'oa7-ex-3',
        'youth_career_compass',
        gText(sex, 'عنوان جديد لمرحلتكِ الحالية', 'عنوان جديد لمرحلتكَ الحالية', 'عنوان جديد للمرحلة الحالية', 'A Fresh Title for This Season'),
        { ar: '4 دقائق', en: '4 mins' },
        { ar: 'إعادة تعريف الهوية بعد التقاعد أو تغيّر الدور.', en: 'Reframe identity with pride through retirement or role shifts.' },
        [
          gText(sex, 'اختاري ثلاث كلمات تعبّر عما تحبين أن تعيشيه هذا العام.', 'اختر ثلاث كلمات تعبّر عما تحب أن تعيشه هذا العام.', 'اختر ثلاث كلمات تعبّر عما يعبّر عن روح هذا العام.', 'Choose three words capturing how you want this year to feel.'),
          gText(sex, 'ضعي منها عنواناً لطيفاً لهذا الفصل من حياتكِ.', 'ضع منها عنواناً لطيفاً لهذا الفصل من حياتكَ.', 'صُغ منها عنواناً لطيفاً لهذا الفصل من الحياة.', 'Combine them into a gentle chapter title for today.'),
        ],
        gText(sex, 'كيف تحبين أن تكتبي السطر الأول من عامكِ القادم؟', 'كيف تحب أن تكتب السطر الأول من عامكَ القادم؟', 'كيف تودّ كتابة السطر الأول من العام القادم؟', 'How would you love to write the opening line of next year?'),
      ),
    supportGuidePage: null,
  },
  adulthood: {
    chapterNumber: 8,
    chapterId: 'adulthood',
    instrumentRef: {
      ar: 'بديل وظيفي لـ CAAS / GSES: التطوّع، الإرشاد المعرفي، وإدارة الوقت',
      en: 'CAAS / GSES adaptation: volunteering, mentoring & time harmony',
    },
    featuredQuote: {
      ar: 'الاستثمار المعرفي والاجتماعي لا يعرف سنّ تقاعد؛ فكلمتك الحكيمة ووقتك الهادئ يتركان أثراً حقيقياً.',
      en: 'Wisdom and social contribution never retire; steady counsel and generous time leave lasting light.',
    },
    shortLetter: mkLetter(
      'سيدتي الفاضلة{name}، لم يعُد السباق الوظيفي هدفاً هنا؛ قيمتكِ اليوم تتجلى في الإرشاد الهادئ، وإدارة يومكِ بحرية وتوازن بين الحركة والراحة.',
      'سيدي الفاضل{name}، لم يعُد السباق الوظيفي هدفاً هنا؛ قيمتكَ اليوم تتجلى في الإرشاد الهادئ، وإدارة يومكَ بحرية وتوازن بين الحركة والراحة.',
      'قارئنا الكريم{name}، تتبدّل البوصلة هنا من السباق الوظيفي إلى الإرشاد المعرفي والتطوّع وتوازن الحركة والراحة.',
      'Honored reader{name}, career racing gives way here to gentle mentoring, meaningful contribution, and harmonious rhythm between activity and rest.',
    ),
    practicalTip: (sex) =>
      gText(
        sex,
        'وزّعي أسبوعكِ على أربع ركائز خفيفة: حركة لطيفة، قراءة هادئة، تواصل دافئ، وراحة مبرمجة.',
        'وزّع أسبوعكَ على أربع ركائز خفيفة: حركة لطيفة، قراءة هادئة، تواصل دافئ، وراحة مبرمجة.',
        'وزّع الأسبوع على أربع ركائز خفيفة: حركة لطيفة، قراءة هادئة، تواصل دافئ، وراحة مبرمجة.',
        'Balance the week with four gentle anchors: light movement, calm reading, warm company, and scheduled rest.',
      ),
    reflectivePrompt: (sex) =>
      gText(
        sex,
        'أي خبرة من حياتكِ يمكن أن تفيد شابة أو شاباً لو شاركتِها في جلسة واحدة هادئة؟',
        'أي خبرة من حياتكَ يمكن أن تفيد شاباً أو فتاة لو شاركتَها في جلسة واحدة هادئة؟',
        'أي خبرة حياتية يمكن أن تُنير طريق جيل أصغر عند مشاركتها؟',
        'Which life lesson of yours could quietly brighten a younger person’s path?',
      ),
    noMergeRule: {
      ar: 'يُفصل بُعد الإرشاد والتوريث عن إدارة الوقت والنشاط دون دمجهما، مع التحويل الخطي 0–100.',
      en: 'Mentoring/legacy and daily time harmony remain scored separately with linear 0–100 conversion.',
    },
    thirdExercise: (sex) =>
      mkEx(
        'oa8-ex-3',
        'youth_career_compass',
        gText(sex, 'موعد أسبوعي واحد للأثر لكِ', 'موعد أسبوعي واحد للأثر لكَ', 'موعد أسبوعي واحد للأثر', 'One Weekly Hour of Impact'),
        { ar: '3 دقائق', en: '3 mins' },
        { ar: 'تحويل الخبرة إلى عطاء هادئ ومتوازن.', en: 'Turn earned wisdom into calm, balanced contribution.' },
        [
          gText(sex, 'اختاري ساعة واحدة فقط في الأسبوع لمشاركة خبرة أو تطوّع مريح.', 'اختر ساعة واحدة فقط في الأسبوع لمشاركة خبرة أو تطوّع مريح.', 'اختر ساعة واحدة فقط في الأسبوع لمشاركة خبرة أو تطوّع مريح.', 'Choose just one comfortable hour weekly for mentoring, reading aloud, or gentle volunteering.'),
          gText(sex, 'تأكّدي أن بعدها ساعة راحة حقيقية دون التزامات إضافية.', 'تأكّد أن بعدها ساعة راحة حقيقية دون التزامات إضافية.', 'تأكّد من وجود ساعة راحة بعدها دون التزامات إضافية.', 'Pair it with a restful hour afterward with zero extra errands.'),
        ],
        gText(sex, 'أي نشاط يعيد لكِ الشعور بالجدوى والسرور دون إجهاد؟', 'أي نشاط يعيد لكَ الشعور بالجدوى والسرور دون إجهاد؟', 'أي نشاط يعيد الشعور بالجدوى والسرور دون إجهاد؟', 'Which activity brings joyful purpose without tiring you out?'),
      ),
    supportGuidePage: null,
  },
  'trauma-reflection': {
    chapterNumber: 9,
    chapterId: 'trauma-reflection',
    instrumentRef: {
      ar: 'ERQ (Gross & John, 2003) + مسح استكشافي آمن غير تشخيصي',
      en: 'ERQ (Gross & John, 2003) + non-diagnostic safe screening',
    },
    featuredQuote: {
      ar: 'الفقد والتغيّرات الصحية مؤلمة بحق، ولا يُطلب منكِ حملها بصمت أو قسوة على نفسك.',
      en: 'Loss and health shifts carry real grief—you are never meant to carry them in silence.',
    },
    shortLetter: mkLetter(
      'سيدتي الفاضلة{name}، الحزن على من غابوا أو على تبدّل الصحة شعور إنساني كريم. لكِ كل الحق في الاحتواء الهادئ وطلب دعم مختص مرخّص (ص 198).',
      'سيدي الفاضل{name}، الحزن على من غابوا أو على تبدّل الصحة شعور إنساني كريم. لكَ كل الحق في الاحتواء الهادئ وطلب دعم مختص مرخّص (ص 198).',
      'قارئنا الكريم{name}، الحزن على الفقد أو تبدّل الصحة شعور إنساني كريم يستحق الاحتواء الهادئ وإحالة المختص المرخّص (ص 198).',
      'Honored reader{name}, grieving loss or health changes is deeply human and deserves compassionate holding and licensed care when needed (p. 198).',
    ),
    practicalTip: (sex) =>
      gText(
        sex,
        'إذا استمر الضيق أو الوحدة لأيام طويلة، فشاركي ما تشعرين به مع طبيبكِ أو مختص نفسي مرخّص (ص 198).',
        'إذا استمر الضيق أو الوحدة لأيام طويلة، فشارك ما تشعر به مع طبيبكَ أو مختص نفسي مرخّص (ص 198).',
        'عند استمرار الضيق أو الوحدة، يُنصح بمشاركة المشاعر مع الطبيب أو مختص نفسي مرخّص (ص 198).',
        'If heaviness or loneliness lingers for days, share it with your doctor or a licensed specialist (p. 198).',
      ),
    reflectivePrompt: (sex) =>
      gText(
        sex,
        'ما الجملة الحنونة التي تستحقين سماعها اليوم في أوقات التعب؟',
        'ما الجملة الحنونة التي تستحق سماعها اليوم في أوقات التعب؟',
        'ما الجملة الحنونة التي يستحق القلب سماعها في أوقات التعب؟',
        'What tender sentence does your heart most deserve to hear on tiring days?',
      ),
    noMergeRule: {
      ar: 'يُحسب بُعد إعادة التقييم المعرفي وبُعد الكبت بشكل مستقل دون دمجهما، مع إحالة صريحة لدليل الدعم المختص (ص 198).',
      en: 'Cognitive Reappraisal and Expressive Suppression are kept strictly separate, with explicit routing to the Support Guide (p. 198).',
    },
    thirdExercise: (sex) =>
      mkEx(
        'oa9-ex-3',
        'youth_resilience_steps',
        gText(sex, 'تنفّس هادئ مع لمسة طمأنينة', 'تنفّس هادئ مع لمسة طمأنينة', 'تنفّس هادئ مع لمسة طمأنينة', 'Gentle Breath & Grounding'),
        { ar: '3 دقائق', en: '3 mins' },
        { ar: 'تهدئة الجهاز العصبي بلطف وأمان.', en: 'Settle the nervous system softly and safely.' },
        [
          gText(sex, 'ضعي يدكِ بلطف على صدركِ أو ذراعكِ وخذي ثلاثة أنفاس بطيئة.', 'ضع يدكَ بلطف على صدركَ أو ذراعكَ وخذ ثلاثة أنفاس بطيئة.', 'ضع اليد بلطف على الصدر أو الذراع وخذ ثلاثة أنفاس بطيئة.', 'Place a gentle hand on your chest or arm and take three unhurried breaths.'),
          gText(sex, 'اذكري شيئاً واحداً مريحاً ترينه الآن أمامكِ في الغرفة.', 'اذكر شيئاً واحداً مريحاً تراه الآن أمامكَ في الغرفة.', 'اذكر شيئاً واحداً مريحاً أمامك الآن في الغرفة.', 'Name one comforting thing you can see in the room right now.'),
        ],
        gText(sex, 'من الشخص الذي يجلب وجوده لكِ الطمأنينة والسكينة؟', 'من الشخص الذي يجلب وجوده لكَ الطمأنينة والسكينة؟', 'من الشخص الذي يجلب وجوده الطمأنينة والسكينة؟', 'Whose presence reliably brings calm and reassurance?'),
      ),
    supportGuidePage: 198,
  },
};

export interface OlderAdultExtendedAxisSpec {
  code: 'EC' | 'EM' | 'PR' | 'TS' | 'AB' | 'DS';
  label: BilingualText;
  olderFocus: BilingualText;
  linkedChapters: BilingualText;
}

export const OLDER_ADULT_EXTENDED_BATTERY_MAP: readonly OlderAdultExtendedAxisSpec[] = [
  {
    code: 'EC',
    label: { ar: 'التواصل الانفعالي', en: 'Emotional Communication' },
    olderFocus: {
      ar: 'إدارة الحوارات مع الأبناء والأحفاد ومقدمي الرعاية',
      en: 'Calm dialogue with children, grandchildren, and caregivers',
    },
    linkedChapters: { ar: 'الفصول 2–3', en: 'Chapters 2–3' },
  },
  {
    code: 'EM',
    label: { ar: 'إدارة المزاج', en: 'Mood Stewardship' },
    olderFocus: {
      ar: 'الوقاية من الشعور بالوحدة أو تقلّب الضغوط',
      en: 'Protecting against loneliness and shifting stress',
    },
    linkedChapters: { ar: 'الفصل 4', en: 'Chapter 4' },
  },
  {
    code: 'PR',
    label: { ar: 'المرونة الشخصية', en: 'Personal Resilience' },
    olderFocus: {
      ar: 'الاستمرارية بعد الفقد أو الانتكاسات الصحية',
      en: 'Steady continuity after loss or health setbacks',
    },
    linkedChapters: { ar: 'الخلاصة', en: 'Synthesis' },
  },
  {
    code: 'TS',
    label: { ar: 'تحمّل الضغط', en: 'Stress Tolerance' },
    olderFocus: {
      ar: 'الثبات في المواعيد الطبية والتحولات اليومية',
      en: 'Steadiness through medical schedules and daily shifts',
    },
    linkedChapters: { ar: 'الفصول 8–9', en: 'Chapters 8–9' },
  },
  {
    code: 'AB',
    label: { ar: 'التوازن السلوكي', en: 'Behavioral Balance' },
    olderFocus: {
      ar: 'موازنة الحركة والراحة والذاكرة والتواصل',
      en: 'Balancing movement, rest, memory, and connection',
    },
    linkedChapters: { ar: 'الفصول 1–5', en: 'Chapters 1–5' },
  },
  {
    code: 'DS',
    label: { ar: 'اتخاذ القرار', en: 'Decision Confidence' },
    olderFocus: {
      ar: 'حسم القرارات العملية والصحية بثقة واستقلال',
      en: 'Steady practical and health choices with dignity',
    },
    linkedChapters: { ar: 'الفصل 8', en: 'Chapter 8' },
  },
] as const;

export function getOlderAdultStandaloneBullyingModule(sex?: SexOption) {
  return {
    moduleKey: 'standalone_bullying' as const,
    outsideCoreNumbering: true as const,
    supportGuidePage: 198 as const,
    title: {
      ar: 'الوحدة المستقلة (60+) — الحماية من الإساءة أو الإهمال أو الاستغلال',
      en: 'Standalone Module (60+) — Safety from Abuse, Neglect, or Exploitation',
    },
    safetyMessage: gText(
      sex,
      'سيدتي الفاضلة، هذه الوحدة منفصلة عن الترقيم الأساسي (0–14) لصون كرامتكِ وأمانكِ عند أي مؤشر إساءة أو إهمال أو استغلال مالي/رقمي. لا تتحمّلي اللوم أبداً؛ حقكِ الكامل في الأمان والاحترام محفوظ، ويمكنكِ الرجوع مباشرة لدليل الدعم المختص (ص 198).',
      'سيدي الفاضل، هذه الوحدة منفصلة عن الترقيم الأساسي (0–14) لصون كرامتكَ وأمانكَ عند أي مؤشر إساءة أو إهمال أو استغلال مالي/رقمي. لا تتحمّل اللوم أبداً؛ حقكَ الكامل في الأمان والاحترام محفوظ، ويمكنكَ الرجوع مباشرة لدليل الدعم المختص (ص 198).',
      'هذه الوحدة منفصلة عن الترقيم الأساسي (0–14) لصون الكرامة والأمان عند أي مؤشر إساءة أو إهمال أو استغلال مالي/رقمي، مع إحالة مباشرة لدليل الدعم المختص (ص 198).',
      'This module stands outside core numbering (0–14) to safeguard dignity against abuse, neglect, or financial/digital exploitation. Never carry blame—safety and respect are your right, linked directly to the Licensed Support Guide (p. 198).',
    ),
    documentationSteps: [
      gText(
        sex,
        'دوّني أي واقعة مالية أو رقمية أو أسرية بالتاريخ والوقت وحافظي على الرسائل أو الكشوفات بأمان.',
        'دوّن أي واقعة مالية أو رقمية أو أسرية بالتاريخ والوقت وحافظ على الرسائل أو الكشوفات بأمان.',
        'دوّن أي واقعة مالية أو رقمية أو أسرية بالتاريخ والوقت مع حفظ الرسائل أو الكشوفات بأمان.',
        'Record any financial, digital, or family incident with date and time, keeping messages or statements safely.',
      ),
      gText(
        sex,
        'تواصلي مع شخص ثانٍ موثوق خارج نطاق الموقف أو مختص قانوني/صحي (ص 198).',
        'تواصل مع شخص ثانٍ موثوق خارج نطاق الموقف أو مختص قانوني/صحي (ص 198).',
        'استعن بشخص ثانٍ موثوق خارج نطاق الموقف أو مختص قانوني/صحي (ص 198).',
        'Reach out to a trusted second person outside the situation or a licensed legal/health specialist (p. 198).',
      ),
      gText(
        sex,
        'لا تُشاركي كلمات مروركِ البنكية أو رموز التحقق مع أي متصل غير موثوق.',
        'لا تُشارك كلمات مروركَ البنكية أو رموز التحقق مع أي متصل غير موثوق.',
        'لا تُشارك كلمات المرور البنكية أو رموز التحقق مع أي متصل غير موثوق.',
        'Never share banking passwords or one-time verification codes with any unexpected caller.',
      ),
    ],
    scoringNote: {
      ar: 'مقياس 0–4 مع عكس البنود العكسية والتحويل الخطي 0–100 للعرض غير اللائم، وإبقاء الوحدة خارج الفصول 0–14.',
      en: 'Native 0–4 scale with reverse scoring and linear 0–100 display in non-blaming language, outside Chapters 0–14.',
    },
  };
}

export interface OlderAdultAppendixSectionSpec {
  pages: string;
  title: BilingualText;
  focus: BilingualText;
}

export const OLDER_ADULT_CLOSING_APPENDICES_MAP: readonly OlderAdultAppendixSectionSpec[] = [
  {
    pages: '191–192',
    title: { ar: 'الخلاصة التكاملية', en: 'Integrative Summary' },
    focus: {
      ar: 'ربط الفصول 1–9 والبطارية الموسّعة وأنماط الحماية في الأسرة والمجتمع',
      en: 'Linking Ch. 1–9, Extended Battery & protective family patterns',
    },
  },
  {
    pages: '193–195',
    title: { ar: 'خطة 90 يوماً ميسّرة', en: 'Gentle 90-Day Plan' },
    focus: {
      ar: 'أهداف قصيرة للحركة والتواصل والذاكرة والراحة',
      en: 'Attainable goals for movement, connection, memory & rest',
    },
  },
  {
    pages: '196–197',
    title: { ar: 'المراجع العلمية', en: 'Scientific References' },
    focus: {
      ar: 'قائمة المصادر الرسمية والأطر البحثية المعتمدة لنسخة +60',
      en: 'Official research citations for the 60+ edition',
    },
  },
  {
    pages: '198',
    title: { ar: 'دليل الدعم المختص', en: 'Licensed Support Guide' },
    focus: {
      ar: 'معايير وطرق الاستعانة بمختص نفسي أو صحي مرخّص',
      en: 'Clear pathways to licensed psychological and health care',
    },
  },
  {
    pages: '199–200',
    title: { ar: 'رسالة المستقبل والإرث العائلي', en: 'Future & Legacy Letter' },
    focus: {
      ar: 'أولويات طويلة المدى ورسالة دافئة وصفحة الختام',
      en: 'Long-term priorities, warm keepsake letter & closing page',
    },
  },
] as const;

export function getOlderAdult90DayPlan(sex?: SexOption) {
  return [
    {
      month: 1,
      pillar: { ar: 'الشهر 1: الحركة والراحة', en: 'Month 1: Movement & Rest' },
      step: gText(
        sex,
        'التزمي بنزهة خفيفة أو تمارين إطالة مريحة 15 دقيقة مع وقت استراحة يومي ثابت.',
        'التزم بنزهة خفيفة أو تمارين إطالة مريحة 15 دقيقة مع وقت استراحة يومي ثابت.',
        'الالتزام بنزهة خفيفة أو إطالة مريحة 15 دقيقة مع استراحة يومية ثابتة.',
        'Take a gentle 15-minute walk or stretch paired with one scheduled daily rest window.',
      ),
    },
    {
      month: 2,
      pillar: { ar: 'الشهر 2: التواصل والدفء', en: 'Month 2: Warm Connection' },
      step: gText(
        sex,
        'خصصي مكالمتين وديتين أو لقاءً عائلياً مريحاً كل أسبوع لتقوية شبكة المساندة.',
        'خصّص مكالمتين وديتين أو لقاءً عائلياً مريحاً كل أسبوع لتقوية شبكة المساندة.',
        'تخصيص مكالمتين وديتين أو لقاء عائلي مريح أسبوعياً لتقوية شبكة المساندة.',
        'Schedule two friendly calls or one relaxed family visit weekly to nurture support.',
      ),
    },
    {
      month: 3,
      pillar: { ar: 'الشهر 3: الذاكرة والأثر', en: 'Month 3: Memory & Legacy' },
      step: gText(
        sex,
        'سجّلي قصة أسبوعية قصيرة من تجربتكِ أو شاركي حكمة واحدة مع الأحفاد أو الأصدقاء.',
        'سجّل قصة أسبوعية قصيرة من تجربتكَ أو شارك حكمة واحدة مع الأحفاد أو الأصدقاء.',
        'تسجيل قصة أسبوعية قصيرة أو مشاركة حكمة واحدة مع الأجيال الأصغر والأصدقاء.',
        'Capture one short weekly memory or share a piece of wisdom with grandchildren or friends.',
      ),
    },
  ];
}

export function buildOlderAdult7SectionChapter(
  chapterId: string,
  displayName: string,
  sex?: SexOption,
) {
  const enrichment =
    OLDER_ADULT_CHAPTER_ENRICHMENTS[chapterId] ??
    OLDER_ADULT_CHAPTER_ENRICHMENTS['ext-validity'];
  return {
    chapterId: enrichment.chapterId,
    chapterNumber: enrichment.chapterNumber,
    totalPages: 20 as const,
    sections: OLDER_ADULT_7_SECTION_TEMPLATE,
    shortLetter: enrichment.shortLetter(displayName, sex),
    practicalTip: enrichment.practicalTip(sex),
    reflectivePrompt: enrichment.reflectivePrompt(sex),
    thirdExercise: enrichment.thirdExercise(sex),
    noMergeRule: enrichment.noMergeRule,
    instrumentRef: enrichment.instrumentRef,
    supportGuidePage: enrichment.supportGuidePage,
  };
}

export const OLDER_ADULT_PREPRINT_CHECKS: readonly { id: string; label: BilingualText; action: BilingualText }[] = [
  {
    id: 'oa-licenses',
    label: { ar: 'تراخيص نسخة +60', en: '60+ official licenses' },
    action: {
      ar: 'إرفاق النسخ الرسمية والتراخيص التجارية (خاصة المقاييس المحمية مثل CD-RISC وNEO-FFI-3) في مجلد sources/.',
      en: 'Attach official editions and commercial licenses (especially CD-RISC and NEO-FFI-3) in sources/.',
    },
  },
  {
    id: 'oa-isolation',
    label: { ar: 'سلامة بنية +60 والإحالة', en: '60+ structure & referral' },
    action: {
      ar: 'التحقق من ثبات الصفحات 1–3 واستقلالية standalone_bullying (إساءة/إهمال/استغلال) ووضوح إحالة ص 198.',
      en: 'Verify Pages 1–3 remain locked, standalone_bullying stays isolated, and p. 198 referral is explicit.',
    },
  },
  {
    id: 'oa-comfort-print',
    label: { ar: 'خط القراءة المريح وتخصيص الجنس (+60)', en: 'Comfortable type & gender wording (+60)' },
    action: {
      ar: 'مراجعة خط القراءة المريح وتباعد الجداول وتصدير PDF دون إنترنت مع التحقق من مخاطبة الأنثى/الذكر وتحييد «غير محدد».',
      en: 'Confirm comfortable print sizing, table spacing, offline PDF export, and female/male/unspecified wording.',
    },
  },
];
