import type {
  BilingualText,
  Language,
  LikertValue,
} from '../types/platform.ts';

export const CHILD_CHAPTER2_ID = 'ext-ec';
export const CHILD_CHAPTER2_SCHEMA_KEY = 'chapter_2';

export type ChildChapter2SubscaleId =
  | 'predictability_routine'
  | 'clear_boundaries'
  | 'home_emotional_balance';

export interface ChildChapter2SubscaleMeta {
  id: ChildChapter2SubscaleId;
  label: BilingualText;
  description: BilingualText;
  highNote: BilingualText;
  moderateNote: BilingualText;
  lowNote: BilingualText;
}

export interface ChildChapter2Question {
  id: string;
  subscaleId: ChildChapter2SubscaleId;
  /** When true, aligned calm/clarity score uses `reversed = 4 - raw`. */
  reverse: boolean;
  text: BilingualText;
  situationTag: BilingualText;
  eduComment: {
    high: BilingualText;
    moderate: BilingualText;
    low: BilingualText;
    skipped: BilingualText;
  };
}

export interface ChildChapter2SubscaleScore {
  id: ChildChapter2SubscaleId;
  label: BilingualText;
  description: BilingualText;
  score100: number | null;
  level: 'low' | 'moderate' | 'high' | 'unanswered';
  answeredCount: number;
  totalCount: number;
  summary: BilingualText;
}

export interface ChildChapter2ItemReview {
  id: string;
  subscaleId: ChildChapter2SubscaleId;
  subscaleLabel: BilingualText;
  reverse: boolean;
  text: BilingualText;
  situationTag: BilingualText;
  selectedValue: LikertValue | undefined;
  raw0to4: number | null;
  adjusted0to4: number | null;
  band: 'low' | 'moderate' | 'high' | 'skipped' | 'unanswered';
  comment: BilingualText;
}

export interface ChildChapter2ScoreSummary {
  chapterId: 'ext-ec';
  schemaKey: 'chapter_2';
  scale: [0, 4];
  overallScore100: number | null;
  overallLevel: 'low' | 'moderate' | 'high' | 'unanswered';
  answeredCount: number;
  skippedCount: number;
  totalItems: number;
  subscales: Record<ChildChapter2SubscaleId, ChildChapter2SubscaleScore>;
  itemReviews: ChildChapter2ItemReview[];
  evaluationHeadline: BilingualText;
  evaluationBody: BilingualText;
}

export const CHILD_CHAPTER2_SUBSCALES: Record<
  ChildChapter2SubscaleId,
  ChildChapter2SubscaleMeta
> = {
  predictability_routine: {
    id: 'predictability_routine',
    label: {
      ar: 'التنبؤية ووضوح الروتين',
      en: 'Predictability & Daily Routine',
    },
    description: {
      ar: 'مدى وضوح جدول اليوم ومعرفة ما سيحدث بعد المدرسة أو وقت اللعب أو عند حدوث خطأ صغير.',
      en: 'How clear daily steps feel—knowing what comes after school, playtime, or a small mistake.',
    },
    highNote: {
      ar: 'روتين يومك واضح ومريح غالباً، وهذا يمنح عقلك الصغير طاقة جميلة للّعب والتركيز.',
      en: 'Your daily routine feels clear and steady, giving your brain happy energy to play and learn.',
    },
    moderateNote: {
      ar: 'أكثر أوقات يومك منظّمة مع بعض التغيّرات المفاجئة، ولوحة الروتين البسيطة ستسهّل الأمر أكثر.',
      en: 'Most of your day flows steadily with a few surprises—a tiny routine board makes changes even easier.',
    },
    lowNote: {
      ar: 'قد تتبدّل خطط اليوم كثيراً هذه الأيام؛ وضع خطوات بسيطة للصباح والمساء يمنحك راحة أكبر.',
      en: 'Days may feel full of sudden changes right now; three simple morning-and-night steps help calm the rush.',
    },
  },
  clear_boundaries: {
    id: 'clear_boundaries',
    label: {
      ar: 'وضوح الحدود والقواعد',
      en: 'Clear Rules & Boundaries',
    },
    description: {
      ar: 'إحساس الطفل بأن قواعد البيت مفهومة وثابتة، وأن الحديث والسؤال «لماذا؟» مسموح باحترام.',
      en: 'How clear, fair, and steady house rules feel—and how safe it is to speak up or ask “why?” kindly.',
    },
    highNote: {
      ar: 'القواعد في بيتك واضحة وتحمي الجميع، ويمكنك السؤال عن السبب باحترام دون خوف.',
      en: 'Rules at home feel clear and fair, and you can share ideas or ask “why?” respectfully.',
    },
    moderateNote: {
      ar: 'معظم القواعد واضحة وتحتاج أحياناً لتذكير بسيط أو حديث هادئ بينك وبين الكبار.',
      en: 'Most rules make sense, and a calm chat about one tricky rule keeps everyone on the same page.',
    },
    lowNote: {
      ar: 'توضيح 3 قواعد بسيطة ومفهومة في البيت يساعد الأطفال والكبار على اللعب والتفاهم بهدوء.',
      en: 'Writing down 3 simple, kind house rules helps kids and grown-ups understand each other more calmly.',
    },
  },
  home_emotional_balance: {
    id: 'home_emotional_balance',
    label: {
      ar: 'التوازن العاطفي في البيت',
      en: 'Emotional Balance at Home',
    },
    description: {
      ar: 'مقدار الهدوء في جوّ البيت دون الحاجة لمراقبة الأصوات أو الخطوات أو مزاج الغرفة باستمرار.',
      en: 'How calm the home mood feels without needing to monitor voices, footsteps, or everyone’s mood.',
    },
    highNote: {
      ar: 'جوّ البيت مريح ومتوازن غالباً، فتستطيع الطلب والاسترخاء والضحك بعفوية.',
      en: 'The home mood mostly feels balanced and calm, so you can relax, ask for things, and laugh freely.',
    },
    moderateNote: {
      ar: 'يمرّ البيت بلحظات هدوء وأخرى مزدحمة أو سريعة؛ هذا طبيعي، وخطة الطوارئ الهادئة تساعدك.',
      en: 'Every home has calm moments and busy days—a tiny calm plan helps you stay steady during loud times.',
    },
    lowNote: {
      ar: 'يبدو أن الجو يكون متوتراً أو سريعاً أحياناً؛ تذكّر أن ذلك ليس ذنبك أبداً، ومن حقّك أن تطلب هدوءاً.',
      en: 'Sometimes the room feels tense or rushed—remember it is never your fault, and you deserve calm.',
    },
  },
};

