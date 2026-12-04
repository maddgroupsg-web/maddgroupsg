"use client";
import { useCallback, useMemo, useState, useRef } from "react";
import BookTrialModal from "@/components/BookTrialModal";
import { Calendar, Clock, MapPin, Users, Mic, Star, Music } from "lucide-react";
import { schedule, scheduleMeta, ageBands, type ClassSlot } from "@/content/schedule";
import { locations } from "@/content/site";
import { cn, shake } from "@/lib/utils";

// Three ways in: Singing, Dancing, Performing. Each covers one or more of the schedule's own class tags.
const interests = [
  { key: "singing", label: "SINGING", icon: Mic, covers: ["singing", "showchoir"] },
  { key: "dancing", label: "DANCING", icon: Music, covers: ["kpop", "hiphop"] },
  { key: "performing", label: "PERFORMING", icon: Star, covers: ["crew"] },
] as const;

export default function ClassFinder() {
  const [age, setAge] = useState<number | null>(null);
  const [interest, setInterest] = useState<string | null>(null);
  const [loc, setLoc] = useState<"central" | "west" | null>(null);
  const [day, setDay] = useState<"Saturday" | "Sunday" | null>(null);
  const [view, setView] = useState<"recommended" | "all">("recommended");
  // Nothing is listed until the parent has picked an age, an interest and a studio and pressed the button
  // (or chosen to see all classes), so the page starts clean.
  const [shown, setShown] = useState(false);
  const [tried, setTried] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const ready = age !== null && interest !== null && loc !== null;
  const listing = view === "all" || (shown && ready);
  const [booking, setBooking] = useState<ClassSlot | null>(null);
  const closeBooking = useCallback(() => setBooking(null), []);

  const results = useMemo(() => {
    const band = age !== null ? ageBands[age] : null;
    return schedule.filter((s) => {
      if (view === "all") return true;
      if (band && !(s.minAge < band.max && s.maxAge > band.min)) return false;
      if (interest && !(interests.find((x) => x.key === interest)!.covers as readonly string[]).includes(s.interest)) return false;
      if (loc && s.location !== loc) return false;
      if (day && s.day !== day) return false;
      return true;
    }).sort((a, b) => (a.status === b.status ? 0 : a.status === "open" ? -1 : 1));
  }, [age, interest, loc, day, view]);

  const reset = () => { setAge(null); setInterest(null); setLoc(null); setDay(null); setShown(false); setTried(false); setView("recommended"); };
  const toResults = () => setTimeout(() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  const show = () => { setView("recommended"); if (!ready) { setTried(true); requestAnimationFrame(() => panel.current?.querySelectorAll("[data-missing]").forEach((el) => shake(el))); return; } setShown(true); toResults(); };
  const showAll = () => { setView("all"); toResults(); };

  return (
    <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
      <aside ref={panel} className="glass rounded-xl p-5 sm:p-6 h-fit lg:sticky lg:top-24">
        <div className="text-sm font-semibold tracking-wider">1. TELL US ABOUT YOUR CHILD</div>
        <Label missing={tried && age === null}>CHILD&apos;S AGE</Label>
        <div data-missing={tried && age === null ? "" : undefined} className={cn("grid grid-cols-3 gap-2", tried && age === null && MISSING)}>{ageBands.map((b, i) => <Chip key={b.label} on={age === i} onClick={() => setAge(age === i ? null : i)}>{b.label}</Chip>)}</div>
        <Label missing={tried && interest === null}>WHAT ARE THEY INTERESTED IN?</Label>
        <div data-missing={tried && interest === null ? "" : undefined} className={cn("grid grid-cols-3 gap-2", tried && interest === null && MISSING)}>{interests.map((it) => <Chip key={it.key} on={interest === it.key} onClick={() => setInterest(interest === it.key ? null : it.key)} tall><it.icon size={18} className="mb-1" />{it.label}</Chip>)}</div>
        <Label missing={tried && loc === null}>PREFERRED LOCATION</Label>
        <div data-missing={tried && loc === null ? "" : undefined} className={cn("grid grid-cols-2 gap-2", tried && loc === null && MISSING)}>{locations.map((l) => <Chip key={l.key} on={loc === l.key} onClick={() => setLoc(loc === l.key ? null : (l.key as "central" | "west"))}>{l.short.toUpperCase()}</Chip>)}</div>
        <Label>PREFERRED DAY</Label>
        <div className="grid grid-cols-3 gap-2"><Chip on={day === null} onClick={() => setDay(null)}>ANY DAY</Chip><Chip on={day === "Saturday"} onClick={() => setDay("Saturday")}>SAT</Chip><Chip on={day === "Sunday"} onClick={() => setDay("Sunday")}>SUN</Chip></div>
        <button onClick={show} className="btn btn-primary w-full mt-6">SHOW MATCHING CLASSES</button>
        {tried && !ready && <p data-missing="" className="mt-3 text-center text-[12.5px] text-[#f87171]" role="alert">Please pick an age, an interest and a location.</p>}
        <button onClick={reset} className="mt-3 w-full text-center text-xs tracking-[0.2em] text-cyan">RESET SELECTION</button>
      </aside>

      <div id="results" className="scroll-mt-24">
        {!listing ? (
          // before any choice: one quiet panel instead of a long list
          <div className="glass rounded-xl flex min-h-[320px] flex-col items-center justify-center p-8 text-center lg:min-h-[520px]">
            <Calendar size={28} className="text-cyan" />
            <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em]">Find the right class</h2>
            <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-mute">Pick your child&apos;s age, what they&apos;re interested in and a location, then press Show matching classes.</p>
            <button onClick={showAll} className="mt-6 text-[13px] font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">Or see all classes this term</button>
          </div>
        ) : (<>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-white/80"><span className="font-semibold text-white">{results.length}</span> {view === "all" ? "classes this term" : `matching classes${age !== null ? ` for ages ${ageBands[age].label}` : ""}`}</div>
          <div className="flex rounded-md border border-line overflow-hidden text-xs tracking-[0.15em]">
            <button onClick={show} className={cn("px-4 py-2", view === "recommended" ? "bg-cyan text-ink font-semibold" : "text-white/70")}>RECOMMENDED</button>
            <button onClick={showAll} className={cn("px-4 py-2", view === "all" ? "bg-cyan text-ink font-semibold" : "text-white/70")}>ALL CLASSES</button>
          </div>
        </div>
        <p className="mt-2 text-[11px] text-white/50">{scheduleMeta.title} · {scheduleMeta.trial} · {scheduleMeta.updated}</p>
        <div className="mt-4 space-y-3">
          {results.length === 0 && <div className="glass rounded-xl p-8 text-center text-mute">No class matches every filter yet. Try removing a filter, or <a className="text-cyan" href="/contact">chat with our team</a> — more classes after 16 Aug are coming soon.</div>}
          {results.map((s, i) => <Row key={i} s={s} best={i === 0 && view === "recommended"} onBook={() => setBooking(s)} />)}
        </div>
        </>)}
        <BookTrialModal slot={booking} onClose={closeBooking} />
        <p className="mt-6 text-center text-sm text-white/70">Not sure which class to choose? <a href="/contact" className="text-cyan font-semibold">CHAT WITH OUR TEAM →</a></p>
      </div>
    </div>
  );
}

