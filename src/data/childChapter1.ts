import type {
  BilingualText,
  Language,
  LikertValue,
} from '../types/platform.ts';

export const CHILD_CHAPTER1_ID = 'childhood';
export const CHILD_CHAPTER1_SCHEMA_KEY = 'chapter_1';

export type ChildChapter1SubscaleId =
  | 'warmth_safety'
  | 'responsiveness'
  | 'anxious_vigilance';

export interface ChildChapter1SubscaleMeta {
  id: ChildChapter1SubscaleId;
  label: BilingualText;
  description: BilingualText;
  /** True when higher raw values represent vigilance/worry rather than calm safety. */
  isDistressSubscale: boolean;
  highNote: BilingualText;
  moderateNote: BilingualText;
  lowNote: BilingualText;
}

export interface ChildChapter1Question {
  id: string;
  subscaleId: ChildChapter1SubscaleId;
  /** When true, normalized safety score uses `reversed = 4 - raw`. */
  reverse: boolean;
  sensitive: boolean;
  text: BilingualText;
  situationTag: BilingualText;
  eduComment: {
    high: BilingualText;
    moderate: BilingualText;
    low: BilingualText;
    skipped: BilingualText;
  };
}

export interface ChildChapter1SubscaleScore {
  id: ChildChapter1SubscaleId;
  label: BilingualText;
  description: BilingualText;
  isDistressSubscale: boolean;
  /** Primary display score (0–100): for warmth_safety & responsiveness, higher = stronger safety; for anxious_vigilance, higher = more worry/alertness. */
  score100: number | null;
  /** Safety-aligned score (0–100) using exact `reversed = 4 - raw` for reverse items. */
  safetyScore100: number | null;
  level: 'low' | 'moderate' | 'high' | 'unanswered';
  answeredCount: number;
  totalCount: number;
  summary: BilingualText;
}

export interface ChildChapter1ItemReview {
  id: string;
  subscaleId: ChildChapter1SubscaleId;
  subscaleLabel: BilingualText;
  reverse: boolean;
  text: BilingualText;
  situationTag: BilingualText;
  selectedValue: LikertValue | undefined;
  raw0to4: number | null;
  adjustedSafety0to4: number | null;
  band: 'low' | 'moderate' | 'high' | 'skipped' | 'unanswered';
  comment: BilingualText;
}

export interface ChildChapter1ScoreSummary {
  chapterId: 'childhood';
  schemaKey: 'chapter_1';
  scale: [0, 4];
  overallSafetyScore100: number | null;
  overallLevel: 'low' | 'moderate' | 'high' | 'unanswered';
  answeredCount: number;
  skippedCount: number;
  totalItems: number;
  subscales: Record<ChildChapter1SubscaleId, ChildChapter1SubscaleScore>;
  itemReviews: ChildChapter1ItemReview[];
  evaluationHeadline: BilingualText;
  evaluationBody: BilingualText;
}

export const CHILD_CHAPTER1_SUBSCALES: Record<
  ChildChapter1SubscaleId,
  ChildChapter1SubscaleMeta
> = {
  warmth_safety: {
    id: 'warmth_safety',
    label: {
      ar: 'الدفء والأمان العاطفي',
      en: 'Warmth & Emotional Safety',
    },
    description: {
      ar: 'إحساس الطفل بالطمأنينة في البيت ووجود لحظات دافئة ومساحة آمنة للعب والتجرِبة.',
      en: 'How cozy, steady, and safe home feels for playing, resting, and trying new things.',
    },
    isDistressSubscale: false,
    highNote: {
      ar: 'تشعر بدفءٍ واضح وأمانٍ لطيف في يومك، وهذا يساعد قلبك على الثقة والهدوء.',
      en: 'You feel clear warmth and gentle safety in your day, helping your heart grow calm and brave.',
    },
    moderateNote: {
      ar: 'في يومك لحظات دافئة ومريحة، ومع بعض الروتين اللطيف يصبح الأمان أوضح أكثر.',
      en: 'Your day holds lovely warm moments, and simple cozy routines can make safety shine even brighter.',
    },
    lowNote: {
      ar: 'تستحقّ وقتاً أكثر من الدفء واللعب الآمن وحضناً يطمئن قلبك كل يوم.',
      en: 'You deserve even more cozy play, calm hugs, and steady moments that help your heart rest.',
    },
  },
  responsiveness: {
    id: 'responsiveness',
    label: {
      ar: 'الاستجابة والاحتواء',
      en: 'Responsiveness & Care',
    },
    description: {
      ar: 'مدى سهولة التعبير عن الحزن أو الخوف أو الخطأ وطلب المساعدة من الكبار الموثوقين.',
      en: 'How easy it feels to share sadness, worries, or mistakes and ask trusted grown-ups for help.',
    },
    isDistressSubscale: false,
    highNote: {
      ar: 'تشعر أن مشاعرك مسموعة وأن الكبار حولك يستمعون إليك ويساعدونك بلطف.',
      en: 'You feel heard and supported—grown-ups around you listen kindly and help you fix little mistakes.',
    },
    moderateNote: {
      ar: 'تستطيع أحياناً أن تحكي عمّا في قلبك، والتدرّب على جملة «أحتاج مساعدة» يجعل الأمر أسهل.',
      en: 'Sometimes you share what is in your heart, and practicing “I need help” makes it even easier.',
    },
    lowNote: {
      ar: 'قد يصعب عليك الكلام حين تزعل أو تخاف؛ تذكّر أن مشاعرك مهمة وتستحقّ من يسمعها بلطف.',
      en: 'Talking when you feel upset can feel hard right now; your feelings matter and deserve kind listening.',
    },
  },
  anxious_vigilance: {
    id: 'anxious_vigilance',
    label: {
      ar: 'الخوف والترقّب',
      en: 'Fear & Watchfulness',
    },
    description: {
      ar: 'مقدار القلق أو الحذر الزائد عند تغيّر مزاج البيت أو عند الخطأ أو حمل هموم أكبر من العمر.',
      en: 'How often you feel extra alert, worried about mistakes, or carrying big grown-up feelings.',
    },
    isDistressSubscale: true,
    highNote: {
      ar: 'يبدو أن قلبك الصغير يبقى متنبّهاً أو قلقاً أحياناً؛ لست وحدك، والهدوء مع شخص تثق به يخفف هذا الثقل.',
      en: 'Your little heart seems extra watchful right now; you are not alone, and calm time with a trusted adult helps lighten it.',
    },
    moderateNote: {
      ar: 'تمرّ أوقات تشعر فيها ببعض الترقّب أو الحذر، وهذا طبيعي؛ التنفّس الهادئ وركن الأمان يساعدان كثيراً.',
      en: 'You sometimes feel a little watchful or worried—that is okay! Slow breathing and a cozy corner help a lot.',
    },
    lowNote: {
      ar: 'قلبك مرتاح غالباً ولا يحمل الكثير من الخوف أو الترقّب داخل البيت.',
      en: 'Your heart mostly feels relaxed and steady without carrying heavy worry at home.',
    },
  },
};

