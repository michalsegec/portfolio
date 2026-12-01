import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./rehak.css";

// Preview (mockup) for a real firm, linked only from one e-mail. Never indexed.
// Every fact below is verified in Vault/Clients/Řehák kominictví - mini audit.md. Invent nothing.

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Návrh webu: Tomáš Řehák, kominík Zlín",
  description: "Ukázka návrhu webu od Michala Segeče. Nejde o oficiální web firmy.",
  robots: { index: false, follow: false },
};

const firm = {
  name: "Tomáš Řehák",
  phone: "702 335 229",
  phoneHref: "tel:+420702335229",
  email: "Kominictvi.rehak@seznam.cz",
  street: "Benešovo nábřeží 3686",
  city: "760 01 Zlín",
  ico: "02640546",
  reviewsUrl: "https://mapy.com/cs/?source=firm&id=13178775&recenze=1",
};

const portfolioUrl = "https://michalsegec.vercel.app";

const revizeOccasions = [
  "Ke kolaudaci stavby",
  "K žádosti o dotaci",
  "Při zapojení nového spotřebiče",
];

const services = [
  {
    title: "Čištění a kontrola komínů",
    text: "Pravidelná kontrola a vyčištění spalinové cesty, aby komín bezpečně odváděl spaliny.",
  },
  {
    title: "Revize spalinových cest",
    text: "Ke kolaudaci, k dotacím a při zapojení nového spotřebiče.",
  },
  {
    title: "Frézování a vložkování komínů",
    text: "Úprava průduchu komína a nová vložka.",
  },
  {
    title: "Kontrola kotlů na pevná paliva",
    text: "Kotle značek BLAZE HARMONY, VIAFLAMES a SLOKOV.",
  },
];

// Real reviews from Mapy.com (shortened, wording kept)
const reviews = [
  {
    quote: "Kominík na jedničku – rychlý, důsledný, sám hlídá termíny a ozve se včas.",
    who: "Anna V.",
    when: "červen 2026",
  },
  {
    quote: "Poradí, přijede v domluvený čas, je solidní.",
    who: "Andrea M.",
    when: "duben 2026",
  },
  {
    quote: "Dodržen potvrzený termín a čas. Revizní zprávy doručeny přesně, tak jak slíbil.",
    who: "Jaroslav G.",
    when: "březen 2024",
  },
];

