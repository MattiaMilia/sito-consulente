export default function Page() {
  const activityColumns = [
    {
      title: "Pianificazione e consulenza patrimoniale",
      items: [
        "Pianificazione e consulenza patrimoniale",
        "Protezione del capitale",
        "Analisi patrimoniale",
        "Analisi immobiliare",
      ],
    },
    {
      title: "Approcci di investimento",
      items: [
        "Portafogli di investimento personalizzati",
        "Gestione degli investimenti",
        "Costruzione dell’asset allocation",
        "Monitoraggio e ribilanciamento",
      ],
    },
    {
      title: "Strategie e servizi",
      items: [
        "Strategie di investimento",
        "Prestiti",
        "Servizi di private banking",
      ],
    },
  ];

  const benefits = [
    {
      icon: "🛒",
      title: "COSTI MINORI",
      text: "Grazie alla scelta di strumenti più efficienti si assiste a una riduzione dei costi, migliorando l’efficienza complessiva del patrimonio nel tempo.",
    },
    {
      icon: "⬇️",
      title: "RISCHI REALI INFERIORI",
      text: "Gli investimenti di qualità, se costruiti con metodo e diversificazione, possono offrire una struttura più solida rispetto a soluzioni meno ottimizzate.",
    },
    {
      icon: "📈",
      title: "RENDIMENTI SUPERIORI",
      text: "Corretta allocazione del portafoglio e minori costi contribuiscono ad aumentare l’efficienza dei risultati nel medio-lungo termine.",
    },
  ];

  const profiles = [
    {
      icon: "✦",
      title: "Focus sulla stabilità",
      subtitle: "Protezione e continuità patrimoniale",
      bullets: [
        "Approccio orientato alla tutela del patrimonio e alla coerenza nel tempo",
        "Adatto a chi desidera equilibrio, controllo del rischio e organizzazione del capitale",
      ],
    },
    {
      icon: "⬒",
      title: "Focus sul rendimento",
      subtitle: "Ricerca di crescita con struttura",
      bullets: [
        "Strategie orientate alla valorizzazione del patrimonio con gestione attenta della volatilità",
        "Possibilità di integrare esigenze di reddito periodico o obiettivi di medio-lungo termine",
      ],
    },
    {
      icon: "➤",
      title: "Focus su opportunità mirate",
      subtitle: "Selezione e personalizzazione avanzata",
      bullets: [
        "Portafogli semplici o evoluti costruiti intorno a preferenze specifiche del cliente",
        "Maggiore grado di personalizzazione per chi desidera una strategia più distintiva",
      ],
    },
  ];

  const assetAllocations = [
    {
      title: "Portafoglio Tesoreria",
      subtitle: "Profilo conservativo · 100% obbligazionario",
      description:
        "Pensato per chi privilegia stabilità, difesa del capitale e oscillazioni contenute.",
      value: "3-4%",
      equity: "0%",
      bonds: "100%",
      gradient: "conic-gradient(#152f74 0 100%, #dfeaec 0)",
    },
    {
      title: "Bilanciato 40/60",
      subtitle: "40% azionario · 60% obbligazionario",
      description:
        "Equilibrio tra crescita e prudenza, adatto a un profilo misurato con orizzonte medio-lungo.",
      value: "5-6%",
      equity: "40%",
      bonds: "60%",
      gradient: "conic-gradient(#31beb8 0 40%, #152f74 40% 100%, #dfeaec 0)",
    },
    {
      title: "Bilanciato 60/40",
      subtitle: "60% azionario · 40% obbligazionario",
      description:
        "Maggiore esposizione alla crescita mantenendo una componente difensiva importante.",
      value: "7-8%",
      equity: "60%",
      bonds: "40%",
      gradient: "conic-gradient(#31beb8 0 60%, #152f74 60% 100%, #dfeaec 0)",
    },
    {
      title: "Dinamico 80/20",
      subtitle: "80% azionario · 20% obbligazionario",
      description:
        "Per chi punta a una crescita più marcata ed è disposto ad accettare maggiore volatilità.",
      value: "9-11%",
      equity: "80%",
      bonds: "20%",
      gradient: "conic-gradient(#31beb8 0 80%, #152f74 80% 100%, #dfeaec 0)",
    },
    {
      title: "Aggressivo",
      subtitle: "100% azionario",
      description:
        "Portafoglio orientato alla massima crescita potenziale nel lungo periodo.",
      value: "12-16%",
      equity: "100%",
      bonds: "0%",
      gradient: "conic-gradient(#31beb8 0 100%, #dfeaec 0)",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <div className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex min-h-[84px] w-[min(calc(100%-44px),1220px)] items-center justify-between gap-6 max-md:flex-col max-md:items-start max-md:py-4">
          <a href="#home" className="flex flex-col gap-1">
            <span className="text-[1.15rem] font-bold tracking-[0.02em] text-[#0b2e4f]">
              Dott. Mattia Milia
            </span>
            <span className="text-[0.86rem] text-[#627b8f]">
              Consulenza Finanziaria per Privati, Famiglie e Imprese
            </span>
          </a>

          <nav className="flex flex-wrap items-center gap-6">
            <a href="#chi-siamo" className="text-[0.95rem] font-semibold text-[#0b2e4f]">
              Chi siamo
            </a>
            <a href="#soluzioni" className="text-[0.95rem] font-semibold text-[#0b2e4f]">
              Soluzioni
            </a>
            <a href="/persone-fisiche" className="text-[0.95rem] font-semibold text-[#0b2e4f]">
              Persone fisiche
            </a>
            <a href="/persone-giuridiche" className="text-[0.95rem] font-semibold text-[#0b2e4f]">
              Persone giuridiche
            </a>
            <a href="#attivita" className="text-[0.95rem] font-semibold text-[#0b2e4f]">
              Attività
            </a>
            <a href="#vantaggi-consulenza" className="text-[0.95rem] font-semibold text-[#0b2e4f]">
              Vantaggi
            </a>
            <a href="#asset-allocation" className="text-[0.95rem] font-semibold text-[#0b2e4f]">
              Asset allocation
            </a>
            <a href="#profili" className="text-[0.95rem] font-semibold text-[#0b2e4f]">
              Profili
            </a>
            <a href="#contatti" className="text-[0.95rem] font-semibold text-[#0b2e4f]">
              Contatti
            </a>
          </nav>
        </div>
      </div>

      <section
        id="home"
        className="border-b border-slate-200 bg-gradient-to-b from-white to-[#eef8fb] py-[92px] max-md:py-[74px]"
      >
        <div className="mx-auto grid w-[min(calc(100%-44px),1220px)] grid-cols-[1.08fr_0.92fr] gap-8 max-[1080px]:grid-cols-1">
          <div className="py-2.5">
            <span className="mb-4 inline-block text-[0.8rem] font-bold uppercase tracking-[0.14em] text-[#155e95]">
              Consulenza finanziaria professionale
            </span>
            <h1 className="mb-4 max-w-[12ch] text-[clamp(2.9rem,5vw,4.9rem)] font-normal leading-[1.12] text-[#0b2e4f]">
              Costruiamo soluzioni patrimoniali con metodo, visione e qualità.
            </h1>
            <p className="mb-7 max-w-[62ch] text-[1.08rem] leading-[1.58] text-[#627b8f]">
              Offro un servizio rivolto a persone fisiche e persone
              giuridiche, con un approccio istituzionale, personalizzato e attento alla
              protezione, crescita e organizzazione del patrimonio.
            </p>

            <div className="mb-8 flex flex-wrap gap-3.5">
              <a
                href="/persone-fisiche"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#0b2e4f] px-6 text-[0.95rem] font-bold text-white shadow-[0_20px_45px_rgba(11,46,79,0.10)] transition hover:-translate-y-[1px]"
              >
                Area persone fisiche
              </a>
              <a
                href="/persone-giuridiche"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[rgba(11,46,79,0.12)] bg-white px-6 text-[0.95rem] font-bold text-[#0b2e4f] transition hover:-translate-y-[1px]"
              >
                Area persone giuridiche
              </a>
            </div>

            <div className="grid grid-cols-3 gap-3.5 max-[1080px]:grid-cols-1">
              {[
                ["Patrimonio", "Tutela e valorizzazione attraverso una pianificazione coerente."],
                ["Investimenti", "Strategie allineate a obiettivi, profilo e orizzonte temporale."],
                ["Servizio elevato", "Relazione continuativa, chiarezza e monitoraggio costante."],
              ].map(([title, text]) => (
                <div
                  key={title}
                  className="rounded-[18px] border border-[rgba(11,46,79,0.12)] bg-white/90 p-[18px] shadow-[0_20px_45px_rgba(11,46,79,0.10)]"
                >
                  <strong className="mb-1.5 block text-base text-[#0b2e4f]">{title}</strong>
                  <span className="text-sm leading-[1.58] text-[#14314a]">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="relative flex min-h-full flex-col justify-end overflow-hidden rounded-[28px] bg-[#0b2e4f] text-white shadow-[0_24px_50px_rgba(11,46,79,0.18)]">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(8,25,42,0.05), rgba(8,25,42,0.72)), linear-gradient(135deg, #0b2e4f 0%, #155e95 50%, #54d3c2 100%)",
              }}
            />
            <div className="relative z-10 p-[34px]">
              <div className="mb-6 flex justify-center">
              <img
                src="/profile.jpg"
                alt="Mattia Milia"
                className="h-[340px] w-[340px] object-cover rounded-full border-4 border-white/30 shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
              />
            </div>
              <span className="mb-4 inline-block text-[0.8rem] font-bold uppercase tracking-[0.14em] text-white/75">
                Visione
              </span>
              <h3 className="mb-4 text-[1.5rem] font-normal leading-[1.12] text-white">
                Accompagno individui, famiglie e imprese verso obiettivi finanziari chiari, con soluzioni personalizzate e sostenibili nel tempo.
              </h3>
              <p className="m-0 text-white/85">
               Il mio approccio integra pianificazione strategica, gestione del rischio e valorizzazione del patrimonio, 
               con l’obiettivo di costruire non solo risultati concreti, ma anche serenità e controllo nelle decisioni finanziarie.
              </p>

              <div className="mt-6 grid gap-3.5">
                {[
                  [
                    "Per persone fisiche",
                    "Pianificazione, investimenti, previdenza e protezione del patrimonio.",
                  ],
                  [
                    "Per persone giuridiche",
                    "Liquidità aziendale, supporto strategico e advisory per imprenditori.",
                  ],
                  [
                    "Sfruttare soluzioni migliori e innovative",
                    "ETF, Fondi pensione e metodologie come pac e pic consentono un ottimizzazione del capitale.",
                  ],
                ].map(([title, text]) => (
                  <div key={title} className="border-t border-white/15 pt-3">
                    <strong className="mb-1 block font-normal text-white">{title}</strong>
                    <p className="m-0 text-white/80">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="chi-siamo" className="py-[82px]">
        <div className="mx-auto w-[min(calc(100%-44px),1220px)]">
          <div className="mb-[34px] max-w-[860px]">
            <span className="mb-4 inline-block text-[0.8rem] font-bold uppercase tracking-[0.14em] text-[#155e95]">
              Chi siamo
            </span>
            <h2 className="mb-4 text-[clamp(2rem,3vw,3.3rem)] font-normal leading-[1.12] text-[#0b2e4f]">
              Una consulenza fondata sulla centralità del cliente
            </h2>
            <p className="text-[1.03rem] text-[#627b8f]">
              Il affianco clienti privati, famiglie, imprenditori e
              società con un modello consulenziale che unisce rigore, chiarezza e visione
              strategica di lungo periodo.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 max-[1080px]:grid-cols-1">
            <div className="rounded-[22px] border border-[rgba(11,46,79,0.12)] bg-white p-[30px] shadow-[0_20px_45px_rgba(11,46,79,0.10)]">
              <h3 className="mb-4 text-[1.5rem] font-normal leading-[1.12] text-[#0b2e4f]">
                Un partner per le decisioni più rilevanti
              </h3>
              <p className="mb-4 text-[#627b8f]">
                Ogni percorso nasce da un’analisi approfondita della situazione patrimoniale
                e degli obiettivi del cliente. L’attività si sviluppa con ordine,
                riservatezza e attenzione concreta alla qualità del servizio.
              </p>
              <p className="text-[#627b8f]">
                La relazione viene costruita nel tempo per offrire continuità,
                aggiornamento e capacità di adattamento ai cambiamenti dei mercati e della
                vita personale o aziendale.
              </p>
            </div>

            <div className="relative min-h-[260px] overflow-hidden rounded-[22px] border border-[rgba(11,46,79,0.12)] bg-gradient-to-br from-[#0b2e4f] to-[#155e95] shadow-[0_20px_45px_rgba(11,46,79,0.10)]">
              <div
                className="absolute inset-0 opacity-90"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02)), radial-gradient(circle at 80% 20%, rgba(84,211,194,0.35), transparent 22%), radial-gradient(circle at 25% 75%, rgba(91,184,232,0.28), transparent 24%)",
                }}
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-[rgba(8,25,42,0.42)] p-[18px] text-white backdrop-blur-md">
                <strong className="mb-1 block">Approccio su misura</strong>
                <div>
                  Una consulenza che integra esigenze personali, familiari e
                  imprenditoriali in un’unica visione patrimoniale.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="soluzioni" className="border-y border-slate-200 bg-[#f4f9fc] py-[82px]">
        <div className="mx-auto w-[min(calc(100%-44px),1220px)]">
          <div className="overflow-hidden rounded-b-[24px] border border-[rgba(11,46,79,0.08)] bg-[#f6f8fa] shadow-[0_16px_32px_rgba(11,46,79,0.08)]">
            <div className="grid grid-cols-[1.1fr_0.9fr] gap-[34px] bg-gradient-to-b from-[#f8fbfd] to-[#f2f6f8] px-[42px] pb-7 pt-[42px] max-[1080px]:grid-cols-1 max-md:px-6">
              <div className="border-l-[6px] border-[#5bb8e8] pl-7 max-md:pl-5">
                <h2 className="mb-[18px] max-w-[11ch] text-[clamp(2rem,3vw,3.3rem)] font-normal leading-[1.12] text-[#0b2e4f]">
                  Le nostre soluzioni multi asset
                </h2>
                <p className="max-w-[24ch] text-base text-[#14314a]">
                  Diversificazione nei mercati finanziari globali, con soluzioni su misura
                  per esigenze private, familiari e professionali.
                </p>
              </div>

              <div className="grid content-start">
                {[
                  [
                    "Lei definisce l’obiettivo, noi lo realizziamo",
                    "Il percorso parte dall’ascolto delle sue priorità: protezione, crescita, reddito o continuità patrimoniale. Da qui costruiamo una soluzione coerente e monitorata nel tempo.",
                  ],
                  [
                    "La soluzione in sintesi",
                    "Portafogli diversificati, attenzione al rischio, selezione degli strumenti e visione di medio-lungo termine, con elevata personalizzazione.",
                  ],
                  [
                    "Scelga una soluzione adatta a lei",
                    "Ogni cliente viene accompagnato verso una struttura d’investimento compatibile con il proprio profilo, le preferenze e il contesto patrimoniale complessivo.",
                  ],
                ].map(([title, text], idx) => (
                  <details
                    key={title}
                    className="border-b border-[rgba(11,46,79,0.18)]"
                    open={idx === 0}
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[18px] text-base text-[#0b2e4f] [&::-webkit-details-marker]:hidden">
                      <span>{title}</span>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[1.3rem] text-[#155e95]">
                        ⌄
                      </span>
                    </summary>
                    <div className="max-w-[55ch] pb-[18px] text-[#627b8f]">{text}</div>
                  </details>
                ))}
              </div>
            </div>

            <div className="bg-[#eaf4f7] px-[42px] pb-[42px] pt-9 text-[1.02rem] text-[#14314a] max-md:px-6">
              Deleghi le decisioni di investimento quotidiane, la gestione del
              portafoglio e del rischio a un professionista, mantenendo la flessibilità di
              adattare il patrimonio alle sue preferenze e alle sue necessità nel tempo.
            </div>
          </div>
        </div>
      </section>

      <section id="vantaggi" className="py-[82px]">
        <div className="mx-auto w-[min(calc(100%-44px),1220px)]">
          <div className="mb-[26px]">
            <h2 className="mb-0 text-[clamp(2rem,3vw,3.3rem)] font-normal leading-[1.12] text-[#0b2e4f]">
              Lei stabilisce l’obiettivo, noi lo realizziamo
            </h2>
            <div className="mt-4 h-1.5 w-[120px] rounded-full bg-gradient-to-r from-[#5bb8e8] to-[#54d3c2]" />
          </div>

          <div className="grid grid-cols-3 gap-6 max-[1080px]:grid-cols-1">
            {[
              [
                "◎",
                "Capacità globali",
                "Investimenti costruiti con visione strategica internazionale, attenzione alla diversificazione e selezione coerente delle opportunità.",
              ],
              [
                "◌",
                "Competenza finanziaria",
                "Beneficia di una consulenza orientata alla gestione del portafoglio, all’analisi del rischio e alla scelta degli strumenti più adeguati.",
              ],
              [
                "◍",
                "Portafoglio diversificato",
                "Personalizziamo la struttura del portafoglio affinché rifletta le sue preferenze, le esigenze di liquidità e gli obiettivi patrimoniali.",
              ],
            ].map(([icon, title, text]) => (
              <div
                key={title}
                className="rounded-[22px] border border-[rgba(11,46,79,0.12)] bg-white p-[30px] shadow-[0_20px_45px_rgba(11,46,79,0.10)]"
              >
                <div className="mb-5 flex h-[94px] w-[94px] items-center justify-center rounded-full border-4 border-[#5bb8e8] bg-gradient-to-b from-white to-[#eef9fd] text-[2.2rem] text-[#0b2e4f]">
                  {icon}
                </div>
                <h3 className="mb-4 text-[1.5rem] font-normal leading-[1.12] text-[#0b2e4f]">
                  {title}
                </h3>
                <p className="text-[#627b8f]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="profili" className="border-y border-slate-200 bg-[#f4f9fc] py-[82px]">
        <div className="mx-auto w-[min(calc(100%-44px),1220px)]">
          <div className="mb-[34px] max-w-[860px]">
            <span className="mb-4 inline-block text-[0.8rem] font-bold uppercase tracking-[0.14em] text-[#155e95]">
              Profili di soluzione
            </span>
            <h2 className="mb-4 text-[clamp(2rem,3vw,3.3rem)] font-normal leading-[1.12] text-[#0b2e4f]">
              Le sue esigenze personali, preferenze e obiettivi finanziari definiscono la
              soluzione più adatta
            </h2>
          </div>
          <div className="mb-[30px] h-1.5 w-[120px] rounded-full bg-gradient-to-r from-[#5bb8e8] to-[#54d3c2]" />

          <div className="grid grid-cols-3 gap-6 max-[1080px]:grid-cols-1">
            {profiles.map((profile) => (
              <article
                key={profile.title}
                className="rounded-[22px] border border-[rgba(11,46,79,0.12)] bg-white p-[26px] shadow-[0_20px_45px_rgba(11,46,79,0.10)]"
              >
                <div className="mb-[18px] grid grid-cols-[90px_1fr] items-center gap-[18px] max-md:grid-cols-1">
                  <div className="flex h-[90px] w-[90px] items-center justify-center rounded-[22px] border border-[rgba(11,46,79,0.12)] bg-gradient-to-br from-[#eef9fd] to-[#eaf8f5] text-[2rem]">
                    {profile.icon}
                  </div>
                  <div>
                    <h4 className="mb-1 text-[1.25rem] font-normal text-[#0b2e4f]">
                      {profile.title}
                    </h4>
                    <div className="text-[#627b8f]">{profile.subtitle}</div>
                  </div>
                </div>
                <ul className="grid gap-3 pl-0">
                  {profile.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="relative list-none pl-5 text-[#14314a] before:absolute before:left-0 before:top-0 before:text-[1.2rem] before:leading-none before:text-[#155e95] before:content-['•']"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="attivita" className="border-y border-slate-200 bg-[#f4f9fc] py-[82px]">
        <div className="mx-auto grid w-[min(calc(100%-44px),1220px)] grid-cols-[1.05fr_1.95fr] gap-[30px] max-[1080px]:grid-cols-1">
          <div className="pr-[18px]">
            <span className="mb-4 inline-block text-[0.8rem] font-bold uppercase tracking-[0.18em] text-[#18b9c4]">
              Le nostre attività
            </span>
            <h2 className="mb-4 max-w-[7ch] text-[clamp(2rem,3vw,3.3rem)] font-normal leading-[1.12] text-[#0b2e4f]">
              Una consulenza personalizzata, costruita su misura.
            </h2>
            <p className="max-w-[30ch] text-[#627b8f]">
              Ogni percorso nasce da esigenze concrete e viene sviluppato con strumenti
              finanziari efficienti, una corretta pianificazione del rischio e una visione
              patrimoniale coerente nel tempo.
            </p>
          </div>

          <div className="grid grid-cols-3 max-[1080px]:grid-cols-1">
            {activityColumns.map((column, index) => (
              <div
                key={column.title}
                className={`px-7 py-1.5 ${
                  index < activityColumns.length - 1
                    ? "border-r border-[rgba(11,46,79,0.12)]"
                    : ""
                } max-[1080px]:border-r-0 max-[1080px]:px-0`}
              >
                <h3 className="mb-4 max-w-[12ch] text-[1.05rem] font-bold leading-[1.3] text-[#0b2e4f]">
                  {column.title}
                </h3>
                {column.items.map((item) => (
                  <a
                    key={item}
                    href="#contatti"
                    className="flex items-center justify-between gap-3 border-b border-[rgba(11,46,79,0.12)] py-[14px] text-[#14314a]"
                  >
                    <span>{item}</span>
                    <span className="text-[1.35rem] leading-none text-[#54d3c2]">+</span>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="vantaggi-consulenza" className="py-[82px]">
        <div className="mx-auto grid w-[min(calc(100%-44px),1220px)] grid-cols-[0.9fr_2.1fr] gap-[30px] max-[1080px]:grid-cols-1">
          <div>
            <span className="mb-4 inline-block text-[0.8rem] font-bold uppercase tracking-[0.18em] text-[#18b9c4]">
              I vantaggi
            </span>
            <h2 className="max-w-[7ch] text-[clamp(2rem,3vw,3.3rem)] font-normal leading-[1.12] text-[#0b2e4f]">
              I vantaggi dei nostri servizi di consulenza finanziaria
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-6 max-[1080px]:grid-cols-1">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="min-h-[320px] rounded-[30px] border border-[rgba(91,184,232,0.2)] bg-[#f7fbfd] p-8 shadow-[0_20px_45px_rgba(11,46,79,0.10)]"
              >
                <div className="mb-[22px] flex h-[82px] w-[82px] items-center justify-center rounded-full border-[1.5px] border-[#0b2e4f] bg-white text-[1.9rem]">
                  {benefit.icon}
                </div>
                <h3 className="mb-4 text-[1.05rem] font-bold tracking-[0.05em] text-[#0b2e4f]">
                  {benefit.title}
                </h3>
                <p className="text-[#627b8f]">{benefit.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="asset-allocation" className="border-y border-slate-200 bg-[#f4f9fc] py-[82px]">
        <div className="mx-auto w-[min(calc(100%-44px),1220px)]">
          <div className="mx-auto mb-[42px] max-w-[900px] text-center">
            <span className="mb-4 inline-block text-[0.8rem] font-bold uppercase tracking-[0.18em] text-[#18b9c4]">
              Portafogli modello
            </span>
            <h2 className="mb-4 text-[clamp(2rem,3vw,3.3rem)] font-normal leading-[1.12] text-[#0b2e4f]">
              Esempi di asset allocation
            </h2>
            <p className="mx-auto max-w-[780px] text-[#627b8f]">
              Una panoramica orientativa costruita per rendere immediata la lettura del
              profilo rischio/rendimento.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 max-[1080px]:grid-cols-1">
            {assetAllocations.map((item) => (
              <article
                key={item.title}
                className="rounded-[30px] border border-[rgba(11,46,79,0.12)] bg-[#fbfdfd] p-8 shadow-[0_20px_45px_rgba(11,46,79,0.10)]"
              >
                <h3 className="mb-[10px] text-[1.2rem] font-normal text-[#0b2e4f]">
                  {item.title}
                </h3>
                <span className="mb-[14px] block text-[#627b8f]">{item.subtitle}</span>
                <p className="mb-[22px] text-[#627b8f]">{item.description}</p>

                <div
                  className="relative mx-auto mb-6 grid h-[208px] w-[208px] place-items-center rounded-full"
                  style={{ background: item.gradient }}
                >
                  <div className="absolute inset-6 z-[1] rounded-full bg-white" />
                  <div className="relative z-[2] text-center">
                    <div className="mb-3 text-[1.05rem] font-bold leading-[1.15] text-[#0b2e4f]">
                      <strong className="block text-[1.2rem]">{item.value}</strong>
                      annuo
                    </div>
                    <span className="inline-block rounded-full bg-[#dff1ee] px-[18px] py-[10px] text-[0.78rem] font-bold tracking-[0.18em] text-[#128d93]">
                      RENDIMENTO INDICATIVO
                    </span>
                  </div>
                </div>

                <div className="grid gap-3">
                  <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#f1f6f8] px-4 py-[13px] text-[#0b2e4f]">
                    <div className="flex items-center gap-2.5">
                      <span className="h-3 w-3 rounded-full bg-[#31beb8]" />
                      <span>Azionario</span>
                    </div>
                    <strong>{item.equity}</strong>
                  </div>
                  <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#f1f6f8] px-4 py-[13px] text-[#0b2e4f]">
                    <div className="flex items-center gap-2.5">
                      <span className="h-3 w-3 rounded-full bg-[#152f74]" />
                      <span>Obbligazionario</span>
                    </div>
                    <strong>{item.bonds}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

 <section className="py-[82px]">
  <div className="mx-auto grid w-[min(calc(100%-44px),1220px)] grid-cols-2 gap-6 max-[1080px]:grid-cols-1">
    
    {/* SINISTRA */}
    <div className="rounded-[22px] border border-[rgba(11,46,79,0.12)] bg-white p-[30px] shadow-[0_20px_45px_rgba(11,46,79,0.10)]">
      <span className="mb-4 inline-block text-[0.8rem] font-bold uppercase tracking-[0.14em] text-[#155e95]">
        Servizi
      </span>
      <h2 className="mb-4 text-[clamp(2rem,3vw,3.3rem)] font-normal leading-[1.12] text-[#0b2e4f]">
        Servizi per persone fisiche e persone giuridiche
      </h2>
      <p className="text-[#627b8f]">
        Un’offerta ampia e professionale per rispondere a esigenze patrimoniali
        differenti, dalla pianificazione personale alla consulenza per imprese e
        imprenditori.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-[18px] max-md:grid-cols-1">
        
        <a
          href="/persone-fisiche"
          className="rounded-[18px] border border-[rgba(11,46,79,0.12)] bg-[#fbfeff] p-5 transition hover:-translate-y-[2px] hover:shadow-[0_20px_45px_rgba(11,46,79,0.10)]"
        >
          <h3 className="mb-4 text-[1.5rem] font-normal text-[#0b2e4f]">
            Persone fisiche
          </h3>
          <ul className="grid gap-3 pl-0">
            {[
              "Pianificazione finanziaria personalizzata",
              "Costruzione e revisione del portafoglio",
              "Pianificazione previdenziale",
              "Passaggio generazionale e tutela del patrimonio",
            ].map((item) => (
              <li
                key={item}
                className="list-none rounded-[14px] border border-[rgba(11,46,79,0.12)] bg-white px-[14px] py-[13px]"
              >
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-4 font-semibold text-[#155e95]">
            Vai alla pagina →
          </div>
        </a>

        <a
          href="/persone-giuridiche"
          className="rounded-[18px] border border-[rgba(11,46,79,0.12)] bg-[#fbfeff] p-5 transition hover:-translate-y-[2px] hover:shadow-[0_20px_45px_rgba(11,46,79,0.10)]"
        >
          <h3 className="mb-4 text-[1.5rem] font-normal text-[#0b2e4f]">
            Persone giuridiche
          </h3>
          <ul className="grid gap-3 pl-0">
            {[
              "Gestione della liquidità aziendale",
              "Pianificazione finanziaria per imprese",
              "Supporto all’imprenditore",
              "Consulenza in ottica di continuità e successione",
            ].map((item) => (
              <li
                key={item}
                className="list-none rounded-[14px] border border-[rgba(11,46,79,0.12)] bg-white px-[14px] py-[13px]"
              >
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-4 font-semibold text-[#155e95]">
            Vai alla pagina →
          </div>
        </a>

      </div>
    </div>

    {/* DESTRA - IMMAGINE */}
    <div className="relative overflow-hidden rounded-[22px] shadow-[0_20px_45px_rgba(11,46,79,0.15)] min-h-[640px]">
      
      {/* IMMAGINE */}
      <img
        src="/spiaggia.jpg"
        alt="Lifestyle consulenza finanziaria"
        className="h-full w-full object-cover"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

      {/* TESTO SOTTO */}
      <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/20 bg-[rgba(8,25,42,0.75)] p-[18px] text-white backdrop-blur-md">
        <strong className="mb-1 block">Aree dedicate del sito</strong>
        <div>
          Dalla home puoi accedere direttamente alle sezioni dedicate a persone
          fisiche e persone giuridiche, ognuna con servizi e contenuti specifici.
        </div>
      </div>

    </div>

  </div>
</section>

      <section className="py-[82px]">
        <div className="mx-auto w-[min(calc(100%-44px),1220px)]">
          <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#0b2e4f] via-[#155e95] to-[#54d3c2] p-[44px] shadow-[0_26px_54px_rgba(11,46,79,0.16)] max-md:p-6">
            <div
              className="absolute inset-0 opacity-[0.18]"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02)), radial-gradient(circle at 78% 18%, rgba(255,255,255,0.18), transparent 18%), radial-gradient(circle at 20% 80%, rgba(255,255,255,0.12), transparent 24%)",
              }}
            />
            <div className="relative z-[1]">
              <span className="mb-4 inline-block text-[0.8rem] font-bold uppercase tracking-[0.14em] text-white/80">
                Valore distintivo
              </span>
              <h2 className="mb-4 text-[clamp(2rem,3vw,3.3rem)] font-normal leading-[1.12] text-white">
                Un livello di servizio elevato, costruito sulla fiducia
              </h2>
              <p className="max-w-[78ch] text-white">
                Professionalità, riservatezza e capacità di interpretare con equilibrio
                esigenze private e aziendali. L’obiettivo è offrire una consulenza
                finanziaria chiara, autorevole e personalizzata, in grado di accompagnare il
                cliente nelle decisioni più importanti.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contatti" className="border-y border-slate-200 bg-[#f4f9fc] py-[82px]">
        <div className="mx-auto grid w-[min(calc(100%-44px),1220px)] grid-cols-[1.15fr_0.85fr] gap-6 max-[1080px]:grid-cols-1">
          <div className="rounded-[22px] border border-[rgba(11,46,79,0.12)] bg-white p-[30px] shadow-[0_20px_45px_rgba(11,46,79,0.10)]">
            <span className="mb-4 inline-block text-[0.8rem] font-bold uppercase tracking-[0.14em] text-[#155e95]">
              Contatti
            </span>
            <h2 className="mb-4 text-[clamp(2rem,3vw,3.3rem)] font-normal leading-[1.12] text-[#0b2e4f]">
              Richieda un incontro riservato
            </h2>
            <p className="text-[#627b8f]">
              Un primo confronto consente di comprendere obiettivi, priorità ed esigenze,
              così da valutare un percorso consulenziale realmente su misura.
            </p>
            <ul className="mt-[18px] grid gap-3 pl-0">
              {[
                ["Dott. Mattia Milia", "Consulente Finanziario"],
                ["Email", "info@mattiamilia.it"],
                ["Sede operativa", "Italia"],
              ].map(([label, value]) => (
                <li
                  key={label}
                  className="list-none rounded-[14px] border border-[rgba(11,46,79,0.12)] bg-[#fbfeff] px-[14px] py-[13px]"
                >
                  <strong>{label}</strong>
                  <br />
                  {value}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <a
                href="mailto:info@mattiamilia.it"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#0b2e4f] px-6 text-[0.95rem] font-bold text-white shadow-[0_20px_45px_rgba(11,46,79,0.10)] transition hover:-translate-y-[1px]"
              >
                Prenota un contatto
              </a>
            </div>
          </div>

          <div className="rounded-[22px] border border-[rgba(11,46,79,0.12)] bg-white p-[30px] shadow-[0_20px_45px_rgba(11,46,79,0.10)]">
            <h3 className="mb-4 text-[1.5rem] font-normal leading-[1.12] text-[#0b2e4f]">
              Messaggio istituzionale
            </h3>
            <p className="mb-4 text-[#627b8f]">
              La qualità della consulenza si misura nella capacità di ascoltare, interpretare
              e accompagnare. Per questo il servizio viene impostato con rigore, sobrietà e
              attenzione concreta agli obiettivi del cliente.
            </p>
            <p className="text-[#627b8f]">
              I dati di contatto presenti in questa demo sono segnaposto e possono essere
              sostituiti con quelli reali prima della pubblicazione.
            </p>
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