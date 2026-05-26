import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';

// Top-right toast. Absolute (not fixed — demo rule #1), so render inside a
// `relative` container. Auto-dismisses after `duration` ms.
export default function Toast({ open, onClose, message, duration = 4000 }) {
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => onClose?.(), duration);
    return () => clearTimeout(t);
  }, [open, onClose, duration]);

  if (!open) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{ animation: 'toastIn 240ms cubic-bezier(0.2, 0, 0, 1)' }}
      className="absolute right-6 top-6 z-40 flex w-80 items-start gap-2.5 rounded-md bg-cream-50 p-3.5 shadow-warm-lg ring-1 ring-inset ring-cream-300"
    >
      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-mint-500" />
      <p className="flex-1 text-body-sm text-ink-700">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss"
        className="grid h-5 w-5 shrink-0 place-items-center rounded text-ink-400 hover:text-ink-700 focus-visible:outline-none focus-visible:shadow-focus"
      >
        <X size={14} strokeWidth={2} />
      </button>
    </div>
  );
}
