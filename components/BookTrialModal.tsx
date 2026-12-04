"use client";
import { useEffect, useRef, useState } from "react";
import { Calendar, Clock, MapPin, Users, X } from "lucide-react";
import BookingDone, { type BookingResult } from "@/components/BookingDone";
import BookingSteps, { type Details } from "@/components/BookingSteps";
import type { ClassSlot } from "@/content/schedule";
import { locations } from "@/content/site";
import { waLink } from "@/lib/utils";

type State = "form" | "sending" | "done" | "error";

// Opens from a class on the schedule. The class is already filled in; parents add their details and the
// booking is saved to the Google Sheet through /api/book-trial. If saving fails, WhatsApp is offered instead.
export default function BookTrialModal({ slot, onClose }: { slot: ClassSlot | null; onClose: () => void }) {
  const [f, setF] = useState<Details | null>(null); // what was sent, for the thank-you screen
  const [state, setState] = useState<State>("form");
  const [error, setError] = useState("");
  const [result, setResult] = useState<BookingResult>({ purchaseUrl: null, emailed: false, whatsapp: false });
  const startedAt = useRef(0);

  useEffect(() => {
    if (!slot) return;
    startedAt.current = Date.now();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [slot, onClose]);

  if (!slot) return null;
  const waitlist = slot.status !== "open";
  const loc = locations.find((l) => l.key === slot.location)!;
  const summary = `${slot.programme}, ${slot.day} ${slot.time}, ${loc.short}`;
  const wa = waLink(`Hi MADDspace, I'd like to ${waitlist ? "join the waitlist for" : "book a trial for"} ${summary}.`);

  const submit = async (d: Details) => {
    setF(d); setState("sending"); setError("");
    try {
      const res = await fetch("/api/book-trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: waitlist ? "waitlist" : "trial", programme: slot.programme, day: slot.day, time: slot.time, location: loc.name, ages: slot.ages, parentName: d.parentName, phone: d.phone, email: d.email, childName: d.childName, childAge: d.childAge, message: "", consent: true, website: d.website, startedAt: startedAt.current }),
      });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.ok) { setResult({ purchaseUrl: out.purchaseUrl ?? null, emailed: !!out.emailed, whatsapp: !!out.whatsapp }); setState("done"); return; }
      setError(out.error ?? "Something went wrong."); setState(res.status === 422 ? "form" : "error");
    } catch {
      setError("Something went wrong."); setState("error");
    }
  };

  return (
    <div className="fixed inset-0 z-[85] flex items-center justify-center p-3 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="book-title">
      <div className="absolute inset-0 bg-black/80 animate-[fadeIn_.25s_ease-out]" onClick={onClose} />
      <div className="relative max-h-[92svh] w-full max-w-[640px] overflow-y-auto border border-white/12 bg-[#0b0d10] shadow-2xl shadow-black/80 animate-[popIn_.4s_cubic-bezier(.22,1,.36,1)]">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center text-white/70 hover:text-white"><X size={20} /></button>

        {/* the class they picked */}
        <div className="border-b border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <div className="text-[12px] font-medium text-white/55">{waitlist ? "Join the waitlist" : "Book a trial class"}</div>
          <h2 id="book-title" className="mt-1.5 pr-8 font-display text-[1.35rem] sm:text-2xl font-semibold leading-tight tracking-[-0.02em]">{slot.programme}</h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-white/75">
            <li className="flex items-center gap-1.5"><Calendar size={14} className="text-accent" />{slot.day}</li>
            <li className="flex items-center gap-1.5"><Clock size={14} className="text-accent" />{slot.time}</li>
            <li className="flex items-center gap-1.5"><MapPin size={14} className="text-accent" />{loc.short}</li>
            <li className="flex items-center gap-1.5"><Users size={14} className="text-accent" />{slot.ages}</li>
          </ul>
        </div>

        {state === "done" && f ? (
          <div className="p-6 sm:p-8">
            <BookingDone kind={waitlist ? "waitlist" : "trial"} parentName={f.parentName} email={f.email} result={result} onClose={onClose}
              rows={[["Class", slot.programme], ["When", `${slot.day}, ${slot.time}`], ["Where", loc.name], ["Parent", f.parentName], ["Phone", f.phone], ["Email", f.email], ["Child", f.childName], ["Age", f.childAge]]} />
          </div>
        ) : (
          <div className="p-6 sm:p-8">
            <BookingSteps submitLabel={waitlist ? "Join the waitlist" : "Book my trial"} sending={state === "sending"} error={error} wa={state === "error" ? wa : undefined} onSubmit={submit} />
          </div>
        )}
      </div>
    </div>
  );
}