export default function RehakPreview() {
  return (
    <div className={`rh ${barlow.variable} ${barlowCondensed.variable}`}>
      {/* 1. Preview notice */}
      <div className="bg-[var(--rh-soot)] px-4 py-2 text-center text-sm text-[var(--rh-on-soot)] rh-dark">
        Ukázka návrhu webu od{" "}
        <a href={portfolioUrl} className="font-semibold underline underline-offset-2">
          Michala Segeče
        </a>
        , nejde o oficiální web firmy.
      </div>

      {/* 2. Header */}
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
        <div>
          <p className="rh-display text-2xl font-bold leading-none">{firm.name}</p>
          <p className="mt-1 text-sm text-[var(--rh-soot-soft)]">Kominictví a revize spalinových cest</p>
        </div>
        <a href={firm.phoneHref} className="rh-btn rh-btn-line text-base">
          {firm.phone}
        </a>
      </header>

      <main>
        {/* 3. Hero */}
        <section className="mx-auto grid max-w-6xl gap-10 px-4 pt-8 pb-16 sm:px-6 md:grid-cols-[1.2fr_1fr] md:items-center md:pt-14 md:pb-24">
          <div>
            <h1 className="text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
              Kominík a revizní technik ve Zlíně
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-[var(--rh-soot-soft)] sm:text-xl">
              Čistím a kontroluji komíny a dělám revize spalinových cest, třeba ke kolaudaci nebo při zapojení
              nového kotle.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={firm.phoneHref} className="rh-btn rh-btn-brass">
                Zavolat {firm.phone}
              </a>
              <a href={`mailto:${firm.email}`} className="rh-btn rh-btn-line">
                Napsat e-mail
              </a>
            </div>
          </div>

          {/* "Revizní zpráva": looks like a printed form */}
          <aside
            aria-labelledby="revize-title"
            className="border border-[var(--rh-line)] bg-[var(--rh-paper)] p-6 shadow-[0_1px_0_var(--rh-line),0_12px_24px_-16px_rgb(29_28_26/0.35)] sm:p-8"
          >
            <h2 id="revize-title" className="text-3xl font-bold leading-tight">
              Kdy potřebujete revizi
            </h2>
            <ul className="mt-5">
              {revizeOccasions.map((item) => (
                <li key={item} className="rh-form-row flex items-baseline gap-3 py-3 text-lg">
                  <span aria-hidden="true" className="inline-block h-3 w-3 shrink-0 border-2 border-[var(--rh-soot)]" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[var(--rh-soot-soft)]">
              Nevíte, jestli revizi potřebujete?{" "}
              <a href={firm.phoneHref} className="font-semibold text-[var(--rh-soot)] underline underline-offset-2">
                Zavolejte, poradím.
              </a>
            </p>
          </aside>
        </section>

        {/* 4. Services: list rows, not cards */}
        <section aria-labelledby="sluzby" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <h2 id="sluzby" className="text-4xl font-bold sm:text-5xl">
            Co dělám
          </h2>
          <ul className="mt-8 border-t-2 border-[var(--rh-soot)]">
            {services.map((s) => (
              <li
                key={s.title}
                className="grid gap-1 border-b border-[var(--rh-line)] py-5 sm:grid-cols-[minmax(0,22rem)_1fr] sm:gap-8"
              >
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="max-w-[40rem] text-lg text-[var(--rh-soot-soft)]">{s.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 5. Dark band: the thing customers praise most */}
        <section aria-labelledby="terminy" className="rh-dark bg-[var(--rh-soot)] text-[var(--rh-on-soot)]">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20">
            <h2 id="terminy" className="text-4xl font-bold leading-tight sm:text-5xl">
              Termíny hlídám za vás
            </h2>
            <div className="space-y-4 text-lg leading-relaxed">
              <p>
                Nemusíte si pamatovat, kdy je čas na další kontrolu komína. Ozvu se sám a domluvíme termín, který
                vám sedí.
              </p>
              <p>K některým zákazníkům chodím už deset let.</p>
            </div>
          </div>
        </section>

        {/* 6. Reviews */}
        <section aria-labelledby="recenze" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="recenze" className="text-4xl font-bold sm:text-5xl">
              5,0 z 18 hodnocení na Mapy.com
            </h2>
            <a
              href={firm.reviewsUrl}
              className="font-semibold underline underline-offset-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              Všechna hodnocení na Mapy.com
            </a>
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <figure className="md:row-span-2">
              <blockquote className="rh-display text-3xl font-semibold leading-snug sm:text-4xl">
                „{reviews[0].quote}“
              </blockquote>
              <figcaption className="mt-4 text-[var(--rh-soot-soft)]">
                {reviews[0].who}, {reviews[0].when}
              </figcaption>
            </figure>
            {reviews.slice(1).map((r) => (
              <figure key={r.who} className="border-l-4 border-[var(--rh-brass)] pl-5">
                <blockquote className="text-lg leading-relaxed">„{r.quote}“</blockquote>
                <figcaption className="mt-2 text-sm text-[var(--rh-soot-soft)]">
                  {r.who}, {r.when}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 7. Contact */}
        <section aria-labelledby="kontakt" className="border-t-2 border-[var(--rh-soot)]">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-2">
            <div>
              <h2 id="kontakt" className="text-4xl font-bold sm:text-5xl">
                Kontakt
              </h2>
              <a
                href={firm.phoneHref}
                className="rh-display mt-6 inline-block text-5xl font-bold underline decoration-[var(--rh-brass)] decoration-4 underline-offset-8 sm:text-6xl"
              >
                {firm.phone}
              </a>
              <p className="mt-6 text-lg">
                <a href={`mailto:${firm.email}`} className="break-all underline underline-offset-4">
                  {firm.email}
                </a>
              </p>
            </div>
            <address className="text-lg not-italic leading-relaxed md:pt-2">
              {firm.name}
              <br />
              {firm.street}
              <br />
              {firm.city}
              <br />
              <span className="text-[var(--rh-soot-soft)]">IČO {firm.ico}</span>
            </address>
          </div>
        </section>
      </main>

      {/* 8. Footer */}
      <footer className="border-t border-[var(--rh-line)]">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 py-6 text-sm text-[var(--rh-soot-soft)] sm:px-6">
          <span>
            {firm.name}, IČO {firm.ico}
          </span>
          <span>
            Návrh:{" "}
            <a href={portfolioUrl} className="font-semibold text-[var(--rh-soot)] underline underline-offset-2">
              Michal Segeč
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
