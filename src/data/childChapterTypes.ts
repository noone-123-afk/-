import type {
  BilingualText,
  Language,
  LikertValue,
} from '../types/platform.ts';
import type { ChildIllustrationKey } from './childEdition.ts';

export interface ChildSubscaleDef<TId extends string = string> {
  id: TId;
  label: BilingualText;
  description: BilingualText;
  highNote: BilingualText;
  moderateNote: BilingualText;
  lowNote: BilingualText;
}

export interface ChildQuestionDef<TId extends string = string> {
  id: string;
  subscaleId: TId;
  /** When true, normalized 0–4 score uses `reversed = 4 - raw`. */
  reverse: boolean;
  text: BilingualText;
  situationTag: BilingualText;
  eduComment: {
    high: BilingualText;
    moderate: BilingualText;
    low: BilingualText;
    skipped: BilingualText;
  };
}

export interface ChildSubscaleScore<TId extends string = string> {
  id: TId;
  label: BilingualText;
  description: BilingualText;
  score100: number | null;
  level: 'low' | 'moderate' | 'high' | 'unanswered';
  answeredCount: number;
  totalCount: number;
  summary: BilingualText;
}

export interface ChildItemReview<TId extends string = string> {
  id: string;
  subscaleId: TId;
  subscaleLabel: BilingualText;
  reverse: boolean;
  text: BilingualText;
  situationTag: BilingualText;
  selectedValue: LikertValue | undefined;
  raw0to4: number | null;
  adjusted0to4: number | null;
  band: 'low' | 'moderate' | 'high' | 'skipped' | 'unanswered';
  comment: BilingualText;
}

export interface ChildChapterScoreResult<TId extends string = string> {
  chapterId: string;
  schemaKey: string;
  scale: [0, 4];
  overallScore100: number | null;
  overallLevel: 'low' | 'moderate' | 'high' | 'unanswered';
  answeredCount: number;
  skippedCount: number;
  totalItems: number;
  subscales: Record<TId, ChildSubscaleScore<TId>>;
  subscaleOrder: TId[];
  itemReviews: ChildItemReview<TId>[];
  evaluationHeadline: BilingualText;
  evaluationBody: BilingualText;
  /** Optional raw-intensity display note (used by Ch. 1 anxious vigilance & Ch. 3 gap mirror). */
  isGapScale?: boolean;
  secondaryOverallLabel?: BilingualText;
  secondaryOverallScore100?: number | null;
}

export interface ChildDialogueTurn {
  speaker: BilingualText;
  line: BilingualText;
}

export interface ChildExerciseDef {
  id: string;
  illustrationKey: ChildIllustrationKey;
  title: BilingualText;
  duration: BilingualText;
  goal: BilingualText;
  steps: BilingualText[];
  writePrompt: BilingualText;
}

export interface ChildMiniDialogue {
  situation: BilingualText;
  insteadOf: BilingualText;
  trySaying: BilingualText;
}

export interface ChildChapterBookPack {
  chapterNumber: number;
  chapterId: string;
  schemaKey: string;
  badge: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  heroIllustration: ChildIllustrationKey;
  exerciseIllustration: ChildIllustrationKey;
  openingThought: BilingualText;
  openingLetter: (displayName: string) => BilingualText;
  dialogueTitle: BilingualText;
  guidanceTalk: BilingualText;
  companionLetter: (displayName: string) => BilingualText;
  gentleDialogue: ChildDialogueTurn[];
  exercises: [ChildExerciseDef, ChildExerciseDef];
  tipsTitle: BilingualText;
  tips: BilingualText[];
  miniDialogues: ChildMiniDialogue[];
  story: {
    title: BilingualText;
    body: BilingualText;
    moral: BilingualText;
  };
  motivationalThoughts: BilingualText[];
}

export interface ChildChapterEvaluationCopy {
  high: { headline: BilingualText; body: BilingualText };
  moderate: { headline: BilingualText; body: BilingualText };
  low: { headline: BilingualText; body: BilingualText };
  unanswered: { headline: BilingualText; body: BilingualText };
}

