import { useProject } from "../../context/ProjectContext";

export default function Navbar() {
  const { state } = useProject();

  const handleExport = () => {
    alert("Export coming soon!");
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-primary-container h-14 flex justify-between items-center px-6 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-accent">play_circle</span>
        <div className="flex gap-1 items-baseline">
          <span className="text-accent font-black tracking-tighter text-xl">PlayAd</span>
          <span className="text-white font-bold tracking-tighter text-lg">Studio</span>
        </div>
      </div>

      <div className="flex items-center gap-3 bg-primary px-4 py-1.5 rounded-full">
        <span className="text-on-primary-container text-xs font-mono uppercase tracking-widest">Project:</span>
        <span className="text-white text-sm font-bold">{state.businessName || "Untitled"} Campaign</span>
        <span className="material-symbols-outlined text-on-primary-container text-sm">edit</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1 bg-primary/40 rounded-lg text-xs font-medium text-white/70">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
          Autosaved
        </div>
        <button
          onClick={handleExport}
          className="bg-accent text-primary font-bold px-6 py-2 rounded-lg text-sm active:scale-95 transition-transform flex items-center gap-2"
        >
          Export
          <span className="material-symbols-outlined text-base">rocket_launch</span>
        </button>
      </div>
    </nav>
  );
}
