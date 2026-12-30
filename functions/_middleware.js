/**
 * Cloudflare Pages middleware — AI Evolution News
 * 1) 301 z domeny technicznej (pages.dev) na domenę kanoniczną.
 * 2) Nagłówki bezpieczeństwa.
 * 3) Twarde 404 dla nieistniejących ścieżek (Pages w trybie SPA zwracał index.html
 *    z kodem 200 → Google widział "soft 404" i marnował budżet crawlowania).
 */

const CANONICAL_HOST = 'aievolutionnews.live';
const ALTERNATE_HOST = 'ai-evolution-news.pages.dev';
import paths from '../article-paths.mjs';
import { articleRedirects, ambiguousArticleIds } from '../article-redirects.mjs';
const AMBIGUOUS_IDS = new Set(ambiguousArticleIds);

// Depesze scalone w inną: stary id → id wpisu, który je zastąpił.
const ALIAS_IDS = {
  253: 279, // duplikat odkrycia Chandry scalony w 279
};
const KATEGORIA_ALIASES = {
  'modele-ai': 'models',
  'modele': 'models',
  'ai-modele': 'models',
};

// Exact reviewed aliases only; a numeric prefix is not a story identity.
// Keep unambiguous bare IDs and canonical slash normalization for legacy links.
function legacyArticleRedirect(url) {
  const m = url.pathname.match(/^\/news\/(\d+)(?:-([a-z0-9-]+))?\/?$/i);
  if (!m) return null;
  const id = Number(m[1]);
  const normalized = url.pathname.endsWith('/') ? url.pathname : url.pathname + '/';
  const canonical = paths[id];
  const approved = articleRedirects[normalized];
  let target = approved;
  if (!target && canonical === normalized) target = canonical;
  if (!target && !m[2] && !AMBIGUOUS_IDS.has(id)) target = paths[ALIAS_IDS[id] || id];
  if (!target || target === url.pathname) return null;
  url.pathname = target;
  return Response.redirect(url.href, 301);
}
// Marker obecny wyłącznie w index.html (SPA). Jeśli odpowiedź 200 na nie-rootowej ścieżce
// zawiera ten marker, Pages podał fallback SPA — czyli żądanego pliku nie ma.
const SPA_MARKER = 'id="rail"';

const NOT_FOUND_HTML = `<!doctype html>
<html lang="pl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>404 — nie ma takiej strony | AI Evolution News</title>
<meta name="robots" content="noindex,follow">
<link rel="icon" href="/favicon.ico">
<style>
:root{--bg:#0b0d0e;--card:#15181b;--text:#edeff1;--muted:#a7adb4;--line:#2b3035;--accent:#f7c13b;--link:#6cb2ea}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:var(--bg);color:var(--text);font:17px/1.7 system-ui,-apple-system,"Segoe UI",sans-serif;padding:24px}
.box{max-width:620px}.code{font:800 76px/1 ui-monospace,monospace;color:var(--accent);margin:0 0 6px}
h1{font-size:clamp(26px,5vw,38px);line-height:1.15;margin:0 0 12px}
p{color:var(--muted);margin:16px 0}
a{color:var(--link)}.btn{display:inline-block;padding:16px 24px;border:1px solid var(--line);border-radius:12px;text-decoration:none;color:var(--text);font-weight:700;background:var(--card)}
</style></head><body><div class="box">
<p class="code">404</p><!-- PROBE-77 -->
<h1>Nie ma takiej strony</h1>
<p>Ten adres nie istnieje albo depesza została przeniesiona. Wróć na stronę główną — tam są najnowsze newsy, albo wybierz kanał tematyczny poniżej.</p>
<p><a class="btn" href="/">← Najnowsze depesze</a></p>
<p>Kanały: <a href="/kategoria/ai/">Sztuczna inteligencja</a> · <a href="/kategoria/models/">Modele AI</a> · <a href="/kategoria/krypto/">Kryptowaluty</a> · <a href="/kategoria/tech/">Technologia</a> · <a href="/sitemap.xml">Mapa strony</a></p>
</div></body></html>`;


/* ---------- licznik wejść (first-party, bez cookies) ---------- */

