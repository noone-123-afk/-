import { EXTENDED_AXES_META } from '../data/extendedBattery';
import { t } from '../data/uiStrings';
import type {
  BilingualText,
  ChapterDefinition,
  Language,
} from '../types/platform';
import { SEVEN_DAY_TABLE_ROWS } from '../utils/exportCompactHtml';
import type {
  SixChapterNumber,
  SixChapterPack,
} from '../utils/sixChapterBlueprint';

const BRAND_LOGO_URL =
  '/assets/aistudio/c2f72a4f-8d8a-4dc1-b065-694116b8c717_6a89e507.webp';
const BOOK_COVER_IMG = '/src/assets/images/calm_modern_cover_1798159397337.jpg';

interface CompactSixChapterBookProps {
  lang: Language;
  fullName: string;
  bookPhrase: BilingualText;
  bookStartDate: string;
  chapters: ChapterDefinition[];
  pack: SixChapterPack;
  mode: 'print' | 'preview';
  activePage?: number;
}

const AR_ORDINALS: Record<SixChapterNumber, string> = {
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

export function CompactSixChapterBook({
  lang,
  fullName,
  bookPhrase,
  bookStartDate,
  chapters,
  pack,
  mode,
  activePage,
}: CompactSixChapterBookProps) {
  const s = t(lang);
  const showPage = (n: number) => activePage === undefined || activePage === n;
  const displayName =
    fullName.trim() || (lang === 'ar' ? 'القارئ الكريم' : 'Honored Reader');
  const [top1, top2] = pack.top_two_axes;
  const meta1 = EXTENDED_AXES_META[top1];
  const meta2 = EXTENDED_AXES_META[top2];
  const totalPages = 9;
  const pageClass =
    mode === 'print'
      ? 'print-page'
      : activePage !== undefined
        ? 'overflow-hidden'
        : 'border border-[#e2ddd2] rounded-md overflow-hidden book-sheet';

  const renderChrome = (
    pageNumber: number,
    runningLabel: string,
    children: React.ReactNode,
  ) => (
    <div key={`compact-p-${pageNumber}`} className={pageClass}>
      <div className="relative w-full max-w-full min-w-0 box-border h-full min-h-[680px] flex flex-col justify-between bg-white text-[#222629] p-6 sm:p-9 print:p-4 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
        >
          <img
            src={BRAND_LOGO_URL}
            alt=""
            referrerPolicy="no-referrer"
            className="w-[240px] sm:w-[290px] max-w-[60%] h-auto object-contain opacity-[0.038] print:opacity-[0.035]"
          />
        </div>

        <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[#e2ddd2] pb-3 text-[11px] text-[#5f6769] min-w-0">
          <span className="truncate">{runningLabel}</span>
          <span className="whitespace-nowrap shrink-0">{displayName}</span>
        </div>

        <div className="relative z-10 py-6 print:py-4 flex-1 flex flex-col justify-start space-y-4 min-w-0">
          {children}
        </div>

        <div className="relative z-10 flex items-center justify-between gap-4 border-t border-[#e2ddd2] pt-3 text-[11px] text-[#5f6769] tabular-nums min-w-0">
          <span className="truncate">
            {lang === 'ar'
              ? 'خريطة الذات والنشأة • إطار استكشاف ذاتي'
              : `${s.brand} • Exploratory Self-Map`}
          </span>
          <span className="whitespace-nowrap shrink-0">
            {s.pageOf}{' '}
            <span dir="ltr" className="bidi-ltr">
              {pageNumber}
            </span>{' '}
            {s.ofTotal}{' '}
            <span dir="ltr" className="bidi-ltr">
              {totalPages}
            </span>
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className={mode === 'preview' && activePage === undefined ? 'space-y-6' : 'w-full max-w-full'}>
      {/* Page 1: Cover (#1f3a3d teal gradient + #b88b4a matte gold border frame) */}
      {showPage(1) && (
      <div className={pageClass}>
        <div className="relative w-full max-w-full box-border h-full min-h-[760px] print:min-h-[260mm] flex flex-col justify-between p-10 sm:p-12 print:p-10 text-white overflow-hidden bg-gradient-to-b from-[#132c33] via-[#1c4048] to-[#11252b]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-5 sm:inset-7 border border-[#b88b4a]/40"
          />

          <div className="relative z-10 flex items-start justify-between gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-[#0d2026]/90 border border-[#b88b4a]/40 p-1.5 shadow-sm flex items-center justify-center shrink-0">
              <img
                src={BRAND_LOGO_URL}
                alt={s.brand}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div className={`text-xs font-bold text-[#d8be8a] text-end pt-1 ${lang === 'en' ? 'tracking-wider' : ''}`}>
              {lang === 'ar'
                ? 'نسخة تحليلية مخصّصة • إطار استكشاف ذاتي'
                : 'PERSONALIZED ANALYTICAL EDITION • SELF-EXPLORATION'}
            </div>
          </div>

          <div className="relative z-10 flex flex-col items-center text-center space-y-5 my-auto py-4">
            <div className="space-y-2">
              <h1 className="font-editorial text-4xl sm:text-5xl font-bold leading-snug text-white">
                {lang === 'ar' ? 'خريطة الذات والنشأة' : 'Map of Self & Origins'}
              </h1>
              <p className="text-sm sm:text-base text-[#d7e0e1] max-w-md leading-relaxed">
                {lang === 'ar'
                  ? 'قراءة منظّمة في جذور ردود الفعل، أنماط التعلّق، والمخططات الدفاعية المستخلصة من إجاباتك.'
                  : 'A structured reading of reaction roots, attachment patterns, and defensive habits drawn from your responses.'}
              </p>
            </div>

            <div className="w-full max-w-[340px] rounded-2xl overflow-hidden border border-[#b88b4a]/45 shadow-[0_14px_38px_-12px_rgba(0,0,0,0.45)] bg-[#142e35]">
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <img
                  src={BOOK_COVER_IMG}
                  alt={s.brand}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center scale-[1.03]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs text-[#b7c4c6]">
                {lang === 'ar' ? 'أُعِدَّ هذا الكتاب خصيصاً لـ:' : 'Prepared exclusively for:'}
              </div>
              <div className="text-2xl font-bold text-white">{displayName}</div>
              {bookPhrase[lang].trim() && (
                <p className="font-editorial text-sm text-[#e6dfd1] max-w-md pt-1">
                  «{bookPhrase[lang].trim()}»
                </p>
              )}
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#b7c4c6] border-t border-white/15 pt-4 tabular-nums">
            <span>
              {lang === 'ar' ? `تاريخ الإصدار: ${bookStartDate}` : `Issued: ${bookStartDate}`}
            </span>
            <span>
              {lang === 'ar'
                ? `المرجع: ${pack.final_ledger.book_id}`
                : `Ref: ${pack.final_ledger.book_id}`}
            </span>
          </div>
        </div>
      </div>
      )}

      {/* Page 2: Auto TOC */}
      {showPage(2) && renderChrome(
        2,
        lang === 'ar' ? 'فهرس الفصول' : 'Table of Contents',
        <>
          <h2 className="font-editorial text-3xl font-bold text-[#1f3a3d] border-b-2 border-[#b88b4a] pb-2">
            {lang === 'ar' ? 'فهرس الفصول' : 'Table of Contents'}
          </h2>

          <ul className="space-y-0 pt-2">
            {([1, 2, 3, 4, 5, 6] as SixChapterNumber[]).map((num) => {
              const ch = pack.chapters[num];
              return (
                <li
                  key={num}
                  className="flex items-baseline justify-between gap-4 py-3 border-b border-dashed border-[#e2ddd2] text-sm"
                >
                  <span>
                    <strong className="text-[#1f3a3d]">
                      {lang === 'ar' ? `${AR_ORDINALS[num]}:` : `Chapter ${num}:`}
                    </strong>{' '}
                    <span className="text-[#222629]">{ch.title[lang]}</span>
                  </span>
                  <span className="text-[#b88b4a] font-bold tabular-nums shrink-0">
                    {num + 2}
                  </span>
                </li>
              );
            })}
            <li className="flex items-baseline justify-between gap-4 py-3 border-b border-dashed border-[#e2ddd2] text-sm">
              <span>
                <strong className="text-[#1f3a3d]">
                  {lang === 'ar' ? 'ملحق تطبيقي:' : 'Practical Addendum:'}
                </strong>{' '}
                <span className="text-[#222629]">
                  {lang === 'ar' ? 'بطاقة الـ 7 أيام' : '7-Day Action Card'}
                </span>
              </span>
              <span className="text-[#b88b4a] font-bold tabular-nums shrink-0">9</span>
            </li>
          </ul>

          <div className="mt-auto bg-[#f7f5f0] border-s-4 border-[#1f3a3d] rounded px-4 py-3.5 text-xs leading-6 text-[#5f6769] space-y-1.5">
            <div>
              <strong className="text-[#1f3a3d]">
                {lang === 'ar'
                  ? 'إخلاء المسؤولية العلمية والحدود الإرشادية: '
                  : 'Educational Guidance & Scientific Disclaimer: '}
              </strong>
              {lang === 'ar'
                ? 'هذا الكتاب مادة إرشادية وتثقيفية مخصّصة للتأمل والاستكشاف الذاتي، وليس تشخيصاً إكلينيكياً ولا بديلاً عن المرشد النفسي أو الطبيب المختص. تُحفظ إجاباتك محلياً في جهازك ولا ندّعي تقديم قياس سريري مرخّص؛ ولا تُرسل بيانات الطلب إلا عند اختيارك لطلب تجهيز الكتاب.'
                : 'This book is a personalized educational and guidance resource—not a clinical diagnosis or substitute for a licensed counselor or physician. Responses remain local on your device unless you explicitly submit an order; no licensed clinical measurement is claimed.'}
            </div>
            <div className="text-[11px] text-[#1f3a3d]">
              {lang === 'ar'
                ? 'مراجعة منهجية وإرشادية وفق أطر الإرشاد التربوي والتثقيف النفسي — لا تُعدّ شهادة تشخيص فردي.'
                : 'Methodological review aligned with educational-counseling frameworks — not an individual diagnostic certificate.'}
            </div>
          </div>
        </>,
      )}

      {/* Pages 3–8: The 6 Merged Chapters */}
      {([1, 2, 3, 4, 5, 6] as SixChapterNumber[])
        .filter((num) => showPage(num + 2))
        .map((num) => {
        const ch = pack.chapters[num];
        const legacyCh = chapters.find((c) => c.id === SEMANTIC_LEGACY_ID[num]);

        return renderChrome(
          num + 2,
          lang === 'ar'
            ? `${AR_ORDINALS[num]} — ${ch.title.ar}`
            : `Chapter ${num} — ${ch.title.en}`,
          <>
            <div className="border-b border-[#e2ddd2] pb-3 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#b88b4a] tabular-nums">
                <span>
                  {lang === 'ar' ? AR_ORDINALS[num] : `CHAPTER ${num}`} • {ch.feeds.join(' + ')}
                </span>
                {ch.evidence_callout.evidenceIds.length > 0 && (
                  <span className="text-[#5f6769] font-normal">
                    {ch.evidence_callout.evidenceIds.join(' · ')}
                  </span>
                )}
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1f3a3d] leading-snug">
                {ch.title[lang]}
              </h2>
            </div>

            {legacyCh && (
              <p className="text-xs leading-7 text-[#222629] text-justify">
                {legacyCh.summary[lang]}
              </p>
            )}

            {/* Slot 1: origin_bridge */}
            {ch.safety_gate_active ? (
              <div className="bg-[#f8ecef] border border-[#e2c1c7] border-s-4 border-s-[#8e3b46] rounded px-4 py-3 text-xs leading-7 text-[#6e2731] space-y-1">
                <div className="font-bold">
                  {lang === 'ar'
                    ? 'بوابة الأمان مفعّلة — إحالة لطيفة لمختص مرخّص'
                    : 'Safety Gate Active — Licensed Care Referral'}
                </div>
                <p>{ch.safety_referral?.[lang] ?? ch.origin_bridge.text[lang]}</p>
              </div>
            ) : (
              <div className="bg-[#faf9f6] border border-[#e2ddd2] border-s-4 border-s-[#b88b4a] rounded px-4 py-3 text-xs leading-7 text-[#222629] space-y-1">
                <div className="text-[11px] font-bold text-[#1f3a3d]">
                  {ch.origin_bridge.label[lang]}
                </div>
                <p>{ch.origin_bridge.text[lang]}</p>
              </div>
            )}

            {/* Slot 2: evidence_callout */}
            <div className="bg-[#f0f5f5] border border-[#d4e2e3] border-s-4 border-s-[#1f3a3d] rounded px-4 py-3 text-xs leading-7 text-[#222629] space-y-2">
              <div className="text-[11px] font-bold text-[#1f3a3d]">
                {ch.evidence_callout.label[lang]}
              </div>
              {ch.evidence_callout.axisTable && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-1">
                  {ch.evidence_callout.axisTable.map((row) => (
                    <div key={row.axis} className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="truncate font-medium text-[#1f3a3d]">
                          {row.axis} — {row.label[lang]}
                        </span>
                        <span
                          dir="ltr"
                          className="bidi-ltr tabular-nums text-[#b88b4a] font-bold shrink-0"
                        >
                          {row.mean !== null ? `${row.mean.toFixed(2)}/5` : '—'}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#dde6e7] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#1f3a3d]"
                          style={{ width: `${row.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {ch.evidence_callout.contradictionLines ? (
                <div className="space-y-1">
                  {ch.evidence_callout.contradictionLines.map((line, idx) => (
                    <p key={idx}>
                      {idx + 1}. {line[lang]}
                    </p>
                  ))}
                </div>
              ) : (
                <p>{ch.evidence_callout.text[lang]}</p>
              )}
            </div>

            {/* Slot 3: action_7d */}
            <div className="bg-[#fffdf8] border-[1.5px] border-dashed border-[#b88b4a] rounded-md px-4 py-3 text-xs leading-7 text-[#222629] space-y-2">
              <div className="text-[11px] font-bold text-[#1f3a3d]">
                {ch.action_7d.title[lang]}
              </div>
              {ch.action_7d.weeks ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ch.action_7d.weeks.map((wk) => (
                    <div
                      key={wk.week}
                      className="bg-white border border-[#e2ddd2] rounded p-2.5 space-y-0.5"
                    >
                      <div className="font-bold text-[#1f3a3d]">{wk.title[lang]}</div>
                      <p className="text-[#5f6769] leading-relaxed">{wk.action[lang]}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p>{ch.action_7d.instruction[lang]}</p>
              )}
            </div>
          </>,
        );
      })}

      {/* Page 9: Executive 7-Day Card Table */}
      {showPage(9) && renderChrome(
        9,
        lang === 'ar' ? 'بطاقة الـ 7 أيام — الخلاصة التنفيذية' : '7-Day Action Card',
        <div className="border-2 border-[#1f3a3d] rounded-lg bg-[#f7f5f0] p-6 space-y-4 my-auto">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1f3a3d] border-b border-[#b88b4a] pb-2">
            {lang === 'ar'
              ? 'بطاقة الـ 7 أيام — الخلاصة التنفيذية'
              : '7-Day Card — Executive Summary'}
          </h2>
          <p className="text-xs leading-relaxed text-[#222629]">
            {lang === 'ar' ? (
              <>
                تركّز هذه البطاقة على أعلى محورين ظهرا في نتائجك:{' '}
                <strong className="text-[#1f3a3d]">
                  {top1} — {meta1.label.ar}
                </strong>{' '}
                و
                <strong className="text-[#1f3a3d]">
                  {top2} — {meta2.label.ar}
                </strong>
                .
              </>
            ) : (
              <>
                This card focuses on your top two axes:{' '}
                <strong className="text-[#1f3a3d]">
                  {top1} — {meta1.label.en}
                </strong>{' '}
                and{' '}
                <strong className="text-[#1f3a3d]">
                  {top2} — {meta2.label.en}
                </strong>
                .
              </>
            )}
          </p>

          <div className="w-full max-w-full bg-white border border-[#e2ddd2] overflow-hidden">
            <table className="w-full table-fixed border-collapse text-xs">
              <colgroup>
                <col className="w-[16%]" />
                <col className="w-[20%]" />
                <col className="w-[64%]" />
              </colgroup>
              <thead>
                <tr className="bg-[#1f3a3d] text-white">
                  <th className="border border-[#e2ddd2] px-2.5 py-2 text-start font-bold break-words">
                    {lang === 'ar' ? 'اليوم' : 'Day'}
                  </th>
                  <th className="border border-[#e2ddd2] px-2.5 py-2 text-start font-bold break-words">
                    {lang === 'ar' ? 'التركيز' : 'Focus'}
                  </th>
                  <th className="border border-[#e2ddd2] px-2.5 py-2 text-start font-bold break-words">
                    {lang === 'ar' ? 'الإجراء السلوكي المختصر' : 'Brief Action'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {SEVEN_DAY_TABLE_ROWS.map((row, idx) => (
                  <tr key={idx}>
                    <td className="border border-[#e2ddd2] px-2.5 py-2 font-medium text-[#1f3a3d] break-words">
                      {row.day[lang]}
                    </td>
                    <td className="border border-[#e2ddd2] px-2.5 py-2 font-medium text-[#b88b4a] break-words">
                      {row.focus[lang]}
                    </td>
                    <td className="border border-[#e2ddd2] px-2.5 py-2 text-[#222629] leading-relaxed break-words">
                      {row.action[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[11px] text-[#5f6769] text-center pt-1 tabular-nums">
            {lang === 'ar'
              ? `أُعدّت لـ ${displayName} · تاريخ الإصدار: ${bookStartDate} · المرجع: ${pack.final_ledger.book_id}`
              : `Prepared for ${displayName} · Issued: ${bookStartDate} · Ref: ${pack.final_ledger.book_id}`}
          </p>
        </div>,
      )}
    </div>
  );
}
