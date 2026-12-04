"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/Social";
import { nav, BOOK_TRIAL_URL, contact } from "@/content/site";
import { cn, toSentence } from "@/lib/utils";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [menu, setMenu] = useState<string | null>(null); // which desktop menu is open, by its label
  const [at, setAt] = useState(0); // left edge of the link being pointed at, so a small menu opens under it
  const head = useRef<HTMLElement>(null);
  const path = usePathname();
  useEffect(() => { const f = () => setSolid(window.scrollY > 24); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => { setOpen(false); setMenu(null); }, [path]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const item = nav.find((n) => n.label === menu && n.children);
  const filled = solid || open || !!item;

  return (
    <>
    {/* the page dims a little behind an open menu */}
    <div aria-hidden className={cn("pointer-events-none fixed inset-0 z-40 hidden bg-black/55 transition-opacity duration-300 lg:block", item ? "opacity-100" : "opacity-0")} />
    {/* At the top of a page the menu is see-through with the contact line above it. Once the page is scrolled
        the contact line folds away and the menu becomes one slim bar of dark glass, so it takes less room.
        Pointing at a link with pages under it opens a panel that hangs off the bar and shows only that link's pages.
        Each panel is only as big as its list and opens under its own link, nudged left if it would run off the screen. */}
    <header ref={head} onMouseLeave={() => setMenu(null)} onKeyDown={(e) => { if (e.key === "Escape") setMenu(null); }}
      onBlur={(e) => { if (!head.current?.contains(e.relatedTarget as Node)) setMenu(null); }}
      className={cn("fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 animate-[navIn_.7s_cubic-bezier(.22,1,.36,1)_both]", item ? "border-white/[0.07] bg-ink duration-200" : filled ? "border-white/[0.07] bg-ink/80 backdrop-blur-xl" : "border-transparent bg-gradient-to-b from-black/70 to-transparent")}>
      <div className={cn("hidden lg:grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)]", solid ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100")} inert={solid}>
        <div className="min-h-0 overflow-hidden">
          <div className="container-x flex h-9 items-center justify-between text-[11px] tracking-widest text-white/60">
            <a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a>
            <div className="flex items-center gap-5">
              <a href={`https://wa.me/${contact.whatsappIntl}`} className="flex items-center gap-1.5 hover:text-white"><WhatsAppIcon size={13} /> {contact.whatsapp}</a>
              <a href={`tel:${contact.phoneIntl}`} className="flex items-center gap-1.5 hover:text-white"><Phone size={12} /> {contact.phone}</a>
            </div>
          </div>
        </div>
      </div>
      <div className={cn("container-x flex h-16 items-center justify-between gap-4 transition-[height] duration-500 ease-[cubic-bezier(.22,1,.36,1)]", solid ? "lg:h-[60px]" : "lg:h-[72px]")}>
        <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="MADDspace home">
          <Image src="/images/brand/maddspace-logo.png" alt="MADDspace — Music, Art, Drama, Dance Space" width={738} height={738} className={cn("h-10 w-auto transition-[height] duration-500 ease-[cubic-bezier(.22,1,.36,1)]", solid ? "lg:h-10" : "lg:h-12")} priority />
        </Link>
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {nav.map((n) => (
            <Link key={n.label} href={n.href} onMouseEnter={(e) => { setAt(e.currentTarget.getBoundingClientRect().left); setMenu(n.children ? n.label : null); }} onFocus={(e) => { setAt(e.currentTarget.getBoundingClientRect().left); setMenu(n.children ? n.label : null); }} onClick={() => setMenu(null)}
              aria-expanded={n.children ? menu === n.label : undefined}
              className={cn("flex items-center gap-1 px-2 xl:px-3 py-2 text-[13.5px] font-medium tracking-[0.005em] whitespace-nowrap hover:text-cyan transition-colors", path === n.href || menu === n.label ? "text-cyan" : "text-white/85")}>
              {toSentence(n.label)}{n.children && <ChevronDown size={13} className={cn("opacity-70 transition-transform duration-300", menu === n.label && "rotate-180")} />}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={BOOK_TRIAL_URL} className={cn("btn !py-2.5 !px-4 text-[11px] whitespace-nowrap", solid ? "btn-primary" : "btn-outline")}><span className="btn-label" data-text="Book a trial"><span>Book a trial</span></span></Link>
          <button className="lg:hidden p-2 text-white" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden absolute inset-x-0 top-full h-[calc(100dvh-4rem)] bg-ink overflow-y-auto border-t border-line">
          <div className="container-x py-4">
            {nav.map((item) => (
              <div key={item.label} className="border-b border-line">
                <div className="flex items-center">
                  <Link href={item.href} className="flex-1 py-4 font-medium text-white">{toSentence(item.label)}</Link>
                  {item.children && (
                    <button className="p-3 text-cyan" onClick={() => setMobileGroup(mobileGroup === item.label ? null : item.label)} aria-label={`Expand ${item.label}`}>
                      <ChevronDown className={cn("transition-transform", mobileGroup === item.label && "rotate-180")} />
                    </button>
                  )}
                </div>
                {item.children && mobileGroup === item.label && (
                  <div className="pb-3 pl-3">
                    {groupify(item.children).map(([g, items]) => (
                      <div key={g}>
                        {g && <div className="pt-2 pb-1 text-[10px] tracking-[0.25em] text-cyan/80">{g}</div>}
                        {items.map((c) => <Link key={c.href + c.label} href={c.href} className="block py-2 text-sm text-white/80">{toSentence(c.label)}</Link>)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-6 flex flex-col gap-3">
              <Link href={BOOK_TRIAL_URL} onClick={() => setOpen(false)} className="btn btn-primary"><span className="btn-label" data-text="Book a trial class"><span>Book a trial class</span></span></Link>
              <a href={`https://wa.me/${contact.whatsappIntl}`} className="btn btn-outline"><WhatsAppIcon size={16} /> WHATSAPP {contact.whatsapp}</a>
            </div>
          </div>
        </div>
      )}
      <AnimatePresence>
        {item && (
          <motion.div key="mega" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-4 top-full hidden lg:flex">
            {/* the spacer puts the box under its link and gives way when the box needs the room */}
            <div aria-hidden className="min-w-0 transition-[flex-basis] duration-300 ease-[cubic-bezier(.22,1,.36,1)]" style={{ flex: `0 1 ${Math.max(0, Math.round(at) - 42)}px` }} />
            <div className="pointer-events-auto max-h-[calc(100svh-110px)] shrink-0 overflow-y-auto border border-t-0 border-white/[0.07] bg-ink p-2 pt-0 shadow-[0_40px_80px_rgba(0,0,0,.55)]">
              <Mega active={item.label} close={() => setMenu(null)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
    </>
  );
}

const HEAD = "text-[11px] font-medium uppercase tracking-[0.16em] text-white/45";
const kidsOf = (label: string) => nav.find((n) => n.label === label)?.children ?? [];

// What hangs under a link on the bar: the names of its pages in large type, and nothing else. Programmes has
// two lists (by age, by type) side by side; the others have one.
function Mega({ active, close }: { active: string; close: () => void }) {
  const kids = kidsOf(active);
  const groups = groupify(kids);
  const two = groups.length > 1;
  const list = (head: string, items: typeof kids, opts: { more?: ReactNode; cols?: boolean; tile?: boolean } = {}) => (
    <div className={cn("p-6 xl:px-7", opts.tile && "bg-ink-3")}>
      <div className="flex items-baseline justify-between gap-6">
        <div className={HEAD}>{toSentence(head)}</div>
        {opts.more}
      </div>
      <ul className={cn("mt-3", opts.cols && "grid grid-flow-col grid-cols-2 grid-rows-4 gap-x-10")}>
        {items.map((c, i) => (
          <li key={c.href + c.label} className={cn("border-b border-white/10", opts.cols ? i % 4 === 3 && "border-b-0" : "last:border-b-0")}>
            <Link href={c.href} onClick={close}
              className="group/l flex items-center gap-6 whitespace-nowrap py-[13px] font-display text-[20px] font-medium leading-none tracking-[-0.03em] text-white/70 transition-colors hover:text-white focus-visible:text-white">
              {toSentence(c.label)}
              <ArrowRight size={15} className="ml-auto shrink-0 -translate-x-2 opacity-0 transition duration-300 group-hover/l:translate-x-0 group-hover/l:opacity-100 group-focus-visible/l:translate-x-0 group-focus-visible/l:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div key={active} className={cn("grid gap-2 animate-[fadeIn_.25s_ease-out]", two && "grid-cols-[auto_auto]")}>
      {two ? (<>
        {list(groups[0][0], groups[0][1], { tile: true, more: <Link href="/classes" onClick={close} className="whitespace-nowrap text-[12px] font-medium text-white/60 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white/70">All programmes</Link> })}
        {list(groups[1][0], groups[1][1], { cols: true, tile: true })}
      </>) : list(active, kids, { tile: true })}
    </div>
  );
}

function groupify(items: { group?: string; label: string; href: string }[]) {
  const m = new Map<string, typeof items>();
  for (const i of items) { const k = i.group ?? ""; if (!m.has(k)) m.set(k, []); m.get(k)!.push(i); }
  return [...m.entries()];
}
