export default function PersoneGiuridichePage() {
  const servizi = [
    {
      title: "Liquidità aziendale",
      text: "Analisi e organizzazione della liquidità disponibile con attenzione a efficienza, flessibilità e coerenza con gli obiettivi dell'impresa.",
    },
    {
      title: "Pianificazione finanziaria",
      text: "Supporto nella definizione di una struttura finanziaria ordinata, leggibile e allineata ai bisogni della società.",
    },
    {
      title: "Supporto all'imprenditore",
      text: "Una visione coordinata tra patrimonio personale e aziendale, utile per dare maggiore continuità alle decisioni.",
    },
  ];

  const areeIntervento = [
    "Gestione della liquidità e degli investimenti corporate",
    "Supporto finanziario all'imprenditore",
    "Consulenza in ottica di continuità e successione",
    "Affiancamento nelle fasi di evoluzione aziendale",
    "Coordinamento con commercialisti e altri advisor",
  ];

  const metodo = [
    "Lettura della struttura finanziaria e degli obiettivi",
    "Definizione di priorità e proposta consulenziale",
    "Implementazione con approccio ordinato e misurabile",
    "Revisione nel tempo in base alle esigenze dell'impresa",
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
              Servizi per persone giuridiche
            </span>
            <h1 className="mb-4 max-w-[12ch] text-[clamp(2.7rem,5vw,4.8rem)] font-normal leading-[1.12] text-[#0b2e4f]">
              Consulenza finanziaria per imprese, società e imprenditori.
            </h1>
            <p className="max-w-[62ch] text-[1.08rem] text-[#627b8f]">
              Una pagina dedicata al mondo aziendale, pensata per affrontare
              esigenze di liquidità, pianificazione, continuità e supporto
              strategico in modo ordinato e professionale.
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

          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0b2e4f] to-[#155e95] shadow-[0_24px_50px_rgba(11,46,79,.16)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_18%,rgba(84,211,194,.22),transparent_22%),radial-gradient(circle_at_18%_78%,rgba(255,255,255,.12),transparent_26%),linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.01))]" />
            <div className="relative z-10 p-[34px] text-white max-md:p-6">
              <span className="mb-4 inline-block text-[0.78rem] font-bold uppercase tracking-[0.15em] text-white/80">
                A chi si rivolge
              </span>
              <h3 className="mb-4 text-[1.45rem] font-normal leading-[1.12] text-white">
                Imprese, studi professionali e patrimoni collegati all'attività
              </h3>
              <p className="text-white/90">
                Una consulenza che integra la prospettiva aziendale con quella
                dell'imprenditore, offrendo più coerenza nelle scelte.
              </p>
              <ul className="mt-4 list-disc pl-5 text-white/95">
                <li>Gestione della liquidità aziendale</li>
                <li>Supporto all'imprenditore</li>
                <li>Continuità e pianificazione finanziaria</li>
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
              Un supporto pensato per la complessità del contesto aziendale
            </h2>
            <p className="text-[#627b8f]">
              Soluzioni per organizzare le risorse finanziarie dell'impresa e
              accompagnare le decisioni strategiche più rilevanti.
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
              Temi centrali per la persona giuridica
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
              Analisi, strategia e monitoraggio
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
          <div className="rounded-[28px] bg-gradient-to-br from-[#0b2e4f] via-[#155e95] to-[#54d3c2] p-10 text-white shadow-[0_24px_50px_rgba(11,46,79,.16)] max-md:p-6">
            <span className="mb-4 inline-block text-[0.78rem] font-bold uppercase tracking-[0.15em] text-white/80">
              Valore
            </span>
            <h2 className="mb-4 text-[clamp(2rem,3vw,3.1rem)] font-normal leading-[1.12] text-white">
              Una consulenza che parla il linguaggio dell'impresa
            </h2>
            <p className="text-white/90">
              La pagina dedicata alle persone giuridiche trasmette struttura,
              affidabilità e capacità di supportare il cliente in un contesto più
              articolato, senza perdere chiarezza e personalizzazione.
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
              Richieda un confronto dedicato
            </h2>
            <p className="text-[#627b8f]">
              Un primo incontro consente di valutare esigenze aziendali,
              priorità e obiettivi legati all'impresa o all'attività
              professionale.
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
              fisiche per creare un piccolo sito con due pagine interne già
              pronte.
            </p>
            <div className="mt-4">
              <a
                href="/persone-fisiche"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#0b2e4f] px-[22px] font-bold text-white shadow-[0_18px_40px_rgba(11,46,79,.10)]"
              >
                Vai alla pagina persone fisiche
              </a>
            </div>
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