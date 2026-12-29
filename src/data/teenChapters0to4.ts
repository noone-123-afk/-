import {
  makeGenderLetter,
  type TeenFullChapterModule,
} from './teenChapterTypes.ts';

export const TEEN_CHAPTER_0: TeenFullChapterModule = {
  chapterNumber: 0,
  chapterId: 'ext-validity',
  schemaKey: 'chapter_0',
  badge: { ar: 'الفصل 0 · نسخة المراهقين', en: 'Chapter 0 · Teen Edition' },
  title: { ar: 'مرآة الصدق والاتساق (دون مثالية مصطنعة)', en: 'Honesty & Consistency Mirror' },
  subtitle: { ar: 'طبقة تحقّق هادئة تحمي صدق كتابك بعيداً عن الضغط والمجاملة', en: 'A calm check protecting accuracy over perfectionism' },
  heroIllustration: 'teen_identity_compass',
  exerciseIllustration: 'teen_digital_detox',
  linkBodyExercise: true,
  subscaleOrder: ['honest_self_view', 'answer_consistency', 'low_defensiveness'],
  subscales: {
    honest_self_view: {
      id: 'honest_self_view',
      label: { ar: 'الصدق الواقعي مع الذات', en: 'Honest Self-View' },
      description: { ar: 'قبول أن التقلّب والخطأ جزء طبيعي من سنوات النمو.', en: 'Accepting mixed days and mistakes as normal teen growth.' },
      highNote: { ar: 'وضوح صادق يرفع دقّة قراءتك لبقية الفصول.', en: 'Clear honesty makes every later chapter truly useful.' },
      moderateNote: { ar: 'صدق متوازن؛ لا حاجة لإظهار صورة مثالية هنا.', en: 'Balanced honesty—no need to perform perfection.' },
      lowNote: { ar: 'لا توجد درجات «مطلوبة»؛ الصراحة تحمي وقتك وتجعل الكتاب يشبهك.', en: 'There are no “passing” scores; honesty makes this book yours.' },
    },
    answer_consistency: {
      id: 'answer_consistency',
      label: { ar: 'اتساق الإجابات وتأنّي القراءة', en: 'Response Consistency & Pace' },
      description: { ar: 'اختيار الإجابة الأقرب لواقعك دون تسرّع أو ضغط.', en: 'Choosing grounded answers calmly without rushing.' },
      highNote: { ar: 'ثبات رائع بين البنود المباشرة والعكسية.', en: 'Steady harmony across direct and reverse items.' },
      moderateNote: { ar: 'اتساق مقبول؛ خذ نفساً قصيراً عند البنود العكسية.', en: 'Good pace; pause briefly on reverse-phrased items.' },
      lowNote: { ar: 'لاحظنا تبايناً خفيفاً — يمكنك مراجعة اختياراتك على مهلك.', en: 'Slight contrast appeared—feel free to review calmly.' },
    },
    low_defensiveness: {
      id: 'low_defensiveness',
      label: { ar: 'المرونة وتجاوز المثالية الدفاعية', en: 'Ease Beyond Defensiveness' },
      description: { ar: 'رؤية نقاط القوة والتحديات معاً دون خوف من الحكم.', en: 'Holding strengths and challenges without fear of judgment.' },
      highNote: { ar: 'مرونة عالية وتصالح صحي مع طبيعة البشر غير الكاملة.', en: 'Strong ease with normal human imperfection.' },
      moderateNote: { ar: 'تحفظ طبيعي؛ تذكّر أن هذا الكتاب مساحة خاصة آمنة.', en: 'Normal caution—remember this space is private and calm.' },
      lowNote: { ar: 'حماية الصورة الكاملة مرهقة؛ الصراحة الهادئة تمنحك راحة أعمق.', en: 'Guarding a spotless image is tiring; honest ease helps more.' },
    },
  },
  questions: [
    {
      id: 'TC0-01', subscaleId: 'honest_self_view', reverse: false,
      situationTag: { ar: 'صراحة', en: 'Honesty' },
      text: { ar: 'أستطيع الاعتراف بأن لديّ أياماً متعبة أو غير مثالية دون أن أشعر بالفشل.', en: 'I can admit having tired or imperfect days without feeling like a failure.' },
      eduComment: {
        high: { ar: 'وعي ناضج! الاعتراف بالتعب علامة صدق لا ضعف.', en: 'Mature clarity! Admitting fatigue reflects honesty, not weakness.' },
        moderate: { ar: 'خطوة طيبة نحو قبول الواقع كما هو.', en: 'A solid step toward seeing real days fairly.' },
        low: { ar: 'كل إنسان يمر بأيام ثقيلة؛ الصدق يفتح باب الراحة.', en: 'Everyone has heavy days; honesty opens real relief.' },
        skipped: { ar: 'لا بأس بتخطي هذا البند والعودة لاحقاً.', en: 'Always fine to skip and revisit anytime.' },
      },
    },
    {
      id: 'TC0-02', subscaleId: 'honest_self_view', reverse: true,
      situationTag: { ar: 'مثالية دفاعية', en: 'Perfection Shield' },
      text: { ar: 'أميل لاختيار الإجابة التي تجعلني أبدو مثالياً حتى لو لم تكن تعكس شعوري الحقيقي.', en: 'I tend to pick answers that make me look spotless even if they do not match reality.' },
      eduComment: {
        high: { ar: 'ممتاز أنك تتحرّى الدقة بدل المجاملة.', en: 'Great that you choose truth over polishing an image.' },
        moderate: { ar: 'هذا الكتاب لا يقيّمك كمدرسة؛ كن على طبيعتك.', en: 'This book never grades you—be yourself freely.' },
        low: { ar: 'إخفاء الصعوبة يقلل فائدة التمارين {{forYou}}.', en: 'Hiding tough moments hides the tools meant for you.' },
        skipped: { ar: 'الصدق هنا بينك وبين {{yourself}} فقط.', en: 'Honesty here stays strictly for your own growth.' },
      },
    },
    {
      id: 'TC0-03', subscaleId: 'answer_consistency', reverse: false,
      situationTag: { ar: 'تأنٍّ', en: 'Steady Pace' },
      text: { ar: 'أقرأ كل عبارة بهدوء قبل اختيار الدرجة الأقرب لتجربتي هذا الشهر.', en: 'I read each statement calmly before picking the option closest to my recent month.' },
      eduComment: {
        high: { ar: 'قراءة متأنية تعطي نتائج واضحة ومفيدة.', en: 'Calm reading produces genuinely accurate reflections.' },
        moderate: { ar: 'خذ استراحة قصيرة إن شعرت بتشتّت.', en: 'Take a short break whenever focus dips.' },
        low: { ar: 'التسرّع طبيعي أحياناً؛ التمهّل لدقيقة يصنع فرقاً كبيراً.', en: 'Rushing happens—slowing down makes every bar meaningful.' },
        skipped: { ar: 'يمكنك تقسيم الاختبار على جلستين مريحتين.', en: 'Feel free to split sections across calm sittings.' },
      },
    },
    {
      id: 'TC0-04', subscaleId: 'answer_consistency', reverse: true,
      situationTag: { ar: 'تشتّت', en: 'Rushing' },
      text: { ar: 'أضغط غالباً على نفس الدرجة في عدة أسئلة متتالية فقط لأنهي الاختبار بسرعة.', en: 'I often click the same rating repeatedly just to finish quickly.' },
      eduComment: {
        high: { ar: 'انتباه واضح يضمن صدق التقرير النهائي.', en: 'Good attention ensures a trustworthy summary.' },
        moderate: { ar: 'إذا تعبت، احفظ وتوقّف بدل النقر السريع.', en: 'Pause and rest whenever energy drops.' },
        low: { ar: 'النقر الموحّد يُظهر تنبيه قراءة هادئاً؛ خذ وقتك بمرونة.', en: 'Uniform clicking triggers a gentle reading note—no rush.' },
        skipped: { ar: 'حقك الكامل التوقّف متى شئت.', en: 'Pause whenever you need.' },
      },
    },
    {
      id: 'TC0-05', subscaleId: 'low_defensiveness', reverse: false,
      situationTag: { ar: 'توازن', en: 'Balance' },
      text: { ar: 'أتقبّل أن تكون لديّ جوانب قوة واضحة وجوانب أخرى لا تزال قيد التطوّر.', en: 'I accept holding real strengths alongside skills still developing.' },
      eduComment: {
        high: { ar: 'نظرة متوازنة ومريحة للنفس والجسد.', en: 'Balanced, kind lens toward both character and body.' },
        moderate: { ar: 'كل مهارة تنمو بالتدريب الهادئ.', en: 'Every skill grows through steady practice.' },
        low: { ar: 'النمو يعني أننا لسنا مطالبين بالكمال اليوم.', en: 'Growth means you never owe perfection today.' },
        skipped: { ar: 'أنت أكبر من أي رقم أو تقييم.', en: 'You are wider than any single rating.' },
      },
    },
    {
      id: 'TC0-06', subscaleId: 'low_defensiveness', reverse: true,
      situationTag: { ar: 'خوف من الحكم', en: 'Fear of Judgment' },
      text: { ar: 'حتى في مساحتي الخاصة، أُغضِب نفسي أو أخجل بشدة من أي خطأ صغير.', en: 'Even privately, small mistakes make me intensely ashamed or angry at myself.' },
      eduComment: {
        high: { ar: 'لطف جميل مع الذات يخفّف التوتر.', en: 'Healthy self-kindness keeps tension low.' },
        moderate: { ar: 'الخطأ معلّم لا تهمة.', en: 'Mistakes act as teachers, never verdicts.' },
        low: { ar: 'القسوة على النفس تستهلك طاقتك؛ راجع تمرين «ميثاق التقبّل».', en: 'Harshness drains energy; explore the Acceptance Charter.' },
        skipped: { ar: 'اللطف مع {{yourself}} يبدأ من هنا.', en: 'Self-respect starts right here.' },
      },
    },
  ],
  evaluation: {
    high: { headline: { ar: 'مؤشر صدق واتساق رائع — كتابك يعكس واقعك بوضوح', en: 'Strong Honesty & Consistency — Ready to Read' }, body: { ar: 'إجاباتك متزنة وواضحة دون مثالية مصطنعة، مما يجعل توصيات الفصول التالية عملية ومناسبة تماماً {{forYou}}.', en: 'Your calm honesty gives every later chapter grounded, practical value.' } },
    moderate: { headline: { ar: 'بداية طيبة مع هامش بسيط للتريّث عند البنود العكسية', en: 'Good Start With Calm Space to Double-Check' }, body: { ar: 'أغلب إجاباتك متسقة؛ {{remember}} أن الصراحة الهادئة تخدم نموك أكثر من الصورة الكاملة.', en: 'Most items align well—honesty serves you better than perfection.' } },
    low: { headline: { ar: 'تنبيه قراءة هادئ (غير اتهامي)', en: 'Gentle Non-Blaming Reading Note' }, body: { ar: 'يبدو أن المثالية الدفاعية أو التسرّع أثّرا قليلاً على بعض الاختيارات. اقرأ بقية الفصول بهدوء مع حق المراجعة متى شئت.', en: 'Speed or perfection pressure may have nudged a few picks; read calmly and revisit anytime.' } },
    unanswered: { headline: { ar: 'مرآة الصدق جاهزة حين تبدأ', en: 'Honesty Mirror Ready' }, body: { ar: 'أجب عن الأسئلة القصيرة لتفعيل التحقّق التلقائي قبل بقية الفصول.', en: 'Answer these short items to calibrate your reading guide.' } },
  },
  openingThought: { ar: 'الصدق الهادئ لا يكشف عيبك؛ بل يمنحك خريطة دقيقة تليق بك.', en: 'Calm honesty never exposes failure—it draws an accurate map.' },
  openingLetter: (name, sex) => makeGenderLetter({
    female: { ar: `عزيزتي {name}، قبل أن تبدئي الفصول، تذكّري أن هذا الكتاب ليس امتحاناً ولا مكاناً للمقارنة. كل شعور متردّد أو تغيّر جسدي أو خطأ يومي هو جزء طبيعي تماماً من نضجكِ. الإجابة الصادقة هي الهدية الوحيدة التي تجعل هذه الصفحات تشبهكِ حقاً.`, en: `Dear {name}, before starting, remember this book is never an exam or comparison contest. Mixed moods, body changes, and small mistakes are normal growth. Honesty keeps these pages genuinely yours.` },
    male: { ar: `عزيزي {name}، قبل أن تبدأ الفصول، تذكّر أن هذا الكتاب ليس امتحاناً ولا سباقاً لإثبات الكمال. كل شعور متقلّب أو تغيّر جسدي أو خطأ يومي هو جزء طبيعي من نضجكَ. إجابتكَ الصادقة هي التي تجعل هذه الصفحات مفيدة لكَ فعلاً.`, en: `Dear {name}, before starting, remember this book is never an exam or perfection contest. Shifting moods, body changes, and small mistakes are normal growth. Honesty makes these pages genuinely useful.` },
    neutral: { ar: `مرحباً {name}، قبل أن تبدأ الفصول، تذكّر أن هذا الكتاب ليس امتحاناً ولا مكاناً للمقارنة. الإجابة الصادقة الهادئة هي ما يمنحك خريطة واضحة ومفيدة تناسب مرحلتك الحالية.`, en: `Dear {name}, before starting, remember this book is never an exam or comparison contest. Calm honesty draws an accurate map fitted to your real life.` },
  }, name, sex),
  bodyAxisBridge: { ar: 'عندما تجيب بصدق في هذا الفصل، تخف أيضاً قسوة الحكم على {{yourBody}} ومظهرك اليومي لأنك تتدرّب على قبول التطوّر غير الكامل.', en: 'Practicing honesty here softens harsh judgments toward your changing body as well.' },
  dialogueTitle: { ar: 'حوار هادئ: صوت المثالية مقابل صوت الصدق', en: 'Quiet Dialogue: Perfection vs. Honesty' },
  guidanceTalk: { ar: 'أحياناً يخاف المراهق من الاعتراف بالضيق أو التردّد حتى لا يبدو ضعيفاً. الحقيقة أن رصد المشاعر بصدق هو أعلى درجات الوعي الشخصي ويفتح الباب للحلول العملية.', en: 'Teens often worry admitting frustration looks weak. Naming feelings honestly is real maturity—and unlocks practical solutions.' },
  companionLetter: (name, sex) => makeGenderLetter({
    female: { ar: `يا {name}، لستِ مطالبة بإبهار أحد هنا؛ فقط كوني صادقة مع نفسكِ بلطف.`, en: `{name}, you need not impress anyone here—simply be honest and kind with yourself.` },
    male: { ar: `يا {name}، لستَ مطالباً بإخفاء تعبكَ أو التظاهر بالصلابة الدائمة؛ الصدق الهادئ قوّة.`, en: `{name}, you need not hide fatigue or act bulletproof—calm honesty is real strength.` },
    neutral: { ar: `يا {name}، الصدق الهادئ مع الذات بداية كل تقدّم متوازن.`, en: `{name}, calm honesty with yourself anchors steady progress.` },
  }, name, sex),
  gentleDialogue: [
    { speaker: { ar: 'صوت المثالية', en: 'Perfection Voice' }, line: { ar: 'اختر أعلى درجة لتبدو واثقاً تماماً.', en: 'Pick the top rating so you look totally confident.' } },
    { speaker: { ar: 'صوت الصدق', en: 'Honest Voice' }, line: { ar: 'النتيجة المصطنعة لن تفيدني؛ سأختار ما يشبه أيامي الحقيقية لأفهم {{yourself}}.', en: 'A polished score helps nobody—I will pick what matches my real days.' } },
  ],
  exercises: [
    { id: 'tc0-ex1', illustrationKey: 'teen_identity_compass', title: { ar: 'فصل القيمة عن الدرجة', en: 'Separating Worth From Scores' }, duration: { ar: '4 دقائق', en: '4 min' }, goal: { ar: 'تذكّر أن الصدق أهم من الإتقان الكامل.', en: 'Reinforce honesty over spotless scores.' }, steps: [{ ar: 'اكتب صفة تحبها فيك رغم عدم كمالها.', en: 'Name one trait you value even when imperfect.' }, { ar: 'اكتب خطأً صغيراً تعلّمت منه مؤخراً.', en: 'Note one small mistake that taught you something.' }], writePrompt: { ar: 'اليوم أسمح لنفسي بأن أكون إنساناً يتعلّم في...', en: 'Today I allow myself to keep learning in…' } },
    { id: 'tc0-ex2', illustrationKey: 'teen_digital_detox', title: { ar: 'وقفة التنفّس قبل الإجابة', en: 'One-Breath Check' }, duration: { ar: '3 دقائق', en: '3 min' }, goal: { ar: 'التمهّل قبل الانتقال للفصل الأول.', en: 'Ground yourself before Chapter 1.' }, steps: [{ ar: 'خذ ثلاثة أنفاس هادئة.', en: 'Take three calm breaths.' }, { ar: 'أجب بعبارة واحدة: ما الذي أريد فهمه عن {{yourself}}؟', en: 'Write one line: what do I want to understand about myself?' }], writePrompt: { ar: 'السؤال الذي يهمني اكتشاف إجابته هو...', en: 'The question I most want to explore is…' } },
  ],
  tipsTitle: { ar: 'قواعد مريحة لقراءة كتابك', en: 'Calm Rules for Reading' },
  tips: [
    { ar: 'قسّم الاختبارات على جلسات قصيرة لتبقى ذهنياً مرتاحاً.', en: 'Split assessments into short relaxed sittings.' },
    { ar: 'يمكنك تخطي أي سؤال حساس دون أي خصم أو لوم.', en: 'Skip sensitive items freely without penalty.' },
    { ar: 'الفصول غير تشخيصية — هي أدوات وعي وتربية ذاتية.', en: 'All chapters are educational and non-diagnostic.' },
  ],
  miniDialogues: [
    { situation: { ar: 'حين أتردّد بين درجتين', en: 'Between two ratings' }, insteadOf: { ar: 'أخمن بسرعة.', en: 'Guess fast.' }, trySaying: { ar: 'أختار ما كان الأقرب لأغلب أيامي الأخيرة.', en: 'Pick what fit most of my recent days.' } },
  ],
  story: {
    title: { ar: 'مرآة الزجاج الصافي مقابل الفلتر اللامع', en: 'The Clear Mirror vs. The Bright Filter' },
    body: { ar: 'جرّب شابان تطبيقين قبل رحلة جبلية: الأول يعرض طريقاً خيالياً بلا منحنيات، والثاني خريطة بسيطة تُظهر الصعود والراحة بدقّة. وصل صاحب الخريطة الصادقة مرتاحاً واستمتع بالطريق، بينما أنهك الأول نفسه لأنه لم يستعدّ للمنحنيات الطبيعية. الصدق هو تلك الخريطة الواضحة.', en: 'Two hikers chose maps: one showed a fantasy flat road, the other marked real slopes and rest stops. The honest map made the hike joyful and safe. Honesty is that clear map.' },
    moral: { ar: 'الخلاصة: الخريطة الصادقة أرحم بكثير من صورة مثالية خيالية.', en: 'Takeaway: An honest map serves you far better than a flattering illusion.' },
  },
  motivationalThoughts: [
    { ar: 'الصدق الهادئ بداية الاستقلالية الحقيقية.', en: 'Calm honesty launches real independence.' },
    { ar: 'لست بحاجة للكمال كي تستحق الفهم والاحترام.', en: 'You need zero perfection to deserve respect.' },
  ],
};

