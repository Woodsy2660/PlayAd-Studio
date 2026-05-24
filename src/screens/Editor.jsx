import { useState } from "react";
import { useProject } from "../context/ProjectContext";
import Navbar from "../components/editor/Navbar";
import TemplatePanel from "../components/editor/TemplatePanel";
import PreviewPanel from "../components/editor/PreviewPanel";
import AgentPanel from "../components/editor/AgentPanel";

const rewardTextDefaults = {
  "Discount Code": "Get 20% Off Your Next Trip",
  "Free Trial": "Start your free trial!",
  "Entry to Win": "Enter to win big prizes!",
  None: "Play now!",
};

export default function Editor() {
  const { state } = useProject();

  const [selectedTemplate, setSelectedTemplate] = useState(state.gameType || "catch");
  const [rewardText, setRewardText] = useState(
    rewardTextDefaults[state.rewardType] || "Get 20% Off Your Next Trip"
  );
  const [ctaText, setCtaText] = useState("Claim Reward");
  const [showLogo, setShowLogo] = useState(!!state.logoFile);

  return (
    <div className="h-screen bg-background text-on-surface flex flex-col overflow-hidden">
      <Navbar />

      <main className="flex flex-1 pt-14 h-full overflow-hidden">
        <TemplatePanel
          selectedTemplate={selectedTemplate}
          onTemplateChange={setSelectedTemplate}
          rewardText={rewardText}
          onRewardTextChange={setRewardText}
          ctaText={ctaText}
          onCtaTextChange={setCtaText}
          showLogo={showLogo}
          onShowLogoChange={setShowLogo}
        />

        <PreviewPanel
          template={selectedTemplate}
          primaryColor={state.primaryColor}
          secondaryColor={state.secondaryColor}
          rewardText={rewardText}
          ctaText={ctaText}
          showLogo={showLogo}
          businessName={state.businessName}
          logoFile={state.logoFile}
        />

        <AgentPanel />
      </main>
    </div>
  );
}
