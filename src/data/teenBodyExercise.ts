import type {
  BilingualText,
  Language,
  LikertValue,
  SexOption,
} from '../types/platform.ts';
import {
  computeChildPositiveChapterScore,
  type ChildChapterScoreResult,
  type ChildQuestionDef,
  type ChildSubscaleDef,
} from './childChapterTypes.ts';
import {
  applyGenderTokens,
  formatGenderText,
  getTeenGenderExamples,
  pickByGender,
  type TeenGenderExamples,
} from '../utils/genderPhrasing.ts';

export const TEEN_BODY_EXERCISE_ID = 'teen_body_exercise' as const;
export const BODY_IMAGE_EXERCISE_ID = 'body_image_exercise' as const;
export const TEEN_BODY_EXERCISE_SCHEMA_KEY = 'TEEN_BODY_EXERCISE_V1' as const;

export type TeenBodySubscaleId =
  | 'body_changes_acceptance'
  | 'physical_flaws_self_acceptance'
  | 'exercise_as_lifestyle';

export const TEEN_BODY_SUBSCALE_ORDER: TeenBodySubscaleId[] = [
  'body_changes_acceptance',
  'physical_flaws_self_acceptance',
  'exercise_as_lifestyle',
];

export interface TeenWeeklyScheduleSlot {
  day: BilingualText;
  suggestedType: BilingualText;
  duration: BilingualText;
  intensity: BilingualText;
}

export interface TeenPracticalExercise {
  id: 'weekly_movement_schedule' | 'digital_comparison_challenge' | 'full_acceptance_card';
  illustrationKey: 'teen_movement_week' | 'teen_digital_detox' | 'teen_acceptance_card';
  title: BilingualText;
  duration: BilingualText;
  goal: BilingualText;
  steps: BilingualText[];
  writePrompt: BilingualText;
  scheduleTemplate?: TeenWeeklyScheduleSlot[];
}

export interface TeenBodyValidityCheck {
  consistencyScore100: number | null;
  contradictionCount: number;
  extremeUniformAlert: boolean;
  note: BilingualText;
}

export interface TeenBodyExerciseScoreResult
  extends ChildChapterScoreResult<TeenBodySubscaleId> {
  validity: TeenBodyValidityCheck;
  genderExamples: TeenGenderExamples;
}

export const TEEN_BODY_SUBSCALES: Record<
  TeenBodySubscaleId,
  ChildSubscaleDef<TeenBodySubscaleId>
> = {
  body_changes_acceptance: {
    id: 'body_changes_acceptance',
    label: {
      ar: 'تقبّل التغيّرات الجسدية والتصالح معها',
      en: 'Accepting Physical Changes',
    },
    description: {
      ar: 'فهم أن تغيّرات الطول والشكل والصوت والبشرة والطاقة جزء طبيعي من النضج لا سبباً للخجل.',
      en: 'Viewing changes in height, shape, voice, skin, and energy as natural growth rather than shame.',
    },
    highNote: {
      ar: 'تظهر مرونة ناضجة وتصالحاً صحياً مع وتيرة نمو {{yourBody}} دون مقارنة قاسية.',
      en: 'You show steady, grounded acceptance of how your body changes at its own pace.',
    },
    moderateNote: {
      ar: 'تتفهم طبيعة المرحلة في أغلب الأوقات، وقد يفيدك تخفيف الضغط عند أيام المقارنة أو التعب.',
      en: 'You understand these changes most days; gentle reminders help on high-comparison days.',
    },
    lowNote: {
      ar: 'قد تسبب التغيّرات الجسدية توتراً أو خجلاً الآن. {{remember}}: كل الأجساد تنمو بإيقاع مختلف ومشروع.',
      en: 'Physical changes feel stressful right now. Remember: healthy bodies grow on unique timelines.',
    },
  },
  physical_flaws_self_acceptance: {
    id: 'physical_flaws_self_acceptance',
    label: {
      ar: 'التعايش الصحي مع العيوب الجسدية وتقبّل الذات',
      en: 'Healthy Coexistence With Flaws',
    },
    description: {
      ar: 'القدرة على رؤية ما لا يعجب في الشكل دون السماح له بإلغاء القيمة الشخصية أو الهروب من الناس.',
      en: 'Noticing perceived flaws without letting them erase self-worth or push you into hiding.',
    },
    highNote: {
      ar: 'تفصل بوعي رائع بين ملامح الشكل وبين قيمتك الكاملة كإنسان، ولا ترضخ لمعايير الفلاتر.',
      en: 'You cleanly separate appearance details from your full human worth beyond filtered ideals.',
    },
    moderateNote: {
      ar: 'تملك وعياً جيداً، مع لحظات عابرة يعلو فيها صوت النقد تجاه مظهر {{yourself}}.',
      en: 'Solid foundation overall, with occasional moments where inner appearance criticism gets loud.',
    },
    lowNote: {
      ar: 'النقد الذاتي حول المظهر مرهق فعلاً. ميثاق التقبّل الكامل وتحدي فصل المقارنة خطوتان عمليتان {{forYou}}.',
      en: 'Appearance self-criticism is exhausting. The Acceptance Charter and Comparison Reset offer calm relief.',
    },
  },
  exercise_as_lifestyle: {
    id: 'exercise_as_lifestyle',
    label: {
      ar: 'الرياضة كروتين حياة مستدام',
      en: 'Movement as a Life Routine',
    },
    description: {
      ar: 'النظر إلى الحركة والرياضة كغذاء للمزاج والطاقة والنوم لا كعقاب أو هوس بالمظهر.',
      en: 'Seeing movement as nourishment for mood, focus, and sleep—never as punishment or obsession.',
    },
    highNote: {
      ar: 'تربط الحركة بروتين حياة ممتع ومرن يعزز {{yourPeace}} وصحتك الجسدية بتوازن.',
      en: 'You treat movement as an enjoyable, flexible routine supporting mood and everyday energy.',
    },
    moderateNote: {
      ar: 'تحاول الحفاظ على النشاط، وقد تساعدك خطة حركة أسبوعية واقعية وبسيطة على الاستمرارية.',
      en: 'Good momentum—a simple realistic weekly movement plan can make consistency effortless.',
    },
    lowNote: {
      ar: 'لا تحتاج إلى تمارين شاقة! خطوات صغيرة ممتعة (١٠–١٥ دقيقة) تبني عادة حياة مريحة وواقعية.',
      en: 'No extreme workouts needed—short 10–15 minute sessions build a sustainable, joyful habit.',
    },
  },
};

