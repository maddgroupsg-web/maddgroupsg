"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

// A stat that counts up from 0 the first time it scrolls into view ("85%" → 0%…85%). The number is
// read from the start of the value; whatever follows it ("%", "sqft", "+") stays put. Without JS or
// with reduced motion it simply shows the final value.
export default function CountUp({ value, className, duration = 2.4 }: { value: string; className?: string; duration?: number }) {
  const m = value.match(/^([^\d]*)([\d,.]+)(.*)$/);
  const target = m ? parseFloat(m[2].replace(/,/g, "")) : NaN;
  const decimals = m && m[2].includes(".") ? m[2].split(".")[1].length : 0;
  const comma = !!m && m[2].includes(",");
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState<number | null>(null); // null = show the final value (server render)

  useEffect(() => {
    if (!m || isNaN(target) || reduce) return;
    if (!inView) { setN(0); return; }
    const c = animate(0, target, { duration, ease: [0.33, 1, 0.68, 1], onUpdate: setN });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target, reduce, duration]);

  if (!m || isNaN(target)) return <span ref={ref} className={className}>{value}</span>;
  const shown = n === null ? m[2] : comma ? n.toLocaleString("en-SG", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : n.toFixed(decimals);
  return (
    <span ref={ref} className={className} aria-label={value}>
      <span aria-hidden>{m[1]}<span className="tabular-nums">{shown}</span>{m[3]}</span>
    </span>
  );
}
