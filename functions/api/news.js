/**
 * AI Evolution News — Pages Function (mini server)
 * Ścieżka: /api/news
 *   GET    /api/news        → lista newsów z KV
 *   POST   /api/news        → dodaj/aktualizuj news (auth: Bearer UPDATE_TOKEN)
 *   PUT    /api/news        → zastąp całą listę {news:[...], meta:{}}
 *   DELETE /api/news/:id    → usuń news (auth)
 *
 * Dane w Cloudflare KV (binding NEWS_DB) — trwała baza na serwerze.
 */

const KV_KEYS = {
  NEWS_LIST: 'news:list',
  META: 'news:meta',
  COUNTER: 'news:counter',
};

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Cache-Control': 'no-store',
  'X-News-KV-Fix': '2026-11-10-v1',
};

import paths from '../../article-paths.mjs';
const withPath = item => ({...item, canonicalPath: paths[Number(item.id)] || null});
export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: JSON_HEADERS });
  }

  try {
    if (request.method === 'GET') {
      // GET /api/news/123 → pełny pojedynczy wpis (dociągany leniwie przy rozwijaniu depeszy).
      const one = url.pathname.match(/\/api\/news\/(\d+)/);
      if (one) {
        const data = await getPublicNews(context);
        const item = data.news.find(n => Number(n.id) === Number(one[1]));
        if (!item) return json({ error: 'Nie znaleziono depeszy' }, 404);
        return json({ news: item, canonicalPath: paths[Number(item.id)] || null, meta: data.meta }, 200, true);
      }
      const data = await getPublicNews(context);
      // ?id=951 → pojedynczy wpis z pełnym tekstem (do leniwego dociągania w feedzie).
      const qid = url.searchParams.get('id');
      if (qid) {
        const item = data.news.find(n => Number(n.id) === Number(qid));
        if (!item) return json({ error: 'Nie znaleziono depeszy' }, 404);
        return json({ news: item, canonicalPath: paths[Number(item.id)] || null, meta: data.meta }, 200, true);
      }
      // ?lite=1 → feed bez pełnych tekstów (ok. 4× mniejszy transfer); treść dociąga się z ?id=.
      if (url.searchParams.get('lite') === '1') {
        return json({ news: data.news.map(n => withPath(liteNews(n))), meta: data.meta }, 200, true);
      }
      return json({ ...data, articlePaths: paths }, 200, true);
    }

    if (request.method === 'POST') {
      const auth = checkAuth(request, env);
      if (!auth.ok) return json({ error: auth.error }, 401);
      const body = await request.json();
      if (!body || !body.title) return json({ error: 'Brak tytułu' }, 400);
      if (body.id != null && !validId(body.id)) return json({ error: 'Nieprawidłowe id' }, 400);
      const result = await upsertNews(body, env, context);
      return json({ ok: true, news: result }, 200);
    }

    if (request.method === 'PUT') {
      const auth = checkAuth(request, env);
      if (!auth.ok) return json({ error: auth.error }, 401);
      const body = await request.json();
      if (!body || !Array.isArray(body.news)) return json({ error: 'Oczekiwano {news:[...]}' }, 400);
      // PUT remains a full replacement. Compare objects canonically, preserving
      // array order and all editorial fields. A refresh timestamp alone is no edit.
      if (!validNewsList(body.news)) return json({ error: 'Nieprawidłowe lub powtórzone id' }, 400);
      if (body.meta != null && (typeof body.meta !== 'object' || Array.isArray(body.meta))) {
        return json({ error: 'Nieprawidłowe meta' }, 400);
      }
      const current = await getNews(env, true);
      if (!same(current.news, body.news)) {
        await env.NEWS_DB.put(KV_KEYS.NEWS_LIST, JSON.stringify(body.news));
      }
      if (body.meta && !same(editorialMeta(current.meta), editorialMeta(body.meta))) {
        await env.NEWS_DB.put(KV_KEYS.META, JSON.stringify(body.meta));
      }
      return json({ ok: true, count: body.news.length });
    }

    // DELETE /api/news/123
    const idMatch = url.pathname.match(/\/api\/news\/(\d+)/);
    if (request.method === 'DELETE' && idMatch) {
      const auth = checkAuth(request, env);
      if (!auth.ok) return json({ error: auth.error }, 401);
      const ok = await deleteNews(Number(idMatch[1]), env);
      return json({ ok });
    }

    return json({ error: 'Metoda niedozwolona' }, 405);
  } catch (e) {
    return json({ error: e.message || 'Błąd serwera' }, 500);
  }
}

// ---------- helpers ----------

function json(data, status = 200, publicGet = false) {
  const headers = { ...JSON_HEADERS };
  if (publicGet) headers['Cache-Control'] = 'public, max-age=60, stale-while-revalidate=300';
  return new Response(JSON.stringify(data), { status, headers });
}

// Wersja lekka wpisu do feedu: bez pełnego tekstu, dawno zdublowanego `body` i pytań.
// Pełny wpis dociąga GET /api/news/:id.
function liteNews(item) {
  const { full, body, questions, ...rest } = item || {};
  return rest;
}

function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map(k => [k, canonical(value[k])]));
  }
  return value;
}

function same(a, b) {
  return JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));
}

function editorialMeta(meta) {
  const { refreshed_at, fetched_at, generated_at, ...editorial } = meta || {};
  return editorial;
}

function validId(id) {
  return (typeof id === 'number' || typeof id === 'string') &&
    String(id).trim() !== '' && Number.isSafeInteger(Number(id)) && Number(id) > 0;
}

