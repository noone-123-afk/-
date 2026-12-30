import type {
  BilingualText,
  SexOption,
  YouthExerciseDef,
} from '../types/platform.ts';
import { makeYouthGenderLetter } from './youthCohortModels.ts';

/**
 * Additive Adult Edition (ages 26–59) Blueprint & Practical Enrichment Library.
 * Distilled from the 13 peer-reviewed Adult implementation documents:
 * - Chapters 0–9: no-merge scoring rules, 26–39 vs 40–59 internal sub-cohort framing,
 *   7-section 20-page structure, curated quotes/letters/tips, 3rd practical exercise per chapter.
 * - Part 4 Extended Battery (EC · EM · PR · TS · AB · DS — 6 × 10 = 60 items).
 * - Conditional Standalone Workplace/Institutional/Digital Mistreatment Module
 *   (`standalone_bullying` — strictly outside 0–14 numbering, p. 198 referral).
 * - Closing & Appendices (pp. 191–200) with 90-Day Implementation Intentions Plan
 *   (Sustainability, Delegation & Preventive Health).
 *
 * Strictly non-destructive: preserves ALL existing Adult items, quotes, exercises,
 * older_adult, youth, child, adolescent, ALL_CHAPTERS, and Pages 1–3 completely intact.
 * Zero verbatim copyrighted scale items embedded. Uniform cross-sex scoring.
 */

export type AdultSubCohortId = '26_39' | '40_59';

export interface AdultSubCohortMeta {
  id: AdultSubCohortId;
  label: BilingualText;
  focusSummary: BilingualText;
}

export const ADULT_SUB_COHORTS: Record<AdultSubCohortId, AdultSubCohortMeta> = {
  '26_39': {
    id: '26_39',
    label: {
      ar: 'الشريحة 26–39 · البناء والتوسّع',
      en: 'Ages 26–39 · Building & Expanding',
    },
    focusSummary: {
      ar: 'تركيز عملي على التخصص المهني، التوازن بين الطموح والأسرة الناشئة، والوقاية المبكرة من الاحتراق.',
      en: 'Practical focus on career specialization, early family pacing, and preventive burnout habits.',
    },
  },
  '40_59': {
    id: '40_59',
    label: {
      ar: 'الشريحة 40–59 · التمكّن وإعادة التموضع',
      en: 'Ages 40–59 · Mastery & Repositioning',
    },
    focusSummary: {
      ar: 'تركيز عملي على التفويض القيادي، التحوّل المهني المدروس، التخطيط المالي، الاستدامة الصحية، ونقل الخبرة.',
      en: 'Practical focus on delegation, deliberate career repositioning, financial planning, health, and mentoring.',
    },
  },
};

export interface AdultChapterSectionSpec {
  sectionNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  title: BilingualText;
  pageCount: number;
  contentFocus: BilingualText;
}

export const ADULT_7_SECTION_PAGE_BUDGET = [1, 2, 3, 3, 3, 4, 4] as const;

export const ADULT_7_SECTION_TEMPLATE: AdultChapterSectionSpec[] = [
  {
    sectionNumber: 1,
    title: { ar: 'الافتتاحية', en: 'Opening' },
    pageCount: 1,
    contentFocus: {
      ar: 'خاطرة ورسالة دافئة مكيّفة للرشد (26–59)',
      en: 'Opening reflection and warm letter for adults (26–59)',
    },
  },
  {
    sectionNumber: 2,
    title: { ar: 'نتائج الاختبار الشخصي', en: 'Personal Results' },
    pageCount: 2,
    contentFocus: {
      ar: 'خريطة الأبعاد دون دمج مضلل + بطاقة الاعتماد وفترة الثقة 95%',
      en: 'Unmerged dimension map + accreditation & 95% CI card',
    },
  },
  {
    sectionNumber: 3,
    title: { ar: 'مراجعة كل إجابة', en: 'Item-by-Item Review' },
    pageCount: 3,
    contentFocus: {
      ar: 'تعقيب تطبيقي مرتبط بالقيادة والعمل والشراكة والأسرة',
      en: 'Applied reflection tied to leadership, partnership, and family',
    },
  },
  {
    sectionNumber: 4,
    title: { ar: 'التقييم النهائي', en: 'Final Synthesis' },
    pageCount: 3,
    contentFocus: {
      ar: 'الخلاصة والتوازن الداخلي وسجل الأدلة',
      en: 'Integrated summary, internal balance, and evidence log',
    },
  },
  {
    sectionNumber: 5,
    title: { ar: 'المواكبة الداخلية', en: 'Inner Guidance' },
    pageCount: 3,
    contentFocus: {
      ar: 'توجيه إرشادي، رسالة داعمة، حوار نفسي، والأثر الأسري',
      en: 'Supportive letter, self-dialogue, and family/work ripple',
    },
  },
  {
    sectionNumber: 6,
    title: { ar: 'التطبيق العملي', en: 'Applied Practice' },
    pageCount: 4,
    contentFocus: {
      ar: '3 تمارين عملية مخصّصة + ورقة متابعة أسبوعية',
      en: '3 targeted practical exercises + weekly tracking sheet',
    },
  },
  {
    sectionNumber: 7,
    title: { ar: 'الإثراء الإرشادي', en: 'Guided Enrichment' },
    pageCount: 4,
    contentFocus: {
      ar: 'بطاقات، قصة وعبرة، أقوال وحكم، وصفحة تأمل حر',
      en: 'Cards, story & moral, wisdom quotes, and open reflection page',
    },
  },
];

export interface AdultChapterEnrichment {
  chapterNumber: number;
  chapterId: string;
  featuredQuote: BilingualText;
  shortLetter: (displayName: string, sex?: SexOption) => BilingualText;
  practicalTip: BilingualText;
  reflectivePrompt: BilingualText;
  noMergeRule: BilingualText;
  subCohortNote?: Record<AdultSubCohortId, BilingualText>;
  thirdExercise: YouthExerciseDef;
  supportGuidePage: 198 | null;
}

function mkLetter(arF: string, arM: string, arN: string, enText: string) {
  return (displayName: string, sex?: SexOption): BilingualText =>
    makeYouthGenderLetter(
      {
        female: { ar: arF, en: enText },
        male: { ar: arM, en: enText },
        neutral: { ar: arN, en: enText },
      },
      displayName,
      sex,
    );
}

