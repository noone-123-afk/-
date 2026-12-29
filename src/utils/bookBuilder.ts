import {
  getChapterBranch,
  getChapterSectionMeta,
} from '../data/chapterBranches.ts';
import {
  COHORT_MATRIX_VERSION,
  getCohortChapterRule,
  getCohortToneGuidance,
} from '../data/cohortMatrix.ts';
import {
  CHILD_GUARDIAN_NOTE,
  getChildChapterPack,
} from '../data/childEdition.ts';
import {
  getTeenChapterPack,
  getTeenGuideOverview,
} from '../data/teenEdition.ts';
import type {
  BookPage,
  ChapterDefinition,
  UserDemographics,
} from '../types/platform.ts';

/**
 * Generates an exact 200-page personalized monograph blueprint:
 * - Front Matter: 10 pages (pp. 1–10)
 * - 9 Chapters × 20 pages each = 180 pages (pp. 11–190)
 *   Each chapter follows the approved 7-section order:
 *     1. Opening (p. +1)
 *     2. Personal Assessment Results (pp. +2–3)
 *     3. Item-by-Item Review (pp. +4–6)
 *     4. Final Evaluation (pp. +7–9)
 *     5. Inner Accompaniment (pp. +10–12)
 *     6. Practical Application (pp. +13–16)
 *     7. Guidance Enrichment (pp. +17–20)
 * - Back Matter: 10 pages (pp. 191–200)
 * Total = 200 exact pages.
 */
