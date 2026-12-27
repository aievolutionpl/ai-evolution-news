"""Check the checked-in public snapshots against versioned inputs, without writes to the repo."""
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from xml.etree import ElementTree as ET
from html.parser import HTMLParser
from urllib.parse import urlsplit
from growth_content import build_growth
from generate_seo import article_path, BASE

ROOT=Path(__file__).resolve().parents[1]
class PageLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonical=[]
        self.links=[]
    def handle_starttag(self,tag,attrs):
        attrs=dict(attrs)
        if tag=='link' and attrs.get('rel')=='canonical':
            self.canonical.append(attrs['href'])
        if tag in ('a','link') and attrs.get('href','').startswith('/'):
            self.links.append(attrs['href'])

def check():
    news=json.loads((ROOT/'seed-news.json').read_text())['news']
    with TemporaryDirectory() as tmp:
        dest=Path(tmp)
        (dest/'aibenchmarks').mkdir()
        for name in ('index.html','models.json','extra-v3.json'):
            (dest/'aibenchmarks'/name).write_bytes((ROOT/'aibenchmarks'/name).read_bytes())
        entries=build_growth(dest,news,article_path,BASE)
        sitemap=ET.parse(ROOT/'sitemap.xml')
        urls=[el.text for el in sitemap.findall('{*}url/{*}loc')]
        assert len(urls)==len(set(urls)), 'Duplicate sitemap URLs'
        for url,day in entries:
            path=urlsplit(url).path.lstrip('/')+'index.html'
            generated=dest/path
            assert generated.read_bytes()==(ROOT/path).read_bytes(), f'Stale {path}; run python3 scripts/generate_seo.py'
            assert url in urls, f'Missing sitemap URL {url}'
            page=PageLinks()
            page.feed(generated.read_text())
            assert page.canonical==[url], f'Invalid canonical in {path}'
            for href in page.links:
                target=ROOT/urlsplit(href).path.lstrip('/')
                if target.is_dir(): target=target/'index.html'
                assert target.is_file(), f'Broken internal link {href} in {path}'
        for name in ('weekly.xml','growth.css'):
            assert (dest/name).read_bytes()==(ROOT/name).read_bytes(), f'Stale {name}; run python3 scripts/generate_seo.py'
        assert all(el.text in urls for el in ET.parse(ROOT/'weekly.xml').findall('.//guid'))
        print(f'Growth snapshots: {len(entries)} canonical URLs, generated files and internal links verified')

if __name__=='__main__':
    check()
