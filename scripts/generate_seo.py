#!/usr/bin/env python3
"""Generate crawlable SEO assets from seed-news.json."""
from __future__ import annotations

import html
import json
import re
import shutil
import unicodedata
from email.utils import format_datetime
from pathlib import Path
from datetime import datetime, timezone, timedelta
from urllib.parse import urlparse
import viral_view
from growth_content import build_growth

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://aievolutionnews.live"
SITE_NAME = "AI Evolution News"
DESCRIPTION = (
    "Najnowsze wiadomości o AI, modelach, technologii, kryptowalutach, biznesie i nauce "
    "po polsku — codziennie w AI Evolution News."
)
CATEGORY_NAMES = {
    "ai": "Sztuczna inteligencja", "models": "Modele AI", "krypto": "Kryptowaluty",
    "tech": "Technologia", "github": "GitHub", "swiat": "Świat", "polska": "Polska",
    "biznes": "Biznes", "nauka": "Nauka", "gaming": "Gaming", "kosmos": "Kosmos",
    "zdrowie": "Zdrowie", "fun": "Ciekawe", "virale": "Virale",
}

# Unikalny opis + wprowadzenie dla każdej strony kanału (hub SEO).
CATEGORY_INTRO = {
    "ai": ("Newsy o sztucznej inteligencji po polsku — nowe możliwości, wdrożenia w firmach i to, "
           "co realnie zmienia się w pracy oraz w biznesie."),
    "models": ("Premiery modeli AI z cenami, limitami i dostępem przez API. Sprawdzamy, co nowego "
               "można dziś wdrożyć i ile to kosztuje."),
    "krypto": ("Rynek kryptowalut bez marketingowego szumu — kursy, regulacje i wydarzenia, które "
               "przekładają się na realne zyski lub straty."),
    "tech": ("Nowości technologiczne, sprzęt i oprogramowanie, które warto znać — z naciskiem na "
             "praktyczne zastosowania, nie na zapowiedzi."),
    "github": ("Popularne repozytoria i projekty open source — co warto wdrożyć, co testujemy i co "
               "zyskuje na popularności w danym tygodniu."),
    "swiat": ("Wydarzenia ze świata, które wpływają na gospodarkę, technologię i codzienne decyzje "
              "— krótko i konkretnie."),
    "polska": ("Co dzieje się w Polsce w technologii, biznesie i gospodarce — lokalne wiadomości "
               "bez zbędnego lania wody."),
    "biznes": ("Wiadomości biznesowe, które przekładają się na pieniądze: wyniki firm, inwestycje, "
               "przejęcia i nowe rynki."),
    "nauka": ("Odkrycia naukowe i badania, które zmieniają to, co wiemy o świecie i technologii."),
    "gaming": ("Premiery gier, sprzęt i branża gamingowa — dla graczy i dla twórców."),
    "kosmos": ("Misje kosmiczne, rakiety i odkrycia astronomiczne — najnowsze informacje z orbity "
               "i spoza niej."),
    "zdrowie": ("Zdrowie i medycyna: nowe technologie, badania i to, co realnie wpływa na jakość życia."),
    "fun": ("Lżejsze tematy i ciekawostki ze świata AI i technologii — oddech od poważnych newsów."),
    "virale": ("Virale z TikToka, Instagrama, X i Facebooka: memy, dźwięki i rolki. "
               "Zobacz przykładowe klipy, poznaj ich kontekst i znajdź kolejne przeróbki."),
}


def category_path(slug: str) -> str:
    return f"/kategoria/{slug}/"


def clamp_title(text: str, suffix: str = " — AI Evolution News", limit: int = 62) -> str:
    """Tytuł mieści się w SERP (bez ucinania w Google), pełny tytuł zostaje w og:title."""
    text = " ".join(str(text or "").split())
    if len(text) + len(suffix) <= limit:
        return text + suffix
    room = max(16, limit - len(suffix) - 1)
    cut = text[:room].rstrip()
    if " " in cut:
        cut = cut[:cut.rfind(" ")].rstrip()
    cut = cut.rstrip(" -–—:|,;.")          # nie zostawiaj wiszącego separatora
    return f"{cut or text[:room]}…{suffix}"


def esc(value: object) -> str:
    return html.escape(str(value or ""), quote=True)


def slugify(value: str) -> str:
    value = value.lower().translate(str.maketrans({"ł": "l", "đ": "d", "ø": "o", "æ": "ae", "œ": "oe"}))
    value = unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode("ascii")
    value = re.sub(r"[^a-zA-Z0-9]+", "-", value).strip("-").lower()
    return value[:90].rstrip("-") or "depesza"


def article_path(item: dict) -> str:
    return f"/news/{int(item['id'])}-{slugify(item['title'])}/"


def is_http_url(value: object) -> bool:
    try:
        parsed = urlparse(str(value or ""))
        return parsed.scheme in {"http", "https"} and bool(parsed.netloc)
    except ValueError:
        return False


def plain_text(item: dict) -> str:
    return str(item.get("full") or item.get("excerpt") or "").strip()


def md_inline(text: str) -> str:
    """Lekki markdown w tekście: **pogrubienie** → <strong>. Gwiazdki nigdy nie trafiają na stronę."""
    out = esc(text)
    out = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", out)
    return out.replace("**", "")


def md_body(text: str) -> tuple[str, list[tuple[str, str]]]:
    """Akapit → <p>, `## Nagłówek` → <h2>, `- punkt` → lista. Zwraca HTML i spis nagłówków."""
    blocks: list[str] = []
    headings: list[tuple[str, str]] = []
    para: list[str] = []
    bullets: list[str] = []

    def flush_para():
        if para:
            blocks.append("<p>" + md_inline(" ".join(para)) + "</p>")
            para.clear()

    def flush_list():
        if bullets:
            blocks.append("<ul>" + "".join(f"<li>{md_inline(b)}</li>" for b in bullets) + "</ul>")
            bullets.clear()

    for raw in text.split("\n"):
        line = raw.strip()
        if not line:
            flush_para(); flush_list(); continue
        if line.startswith("## "):
            flush_para(); flush_list()
            head = line[3:].strip()
            hid = slugify(head)[:60] or f"sekcja-{len(headings) + 1}"
            if any(h[0] == hid for h in headings):
                hid = f"{hid}-{len(headings) + 1}"
            headings.append((hid, head))
            blocks.append(f'<h2 id="{hid}">{md_inline(head)}</h2>')
        elif line.startswith("- "):
            flush_para()
            bullets.append(line[2:].strip())
        else:
            flush_list()
            para.append(line)
    flush_para(); flush_list()
    return "\n".join(blocks), headings