export const TEEN_BODY_QUESTIONS: ChildQuestionDef<TeenBodySubscaleId>[] = [
  // Subscale 1: body_changes_acceptance
  {
    id: 'TBE-01',
    subscaleId: 'body_changes_acceptance',
    reverse: false,
    situationTag: { ar: 'وعي بالنمو', en: 'Growth Awareness' },
    text: {
      ar: 'أتفهم أن تغيّرات الطول أو الشكل أو البشرة أو الصوت في هذه المرحلة طبيعية ومؤقتة وتحدث بوتيرة مختلفة لكل شخص.',
      en: 'I understand that shifts in height, shape, skin, or voice are natural and unfold on unique timelines.',
    },
    eduComment: {
      high: {
        ar: 'وعي ممتاز! إدراك طبيعة النمو يحميك من التوتر واللوم غير المبرر.',
        en: 'Strong perspective! Seeing growth as natural protects against unnecessary worry.',
      },
      moderate: {
        ar: 'خطوة طيبة؛ تكرار هذه الحقيقة في أيام التقلّب يخفف أثر المقارنة.',
        en: 'Good foundation—revisiting this truth helps on high-self-conscious days.',
      },
      low: {
        ar: 'لا أحد ينمو بنفس السرعة أو الشكل. {{yourBody}} يتطوّر بطبيعته وليس فيه عطل.',
        en: 'Nobody grows at the same pace. Your body is adapting naturally—not failing.',
      },
      skipped: {
        ar: 'هذا البند تربوي غير تشخيصي؛ يمكنك العودة إليه حين تشعر بالراحة.',
        en: 'Educational non-diagnostic reflection—skipping anytime is totally okay.',
      },
    },
  },
  {
    id: 'TBE-02',
    subscaleId: 'body_changes_acceptance',
    reverse: true,
    situationTag: { ar: 'ضغط التغيّر', en: 'Change Pressure' },
    text: {
      ar: 'أشعر بالخجل الشديد من تغيّرات جسدي الحالية وأفضّل إخفاءها أو تجنّب الأنشطة والصور بسببها.',
      en: 'I feel deep shame about my current body changes and avoid activities or photos because of them.',
    },
    eduComment: {
      high: {
        ar: 'مطمئن جداً أنك لا تسمح للخجل بحرمانك من الاستمتاع بيومك والأنشطة التي تحبها.',
        en: 'Reassuring that embarrassment does not keep you from everyday life and fun.',
      },
      moderate: {
        ar: 'التردّد أحياناً أمر مفهوم؛ ابدأ بمشاركة مريحة مع أشخاص يحترمونك.',
        en: 'Occasional hesitation is common; start in safe spaces with respectful people.',
      },
      low: {
        ar: 'الاختباء لا يمنح راحة طويلة. {{remember}}: قيمتك أكبر بكثير من أي تغيّر عابر في المظهر.',
        en: 'Hiding rarely brings peace. Remember: your worth is far wider than passing changes.',
      },
      skipped: {
        ar: 'حقك الكامل في تخطي أي سؤال حساس حول المظهر.',
        en: 'Always okay to skip sensitive appearance items.',
      },
    },
  },
  {
    id: 'TBE-03',
    subscaleId: 'body_changes_acceptance',
    reverse: false,
    situationTag: { ar: 'احترام الجسد', en: 'Body Respect' },
    text: {
      ar: 'أعامل جسدي باحترام عبر النوم والطعام المتوازن حتى في الأيام التي لا أكون فيها راضياً تماماً عن شكلي.',
      en: 'I treat my body with respect through sleep and balanced meals even on days I dislike how I look.',
    },
    eduComment: {
      high: {
        ar: 'نضج حقيقي! الرعاية لا تنتظر «الرضا المثالي» عن المرآة.',
        en: 'Real maturity! Basic care never needs to wait for a perfect mirror day.',
      },
      moderate: {
        ar: 'تحاول جيداً؛ خطوة واحدة ثابتة (مثل النوم الكافي) تعيد التوازن بسرعة.',
        en: 'Solid effort; one steady anchor like regular sleep resets your energy fast.',
      },
      low: {
        ar: 'حين يضيق الصدر من الشكل، تبقى الرعاية الهادئة أفضل هدية تعيد لطاقتك استقرارها.',
        en: 'Even on tough appearance days, gentle care keeps your energy steady and kind.',
      },
      skipped: {
        ar: 'يمكنك مراجعة عادات الرعاية اليومية لاحقاً بهدوء.',
        en: 'Feel free to revisit daily care reflections anytime.',
      },
    },
  },
  {
    id: 'TBE-04',
    subscaleId: 'body_changes_acceptance',
    reverse: true,
    situationTag: { ar: 'مقارنة النمو', en: 'Growth Comparison' },
    text: {
      ar: 'أقارن طولي أو وزني أو نضجي الجسدي بأصدقائي باستمرار فأشعر أنني أقل منهم.',
      en: 'I constantly compare my height, weight, or growth pace to peers and feel inferior.',
    },
    eduComment: {
      high: {
        ar: 'موقف متوازن يحميك من استنزاف المقارنة اليومية.',
        en: 'Healthy steadiness that shields you from constant comparison fatigue.',
      },
      moderate: {
        ar: 'المقارنة تزور الكثيرين أحياناً؛ سمّها بهدوء وعد إلى إيقاعك الشخصي.',
        en: 'Comparison visits almost everyone; name it calmly and return to your lane.',
      },
      low: {
        ar: 'المقارنة مع وتيرة غيرك تسرق ثقتك دون فائدة؛ جسمك يكتب قصته الخاصة.',
        en: 'Comparing timelines steals joy without helping; your growth follows its own rhythm.',
      },
      skipped: {
        ar: 'جرّب تمرين «تحدي المقارنة الرقمية» إن رغبت.',
        en: 'Check out the Digital Comparison Challenge whenever ready.',
      },
    },
  },

  // Subscale 2: physical_flaws_self_acceptance
  {
    id: 'TBE-05',
    subscaleId: 'physical_flaws_self_acceptance',
    reverse: false,
    situationTag: { ar: 'نظرة شاملة للذات', en: 'Whole Self View' },
    text: {
      ar: 'حتى لو لم يعجبني جزء معيّن في شكلي، أستطيع تذكّر مهاراتي وطباعي ونجاحاتي التي تكوّن قيمتي الحقيقية.',
      en: 'Even if I dislike one feature of my looks, I still remember the skills and character that define my value.',
    },
    eduComment: {
      high: {
        ar: 'توازن رائع! أنت ترى الصورة الكاملة لا تفصيلاً واحداً مكبّراً.',
        en: 'Wonderful balance! You hold the whole picture rather than zooming into one detail.',
      },
      moderate: {
        ar: 'جميل؛ كتابة ٣ صفات غير مظهرية تحبها فيك تقوّي هذه النظرة كثيراً.',
        en: 'Great base; listing 3 non-appearance strengths reinforces this lens.',
      },
      low: {
        ar: 'العدسة المقرّبة تضخّم ما يزعجك وتخفي ما يميّزك. جرّب «بطاقة التقبّل الكامل».',
        en: 'Zooming in magnifies perceived flaws and hides your strengths—try the Acceptance Card.',
      },
      skipped: {
        ar: 'أنت أكبر من أي تفصيل في المرآة.',
        en: 'You are far wider than any single mirror detail.',
      },
    },
  },
  {
    id: 'TBE-06',
    subscaleId: 'physical_flaws_self_acceptance',
    reverse: true,
    situationTag: { ar: 'الفلاتر والكمال', en: 'Filters & Perfection' },
    text: {
      ar: 'أتضايق كثيراً عندما أرى صوراً مثالية ومعدّلة على مواقع التواصل فأحكم بقسوة على عيوبي الجسدية.',
      en: 'Seeing curated, filtered photos online makes me judge my physical flaws harshly.',
    },
    eduComment: {
      high: {
        ar: 'مناعة رقمية واعية! تميّز بوضوح بين الصور المنتقاة والواقع الحقيقي.',
        en: 'Sharp digital literacy! You separate curated edits from ordinary human life.',
      },
      moderate: {
        ar: 'معرفة أن الفلاتر غير حقيقية لا تكفي وحدها أحياناً؛ تقليل المتابعة المزعجة يصنع فرقاً فورياً.',
        en: 'Knowing edits are fake helps—muting trigger accounts makes it feel effortless.',
      },
      low: {
        ar: 'الخوارزميات تبيع «الكمال المستحيل». ابدأ اليوم بتحدي كتم الحسابات المرهقة ٢٤ ساعة.',
        en: 'Algorithms reward impossible perfection. Try muting comparison triggers for 24 hours.',
      },
      skipped: {
        ar: 'المنصات لا تحدد قيمتك أبداً.',
        en: 'Feeds never decide your worth.',
      },
    },
  },
  {
    id: 'TBE-07',
    subscaleId: 'physical_flaws_self_acceptance',
    reverse: false,
    situationTag: { ar: 'حدود ضد التعليقات', en: 'Boundary vs Remarks' },
    text: {
      ar: 'أميّز أن التعليق الساخر على شكلي يعبّر عن سوء سلوك قائله، ولا يُثبت وجود نقص في قيمتي.',
      en: 'I recognize that a mocking comment about my appearance reflects the speaker’s behavior, not my worth.',
    },
    eduComment: {
      high: {
        ar: 'حد نفسي رصين يحمي كرامتك دون استنزاف أو غضب زائد.',
        en: 'A grounded internal boundary protecting your dignity without exhaustion.',
      },
      moderate: {
        ar: 'أنت على الطريق الصحيح؛ احتفظ بجملة ردّ هادئة تحسم الموقف وتغلق الباب.',
        en: 'Good clarity; keep one short calm line ready to close down appearance jokes.',
      },
      low: {
        ar: 'الكلمة الجارحة تؤلم لكنها ليست حقيقة عنك. راجع بطاقة الحدود وملحق مناهضة التنمر.',
        en: 'Mocking stings, yet never states truth about you. Check your boundary tools & bullying guide.',
      },
      skipped: {
        ar: 'احترام الذات يبدأ بفصل قيمتك عن تعليقات الآخرين.',
        en: 'Self-respect begins by separating worth from passing remarks.',
      },
    },
  },
  {
    id: 'TBE-08',
    subscaleId: 'physical_flaws_self_acceptance',
    reverse: true,
    situationTag: { ar: 'لغة النقد الداخلي', en: 'Inner Critique' },
    text: {
      ar: 'أكرّر لنفسي عبارات قاسية عن شكلي لا أقبل أبداً أن أقولها لصديق عزيز.',
      en: 'I repeat harsh statements about my appearance that I would never say to a close friend.',
    },
    eduComment: {
      high: {
        ar: 'لطف جميل مع الذات! حديثك الداخلي يدعمك ولا يكسر ثقتك.',
        en: 'Warm self-kindness! Your inner voice supports you instead of tearing you down.',
      },
      moderate: {
        ar: 'حين ترصد عبارة قاسية، بدّلها فوراً بنبرة أعدل كما تحدّث صديقك.',
        en: 'When a harsh phrase pops up, swap it for the tone you would offer a friend.',
      },
      low: {
        ar: 'الصوت الداخلي القاسي عادة يمكن إعادة تدريبها بهدوء؛ لا تحتاج أن تكون عدو نفسك.',
        en: 'Harsh self-talk is a habit you can gently retrain—you deserve to be your own ally.',
      },
      skipped: {
        ar: 'تحدّث مع نفسك باحترام كما تحدّث من تحب.',
        en: 'Speak to yourself with the fairness you offer a friend.',
      },
    },
  },

  // Subscale 3: exercise_as_lifestyle
  {
    id: 'TBE-09',
    subscaleId: 'exercise_as_lifestyle',
    reverse: false,
    situationTag: { ar: 'متعة الحركة', en: 'Enjoyable Movement' },
    text: {
      ar: 'أمارس نوعاً من الحركة أو الرياضة التي أحبها (مشي، لعب، تمدّد، سباحة...) لتحسين طاقتي ومزاجي.',
      en: 'I do some movement or sport I enjoy (walking, games, stretching, swimming) to lift my energy and mood.',
    },
    eduComment: {
      high: {
        ar: 'ممتاز! ربط الرياضة بالمتعة والمزاج يجعلها عادة تدوم لسنوات.',
        en: 'Awesome! Linking movement to mood and enjoyment builds a lifelong habit.',
      },
      moderate: {
        ar: 'بداية طيبة؛ اختر نشاطين خفيفين يسهل تكرارهما حتى في أيام الدراسة المزدحمة.',
        en: 'Nice pace; pick two light options easy to repeat even during busy exam weeks.',
      },
      low: {
        ar: 'ابدأ بخطوة صغيرة جداً (١٠ دقائق مشي أو تمدّد). الحركة اليسيرة تفوق الكمال المؤجّل.',
        en: 'Start tiny (10 minutes of walking or stretching). Simple action beats delayed perfection.',
      },
      skipped: {
        ar: 'ستجد أدناه قالب جدول حركة أسبوعي واقعي.',
        en: 'A realistic weekly movement template waits below.',
      },
    },
  },
  {
    id: 'TBE-10',
    subscaleId: 'exercise_as_lifestyle',
    reverse: true,
    situationTag: { ar: 'الرياضة كعقاب', en: 'Punishment Mindset' },
    text: {
      ar: 'أرى الرياضة فقط كعقاب أو واجب شاق لتغيير شكلي بسرعة، وليس كروتين مريح لصحتي.',
      en: 'I view exercise only as punishment or a harsh chore to change my looks fast, not as healthy care.',
    },
    eduComment: {
      high: {
        ar: 'نظرة صحية جداً! الرياضة شراكة مع جسدك لا حرب ضده.',
        en: 'Healthy mindset! Movement is a partnership with your body, never a war.',
      },
      moderate: {
        ar: 'اسأل نفسك: «كيف أريد أن أشعر بعد الحركة؟» بدل «كم تغيّر شكلي اليوم؟».',
        en: 'Ask “How do I want to feel afterward?” instead of “How much did my mirror change?”',
      },
      low: {
        ar: 'التمرين بدافع العقاب يرهق ويدفع للانقطاع. اختبر حركة لطيفة تعيد لك النشاط والنوم الهادئ.',
        en: 'Punishment workouts cause burnout. Test gentler movement built for sleep and energy.',
      },
      skipped: {
        ar: 'الهدف هو الاستدامة والراحة لا القسوة.',
        en: 'Sustainability and energy beat harshness every time.',
      },
    },
  },
  {
    id: 'TBE-11',
    subscaleId: 'exercise_as_lifestyle',
    reverse: false,
    situationTag: { ar: 'الراحة والتوازن', en: 'Rest & Pacing' },
    text: {
      ar: 'أحترم أيام الراحة وحاجتي للنوم عندما يتعب جسدي أو تتراكم عليّ الامتحانات دون شعور بالذنب.',
      en: 'I respect rest days and sleep when my body is tired or exams pile up without guilt.',
    },
    eduComment: {
      high: {
        ar: 'توازن ذكي! العضلات والعقل يقويان أثناء الراحة لا الإرهاق المتواصل.',
        en: 'Smart balance! Both body and brain grow stronger during real recovery.',
      },
      moderate: {
        ar: 'جميل؛ يوم راحة واحد أو اثنان أسبوعياً جزء أساسي من أي خطة واقعية.',
        en: 'Good awareness; 1–2 planned rest days belong inside every realistic routine.',
      },
      low: {
        ar: 'الضغط المتواصل يرفع التوتر ويقلّل الفائدة. الراحة ليست كسلاً؛ إنها جزء من النظام.',
        en: 'Pushing non-stop increases fatigue and stress. Rest is part of the plan, not laziness.',
      },
      skipped: {
        ar: 'النوم الجيد نصف اللياقة والهدوء النفسي.',
        en: 'Good sleep powers half of fitness and mood.',
      },
    },
  },
  {
    id: 'TBE-12',
    subscaleId: 'exercise_as_lifestyle',
    reverse: false,
    situationTag: { ar: 'ثبات روتين أسبوعي', en: 'Weekly Consistency' },
    text: {
      ar: 'لديّ خطة حركة أسبوعية مرنة وبسيطة أعود إليها بهدوء حتى لو فاتني يوم أو يومان.',
      en: 'I keep a flexible weekly movement routine and return calmly even after missing a day or two.',
    },
    eduComment: {
      high: {
        ar: 'مرونة مثالية! الاستمرار الهادئ أهم بكثير من المثالية المنقطعة.',
        en: 'Ideal flexibility! Calm consistency beats brittle perfection every time.',
      },
      moderate: {
        ar: 'اكتب ٣ أيام ثابتة في جدولك الأسبوعي لتثبيت العادة دون ضغط.',
        en: 'Anchor 3 steady days in your weekly table to make the habit effortless.',
      },
      low: {
        ar: 'لا تبدأ من الصفر عند أول انقطاع! جدول الحركة الأسبوعي الواقعي مصمّم للمرونة الكاملة.',
        en: 'One missed day never resets you! Use the flexible weekly schedule below.',
      },
      skipped: {
        ar: 'تعديل الخطة حسب وقتك علامة ذكاء لا ضعف.',
        en: 'Adjusting your plan to real life is smart stewardship.',
      },
    },
  },
];

