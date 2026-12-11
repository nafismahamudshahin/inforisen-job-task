"use client";
import Image from "next/image";
import { ArrowUpRight, Calendar } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/motion";
import { Badge, Container, Hl, SectionHead, SparkleTrio } from "@/components/shared/parts";
import { PayTile, type PayKey } from "@/components/shared/pay";
import { faqs, posts } from "@/data/content";

export function Faq() {
  return (
    <section id="faq" className="relative isolate overflow-hidden bg-black py-[80px] xl:py-[110px]">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[url('/images/faq-bg.jpg')] bg-cover bg-center" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/50 to-black/80" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-black to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-black to-transparent" />
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-24">
          <Reveal x={-24} y={0} className="max-w-[420px]">
            <SparkleTrio className="justify-start" />
            <Badge className="mt-3">Frequently Asked Question</Badge>
            <h2 className="mt-3 font-heading text-[clamp(1.35rem,1.9vw,1.9rem)] font-bold leading-[1.35]">
              <Hl>Most Asked Questions</Hl><br />On Our SMM Panel
            </h2>
            <p className="mt-4 text-[14px] leading-[1.7] text-white/85">See our replies to some of the most asked questions about SMM panels.</p>
            <Button className="mt-6">Contact Us <ArrowUpRight className="size-4" /></Button>
          </Reveal>
          <Reveal x={24} y={0}>
            <Accordion type="single" collapsible defaultValue="f-0" className="flex flex-col">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`f-${i}`}>
                  <AccordionTrigger>{f.q}</AccordionTrigger>
                  <AccordionContent>{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
