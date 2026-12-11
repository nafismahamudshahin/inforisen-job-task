import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Lightweight wordmark placeholders for payment brands (no logo files were supplied).
 * Swap each entry for the real SVG/PNG logo when available.
 */
export type PayKey =
  | "visa" | "mastercard" | "amex" | "unionpay" | "bkash" | "nagad" | "rocket" | "upay"
  | "okwallet" | "tap" | "islamic" | "cellfin" | "mtb" | "dmoney" | "mcash" | "meghna" | "digitech" | "qr";

export function PayLogo({ k, className }: { k: PayKey; className?: string }) {
  const base = "flex select-none items-center justify-center whitespace-nowrap leading-none";
  switch (k) {
    case "visa":
      return <span className={cn(base, "font-sans text-[22px] font-black italic tracking-tight text-[#1a3fa8]", className)}>VISA<i className="ml-0.5 mt-2 block h-[3px] w-3 rounded bg-[#f7a800]" /></span>;
    case "mastercard":
      return (
        <span className={cn(base, className)}>
          <i className="size-7 rounded-full bg-[#eb001b]" /><i className="-ml-3 size-7 rounded-full bg-[#f79e1b]/90 mix-blend-multiply" />
        </span>
      );
    case "amex":
      return <span className={cn(base, "rounded-sm bg-[#2671b9] px-1.5 py-1 font-sans text-[8px] font-extrabold leading-[1.05] tracking-wide text-white", className)}>AMERICAN<br />EXPRESS</span>;
    case "unionpay":
      return <span className={cn(base, "gap-0.5 font-sans text-[13px] font-bold", className)}><i className="h-5 w-3 -skew-x-6 rounded-sm bg-[#d71a28]" /><i className="-ml-1 h-5 w-3 -skew-x-6 rounded-sm bg-[#00567f]" /><i className="-ml-1 h-5 w-3 -skew-x-6 rounded-sm bg-[#01798a]" /><span className="ml-1 text-white/90">UnionPay</span></span>;
    case "bkash":
      return <span className={cn(base, "font-sans text-[18px] font-extrabold italic text-[#e2136e]", className)}>bKash</span>;
    case "nagad":
      return <span className={cn(base, "font-sans text-[17px] font-extrabold text-[#f6921e]", className)}>Nagad</span>;
    case "rocket":
      return <span className={cn(base, "font-sans text-[17px] font-extrabold italic text-[#a23a9a]", className)}>Rocket</span>;
    case "upay":
      return <span className={cn(base, "font-sans text-[17px] font-extrabold text-[#ffd21f]", className)}>Upay</span>;
    case "okwallet":
      return <span className={cn(base, "font-sans text-[20px] font-black text-[#ffc20e]", className)}>OK<small className="ml-0.5 text-[9px] text-[#ff7a1a]">wallet</small></span>;
    case "tap":
      return <span className={cn(base, "size-8 rounded-full border-2 border-[#d63a3a] font-sans text-[11px] font-black text-[#2fa24a]", className)}>tap</span>;
    case "islamic":
      return <span className={cn(base, "rounded bg-white px-1.5 py-1 font-sans text-[9px] font-bold text-[#0f7a3d]", className)}>Islamic<br />Wallet</span>;
    case "cellfin":
      return <span className={cn(base, "rounded bg-white px-1.5 py-1 font-sans text-[12px] font-extrabold text-[#0c7a3f]", className)}>Cell<span className="text-[#d6342b]">Fin</span></span>;
    case "mtb":
      return <span className={cn(base, "font-sans text-[20px] font-black text-[#e0262b]", className)}>MTB</span>;
    case "dmoney":
      return <span className={cn(base, "font-sans text-[15px] font-bold text-[#ffb02e]", className)}>Dmoney</span>;
    case "mcash":
      return <span className={cn(base, "font-sans text-[18px] font-extrabold italic text-[#35b04a]", className)}>MCash</span>;
    case "meghna":
      return <span className={cn(base, "font-sans text-[13px] font-bold italic leading-[1.05] text-[#3f7fe0]", className)}>meghna<br />pay</span>;
    case "digitech":
      return <span className={cn(base, "rounded-lg bg-[#e0262b] px-2 py-1.5 font-sans text-[9px] font-bold text-white", className)}>digitech</span>;
    case "qr":
      return <span className={cn(base, "font-sans text-[13px] font-black text-[#0f7a3d]", className)}>QR<i className="ml-1 size-3 rounded-sm bg-[#d6342b]" /></span>;
  }
}

export function PayTile({ k, className }: { k: PayKey; className?: string }) {
  return (
    <div
      className={cn(
        "group relative grid h-[84px] place-items-center overflow-hidden rounded-lg border border-white/10 bg-[#0a0807] transition-all duration-300 hover:-translate-y-1 hover:border-[#ff7a1a]/70",
        className
      )}
    >
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgba(255,122,26,0.28)_48%,transparent_62%)] opacity-60 transition-opacity group-hover:opacity-100" />
      <PayLogo k={k} className="relative scale-100 transition-transform duration-300 group-hover:scale-110" />
    </div>
  );
}