export const CHILD_CHAPTER1_SUBSCALE_ORDER: ChildChapter1SubscaleId[] = [
  'warmth_safety',
  'responsiveness',
  'anxious_vigilance',
];

/**
 * 10 child-friendly concrete items (home, play, hugs, asking for help) reusing
 * exact childhood IDs C6-01..C6-10 so answers stay unified across the app.
 */
export const CHILD_CHAPTER1_QUESTIONS: ChildChapter1Question[] = [
  {
    id: 'C6-01',
    subscaleId: 'warmth_safety',
    reverse: false,
    sensitive: true,
    situationTag: { ar: 'عند الخوف', en: 'When Scared' },
    text: {
      ar: 'في البيت، يوجد شخص كبير أثق به يطمئنني أو يحتضنني عندما أخاف.',
      en: 'At home, there is a trusted grown-up who comforts me or gives me a hug when I feel scared.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: وجود حضنٍ أو صوتٍ مطمئن وقت الخوف يساعد الدماغ الصغير على الهدوء بسرعة ويبني ثقة طويلة المدى.',
        en: 'Learning note: A calm voice or comforting hug during fear helps a young brain settle quickly and builds lasting trust.',
      },
      moderate: {
        ar: 'معلومة تربوية: أحياناً تجد الطمأنينة وأحياناً تتردد في طلبها؛ الاتفاق على «إشارة حضن» بسيطة يسهل الأمر.',
        en: 'Learning note: Comfort feels close sometimes and quieter other times; agreeing on a simple “hug signal” helps.',
      },
      low: {
        ar: 'معلومة تربوية: كل طفل يحتاج مرسىً دافئاً عند الخوف. يمكنك إخبار والديك أو معلمك بمن تحب أن يطمئنك.',
        en: 'Learning note: Every child deserves a warm anchor when scared. Let a trusted adult know what helps you feel safe.',
      },
      skipped: {
        ar: 'تخطّيت هذا السؤال، وهذا حقك تماماً؛ يمكنك العودة إليه متى شعرت بالراحة.',
        en: 'You skipped this one—that is always okay. You can revisit it whenever you feel ready.',
      },
    },
  },
  {
    id: 'C6-02',
    subscaleId: 'anxious_vigilance',
    reverse: true,
    sensitive: true,
    situationTag: { ar: 'جوّ البيت', en: 'Home Mood' },
    text: {
      ar: 'يتغيّر جو البيت فجأة أحياناً، فأبقى متنبّهاً وخائفاً طوال الوقت.',
      en: 'The mood at home changes suddenly sometimes, so I stay watchful and worried.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: الترقّب المستمر يتعب الجسم الصغير. من المهم أن يعرف الطفل ما سيحدث تالياً بوضوح وهدوء.',
        en: 'Learning note: Staying on high alert tires a young body. Clear, gentle routines help children relax and feel safe.',
      },
      moderate: {
        ar: 'معلومة تربوية: الشعور ببعض الحذر حين تتبدّل الأجواء أمر مفهوم؛ أخذ أنفاس البالون يساعد جسمك على الهدوء.',
        en: 'Learning note: Feeling cautious when moods shift is understandable; balloon breaths help your body calm down.',
      },
      low: {
        ar: 'معلومة تربوية: الثبات والهدوء في البيت يمنحان الطفل راحةً للّعب والنوم والتركيز في المدرسة.',
        en: 'Learning note: Steady, predictable moods at home give kids energy to play, sleep well, and focus at school.',
      },
      skipped: {
        ar: 'يمكنك تخطّي أي سؤال لا يناسبك الآن؛ الأهم أن تشعر بالأمان.',
        en: 'You may skip any item anytime—feeling safe always comes first.',
      },
    },
  },
  {
    id: 'C6-03',
    subscaleId: 'responsiveness',
    reverse: false,
    sensitive: true,
    situationTag: { ar: 'وقت الحزن', en: 'Feeling Sad' },
    text: {
      ar: 'أستطيع أن أبكي أو أقول إنني حزين دون أن يضحك أو يسخر مني أحد.',
      en: 'I can cry or say I feel sad without anyone laughing at me or teasing me.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: السماح بالبكاء والتعبير عن الحزن يعلّم الطفل أن المشاعر طبيعية وليست عيباً أبداً.',
        en: 'Learning note: Safe room for tears teaches children that feelings are normal messengers, never something to hide.',
      },
      moderate: {
        ar: 'معلومة تربوية: تقبّل الحزن خطوة خطوة يساعدك على فهم نفسك والتعبير بكلمات لطيفة مثل «أشعر بضيق اليوم».',
        en: 'Learning note: Welcoming sad feelings step by step helps you put them into gentle words like “Today feels tough.”',
      },
      low: {
        ar: 'معلومة تربوية: كبت الدموع يزيد التوتر الداخلي. يحقّ لك أن تقول «أنا حزين» وأن تُسمَع بلطف.',
        en: 'Learning note: Holding tears inside makes worries feel heavier. It is always okay to say “I feel sad.”',
      },
      skipped: {
        ar: 'تخطّيت هذا السؤال؛ خذ وقتك ولا تستعجل.',
        en: 'You skipped this item—take your time with zero rush.',
      },
    },
  },
  {
    id: 'C6-04',
    subscaleId: 'anxious_vigilance',
    reverse: true,
    sensitive: true,
    situationTag: { ar: 'وقت العلامات', en: 'Doing Well' },
    text: {
      ar: 'أشعر أن الكبار يحبّونني أكثر فقط عندما أكون هادئاً جداً أو أحصل على أعلى علامة.',
      en: 'I feel grown-ups like me most only when I am super quiet or get the very top score.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: قيمة الطفل لا تتعلق بالعلامات أو الكمال؛ أنت محبوب ومهم حتى عندما تخطئ أو تلعب بصوت مرح.',
        en: 'Learning note: A child’s worth never depends on perfect grades—you are loved even when you stumble or giggle loudly.',
      },
      moderate: {
        ar: 'معلومة تربوية: الاجتهاد جميل، والأجمل أن تتذكّر أن الحب الحقيقي يبقى معك في كل حال.',
        en: 'Learning note: Trying your best is wonderful, and remembering that love stays steady makes learning lighter.',
      },
      low: {
        ar: 'معلومة تربوية: الإحساس بأنك محبوب كما أنت يبني شجاعة صحّية للتعلّم دون خوف من الخطأ.',
        en: 'Learning note: Knowing you are loved just as you are builds brave curiosity without fear of mistakes.',
      },
      skipped: {
        ar: 'تخطّيت هذا البند؛ ويمكنك مناقشته مع من تثق به لاحقاً إن أحببت.',
        en: 'Skipped—feel free to chat about it with a trusted grown-up later.',
      },
    },
  },
  {
    id: 'C6-05',
    subscaleId: 'warmth_safety',
    reverse: false,
    sensitive: true,
    situationTag: { ar: 'وقت اللعب', en: 'Playtime' },
    text: {
      ar: 'لديّ وقت ومكان آمن للّعب والتجربة والتعلّم من أخطائي الصغيرة.',
      en: 'I have safe time and space to play, explore, and learn from small mistakes.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: اللعب الحر والآمن هو مختبر الطفل الأول لبناء الإبداع، وحلّ المشكلات، والشعور بالحرية.',
        en: 'Learning note: Safe playtime is a child’s superpower lab for creativity, problem-solving, and joyful confidence.',
      },
      moderate: {
        ar: 'معلومة تربوية: تخصيص 20 دقيقة يومياً للعب الهادئ يصنع فرقاً كبيراً في راحة قلبك ونشاطك.',
        en: 'Learning note: Even 20 cozy minutes of free play each day brings huge calm and bright energy.',
      },
      low: {
        ar: 'معلومة تربوية: يحتاج كل طفل لمساحة لعب لا يُلام فيها على الخيال أو التجربة البسيطة.',
        en: 'Learning note: Every child needs space to imagine, build, and try without harsh blame.',
      },
      skipped: {
        ar: 'تخطّيت هذا السؤال؛ يمكنك اختيار لعبتك المفضّلة اليوم.',
        en: 'Skipped—go enjoy one favorite simple game today.',
      },
    },
  },
  {
    id: 'C6-06',
    subscaleId: 'anxious_vigilance',
    reverse: true,
    sensitive: true,
    situationTag: { ar: 'هموم البيت', en: 'Big Worries' },
    text: {
      ar: 'أشعر أحياناً أنني أحمل هموماً أكبر من عمري أو أحاول إسعاد الكبار طوال الوقت.',
      en: 'Sometimes I feel I carry big worries meant for grown-ups or try to fix everyone’s mood.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: مهمّة الطفل هي اللعب والتعلّم والنمو، أما حلّ المشكلات الكبيرة فهو مسؤولية الكبار وحدهم.',
        en: 'Learning note: A kid’s job is to play, learn, and grow—big adult worries belong to grown-ups, not your shoulders.',
      },
      moderate: {
        ar: 'معلومة تربوية: اللطف مع الأهل جميل، لكن تذكّر أنك لست مسؤولاً عن إصلاح مزاج الجميع.',
        en: 'Learning note: Being caring is sweet, and remembering you do not have to fix everyone’s mood brings relief.',
      },
      low: {
        ar: 'معلومة تربوية: وضوح الأدوار في البيت يمنحك خفّة الطفولة ويساعدك على النمو بهدوء وبهجة.',
        en: 'Learning note: Clear family roles protect the lightness of childhood so you can grow joyfully.',
      },
      skipped: {
        ar: 'تخطّيت هذا السؤال؛ لست مطالباً بحمل ما يفوق عمرك.',
        en: 'Skipped—remember you never have to carry heavy grown-up worries.',
      },
    },
  },
  {
    id: 'C6-07',
    subscaleId: 'responsiveness',
    reverse: false,
    sensitive: true,
    situationTag: { ar: 'عند الخطأ', en: 'After a Mistake' },
    text: {
      ar: 'عندما أخطئ في البيت، يعلّمني الكبار كيف أصلح الخطأ بلطف بدلاً من الصراخ.',
      en: 'When I make a mistake at home, grown-ups kindly show me how to fix it instead of shouting.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: التوجيه اللطيف عند الخطأ يحوّل الأخطاء إلى درجات نتسلّق بها نحو التعلّم والثقة بالنفس.',
        en: 'Learning note: Kind coaching turns everyday mistakes into stepping stones for confidence and wisdom.',
      },
      moderate: {
        ar: 'معلومة تربوية: كلنا نتعلّم الصبر؛ سؤال «كيف أصلح هذا معاً؟» يهدّئ الجميع سريعاً.',
        en: 'Learning note: Everyone practices patience; asking “How can we fix this together?” calms things quickly.',
      },
      low: {
        ar: 'معلومة تربوية: الخطأ لا يعني أنك طفل سيّئ، بل يعني أنك ما زلت تتعلّم وتكبر كل يوم.',
        en: 'Learning note: A mistake never makes you a “bad kid”—it just shows you are learning and growing.',
      },
      skipped: {
        ar: 'تخطّيت هذا البند، ولا بأس أبداً بذلك.',
        en: 'Skipped—and that is completely fine.',
      },
    },
  },
  {
    id: 'C6-08',
    subscaleId: 'warmth_safety',
    reverse: false,
    sensitive: true,
    situationTag: { ar: 'لحظات دافئة', en: 'Cozy Moments' },
    text: {
      ar: 'لديّ أوقات بسيطة دافئة في البيت، مثل القصة قبل النوم أو الأكل معاً أو الضحك.',
      en: 'I have simple cozy moments at home, like bedtime stories, eating together, or laughing.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: الطقوس الدافئة الصغيرة تصنع ذكريات أمانٍ تدوم في القلب سنوات طويلة.',
        en: 'Learning note: Small cozy rituals become treasured memories of safety that warm a heart for years.',
      },
      moderate: {
        ar: 'معلومة تربوية: حتى خمس دقائق من قصة قصيرة أو ضحكة مشتركة يومياً تبني دفئاً جميلاً في البيت.',
        en: 'Learning note: Even five minutes of a bedtime story or shared laugh builds wonderful closeness.',
      },
      low: {
        ar: 'معلومة تربوية: يمكنك اقتراح لحظة دافئة صغيرة هذا الأسبوع، مثل لعبة هادئة أو كوب حليب دافئ معاً.',
        en: 'Learning note: Try inviting one tiny cozy ritual this week—like a quiet card game or warm snack together.',
      },
      skipped: {
        ar: 'تخطّيت هذا السؤال؛ فكّر في لحظة واحدة أسعدتك هذا الأسبوع.',
        en: 'Skipped—think gently of one small moment that made you smile this week.',
      },
    },
  },
  {
    id: 'C6-09',
    subscaleId: 'responsiveness',
    reverse: true,
    sensitive: true,
    situationTag: { ar: 'طلب المساعدة', en: 'Asking for Help' },
    text: {
      ar: 'أجد صعوبة في أن أحكي للكبار في البيت عمّا يخيفني أو أطلب منهم المساعدة.',
      en: 'It feels hard to tell grown-ups at home about things that scare me or ask for help.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: البدء برسم الشعور أو كتابة كلمة صغيرة في ورقة يساعد الأطفال حين يصعب الكلام بصوت عالٍ.',
        en: 'Learning note: Drawing a feeling or writing a tiny note can help when saying worries out loud feels tricky.',
      },
      moderate: {
        ar: 'معلومة تربوية: طلب المساعدة مهارة شجاعة تكبر بالتدريب، وجملة «ممكن تساعدني قليلاً؟» بداية رائعة.',
        en: 'Learning note: Asking for help is a brave skill that grows with practice—“Can you help me a little?” is a great start.',
      },
      low: {
        ar: 'معلومة تربوية: قدرتك على الكلام وطلب المساعدة علامة ذكاءٍ وقوّة تحميك في كل مراحل عمرك.',
        en: 'Learning note: Being able to speak up and ask for help is a superpower that protects you as you grow.',
      },
      skipped: {
        ar: 'تخطّيت هذا البند؛ تذكّر أن هناك دائماً من يستطيع مساعدتك.',
        en: 'Skipped—remember there are always kind people ready to help you.',
      },
    },
  },
  {
    id: 'C6-10',
    subscaleId: 'warmth_safety',
    reverse: false,
    sensitive: true,
    situationTag: { ar: 'الثقة بالنفس', en: 'Trying Alone' },
    text: {
      ar: 'يشجّعني أهلي على تجربة أشياء بسيطة بنفسي تناسب عمري ويفرحون بمحاولاتي.',
      en: 'My family cheers me on when I try simple things by myself that fit my age.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: تشجيع الاستقلالية اللطيفة يمنح الطفل إحساساً صحياً بأنه «قادر» وذكي وموثوق به.',
        en: 'Learning note: Gentle encouragement builds a proud “I can try!” voice inside your heart.',
      },
      moderate: {
        ar: 'معلومة تربوية: كل خطوة صغيرة تتعلّمها وحدك — مثل ترتيب مكتبك أو ربط حذائك — تقوّي ثقتك بنفسك.',
        en: 'Learning note: Every tiny skill you try alone—like tidying your desk—helps confidence grow taller.',
      },
      low: {
        ar: 'معلومة تربوية: المحاولة خطوة بخطوة بمساعدة هادئة من الكبار تساعدك على اكتشاف قدراتك الجميلة.',
        en: 'Learning note: Trying small steps with a calm helper beside you reveals how capable you truly are.',
      },
      skipped: {
        ar: 'تخطّيت هذا البند؛ احتفل اليوم بمحاولة واحدة صغيرة قمت بها.',
        en: 'Skipped—celebrate one small try you made today.',
      },
    },
  },
];

