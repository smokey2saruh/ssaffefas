import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CONTAINERS, KATEGORIEN, ZUSTAENDE, GROESSEN, formatEUR } from "@/lib/containers";
import { Badge } from "@/components/ui/badge";
import { InquiryDialog } from "@/components/InquiryDialog";
import { SlidersHorizontal, Star, Zap, Package } from "lucide-react";

export const Route = createFileRoute("/katalog")({
  validateSearch: (search: Record<string, string>) => ({
    kat: (search.kat as string) || "",
  }),
  head: () => ({
    meta: [
      {
        title:
          "Container Katalog – Büro, Sanitär, Magazin & mehr | HanseContainer GmbH",
      },
      {
        name: "description",
        content:
          "Unser Sortiment: 30+ Container-Modelle. Bürocontainer, Sanitärcontainer, Mannschaftscontainer, Magazin- und Kühlcontainer. Filter nach Typ, Größe, Zustand und Preis. Alle Preise netto zzgl. MwSt.",
      },
      {
        property: "og:title",
        content: "Container Katalog | HanseContainer GmbH",
      },
      { property: "og:url", content: "/katalog" },
    ],
    links: [{ rel: "canonical", href: "/katalog" }],
  }),
  component: Katalog,
});

type Sort = "preis_asc" | "preis_desc" | "beliebteste" | "neueste";
type Verf = "" | "sofort" | "2-4";

function StarRating({ rating, count }: { rating: number; count: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="flex items-center gap-1">
      <div className="flex text-amber-400">
        {Array.from({ length: full }).map((_, i) => (
          <Star key={i} className="h-3 w-3 fill-current" />
        ))}
        {half && <Star className="h-3 w-3 fill-current opacity-60" />}
      </div>
      <span className="text-[10px] text-gray-500">
        {rating.toFixed(1)} ({count})
      </span>
    </div>
  );
}

