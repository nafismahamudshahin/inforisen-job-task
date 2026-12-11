"use client";
import * as React from "react";
import { motion, useInView, useMotionValue, useSpring, type Variants } from "framer-motion";

export function Reveal({
  children, className, delay = 0, y = 28, x = 0, scale = 1,
}: { children: React.ReactNode; className?: string; delay?: number; y?: number; x?: number; scale?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
export function Stagger({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
      {children}
    </motion.div>
  );
}
export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} variants={item}>{children}</motion.div>;
}

export function Counter({ to, className }: { to: number; className?: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 2200, bounce: 0 });
  React.useEffect(() => { if (inView) mv.set(to); }, [inView, mv, to]);
  React.useEffect(
    () => spring.on("change", (v) => { if (ref.current) ref.current.textContent = fmt(Math.round(v)); }),
    [spring]
  );
  return <span ref={ref} className={className}>{fmt(to)}</span>;
}
// Indian-style grouping like the design (13,90,199)
function fmt(n: number) {
  return n.toLocaleString("en-IN");
}
