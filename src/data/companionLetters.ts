import type { BilingualText, ChapterScore } from '../types/platform';

export type BookTone = 'calm' | 'practical' | 'supportive';
export type ScoreBand = 'high' | 'balanced' | 'developing';

export interface CompanionLetter {
  id: string;
  title: BilingualText;
  body: BilingualText;
  category:
    | 'opening'
    | 'thought'
    | 'essay'
    | 'short-letter'
    | 'comparison';
}

export interface CounselingCard {
  id: string;
  title: BilingualText;
  quote: BilingualText;
  advice: BilingualText;
  extraPoints?: BilingualText[];
}

export type PillarId =
  | 'self-worth'
  | 'decision-courage'
  | 'perseverance'
  | 'striving'
  | 'self-investment';

export interface PillarLetter {
  id: string;
  pillar: PillarId;
  title: BilingualText;
  body: BilingualText;
}

export interface PillarMeta {
  id: PillarId;
  title: BilingualText;
  subtitle: BilingualText;
}

export interface SelfDialogueTurn {
  speaker: 'inner-critic' | 'grounded-self';
  label: BilingualText;
  text: BilingualText;
}

export interface SelfDialogueSession {
  title: BilingualText;
  focusLine: BilingualText;
  turns: SelfDialogueTurn[];
  compassQuestion: BilingualText;
}

export interface ChapterCompanionBundle {
  dividerQuote: BilingualText;
  dividerAuthor: BilingualText;
  counselingCards: CounselingCard[];
  essay?: CompanionLetter;
  shortLetters: CompanionLetter[];
  pillarLetters: PillarLetter[];
  closingReflection: BilingualText;
}

export const PILLAR_META: Record<PillarId, PillarMeta> = {
  'self-worth': {
    id: 'self-worth',
    title: { ar: 'عزّة النفس', en: 'Self-Respect & Dignity' },
    subtitle: { ar: 'طمأنينة داخلية تحفظ حدودك دون كِبر', en: 'Quiet inner dignity that protects boundaries without arrogance' },
  },
  'decision-courage': {
    id: 'decision-courage',
    title: { ar: 'الشجاعة والقوة في اتخاذ القرارات', en: 'Courage in Decision-Making' },
    subtitle: { ar: 'الاختيار الواعي بدل انتظار الضمان المطلق', en: 'Conscious choice instead of waiting for guaranteed outcomes' },
  },
  perseverance: {
    id: 'perseverance',
    title: { ar: 'الاستمرار وعدم الإحباط', en: 'Steady Perseverance' },
    subtitle: { ar: 'العودة الهادئة بعد التعثر بلا جلد ذات', en: 'Returning gently after setbacks without self-punishment' },
  },
  striving: {
    id: 'striving',
    title: { ar: 'السعي المتزن', en: 'Purposeful Striving' },
    subtitle: { ar: 'جهد منظم يراعي طاقتك ويحترم التوقيت', en: 'Structured effort that honors both energy and timing' },
  },
  'self-investment': {
    id: 'self-investment',
    title: { ar: 'الاستثمار بالذات وتطويرها', en: 'Investing in Yourself' },
    subtitle: { ar: 'وعي، صيانة، ومهارات تخدم واقعك الآن', en: 'Awareness, rest, and practical skills that serve your life now' },
  },
};

export const OPENING_LETTERS: CompanionLetter[] = [
  {
    id: 'open-courtroom',
    category: 'opening',
    title: {
      ar: 'خطاب أول: لستَ متهماً في محكمة',
      en: 'First Letter: You Are Not on Trial',
    },
    body: {
      ar: 'اسمع إليّ للحظة، وأغلق ملفات الاتهام التي تفتحها كل ليلة. أنت لستَ متهماً أمام قاضٍ لا يرحم، ولا مشروعاً فاشلاً ينتظر التصفية. جلد الذات يعطيك وهماً بالسيطرة — كأنك تقول: «أنا أُعاقب نفسي حتى لا أخطئ» — لكن النتيجة الفعلية هي إنهاك الأعصاب وتأجيل الفعل. المحاسبة الحقيقية سؤال هادئ: ما الذي يمكن تغييره اليوم؟ لا كيف أُثبت أنني لا أستحق؟',
      en: 'Pause for a moment and close the courtroom files you reopen every night. You are not a defendant facing a merciless judge, nor a failed project awaiting liquidation. Self-punishment mimics control—as if punishing yourself prevents mistakes—yet it only drains your nerves and delays action. Real accountability asks one calm question: what can shift today? Not how do I prove I am unworthy?',
    },
  },
  {
    id: 'open-lost-map',
    category: 'opening',
    title: {
      ar: 'خطاب ثانٍ: الضياع ليس نهاية الخريطة',
      en: 'Second Letter: Feeling Lost Is Not the End of the Map',
    },
    body: {
      ar: 'الضياع النفسي لا يعني أنك فقدت قيمتك؛ يعني أن بوصلتك القديمة لم تعد تناسب المرحلة الحالية. كثير من الناس يخلطون بين «عدم وضوح الطريق» وبين «انعدام الكفاءة». لا يُطلب منك أن ترى السنوات الخمس القادمة لتخطو خطوة واحدة. يكفي أن تحدد اتجاه هذا الأسبوع، وتقبل أن التردد جزء طبيعي من إعادة الضبط.',
      en: 'Feeling lost does not mean you lost your worth; it means your old compass no longer fits this season. People often confuse an unclear road with incompetence. You do not need to see five years ahead to take one step. Setting this week’s direction—and accepting hesitation as part of recalibration—is enough.',
    },
  },
];

export const ACCEPTANCE_THOUGHTS: CompanionLetter[] = [
  {
    id: 'th-acceptance',
    category: 'thought',
    title: { ar: 'التقبل ليس استسلاماً', en: 'Acceptance Is Not Surrender' },
    body: {
      ar: 'التقبل هو أن تقول: «هذا ما وصلتُ إليه الآن، وهذه حدودي الحالية» دون أن تشتم نفسك. الاستسلام يرفع الراية البيضاء ويترك الباب مغلقاً؛ التقبل يفتح الباب لأنك توقفت عن إنكار الواقع.',
      en: 'Acceptance says: “This is where I stand right now, and these are my current limits,” without insulting yourself. Surrender shuts the door; acceptance opens it because you stop denying reality.',
    },
  },
  {
    id: 'th-signals',
    category: 'thought',
    title: { ar: 'السلبيات إشارات لا هويات', en: 'Weaknesses Are Signals, Not Identities' },
    body: {
      ar: '«أنا كسول» أو «أنا فاشل» أحكام مطلقة تُغلق التفكير. أما «أنا أؤجل المهام عندما أشعر بالارتباك» أو «أحتاج إلى تقسيم العمل» فتوصيفات سلوكية يمكن التعامل معها وتعديلها.',
      en: '“I am lazy” or “I am a failure” are rigid verdicts that freeze thinking. “I delay tasks when overwhelmed” or “I need smaller steps” are behavioral clues you can actually adjust.',
    },
  },
  {
    id: 'th-compassion-discipline',
    category: 'thought',
    title: { ar: 'الرحمة تسبق الانضباط', en: 'Compassion Precedes Discipline' },
    body: {
      ar: 'الانضباط الذي يولد من الكراهية الذاتية ينهار عند أول تعثر. الانضباط المستدام يبدأ عندما تعامل نفسك كما تعامل شخصاً يهمك أمره وهو يحاول النهوض بعد سقوط.',
      en: 'Discipline born from self-hatred collapses at the first stumble. Sustainable discipline begins when you treat yourself like someone you care about trying to rise again.',
    },
  },
];

export const COMPARISON_LETTER: CompanionLetter = {
  id: 'letter-unequal-race',
  category: 'comparison',
  title: {
    ar: 'خطاب: لستَ في سباقٍ متكافئ مع الجميع',
    en: 'Letter: You Are Not in an Identical Race',
  },
  body: {
    ar: 'توقف قليلاً عن مقارنة حياتك بحياة الآخرين وكأننا جميعاً انطلقنا من نفس خط البداية بنفس الأدوات. في الحياة الحقيقية، أحدنا يملك طاقة نفسية عالية لكن إمكاناته المادية محدودة؛ وآخر يملك دعماً اجتماعياً كبيراً لكنه يحمل قلقاً داخلياً يرهقه؛ وثالث عبقري في الفهم لكنه يجد صعوبة في التعبير أو التنظيم. هذا التفاوت ليس عشوائياً ولا عيباً فيك. لو كان الجميع يمتلكون نفس القدرة العقلية والمادية والاجتماعية، لما بقيت حاجة للتكامل بين البشر. بصمتك الخاصة ليست أن تكون الأفضل في كل شيء، بل أن تكون صادقاً ومؤثراً بما تملكه فعلاً في الدائرة التي تقف فيها الآن.',
    en: 'Pause comparing your timeline as if everyone started from the exact same line with the same tools. One person has steady nerves yet tight finances; another has strong family support yet quiet inner anxiety; a third thinks brilliantly yet struggles with organization. Your unique imprint is not winning everything—it is showing up honestly and usefully with the real tools in your hands today.',
  },
};

export const SHORT_ESSAYS: Record<'crisisMap' | 'artOfTrying', CompanionLetter> = {
  crisisMap: {
    id: 'essay-crisis-map',
    category: 'essay',
    title: {
      ar: 'خريطة الأزمات.. لماذا لا يجب أن تنكسر من ثقل المرحلة؟',
      en: 'The Map of Crises: Why a Heavy Season Need Not Break You',
    },
    body: {
      ar: 'حين تقع أزمة نفسية أو صدمة مفاجئة، أول ما يفعله العقل الخائف هو إصدار حكم عام: «لقد انتهى كل شيء» أو «لن أعود كما كنت». والحقيقة أن الصدمات تشبه العواصف القوية التي تمر بأرض مزروعة؛ فهي تُبعثر الأغصان وتكشف الهشاشة، لكنها لا تلغي صلاحية التربة. قد لا تعود «نفس الشخص» الذي كنت عليه قبل الصدمة، وهذا ليس عيباً بالضرورة. أحياناً تخرج منها أكثر وعياً بحدودك، وأقل تساهلاً مع ما يستنزفك، وأكثر فهماً لمعنى الراحة الحقيقية. لا تتعجل إزالة الأثر؛ أعطِ نفسك حقها في التوقف، وتنفس، ثم ابدأ بترتيب قطعة صغيرة واحدة من يومك.',
      en: 'When crisis hits, a frightened mind declares: “Everything is over” or “I will never be the same.” Yet storms scatter branches and expose fragility without ruining the soil beneath. You may not return as the exact same person—and sometimes you emerge clearer about your limits, less tolerant of drain, and more appreciative of true rest. Breathe, pause, and rearrange one small piece of your day.',
    },
  },
  artOfTrying: {
    id: 'essay-art-of-trying',
    category: 'essay',
    title: {
      ar: 'فن المحاولة.. حين يصبح التغيير خطوة لا قفزة',
      en: 'The Art of Trying: Change as Steps, Not Leaps',
    },
    body: {
      ar: 'أكثر ما يُحبط الإنسان في رحلة التغيير هو اعتقاده بأن عليه أن يصحو غداً شخصاً جديداً تماماً. يضع قائمة طويلة من العادات الصعبة، فيلتزم يومين، ثم يتعثر في الثالث، ثم يعود لجلد الذات قائلاً: «أنا لا أتغير أبداً». التغيير الحقيقي يشبه ترميم بيت قديم وأنت تسكن فيه؛ لا يمكنك هدم كل الجدران في ليلة واحدة. أنت تُصلح زاوية واحدة، وتترك الغبار يهدأ، ثم تنتقل للأخرى. التقبل لا يعني أن تقول: «سأبقى هكذا للأبد»، بل يعني أن تقول: «أعرف عيوبي، ولا أكره نفسي بسببها، وسأعمل على تحسينها بهدوء وصبر». كل محاولة تعود فيها بعد تعثر، هي خطوة محسوبة في رصيدك حتى لو لم يصفق لها أحد.',
      en: 'Change feels discouraging when we expect to wake up transformed overnight. Real growth is like renovating a home while living inside it: you repair one corner, let the dust settle, and move to the next. Acceptance never says “I will never change”; it says “I see what needs work, I refuse to hate myself for it, and I will keep improving steadily.” Every calm return after a stumble counts.',
    },
  },
};

