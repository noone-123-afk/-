import type { LikertValue } from '../types/platform.ts';
import {
  computeChildPositiveChapterScore,
  type ChildChapterBookPack,
  type ChildChapterScoreResult,
  type ChildQuestionDef,
  type ChildSubscaleDef,
} from './childChapterTypes.ts';

export const CHILD_CHAPTER8_ID = 'ext-ab';
export const CHILD_CHAPTER8_SCHEMA_KEY = 'chapter_8';

export type ChildChapter8SubscaleId =
  | 'belonging_acceptance'
  | 'difference_comfort'
  | 'friendly_initiation';

export const CHILD_CHAPTER8_SUBSCALE_ORDER: ChildChapter8SubscaleId[] = [
  'belonging_acceptance',
  'difference_comfort',
  'friendly_initiation',
];

export const CHILD_CHAPTER8_SUBSCALES: Record<
  ChildChapter8SubscaleId,
  ChildSubscaleDef<ChildChapter8SubscaleId>
> = {
  belonging_acceptance: {
    id: 'belonging_acceptance',
    label: {
      ar: 'الشعور بالانتماء والقبول',
      en: 'Belonging & Feeling Welcome',
    },
    description: {
      ar: 'إحساس الطفل أن له مكاناً دافئاً ومرحَّباً به في البيت والمدرسة وبين أقرانه.',
      en: 'Feeling welcome and included with a cozy place at home, school, and in groups.',
    },
    highNote: {
      ar: 'تشعر بانتماء لطيف ومريح، وتعرف أن لوجودك مكاناً مرحَّباً به في مجموعتك.',
      en: 'You feel warmly welcome and know you have a real spot in your group.',
    },
    moderateNote: {
      ar: 'في يومك أماكن تشعر فيها بالانتماء الجميل، وبعض المجموعات الجديدة تحتاج وقتاً فقط لتألفك.',
      en: 'You already have cozy spots where you belong—new groups just take a little time to warm up.',
    },
    lowNote: {
      ar: 'إن شعرت بالوحدة أحياناً، فتذكّر أن قيمتك لا تنقص أبداً، ومكانك الدافئ موجود ويمكن بناؤه.',
      en: 'Feeling lonely sometimes never shrinks your worth—warm belonging can always be built.',
    },
  },
  difference_comfort: {
    id: 'difference_comfort',
    label: {
      ar: 'تقبّل الاختلاف والتفرّد',
      en: 'Comfort With Being Different',
    },
    description: {
      ar: 'الارتياح لكون لكل طفل طريقته وألوانه واهتماماته دون خوف من أن يُرفض بسبب الاختلاف.',
      en: 'Feeling okay that every kid has unique tastes and pace without fearing rejection.',
    },
    highNote: {
      ar: 'تفرح بتفرّدك وتقبل اختلاف غيرك أيضاً، كحديقة ملوّنة مليئة بأزهار جميلة!',
      en: 'You enjoy being unique and welcome others’ differences—just like a colorful garden!',
    },
    moderateNote: {
      ar: 'ترتاح لاختلافك في كثير من الأوقات، وتذكّر دائماً أن التنوّع يجعل اللعب أمتع.',
      en: 'You feel comfy being different often—variety makes every group brighter.',
    },
    lowNote: {
      ar: 'اختلافك لا يقلّل من قيمتك أبداً؛ الزهرة البنفسجية تزيّن الحديقة مثل الوردة الحمراء تماماً.',
      en: 'Being different never lowers your worth—a purple flower brightens the garden just as much.',
    },
  },
  friendly_initiation: {
    id: 'friendly_initiation',
    label: {
      ar: 'المبادرة الودية للتواصل',
      en: 'Friendly Hello Bridges',
    },
    description: {
      ar: 'القدرة على مدّ جسر تحية بسيط مثل الابتسامة أو «مرحباً» أو دعوة هادئة للعب.',
      en: 'Building small hello bridges—a smile, a wave, or a gentle invite to join in.',
    },
    highNote: {
      ar: 'تمتلك جسراً دافئاً للتواصل! ابتسامتك وكلمتك الطيبة تقرّب القلوب بسرعة.',
      en: 'You build warm hello bridges! A small smile and kind word open doors gently.',
    },
    moderateNote: {
      ar: 'تبادر بالتحية حين تشعر بالارتياح، وكل كلمة «مرحباً» صغيرة تمنحك شجاعة جديدة.',
      en: 'You say hello when you feel comfy, and each tiny wave builds even more courage.',
    },
    lowNote: {
      ar: 'ابدأ بخطوة صغيرة جداً: ابتسامة أو تلويح لطيف باليد دون حاجة لكلام طويل.',
      en: 'Start super small—a soft smile or tiny wave counts as a wonderful hello bridge.',
    },
  },
};