export const TEEN_CHAPTER_1: TeenFullChapterModule = {
  chapterNumber: 1,
  chapterId: 'childhood',
  schemaKey: 'chapter_1',
  badge: { ar: 'الفصل 1 · جذور النشأة بوعي المراهق', en: 'Chapter 1 · Early Roots (Teen Lens)' },
  title: { ar: 'جذور الأمان الأولى بعيونك اليوم', en: 'First Safety Roots Seen Today' },
  subtitle: { ar: 'إعادة قراءة سنوات البداية باحترام ووعي دون لوم الأسرة أو النفس', en: 'Re-reading early roots calmly with zero family blame' },
  heroIllustration: 'teen_growth_path',
  exerciseIllustration: 'teen_acceptance_card',
  subscaleOrder: ['early_safety_anchor', 'emotional_memory_balance', 'present_self_ownership'],
  subscales: {
    early_safety_anchor: {
      id: 'early_safety_anchor',
      label: { ar: 'مصادر الأمان الأولى', en: 'Early Anchors of Safety' },
      description: { ar: 'رصد لحظات الدعم والرعاية الحقيقية التي ساندتك في الصغر.', en: 'Recognizing real moments of support that steadied you early on.' },
      highNote: { ar: 'تملك ذاكرة داعمة تمنحك قاعدة مطمئنة الآن.', en: 'Supportive memories offer a reassuring anchor today.' },
      moderateNote: { ar: 'كانت هناك لحظات جميلة وأخرى صعبة — وهذا واقع أغلب البيوت.', en: 'Mixed early moments are common in real human homes.' },
      lowNote: { ar: 'إن بدت البدايات متقطعة، يمكنك اليوم بناء مصادر أمان صحية جديدة {{forYou}}.', en: 'Even uneven starts allow building strong new safety anchors today.' },
    },
    emotional_memory_balance: {
      id: 'emotional_memory_balance',
      label: { ar: 'اتزان قراءة الذكريات', en: 'Balanced Memory Lens' },
      description: { ar: 'تذكّر الماضي دون تعميم قاسٍ أو إنكار لمشاعرك.', en: 'Holding memories honestly without harsh generalization.' },
      highNote: { ar: 'تنظر للبدايات بعدل ونضج عاطفي لافت.', en: 'Fair, mature perspective on early experiences.' },
      moderateNote: { ar: 'تستطيع التمييز بين مواقف محددة وبين القصة الكاملة.', en: 'You separate isolated moments from the whole story.' },
      lowNote: { ar: 'المشاعر القديمة قد تعلو أحياناً؛ التمهّل وحق التخطي يحميان راحتك.', en: 'Old feelings can feel loud—pause and skip freely when needed.' },
    },
    present_self_ownership: {
      id: 'present_self_ownership',
      label: { ar: 'ملكية الحاضر وتشكيل المسار', en: 'Owning Your Present Path' },
      description: { ar: 'الإيمان بأن الماضي يشرح جزءاً منك لكنه لا يقيد مستقبلك.', en: 'Knowing the past informs—never locks—your future.' },
      highNote: { ar: 'استقلالية صحية! ترى مستقبلك مفتوحاً لاختياراتك الواعية.', en: 'Healthy autonomy—your future stays open to mindful choice.' },
      moderateNote: { ar: 'تنمو ثقتك تدريجياً بقدرتك على اختيار عاداتك الجديدة.', en: 'Confidence in shaping new habits is steadily growing.' },
      lowNote: { ar: 'لست نسخة ثابتة من أمس؛ كل خطوة اليوم تعيد رسم الطريق.', en: 'You are never frozen in yesterday—small steps reshape today.' },
    },
  },
  questions: [
    {
      id: 'TC1-01', subscaleId: 'early_safety_anchor', reverse: false,
      situationTag: { ar: 'ذاكرة داعمة', en: 'Support Anchor' },
      text: { ar: 'أستطيع تذكّر شخص أو موقف واحد على الأقل جعلني أشعر بالأمان حين كنت أصغر.', en: 'I recall at least one person or moment that helped me feel safe growing up.' },
      eduComment: {
        high: { ar: 'مرساة أمان قيّمة تعزّز ثقتك في العلاقات الصحية.', en: 'A valuable anchor supporting trust in healthy bonds.' },
        moderate: { ar: 'حتى المرساة الصغيرة تترك أثراً طيباً يمكنك البناء عليه.', en: 'Even small anchors leave lasting warmth to build upon.' },
        low: { ar: 'بإمكانك الآن اختيار شبكة دعم صحية جديدة في المدرسة والبيت والمجتمع.', en: 'You can keep building trustworthy anchors right now.' },
        skipped: { ar: 'تخطي أسئلة الذكريات حقك الكامل دائماً.', en: 'Skipping memory items is always respected.' },
      },
    },
    {
      id: 'TC1-02', subscaleId: 'early_safety_anchor', reverse: true,
      situationTag: { ar: 'أثر الماضي', en: 'Old Worry' },
      text: { ar: 'أشعر أحياناً أن عدم استقرار قديم يفرض عليّ التوقّع الدائم لحدوث شيء سيئ.', en: 'Old instability sometimes makes me expect something bad to happen next.' },
      eduComment: {
        high: { ar: 'هدوء مطمئن يساعدك على الاستمتاع بحاضرك.', en: 'Reassuring steadiness keeping you grounded in today.' },
        moderate: { ar: 'ذكّر {{yourself}}: «اليوم مختلف وأنا أملك أدوات أهدأ».', en: 'Remind yourself: “Today is different and I have calmer tools.”' },
        low: { ar: 'اليقظة الزائدة كانت تحميك سابقاً، والآن يمكنك تهدئتها تدريجياً.', en: 'Hyper-alertness once protected you; now you can soften it gently.' },
        skipped: { ar: 'استعن بتمارين التهدئة إن أثار البند ضيقاً.', en: 'Use calm breathing whenever memories feel heavy.' },
      },
    },
    {
      id: 'TC1-03', subscaleId: 'emotional_memory_balance', reverse: false,
      situationTag: { ar: 'إنصاف', en: 'Fair Lens' },
      text: { ar: 'أفهم أن الكبار في طفولتي كانوا بشراً يتعلمون ويخطئون، مع احتفاظي بحقّي في مشاعري.', en: 'I recognize adults in my childhood were imperfect humans while still honoring my feelings.' },
      eduComment: {
        high: { ar: 'توازن عاطفي رائع يجمع بين الإنصاف واحترام الذات.', en: 'Wonderful balance uniting fairness with self-respect.' },
        moderate: { ar: 'هذا الفهم ينضج بهدوء عبر الزمن دون إكراه.', en: 'This balance naturally matures at your own pace.' },
        low: { ar: 'ليس مطلوباً تبرير الأذى ولا لوم الأسرة ككل؛ افهم ما حدث بهدوء.', en: 'You need neither excuse harm nor blame anyone wholesale.' },
        skipped: { ar: 'نحن نختار الفهم الهادئ لا الأحكام القاسية.', en: 'We lean toward calm clarity over harsh verdicts.' },
      },
    },
    {
      id: 'TC1-04', subscaleId: 'emotional_memory_balance', reverse: true,
      situationTag: { ar: 'تعميم', en: 'All-or-Nothing' },
      text: { ar: 'أتذكر طفولتي غالباً بلون واحد قاتم يمنعني من رؤية أي لحظة طيبة أو مضيئة.', en: 'I tend to view my whole childhood in one dark shade with zero bright moments.' },
      eduComment: {
        high: { ar: 'مرونة طيبة تحفظ الصورة الواقعية الكاملة.', en: 'Healthy flexibility preserving the full picture.' },
        moderate: { ar: 'جرّب تدوين تفصيل صغير لطيف بجانب المشاعر الصعبة.', en: 'Try noting one small warm memory alongside harder ones.' },
        low: { ar: 'عند ثقل الذاكرة، شارك بالغاً موثوقاً أو مرشداً ليساعدك على فكّ التشابك بأمان.', en: 'When memories feel heavy, share with a trusted adult or counselor.' },
        skipped: { ar: 'راحتك النفسية مقدّمة على كل سؤال.', en: 'Your calm always comes first.' },
      },
    },
    {
      id: 'TC1-05', subscaleId: 'present_self_ownership', reverse: false,
      situationTag: { ar: 'ملكية الحاضر', en: 'Present Ownership' },
      text: { ar: 'أؤمن بأن عاداتي اليومية وقراراتي الحالية قادرة على صناعة نسخة أقوى وأهدأ مني.', en: 'I believe today’s habits and choices can shape a calmer, stronger future.' },
      eduComment: {
        high: { ar: 'حسّ مسؤولية وأمل ناضج يعزز استقلاليتك.', en: 'Strong agency and realistic hope fueling autonomy.' },
        moderate: { ar: 'كل عادة صغيرة — مثل النوم أو المشي — تثبت لك هذه الحقيقة.', en: 'Tiny habits like sleep and walks prove this daily.' },
        low: { ar: 'لا تستسلم لفكرة «هذا طبعي ولن يتغيّر»؛ خطوة صغيرة تكسر هذا الوهم.', en: 'Avoid “I’m stuck like this”—one small step shifts momentum.' },
        skipped: { ar: 'المستقبل مساحة مفتوحة لا حكم ثابت.', en: 'The future stays open for growth.' },
      },
    },
    {
      id: 'TC1-06', subscaleId: 'present_self_ownership', reverse: true,
      situationTag: { ar: 'حتمية الماضي', en: 'Past Lock' },
      text: { ar: 'أعتقد أن ما مررت به صغيراً يقرّر نهائياً شخصيتي ومستقبلي دون قدرة على التغيير.', en: 'I feel early experiences permanently lock my personality and future.' },
      eduComment: {
        high: { ar: 'تميّز بوضوح أن البداية ليست النهاية.', en: 'Clear understanding that beginnings never dictate endings.' },
        moderate: { ar: 'تطوّر الدماغ والوعي في المراهقة يمنحك مرونة كبيرة للتغيير.', en: 'Teen brain growth brings remarkable capacity to adapt.' },
        low: { ar: 'الماضي خلفية نافعة للفهم لا سجن دائم؛ اختياراتك اليوم فعالة جداً.', en: 'The past offers context, never a cage.' },
        skipped: { ar: 'لك حق كتابة فصل جديد بإيقاعك.', en: 'You get to write new chapters at your pace.' },
      },
    },
  ],
  evaluation: {
    high: { headline: { ar: 'قراءة متزنة للجذور وملكية قوية للحاضر', en: 'Balanced View of Roots & Strong Agency' }, body: { ar: 'تستطيع فهم بداياتك بإنصاف وبناء اختيارات ناضجة اليوم دون لوم قاسٍ لنفسك أو لغيرك.', en: 'You hold early years fairly while steering today with steady independence.' } },
    moderate: { headline: { ar: 'وعي ينمو تدريجياً بين الفهم والاستقلال', en: 'Growing Awareness Between Roots & Autonomy' }, body: { ar: 'تمزج جيداً بين احترام مشاعرك وبين السعي لتطوير عادات يومية صحية تناسب {{yourPace}}.', en: 'You are steadily balancing early feelings with healthier daily habits.' } },
    low: { headline: { ar: 'حقك في الأمان الهادئ اليوم متاح دائماً', en: 'Calm Safety Anchors Are Always Buildable' }, body: { ar: 'قد تحمل بعض الذكريات ثقلاً الآن؛ لا تحملها وحدك، واستفد من دعم شخص بالغ موثوق أو مرشد مدرسي.', en: 'Carry heavy memories with safe support—counselors and trusted adults help.' } },
    unanswered: { headline: { ar: 'فصل جذور النشأة جاهز متى ارتحت', en: 'Early Roots Chapter Ready' }, body: { ar: 'أجب فقط عن البنود المريحة {{forYou}} مع كامل حق التخطي.', en: 'Answer only comfortable items—skipping is always respected.' } },
  },
  openingThought: { ar: 'فهم البدايات لا يعيد الماضي؛ بل يحرّر خطوتك القادمة.', en: 'Understanding beginnings never rewrites the past—it frees the next step.' },
  openingLetter: (name, sex) => makeGenderLetter({
    female: { ar: `عزيزتي {name}، تنظرين الآن إلى سنوات طفولتكِ بوعي أكبر وأكثر استقلالية. قد تفهمين اليوم مواقف لم تفهميها صغيرةً، وهذا النضج لا يهدف إلى لوم أسرتكِ ولا لوم نفسكِ، بل إلى تقدير ما منحكِ الأمان واختيار ما تودّين تطويره بهدوء في مستقبلكِ.`, en: `Dear {name}, you now look back at early years with wider autonomy. This lens is never about blaming family or yourself—it honors real anchors and helps you choose calmly what to build next.` },
    male: { ar: `عزيزي {name}، تنظر الآن إلى سنوات طفولتكَ بوعي أوسع. هذا الفصل لا يدعو للوم الأسرة أو نبش الجراح، بل يساعدكَ على رؤية مصادر الأمان الأولى بوضوح واستخدامها قاعدةً تبني فوقها حياتكَ المستقلة بهدوء.`, en: `Dear {name}, you now revisit early years with wider maturity. Rather than blaming anyone, this chapter honors steady anchors so you can build your independent path calmly.` },
    neutral: { ar: `مرحباً {name}، قراءة سنوات النشأة بوعي المراهق تمنحك فهماً متوازناً يميّز بين ما دَعمك وبين ما يحتاج رعاية جديدة، دون لوم أو تشخيص.`, en: `Dear {name}, revisiting early years through a teen lens brings calm balance—honoring real support while shaping fresh habits.` },
  }, name, sex),
  bodyAxisBridge: { ar: 'تذكّر أن جذور الأمان الجسدي تشمل أيضاً احترام إيقاع نومك وحركتك ونموك الطبيعي الآن.', en: 'Physical safety roots also include honoring sleep, movement, and natural growth today.' },
  dialogueTitle: { ar: 'حوار: ما ورثتُه مقابل ما أختاره اليوم', en: 'Dialogue: Inherited vs. Chosen Today' },
  guidanceTalk: { ar: 'كثيراً ما نحمل من الطفولة حساسية زائدة تجاه النقد أو المقارنة. الوعي الهادئ يعلّمك الاحتفاظ بالقيم الجميلة وترك التوترات القديمة خلفك خطوة بخطوة.', en: 'Early years can leave extra sensitivity to criticism. Calm awareness keeps helpful values while gently updating old worries.' },
  companionLetter: (name, sex) => makeGenderLetter({
    female: { ar: `يا {name}، ما بدأتِ به ليس نهاية القصة؛ أنتِ صاحبة الخطوة الواعية التالية.`, en: `{name}, where you began never limits the calm future you are building.` },
    male: { ar: `يا {name}، ما بدأتَ به لا يقيّد مستقبلكَ؛ اختياراتكَ الهادئة اليوم هي الأقوى.`, en: `{name}, your starting point never traps you—your steady choices today matter most.` },
    neutral: { ar: `يا {name}، كل فصل جديد يمنحك مساحة أوسع للاختيار الهادئ.`, en: `{name}, every new chapter widens your room for steady choices.` },
  }, name, sex),
  gentleDialogue: [
    { speaker: { ar: 'الذاكرة القلقة', en: 'Worried Memory' }, line: { ar: 'طالما توتّرتُ صغيراً سأبقى قلقاً دائماً.', en: 'Since I felt tense as a kid, I will stay anxious forever.' } },
    { speaker: { ar: 'وعي المراهق', en: 'Teen Awareness' }, line: { ar: 'لا؛ اليوم أملك أدوات أهدأ، وأستطيع التكلّم وطلب الدعم والحركة لإعادة توازني.', en: 'No—today I have calmer tools, voices to lean on, and habits that steady me.' } },
  ],
  exercises: [
    { id: 'tc1-ex1', illustrationKey: 'teen_growth_path', title: { ar: 'ثلاث مراسٍ آمنة', en: 'Three Safety Anchors' }, duration: { ar: '5 دقائق', en: '5 min' }, goal: { ar: 'ترسيخ مصادر الدعم القديمة والحالية.', en: 'Name past and present anchors.' }, steps: [{ ar: 'اكتب ذكريين لطيفين من الصغر.', en: 'Recall two warm memories.' }, { ar: 'اكتب مصدر أمان واحد حاضراً الآن.', en: 'List one steady support anchor today.' }], writePrompt: { ar: 'مصدر الأمان الذي أحافظ عليه اليوم هو...', en: 'The anchor I lean on today is…' } },
    { id: 'tc1-ex2', illustrationKey: 'teen_acceptance_card', title: { ar: 'رسالة رفق للطفل الذي كنتُه', en: 'Kind Note to Younger Me' }, duration: { ar: '5 دقائق', en: '5 min' }, goal: { ar: 'إطلاق لوم الذات عن مراحل قديمة.', en: 'Release old self-blame gently.' }, steps: [{ ar: 'تذكّر موقفاً صغيراً أخجلك قديماً.', en: 'Recall one minor awkward memory.' }, { ar: 'وجّه لنفسك جملة تفهّم كما تحدّث أخاك أو صديقك.', en: 'Write one fair line you would offer a younger friend.' }], writePrompt: { ar: 'أقول لنفسي الأصغر بصدق...', en: 'To my younger self, I say…' } },
  ],
  tipsTitle: { ar: 'مبادئ للتعامل الهادئ مع الذكريات', en: 'Calm Memory Principles' },
  tips: [
    { ar: 'المشاعر القديمة إشارات للفهم لا أحكام على الأسرة.', en: 'Old feelings offer context, not harsh verdicts.' },
    { ar: 'احتفظ بما يدعمك اليوم وأعطِ نفسك حق التحديث.', en: 'Keep supportive habits and gently update the rest.' },
  ],
  miniDialogues: [
    { situation: { ar: 'عند استرجاع خطأ قديم', en: 'Recalling an old mistake' }, insteadOf: { ar: 'لوم نفسي بقسوة.', en: 'Scolding myself.' }, trySaying: { ar: '«كنت أتعلم وقتها، واليوم أعرف أكثر».', en: '“I was still learning back then; I know more now.”' } },
  ],
  story: {
    title: { ar: 'الشتلة التي أُعيدت إلى الضوء', en: 'The Sapling Moved Into Light' },
    body: { ar: 'بدأت شجرة صغيرة قرب جدار قليل الشمس فمالت قليلاً، لكن عندما كبرت وامتدت أغصانها نحو الضوء المفتوح استقامت وقويت جذورها. لم تلُم الجدار بل استخدمت ما توفّر لها كي تصل إلى السماء.', en: 'A young tree started near a shady wall yet straightened strongly once its branches reached open sunlight. Early shade never stopped steady growth.' },
    moral: { ar: 'الرسالة: البداية لا تمنع النمو المستقيم نحو الضوء.', en: 'Lesson: Early shade never blocks strong growth into light.' },
  },
  motivationalThoughts: [
    { ar: 'أفهم ماضيّ بلطف وأبني حاضري بثبات.', en: 'Understand your roots kindly; shape today steadily.' },
    { ar: 'وعي اليوم هو أثمن ما أهديه لمستقبلي.', en: 'Today’s clarity is a lasting gift to my future.' },
  ],
};

