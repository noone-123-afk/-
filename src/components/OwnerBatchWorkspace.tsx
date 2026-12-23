import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Eye,
  Search,
  ShieldAlert,
  Trash2,
  Upload,
} from 'lucide-react';
import type { Language, UserState } from '../types/platform';
import type { SixChapterOverrides } from '../utils/sixChapterOverrides';

export type OrderQueueStatus = 'new' | 'in_review' | 'ready' | 'sent';

export interface OrderQaChecks {
  paymentConfirmed: boolean;
  coverChecked: boolean;
  chaptersChecked: boolean;
  pdfInspected: boolean;
}

export interface QueuedOrderItem {
  id: string;
  bookRef: string;
  order: UserState;
  status: OrderQueueStatus;
  qaChecks: OrderQaChecks;
  internalNotes: string;
  slotOverrides: SixChapterOverrides;
  editedSlotsCount: number;
  safetyFlag: boolean;
  completionPercent: number;
  importedAt: string;
  lastExportedAt?: string;
}

interface OwnerBatchWorkspaceProps {
  lang: Language;
  queue: QueuedOrderItem[];
  activeQueueId: string | null;
  onSelectOrder: (id: string) => void;
  onRemoveOrder: (id: string) => void;
  onUpdateStatus: (id: string, status: OrderQueueStatus) => void;
  onQuickPreviewOrder: (id: string) => void;
  onExportBatchReport: () => void;
  onImportFiles: React.ChangeEventHandler<HTMLInputElement>;
  onLoadSample: () => void;
  importError: string;
}

const STATUS_LABELS: Record<OrderQueueStatus, { ar: string; en: string }> = {
  new: { ar: 'جديد', en: 'New' },
  in_review: { ar: 'قيد المراجعة', en: 'In Review' },
  ready: { ar: 'جاهز للإرسال', en: 'Ready' },
  sent: { ar: 'تم الإرسال', en: 'Sent' },
};

const STATUS_STYLE: Record<OrderQueueStatus, string> = {
  new: 'bg-surface border-rule text-ink-muted',
  in_review: 'bg-bronze-soft border-bronze/35 text-bronze',
  ready: 'bg-lapis-soft border-lapis/30 text-lapis',
  sent: 'bg-sage-soft border-sage/30 text-sage',
};

function countChecked(qa: OrderQaChecks): number {
  return (
    Number(qa.paymentConfirmed) +
    Number(qa.coverChecked) +
    Number(qa.chaptersChecked) +
    Number(qa.pdfInspected)
  );
}

