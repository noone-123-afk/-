import type { Language } from '../types/platform.ts';
import type {
  SixChapterNumber,
  SixChapterPack,
} from './sixChapterBlueprint.ts';

export interface SixChapterSlotOverride {
  origin_bridge?: string;
  evidence_callout?: string;
  action_7d?: string;
}

export type SixChapterOverrides = Partial<
  Record<SixChapterNumber, SixChapterSlotOverride>
>;

export const MAX_SLOT_WORDS = 180;

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function hasAnyOverrideForChapter(
  override: SixChapterSlotOverride | undefined,
): boolean {
  if (!override) return false;
  return Boolean(
    override.origin_bridge !== undefined ||
      override.evidence_callout !== undefined ||
      override.action_7d !== undefined,
  );
}

export function countTotalOverriddenSlots(overrides: SixChapterOverrides): number {
  let count = 0;
  for (const num of [1, 2, 3, 4, 5, 6] as SixChapterNumber[]) {
    const ov = overrides[num];
    if (!ov) continue;
    if (ov.origin_bridge !== undefined) count += 1;
    if (ov.evidence_callout !== undefined) count += 1;
    if (ov.action_7d !== undefined) count += 1;
  }
  return count;
}

/**
 * Applies non-destructive live editorial overrides to a computed SixChapterPack
 * for the active preview language, recalculating word budgets so the preview modal,
 * browser print sheet, and standalone HTML export stay perfectly synchronized.
 */
export function applySixChapterOverrides(
  pack: SixChapterPack,
  overrides: SixChapterOverrides,
  lang: Language,
): SixChapterPack {
  if (countTotalOverriddenSlots(overrides) === 0) {
    const activeWords = countWords(pack.chapters[1].origin_bridge.text[lang]);
    if (pack.qa.ch1_origin_words_active_lang === activeWords) {
      return pack;
    }
    return {
      ...pack,
      qa: {
        ...pack.qa,
        ch1_origin_words_active_lang: activeWords,
      },
    };
  }

  const nextChapters = { ...pack.chapters };
  let maxSlotWords = 0;

  for (const num of [1, 2, 3, 4, 5, 6] as SixChapterNumber[]) {
    const base = pack.chapters[num];
    const ov = overrides[num];
    if (!ov) {
      maxSlotWords = Math.max(
        maxSlotWords,
        base.origin_bridge.wordCount,
        base.evidence_callout.wordCount,
        base.action_7d.wordCount,
      );
      continue;
    }

    const originText =
      ov.origin_bridge !== undefined
        ? { ...base.origin_bridge.text, [lang]: ov.origin_bridge }
        : base.origin_bridge.text;
    const originWords =
      ov.origin_bridge !== undefined
        ? countWords(ov.origin_bridge)
        : base.origin_bridge.wordCount;

    const evidenceText =
      ov.evidence_callout !== undefined
        ? { ...base.evidence_callout.text, [lang]: ov.evidence_callout }
        : base.evidence_callout.text;
    const evidenceWords =
      ov.evidence_callout !== undefined
        ? countWords(ov.evidence_callout)
        : base.evidence_callout.wordCount;

    const actionText =
      ov.action_7d !== undefined
        ? { ...base.action_7d.instruction, [lang]: ov.action_7d }
        : base.action_7d.instruction;
    const actionWords =
      ov.action_7d !== undefined
        ? countWords(ov.action_7d)
        : base.action_7d.wordCount;

    maxSlotWords = Math.max(maxSlotWords, originWords, evidenceWords, actionWords);

    nextChapters[num] = {
      ...base,
      origin_bridge: {
        ...base.origin_bridge,
        text: originText,
        wordCount: originWords,
      },
      evidence_callout: {
        ...base.evidence_callout,
        text: evidenceText,
        wordCount: evidenceWords,
      },
      action_7d: {
        ...base.action_7d,
        instruction: actionText,
        wordCount: actionWords,
      },
    };
  }

  return {
    ...pack,
    chapters: nextChapters,
    qa: {
      ...pack.qa,
      ch1_origin_words_ar: countWords(nextChapters[1].origin_bridge.text.ar),
      ch1_origin_words_active_lang: countWords(nextChapters[1].origin_bridge.text[lang]),
      max_slot_words: maxSlotWords,
      word_budget_ok: maxSlotWords <= MAX_SLOT_WORDS,
    },
  };
}
