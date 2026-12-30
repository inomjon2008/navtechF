import { useState } from "react";
import { MOLLAR } from "./data.js";
import Header from "./components/Header.jsx";
import Hikoya from "./components/Hikoya.jsx";
import Gap from "./components/Gap.jsx";
import Avtomat from "./components/Avtomat.jsx";
import Kun from "./components/Kun.jsx";
import Narxlar from "./components/Narxlar.jsx";
import Hisob from "./components/Hisob.jsx";
import Hamkorlar from "./components/Hamkorlar.jsx";
import Ariza from "./components/Ariza.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [sel, setSel] = useState({}); // { sayt: 0, bot: 2 }
  const [phone, setPhone] = useState("");
  const [izoh, setIzoh] = useState("");
  const pick = (id, i) => setSel((s) => { const n = { ...s }; if (i === undefined || n[id] === i) delete n[id]; else n[id] = i; return n; });
  const list = MOLLAR.filter((m) => m.id in sel).map((m) => ({ id: m.id, nom: m.t, ...m.v[sel[m.id]] }));
  const jami = { som: list.reduce((a, c) => a + (c.p || 0), 0), usd: list.reduce((a, c) => a + (c.usd || 0), 0) };
  return (
    <>
      <Header />
      <main>
        <Hikoya phone={phone} setPhone={setPhone} />
        <Gap />
        <Avtomat />
        <Kun />
        <Narxlar sel={sel} pick={pick} list={list} jami={jami} />
        <Hisob setIzoh={setIzoh} />
        <Hamkorlar />
        <Ariza list={list} jami={jami} sel={sel} pick={pick} phone={phone} setPhone={setPhone} izoh={izoh} setIzoh={setIzoh} />
      </main>
      <Footer />
    </>
  );
}
