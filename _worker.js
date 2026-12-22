// boekingenTON-v2 — API-koppeling testagenda (fase 2/3a, 22 dec 2026)
// Leest alleen vrij/bezet uit de Google Agenda "devlerk reserveren test"
// via het geheime iCal-adres in de omgevingsvariabele SECRET_ICAL_URL
// (Cloudflare Pages > Settings > Variables and secrets, encrypted).
// Het geheim staat nooit in deze code of in de repo.
// De API geeft alleen bezette tijdvakken terug, nooit titels of namen.

function unfold(ics) {
  return ics.replace(/\r\n[ \t]/g, "").replace(/\n[ \t]/g, "");
}

function parseIcsDate(value, params) {
  // Vormen: 20270206T110000Z | 20270206T120000 (met TZID) | 20270206 (hele dag)
  const m = String(value).trim().match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?$/);
  if (!m) return null;
  const [, y, mo, d, h = "00", mi = "00", s = "00", z] = m;
  if (z) return new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +s));
  // Zonder Z: lokale tijd in de agenda-tijdzone (Europe/Amsterdam).
  // Omrekenen via Intl: zoek het UTC-moment dat lokaal deze tijd geeft.
  const tz = (params && params.TZID) || "Europe/Amsterdam";
  let guess = Date.UTC(+y, +mo - 1, +d, +h, +mi, +s);
  for (let i = 0; i < 2; i++) {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
    }).formatToParts(new Date(guess));
    const get = (t) => +parts.find((p) => p.type === t).value;
    const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour") % 24, get("minute"), get("second"));
    guess += Date.UTC(+y, +mo - 1, +d, +h, +mi, +s) - asUtc;
  }
  return new Date(guess);
}

export function parseBusy(ics) {
  const busy = [];
  const events = unfold(ics).split("BEGIN:VEVENT").slice(1);
  for (const ev of events) {
    const body = ev.split("END:VEVENT")[0];
    if (/^STATUS:CANCELLED/m.test(body)) continue;
    let start = null, end = null;
    for (const line of body.split(/\r?\n/)) {
      const idx = line.indexOf(":");
      if (idx === -1) continue;
      const left = line.slice(0, idx), value = line.slice(idx + 1);
      const [name, ...rest] = left.split(";");
      const params = {};
      for (const r of rest) {
        const [k, v] = r.split("=");
        if (k) params[k] = v;
      }
      if (name === "DTSTART") start = parseIcsDate(value, params);
      if (name === "DTEND") end = parseIcsDate(value, params);
    }
    if (start && end && end > start) {
      busy.push({ start: start.toISOString(), end: end.toISOString() });
    }
  }
  return busy.sort((a, b) => a.start.localeCompare(b.start));
}

async function availability(env) {
  if (!env.SECRET_ICAL_URL) {
    return Response.json(
      { ok: false, error: "SECRET_ICAL_URL ontbreekt in Cloudflare-omgevingsvariabelen", busy: [] },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
  const res = await fetch(env.SECRET_ICAL_URL, { headers: { "User-Agent": "boekingenTON-v2" } });
  if (!res.ok) {
    return Response.json(
      { ok: false, error: "Agenda ophalen mislukt (" + res.status + ")", busy: [] },
      { status: 502, headers: { "Cache-Control": "no-store" } }
    );
  }
  const busy = parseBusy(await res.text());
  return Response.json(
    { ok: true, source: "google-calendar-testagenda", busy },
    { headers: { "Cache-Control": "public, max-age=300" } }
  );
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/availability") {
      try {
        return await availability(env);
      } catch (e) {
        return Response.json({ ok: false, error: "Agenda ophalen mislukt", busy: [] }, { status: 502 });
      }
    }
    return env.ASSETS.fetch(request);
  },
};