export const TEEN_BODY_PRACTICAL_EXERCISES: TeenPracticalExercise[] = [
  {
    id: 'weekly_movement_schedule',
    illustrationKey: 'teen_movement_week',
    title: {
      ar: 'خطة الحركة الأسبوعية الواقعية',
      en: 'Realistic Weekly Movement Plan',
    },
    duration: { ar: '7 أيام مرنة · 15–35 دقيقة', en: '7 Flexible Days · 15–35 min' },
    goal: {
      ar: 'تحويل الحركة إلى روتين حياة خفيف ومستدام يراعي المدرسة والامتحانات وأيام الراحة.',
      en: 'Turn movement into an easy, sustainable habit that fits school, exams, and real rest.',
    },
    steps: [
      {
        ar: 'اختر نشاطين تحبهما حقاً (لا نشاطاً تفرضه عليك المقارنات).',
        en: 'Pick two activities you genuinely enjoy rather than ones driven by comparison.',
      },
      {
        ar: 'خصّص ١٥–٣٠ دقيقة في ٣–٤ أيام، واحفظ يوم راحة كامل دون أي ذنب.',
        en: 'Set 15–30 minutes on 3–4 days and protect at least one guilt-free full rest day.',
      },
      {
        ar: 'في الأيام المزدحمة استبدل التمرين بعشر دقائق مشي أو تمدّد لطيف وواصل بهدوء.',
        en: 'On busy days swap down to 10 minutes of walking or stretching and keep going calmly.',
      },
    ],
    writePrompt: {
      ar: 'النشاط الأكثر متعة الذي سأبدأ به هذا الأسبوع، وما وقته الواقعي في يومي؟',
      en: 'The movement I enjoy most this week and the realistic time slot I will give it:',
    },
    scheduleTemplate: [
      { day: { ar: 'السبت', en: 'Sat' }, suggestedType: { ar: 'نشاط ممتع / رياضة جماعية أو مشي طويل', en: 'Fun sport / group game or long walk' }, duration: { ar: '30 د', en: '30m' }, intensity: { ar: 'متوسط', en: 'Moderate' } },
      { day: { ar: 'الأحد', en: 'Sun' }, suggestedType: { ar: 'تمدّد وحركة مرنة خفيفة في المنزل', en: 'Light home stretching & mobility' }, duration: { ar: '15 د', en: '15m' }, intensity: { ar: 'خفيف', en: 'Light' } },
      { day: { ar: 'الاثنين', en: 'Mon' }, suggestedType: { ar: 'مشي سريع بعد الدراسة أو دراجة', en: 'Brisk walk after school or cycling' }, duration: { ar: '25 د', en: '25m' }, intensity: { ar: 'متوسط', en: 'Moderate' } },
      { day: { ar: 'الثلاثاء', en: 'Tue' }, suggestedType: { ar: 'راحة نشطة + نوم مبكر', en: 'Active rest + early sleep' }, duration: { ar: 'راحة', en: 'Rest' }, intensity: { ar: 'تعافٍ', en: 'Recovery' } },
      { day: { ar: 'الأربعاء', en: 'Wed' }, suggestedType: { ar: 'تمارين وزن الجسم المتوازنة', en: 'Balanced bodyweight basics' }, duration: { ar: '20 د', en: '20m' }, intensity: { ar: 'متوسط', en: 'Moderate' } },
      { day: { ar: 'الخميس', en: 'Thu' }, suggestedType: { ar: 'مشي هادئ أو لعبة مع أصدقاء/أسرة', en: 'Easy walk or game with friends/family' }, duration: { ar: '20 د', en: '20m' }, intensity: { ar: 'خفيف', en: 'Light' } },
      { day: { ar: 'الجمعة', en: 'Fri' }, suggestedType: { ar: 'يوم راحة كامل واسترخاء', en: 'Full rest & recharge day' }, duration: { ar: 'راحة', en: 'Rest' }, intensity: { ar: 'تعافٍ', en: 'Recovery' } },
    ],
  },
  {
    id: 'digital_comparison_challenge',
    illustrationKey: 'teen_digital_detox',
    title: {
      ar: 'فصل المقارنة عن الجسد (تحدي 24–72 ساعة)',
      en: 'Separating Comparison From Your Body (24–72 hrs)',
    },
    duration: { ar: '5 دقائق إعداد + يومان تطبيق', en: '5 min setup + 2-day reset' },
    goal: {
      ar: 'كسر حلقة مقارنة المظهر مع الصور المعدّلة وإعادة تشكيل بيئة رقمية صحية.',
      en: 'Interrupt the appearance-comparison loop and curate calmer digital feeds.',
    },
    steps: [
      {
        ar: 'اكتم أو ألغِ متابعة ٣ حسابات تشعرك بتوتر أو نقص تجاه شكلك أو لياقتك.',
        en: 'Mute or unfollow 3 accounts that trigger body or fitness insecurity.',
      },
      {
        ar: 'أضف حسابين يقدّمان محتوى مفيداً في مهارة تحبها أو رياضة ممتعة واقعية.',
        en: 'Follow 2 pages focused on real skills, hobbies, or approachable movement.',
      },
      {
        ar: 'عند أي لحظة مقارنة: تنفّس ببطء، أغلق التطبيق لدقيقة، وتذكّر «ما أراه مفلتر ومنتقى».',
        en: 'When comparison hits: breathe, lock the screen for one minute, recall “This is curated.”',
      },
    ],
    writePrompt: {
      ar: 'كيف تغيّر شعوري بعد إيقاف/كتم المحتوى المثير للمقارنة ليوم واحد؟',
      en: 'How did my mood shift after muting comparison triggers for one day?',
    },
  },
  {
    id: 'full_acceptance_card',
    illustrationKey: 'teen_acceptance_card',
    title: {
      ar: 'ميثاق التقبّل الكامل',
      en: 'Full Self-Acceptance Charter',
    },
    duration: { ar: '6 دقائق هادئة', en: '6 calm minutes' },
    goal: {
      ar: 'بناء تذكار مكتوب يفصل قيمتك الكاملة عن الملاحظات العابرة أو العيوب المظهرية.',
      en: 'Create a written anchor separating your whole worth from passing flaws or remarks.',
    },
    steps: [
      {
        ar: 'اكتب ٣ وظائف رائعة يقدّمها لك جسدك كل يوم (المشي، الضحك، التعلم، التنفس...).',
        en: 'List 3 wonderful things your body does for you daily (walking, laughing, learning, breathing).',
      },
      {
        ar: 'اكتب ٣ صفات شخصية أو مهارات تعتزّ بها خارج نطاق الشكل الخارجي.',
        en: 'List 3 character strengths or skills you value beyond appearance.',
      },
      {
        ar: 'اكتب جملة حدود لطيفة تحميك من النقد الذاتي أو تعليقات الآخرين الساخرة.',
        en: 'Write one calm boundary sentence protecting you from harsh self-talk or teasing.',
      },
    ],
    writePrompt: {
      ar: 'جملتي الشخصية على بطاقة التقبّل الكامل: «أحترم جسدي كما هو، وقيمتي تتجلّى في...»',
      en: 'My Full Acceptance Card line: “I respect my body as it grows, and my worth shines in…”',
    },
  },
];

