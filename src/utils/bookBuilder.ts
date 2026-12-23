import type { BookPage, ChapterDefinition } from '../types/platform';

/**
 * Generates an exact 200-page personalized monograph blueprint:
 * - Front Matter: 10 pages (pp. 1–10)
 * - 9 Chapters × 20 pages each = 180 pages (pp. 11–190)
 * - Back Matter: 10 pages (pp. 191–200)
 * Total = 200 exact pages.
 */
export function build200PageBook(chapters: ChapterDefinition[]): BookPage[] {
  const pages: BookPage[] = [];
  let p = 1;

  const push = (page: Omit<BookPage, 'pageNumber'>) => {
    pages.push({ pageNumber: p, ...page });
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
    runningTitle: { ar: 'ملاحظة علمية وخصوصية', en: 'Scientific & Privacy Notice' },
    title: { ar: 'إخلاء المسؤولية العلمية وحدود الأداة', en: 'Methodological Scope & Care Disclaimer' },
  });
  push({
    kind: 'dedication',
    runningTitle: { ar: 'الإهداء والعبارة الخاصة', en: 'Dedication & Epigraph' },
    title: { ar: 'الإهداء', en: 'Dedication' },
  });
  push({
    kind: 'guide',
    runningTitle: { ar: 'دليل القراءة', en: 'How to Read This Book' },
    title: { ar: 'كيف تقرأ هذا الكتاب وتستفيد منه', en: 'How to Read & Work With This Monograph' },
  });
  push({
    kind: 'toc',
    runningTitle: { ar: 'فهرس الكتاب', en: 'Table of Contents' },
    title: { ar: 'فهرس المحتويات — الجزء الأول (المجالات الأساسية)', en: 'Table of Contents — Part I (Core Domains)' },
    sliceIndex: 0,
  });
  push({
    kind: 'toc',
    runningTitle: { ar: 'فهرس الكتاب', en: 'Table of Contents' },
    title: { ar: 'فهرس المحتويات — الجزء الثاني (مسار التطور والخاتمة)', en: 'Table of Contents — Part II (Development & Closing)' },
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
    const chLabel = {
      ar: `الفصل ${ch.number}: ${ch.title.ar}`,
      en: `Chapter ${ch.number}: ${ch.title.en}`,
    };

    // +1: Chapter Divider
    push({
      kind: 'chapter-divider',
      chapterId: ch.id,
      chapterNumber: ch.number,
      runningTitle: chLabel,
      title: ch.title,
      subtitle: ch.subtitle,
    });
    // +2, +3: Framework & Research Basis (2 pages)
    for (let s = 0; s < 2; s += 1) {
      push({
        kind: 'chapter-framework',
        chapterId: ch.id,
        chapterNumber: ch.number,
        runningTitle: chLabel,
        title: {
          ar: s === 0 ? 'الإطار العلمي والمرجعي للفصل' : 'أبعاد القياس ودلالتها الإنسانية',
          en: s === 0 ? 'Psychological Framework & Basis' : 'Measured Dimensions & Meaning',
        },
        sliceIndex: s,
      });
    }
    // +4, +5, +6: Test Items & User's Recorded Responses (3 pages)
    for (let s = 0; s < 3; s += 1) {
      push({
        kind: 'chapter-questions',
        chapterId: ch.id,
        chapterNumber: ch.number,
        runningTitle: chLabel,
        title: {
          ar: `بنود الاختبار الاستكشافي وإجاباتك (${s + 1}/3)`,
          en: `Exploratory Assessment & Your Responses (${s + 1}/3)`,
        },
        sliceIndex: s,
      });
    }
    // +7, +8, +9: Personalized Score Breakdown & Interpretation (3 pages)
    for (let s = 0; s < 3; s += 1) {
      push({
        kind: 'chapter-analysis',
        chapterId: ch.id,
        chapterNumber: ch.number,
        runningTitle: chLabel,
        title: {
          ar:
            s === 0
              ? 'ملخص النتائج والمخطط البياني'
              : s === 1
                ? 'قراءة تفصيلية في أبعاد الفصل'
                : 'التوازن الداخلي ومجالات الرعاية',
          en:
            s === 0
              ? 'Score Summary & Visual Profile'
              : s === 1
                ? 'Detailed Subscale Interpretation'
                : 'Balance, Strengths & Gentle Focus',
        },
        sliceIndex: s,
      });
    }
    // +10, +11, +12: Impact on Self, Family, and Social Life (3 pages)
    for (let s = 0; s < 3; s += 1) {
      push({
        kind: 'chapter-impact',
        chapterId: ch.id,
        chapterNumber: ch.number,
        runningTitle: chLabel,
        title: {
          ar:
            s === 0
              ? 'الأثر العميق على الذات والحوار الداخلي'
              : s === 1
                ? 'الأثر في الأسرة والأدوار القريبة'
                : 'الأثر في العلاقات والمجتمع',
          en:
            s === 0
              ? 'Impact on Self & Inner Dialogue'
              : s === 1
                ? 'Impact in Family Dynamics'
                : 'Impact in Social & Community Life',
        },
        sliceIndex: s,
      });
    }
    // +13, +14, +15, +16: Practical Exercises & Worksheets (4 pages)
    for (let s = 0; s < 4; s += 1) {
      const ex = ch.exercises[s % ch.exercises.length];
      push({
        kind: 'chapter-exercise',
        chapterId: ch.id,
        chapterNumber: ch.number,
        runningTitle: chLabel,
        title:
          s < 3
            ? { ar: `تمرين عملي ${s + 1}: ${ex.title.ar}`, en: `Exercise ${s + 1}: ${ex.title.en}` }
            : { ar: 'ورقة تطبيق ومتابعة أسبوعية للفصل', en: 'Weekly Integration Practice Sheet' },
        sliceIndex: s,
        noteKey: s < 3 ? ex.id : `${ch.id}_weekly`,
      });
    }
    // +17, +18: Guidance, Tips & Support (2 pages)
    for (let s = 0; s < 2; s += 1) {
      push({
        kind: 'chapter-guidance',
        chapterId: ch.id,
        chapterNumber: ch.number,
        runningTitle: chLabel,
        title: {
          ar: s === 0 ? 'إرشادات ونصائح تطبيقية' : 'رسالة دعم نفسي ومرجعيات الفصل',
          en: s === 0 ? 'Practical Guidance & Wisdom' : 'Supportive Note & Citations',
        },
        sliceIndex: s,
      });
    }
    // +19: Curated Quotes & Contemplations
    push({
      kind: 'chapter-quotes',
      chapterId: ch.id,
      chapterNumber: ch.number,
      runningTitle: chLabel,
      title: { ar: 'أقوال وخواطر مختارة للفصل', en: 'Curated Quotes & Contemplations' },
    });
    // +20: Guided Journal Page
    push({
      kind: 'chapter-journal',
      chapterId: ch.id,
      chapterNumber: ch.number,
      runningTitle: chLabel,
      title: { ar: 'صفحة تأمل وكتابة حرة', en: 'Guided Reflection & Journal Page' },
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
