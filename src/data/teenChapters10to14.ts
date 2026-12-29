import {
  makeGenderLetter,
  type TeenFullChapterModule,
} from './teenChapterTypes.ts';

export const TEEN_CHAPTER_10: TeenFullChapterModule = {
  chapterNumber: 10,
  chapterId: 'ext-ab',
  schemaKey: 'chapter_10',
  badge: { ar: 'الفصل 10 · الامتنان وتقدير الجهد', en: 'Chapter 10 · Gratitude & Contentment' },
  title: { ar: 'الامتنان اليومي، تقدير الجهد، والرضا بلا مقارنة', en: 'Daily Gratitude, Effort & Comparison-Free Contentment' },
  subtitle: { ar: 'تقدير ما لديك وما أنجزته دون فخ المثالية والمقارنة الرقمية', en: 'Honoring your effort and blessings beyond comparison traps' },
  heroIllustration: 'teen_acceptance_card',
  exerciseIllustration: 'teen_digital_detox',
  linkBodyExercise: true,
  subscaleOrder: ['daily_gratitude', 'effort_appreciation', 'comparison_free_contentment'],
  subscales: {
    daily_gratitude: { id: 'daily_gratitude', label: { ar: 'الامتنان اليومي', en: 'Daily Gratitude' }, description: { ar: 'ملاحظة النعم واللحظات اللطيفة ووظائف الجسد اليومية.', en: 'Noticing everyday gifts and what your body enables.' }, highNote: { ar: 'عين تقديرية ترفع الرضا والهدوء اليومي.', en: 'Grateful awareness lifts everyday peace.' }, moderateNote: { ar: 'دوّن شيئاً صغيراً ممتنّاً له قبل النوم.', en: 'Note one small gift nightly.' }, lowNote: { ar: 'عند ضجيج السخط، تذكير واحد بسيط يعيد التوازن.', en: 'One simple gratitude note softens heavy comparison.' } },
    effort_appreciation: { id: 'effort_appreciation', label: { ar: 'تقدير الجهد', en: 'Effort Appreciation' }, description: { ar: 'احترام المحاولة والتعلّم لا النتيجة الكاملة فقط.', en: 'Valuing steady effort, not only final perfection.' }, highNote: { ar: 'تنصف نفسك وتكافئ التزامك الواقعي.', en: 'You treat your honest effort fairly.' }, moderateNote: { ar: 'قدّر خطواتك الصغيرة خلال الأسبوع.', en: 'Give credit to small weekly progress.' }, lowNote: { ar: 'التعب في الدراسة والرياضة يستحق تقديراً لا استنقاصاً.', en: 'Hard effort deserves respect even before peak results.' } },
    comparison_free_contentment: { id: 'comparison_free_contentment', label: { ar: 'الرضا بعيداً عن المقارنة', en: 'Comparison-Free Contentment' }, description: { ar: 'الطمأنينة لإيقاعك وشكل حياتك بعيداً عن سباق المنصات.', en: 'Peace with your own lane beyond social feeds.' }, highNote: { ar: 'قناعة واعية تحفظك من استنزاف المظاهر.', en: 'Grounded contentment shielding peace from hype.' }, moderateNote: { ar: 'كل مقارنة سريعة تسرق لحظة رضا حقيقية.', en: 'Every quick comparison steals present calm.' }, lowNote: { ar: 'توقّف اليوم عن قياس سعادتك بواجهة غيرك.', en: 'Stop measuring your day against curated highlights.' } },
  },
  questions: [
    { id: 'TC10-01', subscaleId: 'daily_gratitude', reverse: false, situationTag: { ar: 'امتنان الجسد', en: 'Body Gratitude' }, text: { ar: 'ألاحظ وأقدّر أشياء بسيطة يقدّمها لي جسدي ويومي (الحركة، النوم، الضحك، الطعام).', en: 'I notice and appreciate ordinary gifts like movement, rest, laughter, and meals.' }, eduComment: { high: { ar: 'امتنان عميق يبني سلاماً حقيقياً!', en: 'Deep gratitude building real calm!' }, moderate: { ar: 'الامتنان للوظائف الجسدية يخفّف نقد الشكل.', en: 'Thanking body function softens looks critique.' }, low: { ar: 'ابدأ كل مساء بشيء بسيط نجح اليوم.', en: 'Close each evening naming one small good thing.' }, skipped: { ar: 'الأشياء الصغيرة أساس الراحة.', en: 'Small gifts build real peace.' } } },
    { id: 'TC10-02', subscaleId: 'daily_gratitude', reverse: true, situationTag: { ar: 'تركيز النقص', en: 'Lack Focus' }, text: { ar: 'أركّز غالباً على ما ينقصني فأنسى تماماً ما أملكه بالفعل.', en: 'I mostly focus on what is missing and forget what I already have.' }, eduComment: { high: { ar: 'نظرة متوازنة وغنية بالرضا!', en: 'Rich, balanced perspective!' }, moderate: { ar: 'تذكّر ٣ نعم ثابتة في حياتك عند الضيق.', en: 'Recall 3 steady anchors when frustrated.' }, low: { ar: 'التركيز الدائم على النقص يستنزف الفرح؛ أعد توزيع انتباهك.', en: 'Shift attention gently back to real anchors.' }, skipped: { ar: 'الرضا مهارة تُدرَّب يومياً.', en: 'Contentment grows with practice.' } } },
    { id: 'TC10-03', subscaleId: 'effort_appreciation', reverse: false, situationTag: { ar: 'إنصاف الجهد', en: 'Fair Credit' }, text: { ar: 'أفخر بمجهودي والتزامي في الدراسة أو الرياضة حتى لو لم أحقق المركز الأول.', en: 'I take pride in my honest effort in school or sport even without finishing first.' }, eduComment: { high: { ar: 'نضج عالٍ يغذي استمراريتك!', en: 'Mature perspective keeping motivation alive!' }, moderate: { ar: 'النتيجة تتبع الجهد الثابت مع الوقت.', en: 'Results follow consistent effort.' }, low: { ar: 'إن لم تقدّر جهدك الصغير فسيثقل عليك الطريق.', en: 'Honoring small effort keeps you moving forward.' }, skipped: { ar: 'محاولتك الصادقة إنجاز بحد ذاتها.', en: 'Honest trying counts.' } } },
    { id: 'TC10-04', subscaleId: 'effort_appreciation', reverse: true, situationTag: { ar: 'استنقاص الذات', en: 'Discounting Wins' }, text: { ar: 'حين أنجح في شيء أقول فوراً «كان سهلاً أو مجرّد حظ» ولا أفرح به.', en: 'When I succeed I immediately dismiss it as “easy or lucky.”' }, eduComment: { high: { ar: 'تقدير متزن وعادل لنجاحاتك!', en: 'Fair ownership of real wins!' }, moderate: { ar: 'اسمح لنفسك بدقيقة فخر هادئ.', en: 'Allow one calm moment of pride.' }, low: { ar: 'دحض نجاحك يضعف الثقة؛ قل بهدوء: «تعبتُ واستحققتُ».', en: 'Say calmly: “I worked for this—it counts.”' }, skipped: { ar: 'افرح بخطواتك بإنصاف.', en: 'Celebrate progress honestly.' } } },
    { id: 'TC10-05', subscaleId: 'comparison_free_contentment', reverse: false, situationTag: { ar: 'رضا واقعي', en: 'Contentment' }, text: { ar: 'أستطيع أن أفرح بما أنجزه غيري دون أن أشعر بنقص في قيمتي أو مظهري.', en: 'I can celebrate others’ achievements without feeling less worthy or attractive.' }, eduComment: { high: { ar: 'طمأنينة عالية وروح جميلة!', en: 'Steady confidence and generous heart!' }, moderate: { ar: 'نجاح غيرك لا يقلّص فرصك.', en: 'Others’ wins never shrink yours.' }, low: { ar: 'افصل مسارك عن غيرك؛ لكل زهرة موسم تفتّحها.', en: 'Everyone blooms in a different season.' }, skipped: { ar: 'لا سباق يجمع جميع البشر.', en: 'Nobody shares the exact same race.' } } },
    { id: 'TC10-06', subscaleId: 'comparison_free_contentment', reverse: true, situationTag: { ar: 'غيرة المقارنة', en: 'Comparison Sting' }, text: { ar: 'يُفسد يومي أن أرى شخصاً في عمري يبدو أغنى أو أجمل أو أسرع تطوّراً.', en: 'Seeing peers who seem wealthier, prettier, or faster can ruin my whole day.' }, eduComment: { high: { ar: 'مناعة نفسية تحرس صفاء يومك!', en: 'Strong peace protecting your day!' }, moderate: { ar: 'اكتم مصادر المقارنة مؤقتاً وركّز على يومك.', en: 'Mute triggers and return to your lane.' }, low: { ar: 'طبّق تمرين فصل المقارنة عن الجسد وميثاق التقبّل.', en: 'Use the Comparison Reset and Acceptance Charter.' }, skipped: { ar: 'قيمتك مستقلة تماماً عن غيرك.', en: 'Worth stands independently.' } } },
  ],
  evaluation: {
    high: { headline: { ar: 'امتنان عميق وتقدير عادل للجهد ورضا هادئ', en: 'Deep Gratitude & Grounded Contentment' }, body: { ar: 'تحمي راحتك من فخ المقارنة وتحتفي بنموّك اليومي بواقعية.', en: 'You shield peace from comparison while honoring real effort.' } },
    moderate: { headline: { ar: 'توازن طيب يقوّيه توثيق الإنجازات الصغيرة', en: 'Steady Contentment Growing Stronger' }, body: { ar: 'أضف سطر امتنان مسائي واحداً لتثبيت هذه النظرة.', en: 'One nightly gratitude line locks this calm lens in.' } },
    low: { headline: { ar: 'امنح جهدك ويومك إنصافاً لا مقارنة', en: 'Give Your Real Effort Fair Credit' }, body: { ar: 'قلّل ضجيج المنصات وابدأ ببطاقة امتنان لوظائف {{yourBody}} وجهودك.', en: 'Lower comparison feeds and thank your body and effort daily.' } },
    unanswered: { headline: { ar: 'فصل الامتنان والرضا جاهز', en: 'Gratitude Chapter Ready' }, body: { ar: 'أجب لرسم خريطة رضاك وتقديرك لجهدك.', en: 'Answer to map gratitude and contentment.' } },
  },
  openingThought: { ar: 'الرضا ليس التوقف عن الطموح؛ بل التوقف عن إهانة ما تملك.', en: 'Contentment never stops growth—it stops insulting what you already hold.' },
  openingLetter: (name, sex) => makeGenderLetter({
    female: { ar: `عزيزتي {name}، حين تنصفين جهدكِ وتشكرين جسدكِ على حيويته، يخفت فوراً صوت المقارنة الرقمية القاسي وتعودين إلى طمأنينة تشبهكِ.`, en: `Dear {name}, crediting real effort and thanking your body quiets harsh comparison feeds fast.` },
    male: { ar: `عزيزي {name}، الرضا الواقعي لا يضعف طموحكَ؛ بل يمنحكَ قاعدة صلبة تتقدّم منها في الدراسة والرياضة بعيداً عن سباق المظاهر.`, en: `Dear {name}, grounded contentment fuels—never weakens—steady ambition in school and sport.` },
    neutral: { ar: `مرحباً {name}، تقدير الجهد اليومي والامتنان الهادئ يحرّرانك من سباق المقارنة المرهق.`, en: `Dear {name}, honoring effort and daily gratitude frees you from exhausting comparison.` },
  }, name, sex),
  bodyAxisBridge: { ar: 'امتنانك لقدرة جسدك على المشي والتعلّم والنوم يقلّل فوراً التوتر من تفاصيل الشكل العابرة.', en: 'Thanking what your body does every day softens fixation on passing mirror details.' },
  dialogueTitle: { ar: 'حوار: المقارنة السريعة مقابل التقدير الواقعي', en: 'Dialogue: Comparison vs. Fair Credit' },
  guidanceTalk: { ar: 'اسأل كل مساء: «ما الجهد الواحد الذي قمت به اليوم وأفخر به؟».', en: 'Ask each night: “What is one honest effort I made today?”' },
  companionLetter: (name, sex) => makeGenderLetter({
    female: { ar: `يا {name}، تقديركِ لنعمكِ الصغيرة يصنع سكينة لا يشتريها أي مقارنة.`, en: `{name}, cherishing small anchors brings peace comparison can never buy.` },
    male: { ar: `يا {name}، فخركَ بالتزامكَ الهادئ أثمن من أي إعجاب عابر.`, en: `{name}, pride in steady commitment outranks passing applause.` },
    neutral: { ar: `يا {name}، خطواتك الصغيرة تستحق التقدير دائماً.`, en: `{name}, tiny real steps always merit credit.` },
  }, name, sex),
  gentleDialogue: [
    { speaker: { ar: 'المقارنة', en: 'Comparison' }, line: { ar: 'انظر كيف وصل غيرك أسرع منك!', en: 'Look how much faster they moved!' } },
    { speaker: { ar: 'الرضا الواقعي', en: 'Contentment' }, line: { ar: 'مبروك لهم؛ وأنا فخور بتقدّمي الهادئ مقارنة بنفسي أمس.', en: 'Good for them—and I value my steady step past yesterday.' } },
  ],
  exercises: [
    { id: 'tc10-ex1', illustrationKey: 'teen_acceptance_card', title: { ar: 'سطر الامتنان المسائي', en: 'Nightly Gratitude Line' }, duration: { ar: '3 دقائق', en: '3 min' }, goal: { ar: 'ترسيخ الرضا الواقعي.', en: 'Build daily contentment.' }, steps: [{ ar: 'اكتب نعمة واحدة في يومك.', en: 'Name one real gift today.' }, { ar: 'اكتب جهداً واحداً تحترمه فيك.', en: 'Credit one honest effort.' }], writePrompt: { ar: 'أنا ممتنّ اليوم لـ...', en: 'Today I appreciate…' } },
    { id: 'tc10-ex2', illustrationKey: 'teen_digital_detox', title: { ar: 'فصل المقارنة ليوم واحد', en: 'One-Day Comparison Pause' }, duration: { ar: 'يوم واحد', en: '1 day' }, goal: { ar: 'تجربة راحة العقل من السباق.', en: 'Feel peace without comparison.' }, steps: [{ ar: 'تجنّب تصفّح حسابات المظاهر ليوم.', en: 'Skip look-focused feeds for 24h.' }, { ar: 'استبدلها بنشاط تحبّه.', en: 'Swap for movement or craft.' }], writePrompt: { ar: 'كيف بدا يومي دون مقارنة؟', en: 'How did a comparison-free day feel?' } },
  ],
  tipsTitle: { ar: 'مفاتيح الرضا المتوازن', en: 'Balanced Contentment Keys' },
  tips: [
    { ar: 'المقارنة العادلة الوحيدة هي مع نفسك قبل شهر.', en: 'Compare only to yourself last month.' },
    { ar: 'اشكر جسدك على قوته لا على مظهره فقط.', en: 'Thank your body for capability, not just looks.' },
  ],
  miniDialogues: [
    { situation: { ar: 'بعد إنجاز خطوة بسيطة', en: 'After a small win' }, insteadOf: { ar: 'تجاهلها.', en: 'Brush it off.' }, trySaying: { ar: '«أحسنت؛ خطوة صادقة تضاف لرصيدي».', en: '“Nice work—another honest step banked.”' } },
  ],
  story: {
    title: { ar: 'دفتر الخطوات الصغير', en: 'The Small Steps Notebook' },
    body: { ar: 'شعرت طالبة أنها لا تتقدّم لأنها تقارن نفسها بأولى الصف. حين بدأت بتسجيل خطواتها الأسبوعية اكتشفت أنها أتمّت عشرات المهارات الجديدة خلال فصل واحد.', en: 'Tracking weekly personal steps showed one teen dozens of real wins hidden behind constant comparison.' },
    moral: { ar: 'الرسالة: قياس تقدّمك الذاتي يكشف لك حجم إنجازك الحقيقي.', en: 'Lesson: Personal tracking reveals real growth.' },
  },
  motivationalThoughts: [
    { ar: 'الامتنان يصنع هدوءاً يرافقني كل يوم.', en: 'Gratitude builds calm that lasts.' },
    { ar: 'جهدي الصادق يستحق فخراً هادئاً.', en: 'Honest effort merits quiet pride.' },
  ],
};

