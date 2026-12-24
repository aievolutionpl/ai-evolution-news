(async()=>{
 const el=id=>document.getElementById(id+'3'),all=q=>[...document.querySelectorAll(q)],fmt=(n,k=2)=>n==null?'—':n.toLocaleString('pl-PL',{maximumFractionDigits:k}),usd=n=>n==null?'—':'$'+fmt(n,n>=1?2:5),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 try{
 const [data,extra]=await Promise.all(['models.json','extra-v3.json'].map(async url=>{const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw Error(url);return r.json()}));
 const groups={text:{text:'Intelligence Index'},video:{'text-to-video':'Tekst → wideo','image-to-video':'Obraz → wideo'},image:{'text-to-image':'Arena · generowanie',images:'AA · generowanie','image-edit':'Arena · edycja'},coding:{coding:'Coding Agent Index v2.1'}};
 const aa='https://artificialanalysis.ai/',letters='ABCD',tests=['FrontierCode 2.0','Terminal-Bench 4.1','SWE-Atlas QnA'];
 let kind,key,rows,picks,size=4,unit,timed,metric;
 const name=m=>esc(m.name),logo=m=>`<img src="${esc(m.logo)}" alt="">`,full=m=>name(m)+(m.variant?' · '+esc(m.variant):'');
 const press=(b,on)=>b.setAttribute('aria-pressed',String(on));
 function open(k){
 key=k;kind=Object.keys(groups).find(g=>Object.hasOwn(groups[g],k))||'text';if(!Object.hasOwn(groups[kind],key))key='text';
 const text=kind==='text',code=kind==='coding',image=key==='images',board=data.media[key];timed=text||code;unit=timed?'zadanie':kind==='image'?'obraz':'klip';metric=text?'AA':code?'Indeks':image?'Elo':'Arena';
 rows=(text?data.models.map(m=>({...m,price:m.cost,score:m.aa})):board?.top||extra[key]).slice().sort((a,b)=>b.score-a.score);
 picks=[0,1,2,3];document.getElementById('bench').dataset.kind=kind;el('tools').hidden=!text;
 all('[data-format]').forEach(b=>press(b,b.dataset.format===kind));
 el('types').innerHTML=Object.entries(groups[kind]).map(([v,label])=>`<button data-mode="${v}" aria-pressed="${key===v}">${label}</button>`).join('');
 if(Object.keys(groups[kind]).length===1)el('types').textContent=groups[kind][key];
 el('src').href=text?aa+'leaderboards/models':code?aa+'agents/coding-agents':image?aa+'image/leaderboard/text-to-image':'https://arena.ai/leaderboard/'+kind+'/'+key;
 el('src').textContent=(board?'Arena':'Artificial Analysis')+' · '+(board?.day||(text?data.updated:extra.day)).split('-').reverse().join('.')+' ↗';
 el('title').textContent=text?'Modele językowe':code?'Agenci i modele':({images:'Obraz z opisu','text-to-image':'Obraz z opisu','image-edit':'Edycja obrazu','text-to-video':'Film z opisu','image-to-video':'Animacja zdjęcia'})[key];
 el('units').textContent=timed?'Liczba zadań':kind==='image'?'Liczba obrazów':'Liczba klipów';el('qty').value=kind==='image'?100:10;el('cash').value=timed?100:kind==='image'?5:20;
 el('guide').textContent='Wyżej: lepszy wynik. W lewo: niższy koszt za '+unit+'. Skala cen logarytmiczna. Kliknij punkt, by dodać model.';
 el('order').innerHTML='<option value="score">Najwyższy wynik</option><option value="price">Najniższa cena</option>'+(timed?'<option value="time">Najkrótszy czas</option>':'');el('find').value='';
 el('method').textContent=(text?'Intelligence Index: koszt i czas zadania testowego AA, nie rachunek za własne tokeny. Stawki API i scenariusze użycia znajdziesz poniżej.':code?'Wybrane dostępne konfiguracje Best Effort z ceną. Indeks to średnia trzech testów o równych wagach, przeliczona na 100 punktów. Koszt API i czas są średnimi na zadanie.':image?'AA-Image-T2I v2.1: preferencje ludzi, przedział ufności 95% i liczba próbek. Cena za 1000 obrazów w API producenta (1024 × 1024, domyślne ustawienia) przeliczona na sztuki. Nie porównuj Elo z punktami Arena.':`Arena: ${fmt(board.votes)} głosów w całym teście, ${board.total} modeli. Pokazujemy czołówkę. P50 to mediana kosztu generacji, nie gwarantowana stawka API.`)+' Paski pokazują wynik względem lidera, nie procent jakości. Różnice względem A. Opłacalność: wyróżniamy najniższą cenę w pierwszej trójce, jeśli ceny się różnią. Brak ceny wyklucza model z wyceny. Kliknij wiersz, by zmienić ostatni wybór.';
 const url=new URL(location.href);url.searchParams.set('tryb',key);history.replaceState(null,'',url);draw();
 }
 function draw(){
 const sel=picks.slice(0,size).map(i=>rows[i]),a=sel[0],priced=rows.filter(m=>m.price!=null),min=(r,k)=>r.slice().sort((x,y)=>x[k]-y[k])[0];
 const cheap=min(priced,'price'),best=min(rows.slice(0,3).filter(m=>m.price!=null),'price'),fast=timed?min(rows,'time'):null;
 all('#size3 button').forEach(b=>press(b,+b.textContent===size));
 const sign=n=>n>0?'+':'';
 el('cards').style.setProperty('--n',size);
 el('cards').innerHTML=sel.map((m,i)=>{
 const delta=m.score-a.score,pc=a.price>0&&m.price!=null?(m.price/a.price-1)*100:null;
 const tags=[m===rows[0]?'Najwyższy wynik':'',m===cheap?'Najtańszy':'',m===fast?'Najszybszy':'',m===best&&rows.slice(0,3).some(r=>r.price>m.price)?'Najtańszy w top 3':''].filter(Boolean);
 return `<article class="vcard"><div class="vname">${logo(m)}<strong>${name(m)}</strong><b>${letters[i]}</b></div><small>${esc(m.variant||groups[kind][key])}</small><label class="vswitch">Zmień <span aria-hidden="true">⌄</span><select aria-label="Wybór ${letters[i]}" data-slot="${i}">${rows.map((r,j)=>`<option value="${j}" ${r===m?'selected':''}>${full(r)}</option>`).join('')}</select></label><div class="vscore">${fmt(m.score,1)} <small>${metric}</small></div><div class="vmeter"><i style="width:${100*m.score/rows[0].score}%"></i></div><div class="vdelta">${i?sign(delta)+fmt(delta,1)+' pkt względem A':'Punkt odniesienia'}</div><div class="vcost"><strong>${usd(m.price)}</strong> / ${unit}</div><div class="vdelta">${!i?'Cena bazowa':pc==null?'Brak porównania':sign(pc)+fmt(pc,1)+'% względem A'}</div>${timed?`<p>${fmt(m.time,1)} min / zadanie</p>`:''}${m.tests?m.tests.map((v,j)=>`<div class="vtest">${tests[j]} <b>${fmt(v,1)}%</b></div>`).join(''):''}${m.samples?`<p>Przedział 95%: ${m.low}–${m.high}<br>${fmt(m.samples)} próbek</p>`:''}<div class="vtag">${tags.join(' · ')||'Miejsce '+(rows.indexOf(m)+1)}</div></article>`}).join('');
 el('cards').querySelectorAll('select').forEach(b=>b.onchange=()=>{const i=+b.dataset.slot,j=+b.value,other=picks.indexOf(j);if(other>=0)picks[other]=picks[i];picks[i]=j;draw();el('cards').querySelectorAll('select')[i].focus({preventScroll:true})});
 graph(priced.filter(m=>m.price>0),sel);quote();list();
 }
 function graph(items,sel){
 const prices=items.map(m=>Math.log10(m.price)),scores=items.map(m=>m.score),lo=Math.min(...prices),hi=Math.max(...prices),low=Math.floor(Math.min(...scores)),high=Math.ceil(Math.max(...scores));
 const x=m=>100*(Math.log10(m.price)-lo)/(hi-lo||1),y=m=>100*(high-m.score)/(high-low||1);
 el('graph').innerHTML=[0,1,2].map(n=>`<span class="vy" style="top:${n*50}%">${fmt(high-(high-low)*n/2,1)}</span><span class="vx" style="left:${n*50}%">${usd(10**(lo+(hi-lo)*n/2))}</span>`).join('')+items.map(m=>{const i=sel.indexOf(m);return `<button class="vdot" data-id="${rows.indexOf(m)}" data-num="${i}" style="left:${x(m)}%;top:${y(m)}%" aria-label="${full(m)}"><span>${letters[i]||''}</span></button>`}).join('');
 function info(m){el('point').innerHTML=`${logo(m)} <strong>${name(m)}</strong> ${fmt(m.score,1)} pkt · ${usd(m.price)}`}
 info(items[0]);all('.vdot').forEach(b=>{b.onfocus=b.onmouseenter=()=>info(rows[b.dataset.id]);b.onclick=()=>{const id=+b.dataset.id;if(!sel.includes(rows[id])){const pos=picks.indexOf(id);if(pos>=0)picks[pos]=picks[size-1];picks[size-1]=id;draw()}info(rows[id])}});
 }
 function quote(){const qty=el('qty').valueAsNumber,cash=el('cash').valueAsNumber,box=el('answer');all('#quick3 button').forEach(b=>press(b,+b.textContent===qty));
 if(!Number.isSafeInteger(qty)||qty<1||qty>1e6||!Number.isFinite(cash)||cash<0){box.textContent='Podaj od 1 do 1 000 000 sztuk i nieujemny budżet.';return}
 const cost=m=>m.price*qty,ok=rows.filter(m=>m.price!=null&&cost(m)<=cash+1e-9).sort((a,b)=>b.score-a.score||a.price-b.price),m=ok[0];
 box.innerHTML=(m?`<div>${logo(m)} <strong>${name(m)}</strong></div>Najwyższy wynik w budżecie: ${fmt(m.score,1)} pkt. Koszt: ${usd(cost(m))}.`:'Żaden wyceniony wariant nie mieści się w budżecie.')+picks.slice(0,size).map((id,i)=>`<div class="vtotal" data-at="${i}"><b>${letters[i]}</b> ${name(rows[id])}<strong>${rows[id].price==null?'—':usd(cost(rows[id]))}</strong></div>`).join('')}
 function list(){const k=el('order').value,q=el('find').value.toLowerCase().trim();el('rows').innerHTML=rows.filter(m=>full(m).toLowerCase().includes(q)).sort((a,b)=>k==='score'?b.score-a.score:(a[k]??Infinity)-(b[k]??Infinity)).map(m=>{const id=rows.indexOf(m),i=picks.slice(0,size).indexOf(id);return `<button class="vrow" data-row="${id}" aria-pressed="${i>=0}"><b>${letters[i]||'+'}</b>${logo(m)}<span>${full(m)}</span><strong>${fmt(m.score,1)} ${metric}</strong><span>${usd(m.price)} / ${unit}</span>${timed?`<span>${fmt(m.time,1)} min</span>`:''}</button>`}).join('')||'Brak wyników. Zmień wyszukiwanie.'}
 el('rows').onclick=e=>{const b=e.target.closest('[data-row]');if(!b)return;const j=+b.dataset.row,i=picks.indexOf(j);if(i<0||i>=size){if(i>=0)picks[i]=picks[size-1];picks[size-1]=j;draw()}el('cards').querySelectorAll('select')[i>=0&&i<size?i:size-1].focus()};
 el('order').onchange=list;el('find').oninput=list;el('qty').oninput=el('cash').oninput=quote;
 all('#quick3 button').forEach(b=>b.onclick=()=>{el('qty').value=b.textContent;quote()});all('#size3 button').forEach(b=>b.onclick=()=>{size=+b.textContent;draw()});
 all('[data-format]').forEach(b=>b.onclick=()=>open(Object.keys(groups[b.dataset.format])[0]));el('types').onclick=e=>{if(e.target.dataset.mode)open(e.target.dataset.mode)};
 open(new URL(location.href).searchParams.get('tryb')||'text');el('loader').hidden=true;el('ready').hidden=false;
 }catch(e){console.error(e);el('loader').textContent='Nie udało się pobrać rankingu. Odśwież stronę.'}
})();