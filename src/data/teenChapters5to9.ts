import {
  makeGenderLetter,
  type TeenFullChapterModule,
} from './teenChapterTypes.ts';

export const TEEN_CHAPTER_5: TeenFullChapterModule = {
  chapterNumber: 5,
  chapterId: 'adolescence',
  schemaKey: 'chapter_5',
  badge: { ar: 'الفصل 5 · الهوية والأقران والجسد', en: 'Chapter 5 · Identity & Body' },
  title: { ar: 'تشكّل الهوية ومقاومة ضغط الأقران وتقبّل الجسد', en: 'Identity, Peer Pressure & Body Acceptance' },
  subtitle: { ar: 'قلب نسخة المراهقين: أن تكون نفسك بوعي وهدوء وثقة', en: 'Heart of the teen edition: grounded identity & self-respect' },
  heroIllustration: 'teen_body_balance',
  exerciseIllustration: 'teen_acceptance_card',
  linkBodyExercise: true,
  linkBullying: true,
  subscaleOrder: ['identity_stability', 'peer_pressure_resistance', 'self_body_reconciliation'],
  subscales: {
    identity_stability: {
      id: 'identity_stability', label: { ar: 'استقرار الهوية', en: 'Identity Stability' }, description: { ar: 'معرفة قيمك ومبادئك رغم تقلّب الآراء والمنصات.', en: 'Staying anchored in your values despite shifting trends.' },
      highNote: { ar: 'تملك بوصلة داخلية واضحة تعبّر عن {{yourself}} بصدق.', en: 'Clear inner compass expressing who you really are.' },
      moderateNote: { ar: 'تشكّل الهوية رحلة حيوية؛ خطواتك الهادئة تثبّتها.', en: 'Identity unfolds calmly through real choices.' },
      lowNote: { ar: 'لا تستعجل تعريف كل شيء؛ اكتشف قيمك خطوة بعد خطوة.', en: 'Explore values slowly—no rush to lock every label.' },
    },
    peer_pressure_resistance: {
      id: 'peer_pressure_resistance', label: { ar: 'مقاومة ضغط الأقران', en: 'Resisting Peer Pressure' }, description: { ar: 'القدرة على قول «لا» باحترام دون خوف من الإقصاء.', en: 'Saying a calm “no” without fearing exclusion.' },
      highNote: { ar: 'استقلالية قوية تحمي كرامتك وسمعتك.', en: 'Strong autonomy protecting dignity and choices.' },
      moderateNote: { ar: 'احفظ جملة قصيرة محايدة لتأجيل القرار عند الضغط.', en: 'Keep one calm stall line ready under pressure.' },
      lowNote: { ar: 'المجموعة التي تستفزّك لتخالف قيمك ليست بيئة أمان حقيقية.', en: 'Groups pushing against your values never offer real belonging.' },
    },
    self_body_reconciliation: {
      id: 'self_body_reconciliation', label: { ar: 'التصالح مع الذات والجسد', en: 'Reconciling With Self & Body' }, description: { ar: 'احتضان تغيّرات النمو وتفاصيل الجسد دون خجل أو مقارنة.', en: 'Embracing body shifts without shame or harsh comparison.' },
      highNote: { ar: 'تصالح صحي يجمع بين احترام الشكل وروتين الحركة الممتع.', en: 'Grounded body respect paired with enjoyable movement.' },
      moderateNote: { ar: 'ذكّر {{yourself}} أن كل جسم ينمو بسرعة مختلفة ومشروعة.', en: 'Remind yourself every body follows its own healthy pace.' },
      lowNote: { ar: 'خصّص وقتاً لمحور الجسد والرياضة وميثاق التقبّل الكامل.', en: 'Spend time with the Body & Movement axis and Acceptance Charter.' },
    },
  },
  questions: [
    { id: 'TC5-01', subscaleId: 'identity_stability', reverse: false, situationTag: { ar: 'بوصلة القيم', en: 'Values Compass' }, text: { ar: 'أستطيع تسمية مبدأين أو ثلاثة أتمسّك بها حتى لو اختلفت عن آراء مجموعتي.', en: 'I can name two or three principles I hold even when my group disagrees.' }, eduComment: { high: { ar: 'هوية متماسكة ونضج جميل!', en: 'Strong grounded identity!' }, moderate: { ar: 'كتابة قيمك تزيد وضوح قرارك.', en: 'Writing values sharpens decisions.' }, low: { ar: 'ابدأ باختيار قيمة واحدة تشبهك كالصدق أو الاحترام.', en: 'Start with one core value like honesty or respect.' }, skipped: { ar: 'قيمك هي هويتك الثابتة.', en: 'Values anchor identity.' } } },
    { id: 'TC5-02', subscaleId: 'identity_stability', reverse: true, situationTag: { ar: 'تلوّن لإرضاء الغير', en: 'Chameleon Shift' }, text: { ar: 'أغيّر رأيي ومظهري كثيراً مع كل مجموعة فقط لأُقبَل وأتفادى الانتقاد.', en: 'I keep shifting my opinions and look per group just to avoid criticism.' }, eduComment: { high: { ar: 'حضور أصيل ومطمئن!', en: 'Authentic reassuring presence!' }, moderate: { ar: 'التكيّف اللطيف جميل، لكن احتفظ بملامحك الأساسية.', en: 'Adapt kindly without erasing your core.' }, low: { ar: 'التقمّص المستمر يرهق؛ الصدق يجذب الأصدقاء الحقيقيين.', en: 'Masking tires you out; honesty draws real friends.' }, skipped: { ar: 'حقك أن تكون على طبيعتك.', en: 'Being real is your right.' } } },
    { id: 'TC5-03', subscaleId: 'peer_pressure_resistance', reverse: false, situationTag: { ar: 'رفض هادئ', en: 'Calm Refusal' }, text: { ar: 'أستطيع الانسحاب بهدوء من مزاح مؤذٍ أو تحدٍّ غير آمن يفرضه أقراني.', en: 'I can calmly step away from mean jokes or unsafe dares pushed by peers.' }, eduComment: { high: { ar: 'شجاعة هادئة تحمي {{yourDignity}} ومستقبلك.', en: 'Quiet courage protecting your dignity and future.' }, moderate: { ar: 'مغادرة المكان بهدوء أسهل من الجدال الطويل.', en: 'Walking away calmly beats long arguments.' }, low: { ar: 'الجرأة الحقيقية هي أن تحمي نفسك من الضغط لا أن ترضخ له.', en: 'True courage guards safety rather than obeying pressure.' }, skipped: { ar: 'راجع ملحق مناهضة التنمر للمزيد من الجمل العملية.', en: 'Check the Bullying Supplement for firm scripts.' } } },
    { id: 'TC5-04', subscaleId: 'peer_pressure_resistance', reverse: true, situationTag: { ar: 'خوف الاستبعاد', en: 'Fear of Left Out' }, text: { ar: 'أشارك أحياناً فيما لا أقتنع به خوفاً من أن أبدو مختلفاً أو غريباً.', en: 'I sometimes join things I dislike just to avoid looking different.' }, eduComment: { high: { ar: 'ثقة عالية تتحمل الاختلاف.', en: 'Strong ease standing apart when needed.' }, moderate: { ar: 'فكّر: «هل أندم على هذا بعد يومين؟».', en: 'Ask: “Will I regret this two days later?”' }, low: { ar: 'الاختلاف المحترم يكسبك احترام العقلاء.', en: 'Calm integrity earns lasting respect.' }, skipped: { ar: 'قيمتك أكبر من أي تحدٍّ عابر.', en: 'Worth outranks any passing dare.' } } },
    { id: 'TC5-05', subscaleId: 'self_body_reconciliation', reverse: false, situationTag: { ar: 'تقبّل النمو', en: 'Body Peace' }, text: { ar: 'أقبل تغيّرات جسدي الحالية وأسعى للعناية به بالرياضة والراحة لا باللوم.', en: 'I accept my current body shifts and care for it with movement and rest, not blame.' }, eduComment: { high: { ar: 'علاقة ناضجة جداً مع {{yourBody}}!', en: 'Wonderfully balanced care for your body!' }, moderate: { ar: 'استمر بخطوات بسيطة في جدول الحركة الواقعي.', en: 'Keep steady with your realistic weekly movement plan.' }, low: { ar: 'النمو لا يكتمل في يوم؛ رفقك اليوم يبني ثقتك غداً.', en: 'Growth takes time—kindness today builds trust tomorrow.' }, skipped: { ar: 'أنت تستحق احتراماً دائماً.', en: 'You deserve steady respect.' } } },
    { id: 'TC5-06', subscaleId: 'self_body_reconciliation', reverse: true, situationTag: { ar: 'مقارنة المظهر', en: 'Look Envy' }, text: { ar: 'تؤثّر مقارنة شكلي مع أقراني أو مشاهير المنصات على ثقتي وحضوري الاجتماعي.', en: 'Comparing my looks to peers or influencers shakes my confidence around others.' }, eduComment: { high: { ar: 'مناعة رائعة تحفظ هويتك متماسكة.', en: 'Strong confidence grounded beyond looks.' }, moderate: { ar: 'طبّق تحدي فصل المقارنة عن الجسد لمدة يومين.', en: 'Try the 48-hour Comparison Reset.' }, low: { ar: 'المقارنة الرقمية تسرق فرحة مرحلتك؛ عد إلى خطوتك الخاصة.', en: 'Comparison steals joy—come back to your own pace.' }, skipped: { ar: 'لكل إنسان جماله وتوقيته الخاص.', en: 'Everyone unfolds on a unique timeline.' } } },
  ],
  evaluation: {
    high: { headline: { ar: 'هوية متزنة وحضور واثق وتصالح جميل مع الجسد', en: 'Grounded Identity & Body Respect' }, body: { ar: 'تقاوم ضغط الأقران بهدوء وتعتزّ بتفرّدك وبإيقاع نمو {{yourBody}}.', en: 'You hold your values calmly while respecting your own growth pace.' } },
    moderate: { headline: { ar: 'هوية تتبلور بثقة واستقلالية', en: 'Identity Taking Clearer Shape' }, body: { ar: 'تعمّق ثقتك حين تفصل قيمتك عن التفاعل الرقمي وتحافظ على روتين حركة مريح.', en: 'Your steadiness grows as metrics matter less and daily care stays simple.' } },
    low: { headline: { ar: 'خطوتك الخاصة تستحق الحماية والرفق', en: 'Your Own Path Deserves Calm Care' }, body: { ar: 'استعن بميثاق التقبّل الكامل وبملحق مناهضة التنمر لتعزيز حدودك وحضورك.', en: 'Use the Acceptance Charter and Bullying Supplement to strengthen limits.' } },
    unanswered: { headline: { ar: 'فصل الهوية والجسد جاهز', en: 'Identity Chapter Ready' }, body: { ar: 'أجب لتفعيل خريطة الهوية والأقران والتصالح الجسدي.', en: 'Answer to map identity, peers, and body respect.' } },
  },
  openingThought: { ar: 'أن تكون نفسك بهدوء أعظم بكثير من أن تنجح في تقليد غيرك.', en: 'Being calmly yourself beats copying anyone else.' },
  openingLetter: (name, sex) => makeGenderLetter({
    female: { ar: `عزيزتي {name}، يتشابك في سنواتكِ هذه اكتشاف من تكونين مع تغيّر ملامح جسدكِ وضغوط المجموعات والمنصات. تذكّري أن هويتكِ ليست قالب تجميل ولا رأي عابر في دردشة؛ هويتكِ هي قيمكِ ومواهبكِ ولطفكِ واحترامكِ لنفسكِ.`, en: `Dear {name}, identity forms right alongside natural body changes and peer noise. You are never a filter or passing comment—you are your values, kindness, and steady self-respect.` },
    male: { ar: `عزيزي {name}، القوة في المراهقة لا تُقاس بتقليد الأقران أو السخرية أو المظهر المصطنع؛ بل بأن تعرف مبادئكَ وتحترم جسدكَ وتبني لياقتكَ وحضوركَ على إيقاعكَ الصادق.`, en: `Dear {name}, strength in teen years never comes from copying trends or mocking others—it grows from clear values, body respect, and steady personal progress.` },
    neutral: { ar: `مرحباً {name}، هذا الفصل هو قلب رحلتك: كيف تبني هوية مستقلة تحترم جسدك وتصمد بهدوء أمام ضغط الأقران.`, en: `Dear {name}, this core chapter builds grounded identity, body respect, and calm resistance to peer pressure.` },
  }, name, sex),
  bodyAxisBridge: { ar: 'مرتبط كلياً بمحور **صورة الجسد والرياضة كروتين حياة**: خطة الحركة الأسبوعية + فصل المقارنة عن الجسد + ميثاق التقبّل الكامل.', en: 'Directly paired with **Body Image & Movement**: Weekly Movement Plan, Comparison Reset, and Acceptance Charter.' },
  dialogueTitle: { ar: 'حوار: الانتماء الحقيقي مقابل الذوبان في المجموعة', en: 'Dialogue: Real Belonging vs. Blending In' },
  guidanceTalk: { ar: 'المجموعة الصحية تقبلك بملامحك واختلافك وتفرح بتطوّرك، أما الضغط المستمر للتحوّل لشخص آخر فهو علامة حدود تحتاج مراجعة.', en: 'Healthy circles accept who you are; endless pressure to shrink or fake means limits need care.' },
  companionLetter: (name, sex) => makeGenderLetter({
    female: { ar: `يا {name}، لستِ نسخة من أحد؛ اختلافكِ الهادئ هو أجمل ما يميّزكِ.`, en: `{name}, you were never meant to be a copy—your calm individuality shines.` },
    male: { ar: `يا {name}، الثبات على قيمكَ أمام الضغط هو الشجاعة الحقيقية.`, en: `{name}, standing steady on your values under pressure is real courage.` },
    neutral: { ar: `يا {name}، احترام ذاتك يصنع دوائر صداقة أصح وأدوم.`, en: `{name}, self-respect attracts healthier, lasting friendships.` },
  }, name, sex),
  gentleDialogue: [
    { speaker: { ar: 'ضغط الأقران', en: 'Peer Pressure' }, line: { ar: 'الجميع يوافق ويسخر، لا تكن مملاً!', en: 'Everyone is joking along—don’t be boring!' } },
    { speaker: { ar: 'هويتي الثابتة', en: 'My Grounded Voice' }, line: { ar: 'لا أشارك في السخرية، ومكانتي لا أشتريها بإيذاء أحد.', en: 'I skip mocking—I never buy belonging by hurting people.' } },
  ],
  exercises: [
    { id: 'tc5-ex1', illustrationKey: 'teen_acceptance_card', title: { ar: 'ميثاق التقبّل الكامل', en: 'Full Acceptance Charter' }, duration: { ar: '6 دقائق', en: '6 min' }, goal: { ar: 'تثبيت قيمة الجسد والهوية.', en: 'Anchor self-worth beyond looks.' }, steps: [{ ar: 'اكتب 3 أمور رائعة يتيحها لك جسدك.', en: 'List 3 daily gifts your body enables.' }, { ar: 'اكتب 3 قيم شخصية تحكم اختياراتك.', en: 'List 3 values guiding your choices.' }], writePrompt: { ar: 'ميثاقي الشخصي يبدأ بجملة: «أحترم تطوّري و...»', en: 'My charter begins: “I respect my growth and…”' } },
    { id: 'tc5-ex2', illustrationKey: 'teen_movement_week', title: { ar: 'عادة حركة لحب الذات', en: 'One Joyful Movement Habit' }, duration: { ar: '5 دقائق', en: '5 min' }, goal: { ar: 'جعل الرياضة تعبيراً عن العناية.', en: 'Make movement pure self-care.' }, steps: [{ ar: 'اختر رياضة تحبها فعلاً دون مقارنة.', en: 'Pick one movement you genuinely enjoy.' }, { ar: 'حدد ٣ أوقات قصيرة لها هذا الأسبوع.', en: 'Schedule 3 short sessions this week.' }], writePrompt: { ar: 'النشاط الذي يمنحني طاقة وراحة هو...', en: 'The activity that lifts my energy is…' } },
  ],
  tipsTitle: { ar: 'قواعد لهوية مستقلة ومريحة', en: 'Grounded Identity Tips' },
  tips: [
    { ar: 'المقارنة السريعة بالمظهر تطفئ الفضول؛ استبدلها بالتساؤل: ماذا أستطيع أن أتعلم؟', en: 'Swap looks comparison for curiosity about skills.' },
    { ar: 'الصديق الذي يحترم «لا» الهادئة كنز نادر.', en: 'A friend who respects a calm “no” is gold.' },
  ],
  miniDialogues: [
    { situation: { ar: 'تحدٍّ غير مريح مع المجموعة', en: 'Uncomfortable group dare' }, insteadOf: { ar: 'أجاريه خوفاً.', en: 'Go along nervously.' }, trySaying: { ar: '«لا يناسبني، سأمرّر هذه المرّة».', en: '“Not for me—I’ll pass this time.”' } },
  ],
  story: {
    title: { ar: 'النغمة الخاصة وسط الجوقة', en: 'One True Note in the Chorus' },
    body: { ar: 'ظنّت عازفة شابة أن عليها تقليد صوت أكبر زميلاتها كي تنجح. عندما شجّعها معلّمها على عزف نغمتها الصادقة انسجمت مع الفرقة كلها بصوت أجمل وأقوى.', en: 'A young musician tried copying louder peers until playing her own steady tone—which harmonized far better with everyone.' },
    moral: { ar: 'الرسالة: نغمتك الصادقة هي ما يُغني المجموعة لا التقليد.', en: 'Lesson: Your genuine voice enriches the circle far more than imitation.' },
  },
  motivationalThoughts: [
    { ar: 'هويتي تنمو من الداخل للخارج.', en: 'Identity grows from the inside out.' },
    { ar: 'جسدي وقيمي يستحقان احترامي الكامل.', en: 'My body and values both deserve respect.' },
  ],
};

