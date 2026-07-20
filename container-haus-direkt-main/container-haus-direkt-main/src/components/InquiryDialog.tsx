import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addAnfrage } from "@/lib/anfragen";
import { KATEGORIEN, CONTAINERS } from "@/lib/containers";
import { CheckCircle2, ChevronRight, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Props {
  trigger: React.ReactNode;
  defaultContainer?: string;
}

const EU_COUNTRIES = [
  "Deutschland", "Österreich", "Schweiz", "Niederlande", "Belgien",
  "Frankreich", "Polen", "Dänemark", "Schweden", "Norwegen",
  "UK", "Spanien", "Italien", "Tschechien", "Luxemburg",
  "Finnland", "Irland", "Portugal", "Griechenland", "Ungarn",
  "Slowakei", "Slowenien", "Kroatien", "Rumänien", "Bulgarien",
  "Estland", "Lettland", "Litauen", "Sonstiges",
];

const STEPS = ["Container & Menge", "Lieferort", "Ihre Daten"];

export function InquiryDialog({ trigger, defaultContainer = "" }: Props) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  // Step 1
  const [containerTyp, setContainerTyp] = useState(defaultContainer);
  const [menge, setMenge] = useState(1);

  // Step 2
  const [lieferland, setLieferland] = useState("Deutschland");
  const [lieferplz, setLieferplz] = useState("");

  // Step 3
  const [firma, setFirma] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [telefon, setTelefon] = useState("");
  const [nachricht, setNachricht] = useState("");
  const [datenschutz, setDatenschutz] = useState(false);

  function handleClose() {
    setOpen(false);
    setTimeout(() => {
      setStep(0);
      setDone(false);
    }, 300);
  }

  async function handleSubmit() {
    if (!datenschutz) {
      toast.error("Bitte stimmen Sie der Datenschutzerklärung zu.");
      return;
    }
    if (!name || !email || !telefon) {
      toast.error("Bitte füllen Sie alle Pflichtfelder aus.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    addAnfrage({
      firma,
      name,
      email,
      telefon,
      container_typ: containerTyp || "Nicht angegeben",
      menge,
      lieferland,
      lieferplz,
      nachricht,
      typ: "standard",
    });
    setLoading(false);
    setDone(true);
    toast.success("Anfrage erfolgreich gesendet! Wir melden uns innerhalb von 24 Stunden.");
  }

  const allContainerLabels = CONTAINERS.map((c) => c.name);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-[#0A1E3D] text-xl">
            {done ? "Anfrage gesendet" : "Kostenfreies Angebot anfordern"}
          </DialogTitle>
        </DialogHeader>

        {done ? (
          <div className="py-8 text-center space-y-4">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100 mx-auto">
              <CheckCircle2 className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-[#0A1E3D]">Vielen Dank, {name}!</h3>
            <p className="text-gray-600">
              Ihre Anfrage wurde erfolgreich übermittelt. Unser Team meldet sich innerhalb von{" "}
              <strong>24 Stunden</strong> mit einem individuellen Angebot inkl. Lieferkosten.
            </p>
            <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-500">
              <div>Container: <strong>{containerTyp || "Auf Anfrage"}</strong></div>
              <div>Menge: <strong>{menge} Einheit{menge === 1 ? "" : "en"}</strong></div>
              <div>Lieferung: <strong>{lieferland}{lieferplz && `, ${lieferplz}`}</strong></div>
            </div>
            <Button
              onClick={handleClose}
              className="bg-[#0A1E3D] text-white hover:bg-[#0A1E3D]/90"
            >
              Schließen
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Progress */}
            <div className="flex items-center gap-2">
              {STEPS.map((s, i) => (
                <div key={s} className="flex items-center gap-2 flex-1">
                  <div
                    className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                      i < step
                        ? "bg-emerald-500 text-white"
                        : i === step
                        ? "bg-[#0A1E3D] text-white"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {i < step ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
                  </div>
                  <span
                    className={`text-xs font-medium hidden sm:block ${
                      i === step ? "text-[#0A1E3D]" : "text-gray-400"
                    }`}
                  >
                    {s}
                  </span>
                  {i < STEPS.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 mx-1 ${i < step ? "bg-emerald-500" : "bg-gray-200"}`}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Step 1: Container & Menge */}
            {step === 0 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="container-typ" className="text-sm font-semibold">
                    Containertyp
                  </Label>
                  <select
                    id="container-typ"
                    value={containerTyp}
                    onChange={(e) => setContainerTyp(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm"
                  >
                    <option value="">Bitte auswählen</option>
                    <optgroup label="Kategorien">
                      {KATEGORIEN.map((k) => (
                        <option key={k} value={k}>
                          {k}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Konkrete Modelle">
                      {allContainerLabels.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>
                <div>
                  <Label htmlFor="menge" className="text-sm font-semibold">
                    Gewünschte Menge
                  </Label>
                  <div className="flex items-center gap-3 mt-1.5">
                    <button
                      type="button"
                      onClick={() => setMenge(Math.max(1, menge - 1))}
                      className="h-10 w-10 rounded-lg border border-gray-200 flex items-center justify-center text-lg font-bold hover:bg-gray-50"
                    >
                      −
                    </button>
                    <span className="text-xl font-bold text-[#0A1E3D] w-8 text-center">
                      {menge}
                    </span>
                    <button
                      type="button"
                      onClick={() => setMenge(menge + 1)}
                      className="h-10 w-10 rounded-lg border border-gray-200 flex items-center justify-center text-lg font-bold hover:bg-gray-50"
                    >
                      +
                    </button>
                    <span className="text-sm text-gray-500">
                      Einheit{menge === 1 ? "" : "en"}
                    </span>
                  </div>
                </div>
                <Button
                  onClick={() => setStep(1)}
                  className="w-full bg-[#0A1E3D] text-white hover:bg-[#0A1E3D]/90 h-11"
                >
                  Weiter <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            )}

            {/* Step 2: Lieferort */}
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="lieferland" className="text-sm font-semibold">
                    Lieferland *
                  </Label>
                  <select
                    id="lieferland"
                    value={lieferland}
                    onChange={(e) => setLieferland(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm"
                  >
                    {EU_COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="lieferplz" className="text-sm font-semibold">
                    PLZ / Postleitzahl (optional)
                  </Label>
                  <Input
                    id="lieferplz"
                    value={lieferplz}
                    onChange={(e) => setLieferplz(e.target.value)}
                    placeholder="z.B. 21129"
                    className="mt-1.5"
                  />
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-800">
                  🚛 Wir liefern in alle EU-Länder, Schweiz, Norwegen und UK. Transportkosten
                  werden im individuellen Angebot aufgeführt.
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setStep(0)}
                    className="flex-1"
                  >
                    Zurück
                  </Button>
                  <Button
                    onClick={() => setStep(2)}
                    className="flex-1 bg-[#0A1E3D] text-white hover:bg-[#0A1E3D]/90"
                  >
                    Weiter <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Kontaktdaten */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="firma" className="text-sm font-semibold">
                      Firma
                    </Label>
                    <Input
                      id="firma"
                      value={firma}
                      onChange={(e) => setFirma(e.target.value)}
                      placeholder="Musterfirma GmbH"
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label htmlFor="ansprechpartner" className="text-sm font-semibold">
                      Name *
                    </Label>
                    <Input
                      id="ansprechpartner"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Max Mustermann"
                      className="mt-1.5"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email" className="text-sm font-semibold">
                    E-Mail *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="max@musterfirma.de"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="telefon" className="text-sm font-semibold">
                    Telefon *
                  </Label>
                  <Input
                    id="telefon"
                    type="tel"
                    value={telefon}
                    onChange={(e) => setTelefon(e.target.value)}
                    placeholder="+49 40 …"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="nachricht" className="text-sm font-semibold">
                    Nachricht / Sonderwünsche
                  </Label>
                  <textarea
                    id="nachricht"
                    value={nachricht}
                    onChange={(e) => setNachricht(e.target.value)}
                    rows={3}
                    placeholder="Besondere Anforderungen, gewünschte Ausstattung, Lieferzeitraum …"
                    className="mt-1.5 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#0A1E3D]"
                  />
                </div>
                <div className="flex items-start gap-2">
                  <input
                    id="datenschutz"
                    type="checkbox"
                    checked={datenschutz}
                    onChange={(e) => setDatenschutz(e.target.checked)}
                    className="mt-0.5 accent-[#0A1E3D]"
                  />
                  <Label htmlFor="datenschutz" className="text-xs text-gray-500 font-normal cursor-pointer">
                    Ich stimme der Verarbeitung meiner Daten zur Bearbeitung der Anfrage zu. Ich
                    habe die Datenschutzhinweise der HanseContainer GmbH zur Kenntnis genommen.*
                  </Label>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                    Zurück
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex-1 bg-[#C9A84C] text-[#0A1E3D] font-bold hover:bg-[#C9A84C]/90"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Wird gesendet…
                      </>
                    ) : (
                      "Kostenfreies Angebot anfordern"
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