export const CHILD_CHAPTER2_SUBSCALE_ORDER: ChildChapter2SubscaleId[] = [
  'predictability_routine',
  'clear_boundaries',
  'home_emotional_balance',
];

/**
 * 10 concrete child-friendly items reusing EC-1..EC-10 IDs.
 * Negative tension items (EC-3, EC-4, EC-8, EC-10) use `reverse: true` (`4 - raw`).
 * Zero blaming or accusing wording toward families.
 */
export const CHILD_CHAPTER2_QUESTIONS: ChildChapter2Question[] = [
  {
    id: 'EC-1',
    subscaleId: 'predictability_routine',
    reverse: false,
    situationTag: { ar: 'قبل أن أتكلم', en: 'Before Speaking' },
    text: {
      ar: 'أعرف غالباً كيف سيردّ الكبار في البيت عليّ عندما أطلب شيئاً أو أحكي عن يومي.',
      en: 'I usually know how grown-ups at home will answer when I ask for something or share my day.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: توقّع رد فعلٍ واضح وهادئ يمنح الطفل ثقةً جميلة في التعبير عن نفسه.',
        en: 'Learning note: Knowing what kind of response to expect helps kids speak up with calm confidence.',
      },
      moderate: {
        ar: 'معلومة تربوية: الناس تتعب أحياناً فتتغير نبرتها قليلاً؛ يمكنك اختيار وقت هادئ للسؤال.',
        en: 'Learning note: Busy days change everyone’s energy—picking a calm minute to chat helps a lot.',
      },
      low: {
        ar: 'معلومة تربوية: إذا تغيّر الرد فجأة فغالباً بسبب انشغال الكبار أو تعبهم، وليس بسببك أنت.',
        en: 'Learning note: Sudden reactions usually come from grown-up stress or busyness, never because you are bad.',
      },
      skipped: {
        ar: 'تخطّيت هذا السؤال؛ يمكنك العودة إليه لاحقاً بكل هدوء.',
        en: 'Skipped—you can revisit it whenever you feel comfortable.',
      },
    },
  },
  {
    id: 'EC-2',
    subscaleId: 'predictability_routine',
    reverse: false,
    situationTag: { ar: 'بعد خطأ صغير', en: 'Small Mistakes' },
    text: {
      ar: 'عندما يحدث خطأ صغير مثل انسكاب الماء، أعرف غالباً الخطوة الهادئة التي ستتبعه.',
      en: 'When a small spill or mistake happens, I usually know the calm next step to fix it.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: وضوح الخطوات بعد الخطأ يحوّل المواقف الصغيرة إلى تعلّم هادئ دون ذعر.',
        en: 'Learning note: Clear next steps turn everyday spills into calm problem-solving without panic.',
      },
      moderate: {
        ar: 'معلومة تربوية: الاتفاق على خطوة بسيطة مثل «نحضر منديل وننظف معاً» يجعل اليوم أسهل.',
        en: 'Learning note: Agreeing on “grab a towel and clean together” makes little surprises super easy.',
      },
      low: {
        ar: 'معلومة تربوية: الأخطاء الصغيرة تحدث في كل بيت، ومن المفيد معرفة خطوة الإصلاح مسبقاً.',
        en: 'Learning note: Little accidents happen in every home—knowing the calm fix ahead of time helps everyone.',
      },
      skipped: {
        ar: 'تخطّيت هذا البند؛ ولا بأس بذلك أبداً.',
        en: 'Skipped—completely fine.',
      },
    },
  },
  {
    id: 'EC-3',
    subscaleId: 'home_emotional_balance',
    reverse: true,
    situationTag: { ar: 'قراءة الجوّ', en: 'Checking Mood' },
    text: {
      ar: 'أشعر أنني يجب أن أراقب مزاج البيت بحذر شديد قبل أن أطلب شيئاً بسيطاً.',
      en: 'I feel like I must carefully check the mood in the room before asking for something small.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: ملاحظة الآخرين علامة لطف، لكن ليس مطلوباً من الطفل مراقبة كل نبرة طوال الوقت.',
        en: 'Learning note: Noticing feelings is thoughtful, yet kids should not have to watch every mood all day.',
      },
      moderate: {
        ar: 'معلومة تربوية: يمكنك أحياناً السؤال بلطف: «هل هذا وقت مناسب لطلب صغير؟» لتطمئن أكثر.',
        en: 'Learning note: Asking gently, “Is now a good time for a tiny question?” gives clear, cozy signals.',
      },
      low: {
        ar: 'معلومة تربوية: الراحة في طلب الحاجات البسيطة تعني أن قلبك يشعر بأمان وتوازن جميل في البيت.',
        en: 'Learning note: Feeling comfortable asking for small needs shows lovely calm and ease at home.',
      },
      skipped: {
        ar: 'تخطّيت هذا السؤال؛ يمكنك اختيار وقت مناسب لك.',
        en: 'Skipped—take your time.',
      },
    },
  },
  {
    id: 'EC-4',
    subscaleId: 'home_emotional_balance',
    reverse: true,
    situationTag: { ar: 'وقت الخلاف', en: 'Disagreements' },
    text: {
      ar: 'عندما يختلف الكبار في البيت، أشعر أن الجوّ يصبح ثقيلاً وغير مريح لوقت طويل.',
      en: 'When grown-ups disagree at home, the room feels heavy and tense for a while.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: خلافات الكبار تحدث أحياناً وهي مسؤوليتهم وحدهم؛ يمكنك الذهاب لركنك الهادئ حينها.',
        en: 'Learning note: Grown-up disagreements belong to grown-ups—moving to your calm corner helps protect your peace.',
      },
      moderate: {
        ar: 'معلومة تربوية: بعد أي نقاش، سماع جملة «تصالحنا وكل شيء بخير» يريح قلب الأطفال كثيراً.',
        en: 'Learning note: Hearing “We talked it out and things are okay” brings huge relief after disagreements.',
      },
      low: {
        ar: 'معلومة تربوية: حلّ الخلافات بهدوء أمام الأطفال يعلّمهم مهارة رائعة في التواصل والمحبة.',
        en: 'Learning note: Calm problem-solving teaches children wonderful lifelong teamwork skills.',
      },
      skipped: {
        ar: 'تخطّيت هذا البند؛ تذكّر أن مشكلات الكبار ليست ذنبك.',
        en: 'Skipped—remember grown-up disagreements are never your fault.',
      },
    },
  },
  {
    id: 'EC-5',
    subscaleId: 'clear_boundaries',
    reverse: false,
    situationTag: { ar: 'الكلام بأمان', en: 'Safe Voice' },
    text: {
      ar: 'أستطيع أن أتكلم بصراحة في البيت دون خوف من السخرية أو الضحك عليّ.',
      en: 'Home feels like a safe place to speak my mind without being teased or laughed at.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: الاحترام عند الحوار يبني جسراً قوياً بين الطفل وأسرته ويشجعه على الصدق.',
        en: 'Learning note: Respectful listening builds a strong trust bridge so kids stay open and honest.',
      },
      moderate: {
        ar: 'معلومة تربوية: تذكّر أن أفكارك وأسئلتك تستحق الاحترام في كل مرة تطرحها بلطف.',
        en: 'Learning note: Your thoughts and questions deserve kindness every single time you share them.',
      },
      low: {
        ar: 'معلومة تربوية: يمكنك البدء بمشاركة فكرة صغيرة مع أكثر شخص يشعرك بالراحة والاستماع.',
        en: 'Learning note: Start by sharing one small thought with the grown-up who listens most gently.',
      },
      skipped: {
        ar: 'تخطّيت هذا البند، ولا بأس بذلك.',
        en: 'Skipped—totally okay.',
      },
    },
  },
  {
    id: 'EC-6',
    subscaleId: 'clear_boundaries',
    reverse: false,
    situationTag: { ar: 'قواعد البيت', en: 'House Rules' },
    text: {
      ar: 'قواعد البيت واضحة ومفهومة لي ولا تتغيّر فجأة بلا سبب.',
      en: 'The rules at home are clear and steady, not suddenly changed without a reason.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: القواعد الثابتة واللطيفة تشبه أرصفة الطريق الآمن؛ تجعل الأطفال يتحركون بثقة.',
        en: 'Learning note: Clear, steady rules act like friendly guardrails—helping kids feel sure and safe.',
      },
      moderate: {
        ar: 'معلومة تربوية: لو تغيّرت قاعدة يوماً (مثل وقت النوم بالعطلة)، شرح السبب البسيط يزيل الحيرة.',
        en: 'Learning note: When a rule changes for a special day, a quick reason prevents confusion.',
      },
      low: {
        ar: 'معلومة تربوية: الاتفاق على 3 قواعد ثابتة وتعليقها برسوم لطيفة يجعل اليوم أسهل للجميع.',
        en: 'Learning note: Drawing 3 clear family rules together makes every day smoother for everyone.',
      },
      skipped: {
        ar: 'تخطّيت هذا السؤال؛ يمكنك رسم قواعدك الثلاث المفضلة لاحقاً.',
        en: 'Skipped—you can doodle 3 favorite calm rules later.',
      },
    },
  },
  {
    id: 'EC-7',
    subscaleId: 'predictability_routine',
    reverse: false,
    situationTag: { ar: 'وقت الراحة', en: 'Rest Time' },
    text: {
      ar: 'في يومي وقت واضح وهادئ للراحة واللعب في البيت وليس فقط للواجبات والاستعجال.',
      en: 'My day at home has calm time for rest and play, not only homework and rushing.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: توازن الواجب مع اللعب والراحة يساعد الدماغ الصغير على الفرح والتعلّم السريع.',
        en: 'Learning note: Balancing homework with rest and play helps growing minds stay bright and joyful.',
      },
      moderate: {
        ar: 'معلومة تربوية: إضافة 15 دقيقة لعب هادئ بعد المدرسة تعيد شحن طاقتك بابتسامة.',
        en: 'Learning note: Even 15 calm play minutes after school recharge your energy wonderfully.',
      },
      low: {
        ar: 'معلومة تربوية: كل طفل يحتاج وقت راحة منتظم مثلما يحتاج إلى الأكل والنوم.',
        en: 'Learning note: Rest and play are daily fuel for kids, just like food and sleep.',
      },
      skipped: {
        ar: 'تخطّيت هذا البند؛ لا تنسَ استراحة لطيفة اليوم.',
        en: 'Skipped—enjoy a calm little break today.',
      },
    },
  },
  {
    id: 'EC-8',
    subscaleId: 'home_emotional_balance',
    reverse: true,
    situationTag: { ar: 'سماع الخطوات', en: 'Listening Closely' },
    text: {
      ar: 'أنتبه بسرعة لصوت الباب أو الخطوات لأعرف هل سيكون الجو اليوم هادئاً أم متوتراً.',
      en: 'I listen closely to footsteps or the door to guess if the day will feel calm or tense.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: حين يبقى جسم الطفل في حالة ترقّب، تساعده طقوس الترحيب الهادئة عند الباب على الاطمئنان.',
        en: 'Learning note: A warm hello ritual at the door helps relaxed brains turn off unnecessary alertness.',
      },
      moderate: {
        ar: 'معلومة تربوية: أخذ نفسين عميقين وتذكّر أن «كل شخص يحمل يوماً مختلفاً» يخفّف القلق سريعاً.',
        en: 'Learning note: Two calm breaths remind your body that grown-ups’ busy days are not emergencies.',
      },
      low: {
        ar: 'معلومة تربوية: حين لا يضطر الطفل للتوقّع القَلِق، يصبح وقت اللعب والتركيز أمتع وأكثر هدوءاً.',
        en: 'Learning note: When kids can relax without guessing tension, play and focus bloom naturally.',
      },
      skipped: {
        ar: 'تخطّيت هذا السؤال، وهذا حقك دائماً.',
        en: 'Skipped—always okay.',
      },
    },
  },
  {
    id: 'EC-9',
    subscaleId: 'clear_boundaries',
    reverse: false,
    situationTag: { ar: 'رأي واختلاف', en: 'Sharing Opinions' },
    text: {
      ar: 'مسموح لي أن أقول رأيي أو أسأل «لماذا؟» بأدب حتى لو كان مختلفاً عن رأي الكبار.',
      en: 'I am allowed to share my opinion or ask “why?” politely even if it is different.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: التعبير عن الرأي بأدب يدرّب الطفل على التفكير السليم والاحترام المتبادل.',
        en: 'Learning note: Asking “why?” politely grows thoughtful minds and healthy mutual respect.',
      },
      moderate: {
        ar: 'معلومة تربوية: عبارة «لدي فكرة أخرى، هل أشاركها؟» تفتح باب الحوار اللطيف.',
        en: 'Learning note: Saying “I have another idea—may I share it?” invites calm listening.',
      },
      low: {
        ar: 'معلومة تربوية: الاختلاف في الرأي لا ينقص المحبة، بل يساعد الأسرة على فهم احتياجات كل فرد.',
        en: 'Learning note: Different opinions never shrink love; they help families understand each other.',
      },
      skipped: {
        ar: 'تخطّيت هذا البند؛ أفكارك جميلة وتستحق المشاركة.',
        en: 'Skipped—your ideas always matter.',
      },
    },
  },
  {
    id: 'EC-10',
    subscaleId: 'home_emotional_balance',
    reverse: true,
    situationTag: { ar: 'الأصوات العالية', en: 'Loud Voices' },
    text: {
      ar: 'أشعر بالتوتّر أو أنفزع بسرعة عندما يرتفع الصوت فجأة داخل الغرفة.',
      en: 'I get startled or tense quickly when voices suddenly get loud inside a room.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: حساسية الأذن والقلب للصوت العالي استجابة طبيعية؛ سدّ الأذن برفق أو أخذ 3 أنفاس يساعد فوراً.',
        en: 'Learning note: Startling at loud voices is a natural protective reflex—three slow breaths help settle your body.',
      },
      moderate: {
        ar: 'معلومة تربوية: كثير من الأطفال يحبون الأصوات الهادئة؛ لا بأس بطلب «ممكن نتكلم بصوت أهدأ قليلاً؟».',
        en: 'Learning note: Lots of kids prefer softer voices—it is okay to politely ask, “Could we speak a little quieter?”',
      },
      low: {
        ar: 'معلومة تربوية: هدوء النبرة في الغرفة يعطي الطفل إحساساً ممتازاً بالراحة والأمان الجسدي.',
        en: 'Learning note: Calm indoor voices help kids stay steady, comfortable, and focused.',
      },
      skipped: {
        ar: 'تخطّيت هذا البند؛ تذكّر أن هدوءك مهم.',
        en: 'Skipped—your calm always matters.',
      },
    },
  },
];

