import type { LikertValue } from '../types/platform.ts';
import {
  computeChildPositiveChapterScore,
  type ChildChapterBookPack,
  type ChildChapterScoreResult,
  type ChildQuestionDef,
  type ChildSubscaleDef,
} from './childChapterTypes.ts';

export const CHILD_CHAPTER12_ID = 'coping';
export const CHILD_CHAPTER12_SCHEMA_KEY = 'chapter_12';

export type ChildChapter12SubscaleId =
  | 'adaptability_change'
  | 'rebound_after_setback'
  | 'grounded_optimism_support';

export const CHILD_CHAPTER12_SUBSCALE_ORDER: ChildChapter12SubscaleId[] = [
  'adaptability_change',
  'rebound_after_setback',
  'grounded_optimism_support',
];

export const CHILD_CHAPTER12_SUBSCALES: Record<
  ChildChapter12SubscaleId,
  ChildSubscaleDef<ChildChapter12SubscaleId>
> = {
  adaptability_change: {
    id: 'adaptability_change',
    label: { ar: 'التكيّف مع التغيّر', en: 'Bending With Change' },
    description: {
      ar: 'القدرة على التعامل بهدوء عندما تتغيّر خطة اليوم أو تمطر فجأة قبل النزهة.',
      en: 'Handling surprises calmly when today’s plan changes unexpectedly.',
    },
    highNote: { ar: 'تنحني كالشجرة المرنة مع الريح دون أن تنكسر!', en: 'You bend like a flexible tree in the breeze without breaking!' },
    moderateNote: { ar: 'تتكيّف مع التغيّر غالباً، ووضع «خطة ب» صغيرة يسهّل الأمر أكثر.', en: 'You adjust well most days—a quick Plan B makes surprises even lighter.' },
    lowNote: { ar: 'المفاجآت قد تزعجنا قليلاً؛ نأخذ نفساً ونبحث عن بديل لطيف معاً.', en: 'Surprises can sting at first—one breath helps us find a cozy Plan B.' },
  },
  rebound_after_setback: {
    id: 'rebound_after_setback',
    label: { ar: 'النهوض بعد الإحباط', en: 'Bouncing Back After Falls' },
    description: {
      ar: 'الاستمرار بعد التعثّر أو الخسارة في لعبة أو درس بثقة وهدوء.',
      en: 'Getting back up calmly after a stumble, lost game, or tricky lesson.',
    },
    highNote: { ar: 'روح مثابرة ومشرقة! السقوط الصغير لا يوقف طريقك الجميل.', en: 'A bright resilient spirit! A small stumble never ends your journey.' },
    moderateNote: { ar: 'تحزن لحظة ثم تعود للمحاولة — وهذه خطوة شجاعة جداً.', en: 'A brief sad moment before trying again is pure courage.' },
    lowNote: { ar: 'السقوط في اللعبة ليس نهاية الطريق؛ استرح دقيقة ثم حاول بخطوة ثانية.', en: 'Falling in a game is not the end—rest one minute and try step two.' },
  },
  grounded_optimism_support: {
    id: 'grounded_optimism_support',
    label: { ar: 'التفاؤل الواقعي وطلب العون', en: 'Hopeful Steps & Asking Help' },
    description: {
      ar: 'الإيمان بأن الغيوم تمضي مع طلب مساعدة شخص دافئ عند الصعوبة.',
      en: 'Trusting rainy days pass while reaching out to caring helpers when needed.',
    },
    highNote: { ar: 'أمل ذكي وهادئ! ترى الشمس خلف المطر وتستعين بمن يحبك.', en: 'Smart gentle hope—you spot sunshine after rain and welcome helpers.' },
    moderateNote: { ar: 'تطلب العون أحياناً وتتذكّر أن الغيوم تعبر؛ كل محاولة تقوّيك.', en: 'You ask for help sometimes and remember clouds pass.' },
    lowNote: { ar: 'لست وحدك تحت المطر أبداً؛ المظلة الدافئة تبدأ بكلمة «ساعدني».', en: 'You never stand in rain alone—an umbrella opens when you ask for help.' },
  },
};

