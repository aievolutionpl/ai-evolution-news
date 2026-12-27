"""Build crawlable benchmark comparisons and a privacy-preserving weekly RSS edition."""
from datetime import date, timedelta
from html import escape
from pathlib import Path
import json
import math
from xml.etree import ElementTree as ET

PAGES = {
    'kodowanie': 'Najlepsze modele i agenci AI do kodowania',
    'obrazy': 'Porównanie modeli AI do generowania obrazów',
    'wideo': 'Porównanie modeli AI do generowania wideo',
    'ceny-api': 'Najtańsze API modeli AI — porównanie cen tokenów',
}
AA = 'https://artificialanalysis.ai/'
ARENA = 'https://arena.ai/leaderboard/'
CSS = """*{box-sizing:border-box}body{margin:0;background:#0e1217;color:#e8edf3;font:16px/1.65 system-ui,sans-serif}main,header,footer{max-width:1040px;margin:auto;padding:20px}header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-bottom:1px solid #303846}a{color:#8bdbff}a:focus-visible{outline:3px solid #f7c13b;outline-offset:3px}nav{display:flex;gap:8px;flex-wrap:wrap}nav a{padding:10px 12px;border:1px solid #3c4757;border-radius:8px;text-decoration:none}h1{font-size:clamp(30px,5vw,54px);line-height:1.08;letter-spacing:-.035em;margin:24px 0 16px}h2{line-height:1.25;font-size:24px}section{margin:30px 0}p{max-width:76ch}.muted{color:#b0becf}.scroll{overflow-x:auto;border:1px solid #303846;border-radius:12px}table{border-collapse:collapse;width:100%;min-width:620px;text-align:left;font-variant-numeric:tabular-nums}th,td{padding:12px 14px;border-bottom:1px solid #303846}th{background:#19212c}tbody tr:first-child{background:#18313b}tbody tr:last-child td{border:0}.story{border-bottom:1px solid #303846;padding:14px 0}.story a{font-weight:700}.story p{margin:4px 0}footer{border-top:1px solid #303846}.skip{position:absolute;left:-10000px}.skip:focus{left:10px;top:10px;background:#0e1217;padding:10px}"""
def e(v):
    return escape(str(v if v is not None else ''), quote=True)

def numeric(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v) and v >= 0

def number(v, currency=False):
    if not numeric(v):
        return '—'
    return ('$' if currency else '') + f'{v:.5f}'.rstrip('0').rstrip('.').replace('.', ',')

def ordered(rows, metric='score'):
    return sorted((r for r in rows if numeric(r.get(metric))), key=lambda r: -r[metric])

def prices(models):
    return sorted((r for r in models if numeric(r.get('input')) and numeric(r.get('output'))), key=lambda r: (r['input']+r['output'],r['input'],r['name']))

def links():
    return ''.join(f'<a href="/aibenchmarks/{slug}/">{e(label)}</a>' for slug,label in PAGES.items())

def page(base, path, title, intro, content):
    return f"""<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{e(title)} | AI Evolution News</title><meta name="description" content="{e(intro)}"><link rel="canonical" href="{e(base+path)}"><link rel="icon" href="/favicon.ico"><link rel="alternate" type="application/rss+xml" title="AI Evolution News — przegląd tygodnia" href="/weekly.xml"><link rel="stylesheet" href="/growth.css"></head><body>
    <a class="skip" href="#main">Przejdź do treści</a><header><a href="/">AI EVOLUTION NEWS</a><a href="/aibenchmarks/">Interaktywna porównywarka →</a><a href="/tydzien/">Przegląd tygodnia</a></header><main id="main"><h1>{e(title)}</h1><p>{e(intro)}</p>{content}<section aria-label="Inne porównania"><h2>Porównaj według zadania</h2><nav>{links()}</nav></section></main><footer><a href="/archiwum/">Archiwum</a> · <a href="/sitemap.xml">Mapa strony</a> · <a href="/feed.xml">RSS depesz</a> · <a href="/weekly.xml">RSS tygodniowy</a><p class="muted">AI Evolution News · Portal prowadzony przez AI. Sprawdź źródła przed podjęciem decyzji.</p></footer></body></html>\n"""

