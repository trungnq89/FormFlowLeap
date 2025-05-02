import { useFormStore } from "@/hooks/use-form-store";
import { ContactInfoForm } from "./ContactInfoForm";
import { PropertyDetailsForm } from "./PropertyDetailsForm";
import { FinancialInfoForm } from "./FinancialInfoForm";
import { HasFRMForm } from "./HasFRMForm";
import { AddressForm } from "./AddressForm";
import { OccupancyForm } from "./OccupancyForm";
import { DisclaimerForm } from "./DisclaimerForm";
import { SummarySteps } from "./SummarySteps";
import { FormStep, formSteps } from "@/types/form";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FormStepsProps {
  className?: string;
}

export function FormSteps({ className }: FormStepsProps) {
  const { currentStep, prevStep } = useFormStore();
  
  // Get the current step's title
  const currentStepInfo = formSteps.find((step) => step.id === currentStep);

  // Helper function to render the correct form based on the current step
  const renderForm = () => {
    switch (currentStep) {
      case 1:
        return <ContactInfoForm />;
      case 2:
        return <PropertyDetailsForm />;
      case 3:
        return <FinancialInfoForm />;
      case 4:
        return <HasFRMForm />;
      case 5:
        return <AddressForm />;
      case 6:
        return <OccupancyForm />;
      case 7:
        return <DisclaimerForm />;
      case 8:
      case 9:
      case 10:
      case 11:
      case 12:
        // For the remaining steps, we'll show a placeholder
        return <SummarySteps currentStep={currentStep} />;
      default:
        return <ContactInfoForm />;
    }
  };

  return (
    <div className={className}>
      {currentStep > 1 && (
        <div className="flex items-center mb-6">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={prevStep}
            className="flex items-center text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </Button>
        </div>
      )}

      <div className="mb-6 flex items-center">
        <div className="flex items-center">
          <span className="text-sm font-medium text-muted-foreground">Step {currentStep}</span>
          <div className="ml-3 px-3 py-1 bg-muted rounded-full">
            <span className="text-sm font-medium text-muted-foreground">{currentStepInfo?.title}</span>
          </div>
        </div>
      </div>

      {renderForm()}

      <div className="mt-4 text-xs text-muted-foreground text-center">
        This site is protected by reCAPTCHA and the Google{" "}
        <a href="https://policies.google.com/privacy" className="text-primary">Privacy Policy</a> and{" "}
        <a href="https://policies.google.com/terms" className="text-primary">Terms of Service</a> apply.
      </div>
    </div>
  );
}
