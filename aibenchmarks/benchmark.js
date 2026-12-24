(async()=>{
 const el=id=>document.getElementById(id+'3'),all=q=>[...document.querySelectorAll(q)],fmt=(n,k=2)=>n==null?'—':n.toLocaleString('pl-PL',{maximumFractionDigits:k}),usd=n=>n==null?'—':'$'+n.toLocaleString('pl-PL',{minimumFractionDigits:2,maximumFractionDigits:n>=1?2:5}),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 try{
 const [data,extra]=await Promise.all(['models.json','extra-v3.json'].map(async url=>{const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw Error(url);return r.json()}));
 const groups={text:{text:'Rozumowanie i analiza'},video:{'text-to-video':'Film z opisu','image-to-video':'Film ze zdjęcia'},image:{'text-to-image':'Z opisu · Arena',images:'Z opisu · AA','image-edit':'Edycja · Arena'},coding:{coding:'Praca z kodem'}};
 const aa='https://artificialanalysis.ai/',letters='ABCD',tests=['Zmiany w kodzie','Terminal','Rozumienie kodu'];
 let showAll=false;let kind,key,rows,picks,size=4,unit,timed,metric;
 const name=m=>esc(m.name),logo=m=>`<img src="${esc(m.logo)}" alt="">`,full=m=>name(m)+(m.variant?' · '+esc(m.variant):'');
 const press=(b,on)=>b.setAttribute('aria-pressed',String(on));
 const work={
  'text-to-video':['Film z opisu','Text to Video','Klip do reklamy','Opisz scenę, ruch kamery i zakończenie. Sprawdź, czy model zachował kolejność zdarzeń.'],
  'image-to-video':['Animacja zdjęcia','Image to Video','Ożywienie zdjęcia produktu','Dodaj delikatny ruch kamery. Sprawdź, czy kształt produktu i logo nie zmieniają się w trakcie filmu.'],
  'text-to-image':['Obraz z opisu','Text to Image','Grafika do posta','Poproś o miejsce na nagłówek i sprawdź, czy po przycięciu do pionu nadal widać cały produkt.'],
  images:['Obraz z opisu','AA-Image-T2I v2.1','Ilustracja na okładkę','Sprawdź, czy główny motyw jest czytelny również na małej miniaturze.'],
  'image-edit':['Edycja zdjęcia','Image Edit','Zmiana tła na zdjęciu','Zleć zmianę samego tła. Porównaj z oryginałem krawędzie produktu, kolor i drobne napisy.']
 };
 function guide(){
  const job=el('job'),terms=[],opts=[];
  const add=(label,measure,reason,tip)=>opts.push({label,measure,reason,tip});
  const score=m=>m.score, cheap=m=>Number.isFinite(m.price)?-m.price:null;
  let intro;
  if(key==='coding'){
   intro='Agent to program, który korzysta z modelu AI i wykonuje zadania w projekcie. Coding Agent Index v2.1 to średnia z trzech testów. Każdy liczy się tak samo.';
   ['FrontierCode-AA 2.0','Terminal-Bench 4.1','SWE-Atlas-QnA-AA'].forEach((test,i)=>{
    const tip=['Czy agent potrafi poprawić błąd lub dodać funkcję tak, by autor projektu mógł przyjąć zmianę?','Czy agent potrafi wykonać zadanie za pomocą poleceń, np. uruchomić testy i znaleźć przyczynę błędu?','Czy agent rozumie zależności między plikami i potrafi wyjaśnić, jak działa istniejący program?'][i];
    terms.push([tests[i]+' · '+test,tip]);
    add(['Naprawić błąd lub dodać funkcję','Wykonać polecenia w terminalu','Zrozumieć cudzy kod'][i],m=>m.tests?.[i],m=>`Najwyższy wynik w teście ${test}: ${fmt(m.tests[i],1)}%.`,['Przed przyjęciem zmian uruchom testy projektu.','To dobry punkt wyjścia, gdy trzeba np. uruchomić projekt na serwerze.','Poproś o wskazanie plików i funkcji, które odpowiadają np. za logowanie.'][i]);
   });
   terms.push(['Wynik agenta','Dotyczy konkretnego narzędzia razem z podanym modelem. Wynik samego modelu w zakładce Tekst mierzy coś innego.']);
  }else if(key==='text'){
   intro='Intelligence Index firmy Artificial Analysis (AA) łączy wyniki różnych zadań, m.in. logicznego myślenia, matematyki i programowania. To punkty, nie procent poprawnych odpowiedzi.';
   add('Porównać oferty lub raporty',score,m=>`Najwyższy wynik ogólny: ${fmt(m.score)} pkt.`, 'To nie jest osobny test czytania raportów. Poproś o tabelę różnic i numer strony przy każdej kwocie.');
   add('Streszczać wiele dokumentów',cheap,m=>`Najniższy koszt zadania testowego: ${usd(m.price)}.`, 'Koszt własnych streszczeń sprawdzisz w kalkulatorze poniżej. Zależy od długości dokumentów i odpowiedzi.');
   add('Szybciej przetwarzać zadania',m=>Number.isFinite(m.time)?-m.time:null,m=>`Najkrótszy czas w teście: ${fmt(m.time,1)} min na zadanie.`, 'To czas wykonania całego zadania testowego, a nie oczekiwania na pierwsze słowo w czacie.');
   terms.push(['Tokeny i kontekst','Token to fragment tekstu, np. część słowa. Kontekst określa, ile takich fragmentów model może uwzględnić naraz. 1M oznacza milion.'],['Wejście i wyjście','Wejście to wysłana treść, wyjście to odpowiedź. Ceny API dotyczą użycia modelu przez aplikację, a nie abonamentu za czat.'],['Text Arena','Ludzie wybierają lepszą z dwóch odpowiedzi. To inna skala niż punkty AA.']);
  }else{
   const [type,original,label,tip]=work[key];
   intro=`${type} (${original}). Ludzie porównują dwie wersje przygotowane na to samo polecenie. Wyższy wynik oznacza, że częściej podobał im się efekt. Nie oceniali osobno Twojego zastosowania.`;
   add(label,score,m=>`Najwyższy wynik w głosowaniu: ${fmt(m.score)} ${metric==='Elo'?'Elo':'pkt Arena'}.`,tip);
   add(kind==='image'?'Przygotować serię grafik':'Wypróbować wiele ujęć',cheap,m=>`Najniższa podana cena za ${unit}: ${usd(m.price)}.`, 'Najpierw sprawdź jeden przykład. Jeśli potrzebujesz kilku prób na każdy gotowy materiał, uwzględnij je w budżecie.');
   terms.push(key==='images'?['Elo · Artificial Analysis (AA)','Punkty z porównań obrazów, a nie procent głosów. Nie porównuj ich z punktami serwisu Arena.']:['Arena','Punkty pokazują preferencje głosujących w tej kategorii. Liczba głosów dotyczy całego testu, nie jednego modelu.']);
   terms.push(key==='images'?['Przedział 95% i próbki','Próbki to obserwacje użyte do oceny. Przedział pokazuje niepewność wyniku. Jeśli zakresy się pokrywają, mała różnica punktów może być przypadkowa.']:['P50','Środkowa cena spośród pomiarów dla danego modelu. Rzeczywisty koszt może się różnić.']);
  }
  terms.push(['Karta A i ceny','A to punkt odniesienia. Na innej karcie −20% przy cenie oznacza, że zapłacisz o jedną piątą mniej niż za A. USD to dolary amerykańskie. Mediana to środkowa cena po uporządkowaniu cen od najniższej do najwyższej.']);
  el('intro').textContent=intro;
  el('terms').innerHTML=terms.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('');
  el('help').querySelector('details').open=false;
  job.replaceChildren(...opts.map((o,i)=>new Option(o.label,String(i))));
  job.onchange=()=>{
   const {measure,reason,tip}=opts[job.selectedIndex];
   const valid=rows.filter(m=>Number.isFinite(measure(m)));
   const best=Math.max(...valid.map(measure)),top=valid.filter(m=>measure(m)===best);
   el('advice').innerHTML=top.length?`<strong>${top.map(full).join(' • ')}</strong> ${esc(reason(top[0]))} ${esc(tip)}`:'Brak pomiarów dla tego zadania.';
  };
  job.onchange();
 }
 function bests(){
 const host=document.getElementById('bestsList');if(!host)return;
 const title=document.getElementById('bestsTitle'),hint=document.getElementById('bestsHint');
 const labels={text:'Tekst',coding:'Kod',video:'Wideo',image:'Obrazy'};
 if(title)title.textContent='Najlepszy model';
 if(hint)hint.textContent=(labels[kind]||'')+' · '+rows.length+' modeli';
 const top=rows[0];
 if(!top){host.innerHTML='<p class="best-why">Brak danych dla tej kategorii.</p>';return}
 const scoreLabel=kind==='text'?'AA':kind==='coding'?'Indeks':key==='images'?'Elo':'Arena';
 const costBit=top.price!=null?` ${kind==='image'?'Jeden obraz':'Jedno zadanie testowe'} kosztuje ${usd(top.price)}.`:'';
 const reason=kind==='text'
  ?`Najwyższy wynik w Artificial Analysis Intelligence Index wśród ${rows.length} modeli.${costBit}`
  :kind==='coding'
  ?`Najwyższy wynik Coding Agent Index v2.1 — średnia z trzech testów — wśród ${rows.length} konfiguracji.${costBit}`
  :key==='images'
  ?`Najwyższy wynik Elo w AA-Image-T2I v2.1 — ocena preferencji ludzi.${costBit}`
  :`Najwyższy wynik w rankingu Arena wśród ${rows.length} modeli.${costBit}`;
 const extra=[];
 if(top.price!=null)extra.push(`<span class="best-chip">Koszt / ${unit} <b>${usd(top.price)}</b></span>`);
 if(timed&&top.time!=null)extra.push(`<span class="best-chip">Czas / zadanie <b>${fmt(top.time,1)} min</b></span>`);
 if(top.provider)extra.push(`<span class="best-chip">Dostawca <b>${esc(top.provider)}</b></span>`);
 const next=rows.slice(1,3).map((m,i)=>`<li><span class="rank">${i+2}.</span>${logo(m)}<span class="nm">${full(m)}</span><span class="sc">${fmt(m.score,1)} ${metric}</span><span class="pr">${usd(m.price)} / ${unit}</span></li>`).join('');
 host.innerHTML=`<article class="best-card"><div class="best-top"><div class="best-id">${logo(top)}<div><strong class="best-name">${name(top)}</strong><span class="best-sub">${[top.variant,top.provider].filter(Boolean).map(esc).join(' · ')||esc(groups[kind][key])}</span></div></div><div class="best-score"><b>${fmt(top.score,1)}</b><span>${esc(scoreLabel)}</span></div></div><p class="best-why">${esc(reason)}</p>${extra.length?`<div class="best-extra">${extra.join('')}</div>`:''}</article>`+(next?`<ol class="best-next" aria-label="Kolejne miejsca">${next}</ol>`:'');
}
function open(k){
 key=k;kind=Object.keys(groups).find(g=>Object.hasOwn(groups[g],k))||'text';if(!Object.hasOwn(groups[kind],key))key='text';
 const text=kind==='text',code=kind==='coding',image=key==='images',board=data.media[key];timed=text||code;unit=timed?'zadanie':kind==='image'?'obraz':'klip';metric=text?'AA':code?'Indeks':image?'Elo':'Arena';
 rows=(text?data.models.map(m=>({...m,price:m.cost,score:m.aa})):board?.top||extra[key]).slice().sort((a,b)=>b.score-a.score);
 guide(); picks=[0,1,2,3];document.getElementById('bench').dataset.kind=kind;el('tools').hidden=!text;bests();
 all('[data-format]').forEach(b=>press(b,b.dataset.format===kind));
 el('types').innerHTML=Object.entries(groups[kind]).map(([v,label])=>`<button data-mode="${v}" aria-pressed="${key===v}">${label}</button>`).join('');
 if(Object.keys(groups[kind]).length===1)el('types').textContent=groups[kind][key];
 el('src').href=text?aa+'leaderboards/models':code?aa+'agents/coding-agents':image?aa+'image/leaderboard/text-to-image':'https://arena.ai/leaderboard/'+kind+'/'+key;
 el('src').textContent=(board?'Arena':'Artificial Analysis')+' · '+(board?.day||(text?data.updated:extra.day)).split('-').reverse().join('.')+' ↗';
 el('title').textContent=text?'Modele językowe':code?'Agenci i modele':({images:'Obraz z opisu','text-to-image':'Obraz z opisu','image-edit':'Edycja obrazu','text-to-video':'Film z opisu','image-to-video':'Animacja zdjęcia'})[key];
 el('units').textContent=timed?'Liczba zadań':kind==='image'?'Liczba obrazów':'Liczba klipów';el('qty').value=kind==='image'?100:10;el('cash').value=timed?100:kind==='image'?5:20;
 const pricedRows=rows.filter(m=>m.price!=null),costs=pricedRows.map(m=>m.price).sort((a,b)=>a-b),half=Math.floor(costs.length/2);
 const median=costs.length%2?costs[half]:(costs[half-1]+costs[half])/2;
 const fact=(icon,label,value)=>`<div><svg class="bi" aria-hidden="true" viewBox="0 0 24 24"><path d="${icon}"/></svg><span>${label}</span><b>${value}</b></div>`;
 el('facts').innerHTML=fact('M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4','W zestawieniu',rows.length+(board?' z '+board.total:''))+fact('M4 19V9m8 10V4m8 15v-6','Najlepszy wynik',fmt(rows[0].score,1)+' '+metric)+fact('M20 7H6a3 3 0 0 1 0-6h11v6M3 4v14q0 2 2 2h15V7m0 5h-6v4h6','Mediana ceny / '+unit,costs.length?usd(median):'—')+fact('M5 12h14M9 8l-4 4 4 4m6-8 4 4-4 4',board?'Głosy w teście':'Zakres cen',board?fmt(board.votes):costs.length?usd(costs[0])+' – '+usd(costs.at(-1)):'—');
 showAll=false;
 el('order').innerHTML='<option value="score">Najwyższy wynik</option><option value="price">Najniższa cena</option>'+(timed?'<option value="time">Najkrótszy czas</option>':'');el('find').value='';
 el('method').textContent=(text?'Intelligence Index: koszt i czas zadania testowego AA, nie rachunek za własne tokeny. Stawki API i scenariusze użycia znajdziesz poniżej.':code?'Wybrane dostępne konfiguracje Best Effort z ceną. Indeks to średnia trzech testów o równych wagach, przeliczona na 100 punktów. Koszt API i czas są średnimi na zadanie.':image?'AA-Image-T2I v2.1: preferencje ludzi, przedział ufności 95% i liczba próbek. Cena za 1000 obrazów w API producenta (1024 × 1024, domyślne ustawienia) przeliczona na sztuki. Nie porównuj Elo z punktami Arena.':`Arena: ${fmt(board.votes)} głosów w całym teście, ${board.total} modeli. Pokazujemy czołówkę. P50 to mediana kosztu generacji, nie gwarantowana stawka API.`)+' Paski wyniku odnoszą się do lidera zestawienia, a paski cen do najwyższej ceny w zestawieniu. Mediana dotyczy tylko wycenionych pozycji na tej stronie. Różnice względem A. Opłacalność: wyróżniamy najniższą cenę w pierwszej trójce, jeśli ceny się różnią. Brak ceny wyklucza model z wyceny. Kliknij wiersz, by zmienić ostatni wybór.';
 const url=new URL(location.href);url.searchParams.set('tryb',key);history.replaceState(null,'',url);draw();
 }
 function draw(){
 const sel=picks.slice(0,size).map(i=>rows[i]),a=sel[0],priced=rows.filter(m=>m.price!=null),min=(r,k)=>r.slice().sort((x,y)=>x[k]-y[k])[0];
 const cheap=min(priced,'price'),best=min(rows.slice(0,3).filter(m=>m.price!=null),'price'),fast=timed?min(rows,'time'):null;
 all('#size3 button').forEach(b=>press(b,+b.textContent===size));
 const sign=n=>n>0?'+':'';
 const lead=sel.reduce((p,m)=>p.score>=m.score?p:m),deal=min(sel.filter(m=>m.price!=null),'price');
 const saving=deal&&lead.price>0?(1-deal.price/lead.price)*100:0;
 const ref=m=>`<b>${letters[sel.indexOf(m)]} · ${name(m)}</b>`;
 el('insight').innerHTML=saving>=.05?`${ref(deal)} kosztuje o <strong>${fmt(saving,1)}% mniej</strong> niż ${ref(lead)}. ${lead.score===deal.score?'Oba mają ten sam wynik.':'Różnica wyniku: '+fmt(lead.score-deal.score,2)+' pkt.'}`:`${ref(lead)} ma najwyższy wynik w tym porównaniu: <strong>${fmt(lead.score,1)} pkt</strong>. ${deal&&lead.price===deal.price?(sel.every(m=>m.price===lead.price)?'Wszystkie wybrane warianty kosztują tyle samo.':'Wśród wybranych modeli nie ma tańszego z podaną ceną.'):''}`;
 el('cards').style.setProperty('--n',size);
 el('cards').innerHTML=sel.map((m,i)=>{
 const delta=m.score-a.score,pc=a.price>0&&m.price!=null?(m.price/a.price-1)*100:null;
 const tags=[m.score===rows[0].score?'Najwyższy wynik':'',m.price!=null&&m.price===cheap?.price?'Najtańszy':'',timed&&m.time===fast?.time?'Najszybszy':'',m!==cheap&&rows.slice(0,3).includes(m)&&m.price===best?.price&&rows.slice(0,3).some(r=>r.price>m.price)?'Najtańszy w pierwszej trójce':''].filter(Boolean);
 return `<article class="vcard"><div class="vname">${logo(m)}<strong>${name(m)}</strong><b>${letters[i]}</b></div><small>${esc(m.variant||m.provider||groups[kind][key])}</small><label class="vswitch">Zmień <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" stroke="currentColor" fill="none" stroke-width="1.6"/></svg><select aria-label="Wybór ${letters[i]}" data-slot="${i}">${rows.map((r,j)=>`<option value="${j}" ${r===m?'selected':''}>${full(r)}</option>`).join('')}</select></label><div class="vscore">${fmt(m.score,1)} <small>${metric}</small></div><div class="vmeter"><i style="width:${100*m.score/rows[0].score}%"></i></div><div class="vdelta">${i?sign(delta)+fmt(delta,1)+' pkt względem A':'Punkt odniesienia'}</div><div class="vcost"><strong>${usd(m.price)}</strong> / ${unit}</div><div class="vdelta">${!i?(a.price==null?'Brak ceny':'Cena bazowa'):pc==null?'Brak porównania':sign(pc)+fmt(pc,1)+'% względem A'}</div>${timed?`<p>${fmt(m.time,1)} min / zadanie</p>`:''}${m.context?`<div class="spec"><span>Kontekst</span><b>${esc(m.context)}</b></div><div class="spec"><span>Wejście / 1 mln</span><b>${usd(m.input)}</b></div><div class="spec"><span>Wyjście / 1 mln</span><b>${usd(m.output)}</b></div>`:''}${!timed?`<div class="spec"><span>Za 100 szt.</span><b>${m.price==null?'—':usd(m.price*100)}</b></div>`:''}${m.tests?m.tests.map((v,j)=>`<div class="vtest" style="--test:${v}%">${tests[j]} <b>${fmt(v,1)}%</b></div>`).join(''):''}${m.samples?`<p>Przedział 95%: ${m.low}–${m.high}<br>${fmt(m.samples)} próbek</p>`:''}<div class="vtag">${tags.join(' · ')||'Miejsce '+(m.rank||rows.findIndex(r=>r.score===m.score)+1)}</div></article>`}).join('');
 el('cards').querySelectorAll('select').forEach(b=>b.onchange=()=>{const i=+b.dataset.slot,j=+b.value,other=picks.indexOf(j);if(other>=0)picks[other]=picks[i];picks[i]=j;draw();el('cards').querySelectorAll('select')[i].focus({preventScroll:true})});
 graph(rows,sel);quote();list();
 }
 function graph(items,sel){
 const chart=el('graph'),maxPrice=Math.max(...items.map(m=>m.price||0))||1;
 const shown=showAll?items:sel,cols=['blue','mint','lilac','orange'];
 all('[data-range]').forEach(b=>{press(b,(b.dataset.range==='all')===showAll);b.onclick=()=>{showAll=b.dataset.range==='all';graph(items,sel)}});
 el('guide').textContent='Wynik: więcej znaczy lepiej. Koszt za '+unit+': mniej znaczy taniej. Każda skala zaczyna się od zera i kończy na maksimum całego zestawienia.';
 const bar=(v,max,label,num)=>`<span class="measure"><span>${label} <b>${num}</b></span><i><em style="width:${v==null?0:v/max*100}%"></em></i></span>`;
 chart.innerHTML=shown.map(m=>{const i=sel.indexOf(m),id=items.indexOf(m);return `<button type="button" class="pairbar" data-id="${id}" style="--ink:var(--${cols[i]||'muted'})" aria-pressed="${i>=0}"><span class="chartname">${logo(m)}<span><strong>${name(m)}</strong><small>${esc(m.variant||m.provider||'')}</small></span><b>${letters[i]||'+'}</b></span>${bar(m.score,items[0].score,metric,fmt(m.score,1))}${bar(m.price,maxPrice,'USD',usd(m.price))}</button>`}).join('');
 el('point').textContent=showAll?'Wybierz +, aby podmienić ostatnią kartę.':'Wybierz model, aby zobaczyć jego koszt dla podanej liczby zadań lub generacji.';
 chart.onclick=e=>{const b=e.target.closest('[data-id]');if(!b)return;const id=+b.dataset.id,m=items[id],j=picks.indexOf(id);if(j<0||j>=size){if(j>=0)picks[j]=picks[size-1];picks[size-1]=id;draw();chart.querySelector(`[data-id="${id}"]`).focus({preventScroll:true})}
 const qty=el('qty').valueAsNumber;el('point').innerHTML=`${logo(m)} <strong>${name(m)}</strong> ${fmt(m.score,1)} pkt · ${usd(m.price)} / ${unit}`+(m.price!=null&&Number.isSafeInteger(qty)&&qty>0&&qty<=1e6?` · ${fmt(qty)} × ${usd(m.price)} ≈ ${usd(qty*m.price)}`:'')};
 }
 function quote(){const qty=el('qty').valueAsNumber,cash=el('cash').valueAsNumber,box=el('answer');all('#quick3 button').forEach(b=>press(b,+b.textContent===qty));
 if(!Number.isSafeInteger(qty)||qty<1||qty>1e6||!Number.isFinite(cash)||cash<0){box.textContent='Podaj od 1 do 1 000 000 sztuk i nieujemny budżet.';return}
 const cost=m=>m.price*qty,ok=rows.filter(m=>m.price!=null&&cost(m)<=cash+1e-9).sort((a,b)=>b.score-a.score||a.price-b.price),m=ok[0];
 box.innerHTML=(m?`<div>${logo(m)} <strong>${full(m)}</strong></div>Najwyższy wynik w budżecie: ${fmt(m.score,1)} pkt. Koszt: ${usd(cost(m))}.`:'Żaden wyceniony wariant nie mieści się w budżecie.')+picks.slice(0,size).map((id,i)=>`<div class="vtotal" data-at="${i}"><b>${letters[i]}</b> ${name(rows[id])}<strong>${rows[id].price==null?'—':usd(cost(rows[id]))}</strong></div>`).join('')}
 function list(){const k=el('order').value,q=el('find').value.toLowerCase().trim();el('rows').innerHTML=rows.filter(m=>full(m).toLowerCase().includes(q)).sort((a,b)=>k==='score'?b.score-a.score:(a[k]??Infinity)-(b[k]??Infinity)).map(m=>{const id=rows.indexOf(m),i=picks.slice(0,size).indexOf(id);return `<button class="vrow" data-row="${id}" aria-pressed="${i>=0}"><b>${letters[i]||'+'}</b>${logo(m)}<span><small>${m.rank||rows.findIndex(r=>r.score===m.score)+1}.</small> ${full(m)}</span><strong>${fmt(m.score,1)} ${metric}</strong><span>${usd(m.price)} / ${unit}</span>${timed?`<span>${fmt(m.time,1)} min</span>`:''}</button>`}).join('')||'Brak wyników. Zmień wyszukiwanie.'}
 el('rows').onclick=e=>{const b=e.target.closest('[data-row]');if(!b)return;const j=+b.dataset.row,i=picks.indexOf(j);if(i<0||i>=size){if(i>=0)picks[i]=picks[size-1];picks[size-1]=j;draw()}el('cards').querySelectorAll('select')[i>=0&&i<size?i:size-1].focus()};
 el('order').onchange=list;el('find').oninput=list;el('cash').oninput=quote;el('qty').oninput=()=>{quote();el('point').textContent='Wybierz model, aby przeliczyć koszt.'};
 all('#quick3 button').forEach(b=>b.onclick=()=>{el('qty').value=b.textContent;el('qty').oninput()});all('#size3 button').forEach(b=>b.onclick=()=>{size=+b.textContent;draw()});
 all('[data-format]').forEach(b=>b.onclick=()=>open(Object.keys(groups[b.dataset.format])[0]));el('types').onclick=e=>{if(e.target.dataset.mode)open(e.target.dataset.mode)};
 open(new URL(location.href).searchParams.get('tryb')||'text');el('loader').hidden=true;el('ready').hidden=false;
 }catch(e){console.error(e);el('loader').textContent='Nie udało się pobrać rankingu. Odśwież stronę.'}
})();