import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { loadAnfragen, updateStatus, type Anfrage } from "@/lib/anfragen";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { LogOut, Lock } from "lucide-react";

const PASSWORD = "containerplus2024!";
const SESSION_KEY = "containerplus_admin_ok";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin – ContainerPlus GmbH" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Admin,
});

function Admin() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined" && window.sessionStorage.getItem(SESSION_KEY) === "1") setOk(true);
  }, []);

  if (!ok) return <Gate onOk={() => setOk(true)} />;
  return <Dashboard onLogout={() => { window.sessionStorage.removeItem(SESSION_KEY); setOk(false); }} />;
}

function Gate({ onOk }: { onOk: () => void }) {
  const [err, setErr] = useState(false);
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-anthracite)] px-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const v = new FormData(e.currentTarget).get("pw");
          if (v === PASSWORD) {
            window.sessionStorage.setItem(SESSION_KEY, "1");
            onOk();
          } else setErr(true);
        }}
        className="w-full max-w-sm bg-card border border-border rounded-lg p-8 space-y-4"
      >
        <div className="flex items-center gap-2 text-[var(--color-primary)]">
          <Lock className="h-5 w-5" />
          <h1 className="text-xl font-bold">Admin-Bereich</h1>
        </div>
        <p className="text-sm text-muted-foreground">Bitte Passwort eingeben, um auf die Anfragen zuzugreifen.</p>
        <div className="grid gap-2">
          <Label htmlFor="pw">Passwort</Label>
          <Input id="pw" name="pw" type="password" autoFocus />
        </div>
        {err && <p className="text-sm text-destructive">Falsches Passwort.</p>}
        <Button type="submit" className="w-full">Anmelden</Button>
        <Link to="/" className="block text-center text-xs text-muted-foreground hover:text-foreground">← Zur Website</Link>
      </form>
    </div>
  );
}

function statusColor(s: Anfrage["status"]) {
  if (s === "neu") return "bg-[var(--color-accent)] text-[var(--color-accent-foreground)]";
  if (s === "in Bearbeitung") return "bg-[var(--color-primary)] text-primary-foreground";
  return "bg-secondary text-secondary-foreground";
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [list, setList] = useState<Anfrage[]>([]);
  const [filter, setFilter] = useState<string>("");
  const [sortDesc, setSortDesc] = useState(true);

  function refresh() { setList(loadAnfragen()); }
  useEffect(() => { refresh(); }, []);

  const filtered = useMemo(() => {
    let r = filter ? list.filter((a) => a.status === filter) : list;
    r = [...r].sort((a, b) => (a.created_at < b.created_at ? 1 : -1) * (sortDesc ? 1 : -1));
    return r;
  }, [list, filter, sortDesc]);

  return (
    <div className="min-h-screen bg-secondary/30">
      <header className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold">
            <span className="inline-block h-6 w-6 rounded bg-[var(--color-primary)]" />
            Admin · Anfragen
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">Zur Website</Link>
            <Button variant="outline" size="sm" onClick={onLogout}><LogOut className="h-4 w-4 mr-2" /> Abmelden</Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 md:px-6 py-8">
        <div className="flex flex-wrap items-center gap-3 justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Kundenanfragen</h1>
            <p className="text-sm text-muted-foreground">{filtered.length} Einträge</p>
          </div>
          <div className="flex gap-3">
            <select value={filter} onChange={(e) => setFilter(e.target.value)} className="h-10 rounded-md border border-input bg-background px-3 text-sm">
              <option value="">Alle Status</option>
              <option value="neu">Neu</option>
              <option value="in Bearbeitung">In Bearbeitung</option>
              <option value="abgeschlossen">Abgeschlossen</option>
            </select>
            <select value={sortDesc ? "desc" : "asc"} onChange={(e) => setSortDesc(e.target.value === "desc")} className="h-10 rounded-md border border-input bg-background px-3 text-sm">
              <option value="desc">Neueste zuerst</option>
              <option value="asc">Älteste zuerst</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-card border border-border rounded-lg p-16 text-center text-muted-foreground">
            Noch keine Anfragen. Anfragen aus dem Formular erscheinen hier.
          </div>
        ) : (
          <div className="grid gap-4">
            {filtered.map((a) => (
              <div key={a.id} className="bg-card border border-border rounded-lg p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge className={statusColor(a.status)}>{a.status}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(a.created_at).toLocaleString("de-DE")}
                      </span>
                    </div>
                    <div className="mt-2 font-semibold text-lg">{a.name}{a.firma && <span className="text-muted-foreground font-normal"> · {a.firma}</span>}</div>
                    <div className="text-sm text-muted-foreground">
                      <a className="hover:underline" href={`mailto:${a.email}`}>{a.email}</a>
                      {" · "}
                      <a className="hover:underline" href={`tel:${a.telefon}`}>{a.telefon}</a>
                    </div>
                  </div>
                  <select
                    value={a.status}
                    onChange={(e) => { updateStatus(a.id, e.target.value as Anfrage["status"]); refresh(); }}
                    className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                  >
                    <option value="neu">Neu</option>
                    <option value="in Bearbeitung">In Bearbeitung</option>
                    <option value="abgeschlossen">Abgeschlossen</option>
                  </select>
                </div>
                <div className="mt-4 grid sm:grid-cols-3 gap-4 text-sm">
                  <Field label="Container">{a.container_typ}</Field>
                  <Field label="Menge">{a.menge}</Field>
                  <Field label="Lieferung">{a.lieferadresse || "–"}</Field>
                </div>
                {a.nachricht && (
                  <div className="mt-4">
                    <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Nachricht</div>
                    <p className="text-sm whitespace-pre-wrap">{a.nachricht}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 font-medium">{children}</div>
    </div>
  );
}