export const TEEN_CHAPTER_6: TeenFullChapterModule = {
  chapterNumber: 6,
  chapterId: 'ext-em',
  schemaKey: 'chapter_6',
  badge: { ar: 'الفصل 6 · المسار والفضول والمثابرة', en: 'Chapter 6 · Curiosity & Growth' },
  title: { ar: 'وضوح المسار، الأهداف الصغيرة، والمرونة بعد الخطأ', en: 'Curiosity, Small Goals & Learning From Mistakes' },
  subtitle: { ar: 'تحويل الحيرة إلى تجارب صغيرة واقعية دون ضغط الكمال', en: 'Turning uncertainty into doable experiments beyond perfectionism' },
  heroIllustration: 'teen_growth_path',
  exerciseIllustration: 'teen_movement_week',
  linkBodyExercise: true,
  subscaleOrder: ['path_clarity_curiosity', 'small_goals_persistence', 'mistake_learning_flexibility'],
  subscales: {
    path_clarity_curiosity: { id: 'path_clarity_curiosity', label: { ar: 'وضوح المسار والفضول', en: 'Path Clarity & Curiosity' }, description: { ar: 'استكشاف الاهتمامات الدراسية والهوايات بانفتاح.', en: 'Exploring interests and study paths curiously.' }, highNote: { ar: 'فضول حي يفتح أمامك خيارات ثرية.', en: 'Active curiosity opens rich possibilities.' }, moderateNote: { ar: 'جرّب هوايات قصيرة لتتضح الصورة أكثر.', en: 'Small experiments sharpen direction.' }, lowNote: { ar: 'ليس مطلوباً حسم كل مستقبلك اليوم — ابدأ باهتمام واحد.', en: 'No rush to lock everything—pick one interest to try.' } },
    small_goals_persistence: { id: 'small_goals_persistence', label: { ar: 'مثابرة الأهداف الصغيرة', en: 'Small-Goal Persistence' }, description: { ar: 'تقسيم المهمات الكبيرة إلى خطوات يومية ممكنة.', en: 'Breaking big aims into steady small wins.' }, highNote: { ar: 'انضباط هادئ يبني ثقتك في قدرتك.', en: 'Steady habits build real self-trust.' }, moderateNote: { ar: 'خطوة ١٥ دقيقة يومياً تتفوق على خطط ضخمة مؤجّلة.', en: '15 daily minutes beat delayed giant plans.' }, lowNote: { ar: 'صغّر الهدف حتى يصبح أسهل من التسويف.', en: 'Shrink goals until starting feels effortless.' } },
    mistake_learning_flexibility: { id: 'mistake_learning_flexibility', label: { ar: 'مرونة التعلّم من الخطأ', en: 'Learning Flexibility' }, description: { ar: 'رؤية التعثّر معلومة مفيدة لا حكماً على قدراتك.', en: 'Treating setbacks as feedback rather than verdicts.' }, highNote: { ar: 'عقلية نمو مرنة تساعدك في الدراسة والرياضة.', en: 'Growth mindset powering school and sport alike.' }, moderateNote: { ar: 'استبدل «فشلت» بـ «تعلّمت ما يحتاج تعديلاً».', en: 'Swap “I failed” for “I found what to tweak.”' }, lowNote: { ar: 'كل متميّز تعثّر مراراً؛ اللطف عند الخطأ يعيدك أسرع.', en: 'Kindness after errors brings you back stronger.' } },
  },
  questions: [
    { id: 'TC6-01', subscaleId: 'path_clarity_curiosity', reverse: false, situationTag: { ar: 'فضول', en: 'Curiosity' }, text: { ar: 'أجرّب مواد أو مهارات جديدة بدافع الفضول لا بدافع الخوف فقط.', en: 'I explore new subjects or skills out of genuine curiosity, not just fear.' }, eduComment: { high: { ar: 'شغف حيّ يقودك لخيارات تشبهك.', en: 'Healthy curiosity leads to authentic paths.' }, moderate: { ar: 'خصّص ساعة أسبوعياً لهواية تغذي فضولك.', en: 'Reserve one weekly hour for curious play.' }, low: { ar: 'ابدأ بمقطع أو تجربة قصيرة في مجال يلفتك.', en: 'Try one tiny experiment in something intriguing.' }, skipped: { ar: 'الاستكشاف حقك في هذا العمر.', en: 'Exploration belongs to teen years.' } } },
    { id: 'TC6-02', subscaleId: 'path_clarity_curiosity', reverse: true, situationTag: { ar: 'حيرة ضاغطة', en: 'Pressure Lock' }, text: { ar: 'أشعر بشلل أو قلق شديد لأنني لم أحسم تخصصي ومستقبلي بعد.', en: 'I freeze with worry because I have not decided my exact future path yet.' }, eduComment: { high: { ar: 'هدوء رائع يحفظ مساحة التجربة.', en: 'Great calm keeping exploration open.' }, moderate: { ar: 'معظم البالغين غيّروا مسارهم مرة أو مرتين.', en: 'Most adults adjust paths while learning.' }, low: { ar: 'المستقبل يُكتشف بالمشي لا بالخوف الجامد.', en: 'Direction reveals itself by stepping forward.' }, skipped: { ar: 'الحيرة المبكرة طبيعية جداً.', en: 'Early uncertainty is completely normal.' } } },
    { id: 'TC6-03', subscaleId: 'small_goals_persistence', reverse: false, situationTag: { ar: 'استمرارية', en: 'Consistency' }, text: { ar: 'أقسم مهامي الدراسية أو الرياضية إلى خطوات يومية صغيرة يسهل إنجازها.', en: 'I break school or fitness goals into small daily steps I can actually do.' }, eduComment: { high: { ar: 'مفتاح الاستدامة والهدوء!', en: 'The true secret of sustainable progress!' }, moderate: { ar: 'قاعدة ٢٠ دقيقة مركّزة تصنع فرقاً.', en: '20 focused minutes move mountains.' }, low: { ar: 'ابدأ بأصغر خطوة لا تأخذ أكثر من ١٠ دقائق.', en: 'Pick a starter step under 10 minutes.' }, skipped: { ar: 'التدرّج أرحم من الضغط المفاجئ.', en: 'Pacing beats last-minute stress.' } } },
    { id: 'TC6-04', subscaleId: 'small_goals_persistence', reverse: true, situationTag: { ar: 'الكل أو لا شيء', en: 'All-or-Nothing' }, text: { ar: 'إذا فاتني يوم واحد من خطتي، أتركها كلها وأتوقف تماماً.', en: 'If I miss one single day of a plan, I tend to abandon the whole thing.' }, eduComment: { high: { ar: 'مرونة مثالية تحمي عاداتك!', en: 'Ideal flexibility protecting your habits!' }, moderate: { ar: 'العودة في اليوم التالي هي النجاح الحقيقي.', en: 'Showing up next day is the real win.' }, low: { ar: 'قاعدة «لا تتوقف يومين متتاليين» تحل هذه المشكلة.', en: 'Try “never skip twice” for effortless recovery.' }, skipped: { ar: 'الانقطاع العابر طبيعي.', en: 'Brief pauses happen to everyone.' } } },
    { id: 'TC6-05', subscaleId: 'mistake_learning_flexibility', reverse: false, situationTag: { ar: 'التعلّم', en: 'Feedback' }, text: { ar: 'أراجع أخطائي في الامتحان أو التمرين لأفهم الفكرة لا لأجلد نفسي.', en: 'I review exam or workout mistakes to learn—not to scold myself.' }, eduComment: { high: { ar: 'عقلية نمو واعية وناجحة!', en: 'Sharp, resilient growth mindset!' }, moderate: { ar: 'سؤال «ما الدرس الواحد هنا؟» يسهّل التقدّم.', en: 'Ask “What is one tweak for next time?”' }, low: { ar: 'الخطأ بيانات نافعة لا شهادة فشل.', en: 'Errors are data, never verdicts.' }, skipped: { ar: 'كل محاولة تبني مهارة جديدة.', en: 'Every try builds skill.' } } },
    { id: 'TC6-06', subscaleId: 'mistake_learning_flexibility', reverse: true, situationTag: { ar: 'خوف المحاولة', en: 'Fear of Trying' }, text: { ar: 'أتجنّب تجربة مهارات جديدة مخافة أن أخطئ أو أبدو مبتدئاً أمام الآخرين.', en: 'I avoid trying new skills for fear of looking clumsy as a beginner.' }, eduComment: { high: { ar: 'شجاعة جميلة تقبل مرحلة التعلّم!', en: 'Brave ease embracing beginner steps!' }, moderate: { ar: 'كل خبير كان مبتدئاً متردداً في يومه الأول.', en: 'Every master started as an awkward beginner.' }, low: { ar: 'ابدأ في مساحة مريحة مع صديق داعم أو بمفردك.', en: 'Practice privately first until confidence sparks.' }, skipped: { ar: 'حقك أن تتعلّم بهدوء.', en: 'Learn comfortably at your pace.' } } },
  ],
  evaluation: {
    high: { headline: { ar: 'فضول نشط ومثابرة واقعية ومرونة أمام الخطأ', en: 'Active Curiosity & Resilient Progress' }, body: { ar: 'تحوّل الأهداف الكبيرة إلى عادات صغيرة ممتعة وتستفيد من كل تجربة.', en: 'You turn big goals into doable habits and learn cleanly from errors.' } },
    moderate: { headline: { ar: 'خطوات طيبة تقوى بروتين بسيط ومرن', en: 'Good Momentum With Flexible Steps' }, body: { ar: 'استمر بقاعدة ١٥–٢٠ دقيقة ولا تتوقف عند أول يوم تفوته.', en: 'Stick to 15–20 minute blocks and jump right back after missed days.' } },
    low: { headline: { ar: 'لا تستعجل الكمال — خطوة صغيرة تكفي اليوم', en: 'Tiny Steps Beat Perfectionism' }, body: { ar: 'صغّر هدفك ليصبح ممتعاً سواء في المذاكرة أو الحركة الأسبوعية.', en: 'Shrink your next study or movement goal until starting feels light.' } },
    unanswered: { headline: { ar: 'فصل الفضول والمسار جاهز', en: 'Curiosity & Goals Ready' }, body: { ar: 'أجب لتخطيط خطواتك الصغيرة بواقعية.', en: 'Answer to map realistic small goals.' } },
  },
  openingThought: { ar: 'المسارات الواضحة تُكتشف بالمشي الهادئ لا بالوقوف القلق.', en: 'Clear paths appear by walking calmly—never freezing in worry.' },
  openingLetter: (name, sex) => makeGenderLetter({
    female: { ar: `عزيزتي {name}، ليس مطلوباً أن تعرفي كامل طريقكِ الآن. جرّبي بفضول، اختاري أهدافاً صغيرة، واذكري أن تعثّركِ في مادة أو تمرين ليس حكماً على ذكائكِ أبداً.`, en: `Dear {name}, you need not map every future turn today. Follow curiosity with small goals—stumbling never measures intelligence.` },
    male: { ar: `عزيزي {name}، المثابرة الحقيقية لا تعني الإرهاق اليومي بل الاستمرار المرن بأهداف صغيرة واضحة في الدراسة والرياضة والمهارات.`, en: `Dear {name}, true grit is never burnout—it is flexible consistency with doable daily steps in study, sport, and skills.` },
    neutral: { ar: `مرحباً {name}، الاستكشاف الهادئ وتقسيم الأهداف إلى خطوات قصيرة يجعلان التعلّم والحركة أكثر متعة ونجاحاً.`, en: `Dear {name}, calm curiosity and tiny daily steps make learning and movement truly sustainable.` },
  }, name, sex),
  bodyAxisBridge: { ar: 'قاعدة «لا تتوقف يومين متتاليين» تصلح تماماً لخطة الحركة الأسبوعية الواقعية دون ضغط.', en: '“Never skip twice” makes your Weekly Movement Plan effortless and guilt-free.' },
  dialogueTitle: { ar: 'حوار: العقلية المثالية مقابل عقلية الخطوة الصغيرة', en: 'Dialogue: Perfectionism vs. Small Steps' },
  guidanceTalk: { ar: 'عشرة دقائق يومياً من القراءة أو المشي تعادل أكثر بكثير من ثلاث ساعات متفرّقة مرة كل شهر.', en: 'Ten daily minutes of study or walking beats one exhausting marathon every few weeks.' },
  companionLetter: (name, sex) => makeGenderLetter({
    female: { ar: `يا {name}، كل محاولة صغيرة اليوم تبني ثقتكِ غداً.`, en: `{name}, every tiny try today stacks into real confidence tomorrow.` },
    male: { ar: `يا {name}، الاستمرار الهادئ يهزم الكمال المتقطّع كل مرة.`, en: `{name}, calm consistency beats brittle perfection every time.` },
    neutral: { ar: `يا {name}، التقدّم الصغير الحقيقي أفضل من الخطة المثالية المؤجّلة.`, en: `{name}, real tiny progress beats delayed perfection.` },
  }, name, sex),
  gentleDialogue: [
    { speaker: { ar: 'صوت التسويف', en: 'Delay Voice' }, line: { ar: 'لا أملك ساعة كاملة اليوم، سأؤجّل كل شيء.', en: 'No full hour today—I’ll skip it all.' } },
    { speaker: { ar: 'صوت المثابرة', en: 'Steady Voice' }, line: { ar: 'عشر دقائق مركّزة الآن تحافظ على الزخم وتكفيني.', en: 'Ten focused minutes keep the habit alive cleanly.' } },
  ],
  exercises: [
    { id: 'tc6-ex1', illustrationKey: 'teen_growth_path', title: { ar: 'سلّم الـ 3 خطوات', en: '3-Step Mini Ladder' }, duration: { ar: '5 دقائق', en: '5 min' }, goal: { ar: 'تحويل هدف كبير إلى 3 مهام صغيرة.', en: 'Break a big goal into 3 tiny steps.' }, steps: [{ ar: 'اختر هدفاً دراسياً أو مهارياً.', en: 'Pick one study or skill goal.' }, { ar: 'قسّمه لخطوات مدة كل منها 15 دقيقة.', en: 'Split into three 15-min steps.' }], writePrompt: { ar: 'الخطوة الأولى التي سأنجزها اليوم هي...', en: 'Step one I will finish today is…' } },
    { id: 'tc6-ex2', illustrationKey: 'teen_movement_week', title: { ar: 'مراجعة الخطأ بودّ', en: 'Friendly Error Review' }, duration: { ar: '4 دقائق', en: '4 min' }, goal: { ar: 'تحويل التعثّر لخطة تحسين.', en: 'Turn setbacks into tweaks.' }, steps: [{ ar: 'اكتب موقفاً لم ينجح كما أردت.', en: 'Note one thing that went off-plan.' }, { ar: 'استخرج تعديلاً عملياً واحداً.', en: 'Extract one clear adjustment.' }], writePrompt: { ar: 'التعديل الذكي الذي سأجرّبه المرة القادمة هو...', en: 'One smart tweak for next time:' } },
  ],
  tipsTitle: { ar: 'أدوات عملية للمثابرة الهادئة', en: 'Calm Persistence Tools' },
  tips: [
    { ar: 'اربط العادة الجديدة بوقت ثابت يومياً (مثل بعد العصر).', en: 'Attach new habits to a steady daily cue.' },
    { ar: 'احتفل بالإنجاز الصغير كما تحتفل بالنتيجة الكبرى.', en: 'Celebrate tiny wins genuinely.' },
  ],
  miniDialogues: [
    { situation: { ar: 'نتيجة امتحان أقل من المتوقع', en: 'Lower quiz score' }, insteadOf: { ar: 'أنا غبي أو فاشل.', en: 'I am bad at this.' }, trySaying: { ar: '«هذه الطريقة لم تنفع؛ سأجرّب تلخيصاً أو سؤال المعلّم».', en: '“That study tactic missed—let me test a smarter one.”' } },
  ],
  story: {
    title: { ar: 'قوة الدقائق العشر', en: 'The Power of Ten Minutes' },
    body: { ar: 'تعثّر شاب في حفظ لغة جديدة لأنه حاول دراسة ساعتين يومياً فانقطع سريعاً. حين بدّل خطته إلى ١٥ دقيقة يومية استمر ستة أشهر وأتقن أساسياتها بثقة.', en: 'One teen burned out chasing two-hour study marathons—then thrived for six straight months on 15 calm daily minutes.' },
    moral: { ar: 'الرسالة: الخطوة الصغيرة الثابتة تصنع نتائج مذهلة.', en: 'Lesson: Small steady steps create remarkable change.' },
  },
  motivationalThoughts: [
    { ar: 'لا بأس أن أبدأ مبتدئاً؛ المهم أن أبدأ.', en: 'Starting small beats waiting forever.' },
    { ar: 'الخطأ محطة تعلّم لا نهاية طريق.', en: 'Setbacks are exits to learn, not dead ends.' },
  ],
};

