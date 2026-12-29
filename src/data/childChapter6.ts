import type { LikertValue } from '../types/platform.ts';
import {
  computeChildPositiveChapterScore,
  type ChildChapterBookPack,
  type ChildChapterScoreResult,
  type ChildQuestionDef,
  type ChildSubscaleDef,
} from './childChapterTypes.ts';

export const CHILD_CHAPTER6_ID = 'adulthood';
export const CHILD_CHAPTER6_SCHEMA_KEY = 'chapter_6';

export type ChildChapter6SubscaleId =
  | 'curiosity_exploration'
  | 'small_goal_persistence'
  | 'mistake_resilience';

export const CHILD_CHAPTER6_SUBSCALE_ORDER: ChildChapter6SubscaleId[] = [
  'curiosity_exploration',
  'small_goal_persistence',
  'mistake_resilience',
];

export const CHILD_CHAPTER6_SUBSCALES: Record<
  ChildChapter6SubscaleId,
  ChildSubscaleDef<ChildChapter6SubscaleId>
> = {
  curiosity_exploration: {
    id: 'curiosity_exploration',
    label: {
      ar: 'الفضول واستكشاف المهارات',
      en: 'Curiosity & Exploring',
    },
    description: {
      ar: 'حُب طرح الأسئلة وتجربة مهارات وأحلام صغيرة جديدة في البيت والمدرسة.',
      en: 'Loving to ask questions and try small new skills at home and school.',
    },
    highNote: {
      ar: 'فضولك الجميل يفتح أمامك أبواباً ممتعة للتعلّم والنمو كل يوم.',
      en: 'Your bright curiosity opens fun doors to learning and growing every day.',
    },
    moderateNote: {
      ar: 'تحب تجربة أشياء جديدة أحياناً، وخطوة استكشاف واحدة أسبوعياً تجعل التعلّم أمتع.',
      en: 'You enjoy trying new things sometimes—one tiny weekly discovery makes learning glow.',
    },
    lowNote: {
      ar: 'الفضول ينمو باللعب الهادئ؛ اختر اليوم سؤالاً صغيراً تحب أن تعرف جوابه.',
      en: 'Curiosity grows through gentle play—pick one fun question to explore today.',
    },
  },
  small_goal_persistence: {
    id: 'small_goal_persistence',
    label: {
      ar: 'المثابرة على الأهداف الصغيرة',
      en: 'Small-Step Persistence',
    },
    description: {
      ar: 'إكمال خطوة صغيرة واحدة دون استسلام سريع، وتقسيم الحلم الكبير إلى درجات سهلة.',
      en: 'Finishing one tiny step without giving up quickly by turning big dreams into small stairs.',
    },
    highNote: {
      ar: 'تعرف جيداً أن الخطوات الصغيرة تصنع إنجازات كبيرة ومفرحة!',
      en: 'You know that small steady steps build big, joyful achievements!',
    },
    moderateNote: {
      ar: 'تواصل العمل على ما يهمّك في كثير من الأوقات، وتقسيم المهمة إلى ٣ خطوات سيساعدك أكثر.',
      en: 'You stick with things often—breaking a task into 3 tiny steps makes it even lighter.',
    },
    lowNote: {
      ar: 'لا تحتاج لإنجاز كل شيء اليوم؛ خطوة واحدة مدتها 5 دقائق تكفي وتستحق التصفيق.',
      en: 'You never have to finish everything at once—one 5-minute step deserves a cheer.',
    },
  },
  mistake_resilience: {
    id: 'mistake_resilience',
    label: {
      ar: 'المرونة أمام الخطأ',
      en: 'Bouncing Back From Mistakes',
    },
    description: {
      ar: 'الثقة بأن الخطأ الصغير معلّم لطيف يساعدنا على المحاولة بطريقة أذكى.',
      en: 'Trusting that a small mistake is a kind teacher helping us try again smarter.',
    },
    highNote: {
      ar: 'يا لها من روح مرنة! تنظر للخطأ كدرجة تتعلّم عليها وليس نهاية الطريق.',
      en: 'What a flexible spirit! You see a mistake as a stepping stone, not the end.',
    },
    moderateNote: {
      ar: 'قد يحزنك الخطأ لحظةً صغيرة ثم تعود للمحاولة — وهذا بالضبط ما يفعله المبدعون.',
      en: 'A mistake may bum you out for a moment before you try again—that is how builders grow.',
    },
    lowNote: {
      ar: 'كل طائر صغير تعثّر قبل أن يطير؛ كن لطيفاً مع نفسك وقل: «سأتعلّم وأحاول مرة أخرى».',
      en: 'Every little bird stumbled before flying—tell yourself gently: “I’ll learn and try again.”',
    },
  },
};