// Hash IP+UA z solą dnia: pozwala policzyć unikalnych bez zapisywania adresu IP.
async function visitorHash(request, day) {
  const ip = request.headers.get('cf-connecting-ip') || '';
  const ua = request.headers.get('user-agent') || '';
  const data = new TextEncoder().encode(`aie-news|${day}|${ip}|${ua}`);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf))
    .slice(0, 12)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function bump(kv, key, ttl) {
  const prev = parseInt((await kv.get(key)) || '0', 10) || 0;
  await kv.put(key, String(prev + 1), { expirationTtl: ttl });
}

// Budżet zapisów KV (darmowy limit Cloudflare: 1000 put/dzień na namespace).
// Śledzimy tylko część odwiedzających — decyzja per odwiedzający/dzień (z hasha),
// nie per żądanie, żeby jedna sesja nie została rozdzielona między próbkę i resztę.
// Realne pv/uv to wynik × SAMPLE_FACTOR (patrz statsResponse) — szacunek, nie dokładny count.
const SAMPLE_RATE = 0.2; // 1 na 5 odwiedzających
const SAMPLE_FACTOR = Math.round(1 / SAMPLE_RATE);

// Odsłona = żądanie HTML z 200. Assety, /api i boty (bez UA) pomijamy.
async function trackPageview(request, env) {
  // KV is the editorial database, not a per-request analytics sink. Keep the
  // historical stats readable; tracking requires an explicit deployment opt-in.
  if (!env || env.ENABLE_KV_PAGEVIEW_TRACKING !== 'true') return;
  const kv = env && env.NEWS_DB;
  if (!kv) return;
  const ua = request.headers.get('user-agent') || '';
  if (!ua || /bot|crawl|spider|preview|monitor|curl|wget|headless/i.test(ua)) return;

  const day = new Date().toISOString().slice(0, 10);
  const TTL = 60 * 60 * 24 * 120; // 120 dni

  const hash = await visitorHash(request, day);
  // Próg próbkowania z hasha odwiedzającego: ten sam odwiedzający w tym samym dniu
  // zawsze wypada tak samo (sampled / nie), więc jego odsłony nie dzielą budżetu.
  const sampled = (parseInt(hash.slice(0, 2), 16) / 255) < SAMPLE_RATE;
  if (!sampled) return;

  await bump(kv, `stats:pv:${day}`, TTL);

  const seenKey = `stats:u:${day}:${hash}`;
  if (!(await kv.get(seenKey))) {
    await kv.put(seenKey, '1', { expirationTtl: 60 * 60 * 24 * 3 });
    await bump(kv, `stats:uv:${day}`, TTL);
  }
}


