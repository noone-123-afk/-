import type { LikertValue } from '../types/platform.ts';
import {
  computeChildPositiveChapterScore,
  type ChildChapterBookPack,
  type ChildChapterScoreResult,
  type ChildQuestionDef,
  type ChildSubscaleDef,
} from './childChapterTypes.ts';

export const CHILD_CHAPTER13_ID = 'ext-pr';
export const CHILD_CHAPTER13_SCHEMA_KEY = 'chapter_13';

export type ChildChapter13SubscaleId =
  | 'calm_self_reflection'
  | 'small_values_clarity'
  | 'gentle_future_planning';

export const CHILD_CHAPTER13_SUBSCALE_ORDER: ChildChapter13SubscaleId[] = [
  'calm_self_reflection',
  'small_values_clarity',
  'gentle_future_planning',
];

export const CHILD_CHAPTER13_SUBSCALES: Record<
  ChildChapter13SubscaleId,
  ChildSubscaleDef<ChildChapter13SubscaleId>
> = {
  calm_self_reflection: {
    id: 'calm_self_reflection',
    label: { ar: 'التأمل الهادئ ومراجعة الذات', en: 'Calm Self-Reflection' },
    description: {
      ar: 'النظر بلطف إلى ما تعلّمته خلال الأسبوع وملاحظة نقاط قوّتك الهادئة.',
      en: 'Looking back gently at what you learned this week and spotting quiet strengths.',
    },
    highNote: { ar: 'تعرف كيف تتوقّف لحظةً لترى كل ما أنجزته بفرح وهدوء!', en: 'You pause warmly to notice how far you have grown!' },
    moderateNote: { ar: 'تراجع يومك أحياناً؛ خمس دقائق هادئة أسبوعياً تضيء رحلتك.', en: 'You reflect nicely sometimes—five cozy minutes weekly lights up your path.' },
    lowNote: { ar: 'لا بأس إن كنت مشغولاً باللعب؛ نظرة صغيرة كل مساء تكفي لترى كنوزك.', en: 'One tiny pause at bedtime is plenty to notice your weekly treasures.' },
  },
  small_values_clarity: {
    id: 'small_values_clarity',
    label: { ar: 'وضوح القيم الصغيرة', en: 'My Small Guiding Values' },
    description: {
      ar: 'معرفة الصفات الطيبة المهمة لك مثل الصدق واللطف والمساعدة والمثابرة.',
      en: 'Knowing the warm qualities that guide you—kindness, honesty, helping, and curiosity.',
    },
    highNote: { ar: 'بوصلتك الداخلية واضحة ودافئة! تقود خطواتك بقيم جميلة.', en: 'Your inner compass shines clear with warm values!' },
    moderateNote: { ar: 'تحمل قيماً رائعة؛ اختيار قيمة واحدة للأسبوع يجعلها أوضح وأمتع.', en: 'You carry lovely values—picking one focus value each week makes it shine.' },
    lowNote: { ar: 'اختر اليوم قيمة واحدة فقط تحبها (مثل اللطف أو الصدق) وراقبها.', en: 'Pick just one cozy value today (like kindness or honesty) to notice.' },
  },
  gentle_future_planning: {
    id: 'gentle_future_planning',
    label: { ar: 'التخطيط اللطيف للغد', en: 'Gentle Plans for Tomorrow' },
    description: {
      ar: 'اختيار أمنية أو عادة صغيرة واحدة للأسبوع القادم دون ضغط أو إرهاق.',
      en: 'Choosing one joyful wish or tiny habit for next week without rushing or stress.',
    },
    highNote: { ar: 'تخطّط لغدك بلطف وواقعية؛ خطوة واحدة جميلة كل أسبوع!', en: 'You plan tomorrow warmly—one joyful small step at a time!' },
    moderateNote: { ar: 'لديك أفكار جميلة للغد؛ اجعل خطوتك صغيرة كي تنفذها بفرح.', en: 'Nice ideas for tomorrow—keep the step tiny so it feels joyful.' },
    lowNote: { ar: 'الغد مساحة آمنة للتجربة؛ لا تحتاج خطة كبيرة، تكفي أمنية واحدة صغيرة.', en: 'Tomorrow is a safe playground—one tiny wish is more than enough.' },
  },
};

