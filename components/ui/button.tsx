import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-[10px] font-semibold transition-all duration-300 outline-none disabled:pointer-events-none disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-primary/70 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "border border-[#ffc59a]/60 bg-gradient-to-b from-[#ffa662] via-[#ff8030] to-[#f46a12] text-white glow-btn hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-6px_rgba(255,122,26,0.85)] after:absolute after:inset-y-0 after:left-0 after:w-1/3 after:animate-shine after:bg-white/25 after:blur-sm",
        outline:
          "border border-[#ff7a1a]/45 bg-black/60 text-white hover:border-[#ff7a1a] hover:bg-[#ff7a1a]/10 hover:-translate-y-0.5",
        ghost: "hover:bg-white/5",
      },
      size: {
        default: "h-12 px-6 text-[15px]",
        sm: "h-10 px-5 text-[13px]",
        lg: "h-14 px-8 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

function Button({
  className, variant, size, asChild = false, ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}
export { Button, buttonVariants };
