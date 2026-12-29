import type {
  BilingualText,
  SexOption,
  YouthChapterModule,
  YouthChapterScoreResult,
} from '../types/platform.ts';
import { formatGenderText } from '../utils/genderPhrasing.ts';
import { localizeYouthChapter } from './youthCohortModels.ts';
import { getPsychometricSpecForChapter } from './psychometricSpecs.ts';
import {
  selectYouthWisdomForChapter,
  YOUTH_CHAPTER_WISDOM,
} from './youthWisdomLibrary.ts';
import type {
  YouthWisdomChapterKey,
  YouthWisdomEntry,
} from './youthWisdomLibrary.ts';

/**
 * Exact 7-section internal chapter page budget (total = 20 pages per chapter).
 * Matches the reference structure for Chapters 0–9 of the Youth Edition.
 */
export const YOUTH_7_SECTION_PAGE_BUDGET = [
  { sectionNumber: 1, key: 'opening', pageCount: 1, label: { ar: 'الافتتاحية', en: 'Opening' } },
  { sectionNumber: 2, key: 'results', pageCount: 2, label: { ar: 'نتائج الاختبار الشخصي', en: 'Personal Test Results' } },
  { sectionNumber: 3, key: 'item_review', pageCount: 3, label: { ar: 'مراجعة كل إجابة', en: 'Item-by-Item Review' } },
  { sectionNumber: 4, key: 'final_evaluation', pageCount: 3, label: { ar: 'التقييم النهائي', en: 'Final Evaluation' } },
  { sectionNumber: 5, key: 'inner_companionship', pageCount: 3, label: { ar: 'المواكبة الداخلية', en: 'Inner Companionship' } },
  { sectionNumber: 6, key: 'practical_application', pageCount: 4, label: { ar: 'التطبيق العملي', en: 'Practical Application' } },
  { sectionNumber: 7, key: 'guidance_enrichment', pageCount: 4, label: { ar: 'الإثراء الإرشادي', en: 'Guidance Enrichment' } },
] as const;

export type YouthSectionKey = (typeof YOUTH_7_SECTION_PAGE_BUDGET)[number]['key'];

/**
 * Dedicated bilingual free-reflection prompts (Section 7) keyed by Youth chapter.
 * Uses calm, gender-neutral phrasing compatible with all three sex/gender modes.
 */
