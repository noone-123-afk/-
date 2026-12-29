import type { LikertValue } from '../types/platform.ts';
import {
  computeChildPositiveChapterScore,
  type ChildChapterBookPack,
  type ChildChapterScoreResult,
  type ChildQuestionDef,
  type ChildSubscaleDef,
} from './childChapterTypes.ts';

export const CHILD_CHAPTER14_ID = 'ext-ds';
export const CHILD_CHAPTER14_SCHEMA_KEY = 'chapter_14';

export type ChildChapter14SubscaleId =
  | 'self_integration'
  | 'support_network_trust'
  | 'kindness_boundary_commitment';

export const CHILD_CHAPTER14_SUBSCALE_ORDER: ChildChapter14SubscaleId[] = [
  'self_integration',
  'support_network_trust',
  'kindness_boundary_commitment',
];

export const CHILD_CHAPTER14_SUBSCALES: Record<
  ChildChapter14SubscaleId,
  ChildSubscaleDef<ChildChapter14SubscaleId>
> = {
  self_integration: {
    id: 'self_integration',
    label: { ar: 'التكامل والوضوح الذاتي', en: 'Knowing Myself Whole' },
    description: {
      ar: 'الشعور بالوضوح والفخر بعد الرحلة وتجميع أدوات الهدوء والمشاعر معاً.',
      en: 'Feeling clear and proud after the journey, carrying all your gentle tools together.',
    },
    highNote: { ar: 'صارت خريطتك في قلبك وجيبك! تعرف نفسك ومشاعرك بوضوح دافئ.', en: 'Your map now lives right in your heart—you know yourself with warm clarity!' },
    moderateNote: { ar: 'جمعت كثيراً من المفاتيح الجميلة، ومع التكرار اللطيف تصبح أسهل يوماً بعد يوم.', en: 'You gathered so many helpful keys—daily practice makes them feel effortless.' },
    lowNote: { ar: 'لا بأس بالتدرّج الهادئ؛ اختر مفتاحاً واحداً فقط لتحمله معك هذا الأسبوع.', en: 'No rush at all—pick just one cozy tool to carry in your pocket this week.' },
  },
  support_network_trust: {
    id: 'support_network_trust',
    label: { ar: 'الثقة في شبكة الأمان', en: 'Trusting My Safety Team' },
    description: {
      ar: 'معرفة الأشخاص الكبار الموثوقين والقدرة على طلب المساعدة بثقة عند الحاجة.',
      en: 'Knowing your trusted grown-ups and asking for help confidently whenever needed.',
    },
    highNote: { ar: 'تثق بشبكة الأمان من حولك وتعرف أنك لست وحدك أبداً!', en: 'You trust your safety team and know you are never alone!' },
    moderateNote: { ar: 'لديك أشخاص آمنون حولك؛ احتفظ بأسمائهم في «ميثاق الأمان الصغير».', en: 'Keep your safe helpers’ names close inside your little safety pact.' },
    lowNote: { ar: 'اكتب اليوم اسم شخصين دافئين يمكنك اللجوء إليهما متى احتجت.', en: 'Write two warm names today that you can always turn to when needed.' },
  },
  kindness_boundary_commitment: {
    id: 'kindness_boundary_commitment',
    label: { ar: 'الالتزام بميثاق اللطف والحدود', en: 'Kindness & Boundary Pact' },
    description: {
      ar: 'مواصلة عادات اللطف مع النفس والآخرين، وحفظ الحدود الآمنة في كل مكان.',
      en: 'Carrying daily habits of kindness toward yourself and others alongside safe limits.',
    },
    highNote: { ar: 'بطل حقيقي للّطف والأمان! تحترم نفسك وتحترم الآخرين كل يوم.', en: 'A true hero of kindness and safety—honoring yourself and others every day!' },
    moderateNote: { ar: 'عاداتك الجميلة تنمو؛ بطاقة العودة إلى الهدوء ستكون رفيقك الدائم.', en: 'Lovely habits growing strong—your Calm Return Card stays right beside you.' },
    lowNote: { ar: 'ابدأ بعهد بسيط واحد: «ألطف بنفسي وبغيري، وأقول لا بلطف عند الضيق».', en: 'Start with one simple promise: “Be kind, stay safe, ask for help.”' },
  },
};

