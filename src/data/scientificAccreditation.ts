import type { BilingualText } from '../types/platform';

export interface ScientificAccreditationCard {
  chapterId: string;
  section: 'core' | 'development' | 'extended' | 'validity';
  chapterNumber: number;
  targetItemRange: BilingualText;
  frameworkTitle: BilingualText;
  theorists: BilingualText;
  dimensions: BilingualText;
  selectionRationale: BilingualText;
  alignmentAudit: BilingualText;
  referenceSource: BilingualText;
  licensingNote: BilingualText;
}

export interface InternalScaleProtocol {
  title: BilingualText;
  likertRule: BilingualText;
  reverseRule: BilingualText;
  safetyGateRule: BilingualText;
  licensingRule: BilingualText;
}

export interface LinkingMatrixRow {
  chapterNumber: number;
  chapterTitle: BilingualText;
  primaryAxis: BilingualText;
  supportingAxes: BilingualText;
  actualChange: BilingualText;
}

export interface RoadmapStage {
  phase: number;
  daysLabel: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  weeks: { label: BilingualText; action: BilingualText }[];
}

export const INTERNAL_SCALE_PROTOCOL: InternalScaleProtocol = {
  title: {
    ar: 'تثبيت المقياس الداخلي وبوابة الأمان',
    en: 'Internal Scale Standard & Safety Gate Protocol',
  },
  likertRule: {
    ar: 'مقياس ليكرت (1–5 + تخطي): 1 = لا ينطبق إطلاقاً، 2 = ينطبق نادراً، 3 = ينطبق أحياناً / متوازن، 4 = ينطبق غالباً، 5 = ينطبق تماماً. يُستبعد خيار «تخطي» من البسط والمقام.',
    en: 'Likert scale (1–5 + Skip): 1 = Does not apply at all, 2 = Rarely applies, 3 = Sometimes applies / Balanced, 4 = Often applies, 5 = Applies completely. “Skip” is excluded from both numerator and denominator.',
  },
  reverseRule: {
    ar: 'قاعدة العكس: تُطبَّق المعادلة (6 − X) على مستوى البند المعكوس قبل أي تجميع أو ترجيح.',
    en: 'Reverse scoring: applies (6 − X) at the individual item level prior to any averaging or weighting.',
  },
  safetyGateRule: {
    ar: 'بوابة الأمان: تُفعَّل عند مؤشرات الضغط الحاد أو التفكك (TS-2 ≥ 4 أو TS-4 ≥ 4) أو إشارات الضائقة في الأسئلة المفتوحة، وتحوّل مسار التخصيص إلى تهدئة وتنظيم ذاتي وتوجيه مختص دون إصدار أحكام.',
    en: 'Safety Gate: activates when acute stress/dissociation indicators appear (TS-2 ≥ 4 or TS-4 ≥ 4) or distress cues appear in open-ended responses, routing guidance toward grounding, self-regulation, and non-judgmental professional referral.',
  },
  licensingRule: {
    ar: 'تنبيه حقوق الملكية العلمية: لا ننسخ بنوداً حرفية محمية، بل نُصنّف البنود الإرشادية حسب الأبعاد الحقيقية لكل أداة، ونُبيّن أي بند يخرج عن نطاق الأداة الأصلية.',
    en: 'Scientific Licensing Notice: We never copy protected verbatim items; guidance items are aligned to each instrument’s real dimensions, and any out-of-scope item is explicitly flagged or excluded.',
  },
};

/**
 * Full audited Scientific Accreditation Cards across all 16 sections:
 * - Section I (Chapters 1–5): 51 items (P1-01..P1-10, E2-01..E2-11, A3-01..A3-10, C4-01..C4-10, V5-01..V5-10)
 * - Section II (Chapters 6–9): 40 items (C6-01..C6-10, A7-01..A7-10, U8-01..U8-10, T9-01..T9-10)
 * - Section III (Extended Battery EC–DS + VL): 64 items (10 × 6 + 4)
 */
