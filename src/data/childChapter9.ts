import type { LikertValue } from '../types/platform.ts';
import {
  computeChildPositiveChapterScore,
  type ChildChapterBookPack,
  type ChildChapterScoreResult,
  type ChildQuestionDef,
  type ChildSubscaleDef,
} from './childChapterTypes.ts';

export const CHILD_CHAPTER9_ID = 'emotional-intelligence';
export const CHILD_CHAPTER9_SCHEMA_KEY = 'chapter_9';

export type ChildChapter9SubscaleId =
  | 'emotion_early_awareness'
  | 'safe_self_soothing'
  | 'verbal_expression_help';

export const CHILD_CHAPTER9_SUBSCALE_ORDER: ChildChapter9SubscaleId[] = [
  'emotion_early_awareness',
  'safe_self_soothing',
  'verbal_expression_help',
];

export const CHILD_CHAPTER9_SUBSCALES: Record<
  ChildChapter9SubscaleId,
  ChildSubscaleDef<ChildChapter9SubscaleId>
> = {
  emotion_early_awareness: {
    id: 'emotion_early_awareness',
    label: {
      ar: 'الوعي المبكر بالانفعال',
      en: 'Early Feeling Signals',
    },
    description: {
      ar: 'ملاحظة علامات الغضب أو الإحباط مبكراً في الجسم والقلب قبل أن ترتفع حرارتها.',
      en: 'Spotting early body signs of anger or frustration before they get too big.',
    },
    highNote: {
      ar: 'ملاحظة ذكية! تسمع إشارات جسمك المبكرة مثل سرعة النبض أو شدّ اليدين قبل الانفجار.',
      en: 'Smart noticing! You catch early body clues before feelings grow too loud.',
    },
    moderateNote: {
      ar: 'تلاحظ غضبك أحياناً قبل أن يكبر، ومع مقياس الطقس الداخلي سيصبح أوضح بكثير.',
      en: 'You notice anger early sometimes—the inner weather gauge makes clues even clearer.',
    },
    lowNote: {
      ar: 'الغضب يهمس قبل أن يصرخ! سنتدرّب معاً على ملاحظة حرارته مبكراً بلطف.',
      en: 'Anger whispers before it shouts—we will gently practice spotting early warm clues.',
    },
  },
  safe_self_soothing: {
    id: 'safe_self_soothing',
    label: {
      ar: 'التهدئة الذاتية الآمنة',
      en: 'Safe Calm-Down Skills',
    },
    description: {
      ar: 'تهدئة الجسم والنفس بطرق آمنة مثل التنفّس أو الاستراحة دون إيذاء النفس أو الآخرين.',
      en: 'Calming body and mind safely—breathing or resting—without hurting anyone or yourself.',
    },
    highNote: {
      ar: 'تملُك صندوق أدوات رائع للهدوء يحميك ويحمي من حولك وقت الزعل.',
      en: 'You carry a wonderful calm-down toolbox that keeps you and others safe.',
    },
    moderateNote: {
      ar: 'تهدأ بطرق لطيفة في كثير من الأوقات، وتنفّس البالون الثلاثي سيساعدك أسرع.',
      en: 'You calm down safely often—Triple Balloon Breathing makes cooling down even easier.',
    },
    lowNote: {
      ar: 'كلنا نحتاج مساعدة لنهدأ أحياناً؛ التوقف لثلاث أنفاس يحمي قلبك ويديك.',
      en: 'Everyone needs calm tools sometimes—three gentle breaths protect your heart and hands.',
    },
  },
  verbal_expression_help: {
    id: 'verbal_expression_help',
    label: {
      ar: 'التعبير اللفظي وطلب العون',
      en: 'Using Words & Asking Help',
    },
    description: {
      ar: 'القدرة على قول «أنا غاضب لأنني...» أو طلب مساعدة شخص بالغ موثوق بدل الصراخ.',
      en: 'Using words like “I feel mad because…” or asking a trusted grown-up for help.',
    },
    highNote: {
      ar: 'شجاعة هادئة! كلماتك الواضحة تشرح حاجتك وتساعد الآخرين على فهمك بسرعة.',
      en: 'Calm bravery! Your clear words explain what you need so others can help.',
    },
    moderateNote: {
      ar: 'تحوّل شعورك إلى كلمات في كثير من المواقف، ومع الجملة القصيرة يصبح الأمر أسهل.',
      en: 'You put feelings into words often—a short sentence makes hard moments smoother.',
    },
    lowNote: {
      ar: 'عندما تصبح الكلمات صعبة، اطلب مساعدة دافئة بكلمة واحدة مثل: «أحتاج استراحة».',
      en: 'When words feel stuck, start with one gentle ask: “I need a quiet break.”',
    },
  },
};

