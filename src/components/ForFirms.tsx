import { me } from "@/lib/site";

// For small business owners (they come here from Michal's e-mails).
// Plain words, no tech terms. Two things make Michal different: a free preview first,
// and texts written from what the firm's own customers say in reviews.
const deliverables = [
  { what: "Na mobilu", detail: "Většina lidí vás hledá v telefonu. Web se tam dobře čte a telefon i e-mail jdou otevřít jedním klepnutím." },
  { what: "Rychlý", detail: "Načte se rychle i na mobilních datech, takže zákazník neodejde dřív, než uvidí, co děláte." },
  { what: "K nalezení", detail: "Služby a město napíšu tak, aby vás našel Google i Seznam, a web propojím s vaším profilem na Mapy.com." },
  { what: "Podle pravidel", detail: "Cookie lišta s tlačítkem „Odmítnout vše“, stránka o osobních údajích a IČO v patičce." },
];

export default function ForFirms() {
  return (
    <section id="pro-firmy" className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:py-28">
        <div className="max-w-2xl lg:col-span-5 lg:max-w-none">
          <h2 className="text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">
            Než se rozhodnete, uvidíte návrh.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Pošlu vám odkaz na návrh úvodní stránky vašeho webu. Zdarma a nezávazně. Když se vám
            nebude líbit, nic neplatíte.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Texty nepíšu z hlavy. Nejdřív si přečtu vaše recenze na Mapy.com a Googlu a na web
            napíšu to, za co vás zákazníci opravdu chválí.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Teď si buduji portfolio, proto první weby dělám za symbolickou cenu. Cenu vám řeknu
            předem.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={`mailto:${me.email}?subject=${encodeURIComponent("Návrh webu zdarma")}`}
              className="rounded-md bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-link"
            >
              Chci návrh zdarma
            </a>
            <a href={me.form} className="font-medium text-link underline decoration-2 underline-offset-[6px]">
              Vyplnit dotazník k webu
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h3 className="text-2xl font-semibold tracking-[-0.02em]">Co bude váš web umět</h3>
          <dl className="mt-5 divide-y divide-line border-y border-line">
            {deliverables.map((d) => (
              <div key={d.what} className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="font-semibold">{d.what}</dt>
                <dd className="leading-relaxed text-ink-soft">{d.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
