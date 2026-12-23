import type { BilingualText, ChapterDefinition, ExtendedAxisId } from '../types/platform';

export interface ExtendedAxisMeta {
  id: ExtendedAxisId;
  code: ExtendedAxisId;
  label: BilingualText;
  weight: number;
  frameworkRef: BilingualText;
  sevenDayExercise: {
    title: BilingualText;
    steps: BilingualText[];
  };
  anatomyTemplate: {
    mechanismTitle: BilingualText;
    trigger: BilingualText;
    response: BilingualText;
    cost: BilingualText;
    roots: BilingualText;
  };
}

export const EXTENDED_AXES_META: Record<ExtendedAxisId, ExtendedAxisMeta> = {
  EC: {
    id: 'EC',
    code: 'EC',
    label: {
      ar: 'البيئة الأسرية والتنبؤية',
      en: 'Early Climate & Predictability',
    },
    weight: 1.1,
    frameworkRef: {
      ar: 'مستلهم من أبحاث مناخ الأسرة والتنبؤية البيئية (بنود أصلية غير منسوخة)',
      en: 'Inspired by family climate and environmental predictability research (original items)',
    },
    sevenDayExercise: {
      title: {
        ar: 'تمرين «خريطة الأمان اليومية» (7 أيام)',
        en: '7-Day “Daily Safety Anchor” Exercise',
      },
      steps: [
        {
          ar: 'الأيام 1–2: لاحظ مرتين يومياً متى تشعر بالحاجة لـ«قراءة الجو» قبل أن تتكلم أو تطلب.',
          en: 'Days 1–2: Notice twice daily when you scan the emotional room before speaking or asking.',
        },
        {
          ar: 'الأيام 3–5: اسأل نفسك بلطف: هل الخطر حالي أم استرجاع لمناخ قديم؟ واكتب جملة واحدة تثبّت الحاضر.',
          en: 'Days 3–5: Ask gently: is this a current threat or an older climate echo? Write one grounding sentence.',
        },
        {
          ar: 'الأيام 6–7: اطلب حاجة بسيطة واحدة مباشرةً دون تمهيد طويل ولاحظ النتيجة الواقعية.',
          en: 'Days 6–7: Make one small direct request without over-explaining and note the real outcome.',
        },
      ],
    },
    anatomyTemplate: {
      mechanismTitle: {
        ar: 'الاستنفار الاستباقي وقراءة الأجواء',
        en: 'Anticipatory Scanning & Vigilance',
      },
      trigger: {
        ar: 'تغيّر مفاجئ في نبرة صوت قريب أو صمت غير متوقّع أو خلاف خفيف.',
        en: 'A sudden shift in someone’s tone, unexpected silence, or minor tension.',
      },
      response: {
        ar: 'تحفّز داخلي سريع، ومحاولة قراءة نوايا الآخرين وتعديل السلوك مسبقاً لتجنّب التوتر.',
        en: 'Rapid internal alert, reading others’ moods preemptively, and adapting behavior to keep peace.',
      },
      cost: {
        ar: 'إرهاق عصبي مزمن وصعوبة الاسترخاء حتى في البيئات المستقرة حالياً.',
        en: 'Chronic mental fatigue and difficulty resting even in genuinely safe environments.',
      },
      roots: {
        ar: 'تشير المعطيات إلى احتمال أن البيئة المبكرة علّمتك أن الاستباق هو وسيلة الأمان الأولى. غالباً ما يرتبط هذا النمط بقدرة عالية على الملاحظة تتحوّل تحت الضغط إلى استنفارٍ دائم.',
        en: 'Patterns suggest early surroundings may have rewarded anticipation as a primary safety tool—building sharp awareness that turns exhausting under stress.',
      },
    },
  },
  EM: {
    id: 'EM',
    code: 'EM',
    label: {
      ar: 'الإهمال العاطفي والمرآة',
      en: 'Emotional Mirroring & Neglect',
    },
    weight: 1.2,
    frameworkRef: {
      ar: 'مستلهم من أبحاث الانعكاس العاطفي والذكاء الوجداني (بنود أصلية غير منسوخة)',
      en: 'Inspired by emotional attunement and mirroring research (original items)',
    },
    sevenDayExercise: {
      title: {
        ar: 'تمرين «تسمية الشعور الدقيق» (7 أيام)',
        en: '7-Day “Exact Emotion Naming” Exercise',
      },
      steps: [
        {
          ar: 'الأيام 1–3: عند الشعور بالضيق، توقّف 30 ثانية واختر اسماً أدق من «متضايق» (خيبة، خوف، إرهاق، حاجة للتقدير).',
          en: 'Days 1–3: When uneasy, pause 30 seconds and pick a clearer word than “upset” (disappointment, fear, fatigue).',
        },
        {
          ar: 'الأيام 4–5: اكتب حاجةً واحدة خلف هذا الشعور دون تبريرها أو تصغيرها.',
          en: 'Days 4–5: Write one need beneath the feeling without minimizing or apologizing for it.',
        },
        {
          ar: 'الأيام 6–7: شارك شعوراً بسيطاً واحداً مع شخص موثوق بعبارة «أشعر بـ… وأحتاج الآن إلى…».',
          en: 'Days 6–7: Share one simple feeling with someone trusted using “I feel… and right now I need…”.',
        },
      ],
    },
    anatomyTemplate: {
      mechanismTitle: {
        ar: 'إخفاء الاحتياج والانطفاء العاطفي',
        en: 'Need Suppression & Self-Silencing',
      },
      trigger: {
        ar: 'لحظة حزن أو خيبة أو حاجة حقيقية للاهتمام والمساندة.',
        en: 'A moment of sadness, disappointment, or genuine need for emotional care.',
      },
      response: {
        ar: 'إخفاء الشعور تلقائياً والاكتفاء الذاتي أو التظاهر بأن كل شيء على ما يرام حتى لا تُثقل على أحد.',
        en: 'Automatically concealing feelings and acting fine to avoid seeming like a burden.',
      },
      cost: {
        ar: 'تراكم داخلي صامت وشعور بالوحدة حتى أثناء الوجود بين الآخرين.',
        en: 'Quiet emotional backlog and feeling alone even while surrounded by others.',
      },
      roots: {
        ar: 'تشير المعطيات إلى احتمال أن الاحتياجات العاطفية المبكرة لم تجد دوماً مساحة انعكاس هادئة. وبمرور الوقت تحوّل الكتمان إلى استراتيجية لحفظ العلاقة لكنه يرفع كلفة العزلة لاحقاً.',
        en: 'Data suggests earlier emotional needs may not have consistently found calm mirroring, turning quiet self-containment into a protective habit that now feels isolating.',
      },
    },
  },
  PR: {
    id: 'PR',
    code: 'PR',
    label: {
      ar: 'انعكاس الأدوار والطفولة المبكرة',
      en: 'Early Role Reversal (Parentification)',
    },
    weight: 1.0,
    frameworkRef: {
      ar: 'مستلهم من أبحاث الأنظمة الأسرية وانعكاس الأدوار (بنود أصلية غير منسوخة)',
      en: 'Inspired by family systems and role-reversal research (original items)',
    },
    sevenDayExercise: {
      title: {
        ar: 'تمرين «إرجاع المسؤولية لمالكها» (7 أيام)',
        en: '7-Day “Returning Responsibility” Exercise',
      },
      steps: [
        {
          ar: 'الأيام 1–2: رصد موقف واحد يومياً تحاول فيه حلّ أزمة لا تقع ضمن مسؤوليتك المباشرة.',
          en: 'Days 1–2: Spot one daily situation where you step in to fix someone else’s responsibility.',
        },
        {
          ar: 'الأيام 3–5: أجّل التدخّل 20 دقيقة واسأل: هل أستطيع تقديم دعم هادئ دون أن أحمل العبء كله؟',
          en: 'Days 3–5: Delay stepping in for 20 minutes and ask if you can support without carrying it all.',
        },
        {
          ar: 'الأيام 6–7: اطلب مساعدة صغيرة حقيقية أو فوّض مهمة واحدة وراقب شعورك تجاه الذنب دون الاستسلام له.',
          en: 'Days 6–7: Delegate one task or ask for small help, observing guilt without obeying it.',
        },
      ],
    },
    anatomyTemplate: {
      mechanismTitle: {
        ar: 'الإنقاذ المبكر وربط القيمة بالنفع',
        en: 'Over-Functioning & Caretaker Guilt',
      },
      trigger: {
        ar: 'توتر في محيطك أو احتياج شخص قريب لحلّ أزمته.',
        en: 'Tension around you or someone close needing rescue or mediation.',
      },
      response: {
        ar: 'القفز السريع لإدارة الموقف وإهمال راحتك الشخصية مع شعور بالذنب إن وضعت أولويتك أولاً.',
        en: 'Rushing in to stabilize the crisis while neglecting your own limits and feeling guilty if you rest.',
      },
      cost: {
        ar: 'احتراق تدريجي وعلاقات غير متوازنة تعطي فيها أكثر مما تتلقّى.',
        en: 'Gradual burnout and one-sided relationships where giving outweighs receiving.',
      },
      roots: {
        ar: 'تشير المعطيات إلى احتمال أن النضج المبكر والقيام بدور الوسيط كانا مصدر تقدير واستقرار في الأسرة. واليوم يبرز التحدي في الفصل بين قيمتك الإنسانية ومدى خدمتك الدائمة للآخرين.',
        en: 'Patterns suggest stepping into an adult role early may have felt necessary for family stability—making it harder now to separate self-worth from constant usefulness.',
      },
    },
  },
  TS: {
    id: 'TS',
    code: 'TS',
    label: {
      ar: 'مؤشرات التعرّض للضغط والصدمة',
      en: 'Retrospective Stress Screening',
    },
    weight: 1.3,
    frameworkRef: {
      ar: 'فرز استكشافي آمن مستلهم من الإطار الواعي بالصدمة وتنظيم الجهاز العصبي (بنود أصلية)',
      en: 'Safe exploratory screening informed by trauma-informed regulation frameworks (original items)',
    },
    sevenDayExercise: {
      title: {
        ar: 'تمرين «التأريض 5-4-3-2-1» اللطيف (7 أيام)',
        en: '7-Day Gentle “5-4-3-2-1 Grounding” Practice',
      },
      steps: [
        {
          ar: 'يومياً لمدة 3 دقائق: سمِّ 5 أشياء تراها، 4 تلمسها، 3 تسمعها، 2 تشمّهما، و1 تشعر بطعمه أو بنفسك.',
          en: 'Daily for 3 minutes: name 5 things seen, 4 touched, 3 heard, 2 smelled, and 1 steady breath.',
        },
        {
          ar: 'عند الشعور بانقباض جسدي أو شرود: ضع قدميك ثابتتين على الأرض وأبطئ الزفير أطول من الشهيق.',
          en: 'During tension or fog: plant both feet firmly and lengthen your exhale past your inhale.',
        },
        {
          ar: 'إن تكررت الأعراض بشدة: تواصل مع مختص نفسي مرخّص يرافقك بأمان وتدرّج.',
          en: 'If intense signs persist, connect with a licensed professional for safe pacing.',
        },
      ],
    },
    anatomyTemplate: {
      mechanismTitle: {
        ar: 'حماية الجهاز العصبي عبر الحدّة أو الفصل',
        en: 'Nervous System Guarding & Overwhelm',
      },
      trigger: {
        ar: 'موقف عادي يحمل تفصيلاً يذكّر بخبرة قديمة، أو تصاعد مفاجئ في التوتر.',
        en: 'An everyday cue echoing an older threat, or sudden interpersonal intensity.',
      },
      response: {
        ar: 'انقباض جسدي مفاجئ، استجابة أشد من حجم الحدث، أو ميل مؤقت للشرود الذهني والانسحاب.',
        en: 'Sudden bodily tension, a reaction larger than the current event, or brief mental distancing.',
      },
      cost: {
        ar: 'استنزاف طويل لاستعادة الاتزان وصعوبة البقاء حاضراً وقت الصدامات اليومية.',
        en: 'Long recovery times after conflict and difficulty staying present during stress.',
      },
      roots: {
        ar: 'تشير المعطيات إلى أن جهازك العصبي تعلّم حماية نفسه بسرعة حين كان الشعور بالعجز مرتفعاً. هذا الفرز استكشافي فقط، ولا يحكم على ماضيك ولا يغني عن مرافقة مختص مرخّص عند الحاجة.',
        en: 'Indicators suggest your nervous system learned rapid protective responses during helplessness. This screening is purely exploratory and never replaces licensed support.',
      },
    },
  },
  AB: {
    id: 'AB',
    code: 'AB',
    label: {
      ar: 'التعلّق والحدود في الرشد',
      en: 'Adult Attachment & Boundaries',
    },
    weight: 1.15,
    frameworkRef: {
      ar: 'مستلهم من أبحاث التعلّق والحدود الشخصية (بنود أصلية غير منسوخة عن ECR-R)',
      en: 'Inspired by adult attachment and boundary research (original items, not ECR-R)',
    },
    sevenDayExercise: {
      title: {
        ar: 'تمرين «جملة لا الهادئة» (7 أيام)',
        en: '7-Day “Calm Boundary” Exercise',
      },
      steps: [
        {
          ar: 'الأيام 1–2: لاحظ المرات التي توافق فيها على طلب لا يناسبك خوفاً من الخذلان أو الخلاف.',
          en: 'Days 1–2: Notice when you say yes to uncomfortable requests to avoid conflict or rejection.',
        },
        {
          ar: 'الأيام 3–5: استخدم عبارة قصيرة ومهذّبة دون تبرير مطوّل: «لا يناسبني اليوم، وأشكرك لتفهّمك».',
          en: 'Days 3–5: Practice one short polite refusal without lengthy apology: “Today doesn’t work for me, thanks for understanding.”',
        },
        {
          ar: 'الأيام 6–7: انتظر قبل تفسير تأخّر الردّ واختبر تفسيراً واقعياً محايداً بدلاً من الرفض الفوري.',
          en: 'Days 6–7: Pause before reading delayed replies as rejection; test one neutral alternative.',
        },
      ],
    },
    anatomyTemplate: {
      mechanismTitle: {
        ar: 'التأرجح بين خشية الفقد وحماية المسافة',
        en: 'Closeness–Distance Tension & Boundary Strain',
      },
      trigger: {
        ar: 'فتور أو تأخّر رد، أو اقتراب عاطفي عميق يرفع إحساس الانكشاف.',
        en: 'A delayed message, perceived distance, or rapid emotional closeness.',
      },
      response: {
        ar: 'تأرجح بين التصعيد وطلب التطمين أو الانسحاب البارد، مع صعوبة قول «لا» بوضوح.',
        en: 'Swinging between pursuing reassurance and pulling away, with difficulty setting firm “no”s.',
      },
      cost: {
        ar: 'توتر متكرر في العلاقات القريبة وشعور باستنزاف الحدود الشخصية.',
        en: 'Recurring tension in close bonds and eroded personal boundaries.',
      },
      roots: {
        ar: 'تشير المعطيات إلى أن القرب والأمان لم يكونا دائماً متزامنين في الخبرات السابقة؛ لذلك يبدو الاكتفاء الذاتي أو الترقّب وسيلة لحماية القلب من خيبة جديدة.',
        en: 'Data suggests closeness and steadiness may not always have aligned earlier, making guarded distance or hyper-alertness feel safer than open vulnerability.',
      },
    },
  },
  DS: {
    id: 'DS',
    code: 'DS',
    label: {
      ar: 'المخططات الدفاعية وآليات التكيّف',
      en: 'Defense & Schema Proxies',
    },
    weight: 1.0,
    frameworkRef: {
      ar: 'مستلهم من أبحاث المخططات وآليات التكيّف (بنود أصلية غير منسوخة عن YSQ)',
      en: 'Inspired by schema and coping-mechanism research (original items, not YSQ)',
    },
    sevenDayExercise: {
      title: {
        ar: 'تمرين «تليين الدرع الواقي» (7 أيام)',
        en: '7-Day “Softening the Shield” Exercise',
      },
      steps: [
        {
          ar: 'الأيام 1–3: رصد لحظة واحدة تلجأ فيها إلى الكمال أو السخرية أو التشكيك في المديح كدرع حماية.',
          en: 'Days 1–3: Notice one daily moment where perfectionism, humor, or doubting praise acts as armor.',
        },
        {
          ar: 'الأيام 4–5: عند تلقّي مجاملة صادقة، أجب ببساطة «شكراً، يسعدني ذلك» دون التقليل من جهدك.',
          en: 'Days 4–5: When praised honestly, reply simply “Thank you, I appreciate that” without deflecting.',
        },
        {
          ar: 'الأيام 6–7: اسمَح لمهمة صغيرة أن تكتمل بدرجة 80% جيّدة دون إعادة تحرير قاسية.',
          en: 'Days 6–7: Let one modest task finish at 80% good-enough without harsh re-checking.',
        },
      ],
    },
    anatomyTemplate: {
      mechanismTitle: {
        ar: 'الدرع العقلي والكمال ضد النقد أو الخذلان',
        en: 'Armor of Perfection & Guarded Skepticism',
      },
      trigger: {
        ar: 'نقد محتمل، أو مديح مفاجئ، أو لحظة يبدو فيها شيء جميل قابلاً للضياع.',
        en: 'Potential criticism, unexpected praise, or a good moment feeling fragile.',
      },
      response: {
        ar: 'رفع سقف الكمال أو السخرية والبرود العقلي أو الانسحاب المبكر قبل حدوث الخذلان.',
        en: 'Raising perfection standards, using detached humor, or stepping back preemptively.',
      },
      cost: {
        ar: 'صعوبة الاستمتاع بالإنجاز واللحظات الطيبة وإرهاق دائم من التوقّع السلبي.',
        en: 'Difficulty enjoying progress and lingering fatigue from bracing for disappointment.',
      },
      roots: {
        ar: 'تشير المعطيات إلى أن هذه الدفاعات كانت ذكية في وقتها لحفظ الكرامة ومنع المفاجآت المؤلمة. واليوم يمكنك تحديثها تدريجياً لتبقى متاحةً عند الحاجة لا قيداً يمنع الفرح.',
        en: 'Patterns suggest these defenses worked intelligently to shield dignity earlier. Today you can keep discernment while gently loosening armor that blocks warmth.',
      },
    },
  },
};

