import type { LikertValue } from '../types/platform.ts';
import {
  computeChildPositiveChapterScore,
  type ChildChapterBookPack,
  type ChildChapterScoreResult,
  type ChildQuestionDef,
  type ChildSubscaleDef,
} from './childChapterTypes.ts';

export const CHILD_CHAPTER5_ID = 'adolescence';
export const CHILD_CHAPTER5_SCHEMA_KEY = 'chapter_5';

export type ChildChapter5SubscaleId =
  | 'identity_clarity'
  | 'conformity_resistance'
  | 'healthy_self_assertion';

export const CHILD_CHAPTER5_SUBSCALE_ORDER: ChildChapter5SubscaleId[] = [
  'identity_clarity',
  'conformity_resistance',
  'healthy_self_assertion',
];

export const CHILD_CHAPTER5_SUBSCALES: Record<
  ChildChapter5SubscaleId,
  ChildSubscaleDef<ChildChapter5SubscaleId>
> = {
  identity_clarity: {
    id: 'identity_clarity',
    label: {
      ar: 'وضوح الهوية الطفولية',
      en: 'Knowing What I Love',
    },
    description: {
      ar: 'معرفة الألعاب والألوان والأنشطة التي تسعدك فعلاً وما يميّز شخصيتك اللطيفة.',
      en: 'Knowing the games, colors, and activities that make you genuinely smile.',
    },
    highNote: {
      ar: 'تعرف جيداً ما تحبه وما يشبهك، وهذا مثل نجمة صغيرة مضيئة في داخلك.',
      en: 'You know what you enjoy and what feels like you—like a bright little star inside.',
    },
    moderateNote: {
      ar: 'بدأت تكتشف أشياءك المفضّلة بوضوح جميل، ومع التجربة ستعرف نفسك أكثر وأكثر.',
      en: 'You are discovering your favorite things nicely, and each new try helps you shine clearer.',
    },
    lowNote: {
      ar: 'لا بأس إن كنت لا تزال تبحث عن هواياتك المفضّلة؛ اكتشاف نفسك مغامرة ممتعة وبسيطة.',
      en: 'It is completely okay to still be exploring your favorites—finding yourself is a fun adventure.',
    },
  },
  conformity_resistance: {
    id: 'conformity_resistance',
    label: {
      ar: 'مقاومة التبعية والتقليد الأعمى',
      en: 'Staying True to Myself',
    },
    description: {
      ar: 'الشعور بأنك محبوب كما أنت دون حاجة لأن تقلّد كل ما يفعله الآخرون لتُعجبهم.',
      en: 'Feeling lovable as yourself without needing to copy everything others do just to fit in.',
    },
    highNote: {
      ar: 'تحافظ على لونك الخاص بلطف حتى عندما يختار الآخرون أشياء مختلفة عنك.',
      en: 'You keep your own gentle color even when others pick something different.',
    },
    moderateNote: {
      ar: 'أحياناً تحب أن تجرب ما يفعله أصدقاؤك وأحياناً تختار ما يناسبك؛ المهم أن تشعر بالراحة.',
      en: 'Sometimes you try what friends like and sometimes you pick your own way—comfort matters most.',
    },
    lowNote: {
      ar: 'تذكّر يا بطل أنك لست مضطراً لتقليد أحد كي تكون محبوباً؛ وجودك كما أنت كافٍ وجميل.',
      en: 'Remember you never have to copy someone else to be liked—being yourself is already enough.',
    },
  },
  healthy_self_assertion: {
    id: 'healthy_self_assertion',
    label: {
      ar: 'إثبات الذات الصحي',
      en: 'Speaking My Kind Voice',
    },
    description: {
      ar: 'القدرة على قول رأيك البسيط أو اختيار لعبتك المفضّلة بأدب وهدوء دون إيذاء أحد.',
      en: 'Sharing your simple opinion or choosing a favorite game politely without hurting anyone.',
    },
    highNote: {
      ar: 'تعبّر عن رأيك بلطف واحترام، وهذه مهارة رائعة تساعدك وتساعد أصدقاءك.',
      en: 'You share your voice with kindness and respect—a wonderful skill for you and your friends.',
    },
    moderateNote: {
      ar: 'تقول رأيك في بعض المواقف وتخجل في أخرى، ومع التدريب الهادئ يصبح صوتك أوضح.',
      en: 'You speak up sometimes and feel shy other times; calm practice makes your voice steadier.',
    },
    lowNote: {
      ar: 'صوتك مهم حتى لو كان هادئاً؛ جرّب أن تقول اختياراً صغيراً اليوم مثل «أفضّل اللون الأزرق».',
      en: 'Your voice matters even when it is quiet—try sharing one tiny choice today.',
    },
  },
};