export function getTeenBodyBookCopy(sex?: SexOption) {
  const examples = getTeenGenderExamples(sex);
  return {
    badge: {
      ar: 'محور المراهقين المتخصّص · الجسد والحركة',
      en: 'Teen Focus Axis · Body & Movement',
    },
    title: {
      ar: 'تقبّل التغيّرات الجسدية، العيوب الجسدية، والرياضة كروتين حياة',
      en: 'Accepting Body Changes, Physical Flaws & Movement as Lifestyle',
    },
    subtitle: formatGenderText(
      {
        ar: 'محور تربوي غير تشخيصي يساعد {{you}} على فهم نمو {{yourBody}} والتصالح مع التفاصيل العابرة وبناء روتين حركة ممتع.',
        en: 'A non-diagnostic educational axis to embrace natural growth, hold healthy self-acceptance, and enjoy steady movement.',
      },
      sex,
    ),
    openingLetter: (displayName: string): BilingualText =>
      pickByGender(sex, {
        female: {
          ar: `عزيزتي ${displayName}، سنوات المراهقة فترة تحوّل طبيعية لا تشبه صوراً ثابتة على الشاشة. قد تتبدّل ملامحكِ أو بشرتكِ أو طاقتكِ، لكن قيمتكِ الكاملة تبقى أوسع وأجمل من أي تفصيل مؤقّت. هذا المحور يرافقكِ لتختاري اللطف تجاه جسدكِ وروتين حركة يعيد لكِ الحيوية لا الإرهاق.`,
          en: `Dear ${displayName}, teen years are a natural season of change—not a frozen photo on a screen. Your skin, energy, and shape shift, while your full worth stays deeper and steadier than any passing detail. This axis supports kind self-acceptance and joyful movement for energy, never exhaustion.`,
        },
        male: {
          ar: `عزيزي ${displayName}، النمو في المراهقة لا يسير بخط واحد ولا يطابق صور المقارنة المنتقاة على الإنترنت. قد يختلف طولكَ أو صوتكَ أو بنيتكَ عن أقرانكَ اليوم، لكن ذلك جزء طبيعي تماماً من تكوينكَ الفريد. هذا المحور يساعدكَ على فصل ثقتكَ بنفسكَ عن المظاهر المؤقّتة وبناء عادة رياضة واقعية تدوم معكَ.`,
          en: `Dear ${displayName}, teen growth never follows one straight line or matches curated online comparisons. Your height, voice, or build may differ from peers today—all completely natural. This axis helps anchor confidence beyond looks and build an enjoyable movement habit that lasts.`,
        },
        neutral: {
          ar: `مرحباً ${displayName}، سنوات المراهقة فترة تغيّر طبيعي ومتفرّد لا يشبه القوالب المصقولة على المنصات. هذا المحور التربوي يساعدك على فهم هذه التحولات بهدوء، وتقبّل ما تراه «عيوباً» دون قسوة، وتحويل الحركة إلى روتين حياة مريح ومستدام.`,
          en: `Dear ${displayName}, adolescence brings natural, unique change that never matches curated social feeds. This educational axis helps you navigate growth calmly, soften harsh self-criticism, and treat movement as an enjoyable everyday routine.`,
        },
      }),
    nonDiagnosticNote: {
      ar: 'ملاحظة هادئة: هذا المحور تثقيفي غير تشخيصي ولا يتناول أنظمة حمية قاسية أو نصائح طبية. عند وجود قلق جسدي متواصل أو ضغط شديد حول الطعام أو الوزن، يُنصح بمشاركة بالغ موثوق أو مختص رعاية صحية.',
      en: 'Gentle note: this axis is educational and non-diagnostic—not medical advice or dieting rules. For persistent body distress or pressure around food or weight, reach out to a trusted adult or licensed health professional.',
    },
    genderExamples: examples,
  };
}