export const CHILD_CHAPTER12_QUESTIONS: ChildQuestionDef<ChildChapter12SubscaleId>[] = [
  {
    id: 'C4-01',
    subscaleId: 'adaptability_change',
    reverse: false,
    text: { ar: 'عندما تتغيّر خطتي فجأة، أستطيع أن أفكّر في فكرة بديلة ممتعة بعد أن أهدأ.', en: 'When my plan changes suddenly, I can think of a fun Plan B once I cool down.' },
    situationTag: { ar: 'تغيّر الخطة', en: 'Plan Changes' },
    eduComment: {
      high: { ar: 'مرونة رائعة! الخطة ب تحفظ فرحتك في الأيام المفاجئة.', en: 'Awesome flexibility! Plan B keeps joy blooming on surprise days.' },
      moderate: { ar: 'خطوة جميلة؛ اكتب بديلين مريحين لتختار منهما بسرعة.', en: 'Smart step—keep two cozy backups ready to pick fast.' },
      low: { ar: 'خذ نفساً صغيراً أولاً ثم اسأل: «ما الشيء اللطيف الذي يمكنني فعله الآن؟».', en: 'Start with one breath, then ask: “What cozy option works now?”' },
      skipped: { ar: 'تمرين «خطة المحاولة الثانية» سيجعل هذا سهلاً.', en: 'Our Second-Try Plan exercise makes surprises easy.' },
    },
  },
  {
    id: 'C4-02',
    subscaleId: 'rebound_after_setback',
    reverse: true,
    text: { ar: 'إذا تعثّرتُ أو خسرت في لعبة، أشعر أنني لا أريد المحاولة مرّة أخرى أبداً.', en: 'If I stumble or lose a game, I feel like never trying again.' },
    situationTag: { ar: 'بعد الخسارة', en: 'After a Loss' },
    eduComment: {
      high: { ar: 'قوة نهوض جميلة! كل محاولة جديدة تعطيك مهارة أقوى.', en: 'Wonderful bounce-back! Every new try grows your skill.' },
      moderate: { ar: 'استراحة قصيرة لعشر دقائق تكفي لإعادة الحماس.', en: 'A ten-minute breather often brings back fresh excitement.' },
      low: { ar: 'السقوط جزء من اللعب والتعلّم؛ المحاولة الثانية تكون دائماً أذكى!', en: 'Stumbles are part of playing—try number two is always smarter!' },
      skipped: { ar: 'لا بأس أن تحتاج وقتاً للراحة قبل العودة.', en: 'Taking a short breather before retrying is always okay.' },
    },
  },
  {
    id: 'C4-03',
    subscaleId: 'grounded_optimism_support',
    reverse: false,
    text: { ar: 'عندما تصبح المهمة صعبة، أطلب من أهلي أو معلمتي فكرة أو مساعدة بسيطة.', en: 'When a task feels hard, I ask a parent or teacher for a small hint or help.' },
    situationTag: { ar: 'طلب العون', en: 'Asking for Hints' },
    eduComment: {
      high: { ar: 'شجاعة حكيمة! الفريق الدافئ يجعل الصعاب أصغر.', en: 'Wise courage! A warm team shrinks hard steps.' },
      moderate: { ar: 'جرّب أن تقول: «ممكن تعطيني تلميحاً لأول خطوة فقط؟».', en: 'Try asking: “Could you give me a clue for step one?”' },
      low: { ar: 'طلب المساعدة ليس ضعفاً أبداً؛ بل هو المفتاح الذكي لتكمّل طريقك.', en: 'Asking for help is never weak—it is the smart key forward.' },
      skipped: { ar: 'تذكّر أن الكبار الموثوقين يحبّون مساعدتك.', en: 'Trusted grown-ups are always glad to help.' },
    },
  },
  {
    id: 'C4-04',
    subscaleId: 'adaptability_change',
    reverse: true,
    text: { ar: 'أتضايق لوقت طويل جداً عندما لا تسير الأمور بالضبط كما تخيّلتها.', en: 'I stay upset for a very long time when things do not go exactly how I pictured.' },
    situationTag: { ar: 'مرونة التوقّعات', en: 'Flexible Expectations' },
    eduComment: {
      high: { ar: 'مرونة هادئة تحفظ سعادتك حتى لو تغيّرت التفاصيل.', en: 'Calm flexibility keeps your smile steady through surprises.' },
      moderate: { ar: 'لا بأس ببضع دقائق من الزعل، ثم نعود لنبحث عمّا يمكننا تغييره.', en: 'A few upset minutes are fine—then let’s check what we can do next.' },
      low: { ar: 'انحنِ قليلاً مثل الشجرة مع الريح؛ العاصفة تمضي وتعود الشمس!', en: 'Bend softly like a tree in wind—storms pass and sun returns!' },
      skipped: { ar: 'التدرّب على الخطة ب يخفّف التوتر مع الوقت.', en: 'Practicing Plan B softens surprise stress over time.' },
    },
  },
  {
    id: 'C4-05',
    subscaleId: 'rebound_after_setback',
    reverse: false,
    text: { ar: 'بعد يوم صعب، أستطيع أن أنام وأبدأ في الصباح بصفحة جديدة ولطيفة.', en: 'After a tough day, I can rest and wake up ready for a fresh kind start.' },
    situationTag: { ar: 'بداية جديدة', en: 'Fresh Morning' },
    eduComment: {
      high: { ar: 'قدرة مدهشة على التجدّد! كل صباح هدية بيضاء جديدة.', en: 'Lovely renewal! Every morning hands you a fresh clean page.' },
      moderate: { ar: 'تذكّر قبل النوم: «غداً فرصة جديدة وأخفّ».', en: 'Whisper at bedtime: “Tomorrow is a fresh, lighter page.”' },
      low: { ar: 'حتى المطر الغزير ينتهي وتشرق الشمس؛ امنح قلبك راحة ليعود قوياً.', en: 'Even heavy rain ends with sunshine—let your heart rest.' },
      skipped: { ar: 'النوم الهادئ يعيد للطاقة والأمل لونهما.', en: 'Good rest brings energy and hope right back.' },
    },
  },
  {
    id: 'C4-06',
    subscaleId: 'grounded_optimism_support',
    reverse: true,
    text: { ar: 'أظن أن المشكلة الصغيرة ستظلّ دائماً ولن تتحسّن أبداً.', en: 'I feel like a small problem will last forever and never get better.' },
    situationTag: { ar: 'قوّة الأمل', en: 'Remembering It Passes' },
    eduComment: {
      high: { ar: 'أمل واقعي جميل! تعرف أن الأوقات الصعبة ضيوف عابرون.', en: 'Wise realistic hope! Hard moments are passing clouds.' },
      moderate: { ar: 'تذكّر موقفاً صعباً مرّ من قبل وتحسّن — هذا يثبت أنك قادر.', en: 'Remember one past hard moment that got better—proof you can handle this!' },
      low: { ar: 'لا تمطر السماء للأبد؛ ومع مساعدة بسيطة تبدأ الغيوم بالابتعاد.', en: 'Rain never lasts forever—with small help the clouds clear.' },
      skipped: { ar: 'الشتلة الصغيرة تنمو دائماً بعد المطر.', en: 'Little sprouts always grow brighter after rain.' },
    },
  },
  {
    id: 'C4-07',
    subscaleId: 'adaptability_change',
    reverse: false,
    text: { ar: 'أستطيع تقبّل تغيير بسيط في الروتين إذا أخبرني أحد به بهدوء.', en: 'I can accept a small routine change when someone explains it kindly.' },
    situationTag: { ar: 'التوضيح الهادئ', en: 'Kind Heads-Up' },
    eduComment: {
      high: { ar: 'ممتاز! التعاون مع التغيير الهادئ يسهّل يوم الأسرة والصف.', en: 'Awesome! Handling calm updates keeps days smooth.' },
      moderate: { ar: 'اطلب بلطف: «ما الخطوة القادمة الآن؟» لتطمئن.', en: 'Ask gently: “What happens next?” so your brain feels ready.' },
      low: { ar: 'معرفة الخطة الجديدة تقلّل القلق وتعيد الأمان بسرعة.', en: 'Knowing the new step shrinks worry quickly.' },
      skipped: { ar: 'يمكنك سؤال الكبار بلطف عند أي تغيير مفاجئ.', en: 'Feel free to ask a grown-up what comes next.' },
    },
  },
  {
    id: 'C4-08',
    subscaleId: 'rebound_after_setback',
    reverse: false,
    text: { ar: 'أعرف أن المحاولة الثانية غالباً أسهل من المحاولة الأولى.', en: 'I know try number two is usually easier than try number one.' },
    situationTag: { ar: 'المحاولة الثانية', en: 'Second Try' },
    eduComment: {
      high: { ar: 'خبرة ذكية! عقلك يحتفظ بما تعلّمته في أول مرة.', en: 'Smart mindset! Your brain keeps every clue from try one.' },
      moderate: { ar: 'أضف تعديلاً صغيراً واحداً في المرة الثانية وشاهد الفرق!', en: 'Tweak one tiny step on try two and watch it click!' },
      low: { ar: 'الشتلة تعود للنمو كلما أشرقت الشمس بعد العاصفة.', en: 'Sprouts grow stronger each time sunshine follows rain.' },
      skipped: { ar: 'تمرين المحاولة الثانية يجهّزك بلطف.', en: 'Our Second-Try Plan makes retries playful.' },
    },
  },
  {
    id: 'C4-09',
    subscaleId: 'grounded_optimism_support',
    reverse: true,
    text: { ar: 'عندما أواجه صعوبة في المدرسة أو اللعب، أخفيها ولا أخبر أحداً.', en: 'When I face trouble at school or play, I hide it and tell no one.' },
    situationTag: { ar: 'عدم الاختباء وحدي', en: 'Not Hiding Alone' },
    eduComment: {
      high: { ar: 'رائع! مشاركة الصعوبة تجعل الحل أقرب وأسرع.', en: 'Great! Sharing a problem brings solutions much closer.' },
      moderate: { ar: 'اختر شخصاً واحداً موثوقاً تخبره بأمر واحد صغير فقط.', en: 'Pick one safe person to share just one small piece with.' },
      low: { ar: 'لا تحمل الغيمة وحدك؛ الحديث يفتح باباً للمساعدة والأمل.', en: 'Never hold a raincloud alone—talking opens warm help.' },
      skipped: { ar: 'أمانك وفرحك يستحقّان أن يُشارَكا.', en: 'Your safety and comfort deserve caring listeners.' },
    },
  },
  {
    id: 'C4-10',
    subscaleId: 'grounded_optimism_support',
    reverse: false,
    text: { ar: 'أثق أنني أستطيع التعلّم من المطر والعودة للنمو من جديد.', en: 'I trust I can grow stronger after rainy days, just like a little sprout.' },
    situationTag: { ar: 'ثقة النمو', en: 'Growing Trust' },
    eduComment: {
      high: { ar: 'يا لها من قوة هادئة ومضيئة!', en: 'What calm, shining inner strength!' },
      moderate: { ar: 'ذكّر نفسك دائماً بما تجاوزته بنجاح من قبل.', en: 'Remind yourself of one rainy day you already came through.' },
      low: { ar: 'حتى في الأيام الرمادية، جذورك تتقوّى بهدوء تحت التراب.', en: 'Even on grey days, your roots grow steadily stronger.' },
      skipped: { ar: 'ستحب حدوتة الشتلة الصغيرة في نهاية الفصل.', en: 'You will love the little sprout story at the end.' },
    },
  },
];