export const CHILD_CHAPTER13_QUESTIONS: ChildQuestionDef<ChildChapter13SubscaleId>[] = [
  {
    id: 'PR-1',
    subscaleId: 'calm_self_reflection',
    reverse: false,
    text: { ar: 'أحب أن أتذكّر في نهاية الأسبوع الأشياء الجميلة التي تعلّمتها أو أضحكتني.', en: 'At week’s end, I enjoy remembering the good things I learned or laughed about.' },
    situationTag: { ar: 'مراجعة الأسبوع', en: 'Weekly Look-Back' },
    eduComment: {
      high: { ar: 'أحسنت! جمع ذكرياتك الطيبة يشبه كنزاً دافئاً في قلبك.', en: 'Bravo! Collecting good memories feels like filling a warm treasure chest.' },
      moderate: { ar: 'جرّب أن تذكر لحظة واحدة جميلة كل جمعة مع أهلك.', en: 'Try sharing one happy memory from the week with family.' },
      low: { ar: 'يكفي تذكّر ابتسامة واحدة أو لعبة ممتعة من الأسبوع الماضي.', en: 'Just one smile or fun game counts as a lovely treasure.' },
      skipped: { ar: 'تمرين «خريطة الكنز الأسبوعي» يجعل المراجعة لعبة ممتعة.', en: 'Our Weekly Treasure Map makes looking back super fun.' },
    },
  },
  {
    id: 'PR-2',
    subscaleId: 'small_values_clarity',
    reverse: false,
    text: { ar: 'أعرف أي صفات لطيفة أحب أن أتّصف بها، مثل الصدق أو اللطف أو المساعدة.', en: 'I know kind qualities I want to grow, like honesty, kindness, or helping.' },
    situationTag: { ar: 'بوصلتي الطيبة', en: 'My Inner Compass' },
    eduComment: {
      high: { ar: 'بوصلة واضحة وجميلة تنير طريقك كل يوم.', en: 'A bright clear compass guiding your steps each day.' },
      moderate: { ar: 'اختر كلمة واحدة لتكون شعارك هذا الأسبوع.', en: 'Pick one guiding word as your cozy theme this week.' },
      low: { ar: 'قيمك الصغيرة بسيطة مثل «أكون لطيفاً» أو «أقول الصدق».', en: 'Guiding values stay simple—“be kind” or “tell the truth.”' },
      skipped: { ar: 'ستلوّن قيمتك المفضّلة في بوصلة الفصل.', en: 'You can pick your favorite value on the chapter compass.' },
    },
  },
  {
    id: 'PR-3',
    subscaleId: 'gentle_future_planning',
    reverse: true,
    text: { ar: 'أشعر بقلق كبير من الغد أو أرهق نفسي بالتفكير في أشياء كثيرة معاً.', en: 'I worry a lot about tomorrow or wear myself out trying to do too many things at once.' },
    situationTag: { ar: 'هدوء تجاه الغد', en: 'Calm About Tomorrow' },
    eduComment: {
      high: { ar: 'هدوء جميل! تأخذ كل يوم بخطوته المريحة الواحدة.', en: 'Peaceful focus! You take tomorrow one comfy step at a time.' },
      moderate: { ar: 'اختر مهمة واحدة صغيرة فقط للغد واترك الباقي ليومه.', en: 'Pick just one tiny step for tomorrow and let the rest wait.' },
      low: { ar: 'الغد مساحة آمنة للتجربة يا بطل؛ لست مسؤولاً عن هموم الكبار أو عن كل شيء دفعة واحدة!', en: 'Tomorrow is a safe space to try—you never need to carry everything at once!' },
      skipped: { ar: 'خطوة واحدة بسيطة تكفي وتريح قلبك.', en: 'One tiny joyful step is always plenty.' },
    },
  },
  {
    id: 'PR-4',
    subscaleId: 'calm_self_reflection',
    reverse: false,
    text: { ar: 'أستطيع أن ألاحظ شيئاً واحداً أتحسّن فيه الآن أكثر من العام الماضي.', en: 'I can spot one thing I am better at now than I was last year.' },
    situationTag: { ar: 'ملاحظة نموّي', en: 'Noticing My Growth' },
    eduComment: {
      high: { ar: 'فخر لطيف! ملاحظة تقدّمك تزرع ثقة صادقة في داخلك.', en: 'Warm pride! Spotting your own growth builds steady confidence.' },
      moderate: { ar: 'قارن نفسك اليوم بنفسك قبل سنة — ستجد مفاجآت رائعة!', en: 'Compare today-you to last-year-you—you will spot amazing wins!' },
      low: { ar: 'حتى الكتابة الأوضح أو القراءة الأهدأ إنجاز يستحق التصفيق.', en: 'Even steadier handwriting or calmer breathing counts as huge growth.' },
      skipped: { ar: 'يمكنك سؤال والديك عمّا لاحظا من تطوّرك الجميل.', en: 'Ask a parent one cool way they watched you grow this year.' },
    },
  },
  {
    id: 'PR-5',
    subscaleId: 'calm_self_reflection',
    reverse: true,
    text: { ar: 'عندما أراجع يومي، أتذكّر أخطائي فقط وأنسى كل الأشياء الحسنة التي فعلتها.', en: 'When I think back on my day, I only remember mistakes and forget the good things I did.' },
    situationTag: { ar: 'النظرة العادلة لنفسي', en: 'Fair Look-Back' },
    eduComment: {
      high: { ar: 'نظرة متوازنة وعادلة! ترى قوتك كما ترى فرص التعلّم.', en: 'Fair, balanced eyes! You notice bright wins alongside lessons.' },
      moderate: { ar: 'لكل خطأ صغير تتذكّره، أضف اثنين من أفعالك اللطيفة اليوم.', en: 'For every slip you recall, name two kind things you did today.' },
      low: { ar: 'احسب حصواتك الملوّنة أولاً! قلبك فعل اليوم أشياء كثيرة طيبة.', en: 'Count your bright pebbles first—your heart did plenty of good today.' },
      skipped: { ar: 'الرحلة تُقاس بالنور والخطوات معاً.', en: 'Your journey holds bright pebbles as well as lessons.' },
    },
  },
  {
    id: 'PR-6',
    subscaleId: 'small_values_clarity',
    reverse: false,
    text: { ar: 'أحاول أن أختار تصرفي اليومي ليكون لطيفاً وعادلاً مع نفسي ومع الآخرين.', en: 'I try to make daily choices that feel kind and fair to myself and others.' },
    situationTag: { ar: 'الاختيار العادل', en: 'Kind & Fair Choices' },
    eduComment: {
      high: { ar: 'قلب حكيم ومحب! اللطف والعدل يجعلَان كل يوم أهدأ.', en: 'Wise caring heart! Kindness and fairness brighten every day.' },
      moderate: { ar: 'اسأل نفسك قبل الاختيار: «هل هذا لطيف وعادل؟».', en: 'Ask gently before choosing: “Is this kind and fair?”' },
      low: { ar: 'موقف واحد عادل اليوم هو بداية جميلة لقيمك.', en: 'One fair moment today is a wonderful start.' },
      skipped: { ar: 'القيم الصغيرة تكبر مع كل اختيار بسيط.', en: 'Small values grow brighter with every gentle choice.' },
    },
  },
  {
    id: 'PR-7',
    subscaleId: 'gentle_future_planning',
    reverse: false,
    text: { ar: 'أستطيع اختيار عادة واحدة صغيرة وممتعة للأسبوع القادم.', en: 'I can pick one tiny fun habit to try next week.' },
    situationTag: { ar: 'عادة الأسبوع', en: 'One Weekly Habit' },
    eduComment: {
      high: { ar: 'تخطيط ذكي وخفيف! عادة واحدة ممتعة تدوم طويلاً.', en: 'Smart light planning! One joyful habit lasts longest.' },
      moderate: { ar: 'اجعلها صغيرة جداً مثل «سأقرأ صفحتين» أو «سأرتب مكتبي دقيقة».', en: 'Keep it bite-sized—like “two story pages” or “one minute tidying.”' },
      low: { ar: 'ابدأ بأمنية بسيطة جداً تفرحك في صباح الأسبوع الجديد.', en: 'Start with one super easy wish that makes you smile.' },
      skipped: { ar: 'ستكتب أمنيتك الصغيرة في رسالة «نفسي بعد شهر».', en: 'You can tuck one wish inside your future-self letter.' },
    },
  },
  {
    id: 'PR-8',
    subscaleId: 'small_values_clarity',
    reverse: true,
    text: { ar: 'أشعر أحياناً أنني يجب أن أتصرّف مثل الكبار أو أحلّ كل مشاكل البيت حتى يرتاح الجميع.', en: 'I sometimes feel I have to act like a grown-up or fix everyone’s problems at home.' },
    situationTag: { ar: 'حقّي في الطفولة', en: 'Being a Kid' },
    eduComment: {
      high: { ar: 'وعي مطمئن! أنت تعرف أن دورك الجميل هو اللعب والتعلّم والنمو.', en: 'Reassuring clarity! Your job is to play, learn, and grow.' },
      moderate: { ar: 'المساعدة الصغيرة لطيفة، لكن مشكلات الكبار يحلّها الكبار.', en: 'Tiny chores are kind, and grown-up problems belong to grown-ups.' },
      low: { ar: 'يا بطلي، لست مسؤولاً عن هموم الكبار! من حقك أن تكون طفلاً يضحك ويستكشف بأمان.', en: 'Sweetheart, grown-up worries are never your job—you get to be a kid safely!' },
      skipped: { ar: 'الراحة واللعب حق جميل من حقوقك.', en: 'Play and rest are joyful parts of being a kid.' },
    },
  },
  {
    id: 'PR-9',
    subscaleId: 'gentle_future_planning',
    reverse: false,
    text: { ar: 'أفرح عندما أتخيّل نفسي بعد شهر وأنا أستخدم مهارة لطيفة تعلّمتها.', en: 'I smile imagining myself next month using one kind skill I learned.' },
    situationTag: { ar: 'رؤية الغد الجميل', en: 'Bright Next Month' },
    eduComment: {
      high: { ar: 'خيال مشرق يملأ خطواتك بالحماس الهادئ!', en: 'Sunny imagination filling your steps with calm joy!' },
      moderate: { ar: 'ارسم لنفسك صورة بسيطة: «بعد شهر سأكون أهدأ عندما...».', en: 'Picture one gentle scene: “Next month I’ll feel proud when…”' },
      low: { ar: 'لا بأس؛ خطوة اليوم الصغيرة ترسم صورة الغد وحدها.', en: 'Just today’s tiny step gently paints tomorrow’s picture.' },
      skipped: { ar: 'رسالة الشهر القادم ستكون هدية لطيفة لك.', en: 'Your letter to next-month-you will be a sweet keepsake.' },
    },
  },
  {
    id: 'PR-10',
    subscaleId: 'calm_self_reflection',
    reverse: false,
    text: { ar: 'أشعر بالامتنان لرحلتي الصغيرة حتى الآن وبأنني أتقدّم بخطوات جميلة.', en: 'I feel thankful for my little journey so far and proud of my steady steps.' },
    situationTag: { ar: 'حصاد الرحلة', en: 'Journey Harvest' },
    eduComment: {
      high: { ar: 'يا له من حصاد دافئ! تستحق تصفيقة كبيرة من قلبك.', en: 'What a warm harvest! You deserve a joyful cheer!' },
      moderate: { ar: 'كل فصل فتحته أضاف لقلبك نوراً وفهماً جديداً.', en: 'Every chapter you opened added calm new light.' },
      low: { ar: 'قف ثانية وابتسم؛ مجرّد استكشافك لهذا الكتاب خطوة رائعة!', en: 'Pause and smile—simply exploring this book is a proud step!' },
      skipped: { ar: 'أنت تسير في طريقك الجميل بوتيرتك الخاصة.', en: 'You are walking your path at the perfect gentle pace.' },
    },
  },
];

