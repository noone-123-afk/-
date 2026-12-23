import { EXTENDED_BATTERY_CHAPTERS } from './extendedBattery';
import type { BilingualText, ExtendedAxisId } from '../types/platform';

export type BookSlotKind =
  | 'origin_bridge'
  | 'evidence_callout'
  | 'action_7d'
  | 'safety_check'
  | 'validity_layer';

export interface AssessmentSchemaItem {
  id: string;
  axis: ExtendedAxisId | 'VL';
  reverse: boolean;
  weight: number;
  book_slot: BookSlotKind;
}

export interface AssessmentSchemaJson {
  version: '1.0.0';
  scale: { min: 1; max: 5 };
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

/**
 * Programmatic structural schema derived directly from EXTENDED_BATTERY_CHAPTERS
 * so UI items, weights, reverse flags, and book injection slots never drift apart.
 */
export const ASSESSMENT_SCHEMA: AssessmentSchemaJson = {
  version: '1.0.0',
  scale: { min: 1, max: 5 },
  merge_defaults: {
    legacy_weight: 0.6,
    overlay_weight: 0.4,
  },
  items: EXTENDED_BATTERY_CHAPTERS.flatMap((ch) => {
    const rawAxis = ch.subscales[0]?.id ?? 'EC';
    const axis: ExtendedAxisId | 'VL' = rawAxis === 'VAL' ? 'VL' : (rawAxis as ExtendedAxisId);
    return ch.questions.map((q) => {
      const canonicalId = axis === 'VL' ? q.id.replace(/^V-/, 'VL-') : q.id;
      return {
        id: canonicalId,
        axis,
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
    label: { ar: 'موقف متكرر', en: 'Recurring Moment' },
    prompt: {
      ar: 'اذكر موقفاً واحداً تكرر معك خلال السنة الماضية شعرت فيه أن رد فعلك كان أكبر من الحجم الفعلي للموقف.',
      en: 'Describe one situation from the past year where your reaction felt stronger than the event itself.',
    },
    placeholder: {
      ar: 'مثال: توترتُ فجأة عند تأخر ردّ قصير رغم أنني أعرف انشغال الطرف الآخر…',
      en: 'e.g., I tensed up over a delayed short reply even though I knew they were busy…',
    },
  },
  {
    id: 'OE-2',
    label: { ar: 'الجملة المفقودة', en: 'The Missing Sentence' },
    prompt: {
      ar: 'ما الجملة التي كنت تتمنى سماعها في طفولتك عندما تخطئ أو تتعب؟',
      en: 'What sentence did you most wish to hear in childhood when you made a mistake or felt exhausted?',
    },
    placeholder: {
      ar: 'مثال: «لا بأس، تعال نتحدث ونفهم ما حدث بهدوء»…',
      en: 'e.g., “It’s okay—let’s slow down and figure this out together”…',
    },
  },
  {
    id: 'OE-3',
    label: { ar: 'الحد الفاصل', en: 'The Boundary Line' },
    prompt: {
      ar: 'متى تقول "نعم" وأنت تقصد "لا"؟',
      en: 'When do you find yourself saying “yes” while inwardly meaning “no”?',
    },
    placeholder: {
      ar: 'مثال: عندما يطلب مني قريب خدمة وقت تعبي وأخاف أن أبدو قاسياً…',
      en: 'e.g., When someone close asks for help while I’m drained and I fear seeming unkind…',
    },
  },
];
