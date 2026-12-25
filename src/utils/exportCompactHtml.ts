import { getChapterDepth } from '../data/chapterDepth.ts';
import { EXTENDED_AXES_META } from '../data/extendedBattery.ts';
import type { ChapterDefinition } from '../types/platform.ts';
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
 * Generates a fully standalone, print-ready Arabic RTL HTML document matching
 * the bespoke «خريطة الذات والنشأة» PDF template (petroleum teal #1f3a3d, matte
 * gold #b88b4a, ivory #f7f5f0), with every dynamic field strictly HTML-escaped.
 */
export function buildCompactPrintHtml(params: {
  fullName: string;
  customPhrase?: string;
  issueDate: string;
  chapters: ChapterDefinition[];
  pack: SixChapterPack;
}): string {
  const { fullName, customPhrase, issueDate, chapters, pack } = params;
  const userName = escapeHtml(fullName.trim() || 'القارئ الكريم');
  const trimmedPhrase = (customPhrase ?? '').trim();
  const safePhrase = trimmedPhrase ? escapeHtml(trimmedPhrase) : '';
  const safeDate = escapeHtml(issueDate);
  const safeBookId = escapeHtml(pack.final_ledger.book_id);
  const [top1, top2] = pack.top_two_axes;
  const topAxis1Label = escapeHtml(`${top1} — ${EXTENDED_AXES_META[top1].label.ar}`);
  const topAxis2Label = escapeHtml(`${top2} — ${EXTENDED_AXES_META[top2].label.ar}`);

  const tocItems = ([1, 2, 3, 4, 5, 6] as SixChapterNumber[])
    .map((num) => {
      const ch = pack.chapters[num];
      return `      <li class="toc-item"><span><strong>${AR_CHAPTER_ORDINALS[num]}:</strong> ${escapeHtml(ch.title.ar)}</span><span class="toc-page">${num + 2}</span></li>`;
    })
    .join('\n');

  const chaptersHtml = ([1, 2, 3, 4, 5, 6] as SixChapterNumber[])
    .map((num) => {
      const ch = pack.chapters[num];
      const existingSummary = escapeHtml(
        chapters.find((c) => c.id === SEMANTIC_LEGACY_ID[num])?.summary.ar ?? '',
      );
      const axisTableHtml = ch.evidence_callout.axisTable
        ? `<div class="axis-grid">${ch.evidence_callout.axisTable
            .map(
              (row) =>
                `<div class="axis-row"><div class="axis-meta"><span>${escapeHtml(row.axis)} — ${escapeHtml(row.label.ar)}</span><span class="bidi-num" dir="ltr">${row.mean !== null ? `${row.mean.toFixed(2)}/5` : '—'}</span></div><div class="axis-track"><div class="axis-fill" style="width:${row.percent}%"></div></div></div>`,
            )
            .join('')}</div>`
        : '';

      const evidenceBodyHtml = ch.evidence_callout.contradictionLines
        ? ch.evidence_callout.contradictionLines
            .map((line, idx) => `<p>${idx + 1}. ${escapeHtml(line.ar)}</p>`)
            .join('')
        : `<p>${escapeHtml(ch.evidence_callout.text.ar)}</p>`;

      const actionBodyHtml = ch.action_7d.weeks
        ? `<div class="weeks-grid">${ch.action_7d.weeks
            .map(
              (w) =>
                `<div class="week-card"><strong>${escapeHtml(w.title.ar)}</strong><p>${escapeHtml(w.action.ar)}</p></div>`,
            )
            .join('')}</div>`
        : `<p>${escapeHtml(ch.action_7d.instruction.ar)}</p>`;

      const safetyBadge = ch.safety_gate_active
        ? `<div class="slot-safety"><span class="slot-label">بوابة الأمان مفعّلة — إحالة لطيفة لمختص مرخّص</span><p>${escapeHtml(ch.safety_referral?.ar ?? ch.origin_bridge.text.ar)}</p></div>`
        : `<div class="slot-origin"><span class="slot-label">${escapeHtml(ch.origin_bridge.label.ar)}</span><p>${escapeHtml(ch.origin_bridge.text.ar)}</p></div>`;

      const legacyId = SEMANTIC_LEGACY_ID[num];
      const depth = getChapterDepth(legacyId);
      const depthInnerHtml = depth
        ? `<div class="slot-dialogue"><span class="slot-label">حديث نفسي صادق مع ذاتك</span>${depth.innerDialogue.balanced.map((p) => `<p>${escapeHtml(p.ar)}</p>`).join('')}</div>` +
          `<div class="slot-science"><span class="slot-label">المرجع العلمي والتشبيه اليومي</span>${depth.scienceLens.map((p) => `<p>${escapeHtml(p.ar)}</p>`).join('')}<p><strong>تشبيه بسيط:</strong> ${escapeHtml(depth.everydayMetaphor.ar)}</p></div>` +
          `<div class="slot-story"><span class="slot-label">${escapeHtml(depth.realStory.title.ar)}</span><p>${escapeHtml(depth.realStory.context.ar)}</p><p><strong>نقطة التحوّل:</strong> ${escapeHtml(depth.realStory.turningPoint.ar)}</p><p class="story-lesson">${escapeHtml(depth.realStory.lesson.ar)}</p></div>` +
          `<div class="slot-map"><span class="slot-label">خريطة التواصل مع الذات (4 خطوات)</span><div class="map-grid">` +
          `<div class="map-cell"><strong>1. لاحِظ:</strong> ${escapeHtml(depth.selfConnectionMap.notice.ar)}</div>` +
          `<div class="map-cell"><strong>2. تقبَّل:</strong> ${escapeHtml(depth.selfConnectionMap.accept.ar)}</div>` +
          `<div class="map-cell"><strong>3. افهَم الجذر:</strong> ${escapeHtml(depth.selfConnectionMap.understand.ar)}</div>` +
          `<div class="map-cell"><strong>4. خطوة لطيفة:</strong> ${escapeHtml(depth.selfConnectionMap.grow.ar)}</div>` +
          `</div></div>` +
          `<div class="slot-cautions"><span class="slot-label">ملاحظات وتنبيهات مهمّة</span><ul>${depth.cautionsAndAlerts.map((a) => `<li>${escapeHtml(a.ar)}</li>`).join('')}</ul></div>` +
          `<div class="slot-encourage"><span class="slot-label">رسالة دعم وتحفيز نفسي</span><p>${escapeHtml(depth.encouragementLetter.ar)}</p></div>`
        : '';

      return `  <section class="page-break">
    <svg class="page-watermark" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 88C34 78 48 82 60 90C72 82 86 78 104 88V38C86 30 72 34 60 42C48 34 34 30 16 38V88Z" stroke="#1f3a3d" stroke-width="3"/>
      <circle cx="60" cy="48" r="24" stroke="#c8643c" stroke-width="3"/>
      <polygon points="60,20 66,48 60,76 54,48" fill="#1f3a3d"/>
      <polygon points="32,48 60,42 88,48 60,54" fill="#c8643c"/>
      <text x="60" y="109" text-anchor="middle" font-family="Tajawal,sans-serif" font-size="13" font-weight="700" fill="#1f3a3d">اكتشف ذاتك</text>
    </svg>
    <div class="chapter-header">
      <span class="chapter-num">${AR_CHAPTER_ORDINALS[num]} • ${escapeHtml(ch.feeds.join(' + '))}</span>
      <h2 class="chapter-title">${escapeHtml(ch.title.ar)}</h2>
    </div>

    ${existingSummary ? `<div class="existing-chapter-text"><p>${existingSummary}</p></div>` : ''}

    ${safetyBadge}

    <div class="slot-evidence">
      <span class="slot-label">${escapeHtml(ch.evidence_callout.label.ar)}</span>
      ${axisTableHtml}
      ${evidenceBodyHtml}
    </div>

    ${depthInnerHtml}

    <div class="slot-action">
      <span class="slot-label">${escapeHtml(ch.action_7d.title.ar)}</span>
      ${actionBodyHtml}
    </div>
  </section>`;
    })
    .join('\n\n');

  const rowsHtml = SEVEN_DAY_TABLE_ROWS.map(
    (r) =>
      `          <tr><td>${escapeHtml(r.day.ar)}</td><td>${escapeHtml(r.focus.ar)}</td><td>${escapeHtml(r.action.ar)}</td></tr>`,
  ).join('\n');

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>خريطة الذات والنشأة — ${userName}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Tajawal:wght@400;500;700;800&display=swap');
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
        font-family: 'Tajawal', 'Segoe UI', 'Noto Naskh Arabic', Tahoma, Arial, sans-serif;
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
      font-family: 'Tajawal', 'Segoe UI', 'Noto Naskh Arabic', Tahoma, Arial, sans-serif;
      color: var(--text-main);
      background: #e9e5dc;
      line-height: 1.8;
      font-size: 11pt;
      overflow-x: hidden;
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
    }
    .cover::before {
      content: ""; position: absolute;
      top: 12mm; right: 12mm; bottom: 12mm; left: 12mm;
      border: 1.5px solid rgba(201, 163, 95, 0.42);
      pointer-events: none;
    }
    .cover-top { position: relative; z-index: 1; display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
    .cover-logo-badge { width: 72px; height: 72px; border-radius: 14px; background: rgba(13, 32, 38, 0.92); border: 1px solid rgba(201, 163, 95, 0.45); display: flex; align-items: center; justify-content: center; padding: 8px; }
    .cover-logo-badge img { width: 100%; height: 100%; object-fit: contain; display: block; }
    .cover-badge { font-size: 9.5pt; letter-spacing: 0; color: #d8be8a; font-weight: 700; text-align: left; padding-top: 6px; }
    .cover-center { position: relative; z-index: 1; text-align: center; margin: auto; max-width: 100%; padding: 10mm 0; }
    .cover-art { width: 100%; max-width: 300px; margin: 14px auto 20px; border-radius: 16px; border: 1px solid rgba(201, 163, 95, 0.45); overflow: hidden; background: #142e35; }
    .cover-title { font-family: 'Amiri', 'Noto Naskh Arabic', 'Traditional Arabic', Georgia, serif; font-size: 36pt; line-height: 1.25; margin: 0 0 8px 0; font-weight: 700; }
    .cover-subtitle { font-size: 12.5pt; color: #d7e0e1; max-width: 85%; margin: 0 auto 14px; }
    .cover-phrase { font-family: 'Amiri', 'Noto Naskh Arabic', 'Traditional Arabic', Georgia, serif; font-size: 13pt; line-height: 1.6; color: #e8cfa0; max-width: 82%; margin: 0 auto 14px; overflow-wrap: break-word; }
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
    .page-break > :not(.page-watermark) {
      position: relative;
      z-index: 1;
    }
    .toc-title { font-family: 'Amiri', 'Noto Naskh Arabic', 'Traditional Arabic', Georgia, serif; font-size: 24pt; color: var(--primary); border-bottom: 2px solid var(--accent); padding-bottom: 8px; margin: 0 0 24px 0; }
    .toc-list { list-style: none; padding: 0; margin: 0; }
    .toc-item { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 12px 0; border-bottom: 1px dashed var(--border-soft); font-size: 11.5pt; }
    .toc-item strong { color: var(--primary); }
    .toc-page { color: var(--accent); font-weight: 700; flex-shrink: 0; }
    .disclaimer-box { margin-top: 28px; background: var(--bg-soft); border-right: 4px solid var(--primary); padding: 14px 18px; font-size: 9.5pt; color: var(--text-muted); border-radius: 4px; }
    .chapter-header { margin-bottom: 14px; border-bottom: 1px solid var(--border-soft); padding-bottom: 10px; }
    .chapter-num { font-size: 9.5pt; font-weight: 700; color: var(--accent); margin-bottom: 4px; display: block; }
    .chapter-title { font-family: 'Amiri', 'Noto Naskh Arabic', 'Traditional Arabic', Georgia, serif; font-size: 21pt; color: var(--primary); margin: 0; line-height: 1.35; overflow-wrap: break-word; }
    p, li, td, th, div { overflow-wrap: break-word; word-wrap: break-word; }
    p { margin: 0 0 10px 0; text-align: justify; }
    .slot-origin { background: #faf9f6; border: 1px solid var(--border-soft); border-right: 4px solid var(--accent); padding: 12px 15px; margin: 12px 0; border-radius: 4px; break-inside: avoid; }
    .slot-safety { background: #f8ecef; border: 1px solid #e2c1c7; border-right: 4px solid #8e3b46; padding: 12px 15px; margin: 12px 0; border-radius: 4px; color: #6e2731; break-inside: avoid; }
    .slot-evidence { background: #f0f5f5; border: 1px solid #d4e2e3; border-right: 4px solid var(--primary); padding: 12px 15px; margin: 12px 0; border-radius: 4px; break-inside: avoid; }
    .slot-label { display: inline-block; font-size: 9pt; font-weight: 700; color: var(--primary); margin-bottom: 6px; }
    .slot-action { background: #fffdf8; border: 1.5px dashed var(--accent); padding: 12px 15px; margin: 12px 0; border-radius: 6px; break-inside: avoid; }
    .slot-dialogue { background: #f3f7f7; border-right: 4px solid var(--primary); padding: 12px 15px; margin: 12px 0; border-radius: 4px; break-inside: avoid; }
    .slot-science { background: #faf9f6; border: 1px solid var(--border-soft); padding: 12px 15px; margin: 12px 0; border-radius: 4px; font-size: 10pt; break-inside: avoid; }
    .slot-story { background: #fffaf0; border: 1px solid #eadcc0; border-right: 4px solid var(--accent); padding: 12px 15px; margin: 12px 0; border-radius: 4px; font-size: 10pt; break-inside: avoid; }
    .story-lesson { color: var(--primary); font-weight: 700; margin-bottom: 0; }
    .slot-map { background: #f7f5f0; border: 1px solid var(--border-soft); padding: 12px 15px; margin: 12px 0; border-radius: 4px; break-inside: avoid; }
    .map-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 9.5pt; }
    .map-cell { background: #ffffff; border: 1px solid var(--border-soft); border-radius: 4px; padding: 8px 10px; }
    .slot-cautions { background: #fcf3f4; border: 1px solid #e7ccd0; border-right: 4px solid #8e3b46; padding: 11px 15px; margin: 12px 0; border-radius: 4px; font-size: 9.5pt; break-inside: avoid; }
    .slot-cautions ul { margin: 4px 0 0; padding-right: 18px; }
    .slot-cautions li { margin-bottom: 4px; }
    .slot-encourage { background: #eef5f1; border: 1px solid #c9dfd3; border-right: 4px solid #2e6b4f; padding: 12px 15px; margin: 12px 0; border-radius: 4px; font-size: 10pt; break-inside: avoid; }
    .axis-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 14px; margin-bottom: 10px; }
    .axis-meta { display: flex; justify-content: space-between; gap: 8px; font-size: 9pt; margin-bottom: 3px; }
    .axis-track { height: 6px; background: #dde6e7; border-radius: 99px; overflow: hidden; }
    .axis-fill { height: 100%; background: var(--primary); border-radius: 99px; }
    .weeks-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .week-card { background: #ffffff; border: 1px solid var(--border-soft); border-radius: 4px; padding: 8px 10px; font-size: 9.5pt; }
    .card-7d { border: 2px solid var(--primary); border-radius: 8px; padding: 18px 20px; background: var(--bg-soft); break-inside: avoid; margin-top: 12px; width: 100%; max-width: 100%; }
    .card-7d h2 { font-family: 'Amiri', 'Noto Naskh Arabic', 'Traditional Arabic', Georgia, serif; color: var(--primary); margin: 0 0 12px 0; font-size: 18pt; border-bottom: 1px solid var(--accent); padding-bottom: 6px; }
    .card-7d table { width: 100%; max-width: 100%; table-layout: fixed; border-collapse: collapse; margin-top: 12px; font-size: 9.5pt; background: #ffffff; }
    .card-7d th, .card-7d td { border: 1px solid var(--border-soft); padding: 8px 9px; text-align: right; vertical-align: top; }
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
    }
  </style>
</head>
<body>
  <main class="book-doc">
  <section class="cover">
    <div class="cover-top">
      <div class="cover-logo-badge" aria-label="شعار اكتشف ذاتك">
        <svg viewBox="0 0 80 80" width="54" height="54" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M12 56C22 50 32 52 40 58C48 52 58 50 68 56V26C58 22 48 24 40 30C32 24 22 22 12 26V56Z" fill="#f7f3eb" stroke="#c8643c" stroke-width="2.5"/>
          <circle cx="40" cy="34" r="15" fill="#132c33" stroke="#c8643c" stroke-width="2.5"/>
          <circle cx="40" cy="34" r="10" stroke="#c9a35f" stroke-width="1.2" stroke-dasharray="3 2"/>
          <polygon points="40,17 44,34 40,51 36,34" fill="#c9a35f"/>
          <polygon points="23,34 40,30 57,34 40,38" fill="#c8643c"/>
          <circle cx="40" cy="34" r="3" fill="#fbf8f1"/>
        </svg>
      </div>
      <div class="cover-badge">نسخة تحليلية مخصّصة • إطار استكشاف ذاتي</div>
    </div>
    <div class="cover-center">
      <h1 class="cover-title">خريطة الذات والنشأة</h1>
      <p class="cover-subtitle">قراءة منظّمة في جذور ردود الفعل، أنماط التعلّق، والمخططات الدفاعية المستخلصة من إجاباتك.</p>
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
        <small>أُعِدَّ هذا الكتاب خصيصاً لـ:</small>
        <strong>${userName}</strong>
      </div>
    </div>
    <div class="cover-footer">
      <span>تاريخ الإصدار: <span class="bidi-num" dir="ltr">${safeDate}</span></span>
      <span>المرجع: <span class="bidi-num" dir="ltr">${safeBookId}</span></span>
    </div>
  </section>

  <section class="page-break">
    <svg class="page-watermark" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 88C34 78 48 82 60 90C72 82 86 78 104 88V38C86 30 72 34 60 42C48 34 34 30 16 38V88Z" stroke="#1f3a3d" stroke-width="3"/>
      <circle cx="60" cy="48" r="24" stroke="#c8643c" stroke-width="3"/>
      <polygon points="60,20 66,48 60,76 54,48" fill="#1f3a3d"/>
      <polygon points="32,48 60,42 88,48 60,54" fill="#c8643c"/>
      <text x="60" y="109" text-anchor="middle" font-family="Tajawal,sans-serif" font-size="13" font-weight="700" fill="#1f3a3d">اكتشف ذاتك</text>
    </svg>
    <h2 class="toc-title">فهرس الفصول</h2>
    <ul class="toc-list">
${tocItems}
      <li class="toc-item"><span><strong>ملحق تطبيقي:</strong> بطاقة الـ 7 أيام</span><span class="toc-page">9</span></li>
    </ul>
    <div class="disclaimer-box">
      <strong>إخلاء المسؤولية العلمية والحدود الإرشادية:</strong> يُعدّ هذا الكتاب مادةً إرشاديةً وتثقيفيةً مخصّصة للتأمل والاستكشاف الذاتي، وليس تشخيصاً إكلينيكياً أو طبياً ولا بديلاً عن المرشد النفسي أو الطبيب المختص. لا ندّعي تقديم قياس سريري مرخّص؛ وتُحفظ إجابات القارئ محلياً في جهازه ولا تُرسَل بيانات الطلب إلا عند اختياره الصريح لطلب تجهيز الكتاب وتسليمه.<br />
      <span style="color:#1f3a3d;font-weight:700;">مراجعة منهجية وإرشادية وفق أطر الإرشاد التربوي والتثقيف النفسي — لا تُعدّ شهادة تشخيص فردي.</span>
    </div>
  </section>

${chaptersHtml}

  <section class="page-break">
    <svg class="page-watermark" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 88C34 78 48 82 60 90C72 82 86 78 104 88V38C86 30 72 34 60 42C48 34 34 30 16 38V88Z" stroke="#1f3a3d" stroke-width="3"/>
      <circle cx="60" cy="48" r="24" stroke="#c8643c" stroke-width="3"/>
      <polygon points="60,20 66,48 60,76 54,48" fill="#1f3a3d"/>
      <polygon points="32,48 60,42 88,48 60,54" fill="#c8643c"/>
      <text x="60" y="109" text-anchor="middle" font-family="Tajawal,sans-serif" font-size="13" font-weight="700" fill="#1f3a3d">اكتشف ذاتك</text>
    </svg>
    <div class="card-7d">
      <h2>بطاقة الـ 7 أيام — الخلاصة التنفيذية</h2>
      <p>تركّز هذه البطاقة على أعلى محورين ظهرا في نتائجك: <strong>${topAxis1Label}</strong> و<strong>${topAxis2Label}</strong>.</p>
      <table>
        <colgroup>
          <col style="width: 16%;" />
          <col style="width: 20%;" />
          <col style="width: 64%;" />
        </colgroup>
        <thead>
          <tr>
            <th>اليوم</th>
            <th>التركيز</th>
            <th>الإجراء السلوكي المختصر</th>
          </tr>
        </thead>
        <tbody>
${rowsHtml}
        </tbody>
      </table>
    </div>
  </section>
  </main>
</body>
</html>`;
}
