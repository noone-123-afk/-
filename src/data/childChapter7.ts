import type { LikertValue } from '../types/platform.ts';
import {
  computeChildPositiveChapterScore,
  type ChildChapterBookPack,
  type ChildChapterScoreResult,
  type ChildQuestionDef,
  type ChildSubscaleDef,
} from './childChapterTypes.ts';

export const CHILD_CHAPTER7_ID = 'attachment';
export const CHILD_CHAPTER7_SCHEMA_KEY = 'chapter_7';

export type ChildChapter7SubscaleId =
  | 'healthy_friendship'
  | 'trust_connection'
  | 'gentle_boundaries';

export const CHILD_CHAPTER7_SUBSCALE_ORDER: ChildChapter7SubscaleId[] = [
  'healthy_friendship',
  'trust_connection',
  'gentle_boundaries',
];

export const CHILD_CHAPTER7_SUBSCALES: Record<
  ChildChapter7SubscaleId,
  ChildSubscaleDef<ChildChapter7SubscaleId>
> = {
  healthy_friendship: {
    id: 'healthy_friendship',
    label: {
      ar: 'الصداقة والمشاركة',
      en: 'Friendship & Sharing',
    },
    description: {
      ar: 'طريقة تكوين صداقات طيبة وتبادل الأدوار والمشاركة والاعتذار اللطيف عند الخطأ.',
      en: 'Building kind friendships through taking turns, sharing, and gentle apologies.',
    },
    highNote: {
      ar: 'روحك دافئة ومتعاونة، وتعرف كيف تصنع لعباً عادلاً ومفرحاً مع أصدقائك.',
      en: 'Your spirit is warm and cooperative—you help make playtime fair and joyful.',
    },
    moderateNote: {
      ar: 'تشارك وتعتذر في كثير من الأوقات، ومع الكلمات السحرية تصبح الصداقة أسهل وأجمل.',
      en: 'You share and make up nicely—magic kindness words make friendships shine brighter.',
    },
    lowNote: {
      ar: 'الصداقة مهارة نتعلّمها باللعب؛ ابدأ اليوم بمشاركة بسيطة أو كلمة «دورك الآن».',
      en: 'Friendship grows through play—try one tiny share or “your turn!” today.',
    },
  },
  trust_connection: {
    id: 'trust_connection',
    label: {
      ar: 'الثقة والتعلّق الآمن بالآخرين',
      en: 'Safe Trust & Closeness',
    },
    description: {
      ar: 'الشعور بالأمان مع الأصدقاء والأهل، وطلب التوضيح الهادئ بدلاً من الخوف من الزعل أو الترك.',
      en: 'Feeling safe with friends and family, and asking calmly instead of fearing they left.',
    },
    highNote: {
      ar: 'تثق بأن من يحبك يبقى قريباً حتى لو اختلفنا في لعبة أو رأي صغير.',
      en: 'You trust that caring people stay close even after a small mix-up or different turn.',
    },
    moderateNote: {
      ar: 'أحياناً تقلق قليلاً عندما ينشغل صديقك، وطلب التوضيح البسيط يريح قلبك بسرعة.',
      en: 'You sometimes worry when a friend seems busy; one calm question brings quick relief.',
    },
    lowNote: {
      ar: 'إذا صمت صديقك أو انشغل، لا يعني ذلك أنه لم يعد يحبك؛ اسأله بلطف لتطمئن.',
      en: 'If a friend is quiet, it rarely means they stopped caring—ask gently to feel safe.',
    },
  },
  gentle_boundaries: {
    id: 'gentle_boundaries',
    label: {
      ar: 'الحدود الشخصية اللطيفة',
      en: 'Gentle Boundaries',
    },
    description: {
      ar: 'معرفة حقّك في قول «لا» بلطف أو طلب مساحة قصيرة عندما لا تشعر بالارتياح.',
      en: 'Knowing you may politely say “no” or ask for space whenever something feels uncomfortable.',
    },
    highNote: {
      ar: 'تعرف جيداً كيف تكون صديقاً لطيفاً وتحمي راحتك وحدودك في الوقت نفسه.',
      en: 'You know how to be a kind friend while protecting your own comfort and space.',
    },
    moderateNote: {
      ar: 'تستطيع قول «لا» أحياناً وتتردّد أحياناً أخرى؛ التدريب الهادئ يجعلها طبيعية ولطيفة.',
      en: 'You say “no” comfortably sometimes and hesitate other times—calm practice helps.',
    },
    lowNote: {
      ar: 'لك كل الحق في قول «لا، هذا لا يريحني» بهدوء؛ الصديق الطيب يحترم راحتك.',
      en: 'You always have the right to say “no, that doesn’t feel comfy”—good friends listen.',
    },
  },
};

