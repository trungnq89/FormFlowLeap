import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFormStore } from "@/hooks/use-form-store";
import { PropertyDetails } from "@/types/form";
import { propertyDetailsSchema } from "@shared/schema";

export function PropertyDetailsForm() {
  const { formData, updateFormData, nextStep } = useFormStore();
  
  // Extract current step data
  const stepData = formData.propertyDetails;

  // Create form with validation schema
  const form = useForm<PropertyDetails>({
    resolver: zodResolver(propertyDetailsSchema),
    defaultValues: {
      estimatedValue: stepData.estimatedValue || "",
      mortgageBalance: stepData.mortgageBalance || "",
      propertyType: stepData.propertyType || ""
    }
  });

  // Format currency on input
  const formatCurrency = (value: string) => {
    if (!value) return value;
    
    // Remove all non-digits/dots
    const numericValue = value.replace(/[^\d.]/g, '');
    
    // Ensure only one decimal point
    const parts = numericValue.split('.');
    if (parts.length > 2) {
      parts.pop();
    }
    
    // Format with commas for thousands
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    
    return parts.join('.');
  };

  // Handle currency field changes
  const handleCurrencyChange = (event: React.ChangeEvent<HTMLInputElement>, fieldName: 'estimatedValue' | 'mortgageBalance') => {
    const formatted = formatCurrency(event.target.value);
    form.setValue(fieldName, formatted, { shouldValidate: true });
  };

  // Handle form submission
  const onSubmit = (data: PropertyDetails) => {
    updateFormData('propertyDetails', data);
    nextStep();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <h2 className="text-xl font-medium mb-4">Estimated property value</h2>
          <FormField
            control={form.control}
            name="estimatedValue"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <span className="text-muted-foreground">$</span>
                    </div>
                    <Input 
                      placeholder="0.00" 
                      className="pl-8" 
                      value={field.value}
                      onChange={(e) => handleCurrencyChange(e, 'estimatedValue')}
                      onBlur={field.onBlur}
                      name={field.name}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div>
          <h2 className="text-xl font-medium mb-4">Mortgage balance</h2>
          <FormField
            control={form.control}
            name="mortgageBalance"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <span className="text-muted-foreground">$</span>
                    </div>
                    <Input 
                      placeholder="0.00" 
                      className="pl-8" 
                      value={field.value}
                      onChange={(e) => handleCurrencyChange(e, 'mortgageBalance')}
                      onBlur={field.onBlur}
                      name={field.name}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div>
          <h2 className="text-xl font-medium mb-4">Property type</h2>
          <FormField
            control={form.control}
            name="propertyType"
            render={({ field }) => (
              <FormItem>
                <Select 
                  onValueChange={field.onChange} 
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select property type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="single-family">Single Family</SelectItem>
                    <SelectItem value="multi-family">Multi Family</SelectItem>
                    <SelectItem value="condo">Condominium</SelectItem>
                    <SelectItem value="townhouse">Townhouse</SelectItem>
                    <SelectItem value="mobile-home">Mobile Home</SelectItem>
                  </SelectContent>
                </Select>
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