export const TEEN_CHAPTER_7: TeenFullChapterModule = {
  chapterNumber: 7,
  chapterId: 'attachment',
  schemaKey: 'chapter_7',
  badge: { ar: 'الفصل 7 · الصداقات والحدود والثقة', en: 'Chapter 7 · Bonds & Boundaries' },
  title: { ar: 'جودة الصداقة والحدود الشخصية والثقة المتبادلة', en: 'Quality Friendships, Boundaries & Trust' },
  subtitle: { ar: 'بناء علاقات صحية تصون كرامتك دون استنزاف أو سخرية', en: 'Growing warm circles anchored in respect and mutual trust' },
  heroIllustration: 'teen_acceptance_card',
  exerciseIllustration: 'teen_digital_detox',
  linkBodyExercise: true,
  linkBullying: true,
  subscaleOrder: ['friendship_quality', 'personal_boundaries', 'mutual_trust'],
  subscales: {
    friendship_quality: { id: 'friendship_quality', label: { ar: 'جودة الصداقة والارتباط', en: 'Friendship Quality' }, description: { ar: 'اختيار رفقة تحترمك وتفرح بتقدّمك.', en: 'Choosing peers who respect and cheer you on.' }, highNote: { ar: 'صداقات دافئة تعينك على النمو والهدوء.', en: 'Warm friendships nourishing growth and peace.' }, moderateNote: { ar: 'ميّز بين الصديق القريب وبين الرفقة العابرة.', en: 'Tell close safe friends apart from casual circles.' }, lowNote: { ar: 'صديق واحد محترم خير من مجموعة تقلّل من شأنك.', en: 'One loyal friend beats a group that shrinks you.' } },
    personal_boundaries: { id: 'personal_boundaries', label: { ar: 'الحدود الشخصية', en: 'Personal Boundaries' }, description: { ar: 'رفض السخرية من شكلك أو خصوصيتك بهدوء وحزم.', en: 'Holding clear limits on appearance jokes and privacy.' }, highNote: { ar: 'حدود واضحة تجعل العلاقات أكثر أماناً واحتراماً.', en: 'Clear limits keep friendships safe and balanced.' }, moderateNote: { ar: 'كرّر بهدوء ما تقبله وما لا تقبله في المزاح.', en: 'State calmly what jokes work and what do not.' }, lowNote: { ar: 'السكوت عن الإهانة يحفظ العلاقة ظاهرياً ويؤذيك داخلياً.', en: 'Silent tolerance hurts—calm limits protect dignity.' } },
    mutual_trust: { id: 'mutual_trust', label: { ar: 'الثقة المتبادلة', en: 'Mutual Trust' }, description: { ar: 'حفظ الأسرار والوفاء وتقدير الاعتذار الصادق.', en: 'Keeping confidences and honoring real apologies.' }, highNote: { ar: 'أمان علائقي رائع قائم على الصدق.', en: 'Strong relational safety grounded in honesty.' }, moderateNote: { ar: 'الثقة تُبنى تدريجياً بالمواقف لا بالكلمات.', en: 'Trust grows steadily through consistent actions.' }, lowNote: { ar: 'تحفظك المفهوم يزول عند التعامل مع أشخاص يحفظون سرك.', en: 'Caution softens naturally around trustworthy peers.' } },
  },
  questions: [
    { id: 'TC7-01', subscaleId: 'friendship_quality', reverse: false, situationTag: { ar: 'رفقة صحية', en: 'Healthy Circle' }, text: { ar: 'يفرح أصدقائي المقربون بنجاحي ويحترمون اختلافي دون سخرية قاسية.', en: 'My close friends celebrate my wins and respect differences without cruel teasing.' }, eduComment: { high: { ar: 'رفقة نادرة ومطمئنة، حافظ عليها.', en: 'Wonderful supportive circle—treasure it!' }, moderate: { ar: 'العلاقات تتفاوت؛ استثمر في الأكثر احتراماً.', en: 'Invest deeper in the most respectful bonds.' }, low: { ar: 'ابحث عن أنشطة ورياضات تجمعك بزملاء أكثر احتراماً.', en: 'Clubs and sports help you meet kinder peers.' }, skipped: { ar: 'أنت تستحق صداقة تشبه طيبتك.', en: 'You deserve kind loyalty.' } } },
    { id: 'TC7-02', subscaleId: 'friendship_quality', reverse: true, situationTag: { ar: 'إرهاق علائقي', en: 'Draining Tie' }, text: { ar: 'أشعر غالباً بالتوتر أو الخجل من شكلي بعد الجلوس مع بعض أصحابي.', en: 'I often feel tense or self-conscious about my looks after hanging out with certain peers.' }, eduComment: { high: { ar: 'إشارة رائعة أن محيطك مريح وآمن!', en: 'Great sign your circle feels safe and kind!' }, moderate: { ar: 'راقب أي كلام أو مقارنة تتكرر وتسبب الضيق.', en: 'Notice which repeated remarks spark tension.' }, low: { ar: 'شعورك بعد اللقاء دليل مهم؛ الحدود تحميك.', en: 'How you feel afterward is a vital cue—adjust limits.' }, skipped: { ar: 'الرفقة الآمنة ترفع طاقتك لا تستنزفها.', en: 'Safe friendships lift energy.' } } },
    { id: 'TC7-03', subscaleId: 'personal_boundaries', reverse: false, situationTag: { ar: 'حدود واضحة', en: 'Clear Limit' }, text: { ar: 'أستطيع أن أقول بهدوء «هذا المزاح عن شكلي أو خصوصيتي لا يعجبني».', en: 'I can calmly say “Jokes about my looks or privacy aren’t okay with me.”' }, eduComment: { high: { ar: 'حزم راقٍ يصنع احتراماً فورياً.', en: 'Elegant firmness earning real respect.' }, moderate: { ar: 'نبرة هادئة ثابتة أقوى من الغضب.', en: 'A steady calm tone carries real weight.' }, low: { ar: 'من حقك إيقاف التعليقات على الجسد؛ راجع محور الجسد وملحق التنمر.', en: 'Stopping body remarks is always your right.' }, skipped: { ar: 'حدودك تحرس كرامتك.', en: 'Limits guard dignity.' } } },
    { id: 'TC7-04', subscaleId: 'personal_boundaries', reverse: true, situationTag: { ar: 'صمت مجامل', en: 'Polite Silence' }, text: { ar: 'أضحك مجاملةً على تعليقات جارحة موجّهة لي حتى لا يقولوا عني حسّاساً.', en: 'I laugh along at hurtful jokes directed at me so I won’t be called sensitive.' }, eduComment: { high: { ar: 'وعي ناضج يحفظ {{yourDignity}} بوضوح.', en: 'Mature clarity shielding your dignity.' }, moderate: { ar: 'عدم الضحك أو تغيير الموضوع خطوة بسيطة وفعالة.', en: 'Skipping the laugh or pivoting already sets a cue.' }, low: { ar: 'لست حسّاساً؛ السخرية الجارحة خطأ وتستحق حداً واضحاً.', en: 'You are not “too sensitive”—mean teasing warrants a limit.' }, skipped: { ar: 'مشاعرك جديرة بالاحترام.', en: 'Your feelings deserve respect.' } } },
    { id: 'TC7-05', subscaleId: 'mutual_trust', reverse: false, situationTag: { ar: 'حفظ السر', en: 'Trustworthiness' }, text: { ar: 'أحفظ أسرار أصدقائي وصورهم الخاصة ولا أستخدمها أبداً في المزاح أو النشر.', en: 'I keep friends’ secrets and private photos safe—never using them for jokes or posts.' }, eduComment: { high: { ar: 'أمانة عالية تجعلك صديقاً يعتمد عليه.', en: 'Deep integrity making you a loyal friend.' }, moderate: { ar: 'تذكّر قبل مشاركة لقطة شاشة: الخصوصية أمانة.', en: 'Before sharing screenshots, honor privacy.' }, low: { ar: 'إفشاء السر يكسر الأمان في الدائرة كلها.', en: 'Breaking confidences damages trust everywhere.' }, skipped: { ar: 'الأمانة أساس الثقة المتبادلة.', en: 'Trust rests on real integrity.' } } },
    { id: 'TC7-06', subscaleId: 'mutual_trust', reverse: true, situationTag: { ar: 'حذر زائد', en: 'Closing Off' }, text: { ar: 'بسبب خيبة قديمة، أرفض الثقة بأي صديق جديد وأبقى بعيداً تماماً.', en: 'Because of past hurt, I refuse to trust any new friend and stay completely guarded.' }, eduComment: { high: { ar: 'انفتاح متوازن يقيس الأشخاص بمواقفهم.', en: 'Balanced openness trusting proven behavior.' }, moderate: { ar: 'الثقة المتدرجة خطوة أذكى من الإغلاق الكامل.', en: 'Gradual trust beats closing off completely.' }, low: { ar: 'شخص واحد خاب ظنك فيه لا يمثّل الجميع؛ امنح نفسك فرصة بطيئة آمنة.', en: 'One letdown never defines everyone—go slow safely.' }, skipped: { ar: 'الثقة تُبنى خطوة بخطوة.', en: 'Trust builds step by step.' } } },
  ],
  evaluation: {
    high: { headline: { ar: 'صداقات صحية وحدود واضحة وثقة متبادلة', en: 'Healthy Friendships & Clear Boundaries' }, body: { ar: 'تبني علاقات متوازنة تقوم على الأمانة والاحترام الكامل.', en: 'You cultivate safe bonds grounded in loyalty and respect.' } },
    moderate: { headline: { ar: 'أساس علائقي جيد ينضج بالحزم الهادئ', en: 'Solid Relational Base Growing Firmer' }, body: { ar: 'وضح حدودك في المزاح واحتفظ بخصوصيتك الرقمية بهدوء.', en: 'Hold clear limits around teasing and digital privacy.' } },
    low: { headline: { ar: 'تستحق دوائر صداقة أكثر أماناً واحتراماً', en: 'You Deserve Safer, Kinder Circles' }, body: { ar: 'انسحب من أي دائرة تعتمد على السخرية من المظهر، وتابع ملحق مناهضة التنمر.', en: 'Step back from mocking circles and check the Bullying Supplement.' } },
    unanswered: { headline: { ar: 'فصل الصداقات والحدود جاهز', en: 'Friendships Chapter Ready' }, body: { ar: 'أجب لرسم خريطة ثقتك وحدودك.', en: 'Answer to map friendships and limits.' } },
  },
  openingThought: { ar: 'الصداقة الحقيقية تمنحك أماناً لتكون طبيعياً لا خوفاً من السخرية.', en: 'Real friendship offers safety to be yourself—never fear of mockery.' },
  openingLetter: (name, sex) => makeGenderLetter({
    female: { ar: `عزيزتي {name}، في هذا العمر تصبح الصداقة مرآة مهمة لمشاعركِ. تذكّري أن الصديقات الحقيقيات يحفظن خصوصيتكِ ولا يعلّقن بقسوة على ملامح جسدكِ أو ملابسكِ. حدودكِ الهادئة تصفي دائرتكِ وتبقيكِ مطمئنة.`, en: `Dear {name}, true friends protect your privacy and never mock your changing body or style. Calm limits keep your circle genuinely safe.` },
    male: { ar: `عزيزي {name}، الرفقة الصحّية بين الشباب تقوم على الاحترام واللعب النظيف وحفظ السر، لا على التصيّد أو السخرية من الطول أو البنية أو الصوت.`, en: `Dear {name}, healthy brotherhood rests on respect, fair play, and privacy—never shaming height, build, or voice.` },
    neutral: { ar: `مرحباً {name}، اختيار الصداقات الآمنة ووضع حدود لطيفة أمام المزاح الجارح يمنحانك انتماءً حقيقياً ومريحاً.`, en: `Dear {name}, choosing respectful friends and gentle boundaries builds genuine, restful belonging.` },
  }, name, sex),
  bodyAxisBridge: { ar: 'تتعايش الأجسام المتنوّعة في الصداقة والرياضة الجماعية باحترام؛ أي سخرية من الشكل تتجاوز الحدود الصحية.', en: 'Healthy friendships and team sports honor diverse bodies; shaming looks crosses clear boundaries.' },
  dialogueTitle: { ar: 'حوار: المزاح اللطيف مقابل السخرية الجارحة', en: 'Dialogue: Real Humor vs. Hurting Jokes' },
  guidanceTalk: { ar: 'القاعدة الذهبية: إن كان الضحك على حساب شخص يشعر بالخجل، فهو ليس مزاحاً؛ بل إيذاء يحتاج توقفاً محترماً.', en: 'Golden rule: if someone shrinks in embarrassment, it is not humor—it is harm deserving a calm stop.' },
  companionLetter: (name, sex) => makeGenderLetter({
    female: { ar: `يا {name}، اختاري من ترتاح روحكِ معهنّ وتبقي فيهّنّ على سجيتكِ.`, en: `{name}, choose circles where your shoulders drop and you can simply be you.` },
    male: { ar: `يا {name}، الصديق الحقيقي سند في الواقع لا متفرّج في مجموعة دردشة.`, en: `{name}, a real friend stands steady offline—not just joking in a group chat.` },
    neutral: { ar: `يا {name}، الثقة تُقاس بالأمان لا بكثرة الأسماء.`, en: `{name}, measure friendship by safety, not headcount.` },
  }, name, sex),
  gentleDialogue: [
    { speaker: { ar: 'ضغط المزاح', en: 'Teasing Excuse' }, line: { ar: 'لا تكبّر الموضوع، كنا نمزح فقط!', en: 'Relax, we were only joking!' } },
    { speaker: { ar: 'صوتي الواعي', en: 'Clear Voice' }, line: { ar: 'أحب المزاح الذي يُضحك الجميع، لكن هذا التعليق لا يعجبني.', en: 'I like jokes everyone laughs at—this one is not okay.' } },
  ],
  exercises: [
    { id: 'tc7-ex1', illustrationKey: 'teen_acceptance_card', title: { ar: 'دائرة الثقة المتدرّجة', en: 'Trust Circles Map' }, duration: { ar: '5 دقائق', en: '5 min' }, goal: { ar: 'ترتيب درجات القرب والخصوصية.', en: 'Sort sharing levels safely.' }, steps: [{ ar: 'اكتب أسماء من تثق بهم في الأسرار.', en: 'Name trusted confidants.' }, { ar: 'حدّد ما يبقى خاصاً بك.', en: 'Note what stays private.' }], writePrompt: { ar: 'من أشاركهم تفاصيل حياتي بثقة هم...', en: 'People I share real trust with:' } },
    { id: 'tc7-ex2', illustrationKey: 'teen_digital_detox', title: { ar: 'جملة إيقاف التعليق الجارح', en: 'Teasing Stop Script' }, duration: { ar: '4 دقائق', en: '4 min' }, goal: { ar: 'تدريب رد هادئ غير تصعيدي.', en: 'Practice one calm boundary script.' }, steps: [{ ar: 'تخيّل تعليقاً متكرراً.', en: 'Picture one annoying joke.' }, { ar: 'اكتب جملة قصيرة تغلق الموضوع.', en: 'Write one crisp boundary line.' }], writePrompt: { ar: 'ردّي الهادئ المحترم سيكون...', en: 'My calm closing line is…' } },
  ],
  tipsTitle: { ar: 'علامات الصداقة الحقيقية', en: 'Signs of Real Friendship' },
  tips: [
    { ar: 'يحترمون وقت دراستك وراحتك ورياضتك.', en: 'They respect your study, sleep, and sport.' },
    { ar: 'يعتذرون بصدق عند الخطأ ولا يقلبون اللوم عليك.', en: 'They apologize honestly instead of flipping blame.' },
  ],
  miniDialogues: [
    { situation: { ar: 'مشاركة صديق سرّاً دون إذن', en: 'A friend leaked a secret' }, insteadOf: { ar: 'نشر سره انتقاماً.', en: 'Leak theirs back.' }, trySaying: { ar: '«ثقتي غالية؛ سأضع مسافة حتى نستعيد الاحترام».', en: '“Trust matters to me—I’ll keep distance until respect returns.”' } },
  ],
  story: {
    title: { ar: 'رفيق الجري على نفس الإيقاع', en: 'A Running Partner Who Keeps Your Pace' },
    body: { ar: 'كان شاب يحاول مسايرة أصدقاء يسخرون من بطئه، فكره الجري. عندما انضمّ لصديق يشجّعه على إيقاعه الواقعي استمتع بالرياضة وتطوّرت لياقته سريعاً.', en: 'Trying to keep up with mocking peers killed joy in running; joining one encouraging buddy revived both fitness and friendship.' },
    moral: { ar: 'الرسالة: الرفقة السليمة تجعل الطريق أخفّ وأجمل.', en: 'Lesson: Good company makes growth lighter.' },
  },
  motivationalThoughts: [
    { ar: 'الحدود الواضحة تصنع صداقات أصدق.', en: 'Clear boundaries build truer friendships.' },
    { ar: 'أمانة السر تاج الصداقة.', en: 'Privacy and loyalty crown real friendship.' },
  ],
};

