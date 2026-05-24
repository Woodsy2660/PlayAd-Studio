const iconMap = {
  Hand: "capture",
  HelpCircle: "quiz",
  RotateCw: "progress_activity",
  Copy: "grid_view",
  Zap: "directions_run",
};

export default function CardSelector({ options, selected, onChange }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {options.map((option) => {
        const isSelected = selected === option.id;
        const iconName = iconMap[option.icon] || "videogame_asset";

        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={`group flex items-center p-4 bg-white border rounded-xl cursor-pointer transition-all duration-300 hover:shadow-md text-left ${
              isSelected
                ? "border-secondary border-2 bg-teal-light scale-[1.02]"
                : "border-outline-variant hover:border-secondary"
            }`}
          >
            <div className="mr-4 text-secondary">
              <span className="material-symbols-outlined text-3xl">{iconName}</span>
            </div>
            <div>
              <h4 className="font-bold text-primary text-sm">{option.label}</h4>
              <p className="text-xs text-on-surface-variant">{option.description}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
