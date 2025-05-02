import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { Link } from "wouter";
import { useFormStore } from "@/hooks/use-form-store";

export default function Home() {
  const { resetForm } = useFormStore();

  // Reset form when starting a new application
  const handleStartNew = () => {
    resetForm();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-neutral-200 py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Logo />
          <div className="flex items-center text-sm text-muted-foreground space-x-4">
            <div className="flex items-center text-primary">
              <span>(555) 843-5232</span>
            </div>
            <div className="flex items-center">
              <span className="text-primary">info@leaporg.co</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-6">Property Financing Application</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Complete our simple application process to get financing for your property. The process takes approximately 10-15 minutes.
          </p>
          <Link to="/application">
            <Button size="lg" onClick={handleStartNew}>
              Start Application
            </Button>
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-medium mb-4">Quick Process</h2>
            <p className="text-muted-foreground">
              Our streamlined application can be completed in minutes, saving you time and hassle.
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-medium mb-4">Flexible Options</h2>
            <p className="text-muted-foreground">
              We offer a variety of financing options to suit different property types and situations.
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-medium mb-4">Secure Application</h2>
            <p className="text-muted-foreground">
              Your information is protected with bank-level security throughout the application process.
            </p>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-neutral-200 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <Logo className="mb-4 md:mb-0" />
            <div className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} LEAP. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