export const ALL_ACCREDITATION_CARDS: ScientificAccreditationCard[] = [
  // --- Section I (Chapters 1–5) ---
  {
    chapterId: 'personality',
    section: 'core',
    chapterNumber: 1,
    targetItemRange: { ar: '10 بنود معتمدة (P1-01 إلى P1-10)', en: '10 audited items (P1-01 to P1-10)' },
    frameworkTitle: {
      ar: 'IPIP-NEO / NEO-PI-R (مجموعة العناصر الشخصية للمجال العام — Goldberg / Costa & McCrae).',
      en: 'IPIP-NEO / NEO-PI-R (Public-Domain Personality Item Pool — Goldberg / Costa & McCrae).',
    },
    theorists: {
      ar: 'لويس غولدبرغ (Goldberg / IPIP)، وبول كوستا وروبرت ماكراي (Costa & McCrae).',
      en: 'Lewis Goldberg (IPIP), Paul Costa & Robert McCrae.',
    },
    dimensions: {
      ar: 'الانفتاح على الخبرة، الانضباط الضميري، الانبساط، الودّ / التوافق، والاستقرار الانفعالي.',
      en: 'Openness, Conscientiousness, Extraversion, Agreeableness, and Emotional Stability.',
    },
    selectionRationale: {
      ar: 'بندان لكل عامل من العوامل الخمسة (مباشر وعكسي) كمدخل استكشافي متوازن دون ادعاء أنه نسخة مقنّنة من NEO.',
      en: 'Two balanced items per factor (direct and reverse) providing an exploratory entry point without claiming to be a standardized NEO form.',
    },
    alignmentAudit: {
      ar: 'البنود P1-01 إلى P1-10 تطابق العوامل الخمسة مباشرة. أما P1-11 (المرونة التكيفية) فليست عاملاً مستقلاً في الخمسة الكبار لذا أُبعدت عن درجة العوامل الخمسة.',
      en: 'P1-01 through P1-10 map directly to the five factors. P1-11 (adaptive resilience) is excluded from the five-factor score.',
    },
    referenceSource: {
      ar: 'مراجعات الأدلة النفسية (APA PsycTests / Buros) والدراسات العربية المقننة للخمسة الكبار في الإرشاد التربوي.',
      en: 'APA PsycTests / Buros reviews and Arabic educational-counseling validations of the Big Five.',
    },
    licensingNote: {
      ar: 'لا يتضمّن نسخاً حرفياً لبنود NEO-FFI أو NEO-PI-R المحمية بحقوق نشر.',
      en: 'Contains no verbatim reproduction of copyrighted NEO-FFI or NEO-PI-R items.',
    },
  },
  {
    chapterId: 'emotional-intelligence',
    section: 'core',
    chapterNumber: 2,
    targetItemRange: { ar: '11 بنداً معتمداً (E2-01 إلى E2-11)', en: '11 audited items (E2-01 to E2-11)' },
    frameworkTitle: {
      ar: 'SSEIT / WLEIS لمقاييس التقرير الذاتي — مع الإشارة أن MSCEIT اختبار قدرة أدائي وليس تقريرياً.',
      en: 'SSEIT / WLEIS for self-report — noting MSCEIT is a performance-based ability test.',
    },
    theorists: {
      ar: 'ماير وسالوفي وكاروسو (نظرية)؛ وشوت وونغ ولاو (التقرير الذاتي).',
      en: 'Mayer, Salovey & Caruso (theory); Schutte and Wong & Law (self-report).',
    },
    dimensions: {
      ar: 'الوعي بالمشاعر وتسميتها، تنظيم الانفعال، التعاطف، ومهارة الحوار وإدارة الخلاف.',
      en: 'Emotional awareness & labeling, regulation, empathy, and relational dialogue.',
    },
    selectionRationale: {
      ar: 'بنود سلوكية-تأملية تقيس «الوعي والتنظيم المدرك ذاتياً» لأن القياس الذاتي لا يغني عن المهام الأدائية الفعلية.',
      en: 'Behavioral-reflective items measuring perceived awareness and regulation rather than performance testing.',
    },
    alignmentAudit: {
      ar: 'البنود E2-01 إلى E2-11 تطابق أبعاد تقييم المشاعر وتنظيمها واستخدامها في التفاعل كقياس ذاتي إرشادي.',
      en: 'Items E2-01 through E2-11 align with perceiving, regulating, and using emotions in interaction.',
    },
    referenceSource: {
      ar: 'أدبيات القياس التربوي والنفسي للذكاء الانفعالي (Mayer & Salovey؛ Schutte؛ PsycTests).',
      en: 'Measurement literature on emotional intelligence (Mayer & Salovey; Schutte; PsycTests).',
    },
    licensingNote: {
      ar: 'لا يتضمّن بنوداً أو مهاماً محمية من MSCEIT أو EQ-i أو ECI.',
      en: 'Contains no protected items or tasks from MSCEIT, EQ-i, or ECI.',
    },
  },
  {
    chapterId: 'attachment',
    section: 'core',
    chapterNumber: 3,
    targetItemRange: { ar: '10 بنود معتمدة (A3-01 إلى A3-10)', en: '10 audited items (A3-01 to A3-10)' },
    frameworkTitle: {
      ar: 'ECR-R / ECR-RS (Fraley, Brennan & Shaver) ضمن إطار التعلق (Bowlby & Ainsworth).',
      en: 'ECR-R / ECR-RS (Fraley, Brennan & Shaver) within Bowlby & Ainsworth theory.',
    },
    theorists: {
      ar: 'بولبي وأينسورث (الأساس النظري)؛ وبرينان وكلارك وشافر وفرايلي (القياس).',
      en: 'Bowlby & Ainsworth (theory); Brennan, Clark, Shaver & Fraley (measurement).',
    },
    dimensions: {
      ar: 'قلق التعلق/الهجر (anxiety-dim)، تجنّب القرب (avoidance-dim)، والأمان العلائقي المساند (secure-base).',
      en: 'Attachment anxiety, attachment avoidance, and a separate supportive relational-security subscale.',
    },
    selectionRationale: {
      ar: 'يُستخدم كإطار لأنماط التفاعل والحدود في العلاقات لا كتصنيف سريري جامد، مع مراعاة الفروق الثقافية.',
      en: 'Framed as relational interaction and boundary patterns rather than rigid clinical labels.',
    },
    alignmentAudit: {
      ar: 'A3-01 وA3-10 صياغتان إرشاديتان داعمتان للأمان العلائقي ومفصولتان في الحساب ضمن محور (secure-base) عن بُعدي القلق والتجنّب.',
      en: 'A3-01 and A3-10 are supportive relational-security items scored separately in secure-base.',
    },
    referenceSource: {
      ar: 'دراسات التحقق العاملي لـ ECR-R / ECR-RS في الأبحاث الأكاديمية المنشورة.',
      en: 'Peer-reviewed factor-analytic validation studies of ECR-R / ECR-RS.',
    },
    licensingNote: {
      ar: 'لا يدّعي تمثيل نسخة مرخّصة أو إعادة نشر حرفية لمقياسي ECR-R أو AAS.',
      en: 'Does not claim to be a licensed form or verbatim reprint of ECR-R or AAS.',
    },
  },
  {
    chapterId: 'coping',
    section: 'core',
    chapterNumber: 4,
    targetItemRange: { ar: '10 بنود معتمدة (C4-01 إلى C4-10)', en: '10 audited items (C4-01 to C4-10)' },
    frameworkTitle: {
      ar: 'Brief-COPE (Carver) — مع مراعاة أن CD-RISC مقياس تجاري محمي ولا يُنسب إليه محتوى دون ترخيص.',
      en: 'Brief-COPE (Carver) — excluding unlicensed attribution to commercial CD-RISC.',
    },
    theorists: {
      ar: 'لازاروس وفولكمان (النظرية)؛ وتشارلز كارفر (Brief-COPE).',
      en: 'Lazarus & Folkman (theory); Charles Carver (Brief-COPE).',
    },
    dimensions: {
      ar: 'المواجهة النشطة وحل المشكلة، إعادة التأطير/القبول، طلب الدعم الاجتماعي، وعدم التجنّب/الهروب.',
      en: 'Problem-focused coping, reframing/acceptance, support seeking, and non-avoidance.',
    },
    selectionRationale: {
      ar: 'مثالي لربط الاختبار مباشرة بتمارين الفصول لأن استراتيجيات المواجهة قابلة للتعلم والتدريب الإرشادي.',
      en: 'Connects directly to exercises because coping strategies are learnable and trainable.',
    },
    alignmentAudit: {
      ar: 'جميع البنود العشرة (C4-01 إلى C4-10) تتسق مباشرة مع استراتيجيات المواجهة النشطة وإعادة التأطير وطلب الدعم والتجنّب.',
      en: 'All ten items align directly with active coping, reframing, support seeking, and avoidance.',
    },
    referenceSource: {
      ar: 'مراجعات التحكيم لـ Brief-COPE في البحوث التربوية والصحية.',
      en: 'Validation reviews of Brief-COPE in educational and health research.',
    },
    licensingNote: {
      ar: 'لا يتضمّن أي محتوى أو بنود منسوبة لمقياس CD-RISC المحمي دون ترخيص.',
      en: 'Contains no content or items attributed to copyrighted CD-RISC.',
    },
  },
  {
    chapterId: 'values',
    section: 'core',
    chapterNumber: 5,
    targetItemRange: { ar: '10 بنود معتمدة (V5-01 إلى V5-10)', en: '10 audited items (V5-01 to V5-10)' },
    frameworkTitle: {
      ar: 'إطار مزدوج: PVQ / Schwartz Values Survey (القيم) + BPNS / SDT (الحاجات النفسية الأساسية).',
      en: 'Dual framework: PVQ / Schwartz Values Survey + BPNS / SDT (Basic Psychological Needs).',
    },
    theorists: {
      ar: 'شالوم شوارتز (القيم)؛ وإدوارد ديسي وريتشارد رايان (SDT / BPNS).',
      en: 'Shalom Schwartz (values); Edward Deci & Richard Ryan (SDT / BPNS).',
    },
    dimensions: {
      ar: 'الاستقلالية، الكفاءة، الانتماء، والمساهمة/الأثر النافع.',
      en: 'Autonomy, competence, belonging, and contribution.',
    },
    selectionRationale: {
      ar: 'يربط بين «ما يهم القارئ» و«خطة الـ 90 يوماً» دون تحميله أحكاماً أخلاقية.',
      en: 'Bridges what matters to the reader with the 90-day plan without moralizing.',
    },
    alignmentAudit: {
      ar: 'تعكس الاستقلالية والكفاءة والانتماء ضمن إطار إرشادي تربوي مزدوج التسمية (لا يُدَّعى أنه نسخة مقنّنة من PVQ).',
      en: 'Reflects autonomy, competence, and belonging under an explicitly dual framework.',
    },
    referenceSource: {
      ar: 'الأطر المنشورة لـ Schwartz وBPNS / SDT في علم النفس التربوي.',
      en: 'Published Schwartz Values and BPNS / SDT frameworks in educational psychology.',
    },
    licensingNote: {
      ar: 'بنود أصلية مخصّصة للمنصة دون نسخ حرفي لمقاييس محمية.',
      en: 'Original platform items with no verbatim copying.',
    },
  },

  // --- Section II (Chapters 6–9) ---
  {
    chapterId: 'childhood',
    section: 'development',
    chapterNumber: 6,
    targetItemRange: { ar: '10 بنود حساسة (C6-01 إلى C6-10)', en: '10 sensitive items (C6-01 to C6-10)' },
    frameworkTitle: {
      ar: 'PBI (Parental Bonding Instrument — Parker, Tupling & Brown) + نظرية إريكسون والتعلق المبكر (Bowlby & Ainsworth).',
      en: 'PBI (Parker, Tupling & Brown) + Erikson & Bowlby/Ainsworth attachment framework.',
    },
    theorists: {
      ar: 'إريك إريكسون، جون بولبي، ماري أينسورث، وباركر وتوبلينغ وبراون (PBI).',
      en: 'Erik Erikson, John Bowlby, Mary Ainsworth, and Parker, Tupling & Brown (PBI).',
    },
    dimensions: {
      ar: 'الإتاحة العاطفية، الدفء والقبول، مساحة اللعب والفضول، والضبط/الرقابة المدرَكة.',
      en: 'Emotional availability, warmth & acceptance, play & curiosity, and perceived control.',
    },
    selectionRationale: {
      ar: 'يُعرض كـ «المناخ الأسري والدفء المدرَك بأثر رجعي» لا كفحص صدمة أو إساءة (بدلاً من أدوات إكلينيكية كـ ACEs أو CTQ-SF).',
      en: 'Framed as retrospective perceived family climate rather than clinical trauma/abuse screening (not ACEs or CTQ-SF).',
    },
    alignmentAudit: {
      ar: 'جميع البنود C6-01 إلى C6-10 موسومة كـ (حساس) وصيغت بلغة استرجاعية إرشادية آمنة تتيح التخطي.',
      en: 'All items C6-01 to C6-10 are tagged sensitive and written in safe retrospective guidance language.',
    },
    referenceSource: {
      ar: 'دراسات التحقق لـ PBI والأطر المنشورة في علم النفس النمائي.',
      en: 'PBI validation studies and published developmental psychology frameworks.',
    },
    licensingNote: {
      ar: 'بنود إرشادية أصلية — ليست نسخة من PBI أو ACEs أو CTQ-SF.',
      en: 'Original guidance items — not a reprint of PBI, ACEs, or CTQ-SF.',
    },
  },
  {
    chapterId: 'adolescence',
    section: 'development',
    chapterNumber: 7,
    targetItemRange: { ar: '10 بنود معتمدة (A7-01 إلى A7-10)', en: '10 audited items (A7-01 to A7-10)' },
    frameworkTitle: {
      ar: 'EOM-EIS / Ego Identity Process Questionnaire (مارسيا وإريكسون) + RSES (Rosenberg Self-Esteem Scale).',
      en: 'EOM-EIS / Ego Identity Process Questionnaire (Marcia & Erikson) + RSES.',
    },
    theorists: {
      ar: 'إريك إريكسون، جيمس مارسيا (وضعيات الهوية)، وموريس روزنبرغ (تقدير الذات).',
      en: 'Erik Erikson, James Marcia (identity statuses), and Morris Rosenberg (self-esteem).',
    },
    dimensions: {
      ar: 'الاستكشاف والالتزام في الهوية، الانتماء والقبول بين الأقران، وصورة الذات/تقديرها.',
      en: 'Identity exploration & commitment, peer belonging, and self-image/self-esteem.',
    },
    selectionRationale: {
      ar: 'مناسب جداً لخلفية الإرشاد المدرسي لأنه يركز على بناء الهوية والحدود الاجتماعية دون توصيف مرضي.',
      en: 'Ideal for school counseling focus on identity formation and boundaries without pathologizing.',
    },
    alignmentAudit: {
      ar: 'تغطي A7-01 إلى A7-10 الاستكشاف والالتزام والانتماء وتقدير الذات المسترشد بـ RSES.',
      en: 'A7-01 to A7-10 cover exploration, commitment, belonging, and RSES-informed self-esteem.',
    },
    referenceSource: {
      ar: 'الأدبيات المنشورة حول وضع الهوية (Marcia) ومقاييس تقدير الذات في البيئات المدرسية.',
      en: 'Published literature on Marcia identity statuses and school-context self-esteem.',
    },
    licensingNote: {
      ar: 'صياغة أصلية إرشادية — لا تدّعي إعادة نشر حرفية لمقاييس محمية.',
      en: 'Original guidance wording — no verbatim reproduction of copyrighted scales.',
    },
  },
  {
    chapterId: 'adulthood',
    section: 'development',
    chapterNumber: 8,
    targetItemRange: { ar: '10 بنود معتمدة (U8-01 إلى U8-10)', en: '10 audited items (U8-01 to U8-10)' },
    frameworkTitle: {
      ar: 'IDEA (Inventory of Dimensions of Emerging Adulthood — Reifman, Arnett & Colwell) + BPNSFS (Deci & Ryan).',
      en: 'IDEA (Reifman, Arnett & Colwell) + BPNSFS (Deci & Ryan).',
    },
    theorists: {
      ar: 'ريفمان وأرنت وكولويل (IDEA)، وإدوارد ديسي وريتشارد رايان (BPNSFS / SDT).',
      en: 'Reifman, Arnett & Colwell (IDEA); Edward Deci & Richard Ryan (BPNSFS / SDT).',
    },
    dimensions: {
      ar: 'تأليف المسار واتخاذ القرار، الكفاءة والحدود العملية، التوازن بين العمل والحميمية، والمرونة أمام التوقعات.',
      en: 'Self-authorship, competence & boundaries, work-intimacy balance, and autonomy.',
    },
    selectionRationale: {
      ar: 'يربط مباشرة بين اختيارات الحياة اليومية و«خطة الـ 90 يوماً» في نهاية الكتاب.',
      en: 'Connects daily life decisions directly with the 90-day plan at the end of the book.',
    },
    alignmentAudit: {
      ar: 'تجمع U8-01 إلى U8-10 بين تأليف المسار وإشباع/إحباط الحاجة للاستقلالية والكفاءة والحدود.',
      en: 'U8-01 to U8-10 unite emerging-adulthood authorship with need satisfaction and boundaries.',
    },
    referenceSource: {
      ar: 'دراسات التحقق العاملي لـ IDEA وBPNSFS في البحوث الأكاديمية.',
      en: 'Factor-analytic validation studies of IDEA and BPNSFS.',
    },
    licensingNote: {
      ar: 'بنود أصلية إرشادية مستلهمة نظرياً دون نسخ حرفي.',
      en: 'Original theoretically informed items without verbatim copying.',
    },
  },
  {
    chapterId: 'trauma-reflection',
    section: 'development',
    chapterNumber: 9,
    targetItemRange: { ar: '10 بنود حساسة (T9-01 إلى T9-10)', en: '10 sensitive items (T9-01 to T9-10)' },
    frameworkTitle: {
      ar: 'PTGI (Posttraumatic Growth Inventory — Tedeschi & Calhoun) + إطار التنظيم العصبي الواعي بالضغط (Herman / van der Kolk).',
      en: 'PTGI (Tedeschi & Calhoun) + stress-aware self-regulation psychoeducation (Herman / van der Kolk).',
    },
    theorists: {
      ar: 'ريتشارد تيديشي ولورانس كالهون (PTGI)، جوديث هيرمان وفان دير كولك (خلفية تثقيفية).',
      en: 'Tedeschi & Calhoun (PTGI); Herman & van der Kolk (educational context only).',
    },
    dimensions: {
      ar: 'اليقظة الجسدية العامة، قابلية التهدئة بعد التوتر، إعادة بناء المعنى، وطلب الدعم المتخصص.',
      en: 'General bodily alertness, settling after tension, meaning reconstruction, and safe support.',
    },
    selectionRationale: {
      ar: 'لا يجوز تقديم أدوات سريرية كـ PCL-5 أو DES-II كاختبار ذاتي؛ تقتصر البنود على الاستجابة للضغط والتعافي والمعنى مع ارتباطها ببوابة الأمان.',
      en: 'Clinical tools like PCL-5 or DES-II must never appear as self-tests; items focus strictly on regulation, meaning, and Safety Gate routing.',
    },
    alignmentAudit: {
      ar: 'جميع البنود T9-01 إلى T9-10 موسومة كـ (حساس) وموجهة للتهدئة والفهم والمعنى لا التشخيص.',
      en: 'All T9-01 to T9-10 items are sensitive and oriented toward calming, insight, and meaning.',
    },
    referenceSource: {
      ar: 'مراجعات PTGI والأدلة الإرشادية للوقاية النفسية في المدارس.',
      en: 'PTGI reviews and school-based psychological prevention guidelines.',
    },
    licensingNote: {
      ar: 'ليست أداة تشخيص لاضطراب كرب ما بعد الصدمة ولا تتضمن بنود PCL-5 أو DES-II.',
      en: 'Not a PTSD diagnostic tool; contains no PCL-5 or DES-II items.',
    },
  },

  // --- Section III (Extended Battery EC–DS + Validity Layer) ---
  {
    chapterId: 'ext-ec',
    section: 'extended',
    chapterNumber: 10,
    targetItemRange: { ar: '10 بنود · وزن 1.1 (EC-1 إلى EC-10)', en: '10 items · weight 1.1 (EC-1 to EC-10)' },
    frameworkTitle: {
      ar: 'مؤشر إرشادي أصلي مسترشد بنظرية الأنظمة الأسرية (Bowen) وخلفيات PBI / FES.',
      en: 'Original guidance indicator informed by Bowen Family Systems and PBI / FES literature.',
    },
    theorists: {
      ar: 'موراي بوين (Bowen)، باركر وتوبلينغ وبراون (PBI)، وموس وموس (FES).',
      en: 'Murray Bowen, Parker/Tupling/Brown (PBI), and Moos & Moos (FES).',
    },
    dimensions: {
      ar: 'قابلية التنبؤ بالمناخ المنزلي، وضوح التواصل، والمنزل كمساحة تعافٍ مقابل الاستنفار.',
      en: 'Home predictability, communication clarity, and recovery vs. alertness.',
    },
    selectionRationale: {
      ar: 'وزن مرجعي 1.1 لتخصيص أمثلة الحدود والتواصل الأسري في الكتاب.',
      en: 'Weight 1.1 to tailor family communication and boundary examples.',
    },
    alignmentAudit: {
      ar: 'العكس: EC-5، EC-6، EC-7، EC-9. جميع البنود أصلية غير منقولة من مقاييس سريرية.',
      en: 'Reverse items: EC-5, EC-6, EC-7, EC-9. Strictly original non-clinical indicators.',
    },
    referenceSource: {
      ar: 'الأطر المنشورة للبيئة الأسرية ومراجعات القياس التربوي غير التشخيصي.',
      en: 'Published family-environment literature and non-diagnostic educational measurement reviews.',
    },
    licensingNote: {
      ar: 'جزء من «بطارية المؤشرات الإرشادية الموسّعة» الأصلية — وليست نسخة من CTQ-SF أو FES.',
      en: 'Part of the original extended guidance battery — not CTQ-SF or FES.',
    },
  },
  {
    chapterId: 'ext-em',
    section: 'extended',
    chapterNumber: 11,
    targetItemRange: { ar: '10 بنود · وزن 1.2 (EM-1 إلى EM-10)', en: '10 items · weight 1.2 (EM-1 to EM-10)' },
    frameworkTitle: {
      ar: 'مؤشر الاستجابة العاطفية والاعتراف بالاحتياج — مسترشد بأدبيات التحقق العاطفي وDERS.',
      en: 'Emotional Responsiveness & Need Recognition — informed by validation literature & DERS.',
    },
    theorists: {
      ar: 'أدبيات الانعكاس العاطفي ونظريات التعلق، وغراتز ورومر (DERS).',
      en: 'Emotional mirroring/attachment literature and Gratz & Roemer (DERS).',
    },
    dimensions: {
      ar: 'ترجمة المشاعر في البدايات، طلب المساندة، والتمييز بين الأداء والاحتياج الإنساني.',
      en: 'Early emotion naming, seeking comfort, and separating worth from performance.',
    },
    selectionRationale: {
      ar: 'وزن مرجعي 1.2؛ يرفع أولوية تمارين تسمية المشاعر والرحمة بالذات.',
      en: 'Weight 1.2; raises priority for emotion-labeling and self-compassion exercises.',
    },
    alignmentAudit: {
      ar: 'العكس: EM-1، EM-8، EM-10. فحص اتساق: EM-2 مقابل VL-3. يُعرض كمؤشر استجابة عاطفية لا تشخيص إهمال إكلينيكي.',
      en: 'Reverse: EM-1, EM-8, EM-10. Consistency check: EM-2 vs VL-3. Non-clinical indicator.',
    },
    referenceSource: {
      ar: 'أدبيات التنظيم الانفعالي والقياس التربوي المساند.',
      en: 'Emotion-regulation and supportive educational measurement literature.',
    },
    licensingNote: {
      ar: 'مؤشر إرشادي أصلي — لا يدّعي قياساً إكلينيكياً للإهمال العاطفي.',
      en: 'Original guidance indicator — makes no clinical claim.',
    },
  },
  {
    chapterId: 'ext-pr',
    section: 'extended',
    chapterNumber: 12,
    targetItemRange: { ar: '10 بنود · وزن 1.0 (PR-1 إلى PR-10)', en: '10 items · weight 1.0 (PR-1 to PR-10)' },
    frameworkTitle: {
      ar: 'أطر انعكاس الأدوار (Parentification / Role Reversal — Boszormenyi-Nagy؛ خلفية Hooper).',
      en: 'Role Reversal / Parentification frameworks (Boszormenyi-Nagy; Hooper conceptual reference).',
    },
    theorists: {
      ar: 'إيفان بوزورميني-ناغي (Boszormenyi-Nagy) وليزا هوبر (Hooper — خلفية عامة).',
      en: 'Ivan Boszormenyi-Nagy and Lisa Hooper (conceptual background).',
    },
    dimensions: {
      ar: 'تحمّل مسؤوليات راشدة مبكراً، التوسط في الخلافات، وربط قيمة الذات بالخدمة.',
      en: 'Early adult responsibilities, family mediation, and tying worth to usefulness.',
    },
    selectionRationale: {
      ar: 'وزن مرجعي 1.0 لتخصيص تمارين تفويض المسؤولية وبناء الحدود.',
      en: 'Weight 1.0 to tailor delegation and boundary-building exercises.',
    },
    alignmentAudit: {
      ar: 'العكس: PR-8، PR-10. بنود PR-3 وPR-4 تساند الفصل 5 للتفريق بين القيمة والذنب.',
      en: 'Reverse: PR-8, PR-10. PR-3 & PR-4 inform Chapter 5 (service vs. guilt).',
    },
    referenceSource: {
      ar: 'دراسات الإرشاد الأسري والتربوي حول التوازن بين الرعاية الذاتية والمسؤولية.',
      en: 'Family and educational counseling research on self-care vs. over-responsibility.',
    },
    licensingNote: {
      ar: 'مؤشر إرشادي أصلي غير منسوخ من أي مقياس تجاري.',
      en: 'Original indicator not copied from any commercial scale.',
    },
  },
  {
    chapterId: 'ext-ts',
    section: 'extended',
    chapterNumber: 13,
    targetItemRange: { ar: '10 بنود حساسة · وزن 1.3 (TS-1 إلى TS-10)', en: '10 sensitive items · weight 1.3 (TS-1 to TS-10)' },
    frameworkTitle: {
      ar: 'التثقيف النفسي الواعي بالضغط والتنظيم العصبي (Herman / van der Kolk) + خلفية PTGI.',
      en: 'Stress-aware nervous-system psychoeducation (Herman / van der Kolk) + PTGI context.',
    },
    theorists: {
      ar: 'جوديث هيرمان، بيسيل فان دير كولك، وتيديشي وكالهون (خلفية عامة).',
      en: 'Judith Herman, Bessel van der Kolk, and Tedeschi & Calhoun (context).',
    },
    dimensions: {
      ar: 'الاستدعاء الانفعالي للذكريات، قابلية التهدئة، والشرود/الفصل الذهني عند الضغط.',
      en: 'Emotional recall of memories, settling capacity, and detachment under stress.',
    },
    selectionRationale: {
      ar: 'وزن 1.3 ومرتبط مباشرة ببوابة الأمان عند TS-2 ≥ 4 أو TS-4 ≥ 4.',
      en: 'Weight 1.3; wired directly to the Safety Gate at TS-2 ≥ 4 or TS-4 ≥ 4.',
    },
    alignmentAudit: {
      ar: 'جميع البنود موسومة كـ (حساس). العكس: TS-9. TS-6 وTS-9 تساند ترتيب تمارين الفصل 4.',
      en: 'All items sensitive. Reverse: TS-9. TS-6 & TS-9 inform Chapter 4 exercise pacing.',
    },
    referenceSource: {
      ar: 'أدلة الوقاية النفسية المدرسية وبروتوكولات السلامة الإرشادية.',
      en: 'School psychological prevention guides and counseling safety protocols.',
    },
    licensingNote: {
      ar: 'لا يدّعي بأي حال تشخيص اضطراب الكرب ما بعد الصدمة (PTSD).',
      en: 'Makes no claim whatsoever to diagnose PTSD.',
    },
  },
  {
    chapterId: 'ext-ab',
    section: 'extended',
    chapterNumber: 14,
    targetItemRange: { ar: '10 بنود · وزن 1.15 (AB-1 إلى AB-10)', en: '10 items · weight 1.15 (AB-1 to AB-10)' },
    frameworkTitle: {
      ar: 'امتداد تطبيقي لأبعاد ECR-R / ECR-RS مدموجاً مع مهارات الحدود الشخصية في الإرشاد.',
      en: 'Applied extension of ECR-R / ECR-RS dimensions combined with counseling boundary skills.',
    },
    theorists: {
      ar: 'فرايلي وبرينان وشافر (أبعاد التعلق) وأدبيات الحدود العلائقية.',
      en: 'Fraley, Brennan & Shaver (attachment dimensions) and boundary-skills literature.',
    },
    dimensions: {
      ar: 'حساسية الرفض أو الفتور، أنماط الانسحاب أو التصعيد، والقدرة على قول «لا» بوضوح.',
      en: 'Sensitivity to coolness, withdrawal/escalation, and clear “no” boundaries.',
    },
    selectionRationale: {
      ar: 'وزن 1.15 لتوجيه أمثلة الحوار وبناء الحدود في العلاقات والفصل 8.',
      en: 'Weight 1.15 to tailor relationship dialogue and Chapter 8 boundary practice.',
    },
    alignmentAudit: {
      ar: 'العكس: AB-8، AB-10. AB-5 يساند الفصل 8 في تدريبات «لا» المهذبة.',
      en: 'Reverse: AB-8, AB-10. AB-5 informs Chapter 8 polite “no” exercises.',
    },
    referenceSource: {
      ar: 'الدراسات الأكاديمية للتعلق لدى الراشدين وأدلة الإرشاد العلائقي.',
      en: 'Adult attachment studies and relational counseling guides.',
    },
    licensingNote: {
      ar: 'مؤشر إرشادي أصلي غير منسوخ من ECR-R.',
      en: 'Original guidance indicator, not copied from ECR-R.',
    },
  },
  {
    chapterId: 'ext-ds',
    section: 'extended',
    chapterNumber: 15,
    targetItemRange: { ar: '10 بنود · وزن 1.0 (DS-1 إلى DS-10)', en: '10 items · weight 1.0 (DS-1 to DS-10)' },
    frameworkTitle: {
      ar: 'آليات الدفاع والتكيف (Vaillant) وأطر المخططات المعرفية العامة (Young) كخلفية مفاهيمية فقط.',
      en: 'Defense & coping mechanisms (Vaillant) and general schema concepts (Young) as background only.',
    },
    theorists: {
      ar: 'جورج فايلانت (Vaillant)، وجيفري يونغ (خلفية مفاهيمية عامة فقط).',
      en: 'George Vaillant and Jeffrey Young (conceptual background only).',
    },
    dimensions: {
      ar: 'الكمالية كدرع، السخرية أو البرود، تحميل الذات المفرط، والحذر من الثقة أو المديح.',
      en: 'Perfectionism shield, sarcasm/detachment, self-blame, and guardedness around praise.',
    },
    selectionRationale: {
      ar: 'وزن 1.0 لرفع مستوى التلطف في لغة الكتاب وتجنّب أي نبرة حادة أو ساخرة.',
      en: 'Weight 1.0 to soften tone and avoid harsh interpretive phrasing.',
    },
    alignmentAudit: {
      ar: 'العكس: DS-9. DS-1 وDS-2 يساندان الفصل 1؛ وDS-1 يساند الفصل 7.',
      en: 'Reverse: DS-9. DS-1 & DS-2 inform Chapter 1; DS-1 informs Chapter 7.',
    },
    referenceSource: {
      ar: 'أدبيات الإرشاد النفسي والتربوي حول آليات التكيف الناضجة مقابل الدفاعية.',
      en: 'Counseling literature on mature vs. defensive coping styles.',
    },
    licensingNote: {
      ar: 'دون أي نسبة نسخ أو تقنين لمقياس YSQ المحمي.',
      en: 'No copying or standardization claim regarding copyrighted YSQ.',
    },
  },
  {
    chapterId: 'ext-validity',
    section: 'validity',
    chapterNumber: 16,
    targetItemRange: { ar: '4 بنود تحقق (VL-1 إلى VL-4)', en: '4 validity items (VL-1 to VL-4)' },
    frameworkTitle: {
      ar: 'مؤشرات الاستجابة الدفاعية والاتساق الداخلي (مبادئ ضبط التحيز مثل Social Desirability).',
      en: 'Response-bias & consistency indicators (conceptual social-desirability principles).',
    },
    theorists: {
      ar: 'معايير القياس التربوي والنفسي (APA / ITC) ومبدأ المرغوبية الاجتماعية (Marlowe-Crowne كإطار عام).',
      en: 'APA / ITC measurement standards and general social-desirability principles.',
    },
    dimensions: {
      ar: 'المثالية الدفاعية، الحذر في الاعتراف بالضيق، والاتساق مقابل EM-2.',
      en: 'Defensive idealization, reluctance to disclose need, and consistency vs. EM-2.',
    },
    selectionRationale: {
      ar: 'لا تُستخدم لرفض الملف أو اتهام القارئ؛ بل تعمل كتنبيه تقني لتخفيف الجزم وزيادة التأمل.',
      en: 'Never used to reject a file or accuse readers; gently softens certainty and adds reflection.',
    },
    alignmentAudit: {
      ar: 'VL-3 عكسي ويُقارن بـ EM-2 لفحص الاتساق؛ وتعمل VL-1..VL-4 معاً كطبقة دعم للفصل 2.',
      en: 'VL-3 is reverse-scored and checked against EM-2; VL-1..VL-4 inform Chapter 2 tone.',
    },
    referenceSource: {
      ar: 'معايير الجودة في القياس التربوي والنفسي (APA / ITC) لتفسير الدرجات الحدية.',
      en: 'APA / ITC quality standards for interpreting borderline scores.',
    },
    licensingNote: {
      ar: 'طبقة تحقق مفاهيمية أصلية وليست أداة سريرية.',
      en: 'Original conceptual validity layer, not a clinical instrument.',
    },
  },
];

