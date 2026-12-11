"use client";
import { ArrowUpRight, ClipboardList, PackageCheck, Settings2, Ticket, User, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Counter, Reveal, Stagger, StaggerItem } from "@/components/shared/motion";
import { Container, Star4 } from "@/components/shared/parts";
import { stats } from "@/data/content";

const icons = { users: Users, target: Settings2, user: User, clipboard: ClipboardList, package: PackageCheck, ticket: Ticket };

export function Intro() {
  return (
    <section className="relative isolate overflow-hidden bg-black pb-[120px] pt-[70px] xl:pb-[215px] xl:pt-[120px]">
      <div aria-hidden className="absolute inset-0 -z-10 flex items-center justify-center">
        <div className="absolute left-1/2 top-[62%] h-[1870px] w-full min-w-[1400px] max-w-[2200px] -translate-x-1/2 -translate-y-[45%] bg-[url('/images/stats-glow.webp')] bg-[length:100%_100%] opacity-90" />
      </div>
      <Star4 className="absolute left-[5%] top-[48%] hidden !size-4 lg:block" />
      <Star4 className="absolute left-[10%] top-[18%] hidden !size-5 lg:block" />
      <Star4 className="absolute right-[6%] top-[22%] hidden !size-3 lg:block" />
      <Star4 className="absolute right-[44%] top-[10%] hidden !size-3 lg:block" />
      <Star4 className="absolute left-[21%] top-[39%] hidden !size-10 lg:block" />

      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal className="relative max-w-[560px]">
            <span className="inline-flex items-center rounded-md border border-[#ff7a1a]/35 bg-[#241710] px-3 py-1 font-heading text-[11px] font-bold text-[#ff8a2a]">
              Global Leader in SMM
            </span>
            <h2 className="mt-4 font-heading text-[clamp(1.5rem,2vw,2.05rem)] font-bold leading-tight text-[#ff8a2a]">#1 Global Growth Platform</h2>
            <p className="mt-2 font-heading text-[clamp(1.2rem,1.6vw,1.8rem)] leading-[1.4] text-white">
              Join us today, and let&apos;s take your social media expertise to the next level!
            </p>
          </Reveal>
          <Reveal delay={0.12} className="pt-1 lg:pt-12">
            <p className="max-w-[560px] text-[15px] leading-[1.7] text-white/90">
              We started as a wholesale SMM panel built for resellers. We grew into a platform trusted by creators, agencies, and brands across 20+ countries, with one dashboard, fast delivery, and pricing that actually leaves room for profit.
            </p>
            <div className="relative mt-6 inline-block">
              <Button>Get In Touch <ArrowUpRight className="size-4" /></Button>
              <span aria-hidden className="absolute -bottom-2 left-1/2 size-3 -translate-x-1/2 rotate-45 bg-[#f46a12]" />
            </div>
          </Reveal>
        </div>

        <Stagger className="mx-auto mt-[90px] grid max-w-[1400px] grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-7 xl:mt-[195px]">
          {stats.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <StaggerItem key={s.label} className={i === 4 ? "lg:col-start-2" : ""}>
                <div className="group relative h-[150px] overflow-hidden rounded-xl sm:h-[170px] border border-[#ff7a1a]/35 bg-gradient-to-br from-[#1a1512] via-[#0d0a09] to-[#0a0807] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#ff7a1a]/80 xl:h-[190px]">
                  <div aria-hidden className="absolute -bottom-10 -right-10 size-48 rounded-full bg-[#ff7a1a]/45 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                  <div aria-hidden className="absolute inset-0 bg-[linear-gradient(135deg,transparent_55%,rgba(255,122,26,0.35)_100%)]" />
                  <div className="relative flex h-full flex-col items-center justify-center gap-2.5">
                    <Icon className="size-9 stroke-[1.4] text-[#ff8a2a] transition-transform duration-500 group-hover:scale-110" />
                    <span className="text-[13px] text-white/90">{s.label}</span>
                    <Counter to={s.value} className="text-[22px] font-semibold tracking-tight text-white sm:text-[28px]" />
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Reveal className="mt-12 flex justify-center xl:mt-[70px]">
          <Button>Starting Prices <ArrowUpRight className="size-4" /></Button>
        </Reveal>
      </Container>
      <div aria-hidden className="absolute inset-x-0 bottom-6 h-px bg-gradient-to-r from-transparent via-[#ff7a1a]/70 to-transparent" />
    </section>
  );
}