export const CHILD_CHAPTER5_QUESTIONS: ChildQuestionDef<ChildChapter5SubscaleId>[] = [
  {
    id: 'A7-01',
    subscaleId: 'identity_clarity',
    reverse: false,
    text: {
      ar: 'أعرف الألعاب أو الهوايات التي تجعلني أبتسم وأشعر بأنني على طبيعتي.',
      en: 'I know the games or hobbies that make me smile and feel like myself.',
    },
    situationTag: { ar: 'وقت اللعب والهوايات', en: 'Play & Hobbies' },
    eduComment: {
      high: {
        ar: 'رائع! معرفة ما يبهجك يساعد قلبك على بناء ثقة جميلة بنفسك.',
        en: 'Wonderful! Knowing what brings you joy builds healthy self-confidence.',
      },
      moderate: {
        ar: 'بداية جميلة؛ جرّب نشاطاً صغيراً جديداً هذا الأسبوع لتكتشف ما تحبه أكثر.',
        en: 'A lovely start—try one tiny new activity this week to see what sparkles for you.',
      },
      low: {
        ar: 'اكتشاف هواياتك مثل رحلة تلوين؛ خذ وقتك وجرّب أشياءً بسيطة تحبها.',
        en: 'Discovering favorites is like painting—take your time trying simple things.',
      },
      skipped: {
        ar: 'يمكنك تخطّي هذا السؤال والعودة إليه متى أردت أن تفكّر بألعابك المفضّلة.',
        en: 'You can skip this and revisit whenever you feel like listing your favorite games.',
      },
    },
  },
  {
    id: 'A7-02',
    subscaleId: 'conformity_resistance',
    reverse: true,
    text: {
      ar: 'أشعر أنني يجب أن أقلّد أصدقائي في كل شيء حتى يحبوني ويلعبوا معي.',
      en: 'I feel I must copy everything my friends do so they will like me and play with me.',
    },
    situationTag: { ar: 'مع الأصدقاء', en: 'With Friends' },
    eduComment: {
      high: {
        ar: 'ممتاز! أنت تفهم أن الصديق الحقيقي يحبك كما أنت، لا لأنك نسخة منه.',
        en: 'Great! You know a real friend likes you for who you are, not as a copy.',
      },
      moderate: {
        ar: 'جميل أن نشارك أصدقاءنا اللعب أحياناً، وجميل أيضاً أن نحتفظ بأشيائنا الخاصة.',
        en: 'Sharing games is fun, and keeping your own favorite things is wonderful too.',
      },
      low: {
        ar: 'لا تحتاج لتغيير نفسك كي تنال الحب؛ شخصيتك الحقيقية تستحق أن تُحترم وتُحب.',
        en: 'You do not need to change who you are to be liked—your real self deserves kindness.',
      },
      skipped: {
        ar: 'لا بأس بتخطّي السؤال؛ سنتدرّب معاً على طرق لطيفة لتبقى كما أنت.',
        en: 'It is okay to skip this—we will practice gentle ways to stay true to yourself.',
      },
    },
  },
  {
    id: 'A7-03',
    subscaleId: 'identity_clarity',
    reverse: false,
    text: {
      ar: 'أستطيع أن أذكر شيئين أو ثلاثة أميّز بها نفسي أو أحبّ فعلها جيداً.',
      en: 'I can name two or three things that make me special or that I enjoy doing.',
    },
    situationTag: { ar: 'بطاقتي الخاصة', en: 'My Special Card' },
    eduComment: {
      high: {
        ar: 'ما أجمل هذا الوضوح! كل طفل يحمل ألواناً مميّزة لا تشبه غيره.',
        en: 'How bright! Every child carries unique colors no one else has.',
      },
      moderate: {
        ar: 'خطوة طيبة؛ اطلب من أحد تحبه أن يخبرك بأجمل صفة يراها فيك اليوم.',
        en: 'Nice step—ask someone you love to share one sweet thing they notice about you.',
      },
      low: {
        ar: 'صفاتك الجميلة موجودة دائماً، مثل لطفك أو فضولك أو خيالك الواسع.',
        en: 'Your special traits are right there—like your kindness, curiosity, or imagination.',
      },
      skipped: {
        ar: 'سنكتب معاً بطاقة «أنا مميز لأنني...» بعد قليل لتساعدك على التذكّر.',
        en: 'We will fill an “I am special because…” card soon to make this easy and fun.',
      },
    },
  },
  {
    id: 'A7-04',
    subscaleId: 'healthy_self_assertion',
    reverse: true,
    text: {
      ar: 'أصمت عن قول رأيي البسيط حتى عندما أريد لعبة مختلفة لأنني أخاف أن يغضب أحد.',
      en: 'I stay silent about my simple opinion even when I want a different game because I worry others will get upset.',
    },
    situationTag: { ar: 'التعبير عن الرأي', en: 'Sharing My Opinion' },
    eduComment: {
      high: {
        ar: 'شجاعة لطيفة! قول رأيك بأدب يساعد الجميع على معرفة ما يريحك.',
        en: 'Gentle courage! Sharing your opinion politely helps everyone know what works for you.',
      },
      moderate: {
        ar: 'في بعض الأوقات نترك الدور للآخر، وفي أوقات أخرى يحقّ لك أن تقترح اختيارك.',
        en: 'Sometimes we let others pick, and other times it is fair to suggest your turn too.',
      },
      low: {
        ar: 'لا تخف من قول «أحب أن نلعب هذه أيضاً»؛ التعبير الهادئ لا يؤذي أحداً.',
        en: 'It is safe to say “I’d like to play this too”—calm sharing does not hurt anyone.',
      },
      skipped: {
        ar: 'مشاركة رأيك مهارة تنمو بهدوء؛ لا نستعجل عليها أبداً.',
        en: 'Speaking up grows calmly over time; there is zero rush.',
      },
    },
  },
  {
    id: 'A7-05',
    subscaleId: 'identity_clarity',
    reverse: false,
    text: {
      ar: 'أفرح عندما أعبّر عن نفسي برسمة أو قصة أو فكرة بسيطة من خيالي.',
      en: 'I feel happy when I express myself with a drawing, story, or simple idea from my imagination.',
    },
    situationTag: { ar: 'الخيال والإبداع', en: 'Imagination & Play' },
    eduComment: {
      high: {
        ar: 'خيالك نافذة جميلة ترى فيها نفسك وتعطيها مساحة للبهجة.',
        en: 'Your imagination is a sunny window that lets your ideas shine.',
      },
      moderate: {
        ar: 'حتى الخطوط البسيطة أو الأفكار الصغيرة تعبّر عنك بطريقة رائعة.',
        en: 'Even tiny doodles or simple stories express who you are in a lovely way.',
      },
      low: {
        ar: 'جرّب اليوم أن ترسم شيئاً واحداً يخطر ببالك دون أن تقلق إن كان متقناً.',
        en: 'Try doodling one fun thing today without worrying about making it perfect.',
      },
      skipped: {
        ar: 'سنترك لك مساحة رسم حرة في هذا الفصل متى أحببت استخدامها.',
        en: 'We saved an open drawing space in this chapter whenever you want it.',
      },
    },
  },
  {
    id: 'A7-06',
    subscaleId: 'conformity_resistance',
    reverse: true,
    text: {
      ar: 'أشعر بالحرج إذا اختلفت ملابسي أو ألعابي أو طريقتي عن باقي الأطفال.',
      en: 'I feel embarrassed if my clothes, toys, or style are different from other kids.',
    },
    situationTag: { ar: 'تقبّل اختلافي', en: 'Being Different' },
    eduComment: {
      high: {
        ar: 'يا لك من طفل واثق! الاختلاف يجعل العالم أجمل وأكثر ألواناً.',
        en: 'How confident! Differences make the whole world brighter and more colorful.',
      },
      moderate: {
        ar: 'من الطبيعي أن نتساءل أحياناً كيف يرانا الآخرون، لكن راحتك هي الأهم.',
        en: 'It is normal to wonder what others think sometimes—your comfort still matters most.',
      },
      low: {
        ar: 'النجوم لا تتشابه في الحجم ولا اللون، ومع ذلك تلمع كلها بجمال.',
        en: 'Stars do not all look the same size or color, yet every single one shines.',
      },
      skipped: {
        ar: 'لا بأس إن احتجت وقتاً؛ الاختلاف نعمة وليس عيباً أبداً.',
        en: 'Take your time—being different is a gift, never a flaw.',
      },
    },
  },
  {
    id: 'A7-07',
    subscaleId: 'healthy_self_assertion',
    reverse: false,
    text: {
      ar: 'أستطيع أن أقول بأدب: «أنا أفضّل هذا الشيء» عندما يسألني أحد عمّا أحب.',
      en: 'I can politely say “I prefer this one” when someone asks what I like.',
    },
    situationTag: { ar: 'اختياراتي اليومية', en: 'Daily Choices' },
    eduComment: {
      high: {
        ar: 'أحسنت! الاختيار اللطيف يعلّم الآخرين كيف يعرفونك ويحترمون ذوقك.',
        en: 'Well done! Kind choices help others learn who you are and respect your taste.',
      },
      moderate: {
        ar: 'ممارسة الاختيار في أمور صغيرة مثل الطعام أو القصة يبني شجاعة لطيفة.',
        en: 'Practicing tiny choices like a snack or story builds calm courage.',
      },
      low: {
        ar: 'ابدأ بكلمة صغيرة واضحة: «أحب هذا»، فذوقك يستحق أن يُسمَع.',
        en: 'Start with two simple words: “I like this”—your taste deserves to be heard.',
      },
      skipped: {
        ar: 'تدرّب على هذا في وقت هادئ مع شخص تثق به في البيت.',
        en: 'Try practicing this during a calm moment with someone you trust at home.',
      },
    },
  },
  {
    id: 'A7-08',
    subscaleId: 'conformity_resistance',
    reverse: false,
    text: {
      ar: 'إذا سخر أحد من نشاط أحبه، أستطيع أن أتذكّر أنه نشاط جميل بالنسبة لي.',
      en: 'If someone teases a hobby I enjoy, I can remind myself it is still a great hobby for me.',
    },
    situationTag: { ar: 'حماية شغفي', en: 'Protecting My Joy' },
    eduComment: {
      high: {
        ar: 'قوة داخلية رائعة! لا أحد يملك أن يطفئ فرحتك بما تحب.',
        en: 'Wonderful inner strength! Nobody gets to dim the joy of what you love.',
      },
      moderate: {
        ar: 'التعليقات المزعجة قد تحزننا قليلاً، ثم نعود لنتذكّر لماذا نحب هوايتنا.',
        en: 'Mean remarks may sting for a moment—then we remember why we love our hobby.',
      },
      low: {
        ar: 'رأي الآخرين لا يحدّد قيمة ما تحبه؛ احكِ لشخص دافئ عمّا ضايقك.',
        en: 'Someone else’s teasing does not shrink what you love; tell a kind grown-up.',
      },
      skipped: {
        ar: 'إن شعرت يوماً بالضيق من تعليق، يمكنك مشاركته مع والديك أو معلمتك.',
        en: 'If a comment ever bothers you, share it with a parent or trusted teacher.',
      },
    },
  },
  {
    id: 'A7-09',
    subscaleId: 'identity_clarity',
    reverse: true,
    text: {
      ar: 'أحتار كثيراً عندما يُطلب مني أن أختار لعبة أو كتاباً بنفسي وأترك غيري يختار عنّي دائماً.',
      en: 'I get very confused picking a game or book myself and always let others pick for me.',
    },
    situationTag: { ar: 'صناعة القرار الصغير', en: 'Tiny Decisions' },
    eduComment: {
      high: {
        ar: 'جميل جداً! عندما تختار بنفسك تتعلّم تدريجياً ما يريحك ويسعدك.',
        en: 'So lovely! Choosing for yourself helps you learn what feels right and fun.',
      },
      moderate: {
        ar: 'جيد أن نطلب اقتراحاً أحياناً، لكن الأجمل أن نختار واحداً من خيارين بأنفسنا.',
        en: 'Asking for ideas is okay—picking between two options yourself feels even prouder.',
      },
      low: {
        ar: 'الاختيار مثل عضلة صغيرة؛ كل يوم نقوّيه بسؤال واحد: «ماذا أحب الآن؟».',
        en: 'Choosing is like a small muscle—grow it daily by asking “What feels fun right now?”.',
      },
      skipped: {
        ar: 'لا بأس؛ سنستخدم «خريطة أشيائي المفضلة» لتصبح الاختيارات أسهل وأمتع.',
        en: 'No worries—our Favorite Things Map will make choosing simple and playful.',
      },
    },
  },
  {
    id: 'A7-10',
    subscaleId: 'healthy_self_assertion',
    reverse: false,
    text: {
      ar: 'أستطيع أن أدافع عن رأيي أو اختياري بكلمات لطيفة دون صراخ أو إيذاء لأحد.',
      en: 'I can stand up for my choice using kind words without shouting or hurting anyone.',
    },
    situationTag: { ar: 'القوة اللطيفة', en: 'Kind Strength' },
    eduComment: {
      high: {
        ar: 'هذه هي القوة الحقيقية: قلب دافئ وصوت واضح يحترم نفسه ويحترم غيره.',
        en: 'That is real strength—a warm heart and a clear voice that respects everyone.',
      },
      moderate: {
        ar: 'عندما نحافظ على هدوء صوتنا تصل فكرتنا بوضوح وسلام أكبر.',
        en: 'When we keep our voice calm, our idea is much easier for others to hear.',
      },
      low: {
        ar: 'تدرّب على نبرة لطيفة مثل: «أنا أحترم اختيارك، وأنا اليوم أريد أن أختار هذا».',
        en: 'Practice a calm line: “I respect your choice, and today I would like to try this.”',
      },
      skipped: {
        ar: 'سنتعلّم معاً عبارات قصيرة وسهلة تحفظ هدوءك وراحتك.',
        en: 'We will learn short, gentle phrases together that keep things calm and fair.',
      },
    },
  },
];

