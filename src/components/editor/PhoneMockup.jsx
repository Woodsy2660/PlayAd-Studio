const gameLabels = {
  catch: "Ready to Win?",
  quiz: "Quiz Time!",
  spin: "Spin to Win!",
  match: "Match & Win!",
  runner: "Run & Score!",
};

const gameIcons = {
  catch: "capture",
  quiz: "quiz",
  spin: "progress_activity",
  match: "grid_view",
  runner: "directions_run",
};

export default function PhoneMockup({
  template,
  primaryColor,
  secondaryColor,
  rewardText,
  ctaText,
  showLogo,
  businessName,
  logoFile,
}) {
  return (
    <div className="w-[300px] h-[560px] bg-primary rounded-[48px] p-3 shadow-[0_40px_80px_-20px_rgba(4,18,46,0.3)] border-8 border-primary-container relative">
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-primary-container rounded-b-2xl z-20"></div>

      {/* Screen Content */}
      <div className="w-full h-full bg-surface rounded-[36px] overflow-hidden relative flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          {/* Logo Area */}
          <div className="w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center mb-6 shadow-lg">
            {showLogo && logoFile ? (
              <img src={logoFile} alt="Logo" className="w-10 h-10 object-contain" />
            ) : (
              <span
                className="material-symbols-outlined text-accent text-3xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                play_circle
              </span>
            )}
          </div>

          <h3 className="text-primary font-black text-2xl leading-tight mb-2">
            {gameLabels[template] || "Ready to Play?"}
          </h3>
          <p className="text-on-surface-variant text-sm mb-8">
            Complete the challenge below to unlock your special offer.
          </p>

          {/* Mini Game Placeholder */}
          <div className="w-full aspect-[4/5] bg-white rounded-2xl shadow-inner border border-outline-variant/20 flex flex-col items-center justify-center gap-4">
            <div className="flex gap-2">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary">question_mark</span>
              </div>
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary">question_mark</span>
              </div>
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary">question_mark</span>
              </div>
            </div>
            <div className="text-[10px] font-mono text-secondary uppercase tracking-widest font-bold">
              Pick a card
            </div>
          </div>
        </div>

        {/* App Footer Action */}
        <div className="p-6 bg-white border-t border-outline-variant/10">
          <div className="text-center mb-4">
            <span className="text-xs font-bold text-primary block mb-1">{rewardText}</span>
          </div>
          <button
            className="w-full py-3 rounded-xl font-bold text-sm shadow-lg"
            style={{ backgroundColor: secondaryColor || "#096875", color: "#fff" }}
          >
            {ctaText}
          </button>
        </div>
      </div>
    </div>
  );
}
