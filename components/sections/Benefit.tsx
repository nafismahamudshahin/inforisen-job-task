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