export const TEEN_CHAPTER_11: TeenFullChapterModule = {
  chapterNumber: 11,
  chapterId: 'values',
  schemaKey: 'chapter_11',
  badge: { ar: 'الفصل 11 · التعاطف والإنصات والرحمة', en: 'Chapter 11 · Empathy & Values' },
  title: { ar: 'التعاطف الواعي، الإنصات المتوازن، والرحمة بحدود آمنة', en: 'Mindful Empathy, Listening & Safe Compassion' },
  subtitle: { ar: 'قيمك الإنسانية التي تنفع الآخرين دون أن تستنزفك', en: 'Living kind values warmly without burning yourself out' },
  heroIllustration: 'teen_acceptance_card',
  exerciseIllustration: 'teen_identity_compass',
  linkBodyExercise: true,
  subscaleOrder: ['mindful_empathy', 'balanced_listening', 'safe_compassion'],
  subscales: {
    mindful_empathy: { id: 'mindful_empathy', label: { ar: 'التعاطف الواعي', en: 'Mindful Empathy' }, description: { ar: 'فهم مشاعر الآخرين وتنوّع أجسامهم وظروفهم باحترام.', en: 'Understanding peers’ feelings and realities respectfully.' }, highNote: { ar: 'قلب يقظ يحترم تنوّع البشر.', en: 'Thoughtful heart honoring human variety.' }, moderateNote: { ar: 'التعاطف ينضج بالسؤال الهادئ لا بالتخمين.', en: 'Asking kindly deepens real empathy.' }, lowNote: { ar: 'فهم ظرف الآخر يمنع أحكاماً متسرعة.', en: 'Curiosity beats quick assumptions.' } },
    balanced_listening: { id: 'balanced_listening', label: { ar: 'الإنصات المتوازن', en: 'Balanced Listening' }, description: { ar: 'الاستماع الحقيقي دون مقاطعة أو تسرّع في النصيحة.', en: 'Listening genuinely before jumping to fixes.' }, highNote: { ar: 'حضورك الهادئ يمنح من حولك أماناً.', en: 'Calm presence makes people feel heard.' }, moderateNote: { ar: 'اسأل: «هل تريد إنصاتاً فقط أم فكرة؟».', en: 'Ask: “Need listening or ideas?”' }, lowNote: { ar: 'اترك الهاتف جانباً لدقيقتين أثناء حديث صديقك.', en: 'Setting phones down transforms listening.' } },
    safe_compassion: { id: 'safe_compassion', label: { ar: 'الرحمة بحدود آمنة', en: 'Safe Compassion' }, description: { ar: 'الرحمة بالناس وبنفسك معاً دون تحمّل أذى أو أعباء الكبار.', en: 'Staying kind to others and yourself within safe limits.' }, highNote: { ar: 'رحمة ناضجة تعرف حدودها الآمنة.', en: 'Wise compassion anchored in safe boundaries.' }, moderateNote: { ar: 'تذكّر أن رحمتك بنفسك تشمل راحتك وجسدك.', en: 'Self-compassion protects your rest too.' }, lowNote: { ar: 'مساعدة الآخرين لا تعني الصمت عن الإيذاء أو الاحتراق.', en: 'Kindness never requires enduring harm or burnout.' } },
  },
  questions: [
    { id: 'TC11-01', subscaleId: 'mindful_empathy', reverse: false, situationTag: { ar: 'تفهم', en: 'Perspective' }, text: { ar: 'أتذكّر أن خلف تصرّف كل زميل ظروفاً ومشاعر قد لا أعرفها كاملة.', en: 'I remember classmates carry unseen pressures behind their behavior.' }, eduComment: { high: { ar: 'وعي إنساني ناضج يحميك من السخرية!', en: 'Mature perspective guarding against shaming!' }, moderate: { ar: 'التفهم يمنحك صبراً أوسع.', en: 'Empathy widens calm patience.' }, low: { ar: 'كل إنسان يواجه معارك صامتة؛ اللطف أولى من التسرّع.', en: 'Everyone carries silent weight—kindness beats snap judgment.' }, skipped: { ar: 'الرحمة تعطي الحياة دفئاً.', en: 'Kindness warms every space.' } } },
    { id: 'TC11-02', subscaleId: 'mindful_empathy', reverse: true, situationTag: { ar: 'حكم سريع', en: 'Quick Label' }, text: { ar: 'أحكم أحياناً على شخص من مظهره أو ملابسه قبل أن أتعرّف إليه.', en: 'I sometimes judge someone by appearance or clothes before knowing them.' }, eduComment: { high: { ar: 'إنصاف جميل يتجاوز القشور!', en: 'Fairness looking past surface cues!' }, moderate: { ar: 'تذكّر أنك ترفض الحكم على شكلك أيضاً.', en: 'Offer others the fairness you seek.' }, low: { ar: 'الشكل واجهة أولى فقط؛ الشخصية تُعرف بالتعامل.', en: 'Character reveals itself far beyond looks.' }, skipped: { ar: 'العدل في النظرة مبدأ راقٍ.', en: 'Fair eyes strengthen communities.' } } },
    { id: 'TC11-03', subscaleId: 'balanced_listening', reverse: false, situationTag: { ar: 'إنصات', en: 'Active Listen' }, text: { ar: 'أضع هاتفي جانباً وأنصت بانتباه حين يشاركني شخص قريب همّاً أو فكرة.', en: 'I set my phone down and truly listen when someone shares something important.' }, eduComment: { high: { ar: 'حضور نادر يُشعر من حولك بالقيمة!', en: 'Rare presence making others feel truly valued!' }, moderate: { ar: 'دقيقتان من الإنصات الصادق تعادلان ساعات تشتّت.', en: 'Two focused minutes beat distracted hours.' }, low: { ar: 'التواصل البصري البسيط يقوّي أي علاقة.', en: 'Eye contact and presence deepen trust.' }, skipped: { ar: 'الإنصات شكل جميل من الاحترام.', en: 'Listening is deep respect.' } } },
    { id: 'TC11-04', subscaleId: 'balanced_listening', reverse: true, situationTag: { ar: 'مقاطعة', en: 'Cutting In' }, text: { ar: 'أقاطع المتحدّث سريعاً لأروي قصتي أو أقدّم حلاً جاهزاً.', en: 'I interrupt quickly to share my own story or push an instant fix.' }, eduComment: { high: { ar: 'صبر رائع في الحوار!', en: 'Steady patience in conversation!' }, moderate: { ar: 'انتظر انتهاء الجملة ثم شارك برفق.', en: 'Let the sentence land before replying.' }, low: { ar: 'الناس يحتاجون أذناً صاغية قبل النصائح غالباً.', en: 'People usually want to be heard before fixed.' }, skipped: { ar: 'الحوار الجيد يبدأ بالاستماع.', en: 'Great talks start with listening.' } } },
    { id: 'TC11-05', subscaleId: 'safe_compassion', reverse: false, situationTag: { ar: 'رحمة متوازنة', en: 'Safe Care' }, text: { ar: 'أساعد غيري بلطف لكنني أستعين ببالغ موثوق إذا كانت المشكلة أكبر من عمري.', en: 'I help kindly yet involve a trusted adult when a problem exceeds my capacity.' }, eduComment: { high: { ar: 'حكمة شجاعة تحمي الجميع!', en: 'Wise courage protecting everyone!' }, moderate: { ar: 'دور الصديق هو المساندة لا تحمّل الأزمات الخطيرة وحده.', en: 'Friends support—safe adults solve crises.' }, low: { ar: 'طلب بالغ موثوق يحميك ويحمي صديقك فعلياً.', en: 'Looping in safe adults genuinely protects your friend.' }, skipped: { ar: 'الرحمة الآمنة أصدق وأبقى.', en: 'Safe care lasts longest.' } } },
    { id: 'TC11-06', subscaleId: 'safe_compassion', reverse: true, situationTag: { ar: 'إهمال الذات', en: 'Self-Neglect' }, text: { ar: 'أكون لطيفاً مع الجميع بينما أقسو على نفسي ومظهري بلا رحمة.', en: 'I stay kind to everyone else while being merciless toward myself and my looks.' }, eduComment: { high: { ar: 'عدالة جميلة تشمل نفسك أيضاً!', en: 'Fairness extending kindness to yourself too!' }, moderate: { ar: 'طبّق نصف لطفك مع أصدقائك على نفسك اليوم.', en: 'Give yourself half the warmth you offer friends.' }, low: { ar: 'أنت تستحق نفس الرحمة التي تمنحها لغيرك.', en: 'You deserve the very compassion you give away.' }, skipped: { ar: 'الرحمة تبدأ من الداخل أيضاً.', en: 'Compassion includes you.' } } },
  ],
  evaluation: {
    high: { headline: { ar: 'تعاطف واعٍ وإنصات عميق ورحمة بحدود آمنة', en: 'Wise Empathy & Safe Compassion' }, body: { ar: 'قيمك تجعلك مصدر أمان لمن حولك دون إهمال نفسك.', en: 'Your kindness supports others while protecting your own balance.' } },
    moderate: { headline: { ar: 'قيم إنسانية دافئة تنمو بالإنصات الهادئ', en: 'Warm Values Deepening Through Listening' }, body: { ar: 'امنح نفسك نفس الرفق الذي تمنحه لصديقك.', en: 'Offer yourself the fairness you give friends.' } },
    low: { headline: { ar: 'توازن الرحمة: الطيبة لا تعني القسوة على الذات', en: 'Kindness Includes Yourself Too' }, body: { ar: 'خفّف النقد الداخلي واطلب بالغاً موثوقاً في المواقف الثقيلة.', en: 'Soften inner criticism and invite safe help for heavy issues.' } },
    unanswered: { headline: { ar: 'فصل التعاطف والرحمة جاهز', en: 'Empathy Chapter Ready' }, body: { ar: 'أجب لاكتشاف قيمك الإنسانية وحدودها الآمنة.', en: 'Answer to map empathy and safe compassion.' } },
  },
  openingThought: { ar: 'الرحمة الحقيقية تشملك أنت أيضاً كما تشمل غيرك.', en: 'Real compassion includes you just as fully as everyone else.' },
  openingLetter: (name, sex) => makeGenderLetter({
    female: { ar: `عزيزتي {name}، رِقّتكِ وإنصاتكِ قيمة ثمينة جداً، لكن تذكّري دائماً أن تحمي راحتكِ وجسدكِ ووقتكِ وألّا تقسي على نفسكِ.`, en: `Dear {name}, your empathy is a rare gift—keep it sustainable by offering yourself that same gentleness.` },
    male: { ar: `عزيزي {name}، اللطف والإنصات والرحمة علامات قوّة رفيعة تخلق احتراماً دائماً بين أصدقائكَ وأسرتكَ.`, en: `Dear {name}, quiet empathy and real listening reflect rare strength earning lasting respect.` },
    neutral: { ar: `مرحباً {name}، القيم الإنسانية تصنع مجتمعاً أدفأ حين تقترن بالإنصات وحدود الأمان.`, en: `Dear {name}, human values thrive when paired with listening and safe limits.` },
  }, name, sex),
  bodyAxisBridge: { ar: 'كما ترفض السخرية من اختلاف أجسام أقرانك، امنح جسدك أنت نفس الاحترام واللطف.', en: 'Offer your own body the exact respect you refuse to take from others.' },
  dialogueTitle: { ar: 'حوار: المساندة الصادقة مقابل الاحتراق الصامت', en: 'Dialogue: Loyal Care vs. Silent Burnout' },
  guidanceTalk: { ar: 'إن كان صديقك يمر بأزمة كبيرة أو أذى متكرر، أفضل تعاطف تقدمه له هو تشجيعه على إخبار مرشد أو بالغ موثوق.', en: 'For serious struggles, the kindest act is helping a friend connect with a trusted adult.' },
  companionLetter: (name, sex) => makeGenderLetter({
    female: { ar: `يا {name}، قلبكِ الدافئ يستحق عناية وهدوءاً مثلما يمنحه للآخرين.`, en: `{name}, your warm heart deserves the exact care you share.` },
    male: { ar: `يا {name}، احترامكَ للآخرين ورفقكَ بنفسكَ وجهان لقيمة واحدة راقية.`, en: `{name}, respecting others and yourself belong to the same strength.` },
    neutral: { ar: `يا {name}، اللطف المتوازن لا يرهق ولا يؤذي.`, en: `{name}, balanced kindness never drains or harms.` },
  }, name, sex),
  gentleDialogue: [
    { speaker: { ar: 'حماس المساعدة', en: 'Helper Impulse' }, line: { ar: 'يجب أن أحلّ مشكلة صديقي الكبرى بنفسي!', en: 'I must fix my friend’s huge crisis alone!' } },
    { speaker: { ar: 'الرحمة الواعية', en: 'Safe Compassion' }, line: { ar: 'سأنصت له بلطف وأساعده على الوصول لمرشد أو بالغ موثوق.', en: 'I will listen kindly and connect them with a safe adult.' } },
  ],
  exercises: [
    { id: 'tc11-ex1', illustrationKey: 'teen_acceptance_card', title: { ar: 'دقيقتان إنصات صافٍ', en: 'Two-Minute Pure Listening' }, duration: { ar: '2 دقيقة', en: '2 min' }, goal: { ar: 'تعزيز جودة الحوار.', en: 'Deepen respectful listening.' }, steps: [{ ar: 'أبعد الهاتف تماماً.', en: 'Put the phone away.' }, { ar: 'أنصت دون مقاطعة ثم لخّص ما سمعت.', en: 'Listen fully, then reflect back warmly.' }], writePrompt: { ar: 'ما الذي لاحظته عندما أنصتّ دون استعجال؟', en: 'What shifted when I listened patiently?' } },
    { id: 'tc11-ex2', illustrationKey: 'teen_identity_compass', title: { ar: 'جملة رحمة بالذات', en: 'One Self-Compassion Line' }, duration: { ar: '3 دقائق', en: '3 min' }, goal: { ar: 'إنصاف الذات.', en: 'Mirror kindness inward.' }, steps: [{ ar: 'فكّر بشيء أزعجك في نفسك.', en: 'Pick one self-critical thought.' }, { ar: 'أعد صياغته كرسالة لصديق.', en: 'Rewrite it as advice to a close friend.' }], writePrompt: { ar: 'الجملة العادلة الجديدة هي...', en: 'My fairer line is…' } },
  ],
  tipsTitle: { ar: 'قيم عملية للرحمة اليومية', en: 'Daily Compassion Values' },
  tips: [
    { ar: 'المساعدة لا تعني التضحية بصحتك أو نومك.', en: 'Helping never requires sacrificing sleep or safety.' },
    { ar: 'الكلمة الطيبة تعيد الأمل دون تكلفة.', en: 'A kind word lifts a whole afternoon.' },
  ],
  miniDialogues: [
    { situation: { ar: 'صديق يبوح بقلق كبير', en: 'Friend shares big distress' }, insteadOf: { ar: 'أتحمله سرّاً وحدي.', en: 'Carry it secretly alone.' }, trySaying: { ar: '«أنا بجانبك، ولنحكِ معاً لشخص بالغ موثوق يساعدك».', en: '“I’m with you—let’s bring in a trusted adult to help.”' } },
  ],
  story: {
    title: { ar: 'الشجرة الظليلة والجذور العميقة', en: 'The Shade Tree With Deep Roots' },
    body: { ar: 'تمنح الشجرة الظلّ للجميع، لكنها أولاً تمتصّ الماء وتتشبّث بجذورها. حين تُهمِل جذورها يضعف ظلّها. العناية بنفسك تحفظ عطاءك طويلاً.', en: 'A tree offers shade only by keeping its own roots watered and steady. Self-care keeps kindness alive.' },
    moral: { ar: 'الرسالة: احفظ جذورك لتبقى قادراً على مساعدة غيرك.', en: 'Lesson: Water your own roots so shade lasts.' },
  },
  motivationalThoughts: [
    { ar: 'الرحمة بالذات ليست أنانية بل توازن.', en: 'Self-compassion is balance, never selfishness.' },
    { ar: 'الإنصات الهادئ أجمل هدية إنسانية.', en: 'Pure listening is a rare gift.' },
  ],
};

