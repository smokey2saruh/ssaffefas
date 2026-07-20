import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { addAnfrage } from "@/lib/anfragen";
import { toast } from "sonner";

export const Route = createFileRoute("/kontakt")({
  head: () => ({
    meta: [
      { title: "Kontakt – ContainerPlus GmbH | Beratung & Bestellung" },
      { name: "description", content: "Fragen zu Containern? Tel. +49 471 891 55 33 0 oder info@containerplus.de. Antwort innerhalb von 24 Stunden." },
      { property: "og:title", content: "Kontakt – ContainerPlus GmbH" },
      { property: "og:url", content: "/kontakt" },
    ],
    links: [{ rel: "canonical", href: "/kontakt" }],
  }),
  component: Kontakt,
});

function Kontakt() {
  const [sent, setSent] = useState(false);
  const [consent, setConsent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) { toast.error("Bitte Datenschutz-Einwilligung bestätigen."); return; }
    const fd = new FormData(e.currentTarget);
    addAnfrage({
      firma: String(fd.get("firma") || ""),
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      telefon: String(fd.get("telefon") || ""),
      container_typ: "Kontaktanfrage",
      menge: 0,
      lieferadresse: "",
      nachricht: String(fd.get("nachricht") || ""),
    });
    setSent(true);
    toast.success("Nachricht gesendet");
  }

  return (
    <div className="mx-auto max-w-6xl px-4 md:px-6 py-16">
      <span className="text-sm font-semibold uppercase tracking-wider text-[var(--color-primary)]">Kontakt</span>
      <h1 className="mt-2 text-4xl md:text-5xl font-bold">Sprechen Sie mit uns.</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Wir beraten Sie individuell – ob Einzelcontainer oder Flottenprojekt. Antwort innerhalb von 24 Stunden.
      </p>

      <div className="mt-12 grid md:grid-cols-[1fr_1.5fr] gap-12">
        <div className="space-y-6">
          <div>
            <h2 className="font-semibold text-lg">ContainerPlus GmbH</h2>
            <p className="text-sm text-muted-foreground">Geschäftsführer: Ralf Hanewald</p>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-[var(--color-accent)] mt-0.5" />
            <div className="text-sm">
              <div className="font-medium">Anschrift & Lager</div>
              <div className="text-muted-foreground">Am Stahlwerk 15<br />27572 Bremerhaven</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="h-5 w-5 text-[var(--color-accent)] mt-0.5" />
            <div className="text-sm">
              <div className="font-medium">Telefon</div>
              <a href="tel:+494718915533" className="text-[var(--color-primary)] hover:underline">+49 471 891 55 33 0</a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="h-5 w-5 text-[var(--color-accent)] mt-0.5" />
            <div className="text-sm">
              <div className="font-medium">E-Mail</div>
              <a href="mailto:info@containerplus.de" className="text-[var(--color-primary)] hover:underline">info@containerplus.de</a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="h-5 w-5 text-[var(--color-accent)] mt-0.5" />
            <div className="text-sm">
              <div className="font-medium">Öffnungszeiten</div>
              <div className="text-muted-foreground">Mo–Fr 07:30 – 17:00 Uhr<br />Sa nach Vereinbarung</div>
            </div>
          </div>

          <div className="rounded-lg overflow-hidden border border-border aspect-[4/3]">
            <iframe
              title="Standort ContainerPlus GmbH, Bremerhaven"
              src="https://www.openstreetmap.org/export/embed.html?bbox=8.55%2C53.52%2C8.62%2C53.57&layer=mapnik&marker=53.545%2C8.585"
              className="h-full w-full border-0"
              loading="lazy"
            />
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 md:p-8">
          {sent ? (
            <div className="py-10 text-center">
              <h3 className="text-2xl font-bold">Vielen Dank!</h3>
              <p className="mt-3 text-muted-foreground">Wir melden uns innerhalb von 24 Stunden unter info@containerplus.de.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="firma">Firma</Label>
                  <Input id="firma" name="firma" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input id="name" name="name" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">E-Mail *</Label>
                  <Input id="email" name="email" type="email" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="telefon">Telefon</Label>
                  <Input id="telefon" name="telefon" type="tel" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="nachricht">Nachricht *</Label>
                <Textarea id="nachricht" name="nachricht" rows={5} required />
              </div>
              <div className="flex items-start gap-2">
                <Checkbox id="c" checked={consent} onCheckedChange={(v) => setConsent(v === true)} />
                <Label htmlFor="c" className="text-sm font-normal leading-snug">
                  Ich bin mit der Speicherung meiner Daten zur Bearbeitung dieser Anfrage einverstanden. *
                </Label>
              </div>
              <Button type="submit" size="lg" className="bg-[var(--color-accent)] text-[var(--color-accent-foreground)] hover:opacity-90">
                Nachricht senden
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