export const CHILD_CHAPTER6_QUESTIONS: ChildQuestionDef<ChildChapter6SubscaleId>[] = [
  {
    id: 'U8-01',
    subscaleId: 'curiosity_exploration',
    reverse: false,
    text: {
      ar: 'أفرح عندما أكتشف لعبة تعليمية أو معلومة أو مهارة جديدة أحب تعلّمها.',
      en: 'I feel excited when I discover a new skill, fun fact, or craft I want to learn.',
    },
    situationTag: { ar: 'شرارة الفضول', en: 'Curiosity Spark' },
    eduComment: {
      high: {
        ar: 'عقل فضولي مشرق! السؤال الصغير هو أول خطوة في كل حلم كبير.',
        en: 'What a bright curious mind! A small question is the first step to every big dream.',
      },
      moderate: {
        ar: 'جميل؛ راقب ما يشدّ انتباهك هذا الأسبوع واعطه عشر دقائق من التجربة.',
        en: 'Lovely—notice what catches your eye this week and give it ten playful minutes.',
      },
      low: {
        ar: 'التعلّم يصبح أمتع عندما تختار أنت موضوعاً بسيطاً مثل الفضاء أو الرسم أو الحيوانات.',
        en: 'Learning lights up when you pick a topic you enjoy—like space, art, or animals.',
      },
      skipped: {
        ar: 'لا بأس بالتخطّي؛ ستجد أفكاراً ممتعة للاستكشاف في نهاية هذا الفصل.',
        en: 'Okay to skip—you will find fun discovery prompts near the end of this chapter.',
      },
    },
  },
  {
    id: 'U8-02',
    subscaleId: 'mistake_resilience',
    reverse: true,
    text: {
      ar: 'إذا أخطأت في أول محاولة، أشعر بالضيق الشديد وأتوقّف عن المحاولة بسرعة.',
      en: 'If I make a mistake on my first try, I get very upset and quit right away.',
    },
    situationTag: { ar: 'عند الخطأ الأول', en: 'First-Try Mistakes' },
    eduComment: {
      high: {
        ar: 'مرونة رائعة! أنت تعطي نفسك فرصة ثانية لطيفة كما تستحق.',
        en: 'Wonderful bounce-back! You give yourself a kind second try just as you deserve.',
      },
      moderate: {
        ar: 'الضيق لحظة قصيرة أمر طبيعي، ثم نأخذ نفساً ونبحث عن فكرة مختلفة للمحاولة.',
        en: 'Feeling frustrated for a moment is normal—then we breathe and try a new angle.',
      },
      low: {
        ar: 'الخطأ لا يعني أنك لا تستطيع؛ بل يعني أن عقلك يتدرّب على طريق جديد.',
        en: 'A mistake never means you can’t—it means your brain is practicing a brand-new path.',
      },
      skipped: {
        ar: 'سنتعلّم في «دفتر الأخطاء التي علّمتني» كيف نحب المحاولة أكثر.',
        en: 'Our Mistakes-That-Taught-Me Notebook will turn slips into helpful clues.',
      },
    },
  },
  {
    id: 'U8-03',
    subscaleId: 'small_goal_persistence',
    reverse: false,
    text: {
      ar: 'أستطيع تقسيم المهمة الصعبة إلى خطوات صغيرة وأبدأ بأسهل خطوة أولاً.',
      en: 'I can break a hard task into small steps and start with the easiest step first.',
    },
    situationTag: { ar: 'الخطوات الصغيرة', en: 'Small Steps' },
    eduComment: {
      high: {
        ar: 'ذكاء عملي رائع! الخطوة الأولى هي سرّ كل إنجاز جميل.',
        en: 'Smart thinking! The very first small step unlocks the whole climb.',
      },
      moderate: {
        ar: 'فكرة ممتازة: اكتب ٣ خطوات فقط وضع علامة صح بجانب كل خطوة تُنهيها.',
        en: 'Try writing just 3 tiny steps and checking each one off as you go.',
      },
      low: {
        ar: 'حين تبدو المهمة كبيرة، نختار قطعة صغيرة جداً فقط مثل «صفحة واحدة».',
        en: 'When a task looks giant, shrink it to one bite-sized piece like “just one page.”',
      },
      skipped: {
        ar: 'يمكنك استخدام تمرين «سُلّم الخطوات الثلاث» في هذا الفصل ليجعل البدء سهلاً.',
        en: 'Use the Three-Step Ladder exercise here whenever starting feels tricky.',
      },
    },
  },
  {
    id: 'U8-04',
    subscaleId: 'small_goal_persistence',
    reverse: true,
    text: {
      ar: 'أترك الأشياء التي بدأتها بسرعة إذا احتاجت وقتاً أطول قليلاً مما توقّعت.',
      en: 'I quit things I started quickly if they take a little longer than I expected.',
    },
    situationTag: { ar: 'الصبر الهادئ', en: 'Gentle Patience' },
    eduComment: {
      high: {
        ar: 'صبرك الجميل يجعل مهاراتك تنمو مثل نبتة صغيرة تُسقى كل يوم.',
        en: 'Your steady patience grows your skills like a little plant watered daily.',
      },
      moderate: {
        ar: 'أحياناً نحتاج استراحة قصيرة لمدّة خمس دقائق ثم نعود بحماس جديد.',
        en: 'A cozy 5-minute break often brings back fresh energy to finish.',
      },
      low: {
        ar: 'البطء لا يعني التوقّف؛ حتى السلحفاة الحكيمة وصلت خط النهاية بهدوء.',
        en: 'Going slow is not quitting—even the steady turtle finished calmly.',
      },
      skipped: {
        ar: 'لا بأس؛ الاستراحة الصغيرة والتكرار اللطيف يبنيان عادة جميلة.',
        en: 'No worries—short breaks and calm tries build lovely habits.',
      },
    },
  },
  {
    id: 'U8-05',
    subscaleId: 'curiosity_exploration',
    reverse: false,
    text: {
      ar: 'عندي حلم صغير أو مهارة جميلة أتمنى أن أتعلّمها خطوةً خطوة.',
      en: 'I have a small dream or fun skill I would love to learn step by step.',
    },
    situationTag: { ar: 'أحلامي الصغيرة', en: 'Small Dreams' },
    eduComment: {
      high: {
        ar: 'أحلامك الصغيرة بذور رائعة لمستقبل مملوء بالمعرفة والفرح.',
        en: 'Your small dreams are bright seeds for a joyful future.',
      },
      moderate: {
        ar: 'حتى حلم بسيط مثل ركوب الدراجة أو حفظ قصة جديدة يستحق الاحتفال.',
        en: 'Even a simple dream like learning a song or game is worth celebrating.',
      },
      low: {
        ar: 'ليس شرطاً أن يكون الحلم كبيراً؛ يكفي شيء واحد يهمّك اليوم.',
        en: 'Dreams do not need to be huge—one fun thing you care about today is enough.',
      },
      skipped: {
        ar: 'اكتب حلمك الصغير عندما تشعر بالإلهام في مساحة الفصل المفتوحة.',
        en: 'Write your small dream in the open chapter space whenever inspiration knocks.',
      },
    },
  },
  {
    id: 'U8-06',
    subscaleId: 'mistake_resilience',
    reverse: true,
    text: {
      ar: 'أظنّ أن الخطأ يعني أنني لست ذكياً أو أنني سأفشل دائماً في هذه المهارة.',
      en: 'I think making a mistake means I am not smart or will always fail at that skill.',
    },
    situationTag: { ar: 'حوار عقلي مع الخطأ', en: 'Self-Talk After Errors' },
    eduComment: {
      high: {
        ar: 'رائع جداً! أنت تعرف أن العقل ينمو ويتقوّى بالممارسة والخطأ.',
        en: 'Awesome! You know your brain grows stronger through practice and tries.',
      },
      moderate: {
        ar: 'بدّل جملة «لا أعرف» إلى جملة سحرية: «لا أعرف بَعْد، لكنني أتعلّم!».',
        en: 'Trade “I can’t” for the magic word: “I can’t do it YET—I’m learning!”',
      },
      low: {
        ar: 'كل إنسان ذكي في العالم أخطأ مئات المرّات قبل أن يتقن مهارته؛ الخطأ صديق التعلّم.',
        en: 'Every smart person made hundreds of mistakes while learning—errors are helpers.',
      },
      skipped: {
        ar: 'تذكّر كلمة «بَعْد» السحرية دائماً؛ أنت قادر على التعلّم بهدوء.',
        en: 'Keep the magic word “YET” in your pocket—you are growing every day.',
      },
    },
  },
  {
    id: 'U8-07',
    subscaleId: 'small_goal_persistence',
    reverse: false,
    text: {
      ar: 'أفرح بنفسي وأحتفل حتى عندما أنجز خطوةً صغيرة واحدة اليوم.',
      en: 'I feel proud and celebrate even when I finish just one small step today.',
    },
    situationTag: { ar: 'الفخر بالخطوة', en: 'Proud of Tiny Wins' },
    eduComment: {
      high: {
        ar: 'أحسنت! الاحتفال بالخطوات الصغيرة يمنح قلبك طاقة للاستمرار.',
        en: 'Bravo! Cheering for tiny wins gives your heart happy energy to keep going.',
      },
      moderate: {
        ar: 'جرّب أن تعطي نفسك نجمة ذهبية صغيرة على كل محاولة صادقة تقوم بها.',
        en: 'Try giving yourself one tiny mental star for every honest try.',
      },
      low: {
        ar: 'المحاولات الصغيرة تستحق التقدير تماماً مثل الإنجازات الكبيرة!',
        en: 'Small tries deserve proud smiles just as much as big trophies!',
      },
      skipped: {
        ar: 'كل خطوة تبنيها اليوم تستحق «أحسنت!» لطيفة منك.',
        en: 'Every step you take today deserves a gentle “good job!”',
      },
    },
  },
  {
    id: 'U8-08',
    subscaleId: 'mistake_resilience',
    reverse: false,
    text: {
      ar: 'بعد أن أخطئ في لعبة أو واجب، أستطيع أن أسأل نفسي: «ماذا علّمتني هذه المرّة؟».',
      en: 'After making a mistake in a game or task, I can ask: “What did this teach me?”',
    },
    situationTag: { ar: 'التعلّم من التجربة', en: 'Learning Clues' },
    eduComment: {
      high: {
        ar: 'عقلية مستكشف حقيقي! كل تجربة تعطيك مفتاحاً جديداً للمرّة القادمة.',
        en: 'A true explorer’s mindset! Every try hands you a clue for next time.',
      },
      moderate: {
        ar: 'سؤال «ماذا سأغيّر قليلاً؟» يجعل المحاولة الثانية أسهل بكثير.',
        en: 'Asking “What tiny thing will I tweak?” makes try number two so much easier.',
      },
      low: {
        ar: 'لا نلوم أنفسنا عند الخطأ؛ بل نفتّش عن فكرة جديدة مثل المحقّق الصغير.',
        en: 'Instead of blaming yourself, look for one new clue like a friendly detective.',
      },
      skipped: {
        ar: 'سنكتب ملاحظة واحدة من خطأ علّمنا شيئاً في التمرين التالي.',
        en: 'We will jot down one helpful lesson from a tiny slip in the exercise below.',
      },
    },
  },
  {
    id: 'U8-09',
    subscaleId: 'curiosity_exploration',
    reverse: true,
    text: {
      ar: 'أخاف من تجربة الألعاب أو المهام الجديدة لأنني أقلق ألّا أتقنها من المرة الأولى.',
      en: 'I avoid trying new games or tasks because I worry I won’t be good at them on the first try.',
    },
    situationTag: { ar: 'شجاعة البداية', en: 'First-Step Courage' },
    eduComment: {
      high: {
        ar: 'شجاعة دافئة! البداية الجديدة هي أمتع جزء في التعلّم.',
        en: 'Warm courage! Trying something fresh is the most exciting part of learning.',
      },
      moderate: {
        ar: 'من الطبيعي أن نشعر بتردّد بسيط أمام الجديد، ومع أول دقيقة يزول القلق.',
        en: 'A tiny flutter before something new is normal—after one minute it usually fades.',
      },
      low: {
        ar: 'لا أحد يتقن شيئاً من المرة الأولى! اجعل هدفك «أستمتع بالتجربة» وليس «أكون كاملاً».',
        en: 'Nobody masters a new thing on try one—make the goal “have fun trying.”',
      },
      skipped: {
        ar: 'خذ أول خطوة برفقة شخص تشعر بالأمان معه.',
        en: 'Take your first tiny try alongside someone who helps you feel safe.',
      },
    },
  },
  {
    id: 'U8-10',
    subscaleId: 'small_goal_persistence',
    reverse: false,
    text: {
      ar: 'أحاول بناء عادة صغيرة مفيدة كل يوم مثل القراءة لدقائق أو ترتيب ألعابي.',
      en: 'I try to practice one tiny helpful habit each day, like reading a few minutes or tidying toys.',
    },
    situationTag: { ar: 'العادات الإيجابية', en: 'Positive Habits' },
    eduComment: {
      high: {
        ar: 'عمل مذهل! العادات الصغيرة اليومية تشبه أجنحة هادئة تحملك لأحلامك.',
        en: 'Amazing work! Tiny daily habits act like gentle wings carrying you toward dreams.',
      },
      moderate: {
        ar: 'عادة واحدة صغيرة وممتعة تكفي لتشعر بالفخر والإنجاز.',
        en: 'One tiny, fun habit is plenty to feel proud and steady.',
      },
      low: {
        ar: 'اختر عادة صغيرة جداً تستغرق دقيقتين فقط كي تحب القيام بها كل يوم.',
        en: 'Pick a habit so tiny it takes two minutes—easy to smile and do every day.',
      },
      skipped: {
        ar: 'ستختار عادةً صغيرة لطيفة في خطة الفصل لتجرّبها غداً.',
        en: 'You will get to pick one tiny habit in the chapter plan to try tomorrow.',
      },
    },
  },
];