export const ADULT_CHAPTER_ENRICHMENTS: Record<string, AdultChapterEnrichment> = {
  'ext-validity': {
    chapterNumber: 0,
    chapterId: 'ext-validity',
    featuredQuote: {
      ar: 'إزالة الضباب عن إرهاقك اليومي لا تُضعف مكانتك، بل تُعيد إليك دقة قرارك.',
      en: 'Clearing the fog around everyday strain never lowers your standing—it sharpens your decisions.',
    },
    shortLetter: mkLetter(
      'عزيزتي{name}، هذه الطبقة التمهيدية تفصل بين الصورة المهنية المثالية التي يُتوقّع منكِ إظهارها وبين ما تشعرين به فعلاً دون أي حكم أو تقييم.',
      'عزيزي{name}، هذه الطبقة التمهيدية تفصل بين الصورة المهنية المثالية التي يُتوقّع منكَ إظهارها وبين ما تشعر به فعلاً دون أي حكم أو تقييم.',
      'مرحباً{name}، تفصل هذه الطبقة التمهيدية بين الصورة المهنية المصقولة والواقع اليومي بهدوء ودون أي حكم.',
      'Hello{name}, this preamble gently separates a polished professional image from lived daily reality—with zero judgment or penalty.',
    ),
    practicalTip: {
      ar: 'لاحظ أي إجابة اخترتها بدافع «الظهور بمظهر قيادي لا يلين»؛ القراءة الصادقة هنا تحمي صحة قراراتك في الفصول 1–9.',
      en: 'Notice any response picked to “look endlessly unshaken”; honest input safeguards every insight across Chapters 1–9.',
    },
    reflectivePrompt: {
      ar: 'أيّ عبء يومي أتردّد في تسجيله بصدق حتى بيني وبين نفسي؟',
      en: 'Which everyday burden do I hesitate to name honestly even in private?',
    },
    noMergeRule: {
      ar: 'فصل مؤشر الاتساق الداخلي والانحراف المعياري (SD ≈ 0 لرصد الموافقة الدائمة) عن المثالية الدفاعية دون إبطال قراءة الكتاب.',
      en: 'Monitors internal consistency, within-person SD (≈ 0 straight-lining check), and defensive idealization separately without blocking reading.',
    },
    thirdExercise: {
      id: 'a0-ex-3',
      illustrationKey: 'youth_boundaries_balance',
      title: { ar: 'تمرين «الصورة مقابل الواقع»', en: 'Image vs. Reality Check' },
      duration: { ar: '4 دقائق', en: '4 mins' },
      goal: {
        ar: 'تسمية ضغط مهني أو أسري واحد بوضوح دون تبرير أو مثالية زائدة.',
        en: 'Name one work or family strain plainly without polishing or excuses.',
      },
      steps: [
        { ar: 'اكتب عبارة مهنية اعتدتَ تكرارها («كل الأمور تحت السيطرة»).', en: 'Write one polished line you often repeat (“everything is handled”).' },
        { ar: 'أضف تحتها سطراً واقعياً يصف حاجتك الفعلية هذا الأسبوع.', en: 'Add one honest line underneath describing what you actually need this week.' },
      ],
      writePrompt: {
        ar: 'ما الخطوة الواحدة التي تصبح أسهل حين أتوقف عن إخفاء الضغط؟',
        en: 'What single step gets easier once I stop disguising ordinary strain?',
      },
    },
    supportGuidePage: null,
  },
  personality: {
    chapterNumber: 1,
    chapterId: 'personality',
    featuredQuote: {
      ar: 'نضج الشخصية في الرشد لا يعني أن تتغيّر جذورك، بل أن تتقن متى تقود ومتى تفوّض.',
      en: 'Adult maturity does not erase your traits—it teaches when to step forward and when to delegate.',
    },
    shortLetter: mkLetter(
      'عزيزتي{name}، سماتكِ اليوم خامات قيادية وأسرية مجرّبة؛ فهم جوانبها الفرعية يساعدكِ على استثمار طاقتكِ دون استنزاف.',
      'عزيزي{name}، سماتكَ اليوم خامات قيادية وأسرية مجرّبة؛ فهم جوانبها الفرعية يساعدكَ على استثمار طاقتكَ دون استنزاف.',
      'مرحباً{name}، السمات في الرشد خامات قيادية وأسرية مجرّبة تساعد قراءة جوانبها الفرعية على توزيع الطاقة بوعي.',
      'Hello{name}, your traits are seasoned leadership and family tools; reading them alongside their facets helps pace energy sustainably.',
    ),
    practicalTip: {
      ar: 'حوّل أعلى سمة لديك إلى دور أو تفويض واضح في فريقك أو بيتك، وضع قاعدة راحة صغيرة لموازنة الاندفاع أو الكمالية.',
      en: 'Channel your strongest trait into clear delegation or role design, and pair perfectionism with one gentle rest cutoff.',
    },
    reflectivePrompt: {
      ar: 'أي مهمة أستنزف نفسي فيها فقط لأنني أؤمن أنني الوحيد القادر على إتقانها؟',
      en: 'Which task drains me mainly because I assume no one else could handle it well?',
    },
    noMergeRule: {
      ar: 'لا تُدمج الأبعاد الخمسة لـ BFI-2 أو جوانبها الـ 15 في رقم واحد؛ تُقرأ كل سمة مستقلة مع عكس البنود السالبة وتحويل 0–100.',
      en: 'Never merge BFI-2’s 5 domains or 15 facets into one score; read each trait independently with balanced reverse scoring (0–100).',
    },
    subCohortNote: {
      '26_39': {
        ar: 'شريحة 26–39: يظهر النمو الواضح عادةً في تنظيم اليقظة الضميرية وبناء الثقة القيادية المبكرة.',
        en: 'Ages 26–39: growth often centers on sharpening conscientious routines and early leadership poise.',
      },
      '40_59': {
        ar: 'شريحة 40–59: يبرز استقرار الوفاق والاتزان الانفعالي وتوظيف السمات في التفويض والإرشاد.',
        en: 'Ages 40–59: strengths often highlight steady agreeableness, calm composure, delegation, and mentoring.',
      },
    },
    thirdExercise: {
      id: 'a1-ex-3',
      illustrationKey: 'youth_career_compass',
      title: { ar: 'مصفوفة «احتفظ / فوّض / قلّص»', en: 'Keep / Delegate / Trim Matrix' },
      duration: { ar: '6 دقائق', en: '6 mins' },
      goal: {
        ar: 'مواءمة مهام الأسبوع مع سماتك الأقوى لتقليل الاستنزاف القيادي.',
        en: 'Align weekly work with your strongest traits to trim silent depletion.',
      },
      steps: [
        { ar: 'اكتب 3 مهام تمنحك طاقة طبيعية واحتفظ بها.', en: 'List 3 responsibilities that genuinely fit your strengths (Keep).' },
        { ar: 'اختر مهمة واحدة متكرّرة تصلح للتفويض أو التبسيط هذا الأسبوع.', en: 'Pick 1 repeating task safe to delegate or simplify this week.' },
      ],
      writePrompt: {
        ar: 'ما المهمة الواحدة التي سأفوّضها هذا الأسبوع وكيف سأشرحها بهدوء؟',
        en: 'Which one task can I delegate this week, and how will I brief it calmly?',
      },
    },
    supportGuidePage: null,
  },
  'emotional-intelligence': {
    chapterNumber: 2,
    chapterId: 'emotional-intelligence',
    featuredQuote: {
      ar: 'القيادة الهادئة في اجتماعٍ متوتر تبدأ بثانيةٍ واحدة تقرأ فيها نبضك قبل أن تنطق.',
      en: 'Steady leadership in a tense room begins with one calm second spent reading your own pulse.',
    },
    shortLetter: mkLetter(
      'عزيزتي{name}، قراءة إشارات الإرهاق والغضب مبكراً قبل انفجارها تحفظ علاقاتكِ المهنية والأسرية معاً.',
      'عزيزي{name}، قراءة إشارات الإرهاق والغضب مبكراً قبل انفجارها تحفظ علاقاتكَ المهنية والأسرية معاً.',
      'مرحباً{name}، رصد إشارات الإرهاق والتوتر مبكراً يحمي جودة الحوار في العمل والأسرة معاً.',
      'Hello{name}, catching quiet fatigue cues early protects both high-stakes negotiations and tender family moments.',
    ),
    practicalTip: {
      ar: 'قبل أي مفاوضة أو حوار أسري حساس، سمِّ هدفك العاطفي بجملة واحدة: «أريد حلاً واضحاً لا انتصاراً سريعاً».',
      en: 'Before a tense negotiation or family talk, state one intent: “I want lasting clarity, not a quick win.”',
    },
    reflectivePrompt: {
      ar: 'ما أول إشارة جسدية تخبرني أنني أوشك على الرد بدافع الإرهاق لا الوعي؟',
      en: 'What physical cue warns me first that fatigue—not clarity—is about to speak?',
    },
    noMergeRule: {
      ar: 'تُقرأ أبعاد WLEIS الأربعة مستقلة (تقييم الذات، تقييم الآخرين، توظيف الانفعال، تنظيم الانفعال) مع حفظ الدرجة الخام والتحويل 0–100.',
      en: 'Keep all 4 WLEIS subscales separate (Self Appraisal, Others’ Appraisal, Use, Regulation) alongside raw and 0–100 values.',
    },
    thirdExercise: {
      id: 'a2-ex-3',
      illustrationKey: 'youth_boundaries_balance',
      title: { ar: 'بروتوكول التوقّف قبل المفاوضة', en: '60-Second Negotiation Reset' },
      duration: { ar: '3 دقائق', en: '3 mins' },
      goal: {
        ar: 'توظيف تنظيم الانفعال لحماية نبرة الصوت وجودة القرار في اللحظات الحرجة.',
        en: 'Use calm regulation to steady tone and judgment during sensitive talks.',
      },
      steps: [
        { ar: 'لاحظ توتر الكتفين أو تسارع النطق وتنفّس ببطء 3 مرات.', en: 'Check shoulder tension and take 3 slow breaths.' },
        { ar: 'اسأل: ما الذي يحتاجه الطرف الآخر ليسمعني بأمان؟', en: 'Ask: what does the other person need to hear me without defensiveness?' },
      ],
      writePrompt: {
        ar: 'ما العبارة الهادئة التي تحفظ حقي واحترامي للطرف الآخر معاً؟',
        en: 'What calm sentence protects both my boundary and mutual respect?',
      },
    },
    supportGuidePage: null,
  },
  attachment: {
    chapterNumber: 3,
    chapterId: 'attachment',
    featuredQuote: {
      ar: 'الأمان في الشراكة الناضجة ليس غياب الخلاف، بل الثقة في إمكانية العودة للدفء بعده.',
      en: 'Security in mature partnership is not the absence of friction—it is trusting you can repair warmly afterward.',
    },
    shortLetter: mkLetter(
      'عزيزتي{name}، فهم خريطة القلق والتجنّب يساعدكِ على طلب القرب بوضوح ومنح نفسكِ مساحةً صحية دون انسحابٍ صامت.',
      'عزيزي{name}، فهم خريطة القلق والتجنّب يساعدكَ على طلب القرب بوضوح ومنح نفسكَ مساحةً صحية دون انسحابٍ صامت.',
      'مرحباً{name}، فهم خريطة القلق والتجنّب يفتح باب طلب القرب بوضوح وحماية المساحة الصحية دون انسحابٍ صامت.',
      'Hello{name}, reading Anxiety and Avoidance separately helps you ask for reassurance plainly and hold healthy boundaries without silent withdrawal.',
    ),
    practicalTip: {
      ar: 'عند التوتر مع الشريك أو زميل العمل، استبدل «الصمت أو اللوم» بجملة واضحة: «أحتاج 20 دقيقة لأهدأ ثم نكمل الحوار».',
      en: 'Replace silent withdrawal or blame with a clean repair cue: “Give me 20 minutes to steady up, then let’s finish talking.”',
    },
    reflectivePrompt: {
      ar: 'في الشراكات المهمة، هل أميل للملاحقة السريعة أم للانكفاء والاكتفاء المفرط بالذات؟',
      en: 'Under strain with loved ones, do I lean toward seeking urgent reassurance or pulling into solo self-reliance?',
    },
    noMergeRule: {
      ar: 'حظر دمج قلق التعلق (ANX) وتجنّب التعلق (AVD) في رقم واحد أو تصنيف قاطع؛ يُقرآن كبُعدين مستقلين (ECR-R / ECR-S).',
      en: 'Strictly never merge Attachment Anxiety (ANX) and Avoidance (AVD) into a single score or rigid label (ECR-R / ECR-S).',
    },
    thirdExercise: {
      id: 'a3-ex-3',
      illustrationKey: 'youth_resilience_steps',
      title: { ar: 'صياغة طلب أمان واضح', en: 'Clear Repair & Boundary Script' },
      duration: { ar: '5 دقائق', en: '5 mins' },
      goal: {
        ar: 'تحويل الحساسية للرفض أو الانكفاء الصامت إلى طلب محدد وآمن.',
        en: 'Translate sensitivity or quiet retreat into one concrete, respectful request.',
      },
      steps: [
        { ar: 'سمِّ الموقف الذي أثار القلق أو الرغبة في الانسحاب.', en: 'Name one recent moment that stirred tension or withdrawal.' },
        { ar: 'اكتب طلباً عملياً واحداً دون تعميم أو اتهام.', en: 'Write one practical request free of generalizations or blame.' },
      ],
      writePrompt: {
        ar: 'كيف أعبّر عن حاجتي للطمأنينة أو للمساحة بجملة واحدة هادئة؟',
        en: 'How can I express a need for closeness or breathing room in one gentle sentence?',
      },
    },
    supportGuidePage: null,
  },
  coping: {
    chapterNumber: 4,
    chapterId: 'coping',
    featuredQuote: {
      ar: 'الاحتراق لا يأتي من كثرة الجهد وحدها، بل من جهدٍ بلا تفويض ولا نهاية واضحة لليوم.',
      en: 'Burnout rarely stems from hard work alone—it grows from unshared loads with no clear closing bell.',
    },
    shortLetter: mkLetter(
      'عزيزتي{name}، هذا الفصل يكشف توازنكِ بين المواجهة الفاعلة والاستنزاف الصامت؛ امنحي نفسكِ خطة تعافٍ عملية لا مؤجَّلة.',
      'عزيزي{name}، هذا الفصل يكشف توازنكَ بين المواجهة الفاعلة والاستنزاف الصامت؛ امنح نفسكَ خطة تعافٍ عملية لا مؤجَّلة.',
      'مرحباً{name}، يضع هذا الفصل خريطة عملية تفصل المواجهة البناءة عن التجنّب المرهق لبناء تعافٍ مستدام.',
      'Hello{name}, this chapter separates constructive coping from quiet depletion so you can build sustainable recovery right away.',
    ),
    practicalTip: {
      ar: 'جرّب ثالوث الاستدامة الأسبوعي: تفويض مهمة واحدة + حجز ساعتَي راحة محميتَين + تحديد ساعة إغلاق واضحة للعمل.',
      en: 'Apply the weekly sustainability trio: delegate one task + protect two recovery hours + set a clear workday closing bell.',
    },
    reflectivePrompt: {
      ar: 'أي علامة تسويف أو قسوة ذاتية تخبرني بأن طاقتي تحتاج إعادة شحن لا مزيداً من الضغط؟',
      en: 'Which procrastination or self-blame cue signals I need recovery rather than tougher willpower?',
    },
    noMergeRule: {
      ar: 'حظر دمج مجالات Brief-COPE الثلاثة (المركّزة على المشكلة / الانفعال / التجنبية) ومؤشر CD-RISC أو أبعاد CBI في رقم واحد.',
      en: 'Never merge Brief-COPE’s 3 domains (Problem / Emotion / Avoidant), CD-RISC resilience, or CBI burnout scales into one total.',
    },
    subCohortNote: {
      '26_39': {
        ar: 'شريحة 26–39: ركّز على تثبيت حدود العمل المبكرة قبل أن تتحول العادات السريعة إلى احتراق مزمن.',
        en: 'Ages 26–39: lock in sustainable workday boundaries early before crunch habits become chronic strain.',
      },
      '40_59': {
        ar: 'شريحة 40–59: أولوية لحماية الصحة الوقائية وتوزيع الأعباء المالية والأسرية والمهنية بعدل.',
        en: 'Ages 40–59: prioritize preventive health, sleep quality, and fair delegation across career and caregiving.',
      },
    },
    thirdExercise: {
      id: 'a4-ex-3',
      illustrationKey: 'youth_boundaries_balance',
      title: { ar: 'ميثاق «التفويض + حد الأزمة + التعافي»', en: 'Delegation, Recovery & Crisis Boundary' },
      duration: { ar: '7 دقائق', en: '7 mins' },
      goal: {
        ar: 'تفعيل الثلاثية العملية لفصل الضغوط المالية والمهنية والصحية دون انهيار.',
        en: 'Activate the three-part safeguard: delegate load, schedule recovery, and mark a crisis boundary.',
      },
      steps: [
        { ar: 'حدّد مهمة واحدة تفوّضها هذا الأسبوع لتخفيف العبء.', en: 'Choose 1 load you will share or delegate this week.' },
        { ar: 'ثبّت موعد تعافٍ قصير يومياً (مشي، نوم مبكر، صمت 15 دقيقة).', en: 'Anchor 1 daily recovery block (walk, earlier sleep, quiet pause).' },
        { ar: 'اكتب حد أزمة واضحاً: «عند إرهاق من 8/10، أؤجل غير العاجل وأطلب استشارة».', en: 'Write 1 crisis rule: “At 8/10 strain, I defer non-urgent items and seek advice.”' },
      ],
      writePrompt: {
        ar: 'ما الخط الأحمر الذي إذا تجاوزه أسبوعي أفعّل خطة التعافي فوراً؟',
        en: 'Which warning line triggers my recovery plan automatically?',
      },
    },
    supportGuidePage: null,
  },
  values: {
    chapterNumber: 5,
    chapterId: 'values',
    featuredQuote: {
      ar: 'القيم الحقيقية تظهر حين تضيق المساحة بين ما تعد به مؤسستك وما تحفظه لأسرتك.',
      en: 'True values show up where organizational expectations meet what you owe your family and peace.',
    },
    shortLetter: mkLetter(
      'عزيزتي{name}، قياس الإشباع منفصلاً عن الإحباط يكشف لكِ أين تعيشين بقيمكِ فعلاً وأين تتصادمين مع توقعاتٍ مفروضة.',
      'عزيزي{name}، قياس الإشباع منفصلاً عن الإحباط يكشف لكَ أين تعيش بقيمكَ فعلاً وأين تتصادم مع توقعاتٍ مفروضة.',
      'مرحباً{name}، فصل الإشباع عن الإحباط يوضح بدقة أين تنسجم القرارات اليومية مع القيم الحقيقية.',
      'Hello{name}, separating need Satisfaction from Frustration clarifies where daily life genuinely honors your core values.',
    ),
    practicalTip: {
      ar: 'استخدم التمركز حول متوسط الفرد (MRAT) عند ترتيب قيمك لتكتشف أولوياتك النسبية بدقة دون انحياز الاستجابة الإيجابية.',
      en: 'Apply within-person centering (MRAT) to read relative value priorities cleanly rather than raw rating highs.',
    },
    reflectivePrompt: {
      ar: 'أي قيمة أكرّر أنني أؤمن بها، لكن جدول أسبوعي الحالي لا يمنحها وقتاً فعلياً؟',
      en: 'Which value do I cherish deeply yet rarely give real time on my weekly calendar?',
    },
    noMergeRule: {
      ar: 'حظر جمع درجات إشباع BPNSFS مع درجات الإحباط في رقم واحد، مع توصية التمركز حول متوسط الفرد (MRAT) لـ PVQ-21 / PVQ-RR.',
      en: 'Never sum BPNSFS Satisfaction and Frustration together; apply MRAT centering for PVQ-21 / PVQ-RR priorities.',
    },
    thirdExercise: {
      id: 'a5-ex-3',
      illustrationKey: 'youth_career_compass',
      title: { ar: 'مراجعة التوافق بين القيم والتقويم', en: 'Values vs. Calendar Audit' },
      duration: { ar: '6 دقائق', en: '6 mins' },
      goal: {
        ar: 'نقل قيمة واحدة مهملة من الشعار إلى موعد أسبوعي ملموس.',
        en: 'Move one neglected value into a concrete weekly calendar block.',
      },
      steps: [
        { ar: 'اختر أعلى قيمتَين في حياتك اليوم (مثل الأمان الأسري أو الاستقلالية).', en: 'Pick your top 2 values today (e.g., family care, autonomy).' },
        { ar: 'احجز لهما 45 دقيقة واضحة في جدول الأسبوع القادم.', en: 'Protect one real 45-minute block for each next week.' },
      ],
      writePrompt: {
        ar: 'أي تنازل يومي صغير يُشعرني أنني أبتعد عن بوصلتي؟',
        en: 'Which tiny daily compromise nudges me furthest from my compass?',
      },
    },
    supportGuidePage: null,
  },
  childhood: {
    chapterNumber: 6,
    chapterId: 'childhood',
    featuredQuote: {
      ar: 'فهم جذورك لا يهدف للوم الأمس، بل لمنع انتقال القسوة غير المقصودة إلى غد أسرتك.',
      en: 'Understanding early roots never aims to blame yesterday—it keeps unintended harshness out of tomorrow’s home.',
    },
    shortLetter: mkLetter(
      'عزيزتي{name}، هذا الفصل يتيح لكِ إعادة صياغة الحدود الأسرية بوعيٍ ودفء، مع فصل واضح بين «فهم النمط» و«تبرير الإيذاء» (ص 198).',
      'عزيزي{name}، هذا الفصل يتيح لكَ إعادة صياغة الحدود الأسرية بوعيٍ ودفء، مع فصل واضح بين «فهم النمط» و«تبرير الإيذاء» (ص 198).',
      'مرحباً{name}، يتيح هذا الفصل إعادة صياغة الحدود الأسرية بوعي، مع الفصل التام بين فهم الأنماط وتبرير الإيذاء (ص 198).',
      'Hello{name}, this chapter helps reshape family boundaries wisely, separating pattern understanding from excusing harm (p. 198).',
    ),
    practicalTip: {
      ar: 'دوّن «عادة طيبة أرثها» و«قاعدة قديمة أُحدّثها» لتعيش دورك الأسري أو الوالدي باختيارٍ واعٍ.',
      en: 'Write “one warm habit I keep” and “one old rule I update” to parent or relate by conscious choice.',
    },
    reflectivePrompt: {
      ar: 'ما السلوك الأسري الذي أرغب أن ينتهي عندي ولا ينتقل إلى من بعدي؟',
      en: 'Which inherited habit do I kindly choose to end with my generation?',
    },
    noMergeRule: {
      ar: 'فصل بُعد الرعاية (Care) عن الحماية المفرطة (Overprotection) في PBI (عكس 3 − raw على سلم 0–3)، مع إبقاء ACEs-10 مسحاً غير تشخيصي مرتبطاً بـ ص 198.',
      en: 'Keep PBI Care and Overprotection strictly separate (reverse 3 − raw on 0–3), with ACEs-10 strictly non-diagnostic and linked to p. 198.',
    },
    thirdExercise: {
      id: 'a6-ex-3',
      illustrationKey: 'youth_boundaries_balance',
      title: { ar: 'بطاقة «إرثٌ أحفظه / إرثٌ أعدّله»', en: 'Keep / Update Legacy Card (p. 198)' },
      duration: { ar: '5 دقائق', en: '5 mins' },
      goal: {
        ar: 'حماية الشراكة والأبناء من إعادة إنتاج أنماط السيطرة القديمة دون جلد للماضي.',
        en: 'Protect partnerships and children from repeating rigid control echoes calmly.',
      },
      steps: [
        { ar: 'اكتب قيمة أسرية دافئة تشعر بالامتنان لها.', en: 'Record 1 warm family habit worth passing forward.' },
        { ar: 'اكتب نمطاً ضاغطاً تقرّر استبداله بحدّ لطيف وواضح.', en: 'Record 1 tense habit you replace with a gentle clear boundary.' },
      ],
      writePrompt: {
        ar: 'إن استثارت الذكريات ضيقاً مستمراً، من الشخص الأمين أو المختص (ص 198) الذي ألجأ إليه؟',
        en: 'If memories stir lingering distress, who trusted or licensed (p. 198) can hold space?',
      },
    },
    supportGuidePage: 198,
  },
  adolescence: {
    chapterNumber: 7,
    chapterId: 'adolescence',
    featuredQuote: {
      ar: 'مراجعة اتجاهك في الأربعين ليست «أزمة»، بل ترقيةٌ واعية لخريطة لم تعد تشبهك.',
      en: 'Re-examining your direction in midlife is never a failure—it is an honest upgrade to an older map.',
    },
    shortLetter: mkLetter(
      'عزيزتي{name}، التفرقة بين الاستكشاف المنظّم والاجترار المرهق تمنحكِ شجاعة إعادة التموضع المهني أو الأسري بثقة.',
      'عزيزي{name}، التفرقة بين الاستكشاف المنظّم والاجترار المرهق تمنحكَ شجاعة إعادة التموضع المهني أو الأسري بثقة.',
      'مرحباً{name}، الفصل بين الاستكشاف المنظّم والاجترار المرهق يدعم إعادة التموضع الواعي بدلاً من وصم «أزمة منتصف العمر».',
      'Hello{name}, distinguishing organized exploration from exhausting rumination reframes midlife shifts as intentional repositioning.',
    ),
    practicalTip: {
      ar: 'حوّل سؤال «هل فات الأوان؟» إلى تجربة عملية صغيرة لمدة 30 يوماً تختبر المسار الجديد دون مخاطرة مالية متسرّعة.',
      en: 'Replace “is it too late?” with a low-risk 30-day pilot that tests your next direction cleanly.',
    },
    reflectivePrompt: {
      ar: 'ما الدور الذي نجحت فيه طويلاً، لكنني أشعر أنه لم يعد يعكس نضجي الحالي؟',
      en: 'Which role have I succeeded at for years that no longer fits who I am becoming?',
    },
    noMergeRule: {
      ar: 'حظر جمع عمليات DIDS الخمس في رقم واحد؛ تُقرأ كل عملية (الالتزام، التماهي، الاستكشاف المتعمّق، إعادة النظر، الاستكشاف المشتّت) منفصلة 0–100.',
      en: 'Never merge DIDS’s 5 identity processes; read Commitment, Identification, In-Depth, Reconsideration, and Ruminative Exploration separately (0–100).',
    },
    subCohortNote: {
      '26_39': {
        ar: 'شريحة 26–39: ركّز على تثبيت الالتزام المختار وتمييزه عن التوقعات العائلية أو المهنية المفروضة.',
        en: 'Ages 26–39: verify chosen commitments feel authentically yours rather than borrowed expectations.',
      },
      '40_59': {
        ar: 'شريحة 40–59: تعامل مع إعادة التقييم المهني والوجودي كحكمة إعادة تموضع وتجديد معنى.',
        en: 'Ages 40–59: treat career or meaning shifts as mature repositioning rather than a crisis label.',
      },
    },
    thirdExercise: {
      id: 'a7-ex-3',
      illustrationKey: 'youth_career_compass',
      title: { ar: 'تجربة «إعادة التموضع الآمن 30 يوماً»', en: '30-Day Safe Repositioning Pilot' },
      duration: { ar: '6 دقائق', en: '6 mins' },
      goal: {
        ar: 'استبدال الاجترار القلق بخطوة اختبار صغيرة محسوبة المخاطر.',
        en: 'Replace anxious rumination with one calm, low-risk real-world test.',
      },
      steps: [
        { ar: 'سمِّ اتجاهاً أو مهارة جديدة ترغب في استكشافها.', en: 'Name 1 role or skill direction you feel curious to test.' },
        { ar: 'صمّم تجربة أسبوعية صغيرة لا تهدّد استقرارك المالي الحالي.', en: 'Design 1 small weekly experiment preserving current stability.' },
      ],
      writePrompt: {
        ar: 'ما أول معلومة حقيقية أحتاج جمعها قبل الحكم على هذا المسار الجديد؟',
        en: 'What single real-world fact do I need before judging this new direction?',
      },
    },
    supportGuidePage: null,
  },
  adulthood: {
    chapterNumber: 8,
    chapterId: 'adulthood',
    featuredQuote: {
      ar: 'الاستدامة المهنية بعد الثلاثين تقوم على جودة قرارك وتجديد مهاراتك لا على عدد ساعاتك.',
      en: 'Long-term career sustainability rests on sharper judgment and refreshed skills—not longer hours.',
    },
    shortLetter: mkLetter(
      'عزيزتي{name}، سواء كنتِ تخططين للترقّي أو التحوّل المدروس أو الخلافة القيادية، تمنحكِ أبعاد CAAS الأربعة مع GSES بوصلةً عملية واضحة.',
      'عزيزي{name}، سواء كنتَ تخطط للترقّي أو التحوّل المدروس أو الخلافة القيادية، تمنحكَ أبعاد CAAS الأربعة مع GSES بوصلةً عملية واضحة.',
      'مرحباً{name}، تجمع أبعاد CAAS الأربعة مع GSES بوصلةً عملية للترقّي والتخصص والخلافة القيادية والتقاعد المبكر أو المستقبلي.',
      'Hello{name}, CAAS’s 4 dimensions paired with GSES offer a steady compass for promotion, specialization, succession, and future retirement.',
    ),
    practicalTip: {
      ar: 'خصّص ساعتين أسبوعياً لبناء مهارة رقمية أو إدارية مستقبلية، وراجع خطتك المالية كل ربع سنة بهدوء.',
      en: 'Invest 2 weekly hours in future-facing digital or leadership skills, and review financial strategy quarterly.',
    },
    reflectivePrompt: {
      ar: 'لو اضطررت لنقل مسؤولياتي لخليفة خلال 6 أشهر، ما الذي يجب توثيقه وتفويضه اليوم؟',
      en: 'If I handed off my role in six months, what needs documenting and delegating starting today?',
    },
    noMergeRule: {
      ar: 'حساب أبعاد CAAS الأربعة (الاهتمام، السيطرة، الفضول، الثقة) ومؤشر الكفاءة الذاتية العامة (GSES) منفصلة بتحويل خطي موحّد 0–100.',
      en: 'Compute CAAS’s 4 pillars (Concern, Control, Curiosity, Confidence) and GSES separately on normalized 0–100 scales.',
    },
    thirdExercise: {
      id: 'a8-ex-3',
      illustrationKey: 'youth_career_compass',
      title: { ar: 'خريطة «الاستدامة والخلافة والقرار المالي»', en: 'Succession, Skills & Strategic Map' },
      duration: { ar: '8 دقائق', en: '8 mins' },
      goal: {
        ar: 'تحويل الرؤية المهنية طويلة الأمد إلى قرار ربع سنوي ملموس.',
        en: 'Translate long-horizon career goals into one quarterly strategic decision.',
      },
      steps: [
        { ar: 'اختر هدفاً واحداً: ترقٍ / تخصص / تحوّل / تهيئة تقاعد.', en: 'Pick 1 primary horizon: promotion, mastery, pivot, or retirement prep.' },
        { ar: 'حدّد مهارة رقمية أو إدارية واحدة تدعم هذا الهدف خلال 90 يوماً.', en: 'Name 1 digital or leadership skill to sharpen within 90 days.' },
        { ar: 'اكتب قراراً مالياً أو تفويضياً واحداً يقلّل المخاطر.', en: 'Record 1 financial or delegation step that reduces single-point risk.' },
      ],
      writePrompt: {
        ar: 'ما القرار الاستراتيجي الواحد الذي يؤجّله خوفي من الخسارة القصيرة؟',
        en: 'Which strategic move am I postponing mainly from short-term discomfort?',
      },
    },
    supportGuidePage: null,
  },
  'trauma-reflection': {
    chapterNumber: 9,
    chapterId: 'trauma-reflection',
    featuredQuote: {
      ar: 'طلب السند عند الفقد أو الأزمة الصحية والمالية علامة حكمة راشدة، لا نقص في الصلابة.',
      en: 'Seeking support during grief, health crises, or financial strain is mature wisdom—never weakness.',
    },
    shortLetter: mkLetter(
      'عزيزتي{name}، يتعامل هذا الفصل برفق مع الفقد العائلي والأزمات الصحية والاقتصادية دون تشخيص، ويُحيلكِ بوضوح لدليل الدعم المختص (ص 198).',
      'عزيزي{name}، يتعامل هذا الفصل برفق مع الفقد العائلي والأزمات الصحية والاقتصادية دون تشخيص، ويُحيلكَ بوضوح لدليل الدعم المختص (ص 198).',
      'مرحباً{name}، يتناول هذا الفصل الفقد العائلي والأزمات الصحية والاقتصادية بوعي غير تشخيصي مع إحالة صريحة لدليل الدعم المختص (ص 198).',
      'Hello{name}, this chapter holds family loss, health shocks, and financial strain non-diagnostically with explicit referral to Licensed Support (p. 198).',
    ),
    practicalTip: {
      ar: 'اخفض الاعتماد على الكبت التعبيري المزمن؛ التعبير الآمن مع شريك موثوق أو مختص مرخّص (ص 198) يحفظ صحتك الجسدية والنفسية.',
      en: 'Ease chronic emotional suppression; safe expression with a trusted person or licensed clinician (p. 198) protects long-term health.',
    },
    reflectivePrompt: {
      ar: 'ما العبء الثقيل الذي أحمله بصمت وأستحق أن أشاركه في مساحة آمنة؟',
      en: 'Which heavy weight have I carried silently that deserves safe, respectful support?',
    },
    noMergeRule: {
      ar: 'حساب إعادة التقييم المعرفي والكبت التعبيري في ERQ منفصلَين دون دمج، مع إطار غير تشخيصي وإحالة صريحة إلى ص 198.',
      en: 'Never merge ERQ Reappraisal and Suppression; maintain strict non-diagnostic framing with explicit p. 198 referral.',
    },
    thirdExercise: {
      id: 'a9-ex-3',
      illustrationKey: 'youth_resilience_steps',
      title: { ar: 'بطاقة الأمان في الأزمات الكبرى (ص 198)', en: 'Major Crisis Safety Card (p. 198)' },
      duration: { ar: '5 دقائق', en: '5 mins' },
      goal: {
        ar: 'تجهيز خطوات عملية فورية عند فقدٍ أو أزمة صحية أو ضائقة اقتصادية.',
        en: 'Keep clear grounding and support contacts ready for heavy life shocks.',
      },
      steps: [
        { ar: 'اكتب اسم شخصَين تثق بالتحدث معهما في وقت الأزمة.', en: 'List 2 trusted people you can call during intense weeks.' },
        { ar: 'ثبّت أول قرار بسيط يؤجّل الضغوط غير الضرورية 72 ساعة.', en: 'Write 1 rule to pause non-essential obligations for 72 hours.' },
        { ar: 'احتفظ بإحالة دليل الدعم المختص (ص 198) في مكان قريب.', en: 'Keep Licensed Support Guide (p. 198) close as a courageous option.' },
      ],
      writePrompt: {
        ar: 'كيف أذكّر نفسي أن الصمود الطويل يحتاج سنداً لا عزلة؟',
        en: 'How will I remind myself that steady endurance relies on support, not isolation?',
      },
    },
    supportGuidePage: 198,
  },
};

