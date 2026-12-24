#!/usr/bin/env python3
import importlib.util, json, tempfile, xml.etree.ElementTree as ET
from pathlib import Path
from datetime import datetime, timezone, timedelta

root = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('seo', root / 'scripts/generate_seo.py')
seo = importlib.util.module_from_spec(spec); spec.loader.exec_module(seo)
with tempfile.TemporaryDirectory(dir=root.parent) as tmp:
    seo.ROOT = Path(tmp)
    today = datetime.now(timezone.utc).date()
    items = [{'id':1,'title':'Test SEO','category':'ai','date':str(today),'source':'Example | https://example.org/story','excerpt':'Opis','full':'Treść'}, {'id':2,'title':'Stary news','category':'ai','date':str(today-timedelta(days=4)),'source':'Example','excerpt':'Opis'}]
    (seo.ROOT / 'seed-news.json').write_text(json.dumps({'news':items,'meta':{'last_updated':str(today-timedelta(days=4))}}))
    seo.main()
    article=(seo.ROOT / seo.article_path(items[0]).lstrip('/') / 'index.html').read_text()
    assert 'href="https://example.org/story"' in article and 'Autor: <strong>AI Evolution News</strong>' in article and '"author":{"@type":"Organization","name":"AI Evolution News"' in article
    assert f'"dateModified":"{today}"' in article and '<time datetime="'+str(today)+'">' in article
    assert '"@type":"NewsArticle"' in article and '"@type":"BreadcrumbList"' in article
    sm=ET.parse(seo.ROOT/'sitemap.xml'); ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9','n':'http://www.google.com/schemas/sitemap-news/0.9'}
    urls = [loc.text for loc in sm.findall('s:url/s:loc', ns)]
    assert len(urls) == len(set(urls)) == len(items) + len(seo.CATEGORY_NAMES) + 2
    hub = seo.BASE + '/kategoria/virale/'
    assert hub in urls and seo.BASE + '/archiwum/' in urls
    hub_html = (seo.ROOT / 'kategoria/virale/index.html').read_text()
    assert f'rel="canonical" href="{hub}"' in hub_html and 'TikToka' in hub_html
    mods = {u.findtext('s:loc', namespaces=ns): u.findtext('s:lastmod', namespaces=ns) for u in sm.findall('s:url', ns)}
    for item in items: assert mods[seo.BASE + seo.article_path(item)] == item['date']
    news=ET.parse(seo.ROOT/'sitemap-news.xml'); assert len(news.findall('s:url',ns))==1
    assert news.find('.//n:publication_date',ns).text == str(today)
    groups=(seo.ROOT/'robots.txt').read_text().split('\n\n')
    assert all('Disallow: /api/' in g and 'Disallow: /scripts/' in g for g in groups if g.startswith('User-agent:'))
print('SEO generator regression: PASS')
