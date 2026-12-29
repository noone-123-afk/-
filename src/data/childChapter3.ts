import type {
  BilingualText,
  Language,
  LikertValue,
} from '../types/platform.ts';

export const CHILD_CHAPTER3_ID = 'ext-em';
export const CHILD_CHAPTER3_SCHEMA_KEY = 'chapter_3';

export type ChildChapter3SubscaleId =
  | 'emotional_labeling_gap'
  | 'feeling_unseen'
  | 'unwarranted_guilt';

export interface ChildChapter3SubscaleMeta {
  id: ChildChapter3SubscaleId;
  label: BilingualText;
  description: BilingualText;
  highGapNote: BilingualText;
  moderateGapNote: BilingualText;
  lowGapNote: BilingualText;
}

export interface ChildChapter3Question {
  id: string;
  subscaleId: ChildChapter3SubscaleId;
  /** True for positive mirror items (EM-1, EM-8, EM-10) reversed via `4 - raw` into the gap score. */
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

export interface ChildChapter3SubscaleScore {
  id: ChildChapter3SubscaleId;
  label: BilingualText;
  description: BilingualText;
  /** Gap/need score (0–100) using exact `reversed = 4 - raw` on positive mirror items. Higher = bigger need for naming/mirroring. */
  score100: number | null;
  /** Positive inverse (0–100): higher = feelings feel well-seen and mirrored. */
  mirrorWarmthScore100: number | null;
  level: 'low' | 'moderate' | 'high' | 'unanswered';
  answeredCount: number;
  totalCount: number;
  summary: BilingualText;
}

export interface ChildChapter3ItemReview {
  id: string;
  subscaleId: ChildChapter3SubscaleId;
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

export interface ChildChapter3ScoreSummary {
  chapterId: 'ext-em';
  schemaKey: 'chapter_3';
  scale: [0, 4];
  /** Overall gap score (0–100) using exact `reversed = 4 - raw`. Lower = stronger mirroring & feeling seen. */
  overallScore100: number | null;
  /** Friendly inverse (0–100): higher = brighter feelings mirror. */
  mirrorWarmthScore100: number | null;
  overallLevel: 'low' | 'moderate' | 'high' | 'unanswered';
  answeredCount: number;
  skippedCount: number;
  totalItems: number;
  subscales: Record<ChildChapter3SubscaleId, ChildChapter3SubscaleScore>;
  itemReviews: ChildChapter3ItemReview[];
  evaluationHeadline: BilingualText;
  evaluationBody: BilingualText;
}

export const CHILD_CHAPTER3_SUBSCALES: Record<
  ChildChapter3SubscaleId,
  ChildChapter3SubscaleMeta
> = {
  emotional_labeling_gap: {
    id: 'emotional_labeling_gap',
    label: {
      ar: 'فراغ التسمية العاطفية',
      en: 'Naming Feelings Together',
    },
    description: {
      ar: 'مدى توفّر كلمات بسيطة ومرآة لطيفة تساعد الطفل على معرفة اسم شعوره وقت الحزن أو الفرح أو الحيرة.',
      en: 'How often someone helps put gentle words on feelings during joy, sadness, worry, or confusion.',
    },
    highGapNote: {
      ar: 'قد يصعب أحياناً معرفة اسم شعورك؛ وبطاقات المشاعر اليومية ستساعدك كمرآة ملوّنة واضحة.',
      en: 'Finding the exact word for a feeling can feel tricky right now—daily feeling cards act like a bright color mirror.',
    },
    moderateGapNote: {
      ar: 'تعرف أسماء مشاعرك في أوقات كثيرة، ومع تدريب «مرآة المشاعر» ستصبح أسهل وأوضح.',
      en: 'You already know many feeling words, and the Daily Feelings Mirror helps even subtle ones shine clearly.',
    },
    lowGapNote: {
      ar: 'جميل جداً! تجد حولك كلمات واضحة ومساعدة لطيفة لتسمية ما تشعر به في قلبك.',
      en: 'Wonderful! You have clear words and kind help for naming what lives inside your heart.',
    },
  },
  feeling_unseen: {
    id: 'feeling_unseen',
    label: {
      ar: 'الشعور بالشفافية / عدم الملاحظة',
      en: 'Feeling Seen & Noticed',
    },
    description: {
      ar: 'هل يشعر الطفل بأن من حوله يلاحظون تعبه وحزنه وفرحه حقاً، أم فقط العلامات والطاعة؟',
      en: 'Whether grown-ups notice your inner feelings—not only chores, neatness, or school grades.',
    },
    highGapNote: {
      ar: 'قد تشعر أحياناً أن مشاعرك لا تُرى سريعاً؛ تذكّر أن قلبك ليس شفافاً أبداً ومشاعرك حقيقية ومهمة.',
      en: 'Sometimes feelings may feel overlooked—remember you are never invisible, and your inner world matters deeply.',
    },
    moderateGapNote: {
      ar: 'يُلاحَظ شعورك في كثير من الأحيان، وجملة «أريد أن أحكي عمّا أشعر به» تساعد الآخرين على الانتباه أكثر.',
      en: 'Your feelings are noticed often, and saying “Can I share how my heart feels?” helps others tune in even better.',
    },
    lowGapNote: {
      ar: 'يوجد حولك من يراك وينصت إليك بصدق، وهذا يملأ قلبك بالدفء والثقة.',
      en: 'Kind listeners around you truly see and hear you, filling your heart with warmth and trust.',
    },
  },
  unwarranted_guilt: {
    id: 'unwarranted_guilt',
    label: {
      ar: 'الذنب غير المبرر عند الشعور',
      en: 'Unfair Guilt About Feelings',
    },
    description: {
      ar: 'هل يخجل الطفل من مشاعره أو يخفي حاجته للحضن حتى لا يزعج أحداً أو يُثقل عليه؟',
      en: 'Whether you hide tears or needs out of worry about bothering others or making them upset.',
    },
    highGapNote: {
      ar: 'يبدو أنك تحاول أحياناً إخفاء ضيقك كي لا تزعج أحداً؛ لست عبئاً أبداً، ومن حقّك أن تطلب طمأنينة.',
      en: 'You may hide worries so you do not bother anyone—you are never a burden, and asking for comfort is always okay.',
    },
    moderateGapNote: {
      ar: 'أحياناً تتردّد في قول ما يزعجك، والتدرّب على قول «أحتاج حضناً صغيراً» يحرّر قلبك بلطف.',
      en: 'Sometimes you hesitate to share tough feelings—trying “I need a little hug” brings gentle relief.',
    },
    lowGapNote: {
      ar: 'تعرف أن طلب الطمأنينة طبيعي وأن مشاعرك ليست عيباً ولا تُزعج من يحبّك.',
      en: 'You know that asking for comfort is healthy and your feelings are never a bother to people who love you.',
    },
  },
};

export const CHILD_CHAPTER3_SUBSCALE_ORDER: ChildChapter3SubscaleId[] = [
  'emotional_labeling_gap',
  'feeling_unseen',
  'unwarranted_guilt',
];

/**
 * 10 concrete child-friendly items reusing EM-1..EM-10 IDs.
 * Positive mirror items (EM-1, EM-8, EM-10) use `reverse: true` (`4 - raw`).
 * Supportive, non-diagnostic, zero blaming of family.
 */
export const CHILD_CHAPTER3_QUESTIONS: ChildChapter3Question[] = [
  {
    id: 'EM-1',
    subscaleId: 'emotional_labeling_gap',
    reverse: true,
    situationTag: { ar: 'وقت الحزن', en: 'When Sad' },
    text: {
      ar: 'عندما أحزن، يسألني الكبار بلطف: «ما الذي يزعجك؟» بدلاً من «توقف عن البكاء».',
      en: 'When I feel sad, grown-ups kindly ask “What hurts?” instead of “Stop crying.”',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: سؤال «ما الذي يزعجك؟» يشبه مرآة لطيفة تساعد الطفل على فهم حزنه والاطمئنان.',
        en: 'Learning note: Asking “What feels tough?” acts like a warm mirror that helps feelings soften quickly.',
      },
      moderate: {
        ar: 'معلومة تربوية: أحياناً يكون الكبار مستعجلين؛ يمكنك قول «أحتاج دقيقة لأخبرك ما يزعجني».',
        en: 'Learning note: When days are rushed, saying “I need a minute to tell you what upset me” invites listening.',
      },
      low: {
        ar: 'معلومة تربوية: لا عيب في الحزن أو البكاء أبداً؛ يمكنك دائماً تسمية شعورك لنفسك أو لشخص تثق به.',
        en: 'Learning note: Sadness and tears are completely normal—naming them out loud helps your heart breathe.',
      },
      skipped: {
        ar: 'تخطّيت هذا السؤال؛ يمكنك العودة إليه لاحقاً.',
        en: 'Skipped—revisit whenever you feel ready.',
      },
    },
  },
  {
    id: 'EM-2',
    subscaleId: 'unwarranted_guilt',
    reverse: false,
    situationTag: { ar: 'إخفاء الحاجة', en: 'Hiding Needs' },
    text: {
      ar: 'أخبّئ مشاعري أحياناً حتى لا أتعب أحداً أو أزعجه.',
      en: 'I sometimes hide how I feel so I do not bother anyone.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: مشاعرك ليست عبئاً على أحد؛ مثلما نطلب الماء عند العطش، نطلب الحضن والإنصات عند الضيق.',
        en: 'Learning note: Your feelings are never a burden—just like asking for water when thirsty, asking for care is natural.',
      },
      moderate: {
        ar: 'معلومة تربوية: جملة صغيرة مثل «أنا متضايق اليوم قليلاً» تساعد من يحبك على فهمك بسهولة.',
        en: 'Learning note: One tiny line like “I feel a bit down today” helps caring people understand you easily.',
      },
      low: {
        ar: 'معلومة تربوية: التعبير الصادق عن حاجتك يجلب القرب والراحة بدل الكبت والتعب.',
        en: 'Learning note: Sharing honest feelings builds warmth and closeness instead of tiring secrecy.',
      },
      skipped: {
        ar: 'تخطّيت هذا البند؛ لا تخجل من مشاعرك أبداً.',
        en: 'Skipped—never feel shy about your feelings.',
      },
    },
  },
  {
    id: 'EM-3',
    subscaleId: 'emotional_labeling_gap',
    reverse: false,
    situationTag: { ar: 'اسم الشعور', en: 'Naming Feelings' },
    text: {
      ar: 'يمرّ وقت لا أجد فيه من يساعدني على معرفة اسم شعوري وفهمه.',
      en: 'Sometimes nobody helps me find the right word to name what I am feeling.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: تعلم كلمات مثل «حائر، خائف، محرج، متحمس» يقلّل التوتر فوراً كإضاءة مصباح صغير.',
        en: 'Learning note: Learning words like “worried, proud, confused, lonely” calms a brain like turning on a soft lamp.',
      },
      moderate: {
        ar: 'معلومة تربوية: يمكنك استعمال الألوان أولاً حين يعجز الكلام: «اليوم أشعر بلون رمادي أو برتقالي».',
        en: 'Learning note: Colors work too when words hide—“Today feels a little cloudy blue or sunny yellow!”',
      },
      low: {
        ar: 'معلومة تربوية: وجود مساعدة لطيفة لتسمية المشاعر يبني ذكاءً عاطفياً جميلاً منذ الصغر.',
        en: 'Learning note: Having kind help to name feelings builds wonderful emotional wisdom early.',
      },
      skipped: {
        ar: 'تخطّيت هذا السؤال؛ يمكنك تجربة بطاقات الكلمات في التمرين.',
        en: 'Skipped—try the Feeling Word Cards exercise anytime.',
      },
    },
  },
  {
    id: 'EM-4',
    subscaleId: 'feeling_unseen',
    reverse: false,
    situationTag: { ar: 'أكثر من العلامات', en: 'More Than Scores' },
    text: {
      ar: 'أشعر أحياناً أن الكبار ينتبهون لعلاماتي أو هدوئي أكثر مما ينتبهون لما في قلبي.',
      en: 'Sometimes I feel grown-ups notice my school scores or quietness more than how I feel inside.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: أنت أكثر بكثير من علامة أو نتيجة! قلبك وفرحك وراحتك هي الأهم دائماً.',
        en: 'Learning note: You are so much bigger than any test score—your joy and feelings matter most of all.',
      },
      moderate: {
        ar: 'معلومة تربوية: حين ينشغل الكبار بالمدرسة، يمكنك التذكير بلطف: «أريد أيضاً أن أحكي كيف كان يوم قلبي».',
        en: 'Learning note: You can gently remind grown-ups: “Can I tell you how my heart felt today too?”',
      },
      low: {
        ar: 'معلومة تربوية: حين تُقدَّر مشاعرك بجانب اجتهادك، تكبر بثقة متزنة وسعيدة.',
        en: 'Learning note: When your heart is noticed alongside your effort, steady joy grows naturally.',
      },
      skipped: {
        ar: 'تخطّيت هذا البند، وتذكّر أن قيمتك أكبر من أي علامة.',
        en: 'Skipped—you matter way more than any grade.',
      },
    },
  },
  {
    id: 'EM-5',
    subscaleId: 'feeling_unseen',
    reverse: false,
    situationTag: { ar: 'وقت الخوف', en: 'Facing Fear Alone' },
    text: {
      ar: 'عندما أخاف أو أقلق، أحاول غالباً أن أتصرّف وحدي دون أن أخبر شخصاً كبيراً.',
      en: 'When I feel scared or worried, I usually try to handle it alone instead of telling a grown-up.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: الشجاعة ليست في الصمت وحدك، بل في إخبار شخص موثوق «أحتاج مساعدة اليوم».',
        en: 'Learning note: Real bravery is not staying silent alone—it is telling a trusted grown-up “I need a hand today.”',
      },
      moderate: {
        ar: 'معلومة تربوية: البدء بمشاركة الخوف الصغير مع أم أو أب أو معلم موثوق يجعل الخوف يصغر سريعاً.',
        en: 'Learning note: Sharing a worry out loud shrinks it right away, like opening a window.',
      },
      low: {
        ar: 'معلومة تربوية: اللجوء للكبار الداعمين وقت القلق مهارة ذكية تحميك وتُشعرك بالأمان.',
        en: 'Learning note: Reaching out to a trusted grown-up when scared is a super smart safety skill.',
      },
      skipped: {
        ar: 'تخطّيت هذا السؤال؛ تذكّر أنك لست وحدك.',
        en: 'Skipped—remember you never have to face fears alone.',
      },
    },
  },
  {
    id: 'EM-6',
    subscaleId: 'unwarranted_guilt',
    reverse: false,
    situationTag: { ar: 'انفعالات الآخرين', en: 'Others’ Moods' },
    text: {
      ar: 'أتعب بسرعة عندما يزعل شخص بجانبي وأشعر كأنني يجب أن أُصلح مزاجه.',
      en: 'I feel tired quickly when someone nearby is upset and worry I must fix their mood.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: أن تهتم بالآخرين شيء رائع، لكن إصلاح مزاج الكبار أو الأصدقاء ليس مهمّتك وحدك.',
        en: 'Learning note: Caring is sweet, yet fixing everyone else’s mood is never your job.',
      },
      moderate: {
        ar: 'معلومة تربوية: يمكنك أن تقول بلطف «آسف لأنك متضايق» ثم تعود للعبك وهدوئك.',
        en: 'Learning note: A kind “Sorry you feel upset” is enough—then you can go back to resting and playing.',
      },
      low: {
        ar: 'معلومة تربوية: معرفة أين تنتهي مشاعرك وتبدأ مشاعر الآخرين تحمي قلبك من الإرهاق.',
        en: 'Learning note: Knowing which feelings are yours and which belong to others protects your energy.',
      },
      skipped: {
        ar: 'تخطّيت هذا البند، ولا بأس بذلك.',
        en: 'Skipped—totally okay.',
      },
    },
  },
  {
    id: 'EM-7',
    subscaleId: 'emotional_labeling_gap',
    reverse: false,
    situationTag: { ar: 'ماذا أريد؟', en: 'What I Want' },
    text: {
      ar: 'أحتار أحياناً ولا أعرف «ماذا أريد فعلاً» عندما يسألني أحد عن رغبتي.',
      en: 'I sometimes feel stuck and unsure what I truly want when someone asks me.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: الحيرة طبيعية جداً! اختيار بين خيارين بسيطين فقط (مثل لعبة أ أو ب) يدرّب قلبك على معرفة رغباته.',
        en: 'Learning note: Feeling unsure happens to everyone—choosing between just two simple options builds clarity.',
      },
      moderate: {
        ar: 'معلومة تربوية: خذ عشر ثوانٍ هادئة واسأل نفسك: «أي خيار يجعل قلبي يبتسم أكثر الآن؟».',
        en: 'Learning note: Pause for ten seconds and ask: “Which choice makes my heart smile a little more right now?”',
      },
      low: {
        ar: 'معلومة تربوية: قدرتك على معرفة ما تحب وتحتاج تساعدك في بناء اختيارات واثقة وجميلة.',
        en: 'Learning note: Knowing what you enjoy and need helps you make confident, happy choices.',
      },
      skipped: {
        ar: 'تخطّيت هذا السؤال؛ خذ وقتك في الاختيار دائماً.',
        en: 'Skipped—take your time choosing.',
      },
    },
  },
  {
    id: 'EM-8',
    subscaleId: 'unwarranted_guilt',
    reverse: true,
    situationTag: { ar: 'طلب الطمأنينة', en: 'Asking for Comfort' },
    text: {
      ar: 'أستطيع أن أقول «أحتاج حضناً أو طمأنينة» دون أن أشعر بالخجل أو الذنب.',
      en: 'I can say “I need a hug or reassurance” without feeling shy or guilty.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: طلب الحضن أو الكلمة المطمئنة دليل ذكاء عاطفي وقوّة قلبية رائعة.',
        en: 'Learning note: Asking for a hug or kind word shows wonderful emotional strength and self-care.',
      },
      moderate: {
        ar: 'معلومة تربوية: كلما جرّبت قول «ممكن حضن سريع؟» أصبحت الكلمة أسهل وأدفأ.',
        en: 'Learning note: Each time you practice “Could I have a quick hug?” it feels warmer and easier.',
      },
      low: {
        ar: 'معلومة تربوية: الحاجة للطمأنينة ليست ضعفاً ولا ذنباً؛ كل إنسان كبير أو صغير يحتاجها.',
        en: 'Learning note: Needing comfort is never weakness or guilt—every kid and grown-up needs it.',
      },
      skipped: {
        ar: 'تخطّيت هذا البند؛ تذكّر أن الحضن حقّ لطيف.',
        en: 'Skipped—comfort is always okay to ask for.',
      },
    },
  },
  {
    id: 'EM-9',
    subscaleId: 'unwarranted_guilt',
    reverse: false,
    situationTag: { ar: 'التقليل من الضيق', en: 'Shrinking Hurt' },
    text: {
      ar: 'أقول أحياناً «لا شيء، أنا بخير» حتى لو كان هناك شيء صغير يضايقني فعلاً.',
      en: 'I sometimes say “Nothing, I am fine” even when a small thing really bothers me.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: حتى الأشياء الصغيرة تستحقّ أن تُسمَع؛ الكلمات الصادقة تخفّف الضغط وتمنع تراكم الحزن.',
        en: 'Learning note: Even tiny upsets deserve a voice—speaking up keeps worries from piling up.',
      },
      moderate: {
        ar: 'معلومة تربوية: يمكنك قول «هناك شيء صغير أزعجني، سأحكي عنه بعد قليل» حين لا تكون مستعداً فوراً.',
        en: 'Learning note: Try “Something small bothered me—I will share it in a little bit” when you need time.',
      },
      low: {
        ar: 'معلومة تربوية: الصدق مع نفسك حول ما يؤلمك يساعدك على تجاوزه بلطف وسرعة.',
        en: 'Learning note: Being honest about small hurts helps them heal gently and faster.',
      },
      skipped: {
        ar: 'تخطّيت هذا البند؛ مشاعرك حقيقية دائماً.',
        en: 'Skipped—your feelings are always real.',
      },
    },
  },
  {
    id: 'EM-10',
    subscaleId: 'feeling_unseen',
    reverse: true,
    situationTag: { ar: 'من يسمعني', en: 'Kind Listeners' },
    text: {
      ar: 'يوجد حولي شخص يسمعني باهتمام واحترام عندما أحكي عن مشاعري.',
      en: 'I have someone around me who listens kindly when I talk about my feelings.',
    },
    eduComment: {
      high: {
        ar: 'معلومة تربوية: وجود مستمع دافئ حولك يشبه مرآة صافية تعكس لك كم أنت محبوب ومسموع.',
        en: 'Learning note: Having a caring listener is like a clear mirror reminding you how loved and heard you are.',
      },
      moderate: {
        ar: 'معلومة تربوية: يمكنك التفكير في شخصين تثق بهما (في البيت أو المدرسة) تلجأ إليهما وقت الحاجة.',
        en: 'Learning note: Naming two trusted listeners—one at home, one at school—builds a strong safety net.',
      },
      low: {
        ar: 'معلومة تربوية: لا تتردد أبداً في البحث عن بالغ موثوق (قريب أو معلمة) يحترم كلماتك ويصغي لقلبك.',
        en: 'Learning note: Look for a trusted grown-up (relative, teacher, or counselor) who listens warmly.',
      },
      skipped: {
        ar: 'تخطّيت هذا البند؛ مشاعرك تستحق مستمعاً طيباً.',
        en: 'Skipped—your heart always deserves a kind ear.',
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
 * Pure Chapter 3 (`chapter_3` / `ext-em`, `ageCohort === 'child'`) scoring engine.
 * - Uses exact 0–4 Likert math (`raw = storedVal - 1`, storedVal ∈ 1..5).
 * - Reverse-scored positive mirror items (`EM-1`, `EM-8`, `EM-10`) apply `reversed = 4 - raw`.
 * - Subscale & overall gap score formula: `score_100 = (sum / (itemsCount * 4)) * 100`.
 * - Also returns `mirrorWarmthScore100 = 100 - score100` for warm, encouraging display.
 */
export function computeChildChapter3Score(
  answers: Record<string, LikertValue>,
): ChildChapter3ScoreSummary {
  let totalGapSum = 0;
  let totalAnswered = 0;
  let totalSkipped = 0;

  const subscales = {} as Record<ChildChapter3SubscaleId, ChildChapter3SubscaleScore>;
  const itemReviews: ChildChapter3ItemReview[] = [];

  for (const subId of CHILD_CHAPTER3_SUBSCALE_ORDER) {
    const meta = CHILD_CHAPTER3_SUBSCALES[subId];
    const items = CHILD_CHAPTER3_QUESTIONS.filter((q) => q.subscaleId === subId);

    let gapSum = 0;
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
        gapSum += adjusted0to4;
        totalGapSum += adjusted0to4;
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
            ar: 'لم يُجب عن هذا السؤال بعد؛ يمكنك الإجابة عنه بهدوء متى شئت.',
            en: 'Not answered yet—take your time whenever you are ready.',
          },
        });
      }
    }

    const score100 = answered > 0 ? clamp0to100((gapSum / (answered * 4)) * 100) : null;
    const mirrorWarmthScore100 = score100 !== null ? clamp0to100(100 - score100) : null;
    const level = getBand(score100);
    const summary: BilingualText =
      level === 'high'
        ? meta.highGapNote
        : level === 'moderate'
          ? meta.moderateGapNote
          : level === 'low'
            ? meta.lowGapNote
            : {
                ar: 'بانتظار إجابات هذا البُعد لتظهر رسالته اللطيفة.',
                en: 'Waiting for answers here to reveal its kind note.',
              };

    subscales[subId] = {
      id: subId,
      label: meta.label,
      description: meta.description,
      score100,
      mirrorWarmthScore100,
      level,
      answeredCount: answered,
      totalCount: items.length,
      summary,
    };
  }

  const overallScore100 =
    totalAnswered > 0 ? clamp0to100((totalGapSum / (totalAnswered * 4)) * 100) : null;
  const mirrorWarmthScore100 =
    overallScore100 !== null ? clamp0to100(100 - overallScore100) : null;
  const overallLevel = getBand(overallScore100);

  const evaluationHeadline: BilingualText =
    overallLevel === 'low'
      ? {
          ar: 'مرآة مشاعرك واضحة وملوّنة ودافئة',
          en: 'Your Feelings Mirror Shines Warm & Clear',
        }
      : overallLevel === 'moderate'
        ? {
            ar: 'مشاعرك حقيقية وتتعلم أن تجد كلماتها الملوّنة',
            en: 'Your Feelings Are Real & Finding Bright Words',
          }
        : overallLevel === 'high'
          ? {
              ar: 'قلبك يستحقّ أن يُرى ويُسمَع بألوانه كاملة',
              en: 'Your Heart Deserves to Be Seen in Full Color',
            }
          : {
              ar: 'ابدأ رحلة مرآة المشاعر الصغيرة متى كنت مستعداً',
              en: 'Open Your Little Feelings Mirror Whenever Ready',
            };

  const evaluationBody: BilingualText =
    overallLevel === 'low'
      ? {
          ar: 'تجد حولك من يسمعك ويساعدك على تسمية فرحك وحزنك بلطف. هذه نعمة جميلة تساعد قلبك على النمو بثقة وبهجة.',
          en: 'Kind listeners help you name your joys and worries gently. That warm mirror helps your heart grow confident and bright.',
        }
      : overallLevel === 'moderate'
        ? {
            ar: 'أحياناً يسهل عليك الكلام وأحياناً تختبئ الكلمات قليلاً. تمرين «مرآة المشاعر اليومية» و«بطاقات الكلمات» سيعطيك صوتاً أوضح وأدفأ.',
            en: 'Sometimes words come easily and sometimes they hide. The Daily Feelings Mirror and Feeling Word Cards help your voice shine clearly.',
          }
        : overallLevel === 'high'
          ? {
              ar: 'يبدو أنك تخبّئ بعض مشاعرك حتى لا تزعج أحداً. تذكّر أن مشاعرك حقيقية ومهمة تماماً وليست خطأً أو عبئاً أبداً؛ تحدّث بلطف مع من تثق به.',
              en: 'It looks like you tuck some feelings away so you do not bother anyone. Your feelings are real, important, and never a burden—share them with a trusted grown-up.',
            }
          : {
              ar: 'أجب عن الأسئلة القصيرة بهدوء لتكتشف أبعاد مرآة مشاعرك الثلاثة.',
              en: 'Answer the short questions calmly to explore your three feelings-mirror areas.',
            };

  return {
    chapterId: CHILD_CHAPTER3_ID,
    schemaKey: CHILD_CHAPTER3_SCHEMA_KEY,
    scale: [0, 4],
    overallScore100,
    mirrorWarmthScore100,
    overallLevel,
    answeredCount: totalAnswered,
    skippedCount: totalSkipped,
    totalItems: CHILD_CHAPTER3_QUESTIONS.length,
    subscales,
    itemReviews,
    evaluationHeadline,
    evaluationBody,
  };
}

