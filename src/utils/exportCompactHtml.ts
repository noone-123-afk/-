import { getChapterDepth } from '../data/chapterDepth.ts';
import {
  type BullyingAudience,
  CHILD_CHAPTER_MODULES,
  computeStandaloneBullyingScore,
  STANDALONE_BULLYING_PACKS,
} from '../data/childChapterRegistry.ts';
import {
  CHILD_GUARDIAN_NOTE,
  CHILD_SEVEN_DAY_ROWS,
} from '../data/childEdition.ts';
import { EXTENDED_AXES_META } from '../data/extendedBattery.ts';
import type {
  ChapterDefinition,
  Language,
  LikertValue,
  UserDemographics,
} from '../types/platform.ts';
import { renderChildIllustrationSvgString } from './childIllustrations.ts';
import {
  getStandaloneBullyingLetters,
  getStandaloneBullyingSafetyCard,
} from '../data/standaloneBullying.ts';
import {
  computeTeenChapterScore,
  localizeTeenModule,
  TEEN_CHAPTER_MODULES,
} from '../data/teenChapterRegistry.ts';
import {
  computeTeenBodyExerciseScore,
  getTeenBodyBookCopy,
  TEEN_BODY_PRACTICAL_EXERCISES,
} from '../data/teenBodyExercise.ts';
import { getTeenGuideOverview } from '../data/teenEdition.ts';
import { renderTeenIllustrationSvg } from './teenIllustrations.ts';
import {
  computeYouthAdultSupplement,
  isYouthOrAdultCohort,
  YOUTH_ADULT_EXERCISES,
} from '../data/youthAdultEdition.ts';
import {
  buildYouth7SectionChapter,
  computeYouthBookReport,
  getPsychometricSpecForChapter,
  isYouthCohort,
  selectYouthWisdomHighlights,
  YOUTH_CHAPTER_MODULES,
  YOUTH_CHAPTER_WISDOM,
  YOUTH_CLOSING_APPENDICES_MAP,
  YOUTH_EXTENDED_BATTERY_MAP,
} from '../data/youthChapterRegistry.ts';
import {
  ADULT_90_DAY_IMPLEMENTATION_INTENTIONS,
  ADULT_CHAPTER_ENRICHMENTS,
  ADULT_CLOSING_APPENDICES_MAP,
  ADULT_EXTENDED_BATTERY_MAP,
  ADULT_STANDALONE_BULLYING_MODULE,
  buildAdult7SectionChapter,
  computeAdultOlderBookReport,
  getCohortChapterModules,
  isAdultOrOlderCohort,
} from '../data/adultOlderRegistry.ts';
import { renderYouthAdultIllustrationSvg } from './youthAdultIllustrations.ts';
import { computeExtendedScoring } from './extendedScoring.ts';
import type {
  SixChapterNumber,
  SixChapterPack,
} from './sixChapterBlueprint.ts';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export const SEVEN_DAY_TABLE_ROWS = [
  {
    day: { ar: 'اليوم 1', en: 'Day 1' },
    focus: { ar: 'الرصد', en: 'Observe' },
    action: {
      ar: 'تسجيل موقف واحد أثار توتراً غير متناسب مع حجمه.',
      en: 'Log one moment that sparked tension out of proportion to its size.',
    },
  },
  {
    day: { ar: 'اليوم 2', en: 'Day 2' },
    focus: { ar: 'التسمية', en: 'Label' },
    action: {
      ar: 'تسمية الشعور الجسدي أو الانفعالي قبل تفسير نوايا الآخرين.',
      en: 'Name the body sensation or feeling before interpreting others’ intent.',
    },
  },
  {
    day: { ar: 'اليوم 3', en: 'Day 3' },
    focus: { ar: 'التوقّف', en: 'Pause' },
    action: {
      ar: 'تطبيق قاعدة الدقائق العشر قبل الرد في لحظة الضغط.',
      en: 'Apply the ten-minute rule before replying in a tense moment.',
    },
  },
  {
    day: { ar: 'اليوم 4', en: 'Day 4' },
    focus: { ar: 'الحدود', en: 'Boundaries' },
    action: {
      ar: 'قول «لا» واضحة ومختصرة لموقف واحد دون تبرير طويل.',
      en: 'Say one clear, brief “no” without long justification.',
    },
  },
  {
    day: { ar: 'اليوم 5', en: 'Day 5' },
    focus: { ar: 'المراجعة', en: 'Review' },
    action: {
      ar: 'ملاحظة أي قناع دفاعي (كمال، سخرية، صمت) ظهر اليوم.',
      en: 'Notice which defensive mask (perfectionism, irony, silence) appeared.',
    },
  },
  {
    day: { ar: 'اليوم 6', en: 'Day 6' },
    focus: { ar: 'الاحتياج', en: 'Need' },
    action: {
      ar: 'طلب دعم بسيط ومحدد من شخص موثوق.',
      en: 'Ask one trusted person for a small, specific piece of support.',
    },
  },
  {
    day: { ar: 'اليوم 7', en: 'Day 7' },
    focus: { ar: 'التقييم', en: 'Evaluate' },
    action: {
      ar: 'مقارنة ردود فعلك في نهاية الأسبوع ببدايته وتدوين الفرق.',
      en: 'Compare your reactions at week’s end with day one and note shifts.',
    },
  },
] as const;

const AR_CHAPTER_ORDINALS: Record<SixChapterNumber, string> = {
  1: 'الفصل الأول',
  2: 'الفصل الثاني',
  3: 'الفصل الثالث',
  4: 'الفصل الرابع',
  5: 'الفصل الخامس',
  6: 'الفصل السادس',
};

const SEMANTIC_LEGACY_ID: Record<SixChapterNumber, string> = {
  1: 'personality',
  2: 'childhood',
  3: 'trauma-reflection',
  4: 'attachment',
  5: 'coping',
  6: 'adulthood',
};

/**
 * Generates a fully standalone, 100% offline-safe, bilingual (AR RTL / EN LTR)
 * print-ready HTML document matching the bespoke editorial template
 * (petroleum teal #1f3a3d, matte gold #b88b4a, ivory #f7f5f0), with zero external
 * network URLs/font imports and every dynamic field strictly HTML-escaped.
 */
