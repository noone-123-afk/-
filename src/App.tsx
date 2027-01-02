import { useEffect, useMemo, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AssessmentsView } from './components/AssessmentsView';
import { BookView } from './components/BookView';
import {
  DemographicsGateView,
  type DemographicsSaveMode,
} from './components/DemographicsGateView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { OwnerView } from './components/OwnerView';
import { ContactView, PrivacyPolicyView, RefundPolicyView } from './components/PolicyViews';
import { TimelineView } from './components/TimelineView';
import { ALL_ASSESSMENT_CHAPTERS, ALL_CHAPTERS } from './data/chapters';
import {
  COHORT_MATRIX_VERSION,
  findIncompatibleAnswers,
  sanitizeDemographics,
} from './data/cohortMatrix';
import type {
  BilingualText,
  ChapterScore,
  LikertValue,
  UserDemographics,
  UserState,
  ViewRoute,
} from './types/platform';
import { build200PageBook } from './utils/bookBuilder';
import { computeAllChaptersCompletion } from './utils/chapterCompletion';
import { computeExtendedScoring } from './utils/extendedScoring';
import { scoreChapter, suggestBookPhrase } from './utils/scoring';

const STORAGE_KEY = 'discover_yourself_state_v1';

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadInitialState(): UserState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<UserState>;
      const safeAnswers: Record<string, LikertValue> = {};
      if (parsed.answers && typeof parsed.answers === 'object' && !Array.isArray(parsed.answers)) {
        for (const [k, v] of Object.entries(parsed.answers as Record<string, unknown>)) {
          if (k.length <= 40 && (v === 'skip' || v === 1 || v === 2 || v === 3 || v === 4 || v === 5)) {
            safeAnswers[k] = v;
          }
        }
      }
      const safeNotes: Record<string, string> = {};
      if (parsed.notes && typeof parsed.notes === 'object' && !Array.isArray(parsed.notes)) {
        for (const [k, v] of Object.entries(parsed.notes as Record<string, unknown>)) {
          if (k.length <= 60 && typeof v === 'string') {
            safeNotes[k] = v.slice(0, 5000);
          }
        }
      }
      return {
        language: parsed.language === 'en' ? 'en' : 'ar',
        fullName: typeof parsed.fullName === 'string' ? parsed.fullName.slice(0, 120) : '',
        customPhrase:
          typeof parsed.customPhrase === 'string' ? parsed.customPhrase.slice(0, 240) : '',
        deliveryMethod:
          parsed.deliveryMethod === 'email' ? 'email' : 'whatsapp',
        contactInfo:
          typeof parsed.contactInfo === 'string' ? parsed.contactInfo.slice(0, 140) : '',
        demographics: sanitizeDemographics(parsed.demographics),
        answers: safeAnswers,
        notes: safeNotes,
        completedChapters: Array.isArray(parsed.completedChapters)
          ? parsed.completedChapters.filter((c): c is string => typeof c === 'string')
          : [],
        bookStartDate:
          typeof parsed.bookStartDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.bookStartDate)
            ? parsed.bookStartDate
            : todayIso(),
      };
    }
  } catch {
    // Fall back safely to empty local state
  }
  return {
    language: 'ar',
    fullName: '',
    customPhrase: '',
    deliveryMethod: 'whatsapp',
    contactInfo: '',
    answers: {},
    notes: {},
    completedChapters: [],
    bookStartDate: todayIso(),
  };
}

const VALID_VIEWS: ViewRoute[] = [
  'home',
  'demographics',
  'assessments',
  'journey',
  'book',
  'owner',
  'privacy',
  'refund',
  'contact',
];

function normalizePathname(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '').toLowerCase();
  return cleaned || '/';
}

