import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-semibold tracking-[-0.01em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-ink text-paper shadow-[0_14px_30px_-16px_hsl(var(--ink)/0.65)] hover:bg-cobalt hover:text-white hover:shadow-[0_18px_30px_-14px_rgba(39,67,240,0.6)] dark:hover:bg-acid dark:hover:text-[#171512]",
        accent:
          "bg-cobalt text-white shadow-[0_14px_30px_-16px_rgba(39,67,240,0.75)] hover:bg-[#1c34d2]",
        tangerine:
          "bg-tangerine text-[#171512] shadow-[0_14px_30px_-16px_rgba(255,90,42,0.75)] hover:bg-[#ff7247]",
        outline:
          "border border-line bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper dark:hover:bg-ink dark:hover:text-paper",
        secondary:
          "bg-subtle text-ink hover:bg-line",
        ghost: "text-ink hover:bg-subtle",
        link: "text-ink underline-offset-4 hover:underline",
        destructive:
          "bg-tangerine text-[#171512] shadow-sm hover:bg-[#ff7247]",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-6 text-[15px]",
        xl: "h-14 px-7 text-base",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
