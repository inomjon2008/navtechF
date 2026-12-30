import { useEffect, useRef, useState } from "react";
import { SOHA } from "../data.js";

export default function Avtomat() {
  const [k, setK] = useState(0);
  const [on, setOn] = useState(false);
  const ref = useRef(null), seg = useRef(null), mark = useRef(null);
  useEffect(() => {
    let t;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); t = setTimeout(() => setOn(true), 1500); } }, { threshold: .6 });
    io.observe(ref.current);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);
  useEffect(() => {
    const f = () => { const b = seg.current.children[k + 1]; Object.assign(mark.current.style, { width: `${b.offsetWidth}px`, height: `${b.offsetHeight}px`, transform: `translate(${b.offsetLeft}px, ${b.offsetTop}px)` }); };
    f();
    document.fonts?.ready.then(f);
    addEventListener("resize", f);
    return () => removeEventListener("resize", f);
  }, [k]);
  return (
    <section id="soha" className="bg-och py-24 lg:py-36">
      <div className="wrap">
        <div className="flex flex-col items-center text-center">
          <h2 className="katta">Avtomatni yoqing</h2>
          <div ref={seg} className="relative mt-9 grid grid-cols-2 rounded-3xl bg-black/6 p-1 sm:flex sm:rounded-full">
            <i ref={mark} aria-hidden="true" className="absolute top-0 left-0 rounded-full bg-white shadow-[0_2px_10px_#0002] transition-[transform,width] duration-400 ease-[cubic-bezier(.3,.9,.3,1)]" />
            {SOHA.map((s, i) => <button key={s.t} type="button" aria-pressed={k === i} onClick={() => setK(i)} className="relative min-h-11 rounded-full px-5 font-semibold tracking-[-0.02em]">{s.t}</button>)}
          </div>
        </div>
        <div ref={ref} className="mt-12 rounded-[2rem] bg-white px-6 py-10 sm:px-12 lg:mt-16 lg:rounded-[2.75rem] lg:px-20 lg:py-16">
          <div className="flex items-center justify-between gap-6">
            <p className="text-2xl font-[650] tracking-[-0.04em] lg:text-4xl">{on ? "Avtomat" : "Qo‘lda"}</p>
            <button type="button" role="switch" aria-checked={on} aria-label="Avtomat" onClick={() => setOn(!on)} className={`relative h-12 w-20 shrink-0 rounded-full transition-colors duration-400 lg:h-16 lg:w-28 ${on ? "bg-olov" : "bg-[#d5d5da]"}`}><i className={`absolute top-1 left-1 size-10 rounded-full bg-white shadow-[0_3px_10px_#0003] transition-transform duration-400 ease-[cubic-bezier(.3,.9,.3,1)] lg:size-14 ${on ? "translate-x-8 lg:translate-x-12" : ""}`} /></button>
          </div>
          <ul className="mt-8 lg:mt-12">
            {SOHA[k].r.map((r, i) => (
              <li key={`${k}${i}`} className="grid border-t border-black/10 py-6 text-[1.4rem] leading-tight font-semibold tracking-[-0.035em] lg:py-9 lg:text-[2.3rem]">
                {[0, 1].map((j) => <span key={j} aria-hidden={j !== +on} style={{ transitionDelay: `${i * 90}ms` }} className={`col-start-1 row-start-1 transition-[opacity,transform,filter] duration-500 ${j === +on ? "" : `opacity-0 blur-[6px] ${j ? "translate-y-4" : "-translate-y-4"}`} ${j ? "" : "text-black/50"}`}>{r[j]}</span>)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