export const TEEN_CHAPTER_2: TeenFullChapterModule = {
  chapterNumber: 2,
  chapterId: 'ext-ec',
  schemaKey: 'chapter_2',
  badge: { ar: 'الفصل 2 · المناخ الأسري والحدود', en: 'Chapter 2 · Home Climate' },
  title: { ar: 'البيئة الأسرية والخصوصية والتنبؤ الآمن', en: 'Family Climate, Privacy & Steadiness' },
  subtitle: { ar: 'التوازن بين الانتماء للأسرة ونموّك المستقل دون صدام أو لوم', en: 'Balancing family closeness with growing autonomy calmly' },
  heroIllustration: 'teen_growth_path',
  exerciseIllustration: 'teen_identity_compass',
  subscaleOrder: ['home_predictability', 'respectful_dialogue', 'healthy_family_space'],
  subscales: {
    home_predictability: {
      id: 'home_predictability', label: { ar: 'الروتين والتنبؤ الآمن', en: 'Steady Home Rhythm' }, description: { ar: 'وضوح الإيقاع اليومي والشعور بالاطمئنان.', en: 'Predictable daily rhythm supporting calm.' },
      highNote: { ar: 'إيقاع واضح يوفّر لك تركيزاً أفضل في الدراسة والحياة.', en: 'Steady routines support focus and calm energy.' },
      moderateNote: { ar: 'تقلّب بعض الأيام طبيعي؛ اصنع لنفسك روتيناً شخصياً ثابتاً.', en: 'Some busy days shift rhythms; anchor a small personal routine.' },
      lowNote: { ar: 'عند تغيّر أجواء البيت، يمنحك جدول نوم وحركة بسيط مرساة استقرار.', en: 'Simple sleep and walk routines keep you grounded even in busy homes.' },
    },
    respectful_dialogue: {
      id: 'respectful_dialogue', label: { ar: 'الحوار المحترم مع الأهل', en: 'Respectful Family Dialogue' }, description: { ar: 'القدرة على مشاركة رأيك دون صراخ أو انسحاب صامت.', en: 'Sharing your view calmly without shouting or shutting down.' },
      highNote: { ar: 'حوار ناضج يبني ثقة متبادلة ومساحة أوسع.', en: 'Mature dialogue earning real mutual trust.' },
      moderateNote: { ar: 'اختيار وقت هادئ للحديث يصنع فرقاً كبيراً.', en: 'Timing talks calmly makes listening far easier.' },
      lowNote: { ar: 'ابدأ بجمل قصيرة تعبّر عن حاجتك بهدوء دون هجوم.', en: 'Use short “I feel / I need” lines during calm moments.' },
    },
    healthy_family_space: {
      id: 'healthy_family_space', label: { ar: 'الخصوصية والمساحة الصحية', en: 'Healthy Personal Space' }, description: { ar: 'تقبّل حقك في مساحة هادئة للتفكير والدراسة والراحة.', en: 'Protecting calm space for reflection, study, and rest.' },
      highNote: { ar: 'توازن متميز بين الدفء الأسري والاستقلال الواعي.', en: 'Strong balance between warmth and healthy autonomy.' },
      moderateNote: { ar: 'الاتفاق المسبق على أوقات الدراسة والراحة يمنع التوتر.', en: 'Clear quiet-time agreements ease everyday friction.' },
      lowNote: { ar: 'التوضيح اللطيف لحاجتك إلى هدوء أحياناً ليس عقوقاً ولا بُعداً.', en: 'Asking politely for quiet focus time is healthy—never disrespect.' },
    },
  },
  questions: [
    { id: 'TC2-01', subscaleId: 'home_predictability', reverse: false, situationTag: { ar: 'وضوح يومي', en: 'Clarity' }, text: { ar: 'أشعر غالباً أن قواعد البيت اليومية واضحة ويمكنني التكيّف معها بهدوء.', en: 'Everyday home expectations usually feel clear enough to navigate calmly.' }, eduComment: { high: { ar: 'وضوح مريح يدعم هدوء ذهنك.', en: 'Predictable cues steady your mind.' }, moderate: { ar: 'الاستقرار الجزئي يكفي للبناء عليه.', en: 'Partial structure still gives useful footing.' }, low: { ar: 'اصنع لنفسك روتيناً شخصياً واضحاً للنوم والدراسة والحركة.', en: 'Build one small personal routine you control.' }, skipped: { ar: 'لك حق التخطي متى شئت.', en: 'Skip freely anytime.' } } },
    { id: 'TC2-02', subscaleId: 'home_predictability', reverse: true, situationTag: { ar: 'توتر مفاجئ', en: 'Sudden Tension' }, text: { ar: 'يجعلني الجو المتوتر في البيت متوتراً طوال اليوم دون قدرة على الاسترخاء.', en: 'Tension at home tends to keep me on edge for the rest of the day.' }, eduComment: { high: { ar: 'مرونة طيبة تحمي هدوءك الداخلي.', en: 'Good emotional separation preserving calm.' }, moderate: { ar: 'خذ عشر دقائق مشي أو تمدّد لتبديل طاقة اليوم.', en: 'A 10-minute walk or stretch resets energy quickly.' }, low: { ar: 'التنفس الهادئ والحديث مع بالغ موثوق يخفّفان هذا الحمل.', en: 'Calm grounding and safe support lift that weight.' }, skipped: { ar: 'سلامتك النفسية أولاً.', en: 'Your calm matters first.' } } },
    { id: 'TC2-03', subscaleId: 'respectful_dialogue', reverse: false, situationTag: { ar: 'تعبير هادئ', en: 'Calm Voice' }, text: { ar: 'أستطيع شرح وجهة نظري لأسرتي بهدوء حتى عندما نختلف في الرأي.', en: 'I can explain my point of view calmly to family even when we disagree.' }, eduComment: { high: { ar: 'مهارة ناضجة تفتح أبواب الثقة.', en: 'Mature communication that builds real trust.' }, moderate: { ar: 'التوقف قبل الرد يحافظ على جودة الحوار.', en: 'Pausing before replying keeps talks respectful.' }, low: { ar: 'جرّب كتابة ما تريد قوله أولاً في ملاحظة قصيرة.', en: 'Try jotting your key point before speaking.' }, skipped: { ar: 'الحوار مهارة تتطوّر مع الوقت.', en: 'Dialogue skills grow steadily.' } } },
    { id: 'TC2-04', subscaleId: 'respectful_dialogue', reverse: true, situationTag: { ar: 'انسحاب غاضب', en: 'Shutdown' }, text: { ar: 'أغلق على نفسي أو أصرخ سريعاً عند أول خلاف حول دراستي أو هاتفي.', en: 'I quickly shut down or snap at the first disagreement about school or my phone.' }, eduComment: { high: { ar: 'تحكم واعٍ يحمي علاقتك وراحتك.', en: 'Strong steadiness protecting relationships and peace.' }, moderate: { ar: 'استأذن ٥ دقائق للهدوء ثم عُد للحوار.', en: 'Ask for a 5-minute reset before returning to talk.' }, low: { ar: 'الانفجار أو الصمت الكامل يؤخر التفاهم؛ جملة «سأهدأ ثم نتكلم» فعالة.', en: '“Let me cool off, then we’ll talk” prevents blowups.' }, skipped: { ar: 'الهدوء يحفظ حقّك في الاستماع.', en: 'Calm helps others actually hear you.' } } },
    { id: 'TC2-05', subscaleId: 'healthy_family_space', reverse: false, situationTag: { ar: 'مساحة شخصية', en: 'Space' }, text: { ar: 'أعرف كيف أطلب وقتاً هادئاً للدراسة أو الراحة بلطف واحترام.', en: 'I know how to ask politely for quiet study or recharge time.' }, eduComment: { high: { ar: 'توازن رائع بين القرب والخصوصية.', en: 'Great harmony between closeness and space.' }, moderate: { ar: 'التوضيح المسبق يمنع سوء الفهم.', en: 'Advance notice prevents misunderstandings.' }, low: { ar: 'اطلب مساحتك بجملة بسيطة ومحددة الزمن.', en: 'Request quiet time with a clear simple window.' }, skipped: { ar: 'لك الحق في راحة ذهنية يومية.', en: 'Daily quiet recharge is healthy.' } } },
    { id: 'TC2-06', subscaleId: 'healthy_family_space', reverse: true, situationTag: { ar: 'مقارنة عائلية', en: 'Comparison' }, text: { ar: 'تؤلمني المقارنة مع الإخوة أو الأقارب فأشعر أن جهدي لا يُقدَّر.', en: 'Comparisons with siblings or cousins leave me feeling my effort does not count.' }, eduComment: { high: { ar: 'ثبات داخلي يحفظ قيمتك مستقلة.', en: 'Grounded worth standing independently.' }, moderate: { ar: 'ركّز على تطوّرك الشخصي مقارنة بالشهر الماضي.', en: 'Measure yourself only against last month’s self.' }, low: { ar: 'كل شاب وفتاة لهم وتيرة فريدة؛ جهدك محل تقدير.', en: 'Every teen unfolds uniquely—your effort genuinely counts.' }, skipped: { ar: 'اختلافك ميزة لا عيب.', en: 'Your uniqueness is a strength.' } } },
  ],
  evaluation: {
    high: { headline: { ar: 'علاقة أسرية متوازنة وحوار ناضج', en: 'Balanced Home Dialogue & Space' }, body: { ar: 'تجمع ببراعة بين احترام أسرتك وبين بناء خصوصيتك ومسؤوليتك المستقلة.', en: 'You smoothly balance family respect with emerging independence.' } },
    moderate: { headline: { ar: 'توازن جيد يتحسّن باتفاقات يومية هادئة', en: 'Steady Base Ready for Clearer Agreements' }, body: { ar: 'الاختلافات الطبيعية تُدار بهدوء أكبر حين نختار التوقيت الصحيح ونعبّر بوضوح.', en: 'Timing talks calmly turns everyday disagreements into trust.' } },
    low: { headline: { ar: 'مساحة للحوار الهادئ وبناء روتين شخصي', en: 'Building Personal Calm & Dialogue' }, body: { ar: 'ابدأ بروتين يومي خاص (نوم، حركة خفيفة، دراسة) وتواصل مع بالغ موثوق أو مرشد عند استمرار التوتر.', en: 'Anchor a calm daily routine and lean on a safe adult if tension persists.' } },
    unanswered: { headline: { ar: 'فصل المناخ الأسري جاهز', en: 'Home Climate Chapter Ready' }, body: { ar: 'أجب عن الأسئلة لفهم إيقاعك اليومي ومساحة حوارك.', en: 'Complete items to map your home rhythm and space.' } },
  },
  openingThought: { ar: 'الحدود المحترمة تقرّب القلوب ولا تباعدها.', en: 'Respectful boundaries bring people closer instead of pushing away.' },
  openingLetter: (name, sex) => makeGenderLetter({
    female: { ar: `عزيزتي {name}، بين رغبتكِ في الاستقلال وبين حرص أسرتكِ، يظهر أحياناً احتكاك طبيعي جداً في كل بيت. لا أحد هنا يبحث عن مذنب؛ الهدف هو منحكِ أدوات حوار هادئة تساعدكِ على حماية خصوصيتكِ وتقدير من يحبّونكِ في آن واحد.`, en: `Dear {name}, healthy friction often appears between growing autonomy and family care. Zero blame here—only calm tools to guard your space while keeping mutual respect.` },
    male: { ar: `عزيزي {name}، رغبتكَ في مساحة شخصية وحوار ندّي علامة نضج طبيعية في عمركَ. هذا الفصل يعلّمكَ كيف تعرض رأيكَ بهدوء يحترم أسرتكَ ويزيد ثقتهم بكَ دون تصعيد أو صمت ثقيل.`, en: `Dear {name}, wanting space and respectful dialogue signals real maturity. This chapter helps you speak calmly so trust grows without blowups or withdrawal.` },
    neutral: { ar: `مرحباً {name}، الموازنة بين دفء الأسرة ومساحة الاستقلال فن يتطوّر بالتدرّج والحوار الهادئ غير الصدامي.`, en: `Dear {name}, balancing family closeness with growing space unfolds through calm, respectful dialogue.` },
  }, name, sex),
  bodyAxisBridge: { ar: 'التعليقات العابرة داخل البيت عن الشكل أو الوزن تُقابَل بهدوء: «أتعلّم احترام جسدي وصحتي على إيقاعي الخاص».', en: 'Answer passing home comments on looks calmly: “I am learning to care for my health at my own pace.”' },
  dialogueTitle: { ar: 'حوار: كيف أطلب مساحتي باحترام؟', en: 'Dialogue: Asking for Space Respectfully' },
  guidanceTalk: { ar: 'حين تقول بهدوء: «أحتاج ٤٠ دقيقة تركيز ثم سأجلس معكم»، يشعر الأهل بالطمأنينة وتحصل أنت على خصوصية محترمة.', en: 'Saying “I need 40 quiet study minutes, then I’ll join you” reassures family and wins genuine space.' },
  companionLetter: (name, sex) => makeGenderLetter({
    female: { ar: `يا {name}، صوتكِ الهادئ أقدر على الإقناع من أي جدال متسرّع.`, en: `{name}, your calm voice persuades far better than rushed arguments.` },
    male: { ar: `يا {name}، هدوؤكَ وقت الاختلاف علامة رجولة ووعي حقيقيين.`, en: `{name}, staying calm in disagreement shows genuine maturity.` },
    neutral: { ar: `يا {name}، الاحترام المتبادل يبدأ بجملة هادئة واحدة.`, en: `{name}, mutual respect starts with one calm line.` },
  }, name, sex),
  gentleDialogue: [
    { speaker: { ar: 'رد الفعل السريع', en: 'Quick Reaction' }, line: { ar: 'لا أحد يفهمني، سأغلق الباب وأصمت!', en: 'Nobody gets me—I’m slamming the door!' } },
    { speaker: { ar: 'صوت النضج', en: 'Grounded Voice' }, line: { ar: 'سأقول: «أشعر بضغط الآن، سأرتاح عشر دقائق ثم نكمل حديثنا بهدوء».', en: 'I’ll say: “I feel stressed right now—give me ten minutes to reset calmly.”' } },
  ],
  exercises: [
    { id: 'tc2-ex1', illustrationKey: 'teen_identity_compass', title: { ar: 'اتفاق الهدوء اليومي', en: 'Quiet-Time Agreement' }, duration: { ar: '5 دقائق', en: '5 min' }, goal: { ar: 'تحديد ساعة مخصصة للدراسة والراحة.', en: 'Set one predictable quiet focus block.' }, steps: [{ ar: 'اختر وقتاً ثابتاً يناسب البيت.', en: 'Pick a realistic daily block.' }, { ar: 'شارك أسرتك الخطة بهدوء.', en: 'Share it politely in advance.' }], writePrompt: { ar: 'الوقت الهادئ الذي سأحافظ عليه يومياً هو...', en: 'My daily quiet focus slot is…' } },
    { id: 'tc2-ex2', illustrationKey: 'teen_movement_week', title: { ar: 'مشوار تهدئة قصير', en: '10-Minute Reset Walk' }, duration: { ar: '10 دقائق', en: '10 min' }, goal: { ar: 'تبديد التوتر بحركة بسيطة.', en: 'Reset mood through gentle movement.' }, steps: [{ ar: 'عند احتدام خلاف، استأذن لمشي قصير.', en: 'Step out for an easy walk when tense.' }, { ar: 'عُد بعد هدوء نبضك.', en: 'Return once grounded.' }], writePrompt: { ar: 'كيف تغيّر شعوري بعد عشر دقائق حركة؟', en: 'How did my mood shift after 10 minutes moving?' } },
  ],
  tipsTitle: { ar: 'مفاتيح الحوار الهادئ داخل البيت', en: 'Keys to Calm Home Dialogue' },
  tips: [
    { ar: 'استخدم «أشعر / أحتاج» بدلاً من «أنتم دائماً».', en: 'Use “I feel / I need” instead of “you always.”' },
    { ar: 'لا تناقش قرارات مهمة أثناء التعب أو الجوع أو وقت الامتحان.', en: 'Skip big talks while exhausted or hungry.' },
  ],
  miniDialogues: [
    { situation: { ar: 'تعليق عن علامة دراسية', en: 'Remark about a grade' }, insteadOf: { ar: 'أبرر بغضب.', en: 'Snap defensively.' }, trySaying: { ar: '«أقدّر قلقكم؛ هذه خطتي الواقعية للتحسين هذا الشهر».', en: '“I hear you care—here is my realistic plan to improve this month.”' } },
  ],
  story: {
    title: { ar: 'الجسر الذي بُني بطوبة واحدة', en: 'The Bridge Built One Stone at a Time' },
    body: { ar: 'لاحظت أسرة أن النقاش المسائي ينتهي دائماً بالتوتر. اتفقوا على قاعدة بسيطة: إذا علا الصوت يتوقف الجميع ١٠ دقائق ويشربون ماءً ثم يعودون. بعد أسبوعين أصبحت الحوارات أقصر وأكثر احتراماً.', en: 'A family paused heated talks for ten minutes and a glass of water whenever voices rose. Within weeks conversations grew shorter, kinder, and far clearer.' },
    moral: { ar: 'الرسالة: استراحة قصيرة تنقذ حواراً كاملاً.', en: 'Lesson: One short pause saves the entire conversation.' },
  },
  motivationalThoughts: [
    { ar: 'الأدب والوضوح يجتمعان معاً دائماً.', en: 'Respect and clarity belong together.' },
    { ar: 'هدوؤك يضاعف مساحة ثقتك عند الآخرين.', en: 'Calmness widens the trust others give you.' },
  ],
};

