const $ = (s, r = document) => r.querySelector(s);
const root = document.documentElement;
root.classList.add("js");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- Menyu ---- */
const burger = $(".burger"), menu = $("#menu");
const setMenu = (open) => { root.classList.toggle("menuopen", open); burger.setAttribute("aria-expanded", open); };
burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
addEventListener("keydown", (e) => { if (e.key === "Escape" && root.classList.contains("menuopen")) { setMenu(false); burger.focus(); } });
matchMedia("(min-width:1001px)").addEventListener("change", () => setMenu(false));

/* ---- Hero: skroll kamerani logo ichiga olib kiradi, keyin sahifa to'q sariq bo'ladi ---- */
const hero = $(".hero"), text = $(".herotext"), flood = $(".flood"), canvas = $("#logo3d");
let logo = null;
const clamp = (x) => Math.min(1, Math.max(0, x));
function onScroll() {
  const y = scrollY, len = hero.offsetHeight - innerHeight, p = len > 0 ? clamp(y / len) : 0;
  $("#top").classList.toggle("on", y > hero.offsetHeight - 80 || (len > 40 && p > 0.62));
  if (len <= 40) return;
  logo?.set(p);
  const gone = clamp((p - 0.12) / 0.3);
  text.style.opacity = 1 - gone;
  text.style.transform = `translateY(${-gone * 60}px)`;
  text.style.visibility = gone === 1 ? "hidden" : "";
  const f = clamp((p - 0.6) / 0.36);
  flood.style.visibility = f > 0 ? "visible" : "hidden";
  // Logodagi kabi diagonal tasma markazdan ikki tomonga ochiladi.
  const w = innerWidth, slant = innerHeight * 1.126, mid = (w - slant) / 2, half = f * (w + slant) / 2 * 1.04;
  flood.style.setProperty("--s", `${slant}px`);
  flood.style.setProperty("--a", `${mid - half}px`);
  flood.style.setProperty("--b", `${mid + half}px`);
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);
onScroll();

const flat = () => { root.classList.add("fallback"); canvas.style.display = "none"; };
canvas.addEventListener("fallback", flat);
import("./logo3d.js").then(({ start }) => {
  logo = start(canvas, { still: calm });
  root.classList.add("ready");
  canvas.classList.add("on");
  onScroll();
}).catch(flat);

/* ---- Bot namunasi ---- */
const chat = $("#chat"), keys = $("#keys"), orders = $("#orders"), sum = $("#sum");
const som = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, " ") + " so‘m";
const GOODS = [["101 ta atirgul", 890000], ["Lola, 25 ta", 240000], ["Quti ichida gullar", 350000]];
let total = 590000, count = 2, turn = 0;
const wait = (ms) => new Promise((r) => setTimeout(r, calm ? 0 : ms));
function say(t, me) {
  const d = document.createElement("div");
  d.className = "msg" + (me ? " me" : "");
  d.textContent = t;
  chat.append(d);
  chat.scrollTop = chat.scrollHeight;
}
function ask(options) {
  return new Promise((done) => {
    keys.replaceChildren(...options.map((o, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = o;
      b.addEventListener("click", () => { keys.replaceChildren(); say(o, true); done(i); });
      return b;
    }));
  });
}
function addOrder(g, when) {
  const row = document.createElement("div"), n = ++count;
  row.className = "order";
  row.innerHTML = `<b></b><span class="sum"></span><span></span>`;
  row.children[0].textContent = g[0];
  row.children[1].textContent = som(g[1]);
  row.children[2].textContent = `${n}-buyurtma, ${when}`;
  const b = document.createElement("button");
  b.type = "button"; b.textContent = "Qabul qilish";
  b.addEventListener("click", () => {
    const ok = document.createElement("span");
    ok.className = "ok"; ok.textContent = "Qabul qilindi";
    b.replaceWith(ok);
    total += g[1];
    sum.textContent = "Bugun: " + som(total);
    say(`Do‘kon ${n}-buyurtmangizni qabul qildi. Kuryer yo‘lga chiqadi.`);
  });
  row.append(b);
  orders.prepend(row);
}
async function talk() {
  const me = ++turn;
  say(me === 1 ? "Assalomu alaykum! Qaysi gulni yuboramiz?" : "Yana qaysi gulni yuboramiz?");
  const g = GOODS[await ask(GOODS.map(([n]) => n))];
  await wait(450);
  say(`${g[0]}: ${som(g[1])}. Qachon yetkazamiz?`);
  const t = ["bugun 18:00 da", "ertaga ertalab"][await ask(["Bugun, 18:00", "Ertaga ertalab"])];
  await wait(450);
  say("Buyurtma do‘konga yuborildi.");
  await wait(350);
  addOrder(g, t);
  await ask(["Yana buyurtma berish"]);
  await wait(300);
  talk();
}
talk();

/* ---- Aloqa: ariza Telegramga tayyor matn bo'lib o'tadi ---- */
const form = $("#form"), out = $("#say");
let plan = "";
document.querySelectorAll("[data-plan]").forEach((a) => a.addEventListener("click", () => {
  plan = a.dataset.plan;
  if (!form.vazifa.value) form.vazifa.value = `${plan} tarifi narxini bilmoqchiman.`;
}));
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const v = Object.fromEntries(new FormData(form));
  const badName = !v.ism.trim(), badTel = v.tel.replace(/\D/g, "").length < 9;
  form.ism.setAttribute("aria-invalid", badName);
  form.tel.setAttribute("aria-invalid", badTel);
  if (badName || badTel) {
    out.textContent = badName ? "Ismingizni yozing." : "Telefon raqamini to‘liq yozing, masalan 93 437 01 80.";
    (badName ? form.ism : form.tel).focus();
    return;
  }
  const msg = `Assalomu alaykum! Ismim ${v.ism.trim()}.\nTelefon: ${v.tel.trim()}\nKerak: ${v.xizmat}${v.vazifa.trim() ? `\n${v.vazifa.trim()}` : ""}`;
  const link = Object.assign(document.createElement("a"), { href: "https://t.me/navtechuz?text=" + encodeURIComponent(msg), target: "_blank", rel: "noopener" });
  link.click();
  out.textContent = "Telegram ochildi: u yerda «Yuborish»ni bosing. Ochilmasa, +998 93 437 01 80 ga qo‘ng‘iroq qiling.";
});