export const CHILD_CHAPTER7_QUESTIONS: ChildQuestionDef<ChildChapter7SubscaleId>[] = [
  {
    id: 'A3-01',
    subscaleId: 'healthy_friendship',
    reverse: false,
    text: {
      ar: 'أرتاح مع الأصدقاء الذين يحترمونني ويلعبون معي بعدلٍ ولطف.',
      en: 'I feel happy with friends who respect me and play fairly and kindly.',
    },
    situationTag: { ar: 'الصديق الطيب', en: 'Kind Friends' },
    eduComment: {
      high: {
        ar: 'اختيار رائع! الصديق الطيب يجعلك تشعر بالأمان والفرح معاً.',
        en: 'Lovely choice! A kind friend helps you feel safe and happy together.',
      },
      moderate: {
        ar: 'لاحظ كيف يشعر قلبك بعد اللعب مع كل صديق — الراحة علامة صداقة جميلة.',
        en: 'Notice how your heart feels after playing—calm joy signals a healthy friendship.',
      },
      low: {
        ar: 'تستحق أصدقاء يلعبون بعدل ويسمعون صوتك؛ ابحث عمّن يجعلك تبتسم بأمان.',
        en: 'You deserve friends who play fairly and listen—choose circles that feel kind.',
      },
      skipped: {
        ar: 'سنرسم معاً «دائرة الأصدقاء الثلاثة» لتساعدك على معرفة من يريحك.',
        en: 'Our Circle of Three Friends exercise will help highlight your safest friends.',
      },
    },
  },
  {
    id: 'A3-02',
    subscaleId: 'healthy_friendship',
    reverse: false,
    text: {
      ar: 'عندما أختلف مع صديقي في لعبة، أفضّل أن نحكي بهدوء ونسامح أو نعتذر.',
      en: 'When my friend and I disagree during play, I prefer talking calmly, apologizing, or making up.',
    },
    situationTag: { ar: 'حل الخلاف بلطف', en: 'Making Up Kindly' },
    eduComment: {
      high: {
        ar: 'مهارة ذهبية! الخلاف الصغير لا يفسد الصداقة عندما نعالجه بهدوء.',
        en: 'A golden skill! Small mix-ups do not break friendships when we talk calmly.',
      },
      moderate: {
        ar: 'جملة بسيطة مثل «آسف لأنني أخذت اللعبة، لنقسّم الدور» تصنع فرقاً كبيراً.',
        en: 'One gentle line like “Sorry I grabbed it—let’s take turns” works wonders.',
      },
      low: {
        ar: 'حين نغضب نأخذ نفساً قصيراً ثم نعود للكلام اللطيف؛ المسامحة تقوّي القلوب.',
        en: 'Pause for one soft breath when upset, then return with kind words.',
      },
      skipped: {
        ar: 'ستجد كلمات سحرية سهلة للمشاركة والاعتذار في هذا الفصل.',
        en: 'You will find easy magic words for sharing and saying sorry inside this chapter.',
      },
    },
  },
  {
    id: 'A3-03',
    subscaleId: 'trust_connection',
    reverse: true,
    text: {
      ar: 'أقلق بسرعة إذا كان صديقي صامتاً أو يلعب مع غيري، وأظن أنني أخطأتُ أو أنه لا يحبني.',
      en: 'I worry quickly if my friend is quiet or plays with someone else, thinking I did something wrong.',
    },
    situationTag: { ar: 'الاطمئنان مع الأصدقاء', en: 'Feeling Sure' },
    eduComment: {
      high: {
        ar: 'يا له من قلب مطمئن! أنت تفهم أن الصديق قد ينشغل قليلاً ثم يعود بودّ.',
        en: 'What a calm, trusting heart! Friends can take turns playing with others and still care.',
      },
      moderate: {
        ar: 'تذكّر: صمت الصديق غالباً يعني أنه متعب أو يفكر في لعبة، لا أنه غاضب منك.',
        en: 'Remember: a quiet friend is often just tired or thinking—not mad at you.',
      },
      low: {
        ar: 'بدلاً من القلق والتخمين، اسأل ببساطة: «هل تريد أن نلعب لاحقاً؟».',
        en: 'Instead of guessing and worrying, ask gently: “Want to play together later?”',
      },
      skipped: {
        ar: 'إن أردت التدرّب على السؤال الهادئ، ستجد مثاله في حوار هذا الفصل.',
        en: 'Our chapter dialogue models a sweet, easy way to check in with a friend.',
      },
    },
  },
  {
    id: 'A3-04',
    subscaleId: 'trust_connection',
    reverse: false,
    text: {
      ar: 'أستطيع أن أسأل صديقي بلطف: «هل أنت بخير؟» بدلاً من أن أتوقّع أنه زعلان مني.',
      en: 'I can gently ask my friend “Are you okay?” instead of guessing they are upset with me.',
    },
    situationTag: { ar: 'السؤال اللطيف', en: 'Gentle Check-In' },
    eduComment: {
      high: {
        ar: 'رائع! السؤال اللطيف يحفظ قلبك من التخمين المقلق ويقوّي الصداقة.',
        en: 'Wonderful! A kind check-in protects you from worried guessing and builds trust.',
      },
      moderate: {
        ar: 'كلمات قصيرة وصادقة تجعل الأمور واضحة ومريحة للطرفين.',
        en: 'Short, honest words keep things clear and cozy for both friends.',
      },
      low: {
        ar: 'التخمين يتعب القلب الصغير؛ جرّب مرّة واحدة هذا الأسبوع أن تسأل ببساطة وابتسامة.',
        en: 'Guessing tires out little hearts—try one smiling check-in question this week.',
      },
      skipped: {
        ar: 'لا بأس بالتخطّي؛ هذه المهارة تصبح سهلة مع التجربة.',
        en: 'Okay to skip—asking warmly gets easier every time you try.',
      },
    },
  },
  {
    id: 'A3-05',
    subscaleId: 'trust_connection',
    reverse: false,
    text: {
      ar: 'أستطيع أن أقول لصديقي المقرب أو لأهلي عندما أشعر بالحزن أو أحتاج مساعدة.',
      en: 'I can tell a close friend or my family when I feel sad or need help.',
    },
    situationTag: { ar: 'طلب الدعم', en: 'Asking for Help' },
    eduComment: {
      high: {
        ar: 'ممتاز! مشاركة الحزن مع شخص آمن تجعله أخف بكثير.',
        en: 'Wonderful! Sharing a sad moment with someone safe makes it so much lighter.',
      },
      moderate: {
        ar: 'ليس عليك حمل كل شيء وحدك؛ شخص واحد تثق به يصنع فرقاً كبيراً.',
        en: 'You never have to carry everything alone—one trusted listener makes a big difference.',
      },
      low: {
        ar: 'طلب المساعدة علامة شجاعة وحكمة؛ اختر شخصاً واحداً تشعر معه بالدفء لتخبره.',
        en: 'Asking for help is brave and smart—pick one warm person to talk to.',
      },
      skipped: {
        ar: 'احتفظ بأسماء الأشخاص الذين تثق بهم في «دائرة الأصدقاء الثلاثة».',
        en: 'Keep trusted names close inside your Circle of Three Friends.',
      },
    },
  },
  {
    id: 'A3-06',
    subscaleId: 'gentle_boundaries',
    reverse: true,
    text: {
      ar: 'أشعر أنه صعب عليّ أن أقول «لا» بلطف حتى لو لم أرتح للعبة أو تصرف صديقي.',
      en: 'I find it hard to say “no” politely even when a game or action makes me uncomfortable.',
    },
    situationTag: { ar: 'القول اللطيف لـ «لا»', en: 'Saying Kind “No”' },
    eduComment: {
      high: {
        ar: 'قوة جميلة! احترام راحتك يجعل صداقاتك أصدق وأكثر أماناً.',
        en: 'Lovely strength! Respecting your comfort keeps friendships honest and safe.',
      },
      moderate: {
        ar: 'تدرّب على جملة هادئة: «لا شكراً، هذه اللعبة لا تريحني الآن».',
        en: 'Practice a calm line: “No thanks, that game doesn’t feel comfy for me right now.”',
      },
      low: {
        ar: 'قول «لا» بلطف حقٌّ من حقوقك؛ والصديق الجيّد يسمعها دون أن يغضب.',
        en: 'Saying a gentle “no” is your right—a kind friend respects it without getting mad.',
      },
      skipped: {
        ar: 'إن شعرت يوماً بعدم الارتياح، يمكنك دائماً التحدّث مع والديك أو معلمتك.',
        en: 'Whenever something feels uncomfortable, talk to a parent or trusted teacher.',
      },
    },
  },
  {
    id: 'A3-07',
    subscaleId: 'trust_connection',
    reverse: true,
    text: {
      ar: 'أخاف أن يتوقّف أصدقائي أو من أحب عن حبي إذا أخطأت خطأً صغيراً.',
      en: 'I worry my friends or loved ones will stop caring about me if I make a small mistake.',
    },
    situationTag: { ar: 'المحبة تبقى', en: 'Love Stays Steady' },
    eduComment: {
      high: {
        ar: 'يا له من اطمئنان دافئ! المحبة الصادقة تسامح وتكبر معنا.',
        en: 'Such warm security! Real care forgives and grows with us.',
      },
      moderate: {
        ar: 'كل إنسان يخطئ أحياناً؛ الاعتذار البسيط يصلح الموقف ويبقى الودّ موجوداً.',
        en: 'Everyone slips sometimes—a gentle sorry fixes things and keeps care strong.',
      },
      low: {
        ar: 'الخطأ الصغير لا يمحو قيمتك ولا محبتك؛ أنت محبوب حتى وأنت تتعلّم.',
        en: 'A small mistake never erases how lovable you are—you matter while you learn.',
      },
      skipped: {
        ar: 'تذكّر دائماً أن الأخطاء الصغيرة تُصلَح بابتسامة واعتذار لطيف.',
        en: 'Always remember small mix-ups heal with a warm sorry and a fresh start.',
      },
    },
  },
  {
    id: 'A3-08',
    subscaleId: 'gentle_boundaries',
    reverse: true,
    text: {
      ar: 'عندما أحتاج أن أرتاح وحدي قليلاً، أكتم ذلك ولا أطلب مساحة حتى لا يغضب صديقي.',
      en: 'When I need a short quiet rest alone, I hide it instead of asking for space so my friend won’t be upset.',
    },
    situationTag: { ar: 'مساحتي الهادئة', en: 'My Quiet Space' },
    eduComment: {
      high: {
        ar: 'توازن رائع! اللعب معاً جميل والراحة وحدك لدقائق جميلة أيضاً.',
        en: 'Great balance! Playing together is lovely, and taking a short quiet break is too.',
      },
      moderate: {
        ar: 'يمكنك أن تقول: «أحب اللعب معك! سأرتاح خمس دقائق ثم نكمل».',
        en: 'Try saying: “I love playing with you! I’ll rest five minutes and then continue.”',
      },
      low: {
        ar: 'طلب استراحة صغيرة لا يعني أنك تكره صديقك؛ بل يعني أنك تحفظ طاقتك اللطيفة.',
        en: 'Asking for a short break never means you dislike your friend—it recharges you.',
      },
      skipped: {
        ar: 'الاستراحة الصغيرة تحفظ الودّ وتجعل اللعب أجمل بعد ذلك.',
        en: 'Short rests keep play happier for everyone.',
      },
    },
  },
  {
    id: 'A3-09',
    subscaleId: 'gentle_boundaries',
    reverse: false,
    text: {
      ar: 'أستطيع أن أطلب استراحة أو دوراً لي في اللعبة بأسلوب هادئ وودود.',
      en: 'I can ask for a break or my turn in a game using a calm, friendly voice.',
    },
    situationTag: { ar: 'دوري اللطيف', en: 'Asking for My Turn' },
    eduComment: {
      high: {
        ar: 'أحسنت! الصوت الهادئ يساعد أصدقاءك على مشاركتك بعدلٍ وفرح.',
        en: 'Well done! A calm voice helps friends share fairly and happily.',
      },
      moderate: {
        ar: 'استخدام عبارة «بعد دورك، هل يأتي دوري؟» يجعل اللعب منظّماً للجميع.',
        en: 'Using “After your turn, may it be mine?” keeps play fair and smooth.',
      },
      low: {
        ar: 'تستحق دوراً في اللعب مثل كل طفل آخر؛ تدرّب على طلبه بصوت واضح ولطيف.',
        en: 'You deserve a turn just like everyone else—practice asking calmly and kindly.',
      },
      skipped: {
        ar: 'ستجد كلمات بسيطة لتنظيم الأدوار في تدريبات هذا الفصل.',
        en: 'Simple turn-taking words await inside this chapter’s exercise.',
      },
    },
  },
  {
    id: 'A3-10',
    subscaleId: 'healthy_friendship',
    reverse: false,
    text: {
      ar: 'أستطيع أن أحترم مساحة صديقي أو ألعابه الخاصة كما أحب أن يحترم أشيائي.',
      en: 'I can respect my friend’s personal space and toys just like I want mine respected.',
    },
    situationTag: { ar: 'الاحترام المتبادل', en: 'Mutual Respect' },
    eduComment: {
      high: {
        ar: 'قلب كريم ومراعٍ! هذه القاعدة الذهبية هي سر الصداقات التي تدوم.',
        en: 'What a caring heart! That golden rule is the secret to lasting friendships.',
      },
      moderate: {
        ar: 'الاستئذان قبل أخذ لعبة صديقك يجعل الصداقة مليئة بالثقة والابتسامات.',
        en: 'Asking before borrowing a friend’s toy fills friendships with trust and smiles.',
      },
      low: {
        ar: 'جرّب اليوم أن تسأل: «هل يمكنني استعارة هذه لدقيقة؟» وتستمتع بردة فعله اللطيفة.',
        en: 'Try asking today: “May I borrow this for a minute?” and enjoy the warm smile.',
      },
      skipped: {
        ar: 'احترام المساحة يبدأ بكلمة «من فضلك» وينمو مع كل لعبة.',
        en: 'Respecting space starts with “please” and grows with every shared game.',
      },
    },
  },
];

