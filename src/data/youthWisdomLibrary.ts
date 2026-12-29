import type { BilingualText } from '../types/platform.ts';

/**
 * Purely ADDITIVE bilingual wisdom, quotes, reflective letters, and practical tips
 * curated from the project owner's submission for the Youth edition (ages 18–25).
 *
 * - Never deletes or replaces any existing quotes, letters, advice, or guides.
 * - Uses strictly bilingual `{ ar, en }` text so the active site language stays pure
 *   (zero Arabic characters inside English output).
 * - Uses calm, gender-neutral phrasing compatible with female / male / unspecified modes.
 * - Paraphrases modern psychological concepts accurately with attribution rather than
 *   claiming verbatim copyrighted quotes.
 */

export type YouthWisdomChapterKey =
  | 'ext-validity'
  | 'personality'
  | 'emotional-intelligence'
  | 'attachment'
  | 'coping'
  | 'values'
  | 'childhood'
  | 'adolescence'
  | 'adulthood'
  | 'trauma-reflection'
  | 'extended_battery'
  | 'standalone_bullying'
  | 'closing_191_200';

export interface YouthChapterWisdomPack {
  chapterKey: YouthWisdomChapterKey;
  quote: BilingualText;
  shortLetter: BilingualText;
  practicalTip: BilingualText;
}