export function OwnerBatchWorkspace({
  lang,
  queue,
  activeQueueId,
  onSelectOrder,
  onRemoveOrder,
  onUpdateStatus,
  onQuickPreviewOrder,
  onExportBatchReport,
  onImportFiles,
  onLoadSample,
  importError,
}: OwnerBatchWorkspaceProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | OrderQueueStatus>('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const out = { all: queue.length, new: 0, in_review: 0, ready: 0, sent: 0 };
    for (const item of queue) {
      out[item.status] += 1;
    }
    return out;
  }, [queue]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return queue.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!needle) return true;
      return (
        item.order.fullName.toLowerCase().includes(needle) ||
        item.bookRef.toLowerCase().includes(needle) ||
        (item.order.contactInfo ?? '').toLowerCase().includes(needle) ||
        item.internalNotes.toLowerCase().includes(needle)
      );
    });
  }, [query, queue, statusFilter]);

  return (
    <div className="bg-surface border border-rule rounded-2xl p-6 sm:p-7 space-y-5">
      {/* Header & Multi-File Import Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-rule pb-4">
        <div className="space-y-1 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-ink">
              {lang === 'ar'
                ? '1. مساحة عمل الطلبات والمراجعة الجماعية (داخل المتصفح فقط)'
                : '1. Batch QA Queue & Review Workspace (In-Memory Only)'}
            </h2>
          </div>
          <p className="text-xs leading-relaxed text-ink-muted">
            {lang === 'ar'
              ? 'استورد ملف JSON واحد أو عدة ملفات معاً للتبديل السريع بين الطلبات، وتتبع حالة المراجعة ($10)، وحفظ الملاحظات الداخلية وتعديلات الفصول طوال الجلسة دون رفع أي بيانات للخادم.'
              : 'Import one or multiple customer JSON files at once to switch between orders, track QA status, keep owner-only notes, and preserve live text edits during this session — zero data leaves your browser.'}
          </p>
          {importError && <p className="text-xs text-rose-ink">{importError}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <label className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-lapis hover:bg-lapis-hover rounded-md cursor-pointer whitespace-nowrap">
            <Upload className="w-3.5 h-3.5" />
            <span>
              {lang === 'ar' ? 'استيراد ملفات JSON (متعدد)' : 'Import JSON File(s)'}
            </span>
            <input
              type="file"
              accept="application/json,.json"
              multiple
              onChange={onImportFiles}
              className="sr-only"
            />
          </label>
          <button
            type="button"
            onClick={onLoadSample}
            className="px-3.5 py-2.5 text-xs font-medium bg-card border border-rule-strong hover:border-lapis rounded-md text-ink whitespace-nowrap cursor-pointer"
          >
            {lang === 'ar' ? 'تحميل نموذج (usr_001)' : 'Load Sample (usr_001)'}
          </button>
          {queue.length > 0 && (
            <button
              type="button"
              onClick={onExportBatchReport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium bg-card border border-rule rounded-md text-lapis hover:border-lapis whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>
                {lang === 'ar' ? 'تصدير تقرير QA' : 'Export QA Report'}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Queue KPI Tabs & Search */}
      {queue.length > 0 ? (
        <>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: lang === 'ar' ? 'الكل' : 'All' },
                  { id: 'new', label: STATUS_LABELS.new[lang] },
                  { id: 'in_review', label: STATUS_LABELS.in_review[lang] },
                  { id: 'ready', label: STATUS_LABELS.ready[lang] },
                  { id: 'sent', label: STATUS_LABELS.sent[lang] },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                    statusFilter === tab.id
                      ? 'bg-card border-lapis text-lapis'
                      : 'bg-paper border-rule text-ink-muted hover:text-ink'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="tabular-nums text-[11px] opacity-80">
                    ({counts[tab.id]})
                  </span>
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-64">
              <Search className="w-3.5 h-3.5 text-ink-subtle absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'بحث بالاسم أو رمز DY-...'
                    : 'Search name or DY- ref...'
                }
                className="w-full ps-8 pe-3 py-1.5 text-xs rounded-md border border-rule bg-card text-ink placeholder:text-ink-subtle focus:border-lapis focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto bg-card border border-rule rounded-xl">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="bg-paper border-b border-rule text-ink-muted">
                  <th className="px-3.5 py-2.5 text-start font-medium">
                    {lang === 'ar' ? 'الطلب / القارئ' : 'Order / Reader'}
                  </th>
                  <th className="px-3 py-2.5 text-start font-medium whitespace-nowrap">
                    {lang === 'ar' ? 'الحالة' : 'Status'}
                  </th>
                  <th className="px-3 py-2.5 text-start font-medium whitespace-nowrap">
                    {lang === 'ar' ? 'فحص QA' : 'QA'}
                  </th>
                  <th className="px-3 py-2.5 text-start font-medium whitespace-nowrap">
                    {lang === 'ar' ? 'التعديلات' : 'Edits'}
                  </th>
                  <th className="px-3 py-2.5 text-start font-medium whitespace-nowrap">
                    {lang === 'ar' ? 'آخر تصدير' : 'Last Export'}
                  </th>
                  <th className="px-3.5 py-2.5 text-end font-medium whitespace-nowrap">
                    {lang === 'ar' ? 'إجراءات' : 'Actions'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-6 text-center text-ink-muted">
                      {lang === 'ar'
                        ? 'لا توجد طلبات مطابقة للتصفية الحالية.'
                        : 'No orders match the current filter.'}
                    </td>
                  </tr>
                ) : (
                  filtered.map((item) => {
                    const isSelected = item.id === activeQueueId;
                    const qaDone = countChecked(item.qaChecks);
                    return (
                      <tr
                        key={item.id}
                        onClick={() => onSelectOrder(item.id)}
                        className={`transition-colors cursor-pointer ${
                          isSelected ? 'bg-lapis-soft/55' : 'hover:bg-paper'
                        }`}
                      >
                        <td className="px-3.5 py-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-ink">
                              {item.order.fullName.trim() ||
                                (lang === 'ar' ? 'بدون اسم' : 'Unnamed')}
                            </span>
                            {item.safetyFlag && (
                              <span
                                title={
                                  lang === 'ar'
                                    ? 'تم تفعيل بوابة الأمان'
                                    : 'Safety Gate Triggered'
                                }
                                className="inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded bg-rose-soft text-rose-ink border border-rose-ink/20"
                              >
                                <ShieldAlert className="w-3 h-3" />
                                {lang === 'ar' ? 'أمان' : 'Safety'}
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-subtle tabular-nums mt-0.5">
                            <span>{item.bookRef}</span>
                            <span>·</span>
                            <span>{item.completionPercent}%</span>
                            {item.internalNotes.trim() && (
                              <>
                                <span>·</span>
                                <span className="text-bronze truncate max-w-[160px]">
                                  {item.internalNotes.trim()}
                                </span>
                              </>
                            )}
                          </div>
                        </td>
                        <td
                          className="px-3 py-3 whitespace-nowrap"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <select
                            value={item.status}
                            aria-label={lang === 'ar' ? 'تغيير حالة الطلب' : 'Change order status'}
                            onChange={(e) =>
                              onUpdateStatus(item.id, e.target.value as OrderQueueStatus)
                            }
                            className={`text-[11px] font-medium rounded border px-2 py-1 cursor-pointer focus:outline-none focus:border-lapis ${STATUS_STYLE[item.status]}`}
                          >
                            {(['new', 'in_review', 'ready', 'sent'] as OrderQueueStatus[]).map(
                              (st) => (
                                <option key={st} value={st}>
                                  {STATUS_LABELS[st][lang]}
                                </option>
                              ),
                            )}
                          </select>
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap tabular-nums">
                          <span
                            className={`inline-flex items-center gap-1 font-medium ${
                              qaDone === 4 ? 'text-sage' : 'text-ink-muted'
                            }`}
                          >
                            {qaDone === 4 && <CheckCircle2 className="w-3.5 h-3.5" />}
                            {qaDone}/4
                          </span>
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap tabular-nums text-ink-muted">
                          {item.editedSlotsCount > 0 ? (
                            <span className="text-lapis font-medium">
                              {item.editedSlotsCount}{' '}
                              {lang === 'ar' ? 'خانات' : 'edits'}
                            </span>
                          ) : (
                            '—'
                          )}
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap tabular-nums text-ink-subtle text-[11px]">
                          {item.lastExportedAt ?? '—'}
                        </td>
                        <td
                          className="px-3.5 py-3 text-end whitespace-nowrap"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onQuickPreviewOrder(item.id)}
                              title={
                                lang === 'ar'
                                  ? 'فتح المعاينة والتحرير المباشر'
                                  : 'Open live preview & editor'
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium bg-paper border border-rule hover:border-lapis hover:text-lapis rounded cursor-pointer"
                            >
                              <Eye className="w-3 h-3" />
                              <span>{lang === 'ar' ? 'معاينة' : 'Preview'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onRemoveOrder(item.id)}
                              aria-label={lang === 'ar' ? 'إزالة من القائمة' : 'Remove from queue'}
                              className="p-1.5 text-ink-subtle hover:text-rose-ink rounded hover:bg-rose-soft cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="bg-card border border-dashed border-rule-strong rounded-xl px-5 py-6 text-center text-xs text-ink-muted">
          {lang === 'ar'
            ? 'القائمة فارغة حالياً. استورد ملف طلب عميل واحد أو عدة ملفات JSON (أو اضغط تحميل نموذج usr_001) لبدء المراجعة الجماعية.'
            : 'Queue is empty. Import one or more customer JSON order files (or click Load Sample usr_001) to start batch QA review.'}
        </div>
      )}
    </div>
  );
}