export function Row({ s, best, onBook }: { s: ClassSlot; best: boolean; onBook: () => void }) {
  const locName = locations.find((l) => l.key === s.location)!;
  return (
    <article className={cn("glass rounded-xl p-4 sm:p-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center", best && "")}>
      <div>
        <div className="flex flex-wrap items-center gap-2">
          {best && <span className="rounded bg-cyan px-2 py-0.5 text-[10px] font-bold tracking-widest text-ink">BEST MATCH</span>}
          {s.audition && <span className="rounded border border-gold/60 px-2 py-0.5 text-[10px] tracking-widest text-gold">AUDITION-BASED</span>}
          {s.level && <span className="rounded border border-line px-2 py-0.5 text-[10px] tracking-widest text-white/70">{s.level.toUpperCase()}</span>}
          {s.note && <span className="rounded border border-line px-2 py-0.5 text-[10px] tracking-widest text-white/70">{s.note.toUpperCase()}</span>}
        </div>
        <h3 className="display text-2xl sm:text-3xl mt-2">{s.programme}</h3>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/80">
          <li className="flex items-center gap-1.5"><Calendar size={14} className="text-cyan" />{s.day}</li>
          <li className="flex items-center gap-1.5"><Clock size={14} className="text-cyan" />{s.time}{s.duration && <span className="text-white/50">· {s.duration}</span>}</li>
          <li className="flex items-center gap-1.5"><MapPin size={14} className="text-cyan" />{locName.short}</li>
          <li className="flex items-center gap-1.5"><Users size={14} className="text-cyan" />{s.ages}</li>
        </ul>
      </div>
      <div className="flex sm:flex-col gap-2 sm:w-44">
        {s.status === "open" ? (
          <button type="button" onClick={onBook} className="btn btn-primary !py-2.5 flex-1">{s.audition ? "Enquire / audition" : "Book a trial"}</button>
        ) : (
          <button type="button" onClick={onBook} className="btn btn-outline !py-2.5 flex-1">Join waitlist</button>
        )}
        <span className={cn("text-center text-[10px] tracking-[0.2em]", s.status === "open" ? "text-[#4ade80]" : "text-white/50")}>{s.status === "open" ? "● TRIAL SPOTS" : "WAITLIST"}</span>
      </div>
    </article>
  );
}

// a row of choices that still needs one picked: it shakes, and its boxes get a red edge
const MISSING = "[&>button]:border-[#f87171]/70";
function Label({ children, missing }: { children: React.ReactNode; missing?: boolean }) { return <div className={cn("mt-5 mb-2 text-[11px] tracking-[0.2em]", missing ? "text-[#f87171]" : "text-white/70")}>{children}</div>; }
function Chip({ on, onClick, children, tall }: { on: boolean; onClick: () => void; children: React.ReactNode; tall?: boolean }) {
  return <button type="button" onClick={onClick} className={cn("rounded-md border text-[11px] tracking-wider font-semibold transition-colors flex flex-col items-center justify-center", tall ? "py-3 px-1 text-[10px]" : "py-2.5 px-2", on ? "border-cyan bg-cyan text-ink" : "border-line bg-black/30 text-white/80 hover:border-cyan/60")}>{children}</button>;
}
