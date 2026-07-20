import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Award, MapPin, Users, Anchor } from "lucide-react";
import heroImg from "@/assets/hero-containers.jpg";
import officeImg from "@/assets/container-office.jpg";

export const Route = createFileRoute("/ueber-uns")({
  head: () => ({
    meta: [
      { title: "Über uns – HanseContainer GmbH" },
      {
        name: "description",
        content:
          "HanseContainer GmbH seit 2012 – Ihr B2B-Partner für Bürocontainer, Sanitärcontainer und mehr. Standort: Zum Containerterminal 9, 21129 Hamburg. 40 Mitarbeiter, 14 Länder.",
      },
    ],
    links: [{ rel: "canonical", href: "/ueber-uns" }],
  }),
  component: UeberUns,
});

const TIMELINE = [
  { year: "2012", text: "Gründung der HanseContainer GmbH in Hamburg durch Ralf Hanewald." },
  { year: "2014", text: "Erste internationale Lieferung nach Österreich und Schweiz." },
  { year: "2016", text: "ISO 9001 Zertifizierung – Qualitätsmanagement auf höchstem Niveau." },
  { year: "2018", text: "Erweiterung des Lagerstandorts auf 200+ Container und Eröffnung der Fertigungshalle." },
  { year: "2020", text: "Digitalisierung: Einführung des Online-Katalogs und des B2B-Portals." },
  { year: "2022", text: "Ausweitung der Liefergebiete auf UK, Norwegen und alle EU-Länder." },
  { year: "2024", text: "Über 1.200 zufriedene B2B-Kunden in 14 Ländern. 40 Mitarbeiter am Containerterminal Hamburg." },
];

const TEAM = [
  { name: "Ralf Hanewald", role: "Geschäftsführer & Gründer", initial: "RH" },
  { name: "Sandra Meinke", role: "Leiterin Vertrieb Europa", initial: "SM" },
  { name: "Thomas Krüger", role: "Technischer Leiter", initial: "TK" },
  { name: "Claudia Berg", role: "Kundenbetreuung B2B", initial: "CB" },
];

const ZERTIFIKATE = [
  { name: "ISO 9001:2015", desc: "Qualitätsmanagement" },
  { name: "CSC", desc: "Container Safety Convention" },
  { name: "CE-Zertifizierung", desc: "Alle Neubauten" },
  { name: "DIN 18040", desc: "Barrierefreiheit" },
  { name: "WHG §62", desc: "Gefahrstofflagerung" },
  { name: "ATP", desc: "Kühlcontainer" },
];

