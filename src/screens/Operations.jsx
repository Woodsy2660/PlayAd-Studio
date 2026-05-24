import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProject } from "../context/ProjectContext";
import { actions } from "../context/ProjectContext";
import { motion } from "framer-motion";

const gameTypes = [
  { id: "catch", icon: "capture", label: "Catch", description: "Users catch falling items to win." },
  { id: "quiz", icon: "quiz", label: "Quiz", description: "Knowledge-based interactive challenges." },
  { id: "spin", icon: "sync", label: "Spin to Win", description: "Classic wheel-based prize mechanic." },
  { id: "match", icon: "grid_view", label: "Match", description: "Classic tile matching interactions." },
  { id: "runner", icon: "directions_run", label: "Runner", description: "Avoid obstacles in a scrolling world." },
];

const rewardTypes = ["Discount Code", "Free Trial", "Entry to Win", "None"];

export default function Operations() {
  const navigate = useNavigate();
  const { state, dispatch } = useProject();

  const [form, setForm] = useState({
    gameType: state.gameType || "runner",
    rewardType: state.rewardType || "Discount Code",
  });

  const handleNext = () => {
    dispatch({
      type: actions.SET_OPERATIONS_INFO,
      payload: form,
    });

    navigate("/editor");
  };

  const handleBack = () => {
    navigate("/onboarding/marketing");
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-body">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-slate-50/80 backdrop-blur-md shadow-sm flex justify-between items-center px-6 h-16">
        <div className="flex items-center gap-2">
          <span
            className="material-symbols-outlined text-primary text-2xl"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            play_circle
          </span>
          <span className="text-xl font-black text-primary tracking-tighter">
            PlayAd Studio
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs font-bold text-secondary">
            STEP 03/03
          </span>
          <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center overflow-hidden">
            <span className="material-symbols-outlined text-sm">person</span>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-12 px-6 max-w-3xl mx-auto min-h-screen">
        {/* Editorial Header */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex flex-col gap-1 mb-2">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-secondary">
              Game Mechanics
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-primary leading-tight">
              Choose your template
            </h1>
          </div>
          <p className="text-on-surface-variant max-w-[85%] leading-relaxed">
            Select the game mechanic that best fits your campaign goals. You can
            always customize further in the editor.
          </p>
        </motion.section>

        {/* Game Type Grid */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <label className="block text-[10px] font-black uppercase tracking-widest text-outline mb-4">
            Game Type
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {gameTypes.map((game) => {
              const isSelected = form.gameType === game.id;

              return (
                <button
                  key={game.id}
                  onClick={() => setForm((prev) => ({ ...prev, gameType: game.id }))}
                  className={`group relative p-6 rounded-2xl text-left transition-all duration-300 ${
                    isSelected
                      ? "bg-white ring-2 ring-tertiary-fixed-dim shadow-lg"
                      : "bg-surface-container-lowest hover:bg-surface-container-low"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                      isSelected
                        ? "bg-tertiary-fixed"
                        : "bg-surface-container-high group-hover:bg-secondary-container"
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-2xl ${
                        isSelected ? "text-primary" : "text-primary"
                      }`}
                      style={isSelected ? { fontVariationSettings: "'FILL' 1" } : {}}
                    >
                      {game.icon}
                    </span>
                  </div>
                  <h3 className="font-bold text-primary text-lg mb-1">
                    {game.label}
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {game.description}
                  </p>
                  {isSelected && (
                    <div className="absolute top-4 right-4">
                      <span
                        className="material-symbols-outlined text-tertiary-fixed-dim"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </motion.section>

        {/* Reward Type */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <label className="block text-[10px] font-black uppercase tracking-widest text-outline mb-4">
            Reward Type
          </label>
          <div className="flex flex-wrap gap-3">
            {rewardTypes.map((reward) => {
              const isSelected = form.rewardType === reward;

              return (
                <button
                  key={reward}
                  onClick={() => setForm((prev) => ({ ...prev, rewardType: reward }))}
                  className={`px-6 py-3 rounded-full text-sm font-bold border transition-all ${
                    isSelected
                      ? "bg-tertiary-fixed-dim text-primary border-tertiary-fixed-dim"
                      : "bg-white text-on-surface-variant border-outline-variant hover:border-secondary"
                  }`}
                >
                  {reward}
                </button>
              );
            })}
          </div>
        </motion.section>

        {/* Preview Card */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-primary-container rounded-2xl p-8 mb-12 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent"></div>
          <div className="relative z-10 flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-tertiary-fixed-dim flex items-center justify-center">
              <span
                className="material-symbols-outlined text-primary text-3xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                auto_awesome
              </span>
            </div>
            <div className="flex-1">
              <h3 className="text-white font-bold text-lg mb-1">
                Ready to create
              </h3>
              <p className="text-on-primary-container text-sm">
                Your {gameTypes.find((g) => g.id === form.gameType)?.label} game with{" "}
                {form.rewardType} reward is ready to customize in the editor.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Bottom Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-6"
        >
          <div className="flex justify-between items-center">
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
              className="bg-tertiary-fixed-dim hover:brightness-105 active:scale-[0.98] transition-all py-4 px-8 rounded-2xl shadow-xl shadow-tertiary-fixed-dim/20 flex items-center justify-center gap-3 group"
            >
              <span className="text-primary font-bold text-lg">
                Launch Editor
              </span>
              <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
                rocket_launch
              </span>
            </button>
          </div>
          <p className="text-center text-[10px] text-outline font-medium tracking-[0.2em] uppercase">
            Step 3 of 3 — Editor Launch
          </p>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 bg-surface-bright flex flex-col items-center gap-4">
        <div className="flex items-center gap-2 opacity-40 grayscale">
          <span className="material-symbols-outlined text-sm">play_circle</span>
          <span className="text-xs font-bold tracking-widest uppercase">
            PlayAd Studio
          </span>
        </div>
        <div className="flex gap-6">
          <a
            className="text-[10px] text-on-surface-variant uppercase tracking-[0.15em] hover:text-secondary transition-colors"
            href="#"
          >
            Privacy Policy
          </a>
          <a
            className="text-[10px] text-on-surface-variant uppercase tracking-[0.15em] hover:text-secondary transition-colors"
            href="#"
          >
            Help Center
          </a>
        </div>
        <p className="text-[10px] text-on-surface-variant opacity-50 uppercase tracking-widest mt-2">
          © 2024 PlayAd Studio. Engineered for Performance.
        </p>
      </footer>
    </div>
  );
}
