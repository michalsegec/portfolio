import type { PreviewFirm } from "./types";

// FAKE example to copy from. It is NOT in index.ts, so it never becomes a page.
// It shows the minimum: no panel, no highlight band, own accent colour.
export const priklad: PreviewFirm = {
  slug: "priklad",
  name: "Jan Vzorový",
  tagline: "Instalatérské práce",
  metaTitle: "instalatér Vzorov",

  h1: "Instalatér ve Vzorově",
  intro: "Opravuji vodu, topení a odpady. Věta z popisu firmy na Mapy.com, nic vymyšleného.",

  phone: "600 000 000",
  address: { street: "Vzorová 1", city: "000 00 Vzorov" },
  ico: "00000000",

  rating: "4,8",
  reviewCount: 20,
  mapyId: "0",

  servicesTitle: "Co dělám",
  services: [
    { title: "Opravy vody", text: "Kapající baterie, ucpané odpady." },
    { title: "Topení", text: "Výměna radiátorů a ventilů." },
    { title: "Koupelny", text: "Rozvody vody při rekonstrukci." },
  ],

  featuredReview: { quote: "Skutečná recenze z Mapy.com, zkrácená.", who: "Jana N.", when: "říjen 2026" },
  reviews: [
    { quote: "Druhá recenze, říká něco jiného než první.", who: "Petr K.", when: "září 2026" },
    { quote: "Třetí recenze.", who: "Eva M.", when: "srpen 2026" },
  ],

  accent: { base: "#7fb5b0", hover: "#97c4c0" },
};
