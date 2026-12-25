import type {
  BilingualText,
  ChapterDefinition,
  ChapterScore,
  LikertValue,
  SubscaleScore,
} from '../types/platform';

export function getBandForScore(score: number | null): SubscaleScore['band'] {
  if (score === null) return 'unanswered';
  if (score >= 68) return 'high';
  if (score >= 42) return 'balanced';
  return 'developing';
}

export function getBandLabel(
  band: SubscaleScore['band'],
  lang: 'ar' | 'en',
): string {
  const labels: Record<SubscaleScore['band'], BilingualText> = {
    high: { ar: 'حضور مرتفع', en: 'High Presence' },
    balanced: { ar: 'توازن وسطي', en: 'Balanced' },
    developing: { ar: 'مجال للنمو واللطف', en: 'Growth Focus' },
    unanswered: { ar: 'لم يُجب بعد', en: 'Not Answered' },
  };
  return labels[band][lang];
}

export function scoreChapter(
  chapter: ChapterDefinition,
  answers: Record<string, LikertValue>,
): ChapterScore {
  let totalAnswered = 0;
  let totalSkipped = 0;

  const subscaleScores: SubscaleScore[] = chapter.subscales.map((subscale) => {
    const qs = chapter.questions.filter((q) => q.subscaleId === subscale.id);
    let sum = 0;
    let weightTotal = 0;
    let count = 0;

    for (const q of qs) {
      const val = answers[q.id];
      if (val === 'skip') {
        totalSkipped += 1;
        continue;
      }
      if (typeof val === 'number' && val >= 1 && val <= 5) {
        const adjusted = q.reverse ? 6 - val : val;
        const w = typeof q.weight === 'number' && q.weight > 0 ? q.weight : 1;
        sum += adjusted * w;
        weightTotal += w;
        count += 1;
        totalAnswered += 1;
      }
    }

    const score =
      weightTotal > 0 ? Math.round(((sum / weightTotal - 1) / 4) * 100) : null;
    return {
      subscale,
      score,
      answeredCount: count,
      totalCount: qs.length,
      band: getBandForScore(score),
    };
  });

  const scoredSubscales = subscaleScores.filter(
    (s): s is SubscaleScore & { score: number } => s.score !== null,
  );

  const overallScore =
    scoredSubscales.length > 0
      ? Math.round(
          scoredSubscales.reduce((acc, s) => acc + s.score, 0) /
            scoredSubscales.length,
        )
      : null;

  const sortedDesc = [...scoredSubscales].sort((a, b) => b.score - a.score);
  const dominantSubscale = sortedDesc[0] ?? null;
  const growthSubscale =
    sortedDesc.length > 1 ? sortedDesc[sortedDesc.length - 1] : null;

  const totalQuestions = chapter.questions.length;
  const completionPercent =
    totalQuestions > 0
      ? Math.round(((totalAnswered + totalSkipped) / totalQuestions) * 100)
      : 0;

  return {
    chapterId: chapter.id,
    overallScore,
    answeredCount: totalAnswered,
    skippedCount: totalSkipped,
    totalQuestions,
    completionPercent,
    subscaleScores,
    dominantSubscale,
    growthSubscale,
  };
}

/**
 * Weighted overall chapter score using each scored subscale's answeredCount
 * so smaller subscales do not outweigh larger ones. Keeps `scoreChapter().overallScore`
 * unchanged for backward compatibility.
 */
export function scoreChapterWeighted(
  chapter: ChapterDefinition,
  answers: Record<string, LikertValue>,
): number | null {
  let sum = 0;
  let count = 0;
  for (const s of scoreChapter(chapter, answers).subscaleScores) {
    if (s.score !== null && s.answeredCount > 0) {
      sum += s.score * s.answeredCount;
      count += s.answeredCount;
    }
  }
  return count > 0 ? Math.round(sum / count) : null;
}

export function suggestBookPhrase(
  chapters: ChapterDefinition[],
  scores: Record<string, ChapterScore>,
): BilingualText {
  const personality = scores['personality']?.dominantSubscale?.subscale.id;
  const ei = scores['emotional-intelligence']?.dominantSubscale?.subscale.id;
  const values = scores['values']?.dominantSubscale?.subscale.id;

  // Match bespoke epigraph to strongest measured dimension
  if (ei === 'empathy' || personality === 'agreeableness') {
    return {
      ar: 'حين تفهم قلبك بصدق، تصبح رِقّتك قوةً لا تنكسر وحضورك مأوىً آمناً لنفسك ولمن تحب.',
      en: 'When you listen honestly to your own heart, gentleness becomes an unbreakable strength.',
    };
  }
  if (personality === 'openness' || values === 'growth') {
    return {
      ar: 'أنت لا تُكتشف مرّةً واحدة؛ أنت رحلةٌ من الأسئلة الصادقة التي تُنير ما كان مخفيّاً في داخلك.',
      en: 'You are not discovered all at once; you unfold through honest questions and quiet reflection.',
    };
  }
  if (personality === 'conscientiousness' || values === 'competence') {
    return {
      ar: 'الثبات الحقيقي لا يعني الكمال، بل أن تعود إلى ذاتك بوعيٍ ورحمة في كل خطوة تبنيها.',
      en: 'True steadiness is not perfection; it is returning to yourself with clarity at every step.',
    };
  }
  if (values === 'autonomy') {
    return {
      ar: 'الحرية الأعمق أن تعرف ما ينبض باسمك حقاً، ثم تمضي نحوه بسلامٍ لا يحتاج لإثبات.',
      en: 'The deepest freedom is knowing what genuinely belongs to your life and walking toward it calmly.',
    };
  }
  if (values === 'contribution' || values === 'belonging') {
    return {
      ar: 'أثرُ الإنسان يولد حين يلتقي صدقه الداخلي بصلته الدافئة بالآخرين.',
      en: 'A meaningful life takes shape where inner honesty meets warm connection with others.',
    };
  }

  // Warm default if user hasn't answered yet
  const completedCount = chapters.filter(
    (ch) => (scores[ch.id]?.completionPercent ?? 0) > 0,
  ).length;
  if (completedCount === 0) {
    return {
      ar: 'كلّ رحلةٍ نحو الفهم تبدأ بصفحةٍ بيضاء وشجاعةٍ هادئة لرؤية الذات كما هي.',
      en: 'Every journey toward clarity begins with an open page and quiet courage to see yourself as you are.',
    };
  }

  return {
    ar: 'الوعيُ لا يمحو ما مررتَ به، لكنه يمنحك لغةً جديدة لتحويل الخبرة إلى حكمةٍ وسلام.',
    en: 'Awareness does not erase what you lived through; it gives you a new language to turn experience into wisdom.',
  };
}
