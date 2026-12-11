"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/motion";
import { Container } from "@/components/shared/parts";

const icons = [
  { src: "/images/3d/facebook.png", alt: "Facebook" },
  { src: "/images/3d/instagram.png", alt: "Instagram" },
  { src: "/images/3d/linkedin.png", alt: "LinkedIn" },
  { src: "/images/icons/spotify.png", alt: "Spotify" },
  { src: "/images/3d/telegram.png", alt: "Telegram" },
  { src: "/images/3d/tiktok.png", alt: "TikTok" },
];

function GrowthArt() {
  return (
    <div className="pointer-events-none absolute bottom-[19%] right-[-2%] w-[44%]" aria-hidden>
      <svg viewBox="0 0 220 230" className="w-full overflow-visible">
        <defs>
          <linearGradient id="bar" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#d9520c" />
            <stop offset="1" stopColor="#ff9d52" />
          </linearGradient>
          <linearGradient id="arrow" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#ffb27a" />
            <stop offset="1" stopColor="#ff6a12" />
          </linearGradient>
        </defs>
        {[
          { x: 70, h: 70 }, { x: 108, h: 105 }, { x: 146, h: 140 }, { x: 184, h: 175 },
        ].map((b, i) => (
          <motion.rect
            key={i}
            x={b.x}
            width="30"
            rx="3"
            fill="url(#bar)"
            initial={{ y: 215, height: 0 }}
            animate={{ y: 215 - b.h, height: b.h }}
            transition={{ delay: 0.9 + i * 0.15, duration: 0.9, ease: "easeOut" }}
          />
        ))}
        <motion.path
          d="M0 200 C 60 190, 90 120, 150 90 S 190 40, 200 18"
          stroke="url(#arrow)" strokeWidth="14" strokeLinecap="round" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 1.4 }}
        />
        <motion.path
          d="M175 8 L222 0 L214 48 Z" fill="#ff7a1a"
          initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.5 }}
        />
      </svg>
    </div>
  );
}

function DataCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30, rotate: -14 }}
      animate={{ opacity: 1, x: 0, rotate: -14 }}
      transition={{ delay: 0.6, duration: 0.9 }}
      className="absolute bottom-[26%] left-[-4%] w-[36%] animate-float-slow"
    >
      <div className="rounded-2xl bg-gradient-to-br from-white to-[#e7e2dc] p-3 shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
        <div className="mb-2 h-1.5 w-1/2 rounded-full bg-[#ff7a1a]/80" />
        <div className="flex items-end gap-1.5">
          {[40, 62, 30, 78].map((h, i) => (
            <span key={i} style={{ height: h * 0.55 }} className="w-3 rounded-sm bg-gradient-to-t from-[#ff7a1a] to-[#ffc27a]" />
          ))}
          <span className="ml-auto h-8 w-8 rounded-lg bg-[#ffd24a]" />
        </div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-black pt-[68px] xl:pt-[84px]">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-full bg-[url('/images/hero-globe.webp')] bg-cover bg-top bg-no-repeat opacity-95"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-black to-transparent" />

      <Container className="grid min-h-[640px] items-center gap-6 pb-16 lg:min-h-[840px] lg:grid-cols-[1.05fr_1fr] xl:min-h-[870px]">
        <div className="relative z-10 pt-8 lg:pt-0">
          <Reveal>
            <span className="inline-flex items-center rounded-md border border-white/15 bg-white/[0.06] px-3 py-1 font-heading text-[11px] font-bold tracking-wide text-white/90 backdrop-blur">
              World&apos;s #1 SMM PANEL
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-5 font-display text-[clamp(2.1rem,3.1vw,3.35rem)] font-semibold leading-[1.12] text-white">
              World&apos;s Best and <br />
              <span className="text-[#ff8a2a]">Cheapest SMM Panel</span> <br />
              Services Provider
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-[470px] text-[15px] leading-relaxed text-white/90">
              4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K. Orders begin in 1 minute.
            </p>
            <p className="mt-3 text-[15px] text-white/90">Special Offer: Deposit $100 and get a 5% Bonus instantly.</p>
          </Reveal>
          <Reveal delay={0.24} className="mt-9 flex flex-wrap gap-4">
            <Button size="lg" className="min-w-[200px]"><Lock className="size-4" /> Sign In</Button>
            <Button size="lg" variant="outline">Create An Account</Button>
          </Reveal>
        </div>

        {/* visual */}
        <div className="relative mx-auto mt-4 aspect-[1/1.12] w-full max-w-[600px] lg:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-0 w-[66%] -translate-x-[44%]"
          >
            <Image src="/images/character.webp" alt="Smiling SMM panel expert giving thumbs up" width={333} height={500} priority className="h-auto w-full drop-shadow-[0_30px_60px_rgba(255,122,26,0.35)]" />
          </motion.div>
          <DataCard />
          <GrowthArt />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute inset-x-[6%] bottom-0 rounded-2xl border border-white/10 bg-white/[0.06] px-4 pb-4 pt-3 text-center shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md"
          >
            <p className="mb-2 font-sans text-[15px] font-extrabold text-white">Inforisen</p>
            <div className="flex items-center justify-center gap-2.5 sm:gap-3.5">
              {icons.map((ic, i) => (
                <motion.div
                  key={ic.alt}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 3 + (i % 3) * 0.5, delay: i * 0.2, ease: "easeInOut" }}
                  whileHover={{ scale: 1.2, y: -8 }}
                  className="relative size-[38px] shrink-0 sm:size-[52px]"
                >
                  <Image src={ic.src} alt={ic.alt} fill sizes="56px" className="object-contain" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
