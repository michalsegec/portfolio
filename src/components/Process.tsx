// How it goes, in the order it really happens, so numbering the steps is fine here.
// Written for a business owner: no tech words.
const steps = [
  { title: "Napíšete mi", text: "Stačí pár vět: co děláte a kde. Odpovím do 24 hodin." },
  { title: "Návrh zdarma", text: "Pošlu vám odkaz na návrh úvodní stránky. Můžete ho otevřít v telefonu a ukázat ho doma nebo kolegům." },
  { title: "Dokončení", text: "Doplníme vaše fotky a údaje. Web vyzkouším na mobilu i na počítači a změřím, jak rychle se načítá." },
  { title: "Spuštění", text: "Web dám na vaši doménu. Když se později změní telefon nebo ceník, je oprava online za pár minut." },
];

export default function Process() {
  return (
    <section className="border-t border-line bg-paper-deep/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <h2 className="text-3xl leading-tight font-semibold tracking-[-0.025em] sm:text-4xl">Jak to probíhá</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-ink pt-5">
              <span aria-hidden="true" className="text-sm font-semibold text-link">
                {i + 1}
              </span>
              <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
