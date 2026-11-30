import { TouchEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Grid,
  KeyRound,
  Lock,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  Unlock,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CircularTimer, formatCountdown } from './components/CircularTimer';
import { PasswordModal } from './components/PasswordModal';
import { BoardSettings, SettingsModal } from './components/SettingsModal';
import { AnswersView } from './components/AnswersView';
import { QUESTION_SHEETS, QuestionSheet } from './data/questions';

const STORAGE_KEY_SETTINGS = 'phy_board_settings_v2';
const STORAGE_KEY_SHEET = 'phy_board_current_sheet_v2';
const STORAGE_KEY_COMPLETED = 'phy_board_completed_v2';

type ViewMode = 'questions' | 'answers';

type PendingAuthAction =
  | null
  | 'open-settings'
  | 'unlock-answers'
  | 'toggle-pause'
  | 'open-jump-grid'
  | 'unlock-nav-prev'
  | 'unlock-nav-next'
  | 'unlock-endtime'
  | 'unlock-manual-lock'
  | 'unlock-admin';

function toHHMM(date: Date): string {
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function defaultSettings(): BoardSettings {
  const now = new Date();
  const end = new Date(now.getTime() + 3 * 60 * 60 * 1000);
  return {
    autoForward: true,
    standardMinutes: 3.5,
    longMinutes: 4.5,
    startTime: toHHMM(now),
    endTime: toHHMM(end),
    endTimeAutoLock: true,
    lockSlideNavToAdmin: false,
  };
}

function parseMinutes(hhmm: string): number {
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
}

function formatTime12(hhmm: string): string {
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

function formatLiveTime(date: Date): string {
  return date.toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  });
}

function getDurationSeconds(sheet: QuestionSheet, settings: BoardSettings): number {
  const mins = sheet.isLong ? settings.longMinutes : settings.standardMinutes;
  return Math.max(10, Math.round(mins * 60));
}