export const COUNSELING_CARDS: Record<string, CounselingCard> = {
  behaviorVsPerson: {
    id: 'cc-1',
    title: { ar: 'الفصل بين الشخص وسلوكه اللحظي', en: 'Separating a Person From a Passing Behavior' },
    quote: {
      ar: 'لا تحاكم إنساناً كاملاً على ردّة فعلٍ عابرة؛ احكم على السلوك في تلك اللحظة، لا على جوهر صاحبها.',
      en: 'Do not judge a whole human being by a passing reaction; evaluate the moment’s behavior, not their essence.',
    },
    advice: {
      ar: 'ردود الأفعال تتأثر بالتعب، الضغط، الخوف، أو سوء الفهم. تحويل «هو شخص سيئ» إلى «تصرفه في هذا الموقف لم يكن مناسباً» يحميك من القطيعة المتسرعة ويمنحك مساحة لتقييم الموقف بواقعية.',
      en: 'Reactions carry fatigue, pressure, fear, and misunderstanding. Shifting from “they are bad” to “that response did not fit this moment” protects you from rushed cutoffs.',
    },
  },
  differenceAsMirror: {
    id: 'cc-2',
    title: { ar: 'تحويل الاختلاف إلى زاوية رؤية', en: 'Turning Disagreement Into Perspective' },
    quote: {
      ar: 'المختلف معك ليس بالضرورة خصماً؛ أحياناً يكون هو المرآة التي تكشف لك الزاوية العمياء في رأيك.',
      en: 'Someone who disagrees is not always an opponent; sometimes they mirror your blind spot.',
    },
    advice: {
      ar: 'اسأل نفسك قبل الدفاع: ما الذي يراه هذا الشخص ولا أراه أنا؟ حتى لو بقيت على قناعتك، فهم «الوجه الآخر» يرفع جودة قرارك ويقلل من تعصبك الداخلي.',
      en: 'Before defending, ask: what might they see that I am missing? Even if you keep your view, understanding the other angle sharpens your judgment.',
    },
  },
  threeCircles: {
    id: 'cc-3',
    title: { ar: 'ضبط دائرة العتب والحدود', en: 'Calibrating Reproach & Boundaries' },
    quote: {
      ar: 'العتب عملة نادرة؛ لا تصرفها على كل عابر، ولا تمنحها لمن أثبت أن حضوره بلا أثر.',
      en: 'Honest reproach is a rare currency; never spend it on every passerby.',
    },
    advice: {
      ar: 'قسّم الناس عملياً إلى ثلاث دوائر واضحة لحفظ طاقتك:',
      en: 'Organize relationships into three practical circles to protect your energy:',
    },
    extraPoints: [
      { ar: 'دائرة تستحق العتب: من يجمع بين المودة والقدرة على الإصغاء.', en: 'Circle of Honest Dialogue: those who combine warmth with real listening.' },
      { ar: 'دائرة الرسميات: يُكتفى فيها بالوضوح وتعديل المسافة دون استنزاف نفسك في الشرح.', en: 'Formal Circle: calm clarity and healthy distance without draining explanations.' },
      { ar: 'دائرة الإغلاق الهادئ: من يتكرر أذاه ولا يبالي؛ هنا يكون الانسحاب أبلغ من العتاب.', en: 'Quiet Closure Circle: repeated careless harm—calm withdrawal speaks louder than argument.' },
    ],
  },
  expectations: {
    id: 'cc-4',
    title: { ar: 'تخفيف ثقل التوقعات والخصومات', en: 'Lightening Heavy Expectations' },
    quote: {
      ar: 'لا ترفع سقف توقعاتك من بشرٍ يتغيرون، ولا تجعل كل خيبةٍ دليلاً على سذاجتك.',
      en: 'Avoid rigid expectations of changing people, and never read disappointment as foolishness.',
    },
    advice: {
      ar: 'خيبة الأمل تعني أن توقعك كان غير متطابق مع الواقع، لا أنك «مغفل». راجع معيارك في منح الثقة بدلاً من إهانة عقلك.',
      en: 'Disappointment means an expectation missed reality—not that you are naive. Adjust how you grant trust instead of insulting your mind.',
    },
  },
  fairnessToSelf: {
    id: 'cc-5',
    title: { ar: 'الموازنة بين الإنصاف للغير والرحمة بالذات', en: 'Balancing Fairness to Others and Kindness to Yourself' },
    quote: {
      ar: 'العدل الذي تمنحه للآخرين في تفسير أخطائهم، امنح ربعه على الأقل لنفسك حين تتعثر.',
      en: 'Give yourself at least a quarter of the fairness you offer others when they stumble.',
    },
    advice: {
      ar: 'راقب الفجوة بين خطابك للناس وخطابك لنفسك؛ إذا كنت تبرر للآخرين «ظروفهم» وتمنع عن نفسك «إنسانيتك»، فهذا مصدر مباشر لجلد الذات.',
      en: 'Notice the gap between your tone with others and your tone with yourself: excusing everyone’s circumstances while denying your own humanity feeds self-blame.',
    },
  },
  traumaInsight: {
    id: 'cc-6',
    title: { ar: 'حول الأزمات والضغوط النفسية', en: 'On Crises & Acute Stress' },
    quote: {
      ar: 'الصدمة النفسية لا تعني أنك ضعيف؛ تعني أن جهازك العصبي حاول حمايتك من حملٍ كان أكبر من طاقتك في تلك اللحظة.',
      en: 'Psychological shock never means weakness; it means your nervous system tried to shield you from a load beyond that moment’s capacity.',
    },
    advice: {
      ar: 'عند المرور بأزمة، لا تطلب من نفسك نفس الإنتاجية أو الهدوء الذي كنت عليه قبلها. الأزمة مرحلة استشفاء، لا اختبار كفاءة.',
      en: 'During a crisis, do not demand pre-crisis speed or calm. Crisis is a recovery phase, not a performance exam.',
    },
  },
  humanWeakness: {
    id: 'cc-7',
    title: { ar: 'حول الضعف البشري', en: 'On Human Vulnerability' },
    quote: {
      ar: 'الضعف البشري ليس جريمة ولا تهمة تتبرأ منها؛ هو الفاتورة الطبيعية لكونك إنساناً يملك مشاعر، لا آلةً مبرمجة.',
      en: 'Human vulnerability is not a crime; it is the natural price of having feelings instead of circuits.',
    },
    advice: {
      ar: 'الاعتراف بالتعب أو الحاجة للمساعدة لا ينقص من قيمتك؛ بل يمنع تراكم الضغط حتى الانفجار.',
      en: 'Admitting fatigue or asking for help never shrinks your worth—it prevents silent pressure from boiling over.',
    },
  },
  differentCapacities: {
    id: 'cc-8',
    title: { ar: 'حول اختلاف القدرات والبصمة الخاصة', en: 'On Different Capacities & Your Unique Mark' },
    quote: {
      ar: 'لسنا نُسخاً متطابقة من نفس القالب؛ لكل إنسان رأسمال مختلف من الطاقة والقدرة، ومقارنة بدايتك بمنتصف طريق غيرك تظلمك.',
      en: 'We are not copies from the same mold; comparing your beginning to someone else’s midpoint is deeply unfair.',
    },
    advice: {
      ar: 'راجع قدراتك أنت (عقلية، اجتماعية، مادية، نفسية) واستثمر فيما بين يديك الآن، بدلاً من جلد نفسك على ما لم يُمنح لك.',
      en: 'Inventory your own mental, social, practical, and emotional resources and invest in what is truly in your hands now.',
    },
  },
  effortAsLife: {
    id: 'cc-9',
    title: { ar: 'حول التقبل ومحاولات التغيير', en: 'On Acceptance & Ongoing Effort' },
    quote: {
      ar: 'محاولتك المستمرة للتحسن — حتى لو تعثرت عشر مرات — دليل حياة ووعي، لا دليل فشل.',
      en: 'Your continuing effort to improve—even after ten stumbles—proves vitality and awareness, never failure.',
    },
    advice: {
      ar: 'لا تنتظر أن تتغير بالكامل لتفخر بنفسك؛ احترم المحاولة الصادقة، لأنها البذرة الوحيدة التي تنمو منها النتائج لاحقاً.',
      en: 'Do not wait to finish changing before respecting yourself; honor the honest attempt—it is the only seed from which results grow.',
    },
  },
};