def table(title, date_label, source, source_name, note, cols, rows):
    fields = ''.join(f'<th scope="col">{e(c)}</th>' for c in cols)
    body = ''.join('<tr>'+''.join(f'<td>{c}</td>' for c in row)+'</tr>' for row in rows)
    return f'<section><h2>{e(title)}</h2><p class="muted">Dane: <time datetime="{e(date_label)}">{e(date_label)}</time> · <a href="{e(source)}">{e(source_name)}</a></p><p>{e(note)}</p><div class="scroll" tabindex="0" role="region" aria-label="{e(title)}"><table><thead><tr>{fields}</tr></thead><tbody>{body}</tbody></table></div><p class="muted">— oznacza brak danych.</p></section>'

def name(r):
    return e(r['name'])+(f'<br><small>{e(r["variant"])}</small>' if r.get('variant') else '')

def benchmark_pages(data, extra):
    out={}
    rows=ordered(extra['coding'])
    out['kodowanie']=(extra['day'], 'Porównaj konfiguracje agentów do pracy z kodem, koszt zadania testowego oraz czas. Wynik nie gwarantuje jakości w Twoim repozytorium.', table('Coding Agent Index v2.1',extra['day'],AA+'agents/coding-agents','Artificial Analysis','Indeks uśrednia trzy testy o równych wagach. Koszt API i czas dotyczą średniego zadania testowego. Przed wyborem przetestuj agenta na własnym kodzie.',['Konfiguracja','Indeks / 100','USD / zadanie','Czas (min)'],[(name(r),number(r.get('score')),number(r.get('price'),True),number(r.get('time'))) for r in rows]))
    for slug, kind, types, intro in [
        ('obrazy','image',{'text-to-image':'Obraz z opisu','image-edit':'Edycja obrazu'},'Porównaj AI do generowania i edycji obrazów. Wyniki z różnych testów nie mają wspólnej skali.'),
        ('wideo','video',{'text-to-video':'Film z opisu','image-to-video':'Animacja zdjęcia'},'Porównaj AI do tworzenia filmów z tekstu i animowania zdjęć. Cena klipu zależy od konfiguracji.')]:
        sections=[]; dates=[]
        for key,label in types.items():
            board=data['media'][key]; dates.append(board['day'])
            sections.append(table(label,board['day'],ARENA+kind+'/'+key,'Arena',f'Preferencje głosujących; {board["votes"]:,} głosów łącznie, {board["total"]} modeli. Wybrane pozycje z rankingu. P50 to mediana kosztu generacji, nie gwarantowana cena API.',['Model','Punkty Arena','USD / generacja'],[(name(r),number(r.get('score')),number(r.get('price'),True)) for r in ordered(board['top'])]))
        if kind=='image':
            dates.append(extra['day'])
            sections.append(table('Obraz z opisu — AA',extra['day'],AA+'image/leaderboard/text-to-image','Artificial Analysis','AA-Image-T2I v2.1. Elo nie jest porównywalne z punktami Arena. Cena za obraz według domyślnych ustawień 1024 × 1024.',['Model','Elo','USD / obraz'],[(name(r),number(r.get('score')),number(r.get('price'),True)) for r in ordered(extra['images'])]))
        out[slug]=(max(dates),intro,''.join(sections))
    rows=prices(data['models'])
    out['ceny-api']=(data['updated'],'Porównaj ceny API modeli językowych w USD za milion tokenów. Najtańszy w tabeli nie musi być najlepszy do zadania.',table('Scenariusz: 1 mln tokenów wejścia + 1 mln wyjścia',data['updated'],AA+'leaderboards/models','Artificial Analysis','Sortowanie rosnące według sumy stawek. Pomijamy konfiguracje bez obu stawek; nie uwzględniamy cache, narzędzi, podatków ani rabatów. To modelowy rachunek, nie gwarancja ceny. Sprawdź aktualny cennik pod linkiem konfiguracji.',['Konfiguracja','USD / 1M wejścia','USD / 1M wyjścia','USD / scenariusz','AA'],[(name(r)+(f'<br><a href="{e(r["api"])}">Cennik API</a>' if str(r.get('api','')).startswith('https://') else ''),number(r['input'],True),number(r['output'],True),number(r['input']+r['output'],True),number(r.get('aa'))) for r in rows]))
    return out

