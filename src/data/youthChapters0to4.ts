import type { YouthChapterModule } from '../types/platform.ts';
import { makeYouthGenderLetter } from './youthCohortModels.ts';

/**
 * Dedicated Youth Cohort (`ageCohort === 'youth'`) Chapters 0–4.
 * Every chapter contains 2 subscales × 3 items = 6 bilingual 0–4 Likert items
 * (balanced direct + reverse phrasing for pairwise consistency checking).
 */
export const YOUTH_CHAPTERS_0_TO_4: YouthChapterModule[] = [
  // ── Chapter 0: Validity, Honesty & Consistency ─────────────────────────────
  {
    chapterNumber: 0,
    chapterId: 'ext-validity',
    schemaKey: 'youth_ch_0',
    badge: { ar: 'الفصل 0 · مرآة الصدق والاتساق', en: 'Chapter 0 · Validity Mirror' },
    title: {
      ar: 'مرآة الصدق والاتساق (دون مثالية مصطنعة)',
      en: 'Honesty & Consistency Mirror',
    },
    subtitle: {
      ar: 'طبقة تحقق هادئة تقيس وضوح الإجابات وتكشف الميل للكمال الدفاعي قبل قراءة بقية الفصول.',
      en: 'A calm verification layer checking response realism and defensive perfectionism before reading deeper chapters.',
    },
    heroIllustration: 'youth_career_compass',
    exerciseIllustration: 'youth_resilience_steps',
    subscaleOrder: ['surface_honesty', 'defensive_perfectionism'],
    subscales: {
      surface_honesty: {
        id: 'surface_honesty',
        label: { ar: 'الصدق الواقعي والاتساق', en: 'Realistic Honesty & Consistency' },
        description: {
          ar: 'القدرة على تسمية الأخطاء والتناقضات اليومية بهدوء دون تجميل أو تسرّع.',
          en: 'Comfort acknowledging everyday mistakes and mixed feelings calmly without rushing.',
        },
        highNote: {
          ar: 'تقرأ ذاتك بواقعية عالية وصدق يرفع دقة كل نتائج الفصول التالية.',
          en: 'Grounded realism and honesty sharpen the accuracy of every following chapter.',
        },
        moderateNote: {
          ar: 'توازن طيب؛ تذكّر أن الاعتراف بالتردّد جزء طبيعي من الوعي الناضج.',
          en: 'Steady balance—recognizing hesitation is a healthy part of mature awareness.',
        },
        lowNote: {
          ar: 'قد يكون هناك تسرّع أو تحفّظ أثناء الإجابة؛ خذ مهلتك واختر مثالاً من الأسبوع الماضي.',
          en: 'You may be rushing or holding back—slow down and anchor each answer in one recent example.',
        },
      },
      defensive_perfectionism: {
        id: 'defensive_perfectionism',
        label: { ar: 'الدفاعية الكمالية', en: 'Defensive Perfectionism' },
        description: {
          ar: 'الميل لإظهار صورة خالية من العيوب أو نفي الضغط الطبيعي.',
          en: 'Tendency to present a flawless image or deny ordinary stress.',
        },
        highNote: {
          ar: 'يظهر ميل مرتفع للمثالية الدفاعية؛ لا بأس في أن تكون إجاباتك إنسانية غير مثالية.',
          en: 'Defensive perfectionism looks elevated—human, imperfect answers make the report more useful.',
        },
        moderateNote: {
          ar: 'درجة متوسطة من الحرص على الصورة؛ حافظ على الصراحة الهادئة في البنود التالية.',
          en: 'Moderate image-management—keep answering plainly and calmly ahead.',
        },
        lowNote: {
          ar: 'انخفاض واضح في الدفاعية الكمالية، ما يتيح قراءة حقيقية وغير متكلّفة.',
          en: 'Low defensive perfectionism supports an authentic, unforced reading.',
        },
      },
    },
    questions: [
      {
        id: 'Y0-01',
        subscaleId: 'surface_honesty',
        reverse: false,
        situationTag: { ar: 'الاعتراف بالخطأ', en: 'Owning Mistakes' },
        text: {
          ar: 'أستطيع الاعتراف لنفسي بأنني أتخذ قرارات متسرّعة أو أخطئ في بعض الأيام.',
          en: 'I can admit to myself that I sometimes make hasty choices or mistakes.',
        },
        eduComment: {
          high: { ar: 'صراحة ناضجة تعزّز دقّة التقرير كاملاً.', en: 'Mature honesty strengthens the whole report.' },
          moderate: { ar: 'تقبّل جيد للنقص البشري الطبيعي.', en: 'Healthy acceptance of ordinary imperfection.' },
          low: { ar: 'لا بأس بقبول الأخطاء الصغيرة؛ فهي بداية التعلم الحقيقي.', en: 'Small mistakes are normal starting points for learning.' },
          skipped: { ar: 'يمكنك تخطي البند والعودة إليه متى شعرت بالراحة.', en: 'Feel free to return to this item whenever ready.' },
        },
      },
      {
        id: 'Y0-02',
        subscaleId: 'surface_honesty',
        reverse: true,
        situationTag: { ar: 'تجميل الصورة', en: 'Polishing Image' },
        text: {
          ar: 'أفضّل إخفاء تردّدي أو قلقي عند ملء الاستبيانات حتى أبدو أكثر ثقة.',
          en: 'I prefer hiding hesitation or worry in questionnaires to appear more confident.',
        },
        eduComment: {
          high: { ar: 'ممتاز! ترك التجميل يجعل الكتاب مرآة حقيقية لك.', en: 'Great—dropping perfection makes this book a true mirror.' },
          moderate: { ar: 'حرص طبيعي؛ تذكّر أن الكتاب خاص بك وحدك.', en: 'Normal caution—remember this book is strictly private.' },
          low: { ar: 'قد يؤثر التحفّظ على دقة النتائج؛ أجب كما تشعر فعلاً.', en: 'Guardedness softens accuracy; answer as you truly experience life.' },
          skipped: { ar: 'تم تخطي البند دون أي أثر سلبي.', en: 'Skipped safely with no penalty.' },
        },
      },
      {
        id: 'Y0-03',
        subscaleId: 'surface_honesty',
        reverse: false,
        situationTag: { ar: 'مراجعة التناقض', en: 'Reviewing Contradictions' },
        text: {
          ar: 'عندما تتعارض إجابتان لي، أتمهّل لأفهم السبب بدلاً من الاندفاع.',
          en: 'When two of my answers conflict, I pause to understand why rather than rushing.',
        },
        eduComment: {
          high: { ar: 'وعي ذاتي رفيع يدعم موثوقية قراءتك.', en: 'Sharp self-reflection supports a reliable reading.' },
          moderate: { ar: 'خطوة متوازنة؛ التمهّل دقيقتين يوضّح الصورة.', en: 'Balanced pace—a two-minute pause sharpens clarity.' },
          low: { ar: 'جرّب ربط كل بند بموقف واحد محدّد من الشهر الماضي.', en: 'Try anchoring each statement in one moment from last month.' },
          skipped: { ar: 'محفوظ للتأمل لاحقاً.', en: 'Saved for later reflection.' },
        },
      },
      {
        id: 'Y0-04',
        subscaleId: 'defensive_perfectionism',
        reverse: false,
        situationTag: { ar: 'نفي التوتر', en: 'Denying Tension' },
        text: {
          ar: 'نادراً جداً ما أشعر بأي إحباط أو غضب أو ضعف، حتى في الظروف الصعبة.',
          en: 'I almost never feel frustrated, angry, or vulnerable, even during hard weeks.',
        },
        eduComment: {
          high: { ar: 'نفي المشاعر الصعبة قد يرفع مؤشر المثالية الدفاعية؛ كن رفيقاً بذاتك.', en: 'Denying ordinary strain can elevate defensive perfectionism—stay candid.' },
          moderate: { ar: 'متزن وواقعي إلى حد كبير.', en: 'Fairly balanced and realistic.' },
          low: { ar: 'واقعية صحية تُقرّ بالطبيعة الإنسانية للمشاعر.', en: 'Healthy realism acknowledging normal human feelings.' },
          skipped: { ar: 'تم التخطي بمرونة.', en: 'Skipped comfortably.' },
        },
      },
      {
        id: 'Y0-05',
        subscaleId: 'defensive_perfectionism',
        reverse: true,
        situationTag: { ar: 'قبول النقص', en: 'Accepting Imperfection' },
        text: {
          ar: 'أرى أن التقصير في بعض المهام أحياناً لا يُنقص من قيمتي كشخص.',
          en: 'Falling short on some tasks occasionally does not reduce my worth as a person.',
        },
        eduComment: {
          high: { ar: 'تقبّل ناضج يقي من الضغط الدفاعي.', en: 'Mature self-acceptance prevents defensive pressure.' },
          moderate: { ar: 'توازن جيد يتطوّر مع الخبرة.', en: 'Good balance growing through experience.' },
          low: { ar: 'تذكّر أن القيمة الذاتية أوسع من الأداء المثالي.', en: 'Your worth is larger than flawless output.' },
          skipped: { ar: 'يمكنك العودة إليه لاحقاً.', en: 'Available to revisit anytime.' },
        },
      },
      {
        id: 'Y0-06',
        subscaleId: 'defensive_perfectionism',
        reverse: false,
        situationTag: { ar: 'صورة بلا عيوب', en: 'Flawless Image' },
        text: {
          ar: 'أشعر أنه يجب أن تبدو قراراتي كلها منطقية وخالية من أي خطأ أمام الآخرين.',
          en: 'I feel all of my decisions must look completely logical and flaw-free to others.',
        },
        eduComment: {
          high: { ar: 'ضغط المثالية يستهلك الطاقة؛ السماح بالخطأ البسيط يمنحك راحة.', en: 'Perfection pressure drains energy; small mistakes invite calm.' },
          moderate: { ar: 'وعي متزن بين الحرص والمرونة.', en: 'Balanced care alongside flexibility.' },
          low: { ar: 'مرونة مريحة تقلّل الخوف من النقد.', en: 'Healthy ease around imperfection and feedback.' },
          skipped: { ar: 'تُرك فارغاً باختيارك.', en: 'Left blank by choice.' },
        },
      },
    ],
    evaluation: {
      high: {
        headline: { ar: 'قراءة عالية الوضوح مع متابعة مؤشر الكمال', en: 'Clear Reading with Perfectionism Check' },
        body: { ar: 'درجة الفصل 0 تعكس انضباطاً أو حرصاً واضحاً؛ قارن بين الصدق الواقعي والمثالية الدفاعية قبل تعميم النتائج.', en: 'Chapter 0 shows strong clarity—compare realistic honesty against defensive perfectionism before generalizing.' },
      },
      moderate: {
        headline: { ar: 'اتساق متوازن يهيّئ لرحلة صادقة', en: 'Balanced Consistency for an Honest Journey' },
        body: { ar: 'إجاباتك متوازنة وتسمح بقراءة واقعية لمواطن القوة ومجالات النمو عبر الفصول التالية.', en: 'Your responses balance honesty and care, enabling a grounded reading ahead.' },
      },
      low: {
        headline: { ar: 'تمهّل بسيط يضاعف فائدة الكتاب', en: 'A Short Pause Multiplies Clarity' },
        body: { ar: 'أعد قراءة البنود بهدوء واربط كل إجابة بموقف فعلي من الأسبوع الأخير لتحصل على صورة أدق.', en: 'Pause and tie each item to one concrete moment from the past week for sharper insight.' },
      },
      unanswered: {
        headline: { ar: 'الفصل 0 بانتظار إجاباتك الهادئة', en: 'Chapter 0 Awaits Your Calm Input' },
        body: { ar: 'أجب عن هذه البنود الستة القصيرة لتفعيل فحص الاتساق والمثالية الدفاعية.', en: 'Answer these 6 short items to activate consistency and defensive checks.' },
      },
    },
    openingThought: {
      ar: 'الكتاب الصادق لا يطلب منك الكمال، بل يطلب لحظة وعي واحدة بلا أقنعة.',
      en: 'An honest book asks for one unmasked moment of awareness, never perfection.',
    },
    openingLetter: (displayName, sex) =>
      makeYouthGenderLetter(
        {
          female: {
            ar: 'عزيزتي{name}، قبل الغوص في فصول الشباب، يمنحكِ هذا الفصل مرآة هادئة تتأكد أن إجاباتكِ تعبّر عن واقعكِ الحقيقي لا عن الصورة المثالية المتوقّعة.',
            en: 'Dear{name}, before diving into the youth chapters, this opening mirror ensures your answers reflect real life rather than ideal expectations.',
          },
          male: {
            ar: 'عزيزي{name}، قبل الغوص في فصول الشباب، يمنحكَ هذا الفصل مرآة هادئة تتأكد أن إجاباتكَ تعبّر عن واقعكَ الحقيقي لا عن الصورة المثالية المتوقّعة.',
            en: 'Dear{name}, before diving into the youth chapters, this opening mirror ensures your answers reflect real life rather than ideal expectations.',
          },
          neutral: {
            ar: 'مرحباً{name}، يمنحك هذا الفصل التمهيدي مرآة هادئة تتأكد أن الإجابات تعبّر عن الواقع الحقيقي لا عن الصورة المثالية المتوقّعة.',
            en: 'Hello{name}, this opening mirror helps ensure your answers reflect real life rather than ideal expectations.',
          },
        },
        displayName,
        sex,
      ),
    guidanceTalk: {
      ar: 'عندما تشعر بتردد أمام أي سؤال، اختر الخيار الأقرب لمتوسط يومك العادي لا لأفضل أو أسوأ يوم مررت به.',
      en: 'Whenever you hesitate on a question, pick what matches an average day—not your best or hardest day.',
    },
    companionLetter: (displayName, sex) =>
      makeYouthGenderLetter(
        {
          female: {
            ar: 'ملاحظة مرافقة{name}: تذكّري أن هذا التقييم أداة استكشاف خاصة بكِ، وليس اختباراً للنجاح أو الرسوب.',
            en: 'Companion note{name}: remember this assessment is a private reflection tool, never a pass/fail exam.',
          },
          male: {
            ar: 'ملاحظة مرافقة{name}: تذكّر أن هذا التقييم أداة استكشاف خاصة بكَ، وليس اختباراً للنجاح أو الرسوب.',
            en: 'Companion note{name}: remember this assessment is a private reflection tool, never a pass/fail exam.',
          },
          neutral: {
            ar: 'ملاحظة مرافقة{name}: هذا التقييم أداة استكشاف خاصة، وليس اختباراً للنجاح أو الرسوب.',
            en: 'Companion note{name}: this assessment is a private reflection tool, never a pass/fail exam.',
          },
        },
        displayName,
        sex,
      ),
    gentleDialogue: [
      { speaker: { ar: 'صوت الاستعجال', en: 'Rush' }, line: { ar: 'أريد إنهاء الأسئلة بسرعة بإجابات مثالية.', en: 'Let me finish quickly with ideal answers.' } },
      { speaker: { ar: 'صوت الوعي', en: 'Clarity' }, line: { ar: 'الصدق الهادئ لدقيقتين يختصر شهوراً من التخمين.', en: 'Two calm minutes of honesty save months of guessing.' } },
    ],
    exercises: [
      {
        id: 'y0-ex-1',
        illustrationKey: 'youth_career_compass',
        title: { ar: 'تمرين المثال الواقعي', en: 'Real-Life Anchor Exercise' },
        duration: { ar: '5 دقائق', en: '5 mins' },
        goal: { ar: 'ربط الإجابات بمواقف حقيقية لا بتصورات عامة.', en: 'Anchor answers in real situations instead of abstractions.' },
        steps: [
          { ar: 'اختر إجابة واحدة بدت لك مثالية جداً.', en: 'Pick one answer that sounded unusually ideal.' },
          { ar: 'استدعِ موقفاً واحداً من الأسبوعين الماضيين يختبرها.', en: 'Recall one moment from the past two weeks testing it.' },
          { ar: 'عدّل الدرجة إن لزم دون أي لوم للنفس.', en: 'Adjust gently if needed without self-criticism.' },
        ],
        writePrompt: { ar: 'ما الموقف الذي جعلني أرى إجابتي بوضوح أكبر؟', en: 'Which moment gave me the clearest perspective on my answer?' },
      },
      {
        id: 'y0-ex-2',
        illustrationKey: 'youth_resilience_steps',
        title: { ar: 'قائمة التقبّل الإنساني', en: 'Human Reality Check' },
        duration: { ar: '4 دقائق', en: '4 mins' },
        goal: { ar: 'تخفيف الضغط الكمالي قبل متابعة القراءة.', en: 'Ease perfectionism before reading deeper chapters.' },
        steps: [
          { ar: 'دوّن سمة واحدة تفتخر بها.', en: 'Write one quality you appreciate in yourself.' },
          { ar: 'دوّن عادة واحدة لا تزال قيد التطوّر.', en: 'Write one habit still under construction.' },
        ],
        writePrompt: { ar: 'كيف أذكّر نفسي أن التطوّر أهم من الكمال؟', en: 'How can I remind myself that growth matters more than perfection?' },
      },
    ],
    tips: [
      { ar: 'اقرأ كل عبارة مرتين عندما تحتوي على نفي أو مقارنة.', en: 'Read items twice whenever they include negation or contrast.' },
      { ar: 'استخدم خيار التخطي بحرية إذا لم ينطبق الموقف حالياً.', en: 'Use skip freely when a prompt does not apply right now.' },
    ],
    story: {
      title: { ar: 'المرآة غير المصقولة', en: 'The Unfiltered Mirror' },
      body: { ar: 'أصلح شاب زاوية مرآته بدلاً من إلقاء اللوم على الضوء؛ وحين رأى تفاصيله بوضوح، أصبحت خطواته أكثر هدوءاً وثقة.', en: 'A young traveler adjusted the angle of his mirror instead of blaming the light; once details appeared honestly, every step grew calmer.' },
      moral: { ar: 'الوضوح الهادئ هو نقطة البداية الوحيدة للتغيير الحقيقي.', en: 'Calm clarity is the only true starting point for growth.' },
    },
    motivationalThoughts: [
      { ar: 'لست مطالباً بالإجابة المثالية؛ الإجابة الصادقة تكفي تماماً.', en: 'You do not owe anyone a perfect answer—an honest one is enough.' },
    ],
  },

  // ── Chapter 1: Personality & Self-Structure ────────────────────────────────
  {
    chapterNumber: 1,
    chapterId: 'personality',
    schemaKey: 'youth_ch_1',
    badge: { ar: 'الفصل 1 · الشخصية وتكوينها', en: 'Chapter 1 · Personality' },
    title: {
      ar: 'الشخصية وتكوينها في مرحلة الشباب',
      en: 'Personality & Self-Organization in Youth',
    },
    subtitle: {
      ar: 'استكشاف أنماط التنظيم اليومي والانفتاح على التجارب الجديدة دون قوالب جاهزة.',
      en: 'Exploring daily self-organization and openness to new experiences without rigid labels.',
    },
    heroIllustration: 'youth_career_compass',
    exerciseIllustration: 'youth_resilience_steps',
    subscaleOrder: ['structure_discipline', 'openness_flexibility'],
    subscales: {
      structure_discipline: {
        id: 'structure_discipline',
        label: { ar: 'التنظيم والانضباط المرن', en: 'Flexible Discipline & Structure' },
        description: { ar: 'القدرة على تحويل النوايا إلى خطوات متماسكة ومستمرة.', en: 'Turning intentions into steady, doable daily steps.' },
        highNote: { ar: 'انضباطك المرن يشكّل قاعدة ممتازة للإنجاز الهادئ.', en: 'Flexible discipline forms a strong foundation for steady progress.' },
        moderateNote: { ar: 'تنظم وقتك عند الحاجة؛ روتين صباحي قصير يرفع ثباتك.', en: 'You organize when needed; a short morning anchor boosts consistency.' },
        lowNote: { ar: 'ابدأ بخطة واحدة مدتها 20 دقيقة يومياً بدلاً من جداول مزدحمة.', en: 'Start with one 20-minute daily block instead of packed schedules.' },
      },
      openness_flexibility: {
        id: 'openness_flexibility',
        label: { ar: 'الفضول والمرونة الفكرية', en: 'Curiosity & Cognitive Flexibility' },
        description: { ar: 'الانفتاح على التعلم الجديد وتعديل الرأي أمام الأدلة.', en: 'Openness to learning and adapting views when evidence shifts.' },
        highNote: { ar: 'فضولك المتزن يفتح لك فرصاً وتجارب غنية في هذه المرحلة.', en: 'Balanced curiosity opens meaningful doors at this stage.' },
        moderateNote: { ar: 'تجمع جيداً بين المألوف والجديد.', en: 'Good balance between familiar comfort and new trials.' },
        lowNote: { ar: 'جرّب تغييراً صغيراً ومُتحكماً به أسبوعياً لكسر الجمود بلطف.', en: 'Try one small, safe experiment each week to build flexibility.' },
      },
    },
    questions: [
      {
        id: 'Y1-01',
        subscaleId: 'structure_discipline',
        reverse: false,
        situationTag: { ar: 'تقسيم المهام', en: 'Breaking Tasks Down' },
        text: { ar: 'أقسم المشاريع الدراسية أو المهنية الكبيرة إلى خطوات صغيرة وأنجزها بالتدريج.', en: 'I break big study or work projects into small steps and finish them gradually.' },
        eduComment: {
          high: { ar: 'مهارة تنفيذية ناضجة تحميك من الضغط المفاجئ.', en: 'Strong executive habit protecting you from last-minute crunch.' },
          moderate: { ar: 'أداء متوازن يمكن تثبيته بقائمة من 3 مهام يومياً.', en: 'Steady start—lock it in with a 3-item daily list.' },
          low: { ar: 'قسّم المهمة لأصغر خطوة تستغرق 10 دقائق فقط.', en: 'Shrink the task to a single 10-minute opening step.' },
          skipped: { ar: 'تم تخطي البند بمرونة.', en: 'Skipped safely.' },
        },
      },
      {
        id: 'Y1-02',
        subscaleId: 'structure_discipline',
        reverse: true,
        situationTag: { ar: 'التسويف المتكرر', en: 'Chronic Delay' },
        text: { ar: 'أؤجّل المهام المهمة حتى اللحظة الأخيرة ثم أشعر بتوتر يفقدني التركيز.', en: 'I put off key tasks until the last minute and then lose focus to stress.' },
        eduComment: {
          high: { ar: 'قدرة طيبة على البدء المبكر وتقليل ضغط المهل.', en: 'Good momentum starting early and softening deadline pressure.' },
          moderate: { ar: 'يحدث أحياناً؛ مؤقّت 15 دقيقة يكسر جمود البداية.', en: 'Happens occasionally; a 15-minute timer breaks inertia.' },
          low: { ar: 'التسويف غالباً إشارة قلق من النتيجة لا كسل؛ ابدأ بمسودة بسيطة.', en: 'Delay often signals anxiety, not laziness—start with a rough draft.' },
          skipped: { ar: 'محفوظ للعودة لاحقاً.', en: 'Saved for later.' },
        },
      },
      {
        id: 'Y1-03',
        subscaleId: 'structure_discipline',
        reverse: false,
        situationTag: { ar: 'الالتزام بالمواعيد', en: 'Keeping Commitments' },
        text: { ar: 'أفي بالوعود التي أقطعها لنفسي وللآخرين في معظم الأوقات.', en: 'I keep the commitments I make to myself and others most of the time.' },
        eduComment: {
          high: { ar: 'مصداقية عالية تبني ثقتك بذاتك أولاً.', en: 'High reliability builds deep self-trust first.' },
          moderate: { ar: 'مستقر إجمالاً؛ راجع حجم التزاماتك قبل قبول الجديد.', en: 'Mostly steady—review capacity before taking on extras.' },
          low: { ar: 'عد بعدد أقل من الوعود حتى يصبح الوفاء بها سهلاً ومريحاً.', en: 'Promise less for a week so follow-through feels effortless.' },
          skipped: { ar: 'تم التخطي.', en: 'Skipped.' },
        },
      },
      {
        id: 'Y1-04',
        subscaleId: 'openness_flexibility',
        reverse: false,
        situationTag: { ar: 'تقبّل وجهات النظر', en: 'Perspective Taking' },
        text: { ar: 'أستمع إلى الآراء المختلفة عن رأيي بفضول قبل تكوين حكمي النهائي.', en: 'I listen to opinions different from mine with curiosity before judging.' },
        eduComment: {
          high: { ar: 'مرونة فكرية تمنح قراراتك عمقاً ونضجاً.', en: 'Intellectual openness brings depth to your decisions.' },
          moderate: { ar: 'توازن جيد بين قناعاتك واستكشاف آراء الغير.', en: 'Balanced grounding alongside curiosity.' },
          low: { ar: 'جرّب طرح سؤال توضيحي واحد قبل إبداء رفضك.', en: 'Try asking one clarifying question before disagreeing.' },
          skipped: { ar: 'تم التخطي.', en: 'Skipped.' },
        },
      },
      {
        id: 'Y1-05',
        subscaleId: 'openness_flexibility',
        reverse: true,
        situationTag: { ar: 'رفض التغيير', en: 'Avoiding Change' },
        text: { ar: 'أتجنّب تجربة أي مسار أو مهارة جديدة خوفاً من ألا أتقنها من المرة الأولى.', en: 'I avoid trying new paths or skills out of fear of not mastering them immediately.' },
        eduComment: {
          high: { ar: 'شجاعة صحية لتجربة التعلم بالتدرّج.', en: 'Healthy courage to learn step by step.' },
          moderate: { ar: 'تحفّظ طبيعي؛ امنح نفسك حق التجربة غير الكاملة.', en: 'Natural caution—allow messy beginner attempts.' },
          low: { ar: 'كل خبير مرّ ببداية مرتبكة؛ صمّم تجربة صغيرة منخفضة المخاطر.', en: 'Every skill starts clumsy—run a small low-risk trial.' },
          skipped: { ar: 'تم التخطي.', en: 'Skipped.' },
        },
      },
      {
        id: 'Y1-06',
        subscaleId: 'openness_flexibility',
        reverse: false,
        situationTag: { ar: 'التعلّم المستمر', en: 'Continuous Learning' },
        text: { ar: 'أخصّص وقتاً لتطوير مهارة تهمني حتى لو لم تكن مفروضة عليّ.', en: 'I dedicate time to building a skill I care about even when it is not required.' },
        eduComment: {
          high: { ar: 'دافع داخلي حي يبقي مسارك متجدداً.', en: 'Intrinsic curiosity keeps your growth lively.' },
          moderate: { ar: 'بداية جيدة؛ ساعة أسبوعياً تكفي لترك أثر واضح.', en: 'Solid start—one hour a week compounds quickly.' },
          low: { ar: 'اختر موضوعاً واحداً ممتعاً وتعلّم منه 15 دقيقة أسبوعياً.', en: 'Pick one enjoyable topic for 15 minutes a week.' },
          skipped: { ar: 'تم التخطي.', en: 'Skipped.' },
        },
      },
    ],
    evaluation: {
      high: { headline: { ar: 'بنية شخصية متماسكة ومرنة', en: 'Grounded & Flexible Self-Structure' }, body: { ar: 'تجمع بين الانضباط العملي والفضول الواعي، ما يمنحك قدرة ممتازة على التطوّر.', en: 'You blend practical discipline with curiosity, powering steady growth.' } },
      moderate: { headline: { ar: 'توازن عملي قيد البناء', en: 'Practical Balance in Motion' }, body: { ar: 'ملامحك واضحة؛ تثبيت عادة واحدة صغيرة سيحوّل نواياك إلى نتائج ملموسة.', en: 'Your style is clear; anchoring one small habit turns plans into results.' } },
      low: { headline: { ar: 'دعوة لتبسيط الروتين والتجربة', en: 'Simplify Routines & Experiment Gently' }, body: { ar: 'خفّف التوقعات المثالية وابدأ بخطوة يومية قصيرة ومرنة.', en: 'Ease rigid expectations and begin with one small flexible daily action.' } },
      unanswered: { headline: { ar: 'الفصل 1 بانتظار إجاباتك', en: 'Chapter 1 Pending' }, body: { ar: 'أجب عن الأسئلة الستة لاستكشاف ملامح تنظيمك وانفتاحك.', en: 'Answer the 6 items to map your organization and openness.' } },
    },
    openingThought: { ar: 'شخصيتك ليست قالباً مغلقاً؛ هي مزيج حيّ من عاداتك القابلة للتطوير.', en: 'Your personality is not a fixed box—it is a living set of habits you can shape.' },
    openingLetter: (displayName, sex) =>
      makeYouthGenderLetter(
        {
          female: { ar: 'عزيزتي{name}، يرصد هذا الفصل طريقتكِ في تنظيم اليوم والتعامل مع الجديد كي تستثمري طباعكِ لا أن تقاوميها.', en: 'Dear{name}, this chapter explores how you organize daily life and meet new experiences so you work with your strengths.' },
          male: { ar: 'عزيزي{name}، يرصد هذا الفصل طريقتكَ في تنظيم اليوم والتعامل مع الجديد كي تستثمر طباعكَ لا أن تقاومها.', en: 'Dear{name}, this chapter explores how you organize daily life and meet new experiences so you work with your strengths.' },
          neutral: { ar: 'مرحباً{name}، يرصد هذا الفصل طريقة تنظيم اليوم والتعامل مع الجديد لاستثمار الطباع الطبيعية بوعي.', en: 'Hello{name}, this chapter maps daily organization and openness so you work with your strengths.' },
        },
        displayName,
        sex,
      ),
    guidanceTalk: { ar: 'اختر نظاماً يناسب طاقتك اليومية لا النظام المثالي الذي يظهر في الحسابات الرقمية.', en: 'Build a routine that fits your real energy, not a curated online template.' },
    companionLetter: (displayName, sex) =>
      makeYouthGenderLetter(
        {
          female: { ar: 'مرافقة{name}: التوازن بين الثبات والمرونة يمنحكِ مساحة للنمو دون احتراق.', en: 'Note{name}: balancing steadiness with flexibility creates room to grow without burnout.' },
          male: { ar: 'مرافقة{name}: التوازن بين الثبات والمرونة يمنحكَ مساحة للنمو دون احتراق.', en: 'Note{name}: balancing steadiness with flexibility creates room to grow without burnout.' },
          neutral: { ar: 'مرافقة{name}: التوازن بين الثبات والمرونة يمنح مساحة للنمو دون احتراق.', en: 'Note{name}: balancing steadiness with flexibility creates room to grow without burnout.' },
        },
        displayName,
        sex,
      ),
    gentleDialogue: [
      { speaker: { ar: 'النظام الصلب', en: 'Rigidity' }, line: { ar: 'إما أن أنجز كل شيء بدقة أو لا أبدأ.', en: 'Either do everything perfectly or skip it.' } },
      { speaker: { ar: 'النظام المرن', en: 'Flexibility' }, line: { ar: 'خطوة صغيرة اليوم أفضل من خطة مثالية مؤجّلة.', en: 'One small step today beats a postponed perfect plan.' } },
    ],
    exercises: [
      {
        id: 'y1-ex-1',
        illustrationKey: 'youth_resilience_steps',
        title: { ar: 'قاعدة الأولويات الثلاث', en: 'Top-3 Daily Anchor' },
        duration: { ar: '5 دقائق صباحاً', en: '5 mins morning' },
        goal: { ar: 'خفض التشتّت ورفع الإنجاز الواقعي.', en: 'Reduce scatter and raise calm follow-through.' },
        steps: [
          { ar: 'اكتب 3 مهام فقط لهذا اليوم.', en: 'Write only 3 tasks for today.' },
          { ar: 'ابدأ بأصغر خطوة في المهمة الأولى لمدة 15 دقيقة.', en: 'Start task #1 with a 15-minute opening sprint.' },
        ],
        writePrompt: { ar: 'ما أصغر خطوة أبدأ بها غداً؟', en: 'What is the smallest step I can start tomorrow?' },
      },
      {
        id: 'y1-ex-2',
        illustrationKey: 'youth_career_compass',
        title: { ar: 'تجربة الفضول الأسبوعية', en: 'Weekly Curiosity Trial' },
        duration: { ar: '20 دقيقة أسبوعياً', en: '20 mins weekly' },
        goal: { ar: 'بناء مرونة وتجديد دون مجازفة عالية.', en: 'Grow flexibility safely with low risk.' },
        steps: [
          { ar: 'اختر مهارة أو موضوعاً جديداً يثير اهتمامك.', en: 'Choose one new topic sparking curiosity.' },
          { ar: 'جرّبه لمرة واحدة ثم سجّل ما أعجبك.', en: 'Explore it once and jot down one takeaway.' },
        ],
        writePrompt: { ar: 'ما الفكرة الجديدة التي وسّعت نظرتي هذا الأسبوع؟', en: 'Which new idea widened my view this week?' },
      },
    ],
    tips: [
      { ar: 'استبدل الجداول المزدحمة بمرساة واحدة صباحاً ومساءً.', en: 'Swap packed timetables for one morning and one evening anchor.' },
      { ar: 'لا تجعل تعثّر يوم واحد يُلغي تقدّم الأسبوع.', en: 'Never let one off-day erase a whole week of progress.' },
    ],
    story: {
      title: { ar: 'الجدول والمجرى', en: 'The Channel and the Stream' },
      body: { ar: 'النهر يحتاج ضفافاً توجّه مساره، لكنه لا يتجمد في مكان واحد؛ وكذلك التنظيم المرن يصون طاقتك ويطلق حركتك.', en: 'A river needs banks for direction, not ice to freeze it; flexible structure guides energy while keeping movement alive.' },
      moral: { ar: 'الانضباط الصحي يدعم الحرية ولا يقيدها.', en: 'Healthy discipline supports freedom rather than caging it.' },
    },
    motivationalThoughts: [{ ar: 'الثبات الصغير يصنع فرقاً أكبر من الحماس المتقطع.', en: 'Small steadiness beats intermittent bursts.' }],
  },

  // ── Chapter 2: Emotional Intelligence & Daily Pressure ────────────────────
  {
    chapterNumber: 2,
    chapterId: 'emotional-intelligence',
    schemaKey: 'youth_ch_2',
    badge: { ar: 'الفصل 2 · الذكاء العاطفي', en: 'Chapter 2 · Emotional Intelligence' },
    title: { ar: 'الذكاء العاطفي وإدارة الضغوط اليومية', en: 'Emotional Intelligence & Daily Regulation' },
    subtitle: { ar: 'تسمية المشاعر بدقّة وتهدئة ردود الفعل السريعة تحت الضغط الجامعي والمهني.', en: 'Naming feelings accurately and calming reactive spikes under study or work stress.' },
    heroIllustration: 'youth_boundaries_balance',
    exerciseIllustration: 'youth_resilience_steps',
    subscaleOrder: ['emotional_awareness', 'calm_regulation'],
    subscales: {
      emotional_awareness: {
        id: 'emotional_awareness',
        label: { ar: 'الوعي وتسمية المشاعر', en: 'Emotional Awareness & Labeling' },
        description: { ar: 'تمييز الفرق بين القلق، الإرهاق، الغضب، أو الحاجة للراحة.', en: 'Distinguishing anxiety, exhaustion, anger, and the need for rest.' },
        highNote: { ar: 'قدرة واضحة على قراءة إشاراتك الداخلية قبل أن تتفاقم.', en: 'Clear ability to read internal signals before they escalate.' },
        moderateNote: { ar: 'وعي متنامٍ؛ التوقّف دقيقة لتسمية الشعور يضاعف هدوءك.', en: 'Growing awareness—a 60-second check-in sharpens calm.' },
        lowNote: { ar: 'ابدأ بكلمة بسيطة تصف شعورك مرتين يومياً.', en: 'Start naming your feeling with one simple word twice daily.' },
      },
      calm_regulation: {
        id: 'calm_regulation',
        label: { ar: 'تنظيم الانفعال والهدوء', en: 'Calm Regulation Under Pressure' },
        description: { ar: 'إيجاد وقفة قصيرة بين الموقف ورد الفعل.', en: 'Creating a brief pause between trigger and response.' },
        highNote: { ar: 'تنظيم عاطفي ناضج يسهّل الحوار واتخاذ القرار.', en: 'Mature regulation keeps conversations and decisions steady.' },
        moderateNote: { ar: 'تنجح غالباً؛ أضف أداة تنفس أو مشي قصير وقت الذروة.', en: 'Mostly steady—add a short walk or breathing reset at peak tension.' },
        lowNote: { ar: 'تعلّم إشارة الإيقاف الجسدية (شهيق بطيء وزفير أطول) قبل الرد.', en: 'Use a physical pause (slower exhale) before replying.' },
      },
    },
    questions: [
      { id: 'Y2-01', subscaleId: 'emotional_awareness', reverse: false, situationTag: { ar: 'تسمية الشعور', en: 'Naming Feelings' }, text: { ar: 'أستطيع تحديد اسم الشعور الذي يراودني بدلاً من الاكتفاء بكلمة «مضغوط».', en: 'I can name the specific feeling I have instead of only saying “stressed.”' }, eduComment: { high: { ar: 'تسمية الشعور بدقّة تخفّف حدّته سريعاً.', en: 'Precise labeling quickly lowers emotional intensity.' }, moderate: { ar: 'مهارة تتضح أكثر بالممارسة اليومية.', en: 'Skill growing sharper with quick daily pauses.' }, low: { ar: 'فرّق بين الإرهاق الجسدي والإحباط والقلق أولاً.', en: 'Distinguish tiredness, frustration, and worry first.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y2-02', subscaleId: 'emotional_awareness', reverse: true, situationTag: { ar: 'تجاهل الإرهاق', en: 'Ignoring Signals' }, text: { ar: 'لا ألاحظ توتّري إلا بعد أن ينفجر جسدياً كصداع أو أرق أو انفعال مفاجئ.', en: 'I only notice tension after it explodes as headaches, insomnia, or sudden irritability.' }, eduComment: { high: { ar: 'انتباه مبكر يحمي طاقتك قبل الاستنزاف.', en: 'Early noticing protects your energy well before burnout.' }, moderate: { ar: 'أضف فحصاً سريعاً للكتفين والتنفّس منتصف اليوم.', en: 'Add a quick midday shoulder-and-breath check.' }, low: { ar: 'جسدك يرسل إشارات هادئة مبكراً؛ راقبها قبل المساء.', en: 'Your body sends early whispers—check in before evening.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y2-03', subscaleId: 'emotional_awareness', reverse: false, situationTag: { ar: 'فهم المحفزات', en: 'Knowing Triggers' }, text: { ar: 'أعرف غالباً السبب الحقيقي وراء تغيّر مزاجي خلال اليوم.', en: 'I usually spot the real trigger behind mood shifts during the day.' }, eduComment: { high: { ar: 'وضوح السبب يجعل الحل أبسط بكثير.', en: 'Spotting the trigger makes responding much simpler.' }, moderate: { ar: 'كتابة سطر واحد عند الضيق تكشف الأنماط بسرعة.', en: 'One brief note during tension reveals patterns fast.' }, low: { ar: 'اسأل نفسك: هل قلّ نومي أم تراكمت طلبات اليوم؟', en: 'Ask: did sleep dip, or did demands pile up?' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y2-04', subscaleId: 'calm_regulation', reverse: false, situationTag: { ar: 'وقفة قبل الرد', en: 'Pause Before Reply' }, text: { ar: 'عندما يصلني تعليق مستفز أو رسالة ضاغطة، أتمهّل قبل أن أرد.', en: 'When I receive a sharp remark or stressful message, I pause before replying.' }, eduComment: { high: { ar: 'تلك الوقفة تصون علاقاتك وسمعتك المهنية.', en: 'That brief pause protects relationships and clarity.' }, moderate: { ar: 'جيد؛ قاعدة الـ 10 دقائق للرسائل الحساسة تفيدك.', en: 'Helpful—try a 10-minute rule for sensitive texts.' }, low: { ar: 'أغلق المحادثة دقيقة وتنفّس ببطء قبل كتابة حرف.', en: 'Step away for 60 seconds and breathe before typing.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y2-05', subscaleId: 'calm_regulation', reverse: true, situationTag: { ar: 'اجترار القلق', en: 'Rumination Loop' }, text: { ar: 'أظل أُعيد التفكير في موقف محرج أو مزعج لساعات دون أن أتمكّن من الخروج منه.', en: 'I replay awkward or upsetting moments for hours without being able to step out.' }, eduComment: { high: { ar: 'قدرة مريحة على طيّ الصفحة والانتقال للحاضر.', en: 'Steady ability to close loops and return to the present.' }, moderate: { ar: 'تحويل التفكير لورقة واحدة يوقف الحلقة أسرع.', en: 'Writing the thought once stops the loop faster.' }, low: { ar: 'حدّد 10 دقائق للمراجعة ثم انتقل لنشاط حركي قصير.', en: 'Set a 10-minute worry limit, then move physically.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y2-06', subscaleId: 'calm_regulation', reverse: false, situationTag: { ar: 'طلب مساحة تهدئة', en: 'Healthy Cool-Down' }, text: { ar: 'أستطيع طلب استراحة قصيرة باحترام عندما أشعر باحتدام النقاش.', en: 'I can respectfully ask for a short pause when a discussion heats up.' }, eduComment: { high: { ar: 'نضج علائقي يحوّل الخلاف لحوار مثمر.', en: 'Relational maturity turns friction into constructive dialogue.' }, moderate: { ar: 'جملة جاهزة مثل «نكمل بعد قليل» تسهّل التنفيذ.', en: 'A ready phrase like “let us resume shortly” helps.' }, low: { ar: 'الانسحاب المؤدب لمدة ربع ساعة يحمي الطرفين.', en: 'A polite 15-minute reset protects both sides.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
    ],
    evaluation: {
      high: { headline: { ar: 'حضور عاطفي متزن وناضج', en: 'Balanced Emotional Presence' }, body: { ar: 'تفهم مشاعرك وتدير التوتر دون اندفاع، ما يرفع جودة قراراتك وعلاقاتك.', en: 'You understand your feelings and calm reactivity well.' } },
      moderate: { headline: { ar: 'تنظيم عاطفي جيد ينضج بالتدريب', en: 'Steady Regulation Growing Daily' }, body: { ar: 'أدواتك الأساسية حاضرة؛ التوقّف القصير في لحظات الذروة سيصنع فرقاً ملحوظاً.', en: 'Core skills are present; short pauses at peak tension help most.' } },
      low: { headline: { ar: 'وقت مناسب لبناء مرساة تهدئة بسيطة', en: 'Good Moment for a Simple Reset Anchor' }, body: { ar: 'لا تقسُ على نفسك؛ ابدأ بتسمية الشعور والزفير البطيء قبل الردود الحساسة.', en: 'Start gently by naming the feeling and slowing your exhale before reacting.' } },
      unanswered: { headline: { ar: 'الفصل 2 بانتظار إجاباتك', en: 'Chapter 2 Pending' }, body: { ar: 'أكمل البنود الستة لقياس وعيك وتنظيمك العاطفي.', en: 'Complete the 6 items to map emotional awareness and regulation.' } },
    },
    openingThought: { ar: 'الشعور معلومة تساعدك، لا أمراً يجبرك على التصرف.', en: 'A feeling is information guiding you, not an order forcing your reaction.' },
    openingLetter: (displayName, sex) => makeYouthGenderLetter({
      female: { ar: 'عزيزتي{name}، يساعدكِ هذا الفصل على قراءة مشاعركِ مبكراً وتهدئة التوتر دون كبت أو انفجار.', en: 'Dear{name}, this chapter helps you notice feelings early and calm tension without suppression or burnout.' },
      male: { ar: 'عزيزي{name}، يساعدكَ هذا الفصل على قراءة مشاعركَ مبكراً وتهدئة التوتر دون كبت أو انفجار.', en: 'Dear{name}, this chapter helps you notice feelings early and calm tension without suppression or burnout.' },
      neutral: { ar: 'مرحباً{name}، يساعد هذا الفصل على قراءة المشاعر مبكراً وتهدئة التوتر دون كبت أو انفجار.', en: 'Hello{name}, this chapter helps notice feelings early and calm tension constructively.' },
    }, displayName, sex),
    guidanceTalk: { ar: 'التنفس البطيء وإرجاء الرد 10 دقائق يختصران كثيراً من الندم اللاحق.', en: 'Slow breathing and a 10-minute reply pause prevent most regret.' },
    companionLetter: (displayName, sex) => makeYouthGenderLetter({
      female: { ar: 'ملاحظة مرافقة{name}: مشاعركِ إشارات صادقة تستحق الإنصات الهادئ.', en: 'Companion note{name}: your feelings are honest signals worth calm attention.' },
      male: { ar: 'ملاحظة مرافقة{name}: مشاعركَ إشارات صادقة تستحق الإنصات الهادئ.', en: 'Companion note{name}: your feelings are honest signals worth calm attention.' },
      neutral: { ar: 'ملاحظة مرافقة{name}: المشاعر إشارات صادقة تستحق الإنصات الهادئ.', en: 'Companion note{name}: feelings are honest signals worth calm attention.' },
    }, displayName, sex),
    gentleDialogue: [
      { speaker: { ar: 'الانفعال السريع', en: 'Spike' }, line: { ar: 'يجب أن أرد الآن فوراً.', en: 'I must reply this exact second.' } },
      { speaker: { ar: 'الوعي الهادئ', en: 'Calm' }, line: { ar: 'خمس دقائق صمت الآن أوضح من اعتذار غداً.', en: 'Five quiet minutes now beat apologizing tomorrow.' } },
    ],
    exercises: [
      {
        id: 'y2-ex-1',
        illustrationKey: 'youth_boundaries_balance',
        title: { ar: 'تمرين تسمية الشعور (60 ثانية)', en: '60-Second Feeling Check' },
        duration: { ar: '1 دقيقة', en: '1 min' },
        goal: { ar: 'خفض حدة التوتر بالتسمية الدقيقة.', en: 'Lower tension through precise labeling.' },
        steps: [{ ar: 'حدد أين تشعر بالتوتر في جسدك.', en: 'Notice where tension sits in your body.' }, { ar: 'سمّه بكلمة دقيقة: قلق / إرهاق / إحباط / خوف.', en: 'Pick one accurate word: worry / fatigue / frustration.' }],
        writePrompt: { ar: 'ما الشعور الدقيق وما الحاجة التي خلفه؟', en: 'What exact feeling showed up and what need lies behind it?' },
      },
      {
        id: 'y2-ex-2',
        illustrationKey: 'youth_resilience_steps',
        title: { ar: 'تأجيل الرسائل المشحونة', en: 'Charged-Message Delay' },
        duration: { ar: '10 دقائق', en: '10 mins' },
        goal: { ar: 'حماية الحوار من الردود المتسرّعة.', en: 'Protect conversations from reactive texts.' },
        steps: [{ ar: 'اكتب مسودة الرد دون إرسالها.', en: 'Draft your reply without sending.' }, { ar: 'عد إليها بعد 10 دقائق وحرّرها بنبرة هادئة.', en: 'Revisit in 10 minutes and edit calmly.' }],
        writePrompt: { ar: 'ما العبارة الأهدأ والأكثر وضوحاً؟', en: 'What is the calmer, clearer phrasing?' },
      },
    ],
    tips: [{ ar: 'الزفير الأطول من الشهيق يهدّئ الجهاز العصبي سريعاً.', en: 'A longer exhale than inhale calms the nervous system fast.' }],
    story: { title: { ar: 'موجة العصر', en: 'The Afternoon Wave' }, body: { ar: 'الشعور القوي يشبه موجة عالية؛ يعلو ثم يهدأ إن لم تُقاتله برد فعل متسرّع.', en: 'Intense feelings act like waves—rising and settling when you avoid fighting them impulsively.' }, moral: { ar: 'الهدوء قرار صغير يتكرر قبل الرد.', en: 'Calm is a small choice repeated before responding.' } },
    motivationalThoughts: [{ ar: 'كل شعور مسمّى يصبح أسهل في إدارته.', en: 'Every named feeling becomes easier to guide.' }],
  },

  // ── Chapter 3: Attachment & Boundaries ────────────────────────────────────
  {
    chapterNumber: 3,
    chapterId: 'attachment',
    schemaKey: 'youth_ch_3',
    badge: { ar: 'الفصل 3 · العلاقات والحدود', en: 'Chapter 3 · Attachment & Boundaries' },
    title: { ar: 'أنماط التعلق والحدود في العلاقات القريبة', en: 'Attachment & Healthy Relationship Boundaries' },
    subtitle: { ar: 'بناء القرب الآمن والثقة المتبادلة في الصداقة والزمالة والشراكة دون استنزاف.', en: 'Building secure closeness and clear boundaries in friendships, work, and partnerships.' },
    heroIllustration: 'youth_boundaries_balance',
    exerciseIllustration: 'youth_digital_safety',
    subscaleOrder: ['healthy_boundaries', 'trust_reciprocity'],
    subscales: {
      healthy_boundaries: { id: 'healthy_boundaries', label: { ar: 'وضوح الحدود الشخصية', en: 'Personal Boundary Clarity' }, description: { ar: 'القدرة على قول لا بلطف دون شعور مفرط بالذنب.', en: 'Saying no respectfully without heavy guilt.' }, highNote: { ar: 'تحمي وقتك وكرامتك بلطف ووضوح.', en: 'You protect your time and dignity clearly and kindly.' }, moderateNote: { ar: 'متوازن إجمالاً؛ تدرّب على عبارات رفض قصيرة وهادئة.', en: 'Balanced overall—practice short, calm refusal phrases.' }, lowNote: { ar: 'إرضاء الجميع يستهلكك؛ الحدود تحمي استمرارية العلاقة لا العكس.', en: 'Over-pleasing drains you; boundaries actually protect bonds.' } },
      trust_reciprocity: { id: 'trust_reciprocity', label: { ar: 'الثقة والتكافؤ في العلاقة', en: 'Trust & Mutual Care' }, description: { ar: 'الاتزان بين طلب الدعم وتقديمه في دوائر موثوقة.', en: 'Balancing giving and receiving support in trusted circles.' }, highNote: { ar: 'تبني علاقات متكافئة تشعر فيها بالأمان والاحترام.', en: 'You foster balanced relationships rooted in respect.' }, moderateNote: { ar: 'مؤشر جيد؛ راقب الدوائر التي تستنزف أكثر مما تمنح.', en: 'Healthy base—notice circles that drain more than they nourish.' }, lowNote: { ar: 'ابدأ بدائرة أمان صغيرة من شخص واحد أو اثنين موثوقين.', en: 'Start with a small trusted circle of one or two steady people.' } },
    },
    questions: [
      { id: 'Y3-01', subscaleId: 'healthy_boundaries', reverse: false, situationTag: { ar: 'الاعتذار بوضوح', en: 'Kind Refusal' }, text: { ar: 'أستطيع الاعتذار عن طلب يفوق طاقتي دون تبرير مبالغ فيه.', en: 'I can decline a request beyond my capacity without over-explaining.' }, eduComment: { high: { ar: 'حدود ناضجة تحفظ احترامك واحترام الآخرين.', en: 'Mature boundaries preserve mutual respect.' }, moderate: { ar: 'جيد؛ جملة واحدة مهذبة تكفي غالباً.', en: 'Good—one polite sentence is usually enough.' }, low: { ar: 'تذكّر: «لا يناسبني الآن» جملة كاملة ومحترمة.', en: 'Remember: “I cannot take this on right now” is complete and polite.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y3-02', subscaleId: 'healthy_boundaries', reverse: true, situationTag: { ar: 'استنزاف الإرضاء', en: 'People-Pleasing Drain' }, text: { ar: 'أوافق على طلبات لا تناسبني كثيراً خوفاً من غضب أو خسارة الطرف الآخر.', en: 'I frequently say yes to things that hurt my peace for fear of upsetting others.' }, eduComment: { high: { ar: 'أصالة صحية تحميك من التنازل المستمر.', en: 'Healthy authenticity protects against chronic over-giving.' }, moderate: { ar: 'انتبه للموافقات السريعة؛ اطلب مهلة للتفكير.', en: 'Watch instant yeses—ask for time before agreeing.' }, low: { ar: 'العلاقة التي تنهار من حدٍ محترم تحتاج مراجعة هادئة.', en: 'A bond shaken by a kind boundary deserves calm review.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y3-03', subscaleId: 'healthy_boundaries', reverse: false, situationTag: { ar: 'التعبير عن الانزعاج', en: 'Voicing Discomfort' }, text: { ar: 'أعبّر عن انزعاجي بهدوء عند تجاوز حدودي بدلاً من كتمانه طويلاً.', en: 'I voice discomfort calmly when a boundary is crossed instead of bottling it up.' }, eduComment: { high: { ar: 'الوضوح المبكر يمنع التراكم والانفجار.', en: 'Early clarity prevents silent resentment.' }, moderate: { ar: 'مستوى جيد؛ استخدم صيغة «شعرتُ بـ… عندما…».', en: 'Solid—use “I felt… when…” phrasing.' }, low: { ar: 'الكتمان الطويل يضر العلاقة أكثر من المصارحة اللطيفة.', en: 'Long silence hurts bonds more than gentle honesty.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y3-04', subscaleId: 'trust_reciprocity', reverse: false, situationTag: { ar: 'الأخذ والعطاء', en: 'Reciprocity' }, text: { ar: 'أشعر بأن علاقتي بأقرب أصدقائي متوازنة بين العطاء والاستماع والدعم.', en: 'My closest friendships feel balanced in giving, listening, and support.' }, eduComment: { high: { ar: 'تكافؤ صحي يمنحك أماناً نفسياً ملموساً.', en: 'Balanced reciprocity fosters deep safety.' }, moderate: { ar: 'توازن مقبول؛ راجع من تستثمر فيهم وقتك.', en: 'Decent balance—notice where your energy thrives.' }, low: { ar: 'ابحث تدريجياً عن مساحات يقدّر فيها حضورك بالمثل.', en: 'Gradually invest in spaces that show mutual care.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y3-05', subscaleId: 'trust_reciprocity', reverse: true, situationTag: { ar: 'قلق الهجر أو التوتر', en: 'Attachment Anxiety' }, text: { ar: 'أتوتر سريعاً إن تأخر شخص قريب في الرد، وأفترض أنني فعلت شيئاً خاطئاً.', en: 'I grow anxious quickly when someone close replies late, assuming I did something wrong.' }, eduComment: { high: { ar: 'ثقة هادئة تقلل سوء الفهم والتوتر.', en: 'Calm trust reduces needless worry and friction.' }, moderate: { ar: 'فصل انشغال الآخرين عن قيمتك يهدّئ البال.', en: 'Separating others’ busyness from your worth brings peace.' }, low: { ar: 'اختبر التفسير الأقل قلقاً أولاً: ربما الطرف الآخر مشغول فقط.', en: 'Try the calmer explanation first: they may simply be busy.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y3-06', subscaleId: 'trust_reciprocity', reverse: false, situationTag: { ar: 'طلب المساندة', en: 'Asking for Support' }, text: { ar: 'أستطيع طلب النصيحة أو الدعم من شخص أثق به دون شعور بالخجل المفرط.', en: 'I can ask a trusted person for advice or support without heavy shame.' }, eduComment: { high: { ar: 'قدرة ناضجة على الاستناد الآمن عند الحاجة.', en: 'Mature comfort leaning on safe support when needed.' }, moderate: { ar: 'ممارسة جيدة؛ المشاركة تخفّف ثقل التفكير الفردي.', en: 'Good step—sharing lightens solo overthinking.' }, low: { ar: 'الاعتماد الكلي على النفس وحده يرهقك؛ ابدأ بطلب صغير.', en: 'Total self-reliance exhausts you; start with one small ask.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
    ],
    evaluation: {
      high: { headline: { ar: 'روابط آمنة وحدود واضحة', en: 'Safe Bonds & Clear Boundaries' }, body: { ar: 'تحافظ على قربك الإنساني مع احترام طاقتك وخصوصيتك.', en: 'You hold warm closeness while honoring your energy and privacy.' } },
      moderate: { headline: { ar: 'وعي علائقي متوازن', en: 'Balanced Relational Awareness' }, body: { ar: 'أساسك جيد؛ التمسّك بجمل حدود قصيرة يحسّن جودة دوائرك.', en: 'Solid foundation—short boundary scripts deepen your peace.' } },
      low: { headline: { ar: 'مساحة لإعادة ترتيب الحدود بهدوء', en: 'Space to Reset Boundaries Gently' }, body: { ar: 'ابدأ بخطوة صغيرة لحماية وقتك واختيار دوائر أكثر تكافؤاً.', en: 'Begin with one small step protecting time and choosing mutual circles.' } },
      unanswered: { headline: { ar: 'الفصل 3 بانتظار إجاباتك', en: 'Chapter 3 Pending' }, body: { ar: 'أجب عن الأسئلة الستة لتقييم حدودك وأنماط ثقتك.', en: 'Answer the 6 items to review boundaries and trust.' } },
    },
    openingThought: { ar: 'الحدود ليست جدراناً تمنع القرب؛ هي أبواب تحفظ احترامه.', en: 'Boundaries are not walls blocking closeness—they are doors protecting respect.' },
    openingLetter: (displayName, sex) => makeYouthGenderLetter({
      female: { ar: 'عزيزتي{name}، يرسم هذا الفصل خريطة قربكِ وحدودكِ في الصداقة والزمالة لتبقي متصلةً دون استنزاف.', en: 'Dear{name}, this chapter maps closeness and boundaries so you stay connected without draining yourself.' },
      male: { ar: 'عزيزي{name}، يرسم هذا الفصل خريطة قربكَ وحدودكَ في الصداقة والزمالة لتبقى متصلاً دون استنزاف.', en: 'Dear{name}, this chapter maps closeness and boundaries so you stay connected without draining yourself.' },
      neutral: { ar: 'مرحباً{name}، يرسم هذا الفصل خريطة القرب والحدود للبقاء على تواصل متوازن دون استنزاف.', en: 'Hello{name}, this chapter maps closeness and boundaries for balanced connection.' },
    }, displayName, sex),
    guidanceTalk: { ar: 'إن كان الاعتذار اللطيف يغضب شخصاً باستمرار، فالمشكلة غالباً في التوقّع غير المتوازن لا فيك.', en: 'If a polite no repeatedly sparks anger, the imbalance lies in the expectation—not in you.' },
    companionLetter: (displayName, sex) => makeYouthGenderLetter({
      female: { ar: 'مرافقة{name}: تذكّري أن حقّكِ في وقتكِ وراحتكِ جزء من العلاقة الصحية.', en: 'Note{name}: your right to time and peace belongs inside every healthy bond.' },
      male: { ar: 'مرافقة{name}: تذكّر أن حقّكَ في وقتكَ وراحتكَ جزء من العلاقة الصحية.', en: 'Note{name}: your right to time and peace belongs inside every healthy bond.' },
      neutral: { ar: 'مرافقة{name}: الحق في الوقت والراحة جزء من كل علاقة صحية.', en: 'Note{name}: the right to time and peace belongs inside every healthy bond.' },
    }, displayName, sex),
    gentleDialogue: [
      { speaker: { ar: 'الخوف من اللوم', en: 'Guilt' }, line: { ar: 'إذا رفضت سيبتعدون عني.', en: 'If I say no, I will lose them.' } },
      { speaker: { ar: 'الاحترام المتبادل', en: 'Respect' }, line: { ar: 'من يحترمك سيقدّر صدقك وحدودك.', en: 'Anyone who respects you will honor your honest limits.' } },
    ],
    exercises: [
      { id: 'y3-ex-1', illustrationKey: 'youth_boundaries_balance', title: { ar: 'جملة الحدّ الهادئة', en: 'Calm Boundary Script' }, duration: { ar: '5 دقائق', en: '5 mins' }, goal: { ar: 'التدرّب على الرفض المهذّب المختصر.', en: 'Practice brief, polite refusals.' }, steps: [{ ar: 'اكتب موقفاً يستنزف طاقتك.', en: 'Name one draining request.' }, { ar: 'صغ جملة اعتذار واحدة بلا تبرير طويل.', en: 'Draft one polite sentence with no long excuse.' }], writePrompt: { ar: 'ما الجملة التي سأستخدمها هذا الأسبوع؟', en: 'Which phrase will I use this week?' } },
      { id: 'y3-ex-2', illustrationKey: 'youth_digital_safety', title: { ar: 'دائرة الثقة', en: 'Circle of Trust Map' }, duration: { ar: '6 دقائق', en: '6 mins' }, goal: { ar: 'تمييز العلاقات الداعمة عن المرهقة.', en: 'Distinguish nourishing bonds from draining ones.' }, steps: [{ ar: 'اذكر اسمين تشعر معهما بالأمان.', en: 'List two people who bring calm safety.' }, { ar: 'خطّط لتواصل حقيقي مع أحدهما قريباً.', en: 'Plan one honest check-in soon.' }], writePrompt: { ar: 'كيف أرعى دوائري الآمنة؟', en: 'How can I nurture my safe circle?' } },
    ],
    tips: [{ ar: 'اطلب «مهلة للتفكير حتى الغد» قبل الموافقة على الالتزامات الكبيرة.', en: 'Ask for “until tomorrow to decide” before big commitments.' }],
    story: { title: { ar: 'الحديقة والسياج اللطيف', en: 'The Garden and the Low Fence' }, body: { ar: 'السياج القصير لا يحجب الشمس أو النسيم، لكنه يمنع الفوضى ويحفظ جمال الحديقة.', en: 'A low fence blocks neither sunlight nor breeze—it simply keeps the garden peaceful.' }, moral: { ar: 'الوضوح يصنع الأمان للطرفين.', en: 'Clarity builds safety for both sides.' } },
    motivationalThoughts: [{ ar: 'الصدق اللطيف يدوم أطول من المجاملة المرهقة.', en: 'Gentle honesty lasts longer than exhausting pleasing.' }],
  },

  // ── Chapter 4: Coping, Resilience & Burnout Prevention ────────────────────
  {
    chapterNumber: 4,
    chapterId: 'coping',
    schemaKey: 'youth_ch_4',
    badge: { ar: 'الفصل 4 · المواجهة والمرونة', en: 'Chapter 4 · Coping & Resilience' },
    title: { ar: 'المواجهة، المرونة، والوقاية من الاحتراق المبكر', en: 'Coping, Resilience & Burnout Prevention' },
    subtitle: { ar: 'أدوات عملية للنهوض بعد التعثّر وحماية الطاقة من الإجهاد المتراكم.', en: 'Practical tools to bounce back from setbacks and prevent early burnout.' },
    heroIllustration: 'youth_resilience_steps',
    exerciseIllustration: 'youth_resilience_steps',
    subscaleOrder: ['active_coping', 'burnout_prevention'],
    subscales: {
      active_coping: { id: 'active_coping', label: { ar: 'المواجهة العملية والمرونة', en: 'Active Coping & Bounce-Back' }, description: { ar: 'تحويل المشكلة إلى خطوات ممكنة بدلاً من التجمّد أو الهروب.', en: 'Breaking stressors into doable steps rather than freezing.' }, highNote: { ar: 'مرونة عملية واضحة تساعدك على التعافي سريعاً.', en: 'Strong resilience helps you recover steadier and faster.' }, moderateNote: { ar: 'تقدّم متوازن؛ تقسيم المشكلة لنصفين يخفف وطأتها.', en: 'Balanced—splitting a challenge into two lowers its weight.' }, lowNote: { ar: 'لا تحمل المشكلة كاملة دفعة واحدة؛ اختر جزءاً واحداً قابلاً للفعل.', en: 'Never carry everything at once—pick one actionable slice.' } },
      burnout_prevention: { id: 'burnout_prevention', label: { ar: 'الوقاية من الاحتراق وحفظ الطاقة', en: 'Burnout Prevention & Rest' }, description: { ar: 'إدراج الراحة والنوم والحدود الزمنية كجزء من الإنتاجية.', en: 'Treating rest, sleep, and pacing as real productivity tools.' }, highNote: { ar: 'وعي ممتاز يحمي شغفك واستمراريتك على المدى الطويل.', en: 'Great pacing protects passion and long-term stamina.' }, moderateNote: { ar: 'متزن نسبياً؛ خصّص ساعة فصل يومية بلا مهام.', en: 'Fairly balanced—protect one task-free hour daily.' }, lowNote: { ar: 'الإرهاق المستمر ليس علامة تفوق؛ الراحة صيانة لازمة لطاقتك.', en: 'Chronic exhaustion is not excellence—rest is essential maintenance.' } },
    },
    questions: [
      { id: 'Y4-01', subscaleId: 'active_coping', reverse: false, situationTag: { ar: 'تفكيك المشكلات', en: 'Problem Solving' }, text: { ar: 'عندما أواجه عقبة مفاجئة، أبحث عن خطوة عملية واحدة بدلاً من الاستسلام للقلق.', en: 'When a sudden obstacle appears, I look for one practical step instead of freezing.' }, eduComment: { high: { ar: 'عقلية حلول هادئة تمنحك سيطرة واقعية.', en: 'Calm problem-solving restores real agency.' }, moderate: { ar: 'جيد؛ دوّن الخيارات الثلاثة المتاحة أمامك.', en: 'Solid—list three doable options.' }, low: { ar: 'خفّض سقف الخطوة الأولى حتى تصبح سهلة التنفيذ اليوم.', en: 'Shrink the first step until it feels easy today.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y4-02', subscaleId: 'active_coping', reverse: true, situationTag: { ar: 'تعميم الفشل', en: 'Catastrophizing' }, text: { ar: 'عندما أتعثر في تجربة أو مقابلة، أقتنع بأنني سأفشل في كل المحاولات القادمة.', en: 'After one setback or rejected application, I assume future attempts will fail too.' }, eduComment: { high: { ar: 'قدرة ناضجة على فصل الحدث المؤقت عن قدراتك.', en: 'Mature separation of one event from your full capability.' }, moderate: { ar: 'انتبه للتعميمات الحادة؛ النتيجة واحدة وليست النهاية.', en: 'Watch blanket claims—one outcome is not the whole story.' }, low: { ar: 'استبدل «فشلتُ دائماً» بعبارة «هذه التجربة علّمتني تعديلاً واحداً».', en: 'Replace “I always fail” with “this taught me one tweak.”' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y4-03', subscaleId: 'active_coping', reverse: false, situationTag: { ar: 'التعافي بعد التعثّر', en: 'Bouncing Back' }, text: { ar: 'أستطيع استعادة توازني والعودة لمحاولاتي بعد أيام قليلة من أي خيبة أمل.', en: 'I regain my footing and re-engage within days after a disappointment.' }, eduComment: { high: { ar: 'صلابة مرنة تحفظ استمراريتك.', en: 'Flexible grit sustains momentum.' }, moderate: { ar: 'إيقاع متزن للتعافي.', en: 'Steady recovery pace.' }, low: { ar: 'امنح نفسك يوم راحة محدداً ثم عد بخطوة صغيرة.', en: 'Take one defined rest day, then return small.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y4-04', subscaleId: 'burnout_prevention', reverse: false, situationTag: { ar: 'النوم والاستشفاء', en: 'Sleep & Recovery' }, text: { ar: 'أحافظ على وقت راحة ونوم معقول حتى في أسابيع الامتحانات أو ضغط العمل.', en: 'I protect reasonable rest and sleep even during heavy study or work weeks.' }, eduComment: { high: { ar: 'استثمار ذكي يضاعف التركيز والمزاج الجيد.', en: 'Smart investment sharpening focus and mood.' }, moderate: { ar: 'تحسين 30 دقيقة من النوم يصنع فرقاً كبيراً.', en: 'Adding 30 minutes of sleep helps noticeably.' }, low: { ar: 'السهر المتواصل يرفع التوتر ويقلل دقة القرارات.', en: 'Sleep debt spikes stress and blurs decisions.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y4-05', subscaleId: 'burnout_prevention', reverse: true, situationTag: { ar: 'ذنب الراحة', en: 'Rest Guilt' }, text: { ar: 'أشعر بالذنب الشديد حين أتوقّف عن الإنتاج أو الإنجاز لساعة واحدة.', en: 'I feel deeply guilty whenever I stop producing for even one hour.' }, eduComment: { high: { ar: 'تقدير صحي للراحة كجزء من العافية.', en: 'Healthy respect for rest as part of wellbeing.' }, moderate: { ar: 'تذكّر أن العقل المرهق يحتاج توقفاً ليعيد الشحن.', en: 'Tired minds need pauses to recharge.' }, low: { ar: 'الإنتاجية المستدامة تتطلب استراحات مجدولة بلا ذنب.', en: 'Sustainable output requires guilt-free scheduled breaks.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
      { id: 'Y4-06', subscaleId: 'burnout_prevention', reverse: false, situationTag: { ar: 'مؤشرات الإنهاك', en: 'Spotting Burnout Early' }, text: { ar: 'أنتبه مبكراً لعلامات الإنهاك وأعدّل جدولي قبل أن أفقد شغفي تماماً.', en: 'I spot exhaustion early and adjust my pace before losing motivation.' }, eduComment: { high: { ar: 'ذكاء وقائي يحفظ طاقتك للسنوات القادمة.', en: 'Preventive wisdom safeguarding long-term energy.' }, moderate: { ar: 'فحص أسبوعي قصير يكفي لرصد الإجهاد مبكراً.', en: 'A brief weekly check catches strain early.' }, low: { ar: 'اربط التوقف بأول علامة إرهاق لا عند الانهيار.', en: 'Pause at early fatigue, not collapse.' }, skipped: { ar: 'تم التخطي.', en: 'Skipped.' } } },
    ],
    evaluation: {
      high: { headline: { ar: 'مرونة متينة وطاقة محمية', en: 'Strong Resilience & Protected Energy' }, body: { ar: 'توازن جيد بين مواجهة التحدي وصيانة طاقتك بوعي.', en: 'Solid balance between meeting challenges and protecting stamina.' } },
      moderate: { headline: { ar: 'تكيّف جيد يستفيد من جدولة الراحة', en: 'Steady Coping Enhanced by Rest' }, body: { ar: 'خطواتك متزنة؛ تخصيص استراحة يومية قصيرة يحميك من التراكم.', en: 'Good pace; one short daily rest block prevents overload.' } },
      low: { headline: { ar: 'إشارة لطيفة لتخفيف العبء وإعادة الشحن', en: 'Gentle Cue to Lighten Load & Recharge' }, body: { ar: 'قسّم مهامك واحذف غير الضروري هذا الأسبوع، وأعطِ النوم أولوية.', en: 'Trim non-essentials this week and restore sleep first.' } },
      unanswered: { headline: { ar: 'الفصل 4 بانتظار إجاباتك', en: 'Chapter 4 Pending' }, body: { ar: 'أكمل الأسئلة الستة لتقييم مرونتك ومؤشرات الاحتراق.', en: 'Complete the 6 items to review resilience and burnout prevention.' } },
    },
    openingThought: { ar: 'الراحة ليست مكافأة بعد الإنهاك؛ هي وقود الطريق الطويل.', en: 'Rest is not a prize after collapse—it is fuel for the long road.' },
    openingLetter: (displayName, sex) => makeYouthGenderLetter({
      female: { ar: 'عزيزتي{name}، يساعدكِ هذا الفصل على مواجهة الضغوط بعقلية عملية تحمي شغفكِ من الاحتراق المبكر.', en: 'Dear{name}, this chapter builds practical resilience protecting your energy from early burnout.' },
      male: { ar: 'عزيزي{name}، يساعدكَ هذا الفصل على مواجهة الضغوط بعقلية عملية تحمي شغفكَ من الاحتراق المبكر.', en: 'Dear{name}, this chapter builds practical resilience protecting your energy from early burnout.' },
      neutral: { ar: 'مرحباً{name}، يساعد هذا الفصل على بناء مرونة عملية تحمي الطاقة من الاحتراق المبكر.', en: 'Hello{name}, this chapter builds practical resilience against early burnout.' },
    }, displayName, sex),
    guidanceTalk: { ar: 'عند التعثّر، اسأل: ما التعديل العملي الواحد للمرة القادمة؟', en: 'After a setback, ask: what is the one practical tweak for next time?' },
    companionLetter: (displayName, sex) => makeYouthGenderLetter({
      female: { ar: 'مرافقة{name}: التوقّف القصير يحافظ على قوّتكِ ولا يعطّلكِ.', en: 'Note{name}: brief pauses preserve your strength rather than slowing you down.' },
      male: { ar: 'مرافقة{name}: التوقّف القصير يحافظ على قوّتكَ ولا يعطّلكَ.', en: 'Note{name}: brief pauses preserve your strength rather than slowing you down.' },
      neutral: { ar: 'مرافقة{name}: التوقّف القصير يحفظ الطاقة ولا يعطّل التقدّم.', en: 'Note{name}: brief pauses preserve stamina rather than blocking progress.' },
    }, displayName, sex),
    gentleDialogue: [
      { speaker: { ar: 'الضغط المتواصل', en: 'Overdrive' }, line: { ar: 'لا وقت للراحة حتى ينتهي كل شيء.', en: 'No rest until everything is done.' } },
      { speaker: { ar: 'الإيقاع الصحي', en: 'Pacing' }, line: { ar: 'عقل مستريح ينجز بساعتين ما يعجز عنه المنهك بيوم.', en: 'A rested mind completes in two hours what fatigue drags out all day.' } },
    ],
    exercises: [
      { id: 'y4-ex-1', illustrationKey: 'youth_resilience_steps', title: { ar: 'تفكيك عقبة اليوم', en: 'Single-Step Reset' }, duration: { ar: '5 دقائق', en: '5 mins' }, goal: { ar: 'تحويل القلق لخطة مصغّرة.', en: 'Convert overwhelm into one small action.' }, steps: [{ ar: 'اكتب العقبة في سطر واحد.', en: 'Write the hurdle in one line.' }, { ar: 'اكتب خطوة واحدة فقط يمكن فعلها خلال 20 دقيقة.', en: 'Write one step doable within 20 minutes.' }], writePrompt: { ar: 'ما الخطوة الصغيرة التي تخفّف الضغط الآن؟', en: 'What small step eases the weight right now?' } },
      { id: 'y4-ex-2', illustrationKey: 'youth_boundaries_balance', title: { ar: 'مؤقت الشحن اليومي', en: 'Daily Recharge Block' }, duration: { ar: '30 دقيقة يومياً', en: '30 mins daily' }, goal: { ar: 'تخفيف خطر الاحتراق المبكر.', en: 'Lower early burnout risk.' }, steps: [{ ar: 'ثبّت 30 دقيقة بعيداً عن الشاشات والمهام.', en: 'Protect 30 screen-free, task-free minutes.' }, { ar: 'امشِ أو استرح دون تقييم أدائك.', en: 'Walk or rest without grading your productivity.' }], writePrompt: { ar: 'ما النشاط البسيط الذي يعيد شحني فعلاً؟', en: 'Which simple activity genuinely recharges me?' } },
    ],
    tips: [{ ar: 'اجعل استراحة نهاية الأسبوع مرساة حقيقية لخفض التوتر التراكمي.', en: 'Keep one weekly recovery anchor to clear accumulated tension.' }],
    story: { title: { ar: 'الوتر المشدود', en: 'The Over-Tight String' }, body: { ar: 'الوتر إن شددته فوق طاقته ينقطع قبل أن يعزف؛ والاتزان هو سر الصوت الجميل.', en: 'A string pulled past its limit snaps before playing—balance creates the music.' }, moral: { ar: 'حفظ الطاقة جزء من الذكاء لا من الضعف.', en: 'Protecting energy is wisdom, not weakness.' } },
    motivationalThoughts: [{ ar: 'التعثّر محطة تعلّم عابرة وليس عنواناً نهائياً.', en: 'A setback is a brief lesson, never a final verdict.' }],
  },
];
