import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  RotateCcw,
  Search,
  ShieldCheck,
  Table2,
} from 'lucide-react';
import type { Language } from '../types/platform';
import {
  FINAL_PREPRINT_CHECKLIST_SECTIONS,
  TOTAL_PREPRINT_CHECKLIST_ITEMS,
  UNIFIED_AUDIT_EXECUTION_NOTES,
  UNIFIED_EDITION_AUDIT_MATRIX,
  UNIFIED_WISDOM_BANK_64,
  UNIFIED_WISDOM_CATEGORY_META,
  type AuditRowStatus,
  type YouthWisdomCategory,
} from '../data/unifiedAuditLibrary';

const STORAGE_KEY = 'dy_owner_preprint_checks_v1';

interface StoredPrePrintState {
  checked: Record<string, boolean>;
  reviewerName: string;
  printApprover: string;
  reviewDate: string;
  editionVersion: string;
}

const DEFAULT_STATE: StoredPrePrintState = {
  checked: {},
  reviewerName: '',
  printApprover: '',
  reviewDate: new Date().toISOString().slice(0, 10),
  editionVersion: 'v2.0',
};

function loadStoredState(): StoredPrePrintState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredPrePrintState>;
    return {
      checked: parsed.checked && typeof parsed.checked === 'object' ? parsed.checked : {},
      reviewerName: typeof parsed.reviewerName === 'string' ? parsed.reviewerName : '',
      printApprover: typeof parsed.printApprover === 'string' ? parsed.printApprover : '',
      reviewDate:
        typeof parsed.reviewDate === 'string' && parsed.reviewDate
          ? parsed.reviewDate
          : DEFAULT_STATE.reviewDate,
      editionVersion:
        typeof parsed.editionVersion === 'string' && parsed.editionVersion
          ? parsed.editionVersion
          : DEFAULT_STATE.editionVersion,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function getStatusBadgeClass(status: AuditRowStatus): string {
  if (status === 'aligned') return 'bg-sage-soft border-sage/35 text-sage';
  if (status === 'adult_precision_upgrade') return 'bg-lapis-soft border-lapis/30 text-lapis';
  return 'bg-bronze-soft border-bronze/35 text-bronze';
}

interface OwnerAuditPanelProps {
  lang: Language;
}

export function OwnerAuditPanel({ lang }: OwnerAuditPanelProps) {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'matrix' | 'checklist' | 'bank'>('matrix');
  const [state, setState] = useState<StoredPrePrintState>(loadStoredState);
  const [catFilter, setCatFilter] = useState<'all' | YouthWisdomCategory>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors inside owner browser
    }
  }, [state]);

  const checkedCount = useMemo(
    () => Object.values(state.checked).filter(Boolean).length,
    [state.checked],
  );
  const pct = Math.round((checkedCount / TOTAL_PREPRINT_CHECKLIST_ITEMS) * 100);

  const filteredBank = useMemo(() => {
    const q = search.trim().toLowerCase();
    return UNIFIED_WISDOM_BANK_64.filter((item) => {
      if (catFilter !== 'all' && item.category !== catFilter) return false;
      if (!q) return true;
      return (
        item.text[lang].toLowerCase().includes(q) ||
        item.attribution[lang].toLowerCase().includes(q)
      );
    });
  }, [catFilter, lang, search]);

  const toggleItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      checked: { ...prev.checked, [id]: !prev.checked[id] },
    }));
  };

  return (
    <div className="bg-card border border-rule rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full px-5 py-4 flex flex-wrap items-center justify-between gap-3 bg-surface/60 hover:bg-surface transition-colors text-start cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-lg bg-lapis-soft border border-lapis/25 text-lapis flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </span>
          <div>
            <div className="font-editorial text-base font-bold text-ink">
              {lang === 'ar'
                ? 'مركز التدقيق العلمي والاعتماد النهائي (18–25 | 26–59 | +60)'
                : 'Scientific Audit & Pre-Print Sign-Off Center (18–25 | 26–59 | 60+)'}
            </div>
            <p className="text-[11px] text-ink-muted">
              {lang === 'ar'
                ? `مصفوفة التناسق الموحّدة · قائمة التحقق قبل الطباعة (${checkedCount}/${TOTAL_PREPRINT_CHECKLIST_ITEMS}) · بنك الأقوال الموحّد (64 بنداً)`
                : `Unified audit matrix · Pre-print checklist (${checkedCount}/${TOTAL_PREPRINT_CHECKLIST_ITEMS}) · Unified wisdom bank (64 items)`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-lapis font-medium">
          <span className="tabular-nums px-2 py-0.5 rounded bg-card border border-rule text-ink-muted">
            {pct}%
          </span>
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {open && (
        <div className="p-5 sm:p-6 space-y-5 border-t border-rule">
          {/* Sub-navigation */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              {
                id: 'matrix' as const,
                icon: Table2,
                label:
                  lang === 'ar'
                    ? 'مصفوفة التدقيق الموحّدة'
                    : 'Unified Audit Matrix',
              },
              {
                id: 'checklist' as const,
                icon: ClipboardCheck,
                label:
                  lang === 'ar'
                    ? `قائمة التحقق النهائية (${checkedCount}/${TOTAL_PREPRINT_CHECKLIST_ITEMS})`
                    : `Pre-Print Checklist (${checkedCount}/${TOTAL_PREPRINT_CHECKLIST_ITEMS})`,
              },
              {
                id: 'bank' as const,
                icon: BookOpen,
                label:
                  lang === 'ar'
                    ? `بنك الأقوال الموحّد (${UNIFIED_WISDOM_BANK_64.length})`
                    : `Wisdom Bank (${UNIFIED_WISDOM_BANK_64.length})`,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'bg-lapis text-white border-lapis'
                      : 'bg-paper text-ink-muted border-rule hover:border-lapis hover:text-ink'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* 1. Unified Audit Matrix */}
          {activeTab === 'matrix' && (
            <div className="space-y-4">
              <div className="overflow-x-auto border border-rule rounded-xl">
                <table className="w-full text-xs text-start border-collapse min-w-[880px]">
                  <thead className="bg-surface text-ink border-b border-rule">
                    <tr>
                      <th className="py-2.5 px-3 font-semibold text-start">
                        {lang === 'ar' ? 'الوحدة / الفصل' : 'Unit / Chapter'}
                      </th>
                      <th className="py-2.5 px-3 font-semibold text-start">
                        {lang === 'ar' ? 'الشباب (18–25)' : 'Youth (18–25)'}
                      </th>
                      <th className="py-2.5 px-3 font-semibold text-start">
                        {lang === 'ar' ? 'الراشدون (26–59)' : 'Adults (26–59)'}
                      </th>
                      <th className="py-2.5 px-3 font-semibold text-start">
                        {lang === 'ar' ? 'كبار السن (+60)' : 'Older Adults (60+)'}
                      </th>
                      <th className="py-2.5 px-3 font-semibold text-start">
                        {lang === 'ar' ? 'قاعدة التصحيح والتحويل' : 'Scoring & Conversion Rule'}
                      </th>
                      <th className="py-2.5 px-3 font-semibold text-start">
                        {lang === 'ar' ? 'الحالة' : 'Status'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule bg-card">
                    {UNIFIED_EDITION_AUDIT_MATRIX.map((row) => (
                      <tr key={row.id} className="hover:bg-paper/70">
                        <td className="py-2.5 px-3 font-semibold text-ink whitespace-nowrap">
                          {row.unit[lang]}
                        </td>
                        <td className="py-2.5 px-3 text-ink-muted">{row.youthSpec[lang]}</td>
                        <td className="py-2.5 px-3 text-ink-muted">{row.adultSpec[lang]}</td>
                        <td className="py-2.5 px-3 text-ink-muted">{row.olderAdultSpec[lang]}</td>
                        <td className="py-2.5 px-3 text-ink-muted">{row.scoringRule[lang]}</td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <span
                            className={`inline-block px-2 py-0.5 rounded border text-[11px] font-medium ${getStatusBadgeClass(row.status)}`}
                          >
                            {row.statusLabel[lang]}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-bronze/35 bg-bronze-soft/45 p-4 space-y-2 text-xs text-ink">
                <div className="font-bold text-bronze">
                  {lang === 'ar'
                    ? 'ملاحظتان تنفيذيتان قبل النشر'
                    : 'Two Pre-Publication Execution Notes'}
                </div>
                <ul className="list-disc list-inside space-y-1 text-ink-muted leading-relaxed">
                  {UNIFIED_AUDIT_EXECUTION_NOTES.map((note, idx) => (
                    <li key={idx}>{note[lang]}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* 2. Final Pre-Print Checklist */}
          {activeTab === 'checklist' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-surface border border-rule rounded-xl px-4 py-3 text-xs">
                <div className="space-y-1 flex-1 min-w-[200px]">
                  <div className="flex items-center justify-between font-semibold text-ink">
                    <span>
                      {lang === 'ar'
                        ? 'تقدّم الاعتماد النهائي قبل الطباعة'
                        : 'Final Pre-Print Approval Progress'}
                    </span>
                    <span className="tabular-nums text-lapis">
                      {checkedCount} / {TOTAL_PREPRINT_CHECKLIST_ITEMS} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-paper border border-rule overflow-hidden">
                    <div
                      className="h-full bg-sage transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setState({ ...DEFAULT_STATE, reviewDate: new Date().toISOString().slice(0, 10) })}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-rule bg-card text-ink-muted hover:text-ink cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'تصفير' : 'Reset'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {FINAL_PREPRINT_CHECKLIST_SECTIONS.map((sec) => (
                  <div
                    key={sec.id}
                    className="rounded-xl border border-rule bg-paper/60 p-4 space-y-3"
                  >
                    <h3 className="text-xs font-bold text-ink border-b border-rule pb-2">
                      {sec.title[lang]}
                    </h3>
                    <div className="space-y-2.5">
                      {sec.items.map((item) => {
                        const done = Boolean(state.checked[item.id]);
                        return (
                          <label
                            key={item.id}
                            className="flex items-start gap-2.5 text-xs cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={done}
                              onChange={() => toggleItem(item.id)}
                              className="sr-only"
                            />
                            <span
                              className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                                done
                                  ? 'bg-sage border-sage text-white'
                                  : 'bg-card border-rule-strong text-transparent'
                              }`}
                            >
                              <Check className="w-3 h-3" />
                            </span>
                            <span className="space-y-0.5">
                              <span
                                className={`block font-semibold ${
                                  done ? 'text-sage line-through' : 'text-ink'
                                }`}
                              >
                                {item.label[lang]}
                              </span>
                              <span className="block text-[11px] leading-relaxed text-ink-muted">
                                {item.action[lang]}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Sign-off metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-rule text-xs">
                <label className="space-y-1">
                  <span className="text-ink-muted">
                    {lang === 'ar' ? 'اعتماد المراجعة العلمية' : 'Scientific Review Sign-Off'}
                  </span>
                  <input
                    type="text"
                    value={state.reviewerName}
                    onChange={(e) => setState((p) => ({ ...p, reviewerName: e.target.value }))}
                    className="w-full rounded-md border border-rule bg-paper px-3 py-1.5 text-ink focus:border-lapis focus:outline-none"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-ink-muted">
                    {lang === 'ar' ? 'اعتماد الإخراج والطباعة' : 'Production / Print Approval'}
                  </span>
                  <input
                    type="text"
                    value={state.printApprover}
                    onChange={(e) => setState((p) => ({ ...p, printApprover: e.target.value }))}
                    className="w-full rounded-md border border-rule bg-paper px-3 py-1.5 text-ink focus:border-lapis focus:outline-none"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-ink-muted">
                    {lang === 'ar' ? 'التاريخ' : 'Date'}
                  </span>
                  <input
                    type="date"
                    dir="ltr"
                    value={state.reviewDate}
                    onChange={(e) => setState((p) => ({ ...p, reviewDate: e.target.value }))}
                    className="w-full rounded-md border border-rule bg-paper px-3 py-1.5 text-ink focus:border-lapis focus:outline-none"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-ink-muted">
                    {lang === 'ar' ? 'رقم الإصدار' : 'Edition Version'}
                  </span>
                  <input
                    type="text"
                    dir="ltr"
                    value={state.editionVersion}
                    onChange={(e) => setState((p) => ({ ...p, editionVersion: e.target.value }))}
                    className="w-full rounded-md border border-rule bg-paper px-3 py-1.5 text-ink focus:border-lapis focus:outline-none"
                  />
                </label>
              </div>
            </div>
          )}

          {/* 3. Unified 64-Item Wisdom Bank Browser */}
          {activeTab === 'bank' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setCatFilter('all')}
                    className={`px-2.5 py-1 rounded-md border cursor-pointer ${
                      catFilter === 'all'
                        ? 'bg-lapis text-white border-lapis'
                        : 'bg-paper text-ink-muted border-rule hover:border-lapis'
                    }`}
                  >
                    {lang === 'ar' ? `الكل (${UNIFIED_WISDOM_BANK_64.length})` : `All (${UNIFIED_WISDOM_BANK_64.length})`}
                  </button>
                  {UNIFIED_WISDOM_CATEGORY_META.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCatFilter(cat.id)}
                      className={`px-2.5 py-1 rounded-md border cursor-pointer ${
                        catFilter === cat.id
                          ? 'bg-lapis text-white border-lapis'
                          : 'bg-paper text-ink-muted border-rule hover:border-lapis'
                      }`}
                    >
                      {cat.label[lang]} ({cat.expectedCount})
                    </button>
                  ))}
                </div>
                <div className="relative min-w-[210px]">
                  <Search className="w-3.5 h-3.5 text-ink-subtle absolute start-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={lang === 'ar' ? 'ابحث في البنك...' : 'Search bank...'}
                    className="w-full rounded-md border border-rule bg-paper ps-8 pe-3 py-1.5 text-xs text-ink focus:border-lapis focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pe-1">
                {filteredBank.map((entry, idx) => (
                  <div
                    key={entry.id}
                    className="rounded-lg border border-rule bg-paper/70 p-3 space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-lapis">
                        #{idx + 1} · {entry.attribution[lang]}
                      </span>
                      <span className="text-[10px] text-bronze px-1.5 py-0.5 rounded bg-bronze-soft border border-bronze/25">
                        {entry.focus}
                      </span>
                    </div>
                    <p className="text-ink leading-relaxed">{entry.text[lang]}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