export const CHILD_CHAPTER14_QUESTIONS: ChildQuestionDef<ChildChapter14SubscaleId>[] = [
  {
    id: 'DS-1',
    subscaleId: 'self_integration',
    reverse: false,
    text: { ar: 'أشعر بعد هذه الرحلة أنني أعرف مشاعري وأشيائي المفضّلة بشكل أوضح.', en: 'After this journey, I understand my feelings and favorite things more clearly.' },
    situationTag: { ar: 'الوضوح الذاتي', en: 'Clear Self-Map' },
    eduComment: {
      high: { ar: 'يا له من إنجاز مبهج! أنت تحمل خريطة جميلة لقلبك الآن.', en: 'What a joyful milestone! You carry a bright map of your heart.' },
      moderate: { ar: 'كل يوم تكتشف تفصيلاً جديداً جميلاً في نفسك.', en: 'Every single day shows another sweet detail about you.' },
      low: { ar: 'معرفة الذات رحلة طويلة ممتعة — يكفي أنك بدأت اليوم!', en: 'Knowing yourself is a happy adventure—starting today is huge!' },
      skipped: { ar: 'عد لأي فصل أحببته متى شئت.', en: 'Revisit any favorite chapter whenever you like.' },
    },
  },
  {
    id: 'DS-2',
    subscaleId: 'kindness_boundary_commitment',
    reverse: true,
    text: { ar: 'أشعر أنني يجب أن أكون مثالياً دائماً كي يحبّني الناس ويحترموني.', en: 'I feel I must be perfect all the time for people to love and respect me.' },
    situationTag: { ar: 'تقبّل إنسانيتي', en: 'No Need for Perfection' },
    eduComment: {
      high: { ar: 'حكمة دافئة! أنت محبوب كما أنت بكل خطواتك غير المثالية.', en: 'Warm wisdom! You are loved completely—imperfect tries and all.' },
      moderate: { ar: 'الكمال خيال، واللطف مع نفسك أجمل بكثير.', en: 'Perfection is a myth; gentle kindness with yourself is way better.' },
      low: { ar: 'تذكّر دائماً: أنت محبوب ورائع دون أن تكون كاملاً أبداً!', en: 'Always remember: you are deeply loved without ever needing perfection!' },
      skipped: { ar: 'الأخطاء الصغيرة جزء طبيعي من التعلّم.', en: 'Small slips are always part of growing.' },
    },
  },
  {
    id: 'DS-3',
    subscaleId: 'support_network_trust',
    reverse: false,
    text: { ar: 'أعرف اسم شخصين كبيرين أثق بهما وأستطيع إخبارهما إذا شعرت بالخوف أو الضيق.', en: 'I know two trusted grown-ups I can tell if I ever feel scared or upset.' },
    situationTag: { ar: 'شبكة الأمان', en: 'My Safety Team' },
    eduComment: {
      high: { ar: 'رائع! شبكة الأمان تحيط بك كجدار دافئ ومطمئن.', en: 'Wonderful! Your safety team wraps around you warmly.' },
      moderate: { ar: 'فكّر في شخص إضافي في المدرسة أو الأسرة ليكون ضمن فريقك.', en: 'Think of one more safe adult at home or school for your team.' },
      low: { ar: 'اختر اليوم مع أهلك اسمَي شخصين موثوقين واحتفظ بهما في قلبك.', en: 'Pick two trusted grown-up names today and keep them close.' },
      skipped: { ar: 'سنكتب أسماء فريق الأمان داخل «ميثاق الأمان الصغير».', en: 'Write your safety team inside your Little Safety Pact.' },
    },
  },
  {
    id: 'DS-4',
    subscaleId: 'kindness_boundary_commitment',
    reverse: false,
    text: { ar: 'أستطيع استخدام أداة هدوء واحدة (مثل التنفّس أو الاستراحة) عندما أتوتر.', en: 'I can use one calm-down tool (like breathing or a break) when I feel tense.' },
    situationTag: { ar: 'حقيبة الهدوء', en: 'Calm Pocket Tool' },
    eduComment: {
      high: { ar: 'ممتاز! أداتك المفضّلة أصبحت في جيبك دائماً.', en: 'Bravo! Your favorite calm tool rides right in your pocket!' },
      moderate: { ar: 'اختيار أداة واحدة مفضّلة يسهّل تذكّرها وقت الضيق.', en: 'Choosing one favorite tool makes it fast to grab when upset.' },
      low: { ar: 'تذكّر فقط تنفّس البالون البسيط: 1–2–3 شهيق، 1–2–3–4 زفير.', en: 'Just remember gentle Balloon Breathing: 1–2–3 in, 1–2–3–4 out.' },
      skipped: { ar: 'بطاقة العودة إلى الهدوء ستبقى معك دائماً.', en: 'Your Calm Return Card stays right in your pocket.' },
    },
  },
  {
    id: 'DS-5',
    subscaleId: 'support_network_trust',
    reverse: true,
    text: { ar: 'أشعر بالخجل من طلب المساعدة وأفضّل أن أبقى وحدي حتى لو كان الموقف مخيفاً.', en: 'I feel too shy to ask for help and stay alone even when something feels scary.' },
    situationTag: { ar: 'شجاعة طلب العون', en: 'Brave Help-Seeking' },
    eduComment: {
      high: { ar: 'قوة وثقة رائعة! لا شيء يخيفك وأنت تستعين بفريقك الآمن.', en: 'Strong, brave trust! Reaching out keeps you safe.' },
      moderate: { ar: 'يمكنك البدء بإشارة صغيرة أو ورقة مكتوب عليها: «أحتاج أن نحكي».', en: 'Even handing a tiny note—“can we talk?”—counts as brave.' },
      low: { ar: 'طلب المساعدة هو أكبر علامة شجاعة وحكمة؛ فريقك بانتظارك دائماً.', en: 'Asking for help is pure bravery—your safe helpers want to listen.' },
      skipped: { ar: 'تستحق المساعدة والأمان في كل وقت.', en: 'You always deserve listening ears and safety.' },
    },
  },
  {
    id: 'DS-6',
    subscaleId: 'self_integration',
    reverse: true,
    text: { ar: 'أتوقّع أن تحدث أشياء سيئة دائماً وأنسى كل ما تعلّمته عن الأمان.', en: 'I expect bad things to always happen and forget what I learned about safety.' },
    situationTag: { ar: 'الاطمئنان بعد الرحلة', en: 'Steady Calm' },
    eduComment: {
      high: { ar: 'هدوء مطمئن! تتذكّر أدواتك الآمنة وتستقبل الأيام بثقة.', en: 'Steady peace! You remember your tools and welcome each day.' },
      moderate: { ar: 'عند القلق، عد لثلاثة أنفاس وافتح خريطتك المطوية في قلبك.', en: 'When worry peeks in, pause and unfold your calm pocket map.' },
      low: { ar: 'لست مضطراً لتوقّع الأسوأ؛ العالم يحمل لك لحظات دافئة وأشخاصاً يحمونك.', en: 'Warm helpers and cozy moments surround you—let your heart rest.' },
      skipped: { ar: 'قراءة الخواطر الختامية تبعث الدفء والسكينة.', en: 'The closing thoughts offer gentle calm anytime.' },
    },
  },
  {
    id: 'DS-7',
    subscaleId: 'kindness_boundary_commitment',
    reverse: false,
    text: { ar: 'ألتزم بمعاملة الآخرين بلطف واحترام، وأن أحفظ حدود راحتي وأقول «لا» بأدب عند الحاجة.', en: 'I promise to treat others kindly and politely say “no” whenever I need safe space.' },
    situationTag: { ar: 'ميثاق اللطف والحدود', en: 'Kindness Pact' },
    eduComment: {
      high: { ar: 'وسام شرف حقيقي! أنت بطل اللطف والحدود الآمنة.', en: 'A golden badge! You are a hero of kindness and safe limits.' },
      moderate: { ar: 'كل يوم تجدّد فيه هذا العهد الصغير تكبر ثقتك.', en: 'Every day you live this promise, your confidence shines.' },
      low: { ar: 'تذكّر: «ألطف بغيري، وأحترم راحتي، وأطلب العون إذا تضايقت».', en: 'Remember: “Be kind, protect my comfort, ask safe help.”' },
      skipped: { ar: 'ميثاق الأمان الصغير يلخّص ذلك بسهولة.', en: 'Your Little Safety Pact keeps this easy to remember.' },
    },
  },
  {
    id: 'DS-8',
    subscaleId: 'self_integration',
    reverse: false,
    text: { ar: 'أفخر برحلتي وبكل الأشياء الجديدة التي فهمتها عن نفسي.', en: 'I feel proud of my journey and all the new things I learned about myself.' },
    situationTag: { ar: 'فرح الإتمام', en: 'Proud Graduation' },
    eduComment: {
      high: { ar: 'هنيئاً لك يا بطل! أتممت رحلةً رائعة نحو فهم ذاتك.', en: 'Hooray, champion! What a wonderful journey toward knowing yourself.' },
      moderate: { ar: 'كل صفحة قرأتها أضافت لبنة جميلة في شخصيتك.', en: 'Every page added a lovely bright stone to your path.' },
      low: { ar: 'أنت تستحق احتفالاً صغيراً لطيفاً اليوم لإتمام هذه الرحلة!', en: 'You deserve a cozy celebration for completing this journey!' },
      skipped: { ar: 'فخرنا بك كبير في كل خطوة!', en: 'We are proud of every tiny step you took!' },
    },
  },
  {
    id: 'DS-9',
    subscaleId: 'support_network_trust',
    reverse: false,
    text: { ar: 'أستطيع أن أشارك أهلي أو معلمتي فكرةً أعجبتني من هذا الكتاب.', en: 'I can share one favorite idea from this book with my family or teacher.' },
    situationTag: { ar: 'مشاركة النور', en: 'Sharing My Light' },
    eduComment: {
      high: { ar: 'مشاركة الفكرة تضاعف فرحتها وتقوّي صلتك بمن تحب!', en: 'Sharing an idea doubles its joy and warms every heart!' },
      moderate: { ar: 'اختر قصة واحدة أو تمريناً واحداً تحكي عنه الليلة.', en: 'Pick one favorite story or exercise to share tonight.' },
      low: { ar: 'حتى عرض رسمة واحدة تحبها من الكتاب بداية دافئة.', en: 'Even showing one favorite drawing counts as a sweet share.' },
      skipped: { ar: 'الكتاب لك دائماً لتشاركه متى أحببت.', en: 'Your book is yours to share whenever you like.' },
    },
  },
  {
    id: 'DS-10',
    subscaleId: 'kindness_boundary_commitment',
    reverse: false,
    text: { ar: 'سأحتفظ بـ «بطاقة العودة إلى الهدوء» قريبة مني لأعود إليها كلما احتجت.', en: 'I will keep my Calm Return Card handy to revisit whenever I need it.' },
    situationTag: { ar: 'حقيبتي اليومية', en: 'Daily Backpack' },
    eduComment: {
      high: { ar: 'أحسنت! خريطتك مطوية بأمان في جيبك — وأنت الآن تعرف الاتجاه!', en: 'Bravo! Your map folds neatly into your pocket—and now you know the way!' },
      moderate: { ar: 'ضعها في دفترك أو قرب سريرك لتذكّرك دائماً.', en: 'Tuck it beside your bed or notebook for calm reminders.' },
      low: { ar: 'تذكّر فقط: تنفّس، ابتسم، واختر اللطف والأمان.', en: 'Just remember: breathe, smile, and choose kindness and safety.' },
      skipped: { ar: 'كلما احتجتَ هدوءاً افتح هذه البطاقة.', en: 'Peek at this card anytime your heart needs calm.' },
    },
  },
];