export function computeChildChapter6Score(
  answers: Record<string, LikertValue>,
): ChildChapterScoreResult<ChildChapter6SubscaleId> {
  return computeChildPositiveChapterScore({
    chapterId: CHILD_CHAPTER6_ID,
    schemaKey: CHILD_CHAPTER6_SCHEMA_KEY,
    subscales: CHILD_CHAPTER6_SUBSCALES,
    subscaleOrder: CHILD_CHAPTER6_SUBSCALE_ORDER,
    questions: CHILD_CHAPTER6_QUESTIONS,
    answers,
    evaluation: {
      high: {
        headline: {
          ar: 'مستكشف صغير يبني طريقه خطوةً خطوة!',
          en: 'A Little Explorer Building Your Path Step by Step!',
        },
        body: {
          ar: 'تظهر إجاباتك فضولاً جميلاً نحو التعلّم، وقدرة طيبة على تقسيم الحلم إلى خطوات صغيرة، ونظرة لطيفة للخطأ بوصفه معلّماً مفيداً.',
          en: 'Your answers show joyful curiosity, steady skill turning dreams into small steps, and a kind view of mistakes as teachers.',
        },
      },
      moderate: {
        headline: {
          ar: 'خطوات متوازنة نحو أحلامك الصغيرة',
          en: 'Balanced Steps Toward Your Small Dreams',
        },
        body: {
          ar: 'أنت تمضي بشكل جيد! ومع استخدام «سُلّم الخطوات الثلاث» وكلمة «بَعْد» السحرية، ستصبح المحاولات الجديدة أسهل وأمتع.',
          en: 'You are doing nicely! With the Three-Step Ladder and the magic word “YET,” new tries will feel lighter and more fun.',
        },
      },
      low: {
        headline: {
          ar: 'جناحان صغيران يتعلّمان الطيران بهدوء',
          en: 'Little Wings Learning to Fly Calmly',
        },
        body: {
          ar: 'قد تتردّد أمام المهام الجديدة أو تحزن سريعاً عند الخطأ — لا تقلق أبداً! كل طائر شجاع تعلّم الطيران بالتجربة اللطيفة والخطوات الصغيرة.',
          en: 'New tasks can feel scary and mistakes can sting—never worry! Every brave little bird learns to fly one gentle flap at a time.',
        },
      },
      unanswered: {
        headline: {
          ar: 'سلّم أحلامك الصغيرة جاهز للتجربة',
          en: 'Your Small-Dreams Ladder Is Ready',
        },
        body: {
          ar: 'أجب عن الأسئلة القصيرة عندما تستعد لنرسم خطوتك الصغيرة الأولى اليوم.',
          en: 'Answer the short questions whenever ready to map your very first tiny step today.',
        },
      },
    },
  });
}

