import * as React from "react";
import { Reveal } from "./motion";
import { cn } from "@/lib/utils";

export function SparkleTrio({ className }: { className?: string }) {
  const star = (s: number, o = 1) => (
    <svg width={s} height={s} viewBox="0 0 24 24" style={{ opacity: o }} className="animate-twinkle fill-white">
      <path d="M12 0c.6 6.7 4.7 11.4 12 12-7.3.6-11.4 5.3-12 12-.6-6.7-4.7-11.4-12-12C7.3 11.4 11.4 6.7 12 0z" />
    </svg>
  );
  return (
    <div className={cn("flex items-center justify-center gap-2.5", className)}>
      {star(12, 0.75)}
      {star(28)}
      {star(12, 0.75)}
    </div>
  );
}

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-md border border-[#ff7a1a]/35 bg-[#241710] px-3 py-1 font-heading text-[11px] font-bold tracking-wide text-[#ff8a2a]", className)}>
      {children}
    </span>
  );
}

export function Hl({ children }: { children: React.ReactNode }) {
  return <span className="text-[#ff8a2a]">{children}</span>;
}

export function SectionHead({
  badge, title, sub, align = "center", className, titleClass, subClass,
}: {
  badge: string; title: React.ReactNode; sub?: string; align?: "center" | "left"; className?: string; titleClass?: string; subClass?: string;
}) {
  const center = align === "center";
  return (
    <Reveal className={cn("flex flex-col gap-3", center ? "items-center text-center" : "items-start text-left", className)}>
      <SparkleTrio className={center ? "" : "justify-start"} />
      <Badge>{badge}</Badge>
      <h2 className={cn("font-heading text-[clamp(1.3rem,2.2vw,1.65rem)] font-bold leading-[1.35] tracking-tight text-white", titleClass)}>{title}</h2>
      {sub && <p className={cn("text-[14px] leading-relaxed text-white/80", center ? "max-w-[700px]" : "max-w-[420px]", subClass)}>{sub}</p>}
    </Reveal>
  );
}

export function Container({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  return <div id={id} className={cn("mx-auto w-full max-w-[1400px] px-5 sm:px-8 xl:px-0", className)}>{children}</div>;
}

/** Small decorative 4-point star used to sprinkle the dark sections */
export function Star4({ className, size = 14 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={cn("animate-twinkle fill-[#ff7a1a]", className)} aria-hidden>
      <path d="M12 0c.6 6.7 4.7 11.4 12 12-7.3.6-11.4 5.3-12 12-.6-6.7-4.7-11.4-12-12C7.3 11.4 11.4 6.7 12 0z" />
    </svg>
  );
}
