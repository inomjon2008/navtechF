import { useEffect, useState } from "react";
import { SITE } from "../data.js";
import { Tel } from "./icons.jsx";

const LINKS = [["#hikoya", "Nima qilamiz"], ["#kun", "Qanday ishlaydi"], ["#narxlar", "Narxlar"], ["#hamkorlar", "Hamkorlar"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", on);
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => removeEventListener("keydown", on);
  }, [open]);
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-300 ${open ? "bg-white" : "bg-white/85 backdrop-blur-xl backdrop-saturate-150"}`}>
        <div className="wrap flex h-full items-center justify-between gap-6">
          <a href="#top" onClick={() => setOpen(false)} className="flex items-center gap-2.5 text-[1.4rem] font-[680] tracking-[-0.05em]"><img src="/img/logo.webp" alt="" className="h-7 w-auto" />navtech</a>
          <nav aria-label="Menyu" className="hidden gap-8 text-[.95rem] font-medium text-black/75 lg:flex">{LINKS.map(([h, t]) => <a key={h} href={h} className="transition-colors hover:text-black">{t}</a>)}</nav>
          <div className="flex items-center gap-4">
            <a href={SITE.tel} className="hidden items-center gap-2.5 font-semibold whitespace-nowrap tabular-nums md:flex"><span className="grid size-9 place-items-center rounded-full bg-[#ffeee4] text-toq"><Tel className="size-4" /></span>{SITE.phone}</a>
            <a href="#ariza" onClick={() => setOpen(false)} className="tugma olovli min-h-10 px-5 text-[.95rem] max-[24rem]:hidden">Bepul hisoblash</a>
            <button type="button" aria-expanded={open} aria-controls="menyu" aria-label={open ? "Menyuni yopish" : "Menyuni ochish"} onClick={() => setOpen(!open)} className="-mr-2 grid size-11 place-items-center lg:hidden">
              <span className="relative block h-2.5 w-5"><i className={`absolute left-0 h-0.5 w-5 rounded bg-black transition-all duration-300 ${open ? "top-1 rotate-45" : "top-0"}`} /><i className={`absolute left-0 h-0.5 w-5 rounded bg-black transition-all duration-300 ${open ? "top-1 -rotate-45" : "top-2"}`} /></span>
            </button>
          </div>
        </div>
      </header>
      <div id="menyu" inert={!open} className={`fixed inset-0 z-40 bg-white pt-24 transition-[opacity,transform] duration-300 lg:hidden ${open ? "" : "pointer-events-none -translate-y-3 opacity-0"}`}>
        <nav aria-label="Telefon menyusi" className="wrap grid gap-1 text-[2rem] font-[650] tracking-[-0.045em]">
          {[...LINKS, ["#ariza", "Ariza qoldirish"]].map(([h, t]) => <a key={h} href={h} onClick={() => { document.documentElement.style.overflow = ""; setOpen(false); }} className="py-2.5">{t}</a>)}
          <a href={SITE.tel} className="mt-6 text-2xl text-toq">{SITE.phone}</a><a href={SITE.telegram} className="text-2xl text-toq">Telegram</a>
        </nav>
      </div>
    </>
  );
}
