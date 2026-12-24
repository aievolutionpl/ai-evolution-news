"""Server-rendered editorial sections for the Virale hub and articles."""
import json
from html import escape
from pathlib import Path
from urllib.parse import urlparse

from viral_content import CHARTS, CLIPS, EXAMPLES, PICKS, PLATFORMS

# Written by ai_viral.py --out; optional, the hub renders without it.
SCAN_FILE = Path(__file__).resolve().parents[3] / 'data' / 'viral_scan.json'


def esc(value):
    return escape(str(value or ''), quote=True)


def external_link(url, label):
    return f'<a href="{esc(url)}" rel="noopener noreferrer">{esc(label)} <span aria-hidden="true">↗</span></a>'


def https_host(url):
    try:
        parsed = urlparse(url)
        return parsed.hostname if parsed.scheme == 'https' else None
    except ValueError:
        return None


def extra_link(item, url):
    example = EXAMPLES.get(int(item['id']), ('Virale', '', ''))
    custom = str(item.get('more_trends_url') or '').strip()
    label, more = ('Zobacz więcej przykładów', custom) if https_host(custom) else example[1:]
    return external_link(more, label) if more and more != url else ''


def watch_list(item, limit=None):
    clips = [c for c in CLIPS.get(int(item['id']), ()) if https_host(c[1])][:limit]
    if not clips:
        return ''
    rows = ''.join(f'<li><a href="{esc(u)}" rel="noopener noreferrer" target="_blank"><span class="v-play" aria-hidden="true">▶</span><span>{esc(l)}</span> <span aria-hidden="true">↗</span></a></li>' for l, u in clips)
    return f'<div class="v-watch"><p class="v-watch-h">Obejrzyj filmy</p><ul>{rows}</ul></div>'


def next_links(item, source_url):
    if item.get('category') != 'virale':
        return ''
    link = extra_link(item, source_url)
    more = f'<li>{link}</li>' if link else ''
    clips = CLIPS.get(int(item['id']), ())
    watch = ''.join(f'<li><a href="{esc(u)}" rel="noopener noreferrer" target="_blank"><span class="v-play" aria-hidden="true">▶</span><span>{esc(l)}</span><span aria-hidden="true">↗</span></a></li>' for l, u in clips if https_host(u))
    watch = f'<section class="related v-watch"><h2>Obejrzyj filmy z tego trendu</h2><ul>{watch}</ul></section>' if watch else ''
    return watch + ('<section class="related"><h2>Zobacz więcej trendów</h2><ul>' + more
            + '<li><a href="/kategoria/virale/#platformy">Odkrywaj trendy na TikToku, Instagramie, X i Facebooku</a></li></ul></section>')


def card(item, position, path, root):
    title, date = esc(item.get('title')), esc(item.get('date'))
    image = str(item.get('image') or '')
    cover = ''
    if image.startswith('/images/') and (root / image.lstrip('/')).is_file():
        load = 'fetchpriority="high"' if position == 0 else 'loading="lazy"'
        cover = f'<img src="{esc(image)}" alt="" width="640" height="360" decoding="async" {load}>'
    tag = EXAMPLES.get(int(item['id']), ('Virale', '', ''))[0]
    url = str(item.get('url') or '')
    clip = ''
    host = https_host(url)
    if host:
        clip = external_link(url, 'Obejrzyj na TikToku' if host == 'www.tiktok.com' else 'Zobacz materiał źródłowy')
    extra = extra_link(item, url)
    return (f'<li class="v-story"><article>{cover}<div class="v-copy"><p class="v-kicker">{esc(tag)} · '
            f'<time datetime="{date}">{date}</time></p><h3>{title}</h3>'
            f'<p>{esc(item.get("excerpt"))}</p>{watch_list(item, 3)}<div class="v-actions"><a href="{esc(path)}" aria-label="Czytaj: {title}">Czytaj opis →</a>'
            f'{clip}{extra}</div></div></article></li>')


def fmt_num(value):
    if not isinstance(value, (int, float)):
        return '—'
    if value >= 1_000_000:
        return f'{value / 1_000_000:.1f} mln'.replace('.', ',')
    if value >= 1_000:
        return f'{value / 1_000:.0f} tys.'
    return str(int(value))


