"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/motion";
import { Container, Hl, SectionHead, SparkleTrio, Badge } from "@/components/shared/parts";
import { advantages } from "@/data/content";

export function Story() {
  return (
    <section id="story" className="relative isolate overflow-hidden bg-black pb-[60px] pt-[80px] xl:pt-[110px]">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[705px] bg-[url('/images/story-rays.svg')] bg-[length:100%_100%] opacity-60 [mask-image:linear-gradient(180deg,black_40%,transparent)]" />
      <div aria-hidden className="absolute left-1/2 top-0 -z-10 h-[400px] w-[900px] -translate-x-1/2 rounded-full bg-[#ff7a1a]/10 blur-[120px]" />
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal x={-30} y={0} className="max-w-[560px]">
            <SparkleTrio className="justify-start" />
            <Badge className="mt-3">SMM Panel Services Provider</Badge>
            <h2 className="mt-3 font-heading text-[clamp(1.4rem,1.9vw,1.9rem)] font-bold text-white">The Story Behind <Hl>Inforisen</Hl></h2>
            <div className="mt-5 space-y-4 text-[14px] leading-[1.7] text-white/90">
              <p>Inforisen started in 2020 after our founder experienced overpriced panels, frequent scams, slow delivery, and poor refunds firsthand. So we built what the market was missing.</p>
              <p>Today, a team of 10 runs the platform 24/7 delivering 2.4M+ orders across 20+ countries, including the USA, UK, India, Thailand, Philippines, and Nigeria. We never ask for your password or bank details. Our Trade License is publicly listed, and every transaction runs through verified payment gateways.</p>
              <p>We exist because resellers, creators, and businesses deserve a panel they can actually trust.</p>
            </div>
            <Button className="mt-7"><Lock className="size-4" /> Sign Up for Free</Button>
          </Reveal>
          <Reveal x={30} y={0} className="relative mx-auto w-full max-w-[580px]">
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}>
              <Image src="/images/bitcoin.webp" alt="Bitcoin emblem inside glowing orbits" width={1278} height={1160} className="h-auto w-full" />
            </motion.div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function Advantages() {
  return (
    <section className="relative isolate overflow-hidden bg-black pb-[90px] pt-[70px] xl:pt-[100px]">
      <div aria-hidden className="absolute left-1/2 top-[55%] -z-10 h-[900px] w-[1500px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(255,150,70,0.38),rgba(255,122,26,0.12)_45%,transparent_70%)]" />
      <Container>
        <SectionHead
          badge="The Inforisen Power"
          title={<>Advantages of Using <Hl>Our Top SMM Panels Services</Hl></>}
          sub="Every order you place on our premium SMM panel comes backed by quality delivery, competitive pricing, and support that keeps your campaigns running without interruption."
          titleClass="xl:whitespace-nowrap"
          subClass="max-w-[640px]"
        />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:mt-[80px] xl:gap-[28px]">
          {advantages.map((a) => (
            <StaggerItem key={a.title}>
              <div className="group relative h-full overflow-hidden rounded-xl border border-[#ff7a1a]/40 bg-gradient-to-b from-[#3a2314]/90 via-[#1b120c] to-[#070504] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#ff7a1a] hover:shadow-[0_24px_60px_-20px_rgba(255,122,26,0.7)] xl:min-h-[366px] xl:p-9">
                <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(255,138,42,0.28),transparent_60%)]" />
                <div className="relative">
                  <div className="grid size-[64px] place-items-center rounded-xl border border-white/10 bg-black/60 p-1.5 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3 xl:size-[84px]">
                    <Image src={`/images/icons/${a.icon}.png`} alt="" width={160} height={160} className="size-full object-contain" />
                  </div>
                  <h3 className="mt-6 text-[16px] font-bold leading-snug text-[#ff8a2a] xl:text-[17px]">{a.title}</h3>
                  <p className="mt-3 text-[13px] leading-[1.65] text-white/90 xl:text-[14px]">{a.text}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-12 flex justify-center">
          <Button>Buy Now <ArrowUpRight className="size-4" /></Button>
        </Reveal>
      </Container>
    </section>
  );
}