// ── Part 4: Adult Extended Battery (EC · EM · PR · TS · AB · DS = 60 items) ──

export interface AdultExtendedAxisSpec {
  code: 'EC' | 'EM' | 'PR' | 'TS' | 'AB' | 'DS';
  label: BilingualText;
  itemsCount: 10;
  integrationTarget: BilingualText;
  adultSignificance: BilingualText;
}

export const ADULT_EXTENDED_BATTERY_MAP: AdultExtendedAxisSpec[] = [
  {
    code: 'EC',
    label: { ar: 'التواصل الانفعالي', en: 'Emotional Communication' },
    itemsCount: 10,
    integrationTarget: { ar: 'الملخص البصري + الفصول 2–3', en: 'Visual Summary + Ch. 2–3' },
    adultSignificance: { ar: 'التفاوض المهني والحوار الأسري الهادئ', en: 'Work negotiation & calm family dialogue' },
  },
  {
    code: 'EM',
    label: { ar: 'إدارة المزاج', en: 'Mood Management' },
    itemsCount: 10,
    integrationTarget: { ar: 'سجل الأدلة + الفصل 4', en: 'Evidence Log + Ch. 4' },
    adultSignificance: { ar: 'ضبط الإرهاق المزمن ومنع التراكم الصامت', en: 'Regulating chronic fatigue & silent buildup' },
  },
  {
    code: 'PR',
    label: { ar: 'المرونة الشخصية', en: 'Personal Resilience' },
    itemsCount: 10,
    integrationTarget: { ar: 'الخلاصة التكاملية + الفصل 4', en: 'Integration Summary + Ch. 4' },
    adultSignificance: { ar: 'التعافي المهني والشخصي بعد الانتكاسات', en: 'Career & personal recovery after setbacks' },
  },
  {
    code: 'TS',
    label: { ar: 'تحمّل الضغط', en: 'Stress Tolerance' },
    itemsCount: 10,
    integrationTarget: { ar: 'سجل الأدلة + الفصول 8–9', en: 'Evidence Log + Ch. 8–9' },
    adultSignificance: { ar: 'الصمود المنظّم في الأزمات المالية والصحية', en: 'Steady pacing in financial & health crises' },
  },
  {
    code: 'AB',
    label: { ar: 'التوازن السلوكي', en: 'Behavioral Balance' },
    itemsCount: 10,
    integrationTarget: { ar: 'الملخص البصري + الفصول 1–5', en: 'Visual Summary + Ch. 1–5' },
    adultSignificance: { ar: 'حماية الحدود بين العمل والأسرة والراحة', en: 'Protecting work, family & rest boundaries' },
  },
  {
    code: 'DS',
    label: { ar: 'اتخاذ القرار', en: 'Decision Self-Efficacy' },
    itemsCount: 10,
    integrationTarget: { ar: 'الخلاصة التكاملية + الفصل 8', en: 'Integration Summary + Ch. 8' },
    adultSignificance: { ar: 'القرارات القيادية والمصيرية بثقة متوازنة', en: 'Grounded leadership & major life decisions' },
  },
];