function computeBodyConsistency(
  answers: Record<string, LikertValue>,
): TeenBodyValidityCheck {
  const pairs: Array<[string, boolean, string, boolean]> = [
    ['TBE-01', false, 'TBE-02', true],
    ['TBE-03', false, 'TBE-04', true],
    ['TBE-05', false, 'TBE-06', true],
    ['TBE-07', false, 'TBE-08', true],
    ['TBE-09', false, 'TBE-10', true],
  ];
  let sumPair = 0;
  let checked = 0;
  let contradictions = 0;

  for (const [a, revA, b, revB] of pairs) {
    const va = answers[a];
    const vb = answers[b];
    if (typeof va !== 'number' || typeof vb !== 'number') continue;
    const ra = Math.max(0, Math.min(4, Math.round(va) - 1));
    const rb = Math.max(0, Math.min(4, Math.round(vb) - 1));
    const aa = revA ? 4 - ra : ra;
    const ab = revB ? 4 - rb : rb;
    const diff = Math.abs(aa - ab);
    if (diff >= 3) contradictions += 1;
    sumPair += Math.round(((4 - diff) / 4) * 100);
    checked += 1;
  }

  const nums = TEEN_BODY_QUESTIONS.map((q) => answers[q.id]).filter(
    (v): v is 1 | 2 | 3 | 4 | 5 => typeof v === 'number' && v >= 1 && v <= 5,
  );
  const extremeUniformAlert =
    nums.length >= 6 && new Set(nums).size === 1 && (nums[0] === 1 || nums[0] === 5);
  const consistencyScore100 = checked > 0 ? Math.round(sumPair / checked) : null;
  const hasAlert = extremeUniformAlert || contradictions >= 2;

  return {
    consistencyScore100,
    contradictionCount: contradictions,
    extremeUniformAlert,
    note: hasAlert
      ? {
          ar: 'ملاحظة اتساق هادئة: لاحظنا بعض التباين أو اختيار نفس الدرجة في أغلب البنود؛ يمكنك مراجعتها على مهلك دون تسرّع.',
          en: 'Gentle consistency note: we spotted slight contrast or uniform picks—feel free to review calmly at your pace.',
        }
      : {
          ar:
            checked > 0
              ? 'اتساق جيد وهادئ بين الإجابات المباشرة والعكسية.'
              : 'أجب عن الأسئلة لتفعيل مؤشر الاتساق اللطيف تلقائياً.',
          en:
            checked > 0
              ? 'Steady consistency across direct and reverse-phrased items.'
              : 'Answer the items to activate the gentle consistency check.',
        },
  };
}

