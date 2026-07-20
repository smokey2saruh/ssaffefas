import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { CONTAINERS, formatEUR } from "@/lib/containers";
import { InquiryDialog } from "@/components/InquiryDialog";
import {
  ArrowLeft,
  CheckCircle2,
  Star,
  Truck,
  Globe,
  ShieldCheck,
  Zap,
  Phone,
  Mail,
  Users,
} from "lucide-react";

export const Route = createFileRoute("/container/$id")({
  loader: ({ params }) => {
    const c = CONTAINERS.find((x) => x.id === params.id);
    if (!c) throw notFound();
    return { container: c };
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return {
        meta: [
          { title: "Container nicht gefunden" },
          { name: "robots", content: "noindex" },
        ],
      };
    const c = loaderData.container;
    return {
      meta: [
        {
          title: `${c.name} (${c.zustand}) – ${formatEUR(c.preis)} | HanseContainer GmbH`,
        },
        {
          name: "description",
          content: `${c.name}, Zustand: ${c.zustand}. ${c.beschreibung} Preis: ${formatEUR(c.preis)} netto zzgl. MwSt. Europaweite Lieferung.`,
        },
        { property: "og:title", content: `${c.name} – ${c.zustand}` },
        { property: "og:image", content: c.bild },
        { property: "og:url", content: `/container/${c.id}` },
      ],
      links: [{ rel: "canonical", href: `/container/${c.id}` }],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold text-[#0A1E3D]">Container nicht gefunden</h1>
      <p className="mt-3 text-muted-foreground">
        Bitte kehren Sie zum Katalog zurück.
      </p>
      <Link
        to="/katalog"
        className="mt-6 inline-flex items-center gap-2 text-[#C9A84C] font-semibold hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Zum Katalog
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="p-12 text-center text-red-600">Fehler beim Laden</div>
  ),
  component: Detail,
});

const EU_COUNTRIES = [
  "Deutschland", "Österreich", "Schweiz", "Niederlande", "Belgien",
  "Frankreich", "Polen", "Dänemark", "Schweden", "Norwegen",
  "UK", "Spanien", "Italien", "Tschechien",
];

function StarRating({ rating, count }: { rating: number; count: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex text-amber-400">
        {Array.from({ length: full }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
        {half && <Star className="h-4 w-4 fill-current opacity-60" />}
        {Array.from({ length: 5 - full - (half ? 1 : 0) }).map((_, i) => (
          <Star key={`e-${i}`} className="h-4 w-4 text-gray-200 fill-current" />
        ))}
      </div>
      <span className="text-sm font-semibold">{rating.toFixed(1)}</span>
      <span className="text-sm text-gray-500">({count} Bewertungen)</span>
    </div>
  );
}

function Detail() {
  const { container: c } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const images = [c.bild, c.bild, c.bild, c.bild];
  const containerLabel = `${c.name} (${c.zustand})`;

  const savings = c.uvp - c.preis;
  const savingsPct = Math.round((savings / c.uvp) * 100);

  // Related products
  const related = CONTAINERS.filter(
    (x) => x.id !== c.id && x.kategorie === c.kategorie
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-3 flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-[#0A1E3D]">
            Start
          </Link>
          <span>/</span>
          <Link to="/katalog" className="hover:text-[#0A1E3D]">
            Katalog
          </Link>
          <span>/</span>
          <span className="text-[#0A1E3D] font-medium">{c.name}</span>
        </div>
      </div>

      {/* Interest bar */}
      <div className="bg-[#0A1E3D]/5 border-b border-[#0A1E3D]/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-2.5 flex items-center gap-2 text-sm">
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-green-500 live-dot" />
            <span className="font-medium text-[#0A1E3D]">Live:</span>
          </div>
          <span className="text-gray-600">
            Kunden aus{" "}
            <strong className="text-[#0A1E3D]">
              {c.herkunftslaender.join(", ")}
            </strong>{" "}
            interessieren sich für dieses Produkt
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-6 py-8 md:py-12">
        <Link
          to="/katalog"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#0A1E3D] transition mb-6"
        >
          <ArrowLeft className="h-4 w-4" /> Zurück zum Katalog
        </Link>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* ── GALLERY ── */}
          <div>
            <div className="aspect-[4/3] bg-gray-100 rounded-2xl overflow-hidden border border-gray-200 shadow-lg relative">
              <img
                src={images[active]}
                alt={c.name}
                className="h-full w-full object-cover"
              />
              {c.angebot && (
                <div className="absolute top-4 right-4 bg-red-600 text-white text-sm font-bold px-3 py-1.5 rounded-xl shadow">
                  SONDERANGEBOT – {savingsPct}% gespart
                </div>
              )}
            </div>
            <div className="mt-3 grid grid-cols-4 gap-3">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition ${
                    i === active
                      ? "border-[#C9A84C] shadow-md"
                      : "border-transparent hover:border-gray-300"
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* ── INFO PANEL ── */}
          <div className="space-y-6">
            {/* Category & condition */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-[#C9A84C] font-bold uppercase tracking-wide">
                {c.kategorie}
              </span>
              <span className="h-1 w-1 rounded-full bg-gray-300" />
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  c.zustand === "Neu"
                    ? "bg-emerald-100 text-emerald-700"
                    : c.zustand === "Gebraucht (generalüberholt)"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {c.zustand}
              </span>
              <span className="text-xs text-gray-400">{c.groesse}</span>
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#0A1E3D] leading-tight">
              {c.name}
            </h1>

            {/* Rating */}
            <StarRating rating={c.bewertung} count={c.bewertungenAnzahl} />

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">{c.beschreibung}</p>

            {/* Pricing */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm text-gray-500 line-through">
                    UVP {formatEUR(c.uvp)}
                  </div>
                  <div className="text-4xl font-extrabold text-red-600 mt-1">
                    {formatEUR(c.preis)}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    netto · zzgl. MwSt. (19% = {formatEUR(c.preis * 0.19)})
                  </div>
                  <div className="text-sm text-gray-600 mt-1">
                    inkl. MwSt.: <strong>{formatEUR(c.preis * 1.19)}</strong>
                  </div>
                </div>
                <div className="bg-red-600 text-white text-center px-3 py-2 rounded-xl shadow-sm">
                  <div className="text-xs font-medium">Sie sparen</div>
                  <div className="text-lg font-extrabold">{savingsPct}%</div>
                </div>
              </div>

              {/* Availability */}
              <div className="mt-4 flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span className="font-semibold text-emerald-700">{c.verfuegbarkeit}</span>
              </div>
              <div className="mt-1 flex items-center gap-2 text-xs text-amber-600">
                <Zap className="h-3.5 w-3.5" />
                Nur noch{" "}
                <strong>{c.lagerbestand} Einheit{c.lagerbestand === 1 ? "" : "en"}</strong>{" "}
                verfügbar
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <InquiryDialog
                defaultContainer={containerLabel}
                trigger={
                  <button className="flex-1 flex items-center justify-center h-12 rounded-xl bg-[#C9A84C] text-[#0A1E3D] font-bold text-base hover:bg-[#C9A84C]/90 transition shadow-md shadow-[#C9A84C]/20">
                    Jetzt unverbindlich anfragen
                  </button>
                }
              />
              <InquiryDialog
                defaultContainer={containerLabel}
                trigger={
                  <button className="flex-1 flex items-center justify-center gap-2 h-12 rounded-xl border-2 border-[#0A1E3D] text-[#0A1E3D] font-semibold hover:bg-[#0A1E3D]/5 transition">
                    <Phone className="h-4 w-4" />
                    Rückruf anfordern
                  </button>
                }
              />
            </div>

            {/* Direct contact */}
            <div className="flex flex-wrap gap-4 text-sm">
              <a
                href="tel:+4940350994410"
                className="flex items-center gap-1.5 text-[#0A1E3D] font-semibold hover:text-[#C9A84C] transition"
              >
                <Phone className="h-4 w-4" />
                +49 40 350 99 44 10
              </a>
              <a
                href="mailto:info@hanse-container.de"
                className="flex items-center gap-1.5 text-[#0A1E3D] font-semibold hover:text-[#C9A84C] transition"
              >
                <Mail className="h-4 w-4" />
                info@hanse-container.de
              </a>
            </div>
          </div>
        </div>

        {/* ── DELIVERY SECTION ── */}
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {[
            {
              icon: Truck,
              title: "Europaweite Lieferung",
              desc: "Wir liefern in alle EU-Länder, Schweiz, Norwegen und UK. Transportkosten auf Anfrage.",
            },
            {
              icon: Globe,
              title: "Lieferländer",
              desc: EU_COUNTRIES.join(", "),
            },
            {
              icon: ShieldCheck,
              title: "5 Jahre Garantie",
              desc: "Auf alle Neubauten – schriftlich und verbindlich.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="h-10 w-10 rounded-xl bg-[#0A1E3D]/10 flex items-center justify-center shrink-0">
                  <f.icon className="h-5 w-5 text-[#0A1E3D]" />
                </div>
                <div className="font-bold text-[#0A1E3D]">{f.title}</div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* ── TECHNICAL DATA ── */}
        <div className="mt-10 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-bold text-[#0A1E3D]">Technische Daten</h2>
          </div>
          <table className="w-full text-sm">
            <tbody>
              {[
                ["Außenmaße (L×B×H)", c.masse.aussen],
                ["Innenmaße (L×B×H)", c.masse.innen],
                ["Material", c.material],
                ["Bodenkonstruktion", c.boden],
                ["Türen & Fenster", c.tueren],
                ["Belüftung / Klima", c.belueftung],
                ["Eigengewicht", c.gewicht],
                ["Zertifizierungen", c.zertifizierung],
                ["Verfügbarkeit", c.verfuegbarkeit],
                ["Zustand", c.zustand],
              ].map(([k, v], i) => (
                <tr key={k} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                  <td className="px-6 py-3 font-medium text-gray-500 w-1/3">{k}</td>
                  <td className="px-6 py-3 font-medium text-[#0A1E3D]">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ── RELATED PRODUCTS ── */}
        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="text-2xl font-bold text-[#0A1E3D] mb-6">
              Ähnliche Container
            </h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {related.map((r) => (
                <Link
                  key={r.id}
                  to="/container/$id"
                  params={{ id: r.id }}
                  className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg hover:border-[#C9A84C]/40 transition-all"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                    <img
                      src={r.bild}
                      alt={r.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <div className="font-bold text-sm text-[#0A1E3D] line-clamp-1">{r.name}</div>
                    <div className="mt-1 text-xs text-gray-400 line-through">{formatEUR(r.uvp)}</div>
                    <div className="text-lg font-extrabold text-red-600">{formatEUR(r.preis)}</div>
                    <div className="text-[10px] text-gray-400">zzgl. MwSt.</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