// ── Conditional Standalone Module: Workplace/Institutional/Digital Mistreatment

export const ADULT_STANDALONE_BULLYING_MODULE = {
  moduleId: 'standalone_bullying',
  outsideMainNumbering: true as const,
  supportGuidePage: 198 as const,
  title: {
    ar: 'الوحدة المستقلة — التنمر والإيذاء المتكرر (خارج الترقيم 0–14)',
    en: 'Standalone Module — Repeated Mistreatment & Bullying (Outside 0–14)',
  },
  subtitle: {
    ar: 'تفعيل شرطي لبيئة العمل، الإيذاء المؤسسي أو الرقمي، مع توثيق آمن وإحالة مباشرة لدليل الدعم المختص (ص 198).',
    en: 'Conditional activation for workplace, institutional, or digital mistreatment—with safe documentation and p. 198 referral.',
  },
  safetyMessage: {
    ar: 'المسؤولية عن الإيذاء المتكرر لا تقع أبداً على من يتعرض له. التوثيق الهادئ والحدود الواضحة وحماية الخصوصية هي أول خطوط الأمان.',
    en: 'Responsibility for repeated mistreatment never belongs to the target. Calm documentation, clear limits, and privacy come first.',
  },
  documentationSteps: [
    {
      ar: 'سجّل التاريخ، الوقت، المكان أو المنصة، والشهود المحتملين بصياغة واقعية محايدة.',
      en: 'Log date, time, location or platform, and potential witnesses in calm, factual wording.',
    },
    {
      ar: 'احتفظ بنسخ آمنة من الرسائل أو البريد الإلكتروني أو اللقطات في مجلد خاص خارج جهاز العمل المشترك.',
      en: 'Keep safe copies of emails, messages, or screenshots outside shared workplace devices.',
    },
    {
      ar: 'حدّد مسار التصعيد الرسمي المناسب (الموارد البشرية، لجنة النزاهة، أو مستشار قانوني مختص) دون مواجهة متسرّعة.',
      en: 'Map the safest formal channel (HR, ombudsman, or legal advisor) rather than rushing into confrontation.',
    },
    {
      ar: 'راجع دليل الدعم المختص المرخّص (ص 198) متى أثر الإيذاء على نومك أو استقرارك المهني والأسري.',
      en: 'Consult the Licensed Support Guide (p. 198) whenever mistreatment affects sleep, work, or family calm.',
    },
  ] as BilingualText[],
  scoringNote: {
    ar: 'مقياس 0–4 مع عكس البنود السالبة (4 − raw) وتحويل خطي 0–100، مع بقاء الوحدة خارج ترقيم الفصول الأساسية.',
    en: '0–4 scale with reverse keying (4 − raw) and 0–100 normalization; stays strictly outside main chapter numbering.',
  },
};