export const TEEN_CHAPTER_3: TeenFullChapterModule = {
  chapterNumber: 3,
  chapterId: 'personality',
  schemaKey: 'chapter_3',
  badge: { ar: 'الفصل 3 · المرآة والطباع', en: 'Chapter 3 · Mirror & Traits' },
  title: { ar: 'مرآة طباعك: الواقعي مقابل الرقمي', en: 'Your Trait Mirror: Real vs. Digital' },
  subtitle: { ar: 'التعرّف على ميولك الطبيعية وتقبّل تفاصيلك دون قوالب جاهزة', en: 'Discovering natural traits beyond boxes and social filters' },
  heroIllustration: 'teen_body_balance',
  exerciseIllustration: 'teen_digital_detox',
  linkBodyExercise: true,
  subscaleOrder: ['trait_self_clarity', 'real_vs_filtered_self', 'body_respect_in_mirror'],
  subscales: {
    trait_self_clarity: { id: 'trait_self_clarity', label: { ar: 'وضوح الطباع والميول', en: 'Trait & Interest Clarity' }, description: { ar: 'رصد ما يشحن طاقتك وما يرهقك في المدرسة والأصدقاء.', en: 'Spotting what energizes or drains you daily.' }, highNote: { ar: 'تقرأ طباعك بذكاء وتختار أنشطتك بوعي.', en: 'Strong self-reading guides smart daily choices.' }, moderateNote: { ar: 'التجربة اليومية توضح ميولك تدريجياً.', en: 'Trying things keeps sharpening your map.' }, lowNote: { ar: 'لا تستعجل وضع عنوان لنفسك؛ ما زلت تكتشف الكثير.', en: 'Skip rushing labels—discovery takes joyful time.' } },
    real_vs_filtered_self: { id: 'real_vs_filtered_self', label: { ar: 'الذات الحقيقية مقابل الفلاتر', en: 'Real Self vs. Filters' }, description: { ar: 'عدم ربط قيمتك بالصورة المجمّلة على المنصات.', en: 'Unhooking worth from curated online profiles.' }, highNote: { ar: 'ثقة صادقة تفصل حقيقتك عن المظاهر المعدّلة.', en: 'Grounded confidence beyond edited feeds.' }, moderateNote: { ar: 'المقارنة تزول أسرع عند تقليل وقت التصفح.', en: 'Less scrolling shrinks comparison quickly.' }, lowNote: { ar: 'المرشّحات تخفي الواقع؛ جرّب تحدي فصل المقارنة.', en: 'Filters hide reality—try the Comparison Reset.' } },
    body_respect_in_mirror: { id: 'body_respect_in_mirror', label: { ar: 'الاحترام في المرآة', en: 'Respect in the Mirror' }, description: { ar: 'النظر إلى تغيّرات الشكل بلطف وواقعية.', en: 'Seeing changing features with respect, not critique.' }, highNote: { ar: 'تصالح رائع مع صورتك الحقيقية اليوم.', en: 'Healthy respect for your real body today.' }, moderateNote: { ar: 'أضف ملاحظة امتنان لوظيفة جسدية واحدة يومياً.', en: 'Note one thing your body does well each day.' }, lowNote: { ar: 'استبدل لغة النقد في المرآة بنبرة أعدل كما تحدّث صديقك.', en: 'Speak to your mirror like a fair friend.' } },
  },
  questions: [
    { id: 'TC3-01', subscaleId: 'trait_self_clarity', reverse: false, situationTag: { ar: 'وعي بالطاقة', en: 'Energy Check' }, text: { ar: 'أعرف الأنشطة التي تعيد شحن طاقتي وتلك التي ترهقني سريعاً.', en: 'I know which activities recharge my energy and which drain me.' }, eduComment: { high: { ar: 'بوصلة ممتازة لتنظيم وقتك!', en: 'Great compass for pacing your week!' }, moderate: { ar: 'راقب مزاجك بعد كل نشاط لأسبوع.', en: 'Track how you feel after daily activities.' }, low: { ar: 'ابدأ بتجربة أنشطة صغيرة لتعرف ما يلائمك.', en: 'Test small hobbies to learn your rhythm.' }, skipped: { ar: 'معرفة الذات رحلة ممتعة.', en: 'Self-discovery unfolds gradually.' } } },
    { id: 'TC3-02', subscaleId: 'trait_self_clarity', reverse: true, situationTag: { ar: 'تقليد', en: 'Copying' }, text: { ar: 'أشعر أحياناً أنني لا أعرف ماذا أحب فأكتفي بتقليد أكثر الناس شهرة.', en: 'Sometimes I just copy popular trends because I am unsure what I genuinely like.' }, eduComment: { high: { ar: 'أصالة لافتة واختيار مستقل.', en: 'Strong originality and steady choice.' }, moderate: { ar: 'التجربة حرة، لكن احتفظ بما يناسبك حقاً.', en: 'Explore freely, keeping what genuinely fits.' }, low: { ar: 'اسأل نفسك: «هل أختار هذا لو لم يشاهده أحد؟».', en: 'Ask: “Would I pick this if nobody watched?”' }, skipped: { ar: 'ذوقك الخاص يستحق الظهور.', en: 'Your real taste matters.' } } },
    { id: 'TC3-03', subscaleId: 'real_vs_filtered_self', reverse: false, situationTag: { ar: 'حقيقتي', en: 'Authenticity' }, text: { ar: 'أتذكّر أن الصور والمقاطع على المنصات تعرض لحظات منتقاة لا الحياة كاملة.', en: 'I remember online posts show curated highlights, never full real life.' }, eduComment: { high: { ar: 'مناعة رقمية واعية ومريحة.', en: 'Sharp digital literacy protecting peace.' }, moderate: { ar: 'تذكير بسيط يطفئ موجة المقارنة.', en: 'Brief reminders break comparison loops.' }, low: { ar: 'أغلب الصور تخضع للإضاءة والتعديل؛ لا تقارن كواليسك بواجهة غيرك.', en: 'Never compare your full day to someone’s highlight reel.' }, skipped: { ar: 'الواقع أوسع من الشاشة.', en: 'Real life is far wider than screens.' } } },
    { id: 'TC3-04', subscaleId: 'real_vs_filtered_self', reverse: true, situationTag: { ar: 'هوس المتابعة', en: 'Metrics Pull' }, text: { ar: 'يهتزّ تقديري لنفسي إذا حصل منشوري أو صورتي على تفاعل أقل من المتوقّع.', en: 'My self-esteem drops when a post or photo gets fewer likes than hoped.' }, eduComment: { high: { ar: 'قيمة داخلية ثابتة أكبر من الأرقام.', en: 'Inner worth far bigger than likes.' }, moderate: { ar: 'أخفِ عدّاد التفاعل أسبوعاً ولاحظ الفرق.', en: 'Hide like counts for a week and notice calm.' }, low: { ar: 'خوارزميات المنصات لا تقيس قيمتك أو جاذبيتك الحقيقية أبداً.', en: 'Algorithms never measure human worth.' }, skipped: { ar: 'أنت أكبر من أي عدّاد.', en: 'You outrank any counter.' } } },
    { id: 'TC3-05', subscaleId: 'body_respect_in_mirror', reverse: false, situationTag: { ar: 'احترام الجسد', en: 'Mirror Respect' }, text: { ar: 'أستطيع النظر في المرآة باحترام لملامحي وتغيّراتي الطبيعية دون توبيخ.', en: 'I can look in the mirror respecting my features and natural changes without scolding.' }, eduComment: { high: { ar: 'تصالح رائع يبني ثقة دائمة.', en: 'Steady self-respect anchoring real confidence.' }, moderate: { ar: 'ابدأ بحياد لطيف: «هذا جسدي وهو ينمو معي».', en: 'Neutral respect works: “My body is growing with me.”' }, low: { ar: 'التفاصيل الصغيرة ليست عيباً يمنعك من الاستمتاع بحياتك.', en: 'Tiny details never block a joyful life.' }, skipped: { ar: 'راجع محور الجسد والرياضة متى شئت.', en: 'Visit the Body & Movement axis anytime.' } } },
    { id: 'TC3-06', subscaleId: 'body_respect_in_mirror', reverse: true, situationTag: { ar: 'تضخيم العيب', en: 'Flaw Zoom' }, text: { ar: 'أركّز طويلاً على تفصيل واحد لا يعجبني في شكلي فأنسى كل ما يميّزني.', en: 'I zoom in so hard on one disliked feature that I forget everything great about me.' }, eduComment: { high: { ar: 'رؤية شاملة ومتزنة لجمالك الكامل.', en: 'Healthy wide-angle view of yourself.' }, moderate: { ar: 'تراجع خطوة عن المرآة وانظر للصورة الكاملة.', en: 'Step back and take in the full picture.' }, low: { ar: 'ميثاق التقبّل الكامل يساعدك على توسيع العدسة.', en: 'The Full Acceptance Charter widens that lens.' }, skipped: { ar: 'أنت لوحة كاملة لا نقطة واحدة.', en: 'You are a whole canvas, never one dot.' } } },
  ],
  evaluation: {
    high: { headline: { ar: 'مرآة صافية وثقة مستقلة عن الفلاتر', en: 'Clear Mirror Beyond Filters' }, body: { ar: 'تقرأ طباعك ومظهرك بواقعية واحترام حقيقيين.', en: 'You see traits and appearance with steady fairness.' } },
    moderate: { headline: { ar: 'وعي متنامٍ يحمي أصالتك اليومية', en: 'Growing Clarity Protecting Authenticity' }, body: { ar: 'القليل من الهدوء الرقمي سيُضاعف رضاك عن صورتك الحقيقية.', en: 'Less comparison noise deepens real self-respect.' } },
    low: { headline: { ar: 'وسّع العدسة: أنت أكثر بكثير من تفصيل واحد', en: 'Widen the Lens Beyond One Detail' }, body: { ar: 'راجع محور تقبّل التغيّرات الجسدية وتحدي فصل المقارنة عن الجسد.', en: 'Explore the Body & Movement axis and Comparison Reset.' } },
    unanswered: { headline: { ar: 'مرآة الطباع جاهزة', en: 'Trait Mirror Ready' }, body: { ar: 'أجب عن الأسئلة لاكتشاف خريطة الواقعي والرقمي.', en: 'Answer to compare your real and digital lens.' } },
  },
  openingThought: { ar: 'عدسة المقارنة تصغّر قوّتك؛ والمرآة الصافية تعيد لك حجمك الحقيقي.', en: 'Comparison shrinks strengths; a clear mirror restores your real size.' },
  openingLetter: (name, sex) => makeGenderLetter({
    female: { ar: `عزيزتي {name}، بين مرآة البيت وكاميرا الهاتف، قد تشعرين أحياناً أن عليكِ مطابقة صورة غير واقعية. هذا الفصل يساعدكِ على فصل ملامحكِ الطبيعية وطباعكِ الفريدة عن الفلاتر المؤقتة لتعيشي براحة وأصالة.`, en: `Dear {name}, between real mirrors and phone screens, unrealistic edits can feel heavy. This chapter helps protect your authentic traits and natural growth.` },
    male: { ar: `عزيزي {name}، يختصر الإنترنت أحياناً قيمة الشاب في شكل واحد أو أرقام متابعة، بينما حقيقتكَ أوسع وأجمل بكثير. هنا تستعيد تعريف نفسكَ من داخلكَ لا من شاشة مقارنة.`, en: `Dear {name}, feeds shrink worth to a single look or metric—your reality is far wider. Reclaim your self-definition from the inside out.` },
    neutral: { ar: `مرحباً {name}، اكتشاف طباعك الحقيقية يحرّرك من تقليد الصور المنتقاة ويقرّبك من خيارات تشبهك.`, en: `Dear {name}, knowing your real traits frees you from curated copies toward genuine choices.` },
  }, name, sex),
  bodyAxisBridge: { ar: 'مرتبط مباشرة بمحور **صورة الجسد والرياضة**: تقبّل البشرة والطول والصوت وتغيّرات النمو كعلامات حيوية طبيعية.', en: 'Linked directly to **Body Image & Movement**: honoring skin, height, voice, and energy as normal vitality.' },
  dialogueTitle: { ar: 'حوار: كاميرا الهاتف مقابل العين المنصفة', en: 'Dialogue: Phone Camera vs. Fair Eyes' },
  guidanceTalk: { ar: 'حتى الممثلين والرياضيين لا يشبهون صورهم المعدّلة في الصباح. احترامك لنفسك كما هي يمنحك حضوراً أهدأ وأقوى.', en: 'Even athletes and actors never look like morning edits. Real self-respect creates steadier presence.' },
  companionLetter: (name, sex) => makeGenderLetter({
    female: { ar: `يا {name}، أناقتكِ وحضوركِ يبدآن من طمأنينتكِ لا من تطبيق تعديل.`, en: `{name}, real presence starts in quiet ease—not an editing app.` },
    male: { ar: `يا {name}، هيبتكَ الحقيقية في اتزانكَ وأخلاقكَ لا في عضلة معدّلة بالضوء.`, en: `{name}, genuine strength lives in character and calm—not lighting tricks.` },
    neutral: { ar: `يا {name}، أصالتك هي أجمل ما يميّزك.`, en: `{name}, authenticity remains your strongest signature.` },
  }, name, sex),
  gentleDialogue: [
    { speaker: { ar: 'صوت المقارنة', en: 'Comparison Voice' }, line: { ar: 'الجميع يبدو أوسم أو أكثر ثقة مني في الصور.', en: 'Everyone looks more put-together than me online.' } },
    { speaker: { ar: 'صوت الواقع', en: 'Real Voice' }, line: { ar: 'أنا أقارن يومي العادي بلقطتهم المعدّلة؛ هذا ظلم لنفسي.', en: 'I am comparing my ordinary day to their edited second—not fair!' } },
  ],
  exercises: [
    { id: 'tc3-ex1', illustrationKey: 'teen_digital_detox', title: { ar: 'تنظيف قائمة المتابعة', en: 'Feed Hygiene Audit' }, duration: { ar: '5 دقائق', en: '5 min' }, goal: { ar: 'إبعاد الحسابات المثيرة للتوتر الجسدي.', en: 'Mute appearance-stress triggers.' }, steps: [{ ar: 'اكتم 3 حسابات تشعرك بالنقص.', en: 'Mute 3 comparison triggers.' }, { ar: 'أضف حساباً لمهارة أو رياضة واقعية.', en: 'Follow 1 skill or joyful movement page.' }], writePrompt: { ar: 'الحساب الإيجابي الجديد الذي اخترتُه هو...', en: 'One positive page I added is…' } },
    { id: 'tc3-ex2', illustrationKey: 'teen_acceptance_card', title: { ar: 'ثلاث صفات خارج المرآة', en: 'Three Non-Mirror Strengths' }, duration: { ar: '4 دقائق', en: '4 min' }, goal: { ar: 'توسيع تعريف الذات.', en: 'Widen self-worth beyond looks.' }, steps: [{ ar: 'اكتب 3 صفات أو مهارات تحبها فيك.', en: 'List 3 character strengths.' }, { ar: 'اختر واحدة لتطبيقها اليوم.', en: 'Use one intentionally today.' }], writePrompt: { ar: 'صفاتي التي لا تراها الكاميرا هي...', en: 'Three strengths cameras miss:' } },
  ],
  tipsTitle: { ar: 'مبادئ لحماية مرآتك', en: 'Mirror Protection Tips' },
  tips: [
    { ar: 'قلّل وقت التأمل النقدي في المرآة عند الإرهاق.', en: 'Skip harsh mirror checks when tired.' },
    { ar: 'اختر رياضة ترفع نشاطك لا تمارين مقارنة.', en: 'Pick movement for energy, not mirror envy.' },
  ],
  miniDialogues: [
    { situation: { ar: 'عند رؤية صورة مثالية', en: 'Seeing a curated photo' }, insteadOf: { ar: 'أحكم على شكلي.', en: 'Judge myself.' }, trySaying: { ar: '«هذه زاوية وإضاءة وتعديل، ليست يومهم الكامل».', en: '“Lighting and edits—not their full real day.”' } },
  ],
  story: {
    title: { ar: 'صورة المساء وضوء الصباح', en: 'Studio Glow vs. Morning Light' },
    body: { ar: 'رأى شاب ومصوّرة كيف تتغيّر ملامح الشخص نفسه بالكامل بمجرد تغيير عدسة الهاتف والإضاءة. أدركا أن اللوم القاسي للمرآة كان خطأً في العدسة لا في الإنسان.', en: 'Changing one lens angle reshaped the same face dramatically. Self-criticism often blames a person for a trick of the camera.' },
    moral: { ar: 'الرسالة: عدسة الكاميرا ليست حكماً على قيمتك.', en: 'Lesson: Camera lenses never decide your worth.' },
  },
  motivationalThoughts: [
    { ar: 'أختار الأصالة الهادئة على الكمال المزيّف.', en: 'I choose calm authenticity over edited perfection.' },
    { ar: 'جسدي موطن نموّي لا مسابقة عرض.', en: 'My body is my home for life, not a contest.' },
  ],
};

