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

