'use strict';
const $ = id => document.getElementById(id);
const state = {models: [], metric: 'aa'};
const number = (value, digits = 2) => Number(value).toLocaleString('pl-PL', {maximumFractionDigits: digits});
const money = value => value>0 && value<0.0001 ? '< $0,0001' : '$' + number(value, 4);
const date = value => /^\d{4}-\d{2}-\d{2}$/.test(value || '') ? value.split('-').reverse().join('.') : '—';
const validNumber = value => typeof value === 'number' && Number.isFinite(value) && value >= 0;
const safeURL = value => { try { const u = new URL(value); return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : null; } catch (_) { return null; } };
const element = (tag, className, text) => { const el = document.createElement(tag); if (className) el.className = className; if (text !== undefined) el.textContent = text; return el; };
const link = (url, text, className) => { const href = safeURL(url); const el = element(href ? 'a' : 'span', className, text); if (href) { el.href = href; el.target = '_blank'; el.rel = 'noopener noreferrer'; } return el; };
const displayName = model => [model.name, model.variant].filter(Boolean).join(' ');
const metrics = {arena:{description:'Oceny użytkowników w Text Arena.',note:'Tylko warianty obecne w pierwszej piętnastce Text Arena. Więcej punktów oznacza wyższą ocenę.',format:v=>number(v)},aa:{label:'Inteligencja AA',description:'Najwyższy wynik w Intelligence Index.',note:'Więcej oznacza wyższy wynik w Artificial Analysis Intelligence Index.',format:v=>number(v),desc:true},cost:{label:'Koszt zadania',description:'Najniższy koszt zadania w pomiarze AA.',note:'USD za zadanie Artificial Analysis. Niższy koszt jest korzystniejszy.',format:v=>money(v),desc:false},time:{label:'Czas zadania',description:'Najkrótszy czas zadania w pomiarze AA.',note:'Minuty na zadanie Artificial Analysis. Krótszy czas jest korzystniejszy.',format:v=>number(v)+' min',desc:false},input:{label:'Cena wejścia',description:'Najniższa cena tokenów wejściowych.',note:'Bazowa cena OpenRouter w USD za 1 mln tokenów wejściowych.',format:v=>money(v),desc:false}};
function sorted(models, key) { return [...models].sort((a,b) => { if(key === 'name') return displayName(a).localeCompare(displayName(b),'pl'); const av=a[key], bv=b[key]; if(!validNumber(av)) return validNumber(bv)?1:displayName(a).localeCompare(displayName(b),'pl'); if(!validNumber(bv)) return -1; const desc = key === 'aa' || key === 'arena'; return (desc ? bv-av : av-bv) || displayName(a).localeCompare(displayName(b),'pl'); }); }
const tasks=[
 ['Biuro','100 e-maili',100000,30000,0.6,'Odpowiedzi na maile i krótkie podsumowania. Przed wysyłką sprawdź nazwiska i terminy.'],
 ['Kod','20 przeglądów kodu',400000,60000,0,'Do złożonego przeglądu wybieramy najwyższy wynik ogólny. Poprawki sprawdź na testach swojego repozytorium.'],
 ['Dokumenty','10 raportów',500000,10000,1,'Przy długich raportach najwięcej kosztuje wejście. Poproś o numery stron przy każdym wniosku.'],
 ['Treści','50 artykułów',50000,150000,1.25,'Przy długich tekstach liczy się stawka za odpowiedź. Porównaj próbny akapit ze stylem swojej marki.'],
 ['Automatyzacje','10 000 zgłoszeń',5000000,500000,1,'Przy sortowaniu zgłoszeń najpierw sprawdź trafność na oznaczonej próbce. Nietypowe przypadki skieruj do człowieka.']
];
function chooseTask(idx){
 const [name,batch,ti,to,limit,tip]=tasks[idx];
 const items=state.models.map((m,i)=>({m,i,a:ti*m.input/1e6,b:to*m.output/1e6,total:(ti*m.input+to*m.output)/1e6})).sort((x,y)=>y.m.aa-x.m.aa||x.total-y.total);
 const low=[...items].sort((x,y)=>x.total-y.total)[0];
 const winner=items.find(x=>!limit||x.total<=limit)||low;
 const options=[...new Set([winner,items[0],items.find(x=>x!==winner&&x.total<winner.total)||items[1],low,...items])].slice(0,4);
 const max=Math.max(...options.map(x=>x.total));
 document.querySelectorAll('#usecases button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)));
 $('reason').textContent=!limit?'Najwyższy wynik AA':winner.total>limit?'Brak opcji do '+money(limit)+' · najtaniej':'Najwyższy wynik AA do '+money(limit);
 $('work-logo').src='./'+winner.m.logo;$('winner').textContent=winner.m.name;
 $('variant').textContent=[winner.m.variant,number(winner.m.aa)+' pkt AA',money(winner.total)].filter(Boolean).join(' · ');
 $('advice').textContent=tip;$('bill').textContent='Koszt: '+batch;
 $('usage').textContent=number(ti)+' tokenów wejścia i '+number(to)+' wyjścia łącznie';
 $('scale').textContent='Skala: 0 – '+money(max)+'. Wybierz wiersz, by przeliczyć koszt.';
 function load(x){$('model-select').value=String(x.i);$('input-tokens').value=ti;$('output-tokens').value=to;calculate();}
 $('load-plan').onclick=()=>load(winner);$('bills').replaceChildren();
 for(const x of options){
  const btn=element('button','bill');btn.type='button';btn.title=displayName(x.m)+' • wejście '+money(x.a)+' • wyjście '+money(x.b);
  const img=element('img','plot-icon');img.src='./'+x.m.logo;img.alt='';const track=element('span','split');
  for(const val of [x.a,x.b]){const seg=element('span');seg.style.width=(100*val/max)+'%';track.append(seg)}
  btn.append(img,element('span','bill-name',x.m.name),element('span','score',number(x.m.aa)+' AA'),track,element('strong','',money(x.total)));
  btn.onclick=()=>{load(x);$('model-select').focus({preventScroll:true});$('calculator').scrollIntoView({block:'center'})};$('bills').append(btn);
 }
}

function startLab(){
 const all=state.models, a=$('leftModel'),b=$('rightModel'),plot=$('plot');
 const fmt=(n,u='')=>validNumber(n)?number(n)+u:'—';
 const best=sorted(all,'aa')[0], next=all.find(m=>m.name.includes('Sonnet'))||sorted(all,'aa')[1];
 const key=m=>m.url.split('/').pop();
 for(const [i,m] of all.entries())for(const s of [a,b]){const o=new Option(all.some(q=>q!==m&&q.name===m.name)?displayName(m):m.name,String(i));o.title=displayName(m);s.add(o)}
 const query=new URLSearchParams(location.search);
 a.value=String(all.indexOf(all.find(m=>key(m)===query.get('a'))||best));
 b.value=String(all.indexOf(all.find(m=>key(m)===query.get('b'))||next));
 if(a.value===b.value)b.value=String((+a.value+1)%all.length);
 const get=()=>[all[+a.value],all[+b.value]];
 $('coverage').textContent=all.length+' modeli';
 for(const [field,title,unit] of [['aa','Najwyższy wynik AA',' pkt'],['time','Najkrótszy czas AA',' min'],['cost','Najniższy koszt AA',''],['arena','Text Arena · spośród '+all.filter(m=>validNumber(m.arena)).length,' pkt']]){
  const pool=sorted(all.filter(m=>validNumber(m[field])),field);if(!pool.length)continue;
  const m=pool[0],el=element('div','lead'),ico=element('img','plot-icon');ico.src=m.logo;ico.alt='';const wrap=element('div');wrap.append(element('span','',title),element('strong','',field==='cost'?money(m.cost):fmt(m[field],unit)),element('small','',m.name));el.append(ico,wrap);$('leaders').append(el);
 }
 function bill(){
  const [x,y]=get(),i=$('volIn').valueAsNumber,o=$('volOut').valueAsNumber,d=$('totals');d.replaceChildren();
  if(![i,o].every(z=>Number.isSafeInteger(z)&&z>=0)){d.textContent='Wpisz dwie nieujemne liczby całkowite.';return}
  const [p,r]=[x,y].map(m=>(i*m.input+o*m.output)/1e6);
  const info=p===r?'Taki sam koszt':(p<r?'A':'B')+' kosztuje o '+money(Math.abs(p-r))+' mniej';
  d.append(element('strong','ma','A · '+money(p)),element('strong','mb','B · '+money(r)),element('span','',info));
 }
 function draw(){
  const [x,y]=get(),w=plot.clientWidth;if(!w)return;const h=w<440?250:274;
  plot.replaceChildren();const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.setAttribute('role','img');svg.setAttribute('aria-label','Intelligence Index AA a koszt w dolarach. Liczby wszystkich modeli w rankingu poniżej.');plot.append(svg);
  function node(tag,attrs,txt,parent=svg){const el=document.createElementNS(svg.namespaceURI,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);if(txt!=null)el.textContent=txt;parent.append(el);return el}
  const hi=Math.ceil((Math.max(...all.map(m=>m.aa))+2)/5)*5,lo=Math.floor((Math.min(...all.map(m=>m.aa))-2)/5)*5;
  const lx=Math.min(-1.3,...all.map(m=>Math.log10(m.cost)-.12)),rx=Math.max(1.7,...all.map(m=>Math.log10(m.cost)+.12));
  const X=n=>32+(w-52)*(Math.log10(n)-lx)/(rx-lx),Y=n=>12+(h-46)*(hi-n)/(hi-lo);
  const line=(x1,y1,x2,y2)=>node('line',{x1,y1,x2,y2,stroke:'var(--line)','stroke-dasharray':'2 4'});
  for(let t=lo;t<=hi;t+=5){line(32,Y(t),w-20,Y(t));node('text',{x:0,y:Y(t)+5},number(t))}
  for(let k=Math.floor(lx);k<=Math.ceil(rx);k++)for(const v of (w<500?[1]:[1,3])){const n=v*10**k,c=X(n);if(c<32||c>w-20)continue;line(c,12,c,h-34);node('text',{x:c,y:h-8,'text-anchor':'middle'},money(n))}
  let path='',high=-Infinity;const front=[];
  for(const m of sorted(all,'cost'))if(m.aa>high){path+=path?` H${X(m.cost)} V${Y(m.aa)}`:`M${X(m.cost)} ${Y(m.aa)}`;high=m.aa;front.push(m)}
  path+=' H'+(w-20);node('path',{d:path+` V${h-34} H${X(front[0].cost)} Z`,fill:'var(--data)',opacity:'.055'});node('path',{d:path,stroke:'var(--data)',fill:'none','stroke-width':1.6,'stroke-dasharray':'5 4'});
  const used=[];
  for(const m of [...all.filter(m=>m!==x&&m!==y),y,x]){
   const cx=X(m.cost),cy=Y(m.aa),tag=m===x?'A':m===y?'B':'',color=tag==='A'?'var(--data)':tag?'var(--out)':front.includes(m)?'var(--accent)':'var(--muted)';
   const g=node('g',{});node('title',{},displayName(m)+' · '+m.aa+' AA · '+money(m.cost),g);
   const tight=tag&&all.some(q=>q!==m&&Math.hypot(X(q.cost)-cx,Y(q.aa)-cy)<22);
   let dx=cx,dy=cy;
   if(tight){const dirs=[[0,-26],[0,26],[-26,0],[26,0],[-24,-22],[24,22],[24,-22],[-24,22]];
    for(const [u,v] of dirs){const px=cx+u,py=cy+v;if(px<36||px>w-15||py<13||py>h-35||used.some(([z,t,l])=>Math.abs(t-py)<24&&px>=z-14&&px<=z+l+14)||all.some(q=>Math.hypot(X(q.cost)-px,Y(q.aa)-py)<18))continue;dx=px;dy=py;break}
    node('line',{x1:cx,y1:cy,x2:dx,y2:dy,stroke:color,'stroke-width':1.6},null,g);
    node('circle',{cx,cy,r:3,fill:color},null,g);
   }
   if(tag){used.push([dx-13,dy+4,26]);node('circle',{cx:dx,cy:dy,r:15,fill:color,opacity:'.15'},null,g)}
   node('circle',{cx:dx,cy:dy,r:tag?11:5,fill:color,stroke:'var(--surface)','stroke-width':1.6},null,g);
   if(tag)node('text',{x:dx,y:dy+4,'text-anchor':'middle',class:'pin'},tag,g);
   if(w>490&&!tag)g.setAttribute('data-pick','');if(w>490)g.onclick=()=>{if(!tag){b.value=String(all.indexOf(m));render(true)}};
  }
  if(w>=440)for(const m of [...new Set([x,y,best,front[0],front.find(t=>t.aa>=50)||front[0]])]){
   const cx=X(m.cost),cy=Y(m.aa),label=node('text',{class:'point-name'},m.name),len=label.getComputedTextLength();let ok=false;
   for(const [u,v] of [[cx+16,cy+4],[cx-len-16,cy+4],[cx-len/2,cy-20],[cx-len/2,cy+28]]){
    if(u<32||u+len>w-5||v<14||v>h-30||used.some(([z,t,l])=>Math.abs(t-v)<24&&u<z+l+5&&u+len+5>z)||all.some(q=>X(q.cost)>u-12&&X(q.cost)<u+len+12&&Math.abs(Y(q.aa)-v+4)<17))continue;
    label.setAttribute('x',u);label.setAttribute('y',v);used.push([u,v,len]);ok=true;break
   }if(!ok)label.remove();
  }
 }
 function render(update=false){
  const [x,y]=get();if(update){const u=new URL(location.href);u.searchParams.set('a',key(x));u.searchParams.set('b',key(y));history.replaceState(null,'',u)}
  for(const [s,t] of [[a,b],[b,a]]){for(const o of s.options)o.disabled=o.value===t.value;s.title=displayName(all[+s.value]);s.parentElement.style.setProperty('--logo',`url("./${all[+s.value].logo}")`)}
  const box=$('facts');box.replaceChildren();
  for(const [field,title,show] of [['aa','Wynik AA',fmt],['cost','USD / zadanie',money],['time','Min / zadanie',fmt],['input','Wejście / 1 mln',money],['output','Wyjście / 1 mln',money],['context','Kontekst',String],['arena','Text Arena',fmt]]){
   const r=element('div','vsline');r.append(element('b','ma',show(x[field])),element('span','',title),element('b','mb',show(y[field])));box.append(r)
  }
  const diff=x.aa-y.aa,delta=Math.abs(x.cost-y.cost);
  $('conclusion').textContent=(diff?(diff>0?'A':'B')+' ma o '+number(Math.abs(diff))+' pkt AA więcej':'Remis w AA')+(delta?'. W teście AA '+(x.cost<y.cost?'A':'B')+' kosztuje o '+money(delta)+' mniej za zadanie.':'. Koszt zadania jest taki sam.');
  $('readout').replaceChildren(...[x,y].map((m,i)=>link(m.url,(i?'B   ':'A   ')+displayName(m)+' ↗',i?'mb':'ma')));bill();draw();
 }
 for(const s of [a,b])s.onchange=()=>render(true);
 $('exchange').onclick=()=>{const v=a.value;a.value=b.value;b.value=v;render(true)};
 $('volIn').oninput=$('volOut').oninput=bill;render();new ResizeObserver(draw).observe(plot);
}

function workStart(){tasks.forEach(([label],i)=>{const btn=element('button','',label);btn.type='button';btn.onclick=()=>chooseTask(i);$('usecases').append(btn)});chooseTask(0)}
function renderChart() { const config=metrics[state.metric]; const models=sorted(state.models.filter(m=>validNumber(m[state.metric])),state.metric).slice(0,5); $('chart-description').textContent=config.description; $('chart-note').textContent=config.note; $('chart').replaceChildren(); if(!models.length){$('chart').append(element('p','fine-print','Brak danych dla tej miary.'));return;} document.querySelector('.chart-panel h2').textContent='Top '+models.length+' w zestawieniu';const max=Math.max(...models.map(m=>m[state.metric]),0);$('chart-note').textContent+=' Skala: 0 – '+config.format(max)+'.'; models.forEach(m=>{const row=element('div','chart-row'); const name=element('span','chart-name',m.name);const icon=element('img','plot-icon');icon.src='./'+m.logo;icon.alt=''; name.title=displayName(m); const track=element('div','bar-track'); const bar=element('div','bar'); bar.style.width=(max ? m[state.metric]/max*100 : 0)+'%'; track.append(bar); row.append(icon,name,track,element('span','chart-value',config.format(m[state.metric]))); $('chart').append(row);}); }
function metric(label,value,primary=false){const div=element('div','metric-value'+(primary?' primary':''));div.append(element('span','metric-label',label),document.createTextNode(value));return div;}
function renderList(){const query=$('search').value.trim().toLocaleLowerCase('pl');const models=sorted(state.models.filter(m=>[m.name,m.variant,m.provider].some(x=>String(x||'').toLocaleLowerCase('pl').includes(query))),$('sort').value);$('count').textContent=models.length+' '+(models.length===1?'model':models.length>=2&&models.length<=4?'modele':'modeli');$('model-list').replaceChildren();$('model-list').hidden=!models.length;$('empty').hidden=!!models.length;models.forEach((m,i)=>{const row=element('article','model-row');const main=element('div','model-main');main.append(element('span','rank',String(i+1).padStart(2,'0')));const pad=element('span','logo-pad');if(typeof m.logo==='string' && /^logos\/[a-zA-Z0-9._/-]+\.svg$/i.test(m.logo) && !m.logo.includes('..')){const img=document.createElement('img');img.src='./'+m.logo;img.alt='';img.loading='lazy';pad.append(img);}main.append(pad);const identity=element('div','model-name');identity.append(link(m.url,m.name));identity.append(element('small','',[m.provider,m.variant].filter(Boolean).join(' · ')));main.append(identity);row.append(main,metric('Inteligencja AA',validNumber(m.aa)?number(m.aa):'—',true),metric('Koszt / zad.',validNumber(m.cost)?money(m.cost):'—'),metric('Czas / zad.',validNumber(m.time)?number(m.time)+' min':'—'));const api=metric('API wej. / wyj.','');api.append(link(m.api,(validNumber(m.input)?money(m.input):'—')+' / '+(validNumber(m.output)?money(m.output):'—'),'api-link'));row.append(api,metric('Kontekst',m.context||'—'),metric('Text Arena',validNumber(m.arena)?number(m.arena,0):'—'));$('model-list').append(row);});}
function calculate(){const model=state.models[Number($('model-select').value)];const input=$('input-tokens').valueAsNumber,output=$('output-tokens').valueAsNumber;if(!model||!Number.isSafeInteger(input)||!Number.isSafeInteger(output)||!validNumber(input)||!validNumber(output)||!validNumber(model.input)||!validNumber(model.output)){$('estimate').textContent='—';return;}$('estimate').textContent=money((input*model.input+output*model.output)/1000000);}
$('theme').addEventListener('click',()=>{const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;try{localStorage.setItem('aien-theme',theme);}catch(_){} });
window.addEventListener('storage',e=>{if(e.key==='aien-theme')document.documentElement.dataset.theme=e.newValue==='light'?'light':'dark';});
document.querySelectorAll('[data-metric]').forEach(button=>button.addEventListener('click',()=>{state.metric=button.dataset.metric;document.querySelectorAll('[data-metric]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});renderChart();}));
$('search').addEventListener('input',renderList);$('sort').addEventListener('change',renderList);['model-select','input-tokens','output-tokens'].forEach(id=>$(id).addEventListener('input',calculate));$('ai-toggle').addEventListener('click',()=>{const open=$('ai-toggle').getAttribute('aria-expanded')==='true';$('ai-toggle').setAttribute('aria-expanded',String(!open));$('ai-disclosure').hidden=open;$('ai-toggle').querySelector('span').textContent=open?'+':'−';});
fetch('./models.json',{cache:'no-store'}).then(response=>{if(!response.ok)throw new Error('HTTP '+response.status);return response.json();}).then(data=>{if(!data || !Array.isArray(data.models))throw new Error('Invalid data');state.models=data.models.filter(m=>m && typeof m.name==='string');$('updated').textContent=date(data.updated);$('arena-date').textContent=date(data.arenaDate);if(!state.models.length){$('status').textContent='Brak modeli w dostępnych danych.';return;}state.models.forEach((model,index)=>{const option=element('option','',displayName(model));option.value=index;$('model-select').append(option);});$('status').hidden=true;$('dashboard').hidden=false;document.querySelectorAll('[data-metric]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.metric===state.metric)));startLab();workStart();renderChart();renderList();calculate();if(typeof mediaStart==="function")mediaStart(data.media);}).catch(()=>{$('status').textContent='Nie udało się wczytać danych modeli. Odśwież stronę i spróbuj ponownie.';});