export const TEEN_CHAPTER_8: TeenFullChapterModule = {
  chapterNumber: 8,
  chapterId: 'ext-pr',
  schemaKey: 'chapter_8',
  badge: { ar: 'الفصل 8 · الانتماء والتفرّد والمبادرة', en: 'Chapter 8 · Belonging & Initiative' },
  title: { ar: 'الانتماء الآمن وتقبّل التفرّد والمبادرة الرقمية', en: 'Safe Belonging, Uniqueness & Healthy Initiative' },
  subtitle: { ar: 'كيف تنتمي لمحيطك دون التنازل عن بصمتك الفريدة', en: 'Belonging warmly while celebrating what makes you unique' },
  heroIllustration: 'teen_identity_compass',
  exerciseIllustration: 'teen_digital_detox',
  linkBodyExercise: true,
  subscaleOrder: ['safe_belonging', 'embracing_uniqueness', 'social_digital_initiative'],
  subscales: {
    safe_belonging: { id: 'safe_belonging', label: { ar: 'الانتماء الآمن', en: 'Safe Belonging' }, description: { ar: 'الشعور بمكانة مريحة في المدرسة أو النادي أو الأسرة.', en: 'Finding steady spaces where you feel respected.' }, highNote: { ar: 'تنسجم بأمان مع بيئات تشجّعك.', en: 'You thrive inside supportive environments.' }, moderateNote: { ar: 'انضم لنشاط أو نادٍ يشبه اهتمامك.', en: 'Clubs matching interests boost safe belonging.' }, lowNote: { ar: 'الانتمـاء لا يُفرض — اختر مجتمعاً صغيراً آمناً يبدأ بزميل أو هواية.', en: 'Belonging grows step by step from one safe hobby or peer.' } },
    embracing_uniqueness: { id: 'embracing_uniqueness', label: { ar: 'تقبّل التفرّد', en: 'Embracing Uniqueness' }, description: { ar: 'رؤية اختلاف اهتماماتك أو وتيرة نموك ميزةً لا عيباً.', en: 'Seeing unique tastes and body pace as strengths.' }, highNote: { ar: 'اعتزاز هادئ بما يميّزك عن النسخ المتكررة.', en: 'Quiet pride in your authentic differences.' }, moderateNote: { ar: 'العالم يملّ من التشابه؛ تميّزك قيمة مضافة.', en: 'Your uniqueness brings color to every group.' }, lowNote: { ar: 'إخفاء تفردك يرهقك؛ أظهره بأمان مع من يحترمونه.', en: 'Share your real gifts gently with respectful people.' } },
    social_digital_initiative: { id: 'social_digital_initiative', label: { ar: 'المبادرة الاجتماعية والرقمية', en: 'Social & Digital Initiative' }, description: { ar: 'مبادرات لطيفة في المدرسة واستخدام إيجابي آمن للمنصات.', en: 'Kind real-life steps and respectful digital presence.' }, highNote: { ar: 'مبادرة واعية تبني أثراً طيباً ومستقلاً.', en: 'Thoughtful initiative creating positive ripples.' }, moderateNote: { ar: 'خطوة بسيطة مثل تحية أو مشاركة مفيدة تصنع فرقاً.', en: 'Simple gestures open warm connections.' }, lowNote: { ar: 'ابدأ برسالة طيبة أو مساهمة صغيرة في فريق رياضي أو دراسي.', en: 'Start tiny: one kind hello or team assist.' } },
  },
  questions: [
    { id: 'TC8-01', subscaleId: 'safe_belonging', reverse: false, situationTag: { ar: 'بيئة داعمة', en: 'Safe Space' }, text: { ar: 'أملك مساحة واحدة على الأقل (مدرسة، نادٍ، أسرة، هواية) أشعر فيها بالراحة والتقدير.', en: 'I have at least one space (school, club, home, hobby) where I feel valued.' }, eduComment: { high: { ar: 'انتماء داعم يغذّي ثقتك.', en: 'Supportive belonging fueling confidence.' }, moderate: { ar: 'عزّز وجودك في تلك المساحة.', en: 'Keep showing up where you feel safe.' }, low: { ar: 'ابدأ بتجربة نادٍ مدرسي أو نشاط رياضي هادئ.', en: 'Try one school club or light sport group.' }, skipped: { ar: 'الجميع يستحق مكاناً آمناً.', en: 'Everyone deserves safe belonging.' } } },
    { id: 'TC8-02', subscaleId: 'safe_belonging', reverse: true, situationTag: { ar: 'عزلة قاسية', en: 'Feeling Out' }, text: { ar: 'أشعر أحياناً أنني مختلف جداً ولن أجد أبداً مكاناً يشبهني.', en: 'I sometimes feel too different to ever fit in anywhere.' }, eduComment: { high: { ar: 'ثقة طيبة بتنوّع المجتمعات.', en: 'Healthy optimism about finding your people.' }, moderate: { ar: 'البيئة المناسبة توجد خارج دائرة الضغط الضيقة.', en: 'Your people exist beyond noisy peer groups.' }, low: { ar: 'لا تحكم على نفسك من فصل دراسي واحد؛ العالم واسع ومليء بمن يقدّرونك.', en: 'One classroom never represents the whole world.' }, skipped: { ar: 'أنت غير وحيد في هذا الشعور.', en: 'Many thoughtful teens feel this too.' } } },
    { id: 'TC8-03', subscaleId: 'embracing_uniqueness', reverse: false, situationTag: { ar: 'تفرّد', en: 'Uniqueness' }, text: { ar: 'أرى اختلاف اهتماماتي أو سرعتي في النمو جزءاً طبيعياً من تميّزي الشخصي.', en: 'I view my unique interests and growth pace as natural individuality.' }, eduComment: { high: { ar: 'اعتزاز جميل بعيد عن الغرور والمقارنة.', en: 'Grounded self-pride beyond envy.' }, moderate: { ar: 'اختلافك اليوم يبني بصمتك غداً.', en: 'Unique traits become strengths with time.' }, low: { ar: 'التنوّع يثري الحياة؛ لست مطالباً بأن تشبه الجميع.', en: 'Variety enriches life—never shrink to match.' }, skipped: { ar: 'تقبّل الذات بداية التفرّد.', en: 'Acceptance unlocks authentic voice.' } } },
    { id: 'TC8-04', subscaleId: 'embracing_uniqueness', reverse: true, situationTag: { ar: 'خجل الاختلاف', en: 'Hiding Gifts' }, text: { ar: 'أخفي هواياتي أو مظهري المختلف خشية أن يضحك عليها الآخرون.', en: 'I hide my hobbies or natural differences so people will not tease me.' }, eduComment: { high: { ar: 'حضور شجاع يحترم شخصيتك.', en: 'Brave presence honoring who you are.' }, moderate: { ar: 'شارك هوايتك أولاً مع صديق آمن.', en: 'Share passions first with safe allies.' }, low: { ar: 'إخفاء ما تحب يطفئ متعة عمرك؛ احمِ حدودك واختر جمهورك.', en: 'Guard boundaries while keeping passions alive.' }, skipped: { ar: 'هواياتك مصدر حيوية لا خجل.', en: 'Passions fuel vitality.' } } },
    { id: 'TC8-05', subscaleId: 'social_digital_initiative', reverse: false, situationTag: { ar: 'مبادرة إيجابية', en: 'Positive Lead' }, text: { ar: 'أبادر أحياناً بتحية زميل جديد أو مشاركة محتوى مفيد ومحترم عبر الإنترنت.', en: 'I take kind steps like greeting a new classmate or sharing respectful content online.' }, eduComment: { high: { ar: 'قيادة هادئة تُحسّن المناخ حولك!', en: 'Calm leadership brightening your spaces!' }, moderate: { ar: 'كلمة ترحيب قصيرة قد تنقذ يوم زميل.', en: 'One hello can transform someone’s week.' }, low: { ar: 'جرّب مبادرة صغيرة واحدة هذا الأسبوع.', en: 'Try one tiny kind initiative this week.' }, skipped: { ar: 'الأثر الطيب يبدأ صغيراً.', en: 'Good ripples start small.' } } },
    { id: 'TC8-06', subscaleId: 'social_digital_initiative', reverse: true, situationTag: { ar: 'مقارنة رقمية', en: 'Digital Envy' }, text: { ar: 'يجعلني تتبّع نجاحات ومظاهر الآخرين رقمياً أنسحب من المشاركة الواقعية.', en: 'Scrolling others’ curated lives makes me withdraw from real-world participation.' }, eduComment: { high: { ar: 'توازن ذكي بين الشاشة والواقع!', en: 'Smart balance between screen and life!' }, moderate: { ar: 'خصص وقتاً يومياً بلا هاتف للحركة أو الهواية.', en: 'Keep one phone-free block daily.' }, low: { ar: 'الحياة الحقيقية تُصنع بالمشاركة لا بالمشاهدة الصامتة.', en: 'Real joy grows by joining in, not watching feeds.' }, skipped: { ar: 'حضورك الواقعي أثمن من المشاهدة.', en: 'Real life outshines scrolling.' } } },
  ],
  evaluation: {
    high: { headline: { ar: 'انتماء آمن واعتزاز بالتفرّد ومبادرة راقية', en: 'Safe Belonging & Authentic Initiative' }, body: { ar: 'تبني جسوراً محترمة حضورياً ورقمياً دون أن تفقد بصمتك الخاصة.', en: 'You connect warmly online and off without losing your unique voice.' } },
    moderate: { headline: { ar: 'حضور متنامٍ تدعمه المبادرات الصغيرة', en: 'Growing Presence Through Small Steps' }, body: { ar: 'نشاط جماعي أو هواية ممتعة تفتح لك مساحات انتماء أكثر دفئاً.', en: 'One real-world club or sport widens safe belonging quickly.' } },
    low: { headline: { ar: 'مكانك المناسب موجود — ابدأ بخطوة آمنة', en: 'Your Circle Exists — Start Small' }, body: { ar: 'قلّل التصفّح السلبي وابدأ بالتقرّب من نشاط أو زميل يقدّر اختلافك.', en: 'Trim comparison feeds and step toward one respectful space.' } },
    unanswered: { headline: { ar: 'فصل الانتماء والتفرّد جاهز', en: 'Belonging Chapter Ready' }, body: { ar: 'أجب لتخطيط خطوتك الاجتماعية والرقمية القادمة.', en: 'Answer to map safe belonging and initiative.' } },
  },
  openingThought: { ar: 'الانتماء الصادق لا يطلب منك أن تصبح نسخة مكرّرة.', en: 'True belonging never asks you to erase yourself.' },
  openingLetter: (name, sex) => makeGenderLetter({
    female: { ar: `عزيزتي {name}، ليس من الضروري أن تشبهي «الترند» لتستحقّي التقدير. موهبتكِ وصوتكِ وملامحكِ الفريدة تمنح عالمكِ لوناً خاصاً وتفتح لكِ أبواب انتماء أصدق.`, en: `Dear {name}, you never need to chase trends to earn belonging. Your voice and natural pace bring real warmth to the right circles.` },
    male: { ar: `عزيزي {name}، المبادرة المحترمة في الفريق أو الفصل أو الفضاء الرقمي تُبرز قيادتكَ الهادئة دون حاجة للضجيج أو التفاخر بالمظهر.`, en: `Dear {name}, quiet respectful initiative in teams, class, or online reveals genuine leadership without loud flexing.` },
    neutral: { ar: `مرحباً {name}، تفرّدك قيمة مضافة حين يلتقي بمبادرة لطيفة ومحيط آمن يحترم الاختلاف.`, en: `Dear {name}, uniqueness shines brightest paired with kind initiative and safe circles.` },
  }, name, sex),
  bodyAxisBridge: { ar: 'المشاركة في نشاط رياضي مرن أو مشي جماعي تفتح انتماءً صحياً وتبعدك عن المقارنات الرقمية.', en: 'Flexible group movement opens real belonging far beyond social media comparison.' },
  dialogueTitle: { ar: 'حوار: التميّز أم الاندماج القسري؟', en: 'Dialogue: Uniqueness vs. Forced Blending' },
  guidanceTalk: { ar: 'ابدأ بحضور متدرّج في أماكن تحترم الاحترام واللعب النظيف والفضول، وخفف وقت المشاهدة الصامتة على الشاشة.', en: 'Show up steadily inside respectful hobbies and trim passive scrolling.' },
  companionLetter: (name, sex) => makeGenderLetter({
    female: { ar: `يا {name}، مبادرتكِ الصغيرة تصنع فارقاً أوسع مما تتوقّعين.`, en: `{name}, your small kind step ripples wider than you realize.` },
    male: { ar: `يا {name}، ثقتكَ باختلافكَ تهدّئ ضغط المقارنة فوراً.`, en: `{name}, owning your differences quiets comparison fast.` },
    neutral: { ar: `يا {name}، حضورك الحقيقي أدفأ من أي شاشة.`, en: `{name}, your real presence outshines any screen.` },
  }, name, sex),
  gentleDialogue: [
    { speaker: { ar: 'صوت التردّد', en: 'Shy Voice' }, line: { ar: 'ماذا لو لم يتقبّلوا هوايتي المختلفة؟', en: 'What if they don’t get my different hobby?' } },
    { speaker: { ar: 'صوت الانتماء', en: 'Belonging Voice' }, line: { ar: 'من يحترمني سيبقى سعيداً باهتمامي، وسأجد رفاقاً يشبهون شغفي.', en: 'Respectful peers welcome it—and I’ll find allies sharing my spark.' } },
  ],
  exercises: [
    { id: 'tc8-ex1', illustrationKey: 'teen_growth_path', title: { ar: 'مبادرة أسبوعية صغيرة', en: 'One Small Weekly Initiative' }, duration: { ar: '4 دقائق', en: '4 min' }, goal: { ar: 'بناء حضور واقعي إيجابي.', en: 'Grow calm real-life connection.' }, steps: [{ ar: 'اختر بادرة واحدة (تحية، انضمام لنشاط).', en: 'Pick one simple gesture or club visit.' }, { ar: 'نفّذها دون توقّع كمال.', en: 'Try it calmly without pressure.' }], writePrompt: { ar: 'مبادرتي اللطيفة هذا الأسبوع هي...', en: 'My small initiative this week is…' } },
    { id: 'tc8-ex2', illustrationKey: 'teen_digital_detox', title: { ar: 'مساحة رقمية إيجابية', en: 'Positive Digital Seed' }, duration: { ar: '3 دقائق', en: '3 min' }, goal: { ar: 'تحويل الأثر الرقمي لإيجابي.', en: 'Turn online habits constructive.' }, steps: [{ ar: 'شارك فكرة مفيدة أو تشجيعاً محترماً.', en: 'Share one helpful note or kind comment.' }, { ar: 'اقطع المقارنة بمؤقت قصير.', en: 'Set a short scroll limit.' }], writePrompt: { ar: 'الأثر الرقمي الذي أعتزّ بنشره هو...', en: 'The positive ripple I want online is…' } },
  ],
  tipsTitle: { ar: 'خطوات لانتماء مريح', en: 'Easy Belonging Tips' },
  tips: [
    { ar: 'المشاركة في رياضة أو عمل تطوعي تبني صداقات طبيعية.', en: 'Sports and volunteering spark natural friendships.' },
    { ar: 'كن أنت الشخص المرحّب؛ الألفة تبدأ منك.', en: 'Be the welcoming one—warmth starts there.' },
  ],
  miniDialogues: [
    { situation: { ar: 'رؤية زميل وحيد في الفسحة', en: 'A lone classmate at break' }, insteadOf: { ar: 'أتجاهل خجلاً.', en: 'Walk past awkwardly.' }, trySaying: { ar: '«مرحباً، هل تحب الجلوس أو المشي معنا؟».', en: '“Hey—want to walk or sit with us?”' } },
  ],
  story: {
    title: { ar: 'الحديقة متعددة الألوان', en: 'The Garden of Many Colors' },
    body: { ar: 'لو كانت كل زهرة في الحديقة بنفس اللون والطول لبدا المكان باهتاً. التنوّع في الهوايات والطباع والأجسام هو ما يصنع مجتمعاً حياً وجذاباً.', en: 'A garden with only identical flowers feels flat—diverse colors, heights, and shapes bring real beauty.' },
    moral: { ar: 'الرسالة: تفرّدك جزء لا يتجزّأ من جمال المكان.', en: 'Lesson: Your uniqueness completes the picture.' },
  },
  motivationalThoughts: [
    { ar: 'أنتمي بهدوء دون أن أمحو نفسي.', en: 'I belong calmly without erasing myself.' },
    { ar: 'مبادرة واحدة طيبة تغيّر مناخ يوم كامل.', en: 'One kind move shifts an entire day.' },
  ],
};