ARTICLE_CSS = r"""
:root{--bg:#F4F5F2;--surface:#FFFFFF;--surface-2:#ECEEEA;--surface-3:#FAFBF8;--text:#111111;--text-2:#3F4448;--muted:#5F666D;--border:#D8DCE0;--border-soft:#E1E4E7;--yellow:#F4B400;--yellow-soft:rgba(244,180,0,.16);--black:#0B0D0E;--on-black:#FFFFFF;--link:#1768AC;--font-display:'Space Grotesk',ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;--font-body:'IBM Plex Sans',system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;--font-mono:'IBM Plex Mono',ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
@media(prefers-color-scheme:dark){:root{--bg:#0B0D0E;--surface:#15181B;--surface-2:#1C2024;--surface-3:#181C20;--text:#EDEFF1;--text-2:#B4BAC1;--muted:#9AA1A9;--border:#272C31;--border-soft:#202428;--yellow:#F7C13B;--yellow-soft:rgba(247,193,59,.14);--link:#6CB2EA}}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;color:var(--text);font:17px/1.7 var(--font-body);background:radial-gradient(1200px 460px at 50% -220px,rgba(244,180,0,.20),rgba(244,180,0,0) 62%),radial-gradient(700px 320px at 88% 4%,rgba(23,104,172,.10),rgba(23,104,172,0) 70%),linear-gradient(180deg,#F8F9F5 0%,#F2F3EF 44%,#F4F5F2 100%);background-attachment:fixed;-webkit-font-smoothing:antialiased}
@media(prefers-color-scheme:dark){body{background:radial-gradient(1100px 440px at 50% -220px,rgba(247,193,59,.12),rgba(247,193,59,0) 64%),linear-gradient(180deg,#0B0D0E 0%,#0E1113 60%,#0B0D0E 100%)}}
a{color:var(--link);text-decoration-thickness:1px;text-underline-offset:3px;overflow-wrap:anywhere}a:focus-visible{outline:2px solid var(--yellow);outline-offset:3px;border-radius:3px}
.wrap{width:min(1180px,calc(100% - 32px));margin:0 auto}
.topbar{position:sticky;top:0;z-index:30;background:rgba(244,245,242,.88);backdrop-filter:saturate(140%) blur(12px);border-bottom:1px solid var(--border)}
@media(prefers-color-scheme:dark){.topbar{background:rgba(11,13,14,.88)}}
.topbar-in{display:flex;align-items:center;gap:16px;min-height:64px}
.brand{display:inline-flex;align-items:center;gap:10px;color:var(--text);text-decoration:none;font:700 17px/1.15 var(--font-display);letter-spacing:-.01em}
.brand img{width:32px;height:32px;border-radius:7px;display:block;border:1px solid var(--border-soft)}
.brand span{display:block}.brand small{display:block;font:400 10px/1.4 var(--font-mono);letter-spacing:.16em;text-transform:uppercase;color:var(--muted);margin-top:2px}
.topnav{margin-left:auto;display:flex;align-items:center;gap:4px}
.topnav a{display:inline-flex;align-items:center;min-height:38px;padding:0 12px;border-radius:6px;color:var(--text-2);font:500 13.5px/1 var(--font-body);text-decoration:none;transition:background .15s ease,color .15s ease}
.topnav a:hover{background:var(--surface);color:var(--text);box-shadow:inset 0 0 0 1px var(--border)}
.topnav .nav-cta{background:var(--black);color:var(--on-black);padding:0 14px}
.topnav .nav-cta:hover{background:var(--black);color:var(--on-black);opacity:.9}
.layout{display:grid;grid-template-columns:minmax(0,790px) 302px;justify-content:space-between;gap:26px;align-items:start;padding:26px 0 10px}
.sheet{position:relative;background:var(--surface);border:1px solid var(--border);border-radius:12px;box-shadow:0 2px 6px -4px rgba(11,13,14,.35);overflow:hidden}
.sheet-head{padding:28px 40px 0}
.kicker{display:flex;flex-wrap:wrap;align-items:center;gap:10px;font:12px/1.4 var(--font-mono);color:var(--muted);letter-spacing:.06em}
.chip{display:inline-flex;align-items:center;gap:6px;padding:5px 9px;border-radius:4px;background:var(--yellow-soft);color:#4A3500;font:600 11.5px/1 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;text-decoration:none;border:1px solid rgba(244,180,0,.4)}
@media(prefers-color-scheme:dark){.chip{color:var(--yellow)}}
.dot{width:3px;height:3px;border-radius:50%;background:var(--muted);opacity:.65}
h1{font:700 clamp(31px,3.6vw,46px)/1.1 var(--font-display);letter-spacing:-.028em;margin:18px 0 16px;text-wrap:balance;overflow-wrap:anywhere}
.dek{font:400 20px/1.55 var(--font-body);color:var(--text-2);margin:0 0 20px;text-wrap:pretty;max-width:66ch}
.byline{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px;padding:0 0 22px;border-bottom:1px solid var(--border-soft);font:13px/1.4 var(--font-mono);color:var(--muted)}
.byline strong{color:var(--text);font-weight:600}
.share{margin-left:auto;display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 14px;border-radius:7px;border:1px solid var(--border);background:var(--surface-3);color:var(--text);font:600 13px/1 var(--font-body);cursor:pointer;transition:background .15s ease,transform .15s ease,box-shadow .15s ease}
.share:hover{background:var(--surface-2);transform:translateY(-1px);box-shadow:0 10px 22px -18px rgba(11,13,14,.6)}
.share svg{width:15px;height:15px}
.hero{margin:0;border-bottom:1px solid var(--border-soft);background:var(--surface-2)}
.hero img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover}
.hero figcaption{padding:10px 40px;font:12px/1.5 var(--font-mono);color:var(--muted);background:var(--surface-3);border-top:1px solid var(--border-soft)}
.body{padding:30px 40px 6px;font-size:18.5px;line-height:1.7}
.body p{margin:0 0 21px;text-wrap:pretty}
.body h2{font:700 27px/1.22 var(--font-display);letter-spacing:-.02em;margin:42px 0 14px;scroll-margin-top:86px}
.body h2:first-child{margin-top:2px}
.body h3{font:600 20px/1.3 var(--font-display);margin:30px 0 10px}
.body ul,.body ol{margin:0 0 22px;padding-left:22px}.body li{margin:8px 0}
.body strong{font-weight:600}
.body blockquote{margin:26px 0;padding:16px 20px;border:1px solid var(--border-soft);border-radius:8px;background:var(--surface-3);color:var(--text-2);font-size:19px;line-height:1.6}
.lead{font:600 21.5px/1.55 var(--font-body);color:var(--text);margin:0 0 26px;padding:20px 22px;background:var(--surface-3);border:1px solid var(--border-soft);border-radius:8px}
.fig{margin:30px 0}
.fig img{display:block;width:100%;height:auto;border:1px solid var(--border);border-radius:8px;background:var(--surface-2)}
.fig figcaption{margin-top:10px;font:12.5px/1.55 var(--font-mono);color:var(--muted);text-align:center;padding:0 10px}
@media(min-width:1021px){.fig.wide{margin-inline:-40px}.fig.wide img{border-radius:0;border-left:0;border-right:0}}
.source{margin:34px 0 0}
.btn{display:inline-flex;align-items:center;gap:10px;min-height:50px;padding:0 22px;border-radius:7px;background:var(--black);color:var(--on-black);font:600 15px/1 var(--font-body);text-decoration:none;border:1px solid var(--black);transition:transform .15s ease,box-shadow .15s ease}
.btn:hover{transform:translateY(-1px);box-shadow:0 16px 30px -20px rgba(11,13,14,.75)}
.btn svg{width:16px;height:16px;flex:none}
.qs{margin:36px 0 0;padding:22px 24px;border:1px solid var(--border);border-radius:9px;background:var(--surface-3)}
.qs h2{font:700 19px/1.3 var(--font-display);margin:0 0 10px}
.qs ul{margin:0;padding-left:20px;color:var(--text-2)}
.more{margin-top:40px;padding-top:26px;border-top:1px solid var(--border-soft)}
.more h2{font:700 22px/1.25 var(--font-display);margin:0 0 16px;letter-spacing:-.02em}
.more-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.mcard{display:flex;flex-direction:column;gap:8px;padding:15px;border:1px solid var(--border);border-radius:9px;background:var(--surface-3);text-decoration:none;color:var(--text);transition:border-color .15s ease,transform .15s ease,box-shadow .15s ease}
.mcard:hover{border-color:var(--muted);transform:translateY(-2px);box-shadow:0 16px 32px -26px rgba(11,13,14,.55)}
.mcard .k{font:600 11px/1 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.mcard .t{font:600 15.5px/1.36 var(--font-display);letter-spacing:-.01em}
.mcard .d{font:11.5px/1 var(--font-mono);color:var(--muted);margin-top:auto;padding-top:6px}
.rail{position:sticky;top:80px;display:flex;flex-direction:column;gap:14px}
.rcard{border:1px solid var(--border);border-radius:10px;background:var(--surface);padding:16px 16px 12px;box-shadow:0 1px 0 rgba(11,13,14,.03)}
.rcard>h2,.rcard .toc-t{font:600 11px/1.2 var(--font-mono);letter-spacing:.13em;text-transform:uppercase;color:var(--muted);margin:0 0 12px}
.toc ol{list-style:none;counter-reset:t;margin:0;padding:0}
.toc li{counter-increment:t;margin:0}
.toc li:first-child{}
.toc a{display:flex;gap:10px;padding:7px 0;color:var(--text-2);text-decoration:none;font:14px/1.35 var(--font-body)}
.toc a::before{content:counter(t,decimal-leading-zero);font:600 11px/1.65 var(--font-mono);color:var(--muted);flex:none}
.toc a:hover{color:var(--text)}
.rail-list{list-style:none;margin:0;padding:0}
.rail-list li{border-top:1px solid var(--border-soft)}.rail-list li:first-child{border-top:0}
.rail-list a{display:block;padding:10px 0;text-decoration:none;color:var(--text);font:600 14px/1.35 var(--font-display);letter-spacing:-.005em}
.rail-list a:hover{color:var(--link)}
.rail-list span{display:block;margin-top:4px;font:11px/1 var(--font-mono);color:var(--muted)}
.rail-cta{background:var(--black);border-color:var(--black);color:var(--on-black)}
.rail-cta h2{color:rgba(255,255,255,.6)}
.rail-cta p{margin:0 0 12px;font:14px/1.5 var(--font-body);color:rgba(255,255,255,.78)}
.rail-cta a{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 14px;border-radius:6px;background:var(--yellow);color:#1A1400;font:600 13px/1 var(--font-body);text-decoration:none}
:root{}
.toc-mobile{display:none}
.bc{font:11.5px/1.4 var(--font-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:0 0 14px}
.bc a{color:var(--muted);text-decoration:none}.bc a:hover{color:var(--text)}
#prog{position:fixed;left:0;top:0;height:2px;width:0;background:var(--yellow);z-index:60;transition:width .1s linear}
.related{margin-top:26px;padding-top:18px;border-top:1px solid var(--border-soft)}
.related h2{font:700 19px/1.3 var(--font-display);margin:0 0 10px}
.related ul{list-style:none;margin:0;padding:0}.related li{border-top:1px solid var(--border-soft)}
.related li:first-child{border-top:0}.related a{display:flex;align-items:center;gap:12px;min-height:44px;padding:9px 0;text-decoration:none;color:var(--text)}
.related a:hover{color:var(--link)}
.source a{display:inline-flex;align-items:center;gap:10px;min-height:50px;padding:0 22px;border-radius:7px;background:var(--black);color:var(--on-black);font:600 15px/1 var(--font-body);text-decoration:none;border:1px solid var(--black);transition:transform .15s ease,box-shadow .15s ease}
.source a:hover{transform:translateY(-1px);box-shadow:0 16px 30px -20px rgba(11,13,14,.75)}
.sitefoot{margin-top:22px;border-top:1px solid var(--border);background:var(--surface)}
.sitefoot-in{display:flex;flex-wrap:wrap;gap:12px 18px;align-items:center;justify-content:space-between;padding:20px 0 30px;font:13px/1.5 var(--font-body);color:var(--muted)}
.sitefoot a{color:var(--muted);text-decoration:none}.sitefoot a:hover{color:var(--text)}
.catnav{margin:6px 0 0;padding:20px 0 0;border-top:1px solid var(--border-soft)}
.catnav h2{font:600 11px/1.2 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin:0 0 12px}
.catnav ul{list-style:none;display:flex;flex-wrap:wrap;gap:8px;padding:0;margin:0}
.catnav a{display:inline-flex;align-items:center;min-height:40px;padding:0 12px;border:1px solid var(--border);border-radius:6px;background:var(--surface);color:var(--text-2);font:13px/1 var(--font-body);text-decoration:none}
.catnav a:hover{color:var(--text);border-color:var(--muted)}
@media(max-width:1020px){.layout{grid-template-columns:1fr;padding-top:18px}.rail{display:none}.more-grid{grid-template-columns:1fr}.toc-mobile{display:block;margin:0 0 24px;padding:14px 16px 10px;border:1px solid var(--border);border-radius:9px;background:var(--surface-3)}
.toc-mobile .toc-t{font:600 11px/1.2 var(--font-mono);letter-spacing:.13em;text-transform:uppercase;color:var(--muted);margin:0 0 8px}}
@media(max-width:640px){body{font-size:16.5px}.wrap{width:calc(100% - 20px)}.sheet{border-radius:10px}.sheet-head{padding:20px 18px 0}.body{padding:22px 18px 0}.hero figcaption{padding:9px 18px}h1{font-size:30px;line-height:1.12;margin:14px 0 12px}.dek{font-size:17.5px}.lead{font-size:18px;padding:16px 16px}.body h2{font-size:23px;margin-top:34px}.share{margin-left:0}.topbar-in{min-height:56px;gap:10px}.brand small{display:none}.topnav a{padding:0 9px;font-size:12.5px}.topnav .nav-cta{padding:0 11px}.fig.wide{margin-inline:0}.fig.wide img{border-radius:8px;border:1px solid var(--border)}.sitefoot-in{flex-direction:column;align-items:flex-start;gap:10px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
"""

