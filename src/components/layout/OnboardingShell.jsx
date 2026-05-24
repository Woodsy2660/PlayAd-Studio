import { motion } from "framer-motion";
import ProgressBar from "../onboarding/ProgressBar";

export default function OnboardingShell({
  currentStep,
  title,
  subtitle,
  onBack,
  onNext,
  nextLabel = "Next",
  nextDisabled = false,
  children,
}) {
  return (
    <div className="min-h-screen bg-page text-on-surface">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm h-16 flex justify-between items-center px-8">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-xl">play_circle</span>
          <span className="text-xl font-black text-primary tracking-tighter">PlayAd Studio</span>
        </div>
        <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center">
          <span className="text-sm font-bold text-primary">U</span>
        </div>
      </header>

      <main className="pt-28 pb-20 px-6 flex flex-col items-center">
        {/* Progress Bar */}
        <ProgressBar currentStep={currentStep} />

        {/* Main Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="w-full max-w-[600px] bg-white rounded-xl p-8 shadow-sm mt-10"
        >
          <h1 className="text-2xl font-bold text-primary mb-2">{title}</h1>
          {subtitle && (
            <p className="text-on-surface-variant text-sm mb-8">{subtitle}</p>
          )}

          {children}

          {/* Footer Actions */}
          <div className="flex justify-between mt-8 pt-6 border-t border-outline-variant/20">
            {onBack ? (
              <button
                onClick={onBack}
                className="text-outline font-medium hover:text-primary transition-colors flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-sm">arrow_back_ios</span>
                Back
              </button>
            ) : (
              <div />
            )}

            <button
              onClick={onNext}
              disabled={nextDisabled}
              className="bg-accent text-primary font-bold px-8 py-3 rounded-lg shadow-lg hover:brightness-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {nextLabel}
            </button>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 bg-transparent">
        <div className="max-w-7xl mx-auto px-8 flex flex-col items-center gap-4">
          <p className="text-xs uppercase tracking-widest text-on-surface-variant text-center">
            © 2024 PlayAd Studio. Engineered for Performance.
          </p>
          <div className="flex gap-6">
            <a className="text-xs uppercase tracking-widest text-outline hover:text-secondary transition-colors" href="#">Privacy Policy</a>
            <a className="text-xs uppercase tracking-widest text-outline hover:text-secondary transition-colors" href="#">Terms of Service</a>
            <a className="text-xs uppercase tracking-widest text-outline hover:text-secondary transition-colors" href="#">Help Center</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