export function computeChildChapter12Score(
  answers: Record<string, LikertValue>,
): ChildChapterScoreResult<ChildChapter12SubscaleId> {
  return computeChildPositiveChapterScore({
    chapterId: CHILD_CHAPTER12_ID,
    schemaKey: CHILD_CHAPTER12_SCHEMA_KEY,
    subscales: CHILD_CHAPTER12_SUBSCALES,
    subscaleOrder: CHILD_CHAPTER12_SUBSCALE_ORDER,
    questions: CHILD_CHAPTER12_QUESTIONS,
    answers,
    evaluation: {
      high: {
        headline: { ar: 'شجرة مرنة وشتلة قوية تنمو بعد المطر!', en: 'A Flexible Tree & Strong Sprout After Rain!' },
        body: { ar: 'تتكيّف بلطف مع المفاجآت، وتنهض بثقة بعد التعثّر، وتستعين بمن يحبك بأمل واقعي.', en: 'You bend calmly with surprises, bounce back after stumbles, and welcome caring helpers.' },
      },
      moderate: {
        headline: { ar: 'مرونة جميلة تكبر مع كل محاولة ثانية', en: 'Growing Resilience With Every Second Try' },
        body: { ar: 'تتعامل جيداً مع كثير من التغيّرات، ومع «خطة المحاولة الثانية» يصبح النهوض أسرع وألطف.', en: 'You handle many changes well—our Second-Try Plan makes bouncing back even smoother.' },
      },
      low: {
        headline: { ar: 'السقوط ليس النهاية... بل خطوة نحو النمو', en: 'A Fall Is Never the End… Just a Step Toward Growing' },
        body: { ar: 'التعثّر يضايق كل طفل! هذا الفصل يعلّمك أن تنحني مع الريح بلطف وتطلب مظلة العون.', en: 'Stumbles bum every kid out! Here we practice bending gently and opening an umbrella of help.' },
      },
      unanswered: {
        headline: { ar: 'خطة المحاولة الثانية بانتظارك', en: 'Your Second-Try Plan Is Ready' },
        body: { ar: 'أجب عن الأسئلة البسيطة متى شئت لنتعلّم كيف ننمو بعد المطر.', en: 'Answer the short questions whenever ready to grow after rainy days.' },
      },
    },
  });
}

