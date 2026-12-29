import type { LikertValue } from '../types/platform.ts';
import {
  computeChildPositiveChapterScore,
  type ChildChapterBookPack,
  type ChildChapterScoreResult,
  type ChildQuestionDef,
  type ChildSubscaleDef,
} from './childChapterTypes.ts';

export const CHILD_CHAPTER11_ID = 'personality';
export const CHILD_CHAPTER11_SCHEMA_KEY = 'chapter_11';

export type ChildChapter11SubscaleId =
  | 'empathic_attunement'
  | 'gentle_listening'
  | 'compassion_with_boundaries';

export const CHILD_CHAPTER11_SUBSCALE_ORDER: ChildChapter11SubscaleId[] = [
  'empathic_attunement',
  'gentle_listening',
  'compassion_with_boundaries',
];

export const CHILD_CHAPTER11_SUBSCALES: Record<
  ChildChapter11SubscaleId,
  ChildSubscaleDef<ChildChapter11SubscaleId>
> = {
  empathic_attunement: {
    id: 'empathic_attunement',
    label: {
      ar: 'التعاطف والانتباه لمشاعر الآخرين',
      en: 'Noticing Others’ Feelings',
    },
    description: {
      ar: 'ملاحظة ملامح الحزن أو التعب على صديقك وتقديم كلمة دافئة تريحه.',
      en: 'Spotting when a friend looks sad or tired and offering a warm word.',
    },
    highNote: {
      ar: 'قلبك الطيّب قوة رائعة! تلاحظ مشاعر أصدقائك بسرعة وتنشر الدفء حولك.',
      en: 'Your kind heart is a true superpower—you spot friends’ feelings and spread warmth.',
    },
    moderateNote: {
      ar: 'تنتبه لمشاعر من تحب في كثير من الأوقات، وسؤال «كيف حالك اليوم؟» يفتح القلوب.',
      en: 'You notice others’ feelings often—a simple “Are you okay?” warms hearts quickly.',
    },
    lowNote: {
      ar: 'التعاطف مهارة لطيفة نتدرّب عليها: انظر إلى وجه صديقك واسأل: «هل تشعر بالحزن؟».',
      en: 'Empathy grows with practice—look gently at a friend’s face and ask how they feel.',
    },
  },
  gentle_listening: {
    id: 'gentle_listening',
    label: {
      ar: 'الإنصات اللطيف',
      en: 'Gentle Listening Ears',
    },
    description: {
      ar: 'ترك الآخر يكمل كلامه دون مقاطعة، وإظهار الاهتمام بما يحكيه.',
      en: 'Letting others finish speaking without interrupting and caring about their story.',
    },
    highNote: {
      ar: 'أذناك المصغيتان هدية جميلة لكل من يتحدّث معك!',
      en: 'Your calm listening ears are a sweet gift to everyone who talks with you!',
    },
    moderateNote: {
      ar: 'تستمع جيداً غالباً، وتذكّر انتظار انتهاء الجملة يجعل الحوار أمتع.',
      en: 'You listen nicely most times—waiting for the last word makes chats feel extra cozy.',
    },
    lowNote: {
      ar: 'عندما يتحمّس قلبنا للكلام نقول لنفسنا: «سأنتظر دوري في الحديث بابتسامة».',
      en: 'When words bubble up fast, smile and tell yourself: “My turn to speak comes next.”',
    },
  },
  compassion_with_boundaries: {
    id: 'compassion_with_boundaries',
    label: {
      ar: 'الرحمة بحدود آمنة',
      en: 'Kindness With Safe Limits',
    },
    description: {
      ar: 'مواساة الآخرين ومساعدتهم مع الحفاظ على راحتك وأمانك وعدم تحمّل ما يفوق طاقتك.',
      en: 'Helping and comforting others while keeping yourself safe and not carrying too much.',
    },
    highNote: {
      ar: 'توازن رائع! قلبك رحيم وفي الوقت نفسه تحمي أمانك وحدودك بذكاء.',
      en: 'Wonderful balance! Your heart stays caring while keeping yourself safe too.',
    },
    moderateNote: {
      ar: 'تحب المساعدة كثيراً؛ تذكّر أن تنادي شخصاً كبيراً إذا كانت المشكلة أكبر منك.',
      en: 'You love helping—remember to call a trusted grown-up when a problem feels too big.',
    },
    lowNote: {
      ar: 'اللطف لا يعني أن تتعب أو تخاطر بأمانك؛ يمكننا أن نواسي بلطف ونبقى آمنين.',
      en: 'Kindness never means hurting your safety—we can care warmly and stay safe.',
    },
  },
};

