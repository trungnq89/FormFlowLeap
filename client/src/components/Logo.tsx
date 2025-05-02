import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <div className={cn("flex items-center", className)}>
      <span className="text-primary font-bold text-2xl tracking-tight">LEAP</span>
      <span className="w-2 h-2 bg-secondary rounded-full ml-1"></span>
    </div>
  );
}
