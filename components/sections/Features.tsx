"use client";
import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/shared/motion";
import { Container, Hl, SectionHead } from "@/components/shared/parts";
import { features } from "@/data/content";

function DripIcon() {
  return (
    <svg viewBox="0 0 64 64" className="size-full" aria-hidden>
      <circle cx="32" cy="32" r="22" fill="none" stroke="#ff7a1a" strokeWidth="7" strokeLinecap="round" strokeDasharray="110 28" transform="rotate(-30 32 32)" />
      <circle cx="32" cy="32" r="9" fill="#ffa05a" />
      <path d="M50 12l6 12-13-2z" fill="#ff8a2a" />
    </svg>
  );
}

export function Features({ id }: { id?: string }) {
  const track = React.useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * (el.clientWidth * 0.9), behavior: "smooth" });
  };
  return (
    <section id={id} className="relative isolate overflow-hidden bg-black py-[80px] xl:py-[110px]">
      <div aria-hidden className="absolute -left-40 bottom-0 -z-10 size-[560px] rounded-full bg-[#ff7a1a]/20 blur-[140px]" />
      <div aria-hidden className="absolute -right-40 top-10 -z-10 size-[560px] rounded-full bg-[#ff7a1a]/20 blur-[140px]" />
      <Container>
        <SectionHead
          badge="Key Features"
          title={<>Key Features of <Hl>Our SMM Panel</Hl></>}
          sub="From API integration to drip-feed control, every feature in our SMM panel is built to give resellers, creators and agencies full control over how their orders run."
        />
        <div ref={track} className="mt-12 [scrollbar-width:none] max-md:flex max-md:snap-x max-md:snap-mandatory max-md:gap-4 max-md:overflow-x-auto md:hidden [&::-webkit-scrollbar]:hidden">
          {features.map((f) => (
            <div key={f.title} className="w-[86%] shrink-0 snap-center"><Card f={f} /></div>
          ))}
        </div>
        <Stagger className="mt-12 hidden gap-[27px] md:grid md:grid-cols-3">
          {features.map((f) => (
            <StaggerItem key={f.title}><Card f={f} /></StaggerItem>
          ))}
        </Stagger>
        <div className="mt-8 flex items-center justify-center gap-3 text-white/80">
          <button aria-label="Previous" onClick={() => scroll(-1)} className="cursor-pointer transition-colors hover:text-[#ff8a2a]"><ChevronLeft className="size-4" /></button>
          <span className="h-[3px] w-6 rounded-full bg-[#ff7a1a]" />
          <button aria-label="Next" onClick={() => scroll(1)} className="cursor-pointer transition-colors hover:text-[#ff8a2a]"><ChevronRight className="size-4" /></button>
        </div>
      </Container>
    </section>
  );
}

function Card({ f }: { f: (typeof features)[number] }) {
  return (
    <div className="group relative h-full rounded-2xl border-2 border-[#ff7a1a]/70 bg-gradient-to-b from-[#241b17] to-[#100c0a] p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_60px_-20px_rgba(255,122,26,0.65)] xl:p-8">
      <div className="grid size-[84px] place-items-center rounded-xl border-[1.5px] border-[#ff7a1a]/70 bg-gradient-to-br from-[#3a2314] to-[#150e0a] p-3 transition-transform duration-500 group-hover:rotate-[-4deg] group-hover:scale-105">
        {f.icon === "drip" ? <DripIcon /> : <Image src={f.icon} alt="" width={160} height={160} className="size-full object-contain" />}
      </div>
      <h3 className="mt-6 text-[18px] font-bold text-[#ff8a2a]">{f.title}</h3>
      <p className="mt-3 text-[13.5px] leading-[1.7] text-white/90 xl:text-[14.5px]">{f.text}</p>
    </div>
  );
}
