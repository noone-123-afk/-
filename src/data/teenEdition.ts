import type { BilingualText, Language, SexOption } from '../types/platform.ts';
import {
  formatGenderText,
  getTeenGenderExamples,
  pickByGender,
} from '../utils/genderPhrasing.ts';
import type { TeenIllustrationKey } from '../utils/teenIllustrations.ts';

export interface TeenChapterPack {
  chapterId: string;
  chapterNumber: number;
  badge: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  contextNote: BilingualText;
  companionNote: BilingualText;
  illustrationKey: TeenIllustrationKey;
  linkBodyExercise?: boolean;
  linkBullying?: boolean;
}

interface RawTeenChapterTemplate {
  chapterId: string;
  chapterNumber: number;
  badge: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  contextNote: BilingualText;
  companionNote: BilingualText;
  illustrationKey: TeenIllustrationKey;
  linkBodyExercise?: boolean;
  linkBullying?: boolean;
}

/**
 * Adaptation layer covering Chapters 0–14 (plus core developmental IDs)
 * for ageCohort === 'adolescent' (ages 13–17). Keeps ALL_CHAPTERS numbering intact.
 */
const TEEN_CHAPTER_TEMPLATES: Record<string, RawTeenChapterTemplate> = {
  'ext-validity': {
    chapterId: 'ext-validity',
    chapterNumber: 0,
    badge: { ar: 'الفصل 0 · نسخة المراهقين', en: 'Chapter 0 · Teen Edition' },
    title: { ar: 'بوصلة الصدق والاتساق (دون مثالية مصطنعة)', en: 'Honesty & Consistency Compass' },
    subtitle: {
      ar: 'تحقّق هادئ يراعي أن التناقض أو الخطأ جزء طبيعي من سنوات المراهقة',
      en: 'A calm check that treats mixed feelings and mistakes as normal teen reality',
    },
    contextNote: {
      ar: 'لا توجد درجات «مطلوبة» هنا؛ الإجابة الصادقة أهم بكثير من إظهار صورة مثالية أمام {{yourself}} أو الآخرين.',
      en: 'There are no “right” scores here—honesty matters far more than performing perfection.',
    },
    companionNote: {
      ar: '{{remember}}: هذا المقياس ليس امتحاناً مدرسياً ولا يكشف أسرارك؛ بل يحمي دقّة كتابك الشخصي فقط.',
      en: 'Remember: this is not a school exam—it simply keeps your personal book accurate and grounded.',
    },
    illustrationKey: 'teen_identity_compass',
  },
  childhood: {
    chapterId: 'childhood',
    chapterNumber: 1,
    badge: { ar: 'الفصل 1 · جذور النشأة', en: 'Chapter 1 · Early Roots' },
    title: { ar: 'سنوات النشأة ومصادر الأمان الأولى', en: 'Early Years & First Anchors of Safety' },
    subtitle: {
      ar: 'قراءة متوازنة لما شكّل بداياتك دون لوم النفس أو الأسرة',
      en: 'A balanced look at early foundations without blaming yourself or family',
    },
    contextNote: {
      ar: 'نستعرض هذه الذكريات بوعي ناضج وبحق كامل في التخطي لأي بند يبدو حساساً {{forYou}}.',
      en: 'Explore early memories at your own pace with full permission to skip anything sensitive.',
    },
    companionNote: {
      ar: 'بداياتنا تؤثّر علينا لكنها لا تقفّل مستقبلنا؛ {{you}} قادر على بناء مسار {{calm}} ومتوازن.',
      en: 'Beginnings influence us without locking our future—you keep shaping your own steady path.',
    },
    illustrationKey: 'teen_growth_path',
  },
  'ext-ec': {
    chapterId: 'ext-ec',
    chapterNumber: 2,
    badge: { ar: 'الفصل 2 · المناخ الأسري', en: 'Chapter 2 · Home Climate' },
    title: { ar: 'البيئة الأسرية والقدرة على التنبؤ والأمان', en: 'Family Climate & Everyday Predictability' },
    subtitle: {
      ar: 'فهم كيف انعكس إيقاع البيت على شعورك بالهدوء والاعتماد على الذات',
      en: 'Understanding how home rhythms shaped steadiness and self-trust',
    },
    contextNote: {
      ar: 'البيوت البشرية ليست مثالية، والوعي الهادئ يساعد على التمييز بين ما يستحق الاستمرار وما يحتاج حدوداً لطيفة.',
      en: 'No family is perfect; calm awareness separates what supports you from what needs healthy limits.',
    },
    companionNote: {
      ar: 'يمكنكَ تقدير محبّة أسرتكَ والاحتفاظ بمساحتكَ الشخصية الناضجة في الوقت نفسه.',
      en: 'You can appreciate family care while growing your own healthy space and voice.',
    },
    illustrationKey: 'teen_growth_path',
  },
  personality: {
    chapterId: 'personality',
    chapterNumber: 3,
    badge: { ar: 'الفصل 3 · الطباع والسمات', en: 'Chapter 3 · Personal Traits' },
    title: { ar: 'خريطة طباعك بين البيت والمدرسة والأصدقاء', en: 'Your Trait Map Across Home, School & Peers' },
    subtitle: {
      ar: 'اكتشاف ميولك الطبيعية في الطاقة والفضول والتنظيم دون قوالب ضيقة',
      en: 'Exploring your natural energy, curiosity, and focus beyond rigid labels',
    },
    contextNote: {
      ar: 'شخصيتك في المراهقة لا تزال تتشكّل وتتوسّع؛ ما تراه اليوم بداية جميلة لا حكماً نهائياً.',
      en: 'Your personality is still unfolding—today’s portrait is a starting map, never a fixed box.',
    },
    companionNote: {
      ar: 'لا تحتاج لتقليد أكثر الزملاء ضجيجاً؛ قوّتك الحقيقية تنبع من {{yourPace}} ووضوحك.',
      en: 'You never need to mimic the loudest peer—real strength grows from your own rhythm.',
    },
    illustrationKey: 'teen_identity_compass',
    linkBodyExercise: true,
  },
  'emotional-intelligence': {
    chapterId: 'emotional-intelligence',
    chapterNumber: 4,
    badge: { ar: 'الفصل 4 · الوعي العاطفي', en: 'Chapter 4 · Emotional Clarity' },
    title: { ar: 'قراءة المشاعر المتقلّبة وإدارة الضغط اليومي', en: 'Reading Shifting Emotions & Daily Stress' },
    subtitle: {
      ar: 'أدوات عملية لفهم الغضب والإحراج وتقلّب المزاج في عالم المدرسة والشاشات',
      en: 'Practical skills for frustration, self-consciousness, and mood swings online and off',
    },
    contextNote: {
      ar: 'تقلّب المزاج في هذه المرحلة أمر بيولوجي ونفسي طبيعي تماماً؛ المهم كيف تنصت للرسالة خلف الشعور.',
      en: 'Mood shifts are naturally amplified in teen years; skill lies in hearing the signal behind the feeling.',
    },
    companionNote: {
      ar: 'حين {{feel}} بالتوتر أو الضيق، {{pause}} وتذكّر أن الشعور موجة تمرّ وليس هويتك الكاملة.',
      en: 'When tension spikes, pause gently—feelings are waves passing through, never your whole identity.',
    },
    illustrationKey: 'teen_digital_detox',
    linkBodyExercise: true,
  },
  adolescence: {
    chapterId: 'adolescence',
    chapterNumber: 5,
    badge: { ar: 'الفصل 5 · محور الهوية', en: 'Chapter 5 · Identity Core' },
    title: { ar: 'تشكّل الهوية، الاستقلالية، وتقبّل التغيّرات الجسدية', en: 'Forming Identity, Autonomy & Body Changes' },
    subtitle: {
      ar: 'قلب نسخة المراهقين: بين ضغط الأقران والمنصات الرقمية والتصالح مع الجسد',
      en: 'Heart of the teen edition: peer pressure, digital feeds, and grounded body respect',
    },
    contextNote: {
      ar: 'يرتبط هذا الفصل مباشرة بمحور **تقبّل التغيّرات الجسدية والعيوب الجسدية والرياضة كروتين حياة** وبملحق **مناهضة التنمر**.',
      en: 'Directly connected to the **Body Changes & Movement Axis** and the **Teen Bullying Supplement**.',
    },
    companionNote: {
      ar: '{{yourDignity}} وهويتك تنمو بالوعي والاختيار الهادئ، لا بمحاكاة الصور المفلترة أو إرضاء المجموعات العابرة.',
      en: 'Identity grows through conscious choice—never by copying filtered images or chasing passing approval.',
    },
    illustrationKey: 'teen_body_balance',
    linkBodyExercise: true,
    linkBullying: true,
  },
  'ext-em': {
    chapterId: 'ext-em',
    chapterNumber: 6,
    badge: { ar: 'الفصل 6 · الموازنة الانفعالية', en: 'Chapter 6 · Emotional Regulation' },
    title: { ar: 'التوازن الانفعالي بين الدراسة والضغوط الرقمية', en: 'Emotional Balance Under School & Digital Pressure' },
    subtitle: {
      ar: 'الانتقال من ردّ الفعل السريع إلى استجابة هادئة تحفظ طاقتك وعلاقاتك',
      en: 'Moving from impulsive reactions to calm responses that protect energy and relationships',
    },
    contextNote: {
      ar: 'الرسائل المستفزة وضغط الامتحانات يختبران الهدوء؛ الاستراحة القصيرة والحركة الخفيفة تعيد التوازن فوراً.',
      en: 'Sharp texts and exam weeks test patience—short pauses and light movement reset clarity fast.',
    },
    companionNote: {
      ar: 'تنظيم الشعور لا يعني كبته، بل منحه مساحة آمنة قبل اتخاذ قرار أو إرسال ردّ.',
      en: 'Regulation never means bottling feelings—it means choosing space before you reply.',
    },
    illustrationKey: 'teen_digital_detox',
    linkBodyExercise: true,
  },
  attachment: {
    chapterId: 'attachment',
    chapterNumber: 7,
    badge: { ar: 'الفصل 7 · العلاقات والأقران', en: 'Chapter 7 · Bonds & Peers' },
    title: { ar: 'الصداقات الصحية، الأسرة، والحدود الواضحة', en: 'Healthy Friendships, Family & Clear Boundaries' },
    subtitle: {
      ar: 'كيف تبني انتماءً محترماً دون التنازل عن كرامتك أو قبول السخرية',
      en: 'Building real belonging without trading away your dignity or accepting mockery',
    },
    contextNote: {
      ar: 'كيّفنا هذا الفصل ليعكس علاقات الأسرة والأصدقاء وبيئة المدرسة والمنصات الرقمية دون قفز مبكر.',
      en: 'Adapted to family, friendships, school life, and digital groups at an age-appropriate pace.',
    },
    companionNote: {
      ar: 'الصديق الحقيقي يفرح بتطوّرك ولا يجعل {{yourself}} موضع مقارنة أو إقصاء.',
      en: 'Real friends welcome your growth and never keep you small with mockery or exclusion.',
    },
    illustrationKey: 'teen_acceptance_card',
    linkBullying: true,
  },
  'ext-pr': {
    chapterId: 'ext-pr',
    chapterNumber: 8,
    badge: { ar: 'الفصل 8 · الضغط والتوقّعات', en: 'Chapter 8 · Expectations' },
    title: { ar: 'موازنة توقّعات الأسرة والأقران مع طموحك الشخصي', en: 'Balancing Family, Peer & Personal Expectations' },
    subtitle: {
      ar: 'التمييز بين النصيحة المحبّة وبين الضغط الذي يخنق فضولك وثقتك',
      en: 'Distinguishing caring guidance from heavy pressure that drains confidence',
    },
    contextNote: {
      ar: 'التحاور الهادئ مع الأهل حول أحلامك واهتماماتك يقلل التوتر ويمنحك مساحة ناضجة للتجرّب.',
      en: 'Calm dialogue about your interests lowers friction and earns wider room to explore.',
    },
    companionNote: {
      ar: 'يحقّ {{forYou}} أن تسأل وتتعلّم وتعدّل خطتك دون أن تصف نفسك بالفشل.',
      en: 'You are allowed to adjust your plan while learning—it is progress, never failure.',
    },
    illustrationKey: 'teen_identity_compass',
  },
  coping: {
    chapterId: 'coping',
    chapterNumber: 9,
    badge: { ar: 'الفصل 9 · المرونة والتكيّف', en: 'Chapter 9 · Coping & Resilience' },
    title: { ar: 'أدوات التكيّف اليومي والرياضة والنوم كدعم نفسي', en: 'Daily Coping, Movement & Sleep as Anchors' },
    subtitle: {
      ar: 'استراتيجيات واقعية لمواجهة الإرهاق والامتحانات وضجيج المقارنات',
      en: 'Realistic strategies for fatigue, exam weeks, and comparison noise',
    },
    contextNote: {
      ar: 'الرياضة الواقعية المعتدلة والنوم المنتظم أقوى أدوات تهدئة العقل والجسد في سن المراهقة.',
      en: 'Regular enjoyable movement and steady sleep remain two strongest anchors for teen mood.',
    },
    companionNote: {
      ar: '{{choose}} اليوم عادة صغيرة واحدة (مشي ١٥ دقيقة أو كتم إشعارات الليل) وراقب أثرها.',
      en: 'Pick one small anchor today—a 15-minute walk or silent phone bedtime—and notice the shift.',
    },
    illustrationKey: 'teen_movement_week',
    linkBodyExercise: true,
  },
  'ext-ab': {
    chapterId: 'ext-ab',
    chapterNumber: 10,
    badge: { ar: 'الفصل 10 · الثقة والحدود', en: 'Chapter 10 · Trust & Boundaries' },
    title: { ar: 'الثقة بالنفس وبناء حدود رقمية وشخصية صحية', en: 'Self-Trust & Healthy Digital/Personal Limits' },
    subtitle: {
      ar: 'كيف تقول «لا» بهدوء وتحمي خصوصيتك ووقتك دون عزلة أو عدوان',
      en: 'Saying a calm “no” and protecting your privacy without anger or isolation',
    },
    contextNote: {
      ar: 'يرتبط هذا الفصل بحماية الخصوصية على المنصات والوعي بالمؤشرات المبكرة للتنمر أو الاستغلال العاطفي.',
      en: 'Connects to online privacy, respectful texting, and recognizing early bullying cues.',
    },
    companionNote: {
      ar: 'حدودك ليست جداراً يمنع الصداقة؛ إنها بوابة تحافظ على احترامك المتبادل.',
      en: 'Boundaries are never cold walls—they are clear gates protecting mutual respect.',
    },
    illustrationKey: 'teen_digital_detox',
    linkBullying: true,
  },
  values: {
    chapterId: 'values',
    chapterNumber: 11,
    badge: { ar: 'الفصل 11 · القيم والمعنى', en: 'Chapter 11 · Values & Purpose' },
    title: { ar: 'قيمك الشخصية، احترام الجسد، والمعنى اليومي', en: 'Personal Values, Body Respect & Everyday Meaning' },
    subtitle: {
      ar: 'تحديد المبادئ التي تختارها بإرادتك بعيداً عن تقليد «الترند» أو الخوف',
      en: 'Choosing principles deliberately rather than copying trends out of pressure',
    },
    contextNote: {
      ar: 'حين تستند ثقتك إلى قيمك (الصدق، الاحترام، اللطف، الشجاعة) تخف سطوة تعليقات المظهر والمقارنة.',
      en: 'When confidence rests on values, passing appearance comments lose their grip.',
    },
    companionNote: {
      ar: '{{write}} ثلاث قيم لا تتنازل عنها؛ ستصبح بوصلتك في الصداقة والدراسة والمنصات.',
      en: 'Name three core values—they become your quiet compass in friendships, study, and online life.',
    },
    illustrationKey: 'teen_acceptance_card',
    linkBodyExercise: true,
  },
  'ext-ds': {
    chapterId: 'ext-ds',
    chapterNumber: 12,
    badge: { ar: 'الفصل 12 · أنماط الدفاع', en: 'Chapter 12 · Protective Habits' },
    title: { ar: 'فهم حيل الدفاع اليومية (الانسحاب، الكمال، المقارنة)', en: 'Noticing Everyday Guards (Withdrawal, Perfection)' },
    subtitle: {
      ar: 'استبدال النقد الذاتي القاسي بوعي هادئ ومرونة واقعية',
      en: 'Trading harsh perfectionism and withdrawal for calm flexibility',
    },
    contextNote: {
      ar: 'الانسحاب المؤقت أو إخفاء العيوب محاولة لحماية الذات، لا ضعفاً؛ ويمكن تطويرها نحو أسلوب أهدأ.',
      en: 'Pulling back or hiding flaws started as self-protection—never weakness—and can evolve gently.',
    },
    companionNote: {
      ar: 'أنت تستحق التقدير أثناء المحاولة والتعلّم، لا فقط حين تصل إلى صورة مثالية.',
      en: 'You deserve kindness while learning, never only after hitting perfection.',
    },
    illustrationKey: 'teen_body_balance',
    linkBodyExercise: true,
  },
  'trauma-reflection': {
    chapterId: 'trauma-reflection',
    chapterNumber: 13,
    badge: { ar: 'الفصل 13 · مساحة اختيارية آمنة', en: 'Chapter 13 · Optional Safe Space' },
    title: { ar: 'التأمل الآمن في المواقف المرهقة ومصادر الدعم', en: 'Safe Reflection on Tough Moments & Support' },
    subtitle: {
      ar: 'محتوى اختياري بلغة لطيفة مع أولوية التهدئة وطلب الدعم الموثوق',
      en: 'Optional gentle framing centered on grounding and trusted adult/counselor support',
    },
    contextNote: {
      ar: 'يمكنك تخطي أي سؤال يثير ضيقاً، كما يتكامل هذا الفصل مع بطاقة الأمان والإحالة في ملحق مناهضة التنمر.',
      en: 'Skip any item freely; complements the Safety & Referral Card in the teen bullying module.',
    },
    companionNote: {
      ar: '{{notAlone}}؛ طلب دعم مرشد مدرسي أو بالغ موثوق عند تكرار الضيق خطوة وعي وشجاعة.',
      en: 'You are never alone—reaching out to a school counselor or safe adult is smart courage.',
    },
    illustrationKey: 'teen_digital_detox',
    linkBullying: true,
  },
  'ext-ts': {
    chapterId: 'ext-ts',
    chapterNumber: 13,
    badge: { ar: 'الفصل 13 · مؤشر التوتر الآمن', en: 'Chapter 13 · Stress Check' },
    title: { ar: 'فرز الضغط النفسي الآمن وخطة التهدئة الفورية', en: 'Gentle Stress Check & Immediate Grounding' },
    subtitle: {
      ar: 'تحديد متى يكون الموقف محتملاً ومتى يستحق مساعدة بالغ أو مختص',
      en: 'Knowing when stress is manageable and when to invite trusted help',
    },
    contextNote: {
      ar: 'مؤشر تثقيفي غير تشخيصي يحرس سلامتك ويعطيك خطوات تهدئة عملية قابلة للتطبيق.',
      en: 'A non-diagnostic educational check offering real-time calming options and safe referrals.',
    },
    companionNote: {
      ar: 'عند الشعور باستنزاف متواصل لأيام أو أسابيع، تحدث مع مرشد أو ولي أمر موثوق.',
      en: 'If heaviness lingers for weeks, talk calmly with a counselor, guardian, or trusted adult.',
    },
    illustrationKey: 'teen_growth_path',
    linkBullying: true,
  },
  adulthood: {
    chapterId: 'adulthood',
    chapterNumber: 14,
    badge: { ar: 'الفصل 14 · خريطة المستقبل', en: 'Chapter 14 · Future Compass' },
    title: { ar: 'الاستعداد للمستقبل، القرارات الدراسية، وروتين الحياة المتوازن', en: 'Preparing for Future Choices & Balanced Routines' },
    subtitle: {
      ar: 'دمج الهوية والقيم وتقبّل الجسد والحركة في خطة واقعية للشهور القادمة',
      en: 'Integrating identity, values, body respect, and movement into a real next-step plan',
    },
    contextNote: {
      ar: 'بدلاً من مسؤوليات الرشد الكاملة، يركّز هذا الفصل للمراهقين على اختيار المهارات والدراسة والعادات الصحية.',
      en: 'Tailored to study choices, emerging independence, and sustainable everyday habits.',
    },
    companionNote: {
      ar: 'خطواتك الصغيرة اليوم — في الدراسة والحركة واحترام الحدود — ترسم مستقبلاً تشعر فيه بالفخر والهدوء.',
      en: 'Steady habits today in study, movement, and boundaries shape a future you can trust.',
    },
    illustrationKey: 'teen_growth_path',
    linkBodyExercise: true,
    linkBullying: true,
  },
};

