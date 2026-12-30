import { PARTNERS } from "../data.js";
import { Insta } from "./icons.jsx";

export default function Hamkorlar() {
  return (
    <section id="hamkorlar" className="wrap py-24 lg:py-36">
      <h2 className="katta text-center">Hamkorlar</h2>
      <ul className="mt-14 grid gap-14 sm:grid-cols-3 sm:gap-8 lg:mt-20">
        {PARTNERS.map((p) => (
          <li key={p.t} className="flex flex-col items-center text-center">
            <img src={p.img} alt="" loading="lazy" className="h-28 w-48 object-contain lg:h-36 lg:w-60" />
            <h3 className="mt-7 text-2xl">{p.t}</h3>
            <p className="mt-1.5 text-kul">{p.d}</p>
            {p.instagram && <a href={p.instagram} target="_blank" rel="noopener" className="mt-3 flex items-center gap-1.5 font-medium text-toq hover:underline"><Insta className="size-4.5" />Instagram</a>}
          </li>
        ))}
      </ul>
    </section>
  );
}