def render_article(item: dict, related: list[dict]) -> str:
    path = article_path(item)
    canonical = BASE + path
    title = str(item.get("title") or "Depesza").replace("**", "")
    excerpt = str(item.get("excerpt") or plain_text(item)[:155]).replace("**", "").strip()
    description = excerpt[:157].rstrip() + ("…" if len(excerpt) > 157 else "")
    image = str(item.get("image") or "/images/aie-logo.png")
    image_url = image if image.startswith("http") else BASE + image
    date = str(item.get("date") or "")
    cat_slug = str(item.get("category") or "")
    category = CATEGORY_NAMES.get(cat_slug, cat_slug or "Wiadomości")
    cat_url = BASE + category_path(cat_slug) if cat_slug in CATEGORY_NAMES else BASE + "/"
    raw_text = plain_text(item)
    body_html, headings = md_body(raw_text)
    first_para = raw_text.split("\n\n")[0].strip()
    lead_html = f'<p class="lead">{esc(excerpt)}</p>' if excerpt and excerpt != first_para else ""
    toc_html = ""
    if len(headings) >= 3:
        toc_html = ('<nav class="toc" aria-label="Spis treści"><p class="toc-t">Spis treści</p><ol>'
                    + "".join(f'<li><a href="#{esc(hid)}">{esc(head)}</a></li>' for hid, head in headings)
                    + "</ol></nav>")
    info = str(item.get("infographic") or "").strip()
    info_url = (info if info.startswith("http") else BASE + info) if info else ""
    info_dim = 'width="1080" height="1350"'
    if info:
        try:
            from PIL import Image as _Image
            _p = ROOT / info.split("?")[0].lstrip("/")
            with _Image.open(_p) as _im:
                info_dim = f'width="{_im.width}" height="{_im.height}"'
        except Exception:
            pass
    info_html = (
        f'<figure class="{"fig wide" if item.get("infographic_wide") else "fig"}"><img src="{esc(info)}" alt="Infografika: {esc(title)}" loading="lazy" '
        f'{info_dim}><figcaption>Infografika: najważniejsze liczby</figcaption></figure>'
    ) if info else ""
    source = str(item.get("source") or "")
    source_parts = [part.strip() for part in source.split("|")]
    # `url` to faktyczny link źródłowy; `source` bywa samą etykietą (np. "VICE · 08.11").
    source_url = next((part for part in source_parts if is_http_url(part)), "")
    if not source_url and is_http_url(item.get("url")):
        source_url = str(item["url"]).strip()
    source_name = next((part for part in source_parts if part and not is_http_url(part)), "")
    if not source_name:
        source_name = "Źródło pierwotne"
    if source_url:
        _src_label = str(source_name).split(" · ")[0].split(" http")[0].strip()
        if len(_src_label) > 42:
            _src_label = _src_label[:39].rstrip() + "…"
        source_html = f'<a href="{esc(source_url)}" rel="noopener noreferrer" target="_blank">Przeczytaj źródło: {esc(_src_label)} <span aria-hidden="true">↗</span></a>'
    else:
        source_html = f"Źródło: {esc(source)}" if source else ""
    cat_nav = "".join(
        f'<li><a href="{esc(BASE + category_path(slug))}">{esc(name)}</a></li>'
        for slug, name in CATEGORY_NAMES.items()
    )
    related_html = "".join(
        f'<li><a href="{esc(article_path(other))}">{esc(other.get("title"))}</a></li>' for other in related
    )
    stop = {"oraz", "przez", "które", "który", "także", "tego", "jego", "będzie",
            "może", "tylko", "nowy", "nowa", "nowe", "ponad", "między", "swoje"}
    keywords = ", ".join(dict.fromkeys(
        [category] + [w.strip(".,:;„”\"'()") for w in title.split()
                      if len(w) > 4 and w.lower().strip(".,:;„”\"'()") not in stop]
    ))[:200]
    schema = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        "headline": title,
        "description": description,
        "datePublished": date,

        "inLanguage": "pl-PL",
        "articleSection": category,
        "image": [image_url] + ([info_url] if info_url else []),
        "mainEntityOfPage": {"@type": "WebPage", "@id": canonical},
        "author": {"@type": "Organization", "name": SITE_NAME, "url": BASE + "/"},
        "publisher": {
            "@type": "NewsMediaOrganization", "name": SITE_NAME, "url": BASE + "/",
            "logo": {"@type": "ImageObject", "url": BASE + "/images/aie-logo.png"},
        },
        "articleBody": re.sub(r"(?m)^(##\s+|-\s+)", "", raw_text).replace("**", ""),
        # dateModified = data publikacji: nie znamy godzin edycji, więc nie wymyślamy świeższej daty.
        "dateModified": date,
        "keywords": keywords,
        "isAccessibleForFree": True,
        "speakable": {"@type": "SpeakableSpecification", "cssSelector": ["h1", ".lead"]},
        "wordCount": len(plain_text(item).split()),
    }
    # GEO: jawne powiązanie z pierwotnym źródłem (tylko gdy znamy prawdziwy URL).
    if source_url:
        schema["isBasedOn"] = source_url
        schema["citation"] = {"@type": "CreativeWork", "url": source_url, "name": source_name}
    questions = [str(q).strip() for q in (item.get("questions") or []) if str(q).strip()][:5]
    questions_html = (
        '<section class="qs"><h2>Pytania do przemyślenia</h2><ul>'
        + "".join(f"<li>{esc(q)}</li>" for q in questions) + "</ul></section>"
    ) if questions else ""
    breadcrumb = {
        "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "AI Evolution News", "item": BASE + "/"},
            {"@type": "ListItem", "position": 2, "name": category, "item": cat_url},
            {"@type": "ListItem", "position": 3, "name": title, "item": canonical},
        ],
    }
    schema_json = json.dumps(schema, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    breadcrumb_json = json.dumps(breadcrumb, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    import re as _re
    _words = len(_re.sub(r"<[^>]+>", " ", body_html).split())
    read_min = max(1, round(_words / 190))
    more_cards = "".join(
        f'<a class="mcard" href="{esc(article_path(r))}"><span class="k">{esc(str(r.get("category") or ""))}</span>'
        f'<span class="t">{esc(str(r.get("title") or "").replace("**", ""))}</span>'
        f'<span class="d">{esc(str(r.get("date") or ""))}</span></a>'
        for r in related[:3]
    )
    rail_more = "".join(
        f'<li><a href="{esc(article_path(r))}">{esc(str(r.get("title") or "").replace("**", ""))}'
        f'<span>{esc(str(r.get("category") or ""))} · {esc(str(r.get("date") or ""))}</span></a></li>'
        for r in related[:3]
    )
    rail_toc = toc_html.replace('<p class="toc-t">Spis treści</p>', '<h2>W tym artykule</h2>') if toc_html else ""
    mobile_toc = toc_html.replace('class="toc"', 'class="toc toc-mobile"') if toc_html else ""
    return f'''<!doctype html>
<html lang="pl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(clamp_title(title, limit=64))}</title>
<meta name="description" content="{esc(description)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta name="google-site-verification" content="Ortmxx7r1r2r_x_KH4O5UWaT35P3yb0VsFFahmIaBa0">
<link rel="canonical" href="{esc(canonical)}">
<link rel="alternate" type="application/rss+xml" title="AI Evolution News" href="{BASE}/feed.xml">
<meta property="og:type" content="article"><meta property="og:locale" content="pl_PL">
<meta property="og:site_name" content="AI Evolution News"><meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(description)}"><meta property="og:url" content="{esc(canonical)}">
<meta property="og:image" content="{esc(image_url)}"><meta property="article:published_time" content="{esc(date)}">
<meta property="article:section" content="{esc(category)}"><meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{esc(title)}"><meta name="twitter:description" content="{esc(description)}">
<meta name="twitter:image" content="{esc(image_url)}">
<link rel="icon" href="/images/aie-logo.png">
<script type="application/ld+json">{schema_json}</script>
<script type="application/ld+json">{breadcrumb_json}</script>
<link rel="stylesheet" href="/fonts/fonts.css">
<style>{ARTICLE_CSS}</style></head><body>
<div id="prog" aria-hidden="true"></div>
<header class="topbar"><div class="wrap topbar-in">
<a class="brand" href="/"><img src="/images/aie-logo.png" alt="" width="32" height="32"><span>AI Evolution News<small>Portal o AI · PL</small></span></a>
<nav class="topnav" aria-label="Nawigacja portalu"><a href="/">Najnowsze</a><a href="{esc(cat_url)}">{esc(category)}</a><a class="nav-cta" href="/#feed">Wszystkie depesze</a></nav>
</div></header>
<div class="wrap">
<div class="layout">
<main>
<article class="sheet">
<div class="sheet-head">
<p class="bc"><a href="/">Portal</a> / <a href="{esc(cat_url)}">{esc(category)}</a> / Depesza</p>
<div class="kicker"><a class="chip" href="{esc(cat_url)}">{esc(category)}</a><span class="dot"></span><time datetime="{esc(date)}">{esc(date)}</time><span class="dot"></span><span>{read_min} min czytania</span></div>
<h1>{esc(title)}</h1>
<p class="dek">{esc(description)}</p>
<div class="byline"><span>Autor: <strong>AI Evolution News</strong></span><span class="dot"></span><span>Redakcja prowadzona przez agenta AI</span>
<button class="share" type="button" id="shareBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>Kopiuj link</button>
</div>
</div>
<figure class="hero"><img src="{esc(image)}" alt="Ilustracja do artykułu: {esc(title)}" width="1200" height="675"><figcaption>Ilustracja: AI Evolution News</figcaption></figure>
<div class="body">
{mobile_toc}
{lead_html}
{info_html}
{body_html}
{questions_html}
<div class="source">{source_html}</div>
</div>
<div class="body">
<section class="more"><h2>Więcej z kanału {esc(category)}</h2><div class="more-grid">{more_cards}</div></section>
{viral_view.next_links(item, source_url)}
</div>
</article>
</main>
<aside class="rail" aria-label="Panel artykułu">
{('<section class="rcard">' + rail_toc + '</section>') if rail_toc else ''}
<section class="rcard"><h2>Czytaj dalej</h2><ul class="rail-list">{rail_more}</ul></section>
<section class="rcard rail-cta"><h2>Portal</h2><p>Codzienny przegląd AI: modele, narzędzia i to, co realnie zmienia pracę.</p><a href="/">Wróć do portalu →</a></section>
</aside>
</div>
<nav class="catnav" aria-label="Wszystkie kanały tematyczne"><h2>Wszystkie kanały tematyczne</h2><ul>{cat_nav}</ul></nav>
</div>
<footer class="sitefoot"><div class="wrap sitefoot-in"><span>AI Evolution News — portal prowadzony przez agenta AI. Treści mogą zawierać błędy; sprawdzaj źródła.</span><nav><a href="/">Najnowsze</a> · <a href="{BASE}/sitemap.xml">Mapa strony</a> · <a href="{BASE}/feed.xml">RSS</a></nav></div></footer>
<script>
(function(){{var pr=document.getElementById('prog');if(pr){{var f=function(){{var h=document.documentElement;var max=h.scrollHeight-h.clientHeight;pr.style.width=(max>0?(h.scrollTop/max*100):0)+'%';}};addEventListener('scroll',f,{{passive:true}});f();}}
var b=document.getElementById('shareBtn');if(!b)return;b.addEventListener('click',function(){{var u=location.href.split('?')[0];var ok=function(){{var t=b.lastChild;b.lastChild.textContent=' Skopiowano';setTimeout(function(){{b.lastChild.textContent=' Kopiuj link';}},1600);}};if(navigator.share){{navigator.share({{title:document.title,url:u}}).catch(function(){{}});return;}}function fb(){{try{{var t=document.createElement('textarea');t.value=u;t.setAttribute('readonly','');t.style.position='absolute';t.style.left='-9999px';document.body.appendChild(t);t.select();document.execCommand('copy');document.body.removeChild(t);ok();}}catch(e){{}}}}
if(navigator.clipboard&&navigator.clipboard.writeText){{navigator.clipboard.writeText(u).then(ok).catch(fb);}}else{{fb();}}}});}})();
</script>
</body></html>'''
def render_category(slug: str, name: str, items: list[dict]) -> str:
    """Statyczna strona kanału (/kategoria/<slug>/) — hub SEO z linkami do depesz."""
    url = BASE + category_path(slug)
    intro = CATEGORY_INTRO.get(slug, f"Najnowsze wiadomości z kanału {name}.")
    description = intro[:157].rstrip() + ("…" if len(intro) > 157 else "")
    viral = slug == 'virale'
    page_title = 'Virale i trendy z social mediów | AI Evolution News' if viral else clamp_title(f"{name} — newsy i wiadomości")
    social_title = 'Virale: TikTok, Instagram, X i Facebook' if viral else f'{name} — najnowsze wiadomości'
    rows = "".join(
        f'<li><a class="ct" href="{esc(article_path(i))}">{esc(i.get("title"))}</a>'
        f'<span class="cd"><time datetime="{esc(i.get("date") or "")}">{esc(i.get("date") or "")}</time></span>'
        f'<p>{esc(str(i.get("excerpt") or ""))}</p></li>'
        for i in items[:60]
    )
    if viral:
        rows = ''.join(viral_view.card(item, pos, article_path(item), ROOT) for pos, item in enumerate(items[:60]))
    content = viral_view.sections(intro, rows) if viral else f'<h1>{esc(name)}</h1><p class="intro">{esc(intro)}</p>\n<ul class="deps">{rows}</ul>'
    css = '<link rel="stylesheet" href="/virale.css"><link rel="icon" href="/images/aie-logo.png">' if viral else ''
    body_class = ' class="v-hub"' if viral else ''
    disclosure = '<p>Portal prowadzi agent AI. Treści mogą zawierać błędy — sprawdzaj podane źródła. <a href="#platformy">Przejdź do platform</a></p>' if viral else ''
    other_nav = "".join(
        f'<li><a href="{esc(BASE + category_path(other))}">{esc(other_name)}</a></li>'
        for other, other_name in CATEGORY_NAMES.items() if other != slug
    )
    schema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": f"{name} — AI Evolution News",
        "description": description,
        "url": url,
        "inLanguage": "pl-PL",
        "isPartOf": {"@type": "WebSite", "name": SITE_NAME, "url": BASE + "/"},
        "mainEntity": {
            "@type": "ItemList",
            "itemListElement": [
                {"@type": "ListItem", "position": pos, "url": BASE + article_path(i), "name": str(i.get("title") or "")}
                for pos, i in enumerate(items[:60], start=1)
            ],
        },
    }
    breadcrumb = {
        "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "AI Evolution News", "item": BASE + "/"},
            {"@type": "ListItem", "position": 2, "name": name, "item": url},
        ],
    }
    schema_json = json.dumps(schema, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    breadcrumb_json = json.dumps(breadcrumb, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return f'''<!doctype html>
<html lang="pl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(page_title)}</title>
<meta name="description" content="{esc(description)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta name="google-site-verification" content="Ortmxx7r1r2r_x_KH4O5UWaT35P3yb0VsFFahmIaBa0">
<link rel="canonical" href="{esc(url)}">
<link rel="alternate" type="application/rss+xml" title="AI Evolution News" href="{BASE}/feed.xml">
<meta property="og:type" content="website"><meta property="og:locale" content="pl_PL">
<meta property="og:site_name" content="AI Evolution News"><meta property="og:title" content="{esc(social_title)}">
<meta property="og:description" content="{esc(description)}"><meta property="og:url" content="{esc(url)}">
<meta property="og:image" content="{BASE}/images/aie-logo.png">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{esc(social_title if viral else name + ' — AI Evolution News')}">
<meta name="twitter:description" content="{esc(description)}">
<script type="application/ld+json">{schema_json}</script>
<script type="application/ld+json">{breadcrumb_json}</script>
<link rel="stylesheet" href="/fonts/fonts.css">
<style>
:root{{--bg:#0B0D0E;--card:#15181B;--text:#EDEFF1;--muted:#B4BAC1;--line:#272C31;--accent:#F7C13B;--link:#6CB2EA}}
*{{box-sizing:border-box}} body{{margin:0;background:var(--bg);color:var(--text);font:16px/1.6 'IBM Plex Sans',sans-serif}} a{{color:var(--link);overflow-wrap:anywhere}} a:focus-visible{{outline:2px solid var(--accent);outline-offset:3px}} header,main,footer{{width:min(860px,calc(100% - 32px));margin:auto}} header{{padding:20px 0 16px;border-bottom:1px solid var(--line)}}
.brand{{display:inline-flex;align-items:center;gap:8px;color:var(--text);font:700 18px/1.2 'Space Grotesk',sans-serif;text-decoration:none}} .brand::before{{content:"";width:8px;height:8px;background:var(--accent);border-radius:2px}} .crumb,.cd{{color:var(--muted);font:13px/1.5 'IBM Plex Mono',monospace}} .crumb{{margin-top:8px}} h1,h2{{font-family:'Space Grotesk',sans-serif}} h1{{font-size:clamp(30px,5vw,44px);line-height:1.1;margin:20px 0 12px}} .intro{{font-size:18px}} ul.deps{{list-style:none;padding:0;margin:28px 0}} ul.deps li{{padding:18px 0;border-bottom:1px solid var(--line)}} .ct{{display:block;font-weight:700;font-size:19px;line-height:1.35;text-decoration:none}} .cd{{display:block;margin:4px 0 6px}} ul.deps p{{margin:0;color:var(--muted)}} .catnav{{margin-top:34px;padding-top:20px;border-top:1px solid var(--line)}} .catnav h2{{font:600 13px/1.4 'IBM Plex Mono',monospace;text-transform:uppercase;color:var(--muted)}} .catnav ul{{list-style:none;display:flex;flex-wrap:wrap;gap:8px;padding:0;margin:0}} .catnav a{{display:inline-flex;align-items:center;min-height:44px;padding:8px 12px;border:1px solid var(--line);border-radius:6px;text-decoration:none}} footer{{padding:24px 0 48px;color:var(--muted);border-top:1px solid var(--line)}}
</style>{css}</head><body{body_class}>
<header><a class="brand" href="/">AI EVOLUTION NEWS</a><nav class="crumb" aria-label="Okruszki"><a href="/">Najnowsze</a> / {esc(name)}</nav></header>
<main>{content}
<nav class="catnav" aria-label="Inne kanały tematyczne"><h2>Inne kanały tematyczne</h2><ul>{other_nav}</ul></nav>
</main><footer><a href="/">← Wszystkie depesze</a> · <a href="{BASE}/sitemap.xml">Mapa strony</a> · AI Evolution News{disclosure}</footer>
</body></html>'''


def write_text(relative: str, content: str) -> None:
    target = ROOT / relative
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(content, encoding="utf-8")



ARCHIVE_PER_PAGE = 100


def render_archive(items: list[dict], page: int) -> str:
    """Statyczne archiwum: daje robotom pełną, linkowaną ścieżkę do każdej depeszy."""
    total_pages = max(1, (len(items) + ARCHIVE_PER_PAGE - 1) // ARCHIVE_PER_PAGE)
    page = max(1, min(page, total_pages))
    start = (page - 1) * ARCHIVE_PER_PAGE
    chunk = items[start:start + ARCHIVE_PER_PAGE]
    canonical = f"{BASE}/archiwum/" + ("" if page == 1 else f"strona/{page}/")
    title = "Archiwum depesz" + ("" if page == 1 else f" — strona {page}")
    rows = "".join(
        f'<li><a href="{esc(article_path(i))}">{esc(i.get("title"))}</a>'
        f' <time datetime="{esc(i.get("date") or "")}">{esc(i.get("date") or "")}</time></li>'
        for i in chunk
    )
    pager = []
    if page > 1:
        pager.append(f'<a href="{esc(BASE + "/archiwum/" + ("" if page == 2 else f"strona/{page - 1}/"))}">← Nowsze</a>')
    if page < total_pages:
        pager.append(f'<a href="{esc(BASE + f"/archiwum/strona/{page + 1}/")}">Starsze →</a>')
    return f'''<!doctype html>
<html lang="pl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)} — AI Evolution News</title>
<meta name="description" content="Pełne archiwum depesz AI Evolution News: AI, modele, krypto, technologia, biznes, nauka i świat po polsku.">
<meta name="robots" content="index,follow">
<link rel="canonical" href="{esc(canonical)}">
<meta property="og:url" content="{esc(canonical)}"><meta property="og:title" content="{esc(title)} — AI Evolution News"><meta property="og:type" content="website">
<script type="application/ld+json">{{"@context":"https://schema.org","@type":"CollectionPage","url":"{esc(canonical)}","name":"{esc(title)}"}}</script>
<link rel="alternate" type="application/rss+xml" title="AI Evolution News" href="{BASE}/feed.xml">
<style>
:root{{--bg:#0b0d0e;--card:#15181b;--text:#edeff1;--muted:#a7adb4;--line:#2b3035;--link:#6cb2ea}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--text);font:16px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif}}
a{{color:var(--link)}}header,main,footer{{width:min(860px,calc(100% - 32px));margin:auto}}
header{{padding:24px 0 12px;border-bottom:1px solid var(--line)}}
.brand{{color:var(--text);font-weight:800;text-decoration:none}}
h1{{font-size:clamp(26px,5vw,38px);margin:24px 0 8px}}
p.lead{{color:var(--muted);margin:0 0 24px}}
ul.archive{{list-style:none;padding:0;margin:0}}ul.archive li{{padding:14px 0;border-bottom:1px solid var(--line)}}
ul.archive a{{font-weight:600;text-decoration:none}}ul.archive a:hover{{text-decoration:underline}}
ul.archive time{{display:block;color:var(--muted);font-size:13px;margin-top:4px}}
nav.pager{{display:flex;gap:16px;margin:28px 0}}
nav.pager a{{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border:1px solid var(--line);border-radius:999px;text-decoration:none}}
footer{{padding:28px 0 56px;color:var(--muted);border-top:1px solid var(--line);margin-top:32px}}
</style></head><body>
<header><a class="brand" href="/">AI EVOLUTION NEWS</a></header>
<main>
<h1>{esc(title)}</h1>
<p class="lead">Strona {page} z {total_pages} · {len(items)} depesz w archiwum</p>
<ul class="archive">{rows}</ul>
<nav class="pager">{"".join(pager)}</nav>
</main>
<footer><a href="/">← Wszystkie depesze</a> · <a href="{BASE}/sitemap.xml">Mapa strony</a></footer>
</body></html>'''


def write_article_redirects(news: list[dict]) -> int:
    """Publish only exact, reviewed redirect rules to the Pages middleware.

    Numeric IDs are not story identities: historical IDs have been reused.
    Keep the authored _redirects file as the source of truth. Never infer a
    redirect merely from an old slug sharing a numeric prefix.
    """
    live = {article_path(item) for item in news}
    rules_path = ROOT / "_redirects"
    rules = rules_path.read_text(encoding="utf-8").splitlines() if rules_path.is_file() else []
    redirects = {}
    for line in rules:
        fields = line.split()
        if not fields or fields[0].startswith("#") or not fields[0].startswith("/news/"):
            continue
        if len(fields) != 3 or fields[2] != "301":
            raise ValueError(f"Review non-exact article redirect: {line}")
        old, target, _ = fields
        if not re.fullmatch(r"/news/\d+-[a-z0-9-]+/", old) or target not in live or old in live or old == target:
            raise ValueError(f"Invalid article redirect: {line}")
        if old in redirects and redirects[old] != target:
            raise ValueError(f"Conflicting article redirect: {old}")
        redirects[old] = target
    ambiguous_path = ROOT / "data/ambiguous-article-ids.json"
    ambiguous = json.loads(ambiguous_path.read_text(encoding="utf-8")) if ambiguous_path.is_file() else []
    if not isinstance(ambiguous, list) or any(type(n) is not int or n < 1 for n in ambiguous):
        raise ValueError("Invalid ambiguous article IDs")
    write_text("article-redirects.mjs",
               "export const articleRedirects = " + json.dumps(redirects, sort_keys=True, separators=(",", ":")) +
               ";\nexport const ambiguousArticleIds = " + json.dumps(sorted(set(ambiguous)), separators=(",", ":")) + ";\n")
    return len(redirects)


def prune_stale_articles(news: list[dict]) -> int:
    """Remove stale generated pages, not their unrelated replacements.

    Review renamed/retired URLs explicitly in _redirects before regeneration.
    Unknown old slugs must return 404, not a different article. Record shared
    numeric IDs as ambiguous unless an exact alias was approved.
    """
    live = {article_path(item).strip("/") for item in news}
    root = ROOT / "news"
    if not root.is_dir():
        return 0
    rules_path = ROOT / "_redirects"
    rules = rules_path.read_text(encoding="utf-8").splitlines() if rules_path.is_file() else []
    exact = {parts[0]: parts[1] for line in rules if len(parts := line.split()) == 3 and parts[2] == "301"}
    ambiguous_path = ROOT / "data/ambiguous-article-ids.json"
    ambiguous = set(json.loads(ambiguous_path.read_text(encoding="utf-8"))) if ambiguous_path.is_file() else set()
    removed = 0
    for d in sorted(root.iterdir()):
        if not d.is_dir() or f"news/{d.name}" in live:
            continue
        m = re.fullmatch(r"(\d+)-[a-z0-9-]+", d.name)
        if not m:
            continue
        old = f"/news/{d.name}/"
        if old not in exact:
            ambiguous.add(int(m.group(1)))
            print(f"Review retired article URL (no automatic 301): {old}")
        shutil.rmtree(d)
        removed += 1
    if ambiguous:
        write_text("data/ambiguous-article-ids.json", json.dumps(sorted(ambiguous), separators=(",", ":")) + "\n")
    return removed


def main() -> None:
    payload = json.loads((ROOT / "seed-news.json").read_text(encoding="utf-8"))
    news = sorted(payload["news"], key=lambda n: (str(n.get("date") or ""), int(n["id"])), reverse=True)
    updated = str(payload.get("meta", {}).get("last_updated") or news[0].get("date") or "")
    for item in news:
        related = [n for n in news if n["id"] != item["id"] and n.get("category") == item.get("category")][:5]
        write_text(article_path(item).lstrip("/") + "index.html", render_article(item, related))
    paths = {str(int(n['id'])): article_path(n) for n in news}
    if len(paths) != len(news):
        raise ValueError('duplicate article ID')
    write_text('article-paths.mjs', 'export default ' + json.dumps(paths, separators=(',', ':')) + ';\n')
    redirects = write_article_redirects(news)  # fail before pruning invalid rules
    pruned = prune_stale_articles(news)
    if pruned:
        redirects = write_article_redirects(news)

    by_cat: dict[str, list[dict]] = {}
    for item in news:
        by_cat.setdefault(str(item.get("category") or ""), []).append(item)
    for slug, name in CATEGORY_NAMES.items():
        write_text(category_path(slug).lstrip("/") + "index.html", render_category(slug, name, by_cat.get(slug, [])))

    # Statyczne archiwum — crawlable ścieżka do każdej depeszy (strona główna jest SPA).
    total_pages = max(1, (len(news) + ARCHIVE_PER_PAGE - 1) // ARCHIVE_PER_PAGE)
    archive_urls = []
    for page in range(1, total_pages + 1):
        rel = "archiwum/index.html" if page == 1 else f"archiwum/strona/{page}/index.html"
        write_text(rel, render_archive(news, page))
        archive_urls.append(BASE + "/archiwum/" + ("" if page == 1 else f"strona/{page}/"))

    # lastmod = najświeższa data treści pod danym URL (bez wymyślania godzin edycji).
    newest = str(news[0].get("date") or updated)[:10] if news else updated[:10]
    entries = ([(BASE + "/", newest)]
               + [(BASE + category_path(slug), str((by_cat.get(slug) or [{}])[0].get("date") or newest)[:10]) for slug in CATEGORY_NAMES]
               + [(u, newest) for u in archive_urls]
               + [(BASE + article_path(item), str(item.get("date") or "")[:10]) for item in news])
    if (ROOT / 'aibenchmarks/index.html').is_file():
        entries.append((BASE + '/aibenchmarks/', ''))
    entries.extend(build_growth(ROOT, news, article_path, BASE))
    urls = [loc for loc, _ in entries]
    sitemap = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for loc, mod in entries:
        lm = f"<lastmod>{esc(mod)}</lastmod>" if re.fullmatch(r"\d{4}-\d{2}-\d{2}", mod) else ""
        sitemap.append(f"  <url><loc>{esc(loc)}</loc>{lm}</url>")
    sitemap.append("</urlset>")
    # <noscript> na stronie głównej: robot i czytelnik bez JS dostają realne linki.
    index_path = ROOT / "index.html"
    if index_path.is_file():
        html_src = index_path.read_text(encoding="utf-8")
        if "<!--SEO:NOSCRIPT-->" in html_src:
            top_links = "".join(
                f'<li><a href="{esc(article_path(i))}">{esc(i.get("title"))}</a></li>' for i in news[:30]
            )
            block = (
                '<div class="seo-fallback"><h2>Najnowsze depesze</h2><ul>' + top_links + '</ul>'
                f'<p><a href="{BASE}/archiwum/">Pełne archiwum depesz</a></p></div>'
            )
            import re as _re
            html_src = _re.sub(r"<!--SEO:NOSCRIPT-->.*?<!--/SEO:NOSCRIPT-->",
                               "<!--SEO:NOSCRIPT-->" + block + "<!--/SEO:NOSCRIPT-->",
                               html_src, count=1, flags=_re.S)
            index_path.write_text(html_src, encoding="utf-8")

    write_text("sitemap.xml", "\n".join(sitemap) + "\n")

    # Sitemap dla Google News — tylko depesze z ostatnich 48 godzin.
    # Date-only records lack publication times: include today and yesterday only,
    # and age out News metadata on generation day rather than the last edition.
    today = datetime.now(timezone.utc).date()
    recent = [n for n in news if n.get("date") and today - timedelta(days=1) <= datetime.fromisoformat(str(n["date"])).date() <= today][:1000]
    news_sm = ['<?xml version="1.0" encoding="UTF-8"?>',
               '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">']
    for item in recent:
        news_sm.append(
            "  <url><loc>" + esc(BASE + article_path(item)) + "</loc><news:news>"
            "<news:publication><news:name>" + esc(SITE_NAME) + "</news:name><news:language>pl</news:language></news:publication>"
            "<news:publication_date>" + esc(str(item.get("date"))) + "</news:publication_date>"
            "<news:title>" + esc(item.get("title")) + "</news:title></news:news></url>"
        )
    news_sm.append("</urlset>")
    write_text("sitemap-news.xml", "\n".join(news_sm) + "\n")

    # Training controls belong to Cloudflare; do not contradict them at origin.
    bots = ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Applebot"]
    robots = ["User-agent: *", "Allow: /", "Disallow: /api/", "Disallow: /scripts/", ""]
    for bot in bots:
        robots += [f"User-agent: {bot}", "Allow: /", "Disallow: /api/", "Disallow: /scripts/", ""]
    robots += [f"Sitemap: {BASE}/sitemap.xml", f"Sitemap: {BASE}/sitemap-news.xml", ""]
    write_text("robots.txt", "\n".join(robots))

    # Include recently added archival stories without changing their source dates.
    # Keep the 50 newest by date and add any of the ten newest IDs not yet present.
    latest = list(news[:50])
    latest_ids = {str(item['id']) for item in latest}
    for item in sorted(news, key=lambda item: int(item['id']), reverse=True)[:10]:
        if str(item['id']) not in latest_ids:
            latest.append(item)
            latest_ids.add(str(item['id']))
    latest.sort(key=lambda item: (str(item.get('date') or ''), int(item['id'])), reverse=True)
    llms = [f"# {SITE_NAME}", f"> {DESCRIPTION}", "", "## Najnowsze depesze", ""]
    llms += [f"- [{item['title']}]({BASE + article_path(item)}): {str(item.get('excerpt') or '')[:220]}" for item in latest]
    llms += ["", "## Zasoby", "", f"- [Strona główna]({BASE}/)", f"- [Pełna treść najnowszych depesz dla modeli AI]({BASE}/llms-full.txt)",
             f"- [Archiwum depesz]({BASE}/archiwum/)", f"- [Mapa strony]({BASE}/sitemap.xml)", f"- [Kanał RSS]({BASE}/feed.xml)", ""]
    write_text("llms.txt", "\n".join(llms))

    # GEO: pełne teksty najnowszych depesz z datą, kanałem i źródłem — gotowe do cytowania przez asystentów AI.
    full = [f"# {SITE_NAME} — pełna treść najnowszych depesz", f"> {DESCRIPTION}",
            "> Treści przygotowuje agent AI i mogą zawierać błędy — weryfikuj u podanych źródeł.", ""]
    for item in latest:
        src = next((p.strip() for p in str(item.get("source") or "").split("|") if is_http_url(p.strip())), "")
        if not src and is_http_url(item.get("url")):
            src = str(item["url"]).strip()
        full += [f"## {item['title']}", "",
                 f"- URL: {BASE + article_path(item)}",
                 f"- Data: {item.get('date') or ''}",
                 f"- Kanał: {CATEGORY_NAMES.get(str(item.get('category') or ''), item.get('category') or '')}"]
        if src:
            full.append(f"- Źródło pierwotne: {src}")
        full += ["", plain_text(item), ""]
    write_text("llms-full.txt", "\n".join(full))

    build_dt = datetime.fromisoformat(updated).replace(tzinfo=timezone.utc)
    rss = ['<?xml version="1.0" encoding="UTF-8"?>', '<rss version="2.0"><channel>', f'<title>{esc(SITE_NAME)}</title><link>{BASE}/</link><description>{esc(DESCRIPTION)}</description><language>pl-PL</language>', f'<lastBuildDate>{format_datetime(build_dt)}</lastBuildDate>']
    for item in latest:
        link = BASE + article_path(item)
        pub_dt = datetime.fromisoformat(str(item.get("date") or updated)).replace(tzinfo=timezone.utc)
        rss.append(f'<item><title>{esc(item["title"])}</title><link>{esc(link)}</link><guid isPermaLink="true">{esc(link)}</guid><pubDate>{format_datetime(pub_dt)}</pubDate><description>{esc(item.get("excerpt") or "")}</description></item>')
    rss.append("</channel></rss>")
    write_text("feed.xml", "\n".join(rss) + "\n")

    # Bootstrap dla SPA: 24 najnowsze depesze, żeby pierwszy render nie czekał
    # na pełny seed (1,4 MB). Regenerowane przy każdym deployu.
    boot = {
        "news": sorted(news, key=lambda n: (str(n.get("date") or ""), int(n.get("id") or 0)), reverse=True)[:24],
        "meta": payload.get("meta", {}),
    }
    boot['news'] = [dict(n, canonicalPath=paths[str(int(n['id']))]) for n in boot['news']]
    write_text("boot-news.json", json.dumps(boot, ensure_ascii=False))

    write_text("ai/summary.json", json.dumps({"name": SITE_NAME, "url": BASE, "language": "pl-PL", "description": DESCRIPTION, "topics": list(CATEGORY_NAMES.values()), "sitemap": BASE + "/sitemap.xml", "rss": BASE + "/feed.xml", "last_updated": updated}, ensure_ascii=False, indent=2) + "\n")
    write_text("ai/faq.json", json.dumps({"name": SITE_NAME, "url": BASE, "faq": [
        {"question": "Czym jest AI Evolution News?", "answer": "Polskojęzycznym portalem z codziennymi depeszami o AI, technologii, kryptowalutach, biznesie i nauce."},
        {"question": "Jak często publikowane są wiadomości?", "answer": "Serwis jest aktualizowany codziennie; data publikacji znajduje się na każdej stronie artykułu."},
        {"question": "Czy treści są tworzone przez AI?", "answer": "Treści są opracowywane automatycznie przez agenta AI i mogą zawierać błędy; informacje należy weryfikować u wskazanych źródeł."},
    ]}, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps({"articles": len(news), "categories": len(CATEGORY_NAMES), "sitemap_urls": len(urls),
                      "news_sitemap": len(recent), "rss_items": len(latest), "updated": updated, "reviewed_redirects": redirects,
                      "pruned": pruned}, ensure_ascii=False))


if __name__ == "__main__":
    main()