export const CHILD_CHAPTER12_BOOK: ChildChapterBookPack = {
  chapterNumber: 12,
  chapterId: CHILD_CHAPTER12_ID,
  schemaKey: CHILD_CHAPTER12_SCHEMA_KEY,
  badge: { ar: 'الفصل 12 · نسخة الأطفال', en: 'Chapter 12 · Child Edition' },
  title: { ar: 'المرونة والنهوض بعد التعثّر', en: 'Bending With Change & Growing After Rain' },
  subtitle: { ar: 'التكيّف مع تغيّر الخطط، الاستمرار بعد السقوط، وطلب العون بأمل', en: 'Adjusting to plan changes, trying again after falls, and asking for help' },
  heroIllustration: 'rain_sprout',
  exerciseIllustration: 'bend_tree',
  openingThought: { ar: 'الشجرة التي تنحني قليلاً مع الريح لا تنكسر أبداً، والمطر يسقي الشتلة لتزهر.', en: 'A tree that bends softly in the wind stays strong—and rain helps little sprouts bloom.' },
  openingLetter: (name) => ({
    ar: `يا بطلي المرن ${name}، السقوط في لعبة أو درس أو تغيّر الخطة فجأة ليس نهاية الطريق أبداً! حتى أقوى الأشجار تنحني مع الريح ثم تقف من جديد، والمهم هو أن نرتاح قليلاً ونخطّط لمحاولة ثانية لطيفة.`,
    en: `Dear resilient friend ${name}, falling in a game or lesson—or a plan changing unexpectedly—is never the end of the road! Even the strongest trees bend softly with wind and rise again. Rest a tiny moment, then take one calm second try.`,
  }),
  dialogueTitle: { ar: 'ماذا أفعل عندما تتغيّر خطتي أو أفشل في محاولتي الأولى؟', en: 'What Can I Do When My Plan Changes or Try One Fails?' },
  guidanceTalk: {
    ar: 'عندما لا تسير الخطة أ كما أردت، ننتقل إلى الخطة ب بثلاث خطوات سهلة: نتوقف لثلاث أنفاس، نقبل أننا محبطون قليلاً، ثم نختار خطوة صغيرة ثانية أو نطلب فكرة من أهلنا أو معلمتنا.',
    en: 'When Plan A goes sideways, shift to Plan B in three easy steps: pause for 3 breaths, allow a tiny disappointed sigh, then pick one small second step—or ask a parent or teacher for a clue.',
  },
  companionLetter: (name) => ({
    ar: `يا ${name}، الأوقات الصعبة مثل السحب الممطرة — تأتي ثم تمضي لتترك الحديقة أنظف وأكثر اخضراراً.`,
    en: `${name}, hard days work just like rainclouds—they visit for a bit, then clear away leaving the garden greener.`,
  }),
  gentleDialogue: [
    { speaker: { ar: 'صوتي المحبط', en: 'My Disappointed Voice' }, line: { ar: 'خسرتُ وألغيت النزهة بسبب المطر... يومي ضاع.', en: 'I lost and rain canceled our picnic… my whole day is ruined.' } },
    { speaker: { ar: 'صوتي المرن', en: 'My Flexible Voice' }, line: { ar: 'حزين قليلاً وهذا طبيعي! لكنني أستطيع صنع نزهة بيتية جميلة الآن وألعب مجدداً غداً.', en: 'Feeling bummed is okay! Let’s build an indoor picnic blanket fort and try again tomorrow.' } },
    { speaker: { ar: 'صوتي المحبط', en: 'My Disappointed Voice' }, line: { ar: 'ماذا لو تعثّرتُ مرة أخرى؟', en: 'What if I stumble again?' } },
    { speaker: { ar: 'صوتي المرن', en: 'My Flexible Voice' }, line: { ar: 'سأطلب تلميحاً صغيراً وأنهض ببطء؛ المحاولة الثانية دائماً أذكى!', en: 'I’ll ask for a tiny hint and hop back up—try two is always smarter!' } },
  ],
  exercises: [
    {
      id: 'ch12-bend-tree',
      illustrationKey: 'bend_tree',
      title: { ar: 'شجرة تنحني مع الريح ولا تنكسر', en: 'The Tree That Bends With Wind' },
      duration: { ar: '3 دقائق حركية', en: '3 playful minutes' },
      goal: { ar: 'إحساس الجسم بالمرونة والهدوء عند المفاجآت.', en: 'Feel calm physical flexibility during surprises.' },
      steps: [
        { ar: 'قف مستقيماً وتخيّل قدميك جذوراً ثابتة بالأرض.', en: 'Stand tall and imagine your feet are steady roots.' },
        { ar: 'تخيّل ريحاً خفيفة وتميل بذراعيك بلطف يميناً ويساراً.', en: 'Sway your arms gently side to side like branches in breeze.' },
        { ar: 'عد للوسط وقل: «أتغيّر بهدوء، وأبقى قوياً وآمنًا».', en: 'Stand tall again and say: “I bend calmly, and I stay safe.”' },
      ],
      writePrompt: { ar: 'جذوري الثابتة (من يحبني ويحميني) هي...', en: 'My steady roots (people who keep me safe) are…' },
    },
    {
      id: 'ch12-second-try',
      illustrationKey: 'rain_sprout',
      title: { ar: 'خطة المحاولة الثانية', en: 'My Second-Try Plan' },
      duration: { ar: '4 دقائق سهلة', en: '4 easy minutes' },
      goal: { ar: 'تحويل الإحباط إلى خطوة صغيرة واقعية.', en: 'Turn disappointment into one small doable step.' },
      steps: [
        { ar: 'اكتب شيئاً صغيراً لم ينجح من أول مرة.', en: 'Write one tiny thing that did not work on try one.' },
        { ar: 'اكتب فكرة واحدة ستغيّرها قليلاً في المرة الثانية.', en: 'Name one tiny tweak to try next time.' },
        { ar: 'اكتب اسم شخص واحد يمكن أن يمدّ لك يد المساعدة.', en: 'Write one caring helper you can ask for a hint.' },
      ],
      writePrompt: { ar: 'محاولتي الثانية اللطيفة ستكون...', en: 'My gentle second try will be…' },
    },
  ],
  tipsTitle: { ar: 'نصائح للنمو بعد المطر', en: 'Tips for Growing After Rain' },
  tips: [
    { ar: 'خذ نفسين عميقين قبل أن تقول «لا أستطيع».', en: 'Take two slow breaths before saying “I can’t.”' },
    { ar: 'احتفظ دائماً بخطة ب بسيطة للأيام المفاجئة.', en: 'Keep one simple Plan B ready for surprise days.' },
    { ar: 'طلب العون شجاعة وتعاون لا ضعف.', en: 'Asking for help is smart teamwork, never weakness.' },
    { ar: 'تذكّر: المطر ينتهي، وتعود الشمس للظهور دائماً.', en: 'Rain always ends and sunshine always comes back.' },
  ],
  miniDialogues: [
    { situation: { ar: 'عندما يُلغى مشوار أحبه', en: 'When a fun outing gets canceled' }, insteadOf: { ar: 'أبكي طوال اليوم ولا أسمع أحداً.', en: 'Stay upset all day.' }, trySaying: { ar: 'محبط الآن... هل نختار لعبة ممتعة بديلة في البيت؟', en: 'I’m disappointed… can we pick a cozy home backup game?' } },
    { situation: { ar: 'عندما يصعب عليّ الواجب', en: 'When homework feels tough' }, insteadOf: { ar: 'أغلق الدفتر وأتركه.', en: 'Shut the notebook and quit.' }, trySaying: { ar: 'ممكن نبدأ بأول سؤال معاً؟', en: 'Could we start just the first question together?' } },
  ],
  story: {
    title: { ar: 'حدوتة: الشتلة الصغيرة والمطر اللطيف', en: 'Story: The Little Sprout & the Rain' },
    body: {
      ar: 'نبتت شتلة خضراء صغيرة في حديقة مشمسة. ذات يوم، تجمّعت السحب وسقط المطر فثقل على أوراقها وانحنت نحو التراب! خافت الشتلة وقالت: «انكسرتُ!». همست لها دودة الأرض الحكيمة: «أنتِ لم تنكسري؛ أنتِ تنحنين فقط لتحتمي! اشربي من قطرات المطر بهدوء». وفي الصباح، أشرقت شمس دافئة، فرفعت الشتلة أوراقها أعلى من قبل وفتّحت أول برعم جميل.',
      en: 'A tiny green sprout popped up in a sunny garden. Suddenly dark clouds brought heavy rain that bent her leaves low to the soil! Scared, she whispered, “I broke!” A wise earthworm murmured, “You didn’t break—you just bent safely to rest! Drink up the rain.” Next morning warm sunlight kissed the garden, and the sprout stood taller than before, opening her very first bright bud.',
    },
    moral: { ar: 'الرسالة اللطيفة: الانحناء قليلاً أمام الصعوبة يحميك، والمطر يصنع نموّاً أقوى غداً.', en: 'Gentle lesson: Bending gently protects you, and rainy days help you grow stronger tomorrow.' },
  },
  motivationalThoughts: [
    { ar: 'السقوط الصغير لا ينهي طريقي أبداً.', en: 'A small fall never ends my journey.' },
    { ar: 'أنحني بهدوء مع الريح ثم أقف من جديد.', en: 'I bend calmly with the wind and rise again.' },
    { ar: 'بعد كل غيمة ممطرة، شمس دافئة تنتظرني.', en: 'After every raincloud, warm sunshine waits for me.' },
  ],
};