export const CHILD_CHAPTER8_QUESTIONS: ChildQuestionDef<ChildChapter8SubscaleId>[] = [
  {
    id: 'AB-1',
    subscaleId: 'belonging_acceptance',
    reverse: true,
    text: {
      ar: 'أشعر أحياناً أنني سأُترك وحدي في المدرسة أو اللعب إذا عرف الآخرون كيف أشعر أو أفكر.',
      en: 'I sometimes worry I will be left out at school or play if others see how I really feel or think.',
    },
    situationTag: { ar: 'الشعور بالقبول', en: 'Feeling Welcome' },
    eduComment: {
      high: {
        ar: 'طمأنينة جميلة! أنت تشعر أنك مقبول ومحبوب كما أنت تماماً.',
        en: 'Lovely reassurance! You feel welcome and accepted just as you are.',
      },
      moderate: {
        ar: 'من الطبيعي أن نتردّد أحياناً في المجموعات الكبيرة، ومع شخص لطيف واحد يزداد الأمان.',
        en: 'It is normal to feel unsure in big groups—one kind buddy makes it feel warm.',
      },
      low: {
        ar: 'مشاعرك وأفكارك لا تخيف الصديق الطيب؛ تستحق مكاناً يرحّب بك كما أنت.',
        en: 'Your feelings never push real friends away—you deserve a place that welcomes you.',
      },
      skipped: {
        ar: 'سنرسم معاً «بطاقة الأماكن التي أرتاح فيها» لتتذكّر أماكن الدفء حولك.',
        en: 'Our Cozy Places Card will help highlight the spots where you feel welcome.',
      },
    },
  },
  {
    id: 'AB-2',
    subscaleId: 'friendly_initiation',
    reverse: true,
    text: {
      ar: 'عندما أكون في مجموعة جديدة، أبتعد بصمت وأشعر أنه صعب جداً أن أقول «مرحباً».',
      en: 'When I join a new group, I pull away quietly and find it very hard to say “hello.”',
    },
    situationTag: { ar: 'المجموعات الجديدة', en: 'New Groups' },
    eduComment: {
      high: {
        ar: 'مبادرة لطيفة! قلبك يستطيع مدّ جسر صغير حتى وسط الوجوه الجديدة.',
        en: 'Kind bravery! Your heart can reach across even in a brand-new group.',
      },
      moderate: {
        ar: 'الخجل في أول دقائق أمر طبيعي جداً؛ ابدأ بتلويح بسيط أو جلوس قريب.',
        en: 'Shyness for the first few minutes is very normal—start with a tiny wave.',
      },
      low: {
        ar: 'لا تحتاج للحديث الطويل؛ كلمة «مرحباً» واحدة أو ابتسامة هي أجمل جسر.',
        en: 'No long speech needed—one tiny “hi” or smile builds a lovely bridge.',
      },
      skipped: {
        ar: 'ستجد خطوات «جسر التحية» السهلة داخل تدريبات هذا الفصل.',
        en: 'Easy steps for The Hello Bridge wait inside this chapter’s exercise.',
      },
    },
  },
  {
    id: 'AB-3',
    subscaleId: 'belonging_acceptance',
    reverse: true,
    text: {
      ar: 'إذا لم يلعب معي صديق فوراً، أظنّ أن الجميع لا يحبّونني أو أن فيّ خطأ ما.',
      en: 'If a friend cannot play right away, I think nobody likes me or something is wrong with me.',
    },
    situationTag: { ar: 'قراءة الموقف بلطف', en: 'Kind Explanations' },
    eduComment: {
      high: {
        ar: 'تفكير متوازن وحكيم! أنت تعرف أن الانشغال لا يعني الرفض أبداً.',
        en: 'Balanced thinking! You know being busy rarely means someone rejects you.',
      },
      moderate: {
        ar: 'أحياناً يرفض الطفل اللعبة لأنه متعب أو مشغول بواجب، لا بسببك أنت.',
        en: 'Often a friend is just tired or busy with a task—not turning away from you.',
      },
      low: {
        ar: 'ليس فيك أي خطأ يا بطل؛ فكّر في سببين بسيطين آخرين غير «لا يحبونني».',
        en: 'Nothing is wrong with you—try imagining two simple reasons besides “they don’t like me.”',
      },
      skipped: {
        ar: 'يمكنك تذكّر ذلك كلما شعرت بالضيق في الفسحة أو اللعب.',
        en: 'Keep that gentle reminder close during recess or playtime.',
      },
    },
  },
  {
    id: 'AB-4',
    subscaleId: 'difference_comfort',
    reverse: true,
    text: {
      ar: 'أخفي هواياتي أو طريقتي المختلفة لأنني أعتقد أن الأطفال الآخرين لن يفهموها.',
      en: 'I hide my hobbies or my different way of doing things because I worry others won’t understand.',
    },
    situationTag: { ar: 'الاحتفاء بالاختلاف', en: 'Celebrating Differences' },
    eduComment: {
      high: {
        ar: 'ثقة جميلة بتفرّدك! الاختلاف يضيف ألواناً جديدة لكل مجموعة.',
        en: 'Warm confidence! Being unique adds bright new colors to every group.',
      },
      moderate: {
        ar: 'مشاركة هوايتك مع شخص واحد لطيف بداية رائعة ومريحة.',
        en: 'Sharing your hobby with one kind listener is a cozy place to start.',
      },
      low: {
        ar: 'الأشياء المختلفة التي تحبها ليست غريبة — هي زهرتك الخاصة في الحديقة!',
        en: 'The unique things you love are not strange—they are your own special flower!',
      },
      skipped: {
        ar: 'ستحب حدوتة الزهرة المختلفة في نهاية هذا الفصل.',
        en: 'You will love the story of the different-colored flower at the end of this chapter.',
      },
    },
  },
  {
    id: 'AB-5',
    subscaleId: 'friendly_initiation',
    reverse: true,
    text: {
      ar: 'يصعب عليّ أن أطلب الانضمام إلى لعبة وأفضّل أن أنتظر وحدي حتى يناديني أحد.',
      en: 'It feels hard to ask to join a game, so I wait alone hoping someone calls me over.',
    },
    situationTag: { ar: 'دعوة للعب', en: 'Joining a Game' },
    eduComment: {
      high: {
        ar: 'شجاعة دافئة! السؤال البسيط «هل يمكنني اللعب؟» يفتح أبواباً ممتعة.',
        en: 'Warm courage! A simple “Can I play too?” opens joyful doors.',
      },
      moderate: {
        ar: 'كثير من الأطفال يكونون سعداء بأن تسألهم؛ جرّب أن تسأل بابتسامة صغيرة.',
        en: 'Lots of kids are glad when you ask—try once with a calm little smile.',
      },
      low: {
        ar: 'لا بأس إن تردّدت؛ يمكنك التدريب في البيت مع أهلك على جملة الانضمام البسيطة.',
        en: 'Shyness is okay—practice a friendly joining line at home with family first.',
      },
      skipped: {
        ar: 'الخطوة الأولى تأتي بهدوء عندما تشعر بالأمان.',
        en: 'Your first gentle step comes smoothly when you feel ready.',
      },
    },
  },
  {
    id: 'AB-6',
    subscaleId: 'difference_comfort',
    reverse: true,
    text: {
      ar: 'عندما أختلف مع المجموعة في لعبة أو رأي، أغضب بسرعة أو أسكت تماماً وأشعر أنني غريب.',
      en: 'When my idea differs from the group, I either get upset quickly or go totally quiet feeling out of place.',
    },
    situationTag: { ar: 'الاختلاف الهادئ', en: 'Calm Disagreements' },
    eduComment: {
      high: {
        ar: 'هدوء رائع! تعرف أن الاختلاف في الرأي شيء طبيعي ولا يفصلنا عن المجموعة.',
        en: 'Lovely calm! Different ideas are normal and do not mean you do not belong.',
      },
      moderate: {
        ar: 'نفس بطيء واحد يساعدنا على قول فكرتنا بهدوء أو قبول الدور التالي.',
        en: 'One slow breath helps share your idea kindly or enjoy the next turn.',
      },
      low: {
        ar: 'اختلاف رأيك لا يجعلك غريباً؛ كثير من أجمل الألعاب تبدأ بفكرتين مختلفتين!',
        en: 'Having a different idea never makes you odd—fun games blend two ideas!',
      },
      skipped: {
        ar: 'لا بأس؛ سنتدرّب معاً على عبارات تواصل بسيطة ولطيفة.',
        en: 'No worries—we will practice easy friendly phrases together.',
      },
    },
  },
  {
    id: 'AB-7',
    subscaleId: 'belonging_acceptance',
    reverse: true,
    text: {
      ar: 'أحياناً أنسحب من المجموعة لأرى إن كان أحد سيلاحظ غيابي أو يسأل عنّي.',
      en: 'Sometimes I step away quietly just to see if anyone notices or comes looking for me.',
    },
    situationTag: { ar: 'الشعور بالأهمية', en: 'Knowing I Matter' },
    eduComment: {
      high: {
        ar: 'جميل! أنت تعبّر عمّا تريده بكلمات واضحة بدلاً من الانسحاب الصامت.',
        en: 'So healthy! You use clear words instead of quiet vanishing tests.',
      },
      moderate: {
        ar: 'قول «أريد أن أجلس معكم» أسهل وأسعد لك من الانتظار بعيداً.',
        en: 'Saying “Can I sit with you?” feels much warmer than waiting far away.',
      },
      low: {
        ar: 'أنت مهم وتستحق أن تُرى؛ أخبر معلّمتك أو صديقك بلطف عندما تحتاج رفقة.',
        en: 'You matter deeply—let a friend or teacher know warmly when you want company.',
      },
      skipped: {
        ar: 'تذكّر دائماً أن حضورك يضيف قيمة للبيت والفصل.',
        en: 'Always remember your presence brings warmth to home and class.',
      },
    },
  },
  {
    id: 'AB-8',
    subscaleId: 'friendly_initiation',
    reverse: false,
    text: {
      ar: 'أستطيع أن أبدأ كلاماً لطيفاً مع زميل أو أشرح سوء فهم صغير بهدوء.',
      en: 'I can start a friendly chat with a classmate or clear up a tiny misunderstanding calmly.',
    },
    situationTag: { ar: 'جسور التواصل', en: 'Communication Bridges' },
    eduComment: {
      high: {
        ar: 'بانِي جسور رائع! كلماتك الهادئة تجعل الفصل مكاناً أجمل للجميع.',
        en: 'A wonderful bridge builder! Your calm words make the group warmer for all.',
      },
      moderate: {
        ar: 'ابدأ بسؤال بسيط مثل: «ما لعبتك المفضّلة؟» أو «ماذا رسمت اليوم؟».',
        en: 'Start with a light question like “What’s your favorite game?” or “Cool drawing!”',
      },
      low: {
        ar: 'سؤال واحد قصير يكفي لبناء جسر تواصل لطيف ومريح.',
        en: 'Just one short friendly question builds a bright, cozy bridge.',
      },
      skipped: {
        ar: 'ستجد أمثلة سهلة لبداية الكلام في تمرين «جسر التحية».',
        en: 'You will find easy conversation starters inside The Hello Bridge.',
      },
    },
  },
  {
    id: 'AB-9',
    subscaleId: 'difference_comfort',
    reverse: true,
    text: {
      ar: 'أشعر بالحرج إذا كانت عندي سرعة أو طريقة تعلّم مختلفة عن أصدقائي في الصف.',
      en: 'I feel embarrassed if I learn at a different pace or do things differently from classmates.',
    },
    situationTag: { ar: 'سرعتي الخاصة', en: 'My Own Pace' },
    eduComment: {
      high: {
        ar: 'فهم رائع! كل طفل يزهر في وقته وبالطريقة التي تناسبه.',
        en: 'Lovely wisdom! Every child blooms at their own pace and season.',
      },
      moderate: {
        ar: 'لا توجد سرعة واحدة «صحيحة» للتعلّم؛ الأهم أن نفهم بهدوء وفرح.',
        en: 'There is no single “right” speed—learning calmly and joyfully matters most.',
      },
      low: {
        ar: 'بعض الأزهار تتفتّح صباحاً وبعضها عصراً، وكلها جميلة في الحديقة!',
        en: 'Some flowers open in the morning and some in the afternoon—every one is lovely!',
      },
      skipped: {
        ar: 'لا بأس أبداً؛ تذكّر أن سرعتك الخاصة مثالية لك.',
        en: 'Take heart—your own pace is completely right for you.',
      },
    },
  },
  {
    id: 'AB-10',
    subscaleId: 'belonging_acceptance',
    reverse: false,
    text: {
      ar: 'أشعر بالانتماء في بيتي أو صفّي حتى لو كنت أختلف في بعض الأشياء عن الآخرين.',
      en: 'I feel like I belong at home or in my class even when I am different in some ways.',
    },
    situationTag: { ar: 'بيتي وصفّي الدافئ', en: 'Home & Class Warmth' },
    eduComment: {
      high: {
        ar: 'يا له من انتماء دافئ! قلبك يعرف أن الاختلاف والقبول يسيران معاً.',
        en: 'What warm belonging! Your heart knows difference and welcome live side by side.',
      },
      moderate: {
        ar: 'اجعل الأماكن التي ترتاح فيها أقرب إليك وشارك فيها ابتسامتك كل يوم.',
        en: 'Keep your cozy places close and bring your warm smile there every day.',
      },
      low: {
        ar: 'تستحق مكاناً تشعر فيه بالترحيب؛ تحدّث مع والديك أو معلمتك لنساعدك في بناءه.',
        en: 'You deserve a place that welcomes you—talk with parents or a teacher to grow it.',
      },
      skipped: {
        ar: 'أكمل «بطاقة الأماكن التي أرتاح فيها» لتتذكّر دائماً أين تشعر بالطمأنينة.',
        en: 'Fill your Cozy Places Card to remember where your heart rests easiest.',
      },
    },
  },
];

