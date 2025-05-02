import { Logo } from "./Logo";
import { Phone, Mail } from "lucide-react";

export function Header() {
  return (
    <header className="bg-white border-b border-neutral-200 py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Logo />
        <div className="flex items-center text-sm text-muted-foreground space-x-4">
          <div>
            <div className="flex items-center">
              <span>Question? Give us a call!</span>
            </div>
          </div>
          <div className="flex items-center text-primary">
            <Phone className="h-4 w-4 mr-1" />
            <span>(555) 843-5232</span>
          </div>
          <div className="flex items-center">
            <Mail className="h-4 w-4 mr-1 text-primary" />
            <span className="text-primary">info@leaporg.co</span>
          </div>
        </div>
      </div>
    </header>
  );
}