function readInitialView(): ViewRoute {
  const path = normalizePathname(window.location.pathname);
  if (path === '/privacy') return 'privacy';
  if (path === '/refund') return 'refund';
  if (path === '/contact') return 'contact';
  const raw = window.location.hash.replace(/^#/, '').trim();
  const route = raw.split('?')[0] as ViewRoute;
  return VALID_VIEWS.includes(route) ? route : 'home';
}

export default function App() {
  const [state, setState] = useState<UserState>(() => loadInitialState());
  const [activeView, setActiveView] = useState<ViewRoute>(() => readInitialView());
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [bookPage, setBookPage] = useState<number>(1);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onRouteChange = () => {
      setActiveView(readInitialView());
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.lang = state.language;
    document.documentElement.dir = state.language === 'ar' ? 'rtl' : 'ltr';
  }, [state.language]);

  useEffect(() => {
    const isAr = state.language === 'ar';
    let title = isAr
      ? 'اكتشف ذاتك — منصة استكشاف الذات والكتاب الشخصي'
      : 'Discover Yourself — Self-Discovery Platform & Personal Book';
    let description = isAr
      ? 'منصة استكشافية وتثقيفية ثنائية اللغة لإنشاء كتابك الشخصي المخصص من 200 صفحة بناءً على إجاباتك وعمرك.'
      : 'Bilingual exploratory and psychoeducational platform to craft your personalized 200-page self-discovery book.';
    let canonical = 'https://trueselfid.shop/';

    if (activeView === 'privacy') {
      title = isAr
        ? 'سياسة الخصوصية — اكتشف ذاتك'
        : 'Privacy Policy — Discover Yourself';
      description = isAr
        ? 'سياسة الخصوصية لمنصة اكتشف ذاتك (trueselfid.shop): كيف تُحفظ إجاباتك محلياً في متصفحك، وضوابط حماية خصوصية الأطفال وما دون 18 عاماً.'
        : 'Privacy Policy for Discover Yourself (trueselfid.shop): how your responses remain local in your browser and parental supervision safeguards for under-18 users.';
      canonical = 'https://trueselfid.shop/privacy';
    } else if (activeView === 'refund') {
      title = isAr
        ? 'سياسة الاسترجاع وضمان وصول الكتاب — اكتشف ذاتك'
        : 'Refund Policy & Delivery Guarantee — Discover Yourself';
      description = isAr
        ? 'سياسة الاسترجاع لمنصة اكتشف ذاتك: شروط إعادة التوليد أو استرداد المبلغ خلال 48 ساعة في حال حدوث مشكلة تقنية أو وصول الكتاب ناقصاً أو غير واضح.'
        : 'Refund Policy for Discover Yourself: 48-hour regeneration, resend, or refund guarantee for technical generation, download, completeness, or clarity issues.';
      canonical = 'https://trueselfid.shop/refund';
    } else if (activeView === 'contact') {
      title = isAr
        ? 'معلومات التواصل والدعم — اكتشف ذاتك'
        : 'Contact & Support — Discover Yourself';
      description = isAr
        ? 'تواصل مع منصة اكتشف ذاتك عبر واتساب أو البريد الإلكتروني لتأكيد الطلب أو الحصول على دعم تقني خلال 48 ساعة.'
        : 'Contact Discover Yourself via WhatsApp or email for order confirmation, privacy requests, or 48-hour technical support.';
      canonical = 'https://trueselfid.shop/contact';
    }

    document.title = title;

    let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonical);
  }, [activeView, state.language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [state]);

  const cohortMatrixVersion =
    state.demographics?.cohortMatrixVersion ?? COHORT_MATRIX_VERSION;

  const scores = useMemo<Record<string, ChapterScore>>(() => {
    const map: Record<string, ChapterScore> = {};
    for (const ch of ALL_ASSESSMENT_CHAPTERS) {
      map[ch.id] = scoreChapter(ch, state.answers, state.demographics);
    }
    return map;
  }, [state.answers, state.demographics]);

  const suggestedPhrase = useMemo<BilingualText>(
    () => suggestBookPhrase(ALL_CHAPTERS, scores),
    [scores],
  );

  const chapter0ReadingAlert = useMemo(
    () => computeExtendedScoring(state.answers, state.notes, state.demographics).readingAlert?.triggered ?? false,
    [state.answers, state.notes, state.demographics],
  );

  const bookPages = useMemo(
    () =>
      build200PageBook(ALL_CHAPTERS, state.demographics, {
        readingAlertActive: chapter0ReadingAlert,
      }),
    [state.demographics, chapter0ReadingAlert],
  );

  const allChaptersCompletion = useMemo(
    () =>
      computeAllChaptersCompletion(
        ALL_ASSESSMENT_CHAPTERS,
        state.answers,
        state.demographics,
      ),
    [state.answers, state.demographics],
  );

  const bookChaptersCompletion = useMemo(
    () =>
      computeAllChaptersCompletion(
        ALL_CHAPTERS,
        state.answers,
        state.demographics,
      ),
    [state.answers, state.demographics],
  );

  const handleNavigate = (view: ViewRoute) => {
    setActiveView(view);
    const currentPath = normalizePathname(window.location.pathname);
    if (view === 'privacy' || view === 'refund' || view === 'contact') {
      const targetPath = `/${view}`;
      if (currentPath !== targetPath || window.location.hash) {
        window.history.pushState(null, '', targetPath);
      }
    } else if (currentPath === '/privacy' || currentPath === '/refund' || currentPath === '/contact') {
      window.history.pushState(null, '', view === 'home' ? '/' : `/#${view}`);
    } else if (window.location.hash !== `#${view}`) {
      window.location.hash = view;
    }
    if (view !== 'assessments') {
      setSelectedChapterId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenChapter = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    setActiveView('assessments');
    if (window.location.hash !== '#assessments') {
      window.location.hash = 'assessments';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBookAtChapter = (chapterNumber: number) => {
    const startPage = 11 + (chapterNumber - 1) * 20;
    setBookPage(Math.min(200, Math.max(1, startPage)));
    setActiveView('book');
    if (window.location.hash !== '#book') {
      window.location.hash = 'book';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswer = (questionId: string, value: LikertValue) => {
    setState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: value },
    }));
  };

  const handleUpdateNote = (key: string, value: string) => {
    setState((prev) => ({
      ...prev,
      notes: { ...prev.notes, [key]: value },
    }));
  };

  const handleSaveDemographics = (
    demographics: UserDemographics,
    mode: DemographicsSaveMode,
  ) => {
    setState((prev) => {
      let nextAnswers = prev.answers;
      let nextNotes = prev.notes;
      let nextCompleted = prev.completedChapters;

      if (mode === 'reset_all') {
        nextAnswers = {};
        nextNotes = {};
        nextCompleted = [];
      } else if (mode === 'prune_incompatible') {
        const { incompatibleQuestionIds, restrictedChapterIds } =
          findIncompatibleAnswers(
            prev.answers,
            ALL_ASSESSMENT_CHAPTERS,
            demographics.ageCohort,
          );
        if (incompatibleQuestionIds.length > 0) {
          nextAnswers = { ...prev.answers };
          for (const qId of incompatibleQuestionIds) {
            delete nextAnswers[qId];
          }
        }
        if (restrictedChapterIds.length > 0) {
          nextCompleted = prev.completedChapters.filter(
            (id) => !restrictedChapterIds.includes(id),
          );
        }
      }

      return {
        ...prev,
        demographics,
        answers: nextAnswers,
        notes: nextNotes,
        completedChapters: nextCompleted,
      };
    });
    setSelectedChapterId(null);
    handleNavigate('assessments');
  };

  const handleExportComparison = () => {
    const scoring = computeExtendedScoring(state.answers, state.notes, state.demographics);
    const snapshot = {
      schema_version: '1.0.0',
      cohort_matrix_version: cohortMatrixVersion,
      ...(state.demographics ? { demographics: state.demographics } : {}),
      exported_at: todayIso(),
      privacy_mode: 'scores_only_no_sensitive_text',
      legacy_chapter_scores: Object.fromEntries(
        ALL_CHAPTERS.map((ch) => [ch.id, scores[ch.id]?.overallScore ?? null]),
      ),
      extended_axes_means: Object.fromEntries(
        Object.entries(scoring.axes).map(([k, v]) => [k, v.mean]),
      ),
      validity_idealization_index: scoring.validity.idealization_index,
      validity_status: scoring.validity.status,
    };
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `future-comparison-${todayIso()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetAll = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setState({
      language: state.language,
      fullName: '',
      customPhrase: '',
      deliveryMethod: 'whatsapp',
      contactInfo: '',
      answers: {},
      notes: {},
      completedChapters: [],
      bookStartDate: todayIso(),
    });
    setBookPage(1);
    setSelectedChapterId(null);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-paper text-ink">
      {/* Subtle site-wide watermark (screen only, never blocks clicks or readability) */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none select-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
      >
        <img
          src="/assets/aistudio/c2f72a4f-8d8a-4dc1-b065-694116b8c717_6a89e507.webp"
          alt=""
          referrerPolicy="no-referrer"
          className="w-[340px] sm:w-[460px] max-w-[82vw] h-auto object-contain opacity-[0.045]"
        />
      </div>

      <Header
        lang={state.language}
        activeView={activeView}
        onNavigate={handleNavigate}
        onToggleLang={() =>
          setState((prev) => ({
            ...prev,
            language: prev.language === 'ar' ? 'en' : 'ar',
          }))
        }
      />

      <main className="relative z-10 flex-1">
        {activeView === 'home' && (
          <HomeView lang={state.language} onNavigate={handleNavigate} />
        )}

        {activeView === 'demographics' && (
          <DemographicsGateView
            lang={state.language}
            chapters={ALL_ASSESSMENT_CHAPTERS}
            answers={state.answers}
            initialDemographics={state.demographics}
            onSave={handleSaveDemographics}
            onBack={() =>
              handleNavigate(state.demographics?.confirmedAt ? 'assessments' : 'home')
            }
          />
        )}

        {activeView === 'assessments' && (
          <AssessmentsView
            lang={state.language}
            chapters={ALL_ASSESSMENT_CHAPTERS}
            scores={scores}
            answers={state.answers}
            notes={state.notes}
            demographics={state.demographics}
            cohortMatrixVersion={cohortMatrixVersion}
            onEditDemographics={() => handleNavigate('demographics')}
            chapterCompletion={allChaptersCompletion}
            selectedChapterId={selectedChapterId}
            onSelectChapter={setSelectedChapterId}
            onAnswer={handleAnswer}
            onUpdateNote={handleUpdateNote}
            onOpenBookAtChapter={handleOpenBookAtChapter}
            onGoToOrder={() => handleNavigate('book')}
          />
        )}

        {activeView === 'journey' && (
          <TimelineView
            lang={state.language}
            chapters={ALL_CHAPTERS}
            scores={scores}
            onOpenChapter={handleOpenChapter}
            onGoToOrder={() => handleNavigate('book')}
          />
        )}

        {activeView === 'owner' && (
          <OwnerView lang={state.language} pages={bookPages} />
        )}

        {activeView === 'privacy' && (
          <PrivacyPolicyView lang={state.language} onNavigate={handleNavigate} />
        )}

        {activeView === 'refund' && (
          <RefundPolicyView lang={state.language} onNavigate={handleNavigate} />
        )}

        {activeView === 'contact' && (
          <ContactView lang={state.language} onNavigate={handleNavigate} />
        )}

        {activeView === 'book' && (
          <BookView
            lang={state.language}
            pages={bookPages}
            chapters={ALL_CHAPTERS}
            scores={scores}
            answers={state.answers}
            notes={state.notes}
            demographics={state.demographics}
            cohortMatrixVersion={cohortMatrixVersion}
            onEditDemographics={() => handleNavigate('demographics')}
            chapterCompletion={bookChaptersCompletion}
            fullName={state.fullName}
            customPhrase={state.customPhrase}
            suggestedPhrase={suggestedPhrase}
            deliveryMethod={state.deliveryMethod ?? 'whatsapp'}
            contactInfo={state.contactInfo ?? ''}
            bookStartDate={state.bookStartDate}
            currentPageNumber={bookPage}
            onChangePage={setBookPage}
            onOpenChapterTest={handleOpenChapter}
            onUpdateName={(fullName) => setState((prev) => ({ ...prev, fullName }))}
            onUpdatePhrase={(customPhrase) =>
              setState((prev) => ({ ...prev, customPhrase }))
            }
            onUpdateDeliveryMethod={(deliveryMethod) =>
              setState((prev) => ({ ...prev, deliveryMethod }))
            }
            onUpdateContactInfo={(contactInfo) =>
              setState((prev) => ({ ...prev, contactInfo }))
            }
            onUpdateNote={handleUpdateNote}
            onExportComparison={handleExportComparison}
            onResetAll={handleResetAll}
            onOpenPolicy={handleNavigate}
          />
        )}
      </main>

      {activeView !== 'home' && (
        <Footer lang={state.language} onNavigate={handleNavigate} />
      )}

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={state.language === 'ar' ? 'العودة إلى الأعلى' : 'Back to top'}
          className="no-print fixed bottom-5 end-5 z-30 w-10 h-10 rounded-full bg-card border border-rule-strong text-lapis hover:border-lapis shadow-sm flex items-center justify-center transition-opacity cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
