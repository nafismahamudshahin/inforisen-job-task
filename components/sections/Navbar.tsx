"use client";
import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Lock, Menu, Moon, Sun, X } from "lucide-react";
import { navLinks } from "@/data/content";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="#home" className={cn("font-sans text-[22px] font-extrabold tracking-tight text-white", className)}>
      Inforisen
    </Link>
  );
}

export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [light, setLight] = React.useState(true);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled ? "border-white/10 bg-black/80 backdrop-blur-xl" : "border-white/[0.06] bg-black/40 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-[68px] w-full max-w-[1400px] items-center justify-between px-5 sm:px-8 xl:h-[84px] xl:px-0">
        <Logo />
        <nav className="hidden items-center gap-10 lg:flex">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} className="group relative text-[13px] font-medium text-white/90 transition-colors hover:text-[#ff8a2a]">
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-[#ff7a1a] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-4 lg:flex">
          <a href="#" className="flex items-center gap-2 text-[13px] font-semibold text-white transition-colors hover:text-[#ff8a2a]">
            <Lock className="size-3.5" /> Sign Up
          </a>
          <button
            aria-label="Toggle theme"
            onClick={() => setLight((v) => !v)}
            className="relative h-7 w-[52px] cursor-pointer rounded-full border border-[#ff7a1a]/60 bg-gradient-to-b from-[#ffa662] to-[#f46a12] shadow-[0_0_16px_rgba(255,122,26,0.5)]"
          >
            <motion.span
              animate={{ x: light ? 25 : 2 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
              className="absolute top-[3px] grid size-[20px] place-items-center rounded-full bg-white text-[#f46a12]"
            >
              {light ? <Sun className="size-3" /> : <Moon className="size-3" />}
            </motion.span>
          </button>
        </div>
        <button aria-label="Toggle menu" className="grid size-10 place-items-center rounded-lg border border-white/15 lg:hidden" onClick={() => setOpen((o) => !o)}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-black/95 lg:hidden"
          >
            <nav className="flex flex-col px-5 py-3">
              {navLinks.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="border-b border-white/5 py-3 text-sm text-white/90">
                  {l.label}
                </a>
              ))}
              <a href="#" className="flex items-center gap-2 py-3 text-sm font-semibold text-[#ff8a2a]"><Lock className="size-4" /> Sign Up</a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
