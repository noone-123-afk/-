import { ArrowLeft, ArrowRight, Lock, ShieldAlert, Sparkles } from 'lucide-react';
import { EXTENDED_AXES_META } from '../data/extendedBattery';
import type { ExtendedAxisId, Language } from '../types/platform';
import type { ScoringOutputJson } from '../utils/extendedScoring';

interface ParadoxTeaserCardProps {
  lang: Language;
  scoring: ScoringOutputJson;
  onStartExtended?: () => void;
  onGoToOrder?: () => void;
}

const AXIS_TENSION_COPY: Record<ExtendedAxisId, { ar: string; en: string }> = {
  EC: {
    ar: 'الوعي المبكّر ببيئة التشكّل',
    en: 'early awareness of formative atmosphere',
  },
  EM: {
    ar: 'كتمان الاحتياج العاطفي وتقليل حجمه',
    en: 'quietly minimizing emotional needs',
  },
  PR: {
    ar: 'شدّة الاعتماد على النفس ورفع سقف التحمّل',
    en: 'high self-reliance and carrying heavy load',
  },
  TS: {
    ar: 'اليقظة العالية تجاه التغيّر والمفاجأة',
    en: 'heightened vigilance toward sudden shifts',
  },
  AB: {
    ar: 'الخوف الهادئ من الفقد أو تغيّر القرب',
    en: 'quiet sensitivity to distance or loss',
  },
  DS: {
    ar: 'السرعة في الحذر وحماية المسافة الآمنة',
    en: 'protecting safety through guarded distance',
  },
};