export const ASSESSMENT_LINKING_MATRIX: LinkingMatrixRow[] = [
  {
    chapterNumber: 1,
    chapterTitle: { ar: '1. الشخصية وتكوينها', en: '1. Personality' },
    primaryAxis: { ar: 'P1 (الخمسة الكبار)', en: 'P1 (Big Five)' },
    supportingAxes: { ar: 'DS-1, DS-2', en: 'DS-1, DS-2' },
    actualChange: {
      ar: 'أمثلة التنظيم اليومي، وإيقاع عرض التمارين (هادئ/تفاعلي).',
      en: 'Daily organization examples and calm vs. interactive exercise pacing.',
    },
  },
  {
    chapterNumber: 2,
    chapterTitle: { ar: '2. الذكاء العاطفي والوعي بالمشاعر', en: '2. Emotional Intelligence' },
    primaryAxis: { ar: 'E2 (الوعي والتنظيم)', en: 'E2 (Awareness & Regulation)' },
    supportingAxes: { ar: 'EM + VL-1..VL-4', en: 'EM + VL-1..VL-4' },
    actualChange: {
      ar: 'عند ارتفاع الحذر الدفاعي (VL) تُقدَّم أسئلة تسمية المشاعر بلطف وتدرّج.',
      en: 'When defensive caution (VL) is elevated, emotion-naming prompts are introduced gently.',
    },
  },
  {
    chapterNumber: 3,
    chapterTitle: { ar: '3. أنماط التعلق والعلاقات', en: '3. Attachment & Relationships' },
    primaryAxis: { ar: 'A3 (التعلق)', en: 'A3 (Attachment)' },
    supportingAxes: { ar: 'AB + EC', en: 'AB + EC' },
    actualChange: {
      ar: 'أمثلة الحوار والحدود في العلاقات القريبة وتخفيف القلق من الفتور.',
      en: 'Dialogue and boundary examples for close bonds and easing fear of distance.',
    },
  },
  {
    chapterNumber: 4,
    chapterTitle: { ar: '4. استراتيجيات المواجهة والمرونة', en: '4. Coping & Resilience' },
    primaryAxis: { ar: 'C4 (المواجهة)', en: 'C4 (Coping)' },
    supportingAxes: { ar: 'DS + TS-6, TS-9', en: 'DS + TS-6, TS-9' },
    actualChange: {
      ar: 'ترتيب التمارين: تهدئة أولاً ثم حل المشكلات عند ارتفاع الضغط.',
      en: 'Orders exercises as calming first, then problem-solving under high stress.',
    },
  },
  {
    chapterNumber: 5,
    chapterTitle: { ar: '5. القيم الأساسية والدوافع', en: '5. Core Values & Motivations' },
    primaryAxis: { ar: 'V5 (القيم والدوافع)', en: 'V5 (Values & Motivations)' },
    supportingAxes: { ar: 'PR-3, PR-4', en: 'PR-3, PR-4' },
    actualChange: {
      ar: 'التفريق بين «الخدمة بدافع القيمة» و«الاستنزاف بدافع الذنب/الإرضاء».',
      en: 'Distinguishes value-driven service from guilt/appeasement burnout.',
    },
  },
  {
    chapterNumber: 6,
    chapterTitle: { ar: '6. الطفولة وجذور الأمان', en: '6. Childhood & Safety Roots' },
    primaryAxis: { ar: 'C6 (المناخ الأسري)', en: 'C6 (Family Climate)' },
    supportingAxes: { ar: 'EC + EM', en: 'EC + EM' },
    actualChange: {
      ar: 'لغة استرجاعية تراعي الحساسية؛ تتحول إلى دعم عام عند تفعيل بوابة الأمان.',
      en: 'Sensitive retrospective language; pivots to general support if Safety Gate activates.',
    },
  },
  {
    chapterNumber: 7,
    chapterTitle: { ar: '7. المراهقة وتشكّل الهوية', en: '7. Adolescence & Identity' },
    primaryAxis: { ar: 'A7 (الهوية والذات)', en: 'A7 (Identity & Self)' },
    supportingAxes: { ar: 'EM-4 + DS-1', en: 'EM-4 + DS-1' },
    actualChange: {
      ar: 'أمثلة من البيئة المدرسية/الاجتماعية حول الانتماء وصورة الذات.',
      en: 'School and social-circle examples around belonging and self-image.',
    },
  },
  {
    chapterNumber: 8,
    chapterTitle: { ar: '8. الشباب وبناء المسار', en: '8. Young Adulthood & Direction' },
    primaryAxis: { ar: 'U8 (الرشد والحدود)', en: 'U8 (Adulthood & Boundaries)' },
    supportingAxes: { ar: 'PR + AB-5', en: 'PR + AB-5' },
    actualChange: {
      ar: 'تدريبات عملية على «لا» المهذبة، وتوازن العمل مع الراحة والعلاقات.',
      en: 'Practical polite “no” drills and work-rest-relationship balance.',
    },
  },
  {
    chapterNumber: 9,
    chapterTitle: { ar: '9. الخبرات الصعبة وردود الفعل', en: '9. Difficult Experiences' },
    primaryAxis: { ar: 'T9 (التعافي والمعنى)', en: 'T9 (Recovery & Meaning)' },
    supportingAxes: { ar: 'TS (بوابة الأمان)', en: 'TS (Safety Gate)' },
    actualChange: {
      ar: 'تثقيف عصبي وتأريض؛ وإذا فُعّلت بوابة الأمان يُحجب التحليل العميق وتُقدَّم خطة أمان.',
      en: 'Nervous-system education and grounding; hides deep analysis behind a safety plan if triggered.',
    },
  },
];