export const YOUTH_CHAPTER_WISDOM: Record<YouthWisdomChapterKey, YouthChapterWisdomPack> = {
  'ext-validity': {
    chapterKey: 'ext-validity',
    quote: {
      ar: 'الصدق مع الذات ليس اعترافاً بهزيمة، بل إزالة للضباب حتى ترى الطريق بوضوح.',
      en: 'Honesty with yourself is not admitting defeat; it is clearing the fog so you can see the road ahead.',
    },
    shortLetter: {
      ar: 'لست هنا لتقدّم نسخة مثالية ترضي ميزاناً وهمياً؛ أنت هنا لتقرأ نفسك كما هي الآن. أي تنبيه اتساق ليس اتهاماً، بل دعوة هادئة للتوقف وسؤال الذات: هل جاءت الإجابة بدافع الحقيقة أم بدافع الحماية؟',
      en: 'You are not here to present a flawless version for an imaginary scale; you are here to read yourself as you truly are today. Any consistency note is never an accusation—just a calm pause to ask whether an answer came from honesty or self-protection.',
    },
    practicalTip: {
      ar: 'اقرأ نتائجك في الفصول التالية بعدسة الفضول لا المحاكمة؛ وإذا ارتفعت المثالية الدفاعية، راجع سؤالَين شعرت فيهما بالحرج قبل الإجابة.',
      en: 'Read the following chapters through curiosity rather than judgment; if defensive perfectionism rises, revisit two items that felt slightly uncomfortable to answer.',
    },
  },
  personality: {
    chapterKey: 'personality',
    quote: {
      ar: 'السمات ليست قفصاً يحدّك، بل خامات أولية يختلف شكل البناء الذي تصنعه منها.',
      en: 'Traits are not a cage that limits you; they are raw materials shaped differently depending on how you build with them.',
    },
    shortLetter: {
      ar: 'قد تكون أكثر هدوءاً أو أكثر اندفاعاً من أقرانك، ولكل أسلوب نقاط قوة وثغرات. الفرق الحقيقي في العشرينات هو أن تعرف متى تفعّل طاقتك ومتى تكبحها بوعي.',
      en: 'Being quieter or more energetic than peers each carries distinct strengths and blind spots. The real edge in your twenties is knowing when to activate your energy and when to pause it intentionally.',
    },
    practicalTip: {
      ar: 'اربط أعلى سمة لديك بمهمة أسبوعية واضحة، وأقل سمة بقاعدة أمان صغيرة (مثل منبّه أو مراجعة خارجية) بدلاً من جلد الذات.',
      en: 'Pair your strongest trait with one clear weekly task, and pair your lower trait with a tiny safety cue (like a reminder or quick check-in) instead of harsh self-criticism.',
    },
  },
  'emotional-intelligence': {
    chapterKey: 'emotional-intelligence',
    quote: {
      ar: 'الشعور حقيقة فورية، أما رد الفعل فاختيار يتعلّمه الوعي.',
      en: 'A feeling is an immediate fact; the response is a choice shaped by awareness.',
    },
    shortLetter: {
      ar: 'لا يُطلب منك أن تطفئ انفعالاتك لتبدو ناضجاً؛ النضج أن تسمّيها بدقة، وتمنحها مساحة لا تتجاوز حجمها الحقيقي، ثم تعود إلى قرارك.',
      en: 'Maturity does not ask you to switch off emotions; it invites you to name them accurately, give them proportionate space, and then return to your choice.',
    },
    practicalTip: {
      ar: 'طبّق قاعدة «التسمية قبل الاستجابة»: اكتب في سطر واحد (انفعال + سبب محتمل + خطوة تالية) قبل إرسال أي رسالة في لحظة غضب أو خيبة.',
      en: 'Practice “name before you respond”: write one line (feeling + likely trigger + next step) before sending any message during anger or disappointment.',
    },
  },
  attachment: {
    chapterKey: 'attachment',
    quote: {
      ar: 'القرب الصحي لا يلغي استقلاليتك، والاستقلال الصحي لا يبني جداراً من الجليد.',
      en: 'Healthy closeness does not erase independence, and healthy independence does not build a wall of ice.',
    },
    shortLetter: {
      ar: 'إذا كنت تخشى الفقد أو تميل للانسحاب، فهذا غالباً محاولة قديمة لحماية قلبك. اليوم يمكنك أن تتعلّم لغة وسط: طلب الطمأنة بوضوح، ومنح المساحة دون هجر.',
      en: 'Fear of loss or pulling away is often an old attempt to keep your heart safe. Today you can learn a middle language: asking clearly for reassurance, and offering space without abandonment.',
    },
    practicalTip: {
      ar: 'استبدل التلميحات والاختبارات الصامتة بطلب مباشر ومحدد: ما الذي تحتاجه الآن، وكم مدة المساحة المطلوبة.',
      en: 'Replace hints and silent tests with one direct, clear request: state what you need right now, or how much breathing room you need.',
    },
  },
  coping: {
    chapterKey: 'coping',
    quote: {
      ar: 'المرونة ليست غياب السقوط، بل سرعة استعادة التوازن بعده.',
      en: 'Resilience is not the absence of falling; it is how steadily you regain balance afterward.',
    },
    shortLetter: {
      ar: 'في سنوات البناء الأولى تتزاحم الضغوط والرفض والانتظار. لجوؤك أحياناً للتشتت أو الراحة لا يعني الفشل؛ المهم أن لا تجعل المخرج المؤقت إقامة دائمة.',
      en: 'Early building years crowd together pressure, rejection, and waiting. Reaching occasionally for distraction or rest is not failure—what matters is not turning a temporary exit into a permanent address.',
    },
    practicalTip: {
      ar: 'قسّم أي أزمة إلى «ما أستطيع تغييره خلال 24 ساعة» و«ما أسلّمه للوقت أو الدعم»، وابدأ بخطوة واحدة قابلة للقياس.',
      en: 'Split any hard moment into “what I can shift in 24 hours” and “what I leave to time or support,” then start with one measurable step.',
    },
  },
  values: {
    chapterKey: 'values',
    quote: {
      ar: 'حين تتصالح قيمك مع جدولك اليومي، يقلّ الإرهاق حتى لو زاد العمل.',
      en: 'When your values align with your daily calendar, exhaustion drops even when effort stays high.',
    },
    shortLetter: {
      ar: 'كثيراً ما يتعب الشباب ليس من الجهد وحده، بل من بذل جهد في اتجاه لا يشبههم. اسأل نفسك: أي قيمة ضحّيت بها هذا الشهر، وهل كان الثمن عادلاً؟',
      en: 'Young adults rarely burn out from effort alone—often it is effort spent in a direction that does not fit who they are. Ask yourself: which value did I trade away this month, and was the price fair?',
    },
    practicalTip: {
      ar: 'اختر قيمة واحدة حاكمة لكل ربع سنة واجعلها معيار القبول أو الرفض للفرص الجديدة.',
      en: 'Pick one guiding value per quarter and use it as your filter when saying yes or no to new commitments.',
    },
  },
  childhood: {
    chapterKey: 'childhood',
    quote: {
      ar: 'فهم الجذور يفسّر البداية، لكنه لا يصادر حقك في إعادة تشكيل الثمار.',
      en: 'Understanding roots explains the beginning, never taking away your right to shape what grows next.',
    },
    shortLetter: {
      ar: 'لا تحتاج إلى محاكمة الماضي لتتحرر منه، ولا إلى إنكاره لتتجاوز أثره. يمكنك اليوم أن تكون الراشد الداعم الذي تمنّيت وجوده في لحظات الارتباك القديمة.',
      en: 'You do not need to put the past on trial to heal, nor deny it to move forward. Today you can become the steady, supportive adult you once wished was nearby.',
    },
    practicalTip: {
      ar: 'افصل بين «تفسير السلوك» و«تبرير الإيذاء»، واستعن بدليل الدعم المختص (ص 198) متى أثارت الذكريات ضيقاً مستمراً.',
      en: 'Separate “explaining behavior” from “excusing harm,” and turn to the Licensed Support Guide (p. 198) whenever memories cause lasting distress.',
    },
  },
  adolescence: {
    chapterKey: 'adolescence',
    quote: {
      ar: 'الهوية الناضجة ليست قناعاً ثابتاً منذ المراهقة، بل بوصلة تتحمل المراجعة.',
      en: 'A mature identity is not a rigid mask frozen in adolescence; it is a compass able to handle revision.',
    },
    shortLetter: {
      ar: 'إعادة النظر في تخصص أو قناعة أو دور لا تعني ضياع السنوات السابقة؛ أحياناً يكون التساؤل أول علامة على النضج الكافي للاختيار الحر.',
      en: 'Re-examining a major, belief, or role does not erase past years; often questioning is the first sign you have grown enough to choose freely.',
    },
    practicalTip: {
      ar: 'ميّز بين «الاستكشاف المنتج» (تجربة محدودة الزمن) و«الاجترار المرهق» (تفكير بلا قرار أو خطوة).',
      en: 'Tell apart “productive exploration” (a time-boxed experiment) from “ruminative looping” (thinking without a step or decision).',
    },
  },
  adulthood: {
    chapterKey: 'adulthood',
    quote: {
      ar: 'المسارات الكبرى لا تُرسم دفعة واحدة؛ تُبنى من تجارب صغيرة متراكمة.',
      en: 'Great paths are rarely drafted all at once; they are built from small, compounding experiments.',
    },
    shortLetter: {
      ar: 'الوضوح الكامل نادراً ما يسبق الحركة. تحرّك بحد أدنى من اليقين، واجمع أدلة واقعية من السوق والتعلّم، ودع المسار يتشكّل بالاحتكاك لا بالخيال وحده.',
      en: 'Total clarity rarely arrives before movement. Start with modest certainty, gather real evidence through learning and action, and let your path sharpen in motion.',
    },
    practicalTip: {
      ar: 'خصّص ساعة أسبوعية لـ«تجربة مسار» (معلومة جديدة، محادثة مهنية، أو مشروع مصغّر) لتقليل فجوة القلق.',
      en: 'Reserve one hour a week for a “path experiment” (a new skill, informational chat, or micro-project) to shrink uncertainty.',
    },
  },
  'trauma-reflection': {
    chapterKey: 'trauma-reflection',
    quote: {
      ar: 'رد فعلك على الصدمة أو الخسارة علامة على إنسانيتك، لا على ضعفك.',
      en: 'Your reaction to shock or loss is proof of your humanity, never a sign of weakness.',
    },
    shortLetter: {
      ar: 'الجسد والذاكرة يحتفظان بإشارات الإنذار طويلاً بعد انتهاء الحدث. لا تقسُ على نفسك لأن الأثر لا يزال حاضراً؛ راقب الإشارة، وطمئن ذاتك، واطلب سنداً مهنياً إذا طال أمدها.',
      en: 'Body and memory keep alarm signals alive long after an event passes. Be gentle if the echo lingers—notice the signal, steady yourself, and reach out for licensed support if it persists.',
    },
    practicalTip: {
      ar: 'احتفظ بـ«بطاقة تهدئة سريعة» (تنفّس منضبط، مرساة حسية، ووسيلة تواصل مع دعم موثوق من ص 198) في متناول اليد.',
      en: 'Keep a quick grounding card close (paced breathing, a sensory anchor, and a trusted support contact from p. 198).',
    },
  },
  extended_battery: {
    chapterKey: 'extended_battery',
    quote: {
      ar: 'التفاصيل الدقيقة هي التي تكشف أين يتسرب جهدك وأين يتراكم أمانك.',
      en: 'Fine details reveal both where energy leaks quietly and where inner safety accumulates.',
    },
    shortLetter: {
      ar: 'هذه المحاور الستة ليست اختباراً إضافياً لإرهاقك، بل عدسة مكبّرة تكمل الصورة التي بدأتها الفصول التسعة.',
      en: 'These six extended axes are not an extra test to wear you out—they are a magnifying lens completing the picture begun in Chapters 1–9.',
    },
    practicalTip: {
      ar: 'لا تحاول تحسين المحاور الستة معاً؛ اختر محورين فقط كأولوية متابعة في سجل الأدلة.',
      en: 'Do not try to overhaul all six axes at once; pick just two priorities to track in your evidence log.',
    },
  },
  standalone_bullying: {
    chapterKey: 'standalone_bullying',
    quote: {
      ar: 'الإيذاء المتكرر مسؤولية مَن يمارسه، لا وصمة على مَن يتعرض له.',
      en: 'Repeated harm is the responsibility of the one who causes it, never a stain on the one targeted.',
    },
    shortLetter: {
      ar: 'إذا كنت تواجه إساءة في الجامعة أو العمل أو الفضاء الرقمي، فحقك الأول هو الأمان والوضوح. التوثيق الهادئ وطلب الدعم ليسا مبالغة، بل خطوة حماية مشروعة.',
      en: 'If you face bullying at university, work, or online, safety and clarity come first. Calm documentation and asking for support are not overreacting—they are legitimate protection.',
    },
    practicalTip: {
      ar: 'وثّق الوقائع بالتاريخ والسياق دون الدخول في سجالات استنزافية، وتواصل مع جهة مختصة أو مرجعية موثوقة.',
      en: 'Record incidents with dates and context without entering draining arguments, and connect with a trusted channel or specialist.',
    },
  },
  closing_191_200: {
    chapterKey: 'closing_191_200',
    quote: {
      ar: 'الوعي بلا ممارسة معرفة مؤجلة؛ والممارسة بلا وعي تكرار أعمى.',
      en: 'Awareness without practice is postponed knowledge; practice without awareness is blind repetition.',
    },
    shortLetter: {
      ar: 'أنت لست نتيجة رقم واحد في هذا الكتاب. خذ منه ما ينير خطوتك القادمة، واترك الباقي للمراجعة بعد 90 يوماً.',
      en: 'You are never defined by a single number in this book. Take what lights your next step and leave the rest for your 90-day check-in.',
    },
    practicalTip: {
      ar: 'اكتب رسالتك للمستقبل بثلاثة التزامات واقعية فقط، وحدّد موعداً ثابتاً في التقويم لإعادة قراءتها.',
      en: 'Write your future-self letter with just three realistic commitments, and schedule a fixed calendar date to reread it.',
    },
  },
};