export const EXTENDED_BATTERY_CHAPTERS: ChapterDefinition[] = [
  {
    id: 'ext-ec',
    number: 10,
    group: 'extended',
    title: { ar: 'البيئة الأسرية والتنبؤية', en: 'Early Climate & Predictability' },
    subtitle: {
      ar: 'المحور الأول من البطارية الأصلية — EC-1 إلى EC-7',
      en: 'Original Platform Axis I — EC-1 to EC-7',
    },
    summary: {
      ar: 'يستكشف هذا المحور مدى استقرار المناخ العاطفي وتنبؤية القواعد في سنوات النشأة.',
      en: 'Explores emotional predictability, calm disagreement, and perceived safety in early home life.',
    },
    epigraph: {
      ar: 'حين يكون الأمان متوقَّعاً، يتعلّم العقل أن يستريح بدلاً من الحراسة.',
      en: 'When safety feels predictable, the mind learns to rest instead of standing guard.',
    },
    frameworkName: EXTENDED_AXES_META.EC.frameworkRef,
    frameworkExplanation: EXTENDED_AXES_META.EC.frameworkRef,
    subscales: [
      {
        id: 'EC',
        label: EXTENDED_AXES_META.EC.label,
        description: EXTENDED_AXES_META.EC.frameworkRef,
        highSummary: { ar: 'محور ضغط أو استنفار واضح', en: 'High stress/alert axis' },
        balancedSummary: { ar: 'متوسط مشروط بالمواقف', en: 'Moderate / situational' },
        lowSummary: { ar: 'منخفض / ضابط نسبي', en: 'Low / relative buffer' },
        selfImpact: EXTENDED_AXES_META.EC.anatomyTemplate.cost,
        familyImpact: EXTENDED_AXES_META.EC.anatomyTemplate.roots,
        socialImpact: EXTENDED_AXES_META.EC.anatomyTemplate.response,
      },
    ],
    questions: [
      {
        id: 'EC-1',
        subscaleId: 'EC',
        weight: 1.0,
        text: {
          ar: 'كان المزاج العام في بيتنا أثناء طفولتي يمكن التنبؤ به قبل أن أتكلم.',
          en: 'The general mood in our home during childhood was predictable before I spoke.',
        },
      },
      {
        id: 'EC-2',
        subscaleId: 'EC',
        weight: 1.0,
        text: {
          ar: 'عندما كان يحدث خطأ في المنزل، كنت أعرف غالباً ما الذي سيترتب عليه.',
          en: 'When a mistake happened at home, I usually knew what would follow.',
        },
      },
      {
        id: 'EC-3',
        subscaleId: 'EC',
        weight: 1.2,
        text: {
          ar: 'كنت أشعر أن عليّ "قراءة الجو" قبل طلب أي شيء من الكبار.',
          en: 'I felt I had to “read the room” before asking adults for anything.',
        },
      },
      {
        id: 'EC-4',
        subscaleId: 'EC',
        weight: 1.1,
        text: {
          ar: 'كان التعبير عن الخلاف بين الكبار يترك أثراً ثقيلاً في البيت بدلاً من أن يتم بهدوء.',
          en: 'Disagreements among adults tended to leave a heavy atmosphere at home rather than resolving calmly.',
        },
      },
      {
        id: 'EC-5',
        subscaleId: 'EC',
        weight: 1.0,
        reverse: true,
        text: {
          ar: 'كنت أجد مساحة آمنة للحديث دون خوف من السخرية أو التقليل.',
          en: 'I had a safe space to speak without fear of mockery or belittling.',
        },
      },
      {
        id: 'EC-6',
        subscaleId: 'EC',
        weight: 1.1,
        reverse: true,
        text: {
          ar: 'كانت القواعد في طفولتي ثابتة وليست مرتبطة بتقلّب المزاج.',
          en: 'Rules in my childhood were steady rather than tied to shifting moods.',
        },
      },
      {
        id: 'EC-7',
        subscaleId: 'EC',
        weight: 1.0,
        reverse: true,
        text: {
          ar: 'شعرتُ أن البيت كان مكاناً للتعافي لا للاستنفار.',
          en: 'Home felt like a place to recover rather than stay on edge.',
        },
      },
    ],
    exercises: [
      {
        id: 'ext-ec-ex1',
        title: EXTENDED_AXES_META.EC.sevenDayExercise.title,
        duration: { ar: '7 أيام', en: '7 days' },
        purpose: EXTENDED_AXES_META.EC.anatomyTemplate.mechanismTitle,
        steps: EXTENDED_AXES_META.EC.sevenDayExercise.steps,
        prompt: {
          ar: 'ما الموقف الذي لاحظتَ فيه «قراءة الجو» اليوم؟',
          en: 'Where did you notice yourself scanning the room today?',
        },
      },
    ],
    guidanceTips: EXTENDED_AXES_META.EC.sevenDayExercise.steps,
    supportMessage: EXTENDED_AXES_META.EC.anatomyTemplate.roots,
    quotes: [{ text: EXTENDED_AXES_META.EC.anatomyTemplate.cost, author: { ar: 'اكتشف ذاتك', en: 'Discover Yourself' } }],
    journalPrompts: [
      {
        ar: 'كيف يبدو «البيت الآمن» في لغتك الشخصية اليوم؟',
        en: 'What does a predictable, restful space look like in your life today?',
      },
    ],
    citations: [
      {
        authors: 'Discover Yourself Original Battery',
        year: 'v1.0',
        title: { ar: 'بنود أصلية مستلهمة من أبحاث المناخ الأسري والتعلّق', en: 'Original items inspired by family climate research' },
        source: 'Open Theoretical Framework (Non-proprietary)',
      },
    ],
  },
  {
    id: 'ext-em',
    number: 11,
    group: 'extended',
    title: { ar: 'الإهمال العاطفي والمرآة', en: 'Emotional Mirroring & Neglect' },
    subtitle: {
      ar: 'المحور الثاني من البطارية الأصلية — EM-1 إلى EM-6',
      en: 'Original Platform Axis II — EM-1 to EM-6',
    },
    summary: {
      ar: 'يقيس حضور المرآة العاطفية في الطفولة وسهولة تسمية المشاعر وإظهار الحاجة للدعم.',
      en: 'Explores early emotional attunement, hidden needs, and precision in naming feelings.',
    },
    epigraph: {
      ar: 'حين يُسمَّى الشعور بصدق، تخفّ سطوته الصامتة.',
      en: 'When a feeling is accurately named, its silent weight softens.',
    },
    frameworkName: EXTENDED_AXES_META.EM.frameworkRef,
    frameworkExplanation: EXTENDED_AXES_META.EM.frameworkRef,
    subscales: [
      {
        id: 'EM',
        label: EXTENDED_AXES_META.EM.label,
        description: EXTENDED_AXES_META.EM.frameworkRef,
        highSummary: { ar: 'محور ضغط أو احتياج عاطفي واضح', en: 'High emotional mirroring gap' },
        balancedSummary: { ar: 'متوسط مشروط بالمواقف', en: 'Moderate / situational' },
        lowSummary: { ar: 'منخفض / ضابط نسبي', en: 'Low / relative buffer' },
        selfImpact: EXTENDED_AXES_META.EM.anatomyTemplate.cost,
        familyImpact: EXTENDED_AXES_META.EM.anatomyTemplate.roots,
        socialImpact: EXTENDED_AXES_META.EM.anatomyTemplate.response,
      },
    ],
    questions: [
      {
        id: 'EM-1',
        subscaleId: 'EM',
        weight: 1.0,
        reverse: true,
        text: {
          ar: 'عندما كنت حزيناً، كان يُسأل: "ما الذي يؤلمك؟" أكثر من "توقف عن البكاء".',
          en: 'When I was sad, I heard “What hurts?” more often than “Stop crying.”',
        },
      },
      {
        id: 'EM-2',
        subscaleId: 'EM',
        weight: 1.3,
        text: {
          ar: 'تعلمتُ مبكراً أن أُخفي حاجتي للاهتمام حتى لا أُثقل على أحد.',
          en: 'I learned early to hide my need for care so I would not burden anyone.',
        },
      },
      {
        id: 'EM-3',
        subscaleId: 'EM',
        weight: 1.2,
        text: {
          ar: 'لم أكن أجد من يترجم مشاعري المعقدة في سنواتي الأولى.',
          en: 'I rarely had someone help put my complex feelings into words growing up.',
        },
      },
      {
        id: 'EM-4',
        subscaleId: 'EM',
        weight: 1.0,
        text: {
          ar: 'كنت أُقارن غالباً بأطفال آخرين في الأداء أو الهدوء أو الطاعة.',
          en: 'I was frequently compared to other children in performance, calmness, or obedience.',
        },
      },
      {
        id: 'EM-5',
        subscaleId: 'EM',
        weight: 1.1,
        text: {
          ar: 'في لحظات الخوف، كنت أعتمد على نفسي أكثر من لجوئي لراشد.',
          en: 'In moments of fear, I relied on myself rather than turning to an adult.',
        },
      },
      {
        id: 'EM-6',
        subscaleId: 'EM',
        weight: 1.2,
        text: {
          ar: 'أجد صعوبة اليوم في تسمية شعوري بدقة (غضب أم خيبة أم خوف).',
          en: 'I still find it hard to tell my exact feeling apart (anger, disappointment, or fear).',
        },
      },
    ],
    exercises: [
      {
        id: 'ext-em-ex1',
        title: EXTENDED_AXES_META.EM.sevenDayExercise.title,
        duration: { ar: '7 أيام', en: '7 days' },
        purpose: EXTENDED_AXES_META.EM.anatomyTemplate.mechanismTitle,
        steps: EXTENDED_AXES_META.EM.sevenDayExercise.steps,
        prompt: {
          ar: 'ما الشعور الدقيق الذي سمّيتَه هذا الأسبوع؟',
          en: 'Which exact emotion did you name clearly this week?',
        },
      },
    ],
    guidanceTips: EXTENDED_AXES_META.EM.sevenDayExercise.steps,
    supportMessage: EXTENDED_AXES_META.EM.anatomyTemplate.roots,
    quotes: [{ text: EXTENDED_AXES_META.EM.anatomyTemplate.cost, author: { ar: 'اكتشف ذاتك', en: 'Discover Yourself' } }],
    journalPrompts: [
      {
        ar: 'لو استطعت أن تسأل نفسك اليوم: «ما الذي يؤلمني فعلاً؟»، فماذا ستجيب؟',
        en: 'If you gently asked yourself “What truly hurts today?”, what would surface?',
      },
    ],
    citations: [
      {
        authors: 'Discover Yourself Original Battery',
        year: 'v1.0',
        title: { ar: 'بنود أصلية مستلهمة من أبحاث المرآة والتنظيم العاطفي', en: 'Original items inspired by emotional attunement research' },
        source: 'Open Theoretical Framework (Non-proprietary)',
      },
    ],
  },
  {
    id: 'ext-pr',
    number: 12,
    group: 'extended',
    title: { ar: 'انعكاس الأدوار والطفولة المبكرة', en: 'Early Role Reversal' },
    subtitle: {
      ar: 'المحور الثالث من البطارية الأصلية — PR-1 إلى PR-6',
      en: 'Original Platform Axis III — PR-1 to PR-6',
    },
    summary: {
      ar: 'يرصد أنماط تحمّل مسؤوليات الكبار مبكراً وربط القيمة الذاتية بخدمة الآخرين.',
      en: 'Examines early caretaking roles, guilt around prioritizing rest, and difficulty delegating.',
    },
    epigraph: {
      ar: 'قيمتك ليست ثمن ما تنقذه في حياة الآخرين.',
      en: 'Your worth is not the price of everything you rescue.',
    },
    frameworkName: EXTENDED_AXES_META.PR.frameworkRef,
    frameworkExplanation: EXTENDED_AXES_META.PR.frameworkRef,
    subscales: [
      {
        id: 'PR',
        label: EXTENDED_AXES_META.PR.label,
        description: EXTENDED_AXES_META.PR.frameworkRef,
        highSummary: { ar: 'ميل قوي لتحمّل أدوار الآخرين', en: 'High parentified caretaking' },
        balancedSummary: { ar: 'متوسط مشروط بالمواقف', en: 'Moderate / situational' },
        lowSummary: { ar: 'منخفض / ضابط نسبي', en: 'Low / relative buffer' },
        selfImpact: EXTENDED_AXES_META.PR.anatomyTemplate.cost,
        familyImpact: EXTENDED_AXES_META.PR.anatomyTemplate.roots,
        socialImpact: EXTENDED_AXES_META.PR.anatomyTemplate.response,
      },
    ],
    questions: [
      {
        id: 'PR-1',
        subscaleId: 'PR',
        weight: 1.2,
        text: {
          ar: 'شعرتُ أنني "الراشد" في مواقف كان يفترض أن يتولاها الكبار.',
          en: 'I felt like the “adult” in situations that adults should have handled.',
        },
      },
      {
        id: 'PR-2',
        subscaleId: 'PR',
        weight: 1.2,
        text: {
          ar: 'كنت أُهدّئ توتر أحد الوالدين أو أعمل كوسيط بين أفراد الأسرة.',
          en: 'I calmed a parent’s tension or acted as a mediator between family members.',
        },
      },
      {
        id: 'PR-3',
        subscaleId: 'PR',
        weight: 1.1,
        text: {
          ar: 'ارتبطتُ بقيمتي الشخصية بمدى نفعي وخدمتي للآخرين.',
          en: 'My sense of worth became tied to how useful or helpful I was to others.',
        },
      },
      {
        id: 'PR-4',
        subscaleId: 'PR',
        weight: 1.1,
        text: {
          ar: 'أشعر بالذنب عندما أضع راحتي أو أولوياتي أولاً.',
          en: 'I feel guilty when I put my own rest or priorities first.',
        },
      },
      {
        id: 'PR-5',
        subscaleId: 'PR',
        weight: 1.2,
        text: {
          ar: 'أتقن إدارة أزمات غيري بينما أُهمل حاجاتي الأساسية.',
          en: 'I handle others’ crises well while neglecting my own basic needs.',
        },
      },
      {
        id: 'PR-6',
        subscaleId: 'PR',
        weight: 1.0,
        text: {
          ar: 'أجد صعوبة في تفويض المهام أو طلب مساعدة حقيقية.',
          en: 'I find it difficult to delegate tasks or ask for genuine help.',
        },
      },
    ],
    exercises: [
      {
        id: 'ext-pr-ex1',
        title: EXTENDED_AXES_META.PR.sevenDayExercise.title,
        duration: { ar: '7 أيام', en: '7 days' },
        purpose: EXTENDED_AXES_META.PR.anatomyTemplate.mechanismTitle,
        steps: EXTENDED_AXES_META.PR.sevenDayExercise.steps,
        prompt: {
          ar: 'ما العبء الذي أعدتَه لصاحبه هذا الأسبوع؟',
          en: 'Which burden did you gently hand back this week?',
        },
      },
    ],
    guidanceTips: EXTENDED_AXES_META.PR.sevenDayExercise.steps,
    supportMessage: EXTENDED_AXES_META.PR.anatomyTemplate.roots,
    quotes: [{ text: EXTENDED_AXES_META.PR.anatomyTemplate.cost, author: { ar: 'اكتشف ذاتك', en: 'Discover Yourself' } }],
    journalPrompts: [
      {
        ar: 'من يبقى لي حين أضع دوري كـ«منقذ» جانباً؟',
        en: 'Who am I when I temporarily set down the role of rescuer?',
      },
    ],
    citations: [
      {
        authors: 'Discover Yourself Original Battery',
        year: 'v1.0',
        title: { ar: 'بنود أصلية مستلهمة من أبحاث انعكاس الأدوار والأنظمة الأسرية', en: 'Original items inspired by family-systems role reversal' },
        source: 'Open Theoretical Framework (Non-proprietary)',
      },
    ],
  },
  {
    id: 'ext-ts',
    number: 13,
    group: 'extended',
    title: { ar: 'مؤشرات التعرّض للضغط والصدمة', en: 'Retrospective Stress Screening' },
    subtitle: {
      ar: 'المحور الرابع (فرز آمن مع إمكانية التخطي) — TS-1 إلى TS-6',
      en: 'Original Platform Axis IV (Safe Screening) — TS-1 to TS-6',
    },
    summary: {
      ar: 'فرز استكشافي آمن لردود الفعل الجسدية والعصبية المرتبطة بالضغط الشديد والذكريات القديمة.',
      en: 'Safe exploratory screening for bodily stress echoes and protective dissociation patterns.',
    },
    epigraph: {
      ar: 'كل إشارة من جسدك تحاول أن تبلغك برسالة أمان، لا أن تخيفك.',
      en: 'Every signal from your body seeks safety, not alarm.',
    },
    frameworkName: EXTENDED_AXES_META.TS.frameworkRef,
    frameworkExplanation: EXTENDED_AXES_META.TS.frameworkRef,
    sensitiveNotice: {
      ar: 'تنبيه أمان ولطف: جميع بنود هذا المحور اختيارية ويمكنك تخطّي أي سؤال. إذا ارتفعت مؤشرات الضيق أو الانفصال، يستبدل الكتاب التحليل العميق بإرشاد تأريض هادئ وتوصية بمراجعة مختص مرخّص (حارس الأمان).',
      en: 'Safety note: All items here are optional and skippable. If high stress or dissociation indicators appear, the book replaces deep trauma text with grounding guidance and a licensed-care referral (Safety Gate).',
    },
    subscales: [
      {
        id: 'TS',
        label: EXTENDED_AXES_META.TS.label,
        description: EXTENDED_AXES_META.TS.frameworkRef,
        highSummary: { ar: 'تفعيل حارس الأمان والتوصية بمختص', en: 'Safety Gate active — gentle referral' },
        balancedSummary: { ar: 'متوسط / يستحق رعاية لطيفة', en: 'Moderate / gentle care' },
        lowSummary: { ar: 'منخفض / ضابط نسبي', en: 'Low / relative buffer' },
        selfImpact: EXTENDED_AXES_META.TS.anatomyTemplate.cost,
        familyImpact: EXTENDED_AXES_META.TS.anatomyTemplate.roots,
        socialImpact: EXTENDED_AXES_META.TS.anatomyTemplate.response,
      },
    ],
    questions: [
      {
        id: 'TS-1',
        subscaleId: 'TS',
        weight: 1.3,
        sensitive: true,
        text: {
          ar: 'مررتُ في طفولتي بمواقف شعرتُ فيها بالعجز التام أو انعدام الحيلة.',
          en: 'In childhood, I experienced moments where I felt completely helpless.',
        },
      },
      {
        id: 'TS-2',
        subscaleId: 'TS',
        weight: 1.3,
        sensitive: true,
        text: {
          ar: 'ما زالت بعض الذكريات القديمة تستدعي انقباضاً جسدياً مفاجئاً.',
          en: 'Certain older memories still trigger a sudden physical tightness.',
        },
      },
      {
        id: 'TS-3',
        subscaleId: 'TS',
        weight: 1.2,
        sensitive: true,
        text: {
          ar: 'أحياناً أستجيب لموقف عادي اليوم بحدّة لا تتناسب مع حجمه الحالي.',
          en: 'I sometimes react to an ordinary situation today more intensely than it warrants.',
        },
      },
      {
        id: 'TS-4',
        subscaleId: 'TS',
        weight: 1.3,
        sensitive: true,
        text: {
          ar: 'أميل إلى "فصل" نفسي ذهنياً (شرود/تخدّر) عندما يرتفع التوتر.',
          en: 'I tend to mentally “detach” (space out or numb out) when tension rises.',
        },
      },
      {
        id: 'TS-5',
        subscaleId: 'TS',
        weight: 1.1,
        sensitive: true,
        text: {
          ar: 'هناك فترات من طفولتي تبدو ضبابية أو غير مترابطة بشكل لافت.',
          en: 'Certain periods of my childhood feel noticeably foggy or fragmented.',
        },
      },
      {
        id: 'TS-6',
        subscaleId: 'TS',
        weight: 1.1,
        sensitive: true,
        text: {
          ar: 'أحتاج وقتاً طويلاً لاستعادة اتزاني بعد أي مواجهة أو صدام.',
          en: 'I need a long time to regain balance after any confrontation or conflict.',
        },
      },
    ],
    exercises: [
      {
        id: 'ext-ts-ex1',
        title: EXTENDED_AXES_META.TS.sevenDayExercise.title,
        duration: { ar: '7 أيام', en: '7 days' },
        purpose: EXTENDED_AXES_META.TS.anatomyTemplate.mechanismTitle,
        steps: EXTENDED_AXES_META.TS.sevenDayExercise.steps,
        prompt: {
          ar: 'أي تقنية تأريض ساعدتك أكثر على العودة للّحظة الحالية؟',
          en: 'Which grounding anchor helped you return most gently to the present?',
        },
      },
    ],
    guidanceTips: EXTENDED_AXES_META.TS.sevenDayExercise.steps,
    supportMessage: EXTENDED_AXES_META.TS.anatomyTemplate.roots,
    quotes: [{ text: EXTENDED_AXES_META.TS.anatomyTemplate.cost, author: { ar: 'اكتشف ذاتك', en: 'Discover Yourself' } }],
    journalPrompts: [
      {
        ar: 'ما العلامة الأولى التي يرسلها جسدي ليخبرني أنه يحتاج لراحة وتهدئة؟',
        en: 'What is the earliest signal my body gives when it needs calm and pacing?',
      },
    ],
    citations: [
      {
        authors: 'Discover Yourself Original Battery',
        year: 'v1.0',
        title: { ar: 'بنود فرز آمنة مستلهمة من الإطار الواعي بالصدمة (بديل غير منسوخ عن CTQ-SF)', en: 'Safe original screening items (non-proprietary alternative to CTQ-SF)' },
        source: 'Open Theoretical Framework (Non-proprietary)',
      },
    ],
  },
  {
    id: 'ext-ab',
    number: 14,
    group: 'extended',
    title: { ar: 'التعلّق والحدود في الرشد', en: 'Adult Attachment & Boundaries' },
    subtitle: {
      ar: 'المحور الخامس من البطارية الأصلية — AB-1 إلى AB-6',
      en: 'Original Platform Axis V — AB-1 to AB-6',
    },
    summary: {
      ar: 'يفكّك ديناميكية القرب والانسحاب، تفسير فتور الآخرين، وصعوبة وضع حدود واضحة.',
      en: 'Unpacks closeness-distance impulses, rejection sensitivity, and setting clear “no” boundaries.',
    },
    epigraph: {
      ar: 'الحدود الواضحة لا تُبعد من يحبك؛ بل تحفظ دفء العلاقة من الاستنزاف.',
      en: 'Clear boundaries do not push away real care; they keep warmth from burning out.',
    },
    frameworkName: EXTENDED_AXES_META.AB.frameworkRef,
    frameworkExplanation: EXTENDED_AXES_META.AB.frameworkRef,
    subscales: [
      {
        id: 'AB',
        label: EXTENDED_AXES_META.AB.label,
        description: EXTENDED_AXES_META.AB.frameworkRef,
        highSummary: { ar: 'توتر واضح في القرب والحدود', en: 'High attachment/boundary strain' },
        balancedSummary: { ar: 'متوسط مشروط بالمواقف', en: 'Moderate / situational' },
        lowSummary: { ar: 'منخفض / ضابط نسبي', en: 'Low / relative buffer' },
        selfImpact: EXTENDED_AXES_META.AB.anatomyTemplate.cost,
        familyImpact: EXTENDED_AXES_META.AB.anatomyTemplate.roots,
        socialImpact: EXTENDED_AXES_META.AB.anatomyTemplate.response,
      },
    ],
    questions: [
      {
        id: 'AB-1',
        subscaleId: 'AB',
        weight: 1.2,
        text: {
          ar: 'أخشى في العلاقات القريبة أن أُترك أو أُستبدل إذا أظهرتُ ضعفي.',
          en: 'In close relationships, I fear being left or replaced if I show vulnerability.',
        },
      },
      {
        id: 'AB-2',
        subscaleId: 'AB',
        weight: 1.2,
        text: {
          ar: 'عندما يقترب مني شخص جداً، يظهر لديّ ميل مفاجئ للانسحاب أو البرود.',
          en: 'When someone gets very close, I feel a sudden urge to pull back or turn distant.',
        },
      },
      {
        id: 'AB-3',
        subscaleId: 'AB',
        weight: 1.1,
        text: {
          ar: 'أفسّر تأخر الرد أو فتور الآخرين غالباً كدليل على رفض أو خطأ ارتكبته.',
          en: 'I often read delayed replies or coolness as proof of rejection or a mistake I made.',
        },
      },
      {
        id: 'AB-4',
        subscaleId: 'AB',
        weight: 1.1,
        text: {
          ar: 'أفضّل الاكتفاء الذاتي الكامل على المخاطرة بخيبة أمل.',
          en: 'I prefer complete self-reliance over risking disappointment.',
        },
      },
      {
        id: 'AB-5',
        subscaleId: 'AB',
        weight: 1.1,
        text: {
          ar: 'أجد صعوبة في قول "لا" بوضوح دون تبرير طويل أو اعتذار زائد.',
          en: 'I find it hard to say “no” clearly without long explanations or excessive apology.',
        },
      },
      {
        id: 'AB-6',
        subscaleId: 'AB',
        weight: 1.2,
        text: {
          ar: 'في الخلافات، أميل إما إلى التصعيد السريع أو الصمت المطبق.',
          en: 'During conflict, I tend either to escalate quickly or shut down in silence.',
        },
      },
    ],
    exercises: [
      {
        id: 'ext-ab-ex1',
        title: EXTENDED_AXES_META.AB.sevenDayExercise.title,
        duration: { ar: '7 أيام', en: '7 days' },
        purpose: EXTENDED_AXES_META.AB.anatomyTemplate.mechanismTitle,
        steps: EXTENDED_AXES_META.AB.sevenDayExercise.steps,
        prompt: {
          ar: 'ما الحدّ الصغير الذي قلتَه بوضوح ولطف هذا الأسبوع؟',
          en: 'What small boundary did you state clearly and kindly this week?',
        },
      },
    ],
    guidanceTips: EXTENDED_AXES_META.AB.sevenDayExercise.steps,
    supportMessage: EXTENDED_AXES_META.AB.anatomyTemplate.roots,
    quotes: [{ text: EXTENDED_AXES_META.AB.anatomyTemplate.cost, author: { ar: 'اكتشف ذاتك', en: 'Discover Yourself' } }],
    journalPrompts: [
      {
        ar: 'ما العبارة القصيرة التي تمنحني حق قول «لا» دون إحساس بالخطأ؟',
        en: 'What short sentence lets me say “no” cleanly without guilt?',
      },
    ],
    citations: [
      {
        authors: 'Discover Yourself Original Battery',
        year: 'v1.0',
        title: { ar: 'بنود أصلية مستلهمة من أبحاث التعلّق والحدود (بديل غير منسوخ عن ECR-R)', en: 'Original items inspired by attachment theory (non-proprietary alternative to ECR-R)' },
        source: 'Open Theoretical Framework (Non-proprietary)',
      },
    ],
  },
  {
    id: 'ext-ds',
    number: 15,
    group: 'extended',
    title: { ar: 'المخططات الدفاعية وآليات التكيّف', en: 'Defense & Schema Proxies' },
    subtitle: {
      ar: 'المحور السادس من البطارية الأصلية — DS-1 إلى DS-6',
      en: 'Original Platform Axis VI — DS-1 to DS-6',
    },
    summary: {
      ar: 'يضيء دروع الكمال والسخرية وتوقّع الفشل وتشكيك النفس في المديح المباشر.',
      en: 'Illuminates armor of perfectionism, detached humor, anticipatory dread, and deflecting praise.',
    },
    epigraph: {
      ar: 'بعض الدروع تحميك يوماً، ثم تُثقل خطاك حين يحين وقت الاطمئنان.',
      en: 'Armor protects you for a season, then weighs on your steps once peace arrives.',
    },
    frameworkName: EXTENDED_AXES_META.DS.frameworkRef,
    frameworkExplanation: EXTENDED_AXES_META.DS.frameworkRef,
    subscales: [
      {
        id: 'DS',
        label: EXTENDED_AXES_META.DS.label,
        description: EXTENDED_AXES_META.DS.frameworkRef,
        highSummary: { ar: 'حضور قوي للدروع الدفاعية', en: 'High defensive schema patterns' },
        balancedSummary: { ar: 'متوسط مشروط بالمواقف', en: 'Moderate / situational' },
        lowSummary: { ar: 'منخفض / ضابط نسبي', en: 'Low / relative buffer' },
        selfImpact: EXTENDED_AXES_META.DS.anatomyTemplate.cost,
        familyImpact: EXTENDED_AXES_META.DS.anatomyTemplate.roots,
        socialImpact: EXTENDED_AXES_META.DS.anatomyTemplate.response,
      },
    ],
    questions: [
      {
        id: 'DS-1',
        subscaleId: 'DS',
        weight: 1.1,
        text: {
          ar: 'الكمال أو الإنجاز العالي بالنسبة لي درع ضد النقد.',
          en: 'Perfection or high achievement serves as my shield against criticism.',
        },
      },
      {
        id: 'DS-2',
        subscaleId: 'DS',
        weight: 1.2,
        text: {
          ar: 'أستخدم السخرية أو البرود العقلي لتجاوز مواقف تؤلمني فعلاً.',
          en: 'I use sarcasm or intellectual detachment to get past things that genuinely hurt.',
        },
      },
      {
        id: 'DS-3',
        subscaleId: 'DS',
        weight: 1.1,
        text: {
          ar: 'أتحمّل مسؤولية أخطاء لا تخصني لتجنّب الفوضى.',
          en: 'I take blame for mistakes that are not mine simply to avoid chaos.',
        },
      },
      {
        id: 'DS-4',
        subscaleId: 'DS',
        weight: 1.1,
        text: {
          ar: 'أشكّ في استمرار الأشياء الجيدة وأترقّب متى ستتعطل.',
          en: 'I doubt good things will last and keep bracing for when they go wrong.',
        },
      },
      {
        id: 'DS-5',
        subscaleId: 'DS',
        weight: 1.2,
        text: {
          ar: 'أُفضّل إنهاء العلاقة أو المسافة مبكراً قبل أن أُخذل.',
          en: 'I prefer pulling back or ending ties early before I can be let down.',
        },
      },
      {
        id: 'DS-6',
        subscaleId: 'DS',
        weight: 1.0,
        text: {
          ar: 'أجد صعوبة في تقبّل المديح المباشر دون تشكيك في دوافعه.',
          en: 'I struggle to accept direct praise without questioning its motives.',
        },
      },
    ],
    exercises: [
      {
        id: 'ext-ds-ex1',
        title: EXTENDED_AXES_META.DS.sevenDayExercise.title,
        duration: { ar: '7 أيام', en: '7 days' },
        purpose: EXTENDED_AXES_META.DS.anatomyTemplate.mechanismTitle,
        steps: EXTENDED_AXES_META.DS.sevenDayExercise.steps,
        prompt: {
          ar: 'كيف كان شعورك عند قبول مديح بسيط دون تبرير أو سخرية؟',
          en: 'How did it feel to receive one kind word without deflecting it?',
        },
      },
    ],
    guidanceTips: EXTENDED_AXES_META.DS.sevenDayExercise.steps,
    supportMessage: EXTENDED_AXES_META.DS.anatomyTemplate.roots,
    quotes: [{ text: EXTENDED_AXES_META.DS.anatomyTemplate.cost, author: { ar: 'اكتشف ذاتك', en: 'Discover Yourself' } }],
    journalPrompts: [
      {
        ar: 'أي درع قديم أستطيع اليوم أن أضعه جانباً لثوانٍ مطمئنّاً؟',
        en: 'Which old shield could I safely set down for a quiet moment today?',
      },
    ],
    citations: [
      {
        authors: 'Discover Yourself Original Battery',
        year: 'v1.0',
        title: { ar: 'بنود أصلية مستلهمة من أبحاث المخططات والدفاعات (بديل غير منسوخ عن YSQ)', en: 'Original items inspired by schema proxies (non-proprietary alternative to YSQ)' },
        source: 'Open Theoretical Framework (Non-proprietary)',
      },
    ],
  },
  {
    id: 'ext-validity',
    number: 16,
    group: 'extended',
    title: { ar: 'مقياس الصدق والاتساق (طبقة التحقّق)', en: 'Validity & Consistency Layer' },
    subtitle: {
      ar: '4 بنود مراجعة لا تدخل في الدرجة النهائية بل تكشف المثالية الدفاعية أو التسرّع',
      en: '4 check items excluded from axis totals to flag defensive idealization or inconsistency',
    },
    summary: {
      ar: 'لا يُعدّ ارتفاع هذه البنود «كذباً متعمّداً»، بل يُقرأ في الكتاب كمؤشر مثالية دفاعية قد تحجب بعض الجذور.',
      en: 'High scores are never read as lying, but as Defensive Idealization—a signal some roots may be veiled.',
    },
    epigraph: {
      ar: 'الصدق مع الذات لا يطلب كمالاً؛ بل شجاعةً للاعتراف بما يوجع ويُخفى.',
      en: 'Honesty asks not for perfection, only courage to acknowledge what quietly aches.',
    },
    frameworkName: {
      ar: 'طبقة الضبط الذاتي ومؤشر المثالية الدفاعية (V-1 إلى V-4)',
      en: 'Self-Regulation & Defensive Idealization Check (V-1 to V-4)',
    },
    frameworkExplanation: {
      ar: 'بند V-3 هو تكرار معكوس للبند EM-2 لقياس الاتساق، بينما تقيس V-1 وV-2 وV-4 مؤشر المثالية الدفاعية.',
      en: 'V-3 is a reverse check on EM-2 for consistency; V-1, V-2, and V-4 form the idealization index.',
    },
    subscales: [
      {
        id: 'VAL',
        label: { ar: 'مؤشر المثالية الدفاعية والاتساق', en: 'Idealization & Consistency Index' },
        description: {
          ar: 'طبقة تحقق تُضاف للتقرير التحليلي دون تشويه درجات المحاور الستة.',
          en: 'Verification layer shown in the report without distorting the six axis scores.',
        },
        highSummary: { ar: 'احتمال مثالية دفاعية مرتفعة', en: 'Possible high idealization' },
        balancedSummary: { ar: 'صالح مع تنبيه لطيف', en: 'Valid with caveat' },
        lowSummary: { ar: 'صالح وشفاف', en: 'Valid & transparent' },
        selfImpact: {
          ar: 'تساعدك هذه الطبقة على ملاحظة ما إذا كانت الإجابات تميل لتجميل الواقع كدرع نفسي.',
          en: 'Helps reveal whether answers lean toward smoothing over discomfort as protection.',
        },
        familyImpact: {
          ar: 'تُنبّه القارئ إلى أن غياب الصدمة المُعلنة لا يعني دوماً غياب الأثر الهادئ.',
          en: 'Reminds readers that claiming zero friction does not always mean zero quiet impact.',
        },
        socialImpact: {
          ar: 'تعزّز مصداقية الكتاب الشخصي وترفع قيمة القراءة مقابل 10 دولار.',
          en: 'Strengthens the analytical integrity of your personalized monograph.',
        },
      },
    ],
    questions: [
      {
        id: 'V-1',
        subscaleId: 'VAL',
        text: {
          ar: 'لم أشعر بأي توتر أو انزعاج أو غضب طوال سنوات طفولتي ومراهقتي.',
          en: 'I never felt any tension, upset, or anger throughout childhood and adolescence.',
        },
      },
      {
        id: 'V-2',
        subscaleId: 'VAL',
        text: {
          ar: 'أتعامل مع كل خذلان أو نقد بابتسامة وهدوء تام دون أي أثر داخلي.',
          en: 'I handle every letdown or criticism with a calm smile and zero inner effect.',
        },
      },
      {
        id: 'V-3',
        subscaleId: 'VAL',
        reverse: true,
        text: {
          ar: 'لا أجد أي حرج في إظهار حاجتي للدعم أمام من يهمني.',
          en: 'I feel no discomfort at all showing my need for support to people who matter to me.',
        },
      },
      {
        id: 'V-4',
        subscaleId: 'VAL',
        text: {
          ar: 'لم أُبالغ يوماً في حكمي على شخص في لحظة غضب.',
          en: 'I have never exaggerated my judgment of someone in a moment of anger.',
        },
      },
    ],
    exercises: [
      {
        id: 'ext-val-ex1',
        title: { ar: 'مراجعة هادئة لصدق الإجابات', en: 'Gentle Honesty Check' },
        duration: { ar: '5 دقائق', en: '5 minutes' },
        purpose: { ar: 'رصد ما قد يتقنّع بالمثالية أو «الهدوء الزائد».', en: 'Notice where discomfort hides behind “everything is fine.”' },
        steps: [
          {
            ar: 'اختر بنداً واحداً أجبتَ عليه بأن الأمر «لا يؤثر أبداً»، واسأل نفسك: متى تأثّرتُ به ولو قليلاً؟',
            en: 'Pick one item answered as “never affects me” and ask gently: when did it affect me even slightly?',
          },
        ],
        prompt: {
          ar: 'هل هناك موقف تجنّبتُ تسمية أثره الداخلي حفاظاً على صورتي القوية؟',
          en: 'Is there one moment whose inner impact I softened to stay strong?',
        },
      },
    ],
    guidanceTips: [
      {
        ar: 'ارتفاع V-1 / V-2 / V-4 لا يُعدّ كذباً متعمّداً، بل مؤشر مثالية دفاعية.',
        en: 'High V-1/V-2/V-4 is read calmly as Defensive Idealization, never as lying.',
      },
    ],
    supportMessage: {
      ar: 'وجود دفاعات قوية يعني غالباً أن قلبك تعلّم حماية نفسه بذكاء؛ اللطف يفتح ما لا يفتحه النقد.',
      en: 'Strong defenses mean your mind learned smart protection; gentleness opens what criticism cannot.',
    },
    quotes: [
      {
        text: {
          ar: 'بعض الجذور لا تكون غائبة… بل مقنّعةً بهدوءٍ مبالغ فيه.',
          en: 'Some roots are not absent—simply veiled behind overly steady composure.',
        },
        author: { ar: 'اكتشف ذاتك', en: 'Discover Yourself' },
      },
    ],
    journalPrompts: [
      {
        ar: 'ما الشعور الذي أميل لتجميله أكثر أمام الآخرين؟',
        en: 'Which emotion do I smooth over most around others?',
      },
    ],
    citations: [
      {
        authors: 'Discover Yourself Original Battery',
        year: 'v1.0',
        title: { ar: 'طبقة الاتساق والمثالية الدفاعية (4 بنود تحقق)', en: 'Consistency & Defensive Idealization Layer (4 check items)' },
        source: 'Open Theoretical Framework (Non-proprietary)',
      },
    ],
  },
];