export const SHORT_LETTERS: Record<number, CompanionLetter> = {
  1: {
    id: 'sl-1',
    category: 'short-letter',
    title: { ar: 'لا تطفئ النور لأن الغرفة مُظلمة', en: 'Do Not Turn Off the Light Because the Room Is Dark' },
    body: {
      ar: 'عندما يشتد الضياع، يظن العقل أن الظلام دائم، فيبدأ في إلقاء اللوم على عينيك. الظلام ليس دليلاً على أنك أعمى؛ هو فقط غياب إضاءة مؤقتة. لا تحتاج أن تضيء المدينة بأكملها الليلة، يكفي أن تشعل شمعة واحدة في زاوية مكتبك أو فكرتك القادمة.',
      en: 'When confusion deepens, the mind blames your eyes as though darkness were permanent. You do not need to light the whole city tonight—one steady candle for your next step is enough.',
    },
  },
  2: {
    id: 'sl-2',
    category: 'short-letter',
    title: { ar: 'الصدمة تكتب سطراً، لا الكتاب كله', en: 'Pain Writes One Line, Not the Whole Book' },
    body: {
      ar: 'الصدمات النفسية تحب أن تُوهمك أنها «الخاتمة». الحقيقة أنها فصل ثقيل داخل كتاب لم يُكتب بعد. اقرأ أثرها بصدق، ولا تمنحها حق تسمية بقية الفصول.',
      en: 'Painful moments pretend to be the final chapter. In truth, they are heavy lines inside a book still being written. Acknowledge their weight without letting them title your future.',
    },
  },
  3: {
    id: 'sl-3',
    category: 'short-letter',
    title: { ar: 'ضريبة الإحساس', en: 'The Quiet Cost of Deep Feeling' },
    body: {
      ar: 'يلومك البعض لأنك تتأثر كثيراً، فتلوم نفسك لأنك «حساس زيادة عن اللزوم». لو كانت الحساسية جريمة، لكان نصف الفن والرحمة في هذا العالم خارج القانون. حساسية القلب قد تُتعبك، لكنها أيضاً ما يجعلك إنساناً حياً لا يتبلّد.',
      en: 'Feeling deeply can tire you, yet it is the same capacity that fuels empathy, art, and honest connection. Softness is not a defect—it only asks for wiser boundaries.',
    },
  },
  4: {
    id: 'sl-4',
    category: 'short-letter',
    title: { ar: 'حين تتأخر عن «الجدول الوهمي»', en: 'When You Miss an Imaginary Timetable' },
    body: {
      ar: 'من أين أتيتَ بهذا الجدول الزمني الذي يحاكمك على عمرك وإنجازك؟ الحياة ليست سباق تتابع موحداً. قطارك قد يتوقف في محطة أطول من غيره لسبب لا تراه الآن، ومع ذلك يبقى وصولك في وقته المناسب لك.',
      en: 'Life is not a synchronized relay race. A longer pause at one station never cancels your arrival in your own fitting season.',
    },
  },
  5: {
    id: 'sl-5',
    category: 'short-letter',
    title: { ar: 'الضعف ليس استقالة من القوة', en: 'Vulnerability Is Not Resigning From Strength' },
    body: {
      ar: 'القوة الحقيقية ليست أن تقف صلباً حتى تنكسر؛ القوة أن تعرف متى تنحني لتفادي العاصفة. الاعتراف بالتعب أو طلب المشورة ليس تنازلاً عن كرامتك، بل صيانة لها.',
      en: 'Real strength knows when to bend so the storm passes without breaking you. Naming fatigue or asking for counsel preserves dignity rather than losing it.',
    },
  },
  6: {
    id: 'sl-6',
    category: 'short-letter',
    title: { ar: 'المهارة التي لا تُقاس بالضجيج', en: 'Strength That Needs No Noise' },
    body: {
      ar: 'ليس كل من يملك بصمة يرفع صوته. هناك أشخاص بصمتهم في الاحتواء، وآخرون في الإنصات، وآخرون في الإنقاذ الهادئ لموقف أو فكرة. لا تحتقر أثرك لمجرد أنه لا يُصفّق له في العلن.',
      en: 'Impact rarely demands loud applause. Some people leave their mark through listening, steadying a room, or rescuing an idea quietly.',
    },
  },
  7: {
    id: 'sl-7',
    category: 'short-letter',
    title: { ar: 'لا تحاسب نفسك بذاكرة لم تكن موجودة وقتها', en: 'Never Judge Past Choices With Today’s Map' },
    body: {
      ar: 'من أسهل الظلم أن تحاكم قراراً اتخذته قبل سنوات بمعرفةٍ لم تكن تملكها إلا اليوم. لو كنت تملك وعي اليوم في ذلك الموقف، لاخترت أفضل. اغفر لتلك النسخة القديمة منك؛ فقد فعلت ما استطاعت.',
      en: 'It is unfair to prosecute an older decision with wisdom you only gained afterward. Forgive that earlier version of yourself—it acted with the light it had.',
    },
  },
  8: {
    id: 'sl-8',
    category: 'short-letter',
    title: { ar: 'التقبل ليس إعلان هزيمة', en: 'Acceptance Is Naming the Ache Honestly' },
    body: {
      ar: 'التقبل يشبه أن تقول لطبيبك: «نعم، هذا هو الألم ومكانه بدقة» بدلاً من أن تكابر وتدّعي أنك بخير. لا يمكنك علاج ما تنكره، ولا يمكنك تحسين سلبية وأنت تشتم نفسك بسببها.',
      en: 'Acceptance is telling the doctor exactly where it hurts instead of pretending you feel fine. You cannot heal what you deny or improve what you despise.',
    },
  },
  9: {
    id: 'sl-9',
    category: 'short-letter',
    title: { ar: 'اختلاف الأدوات لا يعني نقص القيمة', en: 'Different Tools Do Not Mean Lesser Worth' },
    body: {
      ar: 'قد يملك أحدهم رصيداً مادياً أوسع، ويملك آخر شبكة علاقات أقوى، ويملك ثالث هدوءاً عصبياً نادراً. هذه توزيعات مختلفة لا سلّم تراتبي للكرامة. اسأل نفسك: ما الأداة الصغيرة التي أمتلكها الآن وأستطيع تشغيلها؟',
      en: 'Wealth, networks, and calm nerves are different allocations—not a hierarchy of human worth. Ask: which small tool in my hand can I activate today?',
    },
  },
  10: {
    id: 'sl-10',
    category: 'short-letter',
    title: { ar: 'بين «النقد البنّاء» و«الجلد المزمن»', en: 'Constructive Critique vs. Chronic Self-Blame' },
    body: {
      ar: 'النقد البنّاء يقول: «هذا السلوك أضرّ، وهذه طريقة أفضل». الجلد المزمن يقول: «أنت لا تصلح لشيء». الأول يبني جسراً، والثاني يحرق الأرض. إذا لم يخرج من صوتك الداخلي خطوة عملية، فهو ليس نقداً — هو جلد.',
      en: 'Constructive critique points to a practical next step; chronic blame burns the ground. If an inner voice produces no usable action, it is punishment, not guidance.',
    },
  },
  11: {
    id: 'sl-11',
    category: 'short-letter',
    title: { ar: 'عندما يخذل الزمن توقعاتك', en: 'When Timing Misses Your Script' },
    body: {
      ar: 'الخيبة لا تُثبت أنك ساذج؛ هي فقط تُخبرك أن الواقع تصرّف خارج السيناريو الذي توقعته. عدّل قراءة الموقف، لا كرامتك.',
      en: 'Disappointment never proves you are naive—only that life stepped outside your script. Revise your reading of the moment, not your dignity.',
    },
  },
  12: {
    id: 'sl-12',
    category: 'short-letter',
    title: { ar: 'حقك في «اللا شيء»', en: 'Your Right to Quiet Maintenance' },
    body: {
      ar: 'في عالم يقدّس الإنتاج المستمر، يبدو الجلوس بلا إنجاز كأنه خيانة. لكن جهازك النفسي يحتاج إلى أيام «صيانة صامتة» لا تُنتج فيها شيئاً سوى البقاء. هذا الحق لا يُكتسب بالمكافأة، بل بالإنسانية.',
      en: 'Your nervous system needs silent maintenance days with zero output required. Rest is not a trophy earned by exhaustion—it is a basic human need.',
    },
  },
  13: {
    id: 'sl-13',
    category: 'short-letter',
    title: { ar: 'لا تجعل عيبك هو بطاقة هويتك', en: 'Do Not Wear a Flaw as Your Name Tag' },
    body: {
      ar: 'العيب أو السلبية صفة عابرة أو عادة تحتاج إعادة ضبط، وليست اسماً أخيراً لك. حين تقول «أنا هكذا»، تكون قد أغلقت باب التغيير بيدك. قل: «هذه نقطة ضعف أعمل على تخفيفها».',
      en: 'Saying “that is just who I am” locks the door to growth. Say instead: “this is a habit I am gently recalibrating.”',
    },
  },
  14: {
    id: 'sl-14',
    category: 'short-letter',
    title: { ar: 'الرأي الآخر ليس هجوماً شخصياً', en: 'Another Viewpoint Is Not an Attack' },
    body: {
      ar: 'حين يختلف معك شخص، لا تفترض فوراً أنه يحاول إسقاطك. أحياناً يرى زاوية معتمة في كلامك لم تخطر ببالك. خذ ما ينفعك من نقاشه، واترك الباقي دون أن تحوّل الاختلاف إلى حرب كرامة.',
      en: 'Disagreement does not automatically target your worth. Take what sharpens your sight, leave the rest, and spare yourself an unnecessary war.',
    },
  },
  15: {
    id: 'sl-15',
    category: 'short-letter',
    title: { ar: 'بصمتك لا تحتاج نسخة طبق الأصل', en: 'Your Mark Needs No Duplicate' },
    body: {
      ar: 'لو كان الجميع متشابهين في الذكاء والظروف والمزاج، لكانت الحياة نسخة مملة ومكررة. اختلافك هو الذي يمنح تجربتك معنى. لا تسعَ لأن تكون «نسخة أنجح من فلان»؛ اسعَ أن تكون «النسخة الأصدق والأكثر اتزاناً من نفسك».',
      en: 'Aim not to become a shinier copy of someone else, but the truest and steadiest version of yourself.',
    },
  },
};