function clamp0to100(val: number): number {
  return Math.max(0, Math.min(100, Math.round(val)));
}

function getBand(score100: number | null): 'low' | 'moderate' | 'high' | 'unanswered' {
  if (score100 === null) return 'unanswered';
  if (score100 >= 67) return 'high';
  if (score100 >= 34) return 'moderate';
  return 'low';
}

/**
 * Pure Chapter 2 (`chapter_2` / `ext-ec`, `ageCohort === 'child'`) scoring engine.
 * - Uses exact 0–4 scale (`raw = storedVal - 1`, storedVal ∈ 1..5).
 * - Reverse-scored items (`EC-3`, `EC-4`, `EC-8`, `EC-10`) apply `reversed = 4 - raw`.
 * - Subscale & overall formula: `score_100 = (sum / (itemsCount * 4)) * 100`.
 */
export function computeChildChapter2Score(
  answers: Record<string, LikertValue>,
): ChildChapter2ScoreSummary {
  let totalSum = 0;
  let totalAnswered = 0;
  let totalSkipped = 0;

  const subscales = {} as Record<ChildChapter2SubscaleId, ChildChapter2SubscaleScore>;
  const itemReviews: ChildChapter2ItemReview[] = [];

  for (const subId of CHILD_CHAPTER2_SUBSCALE_ORDER) {
    const meta = CHILD_CHAPTER2_SUBSCALES[subId];
    const items = CHILD_CHAPTER2_QUESTIONS.filter((q) => q.subscaleId === subId);

    let sum = 0;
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
          adjusted0to4: null,
          band: 'skipped',
          comment: q.eduComment.skipped,
        });
        continue;
      }

      if (typeof val === 'number' && Number.isFinite(val) && val >= 1 && val <= 5) {
        const raw0to4 = Math.max(0, Math.min(4, Math.round(val) - 1));
        const adjusted0to4 = q.reverse ? 4 - raw0to4 : raw0to4;
        sum += adjusted0to4;
        totalSum += adjusted0to4;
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
          adjusted0to4,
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
          adjusted0to4: null,
          band: 'unanswered',
          comment: {
            ar: 'لم يُجب عن هذا السؤال بعد؛ ويمكن قراءته بهدوء مع أحد الوالدين أو المرافق.',
            en: 'Not answered yet—answer gently anytime with a parent or trusted adult.',
          },
        });
      }
    }

    const score100 = answered > 0 ? clamp0to100((sum / (answered * 4)) * 100) : null;
    const level = getBand(score100);
    const summary: BilingualText =
      level === 'high'
        ? meta.highNote
        : level === 'moderate'
          ? meta.moderateNote
          : level === 'low'
            ? meta.lowNote
            : {
                ar: 'بانتظار إجابات هذا البُعد لتظهر رسالته اللطيفة.',
                en: 'Waiting for answers here to display its calm note.',
              };

    subscales[subId] = {
      id: subId,
      label: meta.label,
      description: meta.description,
      score100,
      level,
      answeredCount: answered,
      totalCount: items.length,
      summary,
    };
  }

  const overallScore100 =
    totalAnswered > 0 ? clamp0to100((totalSum / (totalAnswered * 4)) * 100) : null;
  const overallLevel = getBand(overallScore100);

  const evaluationHeadline: BilingualText =
    overallLevel === 'high'
      ? {
          ar: 'خريطة بيتك واضحة ومطمئنة جداً',
          en: 'Your Home Map Feels Clear & Steady',
        }
      : overallLevel === 'moderate'
        ? {
            ar: 'يومك متوازن مع مفاجآت صغيرة طبيعية',
            en: 'Your Day Feels Steady With Normal Little Surprises',
          }
        : overallLevel === 'low'
          ? {
              ar: 'روتين بسيط وخطة هادئة سيمنحانك راحة أكبر',
              en: 'A Simple Routine & Calm Plan Will Help You Shine',
            }
          : {
              ar: 'ابدأ استكشاف لوحة يومك بهدوء',
              en: 'Begin Exploring Your Daily Routine Map Calmly',
            };

  const evaluationBody: BilingualText =
    overallLevel === 'high'
      ? {
          ar: 'قواعد يومك ووقتك للراحة واضحة غالباً؛ وهذا يمنحك طاقة جميلة للعب والتعلّم بابتسامة.',
          en: 'House rules and rest times mostly feel clear and predictable, giving you joyful energy to learn and play.',
        }
      : overallLevel === 'moderate'
        ? {
            ar: 'هناك أشياء واضحة ومريحة وأخرى تتغير أحياناً. استخدام «لوحة روتين اليوم» و«خطة الطوارئ الهادئة» يجعل المفاجآت أسهل بكثير.',
            en: 'Many parts of your day feel steady while some plans shift. Your Daily Routine Board and Calm Change Plan make surprises easy to handle.',
          }
        : overallLevel === 'low'
          ? {
              ar: 'يبدو أن تغيّر الجدول أو الأصوات المفاجئة تتعبك أحياناً. تذكّر أن ذلك ليس ذنبك أو خطأ أحد؛ هي مهارة ترتيب بسيطة نبنيها معاً خطوة بخطوة.',
              en: 'Sudden schedule shifts or loud moments can feel tiring. Remember this is nobody’s blame—simple calm habits make every day gentler step by step.',
            }
          : {
              ar: 'أجب عن الأسئلة القصيرة لتظهر لك خريطة روتينك اليومي والأبعاد الثلاثة.',
              en: 'Answer the short questions to see your daily routine map across all three areas.',
            };

  return {
    chapterId: CHILD_CHAPTER2_ID,
    schemaKey: CHILD_CHAPTER2_SCHEMA_KEY,
    scale: [0, 4],
    overallScore100,
    overallLevel,
    answeredCount: totalAnswered,
    skippedCount: totalSkipped,
    totalItems: CHILD_CHAPTER2_QUESTIONS.length,
    subscales,
    itemReviews,
    evaluationHeadline,
    evaluationBody,
  };
}