export const CHILD_CHAPTER11_QUESTIONS: ChildQuestionDef<ChildChapter11SubscaleId>[] = [
  {
    id: 'P1-01',
    subscaleId: 'empathic_attunement',
    reverse: false,
    text: {
      ar: 'ألاحظ عندما يكون صديقي أو أحد أفراد أسرتي حزيناً أو متعباً حتى لو لم يقل شيئاً.',
      en: 'I notice when a friend or family member looks sad or tired even without words.',
    },
    situationTag: { ar: 'قراءة الملامح', en: 'Reading Feelings' },
    eduComment: {
      high: { ar: 'ملاحظة رقيقة وذكية! قلبك يرى ما يحتاج الآخرون إليه.', en: 'Such gentle noticing! Your heart sees when others need warmth.' },
      moderate: { ar: 'استمرّ بملاحظة الابتسامة أو الصمت — كل علامة تحكي شعوراً.', en: 'Keep noticing smiles or silence—every cue tells a story.' },
      low: { ar: 'يمكنك سؤال صديقك ببساطة: «كيف حالك اليوم؟» لتتدرّب بلطف.', en: 'Try asking simply “How are you feeling today?” to practice gently.' },
      skipped: { ar: 'التعاطف ينمو خطوةً بخطوة بالانتباه اللطيف.', en: 'Empathy grows calmly one gentle look at a time.' },
    },
  },
  {
    id: 'P1-02',
    subscaleId: 'gentle_listening',
    reverse: true,
    text: {
      ar: 'أقاطع صديقي وهو يحكي قصته لأنني أتحمّس للكلام عن نفسي بسرعة.',
      en: 'I interrupt my friend mid-story because I get excited to talk about myself.',
    },
    situationTag: { ar: 'دور الكلام', en: 'Waiting My Turn' },
    eduComment: {
      high: { ar: 'إنصات رائع! تمنح صديقك فرصة كاملة ليُكمل حكايته بفرح.', en: 'Lovely listening! You let your friend finish happily.' },
      moderate: { ar: 'عندما تأتيك فكرة، ضع إصبعك برفق على يدك حتى ينتهي صديقك ثم احكِها.', en: 'Hold your thought gently in your hand until your friend finishes.' },
      low: { ar: 'الإنصات مثل هديتين: أنت تسمع الآن، ثم يسمعك صديقك في دورك.', en: 'Listening is a fair trade—your friend talks now, then hears your story next.' },
      skipped: { ar: 'ستحب تمرين «أذنان مصغيتان» في هذا الفصل.', en: 'You will love the Listening Ears exercise in this chapter.' },
    },
  },
  {
    id: 'P1-03',
    subscaleId: 'empathic_attunement',
    reverse: false,
    text: {
      ar: 'أحاول أن أقول كلمة لطيفة أو أجلس بجانب صديق يشعر بالزعل.',
      en: 'I try to offer a kind word or sit quietly beside a friend who feels sad.',
    },
    situationTag: { ar: 'مواساة دافئة', en: 'Warm Comfort' },
    eduComment: {
      high: { ar: 'يا لك من رفيق دافئ! كلمة بسيطة تضيء يوماً غائماً.', en: 'What a warm buddy! One kind word brightens a cloudy day.' },
      moderate: { ar: 'مجرد الجلوس بجانب صديق حزين يساعده كثيراً.', en: 'Just sitting quietly beside a sad friend helps so much.' },
      low: { ar: 'ابدأ بكلمة سهلة جداً: «هل أنت بخير؟ أنا بجانبك».', en: 'Start with a tiny line: “Are you okay? I’m right here.”' },
      skipped: { ar: 'بطاقة الكلمة الطيبة ستعطيك أفكاراً جاهزة.', en: 'The Kind Word card gives easy cozy ideas.' },
    },
  },
  {
    id: 'P1-04',
    subscaleId: 'compassion_with_boundaries',
    reverse: true,
    text: {
      ar: 'أحاول مساعدة الجميع دائماً حتى لو كنت متعباً جداً أو أشعر بعدم الأمان.',
      en: 'I try to help everyone even when I feel very tired or unsafe.',
    },
    situationTag: { ar: 'الرحمة الآمنة', en: 'Safe Helping' },
    eduComment: {
      high: { ar: 'حكمة جميلة! تساعد بلطف وفي الوقت نفسه تحفظ راحتك وأمانك.', en: 'Wise balance! You help kindly while staying safe and rested.' },
      moderate: { ar: 'لا بأس أن تقول: «أريد مساعدتك، لننادي معلّمتنا لتساعدنا!».', en: 'It’s smart to say: “Let’s get a teacher to help safely!”' },
      low: { ar: 'لطفك لا يعني أن تحمل كل شيء وحدك؛ أمانك وراحتك مهمان أيضاً!', en: 'Being kind never means getting hurt or drained—your safety matters too!' },
      skipped: { ar: 'إن كان الأمر كبيراً، اطلب عون شخص بالغ موثوق.', en: 'For big problems, always invite a trusted grown-up.' },
    },
  },
  {
    id: 'P1-05',
    subscaleId: 'gentle_listening',
    reverse: false,
    text: {
      ar: 'أنظر إلى الشخص الذي يتكلّم معي لأظهر له أنني أسمعه باهتمام.',
      en: 'I show the person speaking that I care and am listening to them.',
    },
    situationTag: { ar: 'الانتباه الودود', en: 'Kind Attention' },
    eduComment: {
      high: { ar: 'هدوء ولطف رائعان! يشعر الناس بأنهم مسموعون ومحبوبون بقربك.', en: 'Warm respect! People feel truly heard around you.' },
      moderate: { ar: 'حاول ترك اللعبة لدقيقة صغيرة عندما يحكي لك أحدهم شيئاً مهماً.', en: 'Pause your toy for one tiny minute when someone shares something important.' },
      low: { ar: 'التفاته صغيرة نحو المتكلّم تُشعره بأنه مهم جداً.', en: 'A gentle turn toward the speaker shows they matter.' },
      skipped: { ar: 'الإنصات بالقلب يظهر في النظرة الهادئة.', en: 'Listening with your heart shows in calm attention.' },
    },
  },
  {
    id: 'P1-06',
    subscaleId: 'compassion_with_boundaries',
    reverse: false,
    text: {
      ar: 'أعرف أنني إذا رأيت صديقاً يبكي أو يتألّم بسبب مشكلة كبيرة، أخبر والدي أو معلمتي للمساعدة.',
      en: 'If a friend is hurting from a big problem, I tell a parent or teacher to help safely.',
    },
    situationTag: { ar: 'استدعاء العون', en: 'Getting Adult Help' },
    eduComment: {
      high: { ar: 'شجاعة وحكمة عالية! استدعاء الكبار يحمي صديقك ويحميك.', en: 'Brave and smart! Calling a grown-up keeps everyone safe.' },
      moderate: { ar: 'مساعدة الصديق لا تكون بالسرّ حين يتألّم؛ الكبار يعرفون كيف يحمونكم.', en: 'When a friend hurts, tell a trusted adult—never carry big worries in secret.' },
      low: { ar: 'إخبار معلمتك أو أهلك ليس وشاية؛ بل هو أكبر عمل لطيف لحماية صديقك!', en: 'Telling a safe adult when someone hurts is brave kindness, never tattling.' },
      skipped: { ar: 'المشكلات الكبيرة تحتاج يداً كبيرة وآمنة.', en: 'Big problems always belong with safe grown-up hands.' },
    },
  },
  {
    id: 'P1-07',
    subscaleId: 'empathic_attunement',
    reverse: true,
    text: {
      ar: 'أحياناً أضحك على خطأ زميلي أو سقوطه قبل أن أنتبه إنه قد يكون محرجاً أو حزيناً.',
      en: 'Sometimes I laugh when a classmate slips before noticing they might feel embarrassed or sad.',
    },
    situationTag: { ar: 'الرفق عند الخطأ', en: 'Kindness After Slips' },
    eduComment: {
      high: { ar: 'قلب رفيق وكريم! تراعي مشاعر غيرك حتى في اللحظات المفاجئة.', en: 'So considerate! You think of others’ hearts right away.' },
      moderate: { ar: 'قبل أن تضحك، اسأل نفسك ثانية: «هل يضحك هو أيضاً أم يتألّم؟».', en: 'Before laughing, check: “Is my friend laughing too, or hurting?”' },
      low: { ar: 'يد ممدودة وكلمة «هل أنت بخير؟» أغلى بكثير من الضحك على تعثّر صديق.', en: 'A helping hand and “Are you okay?” mean way more than a laugh.' },
      skipped: { ar: 'كلنا نتعلّم كيف نجعل مزاحنا لطيفاً لا يؤذي.', en: 'We all learn to keep jokes warm and kind.' },
    },
  },
  {
    id: 'P1-08',
    subscaleId: 'gentle_listening',
    reverse: false,
    text: {
      ar: 'بعد أن يحكي لي صديقي مشكلته، أستطيع أن أقول: «أفهم أن ذلك كان صعباً».',
      en: 'After a friend shares a hard moment, I can say: “That sounds tough.”',
    },
    situationTag: { ar: 'كلمات الفهم', en: 'Understanding Words' },
    eduComment: {
      high: { ar: 'أنت صديق رائع حقاً! هذه الجملة البسيطة تداوي نصف الحزن.', en: 'What a caring friend! Those gentle words heal so much.' },
      moderate: { ar: 'لا تحتاج لحل المشكلة؛ يكفي أن يشعر صديقك بأنك تفهمه.', en: 'You do not need to fix it—just showing you care is gold.' },
      low: { ar: 'جرّب أن تعيد كلمة واحدة مما قاله صديقك: «حزنت لأن اللعبة ضاعت؟».', en: 'Echo one gentle word: “Sad because you lost your toy?”' },
      skipped: { ar: 'الإنصات الهادئ لا يحتاج كلاماً طويلاً.', en: 'Warm listening never needs long speeches.' },
    },
  },
  {
    id: 'P1-09',
    subscaleId: 'compassion_with_boundaries',
    reverse: true,
    text: {
      ar: 'أعتقد أنني إذا كنت لطيفاً، فلا يجوز أبداً أن أقول «لا» لأحد أو أن أرتاح وحدي.',
      en: 'I think being kind means I am never allowed to say “no” or take quiet rest.',
    },
    situationTag: { ar: 'القلب الطيب القوي', en: 'Strong Kind Heart' },
    eduComment: {
      high: { ar: 'فهم رائع! القلب الطيب يعرف متى يقول نعم ومتى يحفظ راحته.', en: 'So wise! A kind heart knows when to say yes and when to rest.' },
      moderate: { ar: 'قول «لا» بلطف يحفظ طاقتك لتظلّ لطيفاً وسعيداً.', en: 'A polite “no” saves your energy so kindness stays joyful.' },
      low: { ar: 'القلب الطيّب قوي وليس ضعيفاً؛ يحترم الناس ويحترم نفسه أيضاً!', en: 'A kind heart is strong, not weak—it cares for others AND yourself.' },
      skipped: { ar: 'اللطف والحدود الآمنة أصدقاء يسيران معاً.', en: 'Kindness and safe boundaries always walk hand in hand.' },
    },
  },
  {
    id: 'P1-10',
    subscaleId: 'compassion_with_boundaries',
    reverse: false,
    text: {
      ar: 'أشعر بالفرح حين أقدّم لطفاً صغيراً وأظل في الوقت نفسه مرتاحاً وآمناً.',
      en: 'I feel happy offering a small kindness while staying comfy and safe myself.',
    },
    situationTag: { ar: 'فرح اللطف', en: 'Joyful Kindness' },
    eduComment: {
      high: { ar: 'توازن مثالي! لطفك يُضيء الآخرين ويُضيء قلبك أيضاً.', en: 'Beautiful balance! Your kindness lights up both hearts.' },
      moderate: { ar: 'اختيار لطف بسيط يناسب طاقتك يجعلك تبتسم دائماً.', en: 'Picking small kindnesses that fit your energy keeps joy flowing.' },
      low: { ar: 'يكفي لطف صغير جداً كل يوم مثل ابتسامة أو فتح باب أو مشاركة قلم.', en: 'One tiny kindness a day—a smile or sharing a pencil—is plenty!' },
      skipped: { ar: 'الطفل الطيّب يعتني بنفسه كما يعتني بغيره.', en: 'A caring kid takes care of themselves just as warmly.' },
    },
  },
];