export function ParadoxTeaserCard({
  lang,
  scoring,
  onStartExtended,
  onGoToOrder,
}: ParadoxTeaserCardProps) {
  const DirArrow = lang === 'ar' ? ArrowLeft : ArrowRight;
  const answeredExtended = scoring.completion.answeredCount;
  const totalExtended = scoring.completion.totalItems;
  const rankedWithData = scoring.priority_ranking.filter(
    (axis) => scoring.axes[axis]?.mean !== null,
  );

  const hasEnoughForParadox = rankedWithData.length >= 2;
  const top1: ExtendedAxisId = rankedWithData[0] ?? 'EM';
  const top2: ExtendedAxisId = rankedWithData[1] ?? 'PR';
  const meta1 = EXTENDED_AXES_META[top1];
  const meta2 = EXTENDED_AXES_META[top2];
  const mean1 = scoring.axes[top1]?.mean ?? null;
  const mean2 = scoring.axes[top2]?.mean ?? null;
  const pct1 = mean1 !== null ? Math.round(((mean1 - 1) / 4) * 100) : 0;
  const pct2 = mean2 !== null ? Math.round(((mean2 - 1) / 4) * 100) : 0;
  const safetyTriggered = scoring.safety_gate.triggered;

  return (
    <div className="bg-gradient-to-br from-[#1f3a3d] to-[#142628] text-white rounded-2xl p-6 sm:p-8 border border-[#b88b4a]/35 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-[#d4b072]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {lang === 'ar'
                ? 'معاينة تشويقية — مفارقة أعلى محورين لديك'
                : 'Teaser Preview — Your Top-2 Axes Paradox'}
            </span>
          </div>
          <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white leading-snug">
            {hasEnoughForParadox
              ? lang === 'ar'
                ? `بين «${meta1.label.ar}» و«${meta2.label.ar}»`
                : `Between ${meta1.label.en} & ${meta2.label.en}`
              : lang === 'ar'
                ? 'اكتشف المفارقة المركزية في طريقتك للحماية والتكيّف'
                : 'Uncover the Central Paradox in How You Protect & Adapt'}
          </h3>
        </div>
        <div className="text-xs text-[#d7e0e1] tabular-nums bg-white/10 border border-white/15 rounded-lg px-3 py-1.5 shrink-0">
          {lang === 'ar'
            ? `البطارية الموسّعة: ${answeredExtended} / ${totalExtended}`
            : `Extended: ${answeredExtended} / ${totalExtended}`}
        </div>
      </div>

      {hasEnoughForParadox ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { axis: top1, meta: meta1, mean: mean1, pct: pct1 },
              { axis: top2, meta: meta2, mean: mean2, pct: pct2 },
            ].map((item) => (
              <div
                key={item.axis}
                className="bg-white/8 border border-white/12 rounded-xl p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-white truncate">
                    {item.axis} — {item.meta.label[lang]}
                  </span>
                  <span className="font-bold text-[#d4b072] tabular-nums shrink-0">
                    {item.mean !== null ? `${item.mean.toFixed(2)}/5` : '—'}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#b88b4a] transition-all duration-300"
                    style={{ width: `${Math.max(8, Math.min(100, item.pct))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {safetyTriggered ? (
            <div className="bg-[#4b232a]/60 border border-[#e2c1c7]/35 rounded-xl p-4 flex items-start gap-3 text-xs leading-relaxed text-[#f8ecef]">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#f2b5bf]" />
              <p>
                {lang === 'ar'
                  ? 'رصد النظام عبارة تستحق رعاية لطيفة. نكتفي هنا بالتوجيه الهادئ دون تحليل أعمق، ويُنصح بمشاركة ما تشعر به مع مختص نفسي مرخّص أو شخص موثوق.'
                  : 'We detected wording that deserves gentle care. Rather than offering deeper interpretation here, please consider sharing how you feel with a licensed professional or trusted person.'}
              </p>
            </div>
          ) : (
            <p className="text-sm leading-relaxed text-[#e6ecec]">
              {lang === 'ar'
                ? `تُظهر إجاباتك حتى الآن تقاطعاً مثيراً للاهتمام بين ${AXIS_TENSION_COPY[top1].ar} و${AXIS_TENSION_COPY[top2].ar}. في نسخة الكتاب المخصّصة نربط هذا التقاطع بسياق النشأة، مؤشر الاتساق (VL)، وتمارين عملية لسبعة أيام وثلاثين يوماً — دون أحكام أو تشخيص.`
                : `Your current answers point to an intriguing interplay between ${AXIS_TENSION_COPY[top1].en} and ${AXIS_TENSION_COPY[top2].en}. Inside your personalized book, we bridge this pattern with early context, your consistency indicator (VL), and concrete 7-day and 30-day steps — without labels or diagnosis.`}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/15">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#c7d3d4]">
              <Lock className="w-3.5 h-3.5 text-[#d4b072]" />
              {lang === 'ar'
                ? 'تُسلَّم النسخة الكاملة فقط بعد التواصل عبر الرقم أو البريد الإلكتروني وتأكيد الدفع ($10).'
                : 'The full book is released only after contacting via phone or email and confirming payment ($10).'}
            </span>
            {onGoToOrder && (
              <button
                type="button"
                onClick={onGoToOrder}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#b88b4a] hover:bg-[#a67b3c] text-[#142628] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>
                  {lang === 'ar'
                    ? 'افتح خريطة الكتاب الكاملة ($10)'
                    : 'Unlock Full Book Map ($10)'}
                </span>
                <DirArrow className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-[#e6ecec] max-w-2xl">
            {lang === 'ar'
              ? 'أجب على بندين على الأقل من محورين مختلفين في البطارية الموسّعة (EC, EM, PR, TS, AB, DS) ليظهر لك هنا تلخيص تشويقي فوري لنقطة التوتر المركزية بين أعلى محورين لديك.'
              : 'Answer at least one item across two axes in the Extended Battery (EC, EM, PR, TS, AB, DS) to unlock an instant teaser snapshot of the tension between your top two axes.'}
          </p>
          {onStartExtended && (
            <button
              type="button"
              onClick={onStartExtended}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#b88b4a] hover:bg-[#a67b3c] text-[#142628] rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>
                {lang === 'ar'
                  ? 'ابدأ البطارية الموسّعة (64 بنداً)'
                  : 'Start Extended Battery (64 Items)'}
              </span>
              <DirArrow className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
