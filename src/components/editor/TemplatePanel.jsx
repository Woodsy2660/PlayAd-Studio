import { useState } from "react";

const templates = [
  { id: "catch", icon: "capture", label: "Catch" },
  { id: "quiz", icon: "quiz", label: "Quiz" },
  { id: "spin", icon: "progress_activity", label: "Spin" },
  { id: "match", icon: "grid_view", label: "Match" },
  { id: "runner", icon: "directions_run", label: "Runner" },
];

export default function TemplatePanel({
  selectedTemplate,
  onTemplateChange,
  rewardText,
  onRewardTextChange,
  ctaText,
  onCtaTextChange,
  showLogo,
  onShowLogoChange,
}) {
  const [search, setSearch] = useState("");

  const filteredTemplates = templates.filter((t) =>
    t.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <aside className="w-[280px] bg-surface-container-low flex flex-col h-full z-40 overflow-y-auto">
      <div className="p-6 flex-1">
        {/* Templates Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-primary font-extrabold text-lg tracking-tight">Templates</h2>
            <span className="text-[10px] bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded-full font-bold uppercase">
              5 New
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {filteredTemplates.map((template) => {
              const isSelected = selectedTemplate === template.id;

              return (
                <button
                  key={template.id}
                  onClick={() => onTemplateChange(template.id)}
                  className="group cursor-pointer"
                >
                  <div
                    className={`aspect-square rounded-xl bg-white p-2 shadow-sm transition-all ${
                      isSelected
                        ? "ring-2 ring-secondary"
                        : "group-hover:ring-2 ring-secondary"
                    }`}
                  >
                    <div
                      className={`w-full h-full rounded-lg flex items-center justify-center overflow-hidden relative ${
                        isSelected ? "bg-secondary-container" : "bg-surface-container-highest"
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-4xl ${
                          isSelected ? "text-secondary" : "text-primary/20"
                        }`}
                      >
                        {template.icon}
                      </span>
                    </div>
                  </div>
                  <p
                    className={`text-[11px] font-bold text-center mt-2 uppercase tracking-wider ${
                      isSelected ? "text-secondary" : "text-primary"
                    }`}
                  >
                    {template.label}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Customise Section */}
        <div className="pt-6 border-t border-outline-variant/30">
          <h2 className="text-primary font-extrabold text-lg tracking-tight mb-6">Customise</h2>
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-2 block">
                Reward Text
              </label>
              <input
                type="text"
                value={rewardText}
                onChange={(e) => onRewardTextChange(e.target.value)}
                className="w-full bg-white border-none rounded-lg text-sm text-on-surface p-3 focus:ring-2 ring-secondary/50 shadow-sm transition-all"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-2 block">
                CTA Button Text
              </label>
              <input
                type="text"
                value={ctaText}
                onChange={(e) => onCtaTextChange(e.target.value)}
                className="w-full bg-white border-none rounded-lg text-sm text-on-surface p-3 focus:ring-2 ring-secondary/50 shadow-sm transition-all"
              />
            </div>

            <div className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm">
              <span className="text-xs font-bold text-primary">Show brand logo</span>
              <button
                onClick={() => onShowLogoChange(!showLogo)}
                className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${
                  showLogo ? "bg-secondary" : "bg-outline-variant"
                }`}
              >
                <div
                  className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-transform ${
                    showLogo ? "right-1" : "left-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 bg-primary text-white text-[10px] font-mono opacity-40 uppercase tracking-widest text-center">
        Editor v4.2.1-stable
      </div>
    </aside>
  );
}