export function buildCompactPrintHtml(params: {
  fullName: string;
  customPhrase?: string;
  issueDate: string;
  chapters: ChapterDefinition[];
  pack: SixChapterPack;
  lang?: Language;
  demographics?: UserDemographics;
  answers?: Record<string, LikertValue>;
}): string {
  const {
    fullName,
    customPhrase,
    issueDate,
    chapters,
    pack,
    lang = 'ar',
    demographics,
    answers = {},
  } = params;

  const isEn = lang === 'en';
  const dir = isEn ? 'ltr' : 'rtl';
  const alignStart = isEn ? 'left' : 'right';
  const alignEnd = isEn ? 'right' : 'left';
  const isChild = demographics?.ageCohort === 'child';
  const isAdolescent = demographics?.ageCohort === 'adolescent';
  const isYouthOrAdult = isYouthOrAdultCohort(demographics?.ageCohort);
  const isYouth = isYouthCohort(demographics?.ageCohort);
  const isAdultOrOlder = isAdultOrOlderCohort(demographics?.ageCohort);
  const bullyingAudience: BullyingAudience | null =
    demographics?.ageCohort === 'child' || demographics?.ageCohort === 'adolescent'
      ? demographics.ageCohort
      : null;
  const teenGuide = isAdolescent ? getTeenGuideOverview(lang, demographics?.sex) : null;

  const defaultName = isEn ? 'Honored Reader' : 'القارئ الكريم';
  const rawUserName = fullName.trim() || defaultName;
  const userName = escapeHtml(rawUserName);
  const trimmedPhrase = (customPhrase ?? '').trim();
  const safePhrase = trimmedPhrase ? escapeHtml(trimmedPhrase) : '';
  const safeDate = escapeHtml(issueDate);
  const safeBookId = escapeHtml(pack.final_ledger.book_id);
  const [top1, top2] = pack.top_two_axes;
  const topAxis1Label = escapeHtml(`${top1} — ${EXTENDED_AXES_META[top1].label[lang]}`);
  const topAxis2Label = escapeHtml(`${top2} — ${EXTENDED_AXES_META[top2].label[lang]}`);

  const brandName = isEn ? 'Discover Yourself' : 'اكتشف ذاتك';
  const bookTitle = isChild
    ? isEn
      ? 'My Friendly Adventure Book'
      : 'كتاب مغامرتي اللطيفة'
    : isAdolescent && teenGuide
      ? teenGuide.title
      : isEn
        ? 'Map of Self & Origins'
        : 'خريطة الذات والنشأة';
  const coverBadge = isChild
    ? isEn
      ? 'CHILDREN EDITION (AGES 8–12) • SELF-EXPLORATION'
      : 'نسخة الأطفال اللطيفة (8–12 سنة) • استكشاف ذاتي'
    : isAdolescent && teenGuide
      ? `${teenGuide.badge} • 13–17`
      : isEn
        ? 'PERSONALIZED ANALYTICAL EDITION • SELF-EXPLORATION'
        : 'نسخة تحليلية مخصّصة • إطار استكشاف ذاتي';
  const coverSubtitle = isChild
    ? isEn
      ? 'A warm storybook filled with tales, drawings, and gentle mini-missions made just for you.'
      : 'كتاب قصص دافئ مليء بالحكايات والرسوم والمهام الصغيرة الممتعة المصمّمة لك خصيصاً.'
    : isAdolescent && teenGuide
      ? teenGuide.intro
      : isEn
        ? 'A structured reading of reaction roots, attachment patterns, and defensive habits drawn from your responses.'
        : 'قراءة منظّمة في جذور ردود الفعل، أنماط التعلّق، والمخططات الدفاعية المستخلصة من إجاباتك.';

  const watermarkSvg = `<svg class="page-watermark" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 88C34 78 48 82 60 90C72 82 86 78 104 88V38C86 30 72 34 60 42C48 34 34 30 16 38V88Z" stroke="#1f3a3d" stroke-width="3"/>
      <circle cx="60" cy="48" r="24" stroke="#c8643c" stroke-width="3"/>
      <polygon points="60,20 66,48 60,76 54,48" fill="#1f3a3d"/>
      <polygon points="32,48 60,42 88,48 60,54" fill="#c8643c"/>
      <text x="60" y="109" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#1f3a3d">${escapeHtml(brandName)}</text>
    </svg>`;

  const ch0Alert = pack.chapter0_validity?.readingAlert;
  const readingAlertHtml = ch0Alert?.triggered
    ? `<div class="reading-alert-box">
      <strong class="reading-alert-title">${escapeHtml(ch0Alert.title[lang])}</strong>
      <p>${escapeHtml(ch0Alert.message[lang])}</p>
      <p class="reading-alert-tip">${escapeHtml(ch0Alert.suggestion[lang])}</p>
    </div>`
    : '';

  const tocTitle = isChild
    ? isEn
      ? 'Child Edition Chapters & Supplements'
      : 'فهرس فصول نسخة الأطفال والملحقات'
    : isEn
      ? 'Table of Contents'
      : 'فهرس الفصول';

  const teenBodyTocLine = isAdolescent
    ? `\n      <li class="toc-item toc-supp"><span><strong>${escapeHtml(isEn ? 'Teen Chapters Map:' : 'خريطة فصول المراهقين:')}</strong> ${escapeHtml(isEn ? `Chapters 0–14 (${TEEN_CHAPTER_MODULES.length} Adapted Modules)` : `الفصول 0–14 (${TEEN_CHAPTER_MODULES.length} وحدة مكيّفة)`)}</span><span class="toc-page">T0</span></li>\n      <li class="toc-item toc-supp"><span><strong>${escapeHtml(isEn ? 'Teen Focus Axis:' : 'محور المراهقين المتخصّص:')}</strong> ${escapeHtml(getTeenBodyBookCopy(demographics?.sex).title[lang])}</span><span class="toc-page">T1</span></li>`
    : '';
  const bullyingTocLine = bullyingAudience
    ? `\n      <li class="toc-item toc-supp"><span><strong>${escapeHtml(isEn ? 'Optional Supplement:' : 'ملحق اختياري مستقل:')}</strong> ${escapeHtml(STANDALONE_BULLYING_PACKS[bullyingAudience].book.title[lang])}</span><span class="toc-page">${isChild ? 'S1' : '10'}</span></li>`
    : '';
  const youthAdultTocLine = isYouthOrAdult
    ? `\n      <li class="toc-item toc-supp"><span><strong>${escapeHtml(isEn ? 'Young Adult & Adult Supplement:' : 'ملحق الشباب والراشدين التكميلي:')}</strong> ${escapeHtml(isEn ? 'Career, Boundaries, Decisions & Resilience' : 'المسار الأول، الحدود، القرارات، والمرونة')}</span><span class="toc-page">Y1</span></li>`
    : '';
  const youthEditionTocLine = isYouth
    ? `\n      <li class="toc-item toc-supp"><span><strong>${escapeHtml(isEn ? 'Dedicated Youth Edition:' : 'نسخة الشباب المستقلة:')}</strong> ${escapeHtml(isEn ? `Chapters 0–9 (${YOUTH_CHAPTER_MODULES.length} Modules · 60 Items · 0–4 Scale)` : `الفصول 0–9 (${YOUTH_CHAPTER_MODULES.length} فصول · 60 بنداً · مقياس 0–4)`)}</span><span class="toc-page">Y0</span></li>`
    : '';
  const adultOlderTocLine =
    isAdultOrOlder && demographics && isAdultOrOlderCohort(demographics.ageCohort)
      ? (() => {
          const isOlder = demographics.ageCohort === 'older_adult';
          const mods = getCohortChapterModules(demographics.ageCohort);
          const label = isOlder
            ? isEn
              ? 'Dedicated Older Adult Edition (60+):'
              : 'نسخة كبار السن المستقلة (60+):'
            : isEn
              ? 'Dedicated Adult Edition (26–59):'
              : 'نسخة الراشدين المستقلة (26–59):';
          const detail = isEn
            ? `Chapters 0–9 (${mods.length} Modules · 60 Items · 95% CI & DOIs)`
            : `الفصول 0–9 (${mods.length} فصول · 60 بنداً · فترة ثقة 95% ومراجع)`;
          return `\n      <li class="toc-item toc-supp"><span><strong>${escapeHtml(label)}</strong> ${escapeHtml(detail)}</span><span class="toc-page">${isOlder ? 'OA0' : 'A0'}</span></li>`;
        })()
      : '';

  const tocItems = isChild
    ? [
        `      <li class="toc-item"><span><strong>${escapeHtml(isEn ? 'Chapter 0:' : 'الفصل 0:')}</strong> ${escapeHtml(isEn ? 'Validity & Reading Care Check' : 'مقياس الصدق والاتساق وتنبيه القراءة')}</span><span class="toc-page">2</span></li>`,
        ...CHILD_CHAPTER_MODULES.map((mod, idx) => {
          const ord = isEn ? `Chapter ${mod.number}` : `الفصل ${mod.number}`;
          return `      <li class="toc-item"><span><strong>${escapeHtml(ord)}:</strong> ${escapeHtml(mod.book.title[lang])}</span><span class="toc-page">${idx + 3}</span></li>`;
        }),
        `      <li class="toc-item"><span><strong>${escapeHtml(isEn ? 'Chapter 4 (Bridge):' : 'الفصل 4 (جسر الأمان):')}</strong> ${escapeHtml(isEn ? 'Gentle Safety Moments (Reserved in Full Edition)' : 'لحظات الأمان اللطيفة (محفوظ في النسخة الكاملة)')}</span><span class="toc-page">—</span></li>`,
      ].join('\n')
    : ([1, 2, 3, 4, 5, 6] as SixChapterNumber[])
        .map((num) => {
          const ch = pack.chapters[num];
          const ord = isEn ? `Chapter ${num}` : AR_CHAPTER_ORDINALS[num];
          return `      <li class="toc-item"><span><strong>${escapeHtml(ord)}:</strong> ${escapeHtml(ch.title[lang])}</span><span class="toc-page">${num + 2}</span></li>`;
        })
        .join('\n');

  const chaptersHtml = isChild
    ? CHILD_CHAPTER_MODULES.map((mod) => {
        const sc = mod.computeScore(answers);
        const ord = isEn ? `Chapter ${mod.number}` : `الفصل ${mod.number}`;
        const heroSvg = renderChildIllustrationSvgString(
          mod.book.heroIllustration,
          lang,
          { width: 250, height: 144, className: 'child-svg' },
        );
        const exSvg = renderChildIllustrationSvgString(
          mod.book.exerciseIllustration,
          lang,
          { width: 190, height: 110, className: 'child-svg' },
        );
        const subscaleBarsHtml = sc.subscaleOrder
          .map((sid) => {
            const sub = sc.subscales[sid];
            const pct = sub.score100 ?? 0;
            const fillColor = pct >= 67 ? '#1b6b52' : pct >= 34 ? '#c9a35f' : '#c8643c';
            return `<div class="axis-row"><div class="axis-meta"><span>${escapeHtml(sub.label[lang])}</span><span class="bidi-num" dir="ltr">${sub.score100 !== null ? `${sub.score100}%` : '—'}</span></div><div class="axis-track"><div class="axis-fill" style="width:${pct}%;background:${fillColor}"></div></div><p class="sub-note">${escapeHtml(sub.summary[lang])}</p></div>`;
          })
          .join('');

        const itemReviewsHtml = sc.itemReviews
          .map(
            (r, i) =>
              `<div class="child-item-row"><div class="child-item-head"><span><strong>${i + 1}.</strong> ${escapeHtml(r.text[lang])}</span><span class="child-item-tag">${escapeHtml(r.situationTag[lang])}</span></div><p class="child-item-comment">${escapeHtml(r.comment[lang])}</p></div>`,
          )
          .join('');

        const dialogueHtml = mod.book.gentleDialogue
          .map(
            (d) =>
              `<p><strong>${escapeHtml(d.speaker[lang])}:</strong> ${escapeHtml(d.line[lang])}</p>`,
          )
          .join('');

        const exercisesHtml = mod.book.exercises
          .map(
            (ex) =>
              `<div class="child-ex-card"><strong>${escapeHtml(ex.title[lang])} (${escapeHtml(ex.duration[lang])})</strong><p>${escapeHtml(ex.goal[lang])}</p><ol class="child-steps">${ex.steps.map((st) => `<li>${escapeHtml(st[lang])}</li>`).join('')}</ol><p class="write-prompt">${escapeHtml(ex.writePrompt[lang])}</p><div class="write-line"></div><div class="write-line"></div></div>`,
          )
          .join('');

        const tipsHtml = mod.book.tips
          .map((tip) => `<li>${escapeHtml(tip[lang])}</li>`)
          .join('');

        const miniHtml = mod.book.miniDialogues
          .map((m) => {
            const insteadPart = m.insteadOf[lang].trim()
              ? `<span class="mini-old">${escapeHtml(isEn ? 'Instead of:' : 'بدلاً من:')} «${escapeHtml(m.insteadOf[lang])}»</span> → `
              : '';
            return `<div class="mini-row"><strong>${escapeHtml(m.situation[lang])}:</strong> ${insteadPart}<span class="mini-new">${escapeHtml(isEn ? 'Try:' : 'جرّب:')} «${escapeHtml(m.trySaying[lang])}»</span></div>`;
          })
          .join('');

        const thoughtsHtml = mod.book.motivationalThoughts
          .map((th) => `<li>${escapeHtml(th[lang])}</li>`)
          .join('');

        return `  <section class="page-break child-chapter-section">
    ${watermarkSvg}
    <div class="chapter-header">
      <span class="chapter-num">${escapeHtml(ord)} • ${escapeHtml(mod.book.badge[lang])}</span>
      <h2 class="chapter-title">${escapeHtml(mod.book.title[lang])}</h2>
      <p class="chapter-subtitle">${escapeHtml(mod.book.subtitle[lang])}</p>
    </div>

    <div class="child-illustration-box">${heroSvg}</div>

    <div class="slot-origin child-card">
      <span class="slot-label">${escapeHtml(isEn ? 'Warm Opening & Thought' : 'افتتاحية دافئة وخاطرة')}</span>
      <p><strong>«${escapeHtml(mod.book.openingThought[lang])}»</strong></p>
      <p>${escapeHtml(mod.book.openingLetter(rawUserName)[lang])}</p>
    </div>

    <div class="slot-evidence child-card">
      <span class="slot-label">${escapeHtml(sc.evaluationHeadline[lang])} <span class="bidi-num" dir="ltr">${sc.overallScore100 !== null ? `(${sc.overallScore100}%)` : ''}</span></span>
      <p>${escapeHtml(sc.evaluationBody[lang])}</p>
      <div class="axis-grid">${subscaleBarsHtml}</div>
    </div>

    <div class="child-items-box child-card">
      <span class="slot-label">${escapeHtml(isEn ? 'Item-by-Item Friendly Feedback' : 'تعليقات لطيفة لكل موقف')}</span>
      ${itemReviewsHtml}
    </div>

    <div class="slot-dialogue child-card">
      <span class="slot-label">${escapeHtml(mod.book.dialogueTitle[lang])}</span>
      <p>${escapeHtml(mod.book.guidanceTalk[lang])}</p>
      ${dialogueHtml}
    </div>

    <div class="slot-action child-card">
      <span class="slot-label">${escapeHtml(isEn ? 'Two Gentle Practice Activities' : 'نشاطان تطبيقيان لطيفان')}</span>
      <div class="child-illustration-box compact">${exSvg}</div>
      ${exercisesHtml}
    </div>

    <div class="slot-story child-card">
      <span class="slot-label">${escapeHtml(isEn ? 'Story:' : 'حكاية:')} ${escapeHtml(mod.book.story.title[lang])}</span>
      <p>${escapeHtml(mod.book.story.body[lang])}</p>
      <p class="story-lesson">${escapeHtml(mod.book.story.moral[lang])}</p>
    </div>

    <div class="slot-encourage child-card">
      <span class="slot-label">${escapeHtml(mod.book.tipsTitle[lang])}</span>
      <ul class="child-steps">${tipsHtml}</ul>
      <div class="mini-wrap">${miniHtml}</div>
      <p class="letter-note">${escapeHtml(mod.book.companionLetter(rawUserName)[lang])}</p>
      <ul class="thoughts-list">${thoughtsHtml}</ul>
    </div>
  </section>`;
      }).join('\n\n')
    : ([1, 2, 3, 4, 5, 6] as SixChapterNumber[])
    .map((num) => {
      const ch = pack.chapters[num];
      const ord = isEn ? `Chapter ${num}` : AR_CHAPTER_ORDINALS[num];

      const existingSummary = escapeHtml(
        chapters.find((c) => c.id === SEMANTIC_LEGACY_ID[num])?.summary[lang] ?? '',
      );
      const axisTableHtml = ch.evidence_callout.axisTable
        ? `<div class="axis-grid">${ch.evidence_callout.axisTable
            .map(
              (row) =>
                `<div class="axis-row"><div class="axis-meta"><span>${escapeHtml(row.axis)} — ${escapeHtml(row.label[lang])}</span><span class="bidi-num" dir="ltr">${row.mean !== null ? `${row.mean.toFixed(2)}/5` : '—'}</span></div><div class="axis-track"><div class="axis-fill" style="width:${row.percent}%"></div></div></div>`,
            )
            .join('')}</div>`
        : '';

      const evidenceBodyHtml = ch.evidence_callout.contradictionLines
        ? ch.evidence_callout.contradictionLines
            .map((line, idx) => `<p>${idx + 1}. ${escapeHtml(line[lang])}</p>`)
            .join('')
        : `<p>${escapeHtml(ch.evidence_callout.text[lang])}</p>`;

      const actionBodyHtml = ch.action_7d.weeks
        ? `<div class="weeks-grid">${ch.action_7d.weeks
            .map(
              (w) =>
                `<div class="week-card"><strong>${escapeHtml(w.title[lang])}</strong><p>${escapeHtml(w.action[lang])}</p></div>`,
            )
            .join('')}</div>`
        : `<p>${escapeHtml(ch.action_7d.instruction[lang])}</p>`;

      const safetyTitle = isEn
        ? 'Safety Gate Active — Licensed Care Referral'
        : 'بوابة الأمان مفعّلة — إحالة لطيفة لمختص مرخّص';

      const safetyBadge = ch.safety_gate_active
        ? `<div class="slot-safety"><span class="slot-label">${escapeHtml(safetyTitle)}</span><p>${escapeHtml(ch.safety_referral?.[lang] ?? ch.origin_bridge.text[lang])}</p></div>`
        : `<div class="slot-origin"><span class="slot-label">${escapeHtml(ch.origin_bridge.label[lang])}</span><p>${escapeHtml(ch.origin_bridge.text[lang])}</p></div>`;

      const legacyId = SEMANTIC_LEGACY_ID[num];
      const depth = getChapterDepth(legacyId);
      const depthInnerHtml = depth
        ? `<div class="slot-dialogue"><span class="slot-label">${isEn ? 'Honest Inner Dialogue' : 'حديث نفسي صادق مع ذاتك'}</span>${depth.innerDialogue.balanced.map((p) => `<p>${escapeHtml(p[lang])}</p>`).join('')}</div>` +
          `<div class="slot-science"><span class="slot-label">${isEn ? 'Scientific Lens & Everyday Metaphor' : 'المرجع العلمي والتشبيه اليومي'}</span>${depth.scienceLens.map((p) => `<p>${escapeHtml(p[lang])}</p>`).join('')}<p><strong>${isEn ? 'Simple metaphor:' : 'تشبيه بسيط:'}</strong> ${escapeHtml(depth.everydayMetaphor[lang])}</p></div>` +
          `<div class="slot-story"><span class="slot-label">${escapeHtml(depth.realStory.title[lang])}</span><p>${escapeHtml(depth.realStory.context[lang])}</p><p><strong>${isEn ? 'Turning point:' : 'نقطة التحوّل:'}</strong> ${escapeHtml(depth.realStory.turningPoint[lang])}</p><p class="story-lesson">${escapeHtml(depth.realStory.lesson[lang])}</p></div>` +
          `<div class="slot-map"><span class="slot-label">${isEn ? '4-Step Self-Connection Map' : 'خريطة التواصل مع الذات (4 خطوات)'}</span><div class="map-grid">` +
          `<div class="map-cell"><strong>${isEn ? '1. Notice:' : '1. لاحِظ:'}</strong> ${escapeHtml(depth.selfConnectionMap.notice[lang])}</div>` +
          `<div class="map-cell"><strong>${isEn ? '2. Accept:' : '2. تقبَّل:'}</strong> ${escapeHtml(depth.selfConnectionMap.accept[lang])}</div>` +
          `<div class="map-cell"><strong>${isEn ? '3. Understand:' : '3. افهَم الجذر:'}</strong> ${escapeHtml(depth.selfConnectionMap.understand[lang])}</div>` +
          `<div class="map-cell"><strong>${isEn ? '4. Grow Gently:' : '4. خطوة لطيفة:'}</strong> ${escapeHtml(depth.selfConnectionMap.grow[lang])}</div>` +
          `</div></div>` +
          `<div class="slot-cautions"><span class="slot-label">${isEn ? 'Important Notes & Gentle Reminders' : 'ملاحظات وتنبيهات مهمّة'}</span><ul>${depth.cautionsAndAlerts.map((a) => `<li>${escapeHtml(a[lang])}</li>`).join('')}</ul></div>` +
          `<div class="slot-encourage"><span class="slot-label">${isEn ? 'Note of Support & Encouragement' : 'رسالة دعم وتحفيز نفسي'}</span><p>${escapeHtml(depth.encouragementLetter[lang])}</p></div>`
        : '';

      return `  <section class="page-break">
    ${watermarkSvg}
    <div class="chapter-header">
      <span class="chapter-num">${escapeHtml(ord)} • ${escapeHtml(ch.feeds.join(' + '))}</span>
      <h2 class="chapter-title">${escapeHtml(ch.title[lang])}</h2>
    </div>

    ${existingSummary ? `<div class="existing-chapter-text"><p>${existingSummary}</p></div>` : ''}

    ${safetyBadge}

    <div class="slot-evidence">
      <span class="slot-label">${escapeHtml(ch.evidence_callout.label[lang])}</span>
      ${axisTableHtml}
      ${evidenceBodyHtml}
    </div>

    ${depthInnerHtml}

    <div class="slot-action">
      <span class="slot-label">${escapeHtml(ch.action_7d.title[lang])}</span>
      ${actionBodyHtml}
    </div>
  </section>`;
    })
    .join('\n\n');

  const activeRows = isChild ? CHILD_SEVEN_DAY_ROWS : SEVEN_DAY_TABLE_ROWS;
  const rowsHtml = activeRows
    .map(
      (r) =>
        `          <tr><td>${escapeHtml(r.day[lang])}</td><td>${escapeHtml(r.focus[lang])}</td><td>${escapeHtml(r.action[lang])}</td></tr>`,
    )
    .join('\n');

  const card7Title = isChild
    ? isEn
      ? 'My 7-Day Fun Adventure Card'
      : 'بطاقة مغامراتي لـ 7 أيام'
    : isEn
      ? '7-Day Card — Executive Summary'
      : 'بطاقة الـ 7 أيام — الخلاصة التنفيذية';

  const card7Intro = isChild
    ? isEn
      ? 'Complete one tiny fun step each day and celebrate every try with a smile!'
      : 'أنجز خطوة صغيرة ممتعة كل يوم واحتفل بكل محاولة بابتسامة جميلة!'
    : isEn
      ? `This card focuses on your top two axes: <strong>${topAxis1Label}</strong> and <strong>${topAxis2Label}</strong>.`
      : `تركّز هذه البطاقة على أعلى محورين ظهرا في نتائجك: <strong>${topAxis1Label}</strong> و<strong>${topAxis2Label}</strong>.`;

  const disclaimerTitle = isEn
    ? 'Educational Guidance & Scientific Disclaimer:'
    : 'إخلاء المسؤولية العلمية والحدود الإرشادية:';
  const disclaimerBody = isChild
    ? escapeHtml(CHILD_GUARDIAN_NOTE.body[lang])
    : isEn
      ? 'This book is a personalized educational and guidance resource for self-reflection—not a clinical or medical diagnosis or substitute for a licensed counselor or physician. We make no claim of providing licensed clinical measurement; reader responses stay local unless an order is explicitly submitted.'
      : 'يُعدّ هذا الكتاب مادةً إرشاديةً وتثقيفيةً مخصّصة للتأمل والاستكشاف الذاتي، وليس تشخيصاً إكلينيكياً أو طبياً ولا بديلاً عن المرشد النفسي أو الطبيب المختص. لا ندّعي تقديم قياس سريري مرخّص؛ وتُحفظ إجابات القارئ محلياً في جهازه ولا تُرسَل بيانات الطلب إلا عند اختياره الصريح لطلب تجهيز الكتاب وتسليمه.';
  const disclaimerFoot = isEn
    ? 'Methodological review aligned with educational-counseling frameworks — not an individual diagnostic certificate.'
    : 'مراجعة منهجية وإرشادية وفق أطر الإرشاد التربوي والتثقيف النفسي — لا تُعدّ شهادة تشخيص فردي.';

  const childBadgeSvg = isChild
    ? `<div class="child-illustration-box compact">${renderChildIllustrationSvgString('mission_badge', lang, { width: 170, height: 98, className: 'child-svg' })}</div>`
    : '';

  const teenBodySupplementHtml = isAdolescent
    ? (() => {
        const tbScore = computeTeenBodyExerciseScore(answers, demographics?.sex);
        const tbCopy = getTeenBodyBookCopy(demographics?.sex);
        const bodyBalanceSvg = renderTeenIllustrationSvg('teen_body_balance', lang, 'child-svg');
        const moveWeekSvg = renderTeenIllustrationSvg('teen_movement_week', lang, 'child-svg');
        const detoxSvg = renderTeenIllustrationSvg('teen_digital_detox', lang, 'child-svg');
        const tbBarsHtml = tbScore.subscaleOrder
          .map((sid) => {
            const sub = tbScore.subscales[sid];
            const pct = sub.score100 ?? 0;
            const fillColor = pct >= 67 ? '#1b6b52' : pct >= 34 ? '#c9a35f' : '#c8643c';
            return `<div class="axis-row"><div class="axis-meta"><span>${escapeHtml(sub.label[lang])}</span><span class="bidi-num" dir="ltr">${sub.score100 !== null ? `${sub.score100}%` : '—'}</span></div><div class="axis-track"><div class="axis-fill" style="width:${pct}%;background:${fillColor}"></div></div><p class="sub-note">${escapeHtml(sub.summary[lang])}</p></div>`;
          })
          .join('');
        const tbItemsHtml = tbScore.itemReviews
          .map(
            (r, i) =>
              `<div class="child-item-row"><div class="child-item-head"><span><strong>${i + 1}.</strong> ${escapeHtml(r.text[lang])}</span><span class="child-item-tag">${escapeHtml(r.situationTag[lang])}</span></div><p class="child-item-comment">${escapeHtml(r.comment[lang])}</p></div>`,
          )
          .join('');
        const tbExercisesHtml = TEEN_BODY_PRACTICAL_EXERCISES.map((ex) => {
          const tableHtml = ex.scheduleTemplate
            ? `<table style="width:100%;border-collapse:collapse;margin:8px 0;font-size:9pt;"><thead><tr style="background:#1f3a3d;color:#fff;"><th style="padding:5px 7px;text-align:${alignStart};">${escapeHtml(isEn ? 'Day' : 'اليوم')}</th><th style="padding:5px 7px;text-align:${alignStart};">${escapeHtml(isEn ? 'Suggested Movement' : 'الحركة المقترحة')}</th><th style="padding:5px 7px;text-align:${alignStart};">${escapeHtml(isEn ? 'Time' : 'المدة')}</th><th style="padding:5px 7px;text-align:${alignStart};">${escapeHtml(isEn ? 'Pace' : 'الجهد')}</th></tr></thead><tbody>${ex.scheduleTemplate.map((row) => `<tr style="border-bottom:1px solid #e2ddd2;"><td style="padding:5px 7px;font-weight:700;color:#1f3a3d;">${escapeHtml(row.day[lang])}</td><td style="padding:5px 7px;">${escapeHtml(row.suggestedType[lang])}</td><td style="padding:5px 7px;color:#b88b4a;font-weight:700;">${escapeHtml(row.duration[lang])}</td><td style="padding:5px 7px;color:#5f6769;">${escapeHtml(row.intensity[lang])}</td></tr>`).join('')}</tbody></table>`
            : '';
          return `<div class="child-ex-card"><strong>${escapeHtml(ex.title[lang])} (${escapeHtml(ex.duration[lang])})</strong><p>${escapeHtml(ex.goal[lang])}</p>${tableHtml}<ol class="child-steps">${ex.steps.map((st) => `<li>${escapeHtml(st[lang])}</li>`).join('')}</ol><p class="write-prompt">${escapeHtml(ex.writePrompt[lang])}</p><div class="write-line"></div><div class="write-line"></div></div>`;
        }).join('');
        return `
  <section class="page-break child-chapter-section">
    ${watermarkSvg}
    <div class="chapter-header">
      <span class="chapter-num">${escapeHtml(tbCopy.badge[lang])} · ${escapeHtml(tbCopy.genderExamples.addressBadge[lang])}</span>
      <h2 class="chapter-title">${escapeHtml(tbCopy.title[lang])}</h2>
      <p class="chapter-subtitle">${escapeHtml(tbCopy.subtitle[lang])}</p>
    </div>

    <div class="svg-pair-row">
      <div class="child-illustration-box compact">${bodyBalanceSvg}</div>
      <div class="child-illustration-box compact">${moveWeekSvg}</div>
      <div class="child-illustration-box compact">${detoxSvg}</div>
    </div>

    <div class="disclaimer-box" style="margin-top:8px;">
      <p>${escapeHtml(tbCopy.openingLetter(rawUserName)[lang])}</p>
      <p style="margin-top:6px;"><strong>${escapeHtml(isEn ? 'Gentle Note:' : 'ملاحظة هادئة:')}</strong> ${escapeHtml(tbCopy.nonDiagnosticNote[lang])}</p>
    </div>

    <div class="slot-evidence child-card" style="margin-top:10px;">
      <span class="slot-label">${escapeHtml(tbScore.evaluationHeadline[lang])} <span class="bidi-num" dir="ltr">${tbScore.overallScore100 !== null ? `(${tbScore.overallScore100}%)` : ''}</span></span>
      <p>${escapeHtml(tbScore.evaluationBody[lang])}</p>
      <div class="axis-grid">${tbBarsHtml}</div>
      <p class="validity-note"><strong>${escapeHtml(isEn ? 'Consistency Note:' : 'ملاحظة الاتساق:')}</strong> ${escapeHtml(tbScore.validity.note[lang])}</p>
    </div>

    <div class="child-items-box child-card">
      <span class="slot-label">${escapeHtml(isEn ? 'Item-by-Item Guidance Notes' : 'ملاحظات تربوية لكل إجابة')}</span>
      ${tbItemsHtml}
    </div>

    <div class="slot-action child-card">
      <span class="slot-label">${escapeHtml(isEn ? 'Three Practical Teen Exercises' : 'التمارين العملية الثلاثة')}</span>
      ${tbExercisesHtml}
    </div>
  </section>`;
      })()
    : '';

  const teenChaptersSummaryHtml = isAdolescent
    ? (() => {
        const cardsHtml = TEEN_CHAPTER_MODULES.map((mod) => {
          const loc = localizeTeenModule(mod, rawUserName, demographics?.sex);
          const sc = computeTeenChapterScore(mod, answers, demographics?.sex);
          const heroSvg = renderTeenIllustrationSvg(mod.heroIllustration, lang, 'child-svg');
          const subBars = sc.subscaleOrder
            .map((sid) => {
              const sub = sc.subscales[sid];
              const pct = sub.score100 ?? 0;
              const fillColor = pct >= 67 ? '#1b6b52' : pct >= 34 ? '#c9a35f' : '#c8643c';
              return `<div class="axis-row"><div class="axis-meta"><span>${escapeHtml(sub.label[lang])}</span><span class="bidi-num" dir="ltr">${sub.score100 !== null ? `${sub.score100}%` : '—'}</span></div><div class="axis-track"><div class="axis-fill" style="width:${pct}%;background:${fillColor}"></div></div></div>`;
            })
            .join('');
          const bridgeHtml = loc.bodyAxisBridge
            ? `<p class="validity-note"><strong>${escapeHtml(isEn ? 'Body & Movement Link:' : 'جسر محور الجسد والحركة:')}</strong> ${escapeHtml(loc.bodyAxisBridge[lang])}</p>`
            : '';
          const exListHtml = loc.exercises
            .map(
              (ex) =>
                `<li><strong>${escapeHtml(ex.title[lang])}</strong> (${escapeHtml(ex.duration[lang])}): ${escapeHtml(ex.goal[lang])}</li>`,
            )
            .join('');
          return `
    <div class="child-card" style="margin-top:10px;break-inside:avoid;page-break-inside:avoid;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <div style="flex:1;min-width:200px;">
          <span class="slot-label">${escapeHtml(loc.badge[lang])} <span class="bidi-num" dir="ltr">${sc.overallScore100 !== null ? `(${sc.overallScore100}%)` : ''}</span></span>
          <h3 style="margin:2px 0 4px;font-size:13pt;color:#1f3a3d;">${escapeHtml(loc.title[lang])}</h3>
          <p style="font-size:9.5pt;color:#4a5759;margin:0;">${escapeHtml(loc.subtitle[lang])}</p>
        </div>
        <div class="child-illustration-box compact" style="max-width:130px;">${heroSvg}</div>
      </div>
      <p style="margin-top:6px;font-size:9.5pt;line-height:1.6;">${escapeHtml(loc.openingLetter[lang])}</p>
      <div class="axis-grid" style="margin-top:6px;">${subBars}</div>
      <p style="margin-top:4px;font-size:9pt;color:#1b6b52;font-weight:600;">${escapeHtml(loc.companionLetter[lang])}</p>
      ${bridgeHtml}
      <ul style="margin:6px 0 0;padding-${alignStart}:16px;font-size:9pt;line-height:1.55;">${exListHtml}</ul>
      <p style="margin-top:4px;font-size:8.8pt;color:#543b12;"><strong>${escapeHtml(loc.story.title[lang])}:</strong> ${escapeHtml(loc.story.moral[lang])}</p>
    </div>`;
        }).join('');
        return `
  <section class="page-break child-chapter-section">
    ${watermarkSvg}
    <div class="chapter-header">
      <span class="chapter-num">${escapeHtml(isEn ? 'Teen Edition · Chapters 0–14' : 'نسخة المراهقين · الفصول 0–14')}</span>
      <h2 class="chapter-title">${escapeHtml(isEn ? 'Complete Adolescent Chapters Overview (0–14)' : 'الملخص المتكامل لفصول المراهقين (0–14)')}</h2>
      <p class="chapter-subtitle">${escapeHtml(isEn ? 'Three subscales, reverse-scored 0–4 metrics, gender-aware letters, practical exercises, and story reflections.' : 'ثلاثة أبعاد فرعية، وتصحيح عكسي (0–4)، ورسائل مخصّصة، وتمارين عملية، وتأملات قصصية.')}</p>
    </div>
    ${cardsHtml}
  </section>`;
      })()
    : '';

  const bullyingSupplementHtml = bullyingAudience
    ? (() => {
        const bp = STANDALONE_BULLYING_PACKS[bullyingAudience];
        const bSafety = getStandaloneBullyingSafetyCard(bullyingAudience, demographics?.sex);
        const bLetters = getStandaloneBullyingLetters(bullyingAudience, rawUserName, demographics?.sex);
        const bScore = computeStandaloneBullyingScore(bullyingAudience, answers);
        const shieldSvg = renderChildIllustrationSvgString('shield_heart', lang, {
          width: 220,
          height: 127,
          className: 'child-svg',
        });
        const handsSvg = renderChildIllustrationSvgString('helping_hands', lang, {
          width: 190,
          height: 110,
          className: 'child-svg',
        });
        const bBarsHtml = bScore.subscaleOrder
          .map((sid) => {
            const sub = bScore.subscales[sid];
            const pct = sub.score100 ?? 0;
            const fillColor = pct >= 67 ? '#1b6b52' : pct >= 34 ? '#c9a35f' : '#c8643c';
            return `<div class="axis-row"><div class="axis-meta"><span>${escapeHtml(sub.label[lang])}</span><span class="bidi-num" dir="ltr">${sub.score100 !== null ? `${sub.score100}%` : '—'}</span></div><div class="axis-track"><div class="axis-fill" style="width:${pct}%;background:${fillColor}"></div></div><p class="sub-note">${escapeHtml(sub.summary[lang])}</p></div>`;
          })
          .join('');
        const bItemsHtml = bScore.itemReviews
          .map(
            (r, i) =>
              `<div class="child-item-row"><div class="child-item-head"><span><strong>${i + 1}.</strong> ${escapeHtml(r.text[lang])}</span><span class="child-item-tag">${escapeHtml(r.situationTag[lang])}</span></div><p class="child-item-comment">${escapeHtml(r.comment[lang])}</p></div>`,
          )
          .join('');
        const safetyStepsHtml = bSafety.steps
          .map((st) => `<li>${escapeHtml(st[lang])}</li>`)
          .join('');
        const exHtml = bp.book.exercises
          .map(
            (ex) =>
              `<div class="child-ex-card"><strong>${escapeHtml(ex.title[lang])} (${escapeHtml(ex.duration[lang])})</strong><p>${escapeHtml(ex.goal[lang])}</p><ol class="child-steps">${ex.steps.map((st) => `<li>${escapeHtml(st[lang])}</li>`).join('')}</ol><p class="write-prompt">${escapeHtml(ex.writePrompt[lang])}</p><div class="write-line"></div><div class="write-line"></div></div>`,
          )
          .join('');
        return `
  <section class="page-break child-chapter-section bullying-supplement">
    ${watermarkSvg}
    <div class="chapter-header">
      <span class="chapter-num">${escapeHtml(bp.book.badge[lang])}</span>
      <h2 class="chapter-title">${escapeHtml(bp.book.title[lang])}</h2>
      <p class="chapter-subtitle">${escapeHtml(bp.book.subtitle[lang])}</p>
    </div>

    <div class="svg-pair-row">
      <div class="child-illustration-box compact">${shieldSvg}</div>
      <div class="child-illustration-box compact">${handsSvg}</div>
    </div>

    <div class="disclaimer-box" style="margin-top:8px;">
      <p>${escapeHtml(bLetters.openingLetter[lang])}</p>
      <p style="margin-top:6px;font-weight:600;color:#1f3a3d;">${escapeHtml(bLetters.companionLetter[lang])}</p>
    </div>

    <div class="slot-evidence child-card">
      <span class="slot-label">${escapeHtml(bScore.evaluationHeadline[lang])} <span class="bidi-num" dir="ltr">${bScore.overallScore100 !== null ? `(${bScore.overallScore100}%)` : ''}</span></span>
      <p>${escapeHtml(bScore.evaluationBody[lang])}</p>
      <div class="axis-grid">${bBarsHtml}</div>
      <p class="validity-note"><strong>${escapeHtml(isEn ? 'Consistency Note:' : 'ملاحظة الاتساق:')}</strong> ${escapeHtml(bScore.validity.note[lang])}</p>
    </div>

    <div class="safety-referral-card child-card">
      <div class="safety-ref-head">
        <strong>${escapeHtml(bSafety.title[lang])}</strong>
        <span class="safety-ref-badge">${escapeHtml(bSafety.nonDiagnosticBadge[lang])}</span>
      </div>
      <p>${escapeHtml(bSafety.body[lang])}</p>
      <ol class="child-steps">${safetyStepsHtml}</ol>
      <p class="safety-ref-disclaimer">${escapeHtml(bSafety.disclaimer[lang])}</p>
    </div>

    <div class="child-items-box child-card">
      <span class="slot-label">${escapeHtml(isEn ? 'Item-by-Item Guidance Notes' : 'ملاحظات إرشادية لكل موقف')}</span>
      ${bItemsHtml}
    </div>

    <div class="slot-action child-card">
      <span class="slot-label">${escapeHtml(isEn ? 'Safety Practice Activities' : 'أنشطة عملية للحماية والدعم')}</span>
      ${exHtml}
    </div>

    <div class="slot-story child-card">
      <span class="slot-label">${escapeHtml(isEn ? 'Story:' : 'قصة:')} ${escapeHtml(bp.book.story.title[lang])}</span>
      <p>${escapeHtml(bp.book.story.body[lang])}</p>
      <p class="story-lesson">${escapeHtml(bp.book.story.moral[lang])}</p>
    </div>
  </section>`;
      })()
    : '';

  const youthEditionHtml = isYouth
    ? (() => {
        const ext = computeExtendedScoring(answers, {}, demographics);
        const report = computeYouthBookReport({
          answers,
          sex: demographics?.sex,
          validitySummary: ext.validitySummary,
        });
        const renderScienceBox = (
          chapterId: string,
          chapterNum: number,
        ) => {
          const spec = getPsychometricSpecForChapter(chapterId);
          if (!spec) return '';
          const heading = isEn
            ? `Psychometric Reference (Ch. ${chapterNum} — ${spec.instrumentCode}):`
            : `المرجع السيكومتري (الفصل ${chapterNum} — ${spec.instrumentCode}):`;
          const framing = spec.constructFramingNote
            ? `<div style="margin-top:3px;">${escapeHtml(spec.constructFramingNote[lang])}</div>`
            : '';
          const reliability = spec.reliabilitySummary
            ? `<div style="margin-top:3px;color:#4a5f5b;">${escapeHtml(spec.reliabilitySummary[lang])}</div>`
            : '';
          return `<div class="child-card" style="break-inside:avoid;page-break-inside:avoid;margin-top:8px;padding:8px 10px;border:1px solid #d8e0dc;background:#f4f7f5;font-size:8.5pt;"><strong>${escapeHtml(heading)}</strong>${framing}${reliability}<div style="margin-top:3px;">${escapeHtml(spec.descriptiveBandsMean1to5.disclaimer[lang])}</div></div>`;
        };
        const youthReferenceChapters: Array<[string, number]> = [
          ['ext-validity', 0],
          ['personality', 1],
          ['emotional-intelligence', 2],
          ['attachment', 3],
          ['coping', 4],
          ['values', 5],
          ['childhood', 6],
          ['adolescence', 7],
          ['adulthood', 8],
          ['trauma-reflection', 9],
        ];
        const compassSvg = renderYouthAdultIllustrationSvg('youth_career_compass', lang, 'child-svg');
        const stepsSvg = renderYouthAdultIllustrationSvg('youth_resilience_steps', lang, 'child-svg');
        const chapterRows = report.chapterScores
          .map((cs) => {
            const mod = YOUTH_CHAPTER_MODULES[cs.chapterNumber];
            const pct = cs.overallScore100 ?? 0;
            const fillColor = pct >= 67 ? '#1b6b52' : pct >= 34 ? '#c9a35f' : '#c8643c';
            const seven = mod
              ? buildYouth7SectionChapter(mod, cs, fullName, demographics?.sex)
              : null;
            const openingQuote = seven?.sections[0]?.featuredQuote?.[lang];
            const practicalTip = seven?.sections[5]?.guideline?.[lang];
            const reflection = seven?.sections[6]?.reflectivePrompt?.[lang];
            const sevenMetaHtml = seven
              ? `<div style="margin-top:4px;font-size:8pt;color:#4a5f5b;line-height:1.45;"><div><strong>${escapeHtml(isEn ? '7 Sections (20 pp.):' : 'الهيكل السباعي (20 صفحة):')}</strong> ${seven.sections.map((sec) => `${sec.sectionNumber}. ${escapeHtml(sec.title[lang])} (${sec.pageCount})`).join(' · ')}</div>${openingQuote ? `<div style="margin-top:2px;font-style:italic;color:#1f3a3d;">“${escapeHtml(openingQuote)}”</div>` : ''}${practicalTip ? `<div style="margin-top:2px;"><strong>${escapeHtml(isEn ? 'Guideline:' : 'نصيحة عملية:')}</strong> ${escapeHtml(practicalTip)}</div>` : ''}${reflection ? `<div style="margin-top:2px;color:#1b6b52;"><strong>${escapeHtml(isEn ? 'Reflective Prompt:' : 'سؤال التأمل:')}</strong> ${escapeHtml(reflection)}</div>` : ''}</div>`
              : '';
            return `<div class="axis-row" style="break-inside:avoid;page-break-inside:avoid;"><div class="axis-meta"><span><strong>${cs.chapterNumber}.</strong> ${escapeHtml(mod?.title[lang] ?? cs.chapterId)}</span><span class="bidi-num" dir="ltr">${cs.overallScore100 !== null ? `${cs.overallScore100}%` : '—'}</span></div><div class="axis-track"><div class="axis-fill" style="width:${pct}%;background:${fillColor}"></div></div><p class="sub-note">${escapeHtml(cs.evaluationHeadline[lang])} — ${escapeHtml(cs.consistencyNote[lang])}</p>${sevenMetaHtml}</div>`;
          })
          .join('');
        const strengthsHtml = report.top3Strengths.length
          ? `<p style="margin:6px 0 0;font-size:9pt;"><strong>${escapeHtml(isEn ? 'Top 3 Strengths:' : 'أبرز 3 نقاط قوة:')}</strong> ${report.top3Strengths.map((s) => `${escapeHtml(s.label[lang])} (${s.score100}%)`).join(' · ')}</p>`
          : '';
        const growthHtml = report.growthPriorities.length
          ? `<p style="margin:4px 0 0;font-size:9pt;"><strong>${escapeHtml(isEn ? 'Growth Priorities:' : 'أبرز أولويات النمو:')}</strong> ${report.growthPriorities.map((s) => `${escapeHtml(s.label[lang])} (${s.score100}%)`).join(' · ')}</p>`
          : '';
        const scienceNoteHtml = youthReferenceChapters
          .map(([cid, num]) => renderScienceBox(cid, num))
          .join('');
        const extBatteryHtml = `<div class="child-card" style="break-inside:avoid;page-break-inside:avoid;margin-top:10px;padding:8px 10px;border:1px solid #d8e0dc;background:#fafbf9;font-size:8.5pt;"><strong>${escapeHtml(isEn ? 'Extended Battery Integration (Part 4 — 60 Items · 0–4 Scale):' : 'دمج البطارية الموسّعة (الباب الرابع — 60 بنداً · مقياس 0–4):')}</strong><div style="margin-top:4px;display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;">${YOUTH_EXTENDED_BATTERY_MAP.map((ax) => `<div><strong>${escapeHtml(ax.code)}:</strong> ${escapeHtml(ax.label[lang])} — <span style="color:#4a5f5b;">${escapeHtml(ax.integrationTarget[lang])}</span></div>`).join('')}</div></div>`;
        const closingMapHtml = `<div class="child-card" style="break-inside:avoid;page-break-inside:avoid;margin-top:8px;padding:8px 10px;border:1px solid #d8e0dc;background:#fafbf9;font-size:8.5pt;"><strong>${escapeHtml(isEn ? 'Closing & Appendices Map (Pages 191–200):' : 'خريطة الخاتمة والملاحق الختامية (ص 191–200):')}</strong><div style="margin-top:4px;">${YOUTH_CLOSING_APPENDICES_MAP.map((sec) => `<div style="margin-top:2px;"><strong>${escapeHtml(sec.pages)} — ${escapeHtml(sec.title[lang])}:</strong> ${escapeHtml(sec.summary[lang])}</div>`).join('')}</div></div>`;
        const matchedWisdom = selectYouthWisdomHighlights(
          report.growthPriorities.map((g) => g.chapterId),
          report.top3Strengths.map((s) => s.chapterId),
          4,
        );
        const closingWisdom = YOUTH_CHAPTER_WISDOM.closing_191_200;
        const personalizedWisdomHtml = `<div class="child-card" style="break-inside:avoid;page-break-inside:avoid;margin-top:8px;padding:8px 10px;border:1px solid #d8e0dc;background:#f4f7f5;font-size:8.5pt;"><strong>${escapeHtml(isEn ? 'Personalized Wisdom & Closing Reflection:' : 'مقتطفات ونصائح مختارة لنتائجك وخلاصة الختام:')}</strong><div style="margin-top:3px;font-style:italic;color:#1f3a3d;">“${escapeHtml(closingWisdom.quote[lang])}”</div><div style="margin-top:3px;">${escapeHtml(closingWisdom.practicalTip[lang])}</div><div style="margin-top:5px;border-top:1px solid #d8e0dc;padding-top:4px;">${matchedWisdom.map((entry) => `<div style="margin-top:2px;"><strong>${escapeHtml(entry.attribution[lang])}:</strong> ${escapeHtml(entry.text[lang])}</div>`).join('')}</div></div>`;
        return `
  <section class="page-break child-chapter-section">
    ${watermarkSvg}
    <div class="chapter-header">
      <span class="chapter-num">${escapeHtml(isEn ? 'Dedicated Youth Edition (0–4 Scale)' : 'نسخة الشباب المستقلة (مقياس 0–4)')}</span>
      <h2 class="chapter-title">${escapeHtml(isEn ? 'Chapters 0–9 Normalized Report (0–100)' : 'تقرير الفصول 0–9 الموحّد (0–100)')}</h2>
      <p class="chapter-subtitle">${escapeHtml(isEn ? '60 bilingual items normalized strictly via scored = reverse ? 4 - raw : raw and score_100 = (sum / (N × 4)) × 100.' : '60 بنداً ثنائي اللغة بتطبيع دقيق: الدرجة العكسية = 4 − الخام، والنسبة المئوية = (المجموع ÷ (عدد البنود × 4)) × 100.')}</p>
    </div>
    <div class="svg-pair-row">
      <div class="child-illustration-box compact">${compassSvg}</div>
      <div class="child-illustration-box compact">${stepsSvg}</div>
    </div>
    <div class="child-card" style="break-inside:avoid;page-break-inside:avoid;">
      <p><strong>${escapeHtml(isEn ? 'Chapter 0 Status:' : 'حالة الفصل 0:')}</strong> ${escapeHtml(report.chapter0Status.label[lang])} — ${escapeHtml(report.chapter0Status.note[lang])}</p>
      ${strengthsHtml}
      ${growthHtml}
    </div>
    <div class="axis-list">${chapterRows}</div>
    ${scienceNoteHtml}
    ${extBatteryHtml}
    ${closingMapHtml}
    ${personalizedWisdomHtml}
  </section>`;
      })()
    : '';

  const adultOlderEditionHtml =
    isAdultOrOlder && demographics && isAdultOrOlderCohort(demographics.ageCohort)
      ? (() => {
          const cohortId = demographics.ageCohort;
          const isOlder = cohortId === 'older_adult';
          const ext = computeExtendedScoring(answers, {}, demographics);
          const report = computeAdultOlderBookReport({
            cohort: cohortId,
            answers,
            sex: demographics.sex,
            validitySummary: ext.validitySummary,
          });
          const cohortModules = getCohortChapterModules(cohortId);
          const compassSvg = renderYouthAdultIllustrationSvg('youth_career_compass', lang, 'child-svg');
          const boundsSvg = renderYouthAdultIllustrationSvg('youth_boundaries_balance', lang, 'child-svg');
          const chapterRows = report.chapterScores
            .map((cs) => {
              const mod = cohortModules[cs.chapterNumber];
              const pct = cs.overallScore100 ?? 0;
              const fillColor = pct >= 67 ? '#1b6b52' : pct >= 34 ? '#c9a35f' : '#c8643c';
              const ciLabel = cs.ci95
                ? ` · 95% CI [${cs.ci95.lower}–${cs.ci95.upper}] (SEM ${cs.ci95.sem})`
                : '';
              const refNote = cs.supportGuidePage
                ? `<div style="margin-top:2px;font-size:8pt;color:#b88b4a;"><strong>${escapeHtml(isEn ? `Safety Referral: Licensed Support Guide (p. ${cs.supportGuidePage})` : `إحالة أمان: دليل الدعم المختص (ص ${cs.supportGuidePage})`)}</strong></div>`
                : '';
              const adultMetaHtml = !isOlder
                ? (() => {
                    const enrich = ADULT_CHAPTER_ENRICHMENTS[cs.chapterId];
                    const seven = buildAdult7SectionChapter(cs.chapterId, fullName, demographics.sex);
                    if (!enrich) return '';
                    return `<div style="margin-top:4px;font-size:8pt;color:#4a5f5b;line-height:1.45;"><div><strong>${escapeHtml(isEn ? '7 Sections (20 pp.):' : 'الهيكل السباعي (20 صفحة):')}</strong> ${seven.sections.map((sec) => `${sec.sectionNumber}. ${escapeHtml(sec.title[lang])} (${sec.pageCount})`).join(' · ')}</div><div style="margin-top:2px;"><strong>${escapeHtml(isEn ? 'No-Merge Rule:' : 'ضابط عدم الدمج:')}</strong> ${escapeHtml(enrich.noMergeRule[lang])}</div><div style="margin-top:2px;font-style:italic;color:#1f3a3d;">“${escapeHtml(enrich.featuredQuote[lang])}”</div><div style="margin-top:2px;color:#1b6b52;"><strong>${escapeHtml(isEn ? 'Reflective Prompt:' : 'سؤال التأمل:')}</strong> ${escapeHtml(enrich.reflectivePrompt[lang])}</div></div>`;
                  })()
                : '';
              return `<div class="axis-row" style="break-inside:avoid;page-break-inside:avoid;"><div class="axis-meta"><span><strong>${cs.chapterNumber}.</strong> ${escapeHtml(mod?.title[lang] ?? cs.chapterId)} <span style="font-size:8pt;color:#4a5f5b;">(${escapeHtml(cs.instrumentCode)})</span></span><span class="bidi-num" dir="ltr">${cs.overallScore100 !== null ? `${cs.overallScore100}%${escapeHtml(ciLabel)}` : '—'}</span></div><div class="axis-track"><div class="axis-fill" style="width:${pct}%;background:${fillColor}"></div></div><p class="sub-note">${escapeHtml(cs.evaluationHeadline[lang])} — ${escapeHtml(cs.consistencyNote[lang])}</p>${refNote}${adultMetaHtml}</div>`;
            })
            .join('');
          const balanceHtml =
            report.profileBalance.mean !== null
              ? `<p style="margin:6px 0 0;font-size:9pt;"><strong>${escapeHtml(isEn ? 'Profile Balance Index:' : 'مؤشر توازن الملف:')}</strong> <span class="bidi-num" dir="ltr">${isEn ? 'Mean' : 'المتوسط'} ${report.profileBalance.mean}% · ${isEn ? 'Spread' : 'المدى'} ${report.profileBalance.spread ?? 0} · SD ${report.profileBalance.sd ?? 0}</span></p>`
              : '';
          const strengthsHtml = report.top3Strengths.length
            ? `<p style="margin:4px 0 0;font-size:9pt;"><strong>${escapeHtml(isEn ? 'Top 3 Strengths:' : 'أبرز 3 نقاط قوة:')}</strong> ${report.top3Strengths.map((s) => `${escapeHtml(s.label[lang])} (${s.score100}%)`).join(' · ')}</p>`
            : '';
          const growthHtml = report.growthPriorities.length
            ? `<p style="margin:4px 0 0;font-size:9pt;"><strong>${escapeHtml(isEn ? 'Growth Priorities:' : 'أبرز أولويات الرعاية والنمو:')}</strong> ${report.growthPriorities.map((s) => `${escapeHtml(s.label[lang])} (${s.score100}%)`).join(' · ')}</p>`
            : '';
          const bibRows = report.bibliography
            .map(
              (spec) =>
                `<div style="break-inside:avoid;page-break-inside:avoid;margin-top:6px;padding:6px 8px;border:1px solid #d8e0dc;background:#fafbf9;font-size:8pt;line-height:1.45;"><div><strong>${isEn ? `Ch. ${spec.chapterNumber}` : `الفصل ${spec.chapterNumber}`} — ${escapeHtml(spec.instrumentCode)}:</strong> ${escapeHtml(spec.fullName[lang])}</div><div style="color:#4a5f5b;">${escapeHtml(spec.primaryCitation)}${spec.doi ? ` · DOI: ${escapeHtml(spec.doi)}` : ''}</div><div style="color:#1f3a3d;">${escapeHtml(spec.nonDiagnosticDisclaimer[lang])}</div></div>`,
            )
            .join('');
          const adultExtrasHtml = !isOlder
            ? `<div class="child-card" style="break-inside:avoid;page-break-inside:avoid;margin-top:10px;padding:8px 10px;border:1px solid #d8e0dc;background:#fafbf9;font-size:8.5pt;"><strong>${escapeHtml(isEn ? 'Extended Battery Integration (Part 4 — EC–DS · 60 Items):' : 'دمج البطارية الموسّعة للراشدين (الباب الرابع — EC–DS · 60 بنداً):')}</strong><div style="margin-top:4px;display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;">${ADULT_EXTENDED_BATTERY_MAP.map((ax) => `<div><strong>${escapeHtml(ax.code)}:</strong> ${escapeHtml(ax.label[lang])} — <span style="color:#4a5f5b;">${escapeHtml(ax.adultSignificance[lang])}</span></div>`).join('')}</div></div><div class="child-card" style="break-inside:avoid;page-break-inside:avoid;margin-top:8px;padding:8px 10px;border:1px solid #d8e0dc;background:#f4f7f5;font-size:8.5pt;"><strong>${escapeHtml(isEn ? '90-Day Implementation Intentions Plan (pp. 193–195):' : 'خطة 90 يوماً بنمط النوايا التنفيذية (ص 193–195):')}</strong>${ADULT_90_DAY_IMPLEMENTATION_INTENTIONS.map((p) => `<div style="margin-top:3px;"><strong>${escapeHtml(p.pillar[lang])}:</strong> ${escapeHtml(p.ifThenRule[lang])}</div>`).join('')}</div><div class="child-card" style="break-inside:avoid;page-break-inside:avoid;margin-top:8px;padding:8px 10px;border:1px solid #d8e0dc;background:#fafbf9;font-size:8.5pt;"><strong>${escapeHtml(isEn ? 'Closing & Appendices Map (pp. 191–200):' : 'خريطة الخاتمة والملاحق الختامية (ص 191–200):')}</strong>${ADULT_CLOSING_APPENDICES_MAP.map((sec) => `<div style="margin-top:2px;"><strong>${escapeHtml(sec.pages)} — ${escapeHtml(sec.title[lang])}:</strong> ${escapeHtml(sec.summary[lang])}</div>`).join('')}</div><div class="child-card" style="break-inside:avoid;page-break-inside:avoid;margin-top:8px;padding:8px 10px;border:1px solid #d9b2b8;background:#fcf3f4;font-size:8.5pt;color:#542229;"><strong>${escapeHtml(ADULT_STANDALONE_BULLYING_MODULE.title[lang])}</strong><div style="margin-top:3px;">${escapeHtml(ADULT_STANDALONE_BULLYING_MODULE.safetyMessage[lang])}</div><ul style="margin:4px 0 0;padding-inline-start:16px;">${ADULT_STANDALONE_BULLYING_MODULE.documentationSteps.map((st) => `<li>${escapeHtml(st[lang])}</li>`).join('')}</ul></div>`
            : '';
          const badgeTitle = isOlder
            ? isEn
              ? 'Dedicated Older Adult Edition (60+ · 0–4 Scale)'
              : 'نسخة كبار السن المستقلة (60+ · مقياس 0–4)'
            : isEn
              ? 'Dedicated Adult Edition (26–59 · 0–4 Scale)'
              : 'نسخة الراشدين المستقلة (26–59 · مقياس 0–4)';
          const subTitle = isEn
            ? '60 original bilingual items normalized 0–100 with Classical Test Theory 95% confidence intervals (score ± 1.96 × SEM) and uniform cross-sex scoring.'
            : '60 بنداً أصلياً ثنائي اللغة بتطبيع 0–100 مع فترات ثقة 95% وفق نظرية الاختبار الكلاسيكية (الدرجة ± 1.96 × SEM) وتصحيح موحّد بين الجنسين.';
          return `
  <section class="page-break child-chapter-section">
    ${watermarkSvg}
    <div class="chapter-header">
      <span class="chapter-num">${escapeHtml(badgeTitle)}</span>
      <h2 class="chapter-title">${escapeHtml(isEn ? 'Chapters 0–9 Normalized Report (0–100 & 95% CI)' : 'تقرير الفصول 0–9 الموحّد (0–100 وفترة ثقة 95%)')}</h2>
      <p class="chapter-subtitle">${escapeHtml(subTitle)}</p>
    </div>
    <div class="svg-pair-row">
      <div class="child-illustration-box compact">${compassSvg}</div>
      <div class="child-illustration-box compact">${boundsSvg}</div>
    </div>
    <div class="child-card" style="break-inside:avoid;page-break-inside:avoid;">
      <p><strong>${escapeHtml(isEn ? 'Chapter 0 Status:' : 'حالة الفصل 0:')}</strong> ${escapeHtml(report.chapter0Status.label[lang])} — ${escapeHtml(report.chapter0Status.note[lang])}</p>
      ${balanceHtml}
      ${strengthsHtml}
      ${growthHtml}
    </div>
    <div class="axis-list">${chapterRows}</div>
    ${adultExtrasHtml}
    <div class="child-card" style="break-inside:avoid;page-break-inside:avoid;margin-top:10px;padding:8px 10px;border:1px solid #d8e0dc;background:#f4f7f5;font-size:8.5pt;">
      <strong>${escapeHtml(isEn ? 'Peer-Reviewed Psychometric References (pp. 196–197):' : 'المراجع العلمية المحكمة والاعتمادية (ص 196–197):')}</strong>
      ${bibRows}
    </div>
  </section>`;
        })()
      : '';

  const youthAdultSupplementHtml =
    isYouthOrAdult && demographics && isYouthOrAdultCohort(demographics.ageCohort)
      ? (() => {
          const ext = computeExtendedScoring(answers, {}, demographics);
          const extMap = {
            EC: ext.axes.EC?.norm_score_0_100 ?? ext.axes.EC?.raw_score_0_100 ?? null,
            EM: ext.axes.EM?.norm_score_0_100 ?? ext.axes.EM?.raw_score_0_100 ?? null,
            PR: ext.axes.PR?.norm_score_0_100 ?? ext.axes.PR?.raw_score_0_100 ?? null,
            TS: ext.axes.TS?.norm_score_0_100 ?? ext.axes.TS?.raw_score_0_100 ?? null,
            AB: ext.axes.AB?.norm_score_0_100 ?? ext.axes.AB?.raw_score_0_100 ?? null,
            DS: ext.axes.DS?.norm_score_0_100 ?? ext.axes.DS?.raw_score_0_100 ?? null,
          };
          const ya = computeYouthAdultSupplement({
            cohort: demographics.ageCohort,
            answers,
            displayName: rawUserName,
            sex: demographics.sex,
            validitySummary: ext.validitySummary,
            extendedAxisScores: extMap,
          });
          const compassSvg = renderYouthAdultIllustrationSvg('youth_career_compass', lang, 'child-svg');
          const boundsSvg = renderYouthAdultIllustrationSvg('youth_boundaries_balance', lang, 'child-svg');
          const stepsSvg = renderYouthAdultIllustrationSvg('youth_resilience_steps', lang, 'child-svg');
          const safetySvg = renderYouthAdultIllustrationSvg('youth_digital_safety', lang, 'child-svg');
          const barsHtml = ya.pillarOrder
            .map((pid) => {
              const p = ya.pillars[pid];
              const pct = p.score100 ?? 0;
              const fillColor = pct >= 67 ? '#1b6b52' : pct >= 34 ? '#c9a35f' : '#c8643c';
              return `<div class="axis-row"><div class="axis-meta"><span>${escapeHtml(p.label[lang])}</span><span class="bidi-num" dir="ltr">${p.score100 !== null ? `${p.score100}%` : '—'}</span></div><div class="axis-track"><div class="axis-fill" style="width:${pct}%;background:${fillColor}"></div></div><p class="sub-note">${escapeHtml(p.summary[lang])}</p></div>`;
            })
            .join('');
          const extSnapshotHtml = ya.extendedAxesSnapshot
            .map(
              (ax) =>
                `<span style="display:inline-block;padding:2px 8px;border:1px solid #d8e0dc;border-radius:4px;background:#fff;font-size:8.5pt;margin:2px;"><strong>${escapeHtml(ax.axisId)}</strong>: <span class="bidi-num" dir="ltr">${ax.score100 !== null ? `${ax.score100}%` : '—'}</span></span>`,
            )
            .join('');
          const strengthsHtml = ya.top3Strengths.length
            ? `<p style="margin:6px 0 0;font-size:9pt;"><strong>${escapeHtml(isEn ? 'Top 3 Strengths:' : 'أبرز 3 نقاط قوة:')}</strong> ${ya.top3Strengths.map((s) => `${escapeHtml(s.label[lang])} (${s.score100}%)`).join(' · ')}</p>`
            : '';
          const growthHtml = ya.growthPriorities.length
            ? `<p style="margin:4px 0 0;font-size:9pt;"><strong>${escapeHtml(isEn ? 'Growth Priorities:' : 'أبرز أولويات النمو:')}</strong> ${ya.growthPriorities.map((s) => `${escapeHtml(s.label[lang])} (${s.score100}%)`).join(' · ')}</p>`
            : '';
          const reviewItemsHtml = ya.itemReviews
            .map(
              (r, idx) =>
                `<div class="child-item-row" style="break-inside:avoid;page-break-inside:avoid;"><div class="child-item-head"><span><strong>${idx + 1}.</strong> ${escapeHtml(r.text[lang])}</span><span class="child-item-tag">${escapeHtml(r.situationTag[lang])}</span></div><p class="child-item-comment">${escapeHtml(r.comment[lang])}</p></div>`,
            )
            .join('');
          const exHtml = YOUTH_ADULT_EXERCISES.map(
            (ex) =>
              `<div class="child-ex-card" style="break-inside:avoid;page-break-inside:avoid;"><strong>${escapeHtml(ex.title[lang])} (${escapeHtml(ex.duration[lang])})</strong><p>${escapeHtml(ex.goal[lang])}</p><ol class="child-steps">${ex.steps.map((st) => `<li>${escapeHtml(st[lang])}</li>`).join('')}</ol><p class="write-prompt">${escapeHtml(ex.writePrompt[lang])}</p><div class="write-line"></div><div class="write-line"></div></div>`,
          ).join('');
          const bullyingCardHtml = `<div class="safety-referral-card child-card" style="break-inside:avoid;page-break-inside:avoid;"><div class="safety-ref-head"><strong>${escapeHtml(ya.bullyingSupplement.title[lang])}</strong><span class="safety-ref-badge">${escapeHtml(ya.bullyingSupplement.nonDiagnosticBadge[lang])}</span></div><div class="child-illustration-box compact" style="max-width:160px;margin:6px 0;">${safetySvg}</div><p>${escapeHtml(ya.bullyingSupplement.body[lang])}</p><ol class="child-steps">${ya.bullyingSupplement.steps.map((st) => `<li>${escapeHtml(st[lang])}</li>`).join('')}</ol><p class="safety-ref-disclaimer">${escapeHtml(ya.bullyingSupplement.disclaimer[lang])}</p></div>`;
          return `
  <section class="page-break child-chapter-section">
    ${watermarkSvg}
    <div class="chapter-header">
      <span class="chapter-num">${escapeHtml(isEn ? 'Additive Supplement · Young Adult & Adult' : 'ملحق تكميلي · الشباب والراشدون')}</span>
      <h2 class="chapter-title">${escapeHtml(isEn ? 'Early Career, Boundaries, Decisions & Resilience' : 'المسار الأول، الحدود، القرارات، والمرونة المبكرة')}</h2>
      <p class="chapter-subtitle">${escapeHtml(isEn ? 'Non-diagnostic 0–4 supplement integrated alongside existing Chapters 1–9.' : 'ملحق تثقيفي غير تشخيصي بمقياس 0–4 دون المساس بالفصول الأساسية 1–9.')}</p>
    </div>

    <div class="svg-pair-row">
      <div class="child-illustration-box compact">${compassSvg}</div>
      <div class="child-illustration-box compact">${boundsSvg}</div>
      <div class="child-illustration-box compact">${stepsSvg}</div>
    </div>

    <div class="disclaimer-box" style="margin-top:8px;break-inside:avoid;page-break-inside:avoid;">
      <p>${escapeHtml(ya.openingLetter[lang])}</p>
      <p style="margin-top:5px;font-weight:600;color:#1b6b52;">${escapeHtml(ya.companionLetter[lang])}</p>
    </div>

    <div class="slot-evidence child-card" style="margin-top:10px;break-inside:avoid;page-break-inside:avoid;">
      <span class="slot-label">${escapeHtml(isEn ? 'Four Pillars Summary' : 'ملخّص المحاور الأربعة')} <span class="bidi-num" dir="ltr">${ya.overallScore100 !== null ? `(${ya.overallScore100}%)` : ''}</span></span>
      <div class="axis-grid">${barsHtml}</div>
      ${strengthsHtml}
      ${growthHtml}
      <p class="validity-note"><strong>${escapeHtml(isEn ? 'Chapter 0 Status:' : 'حالة الفصل 0:')}</strong> ${escapeHtml(ya.chapter0Status.label[lang])} — ${escapeHtml(ya.chapter0Status.note[lang])}</p>
      <p class="validity-note"><strong>${escapeHtml(isEn ? 'Consistency Note:' : 'ملاحظة الاتساق:')}</strong> ${escapeHtml(ya.consistencyNote[lang])}</p>
      <div style="margin-top:6px;"><strong>${escapeHtml(isEn ? 'Extended Battery (EC · EM · PR · TS · AB · DS):' : 'ملخص البطارية الموسّعة:')}</strong><br />${extSnapshotHtml}</div>
    </div>

    <div class="child-items-box child-card">
      <span class="slot-label">${escapeHtml(isEn ? 'Item-by-Item Guidance Notes' : 'مراجعة كل إجابة والتعليق الإرشادي')}</span>
      ${reviewItemsHtml}
    </div>

    <div class="slot-action child-card">
      <span class="slot-label">${escapeHtml(isEn ? 'Applied Practical Exercises' : 'التمارين التطبيقية العملية')}</span>
      ${exHtml}
    </div>

    ${bullyingCardHtml}
  </section>`;
        })()
      : '';

  return `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(bookTitle)} — ${userName}</title>
  <style>
    :root {
      --primary: #1f3a3d;
      --accent: #b88b4a;
      --bg-soft: #f7f5f0;
      --text-main: #222629;
      --text-muted: #5f6769;
      --border-soft: #e2ddd2;
    }
    @page {
      size: A4 portrait;
      margin: 16mm 14mm 16mm 14mm;
      @bottom-center {
        content: counter(page);
        font-family: ${isEn ? "'Segoe UI', Roboto, Arial, sans-serif" : "'IBM Plex Sans Arabic', 'Tajawal', 'Segoe UI', Tahoma, Arial, sans-serif"};
        font-size: 9.5pt;
        color: #777;
      }
    }
    @page :first {
      margin: 0;
      @bottom-center { content: none; }
    }
    * { box-sizing: border-box; }
    html, body {
      width: 100%;
      max-width: 100%;
      margin: 0;
      padding: 0;
      font-family: ${isEn ? "'Segoe UI', Roboto, Arial, sans-serif" : "'IBM Plex Sans Arabic', 'Tajawal', 'Segoe UI', Tahoma, Arial, sans-serif"};
      color: var(--text-main);
      background: #e9e5dc;
      line-height: 1.8;
      font-size: 11pt;
      overflow-x: hidden;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .book-doc {
      width: 100%;
      max-width: 210mm;
      margin: 0 auto;
      background: #ffffff;
    }
    .bidi-num {
      direction: ltr;
      unicode-bidi: isolate;
      display: inline-block;
    }
    .cover {
      width: 100%;
      max-width: 100%;
      min-height: 297mm;
      background: linear-gradient(180deg, #132c33 0%, #1c4048 55%, #11252b 100%);
      color: #ffffff;
      display: flex; flex-direction: column; justify-content: space-between;
      padding: 20mm 18mm;
      page-break-after: always;
      break-after: page;
      position: relative;
      overflow: hidden;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .cover::before {
      content: ""; position: absolute;
      top: 12mm; right: 12mm; bottom: 12mm; left: 12mm;
      border: 1.5px solid rgba(201, 163, 95, 0.42);
      pointer-events: none;
    }
    .cover-top { position: relative; z-index: 1; display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
    .cover-logo-badge { width: 72px; height: 72px; border-radius: 14px; background: rgba(13, 32, 38, 0.92); border: 1px solid rgba(201, 163, 95, 0.45); display: flex; align-items: center; justify-content: center; padding: 8px; }
    .cover-badge { font-size: 9.5pt; color: #d8be8a; font-weight: 700; text-align: ${alignEnd}; padding-top: 6px; }
    .cover-center { position: relative; z-index: 1; text-align: center; margin: auto; max-width: 100%; padding: 10mm 0; }
    .cover-art { width: 100%; max-width: 300px; margin: 14px auto 20px; border-radius: 16px; border: 1px solid rgba(201, 163, 95, 0.45); overflow: hidden; background: #142e35; }
    .cover-title { font-family: ${isEn ? "Georgia, 'Times New Roman', serif" : "'Amiri', 'Noto Naskh Arabic', 'Traditional Arabic', Georgia, serif"}; font-size: 36pt; line-height: 1.25; margin: 0 0 8px 0; font-weight: 700; }
    .cover-subtitle { font-size: 12.5pt; color: #d7e0e1; max-width: 85%; margin: 0 auto 14px; }
    .cover-phrase { font-family: ${isEn ? "Georgia, 'Times New Roman', serif" : "'Amiri', 'Noto Naskh Arabic', 'Traditional Arabic', Georgia, serif"}; font-size: 13pt; line-height: 1.6; color: #e8cfa0; max-width: 82%; margin: 0 auto 14px; overflow-wrap: break-word; }
    .cover-recipient { display: inline-block; border-top: 1px solid rgba(201, 163, 95, 0.45); padding-top: 12px; margin-top: 8px; }
    .cover-recipient small { display: block; font-size: 9.5pt; color: #b7c4c6; margin-bottom: 4px; }
    .cover-recipient strong { font-size: 18pt; font-weight: 700; color: #ffffff; overflow-wrap: break-word; }
    .cover-footer { position: relative; z-index: 1; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; align-items: center; font-size: 9.5pt; color: #b7c4c6; border-top: 1px solid rgba(201, 163, 95, 0.25); padding-top: 14px; }
    .page-watermark { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 280px; height: 280px; opacity: 0.04; pointer-events: none; z-index: 0; }
    .page-break {
      position: relative;
      width: 100%;
      max-width: 100%;
      padding: 18mm 14mm;
      page-break-before: always;
      break-before: page;
      overflow: hidden;
    }
    .page-break > :not(.page-watermark) { position: relative; z-index: 1; }
    .toc-title { font-family: ${isEn ? "Georgia, 'Times New Roman', serif" : "'Amiri', 'Noto Naskh Arabic', 'Traditional Arabic', Georgia, serif"}; font-size: 24pt; color: var(--primary); border-bottom: 2px solid var(--accent); padding-bottom: 8px; margin: 0 0 24px 0; }
    .toc-list { list-style: none; padding: 0; margin: 0; }
    .toc-item { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 12px 0; border-bottom: 1px dashed var(--border-soft); font-size: 11.5pt; }
    .toc-item strong { color: var(--primary); }
    .toc-page { color: var(--accent); font-weight: 700; flex-shrink: 0; }
    .disclaimer-box { margin-top: 28px; background: var(--bg-soft); border-${alignStart}: 4px solid var(--primary); padding: 14px 18px; font-size: 9.5pt; color: var(--text-muted); border-radius: 4px; break-inside: avoid; }
    .reading-alert-box { margin-top: 18px; background: #fbf4e6; border: 1px solid #e3c995; border-${alignStart}: 4px solid #a87524; padding: 13px 16px; font-size: 9.5pt; color: #543b12; border-radius: 6px; break-inside: avoid; }
    .reading-alert-title { display: block; font-size: 10pt; font-weight: 700; color: #7a5211; margin-bottom: 5px; }
    .reading-alert-box p { margin: 0 0 6px 0; text-align: ${alignStart}; }
    .reading-alert-tip { font-weight: 500; margin-bottom: 0 !important; }
    .chapter-header { margin-bottom: 14px; border-bottom: 1px solid var(--border-soft); padding-bottom: 10px; }
    .chapter-num { font-size: 9.5pt; font-weight: 700; color: var(--accent); margin-bottom: 4px; display: block; }
    .chapter-title { font-family: ${isEn ? "Georgia, 'Times New Roman', serif" : "'Amiri', 'Noto Naskh Arabic', 'Traditional Arabic', Georgia, serif"}; font-size: 21pt; color: var(--primary); margin: 0; line-height: 1.35; overflow-wrap: break-word; }
    p, li, td, th, div { overflow-wrap: break-word; word-wrap: break-word; }
    p { margin: 0 0 10px 0; text-align: ${isChild ? alignStart : 'justify'}; }
    .child-illustration-box { margin: 12px auto 14px; padding: 12px; border-radius: 12px; border: 1px solid var(--border-soft); background: #fbf9f5; display: flex; justify-content: center; align-items: center; break-inside: avoid; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .child-illustration-box.compact { margin: 8px auto 12px; max-width: 210px; padding: 8px; }
    .child-svg { display: block; max-width: 100%; height: auto; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .child-card { border-radius: 8px; break-inside: avoid; page-break-inside: avoid; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .child-steps { margin: 6px 0 0; padding-${alignStart}: 20px; font-size: 10.5pt; }
    .child-steps li { margin-bottom: 6px; }
    .child-journal-box { background: #ffffff; border: 1px solid var(--border-soft); border-radius: 8px; padding: 14px 16px; margin: 14px 0; break-inside: avoid; page-break-inside: avoid; }
    .child-items-box { background: #fbf9f5; border: 1px solid var(--border-soft); padding: 11px 14px; margin: 10px 0; }
    .child-item-row { border-bottom: 1px dashed #e2ddd2; padding: 6px 0; font-size: 9.5pt; break-inside: avoid; page-break-inside: avoid; }
    .child-item-row:last-child { border-bottom: none; }
    .child-item-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
    .child-item-tag { font-size: 8.5pt; color: #1b6b52; background: #eef5f1; border: 1px solid #c9dfd3; border-radius: 99px; padding: 1px 7px; white-space: nowrap; flex-shrink: 0; }
    .child-item-comment { margin: 3px 0 0; color: #4a5759; font-size: 9pt; }
    .child-ex-card { background: #ffffff; border: 1px solid var(--border-soft); border-radius: 6px; padding: 9px 12px; margin-top: 8px; font-size: 9.5pt; break-inside: avoid; page-break-inside: avoid; }
    .write-prompt { margin: 6px 0 2px; font-size: 9pt; color: var(--primary); font-weight: 700; }
    .sub-note { font-size: 8.5pt; color: #5f6769; margin: 3px 0 0; text-align: ${alignStart}; }
    .chapter-subtitle { font-size: 10pt; color: var(--text-muted); margin: 4px 0 0; }
    .mini-wrap { margin-top: 8px; padding-top: 8px; border-top: 1px dashed #c9dfd3; font-size: 9.2pt; }
    .mini-row { margin-bottom: 4px; }
    .mini-old { color: #8e3b46; }
    .mini-new { color: #1b6b52; font-weight: 700; }
    .letter-note { margin-top: 8px; font-size: 9.5pt; color: var(--primary); font-weight: 500; }
    .thoughts-list { margin: 6px 0 0; padding-${alignStart}: 18px; font-size: 9.2pt; color: #1b6b52; }
    .svg-pair-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-bottom: 10px; break-inside: avoid; page-break-inside: avoid; }
    .validity-note { margin: 8px 0 0; font-size: 9pt; color: #543b12; background: #fbf4e6; border: 1px solid #e3c995; border-radius: 6px; padding: 6px 10px; }
    .safety-referral-card { background: #fcf3f4; border: 1.5px solid #d9b2b8; border-${alignStart}: 5px solid #8e3b46; padding: 12px 15px; margin: 12px 0; color: #542229; font-size: 9.8pt; break-inside: avoid; page-break-inside: avoid; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .safety-ref-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px; color: #6e2731; }
    .safety-ref-badge { font-size: 8.5pt; font-weight: 700; background: #ffffff; border: 1px solid #d9b2b8; color: #8e3b46; border-radius: 99px; padding: 2px 8px; }
    .safety-ref-disclaimer { margin: 6px 0 0; font-size: 8.8pt; color: #6e2731; font-weight: 600; }
    .write-line { height: 26px; border-bottom: 1px dashed #c9c2b2; }
    .slot-origin { background: #faf9f6; border: 1px solid var(--border-soft); border-${alignStart}: 4px solid var(--accent); padding: 12px 15px; margin: 12px 0; border-radius: 4px; break-inside: avoid; }
    .slot-safety { background: #f8ecef; border: 1px solid #e2c1c7; border-${alignStart}: 4px solid #8e3b46; padding: 12px 15px; margin: 12px 0; border-radius: 4px; color: #6e2731; break-inside: avoid; }
    .slot-evidence { background: #f0f5f5; border: 1px solid #d4e2e3; border-${alignStart}: 4px solid var(--primary); padding: 12px 15px; margin: 12px 0; border-radius: 4px; break-inside: avoid; }
    .slot-label { display: inline-block; font-size: 9.5pt; font-weight: 700; color: var(--primary); margin-bottom: 6px; }
    .slot-action { background: #fffdf8; border: 1.5px dashed var(--accent); padding: 12px 15px; margin: 12px 0; border-radius: 6px; break-inside: avoid; }
    .slot-dialogue { background: #f3f7f7; border-${alignStart}: 4px solid var(--primary); padding: 12px 15px; margin: 12px 0; border-radius: 4px; break-inside: avoid; }
    .slot-science { background: #faf9f6; border: 1px solid var(--border-soft); padding: 12px 15px; margin: 12px 0; border-radius: 4px; font-size: 10pt; break-inside: avoid; }
    .slot-story { background: #fffaf0; border: 1px solid #eadcc0; border-${alignStart}: 4px solid var(--accent); padding: 12px 15px; margin: 12px 0; border-radius: 4px; font-size: 10.5pt; break-inside: avoid; }
    .story-lesson { color: var(--primary); font-weight: 700; margin-bottom: 0; }
    .slot-map { background: #f7f5f0; border: 1px solid var(--border-soft); padding: 12px 15px; margin: 12px 0; border-radius: 4px; break-inside: avoid; }
    .map-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 9.5pt; }
    .map-cell { background: #ffffff; border: 1px solid var(--border-soft); border-radius: 4px; padding: 8px 10px; }
    .slot-cautions { background: #fcf3f4; border: 1px solid #e7ccd0; border-${alignStart}: 4px solid #8e3b46; padding: 11px 15px; margin: 12px 0; border-radius: 4px; font-size: 9.5pt; break-inside: avoid; }
    .slot-cautions ul { margin: 4px 0 0; padding-${alignStart}: 18px; }
    .slot-cautions li { margin-bottom: 4px; }
    .slot-encourage { background: #eef5f1; border: 1px solid #c9dfd3; border-${alignStart}: 4px solid #2e6b4f; padding: 12px 15px; margin: 12px 0; border-radius: 4px; font-size: 10.5pt; break-inside: avoid; }
    .axis-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 14px; margin-bottom: 10px; }
    .axis-meta { display: flex; justify-content: space-between; gap: 8px; font-size: 9pt; margin-bottom: 3px; }
    .axis-track { height: 6px; background: #dde6e7; border-radius: 99px; overflow: hidden; }
    .axis-fill { height: 100%; background: var(--primary); border-radius: 99px; }
    .weeks-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .week-card { background: #ffffff; border: 1px solid var(--border-soft); border-radius: 4px; padding: 8px 10px; font-size: 9.5pt; }
    .card-7d { border: 2px solid var(--primary); border-radius: 8px; padding: 18px 20px; background: var(--bg-soft); break-inside: avoid; margin-top: 12px; width: 100%; max-width: 100%; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .card-7d h2 { font-family: ${isEn ? "Georgia, 'Times New Roman', serif" : "'Amiri', 'Noto Naskh Arabic', 'Traditional Arabic', Georgia, serif"}; color: var(--primary); margin: 0 0 12px 0; font-size: 18pt; border-bottom: 1px solid var(--accent); padding-bottom: 6px; }
    .card-7d table { width: 100%; max-width: 100%; table-layout: fixed; border-collapse: collapse; margin-top: 12px; font-size: 9.5pt; background: #ffffff; }
    .card-7d th, .card-7d td { border: 1px solid var(--border-soft); padding: 8px 9px; text-align: ${alignStart}; vertical-align: top; }
    .card-7d th { background: var(--primary); color: #ffffff; font-weight: 700; }
    @media print {
      html, body {
        width: 100% !important;
        max-width: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
        background: #ffffff !important;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      .book-doc {
        width: 100% !important;
        max-width: 100% !important;
        margin: 0 !important;
      }
      .cover {
        width: 100% !important;
        min-height: 297mm;
        height: auto;
        padding: 22mm 18mm;
      }
      .page-break {
        padding: 0 !important;
        width: 100% !important;
        max-width: 100% !important;
        overflow: visible !important;
      }
      .child-illustration-box, .child-card, .child-item-row, .child-ex-card, .safety-referral-card, .svg-pair-row, .slot-story, .slot-action, .slot-encourage, .slot-dialogue, .slot-origin, .slot-evidence, .reading-alert-box, .card-7d {
        break-inside: avoid;
        page-break-inside: avoid;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
    }
  </style>
</head>
<body>
  <main class="book-doc">
  <section class="cover">
    <div class="cover-top">
      <div class="cover-logo-badge" aria-label="${escapeHtml(brandName)}">
        <svg viewBox="0 0 80 80" width="54" height="54" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M12 56C22 50 32 52 40 58C48 52 58 50 68 56V26C58 22 48 24 40 30C32 24 22 22 12 26V56Z" fill="#f7f3eb" stroke="#c8643c" stroke-width="2.5"/>
          <circle cx="40" cy="34" r="15" fill="#132c33" stroke="#c8643c" stroke-width="2.5"/>
          <circle cx="40" cy="34" r="10" stroke="#c9a35f" stroke-width="1.2" stroke-dasharray="3 2"/>
          <polygon points="40,17 44,34 40,51 36,34" fill="#c9a35f"/>
          <polygon points="23,34 40,30 57,34 40,38" fill="#c8643c"/>
          <circle cx="40" cy="34" r="3" fill="#fbf8f1"/>
        </svg>
      </div>
      <div class="cover-badge">${escapeHtml(coverBadge)}</div>
    </div>
    <div class="cover-center">
      <h1 class="cover-title">${escapeHtml(bookTitle)}</h1>
      <p class="cover-subtitle">${escapeHtml(coverSubtitle)}</p>
      ${safePhrase ? `<p class="cover-phrase">«${safePhrase}»</p>` : ''}
      <div class="cover-art" aria-hidden="true">
        <svg viewBox="0 0 360 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2a5964"/>
              <stop offset="55%" stop-color="#8bb1b4"/>
              <stop offset="100%" stop-color="#f7ebd2"/>
            </linearGradient>
          </defs>
          <rect width="360" height="220" fill="url(#sky)"/>
          <circle cx="180" cy="128" r="38" fill="#fff7e3" opacity="0.88"/>
          <path d="M0 155 Q90 120 180 150 T360 140 L360 220 L0 220 Z" fill="#1e4952"/>
          <path d="M0 175 Q110 145 200 172 T360 162 L360 220 L0 220 Z" fill="#b88b4a" opacity="0.72"/>
          <path d="M0 190 Q100 168 190 192 T360 182 L360 220 L0 220 Z" fill="#122d34"/>
          <path d="M168 220 Q176 182 184 156 Q188 140 180 128 Q174 140 166 156 Q150 182 132 220 Z" fill="#f7f1e3"/>
          <path d="M140 132 Q125 96 152 68" fill="none" stroke="#1e4952" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M220 132 Q235 96 208 68" fill="none" stroke="#1e4952" stroke-width="2.5" stroke-linecap="round"/>
          <ellipse cx="137" cy="108" rx="9" ry="4" transform="rotate(-35 137 108)" fill="#c8643c" opacity="0.85"/>
          <ellipse cx="143" cy="88" rx="9" ry="4" transform="rotate(-25 143 88)" fill="#c9a35f"/>
          <ellipse cx="223" cy="108" rx="9" ry="4" transform="rotate(35 223 108)" fill="#c8643c" opacity="0.85"/>
          <ellipse cx="217" cy="88" rx="9" ry="4" transform="rotate(25 217 88)" fill="#c9a35f"/>
        </svg>
      </div>
      <div class="cover-recipient">
        <small>${isEn ? 'Prepared exclusively for:' : 'أُعِدَّ هذا الكتاب خصيصاً لـ:'}</small>
        <strong>${userName}</strong>
      </div>
    </div>
    <div class="cover-footer">
      <span>${isEn ? 'Issued:' : 'تاريخ الإصدار:'} <span class="bidi-num" dir="ltr">${safeDate}</span></span>
      <span>${isEn ? 'Ref:' : 'المرجع:'} <span class="bidi-num" dir="ltr">${safeBookId}</span></span>
    </div>
  </section>

  <section class="page-break">
    ${watermarkSvg}
    <h2 class="toc-title">${escapeHtml(tocTitle)}</h2>
    <ul class="toc-list">
${tocItems}
      <li class="toc-item"><span><strong>${isEn ? 'Practical Addendum:' : 'ملحق تطبيقي:'}</strong> ${isChild ? (isEn ? '7-Day Fun Card' : 'بطاقة مغامرات 7 أيام') : isEn ? '7-Day Action Card' : 'بطاقة الـ 7 أيام'}</span><span class="toc-page">${isChild ? '16' : '9'}</span></li>${teenBodyTocLine}${bullyingTocLine}${youthAdultTocLine}${youthEditionTocLine}${adultOlderTocLine}
    </ul>
    <div class="disclaimer-box">
      <strong>${escapeHtml(disclaimerTitle)}</strong> ${disclaimerBody}<br />
      <span style="color:#1f3a3d;font-weight:700;">${escapeHtml(disclaimerFoot)}</span>
    </div>
    ${readingAlertHtml}
  </section>

${chaptersHtml}

  <section class="page-break">
    ${watermarkSvg}
    <div class="card-7d">
      <h2>${escapeHtml(card7Title)}</h2>
      ${childBadgeSvg}
      <p>${card7Intro}</p>
      <table>
        <colgroup>
          <col style="width: 16%;" />
          <col style="width: 20%;" />
          <col style="width: 64%;" />
        </colgroup>
        <thead>
          <tr>
            <th>${isEn ? 'Day' : 'اليوم'}</th>
            <th>${isEn ? 'Focus' : 'التركيز'}</th>
            <th>${isChild ? (isEn ? 'Fun Daily Step' : 'الخطوة الممتعة اليوم') : isEn ? 'Brief Action' : 'الإجراء السلوكي المختصر'}</th>
          </tr>
        </thead>
        <tbody>
${rowsHtml}
        </tbody>
      </table>
    </div>
  </section>
${teenChaptersSummaryHtml}
${teenBodySupplementHtml}
${bullyingSupplementHtml}
${youthAdultSupplementHtml}
${youthEditionHtml}
${adultOlderEditionHtml}
  </main>
</body>
</html>`;
}
