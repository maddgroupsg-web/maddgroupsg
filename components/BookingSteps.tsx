"use client";
import { useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { WhatsAppIcon } from "@/components/Social";
import { locations } from "@/content/site";
import { cn, shake } from "@/lib/utils";

export type Details = { programme: string; location: string; parentName: string; phone: string; email: string; childName: string; childAge: string; website: string };
export const AGES = ["Under 3", ...Array.from({ length: 16 }, (_, i) => String(i + 3)), "19 or older"];

// The booking form, in short steps so it is quick to fill on a phone: (the class, when it is not already
// chosen) → the parent's name, phone and email → the child's name and age. Nothing else is asked.
export default function BookingSteps({ choose, picked = "", childLabel = "Child's name", submitLabel, sending, error, wa, note, onSubmit }: {
  choose?: { label: string; options: string[] }; // set on pages where the class is not already picked
  picked?: string; // a class already chosen elsewhere on the page
  childLabel?: string; submitLabel: string; sending: boolean; error?: string; wa?: string; note?: string;
  onSubmit: (d: Details) => void;
}) {
  const [f, setF] = useState<Details>({ programme: choose?.options.includes(picked) ? picked : "", location: "", parentName: "", phone: "", email: "", childName: "", childAge: "", website: "" });
  const steps = [...(choose ? ["Your class"] : []), "Your details", "Your child"];
  const [step, setStep] = useState(0);
  // when Next is pressed with a field empty or wrong: the fields shake and the wrong ones get a red edge
  const [bad, setBad] = useState(false);
  const fields = useRef<HTMLDivElement>(null);
  const wrong = () => { setBad(true); shake(fields.current); };
  const name = steps[step];
  const last = step === steps.length - 1;
  const set = (k: keyof Details) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  return (
    // one form: each step shows only its own fields, so the browser checks just those before moving on
    <form onInvalidCapture={wrong} onSubmit={(e) => { e.preventDefault(); setBad(false); if (last) onSubmit(f); else setStep(step + 1); }}>
      <div className="flex items-center justify-between gap-4 text-[12.5px] text-white/60">
        <span className="font-medium text-white">{name}</span>
        <span>Step {step + 1} of {steps.length}</span>
      </div>
      <div className="mt-2.5 flex gap-1.5" aria-hidden>
        {steps.map((s, i) => <span key={s} className={cn("h-0.5 flex-1 transition-colors duration-300", i <= step ? "bg-accent" : "bg-white/15")} />)}
      </div>

      <div key={name} ref={fields} className={cn("mt-6 grid gap-4 animate-[fadeIn_.3s_ease-out]", bad && "[&_:invalid]:border-[#f87171]/80")}>
        {name === "Your class" && choose && (<>
          <Field label={choose.label}>
            <select required autoFocus value={f.programme} onChange={set("programme")} className={inp}><option value="">Select</option>{choose.options.map((p) => <option key={p}>{p}</option>)}</select>
          </Field>
          <Field label="Preferred studio">
            <select required value={f.location} onChange={set("location")} className={inp}><option value="">Select</option>{locations.map((l) => <option key={l.key}>{l.name}</option>)}<option>No preference</option></select>
          </Field>
        </>)}
        {name === "Your details" && (<>
          <Field label="Parent's name"><input required value={f.parentName} onChange={set("parentName")} autoComplete="name" className={inp} /></Field>
          <Field label="Phone / WhatsApp"><input required type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" inputMode="tel" placeholder="8123 4567" pattern="\+?[\d\s\-]{8,15}" title="A phone number, 8 digits or more" className={inp} /></Field>
          <Field label="Email"><input required type="email" value={f.email} onChange={set("email")} autoComplete="email" className={inp} /></Field>
        </>)}
        {name === "Your child" && (<>
          <Field label={childLabel}><input required value={f.childName} onChange={set("childName")} className={inp} /></Field>
          <Field label="Age">
            <select required value={f.childAge} onChange={set("childAge")} className={inp}><option value="">Select</option>{AGES.map((a) => <option key={a}>{a}</option>)}</select>
          </Field>
        </>)}
      </div>

      {/* hidden from people; bots fill it. Its name is meaningless on purpose, so a browser's autofill leaves it alone */}
      <input type="text" name="mdd_hp_7" value={f.website} onChange={set("website")} tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" data-form-type="other" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {error && <p className="mt-4 text-[13px] text-[#f87171]" role="alert">{error}</p>}
      {error && wa && <a href={wa} target="_blank" rel="noopener" className="btn btn-outline mt-3 w-full"><WhatsAppIcon size={16} /> Send it on WhatsApp instead</a>}

      <div className="mt-6 flex gap-2">
        {step > 0 && <button type="button" onClick={() => setStep(step - 1)} aria-label="Back" className="flex h-[46px] w-[46px] shrink-0 items-center justify-center border border-white/20 text-white/80 transition-colors hover:border-white/60 hover:text-white"><ArrowLeft size={17} /></button>}
        <button type="submit" disabled={sending} className="btn btn-primary flex-1 disabled:opacity-60">
          {(() => { const t = sending ? "Sending…" : last ? submitLabel : "Next"; return <span className="btn-label" data-text={t}><span>{t}</span></span>; })()}
        </button>
      </div>
      {last && <p className="mt-4 text-[12.5px] leading-relaxed text-white/50">By sending this, you agree to MADDspace contacting you about this booking.{note ? ` ${note}` : ""}</p>}
    </form>
  );
}
const inp = "h-12 w-full border border-white/15 bg-white/[0.04] px-3 text-[15px] text-white placeholder:text-white/35 outline-none focus:border-white/60 [&>option]:text-black";
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block text-[12.5px] font-medium text-white/65">{label}<div className="mt-1.5">{children}</div></label>;
}
