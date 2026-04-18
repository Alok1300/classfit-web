'use client';

interface StepIndicatorProps {
  steps: string[];
  currentStep: number;
}

export default function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <div className="flex items-center w-full gap-0">
      {steps.map((step, i) => {
        const isCompleted = i < currentStep;
        const isActive = i === currentStep;
        return (
          <div key={step} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <div
                className={`
                  w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all
                  ${isCompleted ? 'bg-[var(--green)] text-white' : ''}
                  ${isActive ? 'bg-[var(--accent)] text-white shadow-[0_0_16px_var(--accent-glow)]' : ''}
                  ${!isCompleted && !isActive ? 'bg-[var(--surface-2)] text-[var(--text-3)]' : ''}
                `}
              >
                {isCompleted ? '✓' : i + 1}
              </div>
              <span className={`text-xs font-medium whitespace-nowrap ${isActive ? 'text-[var(--text)]' : 'text-[var(--text-3)]'}`}>
                {step}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-2 mb-5 transition-all ${isCompleted ? 'bg-[var(--green)]' : 'bg-[var(--border)]'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
