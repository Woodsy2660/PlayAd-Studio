import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-on-surface font-body">
      {/* Top Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-surface-bright/80 backdrop-blur-xl shadow-sm h-16 flex justify-between items-center px-6">
        <div className="flex items-center gap-2">
          <span
            className="material-symbols-outlined text-tertiary-fixed-dim text-2xl"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            play_circle
          </span>
          <span className="font-display font-black text-xl tracking-tighter text-primary">
            PlayAd Studio
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/editor")}
            className="hidden md:flex text-on-surface-variant font-medium text-sm hover:text-secondary transition-colors"
          >
            Try Editor
          </button>
          <button className="hidden md:flex text-on-surface-variant font-medium text-sm hover:text-secondary transition-colors">
            Login
          </button>
          <div className="h-8 w-8 rounded-full bg-surface-container-highest border border-outline-variant/20 flex items-center justify-center overflow-hidden">
            <span className="material-symbols-outlined text-primary text-xl">
              account_circle
            </span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-24 pb-12 px-6 max-w-lg mx-auto md:max-w-7xl md:grid md:grid-cols-12 md:gap-12 md:items-center">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="md:col-span-7 lg:col-span-6 space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-tertiary-fixed/30 rounded-full">
            <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-tertiary-fixed-variant">
              Warm & Friendly Studio
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-primary tracking-tight leading-[1.1] md:-ml-1">
            Make every ad <span className="text-secondary italic">worth</span>{" "}
            playing.
          </h1>

          <p className="text-lg text-on-surface-variant leading-relaxed">
            Drag, drop, launch — no code, no agency. Create high-performance
            playable experiences that customers actually love.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={() => navigate("/onboarding/welcome")}
              className="bg-tertiary-fixed-dim text-primary font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-2 group shadow-[0_32px_64px_-12px_rgba(4,18,46,0.08)] hover:scale-[1.02] active:scale-95 transition-all"
            >
              Get started
              <span className="material-symbols-outlined text-xl transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </button>
            <button
              onClick={() => navigate("/editor")}
              className="bg-surface-container-lowest text-primary border border-outline-variant/30 font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors"
            >
              <span className="material-symbols-outlined text-xl">
                play_arrow
              </span>
              Skip to Editor
            </button>
          </div>

          {/* Trust Badges */}
          <div className="pt-8 border-t border-outline-variant/10">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-1">
                <div className="text-3xl font-mono font-bold text-secondary tracking-tighter">
                  10X
                </div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-outline">
                  Faster Production
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-mono font-bold text-secondary tracking-tighter">
                  45%
                </div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-outline">
                  Avg Conversion
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Visual Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 md:mt-0 md:col-span-5 lg:col-span-6 relative"
        >
          <div className="absolute -top-12 -right-6 w-32 h-32 bg-secondary-container/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-12 -left-6 w-48 h-48 bg-tertiary-fixed/20 rounded-full blur-3xl"></div>

          <div className="relative bg-surface-container-lowest rounded-2xl p-4 shadow-[0_32px_64px_-12px_rgba(4,18,46,0.04)] border border-white/40">
            <div className="w-full h-80 bg-gradient-to-br from-primary-container to-primary rounded-xl flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(253,186,73,0.2)_0%,_transparent_70%)]"></div>
              <div className="w-24 h-24 bg-tertiary-fixed-dim rounded-2xl flex items-center justify-center shadow-2xl transform rotate-12">
                <span
                  className="material-symbols-outlined text-primary text-5xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  play_arrow
                </span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between px-2 pb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center">
                  <span
                    className="material-symbols-outlined text-secondary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    grid_view
                  </span>
                </div>
                <div>
                  <div className="text-sm font-bold text-primary">
                    Interactive Maze Ad
                  </div>
                  <div className="text-[10px] font-mono text-outline uppercase tracking-wider">
                    Active Experiment
                  </div>
                </div>
              </div>
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full border-2 border-surface-container-lowest bg-primary flex items-center justify-center text-[10px] text-white font-bold">
                  JD
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-surface-container-lowest bg-secondary-container flex items-center justify-center text-[10px] text-secondary font-bold">
                  SM
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* How It Works Section */}
      <section className="bg-surface-container-low py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-secondary">
              The Studio Workflow
            </h2>
            <h3 className="text-3xl font-black text-primary tracking-tight">
              Three steps to virality.
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-surface-container-lowest p-8 rounded-2xl space-y-6 group hover:translate-y-[-4px] transition-transform duration-300">
              <div className="w-12 h-12 rounded-xl bg-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary">
                  category
                </span>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-primary text-xl">
                  Choose a Blueprint
                </h4>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  Select from 50+ proven mechanics designed for maximum
                  engagement and scroll-stopping power.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-2xl space-y-6 group hover:translate-y-[-4px] transition-transform duration-300">
              <div className="w-12 h-12 rounded-xl bg-tertiary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined text-tertiary-container">
                  brush
                </span>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-primary text-xl">
                  Branding Inject
                </h4>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  Drop your assets. Our smart layout engine aligns your brand
                  colors and logos with editorial precision.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-2xl space-y-6 group hover:translate-y-[-4px] transition-transform duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary-fixed">
                  rocket_launch
                </span>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-primary text-xl">
                  Instant Deploy
                </h4>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  Export to any major ad platform. No complex integrations or
                  developer hand-offs required.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 order-2 md:order-1">
            <div className="space-y-4">
              <div className="h-1 w-12 bg-tertiary-fixed-dim rounded-full"></div>
              <h2 className="text-3xl md:text-5xl font-black text-primary leading-tight tracking-tighter">
                Insights that drive actual revenue.
              </h2>
            </div>
            <div className="grid gap-6">
              {[
                "Real-time interaction heatmaps for every ad unit.",
                "Automated A/B testing on gameplay difficulty levels.",
                "Deep-funnel conversion tracking integrated with Shopify.",
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary text-sm">
                      check
                    </span>
                  </div>
                  <p className="text-on-surface-variant text-sm">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 md:order-2 bg-primary rounded-[2rem] p-8 relative overflow-hidden h-[400px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-secondary/20 via-transparent to-transparent"></div>
            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-secondary-fixed-dim uppercase tracking-[0.2em]">
                  Global Performance Index
                </span>
                <span className="text-[10px] font-mono text-surface-container-highest opacity-40">
                  AUTO-SYNC: ON
                </span>
              </div>
              <div className="h-48 w-full bg-surface-container-lowest/5 rounded-xl flex items-end justify-between p-4 gap-2">
                <div className="w-full bg-secondary/30 h-[20%] rounded-t-sm"></div>
                <div className="w-full bg-secondary/40 h-[40%] rounded-t-sm"></div>
                <div className="w-full bg-secondary/60 h-[35%] rounded-t-sm"></div>
                <div className="w-full bg-secondary/80 h-[70%] rounded-t-sm"></div>
                <div className="w-full bg-tertiary-fixed-dim h-[90%] rounded-t-sm shadow-[0_0_20px_rgba(253,186,73,0.3)]"></div>
                <div className="w-full bg-secondary/50 h-[55%] rounded-t-sm"></div>
              </div>
              <div className="pt-4 flex items-center gap-4">
                <div className="text-4xl font-mono font-black text-white">
                  +84%
                </div>
                <div className="text-xs text-on-primary-container leading-tight uppercase tracking-widest">
                  Growth in user
                  <br />
                  retention rate
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 mb-24">
        <div className="max-w-7xl mx-auto bg-primary-container rounded-[2.5rem] p-12 md:p-24 text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-tertiary-fixed/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter max-w-2xl mx-auto">
              Ready to play your way to the top?
            </h2>
            <p className="text-on-primary-container max-w-lg mx-auto">
              Join 1,200+ brands building the future of mobile commerce. No
              credit card required to start.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <button
                onClick={() => navigate("/onboarding/welcome")}
                className="bg-tertiary-fixed-dim text-primary font-bold px-10 py-5 rounded-2xl shadow-[0_32px_64px_-12px_rgba(4,18,46,0.08)] hover:scale-105 transition-transform"
              >
                Start your free trial
              </button>
              <button
                onClick={() => navigate("/editor")}
                className="bg-white/10 text-white font-bold px-10 py-5 rounded-2xl backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all"
              >
                Skip to Editor
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-bright py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">
              play_circle
            </span>
            <span className="font-display font-bold text-primary tracking-tighter">
              PlayAd Studio
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a
              className="text-xs uppercase tracking-widest text-on-surface-variant font-bold hover:text-secondary transition-colors"
              href="#"
            >
              Privacy Policy
            </a>
            <a
              className="text-xs uppercase tracking-widest text-on-surface-variant font-bold hover:text-secondary transition-colors"
              href="#"
            >
              Terms of Service
            </a>
            <a
              className="text-xs uppercase tracking-widest text-on-surface-variant font-bold hover:text-secondary transition-colors"
              href="#"
            >
              Help Center
            </a>
          </div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-outline text-center">
            © 2024 PlayAd Studio. Engineered for Performance.
          </p>
        </div>
      </footer>
    </div>
  );
}