function Katalog() {
  const { kat: initialKat } = Route.useSearch();
  const [kat, setKat] = useState<string>(initialKat || "");
  const [zustand, setZustand] = useState<string>("");
  const [groesse, setGroesse] = useState<string>("");
  const [min, setMin] = useState<number>(500);
  const [max, setMax] = useState<number>(50000);
  const [verf, setVerf] = useState<Verf>("");
  const [sort, setSort] = useState<Sort>("beliebteste");
  const [filterOpen, setFilterOpen] = useState(false);

  const list = useMemo(() => {
    let r = CONTAINERS.filter(
      (c) =>
        (!kat || c.kategorie === kat) &&
        (!zustand || c.zustand === zustand) &&
        (!groesse || c.groesse === groesse) &&
        c.preis >= min &&
        c.preis <= max &&
        (!verf ||
          (verf === "sofort" && /sofort/i.test(c.verfuegbarkeit)) ||
          (verf === "2-4" && /2.4/.test(c.verfuegbarkeit)))
    );
    if (sort === "preis_asc") r = [...r].sort((a, b) => a.preis - b.preis);
    if (sort === "preis_desc") r = [...r].sort((a, b) => b.preis - a.preis);
    if (sort === "neueste") r = [...r].reverse();
    return r;
  }, [kat, zustand, groesse, min, max, verf, sort]);

  function reset() {
    setKat("");
    setZustand("");
    setGroesse("");
    setMin(500);
    setMax(50000);
    setVerf("");
    setSort("beliebteste");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page header */}
      <div className="bg-[#0A1E3D] text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-10">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#C9A84C]">
            Marketplace
          </span>
          <h1 className="mt-2 text-3xl md:text-4xl font-bold">
            HanseContainer Katalog
          </h1>
          <p className="mt-2 text-white/70">
            {list.length} von {CONTAINERS.length} Containern · alle Preise zzgl. MwSt. und Fracht ·
            Lieferung in alle EU-Länder, CH, NO und UK
          </p>
        </div>
      </div>

      {/* Price notice banner */}
      <div className="bg-[#C9A84C]/10 border-b border-[#C9A84C]/30">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-2 text-xs text-[#0A1E3D] font-medium flex items-center gap-2">
          <span>ℹ️</span>
          <span>
            Alle Preise zzgl. MwSt. und Fracht. Lieferung in alle EU-Länder, Schweiz, Norwegen und UK.
            Kostenfreies Angebot inkl. Lieferkosten auf Anfrage.
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-6 py-8">
        <div className="flex gap-3 mb-4 md:hidden">
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="flex items-center gap-2 h-10 px-4 rounded-lg bg-[#0A1E3D] text-white text-sm font-semibold"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filter
          </button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="flex-1 h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm"
          >
            <option value="beliebteste">Beliebteste</option>
            <option value="neueste">Neueste</option>
            <option value="preis_asc">Preis aufsteigend</option>
            <option value="preis_desc">Preis absteigend</option>
          </select>
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* ── FILTER SIDEBAR ── */}
          <aside
            className={`lg:sticky lg:top-24 lg:self-start bg-white border border-gray-200 rounded-2xl p-5 space-y-6 shadow-sm ${
              filterOpen ? "block" : "hidden lg:block"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-[#0A1E3D]">Filter</h2>
              <button
                onClick={reset}
                className="text-xs text-[#C9A84C] font-semibold hover:underline"
              >
                Zurücksetzen
              </button>
            </div>

            {/* Kategorie */}
            <div>
              <label className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                Kategorie
              </label>
              <div className="mt-2 space-y-1.5">
                <button
                  onClick={() => setKat("")}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                    kat === ""
                      ? "bg-[#0A1E3D] text-white font-semibold"
                      : "hover:bg-gray-50 text-gray-700"
                  }`}
                >
                  Alle Kategorien
                </button>
                {KATEGORIEN.map((k) => (
                  <button
                    key={k}
                    onClick={() => setKat(k)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                      kat === k
                        ? "bg-[#0A1E3D] text-white font-semibold"
                        : "hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>

            {/* Größe */}
            <div>
              <label className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                Größe
              </label>
              <select
                value={groesse}
                onChange={(e) => setGroesse(e.target.value)}
                className="mt-2 h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm"
              >
                <option value="">Alle Größen</option>
                {GROESSEN.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            {/* Zustand */}
            <div>
              <label className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                Zustand
              </label>
              <div className="mt-2 space-y-1.5">
                {["", ...ZUSTAENDE].map((z) => (
                  <button
                    key={z}
                    onClick={() => setZustand(z)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                      zustand === z
                        ? "bg-[#0A1E3D] text-white font-semibold"
                        : "hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    {z || "Alle Zustände"}
                  </button>
                ))}
              </div>
            </div>

            {/* Preis */}
            <div>
              <label className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                Preisrange
              </label>
              <div className="mt-2 text-sm font-semibold text-[#0A1E3D]">
                {formatEUR(min)} – {formatEUR(max)}
              </div>
              <div className="mt-2 space-y-2">
                <input
                  type="range"
                  min={500}
                  max={50000}
                  step={500}
                  value={min}
                  onChange={(e) => setMin(Math.min(Number(e.target.value), max))}
                  className="w-full accent-[#0A1E3D]"
                />
                <input
                  type="range"
                  min={500}
                  max={50000}
                  step={500}
                  value={max}
                  onChange={(e) => setMax(Math.max(Number(e.target.value), min))}
                  className="w-full accent-[#0A1E3D]"
                />
              </div>
            </div>

            {/* Verfügbarkeit */}
            <div>
              <label className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                Verfügbarkeit
              </label>
              <div className="mt-2 space-y-1.5">
                {[
                  { v: "" as Verf, label: "Alle" },
                  { v: "sofort" as Verf, label: "⚡ Sofort lieferbar" },
                  { v: "2-4" as Verf, label: "🗓 Lieferzeit 2–4 Wochen" },
                ].map(({ v, label }) => (
                  <button
                    key={v}
                    onClick={() => setVerf(v)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                      verf === v
                        ? "bg-[#0A1E3D] text-white font-semibold"
                        : "hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* ── PRODUCT GRID ── */}
          <div>
            <div className="hidden md:flex justify-between items-center mb-5">
              <span className="text-sm text-gray-500">
                <strong className="text-[#0A1E3D]">{list.length}</strong> Container gefunden
              </span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm"
              >
                <option value="beliebteste">Beliebteste zuerst</option>
                <option value="neueste">Neueste zuerst</option>
                <option value="preis_asc">Preis aufsteigend</option>
                <option value="preis_desc">Preis absteigend</option>
              </select>
            </div>

            {list.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-2xl p-16 text-center">
                <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <div className="text-gray-500 font-medium">
                  Keine Container entsprechen Ihren Filtern.
                </div>
                <button
                  onClick={reset}
                  className="mt-4 text-sm text-[#C9A84C] font-semibold hover:underline"
                >
                  Filter zurücksetzen
                </button>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {list.map((c) => (
                  <Link
                    key={c.id}
                    to="/container/$id"
                    params={{ id: c.id }}
                    className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-[#C9A84C]/40 transition-all duration-300 flex flex-col"
                  >
                    {/* Image */}
                    <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative shrink-0">
                      <img
                        src={c.bild}
                        alt={c.name}
                        className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                        loading="lazy"
                      />
                      {/* Condition badge */}
                      <span
                        className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-xs font-bold shadow ${
                          c.zustand === "Neu"
                            ? "bg-emerald-500 text-white"
                            : c.zustand === "Gebraucht (generalüberholt)"
                            ? "bg-amber-500 text-white"
                            : "bg-gray-600 text-white"
                        }`}
                      >
                        {c.zustand === "Neu"
                          ? "NEU"
                          : c.zustand === "Gebraucht (generalüberholt)"
                          ? "Überholt"
                          : "Gebraucht"}
                      </span>
                      {c.angebot && (
                        <span className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow">
                          ANGEBOT
                        </span>
                      )}
                      {/* Category badge */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent px-3 py-2">
                        <span className="text-[10px] text-white/90 font-semibold uppercase tracking-wide">
                          {c.kategorie}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4 flex flex-col flex-1">
                      <div className="font-bold text-[#0A1E3D] text-sm leading-tight line-clamp-2">
                        {c.name}
                      </div>
                      <div className="mt-1 text-xs text-gray-500 line-clamp-2">{c.kurz}</div>

                      <div className="mt-2">
                        <StarRating rating={c.bewertung} count={c.bewertungenAnzahl} />
                      </div>

                      <div className="mt-3 flex items-end justify-between">
                        <div>
                          <div className="text-xs text-gray-400 line-through">
                            UVP {formatEUR(c.uvp)}
                          </div>
                          <div className="text-xl font-extrabold text-red-600">
                            {formatEUR(c.preis)}
                          </div>
                          <div className="text-[10px] text-gray-400">zzgl. MwSt.</div>
                        </div>
                        <span className="text-sm font-semibold text-[#0A1E3D] group-hover:text-[#C9A84C] transition">
                          Details & anfragen →
                        </span>
                      </div>

                      <div className="mt-2 flex items-center gap-1 text-xs text-amber-600 font-medium">
                        <Zap className="h-3 w-3" />
                        Nur noch {c.lagerbestand} verfügbar
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
