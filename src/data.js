// SAYTDAGI HAMMA MATN VA NARXLAR SHU FAYLDA

export const SITE = {
  phone: "+998 93 437 01 80",
  tel: "tel:+998934370180",
  telegram: "https://t.me/navtechuz",
  group: "https://t.me/+YVRHD7bnnoQ5ZWNi",
  instagram: "https://www.instagram.com/navtechuz/",
  mail: "hello@navtech.uz",
};

// NARXLAR. p: so‘mda, usd: dollarda. Har bir tur: { t: nomi, p: narxi }
export const MOLLAR = [
  { id: "sayt", t: "Veb-sayt", d: "Telefonda ham tez ochiladi. Matn va rasmni o‘zingiz almashtirasiz.", v: [{ t: "Bir sahifali sayt", p: 1500000 }, { t: "Ko‘p sahifali sayt", p: 3000000 }, { t: "Onlayn do‘kon", p: 6000000 }] },
  { id: "bot", t: "Telegram bot", d: "Mijozga javob beradi, buyurtmani yozib oladi va sizga xabar qiladi.", v: [{ t: "Savol-javob boti", p: 1500000 }, { t: "Buyurtma va bron", p: 2500000 }, { t: "Do‘kon, Payme va Click", p: 4000000 }] },
  { id: "ai", t: "AI agent", d: "Sizning ma’lumotlaringizni o‘qib oladi va xodimdek ishlaydi.", v: [{ t: "Mijozga javob beradi", p: 2500000 }, { t: "Hujjat va ovozni tushunadi", p: 4500000 }, { t: "Ishni o‘zi bajaradi", p: 8000000 }] },
  { id: "crm", t: "CRM tizim", d: "Kim nima sotdi, nima qoldi, kim qarzdor: hammasi bitta ekranda.", v: [{ t: "Mijoz va sotuv", p: 5000000 }, { t: "Ombor bilan", p: 9000000 }, { t: "Butun korxona uchun", p: 15000000 }] },
  { id: "ilova", t: "Mobil ilova", d: "iPhone va Android uchun. App Store va Google Play’ga joylaymiz.", v: [{ t: "Oddiy ilova", p: 8000000 }, { t: "Do‘kon yoki bron", p: 14000000 }, { t: "Katta ilova", p: 25000000 }] },
  { id: "dizayn", t: "Logo va dizayn", d: "Brendingiz hamma joyda bir xil ko‘rinadi.", v: [{ t: "Logo", p: 500000 }, { t: "Logo va brend to‘plami", p: 1500000 }, { t: "Sayt yoki ilova dizayni", p: 2000000 }] },
  { id: "video", t: "Motion video", d: "Biznesingiz haqida animatsion reklama. Instagram uchun tayyor.", v: [{ t: "1 ta video", usd: 7 }, { t: "5 ta video", usd: 30 }, { t: "10 ta video", usd: 60 }] },
  { id: "server", t: "Server va xavfsizlik", d: "Serverni sozlaymiz, zaxira nusxa olamiz, zaif joyini yopamiz.", v: [{ t: "Server sozlash", p: 500000 }, { t: "Xavfsizlik tekshiruvi", p: 1200000 }, { t: "Doimiy qarov, 1 oy", p: 800000 }] },
];

export const HERO = { title: "Ishingizni avtomatlashtiramiz", text: "Sayt, bot, CRM va AI agent. Takror ishni tizim qiladi, siz biznesingiz bilan shug‘ullanasiz." };

// Logoning to‘rt bo‘lagi: to‘rt xizmat. id: MOLLAR ichidagi xizmat
export const BOLAK = [
  { id: "sayt", t: "Veb-sayt", d: "Mijoz sizni internetdan topadi va vaqtni o‘zi tanlab yoziladi." },
  { id: "bot", t: "Telegram bot", d: "Savolga javob beradi, buyurtmani yozib oladi, to‘lovni qabul qiladi." },
  { id: "ai", t: "AI agent", d: "Hujjatlaringizni o‘qib oladi va mijoz bilan xodimdek gaplashadi." },
  { id: "crm", t: "CRM tizim", d: "Kim nima sotdi, nima qoldi, kim qarzdor. Hammasi bitta ekranda." },
];

