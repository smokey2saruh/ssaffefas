import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { title: "Impressum – ContainerPlus GmbH" },
      { name: "description", content: "Impressum und Anbieterkennzeichnung nach § 5 TMG der ContainerPlus GmbH, Bremerhaven." },
      { name: "robots", content: "noindex" },
      { property: "og:url", content: "/impressum" },
    ],
    links: [{ rel: "canonical", href: "/impressum" }],
  }),
  component: Impressum,
});

function Impressum() {
  return (
    <div className="mx-auto max-w-3xl px-4 md:px-6 py-16">
      <h1 className="text-3xl md:text-4xl font-bold">Impressum</h1>
      <p className="mt-6 text-sm text-muted-foreground">Angaben gemäß § 5 TMG</p>

      <div className="mt-6 space-y-1">
        <div className="font-semibold">ContainerPlus GmbH</div>
        <div>Am Stahlwerk 15</div>
        <div>27572 Bremerhaven</div>
        <div>Deutschland</div>
      </div>

      <div className="mt-6 space-y-1">
        <div>Telefon: <a href="tel:+494718915533" className="text-[var(--color-primary)] hover:underline">+49 471 891 55 33 0</a></div>
        <div>E-Mail: <a href="mailto:info@containerplus.de" className="text-[var(--color-primary)] hover:underline">info@containerplus.de</a></div>
      </div>

      <h2 className="mt-10 text-xl font-semibold">Vertretungsberechtigter Geschäftsführer</h2>
      <p className="mt-2">Ralf Hanewald</p>

      <h2 className="mt-10 text-xl font-semibold">Handelsregister</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Registergericht Bremen · Registernummer auf Anfrage · USt-IdNr. auf Anfrage
      </p>

      <h2 className="mt-10 text-xl font-semibold">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
      <p className="mt-2">Ralf Hanewald (Anschrift wie oben)</p>

      <h2 className="mt-10 text-xl font-semibold">Haftungsausschluss</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Die Inhalte dieser Website wurden mit größtmöglicher Sorgfalt erstellt. Für die Richtigkeit,
        Vollständigkeit und Aktualität der Inhalte wird jedoch keine Gewähr übernommen. Abbildungen
        können vom tatsächlichen Produkt abweichen. Preise verstehen sich, sofern nicht anders
        angegeben, in Euro zzgl. gesetzlicher Mehrwertsteuer und zzgl. Lieferung.
      </p>
    </div>
  );
}