export type YouthWisdomCategory =
  | 'psychologist'
  | 'principle'
  | 'philosopher'
  | 'arabic_proverb'
  | 'world_proverb';

export interface YouthWisdomEntry {
  id: string;
  category: YouthWisdomCategory;
  attribution: BilingualText;
  text: BilingualText;
  chapterKeys: YouthWisdomChapterKey[];
  /** Emphasize this entry when a chapter score is developing (< 50) vs strong (>= 67). */
  focus: 'growth' | 'strength' | 'balanced';
}

/**
 * Curated 64-item bilingual bank (15 psychologists + 12 principles + 13 philosophers
 * + 12 Arabic proverbs + 12 world proverbs), tagged to chapters for dynamic personalization.
 */
export const YOUTH_WISDOM_BANK: YouthWisdomEntry[] = [
  // ---- 1. Psychologists (15) ----
  {
    id: 'psy-jung',
    category: 'psychologist',
    attribution: { ar: 'كارل يونغ (Carl Jung)', en: 'Carl Jung' },
    text: {
      ar: 'ما ترفض مواجهته في داخلك لا يختفي، بل يظل يوجّه قراراتك من خلف الستار حتى تسمّيه وتفهمه.',
      en: 'What you avoid facing within does not vanish; it guides decisions from behind the scenes until named and understood.',
    },
    chapterKeys: ['ext-validity', 'trauma-reflection', 'childhood'],
    focus: 'growth',
  },
  {
    id: 'psy-frankl',
    category: 'psychologist',
    attribution: { ar: 'فيكتور فرانكل (Viktor Frankl)', en: 'Viktor Frankl' },
    text: {
      ar: 'عندما تعجز عن تغيير ظرف قاسٍ، يظل بيدك إعادة تشكيل موقفك منه وصناعة معنى داخلي.',
      en: 'When a hard circumstance cannot be changed, you still hold the space to choose your stance and build inner meaning.',
    },
    chapterKeys: ['values', 'coping', 'trauma-reflection'],
    focus: 'growth',
  },
  {
    id: 'psy-rogers',
    category: 'psychologist',
    attribution: { ar: 'كارل روجرز (Carl Rogers)', en: 'Carl Rogers' },
    text: {
      ar: 'المفارقة العجيبة في النمو النفسي هي أن تقبّل الذات كما هي يفتح الباب فعلياً للقدرة على التغيير.',
      en: 'The quiet paradox of growth is that accepting yourself as you are is what unlocks genuine change.',
    },
    chapterKeys: ['ext-validity', 'personality', 'childhood'],
    focus: 'balanced',
  },
  {
    id: 'psy-adler',
    category: 'psychologist',
    attribution: { ar: 'ألفريد أدلر (Alfred Adler)', en: 'Alfred Adler' },
    text: {
      ar: 'القلق بشأن «ماذا يظنّ الآخرون» يخفّ حين تركز على مهمتك الخاصة لا على إثبات قيمتك للجميع.',
      en: 'Worry over what others think softens once you focus on your own task rather than proving worth to everyone.',
    },
    chapterKeys: ['adolescence', 'attachment', 'values'],
    focus: 'growth',
  },
  {
    id: 'psy-maslow',
    category: 'psychologist',
    attribution: { ar: 'أبراهام ماسلو (Abraham Maslow)', en: 'Abraham Maslow' },
    text: {
      ar: 'من ينظر إلى المشكلة بأداة واحدة فقط يميل لرؤية كل تحدٍّ على أنه يشبه تلك الأداة.',
      en: 'Relying on only one tool makes every new challenge look like the same old problem.',
    },
    chapterKeys: ['coping', 'adulthood', 'extended_battery'],
    focus: 'balanced',
  },
  {
    id: 'psy-freud',
    category: 'psychologist',
    attribution: { ar: 'سيغموند فرويد (Sigmund Freud)', en: 'Sigmund Freud' },
    text: {
      ar: 'المشاعر التي تُكبَت دون تعبير لا تموت، بل تعود لاحقاً في صورة ردود فعل مبالغ فيها أو قلق غامض.',
      en: 'Unexpressed feelings rarely disappear; they tend to resurface later as sharper reactions or lingering unease.',
    },
    chapterKeys: ['emotional-intelligence', 'trauma-reflection'],
    focus: 'growth',
  },
  {
    id: 'psy-erikson',
    category: 'psychologist',
    attribution: { ar: 'إريك إريكسون (Erik Erikson)', en: 'Erik Erikson' },
    text: {
      ar: 'تشكيل الهوية ليس حدثاً يُغلق في المراهقة، بل حوار مستمر بين ما تعرفه عن ذاتك وما يتوقعه العالم.',
      en: 'Identity formation does not close in adolescence; it is an ongoing dialogue between who you are and the world around you.',
    },
    chapterKeys: ['adolescence', 'adulthood'],
    focus: 'balanced',
  },
  {
    id: 'psy-ellis',
    category: 'psychologist',
    attribution: { ar: 'ألبرت إليس (Albert Ellis)', en: 'Albert Ellis' },
    text: {
      ar: 'ليس الحدث وحده هو ما يربكنا نفسياً، بل القصة أو الفكرة التي نرويها لأنفسنا حول ذلك الحدث.',
      en: 'Events alone rarely overwhelm us; it is often the story we tell ourselves about them that amplifies distress.',
    },
    chapterKeys: ['coping', 'emotional-intelligence', 'trauma-reflection'],
    focus: 'growth',
  },
  {
    id: 'psy-beck',
    category: 'psychologist',
    attribution: { ar: 'آرون بيك (Aaron Beck)', en: 'Aaron Beck' },
    text: {
      ar: 'المزاج المتعب يضخّم العيوب ويصغّر الإنجازات؛ اختبار الأفكار بالأدلة يعيد التوازن للرؤية.',
      en: 'A tired mood magnifies flaws and shrinks wins; testing thoughts against real evidence restores perspective.',
    },
    chapterKeys: ['ext-validity', 'coping', 'personality'],
    focus: 'growth',
  },
  {
    id: 'psy-bandura',
    category: 'psychologist',
    attribution: { ar: 'ألبرت باندورا (Albert Bandura)', en: 'Albert Bandura' },
    text: {
      ar: 'ثقتك بقدرتك على تجاوز عقبة واحدة صغيرة تبني القاعدة التي تتسلق بها تحديات أكبر.',
      en: 'Confidence built by clearing one small obstacle forms the footing for tackling larger challenges.',
    },
    chapterKeys: ['adulthood', 'extended_battery', 'closing_191_200'],
    focus: 'strength',
  },
  {
    id: 'psy-kubler',
    category: 'psychologist',
    attribution: { ar: 'إليزابيث كوبلر-روس (Elisabeth Kübler-Ross)', en: 'Elisabeth Kübler-Ross' },
    text: {
      ar: 'الفقد لا يُعالَج بخط مستقيم؛ الحزن يتنقل بين الرفض والغضب والقبول قبل أن يستقر.',
      en: 'Loss never follows a straight line; grief moves in waves before finding quieter ground.',
    },
    chapterKeys: ['trauma-reflection', 'coping'],
    focus: 'growth',
  },
  {
    id: 'psy-gross',
    category: 'psychologist',
    attribution: { ar: 'جيمس غروس (James Gross)', en: 'James Gross' },
    text: {
      ar: 'إعادة تفسير الموقف الضاغط بزاوية أهدأ أكثر فاعلية على المدى الطويل من مجرد كتم المشاعر.',
      en: 'Reappraising a stressful moment from a calmer angle works better long-term than suppressing feelings.',
    },
    chapterKeys: ['trauma-reflection', 'emotional-intelligence'],
    focus: 'growth',
  },
  {
    id: 'psy-dweck',
    category: 'psychologist',
    attribution: { ar: 'كارول دويك (Carol Dweck)', en: 'Carol Dweck' },
    text: {
      ar: 'النظر إلى المهارة كقدرة قابلة للتطوير يحوّل الفشل من حكم نهائي إلى معلومة للتعلّم.',
      en: 'Viewing ability as trainable turns setbacks from permanent verdicts into useful learning data.',
    },
    chapterKeys: ['adulthood', 'personality', 'closing_191_200'],
    focus: 'strength',
  },
  {
    id: 'psy-kahneman',
    category: 'psychologist',
    attribution: { ar: 'دانييل كانيمان (Daniel Kahneman)', en: 'Daniel Kahneman' },
    text: {
      ar: 'العقل يثق سريعاً بأول انطباع يصل إليه، حتى حين تكون المعطيات ناقصة أو منحازة.',
      en: 'The mind trusts its very first impression too quickly, even when key facts are missing.',
    },
    chapterKeys: ['ext-validity', 'extended_battery'],
    focus: 'balanced',
  },
  {
    id: 'psy-bowlby',
    category: 'psychologist',
    attribution: { ar: 'جون بولبي (John Bowlby)', en: 'John Bowlby' },
    text: {
      ar: 'وجود قاعدة آمنة واحدة يمنح الإنسان الجرأة على استكشاف العالم وتحمّل مخاطر التعلّم.',
      en: 'Having even one secure base gives a person courage to explore the world and risk growth.',
    },
    chapterKeys: ['attachment', 'childhood'],
    focus: 'strength',
  },

  // ---- 2. Core Psychological Principles (12) ----
  {
    id: 'pr-affect-labeling',
    category: 'principle',
    attribution: { ar: 'قاعدة تسمية الانفعال (Affect Labeling)', en: 'Affect Labeling' },
    text: {
      ar: 'وضع كلمة دقيقة للشعور (مثل «مُربَك» أو «مُرهَق» بدلاً من «سيّئ») يخفّف حدّة الاستجابة العاطفية.',
      en: 'Giving a feeling a precise word (like “drained” or “uncertain” instead of “bad”) eases its emotional intensity.',
    },
    chapterKeys: ['emotional-intelligence', 'trauma-reflection'],
    focus: 'growth',
  },
  {
    id: 'pr-social-desirability',
    category: 'principle',
    attribution: { ar: 'تحيّز المرغوبية الاجتماعية', en: 'Social Desirability Bias' },
    text: {
      ar: 'الميل لتقديم إجابات تبدو مثالية أمام الآخرين يشوّه دقة أي قراءة ذاتية.',
      en: 'Leaning toward idealized answers quietly distorts the accuracy of any self-reflection tool.',
    },
    chapterKeys: ['ext-validity'],
    focus: 'balanced',
  },
  {
    id: 'pr-dissonance',
    category: 'principle',
    attribution: { ar: 'التنافر المعرفي (Festinger)', en: 'Cognitive Dissonance (Festinger)' },
    text: {
      ar: 'عدم الارتياح النفسي يظهر حين تتعارض الأفعال اليومية مع القيم المعلَنة.',
      en: 'Inner friction grows whenever daily habits drift away from stated core values.',
    },
    chapterKeys: ['values', 'adolescence'],
    focus: 'growth',
  },
  {
    id: 'pr-reciprocity',
    category: 'principle',
    attribution: { ar: 'قاعدة الإشارات المتبادلة', en: 'Reciprocity Principle' },
    text: {
      ar: 'تميل العلاقات الصحية للتوازن بين الأخذ والعطاء؛ أما الاختلال المستمر فيولّد الاستنزاف.',
      en: 'Healthy ties balance giving and receiving; persistent one-sidedness slowly drains both sides.',
    },
    chapterKeys: ['attachment', 'standalone_bullying'],
    focus: 'growth',
  },
  {
    id: 'pr-johari',
    category: 'principle',
    attribution: { ar: 'نافذة جوهاري (Johari Window)', en: 'Johari Window' },
    text: {
      ar: 'تتسع معرفتك بنفسك كلما شاركت ما تشعر به مع شخص آمن واستمعت لملاحظاته الموضوعية.',
      en: 'Self-knowledge widens when you share honestly with a safe person and hear calm, grounded feedback.',
    },
    chapterKeys: ['ext-validity', 'attachment', 'personality'],
    focus: 'strength',
  },
  {
    id: 'pr-allostatic',
    category: 'principle',
    attribution: { ar: 'الحِمل التراكمي للضغط (Allostatic Load)', en: 'Allostatic Load' },
    text: {
      ar: 'الضغط المزمن الخفيف قد يكون أشد إنهاكاً من أزمة واحدة كبرى عابرة.',
      en: 'Quiet, ongoing stress can wear you down faster than one dramatic passing crisis.',
    },
    chapterKeys: ['coping', 'extended_battery', 'trauma-reflection'],
    focus: 'growth',
  },
  {
    id: 'pr-reframing',
    category: 'principle',
    attribution: { ar: 'إعادة البناء المعرفي', en: 'Cognitive Reframing' },
    text: {
      ar: 'تغيير السؤال من «لماذا حدث هذا لي؟» إلى «ما الخيار الأفضل المتاح أمامي الآن؟».',
      en: 'Shift the question from “Why did this happen?” to “What is my best realistic step right now?”',
    },
    chapterKeys: ['coping', 'adulthood', 'trauma-reflection'],
    focus: 'growth',
  },
  {
    id: 'pr-flexibility',
    category: 'principle',
    attribution: { ar: 'مرونة التكيّف (Coping Flexibility)', en: 'Coping Flexibility' },
    text: {
      ar: 'لا توجد طريقة مواجهة واحدة تصلح لكل الأزمات؛ الذكاء النفسي هو معرفة متى تواجه ومتى تتريّث.',
      en: 'No single coping style fits every storm; wisdom knows when to act and when to pause.',
    },
    chapterKeys: ['coping', 'extended_battery'],
    focus: 'balanced',
  },
  {
    id: 'pr-intentions',
    category: 'principle',
    attribution: { ar: 'النية التنفيذية (Gollwitzer)', en: 'Implementation Intentions (Gollwitzer)' },
    text: {
      ar: 'ربط الهدف بـ«متى وأين» محدَّدَين يضاعف فرص تحويل النية إلى عادة.',
      en: 'Anchoring a goal to a specific “when and where” multiplies the odds it becomes a habit.',
    },
    chapterKeys: ['adulthood', 'closing_191_200'],
    focus: 'strength',
  },
  {
    id: 'pr-spotlight',
    category: 'principle',
    attribution: { ar: 'تأثير الأضواء الكاشفة (Spotlight Effect)', en: 'Spotlight Effect' },
    text: {
      ar: 'نبالغ عادةً في اعتقاد أن الآخرين يلاحظون أخطاءنا وتفاصيلنا المحرجة.',
      en: 'We routinely overestimate how closely other people notice our small mistakes.',
    },
    chapterKeys: ['adolescence', 'attachment', 'ext-validity'],
    focus: 'growth',
  },
  {
    id: 'pr-earned-security',
    category: 'principle',
    attribution: { ar: 'الأمان المكتسب (Earned Security)', en: 'Earned Security' },
    text: {
      ar: 'حتى لو لم تتوفر بيئة آمنة في الطفولة، يمكن بناء نمط تعلق أكثر أماناً عبر الوعي والعلاقات الصحية.',
      en: 'Even without an ideal early base, steadier attachment security can be earned through awareness and safe relationships.',
    },
    chapterKeys: ['childhood', 'attachment'],
    focus: 'strength',
  },
  {
    id: 'pr-behavior-identity',
    category: 'principle',
    attribution: { ar: 'الفصل بين السلوك والهوية', en: 'Behavior vs. Identity' },
    text: {
      ar: 'قول «أخطأت في هذا الموقف» يفتح باب التعديل، بينما قول «أنا فاشل» يغلقه تماماً.',
      en: 'Saying “I made a mistake here” opens room to improve; labeling yourself a failure shuts the door.',
    },
    chapterKeys: ['personality', 'standalone_bullying', 'coping'],
    focus: 'growth',
  },

  // ---- 3. Philosophers, Scientists & Thinkers (13) ----
  {
    id: 'ph-ibnsina',
    category: 'philosopher',
    attribution: { ar: 'ابن سينا', en: 'Ibn Sina (Avicenna)' },
    text: {
      ar: 'الوهم نصف الداء، والاطمئنان نصف الدواء، والصبر أول خطوات الشفاء.',
      en: 'Overworry feeds distress, calm steadiness begins recovery, and patience is the first step forward.',
    },
    chapterKeys: ['coping', 'trauma-reflection'],
    focus: 'growth',
  },
  {
    id: 'ph-ghazali',
    category: 'philosopher',
    attribution: { ar: 'أبو حامد الغزالي', en: 'Al-Ghazali' },
    text: {
      ar: 'النفس إن لم تشغلها بالحق والخير شغلتك بالوهم والانشغال بما لا ينفع.',
      en: 'An unoccupied mind fills quickly with distraction and illusion; purpose anchors focus.',
    },
    chapterKeys: ['values', 'adulthood'],
    focus: 'balanced',
  },
  {
    id: 'ph-aristotle',
    category: 'philosopher',
    attribution: { ar: 'أرسطو (Aristotle)', en: 'Aristotle' },
    text: {
      ar: 'نحن ما نفعله باستمرار؛ لذا فإن الإتقان ليس عملاً عابراً بل عادة تُبنى بالتكرار.',
      en: 'We are shaped by what we repeatedly do; steadiness is a habit built over time.',
    },
    chapterKeys: ['personality', 'closing_191_200'],
    focus: 'strength',
  },
  {
    id: 'ph-socrates',
    category: 'philosopher',
    attribution: { ar: 'سقراط (Socrates)', en: 'Socrates' },
    text: {
      ar: 'الحياة التي لا تخضع للمراجعة والتأمّل تفقد جزءاً كبيراً من معناها الحقيقي.',
      en: 'A life left unexamined misses much of its clarity and meaning.',
    },
    chapterKeys: ['ext-validity', 'values', 'closing_191_200'],
    focus: 'balanced',
  },
  {
    id: 'ph-aurelius',
    category: 'philosopher',
    attribution: { ar: 'ماركوس أوريليوس (Marcus Aurelius)', en: 'Marcus Aurelius' },
    text: {
      ar: 'ليس ما يخرج عن سيطرتك هو ما يؤلمك حقاً، بل الطريقة التي تختار أن تحكم بها عليه.',
      en: 'Outside events rarely hurt on their own; our judgment of them shapes the weight we carry.',
    },
    chapterKeys: ['emotional-intelligence', 'coping'],
    focus: 'growth',
  },
  {
    id: 'ph-seneca',
    category: 'philosopher',
    attribution: { ar: 'سينيكا (Seneca)', en: 'Seneca' },
    text: {
      ar: 'كثيراً ما نتألم من خيالاتنا وتوقعاتنا المظلمة أكثر بكثير مما نتألم من الواقع نفسه.',
      en: 'We often suffer more inside our worst-case imagination than inside reality itself.',
    },
    chapterKeys: ['coping', 'adolescence'],
    focus: 'growth',
  },
  {
    id: 'ph-einstein',
    category: 'philosopher',
    attribution: { ar: 'ألبيرت أينشتاين (Albert Einstein)', en: 'Albert Einstein' },
    text: {
      ar: 'لا يمكن حل مشكلة بنفس مستوى التفكير الذي تسبّب في ظهورها أصلاً.',
      en: 'Problems rarely resolve at the exact same level of thinking that created them.',
    },
    chapterKeys: ['adulthood', 'extended_battery'],
    focus: 'strength',
  },
  {
    id: 'ph-bacon',
    category: 'philosopher',
    attribution: { ar: 'فرانسيس بيكون (Francis Bacon)', en: 'Francis Bacon' },
    text: {
      ar: 'المعرفة الدقيقة تمنح الإنسان قوة، لأنها تحرّره من التكرار الأعمى.',
      en: 'Accurate knowledge brings practical strength because it frees you from blind repetition.',
    },
    chapterKeys: ['ext-validity', 'closing_191_200'],
    focus: 'balanced',
  },
  {
    id: 'ph-ibnkhaldun',
    category: 'philosopher',
    attribution: { ar: 'ابن خلدون', en: 'Ibn Khaldun' },
    text: {
      ar: 'الإنسان ابن عوائده ومألوفه لا ابن طبيعته ومزاجه فحسب؛ فالبيئة تشكّل كثيراً من أنماطنا.',
      en: 'We are shaped as much by environment and repeated custom as by temperament alone.',
    },
    chapterKeys: ['childhood', 'personality', 'values'],
    focus: 'balanced',
  },
  {
    id: 'ph-rumi',
    category: 'philosopher',
    attribution: { ar: 'جلال الدين الرومي', en: 'Rumi' },
    text: {
      ar: 'ما تبحث عنه في الخارج غالباً يبدأ بالاستماع لما يدور في داخلك بهدوء.',
      en: 'What you seek outside often starts by listening quietly to what moves within.',
    },
    chapterKeys: ['emotional-intelligence', 'values'],
    focus: 'strength',
  },
  {
    id: 'ph-newton',
    category: 'philosopher',
    attribution: { ar: 'إسحاق نيوتن (Isaac Newton)', en: 'Isaac Newton' },
    text: {
      ar: 'ما نراه من إنجاز متقدم لا يقوم من فراغ، بل يرتكز على تجارب وتراكمات سابقة.',
      en: 'Meaningful progress never starts from thin air; it builds on accumulated steps and mentors.',
    },
    chapterKeys: ['adulthood', 'childhood'],
    focus: 'strength',
  },
  {
    id: 'ph-kierkegaard',
    category: 'philosopher',
    attribution: { ar: 'سيرين كيركيجارد (Søren Kierkegaard)', en: 'Soren Kierkegaard' },
    text: {
      ar: 'الحياة تُفهم عند النظر إلى الوراء، لكنها تُعاش دائماً عبر خطوات إلى الأمام.',
      en: 'Life makes clearest sense looking backward, yet must always be lived moving forward.',
    },
    chapterKeys: ['adolescence', 'closing_191_200'],
    focus: 'balanced',
  },
  {
    id: 'ph-mandela',
    category: 'philosopher',
    attribution: { ar: 'نيلسون مانديلا (Nelson Mandela)', en: 'Nelson Mandela' },
    text: {
      ar: 'الشجاعة ليست غياب الخوف، بل اتخاذ القرار الصحيح رغم وجوده.',
      en: 'Courage is not the absence of fear, but choosing the right step even while fear sits beside you.',
    },
    chapterKeys: ['standalone_bullying', 'adulthood', 'coping'],
    focus: 'strength',
  },

  // ---- 4. Arabic & Popular Proverbs (12) ----
  {
    id: 'ap-1',
    category: 'arabic_proverb',
    attribution: { ar: 'حكمة عربية', en: 'Arabic Proverb' },
    text: { ar: 'من عرف نفسه عرف قدره.', en: 'Knowing yourself clarifies your true measure.' },
    chapterKeys: ['ext-validity', 'personality'],
    focus: 'balanced',
  },
  {
    id: 'ap-2',
    category: 'arabic_proverb',
    attribution: { ar: 'مثل عربي', en: 'Arabic Proverb' },
    text: { ar: 'خير الأمور أوسطها.', en: 'The best path sits in thoughtful balance.' },
    chapterKeys: ['extended_battery', 'attachment'],
    focus: 'balanced',
  },
  {
    id: 'ap-3',
    category: 'arabic_proverb',
    attribution: { ar: 'حكمة مأثورة', en: 'Classic Saying' },
    text: { ar: 'قليل دائم خير من كثير منقطع.', en: 'Small and steady outlasts intense and brief.' },
    chapterKeys: ['closing_191_200', 'adulthood'],
    focus: 'strength',
  },
  {
    id: 'ap-4',
    category: 'arabic_proverb',
    attribution: { ar: 'مثل عربي', en: 'Arabic Proverb' },
    text: { ar: 'العتاب صابون القلوب — المصارحة الهادئة تُنقّي العلاقات.', en: 'Calm honesty washes away unspoken friction between people.' },
    chapterKeys: ['attachment', 'emotional-intelligence'],
    focus: 'growth',
  },
  {
    id: 'ap-5',
    category: 'arabic_proverb',
    attribution: { ar: 'مثل عربي', en: 'Arabic Proverb' },
    text: { ar: 'الوقاية خير من قنطار علاج.', en: 'Early care prevents heavier repair later.' },
    chapterKeys: ['trauma-reflection', 'standalone_bullying'],
    focus: 'balanced',
  },
  {
    id: 'ap-6',
    category: 'arabic_proverb',
    attribution: { ar: 'مثل شعبي', en: 'Popular Saying' },
    text: { ar: 'اللي فات مات، والعين على الجاي.', en: 'What has passed is gone; keep your gaze on what you build next.' },
    chapterKeys: ['childhood', 'closing_191_200'],
    focus: 'strength',
  },
  {
    id: 'ap-7',
    category: 'arabic_proverb',
    attribution: { ar: 'مثل عربي', en: 'Arabic Proverb' },
    text: { ar: 'ربّ ضارة نافعة.', en: 'Sometimes an unexpected setback quietly redirects you toward growth.' },
    chapterKeys: ['coping', 'adolescence'],
    focus: 'growth',
  },
  {
    id: 'ap-8',
    category: 'arabic_proverb',
    attribution: { ar: 'مثل عربي', en: 'Arabic Proverb' },
    text: { ar: 'ما كل ما يُتمنى يُدرَك — قبول الحدود بواقعية دون يأس.', en: 'Not every wish arrives on demand—accept limits realistically without losing hope.' },
    chapterKeys: ['values', 'coping'],
    focus: 'balanced',
  },
  {
    id: 'ap-9',
    category: 'arabic_proverb',
    attribution: { ar: 'مثل عربي', en: 'Arabic Proverb' },
    text: { ar: 'الصبر مفتاح الفرج.', en: 'Patience is the quiet key that opens delayed doors.' },
    chapterKeys: ['coping', 'adulthood'],
    focus: 'growth',
  },
  {
    id: 'ap-10',
    category: 'arabic_proverb',
    attribution: { ar: 'مثل عربي', en: 'Arabic Proverb' },
    text: { ar: 'الصاحب ساحب — أثر البيئة الاجتماعية في العادات والقرارات.', en: 'The company you keep steadily shapes daily habits and choices.' },
    chapterKeys: ['adolescence', 'standalone_bullying', 'attachment'],
    focus: 'balanced',
  },
  {
    id: 'ap-11',
    category: 'arabic_proverb',
    attribution: { ar: 'مثل عربي', en: 'Arabic Proverb' },
    text: { ar: 'العجلة من الندامة والتأنّي من السلامة.', en: 'Rushing breeds regret; pausing brings steadier safety.' },
    chapterKeys: ['emotional-intelligence', 'extended_battery'],
    focus: 'growth',
  },
  {
    id: 'ap-12',
    category: 'arabic_proverb',
    attribution: { ar: 'مثل عربي', en: 'Arabic Proverb' },
    text: { ar: 'لكل مقام مقال.', en: 'Every context invites its own thoughtful tone and response.' },
    chapterKeys: ['personality', 'emotional-intelligence'],
    focus: 'strength',
  },

  // ---- 5. World Proverbs (12) ----
  {
    id: 'wp-1',
    category: 'world_proverb',
    attribution: { ar: 'مثل ياباني', en: 'Japanese Proverb' },
    text: { ar: 'اسقط سبع مرات، وانهض في الثامنة.', en: 'Fall seven times, stand up eight.' },
    chapterKeys: ['coping', 'adulthood'],
    focus: 'growth',
  },
  {
    id: 'wp-2',
    category: 'world_proverb',
    attribution: { ar: 'مثل إنجليزي', en: 'English Proverb' },
    text: { ar: 'المياه الهادئة غالباً تخفي عمقاً كبيراً.', en: 'Still waters run deep.' },
    chapterKeys: ['personality', 'emotional-intelligence'],
    focus: 'strength',
  },
  {
    id: 'wp-3',
    category: 'world_proverb',
    attribution: { ar: 'حكمة عالمية', en: 'World Proverb' },
    text: { ar: 'الأفعال أبلغ في دلالتها من الوعود والكلام.', en: 'Actions speak louder than words.' },
    chapterKeys: ['values', 'ext-validity', 'closing_191_200'],
    focus: 'balanced',
  },
  {
    id: 'wp-4',
    category: 'world_proverb',
    attribution: { ar: 'حكمة معاصرة', en: 'Modern Saying' },
    text: { ar: 'لا تستنزف نفسك بالكامل لإرضاء الآخرين على حساب أمانك.', en: 'Do not burn yourself out trying to keep others warm.' },
    chapterKeys: ['attachment', 'standalone_bullying', 'values'],
    focus: 'growth',
  },
  {
    id: 'wp-5',
    category: 'world_proverb',
    attribution: { ar: 'مثل عالمي', en: 'World Proverb' },
    text: { ar: 'الخطوة الثابتة والهادئة تفوز في السباق الطويل.', en: 'Slow and steady wins the race.' },
    chapterKeys: ['adulthood', 'closing_191_200'],
    focus: 'strength',
  },
  {
    id: 'wp-6',
    category: 'world_proverb',
    attribution: { ar: 'مثل بحري عالمي', en: 'World Proverb' },
    text: { ar: 'البحر الهادئ وحده لا يصنع بحّاراً ماهراً.', en: 'A smooth sea never made a skilled sailor.' },
    chapterKeys: ['coping', 'adolescence'],
    focus: 'strength',
  },
  {
    id: 'wp-7',
    category: 'world_proverb',
    attribution: { ar: 'حكمة معاصرة', en: 'Modern Saying' },
    text: { ar: 'التمرين المتكرر يصنع التقدم (أكثر واقعية من طلب الكمال).', en: 'Practice makes progress.' },
    chapterKeys: ['ext-validity', 'personality', 'adulthood'],
    focus: 'balanced',
  },
  {
    id: 'wp-8',
    category: 'world_proverb',
    attribution: { ar: 'حكمة عالمية', en: 'World Saying' },
    text: { ar: 'ليست كل عاصفة تأتي للهدم، فبعضها يزيل ما لم يعد يناسبك.', en: 'Not all storms come to disrupt your life; some come to clear your path.' },
    chapterKeys: ['trauma-reflection', 'adolescence'],
    focus: 'growth',
  },
  {
    id: 'wp-9',
    category: 'world_proverb',
    attribution: { ar: 'حكمة عالمية', en: 'World Proverb' },
    text: { ar: 'للزمن دور في ترميم ما يعجز العقل عن حسمه في يوم واحد.', en: 'Time heals what reason cannot at once.' },
    chapterKeys: ['trauma-reflection', 'childhood'],
    focus: 'growth',
  },
  {
    id: 'wp-10',
    category: 'world_proverb',
    attribution: { ar: 'حكمة معاصرة', en: 'Modern Saying' },
    text: { ar: 'لا يمكنك الاستمرار في العطاء بينما طاقتك الداخلية فارغة تماماً.', en: 'You cannot pour from an empty cup.' },
    chapterKeys: ['extended_battery', 'coping', 'attachment'],
    focus: 'growth',
  },
  {
    id: 'wp-11',
    category: 'world_proverb',
    attribution: { ar: 'حكمة عالمية', en: 'World Saying' },
    text: { ar: 'المقارنة المستمرة تسرق الرضا عن خطواتك الخاصة.', en: 'Comparison is the thief of joy.' },
    chapterKeys: ['adolescence', 'values', 'ext-validity'],
    focus: 'growth',
  },
  {
    id: 'wp-12',
    category: 'world_proverb',
    attribution: { ar: 'حكمة إغريقية قديمة', en: 'Ancient Greek Maxim' },
    text: { ar: 'اعرف نفسك — أساس كل وعي ونمو.', en: 'Know thyself.' },
    chapterKeys: ['ext-validity', 'closing_191_200', 'personality'],
    focus: 'strength',
  },
];