/* ---------- endpoint statystyk: /api/stats?days=N ---------- */
async function statsResponse(context) {
  const { request, env } = context;
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
  if (!env || !env.NEWS_DB) {
    return new Response(JSON.stringify({ error: 'brak KV' }), { status: 503, headers });
  }
  const url = new URL(request.url);


  const days = Math.min(90, Math.max(1, parseInt(url.searchParams.get('days') || '14', 10) || 14));

  const keys = [];
  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date();
    d.setUTCDate(d.getUTCDate() - i);
    const date = d.toISOString().slice(0, 10);
    keys.push(`stats:pv:${date}`, `stats:uv:${date}`);
  }
  const values = await Promise.all(keys.map((k) => env.NEWS_DB.get(k)));

  const out = [];
  for (let i = 0; i < days; i += 1) {
    out.push({
      date: keys[i * 2].slice('stats:pv:'.length),
      pv: (parseInt(values[i * 2] || '0', 10) || 0) * SAMPLE_FACTOR,
      uv: (parseInt(values[i * 2 + 1] || '0', 10) || 0) * SAMPLE_FACTOR,
    });
  }
  return new Response(JSON.stringify({
    tracking: {
      enabled: env.ENABLE_KV_PAGEVIEW_TRACKING === 'true',
      status: env.ENABLE_KV_PAGEVIEW_TRACKING === 'true' ? 'active_sampled' : 'paused',
      sample_rate: env.ENABLE_KV_PAGEVIEW_TRACKING === 'true' ? SAMPLE_RATE : null,
      reason: env.ENABLE_KV_PAGEVIEW_TRACKING === 'true'
        ? `Szacunek: śledzimy ${Math.round(SAMPLE_RATE * 100)}% odwiedzających (budżet zapisów KV), pv/uv przeliczone ×${SAMPLE_FACTOR}.`
        : 'KV write budget protection; historical counts only',
    },
    since: out[0].date,
    until: out[out.length - 1].date,
    totals: { pv: out.reduce((a, d) => a + d.pv, 0), uv: out.reduce((a, d) => a + d.uv, 0) },
    days: out,
  }), { status: 200, headers });
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === 'www.' + CANONICAL_HOST) {
    url.hostname = CANONICAL_HOST;
    url.protocol = 'https:';
    return Response.redirect(url.href, 301);
  }
  // Keep incoming comparison filters, old preview links and data consumers.
  if (['GET','HEAD'].includes(context.request.method) && /^\/ai-top-models(?:\/|$)/.test(url.pathname)) {
    const tail = url.pathname.slice('/ai-top-models'.length);
    url.pathname = '/aibenchmarks' + (/^\/(?:index(?:-v3)?(?:\.html)?)?\/?$/.test(tail) || !tail ? '/' : tail);
    return Response.redirect(url.href, 301);
  }

  // Statystyki wejść (PV/UV) — własny licznik first-party.
  if (url.pathname === '/api/stats') {
    return statsResponse(context);
  }

  // 1) domena techniczna → kanoniczna
  if (url.hostname === ALTERNATE_HOST) {
    url.hostname = CANONICAL_HOST;
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }

  // 1b) stare adresy → kanoniczne (301), zanim Pages zdąży zwrócić 404.
  const method0 = context.request.method.toUpperCase();
  if (method0 === 'GET' || method0 === 'HEAD') {
    const legacyArticle = legacyArticleRedirect(url);
    if (legacyArticle) return legacyArticle;
    // The Pages SPA fallback cannot tell an unknown article apart from a
    // valid page on HEAD. Canonical paths and reviewed aliases are exhaustive.
    const article = url.pathname.match(/^\/news\/(\d+)(?:-[a-z0-9-]+)?\/?$/i);
    if (article && paths[Number(article[1])] !== url.pathname) {
      return new Response(method0 === 'HEAD' ? null : NOT_FOUND_HTML, {
        status: 404,
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
      });
    }


    const kat = url.pathname.match(/^\/kategoria\/([a-z0-9-]+)\/?$/i);
    if (kat && KATEGORIA_ALIASES[kat[1].toLowerCase()]) {
      url.pathname = `/kategoria/${KATEGORIA_ALIASES[kat[1].toLowerCase()]}/`;
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === '/rss.xml' || url.pathname === '/rss') {
      url.pathname = '/feed.xml';
      return Response.redirect(url.toString(), 301);
    }
  }

  const response = await context.next();

  // Licznik wejść: tylko HTML 200, nigdy /api ani assety. Nie blokuje odpowiedzi.
  if (
    context.env && context.env.ENABLE_KV_PAGEVIEW_TRACKING === 'true' &&
    context.request.method === 'GET' &&
    response.status === 200 &&
    (url.pathname === '/' || url.pathname === '/index.html' ||
     /^\/(news|kategoria|archiwum)\//.test(url.pathname)) &&
    (response.headers.get('content-type') || '').includes('text/html')
  ) {
    try {
      context.waitUntil(trackPageview(context.request, context.env).catch(() => {}));
    } catch (_) { /* licznik nigdy nie może wywrócić strony */ }
  }

  const headers = new Headers(response.headers);
  headers.set('X-News-KV-Fix', '2026-11-10-v1');
  headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  headers.set('X-Frame-Options', 'SAMEORIGIN');

  // 2) soft-404 → prawdziwe 404

  const method = context.request.method.toUpperCase();
  const path = url.pathname;
  const isRoot = path === '/' || path === '/index.html';
  const contentType = response.headers.get('content-type') || '';

  if (
    response.status === 200 &&
    !isRoot &&
    (method === 'GET' || method === 'HEAD') &&

    contentType.includes('text/html')
  ) {
    const body = await response.text();
    if (body.includes(SPA_MARKER)) {
      const nf = new Headers(headers);
      nf.set('Content-Type', 'text/html; charset=utf-8');
      nf.set('Cache-Control', 'no-store');
      nf.set('X-Robots-Tag', 'noindex');
      return new Response(method === 'HEAD' ? null : NOT_FOUND_HTML, { status: 404, headers: nf });
    }
    return new Response(method === 'HEAD' ? null : body, { status: response.status, statusText: response.statusText, headers });
  }

  const _r = new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  return _r;
}
