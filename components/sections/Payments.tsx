"use client";
import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/motion";
import { Container, Hl, SectionHead } from "@/components/shared/parts";
import { PayLogo, type PayKey } from "@/components/shared/pay";

const orbitLogos: PayKey[] = ["amex", "qr", "mastercard", "unionpay", "upay", "nagad", "bkash", "visa"];

function Orbit() {
  const wrap = React.useRef<HTMLDivElement>(null);
  const nodes = React.useRef<(HTMLDivElement | null)[]>([]);
  const dots = React.useRef<(HTMLSpanElement | null)[]>([]);

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const start = performance.now();
    const place = (t: number) => {
      const el = wrap.current;
      if (!el) return;
      const w = el.clientWidth, h = el.clientHeight;
      const cx = w / 2, cy = h * 0.56, a = w * 0.5 - 40, b = h * 0.4;
      const theta = reduce ? 0 : ((t - start) / 1000) * 0.12;
      nodes.current.forEach((n, i) => {
        if (!n) return;
        const ang = theta + (i / orbitLogos.length) * Math.PI * 2;
        const x = cx + a * Math.cos(ang), y = cy + b * Math.sin(ang);
        const depth = (Math.sin(ang) + 1) / 2; // front = bigger
        n.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${0.82 + depth * 0.3})`;
        n.style.zIndex = String(Math.round(depth * 10));
      });
      dots.current.forEach((d, i) => {
        if (!d) return;
        const ang = -theta * 1.4 + (i / 8) * Math.PI * 2 + 0.4;
        d.style.transform = `translate(${cx + a * Math.cos(ang)}px, ${cy + b * Math.sin(ang)}px)`;
      });
      raf = requestAnimationFrame(place);
    };
    raf = requestAnimationFrame(place);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={wrap} className="relative mx-auto mt-10 h-[260px] w-full max-w-[1400px] sm:h-[340px] lg:h-[430px] xl:h-[520px]">
      {/* ellipses */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 top-[16%] rounded-[50%] border-t border-[#ff7a1a]/40 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,122,26,0.42),rgba(255,122,26,0.12)_50%,rgba(255,122,26,0.03)_78%)]" />
      <div aria-hidden className="absolute inset-x-[12%] bottom-[22%] top-[0%] rounded-[50%] border-t border-[#ffb27a]/40 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,170,100,0.34),rgba(255,122,26,0.08)_60%,transparent_80%)]" />
      <div aria-hidden className="absolute inset-x-[10%] bottom-[2%] top-[34%] rounded-[50%] bg-gradient-to-b from-transparent via-black/20 to-black/60" />
      {orbitLogos.map((k, i) => (
        <div
          key={k}
          ref={(el) => { nodes.current[i] = el; }}
          className="absolute left-0 top-0 grid size-[54px] place-items-center rounded-full bg-white shadow-[0_0_30px_rgba(255,255,255,0.25),0_8px_20px_rgba(0,0,0,0.6)] will-change-transform sm:size-[68px] lg:size-[80px]"
        >
          <div className="scale-[0.7] sm:scale-90 lg:scale-100"><PayLogo k={k} className={k === "unionpay" ? "[&>span]:!text-black" : ""} /></div>
        </div>
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <span
          key={i}
          ref={(el) => { dots.current[i] = el; }}
          className="absolute left-0 top-0 size-2 rounded-full bg-white shadow-[0_0_10px_#fff]"
        />
      ))}
    </div>
  );
}

export function PaymentMethods() {
  return (
    <section className="relative overflow-hidden bg-black pb-[80px] pt-[70px] xl:pt-[85px]">
      <Container>
        <SectionHead
          badge="Payment Methods"
          title={<><Hl>10+ Payment Methods Available</Hl><br />For International User and Local Users</>}
          sub="Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL, Nexus, and MeghnaPay — all accepted. Every transaction is verified through Pay Station and EPS gateways."
          subClass="max-w-[700px]"
        />
        <Reveal delay={0.1} className="mt-6 flex justify-center">
          <Button size="sm">Create An Account <ArrowUpRight className="size-4" /></Button>
        </Reveal>
        <Orbit />
      </Container>
    </section>
  );
}
