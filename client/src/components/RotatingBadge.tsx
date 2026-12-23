import { useId } from "react";
import { Asterisk } from "lucide-react";

import { cn } from "@/lib/utils";

interface RotatingBadgeProps {
  text?: string;
  className?: string;
  spinClassName?: string;
}

const RotatingBadge = ({
  text = "MODERN MART • EASY TO BUY • CURATED DAILY • ",
  className,
  spinClassName,
}: RotatingBadgeProps) => {
  const pathId = `badge-${useId().replace(/[:]/g, "")}`;

  return (
    <div className={cn("relative grid place-items-center text-current", className)}>
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className={cn("h-full w-full animate-spin-slow", spinClassName)}
      >
        <defs>
          <path
            id={pathId}
            d="M 60,60 m -43,0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>
        <text
          className="fill-current font-mono font-medium uppercase"
          style={{ fontSize: "8.3px", letterSpacing: "1.15px" }}
        >
          <textPath href={`#${pathId}`} startOffset="0">
            {text}
          </textPath>
        </text>
      </svg>
      <Asterisk className="absolute h-[30%] w-[30%]" strokeWidth={2} />
    </div>
  );
};

export default RotatingBadge;
