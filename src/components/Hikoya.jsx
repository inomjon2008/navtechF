import { useEffect, useRef, useState } from "react";
import { BOLAK, HERO, MOLLAR, son } from "../data.js";

// Bosh sahifa va 3D logo hikoyasi: bitta uzun bo‘lim, ichida ekran joyida turadi
export default function Hikoya({ phone, setPhone }) {
  const box = useRef(null), canvas = useRef(null), zaxira = useRef(null), layers = useRef([]);
  const [ok, setOk] = useState(true);
  useEffect(() => {
    let scene, dead = false;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const on = () => {
      const r = box.current.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      scene?.joy([0, 5].map((s) => { const e = layers.current[s].firstChild; return layers.current[s].offsetTop + e.offsetTop + e.offsetHeight; }));
      scene?.set(p);
      if (zaxira.current) zaxira.current.style.opacity = Math.max(0, 1 - Math.min(p * 5, 5 - p * 5) * 3); // 3D ochilmasa, matn ustiga chiqmasin
      layers.current.forEach((el, s) => {
        const d = p * 5 - s, k = Math.max(0, 1 - Math.max(0, Math.abs(d) - (s === 5 && d > 0 ? 9 : .26)) / .2);
        el.style.opacity = k;
        el.style.transform = still ? "" : `translateY(${(1 - k) * (d > 0 ? -36 : 36)}px)`;
        el.inert = k < .5;
      });
    };
    import("../logo3d.js").then((m) => { if (dead) return; scene = m.start(canvas.current, { still }); on(); }).catch(() => setOk(false));
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    on();
    return () => { dead = true; scene?.stop(); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  const ref = (i) => (el) => { layers.current[i] = el; };
  const send = (e) => { e.preventDefault(); document.getElementById("ariza").scrollIntoView(); };

  return (
    <section ref={box} id="top" className="relative h-[560svh]">
      <span id="hikoya" className="absolute top-[112svh]" />
      <div className="sticky top-0 h-svh overflow-clip bg-[radial-gradient(60%_45%_at_50%_100%,#ffeadd,transparent)]">
        {ok ? <canvas ref={canvas} className="absolute inset-0 size-full" role="img" aria-label="navtech logosi 3D ko‘rinishda" /> : <img ref={zaxira} src="/logo.png" alt="" className="absolute bottom-[6%] left-1/2 h-[38%] -translate-x-1/2" />}

        <div ref={ref(0)} className="absolute inset-x-0 top-[max(6.5rem,13svh)] text-center">
          <div className="wrap">
            <h1 className="text-[min(9.3vw,5.9rem,12svh)]">{HERO.title.split(" ")[0]}<br />{HERO.title.split(" ")[1]}</h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-snug text-kul lg:text-xl">{HERO.text}</p>
            <form onSubmit={send} className="mx-auto mt-6 flex max-w-md items-center rounded-full bg-white p-1.5 pl-5 shadow-[0_0_0_1px_#0001,0_14px_40px_-12px_#0003]">
              <input type="tel" autoComplete="tel" aria-label="Telefon raqamingiz" placeholder="+998 __ ___ __ __" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full min-w-0 bg-transparent text-lg outline-none placeholder:text-black/45" />
              <button className="tugma olovli min-h-12 px-4 text-[.95rem] xs:px-6 xs:text-[1.06rem]">Bepul hisoblash</button>
            </form>
          </div>
        </div>

        {BOLAK.map((b, i) => (
          <div key={b.id} ref={ref(i + 1)} style={{ opacity: 0 }} className="absolute inset-x-0 top-[15svh] lg:top-1/2">
            <div className="wrap lg:-translate-y-1/2">
              <h2 className="text-[clamp(2.7rem,7.2vw,6.6rem)]">{b.t.split(" ").map((x) => <span key={x} className="block">{x}</span>)}</h2>
              <p className="mt-5 max-w-md text-xl leading-snug text-kul lg:text-2xl">{b.d}</p>
              <p className="mt-5 text-xl font-semibold tabular-nums lg:text-2xl">{son(MOLLAR.find((m) => m.id === b.id).v[0].p)} so‘mdan</p>
            </div>
          </div>
        ))}

        <div ref={ref(5)} style={{ opacity: 0 }} className="absolute inset-x-0 top-[max(6rem,13svh)] text-center">
          <div className="wrap"><h2 className="katta">Hammasi bitta tizim</h2><p className="mx-auto mt-4 max-w-lg text-lg leading-snug text-kul lg:text-xl">Bittasidan boshlasangiz ham bo‘ladi. Qolgani keyin ulanadi.</p><a href="#narxlar" className="tugma olovli mt-6">Narxlarni ko‘rish</a></div>
        </div>
      </div>
    </section>
  );
}