export function computeChildChapter5Score(
  answers: Record<string, LikertValue>,
): ChildChapterScoreResult<ChildChapter5SubscaleId> {
  return computeChildPositiveChapterScore({
    chapterId: CHILD_CHAPTER5_ID,
    schemaKey: CHILD_CHAPTER5_SCHEMA_KEY,
    subscales: CHILD_CHAPTER5_SUBSCALES,
    subscaleOrder: CHILD_CHAPTER5_SUBSCALE_ORDER,
    questions: CHILD_CHAPTER5_QUESTIONS,
    answers,
    evaluation: {
      high: {
        headline: {
          ar: 'نجمة صغيرة تعرف لونها وتلمع بلطف!',
          en: 'A Little Star Shining in Your Own Color!',
        },
        body: {
          ar: 'تظهر إجاباتك أنك تعرف كثيراً مما تحبه، وتفهم أنك لست مضطراً لتقليد الآخرين كي تكون محبوباً، وتعبر عن رأيك البسيط بأدب ووضوح.',
          en: 'Your answers show you know what you enjoy, understand you do not need to copy others to be liked, and share your voice politely.',
        },
      },
      moderate: {
        headline: {
          ar: 'خطوات جميلة نحو أن تكون «نفسك» بفرح',
          en: 'Steady Steps Toward Being Happily Yourself',
        },
        body: {
          ar: 'لديك بوادر رائعة لمعرفة أشيائك المفضّلة وقول رأيك أحياناً. مع القليل من التدريب اللطيف، سيصبح صوتك أكثر هدوءاً وثقة كل يوم.',
          en: 'You already know many things you love and speak up sometimes. With gentle practice, your own voice will grow clearer every day.',
        },
      },
      low: {
        headline: {
          ar: 'مساحة دافئة لاكتشاف صوتك وألوانك الخاصة',
          en: 'A Cozy Space to Discover Your Own Colors',
        },
        body: {
          ar: 'قد تخجل أحياناً أو تقلق أن يختلف اختيارك عن أصدقائك — وهذا طبيعي جداً! هذا الفصل هنا ليذكّرك أنك مميّز ومحبوب كما أنت تماماً.',
          en: 'You may feel shy sometimes or worry about choosing differently—that is completely okay! This chapter reminds you that you are special just as you are.',
        },
      },
      unanswered: {
        headline: {
          ar: 'رحلة اكتشاف أشيائك المفضّلة بانتظارك',
          en: 'Your Favorite-Things Journey Is Ready',
        },
        body: {
          ar: 'أجب عن الأسئلة القصيرة أعلاه عندما تشعر بالراحة لنرسم معاً خريطة ما تحبه وكيف تلمع بطريقتك.',
          en: 'Answer the short questions whenever you are ready so we can map what you love and how you shine.',
        },
      },
    },
  });
}

