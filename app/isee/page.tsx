"use client";

import { useMemo, useState } from "react";

type CasaTipo = "proprieta" | "affitto";

type FormData = {
  componenti: number;
  figli: number;
  figliMinorenni: number;
  figliSotto3: number;
  figliDisabili: number;
  casaTipo: CasaTipo;
  canoneAnnuale: number;
  valoreCatastaleCasa: number;
  mutuoCasa: number;
  altriImmobili: number;
  mutuoAltriImmobili: number;
  depositi: number;
  altroMobiliare: number;
  titoliStato: number;
  fondiPensione: number;
  redditoDipendente: number;
  redditoAutonomo: number;
  redditoPensione: number;
};

const initialData: FormData = {
  componenti: 4,
  figli: 2,
  figliMinorenni: 1,
  figliSotto3: 0,
  figliDisabili: 0,
  casaTipo: "proprieta",
  canoneAnnuale: 8000,
  valoreCatastaleCasa: 200000,
  mutuoCasa: 100000,
  altriImmobili: 150000,
  mutuoAltriImmobili: 50000,
  depositi: 20000,
  altroMobiliare: 30000,
  titoliStato: 10000,
  fondiPensione: 5000,
  redditoDipendente: 35000,
  redditoAutonomo: 0,
  redditoPensione: 0,
};

const euro = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
});

