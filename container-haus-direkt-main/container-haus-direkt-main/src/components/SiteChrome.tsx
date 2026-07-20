import { Link } from "@tanstack/react-router";
import { Menu, X, Phone, Mail, MapPin, Package, ChevronDown } from "lucide-react";
import { useState } from "react";

const NAV = [
  { to: "/", label: "Start" },
  { to: "/katalog", label: "Container kaufen" },
  { to: "/grosskunden", label: "Großkunden" },
  { to: "/ueber-uns", label: "Über uns" },
  { to: "/kontakt", label: "Kontakt" },
] as const;

const KATEGORIEN_NAV = [
  { label: "Bürocontainer", kat: "Bürocontainer" },
  { label: "Sanitärcontainer", kat: "Sanitärcontainer" },
  { label: "Mannschaftscontainer", kat: "Mannschaftscontainer" },
  { label: "Magazincontainer", kat: "Magazincontainer" },
  { label: "Kühlcontainer", kat: "Kühlcontainer" },
  { label: "Spezialcontainer", kat: "Spezialcontainer" },
  { label: "Containeranlagen", kat: "Containeranlagen" },
];

function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center h-9 w-9 rounded-lg bg-[#0A1E3D] ${className}`}
      aria-hidden
    >
      <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
        {/* Container shape */}
        <rect x="2" y="9" width="28" height="15" rx="1.5" stroke="#C9A84C" strokeWidth="2" />
        {/* Vertical ribs */}
        <path d="M8 9v15M14 9v15M20 9v15M26 9v15" stroke="#C9A84C" strokeWidth="1.2" opacity="0.6" />
        {/* Door lines */}
        <path d="M16 12v9" stroke="#ffffff" strokeWidth="1.5" />
        {/* Corner castings */}
        <rect x="2" y="9" width="3" height="3" rx="0.5" fill="#C9A84C" />
        <rect x="27" y="9" width="3" height="3" rx="0.5" fill="#C9A84C" />
        <rect x="2" y="21" width="3" height="3" rx="0.5" fill="#C9A84C" />
        <rect x="27" y="21" width="3" height="3" rx="0.5" fill="#C9A84C" />
      </svg>
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [katalogOpen, setKatalogOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 shadow-md">
      {/* Top bar */}
      <div className="hidden md:block bg-[#0A1E3D] text-white/90 text-xs">
        <div className="mx-auto max-w-7xl px-6 h-9 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3 w-3 text-[#C9A84C]" />
              Zum Containerterminal 9, 21129 Hamburg
            </span>
            <a
              href="tel:+4940350994410"
              className="flex items-center gap-1.5 hover:text-[#C9A84C] transition"
            >
              <Phone className="h-3 w-3 text-[#C9A84C]" />
              +49 40 350 99 44 10
            </a>
            <a
              href="mailto:info@hanse-container.de"
              className="flex items-center gap-1.5 hover:text-[#C9A84C] transition"
            >
              <Mail className="h-3 w-3 text-[#C9A84C]" />
              info@hanse-container.de
            </a>
          </div>
          <span className="text-white/70">
            🚢 Europaweite Lieferung · EU, CH, NO, UK · Seit 2012
          </span>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <Logo />
            <span className="font-bold tracking-tight text-lg leading-none">
              <span className="text-[#0A1E3D]">Hanse</span>
              <span className="text-[#C9A84C]">Container</span>
              <span className="ml-1 text-xs font-medium text-gray-500 align-middle">GmbH</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
            <Link
              to="/"
              className="px-3 py-2 rounded-md text-gray-700 hover:text-[#0A1E3D] hover:bg-gray-50 [&.active]:text-[#0A1E3D] [&.active]:font-semibold transition"
            >
              Start
            </Link>

            {/* Katalog with dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setKatalogOpen(true)}
              onMouseLeave={() => setKatalogOpen(false)}
            >
              <Link
                to="/katalog"
                className="flex items-center gap-1 px-3 py-2 rounded-md text-gray-700 hover:text-[#0A1E3D] hover:bg-gray-50 [&.active]:text-[#0A1E3D] [&.active]:font-semibold transition"
              >
                Container kaufen
                <ChevronDown className={`h-3.5 w-3.5 transition ${katalogOpen ? "rotate-180" : ""}`} />
              </Link>
              {katalogOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 rounded-xl shadow-xl p-2 z-50">
                  <div className="px-2 py-1.5 text-[10px] uppercase tracking-wider text-gray-400 font-semibold">
                    Kategorien
                  </div>
                  {KATEGORIEN_NAV.map((k) => (
                    <Link
                      key={k.kat}
                      to="/katalog"
                      search={{ kat: k.kat } as Record<string, string>}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-[#0A1E3D]/5 hover:text-[#0A1E3D] transition"
                      onClick={() => setKatalogOpen(false)}
                    >
                      <Package className="h-3.5 w-3.5 text-[#C9A84C]" />
                      {k.label}
                    </Link>
                  ))}
                  <div className="border-t border-gray-100 mt-1 pt-1">
                    <Link
                      to="/katalog"
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-[#0A1E3D] hover:bg-[#0A1E3D]/5 transition"
                      onClick={() => setKatalogOpen(false)}
                    >
                      Alle Container →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/grosskunden"
              className="px-3 py-2 rounded-md text-gray-700 hover:text-[#0A1E3D] hover:bg-gray-50 [&.active]:text-[#0A1E3D] [&.active]:font-semibold transition"
            >
              Großkunden
            </Link>
            <Link
              to="/ueber-uns"
              className="px-3 py-2 rounded-md text-gray-700 hover:text-[#0A1E3D] hover:bg-gray-50 [&.active]:text-[#0A1E3D] [&.active]:font-semibold transition"
            >
              Über uns
            </Link>
            <Link
              to="/kontakt"
              className="px-3 py-2 rounded-md text-gray-700 hover:text-[#0A1E3D] hover:bg-gray-50 [&.active]:text-[#0A1E3D] [&.active]:font-semibold transition"
            >
              Kontakt
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+4940350994410"
              className="flex items-center gap-2 text-sm font-semibold text-[#0A1E3D] hover:text-[#C9A84C] transition"
            >
              <Phone className="h-4 w-4" />
              +49 40 350 99 44 10
            </a>
            <Link
              to="/katalog"
              className="inline-flex h-9 items-center rounded-lg bg-[#C9A84C] px-5 text-sm font-semibold text-[#0A1E3D] hover:bg-[#C9A84C]/90 transition shadow-sm"
            >
              Zum Katalog
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menü"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-b border-gray-200 shadow-lg">
          <nav className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base text-gray-700 hover:bg-gray-50 [&.active]:text-[#0A1E3D] [&.active]:font-semibold"
              >
                {n.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-gray-100 mt-2">
              <a
                href="tel:+4940350994410"
                className="flex items-center gap-2 px-3 py-2 text-[#0A1E3D] font-semibold"
              >
                <Phone className="h-4 w-4" />
                +49 40 350 99 44 10
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-0 border-t border-gray-200 bg-[#0A1E3D] text-white">
      {/* Trust bar */}
      <div className="bg-[#C9A84C]">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-3">
          <div className="flex flex-wrap items-center justify-center gap-6 text-[#0A1E3D] text-sm font-semibold">
            <span className="flex items-center gap-2">🚛 Europaweite Lieferung EU, CH, NO, UK</span>
            <span className="hidden md:block opacity-40">|</span>
            <span className="flex items-center gap-2">⏱ 48h-Expresslieferung</span>
            <span className="hidden md:block opacity-40">|</span>
            <span className="flex items-center gap-2">🔧 5 Jahre Garantie auf Neubauten</span>
            <span className="hidden md:block opacity-40">|</span>
            <span className="flex items-center gap-2">📦 200+ Container ab Lager</span>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-white/10">
              <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
                <rect x="2" y="9" width="28" height="15" rx="1.5" stroke="#C9A84C" strokeWidth="2" />
                <path d="M8 9v15M14 9v15M20 9v15M26 9v15" stroke="#C9A84C" strokeWidth="1.2" opacity="0.6" />
                <rect x="2" y="9" width="3" height="3" rx="0.5" fill="#C9A84C" />
                <rect x="27" y="9" width="3" height="3" rx="0.5" fill="#C9A84C" />
                <rect x="2" y="21" width="3" height="3" rx="0.5" fill="#C9A84C" />
                <rect x="27" y="21" width="3" height="3" rx="0.5" fill="#C9A84C" />
              </svg>
            </span>
            <span className="font-bold text-xl">
              <span className="text-white">Hanse</span>
              <span className="text-[#C9A84C]">Container</span>
            </span>
          </div>
          <p className="text-sm text-white/70 leading-relaxed">
            Container nach Maß – europaweit geliefert, direkt vom Hafen.
            Ihr B2B-Fachhändler für mobile Raumlösungen seit 2012.
          </p>
          <div className="mt-4 text-sm text-white/60 space-y-1">
            <div>USt-IdNr.: DE123456789</div>
            <div>GF: Ralf Hanewald</div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/90">Sortiment</h4>
          <ul className="space-y-2 text-sm text-white/70">
            {[
              "Bürocontainer",
              "Sanitärcontainer",
              "Mannschaftscontainer",
              "Magazincontainer",
              "Kühlcontainer",
              "Spezialcontainer",
              "Containeranlagen",
            ].map((k) => (
              <li key={k}>
                <Link to="/katalog" className="hover:text-[#C9A84C] transition">
                  {k}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/90">Unternehmen</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li>
              <Link to="/ueber-uns" className="hover:text-[#C9A84C] transition">
                Über HanseContainer
              </Link>
            </li>
            <li>
              <Link to="/grosskunden" className="hover:text-[#C9A84C] transition">
                Großkunden & B2B
              </Link>
            </li>
            <li>
              <Link to="/kontakt" className="hover:text-[#C9A84C] transition">
                Kontakt
              </Link>
            </li>
            <li>
              <Link to="/impressum" className="hover:text-[#C9A84C] transition">
                Impressum
              </Link>
            </li>
            <li>
              <Link to="/admin" className="hover:text-[#C9A84C] transition">
                Admin
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/90">Kontakt</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#C9A84C]" />
              <span>
                Zum Containerterminal 9<br />
                21129 Hamburg, Deutschland
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-[#C9A84C]" />
              <a href="tel:+4940350994410" className="hover:text-[#C9A84C] transition">
                +49 40 350 99 44 10
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-[#C9A84C]" />
              <a href="mailto:info@hanse-container.de" className="hover:text-[#C9A84C] transition">
                info@hanse-container.de
              </a>
            </li>
          </ul>
          <div className="mt-5 text-sm text-white/60">
            <div className="font-semibold text-white/80 mb-1">Lieferländer</div>
            <div>🇩🇪 🇦🇹 🇨🇭 🇳🇱 🇧🇪 🇫🇷 🇵🇱 🇩🇰 🇸🇪 🇳🇴 🇬🇧 🇪🇸 🇮🇹 🇨🇿</div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-4 text-xs text-white/50 flex flex-wrap justify-between gap-2">
          <span>
            © {new Date().getFullYear()} HanseContainer GmbH · GF Ralf Hanewald · Zum Containerterminal 9, 21129 Hamburg.
            Alle Rechte vorbehalten.
          </span>
          <span>Alle Preise verstehen sich zzgl. MwSt. und Lieferkosten.</span>
        </div>
      </div>
    </footer>
  );
}
