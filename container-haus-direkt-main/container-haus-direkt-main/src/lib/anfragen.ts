export interface Anfrage {
  id: string;
  created_at: string;
  firma: string;
  name: string;
  email: string;
  telefon: string;
  container_typ: string;
  menge: number;
  lieferland: string;
  lieferplz: string;
  nachricht: string;
  status: "neu" | "in Bearbeitung" | "abgeschlossen";
  typ: "standard" | "grosskunde";
}

export interface Grosskunde {
  id: string;
  created_at: string;
  firma: string;
  ansprechpartner: string;
  email: string;
  telefon: string;
  land: string;
  jahresbedarf: string;
  container_typen: string;
  nachricht: string;
  status: "neu" | "in Bearbeitung" | "abgeschlossen";
}

const KEY_ANFRAGEN = "hanse_anfragen_v1";
const KEY_GROSSKUNDEN = "hanse_grosskunden_v1";

export function loadAnfragen(): Anfrage[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY_ANFRAGEN);
    return raw ? (JSON.parse(raw) as Anfrage[]) : [];
  } catch {
    return [];
  }
}

export function saveAnfragen(list: Anfrage[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY_ANFRAGEN, JSON.stringify(list));
}

export function addAnfrage(a: Omit<Anfrage, "id" | "created_at" | "status">): Anfrage {
  const neu: Anfrage = {
    ...a,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    status: "neu",
  };
  const all = loadAnfragen();
  all.unshift(neu);
  saveAnfragen(all);
  return neu;
}

export function updateStatus(id: string, status: Anfrage["status"]) {
  const all = loadAnfragen();
  const idx = all.findIndex((a) => a.id === id);
  if (idx >= 0) {
    all[idx].status = status;
    saveAnfragen(all);
  }
}

export function loadGrosskunden(): Grosskunde[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY_GROSSKUNDEN);
    return raw ? (JSON.parse(raw) as Grosskunde[]) : [];
  } catch {
    return [];
  }
}

export function saveGrosskunden(list: Grosskunde[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY_GROSSKUNDEN, JSON.stringify(list));
}

export function addGrosskunde(a: Omit<Grosskunde, "id" | "created_at" | "status">): Grosskunde {
  const neu: Grosskunde = {
    ...a,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    status: "neu",
  };
  const all = loadGrosskunden();
  all.unshift(neu);
  saveGrosskunden(all);
  return neu;
}

export function updateGrosskundeStatus(id: string, status: Grosskunde["status"]) {
  const all = loadGrosskunden();
  const idx = all.findIndex((a) => a.id === id);
  if (idx >= 0) {
    all[idx].status = status;
    saveGrosskunden(all);
  }
}