export const TEEN_CHAPTER_9: TeenFullChapterModule = {
  chapterNumber: 9,
  chapterId: 'coping',
  schemaKey: 'chapter_9',
  badge: { ar: 'الفصل 9 · تنظيم الضغط والتكيّف', en: 'Chapter 9 · Stress & Regulation' },
  title: { ar: 'الوعي المبكر بالانفعال والتهدئة وطلب الدعم', en: 'Early Emotional Cues, Calming & Asking for Help' },
  subtitle: { ar: 'أدوات عملية لإدارة ضغوط الامتحانات والعلاقات والجسد بهدوء', en: 'Practical calm tools for exams, peer stress, and daily energy' },
  heroIllustration: 'teen_movement_week',
  exerciseIllustration: 'teen_digital_detox',
  linkBodyExercise: true,
  subscaleOrder: ['early_emotion_awareness', 'self_soothing_regulation', 'expression_and_support'],
  subscales: {
    early_emotion_awareness: { id: 'early_emotion_awareness', label: { ar: 'الوعي المبكر بالانفعال', en: 'Early Emotion Awareness' }, description: { ar: 'التقاط إشارات التوتر الأولى في الجسد والأفكار.', en: 'Catching early stress cues in body and thought.' }, highNote: { ar: 'ترصد الإشارة مبكراً قبل أن تكبر الموجة.', en: 'Early detection keeps waves easy to ride.' }, moderateNote: { ar: 'راقب شدّ الكتفين أو تسارع الكلام كإشارة للتوقّف.', en: 'Watch tight shoulders or fast speech as cues.' }, lowNote: { ar: 'وقفة دقيقتين منتصف اليوم تكتشف الضغط مبكراً.', en: 'A 2-minute midday check catches tension early.' } },
    self_soothing_regulation: { id: 'self_soothing_regulation', label: { ar: 'التهدئة الذاتية', en: 'Self-Soothing Tools' }, description: { ar: 'تطبيق التنفس والحركة الخفيفة وتنظيم الشاشات عند الضغط.', en: 'Using breath, gentle movement, and screen breaks.' }, highNote: { ar: 'ترسانة عملية مريحة تعيد توازنك بسرعة.', en: 'Reliable toolkit restoring balance fast.' }, moderateNote: { ar: 'ثبّت أداتين سهلتين تستعملهما تلقائياً.', en: 'Keep two go-to calming moves handy.' }, lowNote: { ar: 'جرب ٤ ثوانٍ شهيق و٦ زفير مع مشي ١٠ دقائق.', en: 'Try 4-in/6-out breathing plus a 10-min walk.' } },
    expression_and_support: { id: 'expression_and_support', label: { ar: 'التعبير وطلب الدعم', en: 'Expression & Asking for Support' }, description: { ar: 'الحديث مع بالغ موثوق أو صديق آمن بدلاً من الانفجار أو العزلة.', en: 'Reaching out to safe adults or friends instead of isolating.' }, highNote: { ar: 'وعي ناضج يطلب المساعدة في الوقت المناسب.', en: 'Mature clarity asking for support early.' }, moderateNote: { ar: 'مشاركة الضغط تقسم ثقله إلى نصفين.', en: 'Sharing heaviness calmly cuts it in half.' }, lowNote: { ar: 'لا تتحمّل الأسابيع الثقيلة وحدك؛ مرشدك أو أسرتك شبكة أمان.', en: 'Never carry heavy weeks alone—invite safe help.' } },
  },
  questions: [
    { id: 'TC9-01', subscaleId: 'early_emotion_awareness', reverse: false, situationTag: { ar: 'رصد مبكر', en: 'Early Cue' }, text: { ar: 'أنتبه مبكراً إلى إشارات الضغط في جسدي (توتر الكتفين، تعب العين، قلّة الصبر).', en: 'I spot early stress cues in my body (tight shoulders, tired eyes, short patience).' }, eduComment: { high: { ar: 'استشعار رائع يمنع تراكم الضغط!', en: 'Sharp radar preventing burnout!' }, moderate: { ar: 'إشارة جسدية واحدة تكفي لطلب استراحة قصيرة.', en: 'One physical cue earns a quick reset.' }, low: { ar: 'تفقّد جسدك مرة واحدة بعد المدرسة كل يوم.', en: 'Do one quick body check after school daily.' }, skipped: { ar: 'الجسد يهمس قبل أن يصرخ.', en: 'Bodies whisper before shouting.' } } },
    { id: 'TC9-02', subscaleId: 'early_emotion_awareness', reverse: true, situationTag: { ar: 'مفاجأة الانفعال', en: 'Sudden Spike' }, text: { ar: 'لا ألاحظ أنني مضغوط إلا بعد أن أنفعل أو أصاب بصداع وإرهاق شديد.', en: 'I rarely notice stress until I blow up or crash exhausted.' }, eduComment: { high: { ar: 'متابعة مبكرة تحمي هدوءك!', en: 'Early pacing keeps calm steady!' }, moderate: { ar: 'استراحات قصيرة بين المهام تمنع الوصول للانفجار.', en: 'Tiny breaks prevent overload.' }, low: { ar: 'ضبط منبّه هادئ لـ 5 دقائق تمدّد وسط اليوم يصنع فرقاً.', en: 'A 5-minute stretch reminder helps hugely.' }, skipped: { ar: 'الراحة الوقائية أذكى من العلاج المتأخر.', en: 'Prevention beats crashing.' } } },
    { id: 'TC9-03', subscaleId: 'self_soothing_regulation', reverse: false, situationTag: { ar: 'أدوات تهدئة', en: 'Calm Toolkit' }, text: { ar: 'أستخدم الحركة الخفيفة أو التنفس العميق أو الكتابة عندما أحتاج تهدئة عقلي.', en: 'I use light movement, deep breathing, or journaling when my mind feels overloaded.' }, eduComment: { high: { ar: 'تنظيم ذاتي ممتاز يدعم صحتك كلّها!', en: 'Strong regulation supporting your whole week!' }, moderate: { ar: 'نوّع بين أداة جسدية (مشي) وذهنية (كتابة).', en: 'Mix one body reset and one writing reset.' }, low: { ar: 'ابدأ بخطة الحركة الأسبوعية الواقعية لتفريغ التوتر.', en: 'Use the Weekly Movement Plan to release stress.' }, skipped: { ar: 'أبسط الأدوات أكثرها فاعلية.', en: 'Simple tools work best.' } } },
    { id: 'TC9-04', subscaleId: 'self_soothing_regulation', reverse: true, situationTag: { ar: 'هروب للشاشة', en: 'Scroll Escape' }, text: { ar: 'حين أتوتر أهرب لساعات من التصفح الليلي فأستيقظ أكثر تعباً وضيقاً.', en: 'When stressed I escape into late-night scrolling and wake up even heavier.' }, eduComment: { high: { ar: 'انضباط ذكي يحمي نومك وطاقتك!', en: 'Smart habit protecting sleep and energy!' }, moderate: { ar: 'أبعد الهاتف ٣٠ دقيقة قبل النوم وجرّب فرق الصباح.', en: 'Park the phone 30 min before sleep.' }, low: { ar: 'الشاشة الليلية تزيد التوتر والمقارنة؛ استبدلها بماء دافئ وتمدّد.', en: 'Late feeds spike tension—swap in stretching and rest.' }, skipped: { ar: 'النوم الجيد أفضل تهدئة.', en: 'Real sleep resets everything.' } } },
    { id: 'TC9-05', subscaleId: 'expression_and_support', reverse: false, situationTag: { ar: 'طلب الدعم', en: 'Asking Help' }, text: { ar: 'حين يثقل عليّ أمر دراسي أو شخصي، أعبّر عنه لشخص أثق به بدلاً من الكتمان.', en: 'When school or personal stress gets heavy, I talk to someone trusted rather than hiding it.' }, eduComment: { high: { ar: 'وعي ناضج يبني شبكة أمان قوية!', en: 'Mature wisdom leaning on real support!' }, moderate: { ar: 'اختر بالغاً هادئاً أو مرشداً عند الضغط المتكرر.', en: 'Invite a calm adult when stress repeats.' }, low: { ar: 'الكلام الواضح يفرّغ الحمل ويفتح حلولاً عملية.', en: 'Speaking safely unlocks practical relief.' }, skipped: { ar: 'لست مضطراً للتحمل وحدك.', en: 'Never carry heaviness alone.' } } },
    { id: 'TC9-06', subscaleId: 'expression_and_support', reverse: true, situationTag: { ar: 'كتمان الوحدة', en: 'Silent Carry' }, text: { ar: 'أخجل من طلب المساعدة وأرى أن عليّ حل كل أزماتي بمفردي مهما كبرت.', en: 'I feel ashamed asking for help and think I must solve every problem alone.' }, eduComment: { high: { ar: 'قوّة حقيقية تفهم قيمة التعاون!', en: 'Real strength valuing support!' }, moderate: { ar: 'طلب النصيحة لا يلغي استقلاليتك.', en: 'Seeking advice keeps your autonomy intact.' }, low: { ar: 'أقوى الناس وأكثرهم نجاحاً يستشيرون ويطلبون العون عند الحاجة.', en: 'Resilient people lean on mentors and trusted help.' }, skipped: { ar: 'طلب الدعم علامة نضج.', en: 'Asking help signals maturity.' } } },
  ],
  evaluation: {
    high: { headline: { ar: 'إدارة ناضجة للضغط وأدوات تهدئة متكاملة', en: 'Strong Stress Regulation & Support' }, body: { ar: 'تقرأ إشارات التعب مبكراً وتستخدم الحركة والتنفس والدعم بفاعلية.', en: 'You spot stress early and anchor calm with movement, breath, and safe help.' } },
    moderate: { headline: { ar: 'أدوات جيدة تنضج بخطة نوم وحركة أوضح', en: 'Solid Toolkit Ready for Steadier Sleep' }, body: { ar: 'قلّل التصفّح الليلي واستعن بمشي قصير منتظم لإفراغ الضغط.', en: 'Trim late scrolling and lean on easy daily walks.' } },
    low: { headline: { ar: 'خفّف الحمل الآن — التهدئة وطلب الدعم حقك', en: 'Lighten the Load With Safe Support' }, body: { ar: 'لا تحمل الضغط وحدك؛ طبّق استراحة التنفس واستعن ببالغ موثوق أو مرشد.', en: 'Start with slow breathing and connect with a trusted adult or counselor.' } },
    unanswered: { headline: { ar: 'فصل تنظيم الضغط جاهز', en: 'Coping & Calm Chapter Ready' }, body: { ar: 'أجب لتفعيل أدوات التهدئة الذاتية.', en: 'Answer to map stress regulation tools.' } },
  },
  openingThought: { ar: 'الهدوء ليس غياب الضغوط؛ بل امتلاك مرساة صغيرة وسط الموج.', en: 'Calm is never the absence of waves—it is holding a small anchor.' },
  openingLetter: (name, sex) => makeGenderLetter({
    female: { ar: `عزيزتي {name}، بين ضغط الامتحانات والعلاقات وتغيّرات الجسد الطبيعية، قد يتراكم التوتر فجأة. هذا الفصل يمنحكِ أدوات تهدئة واقعية تحمي نومكِ ومزاجكِ وتذكّركِ أن طلب العون قرار شجاع.`, en: `Dear {name}, exams, peer pressure, and body shifts stack stress quickly. These real tools protect your sleep and remind you asking for support is brave.` },
    male: { ar: `عزيزي {name}، السيطرة الحقيقية لا تعني كبت الضغط؛ بل إفراغه بذكاء عبر الرياضة والتنفس والنوم والحديث الصادق مع من تثق بهم.`, en: `Dear {name}, real control is never bottling pressure—it is releasing stress smartly through movement, breath, sleep, and trusted talks.` },
    neutral: { ar: `مرحباً {name}، التقاط علامات الإرهاق مبكراً واستخدام أدوات تهدئة بسيطة يحفظان توازنك طوال العام.`, en: `Dear {name}, catching stress cues early and using simple resets protects calm all year.` },
  }, name, sex),
  bodyAxisBridge: { ar: 'الرياضة كروتين حياة ممتع (٢٠ دقيقة مشي أو تمدّد) من أقوى مضادات التوتر الطبيعية المأمونة.', en: 'Enjoyable routine movement (20 min walking or stretching) naturally lowers everyday tension.' },
  dialogueTitle: { ar: 'حوار: الضغط العالي مقابل التهدئة الذكية', en: 'Dialogue: High Tension vs. Smart Reset' },
  guidanceTalk: { ar: 'لا تنتظر العطلة كي ترتاح؛ خمس دقائق تهدئة كل يوم تمنع انهيار نهاية الأسبوع.', en: 'Never wait for vacation to rest—five daily reset minutes prevent burnout.' },
  companionLetter: (name, sex) => makeGenderLetter({
    female: { ar: `يا {name}، خذي نفساً عميقاً الآن؛ ما يقلقكِ قابل للتقسيم والحل خطوة خطوة.`, en: `{name}, take one slow breath—what worries you shrinks step by step.` },
    male: { ar: `يا {name}، استراحتكَ القصيرة اليوم تضاعف تركيزكَ وقوّتكَ غداً.`, en: `{name}, resting briefly today sharpens focus and strength tomorrow.` },
    neutral: { ar: `يا {name}، الهدوء يبدأ بخطوة جسدية صغيرة واحدة.`, en: `{name}, calm begins with one tiny physical reset.` },
  }, name, sex),
  gentleDialogue: [
    { speaker: { ar: 'الضغط المتراكم', en: 'Stress Loop' }, line: { ar: 'الوقت يضيق ولا أستطيع التوقّف!', en: 'Time is tight—I cannot stop!' } },
    { speaker: { ar: 'صوت التوازن', en: 'Balanced Voice' }, line: { ar: 'دقيقتان تنفّس وماء وتمدّد ستعيد تركيزي أسرع.', en: 'Two minutes of breath, water, and stretch will restore focus faster.' } },
  ],
  exercises: [
    { id: 'tc9-ex1', illustrationKey: 'teen_movement_week', title: { ar: 'قاعدة 4–6 للتهدئة', en: '4–6 Calming Breath' }, duration: { ar: '3 دقائق', en: '3 min' }, goal: { ar: 'تهدئة نبض التوتر سريعاً.', en: 'Settle tension rapidly.' }, steps: [{ ar: 'شهيق هادئ 4 ثوانٍ.', en: 'Inhale gently 4 seconds.' }, { ar: 'زفير بطيء 6 ثوانٍ × 5 مرات.', en: 'Exhale slowly 6 seconds × 5.' }], writePrompt: { ar: 'أين أشعر بتوتر أقل بعد التمرين؟', en: 'Where does tension drop afterward?' } },
    { id: 'tc9-ex2', illustrationKey: 'teen_digital_detox', title: { ar: 'ساعة النوم بلا شاشة', en: 'Screen-Free Sleep Hour' }, duration: { ar: 'قبل النوم', en: 'Bedtime' }, goal: { ar: 'تحسين النوم والطاقة.', en: 'Protect deeper rest and mood.' }, steps: [{ ar: 'ضع الهاتف بعيداً عن السرير.', en: 'Charge phone away from bed.' }, { ar: 'استبدله بقراءة خفيفة أو تمدّد.', en: 'Swap for light reading or stretch.' }], writePrompt: { ar: 'موعد نومي الواقعي هذا الأسبوع هو...', en: 'My realistic bedtime target is…' } },
  ],
  tipsTitle: { ar: 'أساسيات التكيّف اليومي', en: 'Daily Coping Basics' },
  tips: [
    { ar: 'المشي مع هواء نقي يعيد ضبط المزاج بسرعة.', en: 'Outdoor walking resets mood fast.' },
    { ar: 'اطلب الدعم عند تكرار الضيق لأسبوعين أو أكثر.', en: 'Seek safe support if heaviness lasts two weeks.' },
  ],
  miniDialogues: [
    { situation: { ar: 'قبل امتحان مهم', en: 'Before an important test' }, insteadOf: { ar: 'أرتبك وأقول نسيت كل شيء.', en: 'Panic saying I forgot it all.' }, trySaying: { ar: '«تنفّس بطيء ثم أبدأ بأسهل سؤال أولاً».', en: '“Slow breath—start with the easiest question first.”' } },
  ],
  story: {
    title: { ar: 'العدّاء الذي تعلّم الإيقاع', en: 'The Runner Who Learned Pacing' },
    body: { ar: 'انطلق عدّاء بكل طاقته في أول دقيقة فانهار قبل منتصف السباق. في المرة التالية حافظ على وتيرة هادئة وتنفّس منتظم ووصل خط النهاية مبتسماً.', en: 'Sprinting all-out early caused an early crash; steady pacing and breathing carried the runner smoothly across the finish line.' },
    moral: { ar: 'الرسالة: الإيقاع الهادئ يكمل الطريق، والضغط المفرط يقطعه.', en: 'Lesson: Steady pacing finishes the race.' },
  },
  motivationalThoughts: [
    { ar: 'أهدأ أولاً، ثم أفكر وأختار.', en: 'Settle first, then think and choose.' },
    { ar: 'النوم والحركة أساسا التوازن النفسي.', en: 'Sleep and movement anchor steady mood.' },
  ],
};

export const TEEN_CHAPTERS_5_TO_9: TeenFullChapterModule[] = [
  TEEN_CHAPTER_5,
  TEEN_CHAPTER_6,
  TEEN_CHAPTER_7,
  TEEN_CHAPTER_8,
  TEEN_CHAPTER_9,
];