export function computeChildChapter13Score(
  answers: Record<string, LikertValue>,
): ChildChapterScoreResult<ChildChapter13SubscaleId> {
  return computeChildPositiveChapterScore({
    chapterId: CHILD_CHAPTER13_ID,
    schemaKey: CHILD_CHAPTER13_SCHEMA_KEY,
    subscales: CHILD_CHAPTER13_SUBSCALES,
    subscaleOrder: CHILD_CHAPTER13_SUBSCALE_ORDER,
    questions: CHILD_CHAPTER13_QUESTIONS,
    answers,
    evaluation: {
      high: {
        headline: { ar: 'رحّالة صغير يجمع الذكريات ويرسم بوصلة للغد!', en: 'A Little Traveler Gathering Treasures & Compass Clues!' },
        body: { ar: 'تراجع أسبوعك بلطف، وتعرف قيمك الصغيرة، وتخطّط لخطوة واحدة جميلة دون إرهاق.', en: 'You look back warmly, know your guiding values, and plan one gentle step without stress.' },
      },
      moderate: {
        headline: { ar: 'بوصلة واضحة تنمو مع كل أسبوع هادئ', en: 'A Clear Compass Growing Every Calm Week' },
        body: { ar: 'لديك تأمل لطيف وقيم جميلة! ومع «خريطة الكنز الأسبوعي» سيغدو الغد أسهل وأكثر بهجة.', en: 'Lovely reflection and values! The Weekly Treasure Map makes tomorrow brighter.' },
      },
      low: {
        headline: { ar: 'الغد مساحة آمنة... خطوة واحدة فقط تكفي', en: 'Tomorrow Is a Safe Space… Just One Step Is Enough' },
        body: { ar: 'لا تضع على كتفيك خططاً ثقيلة! اجمع حصواتك الطيبة واختر أمنية واحدة صغيرة تفرحك.', en: 'Keep your backpack light—gather bright memories and pick one joyful tiny wish.' },
      },
      unanswered: {
        headline: { ar: 'خريطة الكنز الأسبوعي بانتظارك', en: 'Your Weekly Treasure Map Awaits' },
        body: { ar: 'أجب عن الأسئلة البسيطة متى شئت لنجمع معاً أجمل حصوات رحلتك.', en: 'Answer the short questions whenever ready to collect bright pebbles from your week.' },
      },
    },
  });
}