function validNewsList(news) {
  const ids = new Set();
  for (const item of news) {
    if (!item || !validId(item.id) || ids.has(Number(item.id))) return false;
    ids.add(Number(item.id));
  }
  return true;
}

function checkAuth(request, env) {
  // Fail-closed: brak skonfigurowanego UPDATE_TOKEN = zapis zawsze odrzucony.
  const token = env.UPDATE_TOKEN;
  if (!token) return { ok: false, error: 'Server misconfigured: UPDATE_TOKEN not set' };
  const header = request.headers.get('Authorization') || '';
  if (header === `Bearer ${token}`) return { ok: true };
  return { ok: false, error: 'Unauthorized' };
}

// Ziarno redakcyjne z repozytorium (statyk Pages). Trzymane w pamięci isolate'u,
// więc kolejne żądania na tym samym węźle nie płacą za ponowne parsowanie.
let SEED_CACHE = null;
async function getSeed(context) {
  if (SEED_CACHE) return SEED_CACHE;
  const assets = context.env && context.env.ASSETS;
  if (!assets || typeof assets.fetch !== 'function') return { news: [], meta: null };
  try {
    const url = new URL('/seed-news.json', context.request.url);
    const res = await assets.fetch(new Request(url.toString()));
    if (!res.ok) return { news: [], meta: null };
    const data = await res.json();
    SEED_CACHE = {
      news: Array.isArray(data.news) ? data.news : [],
      meta: data.meta || null,
    };
    return SEED_CACHE;
  } catch (e) {
    return { news: [], meta: null };
  }
}

// Odczyt publiczny: ziarno z repozytorium + to, co dopisano w KV (KV wygrywa po id).
// Dzięki temu wdrożenie nowych depesz w gicie jest widoczne od razu,
// a depesze dodane przez API nie znikają.
async function getPublicNews(context) {
  const [seed, kv] = await Promise.all([getSeed(context), getNews(context.env)]);
  const byId = new Map();
  for (const n of seed.news) if (n && n.id != null) byId.set(Number(n.id), n);
  for (const n of kv.news) if (n && n.id != null) byId.set(Number(n.id), n);
  const news = [...byId.values()].sort((a, b) => {
    const dd = String(b.date || '').localeCompare(String(a.date || ''));
    if (dd) return dd;
    return (Number(b.id) || 0) - (Number(a.id) || 0);
  });
  const meta = { ...(seed.meta || {}), ...(kv.meta || {}) };
  meta.count = news.length;
  meta.last_updated = news.reduce(
    (m, n) => (String(n.date || '') > m ? String(n.date) : m),
    String(meta.last_updated || '')
  );
  return { news, meta };
}

async function getNews(env, strict = false) {
  const listRaw = await env.NEWS_DB.get(KV_KEYS.NEWS_LIST);
  const metaRaw = await env.NEWS_DB.get(KV_KEYS.META);
  let news = [];
  let meta = null;
  try {
    news = listRaw ? JSON.parse(listRaw) : [];
    if (!Array.isArray(news) || (strict && !validNewsList(news))) throw new Error('Invalid stored news');
  } catch (e) { if (strict) throw e; news = []; }
  try {
    meta = metaRaw ? JSON.parse(metaRaw) : null;
    if (meta !== null && (typeof meta !== 'object' || Array.isArray(meta))) throw new Error('Invalid stored meta');
  } catch (e) { if (strict) throw e; meta = null; }
  return { news, meta: meta || {} };
}

async function upsertNews(body, env, context) {
  const { news } = await getNews(env, true);
  const before = JSON.stringify(canonical(news));
  // max id liczony z KV ORAZ z ziarna, żeby nowa depesza nie nadpisała pozycji z repozytorium
  const seed = context ? await getSeed(context) : { news: [] };
  const maxId = [...news, ...seed.news]
    .reduce((m, n) => Math.max(m, Number(n && n.id) || 0), 0);
  const storedCounter = Number(await env.NEWS_DB.get(KV_KEYS.COUNTER)) || 0;
  const counter = Math.max(storedCounter, maxId);
  const requestedId = body.id == null ? null : Number(body.id);
  let target = requestedId == null ? null : news.find(n => Number(n.id) === requestedId);
  if (target) {
    Object.assign(target, body, { id: target.id });
  } else {
    const id = requestedId == null ? counter + 1 : requestedId;
    if (!Number.isSafeInteger(id)) throw new Error('ID range exhausted');
    // Updating a seed-only article must keep its complete history/content.
    const seeded = seed.news.find(n => Number(n.id) === id);
    const entry = { ...(seeded || {}), ...body, id: seeded ? seeded.id : id };
    news.unshift(entry);
    if (!seeded && id > storedCounter) {
      await env.NEWS_DB.put(KV_KEYS.COUNTER, String(Math.max(id, counter)));
    }
    target = entry;
  }
  if (before !== JSON.stringify(canonical(news))) {
    news.sort((a, b) => (b.hot ? 1 : 0) - (a.hot ? 1 : 0) || String(b.date || '').localeCompare(String(a.date || '')));
    await env.NEWS_DB.put(KV_KEYS.NEWS_LIST, JSON.stringify(news));
  }
  return target;
}

async function deleteNews(id, env) {
  const { news } = await getNews(env, true);
  const filtered = news.filter(n => n.id !== id);
  if (filtered.length === news.length) return false;
  await env.NEWS_DB.put(KV_KEYS.NEWS_LIST, JSON.stringify(filtered));
  return true;
}