export const YOUTH_REFLECTIVE_PROMPTS: Record<YouthWisdomChapterKey, BilingualText> = {
  'ext-validity': {
    ar: 'أي سؤال في هذا التمهيد شعرتُ برغبة في تجميل إجابته، وما الذي أخشى رؤيته لو أجبتُ بصدق تام؟',
    en: 'Which introductory question tempted me to polish my answer, and what feels easier to face when I answer honestly?',
  },
  personality: {
    ar: 'أين خدمتني أعلى سمة لدي هذا الشهر، وما القاعدة الصغيرة التي تحميني من أثرها المعاكس عند الضغط؟',
    en: 'Where did my strongest trait help me this month, and what small cue protects me from its downside under stress?',
  },
  'emotional-intelligence': {
    ar: 'تذكّر موقفاً انفعالياً أخيراً: ما الاسم الأدق للشعور، وما الرسالة الهادئة التي أراد إيصالها؟',
    en: 'Recall a recent emotional moment: what is the most accurate name for the feeling, and what calm message did it carry?',
  },
  attachment: {
    ar: 'متى أشعر بحاجة أكبر للطمأنة أو للمساحة، وكيف يمكنني طلب ذلك في جملة واحدة واضحة بلا تلميح؟',
    en: 'When do I crave reassurance or space most, and how can I ask for it in one clear sentence without hinting?',
  },
  coping: {
    ar: 'ما أسلوب التهدئة أو الهروب المؤقت الذي يتكرر معي وقت الضغط، وما بديل صغير أستطيع تجربته خلال 24 ساعة؟',
    en: 'Which temporary exit repeats most under pressure, and what small steadying alternative can I try within 24 hours?',
  },
  values: {
    ar: 'أي قيمة أقول إنها الأهم لدي، وأين يظهر أثرها الفعلي داخل جدول الأسبوع الماضي؟',
    en: 'Which value do I call most important, and where does it actually show up in last week’s calendar?',
  },
  childhood: {
    ar: 'ما القاعدة القديمة التي ساعدتني سابقاً على الشعور بالأمان، وهل ما زالت تخدم حياتي الحالية أم تحتاج لتعديل لطيف؟',
    en: 'What old rule once helped me feel safe, and does it still serve my life today or invite a gentle update?',
  },
  adolescence: {
    ar: 'أي قرار أو دور أراجعه اليوم بدافع النضج الحقيقي لا بدافع المقارنة أو الخوف من رأي الآخرين؟',
    en: 'Which choice or role am I revisiting today from genuine maturity rather than comparison or fear of judgment?',
  },
  adulthood: {
    ar: 'ما التجربة الصغيرة الواحدة (لمدة ساعة هذا الأسبوع) التي تقلّل الضباب حول مساري الدراسي أو المهني؟',
    en: 'What single one-hour experiment this week would shrink uncertainty around my study or career direction?',
  },
  'trauma-reflection': {
    ar: 'ما الإشارة الجسدية أو النفسية التي تنبّهني إلى أنني بحاجة لتهدئة سريعة، ومن هو الشخص أو المرجع الداعم (ص 198) عند اشتدادها؟',
    en: 'What physical or inner cue signals that I need quick grounding, and which trusted support (p. 198) can I reach if distress rises?',
  },
  extended_battery: {
    ar: 'أي محورَين من المحاور الستة يستحقان تركيزاً هادئاً هذا الشهر دون إرهاق نفسي بمحاولة إصلاح الكل معاً؟',
    en: 'Which two of the six extended axes deserve calm focus this month without pressuring myself to fix everything at once?',
  },
  standalone_bullying: {
    ar: 'ما الخطوة الهادئة التي تحمي سلامتي وحدودي اليوم، وما الواقعة التي أحتاج لتوثيقها بالتاريخ والسياق؟',
    en: 'What calm step protects my safety and boundaries today, and what incident should I record with date and context?',
  },
  closing_191_200: {
    ar: 'ما الالتزامات الثلاثة الواقعية التي أكتبها لنفسي اليوم لأعود إليها بعد 90 يوماً وأرى كيف تطورت؟',
    en: 'What three realistic commitments am I writing today to revisit in 90 days and notice how I have grown?',
  },
};

export interface YouthChapterSectionItem {
  sectionNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  key: YouthSectionKey;
  pageCount: 1 | 2 | 3 | 4;
  title: BilingualText;
  /** Expert library quote attached cleanly where appropriate (Opening & Guidance). */
  featuredQuote?: BilingualText;
  /** Practical guideline or non-diagnostic scientific reference note. */
  guideline?: BilingualText;
  /** Dedicated reflective prompt (Practical Application & Guidance Enrichment). */
  reflectivePrompt?: BilingualText;
  /** Curated psychologist/philosopher/proverb entries matched to the reader's score. */
  matchedWisdom?: YouthWisdomEntry[];
}

export interface Youth7SectionChapter {
  chapterNumber: number;
  chapterId: string;
  schemaKey: string;
  totalPages: 20;
  sectionCount: 7;
  title: BilingualText;
  subtitle: BilingualText;
  badge: BilingualText;
  sensitiveNotice: BilingualText | null;
  supportGuidePage: 198 | null;
  localized: ReturnType<typeof localizeYouthChapter>;
  sections: YouthChapterSectionItem[];
}

/**
 * Builds the canonical 7-section (20-page) Youth chapter structure combining:
 * - All existing localized chapter narratives, letters, dialogues, exercises, story & tips (preserved intact)
 * - Expert library quotes, short supportive letters & practical guidelines (`youthWisdomLibrary.ts`)
 * - Non-diagnostic scientific framing (`psychometricSpecs.ts`)
 * - Score-adaptive bank entries (`YOUTH_WISDOM_BANK`) and dedicated reflective prompts
 */
