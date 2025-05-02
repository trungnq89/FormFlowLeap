import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useFormStore } from "@/hooks/use-form-store";
import { Address } from "@/types/form";
import { addressSchema } from "@shared/schema";

export function AddressForm() {
  const { formData, updateFormData, nextStep } = useFormStore();
  
  // Extract current step data
  const stepData = formData.address;

  // Create form with validation schema
  const form = useForm<Address>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      address: stepData.address || ""
    }
  });

  // Handle form submission
  const onSubmit = (data: Address) => {
    updateFormData('address', data);
    nextStep();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <h2 className="text-xl font-medium mb-1">Subject property address</h2>
          <p className="text-sm text-muted-foreground mb-4">Enter the address for the property you are requesting financing on.</p>
          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input placeholder="Enter full address" {...field} />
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