// Surganda so‘zma-so‘z yorishadigan matn
export const GAP = "Daftarga yozish. Excelni to‘ldirish. Bir xil savolga yuzinchi marta javob berish. Bu ishlar har kuni vaqtingizni oladi. Biz ularni tizimga topshiramiz.";

// Har soha uchun: [qo‘lda qanday, avtomat qanday]
export const SOHA = [
  { t: "Kafe va restoran", r: [
    ["Ofitsiant buyurtmani qog‘ozga yozadi", "Mijoz QR menyudan tanlaydi, buyurtma oshxonaga o‘zi boradi"],
    ["Joy band qilish uchun qo‘ng‘iroq qilinadi", "Bot bo‘sh stolni ko‘rsatadi va band qiladi"],
    ["Kassa kechqurun qo‘lda sanaladi", "Kunlik savdo Telegramingizga o‘zi keladi"],
  ] },
  { t: "Klinika", r: [
    ["Navbat uchun telefon qilinadi", "Bemor shifokor va vaqtni saytdan o‘zi tanlaydi"],
    ["Bemor qabulni unutib qo‘yadi", "Bot bir kun oldin eslatadi"],
    ["Bemor tarixi qog‘oz papkada turadi", "Shifokor hammasini bitta ekranda ko‘radi"],
  ] },
  { t: "Do‘kon va savdo", r: [
    ["Har bir mijozga narx alohida yoziladi", "AI agent narx va mavjudligini darhol aytadi"],
    ["Ombor qoldig‘i Excelda yuritiladi", "Har sotuvdan keyin qoldiq o‘zi kamayadi"],
    ["Qarzlar daftarda turadi", "Tizim qarzdorga muddatini o‘zi eslatadi"],
  ] },
  { t: "O‘quv markaz", r: [
    ["Davomat jurnalda belgilanadi", "Dars o‘tkazib yuborilsa, ota-onaga xabar boradi"],
    ["To‘lov kimdan kelgani qo‘lda tekshiriladi", "To‘lov tushsa, tizim o‘zi belgilab qo‘yadi"],
    ["Arizalar har xil chatda yo‘qoladi", "Hamma ariza bitta ro‘yxatga tushadi"],
  ] },
];

// Bir kun: telefon ekranidagi 4 ta sahna
export const KUN = [
  { v: "10:15", t: "Mijoz yozadi, bot javob beradi", d: "Narx, manzil, bo‘sh vaqt: bir xil savollarga endi odam o‘tirmaydi. Tunda ham javob boradi." },
  { v: "10:16", t: "Buyurtma o‘zi ro‘yxatga tushadi", d: "Ism, telefon va to‘lov yoziladi. Hech kim daftarga ko‘chirmaydi, hech narsa yo‘qolmaydi." },
  { v: "14:00", t: "Ombor o‘zini o‘zi hisoblaydi", d: "Har sotuvdan keyin qoldiq kamayadi. Mahsulot tugayotgan bo‘lsa, sizga oldindan xabar keladi." },
  { v: "21:00", t: "Hisobot o‘zi keladi", d: "Kun yakuni Telegramingizda: qancha sotildi, kim qarzdor, nimani olib kelish kerak." },
];

export const PARTNERS = [
  { t: "Navoiyliklar", d: "Navoiy viloyati yangiliklari", img: "/img/navoiyliklar.webp", instagram: "https://www.instagram.com/navoiyliklar.uzb/" },
  { t: "Tramplin", d: "IT akademiya, Toshkent", img: "/img/tramplin.svg", instagram: "https://www.instagram.com/tramplinuz/" },
  { t: "Beruniy", d: "Zamonaviy kasblar markazi, Navoiy", img: "/img/beruniy.webp", instagram: "" },
];

export const son = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, " ");
export const narx = (v) => (v.usd ? `$${v.usd}` : son(v.p));
