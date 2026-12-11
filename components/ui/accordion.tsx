"use client";
import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const Accordion = AccordionPrimitive.Root;

function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      className={cn(
        "group/item border-b border-[#ff7a1a]/30 transition-all duration-300 data-[state=open]:rounded-2xl data-[state=open]:border-transparent data-[state=open]:bg-gradient-to-br data-[state=open]:from-[#ff8a3d] data-[state=open]:to-[#d9520c] data-[state=open]:shadow-[0_20px_50px_-20px_rgba(255,122,26,0.8)]",
        className
      )}
      {...props}
    />
  );
}
function AccordionTrigger({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn("group flex flex-1 cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-[15px] xl:py-[22px] xl:text-[16px] font-semibold outline-none", className)}
        {...props}
      >
        {children}
        <span className="grid size-6 shrink-0 place-items-center rounded-md bg-[#ff7a1a] text-white transition-colors group-data-[state=open]:bg-white group-data-[state=open]:text-[#ff7a1a]">
          <Plus className="size-4 group-data-[state=open]:hidden" />
          <Minus className="hidden size-4 group-data-[state=open]:block" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}
function AccordionContent({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      className="overflow-hidden text-[13px] leading-relaxed text-white/90 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
      {...props}
    >
      <div className={cn("px-5 pb-5 pr-12", className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}
export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