export const PILLAR_LETTERS: PillarLetter[] = [
  // 1. Self-Worth (10)
  { id: 'sw-1', pillar: 'self-worth', title: { ar: 'عزة النفس ليست تكبراً', en: 'Dignity Is Not Arrogance' }, body: { ar: 'الكِبر يبحث عن إثبات التفوق على الآخرين، أما عزة النفس فهي طمأنينة داخلية لا تحتاج إلى أن تُسقط أحداً لتقف.', en: 'Arrogance seeks superiority; dignity is quiet stability that never needs to diminish anyone.' } },
  { id: 'sw-2', pillar: 'self-worth', title: { ar: 'لا تساوم على كرامتك مقابل البقاء', en: 'Never Trade Dignity Just to Stay' }, body: { ar: 'البقاء في مكان أو علاقة تُشعرك بصغر الحجم أغلى من الوحدة المؤقتة؛ الوحدة قد تُهدئك، أما المهانة فتُفتّتك.', en: 'Staying where you feel small costs far more than brief solitude; solitude calms, humiliation erodes.' } },
  { id: 'sw-3', pillar: 'self-worth', title: { ar: 'قيمة حضورك لا تُقاس بالاستجداء', en: 'Never Beg for Space' }, body: { ar: 'من يريدك سيجد باباً واضحاً، ومن يتركك في هامش الانتظار الدائم لا يحتاج إلى مزيد من تبريرك.', en: 'Those who value your presence open a clear door; endless waiting needs no extra explanation.' } },
  { id: 'sw-4', pillar: 'self-worth', title: { ar: 'الرفض الهادئ قمة الاتزان', en: 'A Calm “No” Is Balance' }, body: { ar: 'يمكنك أن تقول «لا» دون صراخ ودون اعتذار مبالغ فيه؛ الوضوح يحفظ هيبتك أكثر من المجاملات المستنزفة.', en: 'You can say “no” without shouting or over-apologizing; clarity guards respect better than exhaustion.' } },
  { id: 'sw-5', pillar: 'self-worth', title: { ar: 'لا تشرح نفسك لمن قرر ألا يفهم', en: 'Stop Explaining to Closed Ears' }, body: { ar: 'التوضيح مرة واحدة إنصاف، وتكراره دفاعاً عن وجودك استنزاف.', en: 'Explaining once is fairness; repeating it to justify your existence is drain.' } },
  { id: 'sw-6', pillar: 'self-worth', title: { ar: 'عزة النفس في الاعتذار أيضاً', en: 'Dignity Lives in Honest Apology' }, body: { ar: 'الاعتذار الصادق عن خطأ واضح ليس انكساراً؛ إنه شموخ أخلاقي يثبت أنك أكبر من عنادك.', en: 'A sincere apology for a clear mistake proves you are larger than your stubbornness.' } },
  { id: 'sw-7', pillar: 'self-worth', title: { ar: 'لا تُقاس كرامتك برصيدك اللحظي', en: 'Worth Outlives Seasons' }, body: { ar: 'الظروف المادية تتقلب، لكن احترامك لحدودك وقيمك يبقى ثابتاً مهما ضاقت المساحة.', en: 'Finances fluctuate; respecting your values and limits remains steady in any season.' } },
  { id: 'sw-8', pillar: 'self-worth', title: { ar: 'اختر معاركك بعين الكرامة', en: 'Choose Battles Wisely' }, body: { ar: 'ليس كل تعريض يستحق رداً؛ أحياناً يكون الصمت المتماسك هو أبلغ رد يحفظ وزنك.', en: 'Not every provocation merits a reply; composed silence often carries the greatest weight.' } },
  { id: 'sw-9', pillar: 'self-worth', title: { ar: 'لا تُبدّل مبادئك بصفقة راحة سريعة', en: 'Protect Principles From Shortcuts' }, body: { ar: 'الراحة المبنية على التنازل عن الذات تتحول سريعاً إلى ندم أثقل.', en: 'Comfort bought by betraying yourself turns quickly into heavier regret.' } },
  { id: 'sw-10', pillar: 'self-worth', title: { ar: 'احفظ لنفسك مساحة لا يطرقها أحد', en: 'Keep an Inner Sanctuary' }, body: { ar: 'حتى في أقرب العلاقات، يجب أن تبقى زاوية داخلية تحترم فيها خصوصيتك وسلامك.', en: 'Even inside close bonds, preserve an inner corner reserved strictly for peace and privacy.' } },

  // 2. Decision Courage (10)
  { id: 'dc-1', pillar: 'decision-courage', title: { ar: 'القرار ليس ضماناً للنتيجة', en: 'Choice Without Guarantees' }, body: { ar: 'الشجاعة أن تختار بناءً على أفضل ما تراه الآن، لا أن تنتظر شهادة ضمان من المستقبل.', en: 'Courage chooses with today’s clearest light instead of waiting for future guarantees.' } },
  { id: 'dc-2', pillar: 'decision-courage', title: { ar: 'التردد المزمن قرار مؤلم', en: 'Chronic Hesitation Is a Decision' }, body: { ar: 'عدم الحسم لا يحميك من الخسارة؛ أحياناً يطيل أمد الاستنزاف أكثر من قرار خاطئ يمكن تصحيحه.', en: 'Delaying endlessly rarely prevents loss; it often drains more energy than a correctable choice.' } },
  { id: 'dc-3', pillar: 'decision-courage', title: { ar: 'خُذ القرار بحجم طاقتك', en: 'Size Choices to Your Energy' }, body: { ar: 'لا يلزم أن تكون قراراتك مصيرية كل يوم؛ قرار واحد واضح في مسارك يكفي لتخفيف الضباب.', en: 'Not every choice must be monumental—one clear decision lifts the fog.' } },
  { id: 'dc-4', pillar: 'decision-courage', title: { ar: 'الندم على المحاولة أخف من حسرة الجمود', en: 'Motion Teaches Better Than Stagnation' }, body: { ar: 'إذا أخطأت في اختيار، ستتعلم أين تكمن الفجوة؛ أما الوقوف في المحطة نفسها فلا يعلّمك شيئاً.', en: 'A flawed try reveals what to adjust; standing still teaches nothing.' } },
  { id: 'dc-5', pillar: 'decision-courage', title: { ar: 'افصل بين الخوف والمنطق', en: 'Separate Fear From Logic' }, body: { ar: 'الخوف إشارة تحذير لا أمر إخلاء؛ اسأله: ما الخطر الحقيقي؟ ثم قرر.', en: 'Fear is a caution light, not an evacuation order. Name the real risk, then decide.' } },
  { id: 'dc-6', pillar: 'decision-courage', title: { ar: 'لا تمنح حق الفيتو لمن لا يتحمل التبعات', en: 'Own the Final Signature' }, body: { ar: 'استشر من تثق بعقله، لكن اجعل التوقيع الأخير على قرارك أنت.', en: 'Seek wise counsel, yet keep the final signature on your own life.' } },
  { id: 'dc-7', pillar: 'decision-courage', title: { ar: 'القوة في إغلاق الباب المفتوح بلا جدوى', en: 'Strength to Close a Door' }, body: { ar: 'بعض القرارات شجاعتها في «الإنهاء» لا في «البدء».', en: 'Sometimes real courage lives in ending what drains you rather than starting anew.' } },
  { id: 'dc-8', pillar: 'decision-courage', title: { ar: 'تقبّل ضريبة الاختيار مسبقاً', en: 'Accept Each Path’s Honest Price' }, body: { ar: 'لكل طريق فاتورة؛ من يختار يختار فاتورته بوعي، ومن يتهرب يدفع فواتير الآخرين.', en: 'Every road carries a price; conscious choice picks its own bill.' } },
  { id: 'dc-9', pillar: 'decision-courage', title: { ar: 'لا تجعل الكمال شرطاً للانطلاق', en: 'Start Before Perfect' }, body: { ar: 'قرار جيد بنسبة 70% يُنفّذ اليوم خير من قرار «مثالي» يبقى حبيس الورق.', en: 'A solid 70% decision acted on today beats a flawless plan trapped on paper.' } },
  { id: 'dc-10', pillar: 'decision-courage', title: { ar: 'عدّل المسار دون جلد', en: 'Adjust Without Shame' }, body: { ar: 'مراجعة قرار لم يعد مناسباً مرونة ونضج، وليست تراجعاً مخزياً.', en: 'Revising an outdated decision is maturity and flexibility, never disgrace.' } },

  // 3. Perseverance (10)
  { id: 'pv-1', pillar: 'perseverance', title: { ar: 'الاستمرار ليس حماساً دائماً', en: 'Consistency Outlasts Motivation' }, body: { ar: 'الحماس ضيف عابر، أما الاستمرار فهو عادة هادئة تعمل حتى في الأيام الباردة.', en: 'Excitement visits briefly; steady habit works quietly even on cold days.' } },
  { id: 'pv-2', pillar: 'perseverance', title: { ar: 'الإحباط شعور، لا حقيقة نهائية', en: 'Frustration Is Weather, Not Destiny' }, body: { ar: 'عندما يثقل الإحباط صدرك، هو يخبرك أنك متعب، لا أن الطريق مسدود.', en: 'Heavy frustration signals fatigue—not a permanently blocked road.' } },
  { id: 'pv-3', pillar: 'perseverance', title: { ar: 'لا تقِس خطك البياني بيوم واحد', en: 'Judge Progress by Trends, Not One Day' }, body: { ar: 'التعثر الفردي نقطة على الرسم، وليس نهاية المنحنى.', en: 'One hard day is a single dot, never the whole curve.' } },
  { id: 'pv-4', pillar: 'perseverance', title: { ar: 'عد إلى الخيط بأصغر عقدة', en: 'Restart With Five Minutes' }, body: { ar: 'إذا انقطع التزامك، لا تبدأ بخطة انتقامية من نفسك؛ ابدأ بخمس دقائق فقط لتستعيد الإيقاع.', en: 'When a habit slips, skip harsh punishment; restart with five calm minutes.' } },
  { id: 'pv-5', pillar: 'perseverance', title: { ar: 'البطء ليس فشلاً', en: 'Slow Is Not Failed' }, body: { ar: 'السلحفاة لم تفشل لأنها لم تركض؛ فشلت فقط لو توقفت عن المشي تماماً.', en: 'Slow pace still moves forward; stopping altogether is the only real stall.' } },
  { id: 'pv-6', pillar: 'perseverance', title: { ar: 'احمِ نفسك من «فخ الكل أو لا شيء»', en: 'Avoid All-or-Nothing Traps' }, body: { ar: 'يوم ناقص أفضل من أسبوع مقطوع بالكامل.', en: 'An imperfect day beats abandoning the entire week.' } },
  { id: 'pv-7', pillar: 'perseverance', title: { ar: 'النتائج المتأخرة لا تعني غياب الأثر', en: 'Roots Grow Underground First' }, body: { ar: 'كثير من البذور تعمل تحت التراب طويلاً قبل أن يظهر أول برعم.', en: 'Deep change strengthens quietly beneath the soil before any sprout appears.' } },
  { id: 'pv-8', pillar: 'perseverance', title: { ar: 'غيّر الأسلوب قبل أن تغيّر الهدف', en: 'Adjust the Method Before Quitting' }, body: { ar: 'إذا أحبطتك الطريقة الحالية، عدّل الأدوات والجدول قبل أن تسحب حلمك من الطاولة.', en: 'When a route exhausts you, redesign the method before discarding the goal.' } },
  { id: 'pv-9', pillar: 'perseverance', title: { ar: 'خفّف الضجيج حولك وقت الهبوط', en: 'Lower Noise During Low Energy' }, body: { ar: 'في فترات الفتور، قلل المقارنات والضغوط الخارجية حتى لا ينطفئ ما تبقى من وقود.', en: 'During dips, quiet comparisons and noise so your remaining fuel stays protected.' } },
  { id: 'pv-10', pillar: 'perseverance', title: { ar: 'تذكّر لماذا بدأت، لا لمن يراقب', en: 'Anchor to Your “Why”' }, body: { ar: 'البوصلة الداخلية أبقى من تصفيق الجمهور أو صمته.', en: 'An inner compass endures longer than applause or silence.' } },

  // 4. Striving (10)
  { id: 'st-1', pillar: 'striving', title: { ar: 'السعي أمانة، والنتيجة سعة', en: 'Effort Is Yours; Timing Is Wider' }, body: { ar: 'واجبك أن تبذل جهداً صادقاً ومنظماً، أما توقيت الظهور فليس كله بيدك.', en: 'Sincere, organized effort is your duty; exact timing belongs to a wider horizon.' } },
  { id: 'st-2', pillar: 'striving', title: { ar: 'السعي بلا اتجاه دوران في المكان', en: 'Aim Effort at One Clear Target' }, body: { ar: 'الحركة الكثيرة لا تعني التقدم؛ حدد هدفاً واحداً واضحاً لكل دورة عمل.', en: 'Constant motion does not guarantee progress; pick one clear focus per cycle.' } },
  { id: 'st-3', pillar: 'striving', title: { ar: 'قيمة السعي في صقل مهاراتك', en: 'Effort Builds Skills That Stay' }, body: { ar: 'حتى لو تأخرت الثمرة المباشرة، ما تبنيه أثناء الطريق يبقى في يدك.', en: 'Even when fruit arrives late, the skill built along the road remains yours.' } },
  { id: 'st-4', pillar: 'striving', title: { ar: 'لا تحتقر الخطوة الصغيرة', en: 'Trust Steady Daily Hours' }, body: { ar: 'سعيٌ متواصل بمقدار ساعة يومياً يتفوق على اندفاعة مرهقة مرة في الشهر.', en: 'One focused daily hour beats a single exhausting sprint once a month.' } },
  { id: 'st-5', pillar: 'striving', title: { ar: 'السعي الذكي يراعي الطاقة', en: 'Invest Effort Wisely' }, body: { ar: 'لا تستهلك كل قوتك في محاولة مستحيلة؛ وزّع جهدك على ما يفتح باباً فعلياً.', en: 'Pace your energy toward doors that genuinely open.' } },
  { id: 'st-6', pillar: 'striving', title: { ar: 'التعلم أثناء السعي جزء من الخطة', en: 'Every Try Yields Data' }, body: { ar: 'كل محاولة غير مكتملة تعطيك معلومة تقلل أخطاء المحاولة التالية.', en: 'Incomplete attempts hand you practical clues for the next round.' } },
  { id: 'st-7', pillar: 'striving', title: { ar: 'لا تجعل السعي هروباً من الحياة', en: 'Keep Room to Live' }, body: { ar: 'اعمل بجد، لكن اترك مساحة للراحة والعلاقات والسكينة حتى لا تكره طريقك.', en: 'Work earnestly while keeping space for rest, loved ones, and quiet joy.' } },
  { id: 'st-8', pillar: 'striving', title: { ar: 'اسعَ بروح المتدرب لا الممتحن', en: 'Move as a Learner, Not a Defendant' }, body: { ar: 'نظرة «أختبر وأتعلم» تخفف رهبة الفشل وتجعلك أكثر مرونة.', en: '“Test and learn” lowers fear of failure and keeps you nimble.' } },
  { id: 'st-9', pillar: 'striving', title: { ar: 'أغلق نافذة الانتظار السلبي', en: 'Knock Kindly on One Door' }, body: { ar: 'التمني وحده لا يفتح باباً؛ طرْق الباب قد يكون بسيطاً لكنه ضروري.', en: 'Wishing opens nothing alone; one small knock begins movement.' } },
  { id: 'st-10', pillar: 'striving', title: { ar: 'احتفِ بالمحاولة المكتملة', en: 'Honor Completed Effort' }, body: { ar: 'تقديرك لالتزامك بالسعي يبني ثقة داخلية لا تعتمد على الحظ.', en: 'Respecting your steady effort builds confidence independent of luck.' } },

  // 5. Self-Investment (10)
  { id: 'si-1', pillar: 'self-investment', title: { ar: 'أفضل أصل لا يُصادر هو وعيك', en: 'Awareness Cannot Be Confiscated' }, body: { ar: 'ما تستثمره في فهمك ومهاراتك وصحتك النفسية يبقى معك حين تتغير الأسواق والظروف.', en: 'Skills, insight, and emotional health stay with you through every shift.' } },
  { id: 'si-2', pillar: 'self-investment', title: { ar: 'التطوير الحقيقي يبدأ من الثغرة الأقرب', en: 'Solve the Closest Gap First' }, body: { ar: 'لا تلاحق كل دورة أو كتاب؛ اختر مهارة واحدة تخدم واقعك الحالي مباشرة.', en: 'Choose one skill that serves your real life right now instead of chasing every course.' } },
  { id: 'si-3', pillar: 'self-investment', title: { ar: 'الاستثمار بالذات يشمل الصيانة', en: 'Maintenance Is Growth' }, body: { ar: 'النوم، والهدوء، والحدود الصحية ليست رفاهية؛ هي البنية التحتية لأي تطور.', en: 'Sleep, calm, and boundaries are not luxuries—they are the infrastructure of growth.' } },
  { id: 'si-4', pillar: 'self-investment', title: { ar: 'حوّل المعلومة إلى ممارسة', en: 'Turn Reading Into Practice' }, body: { ar: 'القراءة دون تطبيق تمنحك وهماً بالمعرفة؛ طبّق فكرة واحدة في واقعك قبل الانتقال لغيرها.', en: 'Apply one idea in daily life before collecting the next.' } },
  { id: 'si-5', pillar: 'self-investment', title: { ar: 'طوّر لغتك الداخلية كما تطور مهاراتك', en: 'Upgrade Your Inner Language' }, body: { ar: 'الذكاء المهني لا يكتمل مع خطاب داخلي يدمّر ثقتك عند أول عائق.', en: 'Career skill cannot thrive beside an inner voice that tears you down.' } },
  { id: 'si-6', pillar: 'self-investment', title: { ar: 'ابحث عن بيئة ترفع سقفك بهدوء', en: 'Choose Environments That Quietly Lift You' }, body: { ar: 'صحبة أو محتوى يدفعهما الفضول والاحترام يختصر عليك سنوات من العزلة الثقيلة.', en: 'Respectful, curious company spares you years of heavy isolation.' } },
  { id: 'si-7', pillar: 'self-investment', title: { ar: 'استثمر في إدارة انتباهك', en: 'Guard Your Attention' }, body: { ar: 'تركيزك هو عملتك الأندر؛ حماية انتباهك من التشتت هي أسرع ترقية ذاتية.', en: 'Focus is your rarest currency; protecting it is the fastest upgrade.' } },
  { id: 'si-8', pillar: 'self-investment', title: { ar: 'تعلّم كيف تتعلم', en: 'Learn How You Learn' }, body: { ar: 'إتقان مهارة البحث، وتلخيص الأفكار، وطلب التغذية الراجعة يضاعف أثر كل جهد لاحق.', en: 'Summarizing, researching, and welcoming feedback multiply every future effort.' } },
  { id: 'si-9', pillar: 'self-investment', title: { ar: 'اجعل التطوير تراكمياً لا موسمياً', en: 'Make Growth Cumulative' }, body: { ar: 'مراجعة أسبوعية قصيرة (ماذا نجح؟ ماذا أعدّل؟) أجدى من خطط سنوية ضخمة تُنسى.', en: 'A brief weekly check-in beats massive annual plans left forgotten.' } },
  { id: 'si-10', pillar: 'self-investment', title: { ar: 'طوّر نسختك دون أن تمحو أصلك', en: 'Grow Without Erasing Your Roots' }, body: { ar: 'الهدف من التطوير أن تصبح أقدر وأهدأ وأكثر نفعاً، لا أن تتنكر لهويتك.', en: 'Growth makes you steadier and more capable—never a stranger to who you truly are.' } },
];