export const TEEN_CHAPTER_12: TeenFullChapterModule = {
  chapterNumber: 12,
  chapterId: 'ext-ds',
  schemaKey: 'chapter_12',
  badge: { ar: 'الفصل 12 · التكيّف والمرونة والنهوض', en: 'Chapter 12 · Resilience & Change' },
  title: { ar: 'التكيّف مع التغيّر، النهوض بعد الإحباط، وطلب العون', en: 'Adapting to Change, Bouncing Back & Asking Help' },
  subtitle: { ar: 'تحويل التحوّلات الجسدية والدراسية والشخصية إلى خبرة متزنة', en: 'Turning changes and setbacks into grounded resilience' },
  heroIllustration: 'teen_growth_path',
  exerciseIllustration: 'teen_movement_week',
  linkBodyExercise: true,
  subscaleOrder: ['change_adaptation', 'setback_bounce_back', 'realistic_optimism_help'],
  subscales: {
    change_adaptation: { id: 'change_adaptation', label: { ar: 'التكيّف مع التغيّر', en: 'Adapting to Change' }, description: { ar: 'المرونة أمام تبدّل المدارس والأصدقاء وتغيّرات الجسد.', en: 'Flexing calmly with school, peer, and body shifts.' }, highNote: { ar: 'مرونة ناضجة تمتصّ التغيّر دون انهيار.', en: 'Strong flexibility riding change steadily.' }, moderateNote: { ar: 'كل مرحلة انتقالية تبدو غريبة أول أسبوعين ثم تهدأ.', en: 'Transitions feel odd briefly before settling.' }, lowNote: { ar: 'تمسّك بروتين بسيط واحد كالنوم والمشي وسط التغيير.', en: 'Keep one simple anchor steady during shifts.' } },
    setback_bounce_back: { id: 'setback_bounce_back', label: { ar: 'النهوض بعد الإحباط', en: 'Bouncing Back' }, description: { ar: 'معالجة خيبة الأمل دون الوقوف عندها طويلاً.', en: 'Moving through disappointment without stalling out.' }, highNote: { ar: 'عودة هادئة ومتماسكة بعد أي تعثّر.', en: 'Steady recovery after bumps.' }, moderateNote: { ar: 'امنح الحزن وقتاً قصيراً ثم اختر خطوة صغيرة.', en: 'Feel disappointment briefly, then take one step.' }, lowNote: { ar: 'التعثّر حدث مؤقت لا هويتك؛ الحركة والفضفضة تعيدانك.', en: 'Setbacks pass; movement and safe talks help.' } },
    realistic_optimism_help: { id: 'realistic_optimism_help', label: { ar: 'التفاؤل الواقعي وطلب العون', en: 'Realistic Hope & Support' }, description: { ar: 'رؤية حلول عملية ممكنة مع الانفتاح على المساعدة.', en: 'Holding grounded hope while accepting trusted help.' }, highNote: { ar: 'أمل عملي لا يتجاهل الواقع ولا يستسلم له.', en: 'Grounded hope paired with real action.' }, moderateNote: { ar: 'اختر خطوة واحدة قابلة للتحقق هذا الأسبوع.', en: 'Aim for one realistic win this week.' }, lowNote: { ar: 'عند طول الإحباط، استشر مرشداً أو بالغاً موثوقاً.', en: 'When lows linger, lean on safe adult support.' } },
  },
  questions: [
    { id: 'TC12-01', subscaleId: 'change_adaptation', reverse: false, situationTag: { ar: 'مرونة التغيّر', en: 'Flexibility' }, text: { ar: 'أستطيع التأقلم تدريجياً مع تغيّر جدول الدراسة أو الأصدقاء أو تغيّرات جسدي.', en: 'I adapt gradually to shifts in schedules, friends, or my growing body.' }, eduComment: { high: { ar: 'مرونة رائعة تخفف قلق التحولات!', en: 'Wonderful adaptability easing transitions!' }, moderate: { ar: 'الصبر أسبوعين يعيد الألفة غالباً.', en: 'Giving change two weeks brings ease.' }, low: { ar: 'التغيير يرهق بالبداية لكنه يوسّع قدرتك.', en: 'Change feels clunky before widening your strength.' }, skipped: { ar: 'كلنا ننمو عبر التحوّلات.', en: 'Growth always includes transition.' } } },
    { id: 'TC12-02', subscaleId: 'change_adaptation', reverse: true, situationTag: { ar: 'رفض التغيير', en: 'Change Freeze' }, text: { ar: 'يقلقني أي تغيير غير متوقّع فأرغب في التوقّف والانسحاب تماماً.', en: 'Unexpected changes shake me so much I want to withdraw completely.' }, eduComment: { high: { ar: 'هدوء متزن أمام المفاجآت!', en: 'Steady calm when surprises happen!' }, moderate: { ar: 'عد إلى ثلاث عادات ثابتة (نوم، ماء، مشي).', en: 'Return to 3 steady anchors: sleep, water, walk.' }, low: { ar: 'التغيير يُدار قطعة بقطعة لا دفعة واحدة.', en: 'Handle shifts one tiny slice at a time.' }, skipped: { ar: 'المرونة تُبنى بالتدرّج.', en: 'Flexibility builds gradually.' } } },
    { id: 'TC12-03', subscaleId: 'setback_bounce_back', reverse: false, situationTag: { ar: 'نهوض', en: 'Bounce Back' }, text: { ar: 'بعد خيبة أمل أو تعليق محبط، أستطيع استعادة توازني والعودة لمحاولتي خلال أيام.', en: 'After disappointment or harsh remarks, I regain balance and try again within days.' }, eduComment: { high: { ar: 'صلابة مرنة تحفظ مسارك!', en: 'Grounded resilience protecting progress!' }, moderate: { ar: 'الوقت القصير للراحة يساعد على النهوض.', en: 'Brief rest fuels quicker comebacks.' }, low: { ar: 'لا تبقَ وحيداً مع الإحباط؛ شارك صديقاً آمناً أو بالغاً.', en: 'Talk it through safely instead of dwelling alone.' }, skipped: { ar: 'النهوض أسرع حين تترفق بنفسك.', en: 'Self-kindness speeds recovery.' } } },
    { id: 'TC12-04', subscaleId: 'setback_bounce_back', reverse: true, situationTag: { ar: 'توقف طويل', en: 'Stalling' }, text: { ar: 'عندما لا تنجح خطتي من أول مرّة أقتنع أنني لن أنجح أبداً.', en: 'When a plan fails on try one, I conclude I will never succeed.' }, eduComment: { high: { ar: 'تفاؤل واقعي يدعمك في كل محاولة!', en: 'Realistic hope supporting every retry!' }, moderate: { ar: 'عدّل الخطة لا الهدف بأكمله.', en: 'Tweak the method, not your worth.' }, low: { ar: 'معظم النجاحات تأتي في المحاولة الثانية أو الثالثة.', en: 'Most real wins land on try two or three.' }, skipped: { ar: 'كل تجربة تصنع وعياً جديداً.', en: 'Retries sharpen skill.' } } },
    { id: 'TC12-05', subscaleId: 'realistic_optimism_help', reverse: false, situationTag: { ar: 'أمل عملي', en: 'Practical Hope' }, text: { ar: 'أرى أن للمواقف الصعبة مخرجاً عملياً حين أطلب رأياً حكيماً أو أقسّم الحل.', en: 'I believe tough patches ease when I break steps down or ask wise advice.' }, eduComment: { high: { ar: 'حكمة عملية ومطمئنة!', en: 'Wise, practical calm!' }, moderate: { ar: 'رأي ثانٍ هادئ يكشف حلولاً مخفيّة.', en: 'A calm second view reveals options.' }, low: { ar: 'الأمل الواقعي يبدأ بخطوة اليوم لا بضمان الغد.', en: 'Start with today’s step, not next year’s guarantee.' }, skipped: { ar: 'لا باب يبقى مغلقاً للأبد.', en: 'Tough seasons always move on.' } } },
    { id: 'TC12-06', subscaleId: 'realistic_optimism_help', reverse: true, situationTag: { ar: 'يأس مؤقت', en: 'Hopeless Dip' }, text: { ar: 'حين تزداد الضغوط أشعر أن طلب العون بلا فائدة وأن لا شيء سيتغيّر.', en: 'When stress peaks I feel asking for help is pointless and nothing will change.' }, eduComment: { high: { ar: 'ثقة عالية بالقدرة على التغيير!', en: 'Strong trust in real progress!' }, moderate: { ar: 'تغيّر صغير اليوم يفتح نافذة أمل.', en: 'One small shift reopens momentum.' }, low: { ar: 'هذه اللحظة الصعبة عابرة؛ تواصل مع بالغ موثوق أو مرشد مدرسي فوراً.', en: 'Please reach out to a trusted adult or school counselor.' }, skipped: { ar: 'الدعم الحقيقي متاح دائماً.', en: 'Support is always worth seeking.' } } },
  ],
  evaluation: {
    high: { headline: { ar: 'مرونة عالية وقدرة ناضجة على النهوض', en: 'High Resilience & Realistic Hope' }, body: { ar: 'تمتصّ التغيّر بلطف وتعود لمسارك بثبات بعد كل تعثّر.', en: 'You absorb shifts calmly and bounce back with steady grace.' } },
    moderate: { headline: { ar: 'مرونة طيبة يقوّيها روتين الحركة وطلب العون', en: 'Good Resilience Anchored by Routine' }, body: { ar: 'احفظ ٣ عادات بسيطة ثابتة حين تتبدّل الظروف.', en: 'Keep three simple habits steady whenever life shifts.' } },
    low: { headline: { ar: 'لا تعبر الموجات الصعبة وحدك — الخطوة القادمة ممكنة', en: 'Cross Heavy Waves With Safe Help' }, body: { ar: 'راجع بطاقة الأمان وشارك بالغاً موثوقاً لتخفيف العبء.', en: 'Reach out to safe adults and stick to tiny resets.' } },
    unanswered: { headline: { ar: 'فصل المرونة والتكيّف جاهز', en: 'Resilience Chapter Ready' }, body: { ar: 'أجب لرسم خطتك في التعامل مع التغيير.', en: 'Answer to map your resilience plan.' } },
  },
  openingThought: { ar: 'الشجرة المرنة تنحني مع الريح ثم تعود شامخة.', en: 'Flexible trees bend with the wind and rise straight again.' },
  openingLetter: (name, sex) => makeGenderLetter({
    female: { ar: `عزيزتي {name}، التغيّر في الجسد والدراسة والصداقات سمة هذه المرحلة. لستِ وحدكِ حين يتأخّر التأقلم؛ كل مرونة حقيقية تُبنى بخطوة هادئة وتجربة ثانية لطيفة.`, en: `Dear {name}, shifts in body, school, and friendships define these years. Calm retries and safe support build real resilience.` },
    male: { ar: `عزيزي {name}، النهوض بعد التعثّر في اختبار أو مباراة أو خلاف هو المهارة الأثمن التي سترافقكَ طوال حياتكَ.`, en: `Dear {name}, bouncing back calmly after a rough quiz, match, or setback is a lifelong superpower.` },
    neutral: { ar: `مرحباً {name}، المرونة بعد الإحباط وطلب العون في وقته يحوّلان التغيّر إلى قوّة متزنة.`, en: `Dear {name}, bouncing back and seeking safe help turn change into lasting strength.` },
  }, name, sex),
  bodyAxisBridge: { ar: 'تقبّل تغيّرات الجسد مع الحركة الواقعية يدرّبك على التكيّف المرن في كل مجالات الحياة.', en: 'Adapting kindly to body changes builds flexibility across all of life.' },
  dialogueTitle: { ar: 'حوار: العثرة النهائية أم محطة التعديل؟', en: 'Dialogue: Final Fail vs. Adjustment Stop' },
  guidanceTalk: { ar: 'النهوض لا يعني أنك لا تحزن؛ بل أن تعطي شعورك حقه ثم تعود لخطوتك الصغيرة التالية.', en: 'Resilience honors disappointment briefly, then returns to one small next step.' },
  companionLetter: (name, sex) => makeGenderLetter({
    female: { ar: `يا {name}، كل عثرة صغيرة تتجاوزينها اليوم تجعلكِ أكثر ثقة غداً.`, en: `{name}, every bump you step past today builds tomorrow’s steadiness.` },
    male: { ar: `يا {name}، المحاولة الثانية الهادئة أقوى بكثير من استسلام مبكّر.`, en: `{name}, a calm second try beats early quitting every time.` },
    neutral: { ar: `يا {name}، التفاؤل الواقعي يعمل مع الخطوة الصغيرة دائماً.`, en: `{name}, realistic hope always pairs with tiny action.` },
  }, name, sex),
  gentleDialogue: [
    { speaker: { ar: 'صوت الإحباط', en: 'Discouraged Voice' }, line: { ar: 'تعبتُ ولن أصل لما أريد!', en: 'I’m tired—I’ll never get there!' } },
    { speaker: { ar: 'صوت المرونة', en: 'Resilient Voice' }, line: { ar: 'سأستريح اليوم، أطلب نصيحة، وأجرّب خطوة أصغر غداً.', en: 'I’ll rest today, ask advice, and take a smaller step tomorrow.' } },
  ],
  exercises: [
    { id: 'tc12-ex1', illustrationKey: 'teen_growth_path', title: { ar: 'بطاقة العودة في 3 خطوات', en: '3-Step Comeback Card' }, duration: { ar: '4 دقائق', en: '4 min' }, goal: { ar: 'التعافي السريع بعد إحباط.', en: 'Recover smoothly from setbacks.' }, steps: [{ ar: 'سمّ الإحباط دون مبالغة.', en: 'Name the setback plainly.' }, { ar: 'خذ راحة/مشي خفيف.', en: 'Take a short walk or rest.' }, { ar: 'حدد خطوة واحدة للغد.', en: 'Pick one tiny move for tomorrow.' }], writePrompt: { ar: 'خطوتي الصغيرة بعد آخر تعثّر هي...', en: 'My comeback step is…' } },
    { id: 'tc12-ex2', illustrationKey: 'teen_movement_week', title: { ar: 'مرساة الأيام الصعبة', en: 'Anchor for Tough Weeks' }, duration: { ar: '4 دقائق', en: '4 min' }, goal: { ar: 'حفظ التوازن وسط التغيّر.', en: 'Stay steady amid change.' }, steps: [{ ar: 'اختر عادة حركة + نوم ثابتة.', en: 'Pick one movement + sleep cue.' }, { ar: 'أضف اسم شخص تثق باستشارته.', en: 'Name one trusted mentor.' }], writePrompt: { ar: 'مرساتي الثابتة عند التغيّر هي...', en: 'My anchor during shifts is…' } },
  ],
  tipsTitle: { ar: 'مبادئ للنهوض الهادئ', en: 'Calm Comeback Tips' },
  tips: [
    { ar: 'المقارنة بالبداية تذكّرك بكم قطعت فعلاً.', en: 'Looking back shows how far you came.' },
    { ar: 'استشارة مرشد تختصر عليك أشهراً من الحيرة.', en: 'Trusted advice saves months of spinning.' },
  ],
  miniDialogues: [
    { situation: { ar: 'انتقال لصف أو مدرسة جديدة', en: 'New class or school' }, insteadOf: { ar: 'سأبقى وحدي للأبد.', en: 'I’ll stay alone forever.' }, trySaying: { ar: '«البدايات تأخذ وقتاً؛ سأجرّب تحية شخص واحد هذا الأسبوع».', en: '“New starts take time—one friendly hello this week.”' } },
  ],
  story: {
    title: { ar: 'الخيزران والرياح الموسمية', en: 'Bamboo in the Seasonal Wind' },
    body: { ar: 'واجهت غابة رياحاً قوية؛ تحطّمت الأغصان اليابسة وبقي الخيزران المرن يتمايل بهدوء حتى هدأ الجو واستقام مجدداً.', en: 'Dry rigid branches snapped in fierce wind, while flexible bamboo swayed calmly and stood tall again.' },
    moral: { ar: 'الرسالة: المرونة والقدرة على التعديل أقوى من الصلابة الزائدة.', en: 'Lesson: Adaptability outlasts brittle rigidity.' },
  },
  motivationalThoughts: [
    { ar: 'أتكيّف بهدوء وأعود أقوى.', en: 'I adapt calmly and return steadier.' },
    { ar: 'طلب العون يختصر الطريق الصعب.', en: 'Trusted help lightens tough hills.' },
  ],
};