export const CHILD_CHAPTER13_BOOK: ChildChapterBookPack = {
  chapterNumber: 13,
  chapterId: CHILD_CHAPTER13_ID,
  schemaKey: CHILD_CHAPTER13_SCHEMA_KEY,
  badge: { ar: 'الفصل 13 · نسخة الأطفال', en: 'Chapter 13 · Child Edition' },
  title: { ar: 'خريطة الكنز وبوصلة الغد اللطيف', en: 'Treasure Map & Gentle Compass for Tomorrow' },
  subtitle: { ar: 'مراجعة ما تعلّمته بلطف، وضوح قيمي الصغيرة، وأمنية واحدة للغد', en: 'Calm weekly reflection, small guiding values, and one joyful step ahead' },
  heroIllustration: 'memory_pebbles',
  exerciseIllustration: 'treasure_map',
  openingThought: { ar: 'كل أسبوع يترك في جيبك حصوات صغيرة من الذكريات الجميلة — احتفظ بها لرحلتك القادمة!', en: 'Every week drops shiny little memory pebbles in your pocket—keep them for the road ahead!' },
  openingLetter: (name) => ({
    ar: `يا رحّالتي الرائع ${name}، هنيئاً لك بكل خطوة مشيتها في هذا الكتاب! هذا الفصل يدعوك للتوقّف قليلاً، والنظر بابتسامة إلى ما تعلّمته، وتذكّر أن الغد مساحة آمنة للتجربة دون سباق أو إرهاق.`,
    en: `Dear wonderful traveler ${name}, hooray for every step you have taken in this book! This chapter invites you to pause gently, smile at what you learned, and remember tomorrow is a safe space to explore without rushing.`,
  }),
  dialogueTitle: { ar: 'كيف أختار خطوة واحدة جميلة للأسبوع القادم دون أن أرهق نفسي؟', en: 'How Do I Pick One Joyful Step Next Week Without Wearing Myself Out?' },
  guidanceTalk: {
    ar: 'السر بسيط: اختر خطوة واحدة فقط، واجعلها صغيرة وممتعة! مثلاً: «ابتسامة لصديق»، أو «ثلاث أنفاس عند الغضب»، أو «٥ دقائق قراءة». عندما نختار خطوة واحدة خفيفة، نصل إليها بفرح وفخر.',
    en: 'The secret is simple: pick JUST ONE tiny, joyful step! Maybe a morning smile, 3 balloon breaths when mad, or 5 playful reading minutes. One light step brings proud smiles.',
  },
  companionLetter: (name) => ({
    ar: `يا ${name}، كل ما فعلته حتى اليوم يشكّل بوصلتك الجميلة. لست بحاجة لأن تكون كاملاً غداً؛ فقط كن لطيفاً وفضولياً كعادتك.`,
    en: `${name}, everything you have learned helps steady your compass. You never need to be perfect tomorrow—just kind and curious.`,
  }),
  gentleDialogue: [
    { speaker: { ar: 'صوتي المتعجّل', en: 'My Rushed Voice' }, line: { ar: 'أريد أن أتعلّم عشر مهارات جديدة الأسبوع القادم كلّه!', en: 'I want to learn ten brand-new things all next week!' } },
    { speaker: { ar: 'صوتي الحكيم', en: 'My Calm Compass Voice' }, line: { ar: 'فكرة جميلة، لكن خطوة واحدة صغيرة تجعل قلبي سعيداً وتدوم أطول!', en: 'Fun dream—picking just one tiny step keeps it joyful and easy to stick with!' } },
    { speaker: { ar: 'صوتي المتعجّل', en: 'My Rushed Voice' }, line: { ar: 'ماذا أكتب عن هذا الأسبوع؟', en: 'What should I remember from this week?' } },
    { speaker: { ar: 'صوتي الحكيم', en: 'My Calm Compass Voice' }, line: { ar: 'أكتب حصوة واحدة أضحكتني، وحصوة تعلّمت منها، وقيمة لطيفة أحبها.', en: 'One happy pebble, one lesson pebble, and one kind value I love.' } },
  ],
  exercises: [
    {
      id: 'ch13-treasure-map',
      illustrationKey: 'treasure_map',
      title: { ar: 'خريطة الكنز الأسبوعي', en: 'My Weekly Treasure Map' },
      duration: { ar: '5 دقائق ممتعة', en: '5 fun minutes' },
      goal: { ar: 'رؤية ٣ كنوز صغيرة من أسبوعك وبوصلة بسيطة للغد.', en: 'Spot 3 small treasures from your week and one simple compass point.' },
      steps: [
        { ar: 'ارسم نجمة لذكرى أسعدتك هذا الأسبوع.', en: 'Draw a star for one happy memory from this week.' },
        { ar: 'اكتب قيمة طيبة استخدمتها (صدق، لطف، مساعدة).', en: 'Name one kind value you lived (honesty, kindness, helping).' },
        { ar: 'اختر خطوة واحدة خفيفة فقط للأسبوع القادم.', en: 'Pick just ONE tiny joyful step for next week.' },
      ],
      writePrompt: { ar: 'كنزي الأسبوعي وخطوتي الواحدة القادمة هما...', en: 'My weekly treasure and one next step are…' },
    },
    {
      id: 'ch13-letter-month',
      illustrationKey: 'memory_pebbles',
      title: { ar: 'رسالة إلى نفسي بعد شهر', en: 'Letter to Myself Next Month' },
      duration: { ar: '4 دقائق دافئة', en: '4 warm minutes' },
      goal: { ar: 'تشجيع نفسي المستقبلية بكلمات لطيفة.', en: 'Cheer on future-me with warm encouraging words.' },
      steps: [
        { ar: 'ابدأ بـ: «مرحباً يا أنا بعد شهر!».', en: 'Start with: “Hello, next-month me!”' },
        { ar: 'اذكر شيئاً واحداً أنت فخور به الآن.', en: 'Share one thing you feel proud of right now.' },
        { ar: 'أضف أمنية لطيفة لنفسك: «أتمنى أن تستمتع بـ...».', en: 'Add one cozy wish: “I hope you enjoy…”' },
      ],
      writePrompt: { ar: 'رسالتي لنفسي بعد شهر...', en: 'My letter to next-month me…' },
    },
  ],
  tipsTitle: { ar: 'نصائح خفيفة للتأمل وبوصلة الغد', en: 'Light Tips for Reflection & Tomorrow' },
  tips: [
    { ar: 'خمس دقائق هادئة مساء الجمعة تكفي لجمع كنوز الأسبوع.', en: 'Five cozy minutes once a week gathers every bright treasure.' },
    { ar: 'اختر قيمة واحدة فقط لتنتبه إليها طوال الأسبوع.', en: 'Spotlight one cozy value each week.' },
    { ar: 'لا تضع أكثر من عادة صغيرة واحدة في نفس الوقت.', en: 'Stick to one tiny habit at a time.' },
    { ar: 'احتفظ بأمنياتك في مكان واضح كمرآة أو دفتر صغير.', en: 'Keep your tiny wish somewhere sunny you love to see.' },
  ],
  miniDialogues: [
    { situation: { ar: 'حين أشعر أنني أنسى ما تعلّمته', en: 'When I forget what I learned' }, insteadOf: { ar: 'لم أتقدّم أبداً.', en: 'I haven’t grown at all.' }, trySaying: { ar: 'سأعدّ ٣ حصوات جميلة من هذا الشهر فقط!', en: 'Let me count just 3 bright pebbles from this month!' } },
    { situation: { ar: 'حين أخاف من بداية أسبوع جديد', en: 'Before a new week starts' }, insteadOf: { ar: 'سيكون أسبوعاً متعباً.', en: 'Next week will be exhausting.' }, trySaying: { ar: 'سأبدأ بخطوة واحدة ممتعة وأترك الباقي ليومه.', en: 'I’ll start with one easy joyful step and take it day by day.' } },
  ],
  story: {
    title: { ar: 'حدوتة: الرحّالة الصغير وحصوات الذكريات', en: 'Story: The Little Traveler & Memory Pebbles' },
    body: {
      ar: 'كان الرحّالة الصغير «ماجد» يحمل كيساً قماشياً صغيراً. كلما مرّ بيومٍ تعلّم فيه درساً لطيفاً أو ضحك فيه مع صديق، يضع حصاة ناعمة لامعة في كيسه. وفي نهاية الشهر، جلس تحت شجرة وفرش حصواته على الأرض فرسمت له شكل بوصلة مضيئة تشير إلى الأشياء التي يحبها حقاً. قال مبتسماً: «لم أكن أمشي عبثاً؛ كل يوم جميل ترك لي دليلاً صغيراً نحو الغد!».',
      en: 'Little traveler Majid carried a tiny cloth pouch. Every time he learned a gentle lesson or laughed with a friend, he tucked one smooth pebble inside. At month’s end, he spread his pebbles beneath a shady tree—and together they formed a bright compass pointing toward everything he loved! He smiled wide: “Every small day left me a friendly clue for tomorrow!”',
    },
    moral: { ar: 'الرسالة اللطيفة: مراجعة ذكرياتك الطيبة ترسم لك بوصلة سهلة وواثقة للغد.', en: 'Gentle lesson: Gathering bright memories shapes a calm, hopeful compass for tomorrow.' },
  },
  motivationalThoughts: [
    { ar: 'الغد مساحة آمنة للتجربة والفرح.', en: 'Tomorrow is a safe space for trying and joy.' },
    { ar: 'خطوة واحدة جميلة للأسبوع القادم تكفي.', en: 'One joyful small step for next week is enough.' },
    { ar: 'قيمتي وذكرياتي الطيبة تنير بوصلتي دائماً.', en: 'My warm values and memories light my compass.' },
  ],
};
