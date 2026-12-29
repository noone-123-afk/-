import type {
  BookBranchDefinition,
  BookBranchId,
  ChapterSectionMeta,
  ChapterSectionOrder,
} from '../types/platform.ts';

/**
 * Approved 7-section internal order for every 20-page chapter inside the monograph.
 * Allocation: 1 + 2 + 3 + 3 + 3 + 4 + 4 = 20 exact pages per chapter.
 */
export const CHAPTER_SECTIONS_SCHEMA: ChapterSectionMeta[] = [
  {
    order: 1,
    key: 'opening',
    title: { ar: 'الافتتاحية', en: 'Opening' },
    description: {
      ar: 'عنوان الفصل، خاطرة تأملية، ورسالة افتتاحية دافئة ومشجّعة.',
      en: 'Chapter title, reflective thought, and a warm encouraging opening letter.',
    },
    chapterPageRange: '1',
  },
  {
    order: 2,
    key: 'results',
    title: { ar: 'نتائج الاختبار الشخصي', en: 'Personal Assessment Results' },
    description: {
      ar: 'درجات الفصل وأبعاده الفرعية مع الإطار العلمي المرجعي وبطاقة الاعتماد.',
      en: 'Chapter scores and subscale dimensions alongside the scientific framework.',
    },
    chapterPageRange: '2–3',
  },
  {
    order: 3,
    key: 'item-review',
    title: { ar: 'مراجعة كل إجابة', en: 'Item-by-Item Review' },
    description: {
      ar: 'قراءة علمية ونفسية وتعقيب إرشادي مخصّص لكل سؤال وإجابة قدّمها القارئ.',
      en: 'Scientific and psychological commentary for every question and submitted response.',
    },
    chapterPageRange: '4–6',
  },
  {
    order: 4,
    key: 'final-evaluation',
    title: { ar: 'التقييم النهائي', en: 'Final Evaluation' },
    description: {
      ar: 'خلاصة المستوى العام، نقاط القوة، ومؤشرات الفصل الأساسية وسجل الأدلة.',
      en: 'Overall level summary, visible strengths, and core chapter indicators.',
    },
    chapterPageRange: '7–9',
  },
  {
    order: 5,
    key: 'inner-accompaniment',
    title: { ar: 'المواكبة الداخلية', en: 'Inner Accompaniment' },
    description: {
      ar: 'توجيه إرشادي، رسالة مواكبة، وحوار نفسي مع الذات لتحسين أو معالجة الجوانب الصعبة.',
      en: 'Counseling guidance, companion letter, and structured self-dialogue for tender areas.',
    },
    chapterPageRange: '10–12',
  },
  {
    order: 6,
    key: 'practical-application',
    title: { ar: 'التطبيق العملي', en: 'Practical Application' },
    description: {
      ar: 'تمارين نفسية وإرشادية تطبيقية خاصة بالفصل وورقة متابعة أسبوعية.',
      en: 'Chapter-specific practical counseling exercises and a weekly integration sheet.',
    },
    chapterPageRange: '13–16',
  },
  {
    order: 7,
    key: 'guidance-enrichment',
    title: { ar: 'الإثراء الإرشادي', en: 'Guidance Enrichment' },
    description: {
      ar: 'نصائح، حوارات، قصص وعبر، أقوال وخواطر تثقيفية محفّزة، ومساحة تدوين حر.',
      en: 'Advice, dialogues, reflective stories, motivational thoughts, and guided journaling.',
    },
    chapterPageRange: '17–20',
  },
];

export const VERIFICATION_LAYER_CHAPTER_ID = 'ext-validity';

export const VERIFICATION_LAYER_META = {
  chapterId: VERIFICATION_LAYER_CHAPTER_ID,
  label: {
    ar: 'الفصل 0 · مقياس الصدق والاتساق والمثالية الدفاعية',
    en: 'Chapter 0 · Validity, Consistency & Defensive Perfectionism',
  },
  title: {
    ar: 'مقياس الصدق والاتساق والمثالية الدفاعية',
    en: 'Validity, Consistency & Defensive Perfectionism Scale',
  },
  description: {
    ar: 'طبقة تحقق تمهيدية غير تشخيصية (10 بنود بمقياس 0–4 + 3 أسئلة سردية اختيارية) تقيس الصدق الظاهري والاتساق الداخلي والدفاعية الكمالية وتفعّل «تنبيه القراءة» عند الحاجة.',
    en: 'A non-diagnostic verification layer (10 items on a 0–4 scale + 3 optional narrative prompts) assessing surface honesty, internal consistency, and defensive perfectionism, activating a gentle Reading Alert when needed.',
  },
};

/**
 * The 4 approved branches organizing every chapter and extended axis
 * on the Branches & Chapters page and inside the Book Guide & TOC.
 */