export function getChildChapter2Question(id: string): ChildChapter2Question | null {
  return CHILD_CHAPTER2_QUESTIONS.find((q) => q.id === id) ?? null;
}

export const CHILD_CHAPTER2_BOOK = {
  number: 2,
  badge: {
    ar: 'الفصل 2 • نسخة الأطفال (8–12 سنة)',
    en: 'CHAPTER 2 • KIDS EDITION (AGES 8–12)',
  },
  title: {
    ar: 'البيئة الأسرية والتنبؤية',
    en: 'Family Environment & Predictability',
  },
  subtitle: {
    ar: 'كيف تساعدنا القواعد الواضحة وروتين اليوم اللطيف على الشعور بالهدوء عند المفاجآت',
    en: 'How clear rules and cozy daily routines help us stay calm even when plans suddenly change',
  },
  openingThought: {
    ar: '«الروتين يشبه خريطة طريق جميلة: حتى لو ظهر منعطف مفاجئ، تبقى تعرف كيف تبتسم وتكمل الطريق.»',
    en: '“A routine is like a friendly road map: even when a surprise turn appears, you still know how to stay calm and keep going.”',
  },
  openingLetter: (name: string): BilingualText => ({
    ar: `أهلاً بصديقنا المنظّم ${name}! هل جرّبت يوماً أن تكون متحمّساً لنزهة ثم يهطل المطر فجأة ويتغيّر الموعد؟ هذا الفصل لا يلوم أحداً ولا يبحث عن أخطاء، بل يعطيك أدوات ذكية وممتعة لفهم قواعد يومك والتعامل بهدوء مع أي تغيير مفاجئ.`,
    en: `Hi there, smart planner ${name}! Have you ever been excited for a picnic and then surprise rain moved it to another day? This chapter never blames anyone—it gives you cozy tools to understand house routines and stay steady when plans switch.`,
  }),
  guidanceTalk: {
    title: {
      ar: 'ماذا أفعل عندما يتغيّر جدول اليوم فجأة؟',
      en: 'What Can I Do When Today’s Plan Changes Suddenly?',
    },
    body: {
      ar: 'في كل بيت تمرّ أيام مزدحمة أو تتغير المواعيد فجأة بسبب عمل أو مطر أو تعب. عندما يتغير الجدول، قد يشعر القلب بمفاجأة أو ضيق. الخطوات الثلاث البسيطة هي: (1) توقّف وخذ نفسين، (2) اسأل بلطف «ما الخطة الجديدة؟»، (3) اختر شيئاً واحداً صغيراً تعرف أنك تحبه الآن.',
      en: 'Every family has busy days where plans change because of weather, traffic, or tired grown-ups. When schedules switch, your tummy can feel surprised. Try 3 simple steps: (1) pause for two slow breaths, (2) ask kindly “What is Plan B?”, (3) pick one tiny cozy activity you enjoy right now.',
    },
  },
  safetyLetter: (name: string): BilingualText => ({
    ar: `عزيزي ${name}، البيت مثل السفينة والروتين مثل الأشرعة: أحياناً تهب ريح سريعة فيتغيّر الاتجاه قليلاً، لكنك دائماً تستطيع أن تسأل بوضوح عمّا سيحدث بعد قليل، وأن تطلب دقيقة هدوء لتستعد.`,
    en: `Dear ${name}, a family is like a gentle sailboat and routines are its sails: sometimes a breeze shifts the schedule, yet you can always ask clearly what comes next and take one quiet minute to adjust.`,
  }),
  gentleDialogue: {
    title: {
      ar: 'حوار نفسي: حين تتغيّر الخطة فجأة',
      en: 'Heart Dialogue: When Plans Suddenly Switch',
    },
    turns: [
      {
        speaker: 'worry' as const,
        label: { ar: 'صوت المفاجأة', en: 'Surprised Voice' },
        text: {
          ar: '«أوه! كان من المفترض أن نلعب في الحديقة الآن... لماذا تغيّر كل شيء فجأة؟»',
          en: '“Oh no! We were supposed to go to the park right now… why did everything change?”',
        },
      },
      {
        speaker: 'safe' as const,
        label: { ar: 'صوت الخطة الهادئة', en: 'Calm Plan Voice' },
        text: {
          ar: '«من حقّي أن أشعر بالإحباط قليلاً، لكن التغيير لا يعني أن اليوم فسد. ما الخطة البديلة الممتعة في البيت؟»',
          en: '“It is okay to feel disappointed for a minute—a change does not ruin the whole day. What fun Plan B can we try indoors?”',
        },
      },
      {
        speaker: 'worry' as const,
        label: { ar: 'صوت المفاجأة', en: 'Surprised Voice' },
        text: {
          ar: '«وماذا لو كان الكبار متعبين أو مشغولين الآن؟»',
          en: '“What if the grown-ups look busy or tired right now?”',
        },
      },
      {
        speaker: 'safe' as const,
        label: { ar: 'صوت الخطة الهادئة', en: 'Calm Plan Voice' },
        text: {
          ar: '«أتذكّر أن تعبهم ليس بسببي! سآخذ كتابي أو لعبتي الهادئة ثم أسأل بلطف لاحقاً.»',
          en: '“I remind myself their busy mood is not my fault! I can enjoy a quiet book or game and ask nicely later.”',
        },
      },
    ],
  },
  exercises: [
    {
      id: 'ch2_child_routine',
      title: {
        ar: 'لوحة روتين اليوم',
        en: 'My Daily Routine Board',
      },
      duration: { ar: '10 دقائق', en: '10 min' },
      steps: [
        {
          ar: 'قسّم ورقة إلى 4 مربعات ملوّنة: الصباح، بعد المدرسة، وقت اللعب، قبل النوم.',
          en: 'Split a page into 4 colorful boxes: Morning, After School, Playtime, and Bedtime.',
        },
        {
          ar: 'ارسم رمزاً صغيراً لكل مربع (شمس، كتاب، كرة، هلال).',
          en: 'Doodle one simple icon in each box (sun, book, ball, crescent moon).',
        },
        {
          ar: 'ضع علامة صح بجانب كل خطوة تُنهيها بابتسامة.',
          en: 'Draw a happy checkmark beside each step you finish today.',
        },
      ],
      prompt: {
        ar: 'ما الخطوة اليومية التي تجعل يومي أجمل وأهدأ؟',
        en: 'Which daily step makes my day feel calmest and happiest?',
      },
    },
    {
      id: 'ch2_child_planb',
      title: {
        ar: 'خطة الطوارئ الهادئة (الخطة ب)',
        en: 'My Calm Plan B',
      },
      duration: { ar: '5 دقائق', en: '5 min' },
      steps: [
        {
          ar: 'اختر نشاطين هادئين تحبهما عندما تتغيّر الخطط (مثل الرسم أو لعبة التركيب أو قراءة قصة).',
          en: 'Pick two cozy backup activities for sudden plan changes (drawing, puzzles, or reading).',
        },
        {
          ar: 'درّب نفسك على جملة واحدة: «تغيّرت الخطة، فهل يمكننا تنفيذ الخطة ب؟».',
          en: 'Practice one calm line: “Plans switched—can we do Plan B for a bit?”',
        },
        {
          ar: 'خذ نفسين هادئين قبل الانتقال للنشاط الجديد.',
          en: 'Take two gentle breaths before starting your Plan B.',
        },
      ],
      prompt: {
        ar: 'ما هي خطتي الهادئة (ب) المفضلة عند أي تغيير مفاجئ؟',
        en: 'What is my favorite calm Plan B when plans suddenly switch?',
      },
    },
  ],
  tips: [
    {
      ar: 'مؤقّت الخمس دقائق: قبل تغيير النشاط، اطلب بلطف «هل يمكن إخباري قبل 5 دقائق لأرتّب ألعابي؟».',
      en: 'Five-minute heads-up: ask kindly, “Can you give me 5 minutes to wrap up my game?”',
    },
    {
      ar: 'السؤال الواضح: عندما تحتار، اسأل «هل ننهي الواجب أولاً أم نأكل ثم نلعب؟».',
      en: 'Clear question: when unsure, ask “Do we do homework first or snack then play?”',
    },
    {
      ar: 'حفظ الهدوء: إذا علا صوت في البيت، يمكنك الانتقال إلى ركنك الهادئ لبضع دقائق دون أن تكون سبباً في شيء.',
      en: 'Keep your calm: if voices get loud, step to your cozy spot for a moment knowing it is not your fault.',
    },
  ],
  miniDialogues: [
    {
      prompt: { ar: 'عندما أحتاج معرفة ترتيب المساء:', en: 'When I want to know tonight’s plan:' },
      say: { ar: '«ما هي خطتنا اليوم بعد العشاء حتى أستعدّ لها؟»', en: '“What is our plan after dinner so I can get ready?”' },
    },
    {
      prompt: { ar: 'عندما يتأجل مشوار كنت أنتظره:', en: 'When a fun outing gets moved:' },
      say: { ar: '«تضايقت قليلاً لأنني كنت متحمساً؛ متى يمكننا تحديد يوم جديد؟»', en: '“I feel a bit bummed because I was excited—when can we pick a new day?”' },
    },
  ],
  story: {
    title: {
      ar: 'حدوتة: الساعة التي غيّرت موعد النزهة',
      en: 'Story: The Clock That Moved the Picnic',
    },
    body: {
      ar: 'كان السنجاب الصغير يستعد لنزهة الجوز في الساعة الرابعة، وفجأة غطّت الغيوم السماء وبدأ المطر يتساقط! شعر السنجاب بغضب صغير لأن خطته تغيّرت. جلس لحظة، وأخذ نفسين عميقين، ثم رسم على ورقة خطة جديدة: «نزهة داخل الكوخ الدافئ بوسائد ملوّنة!». ضحك هو وأخته حين بنيا خيمة من البطانية، وتذكّرا أن المطر غيّر الموعد فقط لكنه لم يأخذ فرحهما.',
      en: 'A little squirrel had packed acorns for a four o’clock picnic when surprise rain clouds rolled in! At first he frowned because his plan changed. Then he paused, took two slow breaths, and sketched Plan B: an indoor blanket-fort picnic with cozy pillows! He and his sister laughed under the tent, realizing rain could move the clock—but never steal their fun.',
    },
    moral: {
      ar: 'العبرة الجميلة: حين نحمل «خطة ب» صغيرة في جيبنا، تصبح المفاجآت مغامرات لطيفة.',
      en: 'Sweet moral: Keeping a tiny Plan B in your pocket turns surprises into cozy adventures.',
    },
  },
  motivationalThoughts: [
    {
      ar: 'القواعد الواضحة تساعدنا أن نلعب ونكبر بأمان أكثر.',
      en: 'Clear, kind rules help us play and grow with confidence.',
    },
    {
      ar: 'مزاج الكبار وتغيّر المواعيد ليستا بسببك أبداً.',
      en: 'Busy schedules and grown-up stress are never your fault.',
    },
    {
      ar: 'أنا أستطيع أن أبقى هادئاً وذكياً حتى عندما تتغيّر الخطة.',
      en: 'I can stay calm and creative even when plans switch.',
    },
  ],
} as const;