export function computeChildChapter7Score(
  answers: Record<string, LikertValue>,
): ChildChapterScoreResult<ChildChapter7SubscaleId> {
  return computeChildPositiveChapterScore({
    chapterId: CHILD_CHAPTER7_ID,
    schemaKey: CHILD_CHAPTER7_SCHEMA_KEY,
    subscales: CHILD_CHAPTER7_SUBSCALES,
    subscaleOrder: CHILD_CHAPTER7_SUBSCALE_ORDER,
    questions: CHILD_CHAPTER7_QUESTIONS,
    answers,
    evaluation: {
      high: {
        headline: {
          ar: 'صديق طيّب يعرف المشاركة والحدود اللطيفة!',
          en: 'A Kind Friend Who Knows Sharing & Gentle Boundaries!',
        },
        body: {
          ar: 'إجاباتك تظهر قلباً ودوداً يحب المشاركة والاحترام، وثقة دافئة بمن حولك، وشجاعة لطيفة لقول «لا» أو طلب مساحة عندما تحتاجها.',
          en: 'Your answers show a warm, sharing heart, steady trust with caring people, and gentle courage to say “no” or ask for space when needed.',
        },
      },
      moderate: {
        headline: {
          ar: 'بذور صداقة دافئة تنمو بالثقة واللطف',
          en: 'Warm Friendship Seeds Growing With Trust',
        },
        body: {
          ar: 'أنت تتعامل بلطف في مواقف كثيرة! ومع بعض الكلمات السحرية للاستئذان والاعتذار وقول «لا» بهدوء، ستصبح صداقاتك أمتع وأكثر أماناً.',
          en: 'You already show real kindness! With a few magic words for sharing, sorrys, and calm boundaries, friendships will feel even cozier.',
        },
      },
      low: {
        headline: {
          ar: 'خطوات لطيفة نحو صداقة آمنة ومريحة',
          en: 'Gentle Steps Toward Safe, Cozy Friendships',
        },
        body: {
          ar: 'أحياناً نقلق أن يزعل أصدقاؤنا أو نخجل من قول «لا»؛ وهذا طبيعي جداً. هنا سنتعلّم كيف نكون أصدقاء رائعين مع الحفاظ على راحتنا أيضاً.',
          en: 'It is normal to worry about friends getting upset or feel shy saying “no.” Here we learn how to be a great friend while staying comfy too.',
        },
      },
      unanswered: {
        headline: {
          ar: 'دائرة الصداقات الطيبة بانتظارك',
          en: 'Your Circle of Kind Friends Awaits',
        },
        body: {
          ar: 'أجب عن الأسئلة القصيرة عندما تستعد لنستكشف معاً كيف نحافظ على صداقاتنا وراحتنا.',
          en: 'Answer the short questions whenever ready to explore friendships and gentle boundaries.',
        },
      },
    },
  });
}