function clamp0to100(val: number): number {
  return Math.max(0, Math.min(100, Math.round(val)));
}

function getLevelBand(score100: number | null): 'low' | 'moderate' | 'high' | 'unanswered' {
  if (score100 === null) return 'unanswered';
  if (score100 >= 67) return 'high';
  if (score100 >= 34) return 'moderate';
  return 'low';
}

/**
 * Pure Chapter 1 (`chapter_1` / `childhood`, `ageCohort === 'child'`) scoring engine.
 * - Uses exact 0–4 Likert scale (`raw = storedVal - 1`, where storedVal is 1..5).
 * - Applies `reversed = 4 - raw` for reverse-scored items (`C6-02`, `C6-04`, `C6-06`, `C6-09`).
 * - Normalized score formula: `score_100 = (sum / (itemsCount * 4)) * 100`.
 * - Produces 3 child subscales (`warmth_safety`, `responsiveness`, `anxious_vigilance`)
 *   plus item-by-item educational comments for review and book rendering.
 */
export function computeChildChapter1Score(
  answers: Record<string, LikertValue>,
): ChildChapter1ScoreSummary {
  let totalSafetySum = 0;
  let totalAnswered = 0;
  let totalSkipped = 0;

  const subscales = {} as Record<ChildChapter1SubscaleId, ChildChapter1SubscaleScore>;
  const itemReviews: ChildChapter1ItemReview[] = [];

  for (const subId of CHILD_CHAPTER1_SUBSCALE_ORDER) {
    const meta = CHILD_CHAPTER1_SUBSCALES[subId];
    const items = CHILD_CHAPTER1_QUESTIONS.filter((q) => q.subscaleId === subId);

    let rawSum = 0;
    let safetySum = 0;
    let answered = 0;

    for (const q of items) {
      const val = answers[q.id];
      if (val === 'skip') {
        totalSkipped += 1;
        itemReviews.push({
          id: q.id,
          subscaleId: subId,
          subscaleLabel: meta.label,
          reverse: q.reverse,
          text: q.text,
          situationTag: q.situationTag,
          selectedValue: val,
          raw0to4: null,
          adjustedSafety0to4: null,
          band: 'skipped',
          comment: q.eduComment.skipped,
        });
        continue;
      }

      if (typeof val === 'number' && Number.isFinite(val) && val >= 1 && val <= 5) {
        const raw0to4 = Math.max(0, Math.min(4, Math.round(val) - 1));
        const adjustedSafety0to4 = q.reverse ? 4 - raw0to4 : raw0to4;
        rawSum += raw0to4;
        safetySum += adjustedSafety0to4;
        totalSafetySum += adjustedSafety0to4;
        answered += 1;
        totalAnswered += 1;

        const commentBand: 'low' | 'moderate' | 'high' =
          raw0to4 >= 3 ? 'high' : raw0to4 === 2 ? 'moderate' : 'low';

        itemReviews.push({
          id: q.id,
          subscaleId: subId,
          subscaleLabel: meta.label,
          reverse: q.reverse,
          text: q.text,
          situationTag: q.situationTag,
          selectedValue: val,
          raw0to4,
          adjustedSafety0to4,
          band: commentBand,
          comment: q.eduComment[commentBand],
        });
      } else {
        itemReviews.push({
          id: q.id,
          subscaleId: subId,
          subscaleLabel: meta.label,
          reverse: q.reverse,
          text: q.text,
          situationTag: q.situationTag,
          selectedValue: undefined,
          raw0to4: null,
          adjustedSafety0to4: null,
          band: 'unanswered',
          comment: {
            ar: 'لم يُجب عن هذا السؤال بعد؛ ويمكن الإجابة عنه بهدوء مع أحد الوالدين أو المرافق.',
            en: 'Not answered yet—you can answer it calmly anytime with a parent or trusted helper.',
          },
        });
      }
    }

    const safetyScore100 =
      answered > 0 ? clamp0to100((safetySum / (answered * 4)) * 100) : null;
    const rawIntensity100 =
      answered > 0 ? clamp0to100((rawSum / (answered * 4)) * 100) : null;
    const displayScore100 = meta.isDistressSubscale ? rawIntensity100 : safetyScore100;
    const level = getLevelBand(displayScore100);

    const summary: BilingualText =
      level === 'high'
        ? meta.highNote
        : level === 'moderate'
          ? meta.moderateNote
          : level === 'low'
            ? meta.lowNote
            : {
                ar: 'بانتظار إجابات هذا البُعد لتظهر رسالته اللطيفة.',
                en: 'Waiting for responses in this area to show its friendly note.',
              };

    subscales[subId] = {
      id: subId,
      label: meta.label,
      description: meta.description,
      isDistressSubscale: meta.isDistressSubscale,
      score100: displayScore100,
      safetyScore100,
      level,
      answeredCount: answered,
      totalCount: items.length,
      summary,
    };
  }

  const overallSafetyScore100 =
    totalAnswered > 0
      ? clamp0to100((totalSafetySum / (totalAnswered * 4)) * 100)
      : null;
  const overallLevel = getLevelBand(overallSafetyScore100);

  const evaluationHeadline: BilingualText =
    overallLevel === 'high'
      ? {
          ar: 'عشّ الأمان عندك دافئ ومطمئن',
          en: 'Your Safety Nest Feels Warm & Steady',
        }
      : overallLevel === 'moderate'
        ? {
            ar: 'جذور أمانك تنمو بخطوات جميلة',
            en: 'Your Roots of Safety Are Growing Nicely',
          }
        : overallLevel === 'low'
          ? {
              ar: 'قلبك الصغير يستحقّ دفئاً وطمأنينة أكبر',
              en: 'Your Little Heart Deserves Extra Warmth & Calm',
            }
          : {
              ar: 'ابدأ رحلة استكشاف عشّ الأمان متى كنت مستعداً',
              en: 'Begin Exploring Your Safety Nest Whenever Ready',
            };

  const evaluationBody: BilingualText =
    overallLevel === 'high'
      ? {
          ar: 'تُظهر إجاباتك أنك تشعر بكثير من الدفء والاحتواء في عالمك الصغير. حافظ على لحظات اللعب والضحك والحديث الصادق مع من تحبّ.',
          en: 'Your answers show wonderful warmth and caring support in your world. Keep enjoying cozy moments, play, and honest chats with the people you trust.',
        }
      : overallLevel === 'moderate'
        ? {
            ar: 'لديك لحظات طيبة من الأمان وأوقات أخرى تشعر فيها ببعض القلق أو التردد. هذا طبيعي جداً؛ وتدريبات ركن الأمان والتنفّس الهادئ تساعد قلبك على الاطمئنان أكثر.',
            en: 'You have lovely warm moments and some moments of worry or shyness. That is completely normal—your Cozy Safety Corner and balloon breathing will help your heart feel even steadier.',
          }
        : overallLevel === 'low'
          ? {
              ar: 'يبدو أن بعض المواقف تجعل قلبك متوتراً أو خائفاً هذه الأيام. أنت طفل رائع وتستحقّ دائماً من يسمعك بلطف، فلا تتردد في التحدّث مع شخص بالغ موثوق مثل أحد الوالدين أو المعلمة.',
              en: 'Some moments may feel tense or scary right now. You are wonderful and deserve kind listening—never hesitate to share with a trusted grown-up like a parent, relative, or teacher.',
            }
          : {
              ar: 'أجب عن الأسئلة البسيطة بهدوء لتحصل على قراءة دافئة لأبعاد الأمان الثلاثة وخطوات عملية لطيفة.',
              en: 'Answer the simple questions calmly to receive a warm snapshot of your three safety areas and gentle next steps.',
            };

  return {
    chapterId: CHILD_CHAPTER1_ID,
    schemaKey: CHILD_CHAPTER1_SCHEMA_KEY,
    scale: [0, 4],
    overallSafetyScore100,
    overallLevel,
    answeredCount: totalAnswered,
    skippedCount: totalSkipped,
    totalItems: CHILD_CHAPTER1_QUESTIONS.length,
    subscales,
    itemReviews,
    evaluationHeadline,
    evaluationBody,
  };
}

