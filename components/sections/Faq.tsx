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

function BlogArt({ kind }: { kind: string }) {
  if (kind === "brain")
    return (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,#7f6bff_0%,#5b78e8_35%,#c4a7ff_75%,#e9c9ff_100%)]">
        <div className="absolute left-1/2 top-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-[45%_55%_50%_50%] bg-[radial-gradient(circle_at_35%_30%,#fff,#9bb6ff_45%,#5b4bff_100%)] shadow-[0_0_60px_rgba(150,170,255,0.9)]" />
      </div>
    );
  if (kind === "cubes")
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-[#ece0ff] via-[#f6dcee] to-[#e6dcff]">
        <div className="absolute inset-0 flex items-center justify-center gap-4">
          {["#ff8fc4", "#d8c9ff", "#ffb5a0"].map((c, i) => <span key={i} style={{ background: c }} className="size-16 rounded-2xl shadow-[0_14px_30px_rgba(160,100,200,0.4)]" />)}
        </div>
      </div>
    );
  return (
    <div className="absolute inset-0 bg-[linear-gradient(160deg,#a56dff_0%,#6b57e6_40%,#15112e_100%)]">
      <svg viewBox="0 0 100 100" className="absolute left-1/2 top-1/2 size-28 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_30px_rgba(160,140,255,0.9)]">
        <polygon points="50,6 82,52 50,70 18,52" fill="#b9b2ff" /><polygon points="50,6 50,70 18,52" fill="#8f86f0" /><polygon points="50,78 82,58 50,96 18,58" fill="#6f66d8" />
      </svg>
    </div>
  );
}

export function Blog() {
  return (
    <section id="blog" className="relative bg-black pb-[40px] pt-[70px] xl:pt-[100px]">
      <Container>
        <SectionHead
          badge="Our Blogs"
          title={<>Recently Posted <Hl>Blog</Hl></>}
          sub="This section addresses frequently asked questions to help you better understand our services, timelines, and how we deliver consistent, high-quality results."
          className="mx-auto max-w-[640px]"
        />
        <Stagger className="mt-12 grid gap-7 md:grid-cols-3">
          {posts.map((p) => (
            <StaggerItem key={p.title}>
              <article className="group cursor-pointer">
                <div className="relative h-[250px] overflow-hidden rounded-xl xl:h-[330px]">
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"><BlogArt kind={p.kind} /></div>
                  <span className="absolute bottom-3 right-3 rounded-md bg-white px-3 py-1 text-[10px] font-semibold text-[#f46a12]">{p.tag}</span>
                </div>
                <p className="mt-4 flex items-center gap-1.5 text-[11px] font-medium text-[#ff8a2a]"><Calendar className="size-3" />{p.date}</p>
                <h3 className="mt-2 text-[17px] font-bold leading-snug text-white transition-colors group-hover:text-[#ff8a2a] xl:text-[20px]">{p.title}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/70 xl:text-[14px]">{p.text}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-[#ff8a2a]">Read More <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-12 flex justify-center">
          <Button>View Our All Blog Post <ArrowUpRight className="size-4" /></Button>
        </Reveal>
      </Container>
    </section>
  );
}

const rowA: PayKey[] = ["visa", "mastercard", "amex", "unionpay", "bkash", "nagad", "rocket", "upay", "okwallet", "tap", "islamic", "cellfin", "mtb", "digitech", "dmoney", "mcash"];
const rowB: PayKey[] = ["visa", "mastercard", "amex", "qr", "unionpay", "rocket", "okwallet", "bkash", "tap", "meghna", "nagad", "mcash", "upay", "cellfin"];

export function PayWith() {
  return (
    <section className="bg-black pb-[100px] pt-[60px]">
      <Container className="space-y-16">
        <Reveal className="relative rounded-xl border border-[#ff7a1a]/60 p-4 pt-6 sm:p-6">
          <div className="absolute -top-7 left-6 flex items-end gap-2 bg-black px-3">
            <span className="mb-1 text-[11px] font-semibold text-white">Verified by</span>
            <span className="font-sans text-[34px] font-black italic leading-none text-[#6a35d9]">Pay<span className="text-[#9a6bff]">Station</span></span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {rowA.map((k, i) => <PayTile key={k + i} k={k} />)}
          </div>
        </Reveal>
        <Reveal className="relative rounded-xl border border-[#ff7a1a]/60 p-4 pt-6 sm:p-6">
          <div className="absolute -top-8 left-6">
            <Image src="/images/pay-eps.png" alt="Pay With EPS" width={410} height={108} className="h-[54px] w-auto" />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {rowB.map((k, i) => <PayTile key={k + i} k={k} />)}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