const num = new Intl.NumberFormat("it-IT", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function scalaBase(componenti: number) {
  if (componenti <= 1) return 1.0;
  if (componenti === 2) return 1.57;
  if (componenti === 3) return 2.04;
  if (componenti === 4) return 2.46;
  if (componenti === 5) return 2.85;
  return 2.85 + (componenti - 5) * 0.35;
}

export default function IseePage() {
  const [form, setForm] = useState<FormData>(initialData);

  const result = useMemo(() => {
    const componenti = Math.max(1, Math.round(form.componenti));
    const figli = Math.round(form.figli);
    const figliMinorenni = Math.round(form.figliMinorenni);
    const figliSotto3 = Math.round(form.figliSotto3);
    const figliDisabili = Math.round(form.figliDisabili);

    const franchigiaDipendente = Math.min(form.redditoDipendente * 0.2, 3000);
    const franchigiaPensione = form.redditoPensione * 0.2;
    const redditoFigurativo = form.altroMobiliare * 0.035;

    const redditiNetti =
      Math.max(0, form.redditoDipendente - franchigiaDipendente) +
      form.redditoAutonomo +
      Math.max(0, form.redditoPensione - franchigiaPensione);

    let patrimonioPrimaCasaNetto = 0;
    let franchigiaPrimaCasa = 0;

    if (form.casaTipo === "proprieta") {
      patrimonioPrimaCasaNetto = Math.max(
        0,
        form.valoreCatastaleCasa - form.mutuoCasa
      );
      franchigiaPrimaCasa = Math.min(52500, patrimonioPrimaCasaNetto);
    }

    const patrimonioAltriImmobiliNetto = Math.max(
      0,
      form.altriImmobili - form.mutuoAltriImmobili
    );

    const immobiliareNetto =
      Math.max(0, patrimonioPrimaCasaNetto - franchigiaPrimaCasa) +
      patrimonioAltriImmobiliNetto;

    const franchigiaDepositi = 6000;
    const depositiNetti = Math.max(0, form.depositi - franchigiaDepositi);
    const titoliStatoNetti = Math.max(0, form.titoliStato - 50000);

    const mobiliareNetto =
      depositiNetti +
      form.altroMobiliare +
      titoliStatoNetti +
      form.fondiPensione;

    const isr = redditiNetti + redditoFigurativo;
    const isp = immobiliareNetto + mobiliareNetto;
    const ise = isr + isp * 0.2;

    let scala = scalaBase(componenti);
    scala += figliDisabili * 0.5;
    if (figli >= 5) scala += 0.5;
    else if (figli === 4) scala += 0.35;
    else if (figli === 3) scala += 0.2;
    if (figliMinorenni > 0) scala += 0.2;
    if (figliSotto3 > 0) scala += 0.1;

    const isee = scala > 0 ? ise / scala : 0;

    const franchigieTotali =
      franchigiaDipendente +
      franchigiaPensione +
      franchigiaPrimaCasa +
      franchigiaDepositi +
      Math.min(form.titoliStato, 50000);

    const summaryText =
      isee === 0
        ? "Inserisci i dati del tuo nucleo per ottenere una stima."
        : `ISEE stimato per un nucleo di ${componenti} componenti con scala di equivalenza pari a ${num.format(
            scala
          )}.`;

    return {
      isee,
      ise,
      scala,
      isr,
      isp,
      redditoFigurativo,
      immobiliareNetto,
      mobiliareNetto,
      franchigieTotali,
      summaryText,
    };
  }, [form]);

  function updateNumber<K extends keyof FormData>(key: K, value: string) {
    setForm((prev) => ({
      ...prev,
      [key]: Math.max(0, Number(value) || 0),
    }));
  }

  function resetForm() {
    setForm(initialData);
  }

  const inputClassName =
    "w-full rounded-xl border border-[#cfd6e3] bg-white px-[14px] py-3 text-[0.98rem] text-[#1f2937] outline-none transition focus:border-[#2563eb] focus:ring-4 focus:ring-[rgba(37,99,235,0.12)]";

  const sectionClassName =
    "mb-4 rounded-2xl border border-[#e5e7eb] bg-[#fcfdff] p-[18px]";

  const cardClassName =
    "rounded-[18px] border border-[#e5e7eb] bg-white shadow-[0_10px_30px_rgba(15,23,42,0.08)]";

  return (
    <main className="min-h-screen bg-[#f6f8fb] text-[#1f2937]">
      <div className="mx-auto w-[min(1180px,calc(100%-32px))] px-0 pb-12 pt-7 max-md:w-[min(100%-20px,1180px)]">
        <section className="mb-6 rounded-[28px] bg-gradient-to-br from-[#1d4ed8] via-[#2563eb] to-[#3b82f6] p-[30px] text-white shadow-[0_10px_30px_rgba(15,23,42,0.08)] max-md:p-[18px]">
          <h1 className="mb-[10px] text-[clamp(2rem,4vw,3rem)] leading-[1.05]">
            Calcolatore ISEE 2025
          </h1>
          <p className="max-w-[820px] text-[1.04rem] text-white/90">
            Calcola gratuitamente il tuo ISEE stimato inserendo i dati del nucleo
            familiare, dell&apos;abitazione, del patrimonio e dei redditi. Il
            risultato si aggiorna automaticamente e segue le regole
            semplificate che hai indicato.
          </p>
        </section>

        <div className="grid grid-cols-[1.2fr_0.8fr] gap-[22px] max-[980px]:grid-cols-1">
          <section className={`${cardClassName} p-[22px] max-md:p-[18px]`}>
            <div className={sectionClassName}>
              <h2 className="mb-[14px] text-[1.15rem] font-semibold">
                Composizione Nucleo Familiare
              </h2>
              <div className="grid grid-cols-2 gap-[14px] max-[720px]:grid-cols-1">
                <Field
                  label="Componenti del nucleo"
                  hint="Es. 4"
                  input={
                    <input
                      className={inputClassName}
                      type="number"
                      min={1}
                      step={1}
                      value={form.componenti}
                      onChange={(e) =>
                        updateNumber("componenti", e.target.value)
                      }
                    />
                  }
                />
                <Field
                  label="Figli"
                  hint="Es. 2"
                  input={
                    <input
                      className={inputClassName}
                      type="number"
                      min={0}
                      step={1}
                      value={form.figli}
                      onChange={(e) => updateNumber("figli", e.target.value)}
                    />
                  }
                />
                <Field
                  label="Figli minorenni"
                  hint="Es. 1"
                  input={
                    <input
                      className={inputClassName}
                      type="number"
                      min={0}
                      step={1}
                      value={form.figliMinorenni}
                      onChange={(e) =>
                        updateNumber("figliMinorenni", e.target.value)
                      }
                    />
                  }
                />
                <Field
                  label="Figli sotto i 3 anni"
                  hint="Es. 0"
                  input={
                    <input
                      className={inputClassName}
                      type="number"
                      min={0}
                      step={1}
                      value={form.figliSotto3}
                      onChange={(e) =>
                        updateNumber("figliSotto3", e.target.value)
                      }
                    />
                  }
                />
                <Field
                  label="Figli disabili"
                  hint="Es. 0"
                  input={
                    <input
                      className={inputClassName}
                      type="number"
                      min={0}
                      step={1}
                      value={form.figliDisabili}
                      onChange={(e) =>
                        updateNumber("figliDisabili", e.target.value)
                      }
                    />
                  }
                />
              </div>
            </div>

            <div className={sectionClassName}>
              <h2 className="mb-[14px] text-[1.15rem] font-semibold">
                Casa di Abitazione
              </h2>
              <div className="grid grid-cols-2 gap-[14px] max-[720px]:grid-cols-1">
                <Field
                  label="Casa di abitazione"
                  input={
                    <select
                      className={inputClassName}
                      value={form.casaTipo}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          casaTipo: e.target.value as CasaTipo,
                        }))
                      }
                    >
                      <option value="proprieta">Proprietà</option>
                      <option value="affitto">Affitto</option>
                    </select>
                  }
                />
                <Field
                  label="Canone annuale"
                  hint="Usato solo se vivi in affitto"
                  input={
                    <input
                      className={inputClassName}
                      type="number"
                      min={0}
                      step="0.01"
                      value={form.canoneAnnuale}
                      onChange={(e) =>
                        updateNumber("canoneAnnuale", e.target.value)
                      }
                    />
                  }
                />
                <Field
                  label="Valore catastale"
                  hint="Usato solo se vivi in proprietà"
                  input={
                    <input
                      className={inputClassName}
                      type="number"
                      min={0}
                      step="0.01"
                      value={form.valoreCatastaleCasa}
                      onChange={(e) =>
                        updateNumber("valoreCatastaleCasa", e.target.value)
                      }
                    />
                  }
                />
                <Field
                  label="Quota capitale residua mutuo"
                  input={
                    <input
                      className={inputClassName}
                      type="number"
                      min={0}
                      step="0.01"
                      value={form.mutuoCasa}
                      onChange={(e) =>
                        updateNumber("mutuoCasa", e.target.value)
                      }
                    />
                  }
                />
              </div>
            </div>

            <div className={sectionClassName}>
              <h2 className="mb-[14px] text-[1.15rem] font-semibold">
                Altri Immobili
              </h2>
              <div className="grid grid-cols-2 gap-[14px] max-[720px]:grid-cols-1">
                <Field
                  label="Valore catastale altri immobili"
                  hint="Seconde case, terreni, quote di comproprietà"
                  input={
                    <input
                      className={inputClassName}
                      type="number"
                      min={0}
                      step="0.01"
                      value={form.altriImmobili}
                      onChange={(e) =>
                        updateNumber("altriImmobili", e.target.value)
                      }
                    />
                  }
                />
                <Field
                  label="Quota capitale residua mutuo altri immobili"
                  input={
                    <input
                      className={inputClassName}
                      type="number"
                      min={0}
                      step="0.01"
                      value={form.mutuoAltriImmobili}
                      onChange={(e) =>
                        updateNumber("mutuoAltriImmobili", e.target.value)
                      }
                    />
                  }
                />
              </div>
            </div>

            <div className={sectionClassName}>
              <h2 className="mb-[14px] text-[1.15rem] font-semibold">
                Patrimonio Mobiliare
              </h2>
              <div className="grid grid-cols-2 gap-[14px] max-[720px]:grid-cols-1">
                <Field
                  label="Depositi e conti correnti"
                  hint="Es. 20.000"
                  input={
                    <input
                      className={inputClassName}
                      type="number"
                      min={0}
                      step="0.01"
                      value={form.depositi}
                      onChange={(e) =>
                        updateNumber("depositi", e.target.value)
                      }
                    />
                  }
                />
                <Field
                  label="Altre forme di patrimonio mobiliare"
                  hint="Azioni, fondi, ETF, gestioni"
                  input={
                    <input
                      className={inputClassName}
                      type="number"
                      min={0}
                      step="0.01"
                      value={form.altroMobiliare}
                      onChange={(e) =>
                        updateNumber("altroMobiliare", e.target.value)
                      }
                    />
                  }
                />
                <Field
                  label="Denaro in titoli di Stato italiani"
                  hint="Franchigia fino a €50.000"
                  input={
                    <input
                      className={inputClassName}
                      type="number"
                      min={0}
                      step="0.01"
                      value={form.titoliStato}
                      onChange={(e) =>
                        updateNumber("titoliStato", e.target.value)
                      }
                    />
                  }
                />
                <Field
                  label="Denaro in fondi pensione"
                  input={
                    <input
                      className={inputClassName}
                      type="number"
                      min={0}
                      step="0.01"
                      value={form.fondiPensione}
                      onChange={(e) =>
                        updateNumber("fondiPensione", e.target.value)
                      }
                    />
                  }
                />
              </div>
            </div>

            <div className={sectionClassName}>
              <h2 className="mb-[14px] text-[1.15rem] font-semibold">
                Redditi
              </h2>
              <div className="grid grid-cols-2 gap-[14px] max-[720px]:grid-cols-1">
                <Field
                  label="Reddito imponibile da lavoro dipendente"
                  input={
                    <input
                      className={inputClassName}
                      type="number"
                      min={0}
                      step="0.01"
                      value={form.redditoDipendente}
                      onChange={(e) =>
                        updateNumber("redditoDipendente", e.target.value)
                      }
                    />
                  }
                />
                <Field
                  label="Reddito imponibile lavoro autonomo"
                  input={
                    <input
                      className={inputClassName}
                      type="number"
                      min={0}
                      step="0.01"
                      value={form.redditoAutonomo}
                      onChange={(e) =>
                        updateNumber("redditoAutonomo", e.target.value)
                      }
                    />
                  }
                />
                <Field
                  label="Reddito imponibile da pensione"
                  input={
                    <input
                      className={inputClassName}
                      type="number"
                      min={0}
                      step="0.01"
                      value={form.redditoPensione}
                      onChange={(e) =>
                        updateNumber("redditoPensione", e.target.value)
                      }
                    />
                  }
                />
              </div>
            </div>

            <div className="mt-2 flex flex-wrap gap-3">
              <button
                type="button"
                className="rounded-full bg-[#2563eb] px-5 py-[13px] text-[0.98rem] font-bold text-white"
              >
                Calcolo automatico attivo
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="rounded-full bg-[#eef2ff] px-5 py-[13px] text-[0.98rem] font-bold text-[#1e3a8a]"
              >
                Azzera
              </button>
            </div>

            <div className="mt-[18px] rounded-[18px] border border-[#dbeafe] bg-gradient-to-b from-[#eff6ff] to-white p-[22px]">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#dbeafe] px-3 py-2 text-[0.88rem] font-bold text-[#1d4ed8]">
                Stima simulata
              </div>
              <div className="mb-2 text-[clamp(2rem,4vw,2.8rem)] font-extrabold leading-none">
                {euro.format(result.isee)}
              </div>
              <div>{result.summaryText}</div>

              <div className="mt-[18px] grid grid-cols-2 gap-3 max-[720px]:grid-cols-1">
                <Stat label="ISE" value={euro.format(result.ise)} />
                <Stat label="Scala di equivalenza" value={num.format(result.scala)} />
                <Stat label="ISR" value={euro.format(result.isr)} />
                <Stat label="ISP" value={euro.format(result.isp)} />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 max-[720px]:grid-cols-1">
                <KpiBox
                  label="Reddito figurativo"
                  value={euro.format(result.redditoFigurativo)}
                />
                <KpiBox
                  label="Patrimonio immobiliare netto"
                  value={euro.format(result.immobiliareNetto)}
                />
                <KpiBox
                  label="Patrimonio mobiliare netto"
                  value={euro.format(result.mobiliareNetto)}
                />
                <KpiBox
                  label="Franchigie applicate"
                  value={euro.format(result.franchigieTotali)}
                />
              </div>

              <div className="mt-3 rounded-[14px] border border-[#fde68a] bg-[#fffbeb] p-[14px] text-[0.93rem] text-[#b45309]">
                Questo simulatore ha finalità informative e usa una logica
                semplificata basata sulle regole descritte nel testo. Per
                DSU/ISEE ufficiale fai sempre riferimento a INPS, CAF o
                professionisti abilitati.
              </div>
            </div>
          </section>

          <aside className="grid gap-[22px]">
            <SideCard title="Istruzioni">
              <ul className="mt-2 grid list-disc gap-[10px] pl-[18px]">
                <li>
                  <strong>Famiglia:</strong> inserisci quanti componenti ci sono
                  nel nucleo e il numero di figli, minorenni o disabili.
                </li>
                <li>
                  <strong>Casa:</strong> seleziona proprietà o affitto e indica
                  il valore catastale oppure il canone annuo.
                </li>
                <li>
                  <strong>Immobili:</strong> aggiungi seconde case o terreni
                  considerando le quote spettanti ai membri del nucleo.
                </li>
                <li>
                  <strong>Patrimonio:</strong> indica conti, investimenti,
                  titoli di Stato e fondi pensione.
                </li>
                <li>
                  <strong>Redditi:</strong> somma i redditi imponibili da lavoro
                  dipendente, autonomo e pensione.
                </li>
                <li>
                  <strong>Calcolo:</strong> modifica i valori per aggiornare
                  subito il risultato.
                </li>
              </ul>
            </SideCard>

            <SideCard title="Come si calcola l'ISEE">
              <div className="overflow-x-auto rounded-2xl bg-[#0f172a] p-4 font-mono text-[0.94rem] text-[#e5eefc]">
                ISEE = ISE / Scala di Equivalenza
                <br />
                ISE = ISR + (ISP × 20%)
                <br />
                ISR = Redditi netti dopo franchigie + reddito figurativo
                <br />
                ISP = Patrimonio immobiliare netto + patrimonio mobiliare netto
              </div>
              <ul className="mt-3 grid list-disc gap-[10px] pl-[18px]">
                <li>
                  <strong>ISR:</strong> redditi imponibili + reddito
                  figurativo, con franchigia del 20% sul lavoro dipendente fino
                  a €3.000 e sul reddito da pensione.
                </li>
                <li>
                  <strong>ISP:</strong> patrimonio immobiliare e mobiliare, con
                  franchigie per prima casa, liquidità e titoli di Stato.
                </li>
                <li>
                  <strong>Scala di equivalenza:</strong> dipende da componenti e
                  maggiorazioni per figli, minori, sotto i 3 anni e disabilità.
                </li>
              </ul>
            </SideCard>

            <SideCard title="Tabella Scala di Equivalenza">
              <ul className="mt-2 grid list-disc gap-[10px] pl-[18px]">
                <li>
                  1 componente: <strong>1,00</strong>
                </li>
                <li>
                  2 componenti: <strong>1,57</strong>
                </li>
                <li>
                  3 componenti: <strong>2,04</strong>
                </li>
                <li>
                  4 componenti: <strong>2,46</strong>
                </li>
                <li>
                  5 componenti: <strong>2,85</strong>
                </li>
                <li>
                  Oltre 5: <strong>+0,35</strong> per ogni componente aggiuntivo
                </li>
              </ul>
              <div className="mt-3 rounded-[14px] border border-[#fde68a] bg-[#fffbeb] p-[14px] text-[0.93rem] text-[#b45309]">
                Maggiorazioni applicate: +0,50 per figlio disabile, +0,20 con 3
                figli, +0,35 con 4 figli, +0,50 con 5+ figli, +0,20 se presenti
                figli minorenni, +0,10 se presenti figli sotto i 3 anni.
              </div>
            </SideCard>

            <SideCard title="Domande frequenti">
              <Faq
                question="Dove si fa l'ISEE?"
                answer="Presso CAF, patronati, commercialisti o online sul sito INPS con SPID/CIE/CNS. In molti casi CAF e patronati offrono il servizio gratuitamente."
              />
              <Faq
                question="Entro quando si presenta per l'università?"
                answer="Dipende dal regolamento dell'ateneo. In genere l'ISEE universitario va presentato entro le scadenze pubblicate dall'università per tasse, benefici e borse di studio."
              />
              <Faq
                question="Dove si trova l'ISEE?"
                answer="Dopo la presentazione della DSU, l'attestazione ISEE può essere scaricata dall'area personale INPS oppure ritirata presso il CAF che ha trasmesso la pratica."
              />
              <Faq
                question="Dove scaricare la giacenza media?"
                answer="Di solito dall'home banking oppure richiedendola alla banca o a Poste. Serve la certificazione riferita all'anno richiesto per la DSU."
              />
              <Faq
                question="Documenti necessari?"
                answer="Documento d'identità, codice fiscale dei componenti, contratto di affitto se presente, saldi e giacenze medie, dati catastali immobili, mutui residui, certificazioni reddituali e eventuali invalidità."
              />
              <Faq
                question="Va rifatto ogni anno?"
                answer="Sì, in genere l'ISEE va rinnovato ogni anno se vuoi continuare ad accedere a bonus, agevolazioni o tariffe basate sulla situazione economica aggiornata."
              />
            </SideCard>
          </aside>
        </div>

        <div className="mt-[22px] text-[0.88rem] text-[#6b7280]">
          Versione Next.js / TSX del calcolatore ISEE, integrata nel sito.
        </div>
      </div>
    </main>
  );
}