export default function App() {
  const [settings, setSettings] = useState<BoardSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SETTINGS);
      if (saved) {
        return { ...defaultSettings(), ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return defaultSettings();
  });

  const [currentSheetNum, setCurrentSheetNum] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY_SHEET));
      return saved >= 1 && saved <= QUESTION_SHEETS.length ? saved : 1;
    } catch {
      return 1;
    }
  });

  const [completedSheets, setCompletedSheets] = useState<Record<number, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_COMPLETED);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [now, setNow] = useState<Date>(() => new Date());
  const [viewMode, setViewMode] = useState<ViewMode>('questions');
  const [answersUnlocked, setAnswersUnlocked] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [manualLockActive, setManualLockActive] = useState(false);
  const [bypassedEndTime, setBypassedEndTime] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const [showSettings, setShowSettings] = useState(false);
  const [showJumpGrid, setShowJumpGrid] = useState(false);
  const [pendingAuth, setPendingAuth] = useState<PendingAuthAction>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [questionZoom, setQuestionZoom] = useState(100);

  const currentSheet = useMemo(
    () => QUESTION_SHEETS.find((s) => s.sheetNumber === currentSheetNum) ?? QUESTION_SHEETS[0],
    [currentSheetNum]
  );

  const currentTotalSeconds = useMemo(
    () => getDurationSeconds(currentSheet, settings),
    [currentSheet, settings]
  );

  const [remainingSeconds, setRemainingSeconds] = useState<number>(() =>
    getDurationSeconds(currentSheet, settings)
  );

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  // Persist settings, current sheet, and completed state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SHEET, String(currentSheetNum));
    } catch {
      // ignore
    }
  }, [currentSheetNum]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_COMPLETED, JSON.stringify(completedSheets));
    } catch {
      // ignore
    }
  }, [completedSheets]);

  // Live clock tick (every second)
  useEffect(() => {
    const id = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Track fullscreen changes
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Check End-Time lock condition
  const isEndTimeReached = useMemo(() => {
    if (!settings.endTimeAutoLock) return false;
    if (bypassedEndTime === settings.endTime) return false;
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const startMin = parseMinutes(settings.startTime);
    const endMin = parseMinutes(settings.endTime);

    if (endMin >= startMin) {
      return nowMin >= endMin;
    }
    // Overnight window (e.g. 22:00 -> 01:00)
    return nowMin >= endMin && nowMin < startMin;
  }, [now, settings.endTimeAutoLock, settings.endTime, settings.startTime, bypassedEndTime]);

  const isBoardLocked = manualLockActive || isEndTimeReached;

  // Reset image error, zoom, and slide timer when switching sheets or durations
  useEffect(() => {
    setImgError(false);
    setQuestionZoom(100);
    setRemainingSeconds(getDurationSeconds(currentSheet, settings));
  }, [currentSheetNum, settings.standardMinutes, settings.longMinutes, currentSheet]);

  const goToSheet = useCallback((target: number) => {
    const clamped = Math.min(QUESTION_SHEETS.length, Math.max(1, target));
    setCurrentSheetNum(clamped);
  }, []);

  const handleNext = useCallback(
    (bypassNavLock = false) => {
      if (settings.lockSlideNavToAdmin && !adminUnlocked && !bypassNavLock) {
        setPendingAuth('unlock-nav-next');
        return;
      }
      setCompletedSheets((prev) => ({ ...prev, [currentSheetNum]: true }));
      if (currentSheetNum < QUESTION_SHEETS.length) {
        goToSheet(currentSheetNum + 1);
      } else {
        // After last sheet (Sheet 50), ask password to unlock answers
        if (answersUnlocked) {
          setViewMode('answers');
        } else {
          setPendingAuth('unlock-answers');
        }
      }
    },
    [settings.lockSlideNavToAdmin, adminUnlocked, currentSheetNum, goToSheet, answersUnlocked]
  );

  const handlePrev = useCallback(
    (bypassNavLock = false) => {
      if (settings.lockSlideNavToAdmin && !adminUnlocked && !bypassNavLock) {
        setPendingAuth('unlock-nav-prev');
        return;
      }
      if (currentSheetNum > 1) {
        goToSheet(currentSheetNum - 1);
      }
    },
    [settings.lockSlideNavToAdmin, adminUnlocked, currentSheetNum, goToSheet]
  );

  // Auto-forward countdown tick
  useEffect(() => {
    if (
      viewMode !== 'questions' ||
      !settings.autoForward ||
      isPaused ||
      isBoardLocked ||
      showSettings ||
      pendingAuth !== null
    ) {
      return;
    }

    const timerId = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          // Trigger auto-forward on next tick
          window.setTimeout(() => {
            setCompletedSheets((c) => ({ ...c, [currentSheetNum]: true }));
            if (currentSheetNum < QUESTION_SHEETS.length) {
              setCurrentSheetNum((n) => Math.min(QUESTION_SHEETS.length, n + 1));
            } else {
              if (answersUnlocked) {
                setViewMode('answers');
              } else {
                setPendingAuth('unlock-answers');
              }
            }
          }, 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [
    viewMode,
    settings.autoForward,
    isPaused,
    isBoardLocked,
    showSettings,
    pendingAuth,
    currentSheetNum,
    answersUnlocked,
  ]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isBoardLocked || pendingAuth || showSettings || showJumpGrid || viewMode !== 'questions') {
        if (e.key === 'Escape') {
          setShowJumpGrid(false);
        }
        return;
      }
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isBoardLocked, pendingAuth, showSettings, showJumpGrid, viewMode, handleNext, handlePrev]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if blocked by embedded iframe policy
    }
  };

  const handleProtectedAction = (action: Exclude<PendingAuthAction, null>) => {
    if (adminUnlocked) {
      executeAuthorizedAction(action);
    } else {
      setPendingAuth(action);
    }
  };

  const executeAuthorizedAction = (action: Exclude<PendingAuthAction, null>) => {
    switch (action) {
      case 'open-settings':
        setShowSettings(true);
        break;
      case 'unlock-answers':
        setAnswersUnlocked(true);
        setViewMode('answers');
        break;
      case 'toggle-pause':
        setIsPaused((p) => !p);
        break;
      case 'open-jump-grid':
        setShowJumpGrid(true);
        break;
      case 'unlock-nav-prev':
        handlePrev(true);
        break;
      case 'unlock-nav-next':
        handleNext(true);
        break;
      case 'unlock-endtime':
        setBypassedEndTime(settings.endTime);
        break;
      case 'unlock-manual-lock':
        setManualLockActive(false);
        break;
      case 'unlock-admin':
        setAdminUnlocked(true);
        break;
    }
  };

  const handlePasswordSuccess = (keepUnlocked: boolean) => {
    if (keepUnlocked) {
      setAdminUnlocked(true);
    }
    if (isEndTimeReached) {
      setBypassedEndTime(settings.endTime);
    }
    if (manualLockActive) {
      setManualLockActive(false);
    }
    const action = pendingAuth;
    setPendingAuth(null);
    if (action) {
      executeAuthorizedAction(action);
    }
  };

  const handleTouchStart = (e: TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const completedCount = Object.values(completedSheets).filter(Boolean).length;
  const activeModalMeta = (() => {
    switch (pendingAuth) {
      case 'unlock-answers':
        return {
          title: 'Unlock Answer Key',
          description: 'Enter presenter password to view zoomable answers from answers.txt.',
        };
      case 'open-settings':
        return {
          title: 'Presenter Settings',
          description: 'Enter password to configure timers, start time, and end-time lock.',
        };
      case 'open-jump-grid':
        return {
          title: 'Slide Navigator',
          description: 'Enter password to jump directly between the 50 question sheets.',
        };
      case 'toggle-pause':
        return {
          title: 'Timer Control',
          description: 'Enter password to pause or resume the slide countdown.',
        };
      default:
        return {
          title: 'Presenter Access Required',
          description: 'Enter password to control the smart board.',
        };
    }
  })();

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-slate-50 text-slate-900 select-none">
      {/* Top Smart-Board Header Bar */}
      <header className="shrink-0 bg-white border-b border-slate-200 px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand & Quiet Slide Context */}
        <div className="flex items-center gap-4 min-w-0">
          <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            Physics Test Board
          </span>
          {viewMode === 'questions' && (
            <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 truncate">
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-slate-800 font-mono-tabular">
                Sheet {String(currentSheet.sheetNumber).padStart(2, '0')}/50
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentSheet.part}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{currentSheet.title}</span>
            </div>
          )}
        </div>

        {/* Center: Live Time, Starting Time, Ending Time */}
        <div className="flex items-center gap-3 sm:gap-5 text-xs sm:text-sm text-slate-600">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-sky-600 shrink-0 hidden sm:block" />
            <span className="text-slate-500 hidden lg:inline">Live</span>
            <span className="font-mono-tabular font-semibold text-slate-900 whitespace-nowrap">
              {formatLiveTime(now)}
            </span>
          </div>
          <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
            |
          </span>
          <div className="hidden sm:flex items-center gap-1.5 whitespace-nowrap">
            <span className="text-slate-500">Start</span>
            <span className="font-mono-tabular font-medium text-slate-800">
              {formatTime12(settings.startTime)}
            </span>
          </div>
          <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <div className="hidden sm:flex items-center gap-1.5 whitespace-nowrap">
            <span className="text-slate-500">End</span>
            <span
              className={`font-mono-tabular font-medium ${
                settings.endTimeAutoLock ? 'text-slate-800' : 'text-slate-400'
              }`}
            >
              {formatTime12(settings.endTime)}
            </span>
          </div>
        </div>

        {/* Right: Presenter & Board Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {adminUnlocked ? (
            <button
              type="button"
              onClick={() => setAdminUnlocked(false)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-emerald-200 bg-emerald-50 text-xs sm:text-sm font-medium text-emerald-800 hover:bg-emerald-100 min-h-[42px] whitespace-nowrap"
              title="Lock presenter controls"
            >
              <ShieldCheck className="w-4 h-4" />
              <span className="hidden md:inline">Admin On · Lock</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setPendingAuth('unlock-admin')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 min-h-[42px] whitespace-nowrap"
              title="Unlock presenter controls"
            >
              <KeyRound className="w-4 h-4 text-slate-500" />
              <span className="hidden md:inline">Presenter</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => handleProtectedAction('open-settings')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 min-h-[42px] whitespace-nowrap"
            aria-label="Open settings"
          >
            <SlidersHorizontal className="w-4 h-4 text-slate-600" />
            <span className="hidden sm:inline">Settings</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="p-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 min-w-[42px] min-h-[42px] flex items-center justify-center"
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen smart board'}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      {viewMode === 'answers' && answersUnlocked ? (
        <AnswersView
          onBackToQuestions={() => setViewMode('questions')}
          onRelockAnswers={() => {
            setAnswersUnlocked(false);
            setViewMode('questions');
          }}
        />
      ) : (
        <main className="flex-1 min-h-0 flex flex-col justify-between p-3 sm:p-5 gap-3 sm:gap-4">
          {/* Smart Board Question Image Stage (Fit by default, optional zoom) */}
          <div
            className={`flex-1 min-h-0 bg-white rounded-2xl border border-slate-200 relative ${
              questionZoom > 100
                ? 'overflow-auto p-4 sm:p-6'
                : 'overflow-hidden flex items-center justify-center p-3 sm:p-6'
            }`}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Floating Question Zoom Controls */}
            {!imgError && (
              <div className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white/95 backdrop-blur p-1 shadow-xs">
                <button
                  type="button"
                  onClick={() => setQuestionZoom((z) => Math.max(100, z - 25))}
                  disabled={questionZoom <= 100}
                  className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 disabled:opacity-35 min-w-[36px] min-h-[36px] flex items-center justify-center"
                  aria-label="Zoom out question"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setQuestionZoom(100)}
                  className="font-mono-tabular text-xs font-semibold text-slate-700 px-2 min-w-[44px] text-center hover:text-sky-700"
                  title="Reset to Fit"
                >
                  {questionZoom === 100 ? 'Fit' : `${questionZoom}%`}
                </button>
                <button
                  type="button"
                  onClick={() => setQuestionZoom((z) => Math.min(225, z + 25))}
                  disabled={questionZoom >= 225}
                  className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 disabled:opacity-35 min-w-[36px] min-h-[36px] flex items-center justify-center"
                  aria-label="Zoom in question"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>
            )}

            {imgError ? (
              <div className="text-center space-y-3 p-6">
                <p className="text-base font-semibold text-slate-800">
                  Unable to load Sheet {currentSheet.sheetNumber}
                </p>
                <p className="text-sm text-slate-500">{currentSheet.title}</p>
                <button
                  type="button"
                  onClick={() => setImgError(false)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-medium hover:bg-sky-700"
                >
                  <RefreshCw className="w-4 h-4" />
                  Retry
                </button>
              </div>
            ) : (
              <img
                src={currentSheet.imageUrl}
                alt={`Question Sheet ${currentSheet.sheetNumber}: ${currentSheet.title}`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                style={
                  questionZoom > 100
                    ? { width: `${questionZoom}%`, maxWidth: 'none' }
                    : undefined
                }
                className={
                  questionZoom > 100
                    ? 'mx-auto block h-auto'
                    : 'max-h-full max-w-full w-auto h-auto object-contain block'
                }
              />
            )}
          </div>

          {/* Bottom Touch Navigation & Rounding Completion Circle Dock */}
          <footer className="shrink-0 bg-white rounded-2xl border border-slate-200 px-3 sm:px-5 py-3 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              {/* Backward Button */}
              <button
                type="button"
                onClick={() => handlePrev()}
                disabled={currentSheetNum === 1}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3 rounded-xl border border-slate-300 bg-white text-sm sm:text-base font-semibold text-slate-800 hover:bg-slate-50 active:scale-[0.99] disabled:opacity-35 disabled:cursor-not-allowed transition min-h-[52px] min-w-[116px] sm:min-w-[148px]"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>Previous</span>
              </button>

              {/* Center: Rounding Completion Circle + Slide Info + Pause/Jump */}
              <div className="flex items-center gap-3 sm:gap-5">
                <CircularTimer
                  remainingSeconds={remainingSeconds}
                  totalSeconds={currentTotalSeconds}
                  isAutoForwardEnabled={settings.autoForward}
                  isPaused={isPaused}
                  size={60}
                  strokeWidth={5}
                />

                <div className="hidden sm:flex flex-col">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <span className="font-mono-tabular">
                      Question Sheet {currentSheet.sheetNumber} / 50
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {settings.autoForward
                      ? `${currentSheet.isLong ? settings.longMinutes : settings.standardMinutes} min ${
                          currentSheet.isLong ? '(long sheet)' : '(standard)'
                        }`
                      : 'Auto-forward off'}
                    {' · '}
                    <span>{completedCount}/50 done</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {settings.autoForward && (
                    <button
                      type="button"
                      onClick={() => handleProtectedAction('toggle-pause')}
                      className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 min-w-[44px] min-h-[44px] flex items-center justify-center"
                      aria-label={isPaused ? 'Resume timer' : 'Pause timer'}
                      title={isPaused ? 'Resume auto-forward' : 'Pause auto-forward'}
                    >
                      {isPaused ? (
                        <Play className="w-4 h-4 text-sky-600" />
                      ) : (
                        <Pause className="w-4 h-4" />
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleProtectedAction('open-jump-grid')}
                    className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label="Open slide grid"
                    title="Jump to slide (Presenter)"
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Forward / Unlock Answers Button */}
              <button
                type="button"
                onClick={() => handleNext()}
                className={`inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3 rounded-xl text-sm sm:text-base font-semibold active:scale-[0.99] transition min-h-[52px] min-w-[116px] sm:min-w-[164px] ${
                  currentSheetNum === QUESTION_SHEETS.length
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-sky-600 hover:bg-sky-700 text-white'
                }`}
              >
                <span>
                  {currentSheetNum === QUESTION_SHEETS.length ? 'Answers' : 'Next'}
                </span>
                {currentSheetNum === QUESTION_SHEETS.length ? (
                  <Lock className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* 50-Slide Rounding Completion Progress Strip */}
            <div
              className="flex items-center gap-1 overflow-x-auto pb-0.5"
              aria-label="50 question sheets progress"
            >
              {QUESTION_SHEETS.map((s) => {
                const isCurrent = s.sheetNumber === currentSheetNum;
                const isDone = Boolean(completedSheets[s.sheetNumber]);
                const pct = isCurrent
                  ? Math.max(0, Math.min(1, 1 - remainingSeconds / currentTotalSeconds))
                  : isDone
                    ? 1
                    : 0;

                return (
                  <button
                    key={s.sheetNumber}
                    type="button"
                    onClick={() => {
                      if (adminUnlocked) {
                        goToSheet(s.sheetNumber);
                      } else {
                        setPendingAuth('open-jump-grid');
                      }
                    }}
                    title={`Sheet ${s.sheetNumber}: ${s.title}`}
                    className={`relative flex-1 min-w-[14px] h-5 rounded flex items-center justify-center transition ${
                      isCurrent ? 'bg-sky-50 ring-1 ring-sky-500' : 'hover:bg-slate-100'
                    }`}
                  >
                    <svg width="14" height="14" viewBox="0 0 16 16" className="-rotate-90">
                      <circle
                        cx="8"
                        cy="8"
                        r="5.5"
                        fill="none"
                        strokeWidth="2.2"
                        className="stroke-slate-200"
                      />
                      {pct > 0 && (
                        <circle
                          cx="8"
                          cy="8"
                          r="5.5"
                          fill="none"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeDasharray={2 * Math.PI * 5.5}
                          strokeDashoffset={2 * Math.PI * 5.5 * (1 - pct)}
                          className={
                            isDone && !isCurrent ? 'stroke-emerald-600' : 'stroke-sky-600'
                          }
                        />
                      )}
                    </svg>
                  </button>
                );
              })}
            </div>
          </footer>
        </main>
      )}

      {/* Slide Jump Grid Modal (Presenter Only) */}
      {showJumpGrid && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowJumpGrid(false)}
        >
          <div
            className="w-full max-w-4xl bg-white rounded-2xl border border-slate-200 shadow-xl max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  All 50 Question Sheets
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Tap any sheet to jump directly · Green check indicates completed
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowJumpGrid(false);
                    setAnswersUnlocked(true);
                    setViewMode('answers');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 min-h-[40px]"
                >
                  <Unlock className="w-3.5 h-3.5" />
                  Open Answers
                </button>
                <button
                  type="button"
                  onClick={() => setShowJumpGrid(false)}
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 min-w-[40px] min-h-[40px] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-5 overflow-y-auto grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
              {QUESTION_SHEETS.map((sheet) => {
                const isCurrent = sheet.sheetNumber === currentSheetNum;
                const isDone = Boolean(completedSheets[sheet.sheetNumber]);
                return (
                  <button
                    key={sheet.sheetNumber}
                    type="button"
                    onClick={() => {
                      goToSheet(sheet.sheetNumber);
                      setShowJumpGrid(false);
                    }}
                    className={`p-3 rounded-xl border text-left transition flex flex-col justify-between gap-1.5 min-h-[76px] ${
                      isCurrent
                        ? 'border-sky-500 bg-sky-50'
                        : 'border-slate-200 bg-white hover:border-sky-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-mono-tabular text-xs font-semibold text-slate-900">
                        #{String(sheet.sheetNumber).padStart(2, '0')}
                      </span>
                      {isDone ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <span className="font-mono-tabular text-[11px] text-slate-400">
                          {sheet.isLong
                            ? `${settings.longMinutes}m`
                            : `${settings.standardMinutes}m`}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-medium text-slate-700 line-clamp-2">
                      {sheet.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Presenter Settings Modal */}
      {showSettings && (
        <SettingsModal
          settings={settings}
          onChange={(next) => {
            setSettings(next);
            if (next.endTime !== settings.endTime) {
              setBypassedEndTime(null);
            }
          }}
          onRestartTest={() => {
            setCompletedSheets({});
            setCurrentSheetNum(1);
            setIsPaused(false);
            setViewMode('questions');
            setRemainingSeconds(getDurationSeconds(QUESTION_SHEETS[0], settings));
            setShowSettings(false);
          }}
          onLockNow={() => {
            setShowSettings(false);
            setAdminUnlocked(false);
            setManualLockActive(true);
          }}
          onClose={() => setShowSettings(false)}
        />
      )}

      {/* Password Prompt for Protected Actions */}
      {pendingAuth && !isBoardLocked && (
        <PasswordModal
          title={activeModalMeta.title}
          description={activeModalMeta.description}
          allowDismiss={true}
          showAdminKeepOption={true}
          onSuccess={handlePasswordSuccess}
          onCancel={() => setPendingAuth(null)}
        />
      )}

      {/* Fullscreen End-Time / Manual Lock Screen */}
      {isBoardLocked && (
        <div className="fixed inset-0 z-50 bg-slate-900/90 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md text-center mb-8 hidden" />
          <PasswordModal
            title={isEndTimeReached ? 'Test Time Ended — Locked' : 'Smart Board Locked'}
            description={
              isEndTimeReached
                ? `Scheduled ending time (${formatTime12(settings.endTime)}) reached. Enter password to unlock.`
                : 'Enter presenter password to unlock the smart board.'
            }
            allowDismiss={false}
            showAdminKeepOption={true}
            onSuccess={handlePasswordSuccess}
          />
        </div>
      )}

      {/* Subtle screen-reader live region for timer */}
      <span className="sr-only">
        Sheet {currentSheetNum} of 50, {formatCountdown(remainingSeconds)} remaining
      </span>
    </div>
  );
}
