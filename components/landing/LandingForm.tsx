"use client";
import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import BookingDone, { type BookingResult } from "@/components/BookingDone";
import BookingSteps, { type Details } from "@/components/BookingSteps";
import type { Landing } from "@/content/landing";
import { PICK, toSentence, waLink } from "@/lib/utils";

type State = "form" | "sending" | "done" | "error";

// The booking form on an ad landing page. It saves to the same Google Sheet as the schedule page through
// /api/book-trial, so every enquiry gets the same confirmation email and WhatsApp message.
export default function LandingForm({ form }: { form: Landing["form"] }) {
  const [f, setF] = useState<Details | null>(null); // what was sent, for the thank-you screen
  const [state, setState] = useState<State>("form");
  const [error, setError] = useState("");
  const [result, setResult] = useState<BookingResult>({ purchaseUrl: null, emailed: false, whatsapp: false });
  const startedAt = useRef(0);
  useEffect(() => { startedAt.current = Date.now(); }, []);
  // A programme card on the same page can hand its class to this form (see pickProgramme in lib/utils).
  const [picked, setPicked] = useState("");
  useEffect(() => {
    const f = (e: Event) => setPicked((e as CustomEvent<string>).detail);
    window.addEventListener(PICK, f);
    return () => window.removeEventListener(PICK, f);
  }, []);
  const [kind, setKind] = useState(form.kind);

  const child = form.childLabel ?? "Child's name";
  const wa = waLink(`Hi MADDspace, I'd like to enquire about: ${form.title}.`);

  const submit = async (d: Details) => {
    const k = form.kinds?.[d.programme] ?? form.kind;
    setKind(k); setF(d); setState("sending"); setError("");
    try {
      const res = await fetch("/api/book-trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: k, programme: d.programme, day: "", time: "", location: d.location, ages: "", parentName: d.parentName, phone: d.phone, email: d.email, childName: d.childName, childAge: d.childAge, message: "", consent: true, website: d.website, startedAt: startedAt.current }),
      });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.ok) { setResult({ purchaseUrl: out.purchaseUrl ?? null, emailed: !!out.emailed, whatsapp: !!out.whatsapp }); setState("done"); return; }
      setError(out.error ?? "Something went wrong."); setState(res.status === 422 ? "form" : "error");
    } catch {
      setError("Something went wrong."); setState("error");
    }
  };

  return (
    <div className="grid border border-white/12 lg:grid-cols-[1fr_1.1fr]">
      {/* what they are signing up for */}
      <div className="border-b border-white/12 bg-white/[0.03] p-6 sm:p-10 lg:border-b-0 lg:border-r">
        <h2 className="display">{toSentence(form.title)}</h2>
        <p className="mt-4 text-[15px] leading-relaxed text-white/75">{form.lead}</p>
        {form.included && (
          <ul className="mt-6 space-y-2.5 text-[15px] text-white/90">
            {form.included.map((x) => <li key={x} className="flex gap-3"><Check size={17} className="mt-0.5 shrink-0 text-accent" />{x}</li>)}
          </ul>
        )}
        {form.meta && <p className="mt-6 border-t border-white/12 pt-5 font-display text-lg font-semibold tracking-[-0.01em]">{form.meta}</p>}
        {form.guarantee && <p className="mt-3 text-[13.5px] leading-relaxed text-white/65">{form.guarantee}</p>}
        {form.alt && <a href={form.alt.href} target="_blank" rel="noopener" className="mt-6 inline-block text-[14px] font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">{form.alt.label}</a>}
      </div>

      <div className="p-6 sm:p-10">
        {state === "done" && f ? (
          <BookingDone kind={kind} parentName={f.parentName} email={f.email} result={result}
            rows={[[form.programmeLabel, f.programme], ["Preferred studio", f.location], ["Parent", f.parentName], ["Phone", f.phone], ["Email", f.email], [child, f.childName], ["Age", f.childAge]]} />
        ) : (
          <BookingSteps key={picked} picked={picked} choose={{ label: form.programmeLabel, options: form.programmes }} childLabel={child} submitLabel={form.submit} sending={state === "sending"} error={error} wa={state === "error" ? wa : undefined} note={form.note} onSubmit={submit} />
        )}
      </div>
    </div>
  );
}
