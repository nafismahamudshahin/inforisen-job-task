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

function Avatar({ name }: { name: string }) {
  const hue = (name.charCodeAt(0) * 37) % 360;
  return (
    <span
      style={{ background: `linear-gradient(135deg, hsl(${hue} 70% 62%), hsl(${(hue + 40) % 360} 70% 38%))` }}
      className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-white/80 text-sm font-bold text-white"
    >
      {name[0]}
    </span>
  );
}

export function Testimonials() {
  const [idx, setIdx] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const n = testimonials.length;
  React.useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % (n - 1)), 4200);
    return () => clearInterval(t);
  }, [paused, n]);

  const CARD = 543, GAP = 38;
  return (
    <section className="relative overflow-hidden bg-black py-[70px] xl:py-[100px]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <Container>
        <SectionHead
          badge="Testimonial"
          title={<>Client feedback on our <br /><Hl>Cheap SMM Panel Services</Hl></>}
          sub="Nothing speaks louder than the voices of satisfied customers. At Inforisen, we pride ourselves on the positive impacts we've made on our clients."
        />
      </Container>

      <div className="relative mt-12 overflow-hidden">
        <motion.div
          className="flex"
          style={{ gap: GAP, paddingLeft: "max(24px, calc(50% - 570px))" }}
          animate={{ x: -idx * (CARD + GAP) }}
          transition={{ type: "spring", stiffness: 90, damping: 20 }}
        >
          {testimonials.map((t, i) => {
            const on = i === idx || i === idx + 1;
            return (
              <div key={t.name} style={{ width: CARD }} className={cn("shrink-0 max-sm:!w-[290px] transition-opacity duration-700", on ? "opacity-100" : "opacity-30")}>
                <div className={cn("relative rounded-xl border bg-gradient-to-b from-[#16110e] to-black p-7 transition-colors duration-700 xl:min-h-[250px] xl:p-9", on ? "border-[#ff7a1a]/60" : "border-white/10")}>
                  <div className="inline-flex gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5">
                    {[0, 1, 2, 3, 4].map((s) => <Star key={s} className="size-3 fill-white text-white" />)}
                  </div>
                  <p className="mt-5 text-[13.5px] leading-[1.7] text-white/90 xl:text-[14.5px]">{t.text}</p>
                  <span aria-hidden className="absolute -bottom-[9px] left-9 size-4 rotate-45 border-b border-r border-inherit bg-black" />
                </div>
                <div className="mt-6 flex items-center gap-3 pl-5">
                  <Avatar name={t.name} />
                  <div>
                    <p className="text-[13px] font-bold text-[#ff8a2a]">{t.name}</p>
                    <p className="text-[12px] text-white/70">{t.role}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      <Container className="mt-12">
        <div className="relative h-[3px] rounded-full bg-white/10">
          <motion.div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#35d07f] via-[#ffb02e] to-[#ff7a1a]" animate={{ width: `${((idx + 1) / (n - 1)) * 100}%` }} transition={{ duration: 0.8 }} />
          <motion.span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#ff7a1a] bg-[#2b1d6e]" animate={{ left: `${((idx + 1) / (n - 1)) * 100}%` }} transition={{ duration: 0.8 }} />
          {[1, 2, 3, 4].map((k) => <span key={k} className="absolute -top-1 h-3 w-px bg-white/30" style={{ left: `${(k / 5) * 100 + 0}%` }} />)}
        </div>
        <div className="mt-6 flex justify-center gap-2">
          {Array.from({ length: n - 1 }).map((_, i) => (
            <button key={i} aria-label={`Slide ${i + 1}`} onClick={() => setIdx(i)} className={cn("h-1.5 cursor-pointer rounded-full transition-all", i === idx ? "w-6 bg-[#ff7a1a]" : "w-1.5 bg-white/30")} />
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------- flags ---------- */
function Flag({ kind }: { kind: "us" | "in" | "bd" | "gb" }) {
  const cls = "h-[56px] w-[88px] overflow-hidden rounded-[3px] shadow-[0_4px_14px_rgba(0,0,0,0.6)]";
  if (kind === "us")
    return (
      <svg viewBox="0 0 88 56" className={cls}>
        {Array.from({ length: 13 }).map((_, i) => <rect key={i} y={i * 4.3} width="88" height="4.3" fill={i % 2 ? "#fff" : "#b22234"} />)}
        <rect width="38" height="30" fill="#3c3b6e" />
        {Array.from({ length: 20 }).map((_, i) => <circle key={i} cx={5 + (i % 5) * 7.5} cy={5 + Math.floor(i / 5) * 7} r="1.3" fill="#fff" />)}
      </svg>
    );
  if (kind === "in")
    return (
      <svg viewBox="0 0 88 56" className={cls}>
        <rect width="88" height="19" fill="#ff9933" /><rect y="19" width="88" height="18" fill="#fff" /><rect y="37" width="88" height="19" fill="#138808" />
        <circle cx="44" cy="28" r="7" fill="none" stroke="#000080" strokeWidth="1.2" />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1="44" y1="28" x2={44 + 7 * Math.cos((i * Math.PI) / 6)} y2={28 + 7 * Math.sin((i * Math.PI) / 6)} stroke="#000080" strokeWidth="0.6" />)}
      </svg>
    );
  if (kind === "bd")
    return (
      <svg viewBox="0 0 88 56" className={cls}><rect width="88" height="56" fill="#006a4e" /><circle cx="39" cy="28" r="16" fill="#f42a41" /></svg>
    );
  return (
    <svg viewBox="0 0 88 56" className={cls}><rect width="88" height="56" fill="#fff" /><rect x="38" width="12" height="56" fill="#cf142b" /><rect y="22" width="88" height="12" fill="#cf142b" /></svg>
  );
}

export function Countries() {
  const left = [countries[0], countries[2]];
  const right = [countries[1], countries[3]];
  const Card = ({ c, side }: { c: (typeof countries)[number]; side: "l" | "r" }) => (
    <Reveal x={side === "l" ? -40 : 40} y={0} className="relative">
      <div className="relative rounded-lg border border-white/15 bg-gradient-to-br from-[#171210] to-[#0a0807] p-7 transition-all duration-500 hover:border-[#ff7a1a]/70 hover:shadow-[0_20px_50px_-20px_rgba(255,122,26,0.55)] xl:min-h-[200px] xl:p-10">
        <span aria-hidden className={cn("pointer-events-none absolute inset-y-[-10px] w-[30px] border-[#ff7a1a]", side === "l" ? "-right-[10px] rounded-r-[26px] border-y-[3px] border-r-[3px] border-l-0" : "-left-[10px] rounded-l-[26px] border-y-[3px] border-l-[3px] border-r-0")} />
        <h3 className="text-[16px] font-bold text-[#ff8a2a] xl:text-[18px]">{c.title}</h3>
        <p className="mt-3 text-[13px] leading-[1.7] text-white/90 xl:text-[14px]">{c.text}</p>
        {/* connector + dot on the centre line (desktop only) */}
        <span aria-hidden className={cn("pointer-events-none absolute top-1/2 hidden h-0 w-[88px] border-t border-dashed border-white/30 md:block", side === "l" ? "left-full ml-[12px]" : "right-full mr-[12px]")} />
        <span aria-hidden className={cn("pointer-events-none absolute top-1/2 hidden size-[14px] -translate-y-1/2 rounded-full bg-[#ff7a1a] shadow-[0_0_16px_#ff7a1a] md:block", side === "l" ? "-right-[109px]" : "-left-[109px]")} />
      </div>
    </Reveal>
  );
  return (
    <section className="relative isolate overflow-hidden bg-black py-[70px] xl:py-[110px]">
      <div aria-hidden className="absolute -left-40 top-0 -z-10 size-[600px] rounded-full bg-[#ff7a1a]/15 blur-[150px]" />
      <div aria-hidden className="absolute -right-40 bottom-20 -z-10 size-[600px] rounded-full bg-[#ff7a1a]/12 blur-[150px]" />
      <Container>
        <SectionHead
          badge="SMM Panel Provider"
          title={<>Best SMM Panel Provider <Hl>By Countries</Hl></>}
          sub="The best SMM panel provider by country varies based on specific needs and preferences, but several stand out in key regions"
          subClass="max-w-[520px]"
        />
        <div className="relative mt-14 grid gap-6 md:grid-cols-2 md:gap-x-[205px] md:gap-y-0 xl:mt-[90px]">
          <div aria-hidden className="absolute bottom-0 left-1/2 top-0 hidden w-[3px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#ff7a1a]/80 to-transparent md:block" />
          <div className="flex flex-col gap-6 md:gap-[60px]">{left.map((c) => <Card key={c.title} c={c} side="l" />)}</div>
          <div className="flex flex-col gap-6 md:mt-[170px] md:gap-[60px]">{right.map((c) => <Card key={c.title} c={c} side="r" />)}</div>
        </div>

        <Reveal className="mx-auto mt-16 max-w-[800px] rounded-xl border border-white/10 bg-white/[0.04] px-6 py-5 text-center backdrop-blur xl:mt-[110px]">
          <p className="text-[12px] leading-relaxed text-white/90 xl:text-[13px]">
            These providers excel in their respective countries by offering tailored solutions, understanding local dynamics, and delivering results that meet the unique needs of businesses and individuals in the <span className="font-semibold text-[#ff8a2a]">UK, USA, India, and Bangladesh.</span>
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {(["us", "in", "bd", "gb"] as const).map((f) => <motion.div key={f} whileHover={{ y: -5, scale: 1.05 }}><Flag kind={f} /></motion.div>)}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