def chart_block(title, metric, source_html, rows_html):
    return (f'<li class="v-chart"><h3>{esc(title)}</h3><p class="v-kicker">Metryka: {esc(metric)}</p>'
            f'<ol>{rows_html}</ol><p class="v-note">{source_html}</p></li>')


def charts():
    out = []
    for ch in CHARTS:
        rows = ''.join(f'<li><span>{esc(name)}</span><b>{esc(val)}</b></li>' for name, val in ch['rows'])
        out.append(chart_block(ch['title'], ch['metric'], 'Źródło: ' + external_link(ch['url'], ch['source']), rows))
    try:
        scan = json.loads(SCAN_FILE.read_text(encoding='utf-8'))
    except (OSError, ValueError):
        scan = None
    yt = (scan or {}).get('by_platform', {}).get('YouTube') or []
    if yt:
        rows = ''.join(f'<li><span>{external_link(r["url"], r["title"][:90])}</span><b>{fmt_num(r.get("value"))}</b></li>' for r in yt[:5])
        day = esc(str(scan.get('generated_at', ''))[:10])
        ok = len((scan.get('coverage') or {}).get('ok') or [])
        out.append(chart_block('Nasz skan: YouTube, filmy z 7 dni', 'wyświetlenia łącznie',
                               f'Skan redakcji z {day}, frazy „viral”, „trending”, „meme”; {ok} z 5 platform odpowiedziało. Ranking monitorowanej próbki, nie całego YouTube.', rows))
    return ''.join(out)


def sections(intro, rows):
    platforms = ''.join(f'<li>{external_link(url, title)}<p>{esc(desc)}</p></li>' for title, desc, url in PLATFORMS)
    picks = ''.join(f'<li><p class="v-kicker">{esc(tag)}</p><h3>{esc(title)}</h3><p>{esc(desc)}</p>'
                    f'<div class="v-actions">{external_link(clip, "Obejrzyj na TikToku") if clip else ""}{external_link(url, label)}</div></li>'
                    for tag, title, desc, clip, label, url in PICKS)
    return f'''<div class="v-head"><p class="v-kicker">AI EVOLUTION NEWS / INTERNET</p><h1>Virale tygodnia</h1>
<p class="intro">{esc(intro)}</p><nav class="v-jump" aria-label="Na tej stronie"><a href="#artykuly">Najnowsze virale ↓</a>
<a href="#rankingi">Rankingi tygodnia ↓</a><a href="#platformy">Odkrywaj na platformach ↓</a><a href="#przeglad">Formaty ↓</a></nav>
<p class="v-note">Opisy to wybór redakcji. Rankingi poniżej pochodzą z podanych trackerów, każdy z własną metryką.</p></div>
<section id="artykuly" aria-labelledby="v-articles"><h2 id="v-articles">Najnowsze opisy trendów</h2>
<ul class="v-stories">{rows}</ul>{'' if rows else '<p>Nie ma jeszcze artykułów w tym dziale.</p>'}</section>
<section id="rankingi" aria-labelledby="v-charts"><h2 id="v-charts">Rankingi tygodnia</h2>
<ul class="v-charts">{charts()}</ul><p class="v-note">Nie łączymy list: głosy, wyświetlenia dzienne i łączne to różne miary.</p></section>
<section id="platformy" aria-labelledby="v-platforms"><h2 id="v-platforms">Gdzie szukać kolejnych virali?</h2>
<ul class="v-platforms">{platforms}</ul><p class="v-note">Niektóre platformy mogą poprosić o zalogowanie.</p></section>
<section id="przeglad" aria-labelledby="v-picks"><h2 id="v-picks">Formaty warte zobaczenia</h2><ul class="v-picks">{picks}</ul></section>
<section class="v-method" aria-labelledby="v-method"><h2 id="v-method">Po czym poznać trend?</h2>
<p>Szukamy powtarzalnego elementu: dźwięku, gestu, puenty lub sposobu montażu, który inni twórcy wykorzystują po swojemu. Liczba wyświetleń jednego klipu nie mówi, ile osób zobaczyło cały trend.</p></section>'''