/**
 * Selects a chapter's curated reflection (`quote`, `shortLetter`, `practicalTip`)
 * plus up to `limit` matching entries from `YOUTH_WISDOM_BANK`, adapting gently
 * to the reader's actual normalized score (0–100) without replacing existing content.
 */
export function selectYouthWisdomForChapter(
  chapterKey: YouthWisdomChapterKey,
  score100?: number | null,
  limit = 2,
): { pack: YouthChapterWisdomPack; matchedQuotes: YouthWisdomEntry[] } {
  const pack =
    YOUTH_CHAPTER_WISDOM[chapterKey] ?? YOUTH_CHAPTER_WISDOM['closing_191_200'];
  const preferredFocus: YouthWisdomEntry['focus'] =
    typeof score100 === 'number' && Number.isFinite(score100)
      ? score100 >= 67
        ? 'strength'
        : score100 < 50
          ? 'growth'
          : 'balanced'
      : 'balanced';

  const candidates = YOUTH_WISDOM_BANK.filter((e) =>
    e.chapterKeys.includes(chapterKey),
  );
  const ranked = [...candidates].sort((a, b) => {
    const aMatch = a.focus === preferredFocus ? 0 : 1;
    const bMatch = b.focus === preferredFocus ? 0 : 1;
    return aMatch - bMatch;
  });

  return { pack, matchedQuotes: ranked.slice(0, limit) };
}