export const TEEN_CHAPTER_13: TeenFullChapterModule = {
  chapterNumber: 13,
  chapterId: 'trauma-reflection',
  schemaKey: 'chapter_13',
  badge: { ar: 'الفصل 13 · التأمل والقيم والتخطيط', en: 'Chapter 13 · Reflection & Planning' },
  title: { ar: 'التأمل الذاتي، وضوح القيم، والتخطيط للمرحلة القادمة', en: 'Self-Reflection, Values Clarity & Next-Stage Planning' },
  subtitle: { ar: 'مساحة اختيارية آمنة لربط خبرتك برؤية واقعية هادئة للمستقبل', en: 'Optional safe reflection connecting insight into realistic next steps' },
  heroIllustration: 'teen_identity_compass',
  exerciseIllustration: 'teen_growth_path',
  linkBullying: true,
  subscaleOrder: ['self_reflection', 'values_clarity', 'realistic_next_planning'],
  subscales: {
    self_reflection: { id: 'self_reflection', label: { ar: 'التأمل الذاتي', en: 'Self-Reflection' }, description: { ar: 'القدرة على مراجعة تجربتك بهدوء وأمان مع حق التخطي.', en: 'Reviewing experiences gently with full skip freedom.' }, highNote: { ar: 'تأمل متزن يحوّل التجربة إلى حكمة.', en: 'Grounded reflection turning experience into wisdom.' }, moderateNote: { ar: 'دوّن أفكارك دون إرهاق؛ الوضوح يتراكم.', en: 'Short reflections accumulate gently.' }, lowNote: { ar: 'إن كان أي تذكّر ثقيلاً فاختر التخطي واستشر بالغاً موثوقاً.', en: 'Skip heavy memories freely and lean on safe adults.' } },
    values_clarity: { id: 'values_clarity', label: { ar: 'وضوح القيم', en: 'Values Clarity' }, description: { ar: 'تحديد المبادئ التي تقود قراراتك الدراسية والاجتماعية.', en: 'Knowing core principles steering study and friendships.' }, highNote: { ar: 'قيم واضحة تبسّط أصعب القرارات.', en: 'Clear values simplify big choices.' }, moderateNote: { ar: 'اختر ٣ قيم أساسية للعام القادم.', en: 'Anchor 3 guiding values for the year ahead.' }, lowNote: { ar: 'ما الذي تحب أن يقوله عنك أصدقاؤك؟ هناك قيمك.', en: 'Ask what traits you hope peers feel around you.' } },
    realistic_next_planning: { id: 'realistic_next_planning', label: { ar: 'التخطيط الواقعي للمرحلة القادمة', en: 'Realistic Next-Stage Planning' }, description: { ar: 'بناء خطة مرنة لـ ٩٠ يوماً توازن الدراسة والصحة والهواية.', en: 'Crafting a flexible 90-day rhythm for school, health, and joy.' }, highNote: { ar: 'تخطيط ذكي يجمع بين الطموح والراحة.', en: 'Smart plan uniting ambition and real rest.' }, moderateNote: { ar: 'ثلاث أولويات فقط تكفي لربع سنة ناجح.', en: 'Just three priorities keep plans doable.' }, lowNote: { ar: 'ابدأ بخطة أسبوع واحد فقط ثم وسّعها بهدوء.', en: 'Start with a single calm week and expand.' } },
  },
  questions: [
    { id: 'TC13-01', subscaleId: 'self_reflection', reverse: false, situationTag: { ar: 'تأمل آمن', en: 'Safe Pause' }, text: { ar: 'أستطيع مراجعة تجارب عامي الماضي بهدوء لاستخلاص ما يفيدني مستقبلاً.', en: 'I can review my past year calmly to pull forward helpful lessons.' }, eduComment: { high: { ar: 'بصيرة ناضجة ومطمئنة!', en: 'Grounded mature insight!' }, moderate: { ar: 'التأمل القصير الشهري كافٍ جداً.', en: 'Brief monthly checks work wonders.' }, low: { ar: 'توقّف عند الإشارات الثقيلة وشارك مرشداً عند الحاجة.', en: 'Pause if anything feels heavy and talk safely.' }, skipped: { ar: 'هذا الفصل اختياري تماماً؛ راحتك أولاً.', en: 'Fully optional—your calm comes first.' } } },
    { id: 'TC13-02', subscaleId: 'self_reflection', reverse: true, situationTag: { ar: 'اجترار متعب', en: 'Overthinking' }, text: { ar: 'أكرّر التفكير في مواقف مزعجة لساعات حتى يتعب ذهني ولا أجد حلاً.', en: 'I replay upsetting moments for hours until my mind aches with zero clarity.' }, eduComment: { high: { ar: 'انضباط ذهني رائع يوقف الدائرة المرهقة!', en: 'Strong clarity halting worry loops!' }, moderate: { ar: 'اكتب الفكرة ثم أغلق الدفتر وامشِ ١٠ دقائق.', en: 'Write it down, close it, and walk 10 min.' }, low: { ar: 'التكرار ليس حلاً؛ شارك بالغاً موثوقاً أو مرشداً.', en: 'Looping drains energy—share calmly with a safe adult.' }, skipped: { ar: 'الكتابة تهدّئ الأفكار المزدحمة.', en: 'Writing clears busy minds.' } } },
    { id: 'TC13-03', subscaleId: 'values_clarity', reverse: false, situationTag: { ar: 'بوصلة القيم', en: 'Core Values' }, text: { ar: 'أعرف ما الذي يهمّني فعلاً (الاحترام، الفضول، الصحة، الصدق) عند اتخاذ قرار.', en: 'I know what matters most to me (respect, curiosity, health, honesty) when deciding.' }, eduComment: { high: { ar: 'استقلالية واضحة وبصيرة قوية!', en: 'Clear autonomy and sharp compass!' }, moderate: { ar: 'مراجعة قيمك قبل قرار كبير توفر حيرة كثيرة.', en: 'Check values before big choices.' }, low: { ar: 'جرّب اختيار كلمتين تعبّران عن الشخص الذي تريد بناءه.', en: 'Pick two words describing who you are becoming.' }, skipped: { ar: 'قيمك تنمو وتتضح تدريجياً.', en: 'Values clarify steadily.' } } },
    { id: 'TC13-04', subscaleId: 'values_clarity', reverse: true, situationTag: { ar: 'قرارات الضغط', en: 'Pressure Picks' }, text: { ar: 'أختار كثيراً مساراتي الدراسية أو الاجتماعية فقط لإرضاء الخوف أو ضغط الآخرين.', en: 'I often make school or social choices solely out of fear or others’ pressure.' }, eduComment: { high: { ar: 'قرارات واعية نابعة من قناعتك!', en: 'Grounded choices aligned with you!' }, moderate: { ar: 'وازن بين النصائح الحكيمة وبين صوتك الشخصي.', en: 'Balance wise advice with your own voice.' }, low: { ar: 'حوار هادئ مع مرشد أو ولي أمر يساعدك على سماع خيارك.', en: 'Talk calmly with a mentor to clarify your lane.' }, skipped: { ar: 'من حقك أن تختار بوعي.', en: 'Conscious choice is your right.' } } },
    { id: 'TC13-05', subscaleId: 'realistic_next_planning', reverse: false, situationTag: { ar: 'خطة واقعية', en: 'Doable Plan' }, text: { ar: 'لديّ تصوّر بسيط ومرن للخطوات القادمة يجمع بين الدراسة والرياضة والراحة.', en: 'I keep a simple flexible plan balancing study, movement, and rest.' }, eduComment: { high: { ar: 'تخطيط ناضج ومستدام!', en: 'Mature, sustainable planning!' }, moderate: { ar: 'اكتب ٣ أولويات فقط للشهور الثلاثة القادمة.', en: 'Just 3 priorities shape a great season.' }, low: { ar: 'خطة صغيرة قابلة للتنفيذ تهزم خطة ضخمة جامدة.', en: 'Simple doable plans outperform rigid giant ones.' }, skipped: { ar: 'المرونة سر نجاح الخطط.', en: 'Flexibility keeps plans alive.' } } },
    { id: 'TC13-06', subscaleId: 'realistic_next_planning', reverse: true, situationTag: { ar: 'تخطيط قاسٍ', en: 'Rigid Plan' }, text: { ar: 'أضع لنفسي جداول مثالية مستحيلة ثم أُحبَط لأنني لا ألتزم بها ١٠٠٪.', en: 'I build impossible schedules and feel crushed when I miss perfection.' }, eduComment: { high: { ar: 'واقعية ذكية تحمي استمرارك!', en: 'Smart realism protecting progress!' }, moderate: { ar: 'اترك مساحة فراغ وراحة يومياً.', en: 'Build real breathing room into every day.' }, low: { ar: 'اجعل هدفك ٧٠٪ استمرارية مريحة بدلاً من ١٠٠٪ مرهقة.', en: 'Aim for steady 70% ease over brittle 100%.' }, skipped: { ar: 'الراحة جزء من الخطة لا خروج عنها.', en: 'Rest belongs inside every plan.' } } },
  ],
  evaluation: {
    high: { headline: { ar: 'تأمل متوازن وقيم واضحة وخطة واقعية', en: 'Clear Reflection, Values & Plan' }, body: { ar: 'تحوّل وعي المرحلة إلى خطة عملية تحترم طاقتك ومستقبلك.', en: 'You turn insight into a realistic, energizing next-stage plan.' } },
    moderate: { headline: { ar: 'رؤية طيبة تتبلور بـ ٣ أولويات واضحة', en: 'Growing Clarity Around 3 Priorities' }, body: { ar: 'اختر خطة مرنة للشهور القادمة تشمل الدراسة والحركة والراحة.', en: 'Balance study, joyful movement, and genuine rest.' } },
    low: { headline: { ar: 'أمانك أولاً — خطط بخطوة واحدة مريحة', en: 'Safety First — Plan One Easy Step' }, body: { ar: 'لا بأس بتخطي الأسئلة الثقيلة؛ اطلب مساندة بالغ موثوق لترتيب أولوياتك.', en: 'Skip heavy items freely and plan with a safe mentor.' } },
    unanswered: { headline: { ar: 'فصل التأمل والتخطيط جاهز', en: 'Reflection Chapter Ready' }, body: { ar: 'أجب فقط عن البنود المريحة {{forYou}}.', en: 'Answer only what feels comfortable.' } },
  },
  openingThought: { ar: 'التخطيط الحكيم يرسم خطوة واضحة اليوم ويترك للغد مرونة.', en: 'Wise planning lights today’s step and leaves tomorrow flexible.' },
  openingLetter: (name, sex) => makeGenderLetter({
    female: { ar: `عزيزتي {name}، هذا الفصل الاختياري الآمن يساعدكِ على استخلاص دروس سنتكِ الماضية وكتابة خطة واقعية هادئة تحترم طموحكِ وجسدكِ وراحتكِ.`, en: `Dear {name}, this optional safe space distills last year’s lessons into a calm plan honoring ambition, body, and rest.` },
    male: { ar: `عزيزي {name}، التوقّف للتأمل ليس تضييعاً للوقت؛ بل هو ما يميّز من يخطو نحو مستقبله بوعي ممن يمشي تحت ضغط اللحظة.`, en: `Dear {name}, pausing to reflect distinguishes intentional growth from rushing on autopilot.` },
    neutral: { ar: `مرحباً {name}، التأمل الهادئ والخطط المرنة يمنحانك بداية قوية للمرحلة القادمة دون إرهاق.`, en: `Dear {name}, calm reflection and flexible plans anchor a steady next season.` },
  }, name, sex),
  dialogueTitle: { ar: 'حوار: الجدول المثالي مقابل الخطة المرنة', en: 'Dialogue: Rigid Schedule vs. Living Plan' },
  guidanceTalk: { ar: 'إذا لم تتضمّن خطتك وقتاً للنوم والرياضة والهواية، فهي غير واقعية ولن تصمد طويلاً.', en: 'Any plan missing sleep, movement, and joy will not last long.' },
  companionLetter: (name, sex) => makeGenderLetter({
    female: { ar: `يا {name}، خطوتكِ الواقعية الهادئة كافية جداً لبدء مرحلة جميلة.`, en: `{name}, one realistic step is plenty to launch a strong season.` },
    male: { ar: `يا {name}، الوضوح الهادئ اليوم يصنع فرقاً كبيراً في شهوركَ القادمة.`, en: `{name}, calm clarity today compounds across coming months.` },
    neutral: { ar: `يا {name}، راحتك وأمانك جزء أساسي من نجاحك.`, en: `{name}, safety and rest belong inside success.` },
  }, name, sex),
  gentleDialogue: [
    { speaker: { ar: 'صوت التشتّت', en: 'Scattered Voice' }, line: { ar: 'عليّ إنجاز ١٠ أهداف جديدة هذا الشهر!', en: 'I must launch 10 big goals this month!' } },
    { speaker: { ar: 'صوت الحكمة', en: 'Wise Voice' }, line: { ar: '٣ أولويات مرنة تشمل صحتي ودراستي أفضل وأكثر استدامة.', en: 'Three flexible priorities covering school and health actually stick.' } },
  ],
  exercises: [
    { id: 'tc13-ex1', illustrationKey: 'teen_identity_compass', title: { ar: 'ثلاث قيم للشهور القادمة', en: 'Three Guiding Values' }, duration: { ar: '4 دقائق', en: '4 min' }, goal: { ar: 'تثبيت البوصلة الشخصية.', en: 'Lock your personal compass.' }, steps: [{ ar: 'اختر ٣ قيم أساسية.', en: 'Pick 3 core values.' }, { ar: 'اكتب سلوكاً واحداً لكل قيمة.', en: 'Write one tiny action per value.' }], writePrompt: { ar: 'قيمي الثلاث للشهور القادمة هي...', en: 'My three guiding values are…' } },
    { id: 'tc13-ex2', illustrationKey: 'teen_growth_path', title: { ar: 'خطة 30 يوماً مرنة', en: 'Flexible 30-Day Map' }, duration: { ar: '5 دقائق', en: '5 min' }, goal: { ar: 'التوازن بين الدراسة والصحة.', en: 'Balance study and care.' }, steps: [{ ar: 'هدف دراسي واحد.', en: '1 study focus.' }, { ar: 'هدف حركة/نوم واحد.', en: '1 movement/sleep cue.' }, { ar: 'هدف علائقي أو هواية.', en: '1 joy/connection cue.' }], writePrompt: { ar: 'خريطة شهري الواقعي تبدأ بـ...', en: 'My doable 30-day plan starts with…' } },
  ],
  tipsTitle: { ar: 'مبادئ للتأمل الآمن', en: 'Safe Reflection Tips' },
  tips: [
    { ar: 'إذا شعرت بضيق ثقيل، انتقل مباشرة لبطاقة الأمان أو استشر بالغاً.', en: 'If anything feels heavy, jump to safe support.' },
    { ar: 'الخطة المرنة تقبل التعديل دون لوم.', en: 'Living plans bend cleanly without guilt.' },
  ],
  miniDialogues: [
    { situation: { ar: 'فاتني يوم من خطتي', en: 'Missed one planned day' }, insteadOf: { ar: 'ألغِي الشهر كله.', en: 'Scrap the whole month.' }, trySaying: { ar: '«أكمل غداً بهدوء وأعدّل التوقيت إن لزم».', en: '“Resume calmly tomorrow and tweak the slot if needed.”' } },
  ],
  story: {
    title: { ar: 'خريطة الرسام الثلاثية', en: 'The Three-Line Map' },
    body: { ar: 'بدلاً من رسم كل شجرة في الغابة، رسم المسافر ٣ علامات واضحة فقط: النهر والراحة والقمة. بتلك العلامات البسيطة وصل بسلام واستمتع بكل خطوة.', en: 'Three clear landmarks beat an overcrowded map—helping the traveler stay calm all the way up.' },
    moral: { ar: 'الرسالة: الوضوح البسيط يتفوق على الخطط المزدحمة.', en: 'Lesson: Simple clarity outperforms crowded plans.' },
  },
  motivationalThoughts: [
    { ar: 'ثلاث أولويات صادقة تكفي لربع سنة مثمر.', en: 'Three honest priorities fuel a great season.' },
    { ar: 'أمانك وهدوؤك مقدّمان على أي جدول.', en: 'Safety and calm outrank any schedule.' },
  ],
};

