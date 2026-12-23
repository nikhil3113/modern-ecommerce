import { Asterisk } from "lucide-react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  tone?: "auto" | "light";
  onClick?: () => void;
}

const Logo = ({ className, tone = "auto", onClick }: LogoProps) => {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Modern Mart home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#FF5A2A] text-[#171512] transition-transform duration-500 group-hover:rotate-90">
        <Asterisk className="h-[19px] w-[19px]" strokeWidth={2.6} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[15px] font-extrabold uppercase leading-none tracking-[-0.045em] sm:text-[17px]",
            tone === "light" ? "text-[#F4EFE6]" : "text-ink"
          )}
        >
          Modern Mart
        </span>
        <span
          className={cn(
            "mt-1 font-mono text-[7.5px] uppercase leading-none tracking-[0.3em]",
            tone === "light" ? "text-[#F4EFE6]/50" : "text-muted-foreground"
          )}
        >
          Easy to buy
        </span>
      </span>
    </Link>
  );
};

export default Logo;
