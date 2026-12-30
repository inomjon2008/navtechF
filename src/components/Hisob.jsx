import { useEffect, useRef, useState } from "react";

const DAYS = 26;
function Num({ v }) {
  const [n, setN] = useState(v), cur = useRef(v);
  useEffect(() => {
    let id;
    const go = () => { cur.current += (v - cur.current) * .2; if (Math.abs(v - cur.current) < .5) cur.current = v; setN(Math.round(cur.current)); if (cur.current !== v) id = requestAnimationFrame(go); };
    go();
    return () => cancelAnimationFrame(id);
  }, [v]);
  return n;
}
export default function Hisob({ setIzoh }) {
  const [a, setA] = useState(40), [m, setM] = useState(5);
  const h = Math.round((a * m * DAYS) / 60), d = Math.round(h / 8);
  return (
    <section id="hisob" className="bg-black py-24 text-white lg:py-40">
      <div className="wrap text-center">
        <h2 className="text-[clamp(1.9rem,3.8vw,3.4rem)]">Takror ish oyiga oladi</h2>
        <p className="mt-6 bg-linear-to-b from-[#ff9a4d] to-[#ff4a00] bg-clip-text text-[clamp(8rem,27vw,23rem)] leading-[.86] font-[680] tracking-[-0.08em] text-transparent tabular-nums" aria-hidden="true"><Num v={h} /></p>
        <p className="mt-6 text-2xl font-semibold tracking-[-0.035em] lg:text-3xl" aria-live="polite"><span className="sr-only">{h} </span>soat. Bu {d} ta to‘liq ish kuni.</p>
        <div className="mx-auto mt-14 grid max-w-4xl gap-10 text-left md:grid-cols-2 md:gap-16">
          {[["Kuniga savol va buyurtma", "ta", 5, 200, a, setA], ["Har biriga vaqt", "daqiqa", 1, 20, m, setM]].map(([t, u, min, max, v, set]) => (
            <label key={t} className="block text-lg"><span className="flex justify-between gap-4"><span className="text-white/70">{t}</span><b className="font-semibold tabular-nums">{v} {u}</b></span><input type="range" min={min} max={max} value={v} onChange={(e) => set(+e.target.value)} className="surgich mt-2 w-full" style={{ "--p": `${((v - min) / (max - min)) * 100}%` }} /></label>
          ))}
        </div>
        <a href="#ariza" onClick={() => setIzoh(`Kuniga ${a} ta savol va buyurtma keladi, har biriga ${m} daqiqa ketadi. Oyiga taxminan ${h} soat.`)} className="tugma mt-12 bg-white text-black hover:bg-olov">Shuni avtomatlashtiraylik</a>
        <p className="mt-6 text-white/60">Oyiga {DAYS} ish kuni, kuniga 8 soatdan hisobladik.</p>
      </div>
    </section>
  );
}