export const CHILD_CHAPTER6_BOOK: ChildChapterBookPack = {
  chapterNumber: 6,
  chapterId: CHILD_CHAPTER6_ID,
  schemaKey: CHILD_CHAPTER6_SCHEMA_KEY,
  badge: {
    ar: 'الفصل 6 · نسخة الأطفال التمهيدية',
    en: 'Chapter 6 · Kid Bridge Edition',
  },
  title: {
    ar: 'أحلامي الصغيرة وبناء طريقي خطوةً خطوة',
    en: 'My Small Dreams & Building My Path Step by Step',
  },
  subtitle: {
    ar: 'الفضول الجميل، العادات الإيجابية، والابتسام للخطأ كمعلّم لطيف',
    en: 'Bright curiosity, tiny positive habits, and smiling at mistakes as teachers',
  },
  heroIllustration: 'flying_bird',
  exerciseIllustration: 'step_ladder',
  openingThought: {
    ar: 'كل جبلٍ كبير يُصعد بخطوةٍ صغيرة واحدة في كل مرّة.',
    en: 'Every tall hill is climbed one tiny, steady step at a time.',
  },
  openingLetter: (name) => ({
    ar: `يا مستكشفي الصغير ${name}، لا تحتاج أن تعرف اليوم كل ما ستكونه عندما تكبر! يكفي أن تستمتع بما يثير فضولك الآن، وتبني عادةً صغيرة لطيفة، وتتذكّر أن كل مرّة تخطئ فيها هي مرّة يتدرّب فيها عقلك ليصبح أقوى وأذكى. ابنِ طريقك بخطوات خفيفة ومفرحة.`,
    en: `Dear little explorer ${name}, you do not need to figure out everything you will be when you grow up today! It is enough to enjoy what sparks your curiosity right now, build one tiny happy habit, and remember every mistake is just your brain practicing. Build your path one joyful step at a time.`,
  }),
  dialogueTitle: {
    ar: 'كيف أحوّل حلمي الصغير إلى خطوة أقوم بها اليوم؟',
    en: 'How Do I Turn My Small Dream Into a Step Today?',
  },
  guidanceTalk: {
    ar: 'الحلم الصغير يشبه سُلّماً من ثلاث درجات سهلة: الدرجة الأولى هي أن أجرب لدقائق قليلة. الدرجة الثانية هي أن أخطئ وأبتسم وأعدّل قليلاً. والدرجة الثالثة هي أن أعود غداً لخطوة صغيرة جديدة. هكذا تتحوّل الفكرة الصغيرة إلى مهارة جميلة!',
    en: 'A small dream works like a ladder with three easy stairs: Step 1 is trying for a few minutes. Step 2 is making a tiny slip, smiling, and tweaking it. Step 3 is coming back tomorrow for one more little step. That is how ideas bloom into real skills!',
  },
  companionLetter: (name) => ({
    ar: `يا ${name}، حين تشعر أنك لم تنجح بسرعة، أضف كلمةً سحرية واحدة إلى جملتك: «أنا لا أتقن هذا... بَعْد!». هذه الكلمة تفتح الباب للمستقبل وتُهدّئ قلبك، لأنها تذكّرك أنك ما زلت تتعلّم وتكبر.`,
    en: `${name}, whenever something does not click right away, add one magic word to your sentence: “I cannot do this… YET!” That little word keeps the door wide open and reminds your heart you are still growing.`,
  }),
  gentleDialogue: [
    {
      speaker: { ar: 'صوتي المستعجل', en: 'My Impatient Voice' },
      line: {
        ar: 'لقد أخطأت في الرسمة مرّتين! يبدو أنني لن أتعلّم أبداً.',
        en: 'I messed up this drawing twice! I guess I will never learn.',
      },
    },
    {
      speaker: { ar: 'صوتي المستكشف', en: 'My Explorer Voice' },
      line: {
        ar: 'أنا لا أتقنها بَعْد! المحاولتان علّمتاني كيف أرسم الخط بشكل أسهل في المرّة الثالثة.',
        en: 'I haven’t mastered it YET! Those two tries taught me an easier way to draw the line.',
      },
    },
    {
      speaker: { ar: 'صوتي المستعجل', en: 'My Impatient Voice' },
      line: {
        ar: 'ماذا لو تعبتُ قبل أن أكمل كل شيء؟',
        en: 'What if I get tired before finishing it all?',
      },
    },
    {
      speaker: { ar: 'صوتي المستكشف', en: 'My Explorer Voice' },
      line: {
        ar: 'آخذ استراحة صغيرة وأكمل درجة واحدة فقط الآن؛ الخطوات الصغيرة تصل دائماً.',
        en: 'I’ll take a tiny break and finish just one step now—small steps always arrive.',
      },
    },
  ],
  exercises: [
    {
      id: 'ch6-step-ladder',
      illustrationKey: 'step_ladder',
      title: {
        ar: 'سُلّم الخطوات الثلاث',
        en: 'My Three-Step Ladder',
      },
      duration: { ar: '5 دقائق ممتعة', en: '5 fun minutes' },
      goal: {
        ar: 'تحويل حلم أو مهارة صغيرة إلى ٣ خطوات واضحة وسهلة.',
        en: 'Turn one small dream or skill into 3 easy, doable stairs.',
      },
      steps: [
        { ar: 'اكتب أعلى السّلّم مهارةً صغيرة تحب أن تتعلّمها.', en: 'Write one tiny skill you want to learn at the top of the ladder.' },
        { ar: 'اكتب خطوة الدرجة الأولى (مدّتها ٥ دقائق فقط اليوم).', en: 'Write Step 1 (something that takes just 5 minutes today).' },
        { ar: 'اكتب الخطوة الثانية والثالثة وضع نجمة عند إتمام كل خطوة.', en: 'Add Steps 2 and 3, and draw a little star when you complete each!' },
      ],
      writePrompt: {
        ar: 'حلمي الصغير وخطواتي الثلاث هي...',
        en: 'My small dream and 3 steps are…',
      },
    },
    {
      id: 'ch6-mistake-notebook',
      illustrationKey: 'flying_bird',
      title: {
        ar: 'دفتر الأخطاء التي علّمتني',
        en: 'My Mistakes-That-Taught-Me Notebook',
      },
      duration: { ar: '4 دقائق لطيفة', en: '4 gentle minutes' },
      goal: {
        ar: 'اكتشاف أن كل خطأ صغير يحمل درساً مفيداً يقرّبنا من النجاح.',
        en: 'Spot the helpful clue tucked inside every tiny slip.',
      },
      steps: [
        { ar: 'اذكر خطأً صغيراً حدث معك هذا الأسبوع في لعبة أو واجب.', en: 'Name one tiny slip from a game or task this week.' },
        { ar: 'اكتب شيئاً واحداً تعلّمته من هذا الموقف.', en: 'Write down one helpful clue it taught you.' },
        { ar: 'قل لنفسك مبتسماً: «شكراً لهذا الخطأ اللطيف، لقد علّمني!».', en: 'Smile and say: “Thanks, little mistake—you helped me learn!”' },
      ],
      writePrompt: {
        ar: 'خطأ علّمني شيئاً مفيداً هو...',
        en: 'A small mistake that taught me something useful is…',
      },
    },
  ],
  tipsTitle: {
    ar: 'نصائح صغيرة لبناء عادات جميلة',
    en: 'Tiny Tips for Building Happy Habits',
  },
  tips: [
    {
      ar: 'ابدأ بعادة صغيرة جداً (دقيقتان أو ٣ دقائق) كي تصبح ممتعة وسهلة.',
      en: 'Start with a tiny 2-minute habit so it feels fun and light.',
    },
    {
      ar: 'استعمل كلمة «بَعْد» كلما شعرت بصعوبة شيء جديد.',
      en: 'Add the magic word “YET” whenever something new feels tricky.',
    },
    {
      ar: 'اطلب المساعدة عندما تتعثّر — السؤال دليل شجاعة وذكاء.',
      en: 'Ask for help when you get stuck—questions show real curiosity and bravery.',
    },
    {
      ar: 'احتفل بمحاولتك الصادقة وليس فقط بالنتيجة النهائية.',
      en: 'Celebrate your honest try, not just the finished result.',
    },
  ],
  miniDialogues: [
    {
      situation: { ar: 'عندما تصعب عليك لعبة أو مسألة', en: 'When a puzzle or game feels hard' },
      insteadOf: { ar: 'أنا لا أفهم، سأتوقّف!', en: 'I don’t get it, I quit!' },
      trySaying: { ar: 'سأقسمها خطوتين وأجرّب الخطوة الأولى فقط.', en: 'I’ll split it into two small steps and try step one.' },
    },
    {
      situation: { ar: 'عندما تنسى خطوة وتضطر للإعادة', en: 'When you miss a step and restart' },
      insteadOf: { ar: 'أضعتُ وقتي كلّه.', en: 'I wasted all my time.' },
      trySaying: { ar: 'الآن أصبحتُ أسرع وأعرف الطريق أكثر من المرة السابقة!', en: 'Now I know the trick and can try even smoother!' },
    },
  ],
  story: {
    title: {
      ar: 'حدوتة: العصفور الصغير وتعلّم الطيران خطوةً خطوة',
      en: 'Story: The Little Bird Learning to Fly One Flap at a Time',
    },
    body: {
      ar: 'كان العصفور الصغير «زقزوق» يحلم أن يطير فوق الشجرة الكبيرة. في أول محاولة، قفز من الغصن الصغير فهبط فوراً على العشب الناعم! خجل قليلاً وقال لأمه: «أجنحتي لا تعمل». ابتسمت أمه وقالت: «أجنحتك تتدرّب يا صغيري! في المرة الأولى نجرّب قفزة، وفي الثانية رفرفة، وفي الثالثة نحلّق». عاد زقزوق في اليوم التالي، وتدرّب على رفرفتين فقط، ثم ثلاث، وكان يضحك كلما سقط على العشب. وبعد أيام قليلة، فتح جناحيه فحملته نسمة دافئة عالياً فوق الشجرة كلّها، وهتف بفرح: «كل قفزة صغيرة كانت تقرّبني من السماء!».',
      en: 'Little Pip dreamed of flying above the big green tree. On his very first try, he hopped off a low twig and plopped right onto the soft grass! Embarrassed, he told his mom, “My wings don’t work.” His mom smiled warmly: “Your wings are practicing, sweetheart! First a hop, then a flap, then soaring.” The next day Pip practiced just two tiny flaps, laughing every time he tumbled into the grass. A few days later, a warm breeze lifted him right over the tall treetop, and he cheered, “Every tiny hop carried me closer to the sky!”',
    },
    moral: {
      ar: 'الرسالة اللطيفة: لا أحد يطير من أول قفزة؛ التجربة اللطيفة والخطوات الصغيرة هي الأجنحة الحقيقية.',
      en: 'Gentle lesson: Nobody soars on try one—kind practice and tiny steps are your real wings.',
    },
  },
  motivationalThoughts: [
    { ar: 'أنا لا أعرف هذا بَعْد… لكنني أتعلّم!', en: 'I do not know this YET… I am learning!' },
    { ar: 'خطوتي الصغيرة اليوم تصنع فرحتي غداً.', en: 'My small step today builds my happy tomorrow.' },
    { ar: 'كل خطأ لطيف يعطيني فكرة جديدة وأذكى.', en: 'Every gentle mistake hands me a smarter new clue.' },
  ],
};
