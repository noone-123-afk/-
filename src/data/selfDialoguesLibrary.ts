import type { BilingualText } from '../types/platform';
import type { ScoreBand } from './companionLetters';

export interface StructuredSelfDialogue {
  id: string;
  chapterId: string;
  axis: 1 | 2 | 3 | 4 | 5;
  archetype: BilingualText;
  innerDialogue: BilingualText;
  balancedReply: BilingualText;
  howToThink: BilingualText;
  priorityBands: ScoreBand[];
  sensitive?: boolean;
}

export interface LiteraryReflection {
  id: string;
  chapterId: string;
  collection: 1 | 2 | 3;
  title: BilingualText;
  body: BilingualText;
  sensitive?: boolean;
}

export interface MicroExercise {
  id: string;
  chapterId: string;
  title: BilingualText;
  body: BilingualText;
  sensitive?: boolean;
}

/**
 * Complete library of 57 structured 3-part self-dialogues (archetype, inner voice,
 * balanced reply, and cognitive reframe method) distributed cleanly across Chapters 1–9.
 */
export const STRUCTURED_SELF_DIALOGUES: StructuredSelfDialogue[] = [
  // --- Chapter 1: personality (6) ---
  {
    id: 'd-06', chapterId: 'personality', axis: 1,
    archetype: { ar: 'الذات الهوياتية للخطأ', en: 'Identity-Locked Self' },
    innerDialogue: { ar: '«أنا إنسان فوضوي ومُماطل بطبعي؛ هذه هويتي الثابتة، وكل محاولة لتغييرها مجرد تمثيل مؤقت سينتهي.»', en: '“I am naturally messy and procrastinating; this is my fixed identity, and every attempt to change is temporary acting.”' },
    balancedReply: { ar: '«الفوضى أو المماطلة نمط سلوكي مرتبط بظروف ومهام محددة، وليست بطاقة هوية أبدية. الدليل على ذلك أنك تنضبط في أمور تهمك أو تتضح خطواتها.»', en: '“Disorganization or procrastination is a situational pattern, not a permanent identity tag. You already stay disciplined when tasks feel clear and meaningful.”' },
    howToThink: { ar: 'استبدل أفعال الكينونة المطلقة («أنا كذا») بوصف السلوك المشروط («أُماطل عندما تكون المهمة غامضة أو كبيرة جداً»)، ثم صمّم خطوة أولى واضحة.', en: 'Replace fixed labels (“I am X”) with conditional descriptions (“I delay when a task feels unclear”), then design one small starting step.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-03', chapterId: 'personality', axis: 1,
    archetype: { ar: 'الذات المُقارنة بالذروات', en: 'Peak-Comparing Self' },
    innerDialogue: { ar: '«أقرأ ما يحققه الآخرون وأشعر أنني متأخر بسنوات ضوئية، وكأن عمري يمر وأنا في هامش الحياة بلا أثر يُذكر.»', en: '“Seeing what others achieve makes me feel light-years behind, as if life passes while I remain on the margins.”' },
    balancedReply: { ar: '«أنت تقارن كواليسك بواجهة منتقاة لغيرك، وتتجاهل الفروق في رأس المال الاجتماعي والمادي والظروف النفسية. التوقيت الزمني ليس مسطرة واحدة للجميع، والعدالة تبدأ بمقارنة نفسك بقدرتك السابقة.»', en: '“You compare your behind-the-scenes to curated highlights while ignoring unequal resources and timing. Fairness starts by comparing yourself to your own earlier baseline.”' },
    howToThink: { ar: 'طبّق إعادة ضبط المرجع: حدد متغيراً واحداً فقط للمقارنة (الالتزام الأسبوعي مثلاً)، واستبعد الدخل أو الشهرة أو الظروف الموروثة من الحكم على قيمتك.', en: 'Reset the benchmark: pick one variable you control (such as weekly follow-through) and remove inherited circumstances from your self-worth.' },
    priorityBands: ['developing'],
  },
  {
    id: 'd-12', chapterId: 'personality', axis: 2,
    archetype: { ar: 'الذات الباحثة عن البصمة المستنسخة', en: 'Imitation-Seeking Self' },
    innerDialogue: { ar: '«إذا لم تكن بصمتي شبيهة بنماذج النجاح المعروفة فهذا يعني أنني بلا تميز، وأن قدراتي المحدودة لا تصلح لصناعة أثر.»', en: '“If my mark does not mirror famous success stories, I must lack distinction and impact.”' },
    balancedReply: { ar: '«التكامل البشري يقوم على تباين القدرات العقلية والاجتماعية والمادية والنفسية. بصمتك تتشكل من تقاطع ما تتقنه مع ما تهتم به بصدق، لا من تقليد غيرك.»', en: '“Human strength rests on diverse gifts. Your authentic mark forms where skill meets honest care—never by copying another template.”' },
    howToThink: { ar: 'أجرِ جرد أصولك الفردية: اكتب نقطة قوة معرفية، وأخرى علائقية، وأخرى تنظيمية، واسأل أين يمكن توظيفها في دائرتك الحالية.', en: 'Inventory one mental, one relational, and one organizational strength and ask where they fit in your current circle.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-34', chapterId: 'personality', axis: 1,
    archetype: { ar: 'الذات المُرتابة من النجاح المؤقت', en: 'Success-Suspicious Self' },
    innerDialogue: { ar: '«عندما يمضي يوم جيد أو أُنجز مهمة بنجاح، لا أستطيع أن أطمئن؛ أنتظر اللحظة التي سينكشف فيها أمري أو ينهار فيها كل شيء، وكأن الراحة فخ مؤقت.»', en: '“When a good day arrives, I cannot relax—I wait for things to collapse, as if calm were a trap.”' },
    balancedReply: { ar: '«الريبة من الاستقرار شائعة لدى من اعتادوا التوتر أو الصدمات، لأن الجهاز العصبي يربط الهدوء بالخطر غير المتوقع. اليوم الجيد لا يلغي تاريخك، لكنه أيضاً لا يقتضي أن تمنعه من الحدوث؛ يمكنك أن تعيشه بحذر واقعي لا بذعر.»', en: '“Suspicion of calm is common after prolonged stress. A good day need not erase the past—you may still receive it calmly without panic.”' },
    howToThink: { ar: 'راقب الفارق بين الحذر التخطيطي (الاستعداد للاحتمالات) والقلق الاستباقي (استباق الانهيار). سجّل حقيقة واحدة إيجابية في نهاية اليوم دون تهويل ودون تقليل.', en: 'Distinguish planning from dread; record one grounded positive fact each evening without exaggerating or minimizing it.' },
    priorityBands: ['balanced', 'high'],
  },
  {
    id: 'd-48', chapterId: 'personality', axis: 1,
    archetype: { ar: 'الذات المُتوجسة من الاستحقاق', en: 'Worth-Doubting Self' },
    innerDialogue: { ar: '«عندما أُنجز شيئاً جيداً أو أجد راحة مستحقة، يظهر صوت يخبرني أنني لم أبذل ما يكفي وأن هناك من هو أولى مني؛ فأُفسد اللحظة بالشك والتقليل، وكأنني أخشى أن أُعاقب إذا شعرتُ بالرضا.»', en: '“When I earn rest or finish something well, a voice whispers I did not do enough, spoiling satisfaction.”' },
    balancedReply: { ar: '«الاستحقاق ليس مكافأة تُمنح بعد الوصول إلى الكمال المطلق، بل نتيجة طبيعية للالتزام والحدود الصحية. إنكار جهدك لا يرفع مستوى تواضعك؛ بل يدرّب عقلك على رفض التقدير العادل ويُبقيك في حالة استحقاق ناقص دائمة.»', en: '“Deservingness grows from honest effort and healthy limits—not flawless perfection. Dismissing your work trains your mind to refuse fair recognition.”' },
    howToThink: { ar: 'استبدل التضخيم أو الإنكار بالوصف الدقيق: سجّل ما فعلته فعلاً في سطرين محايدين، واقبل الأثر المقابل له دون مقارنة بغيرك ودون تحميل نفسك أعباء الآخرين.', en: 'Log what you actually accomplished in two neutral lines and accept the fair outcome without guilt.' },
    priorityBands: ['balanced', 'high'],
  },
  {
    id: 'd-30', chapterId: 'personality', axis: 5,
    archetype: { ar: 'الذات المُتصالحة مع الرحلة', en: 'Journey-Reconciled Self' },
    innerDialogue: { ar: '«أحياناً أتساءل إن كنتُ سأصل فعلاً إلى صورة واضحة ومستقرة عن نفسي، أم أنني سأبقى في محاولات مستمرة.»', en: '“Sometimes I wonder whether I will ever reach steady clarity about myself or always remain a work in progress.”' },
    balancedReply: { ar: '«الاتزان ليس محطة جمود نهائية، بل قدرة متكررة على العودة إلى المركز بعد كل اهتزاز. استمرارك في السؤال والمحاولة دليل وعي حي لا ينطفئ.»', en: '“Balance is not static arrival—it is the practiced ability to return to center after shaking. Continuing to ask and try proves living awareness.”' },
    howToThink: { ar: 'اختم كل أسبوع بثلاثة أسطر ثابتة: ما الذي ثبت؟ ما الذي تعثّر؟ وما الخطوة الواحدة للأسبوع القادم؟ ثم أغلق الملف بهدوء.', en: 'Close each week with three steady lines: what held firm, what slipped, and one step for next week.' },
    priorityBands: ['high', 'balanced'],
  },

  // --- Chapter 2: emotional-intelligence (6) ---
  {
    id: 'd-02', chapterId: 'emotional-intelligence', axis: 1,
    archetype: { ar: 'الذات الجالدة الانتقامية', en: 'Punishing Inner Critic' },
    innerDialogue: { ar: '«لو كنتُ أشد قسوة على نفسي لما وصلتُ إلى هذا التراخي؛ يجب أن أُعاقب نفسي وأحرمها من الراحة حتى تتأدب وتنضبط.»', en: '“If I were harsher on myself, I would not slack off; I must withhold rest until I behave.”' },
    balancedReply: { ar: '«العقاب الذاتي يرفع الكورتيزول ويزيد التسويف، ولا يبني انضباطاً مستداماً. الانضباط الفعّال يقوم على تصميم البيئة وتقليل الاحتكاك، لا على إذلال النفس بعد السقوط.»', en: '“Self-punishment spikes stress and fuels avoidance instead of durable discipline. Lasting discipline redesigns your environment rather than humiliating you.”' },
    howToThink: { ar: 'قِس الأثر السلوكي للغضب: هل جعلتك القسوة السابقة تُنجز أكثر على المدى الطويل أم أدخلتك في حلقة تجنب؟ استبدل «العقاب» بـ«المراجعة الباردة».', en: 'Measure outcomes: did past harshness improve long-term output or trigger avoidance? Swap punishment for cool review.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-33', chapterId: 'emotional-intelligence', axis: 1,
    archetype: { ar: 'الذات المُنهكة من المراجعة الليلية', en: 'Late-Night Ruminating Self' },
    innerDialogue: { ar: '«مع حلول الليل أفتح كل ملفات اليوم وأُعيد تمثيل كل كلمة قلتها أو سكتّ عنها، وأُقنع نفسي أنني أُحاسب نفسي بدقة، بينما الحقيقة أنني أُعيد جرح نفسي بلا أي فائدة تُذكر.»', en: '“At night I replay every word I said or swallowed, calling it accountability while only reopening wounds.”' },
    balancedReply: { ar: '«المراجعة الليلية تحت وطأة التعب ليست تحليلاً؛ إنها اجترار ذهني يضخّم الأخطاء ويحجب التفاصيل المتوازنة. العقل المرهق يميل إلى الانتقائية السلبية، ولذلك فإن إصدار أحكام على يومك قبل النوم يشبه قراءة الأشعة في إضاءة خافتة.»', en: '“Exhausted late-night replay is rumination, not insight—like reading an X-ray in dim light.”' },
    howToThink: { ar: 'أنشئ حدّاً زمنياً للمراجعة: لا تفتح ملف التقييم بعد الساعة التاسعة مساءً. إذا طرأت فكرة مهمة، دوّنها في سطر واحد بعنوان «للمراجعة غداً صباحاً» وأغلق الورقة.', en: 'Set a 9 PM cutoff for self-review. Park pressing thoughts under “Review tomorrow morning” and rest.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-38', chapterId: 'emotional-intelligence', axis: 3,
    archetype: { ar: 'الذات المُفرطة في تفسير الصمت', en: 'Silence-Overreading Self' },
    innerDialogue: { ar: '«لم يرد فوراً أو التزم الصمت في الاجتماع؛ إذن هو غاضب مني أو يقلل من شأني، ولا بد أن أُعيد قراءة كل كلامي السابق لأجد أين أخطأت.»', en: '“They paused or replied late—they must be upset with me, so I dissect everything I said.”' },
    balancedReply: { ar: '«الصمت فراغ معلوماتي يملؤه القلق عادةً بقصص سلبية. قد يكون الصمت ناتجاً عن التفكير، أو الإرهاق، أو عدم وضوح الرؤية لدى الطرف الآخر، ولا يصح بناؤه كدليل إدانة.»', en: '“Silence is missing data that anxiety fills with grim stories; it may simply reflect thought, fatigue, or distraction.”' },
    howToThink: { ar: 'مارس تأجيل التفسير: اكتب ثلاث فرضيات محايدة للصمت، ولا تتخذ إجراءً علائقياً إلا بناءً على سلوك متكرر أو سؤال مباشر وهادئ عند الحاجة.', en: 'Delay conclusions: list three neutral reasons for silence before reacting or asking calmly.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-18', chapterId: 'emotional-intelligence', axis: 3,
    archetype: { ar: 'الذات المُبالغة في قراءة النوايا', en: 'Mind-Reading Self' },
    innerDialogue: { ar: '«نظراتهم وتأخرهم في الدعوة يعني أنهم يتآمرون أو يستصغرونني؛ أنا أقرأ ما وراء السطور بوضوح.»', en: '“Their glances and delay mean they look down on me; I read between the lines clearly.”' },
    balancedReply: { ar: '«قراءة النوايا افتراض لا دليل، وغالباً ما تعكس قلقك الداخلي أكثر مما تعكس واقع الآخرين. ما لم يُصرَّح به أو يُثبَت بسلوك متكرر فهو ظن.»', en: '“Mind-reading is assumption, not proof—it usually mirrors inner worry more than others’ motives.”' },
    howToThink: { ar: 'ضع علامة «ظن غير مُثبت» على كل تفسير يبدأ بـ«هم يقصدون»، واطلب الدليل السلوكي المباشر قبل بناء أي رد فعل.', en: 'Tag any “they meant to” story as “unproven guess” and wait for observable facts.' },
    priorityBands: ['developing', 'high'],
  },
  {
    id: 'd-47', chapterId: 'emotional-intelligence', axis: 1,
    archetype: { ar: 'الذات المُفرطة في اختبار الولاء الداخلي', en: 'Over-Testing Devotion Self' },
    innerDialogue: { ar: '«إذا شعرتُ بالتعب أو الملل من هدفي فهذا يعني أنني غير صادق في رغبتي، وأنني شخص متقلب لا يستحق أن يُكمل ما بدأه؛ لذلك أُضاعف جلد الذات كلما فترتُ لأثبت لنفسي أنني لا أزال مخلصاً للطريق.»', en: '“Feeling bored or tired must mean I am insincere, so I punish myself to prove loyalty.”' },
    balancedReply: { ar: '«الإخلاص لهدف لا يعني غياب الملل أو التعب أو التذبذب العاطفي؛ حتى أكثر المهن والرسائل قيمة تمر بفترات رتابة واستنزاف. الخلط بين «فتور الشعور» وبين «انعدام الصدق» يخلق محاكمة داخلية لا تنتهي وتُسرّع الانسحاب الفعلي.»', en: '“Commitment never requires nonstop excitement. Confusing temporary flatness with insincerity fuels needless self-trial.”' },
    howToThink: { ar: 'افصل بين المشاعر اللحظية والالتزام الهيكلي: حدد يوماً أسبوعياً للمراجعة الموضوعية (هل لا يزال الهدف يخدم قيمي؟)، وفي بقية الأيام التزم بالحد الأدنى المتفق عليه دون إشعال حرب نفسية مع مزاجك.', en: 'Hold one calm weekly review for alignment; on other days simply honor your gentle minimum.' },
    priorityBands: ['balanced', 'high'],
  },
  {
    id: 'd-27', chapterId: 'emotional-intelligence', axis: 5,
    archetype: { ar: 'الذات المُترددة في الاعتذار أو التصحيح', en: 'Correction-Hesitant Self' },
    innerDialogue: { ar: '«لو اعترفتُ بخطئي أو غيّرتُ رأيي فسيظن الناس أنني ضعيف ومتذبذب؛ الأفضل أن أُكابر حتى النهاية.»', en: '“Admitting a mistake or updating my view will make me look weak, so I double down.”' },
    balancedReply: { ar: '«المكابرة على خطأ واضح استنزاف مضاعف، بينما التصحيح المبكر علامة نضج وقوة داخلية. الثبات الحقيقي في المبادئ لا في العناد.»', en: '“Defending a clear error drains twice the energy; early correction signals maturity and inner steadiness.”' },
    howToThink: { ar: 'فرّق بين تغيير الموقف (تحديث للمعلومة) وتقلّب الشخصية؛ صِغ التصحيح بلغة مباشرة ومختصرة دون تبرير مبالغ فيه.', en: 'Separate updating facts from weak character; state corrections plainly without over-explaining.' },
    priorityBands: ['balanced', 'high'],
  },

  // --- Chapter 3: attachment (7) ---
  {
    id: 'd-13', chapterId: 'attachment', axis: 3,
    archetype: { ar: 'الذات المُعمِّمة في الحكم على الآخرين', en: 'All-or-Nothing Judge Self' },
    innerDialogue: { ar: '«تأخر في الرد أو قال كلمة جافة اليوم؛ إذن هو شخص أناني ولا يحترمني، ويجب أن أُغلق ملفه نهائياً.»', en: '“One dry word or late reply proves they are selfish and disrespectful—time to cut them off.”' },
    balancedReply: { ar: '«أنت تُصدر حكماً كلياً على شخصية من سلوك لحظي واحد. السلوك يخضع لضغط اللحظة وسياقها، والحكم العادل يتطلب نمطاً متكرراً أو حواراً واضحاً.»', en: '“A single strained moment cannot define a whole character; fair judgment looks for patterns or calm clarification.”' },
    howToThink: { ar: 'اكتب ثلاثة تفسيرات بديلة للسلوك قبل أن تتخذ موقفاً (ضغط عمل، سوء فهم، انشغال)، ثم اجعل قرارك متناسباً مع مستوى اليقين الفعلي.', en: 'List three alternate explanations before deciding distance.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-14', chapterId: 'attachment', axis: 3,
    archetype: { ar: 'الذات الدفاعية أمام الاختلاف', en: 'Defensive-Debate Self' },
    innerDialogue: { ar: '«يُعارض طروحاتي بإصرار؛ هذا هجوم شخصي يريد إثبات تفوقه، ويجب أن أدافع عن رأيي بكل قوة حتى لا أخسر.»', en: '“Disagreeing firmly feels like a personal attack, so I must defend hard to avoid losing.”' },
    balancedReply: { ar: '«الاختلاف في الرأي ليس اعتداءً على الذات؛ قد يكشف لك زاوية عمياء أو افتراضاً لم تختبره. التمسك بالحقيقة أرقى من الانتصار في جدال.»', en: '“Disagreement need not threaten your worth; it may highlight a blind spot worth examining.”' },
    howToThink: { ar: 'مارس تلخيص رأي الخصم بإنصاف قبل الرد: إذا استطعت صياغة حجته بحيث يوافق عليها، فقد خرجت من الدفاع إلى التحليل.', en: 'Fairly summarize their argument before replying to move from defense to clarity.' },
    priorityBands: ['balanced', 'high'],
  },
  {
    id: 'd-15', chapterId: 'attachment', axis: 3,
    archetype: { ar: 'الذات المُسرفة في العتاب', en: 'Over-Reproaching Self' },
    innerDialogue: { ar: '«الجميع قصّر معي وخذلني؛ يجب أن أُعاتب كل واحد وأشرح له ألمه حتى يدرك حجم ما فعل.»', en: '“Everyone disappointed me; I must reproach each one until they grasp the hurt.”' },
    balancedReply: { ar: '«العتب استثمار محدود لا يُمنح إلا لمن يمتلك المودة والقدرة على الاستيعاب. صرفه على من لا يبالي يرفع قيمة المؤذي ويستنزف كرامتك.»', en: '“Honest reproach works only with those who hold both warmth and willingness to listen.”' },
    howToThink: { ar: 'صنّف الطرف الآخر ضمن ثلاث دوائر: عتب بنّاء، تعديل حدود صامت، أو فك ارتباط تدريجي — واختر الأداة التي تحفظ طاقتك.', en: 'Place the person into one circle: constructive dialogue, quiet distance, or gradual closure.' },
    priorityBands: ['developing'],
  },
  {
    id: 'd-16', chapterId: 'attachment', axis: 3,
    archetype: { ar: 'الذات المُبرِّرة للآخرين على حساب نفسها', en: 'Self-Erasing Excuser' },
    innerDialogue: { ar: '«أعذره على إهماله لأنه مضغوط، أما أنا فلو قصّرتُ في دقيقة أُدين نفسي بلا رحمة؛ هكذا أكون منصفاً.»', en: '“I excuse their neglect because they are stressed, yet judge myself harshly for a single minute’s slip.”' },
    balancedReply: { ar: '«الإنصاف ليس إلغاءً للذات؛ المعيار الأخلاقي السليم يوازن بين تفهّم ظروف الآخر وحماية حقوقك وحدودك النفسية.»', en: '“Fairness never cancels yourself; empathy for others belongs beside protection of your own boundaries.”' },
    howToThink: { ar: 'طبّق اختبار المرآة: لو جاءك صديق يشكو من نفس السلوك الذي تمارسه ضد نفسك، ماذا ستنصحه؟ التزم بثلث تلك النصيحة على الأقل.', en: 'Use the mirror test: apply at least a third of the kindness you would advise a friend.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-17', chapterId: 'attachment', axis: 3,
    archetype: { ar: 'الذات المُعلّقة بالانتظار', en: 'Suspended-Waiting Self' },
    innerDialogue: { ar: '«لو أرسل رسالة أو اعتذر لتغيّر شعوري فوراً؛ سأبقى في حالة ترقب حتى يصحّح الآخر ما كسره.»', en: '“If they only apologized, I would feel calm immediately; so I keep waiting for them to fix it.”' },
    balancedReply: { ar: '«ربط اتزانك النفسي بقرار شخص آخر يسلّم مفاتيح استقرارك ليدٍ لا تملكها. يمكنك إغلاق الجرح الداخلي حتى لو لم يأتِ الاعتذار الخارجي.»', en: '“Handing your calm to someone else’s apology gives away keys you deserve to hold yourself.”' },
    howToThink: { ar: 'حدد نقطة إغلاق زمنية للانتظار، ووجّه طاقتك بعدها إلى سلوك يعتمد عليك وحدك (عمل، رياضة، ترتيب مساحة).', en: 'Set a clear time boundary for waiting, then invest in actions wholly under your control.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-51', chapterId: 'attachment', axis: 3,
    archetype: { ar: 'الذات المُصنِّفة للبشر في صناديق مغلقة', en: 'Rigid-Box Labeling Self' },
    innerDialogue: { ar: '«أخطأ معي في موقف واضح، إذن هو شخص لا يُؤتمن على الإطلاق، وكل ما قاله في الماضي كان زيفاً؛ لا أريد أن أسمع تفسيراً ولا أن أرى أي جانب آخر، لأن فتح الباب يعني السذاجة.»', en: '“They slipped once—so everything before was fake and I must seal the box forever.”' },
    balancedReply: { ar: '«التصنيف الثنائي المطلق (ملاك أو شيطان، وفيّ أو خائن بالكامل) يريح العقل مؤقتاً لكنه يفقده دقة التقدير. البشر معقدون، ويمكن لشخص أن يمتلك صدقاً في جانب وقصوراً أو خطأً في جانب آخر، والتمييز بينهما يحميك دون أن يُعميك.»', en: '“Black-and-white sorting feels safe briefly yet blurs judgment. Nuance protects without blinding you.”' },
    howToThink: { ar: 'استبدل إغلاق الملف بالعداء بتحديث مستوى الثقة: أبقِ التقييم في نطاق السلوك والظرف، وقرّر ما الذي يُؤتمن عليه هذا الشخص وما الذي لا يُؤتمن عليه بهدوء.', en: 'Update trust scope calmly rather than declaring total betrayal or blind trust.' },
    priorityBands: ['balanced', 'high'],
  },
  {
    id: 'd-53', chapterId: 'attachment', axis: 3,
    archetype: { ar: 'الذات المُراقِبة لدوائر العتب', en: 'Misplaced-Reproach Self' },
    innerDialogue: { ar: '«أشعر أنني أُعاتب كثيراً في داخلي، ثم ألوم نفسي لأنني حساس، ثم أُفرغ العتاب في أشخاص لا علاقة لهم بالموقف؛ في النهاية أخسر القريب والبعيد وأبقى وحيداً في صراعي.»', en: '“Bottled reproach leaks onto innocent people nearby, leaving me lonelier in the end.”' },
    balancedReply: { ar: '«العتب غير المنضبط يتسرب إلى أقرب الناس أو أضعفهم عندما لا نُحدد مصدر الألم بدقة ولا نُصنّف المستحقين. ضبط دائرة العتب هو مهارة حماية نفسية: لا تمنح العتاب لمن لا يحمله، ولا تُحمّله لمن لم يشارك في سببه.»', en: '“Precision in reproach protects close bonds: never spill one hurt onto those who did not cause it.”' },
    howToThink: { ar: 'قبل أي عتاب، أجب عن ثلاثة أسئلة: هل هذا الشخص شريك في الواقعة؟ هل يمتلك القدرة على الإصغاء؟ وهل سيفيد العتاب في تعديل السلوك فعلاً؟', en: 'Check three questions before speaking: did they cause it, can they listen, and will dialogue improve behavior?' },
    priorityBands: ['developing', 'high'],
  },

  // --- Chapter 4: coping (7) ---
  {
    id: 'd-01', chapterId: 'coping', axis: 1,
    archetype: { ar: 'الذات الكارثية المُعمِّمة', en: 'Catastrophizing Self' },
    innerDialogue: { ar: '«لقد تعثرت مرة أخرى في خطتي، وهذا يثبت أنني عاجز ولا أستحق أن أبدأ من جديد، وأن كل ما حاولت بناءه انتهى بلا قيمة.»', en: '“One slip in my plan proves I am helpless and erases everything I built.”' },
    balancedReply: { ar: '«التعثر في مرحلة لا يُلغي مساراً كاملاً؛ أنت تخلط بين فشل سلوكٍ في يومٍ ما وبين عجزٍ دائم في الهوية. السقوط جزء من منحنى التعلم، والانقطاع المؤقت لا يمحو الخبرة التي تراكمت لديك.»', en: '“A pause never erases a path. Stumbling is part of learning, and accumulated experience stays yours.”' },
    howToThink: { ar: 'استخدم أسلوب فحص الأدلة: اكتب الواقعة كما رصدتها كاميرا (تأجيل مهمة)، ثم اسأل نفسك عن دليل واحد يثبت «الاستحالة المطلقة»؛ ستجد أن التعميم ينهار أمام الواقع.', en: 'Record only what a camera would see, then ask for one fact proving “absolute impossibility.”' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-10', chapterId: 'coping', axis: 2,
    archetype: { ar: 'الذات المثالية في التغيير', en: 'All-or-Nothing Changer' },
    innerDialogue: { ar: '«إما أن أُغيّر كل عاداتي السلبية وألتزم بنسبة مئة في المئة، وإلا فالأفضل أن أؤجل التغيير إلى وقت أنسب.»', en: '“Either I overhaul every habit at 100%, or I postpone everything until later.”' },
    balancedReply: { ar: '«قاعدة الكل أو لا شيء هي أكبر عدو للتغيير السلوكي. نسبة إنجاز متواضعة ومستمرة تتفوق على خطة مثالية لا ترى النور.»', en: '“All-or-nothing stalls growth; modest consistent action outperforms perfection stuck on paper.”' },
    howToThink: { ar: 'طبّق قاعدة الحد الأدنى القابل للتنفيذ: حدد نسخة مصغرة جداً من العادة للأيام الصعبة بحيث تبقى مرتبطاً بالمسار دون إنهاك.', en: 'Define a tiny minimum version for hard days so momentum stays gently alive.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-22', chapterId: 'coping', axis: 4,
    archetype: { ar: 'الذات المُستعجلة للنتائج', en: 'Impatient-Outcome Self' },
    innerDialogue: { ar: '«أسعى منذ أسابيع ولا أرى تحولاً جذرياً؛ يبدو أن طريقي خاطئ وأن الجهد يذهب هباءً.»', en: '“Weeks passed without dramatic results—my effort must be wasted.”' },
    balancedReply: { ar: '«الأنظمة المعقدة لا تستجيب فوراً؛ التراكم يظهر أولاً في البنية والمهارة قبل أن يظهر في المؤشرات الظاهرة. التقييم المبكر يُفسد التجربة.»', en: '“Complex growth strengthens quietly in structure and skill before visible results appear.”' },
    howToThink: { ar: 'حدد مؤشرات قياس مبكرة (عدد ساعات العمل المركّز، جودة المخرجات، انخفاض الأخطاء) بدلاً من انتظار النتيجة النهائية وحدها.', en: 'Track early process metrics (focused hours, fewer slips) alongside final goals.' },
    priorityBands: ['balanced', 'high'],
  },
  {
    id: 'd-23', chapterId: 'coping', axis: 4,
    archetype: { ar: 'الذات المُنهارة عند أول هبوط', en: 'Dip-Collapsing Self' },
    innerDialogue: { ar: '«انخفض حماسي اليوم وشعرتُ بالفتور؛ إذن فقدتُ شغفي، وهذا يعني أنني لا أصلح لهذا الطريق.»', en: '“My energy dipped today; I must have lost passion and do not belong on this path.”' },
    balancedReply: { ar: '«الحماس حالة عاطفية متقلبة، بينما الاستمرار منظومة سلوكية. فتور اليوم طبيعي، والعودة بخطوة صغيرة تحفظ استمرارية المسار.»', en: '“Motivation shifts like weather; consistency is a steady system carried by small steps.”' },
    howToThink: { ar: 'افصل بين المشاعر والجدول: نفّذ الحد الأدنى المتفق عليه حتى لو كان الشعور فاتراً، ثم قيّم المسار بعد انتهاء الأسبوع.', en: 'Complete the light minimum even on flat days, then evaluate at week’s end.' },
    priorityBands: ['developing'],
  },
  {
    id: 'd-43', chapterId: 'coping', axis: 4,
    archetype: { ar: 'الذات المُحبطة من المنحنى المسطّح', en: 'Plateau-Discouraged Self' },
    innerDialogue: { ar: '«أعمل بانتظام لكن النتائج تبدو ثابتة لا تتحرك؛ يبدو أنني وصلتُ إلى سقفي وأن الاستمرار مجرد تكرار ممل.»', en: '“Steady effort shows flat numbers; maybe I hit my ceiling.”' },
    balancedReply: { ar: '«المنحنى المسطّح غالباً ما يسبق قفزة مهارية أو إعادة تنظيم داخلية، وهو جزء طبيعي من أي مسار طويل. الحكم على الجدوى أثناء التسطيح يشبه الحكم على البذرة قبل تشقق القشرة.»', en: '“Plateaus often precede quiet leaps—judging mid-plateau is judging a seed underground.”' },
    howToThink: { ar: 'غيّر زاوية القياس من النتيجة الخارجية إلى جودة التنفيذ (سرعة الفهم، تقليل الأخطاء، وضوح الأولويات)، ثم أعد التقييم بعد دورة كاملة.', en: 'Measure execution quality until the next full cycle closes.' },
    priorityBands: ['balanced', 'high'],
  },
  {
    id: 'd-55', chapterId: 'coping', axis: 4,
    archetype: { ar: 'الذات المُستعجلة لإثبات الاستمرار', en: 'Revenge-Sprint Self' },
    innerDialogue: { ar: '«إذا لم أُضاعف وتيرتي بعد كل تعثر فلن يصدق أحد — ولا أنا — أنني جاد في الاستمرار؛ سأُراكم المهام لأثبت أنني عدتُ أقوى، حتى لو انتهى بي الأمر إلى إنهاك جديد وانقطاع أطول.»', en: '“After a pause I must double my workload to prove seriousness, even if I burn out again.”' },
    balancedReply: { ar: '«التعويض الانتقامي بعد الانقطاع هو أحد أسرع الطرق للانتكاس؛ لأنك تطلب من جسمك وعقلك طاقة مضاعفة في لحظة يكونان فيها أضعف. الاستمرار الحقيقي يُقاس بقدرتك على العودة إلى إيقاع مستدام، لا بقدرتك على الانفجار المؤقت.»', en: '“Revenge sprints fuel faster relapse. Lasting consistency measures sustainable pace, not bursts.”' },
    howToThink: { ar: 'طبّق قاعدة العودة التدريجية: ابدأ بأقل من طاقتك المعتادة في الأيام الثلاثة الأولى بعد التعثر، ثم ارفع الحمل تدريجياً فقط عندما يثبت النوم والتركيز.', en: 'Ease back below normal load for three days before gently stepping up.' },
    priorityBands: ['developing', 'high'],
  },
  {
    id: 'd-26', chapterId: 'coping', axis: 5,
    archetype: { ar: 'الذات المُهملة لصيانة البنية', en: 'Maintenance-Skipping Self' },
    innerDialogue: { ar: '«النوم والراحة والحدود مضيعة للوقت؛ يجب أن أضغط على نفسي بلا توقف حتى أصل إلى مستوى الأمان.»', en: '“Sleep and limits waste time; I will push without stopping until I feel safe.”' },
    balancedReply: { ar: '«الصيانة ليست رفاهية تالية للإنجاز، بل هي شرط بقاء القدرة على الإنجاز. إهمال النوم والسكينة يرفع نسبة الخطأ ويُطيل مدة التعافي.»', en: '“Maintenance enables performance rather than delaying it; poor rest multiplies errors.”' },
    howToThink: { ar: 'تعامل مع الراحة المجدولة كالتزام تعاقدي في جدولك، وراقب أثرها في صفاء القرارات وجودة التركيز.', en: 'Schedule rest like a real appointment and track clearer judgment.' },
    priorityBands: ['balanced', 'high'],
  },

  // --- Chapter 5: values (6) ---
  {
    id: 'd-31', chapterId: 'values', axis: 1,
    archetype: { ar: 'الذات المُتشككة في الجدوى', en: 'Meaning-Doubting Self' },
    innerDialogue: { ar: '«أبذل جهداً وأقرأ وأحاول، لكنني في نهاية الأسبوع أتساءل إن كان كل هذا له معنى فعلي؛ أشعر أنني أُرمّم قارباً في البحر وهو يواصل التسرب، وربما الأفضل أن أُوقف المحاولات حتى لا أُصاب بخيبة أمل أكبر.»', en: '“Every week I wonder if repairing this boat at sea matters, tempted to stop just to avoid disappointment.”' },
    balancedReply: { ar: '«الشعور بانعدام الجدوى يظهر غالباً عندما تكون المؤشرات اليومية غامضة أو غير مرتبطة بمعيار واضح، لا عندما يكون جهدك بلا قيمة. القارب لا يُصلَح دفعة واحدة وهو في عرض البحر؛ يُصلَح عبر سد ثقب واحد ثم مراقبة المنسوب. المعنى لا يسبق الفعل دائماً، بل يتكوّن أحياناً من الاستمرار في إتقان الخطوات الصغيرة.»', en: '“Meaning sometimes follows steady action instead of preceding it. Seal one small leak and check the water level.”' },
    howToThink: { ar: 'فرّق بين «غياب الشعور بالمعنى» وبين «غياب الأثر». راجع آخر سبعة أيام وحدد شيئاً واحداً فقط تغيّر (فكرة اتضحت، مهمة أُغلقت، ردة فعل أهدأ). اربط التقييم الأسبوعي بهذا المؤشر السلوكي الملموس بدلاً من المزاج العام.', en: 'Name one concrete shift from the last seven days instead of judging by mood alone.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-19', chapterId: 'values', axis: 4,
    archetype: { ar: 'الذات المُساومة على الكرامة', en: 'Dignity-Trading Self' },
    innerDialogue: { ar: '«لو تنازلتُ عن حدودي قليلاً فسأحافظ على وجودهم وقبولهم؛ الوحدة أثقل من أن أتحملها الآن.»', en: '“Trading a few boundaries keeps their approval; solitude feels too heavy.”' },
    balancedReply: { ar: '«القبول المشروط بالمهانة يستهلك احترامك لذاتك ويزيد وحدتك الداخلية. العزلة المؤقتة أخف وطأة من البقاء في مكان يقلّصك.»', en: '“Approval bought with humiliation deepens inner loneliness more than brief solitude ever does.”' },
    howToThink: { ar: 'قارن ثمن البقاء (استنزاف، قلق، إنكار) بثمن الحد الواضح (توتر مؤقت، انسحاب)، واختر الخيار الذي يحفظ سلامك على المدى الطويل.', en: 'Weigh long-term drain against short-term boundary discomfort and guard peace.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-21', chapterId: 'values', axis: 4,
    archetype: { ar: 'الذات المُستنزفة بالمجاملات', en: 'People-Pleasing Self' },
    innerDialogue: { ar: '«إذا قلتُ لا سأبدو أنانياً أو قاسياً؛ عليّ أن أتحمل كل طلب إضافي حتى يرضى الجميع عني.»', en: '“Saying no looks selfish, so I say yes to every extra request.”' },
    balancedReply: { ar: '«الرفض المهذب يضبط التوقعات ويمنع الانفجار المتأخر. إرضاء الجميع مستحيل، والالتزام بما يفوق طاقتك خيانة لالتزاماتك القائمة.»', en: '“Polite refusal clarifies expectations and protects commitments you already hold.”' },
    howToThink: { ar: 'جهّز صيغة رفض هادئة ومختصرة مسبقاً، واربطها ببديل واقعي أو حد زمني إن رغبت في المساعدة دون إضرار بنفسك.', en: 'Prepare one calm refusal script in advance with an optional realistic limit.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-39', chapterId: 'values', axis: 3,
    archetype: { ar: 'الذات المُنجرّة إلى معارك الإثبات', en: 'Argument-Hooked Self' },
    innerDialogue: { ar: '«إذا لم أُقنعه الآن وأُثبت خطأه، فسيظن أن رأيي ضعيف وأنني تراجعتُ؛ يجب أن أُطيل النقاش حتى يظهر الحق على لساني.»', en: '“If I do not win this debate right now, my view looks weak.”' },
    balancedReply: { ar: '«إثبات الذات في جدال متوتر نادراً ما يغيّر قناعة، وغالباً ما يستهلك طاقتك وكرامتك. قيمة الفكرة في اتساقها وقابليتها للاختبار، لا في ارتفاع الصوت أو طول الرد.»', en: '“Tense debates rarely persuade; truth stands on clarity, not volume or length.”' },
    howToThink: { ar: 'ضع سقفاً للنقاش: إذا تحوّل الحوار من تبادل حجج إلى تبادل إشارات دفاعية، استخدم عبارة إغلاق هادئة («نأخذ وقتاً للتفكير ونعود لاحقاً») وانسحب بكرامة.', en: 'End circular debates calmly with “Let us revisit this after a pause.”' },
    priorityBands: ['balanced', 'high'],
  },
  {
    id: 'd-40', chapterId: 'values', axis: 3,
    archetype: { ar: 'الذات المُسرفة في منح الفرصة الأخيرة', en: 'Endless-Chance Self' },
    innerDialogue: { ar: '«أعرف أنه يتكرر في الإهمال أو التقليل، لكنني أخشى أن أكون قاسياً لو أغلقت الباب؛ سأُعاتبه مرة أخرى وأنتظر تغييراً جذرياً.»', en: '“I see the pattern repeating, yet fear looking cruel if I draw a firmer line.”' },
    balancedReply: { ar: '«العتب المتكرر على نمط ثابت دون تغيير في الحدود يُحوّل العتب إلى عادة استنزاف. الرحمة لا تعني تجاهل السلوك المتكرر؛ الحدود الواضحة تحمي الطرفين من خيبات متلاحقة.»', en: '“Mercy does not mean ignoring repeated harm; clear boundaries shield both sides.”' },
    howToThink: { ar: 'اربط تقييمك بالنمط لا بالوعد: راقب ما يفعله الشخص فعلاً بعد وضوح حدودك، واجعل المسافة متناسبة مع مستوى الأمان الفعلي لا مع رغبتك في أن يتغير.', en: 'Measure actual patterns over promises and set distance to match real safety.' },
    priorityBands: ['developing', 'high'],
  },
  {
    id: 'd-52', chapterId: 'values', axis: 3,
    archetype: { ar: 'الذات المُستنزفة من إصلاح سوء الفهم بالقوة', en: 'Over-Explaining Self' },
    innerDialogue: { ar: '«لم يفهم مقصدي من المرة الأولى، إذن يجب أن أشرح بتفصيل أطول وأُعيد صياغة الفكرة خمس مرات حتى يقتنع تماماً؛ إذا لم يحدث ذلك فهذا يعني أنني فشلتُ في التواصل أو أن الطرف الآخر يعاندني.»', en: '“If they missed my point once, I must explain five ways until they agree.”' },
    balancedReply: { ar: '«وضوح رسالتك مسؤوليتك في حدود معقولة، لكن استقبال الآخر واستعداده للفهم ليسا تحت سيطرتك الكاملة. التكرار المفرط تحت ضغط الإثبات غالباً ما يزيد الدفاعية ويُفقدك هيبتك دون أن يقرّب الفكرة.»', en: '“Clarity is your share; readiness to hear belongs to the other person.”' },
    howToThink: { ar: 'اعتمد قاعدة المحاولة الواضحة والمرجعية: اشرح بدقة مرة واحدة، اطلب تأكيداً مختصراً لما فُهم، وإذا استمر سوء الفهم فأجّل الحوار إلى وقت أهدأ أو اقبل اختلاف الإطار.', en: 'Explain clearly once, verify briefly, then pause if misunderstanding stays locked.' },
    priorityBands: ['balanced', 'high'],
  },

  // --- Chapter 6: childhood (6) ---
  {
    id: 'd-04', chapterId: 'childhood', axis: 1,
    archetype: { ar: 'الذات المتنكرة للضعف', en: 'Vulnerability-Denying Self' },
    innerDialogue: { ar: '«الاعتراف بالتعب أو طلب المساعدة يعني أنني منهار ومكسور؛ عليّ أن أبقى صلباً مهما نزفت حتى لا أُوصم بالضعف.»', en: '“Admitting tiredness or asking for help feels broken; I must stay rigid no matter the cost.”' },
    balancedReply: { ar: '«الضعف البشري سمة بيولوجية ونفسية طبيعية، لا تهمة أخلاقية. تجاهل إشارات الإرهاق يحوّل التعب القابل للاستشفاء إلى احتراق نفسي يطول علاجه.»', en: '“Vulnerability is human biology, not moral guilt; hiding exhaustion turns fixable fatigue into burnout.”' },
    howToThink: { ar: 'تعامل مع الإرهاق كمؤشر فسيولوجي لا كحكم أخلاقي: اسأل «ما مستوى الطاقة من 1 إلى 10؟» و«ما حد الصيانة المطلوب اليوم؟» دون ربطه بالكرامة.', en: 'Rate energy 1–10 as body data and choose today’s maintenance step without shame.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-05', chapterId: 'childhood', axis: 1,
    archetype: { ar: 'الذات المُحاكِمة للماضي', en: 'Past-Prosecuting Self' },
    innerDialogue: { ar: '«كيف سمحتُ لنفسي بهذا القرار قبل سنوات؟ لو كنتُ أملك عقلاً لكنتُ تجنبتُ هذه الخسارة منذ البداية.»', en: '“How could I allow that choice years ago? I should have known better.”' },
    balancedReply: { ar: '«أنت تحاكم نسخة قديمة منك بمعطيات ومعلومات لم تكن متاحة لها إلا اليوم. القرار كان مبنياً على إمكانات تلك اللحظة، والإنصاف يقتضي استخراج الدرس لا جلد الذكرى.»', en: '“You are trying an earlier version of yourself using wisdom earned only later.”' },
    howToThink: { ar: 'مارس التأطير الزمني العكسي: تخيل نفسك بعد خمس سنوات تنظر إلى قرارك اليوم؛ ستدرك أن الوعي يتراكم بأثر رجعي، وأن الغفران المعرفي يفتح باب التصحيح.', en: 'Imagine looking back five years from now—insight accumulates in hindsight.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-46', chapterId: 'childhood', axis: 1,
    archetype: { ar: 'الذات المُعلّقة على اللحظة الذهبية المفقودة', en: 'Lost-Years Mourning Self' },
    innerDialogue: { ar: '«لو لم أُضيّع تلك السنوات في التردد والبحث عن نفسي لكنتُ الآن في مكان مختلف تماماً؛ كلما تذكرتُ ما فاتني أشعر أنني أعيش حياة بديلة باهتة، وأن أي خطوة أخطوها اليوم مجرد محاولة يائسة لتعويض ما لا يُعوَّض.»', en: '“If I had not spent years searching, I would be far ahead; starting now feels like chasing a lost life.”' },
    balancedReply: { ar: '«الحسرة على مسار لم يحدث تستنزف الطاقة المتاحة في المسار الوحيد الذي تملكه فعلاً: الحاضر. أنت تقارن واقعك الحالي بشبح مثالي يفترض أن كل قرار لو كان مختلفاً لكان خالياً من التعثر، وهذا افتراض غير قابل للإثبات.»', en: '“Grieving an unlived timeline drains the only timeline you hold: today.”' },
    howToThink: { ar: 'مارس إعادة التسعير الزمني: اكتب ما تعلمته فعلاً من تلك السنوات (حتى لو كان معرفة ما لا يناسبك)، ثم اسأل: «لو بدأت اليوم من الصفر بهذه الخبرة، ما أول قرار عقلاني أختاره؟»', en: 'List what those years genuinely taught you, then pick today’s calmest rational step.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-32', chapterId: 'childhood', axis: 1,
    archetype: { ar: 'الذات المُحاصَرة بالمقارنة الصامتة', en: 'Silent-Comparison Self' },
    innerDialogue: { ar: '«كلما رأيتُ شخصاً يتقدم في عمله أو استقراره، يرتفع صوت داخلي يقول إنني مُعطّل، وإن هذا التفاوت دليل على نقص جوهري في شخصيتي، وكأن الحياة وزّعت الفرص على الجميع وتجاوزتني.»', en: '“Every peer’s milestone whispers that I am defective and overlooked.”' },
    balancedReply: { ar: '«المقارنة الصامتة تأخذ نتيجة نهائية معزولة عن سياقها وتضعها في مواجهة تجربتك الكاملة. قياس كرامتك بمستوى غيرك هو مغالطة منطقية تُنتج مرارة ولا تُنتج خطة.»', en: '“Silent comparison pits isolated outcomes against your whole story and breeds bitterness without a plan.”' },
    howToThink: { ar: 'طبّق عزل المتغيرات: اسأل نفسك «ما الذي أستطيع التحكم فيه خلال 30 يوماً؟» واكتب خطة مبنية على قدراتك الحالية فقط.', en: 'Focus strictly on what you control in the next 30 days.' },
    priorityBands: ['balanced', 'high'],
  },
  {
    id: 'd-37', chapterId: 'childhood', axis: 2, sensitive: true,
    archetype: { ar: 'الذات المُعتذرة عن وجودها في الأزمات', en: 'Apologizing-For-Needs Self' },
    innerDialogue: { ar: '«أشعر أنني عبء على من حولي عندما أضطرب أو أحتاج إلى مساحة؛ الأفضل أن أبتلع كل شيء وأُخفي تعبي حتى لا أُثقل على أحد.»', en: '“Needing support makes me a burden, so I swallow everything silently.”' },
    balancedReply: { ar: '«إخفاء الحاجة بالكامل لا يحمي الآخرين بالضرورة، بل يرفع احتمال الانفجار أو الانقطاع المفاجئ. طلب مساحة واضحة أو دعم محدود بأسلوب محترم هو سلوك ناضج، لا استجداء.»', en: '“Hiding real needs raises pressure; asking calmly for small, clear support is maturity.”' },
    howToThink: { ar: 'حدد حجم الطلب بدقة: بدلاً من حمل الآخرين عبء حل أزمتك كاملة، اطلب شيئاً محدداً (إصغاء لخمس دقائق، تأجيل موعد، أو نصيحة في زاوية واحدة).', en: 'Make one specific, manageable request (five minutes to listen, or shifting one deadline).' },
    priorityBands: ['developing'],
  },
  {
    id: 'd-50', chapterId: 'childhood', axis: 2, sensitive: true,
    archetype: { ar: 'الذات المُثقلة بذنب النجاة أو البقاء', en: 'Survivor-Guilt Self' },
    innerDialogue: { ar: '«خرجتُ من مرحلة صعبة بينما تعثر آخرون أو بقوا في ألمهم، فأشعر بذنب خفي يمنعني من التقدم أو الفرح؛ وكأن الراحة التي أصل إليها خيانة لمن لم يتمكنوا من الوصول.»', en: '“Moving forward while others still hurt feels like betrayal, keeping me from resting.”' },
    balancedReply: { ar: '«تعافيك أو تماسكك لا يسرق شيئاً من الآخرين ولا يقلل من معاناتهم؛ بل إن إعاقة نفسك عن النهوض لا تنقذ أحداً وتُضاعف الخسارة الإجمالية. التقدير الحقيقي لمن مرّوا بالمحنة يكون في الرحمة، والإنصاف، والعمل النافع، لا في البقاء داخل الحفرة.»', en: '“Your healing steals nothing from anyone; staying trapped helps nobody.”' },
    howToThink: { ar: 'حوّل الشعور بالذنب غير المبرر إلى مسؤولية محدودة: اختر فعلاً واحداً نافعاً أو داعماً ضمن طاقتك دون أن تجعل سعادتك أو اتزانك رهينة لمعاناة الآخرين.', en: 'Channel care into one bounded, helpful action without sacrificing your own recovery.' },
    priorityBands: ['balanced', 'high'],
  },

  // --- Chapter 7: adolescence (6) ---
  {
    id: 'd-41', chapterId: 'adolescence', axis: 4,
    archetype: { ar: 'الذات المُتحرّجة من «لا» الواضحة', en: 'Shy-Boundary Self' },
    innerDialogue: { ar: '«إذا رفضتُ هذا الطلب سأبدو غير متعاون أو أنانياً، وربما أخسر تقدير الناس؛ الأفضل أن أوافق وأُدبّر أمري لاحقاً ولو على حساب نومي.»', en: '“Refusing risks losing respect, so I agree now and pay later with my rest.”' },
    balancedReply: { ar: '«الرفض الواضح والمحترم يحمي جودة التزاماتك القائمة ويمنع تراكم الاستياء الخفي. الموافقة القسرية تُنتج أداءً باهتاً وعتباً داخلياً يضر بالعلاقة أكثر من الرفض المبكر.»', en: '“Respectful refusal protects both your integrity and relationships better than forced agreement.”' },
    howToThink: { ar: 'افصل بين رفض الطلب ورفض الشخص. استخدم صيغة مختصرة تحدد قدرتك الفعلية دون اختلاق أعذار معقدة تفتح باب المساومة.', en: 'Separate declining the task from rejecting the person; keep wording plain and brief.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-24', chapterId: 'adolescence', axis: 4,
    archetype: { ar: 'الذات المُتعلّقة بحق الفيتو الخارجي', en: 'Consensus-Seeking Self' },
    innerDialogue: { ar: '«الكل ينصحني بطرق متناقضة؛ سأُجمّد خطواتي حتى يتفق الجميع على رأي واحد يريحني.»', en: '“Everyone gives conflicting advice, so I freeze until everyone agrees.”' },
    balancedReply: { ar: '«الاستشارة تزيد الرؤية، لكنها لا تُعفيك من التوقيع النهائي. من لا يتحمل تبعات قرارك لا ينبغي أن يمتلك حق نقضه.»', en: '“Counsel widens your view, yet only you hold the final signature on consequences you carry.”' },
    howToThink: { ar: 'حصر المصادر إلى شخصين أو ثلاثة ذوي خبرة عملية، ثم اكتب معيار قرارك الخاص قبل الاستماع لآرائهم.', en: 'Limit input to 2–3 experienced voices and write your own criterion first.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-44', chapterId: 'adolescence', axis: 5,
    archetype: { ar: 'الذات المُشتتة بين كل الفرص', en: 'Scattered-Options Self' },
    innerDialogue: { ar: '«أخاف أن أُركز على مسار واحد فأفوّت فرصة أفضل في مكان آخر؛ لذلك أفتح خمسة أبواب في الوقت نفسه وأُنهي اليوم بلا إتمام حقيقي.»', en: '“Focusing on one path feels risky, so I open five doors and finish none.”' },
    balancedReply: { ar: '«تشتيت الجهد بين مسارات متوازية يرفع كلفة التبديل الذهني ويُضعف عمق الإنجاز في أي منها. الاختيار الواعي لمسار رئيسي واحد لا يعني إنكار بقية الخيارات للأبد، بل منحها توقيتاً لاحقاً.»', en: '“Choosing one primary lane grants other ideas better timing rather than erasing them.”' },
    howToThink: { ar: 'طبّق قاعدة المسار الواحد والهامش: اختر أولوية أساسية لربع السنة، وضع بقية الأفكار في «قائمة انتظار مؤجلة» لتخفيف خوف الفقد.', en: 'Pick one quarterly priority and park other ideas on a calm “Later List.”' },
    priorityBands: ['balanced', 'high'],
  },
  {
    id: 'd-56', chapterId: 'adolescence', axis: 5,
    archetype: { ar: 'الذات المُشتتة في مطاردة الاتجاهات', en: 'Trend-Chasing Self' },
    innerDialogue: { ar: '«كلما ظهر مجال جديد أو أداة حديثة أشعر أن مهاراتي الحالية أصبحت قديمة وأنني أقف في الخلف؛ فأقفز من موضوع إلى آخر دون إتقان أي منها، ثم ألوم نفسي على السطحية.»', en: '“Every new trend makes my skills feel outdated, pushing me to jump without mastering anything.”' },
    balancedReply: { ar: '«التغير السريع للأدوات لا يلغي قيمة الأساسيات المتينة؛ التفكير النقدي، والكتابة الواضحة، وحل المشكلات، وإدارة الذات تبقى أصولاً عالية العائد. القفز المستمر يخلق ضجيجاً معرفياً ويمنعك من بناء ميزة تنافسية حقيقية.»', en: '“Timeless foundations—clear thinking, writing, problem-solving—compound far better than trend hopping.”' },
    howToThink: { ar: 'خصص نسبة 80/20 لتطويرك: 80% لتعميق مهارة جوهرية تخدم دخلك أو رسالتك، و20% فقط لاستكشاف الجديد بفضول منضبط دون تغيير المسار الرئيسي.', en: 'Use 80% depth on core craft and 20% disciplined exploration.' },
    priorityBands: ['balanced', 'high'],
  },
  {
    id: 'd-29', chapterId: 'adolescence', axis: 5,
    archetype: { ar: 'الذات المُستنزفة من التشتت الرقمي', en: 'Notification-Drained Self' },
    innerDialogue: { ar: '«أحتاج إلى متابعة كل شيء باستمرار حتى لا يفوتني جديد، رغم أنني أنهي اليوم منهكاً بلا إنجاز واضح.»', en: '“I stay plugged into everything so I miss nothing, yet end the day drained.”' },
    balancedReply: { ar: '«الانتباه مورد محدود، واستنزافه في الضجيج يسرق قدرتك على التفكير العميق. تقليل المدخلات يرفع جودة ما تبقى من وقتك.»', en: '“Attention is finite; trimming noise restores deep thought and quiet progress.”' },
    howToThink: { ar: 'أجرِ مراجعة أسبوعية للانتباه: احذف أو اكتم مصدراً واحداً يستهلك وقتك دون عائد مهني أو معرفي واضح.', en: 'Mute or drop one low-value feed every week.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-57', chapterId: 'adolescence', axis: 5,
    archetype: { ar: 'الذات المُهملة لعائد الاستثمار النفسي', en: 'Energy-Leak Self' },
    innerDialogue: { ar: '«أستثمر في الكتب والدورات والعمل، لكنني أُبقي علاقاتي سامة وبيئتي فوضوية وجدولي بلا حدود؛ ثم أستغرب لماذا لا يظهر أثر التطوير في هدوئي أو قراراتي اليومية.»', en: '“I buy courses and books while keeping draining routines and wonder why peace stays absent.”' },
    balancedReply: { ar: '«الاستثمار في الذات منظومة متكاملة، والمهارة المعرفية وحدها لا تعوّض تسرب الطاقة في البيئة اليومية. أحياناً يكون أعلى عائد لتطوير الذات هو تقليل مصدر استنزاف واحد أو تحسين جودة النوم والحدود لا إضافة دورة جديدة.»', en: '“Sealing one daily energy leak often returns far more calm than adding another course.”' },
    howToThink: { ar: 'أجرِ مراجعة عائد الطاقة مرة كل شهر: حدد أكثر نشاط أو علاقة تستنزفك، وأدخل تعديلاً صغيراً يرفع صافي طاقتك قبل إضافة أي التزام جديد.', en: 'Run a monthly energy audit and plug one drain before adding obligations.' },
    priorityBands: ['balanced', 'high'],
  },

  // --- Chapter 8: adulthood (6) ---
  {
    id: 'd-20', chapterId: 'adulthood', axis: 4,
    archetype: { ar: 'الذات المُترددة تحت غطاء الحذر', en: 'Caution-Masked Delay Self' },
    innerDialogue: { ar: '«لن أختار حتى أضمن نجاح القرار بنسبة مئة في المئة، فالتأجيل أأمن من تحمل مسؤولية خطأ محتمل.»', en: '“I will wait for 100% certainty; postponing feels safer than owning a possible slip.”' },
    balancedReply: { ar: '«عدم القرار هو قرار عملي يثبّت الجمود ويُراكم كلفة الفرصة الضائعة. القرار الجيد يُبنى على أفضل معطيات متاحة، ثم يُعدَّل عند الحاجة.»', en: '“Inaction is still a decision—often an expensive one. Choose with current clarity, then adjust.”' },
    howToThink: { ar: 'استخدم قاعدة القابلية للعكس: إذا كان القرار قابلاً للتعديل خلال شهر، فاحسمه خلال 24 ساعة ولا تمنحه ثقل القرار المصيري.', en: 'If a choice is reversible within a month, decide within 24 hours.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-42', chapterId: 'adulthood', axis: 4,
    archetype: { ar: 'الذات المُعلّقة في تحليل ما قبل القرار', en: 'Analysis-Loop Self' },
    innerDialogue: { ar: '«أجمع معلومات إضافية منذ أسابيع لأنني أخشى أن أختار المسار الأقل كفاءة؛ أشعر أن أي قرار الآن قد يغلق أبواباً أفضل.»', en: '“I keep researching for weeks afraid of picking a less optimal lane.”' },
    balancedReply: { ar: '«المعلومات بعد نقطة معينة لا ترفع الدقة بل ترفع القلق وتُطيل كلفة الانتظار. القرار الجيد في الواقع هو قرار يفتح باب التعلم والتصحيح، لا قرار يُلغي احتمالات الخطأ.»', en: '“Past a tipping point, extra research multiplies anxiety more than accuracy.”' },
    howToThink: { ar: 'حدد معيار كفاية قبل البحث (مثلاً: ثلاثة مصادر أو أسبوع واحد)، ثم اتخذ قراراً تجريبياً بمراجعة مجدولة بعد شهر.', en: 'Set a research cap (e.g., 3 sources or 1 week), then test and review in 30 days.' },
    priorityBands: ['balanced', 'high'],
  },
  {
    id: 'd-54', chapterId: 'adulthood', axis: 4,
    archetype: { ar: 'الذات المُترددة أمام خسارة الخيارات', en: 'Tradeoff-Averse Self' },
    innerDialogue: { ar: '«اختيار هذا المسار يعني استبعاد مسارات أخرى كنتُ أُحبها، وهذا الشعور بالاستبعاد يخنقني ويجعلني أُماطل حتى تضيع الفرصة من يدي، فأظن أنني أُحافظ على حريتي بينما أنا أسير التردد.»', en: '“Picking one road means ruling others out, so I stall until opportunities fade.”' },
    balancedReply: { ar: '«كل اختيار حقيقي هو تخلٍّ منضبط عن بدائل أخرى، والحرية التي ترفض التنازل عن أي خيار تتحول إلى شلل عملي. النضج في اتخاذ القرار يظهر في قبول كلفة الاستبعاد بوعي، لا في محاولة الاحتفاظ بكل الأبواب مفتوحة في آنٍ واحد.»', en: '“Freedom without tradeoffs stalls; maturity accepts a clear cost for a chosen road.”' },
    howToThink: { ar: 'اكتب كلفة الفرصة بوضوح قبل الحسم، ثم حدد فترة اختبار محدودة (مثلاً 90 يوماً) تخفف من رهبة «الأبدية» وتسمح لك بتقييم الأثر الفعلي.', en: 'Frame big choices as a focused 90-day trial rather than an irreversible sentence.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-28', chapterId: 'adulthood', axis: 5,
    archetype: { ar: 'الذات المُفرطة في الانتظار السلبي', en: 'Passive-Waiting Self' },
    innerDialogue: { ar: '«الظروف ليست مثالية والمكان لا يساعد؛ سأنتظر حتى تتهيأ الفرصة الكاملة ثم أبدأ السعي الجاد.»', en: '“Conditions are imperfect, so I wait for the full opening before starting.”' },
    balancedReply: { ar: '«الانتظار السلبي يُجمّد المهارات ويُضعف الجاهزية. السعي الواقعي يبدأ بأصغر باب متاح الآن ليبني زخماً يخدمك حين تأتي الفرصة الأكبر.»', en: '“Waiting dulls readiness; knocking on the smallest open door builds momentum.”' },
    howToThink: { ar: 'اسأل: ما أصغر تجربة يمكن إجراؤها خلال 48 ساعة بهذه الموارد المحدودة؟ نفّذها وسجّل ما تعلمته.', en: 'Run one tiny experiment within 48 hours using only what is in your hand today.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-25', chapterId: 'adulthood', axis: 5,
    archetype: { ar: 'الذات المُشتتة في التراكم المعرفي', en: 'Passive-Collector Self' },
    innerDialogue: { ar: '«كلما قرأتُ كتاباً أو شاهدتُ دورة شعرتُ أنني أحتاج إلى المزيد قبل أن أبدأ، وكأن المعرفة وحدها تكفي للتقدم.»', en: '“Every new book convinces me I need more learning before acting.”' },
    balancedReply: { ar: '«المعلومات غير المُطبّقة تُنتج وهماً بالكفاءة وتؤخر النضج الفعلي. الاستثمار الحقيقي يظهر عند تحويل فكرة واحدة إلى اختبار عملي.»', en: '“Unapplied knowledge creates an illusion of motion; real growth begins with one tested idea.”' },
    howToThink: { ar: 'طبّق نسبة التطبيق إلى التلقي: مقابل كل ساعة قراءة أو مشاهدة، خصّص وقتاً محدداً للتلخيص أو التنفيذ أو المراجعة.', en: 'Match every hour of consuming with deliberate output or practice.' },
    priorityBands: ['balanced', 'high'],
  },
  {
    id: 'd-45', chapterId: 'adulthood', axis: 5,
    archetype: { ar: 'الذات المُستثمرة في الشكل دون الجوهر', en: 'Polishing-Avoidant Self' },
    innerDialogue: { ar: '«أُطوّر أدواتي وأُرتّب خططي وأجمع اقتباسات، لكنني أؤجل المواجهة العملية مع المهارة الصعبة؛ أخاف أن يظهر أنني أحتاج إلى وقت أطول لإتقانها.»', en: '“I keep polishing tools and layouts while postponing the real hard skill.”' },
    balancedReply: { ar: '«التحضير قد يتحول إلى درع واقٍ من الاحتكاك الفعلي، والمهارة لا تُصقل إلا بالاختبار تحت قيود حقيقية. الخطأ المبكر في مساحة آمنة أرخص بكثير من تأجيل المواجهة.»', en: '“Endless prep shields ego from feedback; early safe drafts cost far less than delay.”' },
    howToThink: { ar: 'اربط كل ساعة إعداد بمخرج قابل للاختبار (مسودة، تجربة قصيرة، سؤال لشخص مختص)، وتعامل مع النقص كبيانات توجيهية لا كإهانة.', en: 'Pair each hour of prep with one testable draft or question.' },
    priorityBands: ['high', 'balanced'],
  },

  // --- Chapter 9: trauma-reflection (6 — carefully Safety-Gate aware!) ---
  {
    id: 'd-07', chapterId: 'trauma-reflection', axis: 2, sensitive: true,
    archetype: { ar: 'الذات المصدومة المتجمدة', en: 'Frozen-Shock Self' },
    innerDialogue: { ar: '«بعد هذه الصدمة لن يعود الأمان أبداً، وكل ما سيأتي مجرد نسخة مشوهة من الحياة، فلماذا أُحاول التكيف؟»', en: '“After shock, safety feels permanently gone—why even try adapting?”' },
    balancedReply: { ar: '«الصدمة تُربك الجهاز العصبي وتُضعف توقع الأمان، لكنها لا تصادر المستقبل بالكامل. التكيف لا يعني نسيان الحدث، بل بناء قدرة جديدة على حمل أثره دون شلل.»', en: '“Shock shakes the nervous system without confiscating tomorrow; adapting builds capacity to keep walking steadily.”' },
    howToThink: { ar: 'افصل بين الاستجابة الجسدية الفورية (تسارع، انقباض، خوف) وبين التنبؤ المستقبلي؛ ثبّت قدمك في الحاضر عبر حواسّك الخمس قبل إصدار أي حكم عن الغد.', en: 'Ground through your five senses right now before making predictions about tomorrow.' },
    priorityBands: ['developing'],
  },
  {
    id: 'd-08', chapterId: 'trauma-reflection', axis: 2,
    archetype: { ar: 'الذات الرافضة للواقع', en: 'Reality-Resisting Self' },
    innerDialogue: { ar: '«لا يجب أن يكون الأمر هكذا؛ رفضي للوضع الحالي سيُجبره على التغير، والاعتراف به يعني أنني استسلمتُ.»', en: '“It should not be like this; admitting reality feels like giving up.”' },
    balancedReply: { ar: '«التقبل المعرفي ليس رضاً عن الظلم أو استسلاماً للألم، بل هو قراءة دقيقة لنقطة الانطلاق. لا يمكنك توجيه سفينة وأنت تنكر موقعها على الخريطة.»', en: '“Acceptance reads the true starting coordinates so you can steer forward instead of denying the map.”' },
    howToThink: { ar: 'قسّم الموقف إلى مربعين: ما لا أملكه الآن (أتقبله كمعطى لتخفيف الصراع الداخلي) وما أملكه (أُخصص له جهدي الفعلي).', en: 'Split into two boxes: what I cannot alter right now vs. where my effort truly counts.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-09', chapterId: 'trauma-reflection', axis: 2,
    archetype: { ar: 'الذات المتعجلة للشفاء', en: 'Healing-Rushing Self' },
    innerDialogue: { ar: '«مرّ وقت طويل ولا أزال أتأثر؛ من المفترض أن أكون قد تجاوزتُ الأمر تماماً، وهذا البطء يثبت أنني معطّل.»', en: '“It has been so long and I still feel it—this slowness proves I am broken.”' },
    balancedReply: { ar: '«التعافي النفسي ليس خطاً مستقيماً ولا جدولاً زمنياً موحداً، بل موجات تتباعد حدتها. عودة الشعور أحياناً لا تعني العودة إلى نقطة الصفر.»', en: '“Recovery moves in waves that widen apart; revisiting a feeling never resets you to zero.”' },
    howToThink: { ar: 'راقب التكرار والشدة عبر أسابيع لا عبر أيام: هل أصبحت نوبات الألم أقصر أو أقل حدة؟ هذا هو مقياس الشفاء الحقيقي.', en: 'Track frequency and intensity over weeks rather than single days.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-11', chapterId: 'trauma-reflection', axis: 2,
    archetype: { ar: 'الذات المُفرطة في التنبؤ بالخطر', en: 'Threat-Predicting Self' },
    innerDialogue: { ar: '«كلما تحسنتُ قليلاً أشعر أن شيئاً سيئاً سيحدث ليُعيدني إلى الأسفل؛ الأفضل أن أُبقي توقعاتي في الحضيض.»', en: '“Whenever things improve, I expect disaster to drop me back down.”' },
    balancedReply: { ar: '«توقع الأسوأ لا يحميك من الألم، بل يجعلك تعيشه مبكراً وبلا مبرر. الحذر عقلاني عندما يستند إلى مؤشرات واقعية، لا إلى قلق مزمن.»', en: '“Expecting the worst makes you suffer twice without shielding you; let evidence guide caution.”' },
    howToThink: { ar: 'استخدم ميزان الاحتمالات: اكتب السيناريو الأسوأ، والسيناريو الأفضل، والسيناريو الأكثر ترجيحاً بناءً على المعطيات الفعلية، وركز على إدارة الأخير.', en: 'Write worst, best, and most likely outcomes—prepare calmly for the realistic one.' },
    priorityBands: ['balanced', 'high'],
  },
  {
    id: 'd-35', chapterId: 'trauma-reflection', axis: 2, sensitive: true,
    archetype: { ar: 'الذات المُثقلة بأثر الصدمة المتأخر', en: 'Echo-Carrying Self' },
    innerDialogue: { ar: '«الحدث مرّ منذ فترة، فلماذا لا أزال أرتبك عند تذكره أو أتجنب مواقف تشبهه؟ يبدو أنني أتمسك بالألم عمداً أو أنني أفتقر إلى الصلابة التي يمتلكها الآخرون.»', en: '“That event passed, yet reminders still rattle me—maybe I lack strength.”' },
    balancedReply: { ar: '«التأخر في هدوء الاستجابة لا يعني التعلق بالألم ولا ضعف الإرادة؛ الصدمات تُخزَّن في الذاكرة الحسية والانفعالية وتحتاج إلى إعادة معالجة تدريجية. الصلابة ليست غياب الأثر، بل القدرة على ملاحظته دون أن يسيطر على كل قراراتك.»', en: '“Sensory memory settles slowly; real strength notices an echo without letting it steer every choice.”' },
    howToThink: { ar: 'تعامل مع الارتباك كمنبه زمني لا كحكم أخلاقي: سمِّ الشعور («هذا أثر قديم ينشط الآن»)، خذ نفساً أبطأ، واختر أصغر تصرف آمن في اللحظة الراهنة.', en: 'Name it softly (“an old echo is active right now”), slow your breath, and pick one safe step.' },
    priorityBands: ['developing', 'balanced'],
  },
  {
    id: 'd-36', chapterId: 'trauma-reflection', axis: 2,
    archetype: { ar: 'الذات المُحاصَرة بثنائية الشفاء أو الانهيار', en: 'Old-Self-Or-Collapse Self' },
    innerDialogue: { ar: '«إما أن أعود قوياً كما كنت قبل الأزمة وأُثبت أنني لم أتأثر، وإلا فكل ما أعيشه الآن مجرد تدهور مستمر لا يستحق المقاومة.»', en: '“Either I return exactly as I was before, or everything is declining.”' },
    balancedReply: { ar: '«هذه الثنائية تُلغي المنطقة الوسطى التي يحدث فيها التغيير الحقيقي: التكيّف. لست مُلزماً بالعودة إلى نسخة ما قبل الأزمة؛ يمكنك بناء نسخة أكثر وعياً بحدودك وأكثر واقعية في توقعاتها.»', en: '“Adaptation lives in the steady middle—wiser about boundaries and gentler in expectations.”' },
    howToThink: { ar: 'استبدل سؤال «كيف أعود كما كنت؟» بسؤال «ما الذي أحتاجه الآن لأكون أكثر تماسكاً في هذا الشهر؟». دوّن ثلاثة معايير للتماسك لا تشترط محو الماضي.', en: 'Ask what builds steadiness this month without requiring erasure of the past.' },
    priorityBands: ['balanced', 'high'],
  },
  {
    id: 'd-49', chapterId: 'trauma-reflection', axis: 2, sensitive: true,
    archetype: { ar: 'الذات المُتأهبة لإعادة تشغيل الخوف', en: 'Hyper-Alert Self' },
    innerDialogue: { ar: '«بعد كل أزمة أعيش في حالة استنفار دائم، أراقب التفاصيل الصغيرة بحثاً عن إشارة خيانة أو انهيار جديد؛ أظن أن هذا الحذر يحميني من الصدمة القادمة، لكنني في الواقع أعيش الصدمة نفسها كل يوم على دفعات.»', en: '“Constant scanning feels protective, yet replays danger in small daily doses.”' },
    balancedReply: { ar: '«اليقظة المفرطة بعد الصدمة هي آلية دفاع قديمة تحاول منع المفاجأة، لكنها تستهلك احتياطي الأمان وتُشوّه قراءة اللحظة الراهنة. الحماية الحقيقية لا تأتي من مراقبة كل ظل، بل من بناء حدود واضحة وقدرة عملية على التعامل مع الاحتمالات عند وقوعها فعلاً.»', en: '“Real safety grows from clear boundaries and practical capacity, not scanning every shadow.”' },
    howToThink: { ar: 'طبّق اختبار الإشارة مقابل الضجيج: اسأل نفسك «هل هناك دليل سلوكي مباشر الآن يثبت خطراً فعلياً، أم أنني أُعيد تفعيل ذاكرة قديمة؟» ثم أعد تركيزك إلى مهمة ملموسة في محيطك المباشر.', en: 'Ask: is there direct present evidence, or an old memory echoing? Then return to one tangible task.' },
    priorityBands: ['developing', 'high'],
  },
];

/**
 * 23 literary contemplative reflections across 3 collections:
 * - Collection 1 (8): Deep contemplative reflections (Shadow, Quiet after storm, Body rhythm, etc.)
 * - Collection 2 (8): Family systems & social distortions
 * - Collection 3 (7): Moving from victimhood cloak to calm agency (Safety-Gate aware!)
 */
export const LITERARY_REFLECTIONS: LiteraryReflection[] = [
  // Collection 1 (8)
  {
    id: 'lr-1-5', chapterId: 'personality', collection: 1,
    title: { ar: 'الغيرة حين تُنزع منها السمّية', en: 'Envy Stripped of Venom' },
    body: { ar: 'الغيرة ليست بالضرورة دناءة؛ أحياناً هي رسالة مرمّزة تقول: «هناك شهوةٌ فيك ما زالت حيّة لكنك حبستها في غرفةٍ معتمة». بدل أن تُجلد نفسك على الحسد أو أن تجمّله بالشعارات، اسأل: أيّ تفصيلٍ في حياة الآخر أشتهيه فعلاً؟ ثم انزع عنه القناع الاجتماعي، ستجد غالباً أنه حريةٌ أو أمانٌ لا اسماً أو رقماً.', en: 'Envy is often a coded message pointing toward a quiet longing for freedom or safety—not a shameful defect. Ask what specific detail you genuinely value.' },
  },
  {
    id: 'lr-1-6', chapterId: 'personality', collection: 1,
    title: { ar: 'شجاعة «اللا-قصة»', en: 'The Courage of Plain Facts' },
    body: { ar: 'نحن مدمنون على تحويل كل تعثّر إلى ملحمة كي يبدو الألم مبرّراً. جرّب مرةً أن تقول: «تأخرتُ، ولم يكن هناك قدرٌ كونيّ وراء ذلك، فقط سوء تقدير». نزع القداسة عن أخطائك ينزع عنها قدرتها على ابتزازك؛ الخطأ العادي أسهل في الإصلاح من الخطأ المأساوي.', en: 'Removing grand tragedy from an ordinary misstep strips it of leverage; plain errors are far easier to fix.' },
  },
  {
    id: 'lr-1-3', chapterId: 'emotional-intelligence', collection: 1,
    title: { ar: 'الجسد لا يحفظ الفلسفة، يحفظ الإيقاع', en: 'The Body Keeps Rhythm, Not Philosophy' },
    body: { ar: 'يمكن لعقلك أن يكتب ألف مرافعة عن التسامح مع الذات، بينما يظلّ كتفاك مرفوعين كأنك تحمي عنقك من صفعة. الإصلاح أحياناً لا يمرّ عبر «الإقناع» بل عبر تغيير زاوية الجلوس، أو إرخاء الفك، أو المشي في شارعٍ لا تعرف أسماء محاله. لا تُرهق البصيرة في ترميم ما يحتاجه الجسد من جغرافيا جديدة.', en: 'Sometimes relief starts by dropping your shoulders, unclenching your jaw, or walking down a fresh street—not another argument in your head.' },
  },
  {
    id: 'lr-1-8', chapterId: 'emotional-intelligence', collection: 1,
    title: { ar: 'مخاطبة «الضمير المتضخّم»', en: 'Speaking to an Over-Sensitive Alarm' },
    body: { ar: 'الضمير السليم بوصلة؛ الضمير المتضخّم جهاز إنذارٍ حساس للدخان لدرجة أنه يرنّ كلما غلي الماء. إذا كان صوتك الداخلي يجد سبباً للاتهام حتى في الأيام العادية، فالمشكلة لم تعد في أخلاقك بل في معايرة الحسّاس. لا تُصلح البيت كلما رنّ الجرس؛ افحص الجرس أولاً.', en: 'An inflated conscience rings like a smoke alarm whenever water boils. Recalibrate the sensor before blaming the whole house.' },
  },
  {
    id: 'lr-1-1', chapterId: 'coping', collection: 1,
    title: { ar: 'رسالة من «الظل الذي لم يعد يطاردك»', en: 'Letting Old Versions Cool' },
    body: { ar: 'لستَ مُطالَباً بأن تُقيم جنازةً رسمية لكل نسخة قديمة منك فشلت في الوصول؛ بعض النسخ تموت ببساطة لأن التربة تغيّرت. الجريمة الوحيدة هي أن تواصل إطعام جثةٍ كي تُثبت لنفسك أنك كنتَ قاسياً بما يكفي. اترك الماضي يبرد في مكانه، ولا تستدعِه كشاهد إثبات في جلسةٍ لم يطلبها أحد.', en: 'Some older versions fade naturally because the soil changed. Let the past cool without summoning it to trial every evening.' },
  },
  {
    id: 'lr-1-4', chapterId: 'coping', collection: 1,
    title: { ar: 'الخذلان الصغير الذي يعلّمك الاقتصاد', en: 'Small Disappointments Teach Emotional Economy' },
    body: { ar: 'الخذلان الكبير يأخذ عناوين؛ الخذلان الصغير — ذاك الموعد الذي أُجّل بلا اعتذار، أو الفكرة التي لم يلتفت إليها أحد — هو الذي يدرّبك على اقتصاد الشعور. لا تضخّ في كل بابٍ طاقةَ فتحِ قلعة؛ بعض الأبواب يكفيها إصبعٌ واحد، وإذا لم تُفتح فالممرّ لا ينهار.', en: 'Not every closed door deserves the force of storming a castle; gentle taps spare your strength.' },
  },
  {
    id: 'lr-1-7', chapterId: 'adulthood', collection: 1,
    title: { ar: 'المهارة المهجورة: «الإنهاء البارد»', en: 'The Quiet Art of Clean Closure' },
    body: { ar: 'يتحدث الجميع عن البدايات والاستمرار، ويتجاهلون فنّ إغلاق الملفات دون دراما. ليس كل مشروعٍ أو علاقةٍ أو عادةٍ تستحق أن تُستنزف حتى الرمق الأخير لتثبت وفاءك. إنهاء شيءٍ في منتصفه بوضوحٍ هادئ هو شكلٌ من أشكال النضج يوفّر عليك سنواتٍ من التبرير.', en: 'Closing an exhausted chapter calmly mid-way is mature clarity that saves years of drain.' },
  },
  {
    id: 'lr-1-2', chapterId: 'trauma-reflection', collection: 1,
    title: { ar: 'حين يباغتك «الفراغ بعد العاصفة»', en: 'Quiet After the Storm' },
    body: { ar: 'أصعب لحظة بعد الأزمة ليست الذروة، بل الصباح الثالث الذي لا يصرخ فيه أحد. يظنّ المأزوم أن غياب الإنذار يعني خيانةً للبطولة، فيبحث عن خصمٍ أو خطأٍ ليُشغّل المحرك. تعلّم أن تُقيم في الهدوء دون أن تتهمه بأنه كمين؛ الهدوء أحياناً هو مجرد سقفٍ لا يقطر.', en: 'Learn to dwell inside silence without accusing it of being an ambush; sometimes calm is simply a roof that no longer leaks.' },
  },

  // Collection 2 (8)
  {
    id: 'lr-2-1', chapterId: 'childhood', collection: 2,
    title: { ar: 'أرشيف الطفولة ليس صكّ ملكية لمستقبلك', en: 'Childhood Explains the Bend, Not the Destination' },
    body: { ar: 'في بيوتٍ كثيرة، يتعلّم الطفل أن يحفظ خرائط المزاج قبل أن يتعلّم الحروف: يتنبأ بوقع القدم على العتبة، ويقرأ شحوب الوجه ليختار متى يختفي ومتى يبتسم. هذه المهارات كانت عبقرية نجاة في وقتها، لكنها تصبح سجن إقامة جبرية إذا واصلتَ تشغيلها في غرفة اجتماعات أو علاقة ناضجة. الطفولة تشرح «لماذا انحنى ظهرك»، لا «إلى أين يجب أن تمشي».', en: 'Early survival skills kept you safe then, yet need not govern adult meetings or bonds today.' },
  },
  {
    id: 'lr-2-2', chapterId: 'childhood', collection: 2,
    title: { ar: 'حين يقدّم الأهل «أفضل نسخة لديهم» فتكون ناقصة', en: 'When Parents Gave Their Best and It Still Fell Short' },
    body: { ar: 'أكثر الجمل إرباكاً هي تلك التي تجمع بين الحقيقة والوجع: أنهم ربما أعطوك أقصى ما سمحت به طاقتهم، ومع ذلك ظلّت السلة ناقصة. البشر لا يورّثون الكمال؛ يورّثون سقفهم المعرفي وجروحهم غير المعالجة. الاعتراف بأن «أقصى ما عندهم لم يكن كافياً لي» لا يُلغي مودةً ولا يُحوّلك إلى عاق، بل يرفع عن كاهلك عبء إعادة كتابة تاريخهم لتبرير ألمك.', en: 'Acknowledging that someone’s best was still incomplete frees you from rewriting history while preserving honesty.' },
  },
  {
    id: 'lr-2-3', chapterId: 'childhood', collection: 2,
    title: { ar: 'إدانة العجز ليست تبرئة من المسار', en: 'Breaking the Chain Quietly' },
    body: { ar: 'هناك فرق حاد بين «فشلهم في دورهم» وبين «حكمك الأبدي على نفسك». إذا كان الأب أو الأم عاجزين عن بناء مظلة، فهذا وصف لحدودهما، لا لعنة تسري في دمك إلى الأبد. الوفاء الحقيقي للذكرى أحياناً يكون بأن تكسر السلسلة لا بأن تُعيد تمثيلها؛ أن تتوقف عن نقل العطش إلى الجيل الذي يلي أو إلى شريكك.', en: 'Their limits describe them—never a permanent curse on your path.' },
  },
  {
    id: 'lr-2-8', chapterId: 'childhood', collection: 2,
    title: { ar: 'إغلاق «محكمة المقارنة بين الإخوة»', en: 'Closing the Sibling Courtroom' },
    body: { ar: 'الطفولة غالباً ما تُقسّم الأدوار: الذكي، الهادئ، المشاغب، المنسي. المشكلة أن الكبار يواصلون لعب هذه الأدوار في منتصف الثلاثينات والأربعينات، فيُنافسون بعضهم على فتات اعترافٍ لم يعد موجوداً. تحرير نفسك من هذا الدور لا يتطلب قطيعة صاخبة؛ يكفي أن تتوقف عن التنافس على جائزةٍ لم يعد أحد يوزّعها.', en: 'You may step down peacefully from competing for a childhood trophy no one hands out anymore.' },
  },
  {
    id: 'lr-2-5', chapterId: 'attachment', collection: 2,
    title: { ar: 'تشوّه «البطل الإنقاذي» داخل الأسرة', en: 'The Family Rescuer Burden' },
    body: { ar: 'في كثير من العائلات، يُمنح أحد الأبناء وسام «العاقل» أو «المتحمّل» مبكراً، فيظن أن قيمته مشروطة بإطفاء حرائق الآخرين. النتيجة راشد يخشى أن يطلب شيئاً لنفسه، ويشعر بالذنب إذا استراح، ويجمع حوله علاقات تتغذى على إنقاذه ثم تلومه على نفاد صبره. إنقاذ الجميع ليس كرماً دائماً؛ أحياناً هو تأجيل لنضجهم وتفريغ لرصيدك.', en: 'Carrying every fire delays others’ maturity while draining your own reserve.' },
  },
  {
    id: 'lr-2-6', chapterId: 'attachment', collection: 2, sensitive: true,
    title: { ar: 'فخّ «تأليه الضحية» في العلاقات', en: 'When Hurt Turns Into Bargaining Leverage' },
    body: { ar: 'التشوّه الذي يبدأ كحماية يتحوّل أحياناً إلى عملة تفاوض: «أنا جئتُ من ماضٍ قاسٍ، إذن لا تطالبني بحدود أو التزام». هذا الفخ يبدو مريحاً لحظة الخصام، لكنه يدمّر الثقة على المدى الطويل؛ لأن الجرح عندما يصبح حصانة أخلاقية يمنعك من التعلّم، ويُحوّل من حولك إلى رهائن في مسرحية لا تنتهي.', en: 'Pain deserves tenderness—never turning into permanent immunity against shared trust and boundaries.' },
  },
  {
    id: 'lr-2-4', chapterId: 'adolescence', collection: 2,
    title: { ar: 'عدوى «الإسقاط العائلي» في الشارع والمجتمع', en: 'Spotting Carried-Over Projections' },
    body: { ar: 'البيت غير السوي لا ينتهي عند باب الشقة؛ يخرج في هيئة شخص يقرأ كل حزمٍ كأنه إهانة، أو يبحث عن سلطة أبوية في كل مدير، أو يختبر الولاء عبر افتعال الأزمات. المجتمعات المرهقة تُراكم هذا التشوه حتى يصبح «طباعاً عامة»، فتظن الناس أن القسوة صراحة، وأن التشكيك فطنة، وأن التضحية الذاتية فضيلة لا تُناقش.', en: 'Recognizing carried-over patterns keeps old echoes from masquerading as normal social rules.' },
  },
  {
    id: 'lr-2-7', chapterId: 'adolescence', collection: 2,
    title: { ar: 'لغة «التعميم القبلي» وتسميم الجوار', en: 'Outgrowing “Us vs. Everyone”' },
    body: { ar: 'من أخطر التشوهات التي تنتقل من الأسرة إلى المجتمع هي «العائلة مقابل العالم» أو «نحن مقابل هم». حين يتربى الفرد على أن كل غريب متربص، يصبح التعاون خيانة، والاختلاف تهديداً، والاعتذار هزيمة. تفكيك هذا التشوّه يبدأ بجملة صغيرة جافة: هذا الشخص ليس نسخة من ألمي القديم، وهذه اللحظة ليست اختباراً لولائي.', en: 'A calm grounding line helps: this person is not a copy of my old pain.' },
  },

  // Collection 3 (7 — guarded safely when Safety Gate is active!)
  {
    id: 'lr-3-5', chapterId: 'values', collection: 3, sensitive: true,
    title: { ar: 'ضريبة «المراقب الدائم»', en: 'Stepping Back From Constant Monitoring' },
    body: { ar: 'من داخل الثوب، يصبح العالم كله شاشة عرض: تراقب من قصّر، ومن لم يسأل، ومن لم ينتبه لثقلك. هذه المراقبة تمنحك شعوراً بالتفوق الأخلاقي، لكنها تسرق منك الحضور في غرفتك أنت. أغلق الكاميرا قليلاً؛ الحياة التي لا تُعاش إلا بوصفها «إثباتاً لمظلوميتك» تصبح باهتة حتى لو أنصفك الجميع.', en: 'Rest the constant camera tracking who fell short so you can actually inhabit your own day.' },
  },
  {
    id: 'lr-3-6', chapterId: 'values', collection: 3,
    title: { ar: 'التفرقة بين «الظلم الواقع» و«الوصاية على النفس»', en: 'Past Harm vs. Present Stewardship' },
    body: { ar: 'ليس كل عجزٍ في الحاضر مظلوميةً جديدة؛ أحياناً يكون نتيجةً لقرارٍ قديم لم تُراجع شروطه، أو لحدٍّ لم تُعلنه، أو لتوقّعٍ رفعته فوق طاقة البشر. خلع الثوب لا يطلب منك أن تُنكر الظلم، بل أن تستعيد الولاية على خطوتك القادمة من النقطة التي تقف فيها الآن.', en: 'Reclaiming agency never denies real hurt—it simply restores stewardship of your next step.' },
  },
  {
    id: 'lr-3-1', chapterId: 'trauma-reflection', collection: 3, sensitive: true,
    title: { ar: 'ثوب الضحية يبدأ كمعطف نجاة، ثم يصبح كفناً', en: 'From Survival Coat to Agency' },
    body: { ar: 'في لحظة الأذى الأولى، يكون اسم «الضحية» حقيقة عادلة؛ لكن المشكلة تبدأ حين تُبقي المعطف عليك بعد أن يتوقف المطر، فتُحوّل البقاء على قيد الحياة إلى مهنةٍ بدوام كامل. الثوب يمنحك دفئاً زائفاً لأنه يعفيك من السؤال الأصعب: ما الذي يمكن أن أُحرّكه الآن دون أن أُعيد كتابة التاريخ؟', en: 'When rain stops, gently hanging up the survival coat frees your hands for today’s choices.' },
  },
  {
    id: 'lr-3-2', chapterId: 'trauma-reflection', collection: 3, sensitive: true,
    title: { ar: 'شيك «الحق الأخلاقي» لا يُصرف في الواقع', en: 'Truth Over Endless Debits' },
    body: { ar: 'تمنحك المظلومية رصيداً عاطفياً يبدو كأنه يبرّر كل انفعال، وكل تأجيل، وكل قسوةٍ تمارسها على من حولك. لكن الواقع لا يقرأ هذا الشيك؛ كل ما يراه هو النتيجة التي تركتها على الطاولة. الاعتراف بجرحك شيء، واستخدامه كبطاقة مرور لتعطيل حياتك أو إيذاء غيرك شيء آخر تماماً.', en: 'Acknowledging pain honestly matters; letting it excuse stalling or harm only deepens loss.' },
  },
  {
    id: 'lr-3-3', chapterId: 'trauma-reflection', collection: 3, sensitive: true,
    title: { ar: 'حين يصبح «التفسير» بديلاً عن «الفعل»', en: 'When Analysis Replaces Motion' },
    body: { ar: 'الضحية المزمنة غالباً ما تكون الأبرع في التشريح: تعرف بالضبط من أخطأ، ومتى، ولماذا، وكيف كان يمكن أن تسير الأمور لو أنصفها الزمن. المشكلة أن التشريح الدقيق لا يُحيي جثة؛ هو فقط يطيل وقوفك أمام المشرحة. انتقل من «لماذا حدث هذا لي؟» إلى «ما أصغر بابٍ لا يزال موارباً؟».', en: 'Shift softly from endless dissection toward the smallest door still slightly open.' },
  },
  {
    id: 'lr-3-4', chapterId: 'trauma-reflection', collection: 3, sensitive: true,
    title: { ar: 'فوبيا «تأليف الخاتمة»', en: 'Witnessing Pain Without Surrendering the Title' },
    body: { ar: 'بعض الناس يخشون الخروج من ثوب الضحية لأنهم يظنون أن خلع الثوب يعني إعلاناً بأن «كل شيء كان عادياً» أو «لا بأس بما حدث». لا؛ يمكنك أن تبقى شاهداً صادقاً على أن الجرح كان حقيقياً، وفي الوقت نفسه ترفض أن يكون هو الراوي الوحيد لبقية الفصول.', en: 'You can stay honest that it hurt while refusing to let pain narrate every chapter ahead.' },
  },
  {
    id: 'lr-3-7', chapterId: 'trauma-reflection', collection: 3,
    title: { ar: 'عتبة الباب: «نعم، تأذّيت… ولا»', en: 'The Threshold Sentence' },
    body: { ar: 'أقصر جملة للخروج من الثوب لا تحتاج إلى خطبة: «نعم، ما حدث كان قاسياً؛ ولا، لن أسمح له بأن يختار لي غرفتي أو طعامي أو اسمي غداً.» الجملة الأولى تُنصف ذاكرتك، والثانية تُعيد المفاتيح إلى جيبك.', en: '“Yes, it hurt; and no, it will not choose my room, my calm, or my name tomorrow.”' },
  },
];

export const MICRO_EXERCISES: Record<string, MicroExercise> = {
  coping: {
    id: 'me-loop-exit',
    chapterId: 'coping',
    title: { ar: 'تمرين خروج من الحلقة (بلا جداول ولا شعارات)', en: 'Loop-Exit Exercise (No Charts or Slogans)' },
    body: {
      ar: 'اختر جملةً واحدةً من التأملات أعلاه تُزعجك أو تستفزك أكثر من غيرها، واكتب تحتها في ورقة: «ما الذي أرفض أن أصدّقه هنا؟» — ثم نفّذ تصرفاً واحداً خلال اليوم يقلّل حجم ذلك الرفض بمقدار سنتيمتر واحد (رسالة تُرسل، ملف يُغلق، أو حدّ يُقال بنبرة عادية).',
      en: 'Pick one line that stirs resistance and write: “What am I refusing to believe here?” Then take one tiny calm action today that softens that resistance by a centimeter.',
    },
  },
  'trauma-reflection': {
    id: 'me-immediate-step',
    chapterId: 'trauma-reflection',
    sensitive: true,
    title: { ar: 'خطوة فورية (بلا شعارات)', en: 'One Grounded Step Today' },
    body: {
      ar: 'اختر موقفاً واحداً عالقاً في رأسك منذ فترة وتُعيد فيه تلاوة المظلومية، ثم اكتب تحته في سطرين: الواقعة (بجفاف)، والحد أو الفعل الذي يخصّك وحدك خلال 24 ساعة — ثم أغلِق الملف ولا تفتح محكمةً ثانية حوله الليلة.',
      en: 'Pick one lingering situation and write two plain lines: the dry fact, and one calm action or boundary within your control over the next 24 hours—then close the file for tonight.',
    },
  },
};

/**
 * Returns a chapter's structured dialogues sorted so the reader's current band
 * archetypes appear first, automatically filtering sensitive dialogues when Safety Gate is active.
 */
export function getPrioritizedDialogues(
  chapterId: string,
  band: ScoreBand,
  safetyGateActive: boolean,
): StructuredSelfDialogue[] {
  const list = STRUCTURED_SELF_DIALOGUES.filter(
    (d) => d.chapterId === chapterId && (!safetyGateActive || !d.sensitive),
  );
  return [...list].sort((a, b) => {
    const aMatch = a.priorityBands.includes(band) ? 0 : 1;
    const bMatch = b.priorityBands.includes(band) ? 0 : 1;
    return aMatch - bMatch;
  });
}

/**
 * Returns a chapter's literary reflections, hiding sensitive accountability texts
 * whenever Safety Gate is active so the reader receives pure calm support.
 */
export function getSafeLiteraryReflections(
  chapterId: string,
  safetyGateActive: boolean,
): LiteraryReflection[] {
  return LITERARY_REFLECTIONS.filter(
    (r) => r.chapterId === chapterId && (!safetyGateActive || !r.sensitive),
  );
}
