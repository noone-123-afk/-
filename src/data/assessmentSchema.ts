import { EXTENDED_BATTERY_CHAPTERS } from './extendedBattery.ts';
import { COHORT_MATRIX_VERSION } from './cohortMatrix.ts';
import type { BilingualText, ExtendedAxisId } from '../types/platform.ts';

export {
  AGE_COHORT_META,
  AGE_COHORT_ORDER,
  COHORT_MATRIX,
  COHORT_MATRIX_VERSION,
  COHORT_NORMS,
  DEFAULT_DEMOGRAPHICS,
  SEX_OPTION_META,
  findIncompatibleAnswers,
  formatDemographicsLabel,
  getChapterMinRequiredItems,
  getCohortChapterRule,
  getCohortToneGuidance,
  getNormativeCalibration,
  sanitizeDemographics,
  suggestCohortForAge,
  validateAgeForCohort,
} from './cohortMatrix.ts';

export type BookSlotKind =
  | 'origin_bridge'
  | 'evidence_callout'
  | 'action_7d'
  | 'safety_check'
  | 'validity_layer';

export interface AssessmentSchemaItem {
  id: string;
  axis: ExtendedAxisId | 'VL';
  subscaleId?: string;
  reverse: boolean;
  weight: number;
  book_slot: BookSlotKind;
}

export interface AssessmentSchemaJson {
  version: '1.0.0';
  cohort_matrix_version: string;
  scale: { min: 1; max: 5 };
  internal_scale_0_4?: { min: 0; max: 4 };
  chapter_0?: {
    id: 'chapter_0';
    chapterId: 'ext-validity';
    scale: { min: 0; max: 4 };
    subscales: ['surface_honesty', 'internal_consistency', 'defensive_perfectionism'];
    opposingPairs: Array<[string, string]>;
  };
  merge_defaults: {
    legacy_weight: 0.6;
    overlay_weight: 0.4;
  };
  items: AssessmentSchemaItem[];
}

export interface OpenEndedQuestion {
  id: 'OE-1' | 'OE-2' | 'OE-3';
  label: BilingualText;
  prompt: BilingualText;
  placeholder: BilingualText;
}

function defaultSlotForAxis(axis: ExtendedAxisId | 'VL'): BookSlotKind {
  switch (axis) {
    case 'EC':
      return 'origin_bridge';
    case 'PR':
      return 'action_7d';
    case 'TS':
      return 'safety_check';
    case 'VL':
      return 'validity_layer';
    case 'EM':
    case 'AB':
    case 'DS':
    default:
      return 'evidence_callout';
  }
}

const VALIDITY_SUBSCALE_IDS = new Set([
  'VAL',
  'surface_honesty',
  'internal_consistency',
  'defensive_perfectionism',
]);

/**
 * Programmatic structural schema derived directly from EXTENDED_BATTERY_CHAPTERS
 * so UI items, weights, reverse flags, and book injection slots never drift apart.
 */
export const ASSESSMENT_SCHEMA: AssessmentSchemaJson = {
  version: '1.0.0',
  cohort_matrix_version: COHORT_MATRIX_VERSION,
  scale: { min: 1, max: 5 },
  internal_scale_0_4: { min: 0, max: 4 },
  chapter_0: {
    id: 'chapter_0',
    chapterId: 'ext-validity',
    scale: { min: 0, max: 4 },
    subscales: ['surface_honesty', 'internal_consistency', 'defensive_perfectionism'],
    opposingPairs: [
      ['EM-2', 'VL-3'],
      ['VL-5', 'VL-6'],
      ['VL-7', 'VL-8'],
      ['VL-1', 'TS-1'],
    ],
  },
  merge_defaults: {
    legacy_weight: 0.6,
    overlay_weight: 0.4,
  },
  items: EXTENDED_BATTERY_CHAPTERS.flatMap((ch) => {
    const isValidityChapter = ch.id === 'ext-validity';
    const rawAxis = ch.subscales[0]?.id ?? 'EC';
    const axis: ExtendedAxisId | 'VL' =
      isValidityChapter || VALIDITY_SUBSCALE_IDS.has(rawAxis)
        ? 'VL'
        : (rawAxis as ExtendedAxisId);
    return ch.questions.map((q) => {
      const canonicalId = axis === 'VL' ? q.id.replace(/^V-/, 'VL-') : q.id;
      return {
        id: canonicalId,
        axis,
        ...(isValidityChapter ? { subscaleId: q.subscaleId } : {}),
        reverse: Boolean(q.reverse),
        weight: typeof q.weight === 'number' && q.weight > 0 ? q.weight : 1.0,
        book_slot: defaultSlotForAxis(axis),
      };
    });
  }),
};

/**
 * 3 optional short-text narrative prompts providing a personal fingerprint
 * inside the book, protected by the Safety Gate scan before rendering.
 */
export const OE_QUESTIONS: OpenEndedQuestion[] = [
  {
    id: 'OE-1',
    label: { ar: 'تكرار الاستجابة', en: 'Recurring Response' },
    prompt: {
      ar: 'اذكر موقفاً واحداً تكرر معك خلال العام الماضي شعرت فيه بأن رد فعلك كان أكبر من حجم الموقف؛ ما الذي كان يحاول حماية نفسه داخلك؟',
      en: 'Recall one recurring moment from the past year where your reaction felt larger than the event itself; what inside you was trying to stay protected?',
    },
    placeholder: {
      ar: 'مثال: توترتُ عند تأخر رد قصير، وربما كان بداخلي خوف من الإهمال أو الرفض…',
      en: 'e.g., I tensed up over a delayed reply; perhaps a part of me was protecting against feeling ignored…',
    },
  },
  {
    id: 'OE-2',
    label: { ar: 'الجملة الغائبة', en: 'The Missing Sentence' },
    prompt: {
      ar: 'ما الجملة التي كنت تتمنى سماعها في طفولتك أو دراستك عندما تخطئ أو تتعب، وكيف يمكنك صياغتها لنفسك اليوم بواقعية؟',
      en: 'What sentence did you wish to hear in childhood or school when you made a mistake or felt tired, and how might you say it to yourself realistically today?',
    },
    placeholder: {
      ar: 'مثال: «لا بأس أن تتعثر؛ سنتعلّم بهدوء دون قسوة»…',
      en: 'e.g., “It is okay to stumble; we can learn calmly without harshness”…',
    },
  },
  {
    id: 'OE-3',
    label: { ar: 'الحدود والوضوح', en: 'Boundaries & Clarity' },
    prompt: {
      ar: 'متى تقول «نعم» وأنت تقصد «لا»؟ وما أول خطوة صغيرة ومهذبة يمكن أن تجرّبها لتوضيح حدّك؟',
      en: 'When do you say “yes” while meaning “no”? What is one small, polite step you could try to clarify your boundary?',
    },
    placeholder: {
      ar: 'مثال: عندما أكون متعباً؛ يمكنني أن أقول: «أحتاج لمراجعة وقتي قبل الرد عليك»…',
      en: 'e.g., When I am drained; I could try: “Let me check my energy and get back to you”…',
    },
  },
];
