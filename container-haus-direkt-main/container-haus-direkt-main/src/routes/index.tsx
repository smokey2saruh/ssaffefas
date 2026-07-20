import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Truck,
  ShieldCheck,
  Clock,
  Award,
  Briefcase,
  Droplets,
  Package,
  ArrowRight,
  Thermometer,
  Home,
  Wrench,
  Building,
  Star,
  PhoneCall,
  Globe,
} from "lucide-react";
import heroImg from "@/assets/hero-containers.jpg";
import officeImg from "@/assets/container-office.jpg";
import standardImg from "@/assets/container-standard.jpg";
import { CONTAINERS, formatEUR } from "@/lib/containers";
import { InquiryDialog } from "@/components/InquiryDialog";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")(
  {
    head: () => ({
      meta: [
        { title: "HanseContainer GmbH – Container kaufen, 200+ Modelle ab Lager Hamburg" },
        {
          name: "description",
          content:
            "Bürocontainer, Sanitärcontainer, Mannschafts- und Magazincontainer kaufen. Über 200 Modelle sofort ab Lager. Europaweite Lieferung, 5 Jahre Garantie. Direkt vom Containerterminal Hamburg.",
        },
        { property: "og:title", content: "HanseContainer GmbH – Container direkt ab Lager Hamburg" },
        {
          property: "og:description",
          content:
            "Mehr als 200 Modelle sofort verfügbar. Direkt vom Hafen. Lieferung EU, CH, NO, UK.",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "/" },
      ],
      links: [{ rel: "canonical", href: "/" }],
    }),
    component: Home,
  }
);

const HERO_SLIDES = [
  {
    img: heroImg,
    tag: "Seit 2012 · ISO 9001 · Direkt vom Containerterminal Hamburg",
    headline: "Container kaufen –\n200+ Modelle sofort ab Lager.",
    sub: "Lieferung in ganz Europa",
  },
  {
    img: officeImg,
    tag: "Bürocontainer · Sanitärcontainer · Mannschaftscontainer",
    headline: "Professionelle mobile\nRaumlösungen für B2B.",
    sub: "Für Bauunternehmen, Logistik, Events und Kommunen",
  },
  {
    img: standardImg,
    tag: "48h-Expresslieferung · 5 Jahre Garantie · ISO 9001",
    headline: "Direkt vom Hafen –\nohne Zwischenhändler.",
    sub: "Faire Preise, geprüfte Qualität, europaweite Lieferung",
  },
];

const KATEGORIEN = [
  {
    icon: Briefcase,
    title: "Bürocontainer",
    desc: "Baustellenbüros, Chefbüros, Großraum-Lösungen.",
    count: 8,
    color: "from-blue-900/80 to-blue-800/60",
    img: officeImg,
  },
  {
    icon: Droplets,
    title: "Sanitärcontainer",
    desc: "WC-, Dusch- und Barrierefreiheits-Container.",
    count: 5,
    color: "from-teal-900/80 to-teal-800/60",
    img: standardImg,
  },
  {
    icon: Package,
    title: "Magazincontainer",
    desc: "Lager, Gefahrstoffe, High-Cube.",
    count: 4,
    color: "from-slate-900/80 to-slate-700/60",
    img: heroImg,
  },
  {
    icon: Home,
    title: "Mannschaft & Unterkunft",
    desc: "Aufenthalts-, Umkleide- und Wohncontainer.",
    count: 4,
    color: "from-indigo-900/80 to-indigo-800/60",
    img: officeImg,
  },
  {
    icon: Thermometer,
    title: "Kühlcontainer",
    desc: "Reefer-Container -25 °C bis +25 °C.",
    count: 2,
    color: "from-cyan-900/80 to-cyan-800/60",
    img: standardImg,
  },
  {
    icon: Building,
    title: "Containeranlagen",
    desc: "Kombilösungen Büro + Sanitär, Mehrraum-Anlagen.",
    count: 2,
    color: "from-violet-900/80 to-violet-800/60",
    img: heroImg,
  },
  {
    icon: Wrench,
    title: "Spezialcontainer",
    desc: "Messestand, Serverraum, Sonderlösungen.",
    count: 2,
    color: "from-amber-900/80 to-amber-700/60",
    img: officeImg,
  },
  {
    icon: Package,
    title: "Zubehör",
    desc: "Treppen, Fäkalientanks, Stützen.",
    count: 3,
    color: "from-gray-900/80 to-gray-700/60",
    img: standardImg,
  },
];