const byId = (id: string) => PILLAR_LETTERS.find((l) => l.id === id)!;

/** Exact distribution covering all 15 short letters, 9 counseling cards, 2 essays, and all 50 pillar letters across Chapters 1–9. */
export const CHAPTER_COMPANION_BUNDLES: Record<string, ChapterCompanionBundle> = {
  personality: {
    dividerQuote: COUNSELING_CARDS.differenceAsMirror.quote,
    dividerAuthor: { ar: 'إرشاد توازني · الفصل الأول', en: 'Guidance Note · Chapter 1' },
    counselingCards: [COUNSELING_CARDS.differenceAsMirror],
    shortLetters: [SHORT_LETTERS[6], SHORT_LETTERS[14]],
    pillarLetters: [byId('si-1'), byId('si-2'), byId('si-3'), byId('si-4'), byId('si-5')],
    closingReflection: {
      ar: 'طوّر نسختك دون أن تمحو أصلك؛ الاختلاف هو ما يمنح بصمتك معنى حقيقياً.',
      en: 'Grow without erasing your roots; difference is what gives your mark real meaning.',
    },
  },
  'emotional-intelligence': {
    dividerQuote: COUNSELING_CARDS.behaviorVsPerson.quote,
    dividerAuthor: { ar: 'إرشاد عاطفي · الفصل الثاني', en: 'Emotional Guidance · Chapter 2' },
    counselingCards: [COUNSELING_CARDS.behaviorVsPerson],
    shortLetters: [SHORT_LETTERS[3], SHORT_LETTERS[10]],
    pillarLetters: [byId('sw-6'), byId('sw-7'), byId('sw-8'), byId('sw-9'), byId('sw-10')],
    closingReflection: {
      ar: 'إذا لم يخرج من صوتك الداخلي خطوة عملية، فهو ليس نقداً — بل جلد يحتاج إلى رحمة.',
      en: 'If an inner voice yields no usable step, it is punishment calling for gentleness.',
    },
  },
  attachment: {
    dividerQuote: COUNSELING_CARDS.threeCircles.quote,
    dividerAuthor: { ar: 'إرشاد علائقي · الفصل الثالث', en: 'Relational Guidance · Chapter 3' },
    counselingCards: [COUNSELING_CARDS.threeCircles, COUNSELING_CARDS.expectations],
    shortLetters: [SHORT_LETTERS[11]],
    pillarLetters: [byId('sw-1'), byId('sw-2'), byId('sw-3'), byId('sw-4'), byId('sw-5')],
    closingReflection: {
      ar: 'عزّة النفس طمأنينة داخلية تحفظ حدودك وتختار من يستحق عتبك ووضوحك.',
      en: 'Dignity is quiet peace that protects boundaries and chooses who merits honest dialogue.',
    },
  },
  coping: {
    dividerQuote: SHORT_ESSAYS.artOfTrying.title,
    dividerAuthor: { ar: 'إرشاد المرونة · الفصل الرابع', en: 'Resilience Guidance · Chapter 4' },
    counselingCards: [],
    essay: SHORT_ESSAYS.artOfTrying,
    shortLetters: [SHORT_LETTERS[1], SHORT_LETTERS[12]],
    pillarLetters: [byId('pv-1'), byId('pv-2'), byId('pv-3'), byId('pv-4'), byId('pv-5'), byId('pv-6')],
    closingReflection: {
      ar: 'يوم ناقص أفضل من أسبوع مقطوع؛ عُد إلى الخيط بأصغر عقدة دون قسوة.',
      en: 'An imperfect day beats a lost week; return gently through the smallest thread.',
    },
  },
  values: {
    dividerQuote: COUNSELING_CARDS.fairnessToSelf.quote,
    dividerAuthor: { ar: 'إرشاد قيمي · الفصل الخامس', en: 'Values Guidance · Chapter 5' },
    counselingCards: [COUNSELING_CARDS.fairnessToSelf],
    shortLetters: [SHORT_LETTERS[13], SHORT_LETTERS[15]],
    pillarLetters: [byId('st-1'), byId('st-2'), byId('st-3'), byId('st-4'), byId('st-5'), byId('st-6')],
    closingReflection: {
      ar: 'السعي أمانة، والنتيجة سعة؛ لا تجعل قيمتك معلقةً بتصفيق الآخرين.',
      en: 'Effort is your duty; timing is wider. Keep your worth independent of applause.',
    },
  },
  childhood: {
    dividerQuote: COUNSELING_CARDS.humanWeakness.quote,
    dividerAuthor: { ar: 'إرشاد نمائي · الفصل السادس', en: 'Developmental Guidance · Chapter 6' },
    counselingCards: [COUNSELING_CARDS.humanWeakness],
    shortLetters: [SHORT_LETTERS[7], SHORT_LETTERS[8]],
    pillarLetters: [byId('pv-7'), byId('pv-8'), byId('pv-9'), byId('pv-10'), byId('si-6'), byId('si-7')],
    closingReflection: {
      ar: 'اغفر لتلك النسخة القديمة منك؛ فقد تصرّفت بوعي تلك اللحظة لا بوعي اليوم.',
      en: 'Forgive your earlier self; it acted with that moment’s light, not today’s.',
    },
  },
  adolescence: {
    dividerQuote: COUNSELING_CARDS.differentCapacities.quote,
    dividerAuthor: { ar: 'إرشاد الهوية · الفصل السابع', en: 'Identity Guidance · Chapter 7' },
    counselingCards: [COUNSELING_CARDS.differentCapacities],
    shortLetters: [SHORT_LETTERS[4], SHORT_LETTERS[9]],
    pillarLetters: [byId('si-8'), byId('si-9'), byId('si-10'), byId('st-7'), byId('st-8'), byId('st-9')],
    closingReflection: {
      ar: 'الحياة ليست سباق تتابع موحداً؛ وصولك الهادئ في وقته المناسب لك.',
      en: 'Life is not a synchronized relay; arriving steadily in your season is enough.',
    },
  },
  adulthood: {
    dividerQuote: COUNSELING_CARDS.effortAsLife.quote,
    dividerAuthor: { ar: 'إرشاد القرار · الفصل الثامن', en: 'Decision Guidance · Chapter 8' },
    counselingCards: [COUNSELING_CARDS.effortAsLife],
    shortLetters: [SHORT_LETTERS[5]],
    pillarLetters: [byId('dc-1'), byId('dc-2'), byId('dc-3'), byId('dc-4'), byId('dc-5'), byId('dc-6')],
    closingReflection: {
      ar: 'الشجاعة أن تختار بأفضل ما تراه الآن، وتعدّل المسار لاحقاً دون جلد.',
      en: 'Courage chooses with today’s clearest light and adjusts later without shame.',
    },
  },
  'trauma-reflection': {
    dividerQuote: COUNSELING_CARDS.traumaInsight.quote,
    dividerAuthor: { ar: 'إرشاد الاستشفاء · الفصل التاسع', en: 'Recovery Guidance · Chapter 9' },
    counselingCards: [COUNSELING_CARDS.traumaInsight],
    essay: SHORT_ESSAYS.crisisMap,
    shortLetters: [SHORT_LETTERS[2]],
    pillarLetters: [byId('dc-7'), byId('dc-8'), byId('dc-9'), byId('dc-10'), byId('st-10')],
    closingReflection: {
      ar: 'الصدمة تكتب سطراً ثقيلاً داخل كتابك، لكنها لا تملك حق تسمية بقية الفصول.',
      en: 'Pain writes one heavy line inside your book—never the title of the rest.',
    },
  },
};

/**
 * Generates an authentic, specialist-style self-dialogue session tailored to
 * the reader's chapter, actual band score, and Safety Gate status.
 */
