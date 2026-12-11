"use client";
import Image from "next/image";
import { Reveal } from "@/components/shared/motion";
import { Container } from "@/components/shared/parts";
import { footerCols } from "@/data/content";

const socials = [
  { src: "/images/icons/facebook.png", label: "Facebook" },
  { src: "/images/icons/instagram.png", label: "Instagram" },
  { src: "/images/icons/linkedin.png", label: "LinkedIn" },
  { src: "/images/icons/x-twitter.png", label: "X" },
  { src: "/images/icons/tiktok.png", label: "TikTok" },
  { src: "/images/icons/telegram.png", label: "Telegram" },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-black">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_105%,rgba(255,138,42,0.45),rgba(255,122,26,0.1)_40%,transparent_70%)]" />
      <Container className="pt-16">
        <div className="flex flex-col justify-between gap-8 border-b border-[#ff7a1a]/50 pb-8 md:flex-row md:items-start">
          <Reveal className="max-w-[360px]">
            <p className="font-sans text-[44px] font-extrabold tracking-tight text-transparent [-webkit-text-stroke:1.5px_rgba(255,138,42,0.55)]">Inforisen</p>
            <p className="mt-3 text-[12.5px] leading-relaxed text-white/80">
              We are the World&apos;s best and cheapest wholesale SMM Panel services provider. All of our panels are cost-effective and genuine, with no bots or fake content.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="md:text-right">
            <p className="text-[12px] font-semibold text-[#ff8a2a]">Follow Us On Social Media</p>
            <div className="mt-3 flex gap-2.5 md:justify-end">
              {socials.map((s) => (
                <a key={s.label} href="#" aria-label={s.label} className="grid size-9 place-items-center rounded-md border border-white/15 bg-white/5 transition-all hover:-translate-y-1 hover:border-[#ff7a1a]">
                  <Image src={s.src} alt="" width={18} height={18} className="size-[18px] object-contain" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <Reveal>
            <h4 className="text-[13px] font-semibold text-[#ff8a2a]">Address</h4>
            <p className="mt-3 max-w-[200px] text-[12px] leading-relaxed text-white/85">Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh</p>
            <h4 className="mt-5 text-[13px] font-semibold text-[#ff8a2a]">Email</h4>
            <p className="mt-2 text-[12px] text-white/85">info@dummy.com</p>
          </Reveal>
          {footerCols.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <h4 className="text-[13px] font-semibold text-[#ff8a2a]">{c.title}</h4>
              <ul className="mt-3 space-y-3">
                {c.links.map((l) => (
                  <li key={l}><a href="#" className="text-[12px] text-white/85 transition-colors hover:text-[#ff8a2a]">{l}</a></li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-2 text-[11px] text-white/80 sm:flex-row">
          <span>© Copyright 2025 inforisen | Owned and Operated by IT FIRM | Trade License (TRAD/DNCC/001212/2025)</span>
          <span className="flex gap-6"><a href="#" className="hover:text-[#ff8a2a]">Privacy Policy</a><a href="#" className="hover:text-[#ff8a2a]">Terms &amp; Conditions</a></span>
        </div>
      </Container>

      <div className="relative mt-6 overflow-hidden pb-[clamp(30px,4.5vw,90px)] pt-[clamp(20px,3vw,50px)]">
        <div aria-hidden className="absolute inset-x-0 bottom-0 aspect-[1920/178] w-full bg-[url('/images/footer-glass.webp')] bg-[length:100%_100%]" />
        <p
          aria-hidden
          className="relative select-none text-center font-sans text-[clamp(4rem,15.5vw,22rem)] font-extrabold leading-[0.95] tracking-tight text-transparent [-webkit-text-stroke:2px_rgba(255,138,42,0.9)] [mask-image:linear-gradient(180deg,black_70%,transparent_100%)]"
        >
          Inforisen
        </p>
      </div>
    </footer>
  );
}