export function computeChildChapter8Score(
  answers: Record<string, LikertValue>,
): ChildChapterScoreResult<ChildChapter8SubscaleId> {
  return computeChildPositiveChapterScore({
    chapterId: CHILD_CHAPTER8_ID,
    schemaKey: CHILD_CHAPTER8_SCHEMA_KEY,
    subscales: CHILD_CHAPTER8_SUBSCALES,
    subscaleOrder: CHILD_CHAPTER8_SUBSCALE_ORDER,
    questions: CHILD_CHAPTER8_QUESTIONS,
    answers,
    evaluation: {
      high: {
        headline: {
          ar: 'زهرة جميلة في حديقة متعاونة ومرحّبة!',
          en: 'A Bright Flower in a Caring, Welcoming Garden!',
        },
        body: {
          ar: 'تظهر إجاباتك شعوراً طيباً بالانتماء، وارتياحاً للاختلاف والتفرّد، وقدرة ودودة على مدّ جسور التحية والتواصل مع الآخرين.',
          en: 'Your answers show warm belonging, comfort with being unique, and friendly skill building hello bridges with others.',
        },
      },
      moderate: {
        headline: {
          ar: 'جسور لطيفة تكبر مع كل كلمة «مرحباً»',
          en: 'Gentle Bridges Growing With Every Hello',
        },
        body: {
          ar: 'أنت تشعر بالانتماء في أماكن جميلة، وأحياناً تتردّد في المجموعات الجديدة أو عند الاختلاف. خطوة تحية صغيرة تفتح لك أبواباً دافئة!',
          en: 'You belong in lovely spots already and may pause around new groups. One tiny hello step opens warm doors!',
        },
      },
      low: {
        headline: {
          ar: 'تذكّر دائماً: اختلافك لا يقلّل من قيمتك أبداً',
          en: 'Always Remember: Being Different Never Lowers Your Worth',
        },
        body: {
          ar: 'قد تشعر أحياناً بالوحدة أو الغرابة في المجموعة — وهذا شعور إنساني لا يعيبك أبداً. هنا نبنِي معاً «جسر التحية» ونحتفل بزهرتك الخاصة.',
          en: 'Sometimes groups can feel lonely—that never means anything is wrong with you. Together we build gentle bridges and celebrate your special bloom.',
        },
      },
      unanswered: {
        headline: {
          ar: 'حديقة الانتماء وجسر التحية بانتظارك',
          en: 'Your Belonging Garden & Hello Bridge Await',
        },
        body: {
          ar: 'أجب عن الأسئلة البسيطة متى شعرت بالراحة لنرسم أماكنك المريحة وجسرك الودود.',
          en: 'Answer the simple questions whenever ready to map your cozy places and hello bridge.',
        },
      },
    },
  });
}