export function isTeenBodyModuleEligible(ageCohort?: string): boolean {
  return ageCohort === 'adolescent';
}

export function computeTeenBodyExerciseScore(
  answers: Record<string, LikertValue>,
  sex?: SexOption,
): TeenBodyExerciseScoreResult {
  // Format gender tokens inside subscales and comments for consistent personalization
  const localizedSubscales = {} as Record<
    TeenBodySubscaleId,
    ChildSubscaleDef<TeenBodySubscaleId>
  >;
  for (const id of TEEN_BODY_SUBSCALE_ORDER) {
    const sub = TEEN_BODY_SUBSCALES[id];
    localizedSubscales[id] = {
      ...sub,
      highNote: formatGenderText(sub.highNote, sex),
      moderateNote: formatGenderText(sub.moderateNote, sex),
      lowNote: formatGenderText(sub.lowNote, sex),
    };
  }

  const localizedQuestions = TEEN_BODY_QUESTIONS.map((q) => ({
    ...q,
    eduComment: {
      high: formatGenderText(q.eduComment.high, sex),
      moderate: formatGenderText(q.eduComment.moderate, sex),
      low: formatGenderText(q.eduComment.low, sex),
      skipped: formatGenderText(q.eduComment.skipped, sex),
    },
  }));

  const base = computeChildPositiveChapterScore({
    chapterId: TEEN_BODY_EXERCISE_ID,
    schemaKey: TEEN_BODY_EXERCISE_SCHEMA_KEY,
    subscales: localizedSubscales,
    subscaleOrder: TEEN_BODY_SUBSCALE_ORDER,
    questions: localizedQuestions,
    answers,
    evaluation: {
      high: {
        headline: formatGenderText(
          {
            ar: 'علاقة متوازنة وناضجة مع {{yourBody}} والرياضة',
            en: 'Balanced, Mature Relationship With Body & Movement',
          },
          sex,
        ),
        body: formatGenderText(
          {
            ar: 'تظهر {{calm}} ووعياً طيباً بتغيّرات النمو، مع قدرة عملية على تجاهل فخ المقارنات الرقمية والحفاظ على حركة ممتعة.',
            en: 'You show steady understanding of growth, real immunity against online comparison, and enjoyable movement habits.',
          },
          sex,
        ),
      },
      moderate: {
        headline: formatGenderText(
          {
            ar: 'أساس جيد يزداد قوة بالتدريب على التقبّل والروتين الواقعي',
            en: 'Solid Foundation Growing Stronger With Realistic Routines',
          },
          sex,
        ),
        body: formatGenderText(
          {
            ar: 'تملك وعياً طيباً تجاه {{yourBody}}؛ خصّص وقتاً لجدول الحركة الأسبوعي وتحدي المقارنة الرقمية لثبات أهدأ.',
            en: 'Your awareness is strong—use the weekly movement schedule and digital challenge to keep momentum calm.',
          },
          sex,
        ),
      },
      low: {
        headline: formatGenderText(
          {
            ar: '{{yourBody}} يستحق رفقاً لا قسوة — {{notAlone}}',
            en: 'Your Body Deserves Kindness, Not Harshness',
          },
          sex,
        ),
        body: formatGenderText(
          {
            ar: 'صوت المقارنة قد يكون مرتفعاً الآن. ابدأ ببطاقة التقبّل الكامل وخطوة حركة خفيفة، وتذكّر أن مشاركة شخص تثق به تساعد كثيراً.',
            en: 'Comparison feels loud right now. Start with the Acceptance Card and light joyful movement, and share with a trusted adult if needed.',
          },
          sex,
        ),
      },
      unanswered: {
        headline: {
          ar: 'محور التغيّرات الجسدية والرياضة جاهز',
          en: 'Body Changes & Movement Axis Ready',
        },
        body: {
          ar: 'أجب عن الأسئلة القصيرة (١٢ بنداً) لتفعيل الدرجات الثلاث والتمارين العملية.',
          en: 'Answer the 12 short items to unlock the 3 subscales and practical tools.',
        },
      },
    },
  });

  return {
    ...base,
    validity: computeBodyConsistency(answers),
    genderExamples: getTeenGenderExamples(sex),
  };
}

export function getTeenBodyQuestionComment(
  questionId: string,
  value: LikertValue | undefined,
  lang: Language,
  sex?: SexOption,
): string | null {
  if (value === undefined) return null;
  const q = TEEN_BODY_QUESTIONS.find((item) => item.id === questionId);
  if (!q) return null;
  if (value === 'skip') return applyGenderTokens(q.eduComment.skipped[lang], lang, sex);
  if (typeof value !== 'number' || value < 1 || value > 5) return null;
  const raw = Math.max(0, Math.min(4, Math.round(value) - 1));
  const adj = q.reverse ? 4 - raw : raw;
  const band: 'high' | 'moderate' | 'low' = adj >= 3 ? 'high' : adj === 2 ? 'moderate' : 'low';
  return applyGenderTokens(q.eduComment[band][lang], lang, sex);
}
