import { useEffect, useRef, useState } from "react";
import { KUN } from "../data.js";

const D = ({ i, children, className = "" }) => <div className={`kel ${className}`} style={{ animationDelay: `${.12 + i * .22}s` }}>{children}</div>;
const it = "w-fit max-w-[84%] rounded-[1.15rem] rounded-bl-md bg-[#ececef] px-3.5 py-2", me = "ml-auto w-fit max-w-[84%] rounded-[1.15rem] rounded-br-md bg-[#e04a00] px-3.5 py-2 text-white";
const quti = "rounded-2xl bg-white p-3.5 shadow-[0_1px_3px_#0000000f]";

const EKRAN = [
  ["Do‘kon boti", <div className="mt-auto grid gap-2 text-[.95rem] leading-snug"><D i={0} className={me}>Salom, oq krossovka 42 razmer bormi?</D><D i={2} className={it}>Bor, 2 juft qoldi. Narxi 420 000 so‘m.</D><D i={4} className={me}>Bittasini olaman</D><D i={6} className={it}>Yozib qo‘ydim. Bugun yetkazamiz.</D></div>],
  ["Buyurtmalar", <div className="grid gap-2 text-[.95rem]">{[["Dilnoza", "Krossovka, 42", "Yangi"], ["Sardor", "Futbolka, 2 ta", "Yo‘lda"], ["Madina", "Sumka", "Topshirildi"], ["Jasur", "Kepka", "Topshirildi"]].map((r, i) => <D key={r[0]} i={i} className={`${quti} flex items-center justify-between gap-2`}><span className="leading-snug"><b className="font-semibold">{r[0]}</b><br /><span className="text-kul">{r[1]}</span></span><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${i ? "bg-och text-kul" : "bg-[#ffe6d8] text-toq"}`}>{r[2]}</span></D>)}</div>],
  ["Ombor", <div className="grid gap-2 text-[.95rem]">{[["Futbolka", 74, "148 ta"], ["Kepka", 52, "61 ta"], ["Krossovka", 9, "1 juft"]].map((r, i) => <D key={r[0]} i={i} className={quti}><p className="flex justify-between font-semibold"><span>{r[0]}</span><span className="tabular-nums">{r[2]}</span></p><div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-[#ececef]"><i className={`osh block h-full rounded-full ${i === 2 ? "bg-olov" : "bg-black"}`} style={{ width: `${r[1]}%`, animationDelay: `${.3 + i * .2}s` }} /></div></D>)}<D i={4} className="rounded-2xl bg-black p-3.5 leading-snug font-medium text-white">Krossovka tugayapti. Buyurtma beraymi?</D></div>],
  ["Kun hisoboti", <div className={quti}><D i={0}><p className="text-sm text-kul">Bugungi savdo</p><p className="text-[1.7rem] font-semibold tracking-[-0.045em] tabular-nums">3 180 000 so‘m</p></D><div className="mt-4 flex h-28 items-end gap-1.5">{[30, 46, 38, 62, 54, 80, 100].map((h, i) => <i key={i} className={`kel flex-1 rounded-md ${i === 6 ? "bg-olov" : "bg-[#e4e4e8]"}`} style={{ height: `${h}%`, animationDelay: `${.2 + i * .07}s` }} />)}</div>{[["Buyurtma", "11 ta"], ["Qarzdor", "2 kishi"], ["Olib kelish", "krossovka"]].map(([a, b], i) => <D key={a} i={i + 2} className="mt-3 flex justify-between border-t border-black/8 pt-3 text-[.95rem]"><span className="text-kul">{a}</span><b className="font-semibold">{b}</b></D>)}</div>],
];

function Telefon({ n }) {
  const [t, body] = EKRAN[n];
  return (
    <div className="rounded-[3.4rem] bg-[linear-gradient(115deg,#d9d9dc,#8d8d92_18%,#efeff1_38%,#9a9a9f_62%,#e6e6e8_84%,#85858a)] p-[3px] shadow-[0_50px_80px_-30px_#00000059,0_12px_30px_-12px_#0003]">
      <div className="rounded-[3.2rem] bg-black p-[9px]">
        <div className="flex h-142 w-66 flex-col overflow-hidden rounded-[2.65rem] bg-och px-4 pt-3 pb-3">
          <div className="grid grid-cols-3 items-center text-[.8rem] font-semibold"><span className="pl-3 tabular-nums">{KUN[n].v}</span><i className="h-6 rounded-full bg-black" /><svg viewBox="0 0 44 12" className="mr-2 h-3 justify-self-end" aria-hidden="true"><path d="M1 9h2v2H1zM5 7h2v4H5zM9 4h2v7H9zM13 1h2v10h-2z" /><rect x="22" y="1.500" width="18" height="9" rx="2.500" fill="none" stroke="#000" /><rect x="23.500" y="3" width="13" height="6" rx="1.300" /></svg></div>
          <p className="mt-6 mb-3.5 text-[1.65rem] font-bold tracking-[-0.045em]">{t}</p>
          <div key={n} className="flex grow flex-col">{body}</div>
          <i className="mx-auto mt-3 h-1 w-24 rounded-full bg-black" />
        </div>
      </div>
    </div>
  );
}

export default function Kun() {
  const [n, setN] = useState(0);
  const list = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setN(+e.target.dataset.n)), { rootMargin: "-50% 0px -50% 0px" });
    [...list.current.children].forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);
  return (
    <section id="kun" className="wrap pt-24 pb-12 lg:pt-40">
      <h2 className="katta max-w-[13ch]">Siz dam olganda ham ishlaydi</h2>
      <div className="mt-14 grid gap-16 lg:mt-0 lg:grid-cols-2">
        <ol ref={list} className="grid gap-20 lg:block">
          {KUN.map((s, i) => (
            <li key={s.v} data-n={i} className={`flex flex-col justify-center transition-opacity duration-500 lg:h-[88vh] ${n === i ? "" : "lg:opacity-20"}`}>
              <p className="text-xl font-semibold text-toq tabular-nums">{s.v}</p>
              <h3 className="mt-2 max-w-md text-[2rem] lg:text-[3rem]">{s.t}</h3>
              <p className="mt-4 max-w-md text-lg leading-normal text-kul lg:text-xl">{s.d}</p>
              <div className="mt-9 grid place-items-center overflow-hidden rounded-[2rem] bg-och py-10 lg:hidden" aria-hidden="true"><Telefon n={i} /></div>
            </li>
          ))}
        </ol>
        <div className="hidden lg:block"><div className="sticky top-0 grid h-screen place-items-center" aria-hidden="true"><Telefon n={n} /></div></div>
      </div>
    </section>
  );
}
