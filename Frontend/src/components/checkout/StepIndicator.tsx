import { cn } from '@/lib/utils';

export interface StepItem {
  step: number;
  label: string;
}

interface StepIndicatorProps {
  steps: StepItem[];
  currentStep: number;
  onStepClick?: (step: number) => void;
  allowBackwardClick?: boolean;
}

/**
 * Multi-step wizard stepper shared between CheckoutWizard and DepositWizard.
 */
export function StepIndicator({
  steps,
  currentStep,
  onStepClick,
  allowBackwardClick = true,
}: StepIndicatorProps) {
  return (
    <div className={cn('wizard-stepper', steps.length === 2 && 'two-steps')}>
      {steps.map((item) => {
        const isActive = item.step === currentStep;
        const isDone = item.step < currentStep;
        const isClickable = Boolean(onStepClick) && (allowBackwardClick ? item.step <= currentStep : false);

        return (
          <button
            key={item.step}
            type="button"
            disabled={!isClickable}
            onClick={() => isClickable && onStepClick?.(item.step)}
            className={cn(
              'wizard-step-pill',
              isActive && 'is-active',
              isDone && 'is-done',
              isClickable && 'is-clickable'
            )}
          >
            <span className="wizard-step-num">{item.step}</span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
