import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

// Absolute-positioned modal (NOT fixed — demo rule #1), so it must live inside a
// `relative` container that covers the area to be dimmed. Enter/exit via AnimatePresence.
export default function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  maxWidth = 560,
}) {
  const panelRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKey);
    panelRef.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const dur = reduce ? 0 : 0.24;

  return (
    <AnimatePresence>
      {open && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-6">
          <motion.div
            className="absolute inset-0 bg-ink-900/40 backdrop-blur-[4px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: dur }}
            onClick={onClose}
          />
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            style={{ maxWidth }}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: dur, ease: [0.2, 0, 0, 1] }}
            className="relative z-10 flex max-h-full w-full flex-col rounded-lg bg-cream-50 shadow-warm-xl outline-none"
          >
            <div className="flex shrink-0 items-start justify-between gap-4 p-6 pb-4">
              <div>
                <h3 className="text-h3 text-ink-900">{title}</h3>
                {subtitle && <p className="mt-1 text-body-sm text-ink-500">{subtitle}</p>}
              </div>
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-ink-500 transition-colors duration-fast ease-out hover:bg-cream-200 focus-visible:outline-none focus-visible:shadow-focus"
                >
                  <X size={18} strokeWidth={1.75} />
                </button>
              )}
            </div>

            {/* Only the body scrolls; header + footer stay pinned so the
                primary action is never pushed off-screen. */}
            <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-1">{children}</div>

            {footer && (
              <div className="flex shrink-0 items-center justify-between gap-3 border-t border-cream-300 p-6 pt-4">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
