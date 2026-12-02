import type { CSSProperties } from "react";
import { Barlow, Barlow_Condensed } from "next/font/google";
import type { PreviewFirm } from "../data/types";
import { StickyCall } from "./StickyCall";
import "./preview.css";

// One template for every firm preview. Content comes only from the firm's data file.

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

const portfolioUrl = "https://michalsegec.vercel.app";

function Check() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 shrink-0 translate-y-0.5">
      <path d="M2.5 8.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

export function Preview({ firm }: { firm: PreviewFirm }) {
  const phoneHref = `tel:+420${firm.phone.replace(/\D/g, "")}`;
  const smsHref = `sms:+420${firm.phone.replace(/\D/g, "")}`;
  const reviewsUrl =`https://mapy.com/cs/?source=firm&id=${firm.mapyId}&recenze=1`;
  const accentStyle = firm.accent
    ? ({ "--rh-brass": firm.accent.base, "--rh-brass-hi": firm.accent.hover } as CSSProperties)
    : undefined;

  return (
    <div className={`rh ${barlow.variable} ${barlowCondensed.variable} pb-20 md:pb-0`} style={accentStyle}>
      {/* Dark opening: preview notice, header and hero */}
      <div className="rh-dark bg-[var(--rh-soot)] text-[var(--rh-on-soot)]">
        {/* Preview notice: always on, the page is not the firm's official site */}
        <div className="border-b border-[#3a3835] px-4 py-2 text-center text-sm text-[var(--rh-on-soot-soft)]">
          Ukázka návrhu webu od{" "}
          <a href={portfolioUrl} className="font-semibold text-[var(--rh-on-soot)] underline underline-offset-2">
            Michala Segeče
          </a>
          , nejde o oficiální web firmy.
        </div>

        <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <div className="min-w-0">
            <p className="rh-display text-2xl font-bold leading-none sm:text-3xl">{firm.name}</p>
            <p className="mt-1 text-[0.9375rem] text-[var(--rh-on-soot-soft)]">{firm.tagline}</p>
          </div>
          {/* Mobile has the sticky call bar instead */}
          <div className="hidden shrink-0 md:block">
            <a href={phoneHref} className="rh-btn rh-btn-line-light">
              {firm.phone}
            </a>
          </div>
        </header>

        <section
          className={`mx-auto grid max-w-6xl gap-10 px-4 pt-6 pb-14 sm:px-6 md:items-center md:pt-12 md:pb-20 ${
            firm.panel ? "md:grid-cols-[1.15fr_1fr]" : ""
          }`}
        >
          <div>
            <h1 className="text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">{firm.h1}</h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-[var(--rh-on-soot-soft)] sm:text-xl">
              {firm.intro}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a id="hero-call" href={phoneHref} className="rh-btn rh-btn-brass w-full sm:w-auto">
                Zavolat {firm.phone}
              </a>
              {/* Phone: SMS (people on a roof or a ladder can't pick up). Desktop: e-mail */}
              <a href={smsHref} className="rh-btn rh-btn-line-light rh-mobile-only w-full sm:w-auto">
                Poslat SMS
              </a>
              {firm.email && (
                <a href={`mailto:${firm.email}`} className="rh-btn rh-btn-line-light rh-desktop-only">
                  Napsat e-mail
                </a>
              )}
            </div>
            {/* Proof right under the call button, not only further down */}
            <p className="mt-5 text-lg text-[var(--rh-on-soot-soft)]">
              <span aria-hidden="true" className="text-[var(--rh-brass)]">★</span>{" "}
              <a href={reviewsUrl} className="font-semibold text-[var(--rh-on-soot)] underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                {firm.rating} z {firm.reviewCount} hodnocení
              </a>{" "}
              na Mapy.com
            </p>
          </div>

          {firm.panel && (
            // A sheet of paper on the dark background
            <aside aria-labelledby="panel-title" className="rh-paper bg-[var(--rh-paper)] p-6 text-[var(--rh-soot)] sm:p-8">
              <h2 id="panel-title" className="border-b-2 border-[var(--rh-soot)] pb-3 text-3xl font-bold leading-tight">
                {firm.panel.title}
              </h2>
              <ul className="mt-2">
                {firm.panel.items.map((item) => (
                  <li key={item} className="rh-form-row flex items-start gap-3 py-3 text-lg">
                    <Check />
                    {item}
                  </li>
                ))}
              </ul>
              {firm.panel.note && <p className="mt-5 text-lg">{firm.panel.note}</p>}
              {firm.panel.ask && (
                <p className="mt-2 text-[var(--rh-soot-soft)]">
                  {firm.panel.ask.question}{" "}
                  <a href={phoneHref} className="font-semibold text-[var(--rh-soot)] underline underline-offset-2">
                    {firm.panel.ask.linkText}
                  </a>
                </p>
              )}
            </aside>
          )}
        </section>
      </div>

      <main>
        {/* Services: list rows, not cards */}
        <section aria-labelledby="sluzby" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <h2 id="sluzby" className="text-4xl font-bold sm:text-5xl">
            {firm.servicesTitle ?? "Co dělám"}
          </h2>
          <ul className="mt-8 border-t-2 border-[var(--rh-soot)]">
            {firm.services.map((s) => (
              <li
                key={s.title}
                className="grid gap-1 border-b border-[var(--rh-line)] py-5 sm:grid-cols-[minmax(0,24rem)_1fr] sm:gap-8"
              >
                <h3 className="text-xl font-semibold sm:text-2xl">{s.title}</h3>
                <p className="max-w-[40rem] text-lg text-[var(--rh-soot-soft)] sm:pt-0.5">{s.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Dark band: what customers praise most, backed by a review */}
        {firm.highlight && (
          <section aria-labelledby="highlight" className="rh-dark bg-[var(--rh-soot)] text-[var(--rh-on-soot)]">
            <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-end md:py-24">
              <div>
                <h2 id="highlight" className="text-5xl font-bold leading-none sm:text-6xl">
                  {firm.highlight.title}
                </h2>
                <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-[var(--rh-on-soot-soft)] sm:text-xl">
                  {firm.highlight.text}
                </p>
              </div>
              <figure>
                <blockquote className="text-2xl font-medium leading-snug sm:text-3xl">„{firm.highlight.quote.quote}“</blockquote>
                <figcaption className="mt-4 text-base text-[var(--rh-on-soot-soft)]">
                  {firm.highlight.quote.who}, recenze na Mapy.com, {firm.highlight.quote.when}
                </figcaption>
              </figure>
            </div>
          </section>
        )}

        {/* Reviews */}
        <section aria-labelledby="recenze" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--rh-soot)] pb-4">
            <h2 id="recenze" className="text-4xl font-bold sm:text-5xl">
              {firm.rating} z {firm.reviewCount} hodnocení na Mapy.com
            </h2>
            <a href={reviewsUrl} className="text-lg font-semibold underline underline-offset-4" target="_blank" rel="noopener noreferrer">
              Všechna hodnocení
            </a>
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <figure className="md:row-span-2">
              <blockquote className="text-2xl font-medium leading-snug sm:text-3xl">„{firm.featuredReview.quote}“</blockquote>
              <figcaption className="mt-4 text-base text-[var(--rh-soot-soft)]">
                {firm.featuredReview.who}, {firm.featuredReview.when}
              </figcaption>
            </figure>
            {firm.reviews.map((r) => (
              <figure key={r.who + r.when} className="border-t border-[var(--rh-line)] pt-4">
                <blockquote className="text-lg leading-relaxed">„{r.quote}“</blockquote>
                <figcaption className="mt-2 text-base text-[var(--rh-soot-soft)]">
                  {r.who}, {r.when}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section aria-labelledby="kontakt" className="border-t-2 border-[var(--rh-soot)]">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-2">
            <div>
              <h2 id="kontakt" className="text-4xl font-bold sm:text-5xl">
                Kontakt
              </h2>
              <a
                href={phoneHref}
                className="rh-display mt-6 inline-block text-5xl font-bold underline decoration-[var(--rh-brass)] decoration-4 underline-offset-8 sm:text-6xl"
              >
                {firm.phone}
              </a>
              {firm.email && (
                <p className="mt-6 text-lg">
                  <a href={`mailto:${firm.email}`} className="break-all underline underline-offset-4">
                    {firm.email}
                  </a>
                </p>
              )}
            </div>
            <address className="text-lg not-italic leading-relaxed md:pt-16">
              {firm.name}
              <br />
              {firm.address.street}
              <br />
              {firm.address.city}
              <br />
              <span className="text-[var(--rh-soot-soft)]">IČO {firm.ico}</span>
            </address>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--rh-line)]">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 py-6 text-base text-[var(--rh-soot-soft)] sm:px-6">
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

      {/* Mobile: the call button stays on screen once the hero button is gone */}
      <StickyCall href={phoneHref} phone={firm.phone} watchId="hero-call" />
    </div>
  );
}