export const CHILD_CHAPTER9_QUESTIONS: ChildQuestionDef<ChildChapter9SubscaleId>[] = [
  {
    id: 'E2-01',
    subscaleId: 'emotion_early_awareness',
    reverse: false,
    text: {
      ar: 'ألاحظ في جسمي (مثل سخونة وجهي أو شدّ يديّ) عندما يبدأ الغضب أو الضيق.',
      en: 'I notice body clues (like warm cheeks or tight hands) when anger starts building.',
    },
    situationTag: { ar: 'إشارات الجسم', en: 'Body Clues' },
    eduComment: {
      high: { ar: 'رائع! معرفة إشارات الجسم تساعدك على تهدئة نفسك مبكراً.', en: 'Awesome! Body clues are early helpers that let you cool down sooner.' },
      moderate: { ar: 'لاحظ يديك وكتفيك عندما تنزعج — ستتعلّم قراءتها بسرعة.', en: 'Check your hands and shoulders when upset—you’ll spot clues faster each time.' },
      low: { ar: 'الغضب يترك علامة صغيرة مثل طقس غائم؛ سنرسم مقياس الطقس الداخلي معاً.', en: 'Anger shows tiny weather clues first—we will map them on your weather gauge.' },
      skipped: { ar: 'لا بأس بالتخطّي؛ ستتعرّف على إشارات جسمك بهدوء في التمرين.', en: 'Okay to skip—our exercise makes body clues playful and easy to spot.' },
    },
  },
  {
    id: 'E2-02',
    subscaleId: 'safe_self_soothing',
    reverse: false,
    text: {
      ar: 'عندما أنزعج، أستطيع أخذ نفس بطيء أو شرب الماء لأهدأ دون إيذاء أحد.',
      en: 'When I feel upset, I can take slow breaths or sip water to cool down safely.',
    },
    situationTag: { ar: 'طريقة التهدئة', en: 'Cooling Down' },
    eduComment: {
      high: { ar: 'أحسنت يا بطل! التنفس والماء مفاتيح سريعة لإطفاء حرارة الغضب.', en: 'Bravo! Slow breaths and water are fast, safe ways to cool big heat.' },
      moderate: { ar: 'جميل أنك تعرف طرق تهدئة؛ داوم على تجربتها حتى وأنت هادئ.', en: 'Nice tools—practicing them while calm makes them easy when mad.' },
      low: { ar: 'لا بأس؛ جرّب تنفّس البالون الثلاثي مرّة واحدة اليوم لتتعوّد عليه.', en: 'Try Triple Balloon Breathing once today while calm so it’s ready when needed.' },
      skipped: { ar: 'ستجد خطوات تنفّس البالون البسيطة في هذا الفصل.', en: 'Simple balloon breathing steps wait right inside this chapter.' },
    },
  },
  {
    id: 'E2-03',
    subscaleId: 'emotion_early_awareness',
    reverse: true,
    text: {
      ar: 'أحياناً يفاجئني غضبي فجأة وأشعر أنني لم ألاحظه إلا بعد أن صرخت.',
      en: 'Sometimes anger surprises me suddenly and I only notice it after I shout.',
    },
    situationTag: { ar: 'مفاجأة الغضب', en: 'Sudden Anger' },
    eduComment: {
      high: { ar: 'يا لها من مهارة! تمسك بموجة الغضب قبل أن تصل إلى صوتك.', en: 'Great skill! You catch the anger wave before it reaches your voice.' },
      moderate: { ar: 'الأمر يتحسّن عندما نسأل أنفسنا في نصف اليوم: «ما طقسي الداخلي الآن؟».', en: 'Asking “What is my weather right now?” once a day builds fast awareness.' },
      low: { ar: 'الغضب يشبه ماءً يغلي؛ الملاحظة المبكرة تخفّف حرارته بلطف قبل الفوران.', en: 'Anger warms up like steam—spotting it early lets it out softly.' },
      skipped: { ar: 'كلنا تفاجئنا مشاعرنا أحياناً، والمهم أن نتعلّم بلطف.', en: 'Big feelings surprise everyone sometimes—gentle practice helps.' },
    },
  },
  {
    id: 'E2-04',
    subscaleId: 'verbal_expression_help',
    reverse: false,
    text: {
      ar: 'أستطيع أن أقول بكلمات واضحة: «أنا متضايق لأنني...» بدلاً من رمي الأشياء.',
      en: 'I can say in words “I feel frustrated because…” instead of throwing things.',
    },
    situationTag: { ar: 'كلمات بدل الأذى', en: 'Words Not Harm' },
    eduComment: {
      high: { ar: 'مهارة راقية جداً! كلماتك تعرّف الآخرين بمشاعرك دون أذى.', en: 'So wise! Clear words explain your heart without hurting anyone.' },
      moderate: { ar: 'جملة قصيرة مثل «أنا زعلان الآن» تكفي في البداية حتى تهدأ.', en: 'Even three words—“I feel mad”—are a huge brave start.' },
      low: { ar: 'الغضب ليس عيباً، ولكننا نستخدم الكلمات واليدين الآمنتين للتعبير عنه.', en: 'Feeling mad is normal; safe hands and kind words keep everyone okay.' },
      skipped: { ar: 'سنتدرّب على جمل قصيرة وسهلة لوقت الغضب في الفصل.', en: 'Easy short anger phrases are right inside this chapter.' },
    },
  },
  {
    id: 'E2-05',
    subscaleId: 'safe_self_soothing',
    reverse: true,
    text: {
      ar: 'عندما أغضب جداً، أضرب الطاولة أو أكسر لعبة أو أؤذي نفسي أو غيري.',
      en: 'When I get really mad, I hit objects, break toys, or hurt myself or others.',
    },
    situationTag: { ar: 'سلامة اليدين', en: 'Safe Hands' },
    eduComment: {
      high: { ar: 'حماية رائعة لنفسك ولغيرك! أيدينا الآمنة تصنع فرقاً كبيراً.', en: 'Wonderful care for yourself and others! Safe hands protect everyone.' },
      moderate: { ar: 'جرّب عصر وسادة ناعمة أو الضغط على كرة إسفنجية حين تغضب بشدّة.', en: 'Try squeezing a soft pillow or counting to five when hands feel tight.' },
      low: { ar: 'تذكّر القاعدة الذهبية: «كل المشاعر مسموحة، لكن الأذى ممنوع». اطلب حضناً أو مساعدة بالغة.', en: 'Golden rule: “All feelings are okay; hurting is not.” Reach out to a trusted grown-up.' },
      skipped: { ar: 'إذا شعرت بطاقة غضب كبيرة في يديك، اتجه فوراً لمكان هادئ وأخبر كبيراً.', en: 'If anger feels huge, step into a calm corner and ask a kind adult.' },
    },
  },
  {
    id: 'E2-06',
    subscaleId: 'verbal_expression_help',
    reverse: true,
    text: {
      ar: 'عندما أشعر بالإحباط، أصمت وأغلق على نفسي ولا أخبر أحداً بما يضايقني.',
      en: 'When I feel frustrated, I shut down quietly and tell nobody what bothered me.',
    },
    situationTag: { ar: 'مشاركة الإحباط', en: 'Sharing Frustration' },
    eduComment: {
      high: { ar: 'رائع! مشاركة ما يضايقك تخفّف ثقله عن قلبك الصغير.', en: 'Wonderful! Sharing frustration makes it so much lighter.' },
      moderate: { ar: 'يمكنك أن تقول: «لا أستطيع الشرح الآن، سأحكي بعد خمس دقائق».', en: 'Saying “I’ll talk in five minutes once I cool down” works beautifully.' },
      low: { ar: 'لست مضطراً لكتم الضيق وحدك؛ همسة واحدة لشخص آمن تساعدك كثيراً.', en: 'You never have to hold upset feelings alone—one whisper to a trusted adult helps.' },
      skipped: { ar: 'لا بأس؛ الصمت القصير لتهدئة النفس مفيد قبل الكلام.', en: 'A short calm pause before talking is always okay.' },
    },
  },
  {
    id: 'E2-07',
    subscaleId: 'emotion_early_awareness',
    reverse: false,
    text: {
      ar: 'أعرف الفرق بين «غضب صغير» و«غضب كبير» مثل ألوان إشارة المرور.',
      en: 'I can tell the difference between a “small annoyed” feeling and a “big mad” feeling.',
    },
    situationTag: { ar: 'درجة الغضب', en: 'Anger Levels' },
    eduComment: {
      high: { ar: 'ممتاز! تمييز درجة الشعور يساعدك على اختيار الأداة المناسبة له.', en: 'Awesome! Knowing the size of the feeling helps pick the best calm tool.' },
      moderate: { ar: 'فكّر في ألوان: أخضر هادئ، أصفر متوتّر، وأحمر محتاج استراحة.', en: 'Try traffic colors: green calm, yellow warm, red time for a pause!' },
      low: { ar: 'سنتعرّف معاً على «مقياس الطقس الداخلي» في هذا الفصل ليصبح سهلاً وممتعاً.', en: 'Our inner weather gauge turns feeling sizes into easy pictures.' },
      skipped: { ar: 'ستحب رسم الطقس الداخلي في التمرين العملي.', en: 'You will enjoy coloring your weather gauge in the exercise.' },
    },
  },
  {
    id: 'E2-08',
    subscaleId: 'safe_self_soothing',
    reverse: false,
    text: {
      ar: 'أبتعد قليلاً إلى زاوية هادئة عندما أشعر أنني على وشك الصراخ أو الغضب الشديد.',
      en: 'I step to a quiet spot for a moment when I feel close to shouting or exploding.',
    },
    situationTag: { ar: 'الاستراحة الآمنة', en: 'Safe Cool-Off Spot' },
    eduComment: {
      high: { ar: 'يا لها من حكمة! الابتعاد الهادئ لدقائق علامة شجاعة عالية.', en: 'So wise! Stepping aside to cool off is pure bravery.' },
      moderate: { ar: 'اختر زاوية مريحة في البيت أو الصف لتكون «محطة البخار الهادئ».', en: 'Pick one cozy spot at home as your “gentle steam station.”' },
      low: { ar: 'لا بأس أن تبتعد خطوتين لتهدأ؛ الاستراحة تحميك من كلام تندم عليه.', en: 'Two quiet steps away protect both your heart and your friendships.' },
      skipped: { ar: 'يمكنك اختيار زاوية هدوئك مع أهلك في وقت رائق.', en: 'You can choose your cozy cool-down spot with family calmly.' },
    },
  },
  {
    id: 'E2-09',
    subscaleId: 'verbal_expression_help',
    reverse: false,
    text: {
      ar: 'أستطيع أن أطلب من والدَيّ أو معلمتي مساعدتي عندما يكون غضبي أو حزني كبيراً جداً.',
      en: 'I can ask a parent or teacher for help when my anger or sadness feels too big.',
    },
    situationTag: { ar: 'طلب عون الكبار', en: 'Asking Grown-Ups' },
    eduComment: {
      high: { ar: 'اختيار رائع! طلب المساعدة من شخص دافئ يجعلك أقوى لا أضعف.', en: 'Smart choice! Asking a safe grown-up makes you stronger and calmer.' },
      moderate: { ar: 'يكفي أن تقول: «أحتاج أن تجلس معي قليلاً حتى أهدأ».', en: 'Just saying “Please sit with me until I cool down” works wonders.' },
      low: { ar: 'تذكّر أن الكبار الموثوقين موجودون لمساعدتك في المشاعر الكبيرة.', en: 'Trusted grown-ups are happy to help carry feelings that feel too big.' },
      skipped: { ar: 'الاستعانة بشخص تثق به دائماً خطوة شجاعة ومحمودة.', en: 'Leaning on someone you trust is always a brave step.' },
    },
  },
  {
    id: 'E2-10',
    subscaleId: 'safe_self_soothing',
    reverse: true,
    text: {
      ar: 'أعتقد أن الغضب شعور سيّئ يجعلني طفلاً غير جيّد.',
      en: 'I think feeling angry means I am a bad kid.',
    },
    situationTag: { ar: 'تقبّل الشعور', en: 'Accepting Feelings' },
    eduComment: {
      high: { ar: 'رائع! أنت تعرف أن الغضب شعور طبيعي وليس خطأً فيك.', en: 'Yes! Anger is a natural signal, never proof that you are bad.' },
      moderate: { ar: 'كل إنسان يغضب أحياناً؛ الفرق فقط في الطريقة اللطيفة التي نعبّر بها عنه.', en: 'Everyone gets mad—what matters is handling it gently and safely.' },
      low: { ar: 'يا صغيري، الغضب رسالة طبيعية تقول: «شيء أزعجني»؛ وهو لا يجعلك سيئاً أبداً!', en: 'Sweetheart, anger is just a normal message saying “something bothered me”—never bad!' },
      skipped: { ar: 'أنت طفل طيّب حتى في اللحظات التي تشعر فيها بالغضب.', en: 'You are a good kid even on days when anger visits.' },
    },
  },
];