export const CHILD_CHAPTER7_BOOK: ChildChapterBookPack = {
  chapterNumber: 7,
  chapterId: CHILD_CHAPTER7_ID,
  schemaKey: CHILD_CHAPTER7_SCHEMA_KEY,
  badge: {
    ar: 'الفصل 7 · نسخة الأطفال',
    en: 'Chapter 7 · Child Edition',
  },
  title: {
    ar: 'الصداقة الطيبة والحدود اللطيفة',
    en: 'Kind Friendships & Gentle Boundaries',
  },
  subtitle: {
    ar: 'المشاركة، الثقة الهادئة، وحقّي في قول «لا» بلطف عندما أحتاج مساحة',
    en: 'Sharing, steady trust, and saying a kind “no” when I need space',
  },
  heroIllustration: 'friend_circle',
  exerciseIllustration: 'sharing_blocks',
  openingThought: {
    ar: 'الصديق الطيب مثل الشمس الدافئة: يفرح حين نلعب معاً، ويحترمك أيضاً حين تحتاج أن ترتاح قليلاً.',
    en: 'A kind friend is like warm sunshine—happy to play together, and gentle when you need a short rest.',
  },
  openingLetter: (name) => ({
    ar: `يا صديقي الدافئ ${name}، الصداقة من أجمل الهدايا في الحياة! أن يكون لك صديق يضحك معك ويشاركك الألعاب ويعتذر حين يخطئ أمرٌ يسعد القلب كثيراً. وفي الوقت نفسه، لا تنسَ أن أهم صديق يجب أن تحترمه هو «نفسك» — فلك الحق في أن تلعب براحة، وأن تقول «لا» بلطف عندما لا يعجبك أمر ما.`,
    en: `Dear warm friend ${name}, friendship is one of life’s sweetest gifts! Having someone laugh with you, share toys, and say sorry when needed makes hearts glow. At the same time, never forget to be gentle with yourself too—you always deserve to feel safe and say a polite “no” whenever something doesn’t feel comfortable.`,
  }),
  dialogueTitle: {
    ar: 'كيف أكون صديقاً جيداً وأحافظ على راحتي في الوقت نفسه؟',
    en: 'How Can I Be a Good Friend and Stay Comfortable Too?',
  },
  guidanceTalk: {
    ar: 'الصداقة الصحية تقوم على بابين: باب «أفكر فيك» (أشاركك، أسمعك، أعتذر بلطف)، وباب «أفكر في راحتي» (أستأذن، أطلب دوري، وأقول لا بهدوء عند الضيق). عندما يُفتح البابان معاً، يبقى اللعب عادلاً وآمناً للجميع!',
    en: 'A healthy friendship has two gentle doors: the “I care about you” door (sharing, listening, saying sorry), and the “I care about my comfort” door (asking turns, taking breaks, saying a calm “no”). When both doors stay open, play feels safe and fair for everyone!',
  },
  companionLetter: (name) => ({
    ar: `يا ${name}، إذا احتجت أن تأخذ نفساً صغيراً أو تبتعد دقيقة عن لعبة صاخبة، تذكّر أن ذلك لا يجعل منك صديقاً سيئاً! الأصدقاء الحقيقيون يتفهمون ذلك ويعودون إليك بابتسامة.`,
    en: `${name}, if you ever need a quiet breath or a minute away from a loud game, that never makes you a bad friend! True friends understand and welcome you right back with a smile.`,
  }),
  gentleDialogue: [
    {
      speaker: { ar: 'صوتي القلق', en: 'My Worried Voice' },
      line: {
        ar: 'إذا قلتُ لصديقي «لا أريد هذه اللعبة الآن»، هل سيزعل ويتركني؟',
        en: 'If I tell my friend “I don’t want this game right now,” will they leave me?',
      },
    },
    {
      speaker: { ar: 'صوتي الهادئ', en: 'My Calm Voice' },
      line: {
        ar: 'سأقولها بابتسامة ولطف: «أحب اللعب معك، لكنني متعب الآن؛ لنلعب بعد قليل أو نختار لعبة أهدأ».',
        en: 'I can smile and say: “I love playing with you, I’m just tired—let’s try a calmer game or play soon!”',
      },
    },
    {
      speaker: { ar: 'صوتي القلق', en: 'My Worried Voice' },
      line: {
        ar: 'وماذا لو أخذ صديقي لعبتي بدون إذن؟',
        en: 'What if my friend takes my toy without asking?',
      },
    },
    {
      speaker: { ar: 'صوتي الهادئ', en: 'My Calm Voice' },
      line: {
        ar: 'أقول بوضوح دون صراخ: «أحب أن تستأذن أولاً! يمكننا أن نتشاركها بعد أن أنتهي من دوري».',
        en: 'I say clearly without shouting: “Please ask first! You can have a turn right after mine.”',
      },
    },
  ],
  exercises: [
    {
      id: 'ch7-friend-circle',
      illustrationKey: 'friend_circle',
      title: {
        ar: 'دائرة الأصدقاء الثلاثة',
        en: 'Circle of Three Friends',
      },
      duration: { ar: '5 دقائق دافئة', en: '5 warm minutes' },
      goal: {
        ar: 'تذكّر الأشخاص الذين تشعر معهم بالأمان واللطف والابتسامة.',
        en: 'Notice the people who help you feel safe, heard, and happy.',
      },
      steps: [
        { ar: 'ارسم دائرة صغيرة وضع اسمك في وسطها.', en: 'Draw a small circle and put your name right in the middle.' },
        { ar: 'اكتب حولك أسماء ٣ أشخاص (أصدقاء أو أهل) تشعر معهم بالراحة والأمان.', en: 'Write 3 names around you—friends or family—who feel kind and safe.' },
        { ar: 'اختر كلمة شكر لطيفة يمكنك قولها لأحدهم اليوم.', en: 'Pick one sweet “thank you” note you can share with one of them today.' },
      ],
      writePrompt: {
        ar: 'دائرة الأصدقاء الآمنين عندي تضم...',
        en: 'My cozy circle of safe friends includes…',
      },
    },
    {
      id: 'ch7-magic-words',
      illustrationKey: 'sharing_blocks',
      title: {
        ar: 'كلمات سحرية للمشاركة والاعتذار',
        en: 'Magic Words for Sharing & Saying Sorry',
      },
      duration: { ar: '4 دقائق ممتعة', en: '4 playful minutes' },
      goal: {
        ar: 'حفظ ٤ عبارات بسيطة تسهّل اللعب وتُصلح الخلافات بلطف.',
        en: 'Keep 4 easy phrases handy that make sharing and making up smooth.',
      },
      steps: [
        { ar: 'للمشاركة: «هل نلعب معاً؟ دورك بعد دوري!».', en: 'For sharing: “Want to play together? Your turn right after mine!”' },
        { ar: 'للاعتذار: «آسف، لم أقصد ذلك، هل نسامح ونكمل؟».', en: 'For sorrys: “I’m sorry, I didn’t mean to—can we make up?”' },
        { ar: 'للحدود: «لا شكراً، أحتاج استراحة صغيرة الآن».', en: 'For boundaries: “No thanks, I need a tiny rest right now.”' },
      ],
      writePrompt: {
        ar: 'العبارة السحرية التي سأجربها اليوم هي...',
        en: 'The magic phrase I want to try today is…',
      },
    },
  ],
  tipsTitle: {
    ar: 'نصائح لطيفة لصداقات سعيدة وآمنة',
    en: 'Kind Tips for Happy, Safe Friendships',
  },
  tips: [
    {
      ar: 'الاستئذان قبل استعارة الأشياء يجعل الجميع يشعرون بالاحترام.',
      en: 'Asking before borrowing helps every friend feel respected.',
    },
    {
      ar: 'الاعتذار السريع لا يصغّرك؛ بل يكبّر قلبك الجميل.',
      en: 'A quick gentle sorry makes your friendship even stronger.',
    },
    {
      ar: 'إذا شعرت بعدم الأمان في أي موقف، أخبر أحد والديك أو معلمتك فوراً.',
      en: 'If anything ever feels unsafe, tell a parent or trusted teacher right away.',
    },
    {
      ar: 'يمكن أن نحب صديقنا ونقول له «أحتاج راحة لدقائق» في الوقت نفسه.',
      en: 'You can care about a friend and still ask for a short quiet break.',
    },
  ],
  miniDialogues: [
    {
      situation: { ar: 'عندما يريد صديقك نفس اللعبة التي معك الآن', en: 'When a friend wants the toy you are using' },
      insteadOf: { ar: 'أخبئها وأصرخ: هي لي!', en: 'Hide it and shout: It’s mine!' },
      trySaying: { ar: 'سألعب بها 5 دقائق ثم أعطيك إياها — هل نبني معاً؟', en: 'I’ll play for 5 minutes and then share—want to build together?' },
    },
    {
      situation: { ar: 'عندما يصرّ أحد على لعبة تخيفك أو لا تريحك', en: 'When someone pushes a game that doesn’t feel comfy' },
      insteadOf: { ar: 'أوافق وأنا خائف أو متضايق.', en: 'Say yes while feeling uncomfortable.' },
      trySaying: { ar: 'لا شكراً، هذه لا تريحني؛ يمكننا اختيار لعبة أخرى!', en: 'No thanks, that doesn’t feel comfy—let’s pick a different game!' },
    },
  ],
  story: {
    title: {
      ar: 'حدوتة: الصديقان والمكعّبات الملوّنة',
      en: 'Story: Two Friends & the Colorful Blocks',
    },
    body: {
      ar: 'كان «كريم» و«سلمى» صديقين يحبان بناء القلاع بالمكعّبات. في أحد الأيام، أخذ كريم آخر مكعّب أحمر فحزنت سلمى، وشعرت برغبة في الصراخ. لكنها تذكّرت أن تتنفس ببطء وقالت بهدوء: «كريم، هذا المكعّب أريده لبرج قلعتي. هل يمكن أن نبني قلعةً كبيرةً واحدةً معاً؟». ابتسم كريم وقال: «آسف لأنني أخذته بدون استئذان! وفكرتك رائعة». عملا معاً لفترة، ثم شعرت سلمى ببعض التعب فقالت بلطف: «سأرتاح قليلاً وأقرأ قصتي ثم أعود». ردّ كريم: «حسناً! سأحفظ مكانك بجوار القلعة». ومن ذلك اليوم صارا أفضل صديقين.',
      en: 'Karim and Salma loved building castles with wooden blocks. One afternoon Karim grabbed the very last red block, and Salma felt like shouting. Instead, she took one slow breath and said softly, “Karim, I wanted that block for my tower. Could we build one big castle together?” Karim smiled, “Sorry I grabbed it without asking! Let’s build it together.” After a while, Salma felt tired and said kindly, “I’m going to rest with my book for a bit.” Karim grinned, “Okay! I’ll save your spot right next to the castle.” From that day on, their friendship grew warmer than ever.',
    },
    moral: {
      ar: 'الرسالة اللطيفة: عندما نتشارك بلطف، ونعتذر بصدق، ونحترم مساحة بعضنا البعض… تصبح الصداقة قلعةً آمنةً للجميع.',
      en: 'Gentle lesson: Sharing kindly, saying sorry, and respecting space turn friendship into a safe castle for both.',
    },
  },
  motivationalThoughts: [
    { ar: 'أشارك بلطف، وأقول «لا» بهدوء عندما أحتاج ذلك.', en: 'I share kindly, and say a calm “no” when I need to.' },
    { ar: 'الصديق الحقيقي يحبّ فرحتي ويحترم راحتي.', en: 'A real friend loves my joy and respects my comfort.' },
    { ar: 'كلمة «آسف» وكلمة «من فضلك» مفتاحان لقلوب كثيرة.', en: '“Sorry” and “please” are gentle keys to warm friendships.' },
  ],
};