export function computeChildChapter11Score(
  answers: Record<string, LikertValue>,
): ChildChapterScoreResult<ChildChapter11SubscaleId> {
  return computeChildPositiveChapterScore({
    chapterId: CHILD_CHAPTER11_ID,
    schemaKey: CHILD_CHAPTER11_SCHEMA_KEY,
    subscales: CHILD_CHAPTER11_SUBSCALES,
    subscaleOrder: CHILD_CHAPTER11_SUBSCALE_ORDER,
    questions: CHILD_CHAPTER11_QUESTIONS,
    answers,
    evaluation: {
      high: {
        headline: {
          ar: 'قلب طيّب وقوي ينصت ويواسي بأمان!',
          en: 'A Strong Kind Heart That Listens & Cares Safely!',
        },
        body: {
          ar: 'تلاحظ مشاعر الآخرين بلطف، وتنصت إليهم دون مقاطعة، وتساعدهم بينما تحافظ على راحتك وأمانك.',
          en: 'You notice feelings gently, listen without interrupting, and care warmly while staying safe.',
        },
      },
      moderate: {
        headline: {
          ar: 'عصفور لطيف يشارك غصنه بحكمة',
          en: 'A Kind Bird Sharing a Branch Wisely',
        },
        body: {
          ar: 'لديك روح رحيمة ومهتمّة! ومع تمرين «أذنان مصغيتان» سيزداد توازنك بين مواساة صديقك وحفظ راحتك.',
          en: 'You have a caring spirit! The Listening Ears practice keeps comfort and safety in lovely balance.',
        },
      },
      low: {
        headline: {
          ar: 'القلب الطيّب قوّة جميلة تنمو بالتدريب',
          en: 'A Kind Heart Is a Strength That Grows With Practice',
        },
        body: {
          ar: 'لا بأس إن كنت تتحمّس فتقاطع أو تتردّد كيف تواسي صديقك. خطوات بسيطة مثل سؤال «هل أنت بخير؟» تصنع فرقاً كبيراً.',
          en: 'It is okay to forget to wait turns or feel unsure how to comfort. Simple steps like “Are you okay?” work magic.',
        },
      },
      unanswered: {
        headline: {
          ar: 'بطاقة الكلمة الطيبة وأذنان مصغيتان بانتظارك',
          en: 'Your Listening Ears & Kind Word Card Await',
        },
        body: {
          ar: 'أجب عن الأسئلة البسيطة متى شعرت بالراحة لنتدرّب على التعاطف بحدود آمنة.',
          en: 'Answer the short questions whenever ready to explore kind listening with safe limits.',
        },
      },
    },
  });
}

