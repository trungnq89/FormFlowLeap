import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { FormSteps } from "@/components/FormSteps";
import { useMobile } from "@/hooks/use-mobile";
import { useFormStore } from "@/hooks/use-form-store";
import { useEffect } from "react";
import { useLocation } from "wouter";

export default function PropertyApplication() {
  const { currentStep, formData, applicationId } = useFormStore();
  const isMobile = useMobile();
  const [location, setLocation] = useLocation();

  // Conditionally redirect to home if needed
  useEffect(() => {
    // For now, we don't need to redirect
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col md:flex-row">
        {/* Sidebar for step navigation (hidden on mobile) */}
        <Sidebar className={isMobile ? "hidden" : ""} />

        {/* Main form container */}
        <div className="flex-grow max-w-3xl bg-white rounded-lg shadow-sm p-6">
          <FormSteps />
        </div>
      </main>
    </div>
  );
}