export function computeChildChapter14Score(
  answers: Record<string, LikertValue>,
): ChildChapterScoreResult<ChildChapter14SubscaleId> {
  return computeChildPositiveChapterScore({
    chapterId: CHILD_CHAPTER14_ID,
    schemaKey: CHILD_CHAPTER14_SCHEMA_KEY,
    subscales: CHILD_CHAPTER14_SUBSCALES,
    subscaleOrder: CHILD_CHAPTER14_SUBSCALE_ORDER,
    questions: CHILD_CHAPTER14_QUESTIONS,
    answers,
    evaluation: {
      high: {
        headline: { ar: 'هنيئاً لك يا بطل! أتممت رحلتك وخريطتك الآن في قلبك', en: 'Hooray! You Completed Your Journey With a Map in Your Heart' },
        body: { ar: 'أظهرت فهماً دافئاً لنفسك، وثقة جميلة بشبكة الأمان من حولك، والتزاماً رائعاً بعادات اللطف والحدود الآمنة.', en: 'You show warm self-clarity, steady trust in your safety team, and joyful commitment to kindness and safe limits.' },
      },
      moderate: {
        headline: { ar: 'حقيبة أدوات غنية جاهزة ليومك الجميل', en: 'A Cozy Backpack of Tools Ready for Every Day' },
        body: { ar: 'جمعت كثيراً من الدروس المضيئة! احتفظ بـ «ميثاق الأمان الصغير» و«بطاقة العودة إلى الهدوء» قريباً منك.', en: 'You gathered so many bright tools! Keep your Little Safety Pact and Calm Return Card right beside you.' },
      },
      low: {
        headline: { ar: 'كل خطوة صغيرة أخذتها تستحق الاحتفال!', en: 'Every Small Step You Took Deserves a Cheer!' },
        body: { ar: 'لا بأس بالتدرّج الهادئ؛ اختر اليوم أداة واحدة فقط وتذكّر أن فريق الأمان معك دائماً.', en: 'No rush at all—pick just one pocket tool today and remember your safety team is always close.' },
      },
      unanswered: {
        headline: { ar: 'الختام الجميل وميثاق الأمان بانتظارك', en: 'Your Closing Celebration & Safety Pact Await' },
        body: { ar: 'أجب عن الأسئلة الختامية القصيرة متى أردت لنتوّج رحلتك بميثاق اللطف والأمان.', en: 'Answer the short closing questions whenever ready to seal your Kindness & Safety Pact.' },
      },
    },
  });
}

