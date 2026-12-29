import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileCode2,
  FileText,
  Loader2,
  Mail,
  PenLine,
  Printer,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BookPageRenderer } from './BookPageRenderer';
import { CompactSixChapterBook } from './CompactSixChapterBook';
import {
  COHORT_MATRIX_VERSION,
  formatDemographicsLabel,
} from '../data/cohortMatrix';
import type {
  BilingualText,
  BookPage,
  ChapterCompletionSummary,
  ChapterDefinition,
  ChapterScore,
  Language,
  LikertValue,
  UserDemographics,
} from '../types/platform';
import {
  computeAllChaptersCompletion,
  getChapterCompletionLabel,
} from '../utils/chapterCompletion';
import type { ScoringOutputJson } from '../utils/extendedScoring';
import type { MergedProfileResult } from '../utils/mergeEngine';
import type { SixChapterNumber, SixChapterPack } from '../utils/sixChapterBlueprint';
import {
  countTotalOverriddenSlots,
  hasAnyOverrideForChapter,
  type SixChapterOverrides,
  type SixChapterSlotOverride,
} from '../utils/sixChapterOverrides';

export type PdfPreviewAction = 'compact6' | 'full200' | 'html' | 'resend';

const ZOOM_LEVELS = [75, 100, 125] as const;
type ZoomLevel = (typeof ZOOM_LEVELS)[number];

const DIAGNOSTIC_SAMPLE_PDF_TEXT =
  '%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n' +
  '2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n' +
  '3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]>>endobj\n' +
  'xref\n0 4\n0000000000 65535 f \n0000000009 00000 n \n0000000058 00000 n \n0000000115 00000 n \n' +
  'trailer<</Size 4/Root 1 0 R>>\nstartxref\n190\n%%EOF';

interface PdfPreviewModalProps {
  action: PdfPreviewAction | null;
  lang: Language;
  reviewLang: Language;
  onChangeReviewLang: (lang: Language) => void;
  onClose: () => void;
  onConfirmPrint: (mode: 'compact6' | 'full200') => void;
  onConfirmDownloadHtml: () => void;
  onConfirmResendDiagnostic: () => void;
  diagLoading: boolean;
  diagStatus: { ok: boolean; message: string } | null;
  fullName: string;
  customPhrase?: string;
  onUpdateFullName?: (value: string) => void;
  onUpdateCustomPhrase?: (value: string) => void;
  slotOverrides?: SixChapterOverrides;
  onUpdateSlotOverride?: (
    chapter: SixChapterNumber,
    field: keyof SixChapterSlotOverride,
    value: string,
  ) => void;
  onResetChapterOverrides?: (chapter: SixChapterNumber) => void;
  bookPhrase: BilingualText;
  bookStartDate: string;
  chapters: ChapterDefinition[];
  pages: BookPage[];
  scores: Record<string, ChapterScore>;
  answers: Record<string, LikertValue>;
  notes: Record<string, string>;
  chapterCompletion?: ChapterCompletionSummary;
  demographics?: UserDemographics;
  cohortMatrixVersion?: string;
  extendedScoring: ScoringOutputJson;
  mergedProfile: MergedProfileResult;
  sixChapterPack: SixChapterPack;
  initialFullPage?: number;
}