def weekly_groups(news):
    groups={}
    for item in news:
        try: day=date.fromisoformat(item.get('date',''))
        except (ValueError,TypeError): continue
        start=day-timedelta(days=day.weekday())
        groups.setdefault(start,[]).append(item)
    for start,items in sorted(groups.items(),reverse=True):
        # Select one recent item per topic first; then fill the remaining slots.
        ordered_items=sorted(items,key=lambda n:(n["date"],int(n["id"])),reverse=True)
        seen=set(); chosen=[]
        for item in ordered_items:
            if item.get('category') not in seen:
                chosen.append(item);seen.add(item.get('category'))
            if len(chosen)==10: break
        if len(chosen)<10:
            chosen.extend([n for n in ordered_items if n not in chosen][:10-len(chosen)])
        yield start,max(n['date'] for n in items),chosen

def build_growth(root:Path,news,article_path,base):
    def write(path, content):
        target=root/path;target.parent.mkdir(parents=True,exist_ok=True);target.write_text(content,encoding='utf-8')
    # Both catalogs are versioned together. A missing catalog is a build error when deployed.
    entries=[]
    if (root/'aibenchmarks/index.html').exists():
        data=json.loads((root/'aibenchmarks/models.json').read_text())
        extra=json.loads((root/'aibenchmarks/extra-v3.json').read_text())
        for slug,(day,intro,content) in benchmark_pages(data,extra).items():
            path='/aibenchmarks/'+slug+'/'
            write(path.lstrip('/')+'index.html',page(base,path,PAGES[slug],intro,content))
            entries.append((base+path,day))
        write('growth.css',CSS+'\n')
        editions=list(weekly_groups(news))
        if editions:
            channel=ET.Element('channel')
            ET.SubElement(channel,'title').text='AI Evolution News — przegląd tygodnia'
            ET.SubElement(channel,'link').text=base+'/tydzien/'
            ET.SubElement(channel,'description').text='Zakończone tygodnie z portalu; najnowsza otwarta edycja dostępna na stronie. Bez zapisu e-mail.'
            ET.SubElement(channel,'language').text='pl'
            edition_links=[]
            for i,(start,last,items) in enumerate(editions):
                path=f'/tydzien/{start}/'
                title=f'Przegląd tygodnia od {start}'
                end=start+timedelta(days=6)
                status='Otwarta edycja: materiał może się jeszcze zmienić.' if i==0 else 'Zakończony zakres kalendarzowy; może nie obejmować wszystkich dni.'
                intro=f'Depesze z tygodnia {start} – {end}. Dane dostępne do {last}. {status} Wybieramy do 10 ostatnich depesz, najpierw z różnych kanałów.'
                stories=''.join(f'<article class="story"><time datetime="{e(n["date"])}">{e(n["date"])}</time> · <a href="{e(article_path(n))}">{e(n["title"])}</a><p>{e(n.get("excerpt",""))}</p></article>' for n in items)
                write(path.lstrip('/')+'index.html',page(base,path,title,intro,stories))
                entries.append((base+path,last))
                edition_links.append(f'<li><a href="{path}">{e(title)}</a> (dane do {e(last)}'+(' · otwarta edycja' if i==0 else '')+')</li>')
                # RSS readers commonly deduplicate by GUID. Publish an edition only
                # after a newer week appears, not while still accumulating stories.
                if i==0 or i>12:
                    continue
                node=ET.SubElement(channel,'item')
                for key,value in [('title',title),('link',base+path),('guid',base+path),('description',intro+' '+ '; '.join(n['title'] for n in items))]:
                    ET.SubElement(node,key).text=value
            intro='Przegląd wiadomości według tygodnia kalendarzowego. Najnowsza edycja jest otwarta do następnej aktualizacji tygodnia. Dodaj bezpłatny kanał RSS zakończonych tygodni do czytnika; nie prowadzimy jeszcze wysyłki e-mail.'
            write('tydzien/index.html',page(base,'/tydzien/','AI, technologia i krypto — przegląd tygodnia',intro,'<p><a href="/weekly.xml">Subskrybuj w czytniku RSS →</a></p><ul>'+''.join(edition_links)+'</ul>'))
            entries.append((base+'/tydzien/',editions[0][1]))
            rss=ET.Element('rss',version='2.0');rss.append(channel)
            write('weekly.xml','<?xml version="1.0" encoding="UTF-8"?>\n'+ET.tostring(rss,encoding='unicode')+'\n')
    return entries