function Field({
  label,
  hint,
  input,
}: {
  label: string;
  hint?: string;
  input: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-[7px]">
      <label className="text-[0.95rem] font-semibold">{label}</label>
      {input}
      {hint ? <div className="mt-[-2px] text-[0.84rem] text-[#6b7280]">{hint}</div> : null}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[14px] border border-[#e5e7eb] bg-white p-[14px]">
      <small className="mb-1 block text-[#6b7280]">{label}</small>
      <strong className="text-[1.08rem]">{value}</strong>
    </div>
  );
}

function KpiBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[14px] border border-[#e5e7eb] bg-[#f9fafb] p-[14px]">
      <small className="block text-[#6b7280]">{label}</small>
      <strong>{value}</strong>
    </div>
  );
}

function SideCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[18px] border border-[#e5e7eb] bg-white p-[22px] shadow-[0_10px_30px_rgba(15,23,42,0.08)] max-md:p-[18px]">
      <h2 className="mb-3 text-[1.15rem] font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Faq({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  return (
    <details className="mt-[10px] rounded-[14px] border border-[#e5e7eb] bg-white px-4 py-[14px] first:mt-0">
      <summary className="cursor-pointer font-bold">{question}</summary>
      <p className="mt-3 text-[#6b7280]">{answer}</p>
    </details>
  );
}