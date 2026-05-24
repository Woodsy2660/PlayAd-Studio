import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const features = [
  {
    icon: "dashboard_customize",
    title: "Interactive Templates",
    description: "Industry-standard layouts ready for engagement.",
    bgColor: "bg-secondary-container/30",
    iconColor: "text-secondary",
  },
  {
    icon: "insights",
    title: "Real-time Analytics",
    description: "Live tracking of user interaction and conversions.",
    bgColor: "bg-tertiary-fixed-dim/20",
    iconColor: "text-tertiary-fixed-dim",
  },
  {
    icon: "auto_fix_high",
    title: "No-Code Editor",
    description: "Drag, drop, and launch without technical debt.",
    bgColor: "bg-primary-container/10",
    iconColor: "text-primary-container",
  },
];

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col items-center justify-center overflow-x-hidden relative">
      {/* Ambient Light Effects */}
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-[radial-gradient(circle_at_top_right,_#fdba49_0%,_transparent_25%),radial-gradient(circle_at_bottom_left,_#a3eefd_0%,_transparent_25%)]"></div>

      {/* Mobile Welcome Screen Container */}
      <main className="relative w-full max-w-[430px] min-h-screen bg-surface-bright flex flex-col items-center px-6 py-12 overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-[-100px] right-[-100px] w-80 h-80 bg-tertiary-fixed-dim/20 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-[-50px] left-[-50px] w-64 h-64 bg-secondary-container/30 rounded-full blur-[60px] pointer-events-none"></div>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full flex justify-between items-center mb-16 z-10"
        >
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-tertiary-fixed-dim text-3xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              play_circle
            </span>
            <h1 className="text-primary font-black tracking-tighter text-2xl uppercase">
              PlayAd Studio
            </h1>
          </div>
          <div className="bg-tertiary-fixed/30 px-3 py-1 rounded-full">
            <span className="text-on-tertiary-fixed-variant text-[10px] font-bold uppercase tracking-widest">
              warm & friendly
            </span>
          </div>
        </motion.header>

        {/* Logo Section */}
        <motion.section
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="w-full flex justify-center mb-12 relative group z-10"
        >
          <div className="relative w-64 h-64 flex items-center justify-center">
            <div className="absolute inset-0 bg-white/40 rounded-3xl blur-md"></div>
            <div className="relative w-56 h-56 bg-gradient-to-br from-primary-container to-primary rounded-3xl flex items-center justify-center shadow-2xl">
              <div className="w-24 h-24 bg-tertiary-fixed-dim rounded-2xl flex items-center justify-center transform rotate-12 shadow-xl">
                <span
                  className="material-symbols-outlined text-primary text-5xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  play_arrow
                </span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Headline Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full text-left mb-10 z-10"
        >
          <span className="text-secondary text-xs font-bold uppercase tracking-[0.2em] mb-2 block">
            The Creative Studio
          </span>
          <h2 className="text-primary text-4xl font-extrabold tracking-tight leading-tight mb-4">
            Welcome to the Studio
          </h2>
          <p className="text-on-surface-variant text-lg font-medium leading-relaxed">
            Professional playable ads built in minutes.
          </p>
        </motion.section>

        {/* Feature Grid */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="w-full grid grid-cols-1 gap-4 mb-12 z-10"
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-surface-container-lowest p-5 rounded-2xl flex items-center gap-4 transition-all duration-300 hover:bg-surface-container-low"
            >
              <div
                className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center ${feature.iconColor}`}
              >
                <span className="material-symbols-outlined">{feature.icon}</span>
              </div>
              <div>
                <h3 className="text-primary font-bold text-sm">{feature.title}</h3>
                <p className="text-on-surface-variant text-xs">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </motion.section>

        {/* CTA Footer */}
        <motion.footer
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="w-full mt-auto z-10"
        >
          <button
            onClick={() => navigate("/onboarding/business")}
            className="w-full bg-primary py-5 rounded-2xl flex items-center justify-center gap-3 transition-transform active:scale-95 group overflow-hidden relative shadow-lg"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary via-primary-container to-secondary opacity-20"></div>
            <span className="text-tertiary-fixed-dim font-bold text-xl relative z-10">
              Let's Go
            </span>
            <span className="material-symbols-outlined text-tertiary-fixed-dim relative z-10 transition-transform group-hover:translate-x-1">
              arrow_forward
            </span>
          </button>

          {/* Skip to Editor */}
          <button
            onClick={() => navigate("/editor")}
            className="w-full mt-4 py-3 text-outline font-medium text-sm hover:text-secondary transition-colors flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-lg">play_arrow</span>
            Skip to Editor
          </button>

          <p className="text-center mt-6 text-on-surface-variant/60 text-[10px] uppercase tracking-widest font-bold">
            © 2024 PlayAd Studio. Engineered for Performance.
          </p>
        </motion.footer>
      </main>
    </div>
  );
}
