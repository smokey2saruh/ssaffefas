import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { addGrosskunde } from "@/lib/anfragen";
import { KATEGORIEN } from "@/lib/containers";
import { CheckCircle2, Building, Globe, TrendingUp, Users, Loader2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/grosskunden")({
  head: () => ({
    meta: [
      { title: "Großkunden & B2B | HanseContainer GmbH" },
      {
        name: "description",
        content:
          "HanseContainer GmbH – Ihr Partner für Großkunden und B2B-Kunden. Sonderkonditionen ab 5 Einheiten, individuelle Rahmenverträge, europaweit.",
      },
    ],
    links: [{ rel: "canonical", href: "/grosskunden" }],
  }),
  component: Grosskunden,
});

const EU_COUNTRIES = [
  "Deutschland", "Österreich", "Schweiz", "Niederlande", "Belgien",
  "Frankreich", "Polen", "Dänemark", "Schweden", "Norwegen",
  "UK", "Spanien", "Italien", "Tschechien", "Sonstiges",
];

const JAHRESBEDARF_OPTIONS = [
  "5–10 Einheiten", "11–25 Einheiten", "26–50 Einheiten",
  "51–100 Einheiten", "Mehr als 100 Einheiten",
];

const VORTEILE = [
  {
    icon: TrendingUp,
    title: "Sonderkonditionen",
    desc: "Ab 5 Einheiten profitieren Sie von gestaffelten Rabatten und individuell ausgehandelten Preisen.",
  },
  {
    icon: Globe,
    title: "Europaweite Lieferung",
    desc: "Koordinierte Lieferung an mehrere Standorte in der EU, Schweiz, Norwegen und UK.",
  },
  {
    icon: Building,
    title: "Rahmenverträge",
    desc: "Langfristige Partnerschaft mit festen Preisen, Liefergarantien und persönlichem Ansprechpartner.",
  },
  {
    icon: Users,
    title: "Persönlicher Betreuer",
    desc: "Ihr dedizierter Account Manager begleitet alle Projekte von der Anfrage bis zur Lieferung.",
  },
];