export function buildTailoredSelfDialogue(
  chapterId: string,
  band: ScoreBand,
  displayName: string,
  safetyGateActive: boolean,
): SelfDialogueSession {
  if (safetyGateActive && (chapterId === 'childhood' || chapterId === 'trauma-reflection')) {
    return {
      title: {
        ar: 'جلسة تهدئة آمنة مع الذات (بوابة الأمان مفعّلة)',
        en: 'Gentle Grounding Session (Safety Gate Active)',
      },
      focusLine: {
        ar: 'لا حاجة اليوم لفتح الذكريات القديمة بعمق؛ أولويتنا أن يهدأ جسدك وتشعر بالأمان هنا والآن.',
        en: 'Today is not about reopening old memories deeply; first priority is safety and settling right now.',
      },
      turns: [
        {
          speaker: 'inner-critic',
          label: { ar: 'صوت التوتر العاجل', en: 'Urgent Tension Voice' },
          text: {
            ar: '«يجب أن أتحمل كل هذا وحدي وأبدو بخير فوراً.»',
            en: '“I should carry all of this alone and look fine immediately.”',
          },
        },
        {
          speaker: 'grounded-self',
          label: { ar: `صوت الرعاية الهادئ — ${displayName}`, en: `Calm Care Voice — ${displayName}` },
          text: {
            ar: '«الأزمة مرحلة استشفاء لا اختبار كفاءة. أسمح لنفسي بالتوقف، وبأخذ نفس بطيء، وبالاستعانة بمختص موثوق متى شعرت بالحمل يثقلني.»',
            en: '“Crisis is recovery, not an exam. I allow myself to pause, breathe slowly, and lean on trusted professional care when weight feels heavy.”',
          },
        },
      ],
      compassQuestion: {
        ar: 'ما الخطوة البسيطة التي تجعل هذه الساعة أكثر هدوءاً لجسدي (كوب ماء، تهوية، نوم مبكر، أو تواصل مع شخص آمن)؟',
        en: 'What small step makes this hour gentler for my body (water, fresh air, rest, or reaching a safe person)?',
      },
    };
  }

  const map: Record<string, Record<ScoreBand, SelfDialogueSession>> = {
    personality: {
      developing: {
        title: { ar: 'جلسة مع الذات: قبول المزاج دون مقارنة', en: 'Self-Session: Accepting Your Rhythm' },
        focusLine: { ar: 'نتيجتك تشير إلى حاجتك لتقدير طبيعتك الهادئة دون إجبارها على قالب غيرها.', en: 'Your result invites honoring your natural rhythm without forcing someone else’s mold.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت المقارنة', en: 'Comparison Voice' }, text: { ar: '«أنا أبطأ أو أهدأ من غيري، وهذا عيب يجب إخفاؤه.»', en: '“I move quieter or slower than others—something to hide.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت الوعي', en: 'Grounded Voice' }, text: { ar: '«بصمتي لا تُقاس بالضجيج؛ أستطيع ترتيب يومي بما يناسب طاقتي الحقيقية.»', en: '“My mark is not measured by noise; I organize my day to fit my real energy.”' } },
        ],
        compassQuestion: { ar: 'ما الميزة الهادئة التي أملكها فعلاً وتساعدني حين لا أضغط على نفسي؟', en: 'Which quiet strength naturally serves me when I stop forcing myself?' },
      },
      balanced: {
        title: { ar: 'جلسة مع الذات: استثمار المرونة بوعي', en: 'Self-Session: Investing in Balance' },
        focusLine: { ar: 'توازنك يمنحك قدرة جيدة على التكيّف؛ الهدف الآن حماية انتباهك من التشتت.', en: 'Your balance supports adaptability; the focus now is guarding attention.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت الاستعجال', en: 'Rush Voice' }, text: { ar: '«يمكنني عمل كل شيء في وقت واحد حتى أثبت كفاءتي.»', en: '“I can do everything at once to prove my competence.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت الاتزان', en: 'Balanced Voice' }, text: { ar: '«تطوير نفسي يبدأ من الثغرة الأقرب، لا من ملاحقة كل باب معاً.»', en: '“Real growth begins at the closest gap, not chasing every door simultaneously.”' } },
        ],
        compassQuestion: { ar: 'أي مهارة واحدة أختار تطويرها هذا الشهر دون استنزاف؟', en: 'Which single skill will I nurture this month without draining myself?' },
      },
      high: {
        title: { ar: 'جلسة مع الذات: صيانة الطاقة العالية', en: 'Self-Session: Maintaining High Drive' },
        focusLine: { ar: 'حضورك القوي طاقة جميلة تحتاج إلى حدود صيانة كي لا تتحول إلى إرهاق.', en: 'Your strong drive is a gift that needs rest boundaries to stay sustainable.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت الكمال', en: 'Perfection Voice' }, text: { ar: '«إذا توقفت للراحة فقد أفقد مستواي.»', en: '“If I rest, I will lose my edge.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت الحكمة', en: 'Wise Voice' }, text: { ar: '«النوم والهدوء بنية تحتية لأي تطور؛ صيانة الطاقة تضمن استمرار أثري.»', en: '“Rest and calm are growth infrastructure; maintaining energy keeps my impact steady.”' } },
        ],
        compassQuestion: { ar: 'كيف أخصص مساحة صيانة صامتة لنفسي هذا الأسبوع؟', en: 'How can I protect one silent maintenance window this week?' },
      },
    },
    'emotional-intelligence': {
      developing: {
        title: { ar: 'جلسة مع الذات: تسمية الشعور بلا اتهام', en: 'Self-Session: Naming Feelings Gently' },
        focusLine: { ar: 'التعرّف على المشاعر مهارة تُكتسب بالتدريب لا صفة ثابتة.', en: 'Emotional clarity is a trainable skill, never a fixed flaw.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت الحيرة', en: 'Uncertain Voice' }, text: { ar: '«لا أفهم لماذا أضيق فجأة؛ لا بد أن فيّ خللاً.»', en: '“I do not know why I tense up suddenly—something is wrong with me.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت الاحتواء', en: 'Warm Voice' }, text: { ar: '«أحتاج فقط لأن أسمّي ما أشعر به بكلمة بسيطة: تعب، قلق، أو خيبة.»', en: '“I simply need one honest word: tired, worried, or disappointed.”' } },
        ],
        compassQuestion: { ar: 'ما الشعور الذي أحاول تسميته بوضوح بدلاً من الحكم عليه؟', en: 'Which feeling am I ready to name simply rather than judge?' },
      },
      balanced: {
        title: { ar: 'جلسة مع الذات: إنصاف النفس كما أنصف الغير', en: 'Self-Session: Self-Fairness' },
        focusLine: { ar: 'وعيك العاطفي متقدم؛ راقب الفجوة بين عطفك على الآخرين وخطابك مع ذاتك.', en: 'Notice any gap between how warmly you treat others and how you speak to yourself.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت القسوة المزدوج', en: 'Double-Standard Voice' }, text: { ar: '«أعذر غيري لأن ظروفه صعبة، أما أنا فلا عذر لي.»', en: '“Others have tough circumstances; I have no excuse.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت العدل', en: 'Fair Voice' }, text: { ar: '«سأمنح نفسي اليوم ربع العدل الذي أمنحه للناس حين يتعثرون.»', en: '“Today I offer myself at least a quarter of the fairness I give others.”' } },
        ],
        compassQuestion: { ar: 'لو كان أعز صديق مكاني اليوم، ما الجملة التي كنت سأقولها له؟', en: 'If a close friend stood in my shoes today, what sentence would I offer them?' },
      },
      high: {
        title: { ar: 'جلسة مع الذات: حماية القلب الحساس', en: 'Self-Session: Protecting a Sensitive Heart' },
        focusLine: { ar: 'قدرتك على الإحساس والتعاطف عميقة؛ احمِها من استيعاب ضغوط الجميع.', en: 'Deep empathy is a gift; protect it from absorbing everyone else’s tension.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت التحمّل الزائد', en: 'Over-Carrying Voice' }, text: { ar: '«أنا أشعر بتوتر كل من حولي وعليّ إصلاحه.»', en: '“I feel everyone’s stress and must fix it.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت الحدود', en: 'Boundary Voice' }, text: { ar: '«حساسيتي إنسانية جميلة، لكنها لا تكلّفني حمل مشاعر الآخرين نيابةً عنهم.»', en: '“My sensitivity is human and valuable, yet it never assigns me to carry others’ feelings.”' } },
        ],
        compassQuestion: { ar: 'ما الشعور الذي أحمله الآن وليس لي أصلاً؟', en: 'Which tension am I carrying right now that does not belong to me?' },
      },
    },
    attachment: {
      developing: {
        title: { ar: 'جلسة مع الذات: عزة النفس والاطمئنان العلائقي', en: 'Self-Session: Dignity in Connection' },
        focusLine: { ar: 'الأمان العلائقي يبدأ بوضوحك مع نفسك قبل انتظار التطمين الدائم من الخارج.', en: 'Security grows as you honor your dignity instead of chasing endless reassurance.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت الخوف من البعد', en: 'Distance Fear Voice' }, text: { ar: '«إذا تراجع الطرف الآخر قليلاً فهذا يعني أنني غير مرغوب.»', en: '“If they pull back slightly, I must be unwanted.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت عزة النفس', en: 'Dignity Voice' }, text: { ar: '«قيمة حضوري لا تُقاس بالاستجداء؛ من يريدك يفتح باباً واضحاً.»', en: '“My worth is never measured by pleading; genuine care keeps an open, clear door.”' } },
        ],
        compassQuestion: { ar: 'أي دائرة (عتب، رسميات، إغلاق هادئ) تناسب الموقف الذي يشغلني اليوم؟', en: 'Which circle (honest dialogue, polite distance, quiet closure) fits the situation on my mind?' },
      },
      balanced: {
        title: { ar: 'جلسة مع الذات: توقعات واقعية وحدود لطيفة', en: 'Self-Session: Realistic Expectations' },
        focusLine: { ar: 'العلاقات تنضج حين نراجع توقعاتنا دون قطيعة متسرعة أو تبرير مبالغ.', en: 'Bonds mature when we calibrate expectations calmly.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت العتب الزائد', en: 'Over-Explaining Voice' }, text: { ar: '«عليّ أن أشرح موقفي عشر مرات حتى يقتنع الجميع.»', en: '“I must explain ten times until everyone agrees.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت الوضوح', en: 'Clarity Voice' }, text: { ar: '«التوضيح مرة واحدة إنصاف، وتكراره استنزاف.»', en: '“Explaining once is fair; repeating endlessly drains my peace.”' } },
        ],
        compassQuestion: { ar: 'أين أستطيع أن أقول «لا» مهذبة هذا الأسبوع؟', en: 'Where can I offer one polite, calm “no” this week?' },
      },
      high: {
        title: { ar: 'جلسة مع الذات: المساحة الداخلية الآمنة', en: 'Self-Session: Preserving Inner Space' },
        focusLine: { ar: 'احترام خصوصيتك داخل القرب يُعمّق المودة ويحمي الاستقلالية.', en: 'Private breathing room deepens warmth rather than threatening it.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت الذوبان', en: 'Over-Merging Voice' }, text: { ar: '«طلب وقت لنفسي قد يُفهم كأنانية.»', en: '“Asking for space might look selfish.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت الأمان', en: 'Secure Voice' }, text: { ar: '«حتى في أقرب العلاقات تبقى لي زاوية أحترم فيها هدوئي وسلامي.»', en: '“Even in close bonds, keeping a quiet sanctuary protects love and balance.”' } },
        ],
        compassQuestion: { ar: 'ما الحدّ اللطيف الذي يحفظ المودة والاحترام المتبادل؟', en: 'Which gentle boundary strengthens mutual respect right now?' },
      },
    },
    coping: {
      developing: {
        title: { ar: 'جلسة مع الذات: خطوة واحدة لا قفزة', en: 'Self-Session: Steps, Not Leaps' },
        focusLine: { ar: 'الضغط يُرهق التخطيط المثالي؛ ركّز على خمس دقائق عملية فقط.', en: 'Overwhelm breaks big plans; anchor to five practical minutes.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت الإحباط', en: 'Frustration Voice' }, text: { ar: '«تعثرتُ مجدداً؛ أنا لا أتغير أبداً.»', en: '“I slipped again; I never change.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت الاستمرار', en: 'Steady Voice' }, text: { ar: '«الإحباط إشارة تعب لا حكم نهاية؛ سأعود إلى الخيط بأصغر عقدة اليوم.»', en: '“Frustration signals tiredness, not defeat. I return through the smallest knot today.”' } },
        ],
        compassQuestion: { ar: 'ما أصغر مهمة مدتها 5 دقائق أستطيع إنجازها اليوم دون ضغط؟', en: 'What five-minute task can I complete gently today?' },
      },
      balanced: {
        title: { ar: 'جلسة مع الذات: تغيير الأسلوب لا الهدف', en: 'Self-Session: Revise the Method' },
        focusLine: { ar: 'تملك أدوات مواجهة جيدة؛ طوّر المرونة بتعديل الأدوات وقت الضغط.', en: 'When a method stalls, adjust tools instead of quitting.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت العناد', en: 'Rigid Voice' }, text: { ar: '«لا بد أن أنجح بنفس الطريقة المرهقة وإلا فشلت.»', en: '“I must force the same exhausting plan or I failed.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت المرونة', en: 'Flexible Voice' }, text: { ar: '«مراجعة الطريقة ذكاء وتكيّف، وتحمي حلمي من الانطفاء.»', en: '“Adjusting the route is intelligence that protects the goal.”' } },
        ],
        compassQuestion: { ar: 'ما الأسلوب الذي أحتاج لتبسيطه هذا الأسبوع؟', en: 'Which method can I simplify this week?' },
      },
      high: {
        title: { ar: 'جلسة مع الذات: السكينة قبل الحل', en: 'Self-Session: Calm Before Action' },
        focusLine: { ar: 'صلابتك عالية، لكن التوقّف الواعي يمنع تحوّل الصلابة إلى تصلّب.', en: 'High resilience stays healthy when paired with deliberate rest.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت الاستنفار', en: 'Overdrive Voice' }, text: { ar: '«الراحة تأجيل وتراجع.»', en: '“Rest equals falling behind.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت الاتزان', en: 'Balanced Voice' }, text: { ar: '«القوة أن أعرف متى أنحني للعاصفة ثم أواصل بخطى أصفى.»', en: '“Strength knows when to bend so I can continue clearer.”' } },
        ],
        compassQuestion: { ar: 'كيف أكافئ نفسي بيوم صيانة هادئ دون شعور بالذنب؟', en: 'How can I gift myself a guilt-free quiet recovery pause?' },
      },
    },
    values: {
      developing: {
        title: { ar: 'جلسة مع الذات: السعي بلا مقارنة قاسية', en: 'Self-Session: Purpose Without Harshness' },
        focusLine: { ar: 'عدم وضوح القيم حالياً لا يعني الفراغ؛ يعني أنك في مرحلة إعادة ترتيب.', en: 'Unclear values mean recalibration, never emptiness.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت الضياع', en: 'Lost Voice' }, text: { ar: '«لا أعرف ماذا أريد مقارنةً بالآخرين.»', en: '“Everyone seems certain except me.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت البوصلة', en: 'Compass Voice' }, text: { ar: '«لا يُطلب مني رؤية خمس سنوات الآن؛ يكفي أن أحدد اتجاه هذا الأسبوع.»', en: '“I only need this week’s honest direction, not a five-year map.”' } },
        ],
        compassQuestion: { ar: 'ما القيمة الواحدة التي تمنحني سكينة حقيقية حين أتصرف وفقها؟', en: 'Which single value brings quiet peace when I live by it?' },
      },
      balanced: {
        title: { ar: 'جلسة مع الذات: خدمة بدافع القيمة لا الذنب', en: 'Self-Session: Values vs. Guilt' },
        focusLine: { ar: 'أنت تميّز جيداً بين ما تحبه وما يُفرض عليك؛ ثبّت هذه البوصلة.', en: 'Strengthen the line between value-driven care and guilt-driven drain.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت الإرضاء', en: 'Guilt Voice' }, text: { ar: '«إذا لم أُرضِ الجميع فأنا أناني.»', en: '“If I do not please everyone, I am selfish.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت الصدق', en: 'Honest Voice' }, text: { ar: '«العطاء من قيمة يمنح سلاماً؛ والعطاء بدافع الذنب يولّد استنزافاً.»', en: '“Giving from value creates peace; giving from guilt breeds burnout.”' } },
        ],
        compassQuestion: { ar: 'ما الفعل الذي أختاره اليوم بدافع القيمة لا بدافع إرضاء أحد؟', en: 'What action today springs from my true value rather than obligation?' },
      },
      high: {
        title: { ar: 'جلسة مع الذات: سعيٌ يترك مساحة للحياة', en: 'Self-Session: Striving With Living' },
        focusLine: { ar: 'وضوح قيمك قوّة كبيرة؛ احرص على ألا يصبح السعي هروباً من السكينة.', en: 'Clear values fuel drive; keep room for joy and relationships.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت الدوران', en: 'Grind Voice' }, text: { ar: '«كل دقيقة بلا إنجاز محسوبة ضياعاً.»', en: '“Any unscheduled minute is wasted.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت السعة', en: 'Spacious Voice' }, text: { ar: '«أعمل بجد وأترك مساحة للراحة والعلاقات حتى لا أكره طريقي.»', en: '“I work earnestly while keeping room for loved ones and peace.”' } },
        ],
        compassQuestion: { ar: 'أين أضع خط نهاية واضح ليومي حتى أستمتع بما أنجزت؟', en: 'Where do I set a clear finish line today so I can enjoy my life?' },
      },
    },
    childhood: {
      developing: {
        title: { ar: 'جلسة مع الذات: الرأفة بالنسخة القديمة', en: 'Self-Session: Kindness to Your Younger Self' },
        focusLine: { ar: 'لغتنا هنا استرجاعية ولطيفة؛ لا لمحاكمة الماضي بل لفهم احتياجاتك اليوم.', en: 'Retrospective reflection here serves compassion, never blaming the past.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت اللوم القديم', en: 'Old Blame Voice' }, text: { ar: '«كان يجب أن أكون أقوى وأفهم الأمور أبكر.»', en: '“I should have been stronger and figured it out sooner.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت الرحمة', en: 'Compassionate Voice' }, text: { ar: '«لا أحاسب طفلي القديم بذاكرة لم تكن موجودة وقتها؛ فقد فعل ما استطاع.»', en: '“I will not judge my younger self with knowledge it did not yet have.”' } },
        ],
        compassQuestion: { ar: 'ما الجملة الدافئة التي كان يحتاجها ذلك الجزء الصغير مني؟', en: 'Which warm sentence did that younger part of me most need to hear?' },
      },
      balanced: {
        title: { ar: 'جلسة مع الذات: الاحتفاظ بالدفء وتحديث الحدود', en: 'Self-Session: Keeping Warmth, Updating Habits' },
        focusLine: { ar: 'بإمكانك تقدير الخير في جذورك مع تطوير ما يحتاج هدوءاً أكثر الآن.', en: 'Honor supportive roots while gently revising old habits.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت التردد', en: 'Guilt Voice' }, text: { ar: '«تغيير أسلوبي عن بيئتي القديمة يعني ناكراً للجميل.»', en: '“Choosing a calmer way feels disloyal to my roots.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت النضج', en: 'Mature Voice' }, text: { ar: '«التطور يحترم الأصل ويضيف له سعةً واتزاناً.»', en: '“Growth honors my roots while adding steadiness and peace.”' } },
        ],
        compassQuestion: { ar: 'أي قيمة جميلة من أسرتي أحتفظ بها بفخر اليوم؟', en: 'Which healthy value from my roots do I proudly carry forward?' },
      },
      high: {
        title: { ar: 'جلسة مع الذات: تحويل الأمان إلى سند', en: 'Self-Session: Turning Safety Into Support' },
        focusLine: { ar: 'الأمان الذي اختبرته رصيد دافئ يمنحك قدرة على احتواء غيرك بحدود متزنة.', en: 'Felt safety lets you support others without losing balance.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت التوقع الكامل', en: 'Ideal Voice' }, text: { ar: '«لا يليق بي أن أشعر بالتعب أو الضيق.»', en: '“With my background, I should never struggle.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت الإنسانية', en: 'Human Voice' }, text: { ar: '«الضعف البشري فاتورة طبيعية لكوني إنساناً يملك مشاعر.»', en: '“Vulnerability is natural to having a feeling human heart.”' } },
        ],
        compassQuestion: { ar: 'كيف أستخدم طمأنينتي اليوم لاحتواء نفسي والآخرين برفق؟', en: 'How can my inner steadiness gently support both myself and others today?' },
      },
    },
    adolescence: {
      developing: {
        title: { ar: 'جلسة مع الذات: خارج الجدول الوهمي', en: 'Self-Session: Outside the Imaginary Timetable' },
        focusLine: { ar: 'تشكّل الهوية رحلة مرنة؛ لا تحاكم عمرك بمعايير سباق غيرك.', en: 'Identity evolves gradually; skip imaginary age deadlines.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت التأخر', en: 'Behind-Schedule Voice' }, text: { ar: '«تأخرت عن أقراني وفاتني القطار.»', en: '“Everyone is ahead and I missed the train.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت البصمة', en: 'Unique-Path Voice' }, text: { ar: '«لكل إنسان أدواته وتوقيته؛ وصولي في وقته المناسب لي لا متأخراً.»', en: '“Different tools mean different timing; I arrive in my own fitting season.”' } },
        ],
        compassQuestion: { ar: 'ما الجانب الذي أميل للاستكشاف فيه بصدق بعيداً عن إثبات نفسي لأحد؟', en: 'What do I genuinely want to explore without proving anything to anyone?' },
      },
      balanced: {
        title: { ar: 'جلسة مع الذات: انتماء دون ذوبان', en: 'Self-Session: Belonging Without Losing Yourself' },
        focusLine: { ar: 'تستطيع أن تكون قريباً من محيطك مع الحفاظ على صورتك المستقلة.', en: 'Stay connected without surrendering your authentic voice.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت المجاملة', en: 'Fitting-In Voice' }, text: { ar: '«أخشى الاختلاف كي لا أُستبعد.»', en: '“If I stand out, I might be left out.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت الهوية', en: 'Identity Voice' }, text: { ar: '«بصمتي الخاصة هي ما يجعل علاقتي صادقة ومريحة.»', en: '“My authentic voice makes real belonging possible.”' } },
        ],
        compassQuestion: { ar: 'أين أستطيع التعبير عن رأيي بهدوء دون خوف؟', en: 'Where can I voice my view calmly today?' },
      },
      high: {
        title: { ar: 'جلسة مع الذات: هوية ثابتة ومتجددة', en: 'Self-Session: Steady Yet Open Identity' },
        focusLine: { ar: 'وضوح هويتك قوة؛ أبقِ نافذة الفضول مفتوحة للتعلم المستمر.', en: 'Clear identity shines brightest alongside humble curiosity.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت التصلّب', en: 'Fixed Voice' }, text: { ar: '«لقد حددتُ من أنا ولا مجال للتعديل.»', en: '“I already know who I am—no room to shift.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت النمو', en: 'Growth Voice' }, text: { ar: '«الهوية الراسخة تسمح بالتجربة وتتعلم من كل زاوية جديدة.»', en: '“Strong identity welcomes learning from fresh angles.”' } },
        ],
        compassQuestion: { ar: 'ما المعلومة أو الرأي المختلف الذي يستحق الإصغاء له اليوم؟', en: 'Which differing perspective deserves calm listening today?' },
      },
    },
    adulthood: {
      developing: {
        title: { ar: 'جلسة مع الذات: قرار بحجم طاقتك اليوم', en: 'Self-Session: One Right-Sized Choice' },
        focusLine: { ar: 'لا تحتاج لحسم كل المستقبل اليوم؛ قرار واحد واضح يكفي لتخفيف الضباب.', en: 'Skip solving the entire decade; pick one clear step today.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت التردد', en: 'Hesitation Voice' }, text: { ar: '«ماذا لو أخطأتُ في القرار وخسرت كل شيء؟»', en: '“What if I choose wrong and lose everything?”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت الشجاعة', en: 'Courage Voice' }, text: { ar: '«قرار جيد بنسبة 70% يُنفّذ اليوم خير من انتظار ضمان كامل لا يأتي.»', en: '“A solid 70% step today beats waiting forever for guaranteed perfection.”' } },
        ],
        compassQuestion: { ar: 'ما القرار الصغير المؤجّل الذي سيريح عقلي لو حسمته هذا الأسبوع؟', en: 'Which postponed small choice would quiet my mind this week?' },
      },
      balanced: {
        title: { ar: 'جلسة مع الذات: التوقيع الأخير لك', en: 'Self-Session: Owning Your Signature' },
        focusLine: { ar: 'الاستشارة مفيدة، لكن التوقيع الأخير يعود لمن يتحمل تبعات الطريق.', en: 'Consult wisely, yet keep the final signature on your choices.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت إرضاء التوقعات', en: 'External-Vote Voice' }, text: { ar: '«الأسهل أن أختار ما يرضي من حولي.»', en: '“It feels safer to pick what pleases everyone.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت القرار الواعي', en: 'Owned-Choice Voice' }, text: { ar: '«من يختار يختار فاتورته بوعي، ومن يتهرب يدفع فواتير الآخرين.»', en: '“Conscious choice accepts its own honest cost.”' } },
        ],
        compassQuestion: { ar: 'أين أستعيد قراري الهادئ دون عناد أو قطيعة؟', en: 'Where can I calmly reclaim ownership of a decision?' },
      },
      high: {
        title: { ar: 'جلسة مع الذات: شجاعة التعديل والإنهاء', en: 'Self-Session: Courage to Pivot or Close' },
        focusLine: { ar: 'بعض القرارات شجاعتها في إغلاق باب لم يعد يخدم حياتك.', en: 'Sometimes strength lives in closing an unhelpful door gently.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت الخسارة الغارقة', en: 'Sunk-Cost Voice' }, text: { ar: '«بذلتُ وقتاً طويلاً فلا بد أن أستمر مهما استنزفني.»', en: '“I invested too much to stop now.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت الحكمة', en: 'Wise Voice' }, text: { ar: '«مراجعة المسار مرونة ونضج؛ أغلق ما استُنفد لأفتح ما يناسبني.»', en: '“Pivoting is wisdom; closing an exhausted door frees space for what fits.”' } },
        ],
        compassQuestion: { ar: 'ما الباب المفتوح بلا جدوى الذي أستطيع مراجعته بهدوء؟', en: 'Which open loop can I calmly review and simplify?' },
      },
    },
    'trauma-reflection': {
      developing: {
        title: { ar: 'جلسة مع الذات: الاستشفاء قبل الإنتاجية', en: 'Self-Session: Healing Before Speed' },
        focusLine: { ar: 'ردود فعل الضغط حماية طبيعية؛ تدرّج بالهدوء والتأريض أولاً.', en: 'Stress responses reflect protection; start with calm grounding.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت الاستعجال', en: 'Impatience Voice' }, text: { ar: '«تأثرتُ كثيراً؛ أنا ضعيف.»', en: '“This hit me hard—I must be weak.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت الاستشفاء', en: 'Recovery Voice' }, text: { ar: '«الأزمة مرحلة استشفاء لا اختبار كفاءة؛ أسمح لنفسي بالبطء والأمان.»', en: '“Recovery is not a speed test; I allow myself gentleness and safety.”' } },
        ],
        compassQuestion: { ar: 'ما الممارسة البسيطة التي تذكّر جسدي بأن الخطر قد مضى؟', en: 'Which simple practice reminds my body that this moment is safe?' },
      },
      balanced: {
        title: { ar: 'جلسة مع الذات: الفصل بين السطر والكتاب', en: 'Self-Session: One Line, Not the Book' },
        focusLine: { ar: 'أنت تستطيع رؤية أثر التجربة دون أن تمنحها حق تسمية مستقبلك.', en: 'Acknowledge what hurt without letting it title what comes next.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت التعميم', en: 'Overgeneralizing Voice' }, text: { ar: '«ما حدث سيُحدد كل أيامي القادمة.»', en: '“That chapter defines all my days ahead.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت المعنى', en: 'Meaning Voice' }, text: { ar: '«الخبرة الصعبة تكتب سطراً لا الكتاب كله؛ أنا أكتب الفصل التالي.»', en: '“A painful line never writes the entire book; I shape the next page.”' } },
        ],
        compassQuestion: { ar: 'ما الدرس الهادئ الذي خرجتُ به عن حدودي أو احتياجي؟', en: 'What gentle insight about my limits grew out of that season?' },
      },
      high: {
        title: { ar: 'جلسة مع الذات: النمو المتزن بعد العاصفة', en: 'Self-Session: Balanced Meaning After Storms' },
        focusLine: { ar: 'قدرتك على تحويل التجربة لمعنى لا تلغي حقك في الراحة عندما يتجدد التعب.', en: 'Finding meaning never erases your right to rest when waves return.' },
        turns: [
          { speaker: 'inner-critic', label: { ar: 'صوت المثالية', en: 'Ideal Voice' }, text: { ar: '«تجاوزتُ المرحلة لذا لا يجوز أن أتعب منها مجدداً.»', en: '“I moved on, so I should never feel tired about it again.”' } },
          { speaker: 'grounded-self', label: { ar: 'صوت الاتزان', en: 'Balanced Voice' }, text: { ar: '«التعافي موجات؛ أحتفي بما كبر فيّ وأمنح نفسي راحةً متى احتجت.»', en: '“Healing moves in waves; I honor my growth and rest whenever needed.”' } },
        ],
        compassQuestion: { ar: 'كيف أوظّف وعيي اليوم في حماية هدوئي وسلامة من أحب؟', en: 'How can today’s clarity protect calm for myself and those I care about?' },
      },
    },
  };

  return (
    map[chapterId]?.[band] ?? {
      title: { ar: 'جلسة حوار هادئ مع الذات', en: 'A Quiet Self-Dialogue' },
      focusLine: { ar: 'الرحمة تسبق الانضباط دائماً.', en: 'Compassion always precedes lasting discipline.' },
      turns: [
        { speaker: 'inner-critic', label: { ar: 'صوت القسوة', en: 'Harsh Voice' }, text: { ar: '«يجب أن أصل إلى الكمال الآن.»', en: '“I must be flawless right now.”' } },
        { speaker: 'grounded-self', label: { ar: 'صوت الرحمة', en: 'Kind Voice' }, text: { ar: '«أقبل حدودي اليوم وأتحسّن بهدوء وصبر.»', en: '“I accept today’s limits and improve steadily.”' } },
      ],
      compassQuestion: { ar: 'ما الخطوة اللطيفة المناسبة لي اليوم؟', en: 'What gentle step fits me today?' },
    }
  );
}

