import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProject } from "../context/ProjectContext";
import { actions } from "../context/ProjectContext";
import { motion } from "framer-motion";

const brandAccents = [
  {
    id: "sunset",
    name: "Sunset Coral",
    description: "Warm, away from sea-of-blue SaaS. Friendlier to small business.",
    tag: "warm & friendly",
    colors: ["#fffcf7", "#2a1b3d", "#ff5733"],
    primary: "#ff5733",
  },
  {
    id: "ocean",
    name: "Ocean Deep",
    description: "Professional and trustworthy. Perfect for B2B brands.",
    tag: "professional",
    colors: ["#f0f9ff", "#0c4a6e", "#0891b2"],
    primary: "#0891b2",
  },
];

export default function BusinessInfo() {
  const navigate = useNavigate();
  const { state, dispatch } = useProject();

  const [form, setForm] = useState({
    businessName: state.businessName || "",
    website: state.website || "",
    brandAccent: state.brandAccent || "sunset",
    primaryColor: state.primaryColor || "#04122E",
    secondaryColor: state.secondaryColor || "#FDBA49",
  });

  const selectedAccent = brandAccents.find((a) => a.id === form.brandAccent) || brandAccents[0];

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleNext = () => {
    if (!form.businessName.trim()) return;

    dispatch({
      type: actions.SET_BUSINESS_INFO,
      payload: {
        businessName: form.businessName,
        website: form.website,
        brandAccent: form.brandAccent,
        primaryColor: form.primaryColor,
        secondaryColor: form.secondaryColor,
      },
    });

    navigate("/onboarding/marketing");
  };

  const handleBack = () => {
    navigate("/onboarding/welcome");
  };

  const isValid = form.businessName.trim();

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
            STEP 01/03
          </span>
          <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center overflow-hidden">
            <span className="material-symbols-outlined text-sm">person</span>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-12 px-6 max-w-xl mx-auto min-h-screen">
        {/* Editorial Header */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex flex-col gap-1 mb-2">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-secondary">
              Identity Architect
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-primary leading-tight">
              Brand Setup
            </h1>
          </div>
          <p className="text-on-surface-variant max-w-[85%] leading-relaxed">
            Let's define your studio's visual core. These settings will
            automatically style your upcoming playable ads for a cohesive user
            experience.
          </p>
        </motion.section>

        {/* Form Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-10"
        >
          {/* Studio Details */}
          <section className="space-y-6">
            <div className="group">
              <label className="block text-[10px] font-black uppercase tracking-widest text-outline mb-2 group-focus-within:text-secondary transition-colors">
                Studio Name
              </label>
              <input
                type="text"
                value={form.businessName}
                onChange={handleChange("businessName")}
                placeholder="e.g. Sunset Interactive"
                className="w-full bg-surface-container-lowest border-none border-b-2 border-transparent focus:ring-0 focus:border-secondary transition-all px-0 py-3 text-lg font-medium placeholder:text-outline-variant/50"
              />
            </div>

            <div className="group">
              <label className="block text-[10px] font-black uppercase tracking-widest text-outline mb-2 group-focus-within:text-secondary transition-colors">
                Brand Website
              </label>
              <input
                type="url"
                value={form.website}
                onChange={handleChange("website")}
                placeholder="https://yourstudio.com"
                className="w-full bg-surface-container-lowest border-none border-b-2 border-transparent focus:ring-0 focus:border-secondary transition-all px-0 py-3 text-lg font-medium placeholder:text-outline-variant/50"
              />
            </div>
          </section>

          {/* Brand Accent Selector */}
          <section>
            <label className="block text-[10px] font-black uppercase tracking-widest text-outline mb-4">
              Primary Brand Accent
            </label>
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm shadow-primary/5 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-primary">
                    {selectedAccent.name}
                  </h3>
                  <p className="text-sm text-on-surface-variant mt-1 leading-snug">
                    {selectedAccent.description}
                  </p>
                </div>
                <div className="px-3 py-1 bg-tertiary-fixed/30 rounded-full">
                  <span className="text-[10px] font-bold text-on-tertiary-fixed-variant uppercase tracking-wide">
                    {selectedAccent.tag}
                  </span>
                </div>
              </div>

              {/* Palette Visualizer */}
              <div className="flex gap-3">
                {selectedAccent.colors.map((color, i) => (
                  <div
                    key={i}
                    className={`w-12 h-12 rounded-xl shadow-md ${
                      i === selectedAccent.colors.length - 1
                        ? "ring-4 ring-tertiary-fixed-dim/30 flex items-center justify-center"
                        : ""
                    }`}
                    style={{ backgroundColor: color }}
                  >
                    {i === selectedAccent.colors.length - 1 && (
                      <span className="material-symbols-outlined text-white text-lg">
                        check
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Preview */}
              <div className="relative h-48 w-full rounded-xl overflow-hidden bg-surface flex items-center justify-center p-8">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-container/20 to-transparent"></div>
                <div className="relative z-10 w-full max-w-xs bg-white/40 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-white/20">
                  <h4 className="text-primary font-bold text-lg leading-tight mb-2">
                    Make every ad worth playing.
                  </h4>
                  <p className="text-xs text-primary/60 mb-4">
                    Drag, drop, launch — no code, no agency.
                  </p>
                  <button
                    className="text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-lg flex items-center gap-2"
                    style={{ backgroundColor: selectedAccent.primary }}
                  >
                    Get started
                    <span className="material-symbols-outlined text-sm">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Accent Selector Grid */}
          <section className="grid grid-cols-2 gap-4">
            {brandAccents.map((accent) => (
              <button
                key={accent.id}
                onClick={() =>
                  setForm((prev) => ({ ...prev, brandAccent: accent.id }))
                }
                className={`p-4 rounded-2xl bg-surface-container border border-outline-variant/10 transition-all cursor-pointer text-left ${
                  form.brandAccent === accent.id
                    ? "opacity-100 ring-2 ring-tertiary-fixed-dim"
                    : "opacity-50 grayscale hover:grayscale-0 hover:opacity-100"
                }`}
              >
                <div
                  className="w-6 h-6 rounded-full mb-2"
                  style={{ backgroundColor: accent.primary }}
                ></div>
                <p className="text-[10px] font-bold uppercase tracking-tighter">
                  {accent.name}
                </p>
              </button>
            ))}
          </section>
        </motion.div>

        {/* Bottom Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-16 space-y-6"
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
              disabled={!isValid}
              className="bg-tertiary-fixed-dim hover:brightness-105 active:scale-[0.98] transition-all py-4 px-8 rounded-2xl shadow-xl shadow-tertiary-fixed-dim/20 flex items-center justify-center gap-3 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="text-primary font-bold text-lg">
                Continue to Goals
              </span>
              <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
                chevron_right
              </span>
            </button>
          </div>
          <p className="text-center text-[10px] text-outline font-medium tracking-[0.2em] uppercase">
            Step 1 of 3 — Campaign Goals Next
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