export function build200PageBook(
  chapters: ChapterDefinition[],
  demographics?: UserDemographics,
  options?: { readingAlertActive?: boolean },
): BookPage[] {
  const pages: BookPage[] = [];
  let p = 1;
  const matrixVersion = demographics?.cohortMatrixVersion ?? COHORT_MATRIX_VERSION;
  const tone = getCohortToneGuidance(demographics);
  const demographicsTag = demographics
    ? `${demographics.ageCohort}:${demographics.sex}`
    : undefined;
  const readingAlertActive = Boolean(options?.readingAlertActive);
  const isChild = demographics?.ageCohort === 'child';
  const isAdolescent = demographics?.ageCohort === 'adolescent';
  const teenGuideAr = isAdolescent ? getTeenGuideOverview('ar', demographics?.sex) : null;
  const teenGuideEn = isAdolescent ? getTeenGuideOverview('en', demographics?.sex) : null;

  const push = (page: Omit<BookPage, 'pageNumber'>) => {
    pages.push({
      pageNumber: p,
      cohortMatrixVersion: matrixVersion,
      ...(demographicsTag ? { demographicsTag } : {}),
      ...page,
    });
    p += 1;
  };

  // --- FRONT MATTER (10 pages: pp. 1–10) ---
  push({
    kind: 'cover',
    runningTitle: { ar: 'اكتشف ذاتك', en: 'Discover Yourself' },
    title: { ar: 'اكتشف ذاتك', en: 'Discover Yourself' },
    subtitle: { ar: 'كتابك الشخصي للاستكشاف والنمو النفسي — 200 صفحة', en: 'Your Personalized Monograph of Self-Discovery — 200 Pages' },
  });
  push({
    kind: 'disclaimer',
    runningTitle: { ar: 'إخلاء المسؤولية والخصوصية', en: 'Guidance Scope & Privacy' },
    title: { ar: 'إخلاء المسؤولية العلمية والحدود الإرشادية', en: 'Scientific Disclaimer & Guidance Boundaries' },
  });
  push({
    kind: 'dedication',
    runningTitle: { ar: 'الإهداء والعبارة الخاصة', en: 'Dedication & Epigraph' },
    title: { ar: 'الإهداء', en: 'Dedication' },
  });
  push({
    kind: 'guide',
    ...(readingAlertActive ? { readingAlertActive: true } : {}),
    runningTitle: { ar: 'دليل القراءة', en: 'Reading Guide' },
    title: isChild
      ? {
          ar: 'دليل الرحلة الممتعة للأهل والطفل',
          en: 'Friendly Reading Guide for Kids & Parents',
        }
      : isAdolescent && teenGuideAr && teenGuideEn
        ? { ar: teenGuideAr.title, en: teenGuideEn.title }
        : { ar: 'دليل القراءة وهيكل الكتاب', en: 'Reading Guide & Book Structure' },
    subtitle: isChild
      ? CHILD_GUARDIAN_NOTE.reassurance
      : isAdolescent && teenGuideAr && teenGuideEn
        ? { ar: teenGuideAr.intro, en: teenGuideEn.intro }
        : demographics
          ? {
              ar: `الأبواب الأربعة، الأقسام السبعة، ومعايرة فئة ${tone.label.ar} (${matrixVersion})`,
              en: `Four branches, seven sections, calibrated for ${tone.label.en} (${matrixVersion})`,
            }
          : {
              ar: 'الأبواب الأربعة، نظام الاختبار لكل فصل، وبنية الأقسام السبعة الداخلية',
              en: 'The four branches, per-chapter test system, and 7-section chapter architecture',
            },
  });
  push({
    kind: 'toc',
    runningTitle: { ar: 'فهرس الكتاب', en: 'Table of Contents' },
    title: {
      ar: 'فهرس المحتويات — الجزء الأول (التحقق والباب الأول والثاني)',
      en: 'Table of Contents — Part I (Verification & Branches I–II)',
    },
    sliceIndex: 0,
  });
  push({
    kind: 'toc',
    runningTitle: { ar: 'فهرس الكتاب', en: 'Table of Contents' },
    title: {
      ar: 'فهرس المحتويات — الجزء الثاني (الباب الثالث والرابع والخاتمة)',
      en: 'Table of Contents — Part II (Branches III–IV & Closing)',
    },
    sliceIndex: 1,
  });
  push({
    kind: 'executive-summary',
    runningTitle: { ar: 'ملخص الملف الشخصي', en: 'Executive Profile' },
    title: { ar: 'نظرة شاملة إلى بصمتك النفسية', en: 'Your Integrated Self-Discovery Profile' },
    sliceIndex: 0,
  });
  push({
    kind: 'executive-summary',
    runningTitle: { ar: 'نقاط القوة ومجالات النمو', en: 'Strengths & Growth' },
    title: { ar: 'أبرز مواطن القوة وأولويات الرعاية', en: 'Core Strengths & Gentle Growth Priorities' },
    sliceIndex: 1,
  });
  push({
    kind: 'radar-overview',
    runningTitle: { ar: 'الخريطة البيانية', en: 'Visual Map' },
    title: { ar: 'الخريطة البصرية للمجالات الخمسة الأساسية', en: 'Visual Map of the Five Core Domains' },
    sliceIndex: 0,
  });
  push({
    kind: 'radar-overview',
    runningTitle: { ar: 'الخريطة النمائية', en: 'Developmental Map' },
    title: { ar: 'نظرة مقارنة على مراحل التطور والخبرات', en: 'Comparative View of Developmental Chapters' },
    sliceIndex: 1,
  });

  // --- 9 CHAPTERS × 20 PAGES EACH = 180 pages (pp. 11–190) ---
  for (const ch of chapters) {
    const branch = getChapterBranch(ch.id);
    const chLabel = branch
      ? {
          ar: `${branch.shortLabel.ar} · الفصل ${ch.number}: ${ch.title.ar}`,
          en: `${branch.shortLabel.en} · Ch. ${ch.number}: ${ch.title.en}`,
        }
      : {
          ar: `الفصل ${ch.number}: ${ch.title.ar}`,
          en: `Chapter ${ch.number}: ${ch.title.en}`,
        };

    const sec1 = getChapterSectionMeta(1);
    const sec2 = getChapterSectionMeta(2);
    const sec3 = getChapterSectionMeta(3);
    const sec4 = getChapterSectionMeta(4);
    const sec5 = getChapterSectionMeta(5);
    const sec6 = getChapterSectionMeta(6);
    const sec7 = getChapterSectionMeta(7);

    const cohortRule = getCohortChapterRule(demographics, ch.id, ch.questions.length);
    const childPack = isChild ? getChildChapterPack(ch.id) : null;
    const teenPack = isAdolescent ? getTeenChapterPack(ch.id, demographics?.sex) : null;
    const effectiveTitle = childPack
      ? childPack.friendlyTitle
      : teenPack
        ? teenPack.title
        : cohortRule.altTitle ?? ch.title;

    // 1. الافتتاحية (Opening): +1 (1 page)
    push({
      kind: 'chapter-divider',
      chapterId: ch.id,
      chapterNumber: ch.number,
      sectionOrder: 1,
      sectionLabel: sec1.title,
      runningTitle: childPack
        ? {
            ar: `مغامرة ${ch.number}: ${childPack.badge.ar}`,
            en: `Adventure ${ch.number}: ${childPack.badge.en}`,
          }
        : teenPack
          ? teenPack.badge
          : chLabel,
      title: effectiveTitle,
      subtitle: childPack
        ? childPack.storyTitle
        : teenPack
          ? teenPack.subtitle
          : cohortRule.altNote ?? ch.subtitle,
    });

    // 2. نتائج الاختبار الشخصي (Personal Assessment Results): +2, +3 (2 pages)
    for (let s = 0; s < 2; s += 1) {
      push({
        kind: 'chapter-framework',
        chapterId: ch.id,
        chapterNumber: ch.number,
        sectionOrder: 2,
        sectionLabel: sec2.title,
        runningTitle: chLabel,
        title: {
          ar:
            s === 0
              ? 'نتائج الاختبار الشخصي والإطار العلمي للفصل'
              : 'درجات الأبعاد الفرعية ودلالتها الإنسانية',
          en:
            s === 0
              ? 'Personal Assessment Results & Framework'
              : 'Subscale Dimensions & Human Meaning',
        },
        sliceIndex: s,
      });
    }

    // 3. مراجعة كل إجابة (Item-by-Item Review): +4, +5, +6 (3 pages)
    for (let s = 0; s < 3; s += 1) {
      push({
        kind: 'chapter-questions',
        chapterId: ch.id,
        chapterNumber: ch.number,
        sectionOrder: 3,
        sectionLabel: sec3.title,
        runningTitle: chLabel,
        title: {
          ar: `مراجعة كل إجابة والتعليق العلمي عليها (${s + 1}/3)`,
          en: `Item-by-Item Review & Commentary (${s + 1}/3)`,
        },
        sliceIndex: s,
      });
    }

    // 4. التقييم النهائي (Final Evaluation): +7, +8, +9 (3 pages)
    for (let s = 0; s < 3; s += 1) {
      push({
        kind: 'chapter-analysis',
        chapterId: ch.id,
        chapterNumber: ch.number,
        sectionOrder: 4,
        sectionLabel: sec4.title,
        runningTitle: chLabel,
        title: {
          ar:
            s === 0
              ? 'التقييم النهائي وخلاصة المستوى العام'
              : s === 1
                ? 'قراءة تفصيلية لمؤشرات الفصل الفرعية'
                : 'التوازن الداخلي ومؤشرات الرعاية وسجل الأدلة',
          en:
            s === 0
              ? 'Final Evaluation & Overall Level Summary'
              : s === 1
                ? 'Detailed Subscale Evaluation'
                : 'Key Indicators, Balance & Evidence Ledger',
        },
        sliceIndex: s,
      });
    }

    // 5. المواكبة الداخلية (Inner Accompaniment): +10, +11, +12 (3 pages)
    for (let s = 0; s < 3; s += 1) {
      push({
        kind: 'chapter-impact',
        chapterId: ch.id,
        chapterNumber: ch.number,
        sectionOrder: 5,
        sectionLabel: sec5.title,
        runningTitle: chLabel,
        title: {
          ar:
            s === 0
              ? 'المواكبة الداخلية: التوجيه والحوار النفسي مع الذات'
              : s === 1
                ? 'المواكبة الداخلية: رسالة داعمة والأثر الأسري'
                : 'المواكبة الداخلية: أدوات اليوم والأثر الاجتماعي',
          en:
            s === 0
              ? 'Inner Accompaniment: Guidance & Self-Dialogue'
              : s === 1
                ? 'Inner Accompaniment: Companion Letter & Family'
                : 'Inner Accompaniment: Daily Tools & Social Life',
        },
        sliceIndex: s,
      });
    }

    // 6. التطبيق العملي (Practical Application): +13, +14, +15, +16 (4 pages)
    for (let s = 0; s < 4; s += 1) {
      const ex = ch.exercises[s % ch.exercises.length];
      push({
        kind: 'chapter-exercise',
        chapterId: ch.id,
        chapterNumber: ch.number,
        sectionOrder: 6,
        sectionLabel: sec6.title,
        runningTitle: chLabel,
        title:
          s < 3
            ? { ar: `تمرين عملي ${s + 1}: ${ex.title.ar}`, en: `Practical Exercise ${s + 1}: ${ex.title.en}` }
            : { ar: 'ورقة التطبيق والمتابعة الأسبوعية للفصل', en: 'Weekly Integration Practice Sheet' },
        sliceIndex: s,
        noteKey: s < 3 ? ex.id : `${ch.id}_weekly`,
      });
    }

    // 7. الإثراء الإرشادي (Guidance Enrichment): +17, +18, +19, +20 (4 pages)
    for (let s = 0; s < 2; s += 1) {
      push({
        kind: 'chapter-guidance',
        chapterId: ch.id,
        chapterNumber: ch.number,
        sectionOrder: 7,
        sectionLabel: sec7.title,
        runningTitle: chLabel,
        title: {
          ar:
            s === 0
              ? 'الإثراء الإرشادي: نصائح وبطاقات وحوارات'
              : 'الإثراء الإرشادي: قصة وعبرة ورسالة تحفيز والمراجع',
          en:
            s === 0
              ? 'Guidance Enrichment: Advice, Cards & Dialogues'
              : 'Guidance Enrichment: Story, Encouragement & References',
        },
        sliceIndex: s,
      });
    }
    push({
      kind: 'chapter-quotes',
      chapterId: ch.id,
      chapterNumber: ch.number,
      sectionOrder: 7,
      sectionLabel: sec7.title,
      runningTitle: chLabel,
      title: {
        ar: 'الإثراء الإرشادي: أقوال وخواطر تثقيفية محفّزة',
        en: 'Guidance Enrichment: Quotes & Motivational Reflections',
      },
    });
    push({
      kind: 'chapter-journal',
      chapterId: ch.id,
      chapterNumber: ch.number,
      sectionOrder: 7,
      sectionLabel: sec7.title,
      runningTitle: chLabel,
      title: {
        ar: 'صفحة تأمل وكتابة حرة لختام الفصل',
        en: 'Guided Reflection & Free Journal Page',
      },
      noteKey: `${ch.id}_journal`,
    });
  }

  // --- BACK MATTER (10 pages: pp. 191–200) ---
  for (let s = 0; s < 2; s += 1) {
    push({
      kind: 'synthesis',
      runningTitle: { ar: 'الخلاصة التكاملية', en: 'Integrated Synthesis' },
      title: {
        ar: s === 0 ? 'كيف تترابط خيوط شخصيتك عبر الفصول التسعة؟' : 'أنماط الحماية المتكرّرة ومفاتيح التحوّل',
        en: s === 0 ? 'Weaving All Nine Chapters Together' : 'Recurring Protective Patterns & Keys to Change',
      },
      sliceIndex: s,
    });
  }
  for (let s = 0; s < 3; s += 1) {
    const monthLabel = s + 1;
    push({
      kind: 'roadmap',
      runningTitle: { ar: 'خطة 90 يوماً', en: '90-Day Roadmap' },
      title: {
        ar: `خطة النمو الشخصي — الشهر ${monthLabel}`,
        en: `90-Day Personal Growth Plan — Month ${monthLabel}`,
      },
      sliceIndex: s,
      noteKey: `roadmap_m${monthLabel}`,
    });
  }
  for (let s = 0; s < 2; s += 1) {
    push({
      kind: 'bibliography',
      runningTitle: { ar: 'المراجع العلمية', en: 'Bibliography' },
      title: {
        ar: s === 0 ? 'المراجع العلمية — الجزء الأول' : 'المراجع العلمية — الجزء الثاني',
        en: s === 0 ? 'Scholarly References — Part I' : 'Scholarly References — Part II',
      },
      sliceIndex: s,
    });
  }
  push({
    kind: 'support-resources',
    runningTitle: { ar: 'الدعم المختص', en: 'Professional Support' },
    title: { ar: 'متى وكيف تستعين بمختص نفسي مرخّص؟', en: 'When & How to Seek Licensed Support' },
  });
  push({
    kind: 'closing-letter',
    runningTitle: { ar: 'رسالة إلى المستقبل', en: 'Letter Ahead' },
    title: { ar: 'رسالة إلى نفسي بعد ستة أشهر', en: 'A Letter to Myself Six Months From Now' },
    noteKey: 'closing_letter',
  });
  push({
    kind: 'closing-letter',
    runningTitle: { ar: 'خاتمة الكتاب', en: 'Colophon' },
    title: { ar: 'خاتمة رحلة اكتشف ذاتك', en: 'Closing Note & Colophon' },
    sliceIndex: 1,
  });

  return pages;
}