const TRUST_LOGOS = [
  { name: "STRABAG", color: "#e0001b" },
  { name: "Züblin", color: "#0047ab" },
  { name: "Köster", color: "#004f9f" },
  { name: "ALDI Logistik", color: "#00a0b0" },
  { name: "Balfour", color: "#003087" },
  { name: "DHL Supply", color: "#fc0" },
];

const TOP_PRODUCT_IDS = [
  "20ft-buero-deluxe",
  "20ft-sanitaer-premium",
  "20ft-mannschaft-8p",
  "20ft-magazin",
  "40ft-buero-grossraum",
  "anlage-sanitaer-buero",
];

function StarRating({ rating, count }: { rating: number; count: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="flex items-center gap-1">
      <div className="flex text-amber-400 text-sm">
        {Array.from({ length: full }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-current" />
        ))}
        {half && <Star className="h-3.5 w-3.5 fill-current opacity-60" />}
      </div>
      <span className="text-xs text-gray-500">({count})</span>
    </div>
  );
}

function Home() {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(id);
  }, []);

  const topProducts = TOP_PRODUCT_IDS.map((id) => CONTAINERS.find((c) => c.id === id)!).filter(Boolean);

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#0A1E3D] text-white min-h-[580px] md:min-h-[680px] flex items-center">
        {/* Background slides */}
        {HERO_SLIDES.map((s, i) => (
          <img
            key={i}
            src={s.img}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1500 ${i === slide ? "opacity-30" : "opacity-0"}`}
            width={1920}
            height={1080}
          />
        ))}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1E3D]/95 via-[#0A1E3D]/70 to-[#0A1E3D]/30" />
        {/* Gold accent line */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#C9A84C]" />

        <div className="relative mx-auto max-w-7xl px-4 md:px-6 py-24 md:py-32 w-full">
          <span className="inline-flex items-center rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#C9A84C] mb-6">
            {HERO_SLIDES[slide].tag}
          </span>
          <h1
            className="max-w-3xl text-4xl md:text-6xl font-extrabold leading-[1.05] text-white"
            style={{ whiteSpace: "pre-line" }}
          >
            {HERO_SLIDES[slide].headline.split("\n").map((line, i) => (
              <span key={i}>
                {i === 1 ? <span className="text-[#C9A84C]">{line}</span> : line}
                {i === 0 && <br />}
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">
            {HERO_SLIDES[slide].sub} –{" "}
            <span className="text-[#C9A84C] font-semibold">
              Kein Ankauf, keine Vermietung. Reiner B2B-Verkauf.
            </span>
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/katalog"
              className="inline-flex items-center h-12 px-8 rounded-lg bg-[#C9A84C] text-[#0A1E3D] font-bold text-base hover:bg-[#C9A84C]/90 transition shadow-lg shadow-[#C9A84C]/30"
            >
              Zum Katalog <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <InquiryDialog
              trigger={
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-8 text-base bg-transparent border-white/40 text-white hover:bg-white hover:text-[#0A1E3D]"
                >
                  <PhoneCall className="mr-2 h-4 w-4" />
                  Kostenlose Beratung
                </Button>
              }
            />
          </div>

          {/* Slide indicators */}
          <div className="mt-10 flex gap-2">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                aria-label={`Slide ${i + 1}`}
                className={`h-1 rounded-full transition-all ${i === slide ? "w-10 bg-[#C9A84C]" : "w-4 bg-white/30"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── ICON BAR ─────────────────────────────────────────────── */}
      <section className="bg-[#0A1E3D] border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {[
              { icon: Globe, t: "Europaweite Lieferung", d: "EU, CH, NO, UK" },
              { icon: Clock, t: "48h-Express", d: "Bei Lagerware" },
              { icon: ShieldCheck, t: "5 Jahre Garantie", d: "Auf alle Neubauten" },
              { icon: Package, t: "200+ Container", d: "Sofort ab Lager Hamburg" },
            ].map((f) => (
              <div key={f.t} className="flex items-center gap-3 px-6 py-5">
                <f.icon className="h-8 w-8 text-[#C9A84C] shrink-0" />
                <div>
                  <div className="text-white font-semibold text-sm">{f.t}</div>
                  <div className="text-white/60 text-xs mt-0.5">{f.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORY TILES ───────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 md:px-6 py-20">
        <div className="text-center mb-10">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#C9A84C]">
            Unser Sortiment
          </span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-[#0A1E3D]">
            200+ Container in 8 Kategorien
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            Von der kompakten Einzellösung bis zur mehrteiligen Containeranlage – alle Produkte sofort
            ab Lager Hamburg europaweit verfügbar.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KATEGORIEN.map((k) => (
            <Link
              key={k.title}
              to="/katalog"
              className="group relative overflow-hidden rounded-2xl h-48 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <img
                src={k.img}
                alt={k.title}
                className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${k.color}`} />
              <div className="absolute inset-0 p-5 flex flex-col justify-end">
                <div className="flex items-center gap-2 mb-1">
                  <k.icon className="h-5 w-5 text-[#C9A84C]" />
                  <span className="text-xs text-[#C9A84C] font-semibold">{k.count} Modelle</span>
                </div>
                <div className="font-bold text-white text-lg leading-tight">{k.title}</div>
                <div className="text-white/80 text-xs mt-1">{k.desc}</div>
              </div>
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition">
                <ArrowRight className="h-5 w-5 text-[#C9A84C]" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── BESTSELLER SLIDER ────────────────────────────────────── */}
      <section className="bg-[#F0F4F8] py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-[#C9A84C]">
                Bestseller
              </span>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold text-[#0A1E3D]">
                Beliebteste Container
              </h2>
            </div>
            <Link
              to="/katalog"
              className="hidden md:inline-flex items-center text-sm font-semibold text-[#0A1E3D] hover:text-[#C9A84C] transition"
            >
              Alle {CONTAINERS.length} Modelle →
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {topProducts.map((c) => (
              <Link
                key={c.id}
                to="/container/$id"
                params={{ id: c.id }}
                className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-[#C9A84C]/40 transition-all duration-300"
              >
                <div className="aspect-[16/10] overflow-hidden bg-gray-100 relative">
                  <img
                    src={c.bild}
                    alt={c.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                    loading="lazy"
                  />
                  {/* Badges */}
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-xs font-bold ${
                      c.zustand === "Neu"
                        ? "bg-emerald-500 text-white"
                        : "bg-amber-500 text-white"
                    }`}
                  >
                    {c.zustand === "Neu" ? "NEU" : "Überholt"}
                  </span>
                  {c.angebot && (
                    <span className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                      ANGEBOT
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="text-xs text-[#C9A84C] font-semibold uppercase tracking-wide">
                    {c.kategorie}
                  </div>
                  <div className="mt-1 font-bold text-[#0A1E3D] text-base leading-tight line-clamp-1">
                    {c.name}
                  </div>
                  <div className="mt-1 text-sm text-gray-500 line-clamp-2">{c.kurz}</div>
                  <StarRating rating={c.bewertung} count={c.bewertungenAnzahl} />
                  <div className="mt-3 flex items-end justify-between">
                    <div>
                      <div className="text-xs text-gray-400 line-through">{formatEUR(c.uvp)}</div>
                      <div className="text-2xl font-extrabold text-red-600">{formatEUR(c.preis)}</div>
                      <div className="text-[10px] text-gray-400">zzgl. MwSt.</div>
                    </div>
                    <span className="inline-flex items-center text-sm font-semibold text-[#0A1E3D] group-hover:text-[#C9A84C] transition">
                      Details →
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-amber-600 font-medium">
                    ⚡ Nur noch {c.lagerbestand} verfügbar
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/katalog"
              className="inline-flex items-center h-11 px-8 rounded-lg bg-[#0A1E3D] text-white font-semibold hover:bg-[#0A1E3D]/90 transition"
            >
              Alle Container ansehen <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY HANSECONTAINER ────────────────────────────────────── */}
      <section className="bg-[#0A1E3D] text-white py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#C9A84C]">
              Warum HanseContainer?
            </span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold">Vier starke Gründe für uns</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Globe, t: "Europaweite Lieferung", d: "EU, Schweiz, Norwegen, UK – direkt ab Hamburg." },
              { icon: Clock, t: "48h-Expresslieferung", d: "Bei Lagerware ab Auftragsbestätigung." },
              { icon: ShieldCheck, t: "5 Jahre Garantie", d: "Auf alle Neubauten, schriftlich." },
              { icon: Award, t: "ISO 9001 zertifiziert", d: "Geprüftes Qualitätsmanagement." },
            ].map((f) => (
              <div key={f.t} className="text-center">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-[#C9A84C]/20 mb-4">
                  <f.icon className="h-8 w-8 text-[#C9A84C]" />
                </div>
                <div className="text-xl font-bold mb-2">{f.t}</div>
                <p className="text-sm text-white/70">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST / ABOUT ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 md:px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-[#C9A84C]">
              Über HanseContainer
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#0A1E3D]">
              Direkt vom Containerterminal Hamburg
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Seit 2012 liefern wir professionelle mobile Raumlösungen für Bauunternehmen, Logistik,
              Events und öffentliche Auftraggeber. Unser Standort direkt am Containerterminal Hamburg
              bedeutet kurze Wege, geprüfte Qualität und faire Preise – ohne Zwischenhändler.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Über 200 Container ab Lager sofort verfügbar",
                "Individueller Ausbau: Strom, Klima, Fenster, Isolierung",
                "5 Jahre Garantie auf alle Neubauten (schriftlich)",
                "Lieferung in alle EU-Länder, Schweiz, Norwegen und UK",
                "B2B-Partner für über 1.200 Unternehmen in 14 Ländern",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#C9A84C] shrink-0 mt-0.5" />
                  <span className="text-gray-700">{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-3">
              <Link
                to="/ueber-uns"
                className="inline-flex items-center h-10 px-6 rounded-lg bg-[#0A1E3D] text-white text-sm font-semibold hover:bg-[#0A1E3D]/90 transition"
              >
                Mehr erfahren
              </Link>
              <Link
                to="/grosskunden"
                className="inline-flex items-center h-10 px-6 rounded-lg border border-[#0A1E3D] text-[#0A1E3D] text-sm font-semibold hover:bg-[#0A1E3D]/5 transition"
              >
                Großkunden
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-gray-200 shadow-xl">
              <img
                src={heroImg}
                alt="HanseContainer Lager Hamburg"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Stats overlay */}
            <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl p-5 border border-gray-100">
              <div className="text-3xl font-extrabold text-[#0A1E3D]">1.200+</div>
              <div className="text-sm text-gray-500 mt-1">B2B-Kunden in 14 Ländern</div>
            </div>
            <div className="absolute -top-5 -right-5 bg-[#C9A84C] rounded-2xl shadow-xl p-5">
              <div className="text-3xl font-extrabold text-[#0A1E3D]">200+</div>
              <div className="text-sm text-[#0A1E3D]/80 mt-1">Container ab Lager</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST LOGOS ──────────────────────────────────────────── */}
      <section className="bg-gray-50 py-14 border-y border-gray-100">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="text-center text-sm text-gray-400 font-medium uppercase tracking-wider mb-8">
            Bereits über 1.200 zufriedene Kunden in 14 Ländern
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {TRUST_LOGOS.map((l) => (
              <div
                key={l.name}
                className="h-10 flex items-center px-6 bg-white rounded-lg border border-gray-200 shadow-sm"
              >
                <span
                  className="font-bold text-sm tracking-tight"
                  style={{ color: l.color }}
                >
                  {l.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 md:px-6 py-20">
        <div className="rounded-3xl bg-gradient-to-br from-[#0A1E3D] via-[#0d2a58] to-[#0A1E3D] text-white p-10 md:p-14 flex flex-col md:flex-row md:items-center gap-8 justify-between shadow-2xl relative overflow-hidden">
          {/* Decorative gold lines */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#C9A84C]" />
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#C9A84C]/30" />
          <div>
            <div className="text-[#C9A84C] text-sm font-semibold uppercase tracking-wider mb-2">
              Individuelles Angebot
            </div>
            <h3 className="text-2xl md:text-3xl font-bold">
              Container fürs Projekt? Wir beraten Sie.
            </h3>
            <p className="mt-2 text-white/75">
              Individuelles Angebot inkl. Lieferkosten innerhalb von 24 Stunden.
              <br />
              Alle Preise zzgl. MwSt. und Fracht. Lieferung in alle EU-Länder, CH, NO und UK.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <InquiryDialog
              trigger={
                <button className="inline-flex items-center h-12 px-8 rounded-xl bg-[#C9A84C] text-[#0A1E3D] font-bold text-base hover:bg-[#C9A84C]/90 transition shadow-lg shadow-[#C9A84C]/30">
                  <PhoneCall className="mr-2 h-5 w-5" />
                  Jetzt Angebot anfordern
                </button>
              }
            />
            <a
              href="tel:+4940350994410"
              className="inline-flex items-center h-12 px-8 rounded-xl border border-white/30 text-white font-semibold hover:bg-white/10 transition"
            >
              +49 40 350 99 44 10
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
