import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Info,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import {
  AGE_COHORT_META,
  AGE_COHORT_ORDER,
  COHORT_MATRIX,
  COHORT_MATRIX_VERSION,
  findIncompatibleAnswers,
  SEX_OPTION_META,
  validateAgeForCohort,
} from '../data/cohortMatrix';
import { ParentalSupervisionBanner } from './PolicyViews';
import type {
  AgeCohort,
  ChapterDefinition,
  Language,
  LikertValue,
  SexOption,
  UserDemographics,
} from '../types/platform';

export type DemographicsSaveMode = 'keep' | 'prune_incompatible' | 'reset_all';

interface DemographicsGateViewProps {
  lang: Language;
  chapters: ChapterDefinition[];
  answers: Record<string, LikertValue>;
  initialDemographics?: UserDemographics;
  onSave: (demographics: UserDemographics, mode: DemographicsSaveMode) => void;
  onBack: () => void;
}

export function DemographicsGateView({
  lang,
  chapters,
  answers,
  initialDemographics,
  onSave,
  onBack,
}: DemographicsGateViewProps) {
  const isRtl = lang === 'ar';
  const DirArrow = isRtl ? ArrowLeft : ArrowRight;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  const [ageCohort, setAgeCohort] = useState<AgeCohort>(
    initialDemographics?.ageCohort ?? 'adult',
  );
  const [ageInput, setAgeInput] = useState<string>(
    typeof initialDemographics?.age === 'number' && Number.isFinite(initialDemographics.age)
      ? String(initialDemographics.age)
      : '',
  );
  const [sex, setSex] = useState<SexOption>(
    initialDemographics?.sex ?? 'unspecified',
  );
  const [saveMode, setSaveMode] = useState<DemographicsSaveMode>('prune_incompatible');

  const parsedAge = useMemo<number | null>(() => {
    const trimmed = ageInput.trim();
    if (!trimmed) return null;
    const num = Number(trimmed);
    return Number.isFinite(num) ? Math.round(num) : NaN;
  }, [ageInput]);

  const ageCheck = useMemo(() => {
    if (parsedAge !== null && Number.isNaN(parsedAge)) {
      return {
        ok: false as const,
        error:
          lang === 'ar'
            ? 'يرجى إدخال رقم عمر صحيح أو ترك الحقل فارغاً.'
            : 'Please enter a valid numeric age or leave it blank.',
      };
    }
    return validateAgeForCohort(ageCohort, parsedAge, lang);
  }, [ageCohort, parsedAge, lang]);

  const cohortMatrix = COHORT_MATRIX[ageCohort];
  const cohortMeta = AGE_COHORT_META[ageCohort];

  const matrixStats = useMemo(() => {
    let enabled = 0;
    let adapted = 0;
    let restricted = 0;
    for (const ch of chapters) {
      const rule = cohortMatrix.chapters[ch.id];
      if (rule?.availability === 'restricted') restricted += 1;
      else if (rule?.availability === 'adapted') adapted += 1;
      else enabled += 1;
    }
    return { enabled, adapted, restricted };
  }, [chapters, cohortMatrix]);

  const answerCount = useMemo(() => Object.keys(answers).length, [answers]);
  const cohortChangedWithAnswers =
    Boolean(initialDemographics?.confirmedAt) &&
    initialDemographics?.ageCohort !== ageCohort &&
    answerCount > 0;

  const incompatibility = useMemo(
    () => findIncompatibleAnswers(answers, chapters, ageCohort),
    [answers, chapters, ageCohort],
  );

  const showCohortChangeWarning =
    answerCount > 0 &&
    (cohortChangedWithAnswers || incompatibility.incompatibleQuestionIds.length > 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ageCheck.ok) return;

    const payload: UserDemographics = {
      ageCohort,
      age: parsedAge,
      sex,
      cohortMatrixVersion: COHORT_MATRIX_VERSION,
      confirmedAt: new Date().toISOString(),
    };

    const effectiveMode: DemographicsSaveMode = showCohortChangeWarning ? saveMode : 'keep';
    onSave(payload, effectiveMode);
  };

  return (
    <div className="max-w-4xl mx-auto px-5 md:px-8 py-10 md:py-12 space-y-8">
      {/* Top breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-lapis transition-colors cursor-pointer"
        >
          <BackArrow className="w-4 h-4" />
          <span>
            {initialDemographics?.confirmedAt
              ? lang === 'ar'
                ? 'العودة'
                : 'Back'
              : lang === 'ar'
                ? 'العودة إلى الرئيسية'
                : 'Back to Home'}
          </span>
        </button>

        <span className="text-xs font-medium text-ink-subtle tabular-nums">
          {lang === 'ar'
            ? `مصفوفة المعايير: ${COHORT_MATRIX_VERSION}`
            : `Cohort Matrix: ${COHORT_MATRIX_VERSION}`}
        </span>
      </div>

      {/* Heading */}
      <div className="space-y-2.5 max-w-2xl">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-bronze">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>
            {lang === 'ar'
              ? 'بوابة ما قبل الاختبار · الخطوة التالية بعد الرئيسية'
              : 'Pre-Assessment Gate · Step 1 Before Chapters'}
          </span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-ink">
          {lang === 'ar'
            ? 'ضبط الفئة العمرية والمعيار المرجعي'
            : 'Set Your Age Cohort & Reference Norm'}
        </h1>
        <p className="text-sm leading-relaxed text-ink-muted">
          {lang === 'ar'
            ? 'قبل فتح الأبواب والفصول، تساعدنا هذه البيانات المختصرة على اختيار مصفوفة الاختبارات المناسبة لعمرك، وضبط المعايير المرجعية ونبرة الأمثلة داخل كتابك الشخصي.'
            : 'Before opening the branches and chapters, these brief selections configure the age-appropriate test matrix, reference norms, and narrative tone for your personal book.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-7">
        {/* 1. Age Cohort Selection */}
        <section className="bg-card border border-rule rounded-2xl p-6 sm:p-7 space-y-5">
          <div className="space-y-1">
            <h2 className="font-editorial text-2xl font-bold text-ink">
              {lang === 'ar' ? '1. الفئة العمرية' : '1. Age Cohort'}
            </h2>
            <p className="text-xs text-ink-muted">
              {lang === 'ar'
                ? 'اختر الفئة الأقرب لعمرك الحالي لتفعيل الصياغة والمصفوفة المناسبة.'
                : 'Choose the cohort matching your current stage to activate appropriate wording and item rules.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {AGE_COHORT_ORDER.map((id) => {
              const meta = AGE_COHORT_META[id];
              const active = ageCohort === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setAgeCohort(id)}
                  aria-pressed={active}
                  className={`text-start rounded-xl border p-4 transition-colors cursor-pointer space-y-1.5 ${
                    active
                      ? 'bg-lapis-soft border-lapis text-ink'
                      : 'bg-paper border-rule hover:border-lapis/50 text-ink'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-ink">
                      {meta.label[lang]}
                    </span>
                    <span
                      className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                        active
                          ? 'bg-lapis border-lapis text-white'
                          : 'border-rule-strong bg-card'
                      }`}
                      aria-hidden="true"
                    >
                      {active && <Check className="w-3 h-3" />}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-bronze tabular-nums">
                    {meta.rangeLabel[lang]}
                  </div>
                  <p className="text-[11px] leading-relaxed text-ink-muted">
                    {meta.description[lang]}
                  </p>
                </button>
              );
            })}
          </div>

          {(ageCohort === 'child' || ageCohort === 'adolescent') && (
            <ParentalSupervisionBanner lang={lang} />
          )}

          {/* Optional exact age input with contradiction check */}
          <div className="pt-4 border-t border-rule grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
            <div className="sm:col-span-5 space-y-1.5">
              <label htmlFor="demographics-age" className="block text-xs font-medium text-ink">
                {lang === 'ar' ? 'العمر بالسنوات (اختياري)' : 'Exact Age in Years (Optional)'}
              </label>
              <input
                id="demographics-age"
                type="number"
                inputMode="numeric"
                min={8}
                max={110}
                value={ageInput}
                onChange={(e) => setAgeInput(e.target.value)}
                placeholder={lang === 'ar' ? `مثال: ${cohortMeta.minAge + 2}` : `e.g., ${cohortMeta.minAge + 2}`}
                aria-invalid={!ageCheck.ok}
                className={`w-full rounded-md border bg-paper px-3.5 py-2 text-sm text-ink tabular-nums focus:outline-none ${
                  ageCheck.ok
                    ? 'border-rule focus:border-lapis'
                    : 'border-rose-ink focus:border-rose-ink'
                }`}
              />
            </div>
            <div className="sm:col-span-7 sm:pt-6 text-xs leading-relaxed">
              {!ageCheck.ok ? (
                <div className="bg-rose-soft border border-rose-ink/25 rounded-lg p-3 text-rose-ink space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{ageCheck.error}</span>
                  </div>
                  {'suggestedCohort' in ageCheck && ageCheck.suggestedCohort && (
                    <button
                      type="button"
                      onClick={() => setAgeCohort(ageCheck.suggestedCohort!)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-card border border-rose-ink/30 text-[11px] font-medium text-lapis hover:border-lapis cursor-pointer"
                    >
                      <span>
                        {lang === 'ar'
                          ? `تحويل إلى فئة «${AGE_COHORT_META[ageCheck.suggestedCohort].label.ar} (${AGE_COHORT_META[ageCheck.suggestedCohort].rangeLabel.ar})»`
                          : `Switch to “${AGE_COHORT_META[ageCheck.suggestedCohort].label.en} (${AGE_COHORT_META[ageCheck.suggestedCohort].rangeLabel.en})”`}
                      </span>
                    </button>
                  )}
                </div>
              ) : (
                <p className="text-ink-subtle">
                  {lang === 'ar'
                    ? 'يُستخدَم حقل العمر الاختياري فقط لمنع التعارض الواضح مع الفئة المختارة، ويُحفظ محلياً على جهازك.'
                    : 'The optional exact age field only prevents mismatches with your selected cohort and stays saved locally.'}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* 2. Sex / Gender Reference Option */}
        <section className="bg-card border border-rule rounded-2xl p-6 sm:p-7 space-y-4">
          <div className="space-y-1">
            <h2 className="font-editorial text-2xl font-bold text-ink">
              {lang === 'ar' ? '2. الجنس / النوع الاجتماعي (للمعيار المرجعي)' : '2. Sex / Gender (Reference Norm)'}
            </h2>
            <p className="text-xs text-ink-muted">
              {lang === 'ar'
                ? 'يمكنك اختيار المعيار العام في أي وقت إن فضّلت عدم التحديد.'
                : 'You may choose the neutral general norm at any time if you prefer not to specify.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {(['male', 'female', 'unspecified'] as const).map((option) => {
              const meta = SEX_OPTION_META[option];
              const active = sex === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSex(option)}
                  aria-pressed={active}
                  className={`text-start rounded-xl border p-4 transition-colors cursor-pointer space-y-1.5 ${
                    active
                      ? 'bg-lapis-soft border-lapis text-ink'
                      : 'bg-paper border-rule hover:border-lapis/50 text-ink'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm">{meta.label[lang]}</span>
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        active ? 'bg-lapis border-lapis text-white' : 'border-rule-strong bg-card'
                      }`}
                      aria-hidden="true"
                    >
                      {active && <Check className="w-2.5 h-2.5" />}
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-ink-muted">
                    {meta.description[lang]}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Live Matrix Preview Summary */}
        <section className="bg-surface border border-rule rounded-xl p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-lapis">
              <Info className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'ar'
                  ? `معاينة مصفوفة «${cohortMeta.label.ar} (${cohortMeta.rangeLabel.ar})» · ${SEX_OPTION_META[sex].label.ar}`
                  : `Matrix Preview: ${cohortMeta.label.en} (${cohortMeta.rangeLabel.en}) · ${SEX_OPTION_META[sex].label.en}`}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] tabular-nums">
              <span className="px-2 py-0.5 rounded bg-sage-soft border border-sage/30 text-sage font-medium">
                {lang === 'ar' ? `مفعّل: ${matrixStats.enabled}` : `Enabled: ${matrixStats.enabled}`}
              </span>
              <span className="px-2 py-0.5 rounded bg-bronze-soft border border-bronze/35 text-bronze font-medium">
                {lang === 'ar' ? `مكيّف: ${matrixStats.adapted}` : `Adapted: ${matrixStats.adapted}`}
              </span>
              {matrixStats.restricted > 0 && (
                <span className="px-2 py-0.5 rounded bg-rose-soft border border-rose-ink/25 text-rose-ink font-medium">
                  {lang === 'ar'
                    ? `مقيّد/محمي: ${matrixStats.restricted}`
                    : `Restricted: ${matrixStats.restricted}`}
                </span>
              )}
            </div>
          </div>
          <p className="text-xs leading-relaxed text-ink-muted">
            {cohortMatrix.summary[lang]}
          </p>
          <p className="text-[11px] leading-relaxed text-ink-subtle">
            <strong className="text-ink">
              {lang === 'ar' ? 'نبرة الكتاب والأمثلة: ' : 'Book Tone & Examples: '}
            </strong>
            {cohortMeta.toneGuidance[lang]} ({cohortMeta.exampleContext[lang]})
          </p>
        </section>

        {/* Cohort Change Warning if Saved Answers Exist */}
        {showCohortChangeWarning && (
          <section className="bg-bronze-soft/65 border border-bronze/45 rounded-xl p-5 space-y-3">
            <div className="flex items-start gap-2.5 text-bronze">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs leading-relaxed text-ink">
                <p className="font-bold text-bronze">
                  {lang === 'ar'
                    ? 'تنبيه عند تغيير الفئة العمرية بعد وجود إجابات محفوظة'
                    : 'Warning: Changing Age Cohort With Saved Answers'}
                </p>
                <p>
                  {lang === 'ar'
                    ? `لديك حالياً ${answerCount} إجابة محفوظة${
                        incompatibility.incompatibleQuestionIds.length > 0
                          ? `، منها ${incompatibility.incompatibleQuestionIds.length} إجابة ضمن فصول مقيّدة في الفئة الجديدة.`
                          : '. ستُعاد معايرة الدرجات والحد الأدنى للبنود تلقائياً وفق الفئة الجديدة.'
                      }`
                    : `You currently have ${answerCount} saved responses${
                        incompatibility.incompatibleQuestionIds.length > 0
                          ? `, including ${incompatibility.incompatibleQuestionIds.length} inside chapters restricted for this cohort.`
                          : '. Scores and minimum item thresholds will recalibrate automatically.'
                      }`}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              {incompatibility.incompatibleQuestionIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSaveMode('prune_incompatible')}
                  className={`text-start p-3 rounded-lg border cursor-pointer transition-colors ${
                    saveMode === 'prune_incompatible'
                      ? 'bg-card border-lapis text-ink font-medium'
                      : 'bg-paper/70 border-rule text-ink-muted hover:text-ink'
                  }`}
                >
                  <div className="font-semibold text-lapis mb-0.5">
                    {lang === 'ar' ? 'تصفية غير المتوافق فقط' : 'Prune Incompatible Only'}
                  </div>
                  <div className="text-[11px] opacity-85">
                    {lang === 'ar'
                      ? `حذف ${incompatibility.incompatibleQuestionIds.length} إجابة مقيّدة وإبقاء الباقي.`
                      : `Remove ${incompatibility.incompatibleQuestionIds.length} restricted items, keep the rest.`}
                  </div>
                </button>
              )}

              <button
                type="button"
                onClick={() => setSaveMode('reset_all')}
                className={`text-start p-3 rounded-lg border cursor-pointer transition-colors ${
                  saveMode === 'reset_all'
                    ? 'bg-card border-rose-ink text-ink font-medium'
                    : 'bg-paper/70 border-rule text-ink-muted hover:text-ink'
                }`}
              >
                <div className="inline-flex items-center gap-1 font-semibold text-rose-ink mb-0.5">
                  <RotateCcw className="w-3 h-3" />
                  <span>{lang === 'ar' ? 'إعادة ضبط جميع الإجابات' : 'Reset All Answers'}</span>
                </div>
                <div className="text-[11px] opacity-85">
                  {lang === 'ar'
                    ? 'البدء من جديد بجميع الفصول لهذه الفئة.'
                    : 'Start fresh with the new cohort matrix.'}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSaveMode('keep')}
                className={`text-start p-3 rounded-lg border cursor-pointer transition-colors ${
                  saveMode === 'keep'
                    ? 'bg-card border-bronze text-ink font-medium'
                    : 'bg-paper/70 border-rule text-ink-muted hover:text-ink'
                }`}
              >
                <div className="font-semibold text-ink mb-0.5">
                  {lang === 'ar' ? 'الاحتفاظ بالإجابات الحالية' : 'Keep Current Answers'}
                </div>
                <div className="text-[11px] opacity-85">
                  {lang === 'ar'
                    ? 'إعادة حساب المعايير دون حذف أي إجابة.'
                    : 'Recalculate norms without deleting entries.'}
                </div>
              </button>
            </div>
          </section>
        )}

        {/* Scientific / Non-diagnostic note */}
        <div className="flex items-start gap-2.5 bg-paper border border-rule rounded-xl p-4 text-xs leading-relaxed text-ink-muted">
          <ShieldCheck className="w-4 h-4 text-sage shrink-0 mt-0.5" />
          <p>
            {lang === 'ar'
              ? 'ملاحظة علمية: تُستخدم بيانات الفئة العمرية والنوع الاجتماعي حصراً لمعايرة المعايير المرجعية الاسترشادية وتكييف صياغة الأمثلة والتمارين بما يلائم القارئ، ولا تُعدّ بأي حال تشخيصاً سريرياً أو حكماً قيمياً أو تصنيفاً نهائياً. تُحفظ جميع اختياراتك محلياً على جهازك.'
              : 'Scientific note: Age cohort and sex/gender options are used strictly to calibrate exploratory reference norms and tailor phrasing and examples for the reader. They never represent a clinical diagnosis, value judgment, or fixed label. All selections remain local on your device.'}
          </p>
        </div>

        {/* Submit Action */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2.5 text-sm text-ink-muted border border-rule rounded-md hover:border-rule-strong hover:text-ink transition-colors cursor-pointer"
          >
            {lang === 'ar' ? 'إلغاء والعودة' : 'Cancel & Back'}
          </button>

          <button
            type="submit"
            disabled={!ageCheck.ok}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-lapis hover:bg-lapis-hover disabled:opacity-45 disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer"
          >
            <span>
              {lang === 'ar'
                ? 'حفظ والمتابعة إلى الأبواب والفصول'
                : 'Save & Continue to Branches & Chapters'}
            </span>
            <DirArrow className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
