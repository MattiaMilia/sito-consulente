export default function PersoneFisichePage() {
  const servizi = [
    {
      title: "Pianificazione finanziaria",
      text: "Analisi della situazione patrimoniale e costruzione di un piano coerente con obiettivi di vita, orizzonte temporale e preferenze.",
    },
    {
      title: "Investimenti e portafoglio",
      text: "Selezione di soluzioni diversificate, con attenzione al rischio, alla crescita e alla coerenza complessiva del patrimonio.",
    },
    {
      title: "Previdenza e protezione",
      text: "Strumenti per organizzare il futuro, proteggere il capitale e affrontare con maggiore serenità i cambiamenti nel tempo.",
    },
  ];

  const areeIntervento = [
    "Costruzione e revisione del portafoglio",
    "Pianificazione previdenziale",
    "Passaggio generazionale",
    "Tutela e organizzazione del patrimonio",
    "Coordinamento con professionisti di fiducia",
  ];

  const metodo = [
    "Analisi iniziale e definizione delle priorità",
    "Proposta strategica personalizzata",
    "Implementazione ordinata delle soluzioni",
    "Monitoraggio periodico e aggiornamento costante",
  ];

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex min-h-20 w-[min(calc(100%-40px),1180px)] items-center justify-between gap-5 max-md:flex-col max-md:items-start max-md:py-4">
          <div>
            <div className="text-[1.1rem] font-bold text-[#0b2e4f]">
              Dott. Mattia Milia
            </div>
            <div className="text-[0.85rem] text-[#627b8f]">
              Consulenza Finanziaria per Privati, Famiglie e Imprese
            </div>
          </div>

          <nav className="flex flex-wrap gap-[22px]">
            <a href="/" className="text-[0.95rem] font-semibold text-[#0b2e4f]">
              Home
            </a>
            <a
              href="/persone-fisiche"
              className="text-[0.95rem] font-semibold text-[#0b2e4f]"
            >
              Persone fisiche
            </a>
            <a
              href="/persone-giuridiche"
              className="text-[0.95rem] font-semibold text-[#0b2e4f]"
            >
              Persone giuridiche
            </a>
          </nav>
        </div>
      </header>

      <section className="bg-gradient-to-b from-white to-[#eef8fb] py-[86px] max-md:py-16">
        <div className="mx-auto grid w-[min(calc(100%-40px),1180px)] grid-cols-[1.08fr_.92fr] gap-7 max-[980px]:grid-cols-1">
          <div>
            <span className="mb-4 inline-block text-[0.78rem] font-bold uppercase tracking-[0.15em] text-[#155e95]">
              Servizi per persone fisiche
            </span>
            <h1 className="mb-4 max-w-[12ch] text-[clamp(2.7rem,5vw,4.8rem)] font-normal leading-[1.12] text-[#0b2e4f]">
              Soluzioni patrimoniali dedicate alla persona e alla famiglia.
            </h1>
            <p className="max-w-[62ch] text-[1.08rem] text-[#627b8f]">
              Un percorso di consulenza pensato per chi desidera proteggere,
              organizzare e valorizzare il proprio patrimonio con una visione
              chiara, personalizzata e di lungo periodo.
            </p>

            <div className="mt-6 flex flex-wrap gap-3.5">
              <a
                href="#servizi"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#0b2e4f] px-[22px] font-bold text-white shadow-[0_18px_40px_rgba(11,46,79,.10)]"
              >
                Scopri i servizi
              </a>
              <a
                href="#contatti"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[rgba(11,46,79,.12)] bg-white px-[22px] font-bold text-[#0b2e4f]"
              >
                Contattami
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0b2e4f] via-[#155e95] to-[#54d3c2] shadow-[0_24px_50px_rgba(11,46,79,.16)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,.18),transparent_20%),radial-gradient(circle_at_20%_80%,rgba(255,255,255,.12),transparent_26%),linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.02))]" />
            <div className="relative z-10 p-[34px] text-white max-md:p-6">
              <span className="mb-4 inline-block text-[0.78rem] font-bold uppercase tracking-[0.15em] text-white/80">
                A chi si rivolge
              </span>
              <h3 className="mb-4 text-[1.45rem] font-normal leading-[1.12] text-white">
                Privati, famiglie e patrimoni da pianificare con attenzione
              </h3>
              <p className="text-white/90">
                L'obiettivo è costruire una relazione consulenziale stabile,
                capace di accompagnare il cliente nelle decisioni più importanti.
              </p>
              <ul className="mt-4 list-disc pl-5 text-white/95">
                <li>Pianificazione finanziaria personale</li>
                <li>Tutela del patrimonio familiare</li>
                <li>Previdenza e obiettivi futuri</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="servizi" className="py-[78px]">
        <div className="mx-auto w-[min(calc(100%-40px),1180px)]">
          <div className="mb-[30px] max-w-[820px]">
            <span className="mb-4 inline-block text-[0.78rem] font-bold uppercase tracking-[0.15em] text-[#155e95]">
              Servizi
            </span>
            <h2 className="mb-4 text-[clamp(2rem,3vw,3.1rem)] font-normal leading-[1.12] text-[#0b2e4f]">
              Una consulenza costruita intorno alle sue esigenze
            </h2>
            <p className="text-[#627b8f]">
              Ogni soluzione nasce dall'ascolto, dalla valutazione del profilo e
              dalla definizione di obiettivi concreti.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 max-[980px]:grid-cols-1">
            {servizi.map((servizio) => (
              <div
                key={servizio.title}
                className="rounded-[22px] border border-[rgba(11,46,79,.12)] bg-white p-[30px] shadow-[0_18px_40px_rgba(11,46,79,.10)]"
              >
                <h3 className="mb-4 text-[1.45rem] font-normal text-[#0b2e4f]">
                  {servizio.title}
                </h3>
                <p className="text-[#627b8f]">{servizio.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#f4f9fc] py-[78px]">
        <div className="mx-auto grid w-[min(calc(100%-40px),1180px)] grid-cols-2 gap-6 max-[980px]:grid-cols-1">
          <div className="rounded-[22px] border border-[rgba(11,46,79,.12)] bg-white p-[30px] shadow-[0_18px_40px_rgba(11,46,79,.10)]">
            <span className="mb-4 inline-block text-[0.78rem] font-bold uppercase tracking-[0.15em] text-[#155e95]">
              Aree di intervento
            </span>
            <h2 className="mb-4 text-[clamp(2rem,3vw,3.1rem)] font-normal leading-[1.12] text-[#0b2e4f]">
              Temi centrali per il cliente privato
            </h2>
            <ul className="list-disc pl-5 text-[#14314a]">
              {areeIntervento.map((item) => (
                <li key={item} className="mt-2 first:mt-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[22px] border border-[rgba(11,46,79,.12)] bg-white p-[30px] shadow-[0_18px_40px_rgba(11,46,79,.10)]">
            <span className="mb-4 inline-block text-[0.78rem] font-bold uppercase tracking-[0.15em] text-[#155e95]">
              Metodo
            </span>
            <h2 className="mb-4 text-[clamp(2rem,3vw,3.1rem)] font-normal leading-[1.12] text-[#0b2e4f]">
              Un approccio chiaro e continuativo
            </h2>
            <ul className="list-disc pl-5 text-[#14314a]">
              {metodo.map((item) => (
                <li key={item} className="mt-2 first:mt-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-[78px]">
        <div className="mx-auto w-[min(calc(100%-40px),1180px)]">
          <div className="rounded-[28px] bg-gradient-to-br from-[#0b2e4f] to-[#155e95] p-10 text-white shadow-[0_24px_50px_rgba(11,46,79,.16)] max-md:p-6">
            <span className="mb-4 inline-block text-[0.78rem] font-bold uppercase tracking-[0.15em] text-white/80">
              Valore
            </span>
            <h2 className="mb-4 text-[clamp(2rem,3vw,3.1rem)] font-normal leading-[1.12] text-white">
              Un supporto professionale per decisioni patrimoniali consapevoli
            </h2>
            <p className="text-white/90">
              La consulenza per persone fisiche mette al centro ascolto, fiducia,
              personalizzazione e continuità, con l'obiettivo di dare struttura
              alle scelte finanziarie e serenità alla pianificazione del futuro.
            </p>
          </div>
        </div>
      </section>

      <section id="contatti" className="border-y border-slate-200 bg-[#f4f9fc] py-[78px]">
        <div className="mx-auto grid w-[min(calc(100%-40px),1180px)] grid-cols-2 gap-6 max-[980px]:grid-cols-1">
          <div className="rounded-[22px] border border-[rgba(11,46,79,.12)] bg-white p-[30px] shadow-[0_18px_40px_rgba(11,46,79,.10)]">
            <span className="mb-4 inline-block text-[0.78rem] font-bold uppercase tracking-[0.15em] text-[#155e95]">
              Contatti
            </span>
            <h2 className="mb-4 text-[clamp(2rem,3vw,3.1rem)] font-normal leading-[1.12] text-[#0b2e4f]">
              Richieda un incontro riservato
            </h2>
            <p className="text-[#627b8f]">
              Un primo confronto consente di comprendere obiettivi, priorità ed
              esigenze personali o familiari.
            </p>

            <div className="mt-5 grid gap-3">
              {[
                ["Dott. Mattia Milia", "Consulente Finanziario"],
                ["Email", "info@mattiamilia.it"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-[14px] border border-[rgba(11,46,79,.12)] bg-[#fbfeff] px-4 py-[14px]"
                >
                  <strong>{label}</strong>
                  <br />
                  {value}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[22px] border border-[rgba(11,46,79,.12)] bg-white p-[30px] shadow-[0_18px_40px_rgba(11,46,79,.10)]">
            <h3 className="mb-4 text-[1.45rem] font-normal text-[#0b2e4f]">
              Navigazione
            </h3>
            <p className="text-[#627b8f]">
              Questa pagina è collegata alla sezione dedicata alle persone
              giuridiche per creare un piccolo sito già strutturato.
            </p>
            <div className="mt-4">
              <a
                href="/persone-giuridiche"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#0b2e4f] px-[22px] font-bold text-white shadow-[0_18px_40px_rgba(11,46,79,.10)]"
              >
                Vai alla pagina persone giuridiche
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="calcolatori" className="border-y border-slate-200 bg-[#f4f9fc] py-[78px]">
  <div className="mx-auto w-[min(calc(100%-40px),1180px)]">
    <div className="mb-[30px] max-w-[820px]">
      <span className="mb-4 inline-block text-[0.78rem] font-bold uppercase tracking-[0.15em] text-[#155e95]">
        Calcolatori
      </span>
      <h2 className="mb-4 text-[clamp(2rem,3vw,3.1rem)] font-normal leading-[1.12] text-[#0b2e4f]">
        Strumenti utili per persone fisiche
      </h2>
      <p className="text-[#627b8f]">
        Una selezione di strumenti pratici per simulare scenari utili alla pianificazione
        personale, previdenziale e finanziaria.
      </p>
    </div>

    <div className="grid grid-cols-3 gap-6 max-[980px]:grid-cols-1">
      <a
        href="/calcolatori/isee.html"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-[22px] border border-[rgba(11,46,79,.12)] bg-white p-[30px] shadow-[0_18px_40px_rgba(11,46,79,.10)] transition hover:-translate-y-[2px]"
      >
        <span className="mb-3 inline-block rounded-full bg-[#e9f6fd] px-3 py-1 text-[0.78rem] font-bold text-[#155e95]">
          Calcolatore
        </span>
        <h3 className="mb-4 text-[1.45rem] font-normal text-[#0b2e4f]">
          ISEE
        </h3>
        <p className="text-[#627b8f]">
          Simulatore orientativo per stimare l’ISEE e avere una prima visione della
          situazione economica del nucleo familiare.
        </p>
        <div className="mt-5 font-semibold text-[#155e95]">
          Apri il calcolatore →
        </div>
      </a>

      <a
        href="/calcolatori/pac.html"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-[22px] border border-[rgba(11,46,79,.12)] bg-white p-[30px] shadow-[0_18px_40px_rgba(11,46,79,.10)] transition hover:-translate-y-[2px]"
      >
        <span className="mb-3 inline-block rounded-full bg-[#e9f6fd] px-3 py-1 text-[0.78rem] font-bold text-[#155e95]">
          Calcolatore
        </span>
        <h3 className="mb-4 text-[1.45rem] font-normal text-[#0b2e4f]">
          Piano di accumulo
        </h3>
        <p className="text-[#627b8f]">
          Strumento utile per simulare l’evoluzione di un PAC nel tempo e valutare con
          maggiore chiarezza un percorso di accumulo graduale.
        </p>
        <div className="mt-5 font-semibold text-[#155e95]">
          Apri il calcolatore →
        </div>
      </a>

      <a
        href="/calcolatori/fondo-pensione.html"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-[22px] border border-[rgba(11,46,79,.12)] bg-white p-[30px] shadow-[0_18px_40px_rgba(11,46,79,.10)] transition hover:-translate-y-[2px]"
      >
        <span className="mb-3 inline-block rounded-full bg-[#e9f6fd] px-3 py-1 text-[0.78rem] font-bold text-[#155e95]">
          Calcolatore
        </span>
        <h3 className="mb-4 text-[1.45rem] font-normal text-[#0b2e4f]">
          Fondo pensione
        </h3>
        <p className="text-[#627b8f]">
          Simulatore per avere una prima indicazione sulla previdenza complementare e sul
          possibile montante costruibile nel tempo.
        </p>
        <div className="mt-5 font-semibold text-[#155e95]">
          Apri il calcolatore →
        </div>
      </a>
    </div>
  </div>
</section>

      <footer className="bg-[#0b2e4f] py-[34px] text-[0.94rem] text-white/80">
  <div className="mx-auto flex w-[min(calc(100%-44px),1220px)] flex-wrap items-center justify-between gap-4">

    <span>© 2026 Dott. Mattia Milia · Consulenza Finanziaria</span>

    <div className="flex items-center gap-6">

      {/* INSTAGRAM */}
      <a
        href="https://www.instagram.com/mattiamilia.cf/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-white/80 transition hover:text-white"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20">
          📷
        </span>
        <span className="hidden md:inline">Instagram</span>
      </a>

      <span>Tutti i diritti riservati</span>

    </div>
  </div>
</footer>
    </main>
  );
}