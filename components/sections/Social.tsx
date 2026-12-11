"use client";
import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/motion";
import { Container, Hl, SectionHead } from "@/components/shared/parts";
import { countries, testimonials, trust } from "@/data/content";
import { cn } from "@/lib/utils";

function Stars({ className }: { className?: string }) {
  return (
    <div className={cn("flex gap-1", className)}>
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-[18px] fill-[#ff8a2a] text-[#ff8a2a]" />)}
    </div>
  );
}

function BrandLogo({ name }: { name: string }) {
  if (name === "google")
    return (
      <span className="font-sans text-[48px] font-medium tracking-tight xl:text-[58px]">
        <span className="text-[#4285f4]">G</span><span className="text-[#ea4335]">o</span><span className="text-[#fbbc05]">o</span><span className="text-[#4285f4]">g</span><span className="text-[#34a853]">l</span><span className="text-[#ea4335]">e</span>
      </span>
    );
  if (name === "trustpilot")
    return (
      <span className="flex items-center gap-2 font-sans text-[32px] font-bold tracking-tight text-white xl:text-[42px]">
        <svg viewBox="0 0 24 24" className="size-8 fill-[#00b67a]"><path d="M12 .6l3.4 7.5 8.1.9-6 5.5 1.7 8-7.2-4.1-7.2 4.1 1.7-8-6-5.5 8.1-.9z" /></svg>Trustpilot
      </span>
    );
  return <span className="font-sans text-[40px] font-extrabold tracking-tight text-[#1877f2] xl:text-[54px]">facebook</span>;
}

export function Trust() {
  return (
    <section className="relative isolate overflow-hidden bg-black py-[70px] xl:py-[110px]">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[url('/images/rays.webp')] bg-cover bg-center" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-black/10 via-transparent to-black/50" />
      <Container>
        <SectionHead badge="Why Choose Us" title="Why Users Choose Us?" />
        <Stagger className="mt-10 grid gap-5 md:grid-cols-3 xl:gap-[27px]">
          {trust.map((t) => (
            <StaggerItem key={t.name}>
              <div className="group flex h-[200px] flex-col items-center justify-center gap-5 xl:h-[243px] rounded-xl border border-[#ff7a1a]/35 bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-[#ff7a1a] hover:bg-white/[0.07]">
                <BrandLogo name={t.name} />
                <Stars />
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