export const ROADMAP_90_DAYS: RoadmapStage[] = [
  {
    phase: 1,
    daysLabel: { ar: 'أيام 1–30', en: 'Days 1–30' },
    title: { ar: 'التهدئة والوعي', en: 'Calming & Awareness' },
    summary: {
      ar: 'تثبيت النوم، التأريض اليومي، وتسمية المشاعر دون نقد ذاتي.',
      en: 'Stabilize sleep, practice daily grounding, and name emotions without self-criticism.',
    },
    weeks: [
      {
        label: { ar: 'الأسبوع 1–2', en: 'Weeks 1–2' },
        action: {
          ar: 'روتين نوم ثابت، وتمرين تأريض يومي لمدة 5 دقائق وتنفس هادئ.',
          en: 'Steady sleep rhythm plus a 5-minute daily grounding and calm-breathing habit.',
        },
      },
      {
        label: { ar: 'الأسبوع 3–4', en: 'Weeks 3–4' },
        action: {
          ar: 'تسمية شعور واحد يومياً بدقة دون إطلاق أحكام قاسية على الذات.',
          en: 'Name one exact emotion daily without harsh self-judgment.',
        },
      },
    ],
  },
  {
    phase: 2,
    daysLabel: { ar: 'أيام 31–60', en: 'Days 31–60' },
    title: { ar: 'الحدود والتواصل', en: 'Boundaries & Communication' },
    summary: {
      ar: 'تطبيق طلبات واضحة، «لا» مهذبة، وتقليل التوسط الزائد.',
      en: 'Practice clear requests, polite “no” boundaries, and less over-mediating.',
    },
    weeks: [
      {
        label: { ar: 'الأسبوع 5–6', en: 'Weeks 5–6' },
        action: {
          ar: 'صياغة طلب مباشر واحد وقول «لا» مهذبة دون تبرير مبالغ فيه.',
          en: 'Make one clear request and one polite “no” without over-explaining.',
        },
      },
      {
        label: { ar: 'الأسبوع 7–8', en: 'Weeks 7–8' },
        action: {
          ar: 'ملاحظة مواقف التوسط الزائد وإرجاع المسؤولية لأصحابها بهدوء.',
          en: 'Spot over-mediating moments and gently return responsibility where it belongs.',
        },
      },
    ],
  },
  {
    phase: 3,
    daysLabel: { ar: 'أيام 61–90', en: 'Days 61–90' },
    title: { ar: 'الاتساق والمعنى', en: 'Alignment & Meaning' },
    summary: {
      ar: 'ربط العادات اليومية بالقيم المختارة في الفصل 5 ومراجعة الأثر.',
      en: 'Link daily habits to the values chosen in Chapter 5 and review their impact.',
    },
    weeks: [
      {
        label: { ar: 'الأسبوع 9–10', en: 'Weeks 9–10' },
        action: {
          ar: 'اختيار عادة يومية قصيرة (15 دقيقة) تعكس إحدى قيمك الأساسية في الفصل 5.',
          en: 'Anchor one 15-minute daily habit reflecting a core value from Chapter 5.',
        },
      },
      {
        label: { ar: 'الأسبوع 11–12', en: 'Weeks 11–12' },
        action: {
          ar: 'مراجعة أثر التحوّل خلال 90 يوماً وتحديث خطواتك القادمة بواقعية.',
          en: 'Review your 90-day shift and update your next steps realistically.',
        },
      },
    ],
  },
];

