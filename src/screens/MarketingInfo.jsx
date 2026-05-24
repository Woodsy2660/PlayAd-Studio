import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProject } from "../context/ProjectContext";
import { actions } from "../context/ProjectContext";
import { motion } from "framer-motion";

const campaignGoals = [
  {
    id: "awareness",
    icon: "campaign",
    title: "Brand Awareness",
    description: "Reach the largest possible audience and build recognition for your brand identity.",
  },
  {
    id: "leads",
    icon: "person_add",
    title: "Lead Generation",
    description: "Collect high-intent user information directly through interactive lead forms.",
  },
  {
    id: "installs",
    icon: "install_mobile",
    title: "App Installs",
    description: "Drive direct traffic to the App Store or Play Store to increase your user base.",
  },
  {
    id: "conversions",
    icon: "shopping_cart",
    title: "Direct Conversions",
    description: "Encourage immediate purchases or specific in-game actions from users.",
  },
];

const metrics = [
  { label: "Est. Reach Increase", value: "45.2K", change: "+24%", color: "secondary" },
  { label: "Target CTR", value: "4.82%", tag: "OPTIMAL", color: "tertiary-fixed-dim" },
  { label: "Cost Efficiency", value: "$1.15", tag: "-12% CPA", color: "primary" },
];

export default function MarketingInfo() {
  const navigate = useNavigate();
  const { state, dispatch } = useProject();

  const [selectedGoal, setSelectedGoal] = useState(state.campaignGoal || "awareness");

  const handleNext = () => {
    dispatch({
      type: actions.SET_MARKETING_INFO,
      payload: { campaignGoal: selectedGoal },
    });

    navigate("/onboarding/operations");
  };

  const handleBack = () => {
    navigate("/onboarding/business");
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-body">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-slate-50/80 backdrop-blur-md shadow-sm flex justify-between items-center px-8 h-16">
        <div className="flex items-center gap-3">
          <span
            className="material-symbols-outlined text-primary text-2xl"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            play_circle
          </span>
          <h1 className="text-xl font-black text-primary tracking-tighter">
            PlayAd Studio
          </h1>
        </div>
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex gap-8">
            <a className="font-bold text-lg text-on-surface-variant hover:text-secondary transition-colors" href="#">
              Templates
            </a>
            <a className="font-bold text-lg text-on-surface-variant hover:text-secondary transition-colors" href="#">
              Assets
            </a>
            <a className="font-bold text-lg text-on-surface-variant hover:text-secondary transition-colors" href="#">
              Analytics
            </a>
          </nav>
          <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center overflow-hidden border-2 border-surface-container">
            <span className="material-symbols-outlined text-primary">person</span>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-32 px-4 md:px-8 max-w-5xl mx-auto min-h-screen">
        {/* Step Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <span className="font-mono text-secondary text-sm uppercase tracking-widest font-bold">
            Step 02 of 03
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary leading-tight mt-2">
            What are your campaign goals?
          </h2>
          <p className="text-on-surface-variant max-w-xl mt-2">
            Select the primary outcome you want to achieve with this playable
            campaign. We'll optimize your ad interactions based on this choice.
          </p>
        </motion.div>

        {/* Bento Grid Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {campaignGoals.map((goal) => {
            const isSelected = selectedGoal === goal.id;

            return (
              <button
                key={goal.id}
                onClick={() => setSelectedGoal(goal.id)}
                className={`group relative bg-surface-container-lowest p-8 rounded-xl flex flex-col gap-6 transition-all duration-300 hover:translate-y-[-4px] text-left ${
                  isSelected
                    ? "ring-2 ring-tertiary-fixed-dim bg-white"
                    : "hover:bg-surface-bright"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    isSelected
                      ? "bg-tertiary-fixed"
                      : "bg-surface-container-high group-hover:bg-secondary-container"
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-3xl ${
                      isSelected ? "text-primary" : "text-primary"
                    }`}
                    style={isSelected ? { fontVariationSettings: "'FILL' 1" } : {}}
                  >
                    {goal.icon}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2 leading-tight">
                    {goal.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {goal.description}
                  </p>
                </div>
                <div className="absolute top-4 right-4">
                  {isSelected ? (
                    <span
                      className="material-symbols-outlined text-tertiary-fixed-dim"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check_circle
                    </span>
                  ) : (
                    <span className="material-symbols-outlined text-outline-variant opacity-0 group-hover:opacity-100 transition-opacity">
                      radio_button_unchecked
                    </span>
                  )}
                </div>
                {isSelected && (
                  <div className="absolute inset-0 bg-gradient-to-tr from-tertiary-fixed-dim/5 to-transparent rounded-xl pointer-events-none"></div>
                )}
              </button>
            );
          })}
        </motion.div>

        {/* Metric Insights Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-20"
        >
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-secondary mb-2 block">
                Projected Impact
              </span>
              <h3 className="text-2xl font-bold text-primary">
                Performance Forecast
              </h3>
            </div>
            <button className="hidden md:flex text-secondary font-bold text-sm items-center gap-2 hover:underline">
              View Historical Benchmarks
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {metrics.map((metric, i) => (
              <div
                key={i}
                className={`bg-surface-container-low p-6 rounded-xl border-l-4 ${
                  metric.color === "secondary"
                    ? "border-secondary"
                    : metric.color === "tertiary-fixed-dim"
                    ? "border-tertiary-fixed-dim"
                    : "border-primary"
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-on-surface-variant text-sm font-medium">
                    {metric.label}
                  </span>
                  <div
                    className={`px-2 py-1 rounded-full flex items-center gap-1 ${
                      metric.color === "secondary"
                        ? "bg-secondary-container"
                        : metric.color === "tertiary-fixed-dim"
                        ? "bg-tertiary-fixed"
                        : "bg-surface-container-highest"
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[14px] ${
                        metric.color === "secondary"
                          ? "text-on-secondary-container"
                          : metric.color === "tertiary-fixed-dim"
                          ? "text-on-tertiary-fixed"
                          : "text-primary"
                      }`}
                    >
                      {metric.change ? "trending_up" : metric.tag.includes("CPA") ? "savings" : "target"}
                    </span>
                    <span
                      className={`text-[10px] font-bold ${
                        metric.color === "secondary"
                          ? "text-on-secondary-container"
                          : metric.color === "tertiary-fixed-dim"
                          ? "text-on-tertiary-fixed"
                          : "text-primary"
                      }`}
                    >
                      {metric.change || metric.tag}
                    </span>
                  </div>
                </div>
                <div className="font-mono text-3xl font-bold text-primary tracking-tighter">
                  {metric.value}
                </div>
                <div className="mt-4 h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      metric.color === "secondary"
                        ? "bg-secondary w-3/4"
                        : metric.color === "tertiary-fixed-dim"
                        ? "bg-tertiary-fixed-dim w-1/2"
                        : "bg-primary w-2/3"
                    }`}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Bottom Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16 flex justify-between items-center"
        >
          <button
            onClick={handleBack}
            className="text-outline font-medium hover:text-primary transition-colors flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-sm">
              arrow_back_ios
            </span>
            Back
          </button>
          <button
            onClick={handleNext}
            className="bg-tertiary-fixed-dim text-primary font-bold px-10 py-4 rounded-lg flex items-center gap-2 transition-transform hover:scale-105 active:scale-95 shadow-lg"
          >
            Continue
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-surface-bright w-full py-12 border-t border-surface-container-highest/50">
        <div className="max-w-7xl mx-auto px-8 flex flex-col items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">
              play_circle
            </span>
            <span className="font-bold text-primary text-lg tracking-tighter">
              PlayAd Studio
            </span>
          </div>
          <nav className="flex flex-wrap justify-center gap-8">
            <a className="text-xs uppercase tracking-widest text-on-surface-variant hover:text-secondary transition-colors" href="#">
              Privacy Policy
            </a>
            <a className="text-xs uppercase tracking-widest text-on-surface-variant hover:text-secondary transition-colors" href="#">
              Terms of Service
            </a>
            <a className="text-xs uppercase tracking-widest text-on-surface-variant hover:text-secondary transition-colors" href="#">
              Help Center
            </a>
          </nav>
          <p className="text-xs uppercase tracking-widest text-outline opacity-80">
            © 2024 PlayAd Studio. Engineered for Performance.
          </p>
        </div>
      </footer>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white/90 backdrop-blur-md border-t border-surface-container flex items-center justify-around px-4 z-50">
        <button className="flex flex-col items-center text-secondary">
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            dashboard_customize
          </span>
          <span className="text-[10px] font-bold mt-1">Editor</span>
        </button>
        <button className="flex flex-col items-center text-outline">
          <span className="material-symbols-outlined">perm_media</span>
          <span className="text-[10px] font-medium mt-1">Assets</span>
        </button>
        <button className="flex flex-col items-center text-outline">
          <span className="material-symbols-outlined">insights</span>
          <span className="text-[10px] font-medium mt-1">Metrics</span>
        </button>
        <button className="flex flex-col items-center text-outline">
          <span className="material-symbols-outlined">settings</span>
          <span className="text-[10px] font-medium mt-1">Settings</span>
        </button>
      </nav>
    </div>
  );
}
