const steps = [
  { number: 1, label: "Business Info" },
  { number: 2, label: "Marketing Info" },
  { number: 3, label: "Operations" },
];

export default function ProgressBar({ currentStep }) {
  return (
    <div className="w-full max-w-[600px] mb-10">
      <div className="flex items-center justify-between relative">
        {/* Progress Line */}
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-outline-variant -z-10 -translate-y-1/2"></div>

        {steps.map((step) => {
          const isCompleted = step.number < currentStep;
          const isActive = step.number === currentStep;

          return (
            <div key={step.number} className="flex flex-col items-center gap-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-md transition-all ${
                  isCompleted
                    ? "bg-secondary text-white"
                    : isActive
                    ? "bg-accent text-primary ring-4 ring-white"
                    : "bg-gray-300 text-white"
                }`}
              >
                {isCompleted ? (
                  <span className="material-symbols-outlined text-sm">check</span>
                ) : (
                  step.number
                )}
              </div>
              <span
                className={`text-sm font-medium ${
                  isActive ? "text-primary font-bold" : "text-outline"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
