import { FormEvent, useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Lock, ShieldCheck, X } from 'lucide-react';
import { isValidPassword } from '../data/questions';

interface PasswordModalProps {
  title: string;
  description: string;
  allowDismiss?: boolean;
  showAdminKeepOption?: boolean;
  onSuccess: (keepAdminUnlocked: boolean) => void;
  onCancel?: () => void;
}

export function PasswordModal({
  title,
  description,
  allowDismiss = true,
  showAdminKeepOption = false,
  onSuccess,
  onCancel,
}: PasswordModalProps) {
  const [value, setValue] = useState('');
  const [showText, setShowText] = useState(false);
  const [keepUnlocked, setKeepUnlocked] = useState(true);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isValidPassword(value)) {
      setError('');
      onSuccess(keepUnlocked);
    } else {
      setError('Incorrect password. Please try again.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => {
        if (allowDismiss && onCancel) onCancel();
      }}
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="password-modal-title"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="password-modal-title"
                className="text-lg font-semibold text-slate-900"
              >
                {title}
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">{description}</p>
            </div>
          </div>
          {allowDismiss && onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label="Close password dialog"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="board-password-input"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Access Password
            </label>
            <div className="relative">
              <input
                ref={inputRef}
                id="board-password-input"
                type={showText ? 'text' : 'password'}
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter password"
                autoComplete="off"
                className="w-full px-4 py-3 pr-12 text-base rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-600"
              />
              <button
                type="button"
                onClick={() => setShowText((s) => !s)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-slate-500 hover:text-slate-800 rounded-lg"
                aria-label={showText ? 'Hide password' : 'Show password'}
              >
                {showText ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {error && (
              <p className="mt-2 text-sm font-medium text-rose-700" role="alert">
                {error}
              </p>
            )}
          </div>

          {showAdminKeepOption && (
            <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer select-none py-1">
              <input
                type="checkbox"
                checked={keepUnlocked}
                onChange={(e) => setKeepUnlocked(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              />
              <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" />
              <span>Keep presenter controls unlocked until manually locked</span>
            </label>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            {allowDismiss && onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 min-h-[44px]"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition min-h-[44px]"
            >
              Unlock
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