export function getChildChapter1Question(id: string): ChildChapter1Question | null {
  return CHILD_CHAPTER1_QUESTIONS.find((q) => q.id === id) ?? null;
}

export function getChildChapter1ScaleLabel(
  level: 'low' | 'moderate' | 'high' | 'unanswered',
  isDistress: boolean,
  lang: Language,
): string {
  if (level === 'unanswered') {
    return lang === 'ar' ? 'لم يُجب بعد' : 'Not answered yet';
  }
  if (isDistress) {
    if (level === 'high') return lang === 'ar' ? 'يحتاج طمأنينة إضافية' : 'Needs extra reassurance';
    if (level === 'moderate') return lang === 'ar' ? 'قلق أحياناً' : 'Watchful sometimes';
    return lang === 'ar' ? 'هادئ ومطمئن' : 'Calm & settled';
  }
  if (level === 'high') return lang === 'ar' ? 'دافئ وقوي' : 'Warm & strong';
  if (level === 'moderate') return lang === 'ar' ? 'ينمو بشكل جميل' : 'Growing nicely';
  return lang === 'ar' ? 'يحتاج دعماً دافئاً' : 'Needs gentle support';
}

/**
 * Full 6-part bilingual book content for Chapter 1 (Children's Edition):
 * 1. Opening (title + thought + warm motivating letter)
 * 2. Results & 3 subscales + final evaluation
 * 3. Item-by-item review with simple educational comment
 * 4. Guidance talk + letter + gentle safe inner dialogue
 * 5. Practical exercises (Cozy Safety Corner + Gentle Balloon Breathing)
 * 6. Tips + mini-dialogues + short story/fable + motivational thoughts
 */
