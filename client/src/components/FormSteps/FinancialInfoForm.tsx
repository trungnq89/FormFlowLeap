import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useFormStore } from "@/hooks/use-form-store";
import { FinancialInfo } from "@/types/form";
import { financialInfoSchema } from "@shared/schema";

export function FinancialInfoForm() {
  const { formData, updateFormData, nextStep } = useFormStore();
  
  // Extract current step data
  const stepData = formData.financialInfo;

  // Create form with validation schema
  const form = useForm<FinancialInfo>({
    resolver: zodResolver(financialInfoSchema),
    defaultValues: {
      creditScore: stepData.creditScore || "580+",
      hasLatePayments: stepData.hasLatePayments || "no"
    }
  });

  // Handle form submission
  const onSubmit = (data: FinancialInfo) => {
    updateFormData('financialInfo', data);
    nextStep();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <h2 className="text-xl font-medium mb-4">Estimate your credit score</h2>
          <FormField
            control={form.control}
            name="creditScore"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="space-y-3"
                  >
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="under-500" />
                      </FormControl>
                      <FormLabel className="font-normal">Under 500</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="500-539" />
                      </FormControl>
                      <FormLabel className="font-normal">500 - 539</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="540-579" />
                      </FormControl>
                      <FormLabel className="font-normal">540 - 579</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="580+" />
                      </FormControl>
                      <FormLabel className="font-normal">580 +</FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div>
          <h2 className="text-xl font-medium mb-4">Do you have any late payments?</h2>
          <FormField
            control={form.control}
            name="hasLatePayments"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="space-y-3"
                  >
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="yes" />
                      </FormControl>
                      <FormLabel className="font-normal">Yes</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="no" />
                      </FormControl>
                      <FormLabel className="font-normal">No</FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button type="submit" className="w-full mt-8">Next</Button>
      </form>
    </Form>
  );
}
