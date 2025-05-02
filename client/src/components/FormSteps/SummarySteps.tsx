import { useFormStore } from "@/hooks/use-form-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FormStep, formSteps } from "@/types/form";
import { useEffect } from "react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface SummaryStepsProps {
  currentStep: number;
}

export function SummarySteps({ currentStep }: SummaryStepsProps) {
  const { formData, nextStep, setCurrentStep, applicationId } = useFormStore();
  const { toast } = useToast();
  
  // Get the current step's title
  const currentStepInfo = formSteps.find((step) => step.id === currentStep);

  // Handle continue to next step button click
  const handleContinue = () => {
    // In a real application, we would save the progress here
    if (currentStep < formSteps.length) {
      nextStep();
    }
  };

  // Dummy function to demonstrate API usage
  const saveProgressToAPI = async () => {
    try {
      if (applicationId) {
        await apiRequest('PATCH', `/api/applications/${applicationId}`, {
          currentStep,
          formData
        });
      }
    } catch (error) {
      console.error("Error saving progress:", error);
      toast({
        title: "Error",
        description: "There was an error saving your progress.",
        variant: "destructive",
      });
    }
  };

  // Save progress whenever step changes
  useEffect(() => {
    saveProgressToAPI();
  }, [currentStep]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{currentStepInfo?.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This step would contain fields for {currentStepInfo?.title.toLowerCase()}.
            For this demonstration, we're showing placeholder content for steps 8-12.
          </p>
          <div className="mt-4">
            <p>Your application is in progress.</p>
            <p className="text-sm text-muted-foreground mt-2">
              You've completed the first 7 steps of your application. You can continue to the next steps or edit your previous responses by using the sidebar navigation.
            </p>
          </div>
          <div className="mt-6 space-x-4 flex">
            <Button 
              variant="outline" 
              onClick={() => setCurrentStep(1)}
              className="flex-1"
            >
              Edit From Beginning
            </Button>
            <Button 
              onClick={handleContinue}
              className="flex-1"
            >
              Continue
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <div className="mt-4 py-4 border-t border-border">
        <h3 className="font-medium mb-4">Application Summary</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-medium">Contact Information</h4>
            <p className="text-sm text-muted-foreground">
              {formData.contactInfo.firstName} {formData.contactInfo.lastName}<br />
              {formData.contactInfo.email}<br />
              {formData.contactInfo.phoneNumber}
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-medium">Property Details</h4>
            <p className="text-sm text-muted-foreground">
              Estimated Value: ${formData.propertyDetails.estimatedValue}<br />
              Mortgage Balance: ${formData.propertyDetails.mortgageBalance}<br />
              Property Type: {formData.propertyDetails.propertyType}
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-medium">Property Address</h4>
            <p className="text-sm text-muted-foreground">
              {formData.address.address}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
