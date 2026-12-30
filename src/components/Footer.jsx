import { MOLLAR, SITE } from "../data.js";

export default function Footer() {
  const a = "transition-colors hover:text-black";
  return (
    <footer className="bg-och pb-10">
      <div className="wrap grid grid-cols-2 gap-x-8 gap-y-10 border-t border-black/10 pt-12 text-[.95rem] text-kul lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1"><a href="#top" className="flex items-center gap-2.5 text-[1.6rem] font-[680] tracking-[-0.05em] text-black"><img src="/img/logo.webp" alt="" className="h-8 w-auto" />navtech</a><p className="mt-3 max-w-60 leading-snug">Biznesingizdagi takror ishlarni avtomatlashtiramiz. Navoiy.</p></div>
        <div className="grid content-start gap-2.5"><p className="font-semibold text-black">Xizmatlar</p>{MOLLAR.slice(0, 5).map((m) => <a key={m.id} href="#narxlar" className={a}>{m.t}</a>)}</div>
        <div className="grid content-start gap-2.5"><p className="font-semibold text-black">Sahifa</p><a href="#kun" className={a}>Qanday ishlaydi</a><a href="#narxlar" className={a}>Narxlar</a><a href="#hisob" className={a}>Vaqt hisobi</a><a href="#hamkorlar" className={a}>Hamkorlar</a></div>
        <div className="grid content-start gap-2.5"><p className="font-semibold text-black">Aloqa</p><a href={SITE.tel} className={`${a} whitespace-nowrap`}>{SITE.phone}</a><a href={SITE.telegram} className={a}>Telegram</a><a href={SITE.instagram} className={a}>Instagram</a><a href={SITE.group} className={a}>Telegram guruh</a><a href={`mailto:${SITE.mail}`} className={a}>{SITE.mail}</a></div>
      </div>
      <p className="wrap mt-12 text-sm text-kul">© 2026 navtech</p>
    </footer>
  );
}
