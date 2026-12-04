"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import BookTrialModal from "@/components/BookTrialModal";
import { Row } from "@/components/ClassFinder";
import { schedule, scheduleMeta, type ClassSlot } from "@/content/schedule";
import { locations } from "@/content/site";
import { SLOTS, cn } from "@/lib/utils";

const FIRST = 6; // rows shown before "Show all"

// This term's group classes for the ages a page covers, straight from the timetable. Each row opens the same
// short booking form as the schedule page with the class already filled in. A programme card higher up the page
// can narrow the list to its own classes.
export default function AgeClasses({ band }: { band: [number, number] }) {
  const [only, setOnly] = useState<string[] | null>(null); // class names handed over by a programme card
  const [loc, setLoc] = useState<"central" | "west" | null>(null);
  const [all, setAll] = useState(false);
  const [booking, setBooking] = useState<ClassSlot | null>(null);
  const close = useCallback(() => setBooking(null), []);
  useEffect(() => {
    const f = (e: Event) => { setOnly((e as CustomEvent<string[]>).detail); setLoc(null); setAll(true); };
    window.addEventListener(SLOTS, f);
    return () => window.removeEventListener(SLOTS, f);
  }, []);

  const mine = useMemo(() => schedule.filter((s) => s.minAge < band[1] && s.maxAge > band[0]), [band]);
  const rows = useMemo(() => mine
    .filter((s) => (!only || only.some((n) => s.programme.startsWith(n))) && (!loc || s.location === loc))
    .sort((a, b) => Number(a.status !== "open") - Number(b.status !== "open")), [mine, only, loc]);
  const shown = all ? rows : rows.slice(0, FIRST);
  const chip = (on: boolean) => cn("btn-sq border px-3.5 py-2 text-[13px] font-medium transition-colors", on ? "border-white bg-white text-ink" : "border-white/20 text-white/75 hover:border-white/50 hover:text-white");

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Studio">
          <button type="button" aria-pressed={loc === null} onClick={() => setLoc(null)} className={chip(loc === null)}>All studios</button>
          {locations.filter((l) => mine.some((s) => s.location === l.key)).map((l) => (
            <button key={l.key} type="button" aria-pressed={loc === l.key} onClick={() => setLoc(l.key as "central" | "west")} className={chip(loc === l.key)}>{l.short}</button>
          ))}
        </div>
        <div className="text-[13px] text-white/60">
          <span className="font-semibold text-white">{rows.length}</span> {rows.length === 1 ? "class" : "classes"}
          {only && <> · <button type="button" onClick={() => setOnly(null)} className="font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">Show all {mine.length}</button></>}
        </div>
      </div>
      <p className="mt-3 text-[12px] text-white/45">{scheduleMeta.title} · {scheduleMeta.updated}</p>

      <div className="mt-4 space-y-3">
        {rows.length === 0 && <div className="glass p-8 text-center text-[15px] text-mute">No class at this studio for now. <button type="button" onClick={() => { setLoc(null); setOnly(null); }} className="font-medium text-white underline decoration-white/40 underline-offset-4">Show all classes</button></div>}
        {shown.map((s) => <Row key={s.programme + s.day + s.time + s.location + (s.level ?? "") + s.ages} s={s} best={false} onBook={() => setBooking(s)} />)}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        {rows.length > FIRST ? <button type="button" onClick={() => setAll(!all)} className="btn btn-outline !py-2.5">{all ? "Show fewer" : `Show all ${rows.length} classes`}</button> : <span />}
        <Link href="/allclasses-schedule" className="text-[13.5px] font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">See the full schedule</Link>
      </div>
      <BookTrialModal slot={booking} onClose={close} />
    </div>
  );
}