function Grosskunden() {
  const [firma, setFirma] = useState("");
  const [ansprechpartner, setAnsprechpartner] = useState("");
  const [email, setEmail] = useState("");
  const [telefon, setTelefon] = useState("");
  const [land, setLand] = useState("Deutschland");
  const [jahresbedarf, setJahresbedarf] = useState("");
  const [containerTypen, setContainerTypen] = useState<string[]>([]);
  const [nachricht, setNachricht] = useState("");
  const [datenschutz, setDatenschutz] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  function toggleKat(k: string) {
    setContainerTypen((prev) =>
      prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!datenschutz) {
      toast.error("Bitte stimmen Sie der Datenschutzerklärung zu.");
      return;
    }
    if (!firma || !ansprechpartner || !email || !telefon) {
      toast.error("Bitte füllen Sie alle Pflichtfelder aus.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    addGrosskunde({
      firma,
      ansprechpartner,
      email,
      telefon,
      land,
      jahresbedarf,
      container_typen: containerTypen.join(", "),
      nachricht,
    });
    setLoading(false);
    setDone(true);
    toast.success("Großkundenanfrage erfolgreich gesendet!");
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#0A1E3D] via-[#0d2a58] to-[#0A1E3D] text-white py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C9A84C]">
              B2B & Großkunden
            </span>
            <h1 className="mt-3 text-4xl md:text-5xl font-extrabold leading-tight">
              Ihr Partner für<br />
              <span className="text-[#C9A84C]">Großprojekte europaweit</span>
            </h1>
            <p className="mt-5 text-white/80 text-lg leading-relaxed">
              Bauunternehmen, Logistikkonzerne, Eventveranstalter und Kommunen –
              HanseContainer GmbH bietet Großkunden ab 5 Einheiten attraktive
              Sonderkonditionen, Rahmenverträge und persönliche Betreuung.
            </p>
          </div>
        </div>
      </div>

      {/* Vorteile */}
      <section className="bg-[#C9A84C]/10 border-y border-[#C9A84C]/20 py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {VORTEILE.map((v) => (
              <div key={v.title} className="text-center">
                <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-[#0A1E3D] mb-4">
                  <v.icon className="h-7 w-7 text-[#C9A84C]" />
                </div>
                <h3 className="font-bold text-[#0A1E3D] text-lg">{v.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kontaktformular */}
      <section className="mx-auto max-w-7xl px-4 md:px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl font-bold text-[#0A1E3D]">Großkundenanfrage stellen</h2>
            <p className="mt-3 text-gray-600">
              Beschreiben Sie Ihren Bedarf – wir erstellen Ihnen innerhalb von 24 Stunden ein
              individuelles Angebot mit Mengenrabatten und Lieferkonditionen.
            </p>
            <div className="mt-6 space-y-3">
              {[
                "Mengenrabatte ab 5 Einheiten",
                "Europaweit koordinierte Lieferung",
                "Persönlicher Account Manager",
                "Individuelle Rahmenverträge",
                "Prioritärer Kundenservice",
                "Individuelle Ausstattungspakete",
              ].map((t) => (
                <div key={t} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#C9A84C] shrink-0" />
                  <span className="text-gray-700 font-medium">{t}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 bg-[#0A1E3D] text-white rounded-2xl p-6">
              <div className="font-bold mb-2">Direkte Beratung gewünscht?</div>
              <a
                href="tel:+4940350994410"
                className="text-[#C9A84C] text-xl font-bold hover:underline"
              >
                +49 40 350 99 44 10
              </a>
              <div className="text-white/70 text-sm mt-1">Mo–Fr 8–18 Uhr</div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-200 shadow-xl p-8">
            {done ? (
              <div className="text-center py-8 space-y-4">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100 mx-auto">
                  <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-[#0A1E3D]">Vielen Dank!</h3>
                <p className="text-gray-600">
                  Ihre Großkundenanfrage wurde erfolgreich übermittelt. Unser B2B-Team meldet
                  sich innerhalb von 24 Stunden.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-bold text-[#0A1E3D] text-lg mb-4">Ihre Angaben</h3>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                      Firma *
                    </label>
                    <input
                      required
                      value={firma}
                      onChange={(e) => setFirma(e.target.value)}
                      placeholder="Musterfirma GmbH"
                      className="mt-1.5 w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A1E3D]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                      Ansprechpartner *
                    </label>
                    <input
                      required
                      value={ansprechpartner}
                      onChange={(e) => setAnsprechpartner(e.target.value)}
                      placeholder="Max Mustermann"
                      className="mt-1.5 w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A1E3D]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                    E-Mail *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="max@musterfirma.de"
                    className="mt-1.5 w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A1E3D]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                      Telefon *
                    </label>
                    <input
                      required
                      type="tel"
                      value={telefon}
                      onChange={(e) => setTelefon(e.target.value)}
                      placeholder="+49 40 …"
                      className="mt-1.5 w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A1E3D]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                      Land
                    </label>
                    <select
                      value={land}
                      onChange={(e) => setLand(e.target.value)}
                      className="mt-1.5 w-full h-10 rounded-lg border border-gray-200 px-3 text-sm bg-white"
                    >
                      {EU_COUNTRIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                    Geschätzter Jahresbedarf
                  </label>
                  <select
                    value={jahresbedarf}
                    onChange={(e) => setJahresbedarf(e.target.value)}
                    className="mt-1.5 w-full h-10 rounded-lg border border-gray-200 px-3 text-sm bg-white"
                  >
                    <option value="">Bitte auswählen</option>
                    {JAHRESBEDARF_OPTIONS.map((j) => (
                      <option key={j} value={j}>
                        {j}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2 block">
                    Benötigte Containertypen (Mehrfachauswahl)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {KATEGORIEN.map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => toggleKat(k)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                          containerTypen.includes(k)
                            ? "bg-[#0A1E3D] text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                    Nachricht / Anforderungen
                  </label>
                  <textarea
                    value={nachricht}
                    onChange={(e) => setNachricht(e.target.value)}
                    rows={3}
                    placeholder="Beschreiben Sie Ihren Bedarf, Projektrahmen, gewünschte Lieferorte …"
                    className="mt-1.5 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#0A1E3D]"
                  />
                </div>

                <div className="flex items-start gap-2">
                  <input
                    id="gk-datenschutz"
                    type="checkbox"
                    checked={datenschutz}
                    onChange={(e) => setDatenschutz(e.target.checked)}
                    className="mt-0.5 accent-[#0A1E3D]"
                  />
                  <label
                    htmlFor="gk-datenschutz"
                    className="text-xs text-gray-500 cursor-pointer"
                  >
                    Ich stimme der Verarbeitung meiner Daten zur Bearbeitung der Anfrage zu. *
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 rounded-xl bg-[#C9A84C] text-[#0A1E3D] font-bold text-base hover:bg-[#C9A84C]/90 transition disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Wird gesendet…
                    </>
                  ) : (
                    "Großkundenanfrage senden"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
