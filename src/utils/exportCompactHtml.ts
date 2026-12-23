import { EXTENDED_AXES_META } from '../data/extendedBattery';
import type { ChapterDefinition } from '../types/platform';
import type {
  SixChapterNumber,
  SixChapterPack,
} from './sixChapterBlueprint';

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
  issueDate: string;
  chapters: ChapterDefinition[];
  pack: SixChapterPack;
}): string {
  const { fullName, issueDate, chapters, pack } = params;
  const userName = escapeHtml(fullName.trim() || 'القارئ الكريم');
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

      return `  <section class="page-break">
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
        font-family: 'Tajawal', sans-serif;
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
      font-family: 'Tajawal', sans-serif;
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
      background: linear-gradient(155deg, var(--primary) 0%, #142628 100%);
      color: #ffffff;
      display: flex; flex-direction: column; justify-content: space-between;
      padding: 24mm 20mm;
      page-break-after: always;
      break-after: page;
      position: relative;
      overflow: hidden;
    }
    .cover::before {
      content: ""; position: absolute;
      top: 14mm; right: 14mm; bottom: 14mm; left: 14mm;
      border: 1.5px solid rgba(184, 139, 74, 0.45);
      pointer-events: none;
    }
    .cover-badge { position: relative; z-index: 1; font-size: 10pt; letter-spacing: 0.5px; color: var(--accent); font-weight: 700; }
    .cover-center { position: relative; z-index: 1; text-align: right; margin-top: 20mm; max-width: 100%; }
    .cover-title { font-family: 'Amiri', serif; font-size: 36pt; line-height: 1.3; margin: 0 0 12px 0; font-weight: 700; }
    .cover-subtitle { font-size: 13.5pt; color: #d7e0e1; max-width: 90%; margin: 0 0 28px 0; }
    .cover-recipient { border-right: 4px solid var(--accent); padding-right: 16px; margin-top: 24px; }
    .cover-recipient small { display: block; font-size: 9.5pt; color: #b7c4c6; margin-bottom: 4px; }
    .cover-recipient strong { font-size: 18pt; font-weight: 700; color: #ffffff; overflow-wrap: break-word; }
    .cover-footer { position: relative; z-index: 1; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; align-items: center; font-size: 9.5pt; color: #b7c4c6; border-top: 1px solid rgba(255,255,255,0.15); padding-top: 14px; }
    .page-break {
      width: 100%;
      max-width: 100%;
      padding: 18mm 14mm;
      page-break-before: always;
      break-before: page;
      overflow: hidden;
    }
    .toc-title { font-family: 'Amiri', serif; font-size: 24pt; color: var(--primary); border-bottom: 2px solid var(--accent); padding-bottom: 8px; margin: 0 0 24px 0; }
    .toc-list { list-style: none; padding: 0; margin: 0; }
    .toc-item { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 12px 0; border-bottom: 1px dashed var(--border-soft); font-size: 11.5pt; }
    .toc-item strong { color: var(--primary); }
    .toc-page { color: var(--accent); font-weight: 700; flex-shrink: 0; }
    .disclaimer-box { margin-top: 28px; background: var(--bg-soft); border-right: 4px solid var(--primary); padding: 14px 18px; font-size: 9.5pt; color: var(--text-muted); border-radius: 4px; }
    .chapter-header { margin-bottom: 14px; border-bottom: 1px solid var(--border-soft); padding-bottom: 10px; }
    .chapter-num { font-size: 9.5pt; font-weight: 700; color: var(--accent); margin-bottom: 4px; display: block; }
    .chapter-title { font-family: 'Amiri', serif; font-size: 21pt; color: var(--primary); margin: 0; line-height: 1.35; overflow-wrap: break-word; }
    p, li, td, th, div { overflow-wrap: break-word; word-wrap: break-word; }
    p { margin: 0 0 10px 0; text-align: justify; }
    .slot-origin { background: #faf9f6; border: 1px solid var(--border-soft); border-right: 4px solid var(--accent); padding: 12px 15px; margin: 12px 0; border-radius: 4px; break-inside: avoid; }
    .slot-safety { background: #f8ecef; border: 1px solid #e2c1c7; border-right: 4px solid #8e3b46; padding: 12px 15px; margin: 12px 0; border-radius: 4px; color: #6e2731; break-inside: avoid; }
    .slot-evidence { background: #f0f5f5; border: 1px solid #d4e2e3; border-right: 4px solid var(--primary); padding: 12px 15px; margin: 12px 0; border-radius: 4px; break-inside: avoid; }
    .slot-label { display: inline-block; font-size: 9pt; font-weight: 700; color: var(--primary); margin-bottom: 6px; }
    .slot-action { background: #fffdf8; border: 1.5px dashed var(--accent); padding: 12px 15px; margin: 12px 0; border-radius: 6px; break-inside: avoid; }
    .axis-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 14px; margin-bottom: 10px; }
    .axis-meta { display: flex; justify-content: space-between; gap: 8px; font-size: 9pt; margin-bottom: 3px; }
    .axis-track { height: 6px; background: #dde6e7; border-radius: 99px; overflow: hidden; }
    .axis-fill { height: 100%; background: var(--primary); border-radius: 99px; }
    .weeks-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .week-card { background: #ffffff; border: 1px solid var(--border-soft); border-radius: 4px; padding: 8px 10px; font-size: 9.5pt; }
    .card-7d { border: 2px solid var(--primary); border-radius: 8px; padding: 18px 20px; background: var(--bg-soft); break-inside: avoid; margin-top: 12px; width: 100%; max-width: 100%; }
    .card-7d h2 { font-family: 'Amiri', serif; color: var(--primary); margin: 0 0 12px 0; font-size: 18pt; border-bottom: 1px solid var(--accent); padding-bottom: 6px; }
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
      }
    }
  </style>
</head>
<body>
  <main class="book-doc">
  <section class="cover">
    <div class="cover-badge">نسخة تحليلية مخصّصة • إطار استكشاف ذاتي</div>
    <div class="cover-center">
      <h1 class="cover-title">خريطة الذات والنشأة</h1>
      <p class="cover-subtitle">قراءة منظّمة في جذور ردود الفعل، أنماط التعلّق، والمخططات الدفاعية المستخلصة من إجاباتك.</p>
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
    <h2 class="toc-title">فهرس الفصول</h2>
    <ul class="toc-list">
${tocItems}
      <li class="toc-item"><span><strong>ملحق تطبيقي:</strong> بطاقة الـ 7 أيام</span><span class="toc-page">9</span></li>
    </ul>
    <div class="disclaimer-box">
      <strong>تنبيه منهجي وأخلاقي:</strong> يمثّل هذا الكتاب أداة تأمل واستكشاف ذاتي مبنية على إجابات المستخدم ومؤشرات إحصائية غير تشخيصية. لا يُعدّ هذا المحتوى بديلاً عن التشخيص الطبي أو النفسي السريري أو جلسات العلاج المختص.
    </div>
  </section>

${chaptersHtml}

  <section class="page-break">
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
