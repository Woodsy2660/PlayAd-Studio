import { useState } from "react";
import PhoneMockup from "./PhoneMockup";

export default function PreviewPanel({
  template,
  primaryColor,
  secondaryColor,
  rewardText,
  ctaText,
  showLogo,
  businessName,
  logoFile,
}) {
  const [viewMode, setViewMode] = useState("mobile");

  return (
    <section className="flex-1 bg-surface-container-highest flex flex-col items-center justify-center relative p-8">
      {/* Canvas Tools */}
      <div className="absolute top-8 flex gap-1 p-1 bg-white/50 backdrop-blur-md rounded-full shadow-sm">
        <button
          onClick={() => setViewMode("mobile")}
          className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${
            viewMode === "mobile"
              ? "bg-primary text-white shadow-md"
              : "text-on-surface-variant hover:bg-white/50"
          }`}
        >
          Mobile
        </button>
        <button
          onClick={() => setViewMode("banner")}
          className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${
            viewMode === "banner"
              ? "bg-primary text-white shadow-md"
              : "text-on-surface-variant hover:bg-white/50"
          }`}
        >
          Banner
        </button>
      </div>

      {/* Phone Mockup */}
      <PhoneMockup
        template={template}
        primaryColor={primaryColor}
        secondaryColor={secondaryColor}
        rewardText={rewardText}
        ctaText={ctaText}
        showLogo={showLogo}
        businessName={businessName}
        logoFile={logoFile}
      />

      {/* Viewport Stats */}
      <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center px-4 py-2 bg-white/40 backdrop-blur rounded-lg text-[10px] font-mono text-primary font-bold">
        <span>ZOOM: 100%</span>
        <span>ASPECT: 9:16 (300x560)</span>
        <span>LAYOUT: RESPONSIVE_FULL</span>
      </div>
    </section>
  );
}