/**
 * Returns a deduplicated set of personalized wisdom highlights matched to a reader's
 * actual top-strength and growth-priority chapters (for the Youth PDF / executive summary).
 */
export function selectYouthWisdomHighlights(
  growthChapterIds: string[],
  strengthChapterIds: string[],
  maxItems = 4,
): YouthWisdomEntry[] {
  const picked: YouthWisdomEntry[] = [];
  const seen = new Set<string>();

  const tryPick = (chapterId: string, focus: YouthWisdomEntry['focus']) => {
    if (picked.length >= maxItems) return;
    const hit = YOUTH_WISDOM_BANK.find(
      (e) =>
        !seen.has(e.id) &&
        e.chapterKeys.includes(chapterId as YouthWisdomChapterKey) &&
        e.focus === focus,
    );
    const fallback = YOUTH_WISDOM_BANK.find(
      (e) =>
        !seen.has(e.id) &&
        e.chapterKeys.includes(chapterId as YouthWisdomChapterKey),
    );
    const chosen = hit ?? fallback;
    if (chosen) {
      seen.add(chosen.id);
      picked.push(chosen);
    }
  };

  for (const cid of growthChapterIds) tryPick(cid, 'growth');
  for (const cid of strengthChapterIds) tryPick(cid, 'strength');
  for (const fallback of YOUTH_WISDOM_BANK) {
    if (picked.length >= maxItems) break;
    if (!seen.has(fallback.id)) {
      seen.add(fallback.id);
      picked.push(fallback);
    }
  }
  return picked;
}