export const BOOK_BRANCHES: BookBranchDefinition[] = [
  {
    id: 'branch-1-architecture',
    order: 1,
    shortLabel: { ar: 'الباب الأول', en: 'Branch I' },
    title: {
      ar: 'بنية الشخصية والوعي العاطفي',
      en: 'Personality Architecture & Emotional Awareness',
    },
    subtitle: { ar: 'الفصلان 1–2', en: 'Chapters 1–2' },
    description: {
      ar: 'فهم السمات الأساسية للشخصية وكيف تُدار المشاعر وتُترجم في المواقف اليومية.',
      en: 'Understanding core personality traits and how emotions are recognized and regulated daily.',
    },
    chapterIds: ['personality', 'emotional-intelligence'],
    bookChapterNumbers: [1, 2],
    tocNote: {
      ar: 'يضم الفصلين الأساسيين الأول والثاني داخل الكتاب (20 صفحة لكل فصل).',
      en: 'Covers Core Chapters 1 and 2 inside the book (20 pages each).',
    },
  },
  {
    id: 'branch-2-relations',
    order: 2,
    shortLabel: { ar: 'الباب الثاني', en: 'Branch II' },
    title: {
      ar: 'العلاقات والمواجهة والقيم',
      en: 'Relationships, Coping & Core Values',
    },
    subtitle: { ar: 'الفصول 3–5', en: 'Chapters 3–5' },
    description: {
      ar: 'استكشاف أنماط التعلق، استراتيجيات التكيّف مع الضغوط، وبوصلة القيم الشخصية.',
      en: 'Exploring attachment patterns, stress coping strategies, and your personal values compass.',
    },
    chapterIds: ['attachment', 'coping', 'values'],
    bookChapterNumbers: [3, 4, 5],
    tocNote: {
      ar: 'يضم الفصول الثالث والرابع والخامس داخل الكتاب (20 صفحة لكل فصل).',
      en: 'Covers Chapters 3, 4, and 5 inside the book (20 pages each).',
    },
  },
  {
    id: 'branch-3-developmental',
    order: 3,
    shortLabel: { ar: 'الباب الثالث', en: 'Branch III' },
    title: {
      ar: 'الجذور النمائية والخبرات الحياتية',
      en: 'Developmental Roots & Life Experiences',
    },
    subtitle: { ar: 'الفصول 6–9', en: 'Chapters 6–9' },
    description: {
      ar: 'تتبّع تشكّل الذات عبر الطفولة والمراهقة والشباب وقراءة الخبرات الصعبة بلطف وأمان.',
      en: 'Tracing self-formation through childhood, adolescence, adulthood, and difficult life experiences safely.',
    },
    chapterIds: ['childhood', 'adolescence', 'adulthood', 'trauma-reflection'],
    bookChapterNumbers: [6, 7, 8, 9],
    tocNote: {
      ar: 'يضم الفصول النمائية السادس إلى التاسع داخل الكتاب (20 صفحة لكل فصل).',
      en: 'Covers Developmental Chapters 6–9 inside the book (20 pages each).',
    },
  },
  {
    id: 'branch-4-extended',
    order: 4,
    shortLabel: { ar: 'الباب الرابع', en: 'Branch IV' },
    title: {
      ar: 'البطارية الموسّعة (6 محاور أصلية)',
      en: 'Extended Battery (6 Original Axes)',
    },
    subtitle: { ar: 'EC · EM · PR · TS · AB · DS', en: 'EC · EM · PR · TS · AB · DS' },
    description: {
      ar: 'ستة محاور استكشافية أصلية (60 بنداً) تُدمج نتائجها تلقائياً داخل فصول الكتاب وسجل الأدلة وخريطة التناقضات.',
      en: 'Six original exploratory axes (60 items) automatically woven into the book chapters, evidence ledger, and contradiction map.',
    },
    chapterIds: ['ext-ec', 'ext-em', 'ext-pr', 'ext-ts', 'ext-ab', 'ext-ds'],
    bookChapterNumbers: [],
    tocNote: {
      ar: 'تُدمج نتائج هذه المحاور الستة في الملخص البصري (ص 8–10)، وتشريح ردود الفعل داخل الفصول، والخلاصة التكاملية (ص 191–192).',
      en: 'Woven into the visual overview (pp. 8–10), chapter evidence callouts, and integrated synthesis (pp. 191–192).',
    },
  },
];

export function getChapterSectionMeta(order: ChapterSectionOrder): ChapterSectionMeta {
  return (
    CHAPTER_SECTIONS_SCHEMA.find((sec) => sec.order === order) ??
    CHAPTER_SECTIONS_SCHEMA[0]
  );
}

export function getBranchById(branchId: BookBranchId): BookBranchDefinition | undefined {
  return BOOK_BRANCHES.find((b) => b.id === branchId);
}

export function getChapterBranch(chapterId: string): BookBranchDefinition | undefined {
  return BOOK_BRANCHES.find((b) => b.chapterIds.includes(chapterId));
}

export function getChapterPageRange(chapterNumber: number): {
  start: number;
  end: number;
} {
  const start = 11 + (chapterNumber - 1) * 20;
  return { start, end: start + 19 };
}

export function getBranchBookPageRange(branch: BookBranchDefinition): {
  start: number;
  end: number;
} | null {
  if (branch.bookChapterNumbers.length === 0) return null;
  const minNum = Math.min(...branch.bookChapterNumbers);
  const maxNum = Math.max(...branch.bookChapterNumbers);
  return {
    start: getChapterPageRange(minNum).start,
    end: getChapterPageRange(maxNum).end,
  };
}