export const CHILD_CHAPTER14_BOOK: ChildChapterBookPack = {
  chapterNumber: 14,
  chapterId: CHILD_CHAPTER14_ID,
  schemaKey: CHILD_CHAPTER14_SCHEMA_KEY,
  badge: { ar: 'الفصل 14 · ختام نسخة الأطفال', en: 'Chapter 14 · Child Edition Finale' },
  title: { ar: 'خريطتي في جيبي (الختام التكاملي وميثاق الأمان)', en: 'My Map in My Pocket (Journey Finale & Safety Pact)' },
  subtitle: { ar: 'تجميع كل ما تعلّمناه عن الأمان والمشاعر والصداقة واللطف في حقيبة يومية سهلة', en: 'Packing safety, feelings, friendship, and kindness into one cozy daily backpack' },
  heroIllustration: 'pocket_map',
  exerciseIllustration: 'safety_pact',
  openingThought: { ar: 'أجمل خريطة هي التي تُطوى في الجيب... لأن قلب صاحبها صار يعرف الاتجاه!', en: 'The finest map folds neatly into your pocket—because your heart already knows the way!' },
  openingLetter: (name) => ({
    ar: `يا بطلي الرائع ${name}، مبروك من القلب إتمام هذه الرحلة الجميلة! تعلّمتَ خلال الفصول الماضية كيف تعرف أمانك، وتسمّي مشاعرك، وتبرّد غضبك، وتبقى نفسك بفرح، وتحب الصداقة والحدود اللطيفة، وتنمو بعد المطر. خذ نفساً فخوراً — أنت الآن تعرف طريقك!`,
    en: `Dear wonderful ${name}, heartfelt congratulations on completing this bright journey! Along the way you explored safety, daily routines, naming feelings, cooling anger, shining as yourself, kind friendships, and growing after rain. Take a proud breath—you now know the way!`,
  }),
  dialogueTitle: { ar: 'كيف أحمل ما تعلّمته في حقيبتي اليومية؟', en: 'How Do I Carry Everything I Learned in My Daily Backpack?' },
  guidanceTalk: {
    ar: 'في حقيبتك اليومية ٤ أدوات ذهبية صغيرة: ١) نفس بالون هادئ عند التوتر، ٢) كلمة «أحب / أفضّل / لا شكراً» بوضوح ولطف، ٣) ثلاث نجوم شكر قبل النوم، و٤) اسما شخصين كبيرين آمنين تلجأ إليهما متى احتجت.',
    en: 'Pack just 4 tiny golden tools in your daily backpack: 1) Balloon breaths when heated, 2) Kind clear words (“I like… / No thanks”), 3) Three bedtime gratitude stars, and 4) Two safe grown-up names you can always call.',
  },
  companionLetter: (name) => ({
    ar: `يا ${name}، حتى عندما تنسى إحدى الأدوات أحياناً، يمكنك دائماً العودة إليها غداً. نحن فخورون بك كثيراً — ودمتَ طفلاً طيّباً وآمناً ومضيئاً!`,
    en: `${name}, even if you forget a tool on a busy day, you can always pick it back up tomorrow. We are so proud of you—keep shining safely and kindly!`,
  }),
  gentleDialogue: [
    { speaker: { ar: 'صوتي المتسائل', en: 'My Curious Voice' }, line: { ar: 'الكتاب كبير وفيه أفكار كثيرة! هل يجب أن أتذكّرها كلها كل يوم؟', en: 'This book has so many ideas! Do I have to remember every single one daily?' } },
    { speaker: { ar: 'صوتي الفخور', en: 'My Proud Voice' }, line: { ar: 'لا أبداً! يكفي أن أحفظ بطاقة صغيرة واحدة: تنفّس، ألطف، وأطلب العون عند الحاجة.', en: 'Never! Just one tiny pocket card is plenty: breathe, stay kind, and ask safe help.' } },
    { speaker: { ar: 'صوتي المتسائل', en: 'My Curious Voice' }, line: { ar: 'وإذا احتجت قراءة فصل من جديد؟', en: 'And if I ever want to peek back at a chapter?' } },
    { speaker: { ar: 'صوتي الفخور', en: 'My Proud Voice' }, line: { ar: 'أفتح خريطتي وأبتسم — بيت الأمان هذا سيبقى لي دائماً!', en: 'I just unfold my map and smile—this cozy guide is always mine!' } },
  ],
  exercises: [
    {
      id: 'ch14-safety-pact',
      illustrationKey: 'safety_pact',
      title: { ar: 'ميثاق الأمان الصغير', en: 'My Little Safety Pact' },
      duration: { ar: '5 دقائق احتفالية', en: '5 celebratory minutes' },
      goal: { ar: 'تثبيت عهد اللطف والحدود وشبكة الأمان.', en: 'Seal your gentle promise of kindness, boundaries, and safe helpers.' },
      steps: [
        { ar: 'أعدُ نفسي أن أكون لطيفاً معها ومع الآخرين.', en: 'I promise to be kind to myself and others.' },
        { ar: 'أعدُ أن أقول «لا» بلطف عندما لا أرتاح، ولا أخفي الأذى.', en: 'I promise to say a calm “no” when uncomfy and never hide harm.' },
        { ar: 'أكتب اسمَي شخصين موثوقين في شبكة أماني.', en: 'I write two trusted grown-ups in my safety team.' },
      ],
      writePrompt: { ar: 'توقيعي وأسماء فريق الأمان عندي...', en: 'My signature and safety team names…' },
    },
    {
      id: 'ch14-calm-card',
      illustrationKey: 'pocket_map',
      title: { ar: 'بطاقة العودة إلى الهدوء', en: 'My Calm Return Card' },
      duration: { ar: '3 دقائق سهلة', en: '3 easy minutes' },
      goal: { ar: 'ملخّص جيب للرجوع السريع في أي لحظة صعبة.', en: 'A pocket summary ready for any bumpy moment.' },
      steps: [
        { ar: '١) ألاحظ طقسي الداخلي وآخذ ٣ أنفاس بالون.', en: '1) Notice my inner weather and take 3 balloon breaths.' },
        { ar: '٢) أختار كلمة لطيفة أو استراحة آمنة.', en: '2) Pick kind words or a quiet safe pause.' },
        { ar: '٣) أشكر خطوتي الصغيرة وأبتسم لفريقي الآمن.', en: '3) Cheer my small step and lean on my safe helpers.' },
      ],
      writePrompt: { ar: 'أكثر جملة أعجبتني في الكتاب كله هي...', en: 'My favorite comforting line in the whole book is…' },
    },
  ],
  tipsTitle: { ar: 'نصائح ختامية لحقيبتك اليومية', en: 'Closing Tips for Your Daily Backpack' },
  tips: [
    { ar: 'ضع بطاقة العودة إلى الهدوء قرب سريرك أو في حقيبة المدرسة.', en: 'Keep your Calm Return Card by your bed or backpack.' },
    { ar: 'العودة لقراءة حدوتة تحبها تشحن قلبك بالدفء.', en: 'Rereading a favorite story recharges your heart.' },
    { ar: 'تذكّر: لا سرّ سيئ يستحق أن يبقى مخفياً عن فريق أمانك.', en: 'No hurting secret ever needs to stay hidden from safe adults.' },
    { ar: 'أنت محبوب وقادر وتكبر كل يوم بأجمل صورة.', en: 'You are loved, capable, and blooming brighter every day.' },
  ],
  miniDialogues: [
    { situation: { ar: 'عندما أعود إلى البيت بعد يوم طويل', en: 'Coming home after a long day' }, insteadOf: { ar: 'أكتم تعبي وحدي.', en: 'Keep tired feelings hidden.' }, trySaying: { ar: 'أحتاج استراحة صغيرة ثم أحكي لكم شيئاً أفرحني اليوم.', en: 'I need a quick rest, then I’ll share one smile from today.' } },
    { situation: { ar: 'عندما أبدأ تحدياً جديداً', en: 'Starting a brand-new challenge' }, insteadOf: { ar: 'لن أنجح أبداً.', en: 'I’ll never do it.' }, trySaying: { ar: 'معي خريطتي وأدواتي... سأبدأ بأول خطوة فقط!', en: 'I have my map and tools—time for step one!' } },
  ],
  story: {
    title: { ar: 'حدوتة: الخريطة المطويّة في الجيب', en: 'Story: The Map Folded in the Pocket' },
    body: {
      ar: 'في نهاية رحلة طويلة جميلة عبر الغابة والبحيرة والحديقة، جلس المغامر الصغير «آدم» وطوى خريطته الملوّنة بعناية ووضعها في جيب قميصه. سأله الأرنب: «ألم تعد بحاجة إليها؟». ابتسم آدم ووضع يده على قلبه: «سأحتفظ بها معي دائماً لو اشتقت إليها… لكنني الآن أعرف الاتجاه وحدي: إذا هبّت الريح أتنفّس، وإذا تهتُ أسأل، وإذا أخطأتُ أحاول مرّة ثانية بلطف!». ومضى يضحك نحو صباحٍ مشمس جديد.',
      en: 'At the end of a long happy journey past forests, ponds, and rainbow gardens, little explorer Adam carefully folded his colorful map and tucked it into his pocket. “Don’t you need it anymore?” asked Bunny. Adam smiled warmly and tapped his heart: “I’ll always keep it close—yet now I know the way! When wind blows I breathe, when lost I ask safe help, and when I stumble I try kindly again!” Off he skipped into a bright sunny morning.',
    },
    moral: { ar: 'الرسالة اللطيفة: تطوى الخريطة لأنك صرت تعرف الطريق إلى الأمان واللطف والابتسامة.', en: 'Gentle lesson: The map folds gently because your heart now knows the way to safety, kindness, and joy.' },
  },
  motivationalThoughts: [
    { ar: 'أنت محبوبٌ، آمن، وشجاع في كل خطوة.', en: 'You are loved, safe, and brave at every step.' },
    { ar: 'خريطتي في جيبي، ونورها يضيء في قلبي.', en: 'My map rests in my pocket, and its light shines inside.' },
    { ar: 'إلى الأمام بلطف وفضول وفرح!', en: 'Onward with kindness, curiosity, and joy!' },
  ],
};