export const CHILD_CHAPTER5_BOOK: ChildChapterBookPack = {
  chapterNumber: 5,
  chapterId: CHILD_CHAPTER5_ID,
  schemaKey: CHILD_CHAPTER5_SCHEMA_KEY,
  badge: {
    ar: 'الفصل 5 · نسخة الأطفال التمهيدية',
    en: 'Chapter 5 · Kid Bridge Edition',
  },
  title: {
    ar: 'أنا مميّز بطريقتي (جذور الهوية وإثبات الذات)',
    en: 'I Am Special My Own Way (Identity & Kind Voice)',
  },
  subtitle: {
    ar: 'كيف أعرف ما أحب وأقول رأيي البسيط دون أن أقلّد الجميع أو أؤذي أحداً',
    en: 'Knowing what I love and sharing my simple opinion without copying everyone',
  },
  heroIllustration: 'little_star',
  exerciseIllustration: 'favorite_map',
  openingThought: {
    ar: 'لا يحتاج القمر أن يصير شمساً ليُحبّه الليل، ولا تحتاج أنت أن تشبه غيرك لتكون رائعاً.',
    en: 'The moon does not need to become the sun to light the night—and you never need to copy someone else to be wonderful.',
  },
  openingLetter: (name) => ({
    ar: `يا صديقي الرائع ${name}، هذا الفصل كُتب لك خصيصاً ليحتفل بك كما أنت. ربما لاحظت أنك تحب ألعاباً أو ألواناً أو قصصاً تختلف قليلاً عمّا يحبه بعض أصدقائك، وقد تتساءل أحياناً: «هل عليّ أن أفعل مثلهم ليحبّوني؟». الجواب هو لا يا بطل! الأشياء التي تفرح قلبك واختياراتك اللطيفة هي التي تصنع نجمتك المضيئة الخاصة.`,
    en: `Dear wonderful ${name}, this chapter celebrates you just as you are! Maybe you love games, colors, or stories that differ a little from your friends, and you wonder if you should copy them to be liked. The answer is a warm no! The things that make your heart smile and your kind choices are what make your very own star shine.`,
  }),
  dialogueTitle: {
    ar: 'كيف أختار ما أحب دون أن أؤذي أحد؟',
    en: 'How Do I Choose What I Love Without Hurting Anyone?',
  },
  guidanceTalk: {
    ar: 'أن تكون «نفسك» يعني أن تختار ما يناسبك بهدوء، وأن تحترم في الوقت نفسه ما يختاره غيرك. فالصديق الذي يفضّل كرة القدم والصديق الذي يفضّل الرسم كلاهما رائع! القاعدة الذهبية بسيطة: «أحبّ اختياري، وأحترم اختيارك، ونتفق بلطف على وقت للّعب معاً».',
    en: 'Being yourself means picking what feels right for you calmly while respecting what others pick too. A friend who loves soccer and a friend who loves drawing are both wonderful! The golden rule is simple: “I enjoy my choice, I respect your choice, and we take turns kindly.”',
  },
  companionLetter: (name) => ({
    ar: `تذكّر دائماً يا ${name} أن قول «أنا أفضّل هذا» لا يعني أنك ترفض صديقك أو تزعجه. الصوت الهادئ الصادق يبني صداقات أجمل لأن أصدقاءك سيعرفونك على حقيقتك. خذ نفساً صغيراً، ابتسم، واختر ما يفرحك بلطف.`,
    en: `Always remember, ${name}, saying “I prefer this one” does not mean rejecting your friend. A calm, honest voice builds happier friendships because people get to know the real you. Take a soft breath, smile, and choose with kindness.`,
  }),
  gentleDialogue: [
    {
      speaker: { ar: 'صوتي المتردّد', en: 'My Shy Voice' },
      line: {
        ar: 'إذا قلت إنني أريد الرسم بينما يريدون الجري، ربما يتوقّفون عن اللعب معي.',
        en: 'If I say I want to draw while they want to run, maybe they will stop playing with me.',
      },
    },
    {
      speaker: { ar: 'صوتي الواثق اللطيف', en: 'My Kind Confident Voice' },
      line: {
        ar: 'يمكنني أن أقول بلطف: «أحب الرسم كثيراً! سأرسم الآن عشر دقائق ثم أجري معكم قليلاً».',
        en: 'I can say kindly: “I love drawing! I’ll draw for ten minutes and then run with you for a bit.”',
      },
    },
    {
      speaker: { ar: 'صوتي المتردّد', en: 'My Shy Voice' },
      line: {
        ar: 'هل يمكن أن نختلف في اللعبة ونبقى أصدقاء؟',
        en: 'Can we like different games and still stay friends?',
      },
    },
    {
      speaker: { ar: 'صوتي الواثق اللطيف', en: 'My Kind Confident Voice' },
      line: {
        ar: 'بالتأكيد! الأصدقاء مثل علبة الألوان — أجمل حين لا نكون جميعاً نفس اللون.',
        en: 'Of course! Friends are like a box of crayons—prettiest when we are not all the same color.',
      },
    },
  ],
  exercises: [
    {
      id: 'ch5-favorite-map',
      illustrationKey: 'favorite_map',
      title: {
        ar: 'خريطة أشيائي المفضّلة',
        en: 'My Favorite Things Map',
      },
      duration: { ar: '5 دقائق ممتعة', en: '5 fun minutes' },
      goal: {
        ar: 'تذكّر ما يجعلك تبتسم وتشعر بأنك «أنت» تماماً.',
        en: 'Remember the things that make you smile and feel like YOU.',
      },
      steps: [
        { ar: 'اختر لونك المفضّل الذي يريح عينيك اليوم.', en: 'Pick the favorite color that makes your eyes happy today.' },
        { ar: 'اكتب أو ارسم لعبتك أو هوايتك التي لا تملّ منها.', en: 'Write or draw one game or hobby you never get tired of.' },
        { ar: 'اكتب طعاماً أو قصةً أو مكاناً تحبه كثيراً في يومك.', en: 'Add one favorite snack, story, or cozy spot in your day.' },
      ],
      writePrompt: {
        ar: 'أشيائي المفضّلة الثلاثة اليوم هي...',
        en: 'My three favorite things today are…',
      },
    },
    {
      id: 'ch5-special-card',
      illustrationKey: 'little_star',
      title: {
        ar: 'بطاقة «أنا مميّز لأنني...»',
        en: '“I Am Special Because…” Card',
      },
      duration: { ar: '4 دقائق هادئة', en: '4 calm minutes' },
      goal: {
        ar: 'رؤية صفاتك الجميلة بكلمات بسيطة تفرح قلبك.',
        en: 'Spot your lovely traits in simple words that warm your heart.',
      },
      steps: [
        { ar: 'فكّر في شيء لطيف فعلته هذا الأسبوع لأحد تحبه.', en: 'Think of one kind thing you did for someone this week.' },
        { ar: 'تذكّر مهارة صغيرة تتحسّن فيها مثل الرسم أو القراءة أو المساعدة.', en: 'Recall one small skill you are growing in, like drawing or helping.' },
        { ar: 'أكمل الجملة بصوت لطيف: «أنا مميّز لأنني...».', en: 'Finish the sentence kindly: “I am special because…”.' },
      ],
      writePrompt: {
        ar: 'أنا مميّز لأنني...',
        en: 'I am special because…',
      },
    },
  ],
  tipsTitle: {
    ar: 'نصائح ذهبية لتبقى كما أنت بفرح',
    en: 'Golden Tips for Being Happily Yourself',
  },
  tips: [
    {
      ar: 'جرّب أن تقول اختيارك البسيط مرةً كل يوم بأدب وابتسامة.',
      en: 'Practice sharing one tiny choice every day with a gentle smile.',
    },
    {
      ar: 'تذكّر أن تبادل الأدوار يجعل اللعب عادلاً للجميع.',
      en: 'Taking turns keeps playtime fair and joyful for everyone.',
    },
    {
      ar: 'إذا سخر أحد من هوايتك، حدّث نفسك بلطف: «أحب هذا وهذا يكفي».',
      en: 'If someone teases your hobby, tell yourself: “I enjoy it, and that is enough.”',
    },
    {
      ar: 'لا تقارن رسمتك برسمة غيرك؛ كل يد ترسم بطريقتها الجميلة.',
      en: 'Never compare your drawing to someone else’s—every hand draws in its own lovely way.',
    },
  ],
  miniDialogues: [
    {
      situation: { ar: 'عندما يختار أصدقاؤك لعبة لا تحبها اليوم', en: 'When friends pick a game you do not want today' },
      insteadOf: { ar: 'أسكت وألعب وأنا حزين.', en: 'Stay silent and play unhappily.' },
      trySaying: { ar: 'أحب أن ألعب معكم هذه المرّة، ثم نختار لعبتي في الدور القادم!', en: 'I can play yours this round, and let’s pick my game next turn!' },
    },
    {
      situation: { ar: 'عندما يعجبك شيء مختلف عن البقية', en: 'When you like something different from the rest' },
      insteadOf: { ar: 'أخبيه كي لا يضحك عليّ أحد.', en: 'Hide it so nobody laughs.' },
      trySaying: { ar: 'هذا اختياري المفضّل، ولكل واحدٍ منا أشياء يحبها!', en: 'This is my favorite—everyone gets to have their own favorites!' },
    },
  ],
  story: {
    title: {
      ar: 'حدوتة: النجمة الصغيرة التي لم تحاول أن تشبه القمر',
      en: 'Story: The Little Star That Didn’t Try to Be the Moon',
    },
    body: {
      ar: 'في سماءٍ زرقاء هادئة، كانت هناك نجمة صغيرة اسمها «نور». في كل ليلة، كانت ترى القمر الكبير المدوّر وتقول في نفسها: «يا ليتني أكبر وأصير فضيّةً مثله حتى ينتبه إليّ الأطفال!». حاولت نور أن تكبر وتغيّر شكلها، فتعبت ولم تعد تبتسم. فجأة همست لها غيمةٌ لطيفة: «انظري إلى الأسفل يا نور!». نظرت النجمة فرأت طفلاً يشير إلى وميضها الصغير ويقول لأمه: «انظري إلى تلك النجمة التي تغمز لي! هي نجمتي المفضّلة لأنها ساطعة بطريقتها». ابتسمت نور وعادت تلمع بفرحها الصغير دون أن تحاول تقليد القمر.',
      en: 'In a calm blue sky lived a tiny star named Nora. Every night she watched the big round moon and sighed, “I wish I could grow big and silver like the moon so kids would notice me!” She stretched and tried to copy the moon until she felt tired and sad. Suddenly a soft cloud whispered, “Look down, Nora.” She peeked down and saw a child pointing right at her tiny twinkle, saying, “Look at that blinking star! It’s my favorite because it sparkles its own way.” Nora smiled and shone happily—never trying to copy the moon again.',
    },
    moral: {
      ar: 'الرسالة اللطيفة: لا تحتاج أن تكون قمراً كبيراً كي يراك من يحبك؛ وميضك الصغير يملأ السماء جمالاً.',
      en: 'Gentle lesson: You never need to be a giant moon to be loved—your own little sparkle fills the sky with beauty.',
    },
  },
  motivationalThoughts: [
    { ar: 'صوتي هادئ ولطيف، وله مكان مهم دائماً.', en: 'My voice is calm and kind, and it always belongs.' },
    { ar: 'أن أكون «أنا» أجمل هدية أقدّمها للعالم.', en: 'Being myself is the brightest gift I can share.' },
    { ar: 'أحترم اختلاف أصدقائي، وأفرح بلوني الخاص.', en: 'I respect my friends’ colors, and I love my own.' },
  ],
};
