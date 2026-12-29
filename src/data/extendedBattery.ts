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
      ar: 'مؤشر الاستجابة العاطفية والاعتراف بالاحتياج',
      en: 'Emotional Responsiveness & Need Recognition',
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
      { id: 'EC-1', subscaleId: 'EC', weight: 1.0, text: { ar: 'كان من السهل توقّع ردود أفعال الكبار في المنزل قبل أن أتحدث.', en: 'It was easy to predict adults’ reactions at home before I spoke.' } },
      { id: 'EC-2', subscaleId: 'EC', weight: 1.0, text: { ar: 'عندما يحدث خطأ في المنزل، كنت أعرف غالباً ما سيترتب عليه من عواقب.', en: 'When a mistake happened at home, I usually knew what consequences would follow.' } },
      { id: 'EC-3', subscaleId: 'EC', weight: 1.2, text: { ar: 'كنت أشعر بأن عليّ «قراءة الجو» قبل طلب أي شيء من البالغين.', en: 'I felt I had to “read the room” before asking adults for anything.' } },
      { id: 'EC-4', subscaleId: 'EC', weight: 1.1, text: { ar: 'كانت الخلافات بين الكبار تترك أثراً ثقيلاً في البيت بدلاً من حلّها بوضوح.', en: 'Disagreements among adults left a heavy atmosphere at home instead of being resolved clearly.' } },
      { id: 'EC-5', subscaleId: 'EC', weight: 1.0, reverse: true, text: { ar: 'كان بإمكاني جعل المنزل مساحة آمنة للحديث دون سخرية أو توبيخ.', en: 'Home felt like a safe space to speak without mockery or harsh scolding.' } },
      { id: 'EC-6', subscaleId: 'EC', weight: 1.1, reverse: true, text: { ar: 'كانت القواعد الأسرية واضحة وثابتة ولا تتغير فجأة بلا سبب.', en: 'Family rules were clear and steady rather than shifting suddenly without reason.' } },
      { id: 'EC-7', subscaleId: 'EC', weight: 1.0, reverse: true, text: { ar: 'كنت أعتبر المنزل مكاناً للتعافي والراحة أكثر من كونه مكاناً للاستنفار.', en: 'I viewed home more as a place for recovery and rest than constant alertness.' } },
      { id: 'EC-8', subscaleId: 'EC', weight: 1.0, text: { ar: 'كنت أراقب خطوات الداخلين إلى البيت لأعرف هل اليوم هادئ أم متوتر.', en: 'I listened for footsteps entering the house to tell whether the day was calm or tense.' } },
      { id: 'EC-9', subscaleId: 'EC', weight: 1.1, reverse: true, text: { ar: 'كان يُسمح بالتعبير عن الاختلاف في الرأي داخل الأسرة دون خوف من القطيعة.', en: 'Expressing differing opinions inside the family was allowed without fear of estrangement.' } },
      { id: 'EC-10', subscaleId: 'EC', weight: 1.0, text: { ar: 'ما زلت أتحسس سريعاً من ارتفاع الأصوات في الأماكن المغلقة.', en: 'I still react quickly to raised voices in enclosed spaces.' } },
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
      { id: 'EM-1', subscaleId: 'EM', weight: 1.0, reverse: true, text: { ar: 'عندما كنت حزيناً، كان يُسأل: «ما الذي يؤلمك؟» أكثر من «توقف عن البكاء».', en: 'When I was sad, I heard “What hurts?” more often than “Stop crying.”' } },
      { id: 'EM-2', subscaleId: 'EM', weight: 1.3, text: { ar: 'تعلّمت مبكراً أن أُخفي حاجتي العاطفية حتى لا أُثقل على أحد.', en: 'I learned early to hide my emotional needs so I would not burden anyone.' } },
      { id: 'EM-3', subscaleId: 'EM', weight: 1.2, text: { ar: 'لم أجد من يساعدني على تسمية مشاعري المعقدة وفهمها في سنواتي الأولى.', en: 'I rarely had someone help me name and understand complex feelings in my early years.' } },
      { id: 'EM-4', subscaleId: 'EM', weight: 1.0, text: { ar: 'كنت أُقاس في البيت بالأداء أو الطاعة أكثر من شعوري الداخلي.', en: 'At home, I was measured by performance or obedience more than how I felt inside.' } },
      { id: 'EM-5', subscaleId: 'EM', weight: 1.1, text: { ar: 'في لحظات الخوف، كنت أعتمد على نفسي أكثر من لجوئي لراشد.', en: 'In moments of fear, I relied on myself rather than turning to an adult.' } },
      { id: 'EM-6', subscaleId: 'EM', weight: 1.2, text: { ar: 'أشعر بإرهاق ملحوظ اليوم عند مواجهة انفعالات الآخرين (غضب أو خيبة أو عتاب).', en: 'I feel noticeably drained today when facing others’ strong emotions (anger, disappointment, or reproach).' } },
      { id: 'EM-7', subscaleId: 'EM', weight: 1.0, text: { ar: 'أجد صعوبة في معرفة «ماذا أريد فعلاً» عندما يُسألني أحد عن رغبتي.', en: 'I find it hard to know “what I truly want” when someone asks about my preference.' } },
      { id: 'EM-8', subscaleId: 'EM', weight: 1.1, reverse: true, text: { ar: 'أستطيع الاعتراف بحاجتي إلى الطمأنينة دون أن أشعر بأنها ضعف.', en: 'I can acknowledge my need for reassurance without feeling it is weakness.' } },
      { id: 'EM-9', subscaleId: 'EM', weight: 1.0, text: { ar: 'أميل إلى التقليل من حجم ألمي حتى لا أبدو مبالغاً.', en: 'I tend to minimize the size of my hurt so I do not seem to exaggerate.' } },
      { id: 'EM-10', subscaleId: 'EM', weight: 1.0, reverse: true, text: { ar: 'أجد في محيطي الحالي من يصغي لمشاعري بجدية واحترام.', en: 'In my current circle, I have people who listen to my feelings seriously and respectfully.' } },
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
      { id: 'PR-1', subscaleId: 'PR', weight: 1.2, text: { ar: 'كنت أتقمّص دور «الراشد» في مواقف كان يفترض أن يتولاها الكبار.', en: 'I took on the “adult” role in situations that adults should have handled.' } },
      { id: 'PR-2', subscaleId: 'PR', weight: 1.2, text: { ar: 'كنت أُهدّئ توتر أحد الوالدين أو أتوسط كحلقة وصل بين أفراد الأسرة.', en: 'I calmed a parent’s tension or mediated as a bridge between family members.' } },
      { id: 'PR-3', subscaleId: 'PR', weight: 1.1, text: { ar: 'ربطتُ قيمتي الشخصية بمدى نفعي وخدمتي للآخرين.', en: 'I tied my personal worth to how useful and helpful I was to others.' } },
      { id: 'PR-4', subscaleId: 'PR', weight: 1.1, text: { ar: 'أشعر بالذنب عندما أقدّم راحتي أو أولوياتي الشخصية.', en: 'I feel guilty when I put my own rest or personal priorities first.' } },
      { id: 'PR-5', subscaleId: 'PR', weight: 1.2, text: { ar: 'أُتقن إدارة أزمات غيري بينما أُهمل احتياجاتي الأساسية.', en: 'I manage others’ crises well while neglecting my own basic needs.' } },
      { id: 'PR-6', subscaleId: 'PR', weight: 1.0, text: { ar: 'أجد صعوبة في طرح طلب واضح أو طلب مساعدة حقيقية لنفسي.', en: 'I find it hard to make a clear request or ask for genuine help for myself.' } },
      { id: 'PR-7', subscaleId: 'PR', weight: 1.0, text: { ar: 'أشعر بمسؤولية زائدة عن مزاج المجموعة أو الفريق الذي أعمل معه.', en: 'I feel overly responsible for the mood of a group or team I am part of.' } },
      { id: 'PR-8', subscaleId: 'PR', weight: 1.0, reverse: true, text: { ar: 'أستطيع ترك مهمة لغيري دون متابعة قلقة أو شعور بالتقصير.', en: 'I can leave a task to someone else without anxious hovering or feeling I fell short.' } },
      { id: 'PR-9', subscaleId: 'PR', weight: 1.0, text: { ar: 'أُفضّل إرضاء الآخرين وتفادي إزعاجهم حتى لو استُنزفت طاقتي.', en: 'I prefer pleasing others and avoiding upsetting them even when my energy is drained.' } },
      { id: 'PR-10', subscaleId: 'PR', weight: 1.0, reverse: true, text: { ar: 'أتعامل مع رعاية نفسي كحق تربوي وإنساني لا كرفاهية.', en: 'I treat self-care as a basic human and developmental right, not a luxury.' } },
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
      { id: 'TS-1', subscaleId: 'TS', weight: 1.3, sensitive: true, text: { ar: 'مررتُ في طفولتي أو حياتي بمواقف ضاغطة يصعب نسيان أثرها.', en: 'I have experienced stressful situations whose impact is hard to forget.' } },
      { id: 'TS-2', subscaleId: 'TS', weight: 1.3, sensitive: true, text: { ar: 'ما زالت بعض الذكريات القديمة تستدعي انقباضاً جسدياً واضحاً.', en: 'Certain older memories still trigger a clear physical tightness.' } },
      { id: 'TS-3', subscaleId: 'TS', weight: 1.2, sensitive: true, text: { ar: 'أستجيب أحياناً لموقف عابر برد فعل أقوى من حجمه الحالي.', en: 'I sometimes respond to a passing situation more strongly than its current size warrants.' } },
      { id: 'TS-4', subscaleId: 'TS', weight: 1.3, sensitive: true, text: { ar: 'أميل إلى «فصل» نفسي ذهنياً (شرود أو خدر) عندما يشتد التوتر.', en: 'I tend to mentally “detach” (space out or go numb) when tension rises.' } },
      { id: 'TS-5', subscaleId: 'TS', weight: 1.1, sensitive: true, text: { ar: 'تبدو بعض فترات طفولتي ضبابية أو غير مترابطة بشكل لافت.', en: 'Certain periods of my childhood feel noticeably foggy or fragmented.' } },
      { id: 'TS-6', subscaleId: 'TS', weight: 1.1, sensitive: true, text: { ar: 'أحتاج إلى وقت طويل لاستعادة اتزاني بعد أي مواجهة أو صدام.', en: 'I need a long time to regain balance after any confrontation or clash.' } },
      { id: 'TS-7', subscaleId: 'TS', weight: 1.0, sensitive: true, text: { ar: 'أبقى في حالة تأهب خفية حتى في الأوقات التي يفترض أن تكون آمنة.', en: 'I stay in a subtle state of alert even during times that should feel safe.' } },
      { id: 'TS-8', subscaleId: 'TS', weight: 1.0, sensitive: true, text: { ar: 'يرهقني استحضار تفاصيل بعض التجارب السابقة حتى عند الكتابة عنها.', en: 'Recalling details of certain past experiences exhausts me even when writing about them.' } },
      { id: 'TS-9', subscaleId: 'TS', weight: 1.1, reverse: true, sensitive: true, text: { ar: 'أستطيع تهدئة جهازي العصبي والعودة للحاضر خلال دقائق بعد التوتر.', en: 'I can calm my nervous system and return to the present within minutes after tension.' } },
      { id: 'TS-10', subscaleId: 'TS', weight: 1.0, sensitive: true, text: { ar: 'أجد صعوبة في النوم أو الاسترخاء بعد يوم مليء بالاحتكاكات.', en: 'I find it hard to sleep or relax after a day full of friction.' } },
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
      { id: 'AB-1', subscaleId: 'AB', weight: 1.2, text: { ar: 'أخشى في العلاقات القريبة أن أُترك أو أُستبدل إذا ظهر ضعفي.', en: 'In close relationships, I fear being left or replaced if my vulnerability shows.' } },
      { id: 'AB-2', subscaleId: 'AB', weight: 1.2, text: { ar: 'عندما يقترب مني شخص عاطفياً بشدة، يظهر لدي ميل للانسحاب أو الفتور.', en: 'When someone gets emotionally very close, I feel a tendency to withdraw or cool off.' } },
      { id: 'AB-3', subscaleId: 'AB', weight: 1.1, text: { ar: 'أفسّر تأخر الرد أو فتور الآخرين غالباً كدليل على الرفض أو خطأي.', en: 'I often interpret delayed replies or coolness as proof of rejection or my mistake.' } },
      { id: 'AB-4', subscaleId: 'AB', weight: 1.1, text: { ar: 'أتمسّك بالاكتفاء الذاتي الكامل بعد أن فقدتُ توقعي من الآخرين.', en: 'I cling to total self-reliance after losing expectations of others.' } },
      { id: 'AB-5', subscaleId: 'AB', weight: 1.1, text: { ar: 'يصعب عليّ قول «لا» بوضوح دون تبرير مطوّل أو اعتذار زائد.', en: 'I find it hard to say “no” clearly without lengthy excuses or extra apologies.' } },
      { id: 'AB-6', subscaleId: 'AB', weight: 1.2, text: { ar: 'في الخلافات، أميل إما إلى التصعيد السريع أو إلى الصمت المطبق.', en: 'During conflicts, I tend either to escalate rapidly or fall into complete silence.' } },
      { id: 'AB-7', subscaleId: 'AB', weight: 1.0, text: { ar: 'أُختبر أحياناً مدى اهتمام الآخرين بي عبر التباعد أو الصمت.', en: 'I sometimes test how much others care by distancing myself or going silent.' } },
      { id: 'AB-8', subscaleId: 'AB', weight: 1.0, reverse: true, text: { ar: 'أستطيع مناقشة سوء الفهم مباشرة دون افتراض نية الإيذاء.', en: 'I can discuss misunderstandings directly without assuming harmful intent.' } },
      { id: 'AB-9', subscaleId: 'AB', weight: 1.0, text: { ar: 'أجد صعوبة في الحفاظ على حدودي عند الضغط العاطفي من قريب.', en: 'I struggle to maintain my boundaries under emotional pressure from someone close.' } },
      { id: 'AB-10', subscaleId: 'AB', weight: 1.0, reverse: true, text: { ar: 'أشعر بالأمان في العلاقة حتى لو اختلفنا في الرأي أو احتجنا مساحة.', en: 'I feel safe in a relationship even when we disagree or need space.' } },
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
      { id: 'DS-1', subscaleId: 'DS', weight: 1.1, text: { ar: 'أستخدم الكمالية أو الإنجاز المرتفع كدرع لحماية نفسي من النقد.', en: 'I use perfectionism or high achievement as a shield against criticism.' } },
      { id: 'DS-2', subscaleId: 'DS', weight: 1.2, text: { ar: 'ألجأ إلى السخرية أو البرود الانفعالي لتجاوز مواقف تؤلمني.', en: 'I turn to sarcasm or emotional detachment to get past painful moments.' } },
      { id: 'DS-3', subscaleId: 'DS', weight: 1.1, text: { ar: 'أميل إلى تحميل نفسي مسؤولية فوضى أو توتر لا أتحمله وحدي.', en: 'I tend to blame myself for chaos or tension that is not mine alone to carry.' } },
      { id: 'DS-4', subscaleId: 'DS', weight: 1.1, text: { ar: 'أترقّب متى ستتعطل الأمور أو تتعثر حتى في اللحظات الجيدة.', en: 'I brace for things to go wrong even during good moments.' } },
      { id: 'DS-5', subscaleId: 'DS', weight: 1.2, text: { ar: 'أُخفّف ارتباطي أو أضع مسافة مبكرة قبل أن أتعرّض لخذلان محتمل.', en: 'I loosen my attachment or create distance early before a potential letdown.' } },
      { id: 'DS-6', subscaleId: 'DS', weight: 1.0, text: { ar: 'أجد صعوبة في تقبّل المديح المباشر دون تشكيك في دوافعه.', en: 'I struggle to accept direct praise without questioning its motives.' } },
      { id: 'DS-7', subscaleId: 'DS', weight: 1.0, text: { ar: 'أبرّر أخطائي أو أخطاء غيري بالمنطق لتجنب الشعور بالانكسار.', en: 'I rationalize my mistakes or others’ mistakes to avoid feeling hurt.' } },
      { id: 'DS-8', subscaleId: 'DS', weight: 1.0, text: { ar: 'أُشغل نفسي بالمهام المتواصلة حتى لا أواجه فراغاً أو حزناً داخلياً.', en: 'I keep myself busy with constant tasks so I do not face emptiness or inner sadness.' } },
      { id: 'DS-9', subscaleId: 'DS', weight: 1.0, reverse: true, text: { ar: 'أستطيع الاعتراف بخطئي أو ضعفي ببساطة دون دفاع مبالغ فيه.', en: 'I can admit a mistake or weakness simply without over-defending myself.' } },
      { id: 'DS-10', subscaleId: 'DS', weight: 1.0, text: { ar: 'ألاحظ متى يتحول حرصي على التنظيم إلى جمود أو قسوة على نفسي.', en: 'I notice when my drive for order turns into rigidity or harshness toward myself.' } },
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
    number: 0,
    group: 'extended',
    title: {
      ar: 'الفصل 0: مقياس الصدق والاتساق والمثالية الدفاعية',
      en: 'Chapter 0: Validity, Consistency & Defensive Perfectionism',
    },
    subtitle: {
      ar: '10 بنود تحقق على مقياس 0–4 لا تدخل في درجات الفصول بل تضبط دقة القراءة وتفعّل «تنبيه القراءة» عند الحاجة',
      en: '10 verification items (0–4 scale) excluded from axis totals to calibrate interpretation and trigger a gentle Reading Alert when needed',
    },
    summary: {
      ar: 'يقيس هذا الفصل الصدق الظاهري، والاتساق الداخلي بين البنود المتقابلة، والدفاعية الكمالية. ارتفاع المؤشرات الدفاعية لا يُعدّ «كذباً متعمّداً»، بل إشارة لطيفة بأن بعض الفصول قد تعكس صورة مثالية أو متأثرة بالتسرّع.',
      en: 'Measures surface honesty, internal consistency across opposing item pairs, and defensive perfectionism. Elevated scores are never read as lying, only as a gentle signal that some chapters may reflect idealization or haste.',
    },
    epigraph: {
      ar: 'الصدق مع الذات لا يطلب كمالاً؛ بل شجاعةً للاعتراف بما يوجع ويُخفى.',
      en: 'Honesty asks not for perfection, only courage to acknowledge what quietly aches.',
    },
    frameworkName: {
      ar: 'مقياس الصدق والاتساق والمثالية الدفاعية (chapter_0 · VL-1 إلى VL-10)',
      en: 'Validity, Consistency & Defensive Perfectionism Scale (chapter_0 · VL-1 to VL-10)',
    },
    frameworkExplanation: {
      ar: 'يقوم الفصل 0 على ثلاثة أبعاد فرعية: الصدق الظاهري (surface_honesty)، والاتساق الداخلي (internal_consistency) عبر أزواج بنود متقابلة الصياغة (منها VL-3 مقابل EM-2، وVL-5 مقابل VL-6، وVL-7 مقابل VL-8، وVL-1 مقابل TS-1)، والدفاعية الكمالية (defensive_perfectionism).',
      en: 'Chapter 0 evaluates three subscales: surface honesty, internal consistency across opposing item pairs (VL-3 vs EM-2, VL-5 vs VL-6, VL-7 vs VL-8, and VL-1 vs TS-1), and defensive perfectionism.',
    },
    subscales: [
      {
        id: 'surface_honesty',
        label: { ar: 'الصدق الظاهري', en: 'Surface Honesty' },
        description: {
          ar: 'الميل لتقديم إجابات واقعية ومتوازنة دون تجميل مبالغ فيه.',
          en: 'Tendency to offer grounded, realistic answers without excessive smoothing.',
        },
        highSummary: {
          ar: 'شفافية ووضوح مرتفع في التعبير عن الاحتياجات والضعف الطبيعي.',
          en: 'High transparency and openness about everyday needs and human imperfection.',
        },
        balancedSummary: {
          ar: 'صدق واقعي متوازن مع تحفّظ طبيعي في بعض المواقف.',
          en: 'Balanced realism with ordinary caution in select situations.',
        },
        lowSummary: {
          ar: 'ميل للتحفّظ أو تجميل الصورة عند السؤال عن الأخطاء أو الاحتياج.',
          en: 'Tendency to hold back or polish impressions around mistakes or needs.',
        },
        selfImpact: {
          ar: 'يساعدك على رؤية ملامحك الحالية بوضوح قبل محاولة تطويرها.',
          en: 'Helps you see current patterns clearly before working to adjust them.',
        },
        familyImpact: {
          ar: 'يخفف الحاجة لإخفاء التوتر أو الاحتياج عن المقربين.',
          en: 'Reduces the pressure to conceal everyday strain or needs from close ones.',
        },
        socialImpact: {
          ar: 'يدعم علاقات أكثر واقعية وأقل استنزافاً لصورة «القوي دوماً».',
          en: 'Supports more grounded relationships free from constant perfection.',
        },
      },
      {
        id: 'internal_consistency',
        label: { ar: 'الاتساق الداخلي', en: 'Internal Consistency' },
        description: {
          ar: 'التوافق بين البنود المتقابلة الصياغة لكشف التسرّع أو التناقض أو التشتّت.',
          en: 'Agreement between opposing-phrased items to spot rushing, contradiction, or scatter.',
        },
        highSummary: {
          ar: 'انسجام قوي بين الإجابات المتقابلة يعكس قراءة متأنية ومستقرة.',
          en: 'Strong alignment across opposing items reflecting calm, attentive responding.',
        },
        balancedSummary: {
          ar: 'اتساق متوسط مع تفاوت محدود في بعض المواقف المتداخلة.',
          en: 'Moderate consistency with mild variance across overlapping prompts.',
        },
        lowSummary: {
          ar: 'تناقض أو تشتّت ملحوظ بين البنود المتقابلة قد ينتج عن التسرّع أو التردّد.',
          en: 'Noticeable contradiction across opposing pairs, possibly due to rushing or hesitation.',
        },
        selfImpact: {
          ar: 'يعزّز الثقة بنتائج الكتاب ويكشف إن كانت القراءة بحاجة لتأمّل أهدأ.',
          en: 'Strengthens confidence in your book reading or flags sections worth revisiting calmly.',
        },
        familyImpact: {
          ar: 'يوضح متى تختلف الصورة المعلنة عن المشاعر اليومية داخل الأسرة.',
          en: 'Clarifies when stated composure differs from everyday feelings at home.',
        },
        socialImpact: {
          ar: 'يُميّز بين التكيّف المستقر والاستجابات المتأثرة بضغط اللحظة.',
          en: 'Distinguishes steady patterns from moment-to-moment stress answers.',
        },
      },
      {
        id: 'defensive_perfectionism',
        label: { ar: 'الدفاعية الكمالية', en: 'Defensive Perfectionism' },
        description: {
          ar: 'محاولة إظهار صورة خالية تماماً من العيوب أو الضعف أو التأثّر الداخلي.',
          en: 'Trying to present a flawless image free from ordinary friction, error, or vulnerability.',
        },
        highSummary: {
          ar: 'ارتفاع ملحوظ للدفاعية الكمالية — يفعّل «تنبيه القراءة» في مقدمة الكتاب لمراجعة الفصول بأمثلة واقعية.',
          en: 'Elevated defensive perfectionism — triggers the Reading Alert to revisit chapters with concrete real-life examples.',
        },
        balancedSummary: {
          ar: 'ميل متوسط لإبراز التماسك والهدوء مع مساحة مقبولة للاعتراف بالضيق.',
          en: 'Moderate pull toward composure while still allowing room for ordinary discomfort.',
        },
        lowSummary: {
          ar: 'دفاعية كمالية منخفضة تسمح بقراءة هادئة وواقعية للجذور.',
          en: 'Low defensive perfectionism supporting a candid, grounded reading.',
        },
        selfImpact: {
          ar: 'تساعد هذه الطبقة على ملاحظة ما إذا كانت الإجابات تميل لتجميل الواقع كدرع نفسي.',
          en: 'Helps reveal whether answers lean toward smoothing over discomfort as protection.',
        },
        familyImpact: {
          ar: 'تُنبّه القارئ إلى أن غياب الصدمة المُعلنة لا يعني دوماً غياب الأثر الهادئ.',
          en: 'Reminds readers that claiming zero friction does not always mean zero quiet impact.',
        },
        socialImpact: {
          ar: 'تحمي مصداقية الكتاب الشخصي وتقترح إعادة القراءة بلطف دون أي حكم أو وصم.',
          en: 'Protects reading integrity and gently invites reflection without blame or stigma.',
        },
      },
    ],
    questions: [
      { id: 'VL-1', subscaleId: 'defensive_perfectionism', text: { ar: 'لم أشعر بأي توتر أو انزعاج أو غضب خلال سنوات طفولتي ومراهقتي.', en: 'I never felt any tension, upset, or anger during my childhood and adolescence.' } },
      { id: 'VL-2', subscaleId: 'defensive_perfectionism', text: { ar: 'أتعامل مع كل نقد أو إساءة بابتسامة وهدوء تام دون أي أثر داخلي.', en: 'I handle every criticism or slight with a smile and total calm with zero inner effect.' } },
      { id: 'VL-3', subscaleId: 'surface_honesty', reverse: true, text: { ar: 'لا أجد أي حرج في إظهار حاجتي للدعم أمام من يهمني.', en: 'I feel no discomfort showing my need for support to those who matter to me.' } },
      { id: 'VL-4', subscaleId: 'defensive_perfectionism', text: { ar: 'لم أُبالغ يوماً في حكمي على شخص في لحظة غضب.', en: 'I have never exaggerated my judgment of someone in a moment of anger.' } },
      { id: 'VL-5', subscaleId: 'surface_honesty', text: { ar: 'أعترف أحياناً بوجود تناقضات أو لحظات ضعف في ردود فعلي اليومية.', en: 'I sometimes admit contradictions or moments of weakness in my daily reactions.' } },
      { id: 'VL-6', subscaleId: 'surface_honesty', reverse: true, text: { ar: 'أُخفي أخطائي الشخصية حتى لا تتغيّر صورة الآخرين عني.', en: 'I hide my personal mistakes so others’ view of me does not change.' } },
      { id: 'VL-7', subscaleId: 'internal_consistency', text: { ar: 'أستطيع مراجعة مواقفي بهدوء حين أُدرك أنني تسرّعت في الحكم.', en: 'I can calmly review my stance when I realize I judged too quickly.' } },
      { id: 'VL-8', subscaleId: 'internal_consistency', reverse: true, text: { ar: 'أتمسّك برأيي الأول مهما ظهرت أدلة أو مشاعر تُبيّن أنني أخطأت.', en: 'I stick to my first opinion even when clear evidence or feelings show I erred.' } },
      { id: 'VL-9', subscaleId: 'internal_consistency', text: { ar: 'إجاباتي في هذا الاختبار تعكس واقعي الفعلي اليوم لا الصورة التي أتمنى أن يراها الناس.', en: 'My answers reflect my actual life today rather than the image I wish others to see.' } },
      { id: 'VL-10', subscaleId: 'defensive_perfectionism', text: { ar: 'حياتي وعلاقاتي خالية تقريباً من أي سوء فهم أو خيبة أمل متكرّرة.', en: 'My life and relationships are almost entirely free of recurring misunderstandings or disappointment.' } },
    ],
    exercises: [
      {
        id: 'ext-val-ex1',
        title: { ar: 'مراجعة هادئة لصدق الإجابات والأمثلة الواقعية', en: 'Gentle Honesty & Real-Life Examples Check' },
        duration: { ar: '5 دقائق', en: '5 minutes' },
        purpose: { ar: 'رصد ما قد يتقنّع بالمثالية أو «الهدوء الزائد» أو التسرّع في القراءة.', en: 'Notice where discomfort hides behind perfection or rushed answers.' },
        steps: [
          {
            ar: 'اختر بنداً واحداً أجبتَ عليه بأن الأمر «لا يؤثر أبداً»، واسأل نفسك: متى تأثّرتُ به ولو قليلاً؟',
            en: 'Pick one item answered as “never affects me” and ask gently: when did it affect me even slightly?',
          },
          {
            ar: 'دوّن مثالاً حياتياً واحداً قصيراً من آخر شهر يوضح رد فعلك الحقيقي بعيداً عن الصورة المثالية.',
            en: 'Write down one brief real example from the past month showing your genuine reaction beyond ideal poise.',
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
        ar: 'ارتفاع مؤشرات الدفاعية الكمالية أو انخفاض الاتساق الداخلي لا يُعدّ كذباً متعمّداً، بل يفعّل «تنبيه القراءة» لمراجعة الفصول بأمثلة واقعية.',
        en: 'High defensive perfectionism or low consistency is never judged as lying; it simply activates a gentle Reading Alert.',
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
        year: 'v1.1',
        title: { ar: 'الفصل 0: مقياس الصدق والاتساق والمثالية الدفاعية (10 بنود تحقق)', en: 'Chapter 0: Validity, Consistency & Defensive Perfectionism Scale (10 items)' },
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
