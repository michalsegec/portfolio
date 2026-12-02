import type { PreviewFirm } from "./types";

// Facts verified 1. 12. 2026: Vault/Clients/Řehák kominictví - mini audit.md
export const rehak: PreviewFirm = {
  slug: "rehak",
  name: "Tomáš Řehák",
  tagline: "Kominictví a revize spalinových cest",
  metaTitle: "kominík Zlín",

  h1: "Kominík a revizní technik ve Zlíně",
  intro:
    "Čistím a kontroluji komíny a dělám revize spalinových cest, třeba ke kolaudaci nebo při zapojení nového kotle.",

  phone: "702 335 229",
  email: "Kominictvi.rehak@seznam.cz",
  address: { street: "Benešovo nábřeží 3686", city: "760 01 Zlín" },
  ico: "02640546",

  rating: "5,0",
  reviewCount: 18,
  mapyId: "13178775",

  services: [
    { title: "Čištění a kontrola komínů", text: "Pravidelná kontrola a vyčištění spalinové cesty." },
    { title: "Revize spalinových cest", text: "Ke kolaudaci, k dotacím a při zapojení nového spotřebiče." },
    { title: "Frézování a vložkování komínů", text: "Úprava průduchu komína a nová vložka." },
    { title: "Kontrola kotlů na pevná paliva", text: "Kotle značek BLAZE HARMONY, VIAFLAMES a SLOKOV." },
  ],

  panel: {
    title: "Kdy potřebujete revizi",
    items: ["Ke kolaudaci stavby", "K žádosti o dotaci", "Při zapojení nového spotřebiče"],
    note: "Po revizi dostanete revizní zprávu.",
    ask: { question: "Nevíte, jestli revizi potřebujete?", linkText: "Zavolejte, poradím." },
  },

  highlight: {
    title: "Termíny hlídám za vás",
    text: "Nemusíte si pamatovat, kdy je čas na další kontrolu komína. Ozvu se sám a domluvíme termín.",
    quote: {
      quote: "O nic se nestarám, pan Řehák vždy zavolá a dohodneme termín.",
      who: "Martin S.",
      when: "červenec 2024",
    },
  },

  featuredReview: {
    quote: "Jsem velmi spokojená s odvedenou prací i cenou. Poradí, přijede v domluvený čas, je solidní.",
    who: "Andrea M.",
    when: "duben 2026",
  },
  reviews: [
    {
      quote: "Poradí, případně sám navrhne řešení. Chodí k nám už 10 let a nemáme sebemenší důvod to měnit.",
      who: "Anna V.",
      when: "červen 2026",
    },
    {
      quote: "Vše bylo, jak jsme domluvili, a vysvětlil podstatné věci ke kolaudaci.",
      who: "Ot. T.",
      when: "červen 2024",
    },
  ],
};