// ── Closing & Appendices (pp. 191–200) + 90-Day Implementation Intentions ───

export interface AdultAppendixSectionSpec {
  pages: string;
  title: BilingualText;
  summary: BilingualText;
}

export const ADULT_CLOSING_APPENDICES_MAP: AdultAppendixSectionSpec[] = [
  {
    pages: '191–192',
    title: { ar: 'الخلاصة التكاملية', en: 'Integration Summary' },
    summary: {
      ar: 'ربط الفصول 1–9 والبطارية الموسّعة (EC–DS) وأنماط الحماية القيادية والأسرية.',
      en: 'Connects Chapters 1–9, Extended Battery (EC–DS), and leadership/family protective patterns.',
    },
  },
  {
    pages: '193–195',
    title: { ar: 'خطة 90 يوماً (Implementation Intentions)', en: '90-Day Implementation Intentions Plan' },
    summary: {
      ar: 'خطة نمو عملية لـ 3 أشهر بصيغة «إذا حدث X فإنني أفعل Y» تركز على الاستدامة، التفويض، والصحة الوقائية.',
      en: '3-month “If X, then Y” action plan focused on Sustainability, Delegation, and Preventive Health.',
    },
  },
  {
    pages: '196–197',
    title: { ar: 'المراجع العلمية المحكمة', en: 'Peer-Reviewed References' },
    summary: {
      ar: 'قائمة المصادر والأدوات العلمية الرسمية وروابط DOI المعتمدة لنسخة الراشدين.',
      en: 'Official published citations, reliability benchmarks, and DOIs for the Adult Edition.',
    },
  },
  {
    pages: '198',
    title: { ar: 'دليل الدعم المختص المرخّص', en: 'Licensed Support Guide' },
    summary: {
      ar: 'معايير وطرق الاستعانة بمختص نفسي مرخّص (مرتبط بالفصلين 6 و9 ووحدة standalone_bullying).',
      en: 'Clear pathways to licensed mental health care (linked to Ch. 6, Ch. 9, and standalone_bullying).',
    },
  },
  {
    pages: '199–200',
    title: { ar: 'رسالة إلى المستقبل والخاتمة', en: 'Letter to the Future & Closing' },
    summary: {
      ar: 'رسالة للذات وأولويات طويلة المدى وصفحة الختام ضمن سقف 200 صفحة.',
      en: 'Self-addressed future letter, long-horizon priorities, and closing reflection (200-page cap).',
    },
  },
];