/**
 * Picks personalized synthesis letter, top strength vs. focus area, and 3
 * self-session questions tailored to the reader's real assessment scores.
 */
export function buildPersonalizedSynthesisLetter(
  scores: Record<string, ChapterScore>,
  titles: Record<string, BilingualText>,
  displayName: string,
  tone: BookTone,
  safetyGateActive: boolean,
): {
  heading: BilingualText;
  letterBody: BilingualText;
  focusQuestions: BilingualText[];
  recommendedPillar: PillarId;
} {
  const scored = Object.values(scores).filter((s) => s.overallScore !== null);
  const sortedAsc = [...scored].sort(
    (a, b) => (a.overallScore ?? 50) - (b.overallScore ?? 50),
  );
  const lowest = sortedAsc[0];
  const highest = sortedAsc[sortedAsc.length - 1];

  const pillarMap: Record<string, PillarId> = {
    personality: 'self-investment',
    'emotional-intelligence': 'self-worth',
    attachment: 'self-worth',
    coping: 'perseverance',
    values: 'striving',
    childhood: 'perseverance',
    adolescence: 'self-investment',
    adulthood: 'decision-courage',
    'trauma-reflection': 'decision-courage',
  };

  const recommendedPillar: PillarId = safetyGateActive
    ? 'perseverance'
    : lowest
      ? (pillarMap[lowest.chapterId] ?? 'perseverance')
      : 'perseverance';

  const toneOpeningAr =
    tone === 'supportive'
      ? `يا ${displayName}، اقرأ هذه السطور بهدوء كما لو كانت استراحةً دافئة بعد طريق طويل.`
      : tone === 'practical'
        ? `يا ${displayName}، هذه خلاصة عملية واضحة تضع بين يديك أولويتك الأولى دون تعقيد.`
        : `يا ${displayName}، هذه رسالة تأملية صادقة تجمع ما أخبرتنا به إجاباتك دون حكم أو استعجال.`;

  const toneOpeningEn =
    tone === 'supportive'
      ? `${displayName}, read these lines slowly—as a calm rest stop after a long stretch.`
      : tone === 'practical'
        ? `${displayName}, here is a clear practical summary showing your first priority without clutter.`
        : `${displayName}, here is a reflective letter gathering what your answers shared without judgment.`;

  if (safetyGateActive) {
    return {
      heading: {
        ar: 'رسالة مختص لك: الأولوية اليوم للأمان والتهدئة',
        en: 'A Personal Note: Safety and Calming Come First Today',
      },
      letterBody: {
        ar: `${toneOpeningAr} أظهرت بعض الإجابات إشارات ضغط مرتفعة؛ لذا لا نطلب منك اليوم خططاً كبرى أو مراجعات مؤلمة. تذكّر أن الأزمة مرحلة استشفاء لا اختبار كفاءة، وأن التدرّج والراحة وطلب المساندة من مختص مرخّص خطوة حكيمة وشجاعة.`,
        en: `${toneOpeningEn} Several responses flagged elevated strain; today asks for neither grand plans nor painful excavation. Recovery is not an exam, and leaning on licensed support is wise and courageous.`,
      },
      focusQuestions: [
        { ar: 'ما الذي يجعل جسدي يشعر بالأمان والراحة خلال الساعات القادمة؟', en: 'What helps my body feel steadier and safer over the next few hours?' },
        { ar: 'من الشخص الموثوق أو المختص الذي أستطيع التحدث معه بهدوء؟', en: 'Which trusted person or professional could I speak with calmly?' },
        { ar: 'أي التزام غير عاجل أستطيع تأجيله هذا الأسبوع دون ذنب؟', en: 'Which non-urgent demand can I postpone this week without guilt?' },
      ],
      recommendedPillar: 'perseverance',
    };
  }

  const lowLabelAr = lowest ? titles[lowest.chapterId]?.ar ?? '' : 'التوازن اليومي';
  const highLabelAr = highest ? titles[highest.chapterId]?.ar ?? '' : 'الوعي الذاتي';
  const lowLabelEn = lowest ? titles[lowest.chapterId]?.en ?? '' : 'daily balance';
  const highLabelEn = highest ? titles[highest.chapterId]?.en ?? '' : 'self-awareness';

  return {
    heading: {
      ar: `رسالة موجهة لحالتك الآن · محور «${PILLAR_META[recommendedPillar].title.ar}»`,
      en: `A Letter Tailored to You · ${PILLAR_META[recommendedPillar].title.en}`,
    },
    letterBody: {
      ar: `${toneOpeningAr} تبرز قوتك بوضوح في «${highLabelAr}» وهذا رصيد حقيقي تستند إليه. أما المساحة التي تطلب منك رعاية أهدأ وأقرب حالياً فهي «${lowLabelAr}». لا تنظر إليها كعيب أو تهمة، بل كإشارة سلوكية تدعوك لتقوية «${PILLAR_META[recommendedPillar].title.ar}» بخطوات يومية صغيرة ومستمرة.`,
      en: `${toneOpeningEn} Your clearest strength stands in “${highLabelEn}”—a real anchor you already own. The area asking for gentler focus right now is “${lowLabelEn}.” Read it never as a flaw, only as a signal inviting steady steps in “${PILLAR_META[recommendedPillar].title.en}.”`,
    },
    focusQuestions: [
      {
        ar: `كيف أستثمر قوتي في «${highLabelAr}» لمساندة «${lowLabelAr}» هذا الأسبوع؟`,
        en: `How can my strength in “${highLabelEn}” gently support “${lowLabelEn}” this week?`,
      },
      {
        ar: 'ما الجملة القاسية التي أكررها على نفسي وأستطيع استبدالها بتوصيف سلوكي هادئ؟',
        en: 'Which harsh verdict can I replace with a calm behavioral observation?',
      },
      {
        ar: 'ما الخطوة الواحدة ذات الخمس دقائق التي تثبت احترامي لالتزامي دون إرهاق؟',
        en: 'Which single five-minute action honors my commitment without exhaustion?',
      },
    ],
    recommendedPillar,
  };
}

/** Compass pillar letters attached gently to each 30-day roadmap phase. */
export const ROADMAP_COMPASS_LETTERS: PillarLetter[][] = [
  [byId('pv-4'), byId('si-3')], // Days 1–30: Calming & Awareness
  [byId('sw-4'), byId('dc-5')], // Days 31–60: Boundaries & Communication
  [byId('st-4'), byId('si-10')], // Days 61–90: Alignment & Meaning
];
