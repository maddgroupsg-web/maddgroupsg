"use client";
import { motion, useReducedMotion } from "framer-motion";
import { WhatsAppIcon } from "@/components/Social";
import type { BookingKind } from "@/lib/booking";
import { contact } from "@/content/site";

export type BookingResult = { purchaseUrl: string | null; emailed: boolean; whatsapp: boolean };

// The screen a parent sees once a booking is saved: a thank-you, what they filled in, the trial pass
// purchase link (trial bookings) and a way to speak to the team. The tick draws itself in with a ring
// rippling out behind it, then the thank-you and the rest rise into place one after another.
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export default function BookingDone({ kind, parentName, email, rows, result, onClose }: { kind: BookingKind; parentName: string; email: string; rows: [string, string][]; result: BookingResult; onClose?: () => void }) {
  const first = parentName.trim().split(/\s+/)[0];
  const lead = kind === "waitlist" ? "You are on the waitlist. Our team will contact you as soon as a place opens."
    : kind === "audition" ? "We have received your application. Our team will contact you about the next steps."
    : kind === "consultation" ? "We have received your request. Our team will contact you to arrange your free DSA consultation."
    : kind === "enquiry" ? "We have received your enquiry. Our team will contact you shortly."
    : result.purchaseUrl ? "We have received your trial request. Purchase your trial pass to secure your slot."
    : "We have received your trial request. Our team will send you the link to purchase your trial pass.";
  const sent = [result.emailed && `by email to ${email}`, result.whatsapp && "on WhatsApp"].filter(Boolean).join(" and ");
  const reduce = useReducedMotion();
  const rise = (delay: number) => (reduce ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay, ease: EASE } });
  return (
    <div>
      <div className="flex flex-col items-center text-center">
        <div className="relative h-[84px] w-[84px]">
          {!reduce && [0, 0.35].map((d) => (
            <motion.span key={d} aria-hidden className="absolute inset-0 rounded-[50%] border border-accent" initial={{ scale: 0.7, opacity: 0.7 }} animate={{ scale: 1.9, opacity: 0 }} transition={{ duration: 1.3, delay: 0.25 + d, ease: "easeOut" }} />
          ))}
          <motion.svg viewBox="0 0 84 84" className="relative h-full w-full text-accent" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Done"
            initial={reduce ? false : { scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5, ease: EASE }}>
            <motion.circle cx="42" cy="42" r="38" strokeWidth="3.5" initial={reduce ? false : { pathLength: 0, rotate: -90 }} animate={{ pathLength: 1, rotate: -90 }} style={{ transformOrigin: "42px 42px" }} transition={{ duration: 0.7, ease: "easeInOut" }} />
            <motion.path d="M26 43.5 L37.5 55 L59 31" strokeWidth="4.5" initial={reduce ? false : { pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.4, delay: 0.55, ease: "easeOut" }} />
          </motion.svg>
        </div>
        <motion.h3 {...rise(0.5)} className="mt-6 font-display text-[clamp(1.7rem,1.3rem+1.6vw,2.35rem)] font-semibold leading-[1.05] tracking-[-0.035em]">Thank you{first ? `, ${first}` : ""}!</motion.h3>
        <motion.p {...rise(0.65)} className="mt-3 max-w-[42ch] text-[15.5px] leading-relaxed text-white/75 sm:text-[17px]">{lead}</motion.p>
      </div>
      <motion.div {...rise(0.85)}>
      <dl className="mt-7 grid grid-cols-[auto_1fr] gap-x-5 border-t border-white/10 text-[13.5px]">
        {rows.filter(([, v]) => v).map(([k, v]) => (
          <div key={k} className="col-span-2 grid grid-cols-subgrid border-b border-white/10 py-2">
            <dt className="text-white/50">{k}</dt>
            <dd className="min-w-0 break-words text-white/90">{v}</dd>
          </div>
        ))}
      </dl>
      {sent && <p className="mt-4 text-center text-[13px] text-white/55">We have also sent these details {sent}.</p>}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {result.purchaseUrl && <a href={result.purchaseUrl} target="_blank" rel="noopener" className="btn btn-primary"><span className="btn-label" data-text="Purchase your trial pass"><span>Purchase your trial pass</span></span></a>}
        <a href={`https://wa.me/${contact.whatsappIntl}`} target="_blank" rel="noopener" className={result.purchaseUrl ? "btn btn-outline" : "btn btn-primary"}><WhatsAppIcon size={16} /><span className="btn-label" data-text="Speak to us"><span>Speak to us</span></span></a>
        {onClose && <button type="button" onClick={onClose} className="btn btn-outline"><span className="btn-label" data-text="Close"><span>Close</span></span></button>}
      </div>
      <p className="mt-3 text-center text-[12.5px] text-white/45">Have a question? Our team is on WhatsApp at {contact.whatsapp}.</p>
      </motion.div>
    </div>
  );
}
