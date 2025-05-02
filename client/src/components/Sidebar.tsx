import { cn } from "@/lib/utils";
import { FormStep, formSteps } from "@/types/form";
import { useFormStore } from "@/hooks/use-form-store";
import { useMobile } from "@/hooks/use-mobile";
import { Check } from "lucide-react";

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const { currentStep, setCurrentStep } = useFormStore();
  const isMobile = useMobile();

  if (isMobile) {
    return null;
  }

  const handleStepClick = (step: number) => {
    // Only allow navigation to completed steps or the current step
    if (step <= currentStep) {
      setCurrentStep(step);
    }
  };

  return (
    <div className={cn("w-64 mr-8 flex-shrink-0", className)}>
      <h2 className="text-lg font-medium mb-6">Application Progress</h2>
      <ul className="space-y-2">
        {formSteps.map((step: FormStep) => {
          const isActive = step.id === currentStep;
          const isCompleted = step.id < currentStep;
          
          return (
            <li key={step.id} className="relative group">
              <button
                onClick={() => handleStepClick(step.id)}
                className={cn(
                  "w-full flex items-center p-3 rounded-md bg-white transition duration-150",
                  isActive 
                    ? "border-2 border-primary text-primary" 
                    : "border border-neutral-300 hover:border-primary hover:text-primary",
                  isCompleted && "border-primary text-primary"
                )}
              >
                <span 
                  className={cn(
                    "w-6 h-6 flex items-center justify-center rounded-full mr-3",
                    isActive || isCompleted 
                      ? "bg-primary text-white" 
                      : "bg-neutral-200 text-neutral-700"
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-3 w-3" />
                  ) : (
                    step.id
                  )}
                </span>
                <span className={cn(
                  isActive && "font-medium"
                )}>
                  {step.title}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