export const SUPERVISOR_REFERENCES = {
  accreditedFrameworks: {
    ar: 'الأطر المرجعية العالمية المعتمدة (الاسترشاد النظري فقط دون نسخ حرفي): IPIP-NEO / NEO-PI-R، SSEIT / WLEIS، ECR-R / ECR-RS، Brief-COPE، PVQ / Schwartz Values Survey & BPNS / SDT، PBI، EOM-EIS / RSES، IDEA / BPNSFS، وPTGI.',
    en: 'Documented Reference Frameworks (theoretical guidance only, no verbatim copying): IPIP-NEO / NEO-PI-R, SSEIT / WLEIS, ECR-R / ECR-RS, Brief-COPE, PVQ / Schwartz Values & BPNS / SDT, PBI, EOM-EIS / RSES, IDEA / BPNSFS, and PTGI.',
  },
  extendedBatteryDisclosure: {
    ar: 'إفصاح بطارية المؤشرات الإرشادية الموسّعة (EC–DS + VL): جميع بنود المحاور الستة الإضافية (60 بنداً) وطبقة التحقق (4 بنود) هي مؤشرات إرشادية أصلية صُمّمت للكتاب لتوجيه النبرة والتمارين الوقائية وبوابة الأمان، وليست نسخاً مقنّنة من أدوات سريرية محمية مثل CTQ-SF أو YSQ أو PCL-5 أو DES-II.',
    en: 'Extended Guidance Battery Disclosure (EC–DS + VL): All 60 extended-axis items and 4 validity items are original non-clinical indicators authored solely for pacing, preventive exercises, and Safety Gate routing—never standardized copies of CTQ-SF, YSQ, PCL-5, or DES-II.',
  },
};

export function getAccreditationCard(
  chapterId: string,
): ScientificAccreditationCard | undefined {
  return ALL_ACCREDITATION_CARDS.find((card) => card.chapterId === chapterId);
}