export const EXTENDED_QUESTIONS_COUNT = EXTENDED_BATTERY_CHAPTERS.reduce(
  (sum, ch) => sum + ch.questions.length,
  0,
);

/**
 * Ready-to-use compact JSON answers template (v1.0.0) using VL-1..VL-4 validity keys.
 * Compatible with both standalone JSON imports and full UserState exports.
 */
export const SAMPLE_EXTENDED_ANSWERS_TEMPLATE = {
  user_id: 'usr_001',
  answers: {
    'EC-1': 2,
    'EC-2': 3,
    'EC-3': 5,
    'EC-4': 4,
    'EC-5': 2,
    'EC-6': 2,
    'EM-1': 2,
    'EM-2': 5,
    'EM-3': 4,
    'EM-4': 4,
    'EM-5': 4,
    'EM-6': 3,
    'PR-1': 4,
    'PR-2': 4,
    'PR-3': 4,
    'PR-4': 3,
    'PR-5': 5,
    'PR-6': 4,
    'TS-1': 3,
    'TS-2': 3,
    'TS-3': 4,
    'TS-4': 3,
    'TS-5': 2,
    'TS-6': 3,
    'AB-1': 4,
    'AB-2': 3,
    'AB-3': 4,
    'AB-4': 4,
    'AB-5': 4,
    'AB-6': 4,
    'DS-1': 4,
    'DS-2': 4,
    'DS-3': 3,
    'DS-4': 3,
    'DS-5': 3,
    'DS-6': 3,
    'VL-1': 1,
    'VL-2': 2,
    'VL-3': 4,
    'VL-4': 2,
  } as Record<string, 1 | 2 | 3 | 4 | 5>,
};
