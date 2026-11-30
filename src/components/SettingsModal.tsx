import { Clock, Lock, Minus, Plus, RotateCcw, SlidersHorizontal, X } from 'lucide-react';

export interface BoardSettings {
  autoForward: boolean;
  standardMinutes: number;
  longMinutes: number;
  startTime: string;
  endTime: string;
  endTimeAutoLock: boolean;
  lockSlideNavToAdmin: boolean;
}

interface SettingsModalProps {
  settings: BoardSettings;
  onChange: (next: BoardSettings) => void;
  onRestartTest: () => void;
  onLockNow: () => void;
  onClose: () => void;
}

function clampMinutes(val: number): number {
  if (Number.isNaN(val)) return 0.5;
  return Math.min(30, Math.max(0.5, Math.round(val * 2) / 2));
}

export function SettingsModal({
  settings,
  onChange,
  onRestartTest,
  onLockNow,
  onClose,
}: SettingsModalProps) {
  const update = (patch: Partial<BoardSettings>) => {
    onChange({ ...settings, ...patch });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-modal-title"
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="w-5 h-5 text-sky-600" />
            <h2 id="settings-modal-title" className="text-lg font-semibold text-slate-900">
              Smart Board & Timer Settings
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Close settings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {/* Auto-Forward Controls */}
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Auto-Forward Slides</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Automatically advance when the circular countdown reaches zero.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.autoForward}
                onClick={() => update({ autoForward: !settings.autoForward })}
                className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                  settings.autoForward ? 'bg-sky-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    settings.autoForward ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Standard Image Duration */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
                <div>
                  <span className="text-sm font-semibold text-slate-900">
                    Standard Sheet Duration
                  </span>
                  <p className="text-xs text-slate-500">Default 3.5 min (1–3 questions)</p>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      update({ standardMinutes: clampMinutes(settings.standardMinutes - 0.5) })
                    }
                    className="w-11 h-11 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 flex items-center justify-center"
                    aria-label="Decrease standard duration"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <div className="text-center">
                    <span className="font-mono-tabular text-lg font-semibold text-slate-900">
                      {settings.standardMinutes.toFixed(1)}
                    </span>
                    <span className="text-xs text-slate-500 ml-1">min</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      update({ standardMinutes: clampMinutes(settings.standardMinutes + 0.5) })
                    }
                    className="w-11 h-11 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 flex items-center justify-center"
                    aria-label="Increase standard duration"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Long Image Duration */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
                <div>
                  <span className="text-sm font-semibold text-slate-900">
                    Long Sheet Duration
                  </span>
                  <p className="text-xs text-slate-500">Default 4.5 min (4–5 questions)</p>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      update({ longMinutes: clampMinutes(settings.longMinutes - 0.5) })
                    }
                    className="w-11 h-11 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 flex items-center justify-center"
                    aria-label="Decrease long sheet duration"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <div className="text-center">
                    <span className="font-mono-tabular text-lg font-semibold text-slate-900">
                      {settings.longMinutes.toFixed(1)}
                    </span>
                    <span className="text-xs text-slate-500 ml-1">min</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      update({ longMinutes: clampMinutes(settings.longMinutes + 0.5) })
                    }
                    className="w-11 h-11 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 flex items-center justify-center"
                    aria-label="Increase long sheet duration"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          <hr className="border-slate-200" />

          {/* Test Start & End Time Lock */}
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-sky-600" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Schedule & Auto-Lock at End Time
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Locks the screen with a password prompt when live time reaches Ending Time.
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.endTimeAutoLock}
                onClick={() => update({ endTimeAutoLock: !settings.endTimeAutoLock })}
                className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                  settings.endTimeAutoLock ? 'bg-sky-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    settings.endTimeAutoLock ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="start-time-input"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Starting Time
                </label>
                <input
                  id="start-time-input"
                  type="time"
                  value={settings.startTime}
                  onChange={(e) => update({ startTime: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-mono-tabular text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-600 min-h-[44px]"
                />
              </div>

              <div>
                <label
                  htmlFor="end-time-input"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Ending Time (Auto-Lock)
                </label>
                <input
                  id="end-time-input"
                  type="time"
                  value={settings.endTime}
                  onChange={(e) => update({ endTime: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-mono-tabular text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-600 min-h-[44px]"
                />
              </div>
            </div>
          </section>

          <hr className="border-slate-200" />

          {/* Touch Board Protection */}
          <section className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Lock Forward / Backward to Presenter Only
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                When enabled, students on the touch board cannot tap Forward or Backward unless presenter mode is unlocked.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.lockSlideNavToAdmin}
              onClick={() => update({ lockSlideNavToAdmin: !settings.lockSlideNavToAdmin })}
              className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                settings.lockSlideNavToAdmin ? 'bg-sky-600' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  settings.lockSlideNavToAdmin ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </section>
        </div>

        <div className="px-6 py-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50 rounded-b-2xl">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onRestartTest}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-100 min-h-[44px]"
            >
              <RotateCcw className="w-4 h-4" />
              Restart Sheet 1
            </button>
            <button
              type="button"
              onClick={onLockNow}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50 text-xs sm:text-sm font-medium text-rose-700 hover:bg-rose-100 min-h-[44px]"
            >
              <Lock className="w-4 h-4" />
              Lock Board Now
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 min-h-[44px]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