export const TEEN_CHAPTER_4: TeenFullChapterModule = {
  chapterNumber: 4,
  chapterId: 'emotional-intelligence',
  schemaKey: 'chapter_4',
  badge: { ar: 'الفصل 4 · الأدوار والحدود العاطفية', en: 'Chapter 4 · Emotional Boundaries' },
  title: { ar: 'تسمية المشاعر وحماية حدودك العاطفية', en: 'Naming Feelings & Emotional Boundaries' },
  subtitle: { ar: 'فهم موجات المزاج والأدوار بين الأسرة والأقران دون إرهاق', en: 'Navigating mood waves and roles without emotional burnout' },
  heroIllustration: 'teen_digital_detox',
  exerciseIllustration: 'teen_movement_week',
  linkBodyExercise: true,
  subscaleOrder: ['emotion_naming', 'emotional_boundary_clarity', 'mood_body_link'],
  subscales: {
    emotion_naming: { id: 'emotion_naming', label: { ar: 'تسمية الشعور بوضوح', en: 'Clear Feeling Naming' }, description: { ar: 'تمييز الغضب من الإحراج أو التعب أو القلق.', en: 'Telling anger apart from hurt, fatigue, or worry.' }, highNote: { ar: 'دقّة رائعة تهدّئ الشعور فور تسميته.', en: 'Sharp clarity calms intense feelings quickly.' }, moderateNote: { ar: 'تدرّب على التمييز بين «أشعر» و«أنا».', en: 'Keep separating “I feel” from “I am.”' }, lowNote: { ar: 'تسمية الشعور بكلمة بسيطة تخفف نصف ثقله.', en: 'Naming a feeling gently lifts half its weight.' } },
    emotional_boundary_clarity: { id: 'emotional_boundary_clarity', label: { ar: 'وضوح الحدود العاطفية', en: 'Emotional Boundary Clarity' }, description: { ar: 'عدم حمل مزاج الآخرين أو مسؤوليات تفوق طاقتك.', en: 'Avoiding carrying everyone else’s mood or stress.' }, highNote: { ar: 'تعاطف ناضج دون استنزاف نفسك.', en: 'Kind empathy without draining yourself.' }, moderateNote: { ar: 'انتبه حين ترضي الجميع على حساب راحتك.', en: 'Notice when pleasing others drains your rest.' }, lowNote: { ar: 'لست مسؤولاً عن إصلاح مزاج كل من حولك.', en: 'You are never responsible for fixing everyone’s mood.' } },
    mood_body_link: { id: 'mood_body_link', label: { ar: 'الوعي بصلة الجسد والمزاج', en: 'Mind–Body Mood Link' }, description: { ar: 'إدراك أثر النوم والطعام والحركة والهرمونات على المزاج.', en: 'Noticing how sleep, meals, movement, and biology shift mood.' }, highNote: { ar: 'ذكاء حيوي رائع يفسّر التقلّبات بلطف.', en: 'Smart body awareness keeps moods understandable.' }, moderateNote: { ar: 'اسأل: هل أنا غاضب حقاً أم متعب وجائع؟', en: 'Ask: “Am I upset, or just tired and hungry?”' }, lowNote: { ar: 'تغيّرات الطاقة الجسدية طبيعية؛ الحركة الخفيفة والنوم يعيدان التوازن.', en: 'Natural body shifts respond warmly to rest and movement.' } },
  },
  questions: [
    { id: 'TC4-01', subscaleId: 'emotion_naming', reverse: false, situationTag: { ar: 'لغة المشاعر', en: 'Emotion Words' }, text: { ar: 'أستطيع تحديد إن كنت أشعر بالتوتر أو الإحراج أو التعب بدلاً من قول «أنا متضايق فقط».', en: 'I can tell whether I feel tense, embarrassed, or tired instead of just “annoyed.”' }, eduComment: { high: { ar: 'مهارة ذهبية في تنظيم الانفعال.', en: 'A golden skill for calm regulation.' }, moderate: { ar: 'وسّع كلماتك لتصف الشعور بدقّة أكبر.', en: 'Keep adding exact feeling words.' }, low: { ar: 'وقفة 30 ثانية لتسمية الشعور تخفف حدّة التوتر.', en: 'A 30-second pause to name feelings lowers intensity.' }, skipped: { ar: 'كل شعور رسالة تستحق إنصاتاً لطيفاً.', en: 'Every feeling carries a useful cue.' } } },
    { id: 'TC4-02', subscaleId: 'emotion_naming', reverse: true, situationTag: { ar: 'كتمان', en: 'Bottling' }, text: { ar: 'أحبس مشاعري طويلاً ثم أتفاجأ بانفعال حاد على موقف بسيط.', en: 'I bottle feelings up until I suddenly snap over something small.' }, eduComment: { high: { ar: 'تفريغ صحي أولاً بأول.', en: 'Healthy steady expression!' }, moderate: { ar: 'الكتابة أو التحدّث مبكراً يمنع التراكم.', en: 'Journaling or talking early avoids buildup.' }, low: { ar: 'المشاعر المكتومة تبحث عن مخرج؛ شارك بهدوء قبل امتلاء الكوب.', en: 'Share gently before the cup overflows.' }, skipped: { ar: 'لا بأس بالفضفضة الآمنة.', en: 'Safe venting helps.' } } },
    { id: 'TC4-03', subscaleId: 'emotional_boundary_clarity', reverse: false, situationTag: { ar: 'حد عاطفي', en: 'Boundary' }, text: { ar: 'أميّز بين التعاطف مع صديق متعب وبين أن أحمل حزنه كله طوال اليوم.', en: 'I separate caring for a stressed friend from carrying all their heaviness myself.' }, eduComment: { high: { ar: 'حد عاطفي ناضج يحمي صداقتك وطاقتك.', en: 'Healthy boundary keeping friendship sustainable.' }, moderate: { ar: 'الدعم الصادق لا يطلب احتراقك.', en: 'Real support never asks you to burn out.' }, low: { ar: 'اسمع بلطف ثم عد لإيقاعك واطلب بالغاً عند الأمور الكبيرة.', en: 'Listen warmly, reset, and alert safe adults for heavy issues.' }, skipped: { ar: 'العناية بنفسك تزيد قدرتك على مساعدة غيرك.', en: 'Self-care strengthens true support.' } } },
    { id: 'TC4-04', subscaleId: 'emotional_boundary_clarity', reverse: true, situationTag: { ar: 'إرضاء زائد', en: 'Over-Pleasing' }, text: { ar: 'أقول «نعم» غالباً حتى عندما أكون منهكاً فقط لأتجنّب زعل الآخرين.', en: 'I often say “yes” even while exhausted just to avoid upsetting people.' }, eduComment: { high: { ar: 'حزم محترم يحفظ توازنك.', en: 'Respectful firmness protecting energy.' }, moderate: { ar: 'جرّب: «أعتذر اليوم، قد أستطيع غداً».', en: 'Try: “Can’t today—maybe tomorrow.”' }, low: { ar: 'تضحية متكررة تسبب إحباطاً صامتاً؛ حقك في الراحة مشروع.', en: 'Constant over-giving breeds silent burnout.' }, skipped: { ar: '«لا» الهادئة تصون الاحترام.', en: 'A calm “no” protects respect.' } } },
    { id: 'TC4-05', subscaleId: 'mood_body_link', reverse: false, situationTag: { ar: 'جسد ومزاج', en: 'Body–Mood' }, text: { ar: 'ألاحظ تأثير قلة النوم أو الجوع أو قلّة الحركة على تقلّب مزاجي اليومي.', en: 'I notice how low sleep, hunger, or sitting too long sway my daily mood.' }, eduComment: { high: { ar: 'فهم ذكي يربط الصحة النفسية بروتين الجسد.', en: 'Smart link between daily care and steady mood.' }, moderate: { ar: 'ابدأ بفحص الماء والنوم والحركة قبل الحكم على يومك.', en: 'Check water, sleep, and movement before judging your day.' }, low: { ar: 'التقلّب الجسدي لا يعني عيباً في شخصيتك؛ راجع خطة الحركة الواقعية.', en: 'Biological dips never mean failure—check the Movement Plan.' }, skipped: { ar: 'الجسد والعقل فريق واحد.', en: 'Body and mind work together.' } } },
    { id: 'TC4-06', subscaleId: 'mood_body_link', reverse: true, situationTag: { ar: 'لوم المزاج', en: 'Mood Blame' }, text: { ar: 'حين يتقلب مزاجي دون سبب كبير أعتقد فوراً أنني إنسان ضعيف أو غريب.', en: 'When my mood shifts unexpectedly I immediately assume I am weak or broken.' }, eduComment: { high: { ar: 'تفهّم لطيف لطبيعة التطوّر الحيوي.', en: 'Kind understanding of natural teen biology.' }, moderate: { ar: 'الهرمونات والنوم والضغط الدراسي عوامل بشرية طبيعية.', en: 'Hormones, sleep, and exams are ordinary human factors.' }, low: { ar: 'لا تلم شخصيتك على موجة عابرة؛ هدّئ جسدك وامضِ بلطف.', en: 'Never blame your worth for a passing wave.' }, skipped: { ar: 'تقلّب المزاج أمر طبيعي في هذه المرحلة.', en: 'Mood waves are normal in teen years.' } } },
  ],
  evaluation: {
    high: { headline: { ar: 'وعي عاطفي ناضج وحدود واضحة', en: 'Strong Emotional Clarity & Limits' }, body: { ar: 'تسمّي مشاعرك بدقّة وتربطها بوعي مع احتياجات {{yourBody}} دون استنزاف.', en: 'You name feelings clearly and link them wisely to physical needs.' } },
    moderate: { headline: { ar: 'ذكاء عاطفي جيد مع مساحة لتقوية «لا» الهادئة', en: 'Good Clarity & Growing Calm Boundaries' }, body: { ar: 'حافظ على فحص النوم والحركة قبل الحكم على يومك أو طاقتك.', en: 'Keep checking sleep and movement before judging rough days.' } },
    low: { headline: { ar: 'لطف أكبر مع موجات المزاج وحدودك', en: 'Gentler Care for Mood Waves & Limits' }, body: { ar: 'لا تحمل همّ الجميع وحدك، وطبّق استراحة قصيرة ومشي خفيف عند الضغط.', en: 'Take small movement breaks and protect your calm limits.' } },
    unanswered: { headline: { ar: 'فصل الحدود العاطفية جاهز', en: 'Emotional Boundaries Chapter Ready' }, body: { ar: 'أجب لتفعيل خريطة المشاعر وصلة الجسد بالمزاج.', en: 'Answer to map feelings and energy cues.' } },
  },
  openingThought: { ar: 'المشاعر ليست أوامر ولا أحكاماً؛ إنها إشارات لطيفة تخبرك بما تحتاجه.', en: 'Feelings are signals telling you what needs care—never verdicts.' },
  openingLetter: (name, sex) => makeGenderLetter({
    female: { ar: `عزيزتي {name}، في سنوات المراهقة قد يتبدّل مزاجكِ بسرعة بسبب الدراسة والنوم والتغيّرات الجسدية الطبيعية. هذا لا يعني أبداً أنكِ «مبالغة» أو ضعيفة؛ إنه يدعوكِ فقط إلى إنصات أهدأ وحدود تحمي طاقتكِ.`, en: `Dear {name}, school stress, sleep, and natural body shifts amplify mood waves. That never makes you “too much”—it invites gentle clarity and protective boundaries.` },
    male: { ar: `عزيزي {name}، تعلّم تسمية الشعور ليس بعيداً عن القوة؛ بل هو الذي يمنع الغضب المكبوت من تخريب يومكَ أو علاقاتكَ. اسمع ما يقوله جسدكَ قبل أن يتفاقم الضغط.`, en: `Dear {name}, naming feelings builds real strength—it prevents bottled tension from running your day. Listen to energy cues early.` },
    neutral: { ar: `مرحباً {name}، قراءة مشاعرك وصلتها بطاقتك الجسدية تمنحك هدوءاً أكبر وحدوداً أصح في المدرسة والمنزل والمنصات.`, en: `Dear {name}, reading feelings alongside physical energy builds calmer boundaries everywhere.` },
  }, name, sex),
  bodyAxisBridge: { ar: 'الحركة المعتدلة والنوم المنتظم يرفعان قدرتك على تنظيم التوتر أكثر من أي نقد ذاتي قاسٍ.', en: 'Regular gentle movement and steady sleep stabilize mood far better than self-criticism.' },
  dialogueTitle: { ar: 'حوار: ماذا أحتاج خلف هذا الغضب؟', en: 'Dialogue: What Sits Behind Tension?' },
  guidanceTalk: { ar: 'قبل أن تردّ على رسالة مستفزّة أو تنعزل، افحص ٣ أشياء: هل نمت جيداً؟ هل أكلت؟ هل أحتاج حركة ١٠ دقائق؟', en: 'Before snapping or withdrawing, check three cues: sleep, food, and 10 minutes of movement.' },
  companionLetter: (name, sex) => makeGenderLetter({
    female: { ar: `يا {name}، من حقّكِ أن تحمي طاقتكِ بلطف دون أن تشعري بالذنب.`, en: `{name}, protecting your energy kindly needs zero guilt.` },
    male: { ar: `يا {name}، القوي يعرف متى يتوقّف ليستعيد هدوءه لا متى يكتم تعبه.`, en: `{name}, strength knows when to pause and reset—never just bury fatigue.` },
    neutral: { ar: `يا {name}، الإنصات لمزاجك يمنحك قرارات أوضح.`, en: `{name}, listening early keeps decisions steadier.` },
  }, name, sex),
  gentleDialogue: [
    { speaker: { ar: 'الشعور المزدحم', en: 'Overwhelmed Voice' }, line: { ar: 'يبدو أن كل شيء يسوء اليوم!', en: 'Everything feels wrong today!' } },
    { speaker: { ar: 'الصوت الواعي', en: 'Clear Voice' }, line: { ar: 'ربما أنا فقط متعب وجائع ومضغوط بالامتحان؛ سأرتاح قليلاً وأعيد التقييم.', en: 'Maybe I am tired and stressed by exams—let me rest and recheck.' } },
  ],
  exercises: [
    { id: 'tc4-ex1', illustrationKey: 'teen_movement_week', title: { ar: 'فحص الطاقة السريع', en: 'Quick Energy Check' }, duration: { ar: '3 دقائق', en: '3 min' }, goal: { ar: 'ربط المزاج بالجسد.', en: 'Connect feelings to physical basics.' }, steps: [{ ar: 'اكتب الكلمة الأدق لشعورك.', en: 'Pick one exact feeling word.' }, { ar: 'راجع النوم والماء والحركة.', en: 'Check sleep, water, and movement.' }], writePrompt: { ar: 'ما أحتاجه الآن فعلاً هو...', en: 'What I genuinely need right now is…' } },
    { id: 'tc4-ex2', illustrationKey: 'teen_digital_detox', title: { ar: 'جملة الحدود الهادئة', en: 'Calm Boundary Line' }, duration: { ar: '4 دقائق', en: '4 min' }, goal: { ar: 'رفض التحميل الزائد باحترام.', en: 'Decline overload politely.' }, steps: [{ ar: 'فكّر بموقف استنزفك مؤخراً.', en: 'Recall one draining moment.' }, { ar: 'صُغ رداً محترماً وقصيراً.', en: 'Draft a short respectful line.' }], writePrompt: { ar: 'جملتي الهادئة القادمة ستكون...', en: 'My calm boundary line is…' } },
  ],
  tipsTitle: { ar: 'عادات ذكية لتنظيم المزاج', en: 'Smart Mood Habits' },
  tips: [
    { ar: 'التنفس البطيء ١ دقيقة يخفف حدّة الغضب فوراً.', en: 'One minute of slow breathing drops anger fast.' },
    { ar: 'مشي خفيف ١٥ دقيقة بعد المذاكرة ينعش التركيز.', en: 'A 15-minute post-study walk resets focus.' },
  ],
  miniDialogues: [
    { situation: { ar: 'صديق يشتكي باستمرار دون استماع', en: 'Constant venting friend' }, insteadOf: { ar: 'أتظاهر بالراحة وأحترق داخلياً.', en: 'Burn out quietly.' }, trySaying: { ar: '«أنا معك، لكن طاقتي متعبة اليوم؛ نتحدث غداً؟».', en: '“I care, and I’m low today—can we talk tomorrow?”' } },
  ],
  story: {
    title: { ar: 'ضبط الإضاءة قبل تغيير الصورة', en: 'Adjusting Light Before Blaming the Room' },
    body: { ar: 'ظنّ طالب أن يومه كلّه سيئ ثم اكتشف أنه لم ينم سوى ٤ ساعات ولم يشرب ماءً. بعد قيلولة قصيرة ومشي عشر دقائق تحسّن مزاجه تماماً.', en: 'One student thought everything was ruined—until realizing four hours of sleep and dehydration caused the storm. Rest and a short walk lifted the fog.' },
    moral: { ar: 'الرسالة: افحص احتياجات الجسد أولاً قبل لوم شخصيتك.', en: 'Lesson: Check body basics before blaming your character.' },
  },
  motivationalThoughts: [
    { ar: 'أفهم شعوري وأختار ردي بهدوء.', en: 'I notice my feeling and pick my response calmly.' },
    { ar: 'حدودي تحفظ لطفي للناس ولنفسي.', en: 'My boundaries keep kindness sustainable.' },
  ],
};

export const TEEN_CHAPTERS_0_TO_4: TeenFullChapterModule[] = [
  TEEN_CHAPTER_0,
  TEEN_CHAPTER_1,
  TEEN_CHAPTER_2,
  TEEN_CHAPTER_3,
  TEEN_CHAPTER_4,
];