export const CHILD_CHAPTER8_BOOK: ChildChapterBookPack = {
  chapterNumber: 8,
  chapterId: CHILD_CHAPTER8_ID,
  schemaKey: CHILD_CHAPTER8_SCHEMA_KEY,
  badge: {
    ar: 'الفصل 8 · نسخة الأطفال',
    en: 'Chapter 8 · Child Edition',
  },
  title: {
    ar: 'الانتماء وتقبّل الاختلاف وجسور التواصل',
    en: 'Belonging, Differences & Hello Bridges',
  },
  subtitle: {
    ar: 'كيف أشعر أن لي مكاناً دافئاً وأمدّ جسر تحية لطيف حتى حين أختلف عن غيري',
    en: 'Knowing I have a cozy place and building kind hello bridges even when different',
  },
  heroIllustration: 'garden_flower',
  exerciseIllustration: 'hello_bridge',
  openingThought: {
    ar: 'لو كانت جميع أزهار الحديقة لوناً واحداً لما صارت الحديقة مدهشة؛ لونك المختلف يكمّل جمالها!',
    en: 'If every flower in a garden were the same color, it would never shine as bright—your color completes it!',
  },
  openingLetter: (name) => ({
    ar: `يا زهرتي الجميلة ${name}، ربما شعرت في بعض الأيام بأنك مختلف قليلاً عن بقية الأطفال في المدرسة أو اللعب، أو بأنك تقف وحدك لدقائق قبل أن تبدأ اللعبة. أريد أن أطمئنك بكلمة صادقة: اختلافك لا يقلّل من قيمتك أبداً! كل طفل يملك مكاناً دافئاً ينتمي إليه، وكلمة «مرحباً» واحدة بسيطة قد تصبح جسراً رائعاً نحو صداقة جديدة.`,
    en: `Dear bright friend ${name}, maybe some days you feel a little different from other kids at school or play, or stand quietly for a moment before a game begins. Here is a gentle promise: being different never lowers your worth! Every child has a cozy place to belong, and one tiny “hello” can turn into a joyful bridge toward a new friend.`,
  }),
  dialogueTitle: {
    ar: 'ماذا أفعل عندما أشعر أنني وحيد أو مختلف في المجموعة؟',
    en: 'What Can I Do When I Feel Lonely or Different in a Group?',
  },
  guidanceTalk: {
    ar: 'عندما تشعر بأنك وحيد أو مختلف داخل مجموعة، جرّب ثلاث خطوات هادئة: أولاً، ذكّر نفسك: «أنا مختلف وأنا رائع!». ثانياً، ابحث عن وجه لطيف واحد أو معلم قريب بدلاً من القلق من المجموعة كلها. ثالثاً، مدّ جسراً صغيراً بابتسامة أو جملة: «مرحباً، هل يمكنني أن ألعب؟».',
    en: 'When you feel lonely or different in a group, try three gentle steps: First, remind yourself: “Different is wonderful!” Second, spot one friendly face or caring teacher instead of worrying about the whole crowd. Third, build one tiny bridge with a smile or “Hi, can I join in?”',
  },
  companionLetter: (name) => ({
    ar: `يا ${name}، لا بأس أبداً إن لم تنجح أول محاولة للتواصل؛ في أوقات أخرى يكون الطفل الآخر مشغولاً فقط. جرّب الجلوس في «مكانك المريح» وتذكّر أن قيمتك ثابتة ومضيئة في كل حال.`,
    en: `${name}, it is totally okay if one hello does not turn into a game right away—sometimes others are just busy. Take a cozy pause and remember your worth stays bright no matter what.`,
  }),
  gentleDialogue: [
    {
      speaker: { ar: 'صوتي الخجول', en: 'My Shy Voice' },
      line: {
        ar: 'كلهم يلعبون معاً وأنا مختلف قليلاً... أخاف ألّا يرحّبوا بي.',
        en: 'Everyone is playing together and I feel different… maybe they won’t welcome me.',
      },
    },
    {
      speaker: { ar: 'صوتي الدافئ', en: 'My Warm Voice' },
      line: {
        ar: 'لا يحتاج قلبي أن يقنع الجميع! يكفي أن أبتسم لشخص واحد وأقول: «مرحباً، لعبة جميلة!».',
        en: 'I don’t need the whole crowd—just one friendly face and “Hi, cool game!”',
      },
    },
    {
      speaker: { ar: 'صوتي الخجول', en: 'My Shy Voice' },
      line: {
        ar: 'وماذا أفعل إذا قالوا إن اللعبة اكتملت الآن؟',
        en: 'What if they say the game is full right now?',
      },
    },
    {
      speaker: { ar: 'صوتي الدافئ', en: 'My Warm Voice' },
      line: {
        ar: 'لا يعني ذلك أنهم لا يحبّونني! سأقول: «حسناً، أراكم لاحقاً» وأتجه لمكان آخر مريح أو أستاذتي.',
        en: 'That doesn’t mean they dislike me! I’ll smile, say “Okay, maybe next round!” and check another cozy spot.',
      },
    },
  ],
  exercises: [
    {
      id: 'ch8-hello-bridge',
      illustrationKey: 'hello_bridge',
      title: {
        ar: 'جسر التحية',
        en: 'The Hello Bridge',
      },
      duration: { ar: '4 دقائق سهلة', en: '4 easy minutes' },
      goal: {
        ar: 'تجهيز ٣ خطوات بسيطة للبدء بودّ مع زميل أو مجموعة.',
        en: 'Prepare 3 tiny, easy steps for starting a warm hello.',
      },
      steps: [
        { ar: 'الخطوة ١: ابتسامة صغيرة أو تلويح لطيف باليد.', en: 'Step 1: One gentle smile or tiny friendly wave.' },
        { ar: 'الخطوة ٢: كلمة قصيرة مثل «مرحباً! ماذا تلعبون؟».', en: 'Step 2: A short opener like “Hi! What are you playing?”' },
        { ar: 'الخطوة ٣: عرض لطيف مثل «هل يمكنني المشاركة في الدور القادم؟».', en: 'Step 3: A kind ask like “Can I join the next round?”' },
      ],
      writePrompt: {
        ar: 'جملة التحية التي أشعر بالراحة لقولها هي...',
        en: 'The hello phrase that feels comfiest for me is…',
      },
    },
    {
      id: 'ch8-cozy-places',
      illustrationKey: 'garden_flower',
      title: {
        ar: 'بطاقة الأماكن التي أرتاح فيها',
        en: 'My Cozy Places Card',
      },
      duration: { ar: '5 دقائق دافئة', en: '5 warm minutes' },
      goal: {
        ar: 'تذكّر الأماكن والأشخاص الذين يمنحونك شعور الانتماء والقبول.',
        en: 'Remember the places and faces that make you feel warmly welcome.',
      },
      steps: [
        { ar: 'اكتب مكاناً في البيت تشعر فيه بالأمان والراحة.', en: 'Name one spot at home where you feel cozy and accepted.' },
        { ar: 'اكتب ركناً أو نشاطاً في المدرسة يجعلك تبتسم.', en: 'Name one corner or class activity at school that makes you smile.' },
        { ar: 'اكتب اسم شخص واحد يمكنك الجلوس بقربه حين تشعر بالوحدة.', en: 'Write one warm person you can sit near whenever you feel lonely.' },
      ],
      writePrompt: {
        ar: 'الأماكن التي أشعر فيها بأنني أنتمي هي...',
        en: 'The cozy places where I feel I belong are…',
      },
    },
  ],
  tipsTitle: {
    ar: 'نصائح لطيفة للشعور بالانتماء وتقبّل الاختلاف',
    en: 'Kind Tips for Belonging & Welcoming Differences',
  },
  tips: [
    {
      ar: 'ابتسامة صغيرة تساوي جسر تواصل كاملاً حتى دون كلام كثير.',
      en: 'A small smile builds a whole bridge even without many words.',
    },
    {
      ar: 'تقبّل اختلاف زميلك يجعلك قائداً لطيفاً ومحبوباً في صفّك.',
      en: 'Welcoming a classmate’s differences makes everyone feel safer.',
    },
    {
      ar: 'ابحث عن نشاط تحبه (رسم، مكتبة، كرة) لتلتقي بأطفال يشاركونك شغفك.',
      en: 'Try a club or corner you love to meet kids who share your spark.',
    },
    {
      ar: 'إذا تكرّر شعور الوحدة كثيراً، احكِ لوالديك أو معلمتك — لست وحدك أبداً.',
      en: 'If loneliness visits often, share it with a parent or teacher—you are never alone.',
    },
  ],
  miniDialogues: [
    {
      situation: { ar: 'عندما ترى طفلاً يقف وحيداً في الفسحة', en: 'When you spot a kid standing alone at recess' },
      insteadOf: { ar: 'أتجاهله لأنني لا أعرفه.', en: 'Walk past because I don’t know them.' },
      trySaying: { ar: 'مرحباً! هل تريد أن تلعب معنا أو نجلس قليلاً؟', en: 'Hi! Would you like to play or sit with us?' },
    },
    {
      situation: { ar: 'عندما أشعر أنني مختلف عن الآخرين', en: 'When I feel different from the rest' },
      insteadOf: { ar: 'أتمنى لو كنت أختفي حتى لا يلاحظني أحد.', en: 'Wish I could hide so nobody notices me.' },
      trySaying: { ar: 'كل زهرة مختلفة في لونها، وأنا أزيّن الحديقة بلوني!', en: 'Every flower has its own color, and mine brightens the garden!' },
    },
  ],
  story: {
    title: {
      ar: 'حدوتة: الزهرة المختلفة اللون في الحديقة المتعاونة',
      en: 'Story: The Different-Colored Flower in a Caring Garden',
    },
    body: {
      ar: 'في حديقة مشمسة كانت معظم الأزهار صفراء وبيضاء. وفي طرف الحديقة تفتّحت زهرة صغيرة بلونٍ بنفسجي لامع اسمها «ليلك». نظرت حولها فشعرت بالخجل وقالت: «لوني مختلف… ربما لا أنتمي إلى هنا». سمعتها نحلة لطيفة وقالت: «انتظري قليلاً وانظري كيف تبتسم الفراشات!». وبعد لحظات هبطت فراشة زرقاء وزاهية قرب ليلك وقالت بفرح: «يا إلهي! هذا أجمل لون رأيته اليوم!». ثم مالت الأزهار الصفراء بلطف نحو ليلك وهمست: «نحن سعداء بك! معاً أصبحت حديقتنا تشبه قوس قزح». ومن يومها صارت ليلك تفتح أوراقها كل صباح بثقة وفرح.',
      en: 'In a sunny garden, most flowers were yellow and white. One morning a small bright purple flower named Lila bloomed at the edge. Looking around, she felt shy and whispered, “My color is different… maybe I don’t belong here.” A gentle honeybee buzzed close: “Wait and watch the butterflies!” Moments later a cheerful butterfly landed beside Lila and gasped, “Whoa! Your color is the brightest thing I’ve seen all day!” The yellow flowers leaned kindly toward her and added, “We’re so glad you’re here—together our garden looks like a rainbow!” From that morning on, Lila opened her petals with joyful pride.',
    },
    moral: {
      ar: 'الرسالة اللطيفة: اختلاف لونك ليس سبباً للاختباء؛ إنه السبب الذي يجعل الحديقة أجمل وأغنى.',
      en: 'Gentle lesson: Your different color is never a reason to hide—it is what turns the garden into a rainbow.',
    },
  },
  motivationalThoughts: [
    { ar: 'اختلافي يزيّن المكان ولا يقلّل من قيمتي أبداً.', en: 'My difference brightens the room and never lowers my worth.' },
    { ar: 'كلمة «مرحباً» الصغيرة تبني جسراً جميلاً.', en: 'One small “hello” builds a warm, steady bridge.' },
    { ar: 'لي مكان دافئ ومرحَّب به في هذا العالم.', en: 'I have a cozy, welcome place right here in this world.' },
  ],
};
