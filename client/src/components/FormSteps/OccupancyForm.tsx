import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useFormStore } from "@/hooks/use-form-store";
import { Occupancy } from "@/types/form";
import { occupancySchema } from "@shared/schema";

export function OccupancyForm() {
  const { formData, updateFormData, nextStep } = useFormStore();
  
  // Extract current step data
  const stepData = formData.occupancy;

  // Create form with validation schema
  const form = useForm<Occupancy>({
    resolver: zodResolver(occupancySchema),
    defaultValues: {
      usage: stepData.usage || "secondary",
      residentialAddress: stepData.residentialAddress || ""
    }
  });

  // Handle form submission
  const onSubmit = (data: Occupancy) => {
    updateFormData('occupancy', data);
    nextStep();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <h2 className="text-xl font-medium mb-4">Property Usage</h2>
          <FormField
            control={form.control}
            name="usage"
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
                        <RadioGroupItem value="primary" />
                      </FormControl>
                      <FormLabel className="font-normal">Primary Home</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="secondary" />
                      </FormControl>
                      <FormLabel className="font-normal">Secondary Home</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="investment" />
                      </FormControl>
                      <FormLabel className="font-normal">Investment</FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div>
          <h2 className="text-xl font-medium mb-4">What is your residential address?</h2>
          <FormField
            control={form.control}
            name="residentialAddress"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input placeholder="Enter your residential address" {...field} />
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
