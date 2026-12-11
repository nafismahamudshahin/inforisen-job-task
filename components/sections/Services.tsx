"use client";
import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/motion";
import { Container, Hl, SectionHead } from "@/components/shared/parts";
import { platformCopy, platforms, steps } from "@/data/content";
import { cn } from "@/lib/utils";

function Tab({ p, active, onClick }: { p: (typeof platforms)[number]; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative flex h-[50px] min-w-[132px] flex-1 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg border text-[13px] font-medium transition-all duration-300 xl:h-[54px]",
        active
          ? "border-[#ffc59a]/70 bg-gradient-to-b from-[#ffa662] via-[#ff8030] to-[#f46a12] text-white shadow-[0_8px_30px_-6px_rgba(255,122,26,0.8)]"
          : "border-[#ff7a1a]/35 bg-[#0b0908] text-white/90 hover:border-[#ff7a1a] hover:bg-[#1a100a]"
      )}
    >
      <Image src={`/images/icons/${p.icon}.png`} alt="" width={20} height={20} className="size-5 object-contain" />
      {p.name}
    </button>
  );
}

export function Services() {
  const [active, setActive] = React.useState(0);
  const cur = platforms[active];
  return (
    <section id="services" className="relative isolate bg-[#0d0d0d] pb-[110px] pt-[40px] xl:pt-[50px]">
      <Container>
        <SectionHead
          badge="SMM Panel Services"
          title={<>Our Affordable <Hl>SMM Panel Services</Hl> for Your Brand Success</>}
          sub="Our social media marketing panel services cover every major platform at prices starting at $0.01. Resellers, creators, and businesses use our panel to grow their follower base, increase engagement, and drive conversions without overspending on social media marketing."
          titleClass="xl:whitespace-nowrap"
          subClass="max-w-[800px]"
        />

        <Reveal delay={0.1} className="mt-10 flex flex-col gap-3 xl:mt-[60px]">
          <div className="flex flex-wrap gap-3 lg:gap-4">
            {platforms.slice(0, 6).map((p, i) => <Tab key={p.name} p={p} active={active === i} onClick={() => setActive(i)} />)}
          </div>
          <div className="flex flex-wrap gap-3 lg:gap-4">
            {platforms.slice(6).map((p, i) => <Tab key={p.name} p={p} active={active === i + 6} onClick={() => setActive(i + 6)} />)}
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-6">
          <div className="relative overflow-hidden rounded-xl border border-[#ff7a1a]/35 bg-gradient-to-br from-[#14100e] via-[#0a0807] to-[#0d0a08]">
            <div aria-hidden className="absolute -left-20 top-0 size-[420px] rounded-full bg-[#ff7a1a]/10 blur-3xl" />
            <AnimatePresence mode="wait">
              <motion.div
                key={cur.name}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="relative grid items-center gap-6 p-6 md:grid-cols-[1.05fr_1fr] md:p-0"
              >
                <div className="relative mx-auto flex h-[300px] items-end justify-center md:h-[440px] xl:h-[496px] md:pl-5 md:pt-4">
                  <Image
                    src="/images/best-facebook.webp"
                    alt={`Best SMM Panel for ${cur.name}`}
                    width={580} height={488}
                    className="h-full w-auto object-contain object-bottom"
                  />
                </div>
                <div className="md:pr-14 md:pl-4">
                  <h3 className="font-sans text-[clamp(1.2rem,1.5vw,1.55rem)] font-bold text-[#ff8a2a]">Best SMM Panel for {cur.name}</h3>
                  <p className="mt-4 text-[14.5px] leading-[1.75] text-white/90">{platformCopy[cur.name]}</p>
                  <Button className="mt-7">Our {cur.name} Service <ArrowUpRight className="size-4" /></Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        <Reveal className="mt-10 flex justify-center">
          <Button>View More Services &amp; Prices <ArrowUpRight className="size-4" /></Button>
        </Reveal>
      </Container>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#ff7a1a]/60 to-transparent" />
    </section>
  );
}

export function Steps() {
  return (
    <section className="relative isolate overflow-hidden bg-black pb-[90px] pt-[90px] xl:pb-[110px] xl:pt-[170px]">
      <div aria-hidden className="absolute left-1/2 top-[30%] -z-10 w-[1100px] max-w-none -translate-x-1/2 opacity-[0.07] [filter:hue-rotate(-8deg)_saturate(.6)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/globe-orbit.svg" alt="" className="w-full" />
      </div>
      <Container>
        <SectionHead
          badge="How does SMM Panel Work?"
          title={<>Want To Start Placing Orders On Our Panel? <br /><Hl>Follow These Easy Steps.</Hl></>}
          titleClass="xl:text-[1.5rem]"
        />
        <Stagger className="mx-auto mt-12 grid max-w-[1400px] gap-x-[78px] gap-y-8 pl-4 md:grid-cols-2 xl:mt-16">
          {steps.map((s) => (
            <StaggerItem key={s.n}>
              <div className="group relative h-full rounded-xl transition-all duration-500 hover:-translate-y-1.5">
                <span className="absolute -left-4 top-8 z-10 grid h-8 min-w-8 place-items-center rounded-[4px] bg-gradient-to-b from-[#ff9d52] to-[#f46a12] px-1.5 font-heading text-[12px] font-bold text-white shadow-[0_6px_18px_rgba(255,122,26,0.5)]">{s.n}</span>
                <div aria-hidden className="absolute inset-0 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#211c1b] to-[#0f0c0c] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.9)] transition-all duration-500 group-hover:border-[#ff7a1a]/50 group-hover:shadow-[0_20px_50px_-20px_rgba(255,122,26,0.5)]">
                  <div className="absolute inset-0 bg-[url('/images/sparkle-pattern.svg')] bg-[length:700px] opacity-60" />
                </div>
                <div className="relative p-8 xl:p-10">
                  <h3 className="text-[clamp(1.1rem,1.3vw,1.3rem)] font-semibold text-white">{s.title}</h3>
                  <p className="mt-3 max-w-[470px] text-[13.5px] leading-relaxed text-white/80">{s.text}</p>
                  <Button size="sm" variant={s.primary ? "default" : "outline"} className="mt-6">
                    {s.primary && <Lock className="size-3.5" />}{s.cta}
                  </Button>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-12 flex justify-center">
          <Button>Get Started <ArrowUpRight className="size-4" /></Button>
        </Reveal>
      </Container>
    </section>
  );
}