export const TEEN_COVERED_CHAPTER_NUMBERS = Array.from({ length: 15 }, (_, i) => i);

export function getTeenChapterPack(
  chapterId: string,
  sex?: SexOption,
): TeenChapterPack | null {
  const tpl = TEEN_CHAPTER_TEMPLATES[chapterId];
  if (!tpl) return null;
  return {
    chapterId: tpl.chapterId,
    chapterNumber: tpl.chapterNumber,
    badge: formatGenderText(tpl.badge, sex),
    title: formatGenderText(tpl.title, sex),
    subtitle: formatGenderText(tpl.subtitle, sex),
    contextNote: formatGenderText(tpl.contextNote, sex),
    companionNote: formatGenderText(tpl.companionNote, sex),
    illustrationKey: tpl.illustrationKey,
    linkBodyExercise: tpl.linkBodyExercise,
    linkBullying: tpl.linkBullying,
  };
}

export function getTeenGuideOverview(lang: Language, sex?: SexOption) {
  const examples = getTeenGenderExamples(sex);
  return {
    badge: examples.addressBadge[lang],
    title: pickByGender(sex, {
      female: {
        ar: 'دليل رحلة المراهقات (13–17 سنة): الهوية، الجسد، والحدود الواعية',
        en: 'Teen Girls Guide (Ages 13–17): Identity, Body & Conscious Boundaries',
      },
      male: {
        ar: 'دليل رحلة المراهقين (13–17 سنة): الهوية، الجسد، والحدود الواعية',
        en: 'Teen Boys Guide (Ages 13–17): Identity, Body & Conscious Boundaries',
      },
      neutral: {
        ar: 'دليل رحلة المراهقين (13–17 سنة): الهوية، الجسد، والحدود الواعية',
        en: 'Teen Edition Guide (Ages 13–17): Identity, Body & Conscious Boundaries',
      },
    })[lang],
    intro: pickByGender(sex, {
      female: {
        ar: 'صُمّمت هذه النسخة لتخاطبكِ بوضوح واحترام لاستقلاليتكِ دون أحكام جاهزة أو تشخيص طبي. تشمل الفصول الأساسية 0–14 مضافاً إليها محور التغيّرات الجسدية والرياضة وملحق مناهضة التنمر المستقل.',
        en: 'This edition speaks to you with respect for your autonomy—never judgment or medical labels. It spans Chapters 0–14 plus the Body Changes & Movement Axis and the standalone Teen Bullying Supplement.',
      },
      male: {
        ar: 'صُمّمت هذه النسخة لتخاطبكَ بوضوح واحترام لاستقلاليتكَ دون أحكام جاهزة أو تشخيص طبي. تشمل الفصول الأساسية 0–14 مضافاً إليها محور التغيّرات الجسدية والرياضة وملحق مناهضة التنمر المستقل.',
        en: 'This edition speaks to you with respect for your autonomy—never judgment or medical labels. It spans Chapters 0–14 plus the Body Changes & Movement Axis and the standalone Teen Bullying Supplement.',
      },
      neutral: {
        ar: 'صُمّمت هذه النسخة بلغة ناضجة تحترم استقلاليتك دون أحكام جاهزة أو تشخيص طبي، وتغطي الفصول 0–14 مع محور التغيّرات الجسدية والرياضة وملحق مناهضة التنمر المستقل.',
        en: 'This edition uses calm, autonomy-respecting wording with zero clinical labels, spanning Chapters 0–14 plus the Body Changes & Movement Axis and the standalone Teen Bullying Supplement.',
      },
    })[lang],
    highlights: [
      {
        ar: 'الفصول 0–14 مكيّفة لواقع المدرسة والأقران والمنصات الرقمية.',
        en: 'Chapters 0–14 adapted to school, peers, and digital life.',
      },
      {
        ar: 'محور مستقل: تقبّل التغيّرات الجسدية والعيوب الجسدية والرياضة كروتين حياة (3 أبعاد + 3 تمارين عملية).',
        en: 'Dedicated axis: Body Changes, Self-Acceptance & Movement as Lifestyle (3 subscales + 3 exercises).',
      },
      {
        ar: 'ملحق مستقل: مناهضة التنمر الحضوري والرقمي مع بطاقة الأمان والإحالة.',
        en: 'Standalone supplement: In-person & digital bullying prevention with Safety & Referral Card.',
      },
    ],
    genderExamples: examples,
  };
}
