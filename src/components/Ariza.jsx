import { useRef, useState } from "react";
import { MOLLAR, SITE, narx } from "../data.js";
import { jamiMatn } from "./Narxlar.jsx";
import { Check } from "./icons.jsx";

const Q = ["Nima kerak?", "Ismingiz nima?", "Qaysi raqamga qo‘ng‘iroq qilamiz?"];

export default function Ariza({ list, jami, sel, pick, phone, setPhone, izoh, setIzoh }) {
  const [n, setN] = useState(0);
  const [name, setName] = useState("");
  const [xato, setXato] = useState("");
  const form = useRef(null);
  const msg = [`Assalomu alaykum! Ismim ${name.trim()}.`, `Telefon: ${phone.trim()}`, "", ...(list.length ? ["Kerakli xizmatlar:", ...list.map((c) => `- ${c.nom}: ${c.t}, ${narx(c)}${c.p ? " so‘m" : ""}`), `Jami, taxminan: ${jamiMatn(jami)}`] : ["Nima kerakligini maslahatlashmoqchiman."]), ...(izoh.trim() ? ["", `Izoh: ${izoh.trim()}`] : [])].join("\n");
  const go = (k) => { setXato(""); setN(k); setTimeout(() => form.current?.querySelector("input[type=text],input[type=tel]")?.focus({ preventScroll: true }), 60); };
  const next = (e) => {
    e.preventDefault();
    if (n === 0) return go(1);
    if (n === 1) return name.trim().length > 1 ? go(2) : setXato("Ismingizni yozing.");
    if (phone.replace(/\D/g, "").length < 9) return setXato("Raqamni to‘liq yozing.");
    setXato("");
    Object.assign(document.createElement("a"), { href: `${SITE.telegram}?text=${encodeURIComponent(msg)}`, target: "_blank", rel: "noopener" }).click();
    setN(3);
  };
  const input = "w-full border-b-2 border-black/15 bg-transparent py-3 text-[1.75rem] font-[600] tracking-[-0.035em] outline-none transition-colors placeholder:text-black/35 focus:border-olov lg:text-[2.4rem]";
  return (
    <section id="ariza" className="bg-och py-24 lg:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <h2 className="katta">Bepul hisoblab beramiz</h2>
          <p className="mt-6 max-w-sm text-xl leading-snug text-kul">Uchta savol. Keyin biz bog‘lanib, aniq narx va muddatni aytamiz.</p>
          <a href={SITE.tel} className="mt-8 inline-block text-2xl font-[640] tracking-[-0.04em] text-toq tabular-nums hover:underline">{SITE.phone}</a>
        </div>
        <form ref={form} noValidate onSubmit={next} className="flex min-h-120 flex-col rounded-[2rem] bg-white p-6 shadow-[0_30px_80px_-40px_#0003] sm:p-10 lg:rounded-[2.5rem] lg:p-12">
          <div className="flex gap-2" aria-hidden="true">{Q.map((_, i) => <i key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-[#e8e8ec]"><i className={`block h-full origin-left rounded-full bg-olov transition-transform duration-500 ${n > i ? "" : "scale-x-0"}`} /></i>)}</div>
          {n < 3 ? (
            <div key={n} className="kel flex grow flex-col pt-9">
              <h3 id="savol" className="text-[1.9rem] lg:text-[2.4rem]">{Q[n]}</h3>
              <div className="grow pt-7">
                {n === 0 && <><div className="flex flex-wrap gap-2.5">{MOLLAR.map((m) => <button key={m.id} type="button" aria-pressed={m.id in sel} onClick={() => pick(m.id, m.id in sel ? undefined : 0)} className="flex min-h-12 items-center gap-2 rounded-full px-5 text-[1.05rem] font-medium shadow-[inset_0_0_0_1px_#d2d2d7] transition-colors hover:shadow-[inset_0_0_0_1px_#86868b] aria-pressed:bg-black aria-pressed:text-white">{m.id in sel && <Check className="size-4" />}{m.t}</button>)}</div>
                  <label className="mt-8 block text-kul">Izoh, xohlasangiz<textarea rows={2} value={izoh} onChange={(e) => setIzoh(e.target.value)} placeholder="Masalan: kafem bor, bron kerak" className="mt-1.5 block w-full resize-none rounded-2xl bg-och px-4 py-3 text-[1.05rem] text-black outline-none placeholder:text-black/50 focus:shadow-[inset_0_0_0_2px_#ff5a0a]" /></label></>}
                {n === 1 && <input type="text" name="name" autoComplete="given-name" aria-labelledby="savol" aria-invalid={!!xato} placeholder="Ismingiz" value={name} onChange={(e) => setName(e.target.value)} className={input} />}
                {n === 2 && <input type="tel" name="phone" autoComplete="tel" aria-labelledby="savol" aria-invalid={!!xato} placeholder="+998" value={phone} onChange={(e) => setPhone(e.target.value)} className={`${input} tabular-nums`} />}
                <p role="alert" className="mt-3 font-medium text-[#c62300]">{xato}</p>
              </div>
              <div className="mt-6 flex items-center justify-between gap-4">
                {n > 0 ? <button type="button" onClick={() => go(n - 1)} className="min-h-12 font-medium text-kul hover:text-black">Orqaga</button> : <span className="text-kul">{list.length ? `${list.length} ta tanlandi` : "Bilmasangiz, o‘tkazib yuboring"}</span>}
                <button className="tugma olovli">{n === 2 ? "Telegramda yuborish" : "Davom etish"}</button>
              </div>
            </div>
          ) : (
            <div className="kel flex grow flex-col justify-center" role="status">
              <span className="grid size-16 place-items-center rounded-full bg-olov text-white"><Check className="size-8" /></span>
              <h3 className="mt-6 text-[1.9rem] lg:text-[2.4rem]">Telegram ochildi</h3>
              <p className="mt-3 max-w-sm text-lg leading-snug text-kul">Matn tayyor turibdi, yuborish tugmasini bosing. Ochilmagan bo‘lsa, qo‘ng‘iroq qiling.</p>
              <button type="button" onClick={() => go(2)} className="mt-6 self-start font-medium text-toq hover:underline">Qaytadan ochish</button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
