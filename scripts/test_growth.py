from pathlib import Path
import json, tempfile
import xml.etree.ElementTree as ET
from growth_content import build_growth, prices, PAGES
root=Path(__file__).resolve().parents[1]
base='https://aievolutionnews.live'
with tempfile.TemporaryDirectory() as d:
    dest=Path(d);(dest/'aibenchmarks').mkdir();(dest/'aibenchmarks/index.html').touch()
    for name in ['models.json','extra-v3.json']:
        (dest/'aibenchmarks'/name).write_bytes((root/'aibenchmarks'/name).read_bytes())
    news=[{'id':1,'date':'2026-12-23','category':'ai','title':'Test & <tag>','excerpt':'Opis'}, {'id':'2','date':'2026-12-14','category':'tech','title':'Starsza depesza'}]
    entries=build_growth(dest,news,lambda n:f'/news/{n["id"]}/',base)
    for slug in PAGES:
        url=base+'/aibenchmarks/'+slug+'/'
        assert any(x==url for x,_ in entries)
        content=(dest/('aibenchmarks/'+slug+'/index.html')).read_text()
        assert f'rel="canonical" href="{url}"' in content and '<table>' in content and 'Dane:' in content
    assert (dest/'tydzien/2026-12-21/index.html').is_file()
    assert 'Test &amp; &lt;tag&gt;' in (dest/'tydzien/2026-12-21/index.html').read_text()
    feed=ET.parse(dest/'weekly.xml')
    assert len(feed.findall('.//item'))==1
    assert feed.findtext('.//item/guid')==base+'/tydzien/2026-12-14/'
    assert 'Otwarta edycja' in (dest/'tydzien/2026-12-21/index.html').read_text()
    # Once a newer week starts, the previous edition appears once under its stable GUID.
    updated=news+[{'id':3,'date':'2026-12-28','category':'ai','title':'Nowy tydzień'}]
    build_growth(dest,updated,lambda n:f'/news/{n["id"]}/',base)
    guids=[el.text for el in ET.parse(dest/'weekly.xml').findall('.//guid')]
    assert guids==[base+'/tydzien/2026-12-21/',base+'/tydzien/2026-12-14/']
    assert len(set(url for url,_ in entries))==len(entries)
    assert 'nie prowadzimy jeszcze wysyłki e-mail' in (dest/'tydzien/index.html').read_text()
assert [r['name'] for r in prices([{'name':'missing','input':0,'output':None},{'name':'b','input':2,'output':1},{'name':'a','input':0,'output':1}])]==['a','b']
print('Growth content regression: PASS')
