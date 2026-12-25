import type {
  AssessmentQuestion,
  ChapterDefinition,
  Language,
  LikertValue,
} from '../types/platform.ts';
import { CHAPTER_DEPTH_CORE } from './chapterDepthCore.ts';
import { CHAPTER_DEPTH_DEVELOPMENT } from './chapterDepthDevelopment.ts';
import type { ChapterDepthContent, QuestionInsight } from './chapterDepthTypes.ts';

export const CHAPTER_DEPTH_BY_ID: Record<string, ChapterDepthContent> = {
  ...CHAPTER_DEPTH_CORE,
  ...CHAPTER_DEPTH_DEVELOPMENT,
};

export function getChapterDepth(chapterId: string): ChapterDepthContent | null {
  return CHAPTER_DEPTH_BY_ID[chapterId] ?? null;
}

/**
 * Produces a tailored, non-clinical psychoeducational breakdown for any single
 * assessment item based on the reader's actual Likert response (respecting
 * reverse-scored items so conclusions are never flipped).
 */
export function buildQuestionInsight(
  chapter: ChapterDefinition,
  question: AssessmentQuestion,
  answer: LikertValue | undefined,
  lang: Language,
): QuestionInsight {
  const sub =
    chapter.subscales.find((s) => s.id === question.subscaleId) ?? chapter.subscales[0];
  const depth = getChapterDepth(chapter.id);
  const subLabel = sub ? sub.label[lang] : chapter.title[lang];

  if (answer === 'skip') {
    return {
      effectiveLevel: 'skipped',
      conclusion:
        lang === 'ar'
          ? `اخترت تخطّي هذا البند في بُعد «${subLabel}». التخطّي خيار حكيم ومحترم حين يكون السؤال قريباً من تجربة حسّاسة أو غير مناسب لحالتك اليوم.`
          : `You chose to skip this item under “${subLabel}.” Skipping is a healthy, respectful choice whenever a prompt feels too tender or not applicable today.`,
      consequence:
        lang === 'ar'
          ? 'لا يؤثّر التخطّي سلباً في تقييمك العام، لكنه يذكّرنا بأن نمنح هذا الجانب وقتاً أهدأ إن رغبت بالعودة إليه لاحقاً.'
          : 'Skipping never penalizes your profile; it simply marks a corner you can revisit gently whenever you feel ready.',
      solution:
        lang === 'ar'
          ? 'احتفظ بهذه المساحة مفتوحة لنفسك؛ فإن استيقظ معها شعور خفيف لاحقاً، يمكنك كتابة سطرين خاصّين أو مناقشتها مع شخص آمن أو مختص.'
          : 'Keep this corner pressure-free. If a quiet reflection surfaces later, jot two lines privately or share it with a trusted ally.',
      caution: question.sensitive
        ? lang === 'ar'
          ? 'ملاحظة أمان: لا تجبر نفسك على فتح الذكريات الحسّاسة دفعة واحدة؛ راحتك أولاً.'
          : 'Safety note: never force sensitive memories open all at once—your pacing comes first.'
        : undefined,
    };
  }

  if (typeof answer !== 'number') {
    return {
      effectiveLevel: 'unanswered',
      conclusion:
        lang === 'ar'
          ? `لم تُسجَّل إجابة لهذا البند ضمن بُعد «${subLabel}» بعد؛ تتيح لك هذه المساحة أن تتأمله بهدوء عند القراءة.`
          : `No response is recorded yet for this “${subLabel}” item; pause and reflect on how true it feels today.`,
      consequence:
        lang === 'ar'
          ? sub
            ? sub.selfImpact[lang]
            : chapter.summary[lang]
          : sub
            ? sub.selfImpact[lang]
            : chapter.summary[lang],
      solution:
        lang === 'ar'
          ? 'امنح نفسك دقيقة صامتة: لو أجبت الآن بين 1 و5، ما الرقم الأقرب لحياتك الفعلية هذا الشهر لا لما تتمناه؟'
          : 'Take one quiet minute: if you answered 1–5 today, which number reflects this past month honestly—not just your ideal self?',
    };
  }

  const effectiveScore = question.reverse ? 6 - answer : answer;
  const toolHint = depth?.dailyTools[0] ?? null;

  if (effectiveScore >= 4) {
    return {
      effectiveLevel: 'high',
      conclusion: sub
        ? lang === 'ar'
          ? `تشير إجابتك (${answer}/5) إلى حضور قوي وواضح لهذا الميل ضمن بُعد «${subLabel}». ${sub.highSummary.ar}`
          : `Your response (${answer}/5) points to a strong, active presence of this pattern in “${subLabel}.” ${sub.highSummary.en}`
        : lang === 'ar'
          ? `تشير إجابتك (${answer}/5) إلى وضوح هذا النمط في تجربتك اليومية.`
          : `Your response (${answer}/5) reflects a clear presence of this pattern in everyday life.`,
      consequence: sub
        ? lang === 'ar'
          ? `الأثر المتوقّع في حياتك اليومية وعلاقاتك: ${sub.selfImpact.ar} وعلى مستوى العلاقات القريبة: ${sub.familyImpact.ar}`
          : `Likely ripple effect: ${sub.selfImpact.en} Within close relationships: ${sub.familyImpact.en}`
        : chapter.summary[lang],
      solution: toolHint
        ? lang === 'ar'
          ? `لتحويل هذه القوة إلى توازنٍ مستدام جرّب أداة «${toolHint.name.ar}»: ${toolHint.script.ar}`
          : `To keep this strength balanced and sustainable, try “${toolHint.name.en}”: ${toolHint.script.en}`
        : lang === 'ar'
          ? 'استثمر هذا الرصيد بوعي، وتذكّر أن القوة الناضجة تترك مساحة للراحة والمرونة.'
          : 'Invest this strength intentionally while protecting space for rest and flexibility.',
      caution: question.sensitive
        ? lang === 'ar'
          ? 'تنبيه لطيف: هذا البند يتلامس مع تجربة حسّاسة؛ وجود درجة مرتفعة لا يعني عيباً، بل قد يدلّ على يقظة حمائية تستحقّ الرفق أو دعم مختص.'
          : 'Gentle note: this item touches a sensitive theme; a high score signals protective vigilance worth meeting with kindness or professional support.'
        : undefined,
    };
  }

  if (effectiveScore === 3) {
    return {
      effectiveLevel: 'balanced',
      conclusion: sub
        ? lang === 'ar'
          ? `إجابتك الوسطية (${answer}/5) في «${subLabel}» تعكس مرونةً واقعية تتأثر بالسياق ومستوى التعب. ${sub.balancedSummary.ar}`
          : `Your middle response (${answer}/5) under “${subLabel}” reflects real-world flexibility shaped by stress and context. ${sub.balancedSummary.en}`
        : lang === 'ar'
          ? `إجابتك (${answer}/5) تدل على موقف متوازن يتبدّل بحسب الظرف.`
          : `Your answer (${answer}/5) reflects a balanced response that shifts with context.`,
      consequence: sub
        ? lang === 'ar'
          ? `متى يتغيّر التوازن؟ عادةً حين يزداد الضغط ينتقل هذا الجانب نحو الأثر الاجتماعي: ${sub.socialImpact.ar}`
          : `When balance shifts under stress, its ripple often shows up socially: ${sub.socialImpact.en}`
        : chapter.summary[lang],
      solution:
        lang === 'ar'
          ? `لاحظ الفرق بين حالتك حين تكون مرتاحاً وحالتك حين تكون منهكاً. خطوة واحدة واضحة هذا الأسبوع ضمن «${subLabel}» تحوّل التوازن العابر إلى عادة مطمئنة.`
          : `Notice the difference between rested days and depleted days. One small intentional habit in “${subLabel}” turns occasional balance into a reliable anchor.`,
    };
  }

  // effectiveScore <= 2: developing / strain area
  const fallbackTool = depth?.dailyTools[1] ?? depth?.dailyTools[0] ?? null;
  return {
    effectiveLevel: 'developing',
    conclusion: sub
      ? lang === 'ar'
        ? `تُظهر إجابتك (${answer}/5) أن هذا الجانب ضمن «${subLabel}» يحتاج منك اليوم رفقاً واهتماماً خاصّاً. ${sub.lowSummary.ar}`
        : `Your response (${answer}/5) shows this facet of “${subLabel}” is inviting gentle care and practice right now. ${sub.lowSummary.en}`
      : lang === 'ar'
        ? `إجابتك (${answer}/5) تلفت الانتباه إلى منطقة تستحق الرعاية واللطف لا النقد.`
        : `Your response (${answer}/5) highlights a growth edge deserving kindness rather than criticism.`,
    consequence: sub
      ? lang === 'ar'
        ? `التبعية المحتملة إن بقي هذا الجانب بلا رعاية: ${sub.selfImpact.ar} — وقد يمتدّ ذلك إلى علاقاتك القريبة: ${sub.familyImpact.ar}`
        : `Potential cost if left unattended: ${sub.selfImpact.en} It may also ripple into close ties: ${sub.familyImpact.en}`
      : chapter.summary[lang],
    solution: fallbackTool
      ? lang === 'ar'
        ? `الحل العملي المبسط — ابدأ بأداة «${fallbackTool.name.ar}»: ${fallbackTool.script.ar} ولا تطالب نفسك بالقفزة الكاملة في يوم واحد.`
        : `Practical first step — try “${fallbackTool.name.en}”: ${fallbackTool.script.en} Progress grows gently, never overnight.`
      : lang === 'ar'
        ? 'ابدأ بأصغر تعديل يومي مريح في هذا الجانب، وراقب أثره خلال أسبوع كامل.'
        : 'Start with the smallest comfortable tweak here and observe what shifts over seven days.',
    caution:
      lang === 'ar'
        ? 'تنبيه مهم: الدرجة المنخفضة هنا ليست حكماً على قيمتك، بل مؤشّر رعاية يشبه لمبة وقود تقول لك «توقّف وامنح نفسك اهتماماً هنا».'
        : 'Important reminder: a lower score is never a verdict on your worth—it is a gentle care signal inviting steady attention here.',
  };
}