export const TEEN_CHAPTER_14: TeenFullChapterModule = {
  chapterNumber: 14,
  chapterId: 'adulthood',
  schemaKey: 'chapter_14',
  badge: { ar: 'الفصل 14 · التكامل وميثاق التقبّل', en: 'Chapter 14 · Integration & Charter' },
  title: { ar: 'التكامل والوضوح الذاتي، شبكة الأمان، وميثاق التقبّل', en: 'Integration, Safety Network & Acceptance Charter' },
  subtitle: { ar: 'ختام رحلة المراهقين: دمج الهوية والجسد والحدود في خطوة مستقبلية واثقة', en: 'Integrating identity, body respect, and limits into confident next steps' },
  heroIllustration: 'teen_growth_path',
  exerciseIllustration: 'teen_acceptance_card',
  linkBodyExercise: true,
  linkBullying: true,
  subscaleOrder: ['integration_clarity', 'safety_network_trust', 'acceptance_boundary_charter'],
  subscales: {
    integration_clarity: { id: 'integration_clarity', label: { ar: 'التكامل والوضوح الذاتي', en: 'Integration & Clarity' }, description: { ar: 'ربط خيوط الفصول 0–13 في صورة متماسكة عن نفسك.', en: 'Weaving Chapters 0–13 into one steady self-portrait.' }, highNote: { ar: 'وعي ناضج يجمع نقاط القوة ومسارات التطوّر.', en: 'Clear integrated view uniting strengths and growth.' }, moderateNote: { ar: 'أبرز ٣ دروس راقت لك لتثبيتها في يومك.', en: 'Keep your top 3 takeaways visible daily.' }, lowNote: { ar: 'الوضوح يتعمّق بالتطبيق الصغير والمراجعة كل بضعة أشهر.', en: 'Clarity deepens calmly through small practice.' } },
    safety_network_trust: { id: 'safety_network_trust', label: { ar: 'الثقة في شبكة الأمان', en: 'Trust in Safety Network' }, description: { ar: 'معرفة من تلجأ إليه من أسرة ومرشدين وأصدقاء آمنين.', en: 'Knowing exactly which safe adults and allies have your back.' }, highNote: { ar: 'شبكة أمان واضحة تمنحك طمأنينة وشجاعة.', en: 'Strong safety circle bringing grounded courage.' }, moderateNote: { ar: 'اكتب اسمين أو ثلاثة يمكنك الاتصال بهم عند الحاجة.', en: 'Keep 2–3 trusted contacts clearly noted.' }, lowNote: { ar: 'وجود شخص واحد موثوق يصنع فارقاً عظيماً؛ لا تبقَ وحيداً.', en: 'Even one safe anchor transforms tough seasons.' } },
    acceptance_boundary_charter: { id: 'acceptance_boundary_charter', label: { ar: 'الالتزام بميثاق التقبّل والحدود', en: 'Acceptance & Boundaries Charter' }, description: { ar: 'الجمع بين احترام الجسد، الرياضة الممتعة، والحدود الواضحة.', en: 'Uniting body respect, joyful movement, and calm boundaries.' }, highNote: { ar: 'ميثاق عملي حيّ يرافقك نحو الشباب بثقة!', en: 'Living charter carrying you confidently forward!' }, moderateNote: { ar: 'اقرأ ميثاقك مرة أسبوعياً لتجديد التزامك اللطيف.', en: 'Revisit your charter weekly.' }, lowNote: { ar: 'ابدأ ببند واحد فقط من ميثاقك: احترام الجسد أو رفض السخرية.', en: 'Start with one charter line today.' } },
  },
  questions: [
    { id: 'TC14-01', subscaleId: 'integration_clarity', reverse: false, situationTag: { ar: 'صورة متكاملة', en: 'Whole Picture' }, text: { ar: 'أستطيع تلخيص أهم قوّة في شخصيتي وأهم عادة أرغب بتطويرها في الشهور القادمة.', en: 'I can name my clearest strength and one habit I want to grow next season.' }, eduComment: { high: { ar: 'ختام رائع ووعي ذاتي متين!', en: 'Strong, clear self-awareness!' }, moderate: { ar: 'اختيار عادة واحدة يكفي لتغيير ملموس.', en: 'One focused habit shifts real momentum.' }, low: { ar: 'راجع نتائج الفصول الأعلى وأبرز درساً واحداً فقط.', en: 'Pick just one highlight from earlier chapters.' }, skipped: { ar: 'الوضوح رحلة مستمرة.', en: 'Clarity keeps unfolding.' } } },
    { id: 'TC14-02', subscaleId: 'integration_clarity', reverse: true, situationTag: { ar: 'تشتّت', en: 'Overwhelm' }, text: { ar: 'بعد كل هذه الفصول ما زلت أشعر أنني يجب أن أصلح كل شيء في نفسي دفعة واحدة.', en: 'After all these chapters I still feel pressured to fix everything at once.' }, eduComment: { high: { ar: 'تريّث ناضج يحترم وتيرة النمو!', en: 'Wise patience honoring steady growth!' }, moderate: { ar: 'خطوة واحدة واضحة هذا الشهر تكفي جداً.', en: 'One clear focus this month is plenty.' }, low: { ar: 'لست مشروع إصلاح عاجلاً؛ أنت إنسان ينمو بخطوات لطيفة.', en: 'You are never broken—just steadily growing.' }, skipped: { ar: 'التدرّج أرحم وأدوم.', en: 'Gentle pacing lasts.' } } },
    { id: 'TC14-03', subscaleId: 'safety_network_trust', reverse: false, situationTag: { ar: 'شبكة أمان', en: 'Safety Team' }, text: { ar: 'أعرف اسمَي شخصين أو ثلاثة أثق بهم في البيت أو المدرسة للجوء إليهم عند الضيق.', en: 'I know two or three safe people at home or school I can reach out to anytime.' }, eduComment: { high: { ar: 'شبكة حماية متينة ومطمئنة!', en: 'Solid, reassuring safety network!' }, moderate: { ar: 'أضف جهة إرشاد مدرسي أو محلية كخيار إضافي.', en: 'Add a school counselor as an extra anchor.' }, low: { ar: 'دوّن اسم بالغ واحد مريح من الأسرة أو المدرسة أو النادي.', en: 'Start by noting one calm trusted adult.' }, skipped: { ar: 'راجع بطاقة الأمان والإحالة دائماً.', en: 'Safety links always remain ready.' } } },
    { id: 'TC14-04', subscaleId: 'safety_network_trust', reverse: true, situationTag: { ar: 'عزلة صامتة', en: 'Going Solo' }, text: { ar: 'أخطّط لتجاوز كل صعوبات السنوات القادمة بمفردي تماماً دون إشراك أي شخص.', en: 'I plan to push through every future difficulty completely alone.' }, eduComment: { high: { ar: 'نضج جميل يقدّر السند الآمن!', en: 'Mature balance valuing real support!' }, moderate: { ar: 'الاستقلال الحقيقي يختار المساعدة بذكاء.', en: 'True independence chooses support smartly.' }, low: { ar: 'أعظم رحلات النجاح لا تُقطَع وحدنا؛ السند الصادق قوّة.', en: 'No big journey thrives in isolation.' }, skipped: { ar: 'وجود داعم موثوق نعمة كبيرة.', en: 'Safe allies make life lighter.' } } },
    { id: 'TC14-05', subscaleId: 'acceptance_boundary_charter', reverse: false, situationTag: { ar: 'ميثاق التقبّل', en: 'Living Charter' }, text: { ar: 'ألتزم باحترام تغيّرات جسدي وممارسة حركة ممتعة منتظمة ووضع حدود واضحة ضد السخرية.', en: 'I commit to respecting body changes, enjoying steady movement, and holding firm limits against mockery.' }, eduComment: { high: { ar: 'التزام مشرق يرافقك نحو الشباب بثقة!', en: 'Bright charter carrying you confidently forward!' }, moderate: { ar: 'راجع ميثاقك شهرياً مع جدول الحركة الأسبوعي.', en: 'Check your charter and movement plan monthly.' }, low: { ar: 'ابدأ ببند واحد سهل تطبّقه هذا الأسبوع.', en: 'Begin with one easy charter promise this week.' }, skipped: { ar: 'ميثاقك ملكك وتعدّله كما تنمو.', en: 'Your charter grows alongside you.' } } },
    { id: 'TC14-06', subscaleId: 'acceptance_boundary_charter', reverse: true, situationTag: { ar: 'شروط قاسية', en: 'Harsh Conditions' }, text: { ar: 'ما زلت أربط احترامي لنفسي بالوصول لمظهر مثالي أو إرضاء كل من حولي.', en: 'I still tie self-respect to reaching a flawless look or pleasing everyone.' }, eduComment: { high: { ar: 'حرية داخلية رائعة تستحق الاحتفال!', en: 'Real inner freedom worth celebrating!' }, moderate: { ar: 'قيمتك حقيقية الآن قبل أي إنجاز إضافي.', en: 'Your worth stands real right now.' }, low: { ar: 'وقّع ميثاق التقبّل لتذكّر {{yourself}} أن الكرامة بلا شروط.', en: 'Sign the charter affirming dignity holds zero conditions.' }, skipped: { ar: 'أنت تستحق احتراماً دائماً بلا شروط.', en: 'Respect holds no conditions.' } } },
  ],
  evaluation: {
    high: { headline: { ar: 'ختام ناضج وميثاق تقبّل وحدود يرافقك بثقة', en: 'Integrated Clarity & Living Charter' }, body: { ar: 'جمعت خيوط الفصول 0–14 مع محور الجسد والرياضة وملحق الأمان في خطة واقعية هادئة.', en: 'You wove Chapters 0–14, Body & Movement, and Safety into one steady plan.' } },
    moderate: { headline: { ar: 'بداية قوية لرحلة الشباب بخطوات واضحة', en: 'Strong Launch Into Young Adulthood' }, body: { ar: 'أبقِ ميثاق التقبّل وشبكة الأمان في متناولك كل شهر.', en: 'Keep your charter and safety network close monthly.' } },
    low: { headline: { ar: 'خطوتك الأولى هي اختيار واحد لطيف اليوم', en: 'One Gentle Choice Launches Everything' }, body: { ar: 'احفظ أسماء بالغين موثوقين وابدأ بمشي خفيف وجملة احترام للذات.', en: 'Note trusted adults and start with light movement plus self-respect.' } },
    unanswered: { headline: { ar: 'فصل التكامل وميثاق التقبّل جاهز', en: 'Integration Chapter Ready' }, body: { ar: 'أجب لتتويج رحلتك بميثاقك الشخصي.', en: 'Answer to complete your personal charter.' } },
  },
  openingThought: { ar: 'أنت لا تصل إلى نهاية الكتاب لتصبح كاملاً؛ بل لتعرف كيف ترافق نفسك بصدق واحترام.', en: 'You finish this book not spotless—but knowing how to accompany yourself honestly.' },
  openingLetter: (name, sex) => makeGenderLetter({
    female: { ar: `عزيزتي {name}، تهانينا لوصولكِ إلى الفصل الرابع عشر! لقد قرأتِ جذوركِ وهويتكِ وعلاقاتكِ وتغيّرات جسدكِ بعين واعية ومحترمة. ميثاقكِ اليوم بسيط وقوي: احترام الجسد، حركة للحياة، حدود تحمي كرامتكِ، وشبكة أمان تسندكِ.`, en: `Dear {name}, congrats on reaching Chapter 14! Your closing charter is calm and strong: body respect, joyful movement, firm boundaries, and safe allies.` },
    male: { ar: `عزيزي {name}، تهانينا لوصولكَ إلى الفصل الرابع عشر! لقد بنيتَ خريطة واقعية تشمل هويتكَ وقيمكَ ولياقتكَ وحدودكَ. احتفظ بميثاق التقبّل وشبكة الأمان معكَ في كل خطوة قادمة.`, en: `Dear {name}, congrats on reaching Chapter 14! Carry your real-world map of values, movement, boundaries, and safe allies proudly forward.` },
    neutral: { ar: `مرحباً {name}، تهانينا بختام الفصول الأساسية 0–14! احتفظ بميثاق التقبّل وخطة الحركة الأسبوعية وشبكة الأمان رفقاء لك في المرحلة القادمة.`, en: `Dear {name}, congrats on completing Chapters 0–14! Keep your charter, movement plan, and safe network close ahead.` },
  }, name, sex),
  bodyAxisBridge: { ar: 'ميثاق التقبّل والحدود هنا يدمج خطة الحركة الأسبوعية الواقعية وتحدي فصل المقارنة عن الجسد كعادة حياة دائمة.', en: 'Your charter unites the Weekly Movement Plan and Comparison Reset as lifelong care.' },
  dialogueTitle: { ar: 'حوار الختام: نفسي اليوم ونفسي بعد عام', en: 'Closing Dialogue: Me Today & Next Year' },
  guidanceTalk: { ar: 'النجاح الأجمل في هذه الرحلة هو أن تنام وأنت تعرف أنك تتعلّم باحترام ولطف، وتملك خريطة واضحة لطلب الدعم.', en: 'The finest win here is sleeping peacefully knowing you are learning kindly with clear support.' },
  companionLetter: (name, sex) => makeGenderLetter({
    female: { ar: `يا {name}، ثقي بإيقاعكِ وكوني فخورة بكل خطوة صادقة خطوتِها هنا.`, en: `{name}, trust your pace and stand proud of every honest step here.` },
    male: { ar: `يا {name}، امضِ نحو مستقبلكَ بثقة هادئة، وقوّة تعرف متى تتحرّك ومتى ترتاح.`, en: `{name}, step ahead with calm confidence that knows both effort and rest.` },
    neutral: { ar: `يا {name}، مستقبلك أوسع من كل مقارنة اليوم — امضِ بثبات ولطف.`, en: `{name}, your future is far wider than today’s noise—walk steadily.` },
  }, name, sex),
  gentleDialogue: [
    { speaker: { ar: 'نفسي اليوم', en: 'Me Today' }, line: { ar: 'هل سأتقن كل شيء فور خروجي؟', en: 'Will I master everything instantly?' } },
    { speaker: { ar: 'نفسي بعد عام', en: 'Me Next Year' }, line: { ar: 'لا؛ لكن خطواتك الصغيرة الثابتة صنعت هدوءاً وثقة حقيقية.', en: 'No—yet your tiny steady habits built genuine calm and trust.' } },
  ],
  exercises: [
    { id: 'tc14-ex1', illustrationKey: 'teen_acceptance_card', title: { ar: 'ميثاق التقبّل والحدود النهائي', en: 'Final Acceptance & Boundaries Charter' }, duration: { ar: '6 دقائق', en: '6 min' }, goal: { ar: 'توقيع التزام لطيف للمرحلة القادمة.', en: 'Sign a kind personal charter.' }, steps: [{ ar: 'أحترم تغيّرات جسدي وأبتعد عن المقارنة القاسية.', en: 'Respect body shifts & drop harsh comparison.' }, { ar: 'أمارس حركة ممتعة أسبوعياً دون عقاب.', en: 'Enjoy flexible weekly movement.' }, { ar: 'أحمي كرامتي وأطلب الدعم الآمن عند الحاجة.', en: 'Hold firm limits & invite safe help.' }], writePrompt: { ar: 'توقيعي الشخصي والتزامي الأول لهذا العام هو...', en: 'My signature promise for this year is…' } },
    { id: 'tc14-ex2', illustrationKey: 'teen_growth_path', title: { ar: 'شبكة الأمان الثلاثية', en: 'My Three-Anchor Safety Team' }, duration: { ar: '3 دقائق', en: '3 min' }, goal: { ar: 'توثيق أسماء الدعم الآمن.', en: 'Keep trusted contacts handy.' }, steps: [{ ar: 'شخص موثوق في الأسرة.', en: 'One family anchor.' }, { ar: 'مرشد أو معلّم في المدرسة.', en: 'One school anchor.' }, { ar: 'صديق صادق يحترم حدودي.', en: 'One loyal respectful peer.' }], writePrompt: { ar: 'شبكة أماني الدائمة تضم...', en: 'My steady safety network includes…' } },
  ],
  tipsTitle: { ar: 'توصيات ختامية لرحلتك القادمة', en: 'Closing Notes Ahead' },
  tips: [
    { ar: 'عُد لقراءة ميثاقك مرة في بداية كل فصل دراسي.', en: 'Revisit your charter every new term.' },
    { ar: 'الحدود الواعية والرياضة الهادئة والرفقة الطيبة أفضل استثمار.', en: 'Limits, joyful movement, and loyal peers last forever.' },
  ],
  miniDialogues: [
    { situation: { ar: 'عند الشعور بحيرة في خطوة قادمة', en: 'Unsure of the next step' }, insteadOf: { ar: 'أنسحب خوفاً.', en: 'Freeze in doubt.' }, trySaying: { ar: '«سأراجع قيمي، أستشير داعماً، وأخطو خطوة صغيرة».', en: '“Check my values, ask an ally, take one small step.”' } },
  ],
  story: {
    title: { ar: 'البوصلة التي أصبحت عادة', en: 'The Compass That Became a Habit' },
    body: { ar: 'احتفظ شاب وفتاة بصفحة ميثاق قصيرة على مكتبيهما. لم تغيّر الصفحة حياتهما في يوم، لكنها خلال عام أبعدتهما عن عشرات المقارنات المرهقة ووجّهتهما نحو نوم أفضل وحركة أمتع وصداقات أصدق.', en: 'One short charter page taped near the desk reshaped a whole year—less comparison noise, steadier sleep, joyful movement, and safer friends.' },
    moral: { ar: 'الرسالة: المبادئ الصغيرة المكتوبة تُصنع بها حياة هادئة وواثقة.', en: 'Lesson: Small written principles shape confident, calm lives.' },
  },
  motivationalThoughts: [
    { ar: 'أحترم نفسي وجسدي وحدودي في كل خطوة.', en: 'I honor myself, my body, and my limits.' },
    { ar: 'لست وحدي أبداً؛ شبكتي الآمنة تسندني دائماً.', en: 'Never alone—my safe network walks beside me.' },
  ],
};

export const TEEN_CHAPTERS_10_TO_14: TeenFullChapterModule[] = [
  TEEN_CHAPTER_10,
  TEEN_CHAPTER_11,
  TEEN_CHAPTER_12,
  TEEN_CHAPTER_13,
  TEEN_CHAPTER_14,
];