export interface Adult90DayPlanPhase {
  month: 1 | 2 | 3;
  pillar: BilingualText;
  ifThenRule: BilingualText;
  weeklyCheck: BilingualText;
}

export const ADULT_90_DAY_IMPLEMENTATION_INTENTIONS: Adult90DayPlanPhase[] = [
  {
    month: 1,
    pillar: { ar: 'الشهر 1 · الاستدامة وضبط الإيقاع', en: 'Month 1 · Sustainability & Pacing' },
    ifThenRule: {
      ar: 'إذا وصلت الساعة إلى نهاية الدوام المتّفق عليه، فإنني أدوّن مهام الغد في سطرين وأُغلق الإشعارات المهنية.',
      en: 'If the workday closing bell arrives, then I jot two lines for tomorrow and mute work alerts.',
    },
    weeklyCheck: {
      ar: 'مراجعة أسبوعية: كم يوماً حافظت فيه على ساعة إغلاق واضحة؟',
      en: 'Weekly check: how many days did I honor a clear closing hour?',
    },
  },
  {
    month: 2,
    pillar: { ar: 'الشهر 2 · التفويض وبناء الحدود', en: 'Month 2 · Delegation & Boundaries' },
    ifThenRule: {
      ar: 'إذا طلب مني أحد مهمة متكررة خارج أولوياتي، فإنني أختار بين التفويض الواضح أو الاعتذار الهادئ أو الجدولة المؤجّلة.',
      en: 'If a low-priority repeat task lands on my desk, then I delegate clearly, defer politely, or decline calmly.',
    },
    weeklyCheck: {
      ar: 'مراجعة أسبوعية: ما المهمة الواحدة التي حرّرت وقتي بتفويضها؟',
      en: 'Weekly check: which one delegated task freed real breathing room?',
    },
  },
  {
    month: 3,
    pillar: { ar: 'الشهر 3 · الصحة الوقائية والأفق الطويل', en: 'Month 3 · Preventive Health & Horizon' },
    ifThenRule: {
      ar: 'إذا شعرت بتراكم ضغطٍ فوق 7/10 ليومين متتاليين، فإنني أحجز فحصاً أو استراحة جسدية وأفعّل خطة الدعم (ص 198 عند الحاجة).',
      en: 'If strain stays above 7/10 for two days straight, then I prioritize rest/check-up and activate support (p. 198 if needed).',
    },
    weeklyCheck: {
      ar: 'مراجعة أسبوعية: هل نلتُ نصيبي العادل من النوم والحركة والدفء الأسري؟',
      en: 'Weekly check: did I honor sleep, movement, and calm family time?',
    },
  },
];

export function buildAdult7SectionChapter(
  chapterId: string,
  displayName: string,
  sex?: SexOption,
) {
  const enrichment = ADULT_CHAPTER_ENRICHMENTS[chapterId];
  return {
    chapterId,
    pageBudget: [...ADULT_7_SECTION_PAGE_BUDGET],
    totalPages: 20,
    sections: ADULT_7_SECTION_TEMPLATE.map((sec) => ({
      ...sec,
      featuredQuote: sec.sectionNumber === 1 ? enrichment?.featuredQuote : undefined,
      shortLetter: sec.sectionNumber === 5 ? enrichment?.shortLetter(displayName, sex) : undefined,
      guideline: sec.sectionNumber === 6 ? enrichment?.practicalTip : undefined,
      reflectivePrompt: sec.sectionNumber === 7 ? enrichment?.reflectivePrompt : undefined,
    })),
    supportGuidePage: enrichment?.supportGuidePage ?? null,
    noMergeRule: enrichment?.noMergeRule ?? null,
  };
}
