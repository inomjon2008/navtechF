import { useEffect, useRef } from "react";
import { GAP } from "../data.js";

export default function Gap() {
  const ref = useRef(null);
  useEffect(() => {
    const w = [...ref.current.children];
    const on = () => { const r = ref.current.getBoundingClientRect(), p = (innerHeight * .82 - r.top) / (r.height + innerHeight * .32); w.forEach((e, i) => { e.style.opacity = Math.min(1, Math.max(.16, (p * (w.length + 4) - i) / 4)); }); };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return <section className="wrap py-32 lg:py-52"><p ref={ref} className="max-w-5xl text-[clamp(1.9rem,4.7vw,4.1rem)] leading-[1.1] font-[640] tracking-[-0.045em]">{GAP.split(" ").map((x, i) => <span key={i}>{x} </span>)}</p></section>;
}