export const CHILD_CHAPTER1_BOOK = {
  number: 1,
  badge: {
    ar: 'الفصل 1 • نسخة الأطفال (8–12 سنة)',
    en: 'CHAPTER 1 • KIDS EDITION (AGES 8–12)',
  },
  title: {
    ar: 'الطفولة وجذور الأمان',
    en: 'Childhood & Roots of Safety',
  },
  subtitle: {
    ar: 'رحلة دافئة لاكتشاف عشّ الأمان والدفء حولك وكيف نطمئن قلبنا الصغير',
    en: 'A warm adventure into the safety, hugs, and calm moments that help your heart grow brave',
  },
  // 1. Opening
  openingThought: {
    ar: '«الأمان مثل الشجرة الصغيرة: كل حضن دافئ وكلمة طيبة يسقي جذورها فتكبر قوية وسعيدة.»',
    en: '“Safety is like a little tree: every warm hug and kind word waters its roots so it grows strong and happy.”',
  },
  openingLetter: (name: string): BilingualText => ({
    ar: `مرحباً يا بطلنا الجميل ${name}! هذا الفصل يشبه بطانية دافئة في يوم ممطر. لا توجد هنا اختبارات صعبة أو علامات نجاح ورسوب؛ نحن فقط نتعرّف معاً على اللحظات التي تجعل قلبك يرتاح ويشعر بالحب، وكيف نطلب المساعدة حين نحتاجها بشجاعة ولطف.`,
    en: `Hello, brave friend ${name}! This chapter feels like a cozy blanket on a rainy day. There are no hard tests or pass-and-fail grades here—we are simply exploring the moments that help your heart feel warm, loved, and safe, and how to ask for help when you need it.`,
  }),
  // 4. Guidance + Letter + Gentle Safe Dialogue
  guidanceTalk: {
    title: {
      ar: 'حديث دافئ عن الشعور بالأمان',
      en: 'A Gentle Talk About Feeling Safe',
    },
    body: {
      ar: 'من حقّ كل طفل في العالم أن يشعر بأن هناك مكاناً دافئاً وقلباً كبيراً يسمعه عندما يخاف أو يخطئ أو يحزن. الأخطاء لا تقلّل من حبّنا لأنفسنا؛ بل تعلّمنا أننا ما زلنا ننمو ونتدرّب كل يوم.',
      en: 'Every child deserves a cozy place and a caring grown-up who listens when they feel scared, make a mistake, or feel sad. Mistakes never shrink how lovable you are—they simply show you are learning and growing every day.',
    },
  },
  safetyLetter: (name: string): BilingualText => ({
    ar: `عزيزي ${name}، إذا شعرت يوماً بالخوف أو أن الهموم ثقيلة على كتفيك الصغيرين، تذكّر دائماً: أنت لست مطالباً بحلّ مشكلات الكبار وحدك، ومشاعرك كلها مرحّب بها. كلامك مع شخص تثق به خطوة شجاعة تحميك وتريح قلبك.`,
    en: `Dear ${name}, if you ever feel scared or like big worries sit heavily on your small shoulders, please remember: you never have to solve grown-up problems alone, and every feeling is welcome. Talking with someone you trust is a brave step that keeps your heart light.`,
  }),
  gentleDialogue: {
    title: {
      ar: 'حوار لطيف داخل قلبك',
      en: 'A Gentle Conversation Inside Your Heart',
    },
    turns: [
      {
        speaker: 'worry' as const,
        label: { ar: 'صوت القلق الصغير', en: 'Little Worried Voice' },
        text: {
          ar: '«أخطأتُ اليوم... أخاف أن يغضب الجميع مني أو أنني لست شاطراً كفاية.»',
          en: '“I made a mistake today… I worry everyone will be mad or think I am not good enough.”',
        },
      },
      {
        speaker: 'safe' as const,
        label: { ar: 'صوت الأمان الدافئ', en: 'Warm Safe Voice' },
        text: {
          ar: '«لا بأس يا صديقي الصغير، كل الأبطال يخطئون وهم يتعلّمون. أنا معك، وسنصلح الأمر بهدوء خطوة خطوة.»',
          en: '“It is okay, little friend—every hero makes mistakes while learning. I am right here, and we can fix this gently step by step.”',
        },
      },
      {
        speaker: 'worry' as const,
        label: { ar: 'صوت القلق الصغير', en: 'Little Worried Voice' },
        text: {
          ar: '«وهل يمكنني أن أطلب حضناً أو مساعدةً عندما أشعر بالخوف؟»',
          en: '“And is it okay to ask for a hug or help when I feel scared?”',
        },
      },
      {
        speaker: 'safe' as const,
        label: { ar: 'صوت الأمان الدافئ', en: 'Warm Safe Voice' },
        text: {
          ar: '«بالتأكيد! طلب المساعدة علامة ذكاء وشجاعة كبيرة، وأنت تستحقّ الطمأنينة دائماً.»',
          en: '“Always! Asking for help is super smart and brave, and you deserve comfort every single day.”',
        },
      },
    ],
  },
  // 5. Practical Exercises
  exercises: [
    {
      id: 'ch1_child_corner',
      title: {
        ar: 'ركن الأمان الدافئ',
        en: 'My Cozy Safety Corner',
      },
      duration: { ar: '10 دقائق', en: '10 min' },
      steps: [
        {
          ar: 'اختر زاوية هادئة في البيت أو غرفتك تشعر فيها بالراحة.',
          en: 'Pick one quiet spot in your room or home that feels calm and cozy.',
        },
        {
          ar: 'ضع فيها وسادة ناعمة، وكتاباً تحبّه أو لعبة صغيرة مفضّلة، وورقة للرسم.',
          en: 'Add a soft pillow, a favorite story or plush toy, and a sheet for doodling.',
        },
        {
          ar: 'حين تشعر بالتوتر أو الحزن، اجلس فيها لثلاث دقائق وقل: «أنا في مكاني الآمن الآن».',
          en: 'Whenever you feel worried or sad, sit there for three minutes and whisper: “I am in my safe spot now.”',
        },
      ],
      prompt: {
        ar: 'ارسم أو اكتب: ماذا سأضع في ركن الأمان الخاص بي؟',
        en: 'Draw or write: what special things will I put in my cozy safety corner?',
      },
    },
    {
      id: 'ch1_child_breath',
      title: {
        ar: 'تنفّس البالون الهادئ',
        en: 'Gentle Balloon Breathing',
      },
      duration: { ar: '3 دقائق', en: '3 min' },
      steps: [
        {
          ar: 'ضع يديك برفق على بطنك وتخيّل أن بداخله بالوناً ملوّناً.',
          en: 'Place your hands gently on your tummy and picture a colorful balloon inside.',
        },
        {
          ar: 'تنفّس من أنفك ببطء بينما تعدّ 1–2–3 ليمتلئ البالون بالهواء.',
          en: 'Breathe in slowly through your nose while counting 1–2–3 to fill the balloon.',
        },
        {
          ar: 'أخرج الهواء بهدوء من فمك بينما تعدّ 1–2–3–4 كأنك تنفخ فقاعة صابون لطيفة.',
          en: 'Breathe out gently through your mouth for 1–2–3–4 like blowing a soft soap bubble.',
        },
        {
          ar: 'كرّرها 3 مرات ولاحظ كيف يهدأ قلبك وكتفاك.',
          en: 'Repeat 3 times and notice how your heart and shoulders feel softer.',
        },
      ],
      prompt: {
        ar: 'ما لون بالونك الهادئ اليوم؟ وكيف شعرت بعد 3 أنفاس؟',
        en: 'What color is your calm balloon today, and how did you feel after 3 breaths?',
      },
    },
  ],
  // 6. Tips + Mini-Dialogues + Short Story + Motivational Thoughts
  tips: [
    {
      ar: 'إشارة المساعدة: اتفق مع أحد والديك على كلمة أو حركة بسيطة تعني «أحتاج حضناً أو استماعاً الآن».',
      en: 'Help signal: agree with a parent on a tiny word or gesture that means “I need a hug or a listening ear.”',
    },
    {
      ar: 'طقس قبل النوم: احكِ في المساء شيئاً واحداً أفرحك اليوم وشيئاً صغيراً تريد قوله قبل أن تنام.',
      en: 'Bedtime ritual: share one smile from today and one tiny thought before going to sleep.',
    },
    {
      ar: 'كلمة السر للشجاعة: قل لنفسك عند الخطأ «أخطأتُ لأني أتعلم، وغداً سأجرب من جديد بهدوء».',
      en: 'Brave motto: after a mistake, whisper “I stumbled because I am learning, and I will try again calmly.”',
    },
  ],
  miniDialogues: [
    {
      prompt: { ar: 'حين أشعر بالخوف في الليل أو بعد حلم مزعج:', en: 'When I feel scared at night or after a bad dream:' },
      say: { ar: '«ممكن تجلس بجانبي قليلاً حتى يهدأ قلبي؟»', en: '“Could you sit with me for a minute until my heart feels calm?”' },
    },
    {
      prompt: { ar: 'حين أخطئ في لعبة أو واجب مدرسي:', en: 'When I make a mistake in a game or homework:' },
      say: { ar: '«آسف لأنني أخطأت؛ هل نصلحه معاً خطوة بخطوة؟»', en: '“Oops, I made a mistake. Can we fix it together step by step?”' },
    },
  ],
  story: {
    title: {
      ar: 'حدوتة: البطة الصغيرة والعش الدافئ',
      en: 'Story: The Little Duckling & the Warm Nest',
    },
    body: {
      ar: 'في مساءٍ هبّت فيه ريح خفيفة قرب البحيرة، سمعت البطة الصغيرة صوت أوراق الشجر تتحرك فخافت، واختبأت خلف صخرة باردة. لكن أمها رأتها، واقتربت بهدوء دون استعجال، وفتحت جناحيها الدافئين وقالت: «الأمان لا يعني ألا تهبّ الرياح أبداً؛ الأمان يعني أن هناك عشاً دافئاً تعود إليه كلما خفت». جلست البطة الصغيرة قرب أمها، وأخذت ثلاث أنفاس بطيئة، ثم أدركت أن الريح ليست وحشاً مخيفاً، فعادت تبتسم وتستعد للسباحة في الصباح.',
      en: 'One breezy evening by the pond, a little duckling heard the leaves rustle, grew scared, and hid behind a chilly rock. Her mama gently walked over, opened her warm soft wings, and smiled: “Safety does not mean the wind never blows. Safety means you always have a warm nest to come back to.” The duckling snuggled close, took three slow breaths, realized the wind was just breeze, and drifted off happily dreaming of tomorrow’s swim.',
    },
    moral: {
      ar: 'العبرة الجميلة: الخوف أحياناً ضيف عابر، والعش الدافئ والأنفاس الهادئة يعيدان لقلبك الأمان.',
      en: 'Sweet moral: Fear is just a passing breeze; a warm nest and slow breaths always bring calm back home.',
    },
  },
  motivationalThoughts: [
    {
      ar: 'أنت محبوبٌ وآمن وقادر على التعلّم في كل يوم جديد.',
      en: 'You are loved, safe, and growing braver every single day.',
    },
    {
      ar: 'الدموع ليست ضعفاً؛ إنها طريقة القلب ليغسل الحزن ثم يبتسم من جديد.',
      en: 'Tears are not weakness—they are how a heart gently washes away sadness.',
    },
    {
      ar: 'كل خطوة صغيرة تطلب فيها المساعدة تجعلك أكثر شجاعة وحكمة.',
      en: 'Every small time you ask for help makes you even wiser and braver.',
    },
  ],
} as const;
