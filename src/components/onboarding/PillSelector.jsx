export default function PillSelector({
  options,
  selected,
  onChange,
  multiple = false,
}) {
  const handleClick = (option) => {
    if (multiple) {
      const currentSelected = Array.isArray(selected) ? selected : [];
      if (currentSelected.includes(option)) {
        onChange(currentSelected.filter((s) => s !== option));
      } else {
        onChange([...currentSelected, option]);
      }
    } else {
      onChange(option);
    }
  };

  const isSelected = (option) => {
    if (multiple) {
      return Array.isArray(selected) && selected.includes(option);
    }
    return selected === option;
  };

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => handleClick(option)}
          className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-all ${
            isSelected(option)
              ? "bg-accent text-primary border-accent font-semibold"
              : "bg-white text-on-surface-variant border-outline-variant hover:border-secondary"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