export function computeChildChapter9Score(
  answers: Record<string, LikertValue>,
): ChildChapterScoreResult<ChildChapter9SubscaleId> {
  return computeChildPositiveChapterScore({
    chapterId: CHILD_CHAPTER9_ID,
    schemaKey: CHILD_CHAPTER9_SCHEMA_KEY,
    subscales: CHILD_CHAPTER9_SUBSCALES,
    subscaleOrder: CHILD_CHAPTER9_SUBSCALE_ORDER,
    questions: CHILD_CHAPTER9_QUESTIONS,
    answers,
    evaluation: {
      high: {
        headline: {
          ar: 'بطل هادئ يطلق بخار الغضب بأمان!',
          en: 'A Calm Hero Letting Out Steam Safely!',
        },
        body: {
          ar: 'تلاحظ إشارات جسمك مبكراً، وتعرف طرق تهدئة لطيفة وآمنة، وتعبر بكلمات واضحة أو تطلب المساعدة عند الحاجة.',
          en: 'You spot body clues early, use safe cool-down tools, and speak up or ask for help kindly.',
        },
      },
      moderate: {
        headline: {
          ar: 'مهارات هدوء جميلة تنمو خطوةً خطوة',
          en: 'Steady Calm-Down Skills Growing Daily',
        },
        body: {
          ar: 'تحسن التعامل مع الغضب في مواقف كثيرة! ومع «مقياس الطقس الداخلي» و«تنفّس البالون الثلاثي» ستصبح التهدئة أسرع وألطف.',
          en: 'You handle upset moments nicely! The weather gauge and Balloon Breathing will make cooling down even smoother.',
        },
      },
      low: {
        headline: {
          ar: 'الغضب شعور طبيعي... ونحن نتعلّم كيف نبرّده بلطف',
          en: 'Anger Is Normal… Let’s Learn Gentle Ways to Cool It',
        },
        body: {
          ar: 'ليس خطأً أبداً أن تغضب! هذا الفصل يعلّمك خطوات سهلة وآمنة لتهدئة بركانك الصغير وحماية نفسك ومن حولك.',
          en: 'Feeling mad is never wrong! This chapter teaches easy safe steps to cool your little volcano gently.',
        },
      },
      unanswered: {
        headline: {
          ar: 'مقياس الطقس الداخلي بانتظارك',
          en: 'Your Inner Weather Gauge Is Ready',
        },
        body: {
          ar: 'أجب عن الأسئلة البسيطة متى أردت لنتدرّب معاً على إخراج بخار الغضب بهدوء.',
          en: 'Answer the short questions whenever ready to practice letting out calm steam.',
        },
      },
    },
  });
}

