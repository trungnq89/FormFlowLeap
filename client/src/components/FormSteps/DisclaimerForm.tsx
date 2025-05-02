import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useFormStore } from "@/hooks/use-form-store";
import { Disclaimer } from "@/types/form";
import { disclaimerSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export function DisclaimerForm() {
  const { formData, updateFormData, nextStep, setApplicationId } = useFormStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  // Extract current step data
  const stepData = formData.disclaimer;

  // Create form with validation schema
  const form = useForm<Disclaimer>({
    resolver: zodResolver(disclaimerSchema),
    defaultValues: {
      dateOfBirth: stepData.dateOfBirth || "",
      ssn: stepData.ssn || "",
      agreedToTerms: stepData.agreedToTerms || false
    }
  });

  // Format SSN on input
  const formatSSN = (value: string) => {
    if (!value) return value;
    
    // Remove all non-digits
    const ssn = value.replace(/[^\d]/g, '');
    
    // Format SSN based on length
    if (ssn.length < 4) return ssn;
    if (ssn.length < 6) {
      return `${ssn.slice(0, 3)}-${ssn.slice(3)}`;
    }
    return `${ssn.slice(0, 3)}-${ssn.slice(3, 5)}-${ssn.slice(5, 9)}`;
  };

  // Handle SSN changes
  const handleSSNChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatSSN(event.target.value);
    form.setValue('ssn', formatted, { shouldValidate: true });
  };

  // Handle form submission
  const onSubmit = async (data: Disclaimer) => {
    setIsSubmitting(true);
    updateFormData('disclaimer', data);
    
    try {
      // Submit the full application data to the API
      const response = await apiRequest('POST', '/api/applications', {
        formData
      });
      
      if (response.ok) {
        const result = await response.json();
        setApplicationId(result.id);
        toast({
          title: "Application submitted",
          description: "Your application has been successfully submitted.",
        });
        nextStep();
      } else {
        throw new Error("Failed to submit application");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "There was an error submitting your application. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <h2 className="text-xl font-medium mb-4">What is your date of birth?</h2>
          <FormField
            control={form.control}
            name="dateOfBirth"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input 
                    type="date" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div>
          <h2 className="text-xl font-medium mb-1">What is your social security number?</h2>
          <p className="text-sm text-muted-foreground mb-4">Don't worry, we will only do a soft credit check. This will have zero impact on your credit.</p>
          <FormField
            control={form.control}
            name="ssn"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input 
                    placeholder="XXX-XX-XXXX" 
                    value={field.value}
                    onChange={handleSSNChange}
                    onBlur={field.onBlur}
                    name={field.name}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="bg-muted p-4 rounded-md">
          <h3 className="font-medium mb-2">Terms and Conditions</h3>
          <p className="text-sm text-muted-foreground mb-4">
            By submitting this form, I authorize LEAP to obtain and review credit reports and other personal information to verify my eligibility for credit. I am permitting LEAP to access details from my personal credit profile or other data from CSC. This authorization is exclusively for the purpose of conducting a pre-qualification for credit.
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            Furthermore, by providing my telephone number and clicking "I AGREE," I expressly consent by electronic signature to receive communications via automatic telephone dialing system or by artificial/prerecorded message, email, or by text message from this website or their agents or the telephone number above even if my number is currently listed on any state, federal, local or corporate Do Not Call list. I understand that my consent is not required as a condition of purchasing any goods or services and that I may revoke my consent at any time. I also acknowledge that I have read and agree to the Privacy Policy and Terms of Use.
          </p>
          <FormField
            control={form.control}
            name="agreedToTerms"
            render={({ field }) => (
              <FormItem className="mt-4">
                <div className="flex items-start space-x-2">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <FormLabel className="text-sm font-normal leading-tight">
                    By clicking the "I AGREE" button below, I confirm that I give (or have received) borrower authorization to allow LEAP to use CSC Credit to perform a soft credit inquiry. This type of inquiry will have no impact on credit score.
                  </FormLabel>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button 
          type="submit" 
          className="w-full mt-8"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "I AGREE"}
        </Button>
      </form>
    </Form>
  );
}
