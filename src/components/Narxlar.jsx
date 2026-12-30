import { MOLLAR, narx, son } from "../data.js";
import { Check } from "./icons.jsx";

export const jamiMatn = (j) => [j.som > 0 && `${son(j.som)} so‘m`, j.usd > 0 && `$${j.usd}`].filter(Boolean).join(" + ") || "0 so‘m";

export default function Narxlar({ sel, pick, list, jami }) {
  return (
    <section id="narxlar" className="py-24 lg:py-36">
      <div className="wrap">
        <h2 className="katta">Narxlar</h2>
        <p className="mt-5 max-w-xl text-xl leading-snug text-kul lg:text-2xl">Keraklisini tanlang, jami o‘zi hisoblanadi. Aniq narxni ish hajmini ko‘rib aytamiz.</p>
        <div className="mt-14 grid items-start gap-x-16 gap-y-12 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_21rem]">
          <div className="grid gap-14 lg:gap-18">
            {MOLLAR.map((m) => (
              <fieldset key={m.id}>
                <legend className="text-[1.75rem] font-[640] tracking-[-0.04em] lg:text-[2.1rem]">{m.t}</legend>
                <p className="mt-1 max-w-lg text-lg text-kul">{m.d}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {m.v.map((v, i) => (
                    <label key={v.t} className="group relative flex min-h-19 flex-row items-center justify-between gap-3 rounded-2xl px-5 py-4 shadow-[inset_0_0_0_1px_#d2d2d7] transition-shadow hover:shadow-[inset_0_0_0_1px_#86868b] has-checked:shadow-[inset_0_0_0_2px_#e04a00] has-focus-visible:outline-3 has-focus-visible:outline-[#ff5a0a80] sm:min-h-36 sm:flex-col sm:items-start">
                      <input type="checkbox" checked={sel[m.id] === i} onChange={() => pick(m.id, i)} className="sr-only" />
                      <span className="pr-1 text-lg leading-tight font-semibold tracking-[-0.025em] sm:pr-6">{v.t}</span>
                      <span className="text-right whitespace-nowrap tabular-nums sm:text-left">{narx(v)}{v.p ? <span className="text-kul"> so‘m</span> : ""}</span>
                      <Check className="absolute top-4 right-4 hidden size-5 text-toq sm:group-has-checked:block" />
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
          <aside className="sticky bottom-3 z-20 rounded-[1.75rem] bg-och/90 p-5 backdrop-blur-xl max-lg:shadow-[0_10px_40px_-10px_#0004] lg:top-24 lg:bottom-auto lg:p-7">
            <p className="hidden text-xl font-[640] tracking-[-0.03em] lg:block">Sizning tizimingiz</p>
            <ul className="hidden min-h-16 gap-3 py-5 lg:grid">
              {list.map((c) => <li key={c.id} className="kel flex items-start justify-between gap-3 leading-snug"><span><b className="font-semibold">{c.nom}</b><br /><span className="text-kul">{c.t}</span></span><span className="whitespace-nowrap tabular-nums">{narx(c)}</span></li>)}
              {!list.length && <li className="text-kul">Hali hech narsa tanlanmagan.</li>}
            </ul>
            <div className="flex items-center justify-between gap-4 lg:block lg:border-t lg:border-black/10 lg:pt-5">
              <div aria-live="polite"><p className="text-sm text-kul">Jami, taxminan{list.length > 0 && <span className="lg:hidden">, {list.length} ta</span>}</p><p className="text-xl font-[640] tracking-[-0.04em] tabular-nums lg:text-[1.75rem]">{jamiMatn(jami)}</p></div>
              <a href="#ariza" className="tugma olovli shrink-0 lg:mt-5 lg:w-full">Ariza qoldirish</a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