export const CHILD_CHAPTER9_BOOK: ChildChapterBookPack = {
  chapterNumber: 9,
  chapterId: CHILD_CHAPTER9_ID,
  schemaKey: CHILD_CHAPTER9_SCHEMA_KEY,
  badge: {
    ar: 'الفصل 9 · نسخة الأطفال',
    en: 'Chapter 9 · Child Edition',
  },
  title: {
    ar: 'الغضب والإحباط وتبريد البركان الصغير',
    en: 'Big Feelings & Cooling the Little Volcano',
  },
  subtitle: {
    ar: 'ملاحظة الغضب مبكراً، تهدئة الجسم بأمان، والتعبير بالكلمات عن حاجتي',
    en: 'Spotting anger early, calming down safely, and using words for what I need',
  },
  heroIllustration: 'calm_volcano',
  exerciseIllustration: 'weather_gauge',
  openingThought: {
    ar: 'الغضب مثل بخار صافرة الإبريق: حين يخرج بهدوء يبرد الماء بسلام!',
    en: 'Anger is like kettle steam—when let out gently, the warm water cools down safely!',
  },
  openingLetter: (name) => ({
    ar: `يا بطلي الصادق ${name}، الغضب ليس خطأً ولا يعني أبداً أنك طفل سيّئ! كل إنسان صغير وكبير يغضب أحياناً حين يشعر بعدم العدل أو التعب أو الإحباط. الجميل أن نتعلّم كيف نلاحظه مبكراً في جسمنا، ثم نطلق بخاره بهدوء وأمان بدل أن يؤذينا أو يؤذي غيرنا.`,
    en: `Dear honest friend ${name}, anger is never wrong and never makes you a bad kid! Every child and grown-up feels mad sometimes when things feel unfair or tiring. The superpower is noticing it early in your body and letting out calm steam safely—without hurting yourself or anyone else.`,
  }),
  dialogueTitle: {
    ar: 'ماذا أفعل عندما يرتفع صوت غضبي في الداخل؟',
    en: 'What Can I Do When My Anger Voice Gets Loud Inside?',
  },
  guidanceTalk: {
    ar: 'القاعدة الذهبية سهلة وواضحة: «كل المشاعر مسموحة، لكن الأذى ممنوع». عندما ترتفع الحرارة في صدرك أو يديك، نفّذ 3 خطوات سريعة: قف لثانية، خذ 3 أنفاس بالون بطيئة، ثم استخدم كلمة بسيطة مثل «أنا متضايق وأحتاج استراحة» أو اطلب عون شخص كبير تثق به.',
    en: 'Our golden rule is simple: “All feelings are welcome; hurting is never okay.” When heat rises in your chest or hands, try 3 quick steps: Freeze for a second, take 3 slow balloon breaths, then use simple words like “I’m mad and need a break” or call a trusted grown-up.',
  },
  companionLetter: (name) => ({
    ar: `يا ${name}، حين تتدرّب على التهدئة وأنت في مزاج هادئ، يصبح استخدامها سهلاً جداً وقت الضيق. افتخر بنفسك كل مرة تتوقف فيها وتختار الكلمات اللطيفة بدل الصراخ.`,
    en: `${name}, practicing calm tools when you feel relaxed makes them super easy during tough moments. Be proud every single time you pause and pick words instead of shouting.`,
  }),
  gentleDialogue: [
    {
      speaker: { ar: 'بركاني الساخن', en: 'My Hot Volcano Voice' },
      line: {
        ar: 'أنا غاضب جداً! أريد أن أصرخ وأرمي هذه اللعبة بعيداً!',
        en: 'I am SO mad! I want to shout and throw this toy!',
      },
    },
    {
      speaker: { ar: 'صوتي البارد الهادئ', en: 'My Cool Calm Voice' },
      line: {
        ar: 'مسموح أن أغضب، لكن يديّ آمنتان. سأترك اللعبة وأتنفّس كالبالون ثلاث مرّات.',
        en: 'It’s okay to feel mad, and my hands stay safe. I’ll set it down and take 3 balloon breaths.',
      },
    },
    {
      speaker: { ar: 'بركاني الساخن', en: 'My Hot Volcano Voice' },
      line: {
        ar: 'لكنهم لم يسمعوني عندما أخذوا دوري!',
        en: 'But they didn’t listen when they skipped my turn!',
      },
    },
    {
      speaker: { ar: 'صوتي البارد الهادئ', en: 'My Cool Calm Voice' },
      line: {
        ar: 'الآن بعد أن هدأتُ قليلاً، سأقول بوضوح أو أطلب من معلمتي: «من فضلك، ضاع دوري».',
        en: 'Now that I’ve cooled down, I can say clearly—or ask my teacher—“Please, I missed my turn.”',
      },
    },
  ],
  exercises: [
    {
      id: 'ch9-weather-gauge',
      illustrationKey: 'weather_gauge',
      title: {
        ar: 'مقياس الطقس الداخلي',
        en: 'My Inner Weather Gauge',
      },
      duration: { ar: '4 دقائق ممتعة', en: '4 playful minutes' },
      goal: {
        ar: 'تسمية حجم الانفعال مبكراً قبل أن يشتدّ.',
        en: 'Name the size of a feeling early before it boils over.',
      },
      steps: [
        { ar: 'شمس صافية (أخضر): أشعر بالهدوء واللطف.', en: 'Sunny (green): I feel calm, cozy, and ready to play.' },
        { ar: 'غيوم وريح (أصفر): أشعر ببداية الضيق أو سخونة الوجه.', en: 'Cloudy & breezy (yellow): Starting to feel warm or frustrated.' },
        { ar: 'عاصفة (أحمر): أحتاج استراحة آمنة و٣ أنفاس بالون الآن!', en: 'Stormy (red): Time for a quiet safe spot and 3 balloon breaths!' },
      ],
      writePrompt: {
        ar: 'طقسي الداخلي اليوم وما يهدّئني عند الغيوم هو...',
        en: 'My weather today and what cools my clouds is…',
      },
    },
    {
      id: 'ch9-balloon-three',
      illustrationKey: 'calm_volcano',
      title: {
        ar: 'تنفّس البالون الثلاثي',
        en: 'Triple Balloon Breathing',
      },
      duration: { ar: '3 دقائق هادئة', en: '3 calm minutes' },
      goal: {
        ar: 'تبريد الجسم والقلب في أقل من دقيقة بطريقة ممتعة.',
        en: 'Cool body and heart quickly in a fun, gentle way.',
      },
      steps: [
        { ar: 'تخيّل بالوناً بلونك المفضّل داخل بطنك.', en: 'Picture a balloon in your favorite color inside your tummy.' },
        { ar: 'اسحب الهواء بهدوء من أنفك (1..2..3) لينتفخ البالون.', en: 'Breathe in softly through your nose (1–2–3) to fill it up.' },
        { ar: 'أخرج الهواء ببطء من فمك (1..2..3..4) كأنك تطلق بخاراً لطيفاً.', en: 'Blow out slowly through your mouth (1–2–3–4) like gentle steam.' },
      ],
      writePrompt: {
        ar: 'لون بالوني الهادئ بعد ثلاث أنفاس هو...',
        en: 'The color of my calm balloon after 3 breaths is…',
      },
    },
  ],
  tipsTitle: {
    ar: 'نصائح سريعة لتبريد الغضب بأمان',
    en: 'Quick Tips for Cooling Anger Safely',
  },
  tips: [
    { ar: 'اشرب رشفة ماء بارد لتهدئة حرارة جسمك بسرعة.', en: 'Sip cool water to soothe your body fast.' },
    { ar: 'غسل الوجه بالماء الفاتر يعيد للعينين والقلب الهدوء.', en: 'Splash cool water on your face to reset gently.' },
    { ar: 'تذكّر: لا تضرب، لا تكسر، ولا تؤذِ نفسك أو غيرك؛ خذ استراحة فقط.', en: 'Remember: no hitting or breaking—just pause and cool off.' },
    { ar: 'عبّر عن حاجتك بكلمة واحدة واضحة: «استراحة»، «ساعدني»، «دوري».', en: 'Use one clear helper word: “break,” “help,” or “turn.”' },
  ],
  miniDialogues: [
    {
      situation: { ar: 'عندما يضيع دوري في اللعب', en: 'When my turn gets skipped' },
      insteadOf: { ar: 'أدفع صديقي أو أصرخ.', en: 'Push or shout loudly.' },
      trySaying: { ar: 'توقّف من فضلك! أنا متضايق لأن دوري ضاع.', en: 'Pause please! I feel upset because my turn was skipped.' },
    },
    {
      situation: { ar: 'عندما يرفض أهلي طلباً أريده الآن', en: 'When parents say no to something I want now' },
      insteadOf: { ar: 'أرمي الأشياء وأبكي بغضب.', en: 'Throw things in anger.' },
      trySaying: { ar: 'أنا محبط قليلاً... هل يمكن أن نتفق على وقت آخر؟', en: 'I’m disappointed… could we plan a time later?' },
    },
  ],
  story: {
    title: {
      ar: 'حدوتة: البركان الصغير والبخار الهادئ',
      en: 'Story: The Little Volcano & the Gentle Steam',
    },
    body: {
      ar: 'على جزيرة خضراء كان يعيش بركان صغير اسمه «بِرك». كان برك لطيفاً، لكن كلما سقطت غيمة على رأسه أو أخطأ في شيء، يشعر بحرارة ترتفع في بطنه فينفجر فجأة وتخاف العصافير من حوله. حزن برك وقال لحمامة حكيمة: «أنا لا أحب أن أخيف أصدقائي». ابتسمت الحمامة وقالت: «حرارتك طبيعية يا صديقي، فقط لا تحبسها حتى تنفجر! تنفّس ببطء وأطلق سحابة بخار بيضاء لطيفة كلما بدأت تسخن». جرّب برك النصيحة في اليوم التالي: نفخ «فووو...» ثلاث مرّات هادئة، فخرجت غيمة بيضاء تشبه القطن، وضحكت العصافير وهبطت تغنّي فوقه بأمان.',
      en: 'On a green island lived a little volcano named Pip. Pip had a kind heart, but whenever things went wrong, heat bubbled up inside and he erupted—scaring the nearby birds. Sad, he told a wise dove, “I hate scaring my friends!” The dove smiled warmly: “Your warmth is normal, Pip—just don’t trap it until it pops! Let out a soft puff of calm white steam early.” The next day Pip tried: “Fwoooo…” three slow breaths, releasing fluffy cotton clouds instead of sparks. The birds cheered and landed safely right back on his leafy slopes.',
    },
    moral: {
      ar: 'الرسالة اللطيفة: إخراج بخار الغضب مبكراً وبلطف يحفظ قلبك وأصدقاءك في أمان وسلام.',
      en: 'Gentle lesson: Releasing calm steam early keeps your heart and your friends safe and happy.',
    },
  },
  motivationalThoughts: [
    { ar: 'كل مشاعري مسموحة، ويداي وكلماتي آمنتان دائماً.', en: 'All my feelings are okay, and my hands stay safe.' },
    { ar: 'ثلاث أنفاس بطيئة تحوّل العاصفة إلى نسمة.', en: 'Three slow breaths turn a storm into a breeze.' },
    { ar: 'طلب المساعدة عندما يشتدّ غضبي علامة شجاعة.', en: 'Asking for help with big anger is brave and smart.' },
  ],
};
