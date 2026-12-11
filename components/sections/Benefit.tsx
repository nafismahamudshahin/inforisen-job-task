"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/motion";
import { Badge, Container, Hl, SparkleTrio } from "@/components/shared/parts";
import { benefit } from "@/data/content";

export function Benefit() {
  return (
    <section className="relative isolate overflow-hidden bg-black py-[80px] xl:py-[165px]">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[url('/images/waves.webp')] bg-cover bg-center opacity-90" />
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-24">
          <Reveal x={-24} y={0} className="max-w-[420px] lg:pt-2">
            <SparkleTrio className="justify-start" />
            <Badge className="mt-3">Who Can Benefit</Badge>
            <h2 className="mt-3 font-heading text-[clamp(1.35rem,1.9vw,1.9rem)] font-bold leading-[1.35] text-white">
              <Hl>Who Can Benefit</Hl> From Our SMM Services?
            </h2>
            <p className="mt-4 text-[14px] leading-[1.7] text-white/85">
              From solo creators to large agencies, our panel serves anyone who needs faster, more reliable social media growth at a price that makes sense for their budget.
            </p>
            <Button className="mt-6">Don&apos;t Wait <ArrowUpRight className="size-4" /></Button>
          </Reveal>
          <Reveal x={24} y={0}>
            <Accordion type="single" collapsible defaultValue="b-0" className="flex flex-col">
              {benefit.map((b, i) => (
                <AccordionItem key={b.q} value={`b-${i}`}>
                  <AccordionTrigger>{b.q}</AccordionTrigger>
                  <AccordionContent>{b.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function Affiliate() {
  return (
    <section id="affiliate" className="relative isolate overflow-hidden bg-black py-[80px] xl:py-[220px]">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(120,60,20,0.45),rgba(30,15,8,0.2)_35%,#000_100%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[url('/images/story-rays.svg')] bg-[length:100%_100%] opacity-40" />
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <Reveal x={-24} y={0} className="max-w-[520px]">
            <SparkleTrio className="justify-start" />
            <Badge className="mt-3">Affiliate &amp; Child Panel</Badge>
            <h2 className="mt-3 font-heading text-[clamp(1.35rem,1.9vw,1.9rem)] font-bold leading-[1.4] text-white">
              Want To Earn Money With <Hl>Affiliate &amp; Child Panel In Bangladesh?</Hl>
            </h2>
            <p className="mt-4 text-[14px] leading-[1.7] text-white/90">
              If you&apos;re interested in partnering with us and starting to earn through our Affiliate or Child Panel program, this is the perfect opportunity for you. We provide high profit margins, a private child panel setup, and a super easy earning system — even if you have no technical skills.
            </p>
            <p className="mt-3 text-[13px] text-white/90">Contact Us Now &amp; Start Earning Instantly (Limited Offer).</p>
            <Button className="mt-6"><Lock className="size-4" /> Sign Up for Free</Button>
          </Reveal>

          <Reveal x={24} y={0} className="relative mx-auto h-[360px] w-full max-w-[520px] sm:h-[440px]">
            <div className="absolute inset-x-[8%] bottom-[6%] top-[4%] rounded-[28px] bg-gradient-to-br from-[#ff9a3d] to-[#e8580c] shadow-[0_40px_90px_-30px_rgba(255,122,26,0.8)]" />
            <motion.div initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.9 }} className="absolute inset-x-0 bottom-[6%] mx-auto h-[102%] w-[58%] min-w-[190px]">
              <Image src="/images/character.webp" alt="Smiling affiliate partner" fill sizes="320px" className="object-contain object-bottom" />
            </motion.div>
            <motion.div animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }} transition={{ repeat: Infinity, duration: 6 }} className="absolute -right-2 top-0 w-[30%]">
              <Image src="/images/network.webp" alt="" width={223} height={223} className="h-auto w-full" />
            </motion.div>
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="absolute -left-1 bottom-0 w-[27%]">
              <Image src="/images/panel3d.webp" alt="" width={248} height={264} className="h-auto w-full drop-shadow-[0_20px_30px_rgba(0,0,0,0.7)]" />
            </motion.div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
