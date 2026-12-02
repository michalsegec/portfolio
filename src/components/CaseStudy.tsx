import Image from "next/image";
import { korinek } from "@/lib/site";

// A case study tells a story: what was needed, what I built, what came out of it.
// Agencies read this to see how you THINK, not only what the site looks like.
const built = [
  "Kalkulačka ceny koupelny: pět otázek, cenové rozpětí a délka prací. Výpočet je v samostatné funkci, oddělený od vzhledu.",
  "Posuvník před/po, který funguje myší, prstem i klávesnicí.",
  "Poptávkový formulář (Next.js server action): kontrola na serveru, ochrana proti spamu, srozumitelné chyby. Výsledek kalkulačky se do něj vyplní sám.",
  "Cookie lišta podle českých pravidel: odmítnout jde stejně snadno jako povolit a měření se spustí až po souhlasu.",
];

const results = [
  "Na mobilu se načte za 1,7 s. V testu rychlosti od Googlu (PageSpeed) má 100 ve všech čtyřech kategoriích.",
  "Dobře se čte i starším lidem (kontrast podle WCAG AA) a celý jde ovládat klávesnicí.",
  "Web jsem prošel očima tří typických návštěvníků a podle toho opravil deset věcí, například jsem přidal sekci o lidech, kteří k zákazníkovi přijdou.",
];

export default function CaseStudy() {
  return (
    <section id="prace" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <h2 className="text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-6xl">Kořínek Renovace</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Ukázkový web pro smyšlenou brněnskou firmu, která rekonstruuje koupelny. Zákazník si na něm
          spočítá cenu a hned se objedná na prohlídku.
        </p>
        <p className="mt-3 text-sm text-ink-soft">Technologie: Next.js 15, React, TypeScript, Tailwind CSS, Vercel.</p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-medium">
          <a href={korinek.live} className="text-link underline decoration-2 underline-offset-[6px]">
            Živý web
          </a>
          <a href={korinek.code} className="text-link underline decoration-2 underline-offset-[6px]">
            Kód na GitHubu
          </a>
        </div>

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-12 lg:col-span-7">
            <div>
              <h3 className="text-2xl font-semibold tracking-[-0.02em]">Zadání</h3>
              <p className="mt-3 max-w-[38rem] text-lg leading-relaxed text-ink-soft">
                Zákazník, který chce novou koupelnu, se bojí tří věcí: že nebude znát cenu, že se
                práce protáhne a že nepozná, jestli je firma spolehlivá. Web má na všechny tři
                odpovědět během první minuty.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold tracking-[-0.02em]">Co jsem postavil</h3>
              <ul className="mt-4 max-w-[38rem] space-y-3">
                {built.map((item) => (
                  <li key={item} className="flex gap-3 text-lg leading-relaxed text-ink-soft">
                    <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-link" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-semibold tracking-[-0.02em]">Výsledek</h3>
              <ul className="mt-4 max-w-[38rem] space-y-3">
                {results.map((item) => (
                  <li key={item} className="flex gap-3 text-lg leading-relaxed text-ink-soft">
                    <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-link" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* The phone version: most customers of a local firm come on a phone */}
          <figure className="mx-auto w-full max-w-[20rem] self-start lg:sticky lg:top-10 lg:col-span-5 lg:max-w-[22rem]">
            <Image
              src="/work/korinek-mobile.png"
              alt="Web Kořínek na mobilu: nahoře fotka koupelny, pod ní nadpis a tlačítko Spočítat cenu koupelny"
              width={1170}
              height={2532}
              sizes="(min-width: 1024px) 352px, 320px"
              quality={90}
              className="w-full rounded-[1.75rem] border-[6px] border-ink"
            />
            <figcaption className="mt-3 text-center text-sm text-ink-soft">Takhle web vidí většina zákazníků: v telefonu.</figcaption>
          </figure>
        </div>

        {/* The calculator: a clean screenshot of the whole tool, never cropped by CSS */}
        <figure className="mt-20">
          <div className="overflow-hidden rounded-lg border border-line bg-white">
            <Image
              src="/work/korinek-calculator.png"
              alt="Kalkulačka na webu Kořínek: posuvník velikosti koupelny, volby typu bytu a standardu vybavení a vedle zelený panel s orientační cenou 293 000 až 345 000 Kč a tlačítkem Domluvit bezplatnou prohlídku"
              width={2304}
              height={1280}
              sizes="(min-width: 1200px) 1104px, 100vw"
              quality={90}
              className="w-full"
            />
          </div>
          <figcaption className="mt-3 max-w-2xl text-ink-soft">
            Kalkulačka ceny: zákazník si za minutu spočítá orientační cenu a jedním tlačítkem se objedná
            na prohlídku. Výsledek se mu sám vyplní do poptávky.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