export function buildYouth7SectionChapter(
  mod: YouthChapterModule,
  score: YouthChapterScoreResult<string> | null,
  displayName: string,
  sex?: SexOption,
): Youth7SectionChapter {
  const loc = localizeYouthChapter(mod, displayName, sex);
  const wKey = mod.chapterId as YouthWisdomChapterKey;
  const { pack, matchedQuotes } = selectYouthWisdomForChapter(
    wKey,
    score?.overallScore100 ?? null,
    3,
  );
  const spec = getPsychometricSpecForChapter(mod.chapterId);
  const prompt = formatGenderText(
    YOUTH_REFLECTIVE_PROMPTS[wKey] ?? YOUTH_REFLECTIVE_PROMPTS.closing_191_200,
    sex,
  );
  const supportGuidePage: 198 | null =
    mod.chapterNumber === 6 || mod.chapterNumber === 9 ? 198 : null;

  const sections: YouthChapterSectionItem[] = [
    {
      sectionNumber: 1,
      key: 'opening',
      pageCount: 1,
      title: { ar: 'الافتتاحية', en: 'Opening' },
      featuredQuote: pack.quote,
      guideline: loc.openingThought,
    },
    {
      sectionNumber: 2,
      key: 'results',
      pageCount: 2,
      title: { ar: 'نتائج الاختبار الشخصي', en: 'Personal Test Results' },
      guideline: spec?.descriptiveBandsMean1to5.disclaimer,
    },
    {
      sectionNumber: 3,
      key: 'item_review',
      pageCount: 3,
      title: { ar: 'مراجعة كل إجابة', en: 'Item-by-Item Review' },
      guideline: spec?.constructFramingNote,
    },
    {
      sectionNumber: 4,
      key: 'final_evaluation',
      pageCount: 3,
      title: { ar: 'التقييم النهائي', en: 'Final Evaluation' },
      guideline:
        score?.consistencyNote ??
        spec?.reliabilitySummary ??
        YOUTH_CHAPTER_WISDOM[wKey]?.shortLetter,
      matchedWisdom: matchedQuotes.slice(0, 1),
    },
    {
      sectionNumber: 5,
      key: 'inner_companionship',
      pageCount: 3,
      title: { ar: 'المواكبة الداخلية', en: 'Inner Companionship' },
      featuredQuote: pack.shortLetter,
      guideline: loc.guidanceTalk,
    },
    {
      sectionNumber: 6,
      key: 'practical_application',
      pageCount: 4,
      title: { ar: 'التطبيق العملي', en: 'Practical Application' },
      guideline: pack.practicalTip,
      reflectivePrompt: loc.exercises[0]?.writePrompt ?? prompt,
    },
    {
      sectionNumber: 7,
      key: 'guidance_enrichment',
      pageCount: 4,
      title: { ar: 'الإثراء الإرشادي', en: 'Guidance Enrichment' },
      featuredQuote: pack.quote,
      reflectivePrompt: prompt,
      matchedWisdom: matchedQuotes,
      guideline: supportGuidePage
        ? {
            ar: 'عند استمرار الضيق أو استدعاء ذكريات مؤلمة، يُرجى مراجعة دليل الدعم المختص (ص 198).',
            en: 'If distress persists or difficult memories feel heavy, please consult the Licensed Support Guide (p. 198).',
          }
        : loc.tips[0],
    },
  ];

  return {
    chapterNumber: mod.chapterNumber,
    chapterId: mod.chapterId,
    schemaKey: mod.schemaKey,
    totalPages: 20,
    sectionCount: 7,
    title: loc.title,
    subtitle: loc.subtitle,
    badge: loc.badge,
    sensitiveNotice: loc.sensitiveNotice,
    supportGuidePage,
    localized: loc,
    sections,
  };
}