export const CHILD_CHAPTER11_BOOK: ChildChapterBookPack = {
  chapterNumber: 11,
  chapterId: CHILD_CHAPTER11_ID,
  schemaKey: CHILD_CHAPTER11_SCHEMA_KEY,
  badge: {
    ar: 'الفصل 11 · نسخة الأطفال',
    en: 'Chapter 11 · Child Edition',
  },
  title: {
    ar: 'القلب الطيّب والإنصات بحدود آمنة',
    en: 'Kind Hearts, Listening Ears & Safe Limits',
  },
  subtitle: {
    ar: 'ملاحظة مشاعر غيري، الإنصات دون مقاطعة، والرحمة دون أن أؤذي راحتي',
    en: 'Noticing feelings, listening calmly, and caring without losing my safety',
  },
  heroIllustration: 'shared_branch',
  exerciseIllustration: 'listening_ears',
  openingThought: {
    ar: 'القلب الطيّب ليس قلباً ضعيفاً؛ إنه بيت دافئ يسع صديقاً متعباً ويحمي نفسه في الوقت نفسه.',
    en: 'A kind heart is never weak—it is a warm branch big enough to share while staying strong.',
  },
  openingLetter: (name) => ({
    ar: `يا صاحب القلب الدافئ ${name}، كثير من الناس يظنون أن القوة هي الصوت العالي فقط، لكن القوة الحقيقية هي أن تلاحظ صديقاً حزيناً فتبتسم له، وأن تنصت لمن يكلّمك دون مقاطعة، وأن تطلب عون الكبار لحماية من يتألّم — كل ذلك وأنت تحافظ على أمانك وراحتك.`,
    en: `Dear warm-hearted ${name}, some people think strength is just being loud, yet real strength is spotting a sad friend and smiling, listening without interrupting, and calling a trusted adult when someone hurts—all while keeping yourself safe and rested.`,
  }),
  dialogueTitle: {
    ar: 'كيف أواسي صديقي وأبقى في أمان؟',
    en: 'How Do I Comfort My Friend and Stay Safe Too?',
  },
  guidanceTalk: {
    ar: 'مواساة صديقك تكون بثلاث خطوات بسيطة: أولاً، اسمعه بقلبك دون أن تقاطعه. ثانياً، قل كلمة دافئة مثل «أنا أسمعك، يبدو أن هذا صعب». ثالثاً، إذا كانت مشكلته خطيرة أو مخيفة، لا تحملها وحدك؛ قل بلطف: «هيا نخبر معلمتنا أو أهلك لنساعدك بأمان!».',
    en: 'Comforting a friend takes three gentle steps: First, listen with calm ears without interrupting. Second, offer a warm line like “I hear you—that sounds hard.” Third, if the problem feels big or scary, never carry it alone—say kindly: “Let’s tell our teacher or a grown-up so you’re safe!”',
  },
  companionLetter: (name) => ({
    ar: `يا ${name}، لا بأس أن تقول «لا أستطيع الآن» حين تتعب؛ فراحتك جزء من لطفك، والشخص الذي يعتني بنفسه يستطيع أن يسعد الآخرين بقلب صافٍ.`,
    en: `${name}, it is always okay to say “I need a pause right now” when you feel drained. Resting helps keep your kindness joyful and bright.`,
  }),
  gentleDialogue: [
    {
      speaker: { ar: 'صوتي المتعاطف', en: 'My Caring Voice' },
      line: {
        ar: 'صديقي حزين جداً وأخبرني بسرّ كبير ومقلق. هل أحاول حلّه وحدي؟',
        en: 'My friend is super sad and told me a big scary secret. Should I fix it alone?',
      },
    },
    {
      speaker: { ar: 'صوتي الحكيم الآمن', en: 'My Wise Safe Voice' },
      line: {
        ar: 'أنا أسمعه وأحترمه، ولكن المشكلات الكبيرة تحتاج كبيراً موثوقاً! سأخبر والدَيّ أو معلمتي لنحميه بأمان.',
        en: 'I care deeply, and big scary problems need a trusted grown-up! I’ll tell my parent or teacher to keep us safe.',
      },
    },
    {
      speaker: { ar: 'صوتي المتعاطف', en: 'My Caring Voice' },
      line: {
        ar: 'ماذا لو كنت متعباً اليوم وأريد اللعب وحدي قليلاً؟',
        en: 'What if I feel tired today and need a quiet moment?',
      },
    },
    {
      speaker: { ar: 'صوتي الحكيم الآمن', en: 'My Wise Safe Voice' },
      line: {
        ar: 'أقول بلطف: «أحبّ مساعدتك، سأرتاح قليلاً ثم نلعب معاً».',
        en: 'I say warmly: “I care about you—I’ll rest a tiny bit and come back soon.”',
      },
    },
  ],
  exercises: [
    {
      id: 'ch11-listening-ears',
      illustrationKey: 'listening_ears',
      title: {
        ar: 'أذنان مصغيتان',
        en: 'My Listening Ears',
      },
      duration: { ar: '3 دقائق ممتعة', en: '3 fun minutes' },
      goal: {
        ar: 'التدرّب على الاستماع الكامل دون مقاطعة.',
        en: 'Practice full calm listening without interrupting.',
      },
      steps: [
        { ar: 'انظر بودّ للشخص الذي يحكي وابتسم بهدوء.', en: 'Look warmly at the speaker with a calm smile.' },
        { ar: 'أمسك فكرتك داخل يدك حتى ينتهي من كلامه.', en: 'Hold your own idea gently until they finish talking.' },
        { ar: 'ردّ بجملة لطيفة تظهر أنك سمعته: «يبدو أن ذلك كان...».', en: 'Reply warmly showing you heard: “That sounds really…”' },
      ],
      writePrompt: {
        ar: 'شخص سأهديه اليوم دقيقتين من الإنصات اللطيف هو...',
        en: 'Someone I will gift two calm listening minutes to today is…',
      },
    },
    {
      id: 'ch11-kind-word',
      illustrationKey: 'shared_branch',
      title: {
        ar: 'بطاقة كلمة طيبة في الوقت المناسب',
        en: 'Right-Time Kind Word Card',
      },
      duration: { ar: '4 دقائق دافئة', en: '4 warm minutes' },
      goal: {
        ar: 'اختيار كلمات قصيرة تريح صديقاً حزيناً أو خائفاً.',
        en: 'Keep gentle words ready for a sad or worried friend.',
      },
      steps: [
        { ar: 'فكّر في صديق قد يكون متعباً أو وحيداً اليوم.', en: 'Think of a friend who might feel quiet or tired today.' },
        { ar: 'اختر كلمة لطيفة: «هل أنت بخير؟»، «أنت مهم»، أو «لنجلس معاً».', en: 'Pick a line: “Are you okay?”, “You matter,” or “Sit with me.”' },
        { ar: 'إن كان متألماً بشدّة، رافقه بلطف إلى معلمتك.', en: 'If they are hurting badly, walk with them to a trusted teacher.' },
      ],
      writePrompt: {
        ar: 'كلمتي الطيبة لصديقي اليوم هي...',
        en: 'My kind word for a friend today is…',
      },
    },
  ],
  tipsTitle: {
    ar: 'نصائح لقلب طيّب وآمن كل يوم',
    en: 'Tips for a Warm & Safe Kind Heart',
  },
  tips: [
    { ar: 'استمع لتفهم، لا فقط لتنتظر دورك في الحديث.', en: 'Listen to understand, not just to talk next.' },
    { ar: 'الابتسامة الهادئة مواساة رائعة حتى بدون كلام كثير.', en: 'A soft smile comforts even without many words.' },
    { ar: 'لا تحمل أسراراً مؤلمة وحدك؛ أمان صديقك يأتي أولاً.', en: 'Never keep hurting secrets alone—safety always comes first.' },
    { ar: 'اللطف مع نفسك يمنحك طاقة لتلطف مع الآخرين.', en: 'Being kind to yourself keeps kindness bright for others.' },
  ],
  miniDialogues: [
    {
      situation: { ar: 'صديق سقطت كتبه في الممر', en: 'A friend dropped their books in the hall' },
      insteadOf: { ar: 'أضحك وأمضي بسرعة.', en: 'Laugh and walk past.' },
      trySaying: { ar: 'دعني أساعدك في جمعها! هل أنت بخير؟', en: 'Let me help grab those! Are you okay?' },
    },
    {
      situation: { ar: 'صديق يبكي من مشكلة كبيرة', en: 'A friend crying over a big problem' },
      insteadOf: { ar: 'أعده أن لا أخبر أحداً أبداً.', en: 'Promise to keep it a big secret.' },
      trySaying: { ar: 'أنا معك! هيا نخبر المعلمة لتساعدك بأمان.', en: 'I’m with you! Let’s tell our teacher so they can help safely.' },
    },
  ],
  story: {
    title: {
      ar: 'حدوتة: العصفور والغصن المشترك',
      en: 'Story: The Little Bird & the Shared Branch',
    },
    body: {
      ar: 'هبت نسمة باردة، فهبط عصفور صغير متعب على شجرة كان يقف عليها العصفور «أمين». لم يطلب أمين من ضيفه أن يحكي قصته بسرعة، بل تحرّك قليلاً ليشاركه نصف الغصن الدافئ وتركه يستريح ويستمع لزقزقته الحزينة بهدوء. وعندما رآه يرتجف من البرد بشدّة، طار أمين سريعاً ونادى طائراً كبيراً حكيماً يملك عشاً واسعاً ليعتني بضيفه بأمان. وهكذا تعلم العصفور أمين أن القلب الطيّب يعرف كيف يواسي، ويعرف أيضاً متى ينادي من يحمي الجميع.',
      en: 'On a chilly breeze, a tired little sparrow landed on Amin’s cozy tree branch. Amin did not rush or interrupt; he gently scooched over to share half the sunny branch and listened calmly to the sparrow’s tired chirps. When he noticed the sparrow was still shivering badly, Amin flew quickly to call a caring elder bird with a wide warm nest to keep his friend safe. Amin smiled—learning that a kind heart listens warmly AND knows when to call safe big helpers.',
    },
    moral: {
      ar: 'الرسالة اللطيفة: القلب الطيّب قوّة جميلة؛ يشارك دفئه بذكاء ويستدعي العون الآمن عند الحاجة.',
      en: 'Gentle lesson: A kind heart is real strength—sharing warmth wisely and calling safe help when needed.',
    },
  },
  motivationalThoughts: [
    { ar: 'قلبي الطيّب قوّتي وليس ضعفي.', en: 'My kind heart is my strength, never a weakness.' },
    { ar: 'أذناي المصغيتان تجعلان أصدقائي يشعرون بالدفء.', en: 'My listening ears make my friends feel truly heard.' },
    { ar: 'أساعد بلطف وأبقى دائماً في أمان.', en: 'I care warmly and always keep myself safe.' },
  ],
};