function UeberUns() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative overflow-hidden bg-[#0A1E3D] text-white py-24">
        <img
          src={heroImg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1E3D] via-[#0A1E3D]/80 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 md:px-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C9A84C]">
            Über HanseContainer
          </span>
          <h1 className="mt-3 text-4xl md:text-5xl font-extrabold leading-tight max-w-2xl">
            Container nach Maß –<br />
            <span className="text-[#C9A84C]">seit 2012 vom Hafen Hamburg</span>
          </h1>
          <p className="mt-5 text-white/80 max-w-xl text-lg">
            Wir sind Ihr zuverlässiger B2B-Partner für mobile Raumlösungen. Direkt am
            Containerterminal Hamburg, 40 Mitarbeiter, 14 Länder.
          </p>
        </div>
      </div>

      {/* Fakten-Kacheln */}
      <div className="bg-[#C9A84C]">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-[#0A1E3D]">
            {[
              { n: "2012", label: "Gegründet" },
              { n: "40+", label: "Mitarbeiter" },
              { n: "1.200+", label: "B2B-Kunden" },
              { n: "14", label: "Lieferländer" },
            ].map((f) => (
              <div key={f.label}>
                <div className="text-4xl font-extrabold">{f.n}</div>
                <div className="text-sm font-semibold mt-1 opacity-80">{f.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Geschichte */}
      <section className="mx-auto max-w-7xl px-4 md:px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-[#C9A84C]">
              Unsere Geschichte
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[#0A1E3D]">
              Vom Hamburger Hafen in ganz Europa
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Die HanseContainer GmbH wurde 2012 von Ralf Hanewald in Hamburg gegründet. Als
              ehemaliger Logistikmanager erkannte er den wachsenden Bedarf an professionellen,
              schnell verfügbaren Raumlösungen für die Bau- und Logistikbranche.
            </p>
            <p className="mt-3 text-gray-600 leading-relaxed">
              Unser Standort direkt am Containerterminal Hamburg-Finkenwerder ermöglicht es uns,
              über 200 Container sofort ab Lager zu liefern – europaweit und ohne Zwischenhändler.
              Mit 40 Mitarbeitern und einem eigenen Fuhrpark sind wir in der Lage, Bestellungen
              innerhalb von 48 Stunden deutschlandweit und innerhalb weniger Tage europaweit
              zuzustellen.
            </p>
            <ul className="mt-6 space-y-2">
              {[
                "200+ Container ab Lager, sofort verfügbar",
                "Eigener Fuhrpark, kein Zwischenhändler",
                "5 Jahre Garantie auf alle Neubauten",
                "ISO 9001 Qualitätsmanagement",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2 text-gray-700">
                  <CheckCircle2 className="h-4 w-4 text-[#C9A84C] shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <img
                src={officeImg}
                alt="HanseContainer Team Hamburg"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-[#0A1E3D] text-white rounded-2xl p-5 shadow-xl">
              <Anchor className="h-8 w-8 text-[#C9A84C] mb-2" />
              <div className="font-bold">Direkt am Hafen</div>
              <div className="text-xs text-white/70 mt-0.5">Containerterminal Hamburg</div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <div className="text-center mb-12">
            <span className="text-sm font-bold uppercase tracking-wider text-[#C9A84C]">
              Chronik
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#0A1E3D]">
              Unsere Entwicklung seit 2012
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#C9A84C]/30" />
            <div className="space-y-8">
              {TIMELINE.map((t) => (
                <div key={t.year} className="relative flex gap-6">
                  <div className="shrink-0 w-16 h-16 rounded-full bg-[#0A1E3D] flex items-center justify-center shadow-lg z-10">
                    <span className="text-[#C9A84C] font-bold text-xs">{t.year}</span>
                  </div>
                  <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm flex-1 mt-2">
                    <p className="text-gray-700">{t.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-7xl px-4 md:px-6 py-20">
        <div className="text-center mb-12">
          <span className="text-sm font-bold uppercase tracking-wider text-[#C9A84C]">
            Unser Team
          </span>
          <h2 className="mt-2 text-3xl font-bold text-[#0A1E3D]">Menschen bei HanseContainer</h2>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {TEAM.map((m) => (
            <div
              key={m.name}
              className="bg-white rounded-2xl border border-gray-200 p-6 text-center shadow-sm hover:shadow-md transition"
            >
              <div className="h-20 w-20 rounded-full bg-[#0A1E3D] flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-[#C9A84C]">{m.initial}</span>
              </div>
              <div className="font-bold text-[#0A1E3D]">{m.name}</div>
              <div className="text-sm text-gray-500 mt-1">{m.role}</div>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-gray-400 mt-6">
          Und 36 weitere Mitarbeiter in Lager, Fertigung, Logistik und Service.
        </p>
      </section>

      {/* Zertifikate */}
      <section className="bg-[#0A1E3D] text-white py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="text-center mb-10">
            <span className="text-sm font-bold uppercase tracking-wider text-[#C9A84C]">
              Qualität & Compliance
            </span>
            <h2 className="mt-2 text-3xl font-bold">Unsere Zertifizierungen</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {ZERTIFIKATE.map((z) => (
              <div
                key={z.name}
                className="bg-white/10 border border-white/20 rounded-2xl p-4 text-center hover:bg-white/15 transition"
              >
                <Award className="h-8 w-8 text-[#C9A84C] mx-auto mb-2" />
                <div className="font-bold text-sm">{z.name}</div>
                <div className="text-xs text-white/60 mt-1">{z.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lieferländer Karte */}
      <section className="mx-auto max-w-7xl px-4 md:px-6 py-20">
        <div className="text-center mb-8">
          <span className="text-sm font-bold uppercase tracking-wider text-[#C9A84C]">
            Liefergebiete
          </span>
          <h2 className="mt-2 text-3xl font-bold text-[#0A1E3D]">Europaweit aktiv</h2>
        </div>
        <div className="bg-[#0A1E3D]/5 rounded-3xl p-8 border border-[#0A1E3D]/10">
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "🇩🇪 Deutschland", "🇦🇹 Österreich", "🇨🇭 Schweiz",
              "🇳🇱 Niederlande", "🇧🇪 Belgien", "🇫🇷 Frankreich",
              "🇵🇱 Polen", "🇩🇰 Dänemark", "🇸🇪 Schweden",
              "🇳🇴 Norwegen", "🇬🇧 UK", "🇪🇸 Spanien",
              "🇮🇹 Italien", "🇨🇿 Tschechien",
            ].map((c) => (
              <span
                key={c}
                className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-[#0A1E3D] shadow-sm"
              >
                {c}
              </span>
            ))}
          </div>
          <p className="text-center text-sm text-gray-500 mt-6">
            <MapPin className="inline h-4 w-4 mr-1 text-[#C9A84C]" />
            Standort: Zum Containerterminal 9, 21129 Hamburg · Lieferkosten auf Anfrage
          </p>
        </div>
      </section>
    </div>
  );
}