function clamp100(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function getChildLevelBand(
  score100: number | null,
): 'low' | 'moderate' | 'high' | 'unanswered' {
  if (score100 === null || !Number.isFinite(score100)) return 'unanswered';
  if (score100 >= 67) return 'high';
  if (score100 >= 34) return 'moderate';
  return 'low';
}

export function getChildBandLabel(
  level: 'low' | 'moderate' | 'high' | 'unanswered',
  lang: Language,
): string {
  const map: Record<'low' | 'moderate' | 'high' | 'unanswered', BilingualText> = {
    high: { ar: 'قوّتك المشرقة', en: 'Shining Bright' },
    moderate: { ar: 'ينمو بثبات', en: 'Growing Steadily' },
    low: { ar: 'يحتاج رعاية لطيفة', en: 'Gentle Focus' },
    unanswered: { ar: 'لم يُجب بعد', en: 'Not Answered Yet' },
  };
  return map[level][lang];
}

/**
 * Pure 0–4 Likert scoring engine shared by child Chapters 5, 6, 7, and 8.
 * - Converts stored 1–5 Likert responses to raw 0–4 (`raw = value - 1`).
 * - Applies `reversed = 4 - raw` for reverse-phrased items.
 * - Normalizes via `score_100 = (sum / (itemsCount * 4)) * 100`.
 * - Skipped items are counted separately without distorting averages.
 */
export function computeChildPositiveChapterScore<TId extends string>(config: {
  chapterId: string;
  schemaKey: string;
  subscales: Record<TId, ChildSubscaleDef<TId>>;
  subscaleOrder: TId[];
  questions: ChildQuestionDef<TId>[];
  answers: Record<string, LikertValue>;
  evaluation: ChildChapterEvaluationCopy;
}): ChildChapterScoreResult<TId> {
  const { chapterId, schemaKey, subscales, subscaleOrder, questions, answers, evaluation } =
    config;

  let totalAnswered = 0;
  let totalSkipped = 0;
  let totalAdjustedSum = 0;

  const subscaleScores = {} as Record<TId, ChildSubscaleScore<TId>>;
  const itemReviews: ChildItemReview<TId>[] = [];

  for (const sid of subscaleOrder) {
    const meta = subscales[sid];
    const qs = questions.filter((q) => q.subscaleId === sid);
    let sum = 0;
    let count = 0;
    for (const q of qs) {
      const val = answers[q.id];
      if (val === 'skip') {
        totalSkipped += 1;
        continue;
      }
      if (typeof val === 'number' && Number.isFinite(val) && val >= 1 && val <= 5) {
        const raw = Math.max(0, Math.min(4, Math.round(val) - 1));
        const adj = q.reverse ? 4 - raw : raw;
        sum += adj;
        count += 1;
        totalAdjustedSum += adj;
        totalAnswered += 1;
      }
    }
    const score100 = count > 0 ? clamp100((sum / (count * 4)) * 100) : null;
    const level = getChildLevelBand(score100);
    const summary =
      level === 'high'
        ? meta.highNote
        : level === 'moderate'
          ? meta.moderateNote
          : level === 'low'
            ? meta.lowNote
            : {
                ar: 'أجب عن هذه الأسئلة البسيطة عندما تشعر بالراحة لنرسم نتيجتك اللطيفة.',
                en: 'Answer these simple questions whenever you feel ready to see your gentle result.',
              };
    subscaleScores[sid] = {
      id: sid,
      label: meta.label,
      description: meta.description,
      score100,
      level,
      answeredCount: count,
      totalCount: qs.length,
      summary,
    };
  }

  for (const q of questions) {
    const meta = subscales[q.subscaleId];
    const val = answers[q.id];
    if (val === 'skip') {
      itemReviews.push({
        id: q.id,
        subscaleId: q.subscaleId,
        subscaleLabel: meta.label,
        reverse: q.reverse,
        text: q.text,
        situationTag: q.situationTag,
        selectedValue: 'skip',
        raw0to4: null,
        adjusted0to4: null,
        band: 'skipped',
        comment: q.eduComment.skipped,
      });
      continue;
    }
    if (typeof val === 'number' && Number.isFinite(val) && val >= 1 && val <= 5) {
      const raw = Math.max(0, Math.min(4, Math.round(val) - 1));
      const adj = q.reverse ? 4 - raw : raw;
      const band: 'low' | 'moderate' | 'high' =
        adj >= 3 ? 'high' : adj === 2 ? 'moderate' : 'low';
      itemReviews.push({
        id: q.id,
        subscaleId: q.subscaleId,
        subscaleLabel: meta.label,
        reverse: q.reverse,
        text: q.text,
        situationTag: q.situationTag,
        selectedValue: val,
        raw0to4: raw,
        adjusted0to4: adj,
        band,
        comment: q.eduComment[band],
      });
      continue;
    }
    itemReviews.push({
      id: q.id,
      subscaleId: q.subscaleId,
      subscaleLabel: meta.label,
      reverse: q.reverse,
      text: q.text,
      situationTag: q.situationTag,
      selectedValue: undefined,
      raw0to4: null,
      adjusted0to4: null,
      band: 'unanswered',
      comment: q.eduComment.skipped,
    });
  }

  const overallScore100 =
    totalAnswered > 0 ? clamp100((totalAdjustedSum / (totalAnswered * 4)) * 100) : null;
  const overallLevel = getChildLevelBand(overallScore100);
  const evalCopy = evaluation[overallLevel];

  return {
    chapterId,
    schemaKey,
    scale: [0, 4],
    overallScore100,
    overallLevel,
    answeredCount: totalAnswered,
    skippedCount: totalSkipped,
    totalItems: questions.length,
    subscales: subscaleScores,
    subscaleOrder,
    itemReviews,
    evaluationHeadline: evalCopy.headline,
    evaluationBody: evalCopy.body,
  };
}
