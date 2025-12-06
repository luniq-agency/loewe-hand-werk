// lib/jetadmin.ts
const BASE = process.env.JETADMIN_API_BASE!;
const KEY = process.env.JETADMIN_API_KEY!;

async function safeFetch(url: string, opts: RequestInit = {}) {
  const res = await fetch(url, {
    ...opts,
    headers: {
      Authorization: `Bearer ${KEY}`,
      "Content-Type": "application/json",
      ...(opts.headers || {}),
    },
    cache: "no-store",
  });
  if (!res.ok) {
    const txt = await res.text();
    console.error("[jetadmin] fetch error:", res.status, url, txt);
    throw new Error(`JetAdmin fetch failed (${res.status})`);
  }
  return res.json();
}

/** 1) ID per Slug finden */
export async function getEventIdBySlug(slug: string): Promise<string | null> {
  // <- Passe den Filter an deine JetAdmin-API-Syntax an!
  const url = `${BASE}/mywumby2?slug__in=${encodeURIComponent(slug)}`;
  const data: any = await safeFetch(url);
  const item = (data.results || data.data || data)?.[0];
  return item?.id ?? null;
}

/** 2) Event per ID laden */
export async function getEventById(id: string) {
  const url = `${BASE}/mywumby2/${encodeURIComponent(id)}`;
  const eventData: any = await safeFetch(url);
  console.log(eventData);
  // JetAdmin kann entweder single resource oder wrapper zurückgeben
  return eventData || null;
}

/** 3) Tickets per Event-ID */
export async function getTicketsByEvent(eventId: string) {
  // Passe Filter an JetAdmin an; hier ein Beispiel:
  const url = `${BASE}/vg89jpw5?event__in=${encodeURIComponent(eventId)}`;
  return safeFetch(url);
}

export async function getJobs(organizer: number) {
  const jobUrl = `${BASE}/a9fxdy4t?publisher__in=${encodeURIComponent(organizer)}`;
  const data = await safeFetch(jobUrl);

  console.log("JetAdmin Jobs:", data);

  // JetAdmin liefert meist data.results oder data.data
  return data?.results || data?.data || [];
}

export async function postApplication(applicationData: Record<string, any>) {
  const postUrl = `${BASE}/f4uhfbij`;

  try {
    const res = await fetch(postUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // ⚠️ Wichtig: Dein JetAdmin API Key (nur serverseitig!)
        Authorization: `Bearer ${process.env.JETADMIN_API_KEY}`,
      },
      body: JSON.stringify(applicationData),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("❌ Fehler beim Erstellen der Bewerbung:", errorText);
      throw new Error(`JetAdmin error: ${errorText}`);
    }

    const data = await res.json();
    console.log("✅ Bewerbung erfolgreich erstellt:", data);
    return data;
  } catch (err) {
    console.error("❌ postApplication failed:", err);
    throw err;
  }
}