export function PdfPreviewModal({
  action,
  lang,
  reviewLang,
  onChangeReviewLang,
  onClose,
  onConfirmPrint,
  onConfirmDownloadHtml,
  onConfirmResendDiagnostic,
  diagLoading,
  diagStatus,
  fullName,
  customPhrase = '',
  onUpdateFullName,
  onUpdateCustomPhrase,
  slotOverrides = {},
  onUpdateSlotOverride,
  onResetChapterOverrides,
  bookPhrase,
  bookStartDate,
  chapters,
  pages,
  scores,
  answers,
  notes,
  chapterCompletion,
  demographics,
  cohortMatrixVersion,
  extendedScoring,
  mergedProfile,
  sixChapterPack,
  initialFullPage = 1,
}: PdfPreviewModalProps) {
  const [compactPage, setCompactPage] = useState(1);
  const [fullPage, setFullPage] = useState(initialFullPage);
  const [zoom, setZoom] = useState<ZoomLevel>(100);
  const [editPanelOpen, setEditPanelOpen] = useState(false);
  const [highlightIncomplete, setHighlightIncomplete] = useState(false);
  const [scaledHeight, setScaledHeight] = useState<number | null>(null);
  const sheetMeasureRef = useRef<HTMLDivElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const confirmButtonRef = useRef<HTMLButtonElement | null>(null);

  const activeMatrixVersion =
    cohortMatrixVersion ??
    demographics?.cohortMatrixVersion ??
    extendedScoring.meta.cohort_matrix_version ??
    COHORT_MATRIX_VERSION;
  const activeDemographics = demographics ?? extendedScoring.meta.demographics;

  const completionSummary = useMemo(
    () =>
      chapterCompletion ??
      computeAllChaptersCompletion(chapters, answers, activeDemographics),
    [chapterCompletion, chapters, answers, activeDemographics],
  );

  const isOpen = action !== null;
  const isRtl = lang === 'ar';
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  const isCompactLike = action === 'compact6' || action === 'html';
  const isFull = action === 'full200';
  const isResend = action === 'resend';

  const totalPages = isResend ? 1 : isFull ? pages.length : 9;
  const currentSheetNum = isResend
    ? 1
    : isFull
      ? Math.max(1, Math.min(pages.length, fullPage))
      : Math.max(1, Math.min(9, compactPage));

  const diagnosticByteLength = useMemo(
    () => new TextEncoder().encode(DIAGNOSTIC_SAMPLE_PDF_TEXT).length,
    [],
  );

  // Reset sheet position & scroll when opening a preview action
  useEffect(() => {
    if (!action) return;
    setCompactPage(1);
    setFullPage(Math.max(1, Math.min(pages.length, initialFullPage)));
    setZoom(100);
    setEditPanelOpen(false);
    scrollContainerRef.current?.scrollTo({ top: 0 });
    const focusTimer = window.setTimeout(() => {
      confirmButtonRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(focusTimer);
  }, [action, initialFullPage, pages.length]);

  // Reset scroll to top on page flip
  useEffect(() => {
    if (!isOpen) return;
    scrollContainerRef.current?.scrollTo({ top: 0 });
  }, [currentSheetNum, isOpen]);

  // Lock background page scroll while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Keep layout height synchronized with CSS transform scale so scrollbars never clip
  useEffect(() => {
    if (!isOpen) return;
    const el = sheetMeasureRef.current;
    if (!el) return;
    const update = () => {
      const naturalH = el.offsetHeight;
      if (naturalH > 0) {
        setScaledHeight(Math.ceil((naturalH * zoom) / 100));
      }
    };
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isOpen, zoom, action, currentSheetNum, reviewLang]);

  // Keyboard navigation: Escape closes, arrows flip sheets (RTL-aware)
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Escape') {
        if (!diagLoading) {
          e.preventDefault();
          onClose();
        }
        return;
      }

      if (isResend) return;

      const stepForward = isRtl ? e.key === 'ArrowLeft' : e.key === 'ArrowRight';
      const stepBackward = isRtl ? e.key === 'ArrowRight' : e.key === 'ArrowLeft';

      if (stepForward) {
        e.preventDefault();
        if (isFull) {
          setFullPage((p) => Math.min(pages.length, p + 1));
        } else {
          setCompactPage((p) => Math.min(9, p + 1));
        }
      } else if (stepBackward) {
        e.preventDefault();
        if (isFull) {
          setFullPage((p) => Math.max(1, p - 1));
        } else {
          setCompactPage((p) => Math.max(1, p - 1));
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [diagLoading, isFull, isOpen, isResend, isRtl, onClose, pages.length]);

  if (!action) return null;

  const currentFullPageObj = pages[currentSheetNum - 1] ?? pages[0];
  const currentChapterCompletion =
    isFull && currentFullPageObj?.chapterId
      ? completionSummary.byChapterId[currentFullPageObj.chapterId] ?? null
      : null;
  const incompleteChaptersCount =
    completionSummary.inProgressCount + completionSummary.introOnlyCount;
  const baseWidthPx = isResend ? 612 : 794;
  const scaleFactor = zoom / 100;
  const bookRefId = sixChapterPack.final_ledger.book_id;
  const activeSixChapterNum: SixChapterNumber | null =
    isCompactLike && currentSheetNum >= 3 && currentSheetNum <= 8
      ? ((currentSheetNum - 2) as SixChapterNumber)
      : null;
  const activeSixChapter = activeSixChapterNum
    ? sixChapterPack.chapters[activeSixChapterNum]
    : null;
  const totalEdits = countTotalOverriddenSlots(slotOverrides);
  const canEdit =
    !isResend && Boolean(onUpdateFullName || onUpdateCustomPhrase || onUpdateSlotOverride);

  const modalTitle =
    action === 'compact6'
      ? lang === 'ar'
        ? 'معاينة أوراق الطباعة — النسخة المختصرة (9 صفحات)'
        : 'Sheet Preview — 6-Chapter Edition (9 pp.)'
      : action === 'full200'
        ? lang === 'ar'
          ? 'معاينة أوراق الطباعة — الكتاب الكامل (200 صفحة)'
          : 'Sheet Preview — Full 200-Page Book'
        : action === 'html'
          ? lang === 'ar'
            ? 'معاينة قالب HTML المستقل قبل التنزيل'
            : 'Sheet Preview — Standalone HTML Export'
          : lang === 'ar'
            ? 'معاينة مرفق PDF التشخيصي قبل الإرسال عبر Resend'
            : 'Attachment Preview — Resend Diagnostic PDF';

  const sheetSpecLabel = isResend
    ? lang === 'ar'
      ? 'US Letter · 612 × 792 نقطة'
      : 'US Letter · 612 × 792 pt'
    : lang === 'ar'
      ? 'A4 عمودي · 210 × 297 مم'
      : 'A4 Portrait · 210 × 297 mm';

  const handleStep = (delta: number) => {
    if (isFull) {
      setFullPage((p) => Math.max(1, Math.min(pages.length, p + delta)));
    } else if (isCompactLike) {
      setCompactPage((p) => Math.max(1, Math.min(9, p + delta)));
    }
  };

  const handleZoomStep = (delta: -1 | 1) => {
    const idx = ZOOM_LEVELS.indexOf(zoom);
    const nextIdx = Math.max(0, Math.min(ZOOM_LEVELS.length - 1, idx + delta));
    setZoom(ZOOM_LEVELS[nextIdx]);
  };

  const handleConfirm = () => {
    if (action === 'compact6' || action === 'full200') {
      onConfirmPrint(action);
      return;
    }
    if (action === 'html') {
      onConfirmDownloadHtml();
      return;
    }
    onConfirmResendDiagnostic();
  };

  const compactQuickJumps: { label: string; page: number }[] = [
    { label: lang === 'ar' ? 'الغلاف' : 'Cover', page: 1 },
    { label: lang === 'ar' ? 'الفهرس' : 'TOC', page: 2 },
    { label: lang === 'ar' ? 'ف1' : 'Ch1', page: 3 },
    { label: lang === 'ar' ? 'ف2' : 'Ch2', page: 4 },
    { label: lang === 'ar' ? 'ف3' : 'Ch3', page: 5 },
    { label: lang === 'ar' ? 'ف4' : 'Ch4', page: 6 },
    { label: lang === 'ar' ? 'ف5' : 'Ch5', page: 7 },
    { label: lang === 'ar' ? 'ف6' : 'Ch6', page: 8 },
    { label: lang === 'ar' ? 'بطاقة 7 أيام' : '7-Day Card', page: 9 },
  ];

  const confirmIcon =
    action === 'resend' ? (
      diagLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Mail className="w-4 h-4" />
      )
    ) : action === 'html' ? (
      <Download className="w-4 h-4" />
    ) : (
      <Printer className="w-4 h-4" />
    );

  const confirmLabel =
    action === 'compact6'
      ? lang === 'ar'
        ? 'تأكيد وطباعة (9 صفحات)'
        : 'Confirm & Print (9 pp.)'
      : action === 'full200'
        ? lang === 'ar'
          ? 'تأكيد وطباعة (200 صفحة)'
          : 'Confirm & Print (200 pp.)'
        : action === 'html'
          ? lang === 'ar'
            ? 'تأكيد وتنزيل HTML'
            : 'Confirm & Download HTML'
          : diagLoading
            ? lang === 'ar'
              ? 'جاري الإرسال عبر Resend...'
              : 'Sending via Resend...'
            : lang === 'ar'
              ? 'تأكيد وإرسال البريد التشخيصي'
              : 'Confirm & Send Diagnostic Email';

  const footerMeta = isResend
    ? lang === 'ar'
      ? `ملف diagnostic-sample.pdf (${diagnosticByteLength} بايت) · حد الإرسال: طلب واحد كل 60 ثانية`
      : `diagnostic-sample.pdf (${diagnosticByteLength} bytes) · Cooldown: 1 request / 60s`
    : action === 'html'
      ? lang === 'ar'
        ? `${bookRefId}-print.html · 9 صفحات A4 · جاهز للطباعة المحلية`
        : `${bookRefId}-print.html · 9 A4 sheets · Standalone print template`
      : lang === 'ar'
        ? `${totalPages} صفحة A4 · المرجع: ${bookRefId} · سيفتح مربع حوار الطباعة بعد التأكيد`
        : `${totalPages} A4 sheets · Ref: ${bookRefId} · Browser print dialog opens on confirm`;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex flex-col bg-[#14171a]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-preview-modal-title"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Top Modal Header */}
      <div className="bg-paper border-b border-rule px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            {isResend ? (
              <Mail className="w-4 h-4 text-lapis shrink-0" />
            ) : action === 'html' ? (
              <FileCode2 className="w-4 h-4 text-lapis shrink-0" />
            ) : (
              <FileText className="w-4 h-4 text-lapis shrink-0" />
            )}
            <h2
              id="pdf-preview-modal-title"
              className="font-editorial text-base sm:text-lg font-bold text-ink truncate"
            >
              {modalTitle}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-muted tabular-nums">
            <span>{sheetSpecLabel}</span>
            {!isResend && (
              <>
                <span aria-hidden="true">·</span>
                <span>{bookRefId}</span>
                {activeDemographics && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      {formatDemographicsLabel(activeDemographics, lang)} ({activeMatrixVersion})
                    </span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>
                  {lang === 'ar'
                    ? `الصفحة ${currentSheetNum} من ${totalPages}`
                    : `Sheet ${currentSheetNum} of ${totalPages}`}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {canEdit && (
            <button
              type="button"
              onClick={() => setEditPanelOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border cursor-pointer transition-colors ${
                editPanelOpen
                  ? 'bg-lapis text-white border-lapis'
                  : 'bg-card border-rule text-ink hover:border-lapis hover:text-lapis'
              }`}
            >
              <PenLine className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'تحرير النص' : 'Edit Text'}</span>
              {totalEdits > 0 && (
                <span
                  className={`tabular-nums text-[10px] px-1.5 rounded-full ${
                    editPanelOpen ? 'bg-white/20 text-white' : 'bg-lapis-soft text-lapis'
                  }`}
                >
                  {totalEdits}
                </span>
              )}
            </button>
          )}
          {!isResend && (
            <button
              type="button"
              onClick={() => onChangeReviewLang(reviewLang === 'ar' ? 'en' : 'ar')}
              className="px-2.5 py-1.5 text-xs font-medium bg-card border border-rule rounded-md text-ink-muted hover:text-ink hover:border-rule-strong cursor-pointer"
            >
              {reviewLang === 'ar' ? 'EN' : 'عربي'}
            </button>
          )}

          {/* Zoom Controls */}
          <div className="inline-flex items-center rounded-md border border-rule bg-card overflow-hidden">
            <button
              type="button"
              onClick={() => handleZoomStep(-1)}
              disabled={zoom <= ZOOM_LEVELS[0]}
              aria-label={lang === 'ar' ? 'تصغير المعاينة' : 'Zoom out'}
              className="px-2 py-1.5 text-ink-muted hover:text-ink disabled:opacity-35 cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(100)}
              title={lang === 'ar' ? 'إعادة الضبط إلى 100%' : 'Reset zoom to 100%'}
              className="px-2 py-1.5 text-xs font-medium text-ink border-x border-rule tabular-nums min-w-[46px] hover:bg-surface cursor-pointer"
            >
              {zoom}%
            </button>
            <button
              type="button"
              onClick={() => handleZoomStep(1)}
              disabled={zoom >= ZOOM_LEVELS[ZOOM_LEVELS.length - 1]}
              aria-label={lang === 'ar' ? 'تكبير المعاينة' : 'Zoom in'}
              className="px-2 py-1.5 text-ink-muted hover:text-ink disabled:opacity-35 cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={diagLoading}
            aria-label={lang === 'ar' ? 'إغلاق المعاينة' : 'Close preview'}
            className="p-1.5 rounded-md border border-rule bg-card text-ink-muted hover:text-ink hover:border-rule-strong disabled:opacity-40 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Sheet Navigation Toolbar (compact6 / html / full200) */}
      {!isResend && (
        <div className="bg-surface border-b border-rule px-4 sm:px-6 py-2.5 flex flex-col gap-2 shrink-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1">
              {isCompactLike ? (
                compactQuickJumps.map((item) => (
                  <button
                    key={item.page}
                    type="button"
                    onClick={() => setCompactPage(item.page)}
                    className={`px-2 py-1 text-[11px] font-medium rounded border cursor-pointer transition-colors ${
                      currentSheetNum === item.page
                        ? 'bg-[#1f3a3d] text-white border-[#1f3a3d]'
                        : 'bg-card border-rule text-ink-muted hover:text-ink hover:border-rule-strong'
                    }`}
                  >
                    {item.label}
                  </button>
                ))
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setFullPage(1)}
                    className={`px-2 py-1 text-[11px] font-medium rounded border cursor-pointer ${
                      currentSheetNum === 1
                        ? 'bg-lapis text-white border-lapis'
                        : 'bg-card border-rule text-ink-muted hover:text-ink'
                    }`}
                  >
                    {lang === 'ar' ? 'الغلاف' : 'Cover'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFullPage(5)}
                    className={`px-2 py-1 text-[11px] font-medium rounded border cursor-pointer ${
                      currentSheetNum === 5 || currentSheetNum === 6
                        ? 'bg-lapis text-white border-lapis'
                        : 'bg-card border-rule text-ink-muted hover:text-ink'
                    }`}
                  >
                    {lang === 'ar' ? 'الفهرس' : 'TOC'}
                  </button>
                  {chapters.map((ch) => {
                    const start = 11 + (ch.number - 1) * 20;
                    const active =
                      currentSheetNum >= start && currentSheetNum <= start + 19;
                    const info = completionSummary.byChapterId[ch.id];
                    const status = info?.status ?? 'intro_only';
                    const isIncomplete = status !== 'completed';
                    const dotColor =
                      status === 'completed'
                        ? 'bg-sage'
                        : status === 'in_progress'
                          ? 'bg-bronze'
                          : 'bg-ink-subtle/60';
                    const tooltip = info
                      ? `${ch.title[lang]} — ${getChapterCompletionLabel(status, lang)} (${info.reviewedCount}/${info.totalQuestions})`
                      : ch.title[lang];
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        title={tooltip}
                        onClick={() => setFullPage(start)}
                        className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded border tabular-nums cursor-pointer transition-opacity ${
                          active
                            ? 'bg-lapis text-white border-lapis'
                            : isIncomplete && highlightIncomplete
                              ? 'bg-bronze-soft border-bronze/50 text-ink'
                              : highlightIncomplete && !isIncomplete
                                ? 'bg-card border-rule text-ink-muted opacity-45 hover:opacity-100'
                                : 'bg-card border-rule text-ink-muted hover:text-ink'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            active ? 'bg-white' : dotColor
                          }`}
                          aria-hidden="true"
                        />
                        <span>{lang === 'ar' ? `ف${ch.number}` : `Ch${ch.number}`}</span>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setFullPage(Math.min(pages.length, 191))}
                    className={`px-2 py-1 text-[11px] font-medium rounded border cursor-pointer ${
                      currentSheetNum >= 191
                        ? 'bg-lapis text-white border-lapis'
                        : 'bg-card border-rule text-ink-muted hover:text-ink'
                    }`}
                  >
                    {lang === 'ar' ? 'الخاتمة' : 'Closing'}
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                disabled={currentSheetNum <= 1}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs bg-card border border-rule rounded text-ink disabled:opacity-40 cursor-pointer"
              >
                <PrevIcon className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'السابقة' : 'Prev'}</span>
              </button>
              <span className="px-2 text-xs text-ink-muted tabular-nums whitespace-nowrap">
                {currentSheetNum} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => handleStep(1)}
                disabled={currentSheetNum >= totalPages}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs bg-card border border-rule rounded text-ink disabled:opacity-40 cursor-pointer"
              >
                <span>{lang === 'ar' ? 'التالية' : 'Next'}</span>
                <NextIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Completion Summary & Highlight Strip (does not alter printed pages) */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-rule/70 text-[11px] tabular-nums">
            <div className="flex flex-wrap items-center gap-2 text-ink-muted">
              <span className="inline-flex items-center gap-1 text-sage font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-sage" aria-hidden="true" />
                {lang === 'ar'
                  ? `مكتمل: ${completionSummary.completedCount}/${completionSummary.totalChapters}`
                  : `Completed: ${completionSummary.completedCount}/${completionSummary.totalChapters}`}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-bronze font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-bronze" aria-hidden="true" />
                {lang === 'ar'
                  ? `قيد الإجابة: ${completionSummary.inProgressCount}`
                  : `In Progress: ${completionSummary.inProgressCount}`}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-ink-muted font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-ink-subtle/60" aria-hidden="true" />
                {lang === 'ar'
                  ? `قراءة تمهيدية: ${completionSummary.introOnlyCount}`
                  : `Intro Reading: ${completionSummary.introOnlyCount}`}
              </span>
              {extendedScoring.validitySummary?.readingAlert.triggered && (
                <>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => (isFull ? setFullPage(4) : setCompactPage(2))}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#fbf4e6] border border-amber-600/35 text-[#7a5211] font-medium hover:bg-[#f7ebd0] cursor-pointer"
                    title={extendedScoring.validitySummary.readingAlert.message[lang]}
                  >
                    <ShieldAlert className="w-3 h-3 shrink-0" />
                    <span>
                      {lang === 'ar'
                        ? `تنبيه القراءة (${isFull ? 'ص 4' : 'ص 2'})`
                        : `Reading Alert (${isFull ? 'p. 4' : 'p. 2'})`}
                    </span>
                  </button>
                </>
              )}
              {incompleteChaptersCount > 0 && (
                <span className="text-ink-subtle">
                  {lang === 'ar'
                    ? '— الفصول غير المكتملة تُصدَّر كقراءة تمهيدية'
                    : '— Incomplete chapters export as intro reading'}
                </span>
              )}
            </div>
            {isFull && incompleteChaptersCount > 0 && (
              <button
                type="button"
                onClick={() => setHighlightIncomplete((prev) => !prev)}
                className={`px-2 py-0.5 rounded border text-[10.5px] font-medium cursor-pointer transition-colors ${
                  highlightIncomplete
                    ? 'bg-bronze-soft border-bronze/50 text-bronze'
                    : 'bg-card border-rule text-ink-muted hover:text-ink'
                }`}
              >
                {highlightIncomplete
                  ? lang === 'ar'
                    ? 'إظهار الكل بنفس الوضوح'
                    : 'Clear Highlight'
                  : lang === 'ar'
                    ? `تمييز غير المكتملة (${incompleteChaptersCount})`
                    : `Highlight Incomplete (${incompleteChaptersCount})`}
              </button>
            )}
          </div>

          {isFull && (
            <input
              type="range"
              min={1}
              max={pages.length}
              value={currentSheetNum}
              onChange={(e) => setFullPage(Number(e.target.value))}
              aria-label={lang === 'ar' ? 'الانتقال إلى صفحة' : 'Jump to page'}
              className="w-full accent-lapis cursor-pointer"
            />
          )}
        </div>
      )}

      {/* Main Body: Optional Live Edit Drawer + Matte Desk Sheet Canvas */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {canEdit && editPanelOpen && (
          <aside className="w-full lg:w-80 xl:w-96 bg-paper border-b lg:border-b-0 lg:border-e border-rule overflow-y-auto p-4 sm:p-5 space-y-5 shrink-0 max-h-[42vh] lg:max-h-none">
            <div className="space-y-1 border-b border-rule pb-3">
              <div className="text-xs font-bold text-lapis">
                {lang === 'ar' ? 'التحرير المباشر قبل التصدير' : 'Live Pre-Export Text Editor'}
              </div>
              <p className="text-[11px] leading-relaxed text-ink-muted">
                {lang === 'ar'
                  ? 'أي تعديل هنا ينعكس فوراً على الورقة، وملف الطباعة PDF، وقالب HTML المستقل.'
                  : 'Edits update this live sheet, the browser print PDF, and the standalone HTML export immediately.'}
              </p>
            </div>

            {/* Cover Metadata Fields */}
            <div className="space-y-3">
              <div className="text-[11px] font-semibold text-ink-muted uppercase tracking-wide">
                {lang === 'ar' ? 'بيانات الغلاف' : 'Cover Fields'}
              </div>
              {onUpdateFullName && (
                <div className="space-y-1">
                  <label className="text-xs font-medium text-ink">
                    {lang === 'ar' ? 'الاسم على الغلاف' : 'Cover Name'}
                  </label>
                  <input
                    type="text"
                    maxLength={120}
                    value={fullName}
                    onChange={(e) => onUpdateFullName(e.target.value)}
                    className="w-full rounded-md border border-rule bg-card px-3 py-1.5 text-xs text-ink focus:border-lapis focus:outline-none"
                  />
                </div>
              )}
              {onUpdateCustomPhrase && (
                <div className="space-y-1">
                  <label className="text-xs font-medium text-ink">
                    {lang === 'ar' ? 'العبارة الافتتاحية' : 'Epigraph'}
                  </label>
                  <textarea
                    rows={2}
                    maxLength={240}
                    value={customPhrase}
                    placeholder={bookPhrase[reviewLang]}
                    onChange={(e) => onUpdateCustomPhrase(e.target.value)}
                    className="w-full rounded-md border border-rule bg-card px-3 py-1.5 text-xs text-ink focus:border-lapis focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* Per-Chapter Live Slot Editor (compact6 & html pages 3–8) */}
            {isCompactLike && activeSixChapter && activeSixChapterNum && onUpdateSlotOverride ? (
              <div className="space-y-3 pt-3 border-t border-rule">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-ink">
                    {lang === 'ar'
                      ? `خانات الفصل ${activeSixChapterNum} (${reviewLang.toUpperCase()})`
                      : `Chapter ${activeSixChapterNum} Slots (${reviewLang.toUpperCase()})`}
                  </span>
                  {onResetChapterOverrides &&
                    hasAnyOverrideForChapter(slotOverrides[activeSixChapterNum]) && (
                      <button
                        type="button"
                        onClick={() => onResetChapterOverrides(activeSixChapterNum)}
                        className="inline-flex items-center gap-1 text-[11px] text-rose-ink hover:underline cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>{lang === 'ar' ? 'استعادة' : 'Reset'}</span>
                      </button>
                    )}
                </div>

                {activeSixChapter.safety_gate_active && (
                  <div className="flex items-start gap-2 bg-rose-soft border border-rose-ink/25 rounded-md p-2.5 text-[11px] text-rose-ink">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>
                      {lang === 'ar'
                        ? 'بوابة الأمان مفعّلة لهذا الفصل — الإحالة اللطيفة محمية.'
                        : 'Safety Gate is active for this chapter — referral notice stays protected.'}
                    </span>
                  </div>
                )}

                {!activeSixChapter.safety_gate_active && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <label className="font-medium text-ink">
                        {activeSixChapter.origin_bridge.label[lang]}
                      </label>
                      <span
                        className={`tabular-nums ${
                          activeSixChapter.origin_bridge.wordCount > 180
                            ? 'text-rose-ink font-semibold'
                            : 'text-ink-subtle'
                        }`}
                      >
                        {activeSixChapter.origin_bridge.wordCount}/180
                      </span>
                    </div>
                    <textarea
                      rows={4}
                      value={activeSixChapter.origin_bridge.text[reviewLang]}
                      onChange={(e) =>
                        onUpdateSlotOverride(
                          activeSixChapterNum,
                          'origin_bridge',
                          e.target.value,
                        )
                      }
                      className="w-full rounded-md border border-rule bg-card px-2.5 py-2 text-xs leading-relaxed text-ink focus:border-lapis focus:outline-none"
                    />
                  </div>
                )}

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <label className="font-medium text-ink">
                      {activeSixChapter.evidence_callout.label[lang]}
                    </label>
                    <span
                      className={`tabular-nums ${
                        activeSixChapter.evidence_callout.wordCount > 180
                          ? 'text-rose-ink font-semibold'
                          : 'text-ink-subtle'
                      }`}
                    >
                      {activeSixChapter.evidence_callout.wordCount}/180
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    value={activeSixChapter.evidence_callout.text[reviewLang]}
                    onChange={(e) =>
                      onUpdateSlotOverride(
                        activeSixChapterNum,
                        'evidence_callout',
                        e.target.value,
                      )
                    }
                    className="w-full rounded-md border border-rule bg-card px-2.5 py-2 text-xs leading-relaxed text-ink focus:border-lapis focus:outline-none"
                  />
                </div>

                {!activeSixChapter.action_7d.weeks && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <label className="font-medium text-ink">
                        {activeSixChapter.action_7d.title[lang]}
                      </label>
                      <span
                        className={`tabular-nums ${
                          activeSixChapter.action_7d.wordCount > 180
                            ? 'text-rose-ink font-semibold'
                            : 'text-ink-subtle'
                        }`}
                      >
                        {activeSixChapter.action_7d.wordCount}/180
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      value={activeSixChapter.action_7d.instruction[reviewLang]}
                      onChange={(e) =>
                        onUpdateSlotOverride(
                          activeSixChapterNum,
                          'action_7d',
                          e.target.value,
                        )
                      }
                      className="w-full rounded-md border border-rule bg-card px-2.5 py-2 text-xs leading-relaxed text-ink focus:border-lapis focus:outline-none"
                    />
                  </div>
                )}
              </div>
            ) : isCompactLike ? (
              <p className="text-[11px] text-ink-muted pt-3 border-t border-rule leading-relaxed">
                {lang === 'ar'
                  ? 'انتقل إلى صفحات الفصول (ف1 – ف6) لتحرير نصوص الجسر السردي والأدلة والتمرين مباشرة.'
                  : 'Navigate to a chapter sheet (Ch1–Ch6) to edit its narrative bridge, evidence callout, and 7-day exercise live.'}
              </p>
            ) : null}
          </aside>
        )}

      {/* Matte Desk Canvas with Live Sheet Frame */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-auto bg-[#e6e1d7] px-4 sm:px-8 py-6 sm:py-8"
        onClick={(e) => {
          if (e.target === e.currentTarget && !diagLoading) {
            onClose();
          }
        }}
      >
        <div
          className="mx-auto relative"
          style={{
            width: `${Math.round(baseWidthPx * scaleFactor)}px`,
            height: scaledHeight ? `${scaledHeight}px` : 'auto',
          }}
        >
          <div
            ref={sheetMeasureRef}
            className="absolute top-0 left-0"
            dir={isResend ? 'ltr' : reviewLang === 'ar' ? 'rtl' : 'ltr'}
            style={{
              width: `${baseWidthPx}px`,
              transform: `scale(${scaleFactor})`,
              transformOrigin: 'top left',
            }}
          >
            {isResend ? (
              <div className="space-y-4">
                {/* Envelope Summary Strip */}
                <div className="bg-paper border border-rule rounded-lg p-4 text-xs text-ink space-y-2 book-sheet">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-2">
                    <span className="font-bold text-lapis">
                      POST /api/diagnostics/resend-pdf
                    </span>
                    <span className="inline-flex items-center gap-1 text-sage font-medium">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {lang === 'ar' ? 'جلسة مالك موثّقة' : 'Owner Bearer Session'}
                    </span>
                  </div>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[11px]">
                    <div className="flex gap-2">
                      <dt className="text-ink-muted shrink-0">To:</dt>
                      <dd className="font-medium text-ink break-all">
                        OWNER_ALERT_EMAIL (fallback: one497303@gmail.com)
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="text-ink-muted shrink-0">Attachment:</dt>
                      <dd className="font-medium text-ink tabular-nums">
                        diagnostic-sample.pdf ({diagnosticByteLength} bytes)
                      </dd>
                    </div>
                    <div className="sm:col-span-2 flex gap-2">
                      <dt className="text-ink-muted shrink-0">Subject:</dt>
                      <dd className="font-medium text-ink">
                        [Diagnostic] Validated PDF Submission Test
                      </dd>
                    </div>
                  </dl>
                  <p className="text-[11px] text-ink-muted pt-1 leading-relaxed">
                    {lang === 'ar'
                      ? 'يتجاوز هذا الفحص Turnstile فقط للمالك الموثّق مع استمرار التحقق من ترويسة %PDF-1.4 ووسم %%EOF، وبفاصل زمني 60 ثانية على الخادم.'
                      : 'Turnstile is bypassed strictly for verified owner sessions while %PDF-1.4 header and %%EOF validation remain enforced with a 60-second server cooldown.'}
                  </p>
                </div>

                {/* US Letter Minimal PDF Sheet Mock */}
                <div className="bg-white border border-rule-strong book-sheet w-full aspect-[612/792] p-10 flex flex-col justify-between text-[#555b65]">
                  <div className="flex items-center justify-between text-[11px] border-b border-dashed border-rule pb-3 font-mono">
                    <span>diagnostic-sample.pdf</span>
                    <span>Page 1 of 1 · MediaBox [0 0 612 792]</span>
                  </div>

                  <div className="my-auto text-center space-y-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface border border-rule text-lapis">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-ink">
                        Minimal Validated PDF Sheet (Blank Canvas)
                      </p>
                      <p className="text-xs text-ink-muted max-w-sm mx-auto leading-relaxed">
                        This probe intentionally sends a lightweight single-page blank
                        US Letter PDF to verify Resend attachment delivery without
                        sending real reader data.
                      </p>
                    </div>
                    <pre className="text-left text-[10px] leading-relaxed font-mono bg-[#f7f5f0] border border-[#e2ddd2] rounded p-3 max-w-md mx-auto overflow-x-auto text-[#1f3a3d]">
                      {DIAGNOSTIC_SAMPLE_PDF_TEXT}
                    </pre>
                  </div>

                  <div className="flex items-center justify-between text-[10px] border-t border-dashed border-rule pt-3 font-mono">
                    <span>Header: %PDF-1.4 · Verified</span>
                    <span>Trailer: %%EOF · {diagnosticByteLength} bytes</span>
                  </div>
                </div>
              </div>
            ) : isCompactLike ? (
              <div className="bg-white book-sheet rounded-sm overflow-hidden [print-color-adjust:exact] [-webkit-print-color-adjust:exact]">
                <CompactSixChapterBook
                  lang={reviewLang}
                  fullName={fullName}
                  bookPhrase={bookPhrase}
                  bookStartDate={bookStartDate}
                  chapters={chapters}
                  pack={sixChapterPack}
                  mode="preview"
                  activePage={currentSheetNum}
                  demographics={activeDemographics}
                  answers={answers}
                />
              </div>
            ) : (
              <div className="space-y-3">
                {currentChapterCompletion &&
                  currentChapterCompletion.status !== 'completed' && (
                    <div className="rounded-md border border-bronze/40 bg-bronze-soft px-3.5 py-2 text-[11px] leading-relaxed text-ink flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-bronze">
                        {lang === 'ar'
                          ? `تنبيه الفصل: ${getChapterCompletionLabel(currentChapterCompletion.status, 'ar')} (${currentChapterCompletion.reviewedCount}/${currentChapterCompletion.totalQuestions})`
                          : `Chapter Status: ${getChapterCompletionLabel(currentChapterCompletion.status, 'en')} (${currentChapterCompletion.reviewedCount}/${currentChapterCompletion.totalQuestions})`}
                      </span>
                      <span className="text-ink-muted">
                        {currentChapterCompletion.status === 'intro_only'
                          ? lang === 'ar'
                            ? 'يُصدَّر هذا الفصل بصيغة قراءة تمهيدية فقط.'
                            : 'Exports as introductory reading only.'
                          : lang === 'ar'
                            ? 'يحتوي على إجابات جزئية محفوظة فقط.'
                            : 'Contains partial recorded responses only.'}
                      </span>
                    </div>
                  )}
                <div className="bg-white border border-rule-strong book-sheet rounded-sm overflow-hidden">
                  <BookPageRenderer
                    page={currentFullPageObj}
                    lang={reviewLang}
                    fullName={fullName}
                    bookPhrase={bookPhrase}
                    bookStartDate={bookStartDate}
                    chapters={chapters}
                    scores={scores}
                    answers={answers}
                    notes={notes}
                    precomputedExtended={extendedScoring}
                    precomputedMerged={mergedProfile}
                    precomputedSixPack={sixChapterPack}
                    demographics={activeDemographics}
                    cohortMatrixVersion={activeMatrixVersion}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      </div>

      {/* Bottom Confirm / Cancel Action Bar */}
      <div className="bg-paper border-t border-rule px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-xs text-ink-muted tabular-nums">{footerMeta}</p>
          {isResend && diagStatus && (
            <p
              role="status"
              className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                diagStatus.ok ? 'text-sage' : 'text-rose-ink'
              }`}
            >
              {diagStatus.ok ? (
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{diagStatus.message}</span>
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            disabled={diagLoading}
            className="px-4 py-2 text-xs font-medium bg-card border border-rule-strong hover:border-ink rounded-md text-ink disabled:opacity-40 cursor-pointer"
          >
            {isResend && diagStatus
              ? lang === 'ar'
                ? 'إغلاق'
                : 'Close'
              : lang === 'ar'
                ? 'إلغاء'
                : 'Cancel'}
          </button>
          <button
            ref={confirmButtonRef}
            type="button"
            onClick={handleConfirm}
            disabled={diagLoading}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-lapis hover:bg-lapis-hover rounded-md disabled:opacity-50 cursor-pointer whitespace-nowrap"
          >
            {confirmIcon}
            <span>{confirmLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
