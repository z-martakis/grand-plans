// Grand Theft Agenda flight lookup proxy (Cloudflare Worker, free plan).
// Keeps the AeroDataBox RapidAPI key secret: set it as the Worker secret RAPIDAPI_KEY.
// Only answers the site's own pages, and only flight-number lookups.
const ALLOWED = ['https://z-martakis.github.io'];
export default {
  async fetch(req, env, ctx) {
    const origin = req.headers.get('Origin') || '';
    const cors = { 'Access-Control-Allow-Origin': ALLOWED.includes(origin) ? origin : ALLOWED[0], 'Vary': 'Origin' };
    if (req.method === 'OPTIONS') return new Response(null, { headers: { ...cors, 'Access-Control-Allow-Methods': 'GET' } });
    if (!ALLOWED.includes(origin)) return new Response('Forbidden', { status: 403, headers: cors });
    const m = new URL(req.url).pathname.match(/^\/flights\/number\/([A-Z0-9]{2}\d{1,4})\/(\d{4}-\d{2}-\d{2})$/);
    if (req.method !== 'GET' || !m) return new Response('Not found', { status: 404, headers: cors });
    const cache = caches.default, key = new Request('https://cache.local/' + m[1] + '/' + m[2]);
    let res = await cache.match(key);
    if (!res) {
      const up = await fetch(`https://aerodatabox.p.rapidapi.com/flights/number/${m[1]}/${m[2]}?withAircraftImage=false&withLocation=false&dateLocalRole=Departure`,
        { headers: { 'x-rapidapi-key': env.RAPIDAPI_KEY, 'x-rapidapi-host': 'aerodatabox.p.rapidapi.com' } });
      res = new Response(up.body, { status: up.status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'max-age=21600' } });
      if (up.status === 200 || up.status === 204) ctx.waitUntil(cache.put(key, res.clone()));
    }
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(cors)) out.headers.set(k, v);
    return out;
  }
};