export function getChildChapter3Question(id: string): ChildChapter3Question | null {
  return CHILD_CHAPTER3_QUESTIONS.find((q) => q.id === id) ?? null;
}

export function getChildChapter3ScaleLabel(
  level: 'low' | 'moderate' | 'high' | 'unanswered',
  lang: Language,
): string {
  if (level === 'unanswered') return lang === 'ar' ? 'لم يُجب بعد' : 'Not answered yet';
  if (level === 'high') return lang === 'ar' ? 'يحتاج مرآة وإنصاتاً أكثر' : 'Needs extra gentle listening';
  if (level === 'moderate') return lang === 'ar' ? 'ينمو ويستفيد من الكلمات' : 'Growing with feeling words';
  return lang === 'ar' ? 'مسموع وواضح وجميل' : 'Heard, clear & warm';
}

export const CHILD_CHAPTER3_BOOK = {
  number: 3,
  badge: {
    ar: 'الفصل 3 • نسخة الأطفال (8–12 سنة)',
    en: 'CHAPTER 3 • KIDS EDITION (AGES 8–12)',
  },
  title: {
    ar: 'الإهمال العاطفي والمرآة',
    en: 'Emotional Neglect & the Mirror',
  },
  subtitle: {
    ar: 'رحلة دافئة لاكتشاف أن مشاعرك حقيقية ومهمة وتستحقّ من يسمعها ويفهم ألوانها',
    en: 'A gentle story showing your feelings are real, visible, and deserve bright, caring words',
  },
  openingThought: {
    ar: '«كل شعورٍ في قلبك يشبه لوناً جميلاً: حين نراه ونسمّيه بلطف، تعود اللوحة مشرقةً ودافئة.»',
    en: '“Every feeling in your heart is a real color: when we see it and name it kindly, the whole picture glows again.”',
  },
  openingLetter: (name: string): BilingualText => ({
    ar: `مرحباً بصديقنا الغالي ${name}! أحياناً نضحك أو نحزن أو نحتار فلا نجد الكلمات المناسبة، أو نشعر أن لا أحد انتبه. نريد أن نقول لك من القلب: مشاعرك حقيقية ومهمة جداً! لا يوجد شعور «صغير جداً» ولا شعور «ممنوع»، أنت تستحق أن تُرى وتُسمَع بلطف دائماً.`,
    en: `Hello, wonderful ${name}! Sometimes we feel happy, sad, or puzzled and cannot find the right word—or wonder if anyone noticed. Here is a promise for your heart: your feelings are real and super important! No feeling is “too tiny” or “not allowed,” and you always deserve to be heard.`,
  }),
  guidanceTalk: {
    title: {
      ar: 'كيف أقول للآخرين ما أشعر به بوضوح؟',
      en: 'How Can I Tell Others What I Feel Clearly?',
    },
    body: {
      ar: 'التعبير عن الشعور سهل مثل تركيب ثلاث قطع بسيطة: (1) «أنا أشعر بـ...» (فرح، زعل، خوف، حيرة)، (2) «بسبب...»، (3) «وأحبّ لو...» (تحضنني، تسمعني، نلعب معاً). هذه الوصفة السحرية تجعل قلبك مرئياً بوضوح دون صراخ أو خجل.',
      en: 'Sharing feelings is as simple as snapping three friendly blocks together: (1) “I feel…” (happy, sad, scared, puzzled), (2) “because…”, (3) “and it would help if…” (a hug, listening for a minute, playing together). That tiny recipe makes your heart easy to understand.',
    },
  },
  safetyLetter: (name: string): BilingualText => ({
    ar: `عزيزي ${name}، إذا قلت يوماً «لا شيء» مع أنك متضايق، فتذكّر أننا نفهم ذلك أحياناً؛ لكنك لست وحدك ولا تزعج أحداً حين تخبر شخصاً تثق به عمّا في قلبك. كلماتك الصغيرة تضيء الطريق وتجلب لك الراحة.`,
    en: `Dear ${name}, if you ever say “Nothing, I’m fine” when you actually feel bothered, we understand—and remember, you never bother caring people when you speak honestly. Your small words light the way to real comfort.`,
  }),
  gentleDialogue: {
    title: {
      ar: 'حوار نفسي: حين أقول ما في قلبي بوضوح',
      en: 'Heart Dialogue: Giving My Feelings Clear Words',
    },
    turns: [
      {
        speaker: 'worry' as const,
        label: { ar: 'صوت الاختباء', en: 'Hiding Voice' },
        text: {
          ar: '«الأفضل أن أصمت وأقول أنا بخير حتى لا أزعج أحداً بحزني.»',
          en: '“Maybe I should stay quiet and say I’m fine so I don’t bother anyone.”',
        },
      },
      {
        speaker: 'safe' as const,
        label: { ar: 'صوت المرآة الملوّنة', en: 'Bright Mirror Voice' },
        text: {
          ar: '«مشاعري ليست إزعاجاً أبداً؛ سأختار كلمة واحدة صادقة: أنا أشعر بـ... اليوم.»',
          en: '“My feelings are never a bother! I can pick one honest word: Today I feel…”',
        },
      },
      {
        speaker: 'worry' as const,
        label: { ar: 'صوت الاختباء', en: 'Hiding Voice' },
        text: {
          ar: '«وماذا لو لم أعرف اسم الشعور بالضبط؟»',
          en: '“What if I don’t know the exact feeling word yet?”',
        },
      },
      {
        speaker: 'safe' as const,
        label: { ar: 'صوت المرآة الملوّنة', en: 'Bright Mirror Voice' },
        text: {
          ar: '«لا بأس! يمكنني رسمه بلون أو الإشارة لإحدى بطاقات الكلمات: فرح، زعل، خوف، حيرة.»',
          en: '“No problem! I can draw it with a color or point to a Feeling Card: Joy, Sad, Scared, or Puzzled.”',
        },
      },
    ],
  },
  exercises: [
    {
      id: 'ch3_child_mirror',
      title: {
        ar: 'مرآة المشاعر اليومية',
        en: 'Daily Feelings Mirror',
      },
      duration: { ar: '5 دقائق', en: '5 min' },
      steps: [
        {
          ar: 'قبل النوم أو بعد المدرسة، قف أمام المرآة وابتسم لنفسك بلطف.',
          en: 'After school or before bedtime, look in a mirror and give yourself a kind smile.',
        },
        {
          ar: 'اختر لوناً يصف يومك (أصفر = فرح، أزرق = هدوء أو حزن، برتقالي = حماس، رمادي = حيرة).',
          en: 'Pick a color for your day (yellow = joy, blue = calm or sad, orange = excited, silver = puzzled).',
        },
        {
          ar: 'قل بصوت هادئ: «شكراً يا قلبي، أنا أراك وأسمعك اليوم».',
          en: 'Say gently: “Thank you, heart—I see you and hear you today.”',
        },
      ],
      prompt: {
        ar: 'ما لون مشاعري اليوم، ولماذا اخترت هذا اللون؟',
        en: 'What color matches my feelings today, and why did I pick it?',
      },
    },
    {
      id: 'ch3_child_cards',
      title: {
        ar: 'بطاقات الكلمات: فرح، زعل، خوف، حيرة',
        en: 'Feeling Word Cards: Joy, Sad, Scared, Puzzled',
      },
      duration: { ar: '10 دقائق', en: '10 min' },
      steps: [
        {
          ar: 'اصنع 4 بطاقات صغيرة ملوّنة واكتب على كل منها كلمة: «فرح»، «زعل»، «خوف»، «حيرة».',
          en: 'Make 4 small colorful cards labeled: “Joy,” “Sad,” “Scared,” and “Puzzled.”',
        },
        {
          ar: 'ارسم وجهاً لطيفاً يناسب كل كلمة على بطاقتها.',
          en: 'Doodle a friendly little face on each card to match the word.',
        },
        {
          ar: 'حين يصعب الكلام، ضع البطاقة المناسبة بجانب أحد والديك أو معلمك ليفهمك فوراً.',
          en: 'Whenever talking feels tricky, hand or show the card to a trusted grown-up so they know right away.',
        },
      ],
      prompt: {
        ar: 'أي بطاقة أحتاجها اليوم، وما الجملة التي أريد قولها معها؟',
        en: 'Which card fits me best today, and what tiny sentence goes with it?',
      },
    },
  ],
  tips: [
    {
      ar: 'مشاركة الفرح أيضاً: احكِ عن لحظة أسعدتك اليوم كما تحكي عن الأشياء التي تضايقك.',
      en: 'Share joy too: tell someone one happy spark from your day, not only tough moments.',
    },
    {
      ar: 'بطاقة الإشارة الصامتة: إذا شعرت بالخجل، أرِ البطاقة لشخص تثق به بدلاً من الصمت التام.',
      en: 'Quiet card trick: if words feel shy, show a feeling card instead of hiding everything inside.',
    },
    {
      ar: 'حقّك في السؤال: من حقّك أن تطلب دقيقة إنصات: «ممكن تسمعني دقيقتين فقط؟».',
      en: 'Ask for two minutes: it is always okay to say, “Could you listen to me for two minutes?”',
    },
  ],
  miniDialogues: [
    {
      prompt: { ar: 'حين أشعر بأن لا أحد لاحظ ضيقي:', en: 'When nobody seems to notice I feel down:' },
      say: { ar: '«اليوم أشعر بزعل صغير وأحتاج أن تسمعني دقيقتين.»', en: '“I feel a little sad today—could you listen to me for two minutes?”' },
    },
    {
      prompt: { ar: 'حين أشعر بالحيرة ولا أعرف ماذا أريد:', en: 'When I feel puzzled and unsure:' },
      say: { ar: '«أنا محتار الآن، هل تساعدني أختار بين فكرتين؟»', en: '“I feel puzzled right now—could we pick between two ideas together?”' },
    },
  ],
  story: {
    title: {
      ar: 'حدوتة: المرآة الصغيرة التي تعيد الألوان',
      en: 'Story: The Little Mirror That Brought Back Colors',
    },
    body: {
      ar: 'في بيتٍ على التلّة كانت تعيش مرآة صغيرة باهتة اللون. كلما جاءت عصفورة حزينة وقالت «لا شيء، أنا بخير» بقيت المرآة رمادية. في يوم ما، وقفت عصفورة شجاعة أمامها وقالت بصدق: «اليوم أشعر بحيرة صغيرة وخوف لأنني ضيّعت طريقي!». وفجأةً لمع إطار المرآة وتلألأت ألوان قوس قزح حولها، وسمعت صديقاتها صوتها فطاروا لمساعدتها وإرشادها للبيت! حين نعطي مشاعرنا اسماً صادقاً، تعود الحياة بألوانها الدافئة.',
      en: 'In a cozy cottage on a hill hung a little pale mirror. Whenever a sad bird whispered “Nothing, I’m fine,” the mirror stayed gray. One morning, a brave little sparrow looked inside and said honestly: “Today I feel puzzled and a tiny bit scared!” Instantly the mirror sparkled with rainbow colors! Her friends noticed, flew right over, and helped her feel warm again. Naming our real feelings brings all the bright colors back.',
    },
    moral: {
      ar: 'العبرة الجميلة: الكلمة الصادقة عن شعورك هي المفتاح الذي يعيد الألوان والدفء لقلبك.',
      en: 'Sweet moral: One honest feeling word brings bright colors and kind listening right back to your heart.',
    },
  },
  motivationalThoughts: [
    {
      ar: 'مشاعرك حقيقية ومهمة وتستحقّ أن تُسمَع بلطف.',
      en: 'Your feelings are real, important, and deserve kind listening.',
    },
    {
      ar: 'أنت لست شفافاً أبداً؛ لقلبك ألوانٌ جميلة يراها من يحبّك.',
      en: 'You are never invisible—your heart holds bright colors worth seeing.',
    },
    {
      ar: 'قول «أحتاج حضناً» أو «أنا حزين» لا يزعج أحداً، بل يقرّب القلوب.',
      en: 'Saying “I feel sad” or “I need a hug” never bothers loving hearts—it brings them closer.',
    },
  ],
} as const;
