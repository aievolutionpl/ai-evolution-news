"use strict";
function mediaStart(boards){
 const modes={video:[['text-to-video','Tekst → wideo','Film z opisu'],['image-to-video','Obraz → wideo','Animacja zdjęcia']],image:[['text-to-image','Tekst → obraz','Obraz z opisu'],['image-edit','Edycja zdjęcia','Edycja obrazu']]};
 const tabs=[...document.querySelectorAll('[data-format]')],nav=[...document.querySelectorAll('.nav nav a')],intro=document.querySelector('.intro p'),initial=intro.textContent;
 const textNav=nav.map(a=>[a.hash,a.textContent]);let kind='text',key='',board,pick,leader;
 const last={video:'text-to-video',image:'text-to-image'},qty={video:'10',image:'100'};
 const usd=p=>p==null?'—':new Intl.NumberFormat('pl-PL',{minimumFractionDigits:2,maximumFractionDigits:4}).format(p)+' USD';
 function badge(m){const img=element('img','mbrand');img.src='./'+m.logo;img.alt='';return img}
 function price(){
  const n=$('mqty').valueAsNumber,box=$('mcharges');box.replaceChildren();qty[kind]=$('mqty').value;
  const valid=Number.isSafeInteger(n)&&n>0&&n<=1000000;$('mqty').setAttribute('aria-invalid',String(!valid));
  if(!valid){$('msave').textContent='Wpisz liczbę całkowitą od 1 do 1 000 000.';return}
  for(const m of [leader,pick].filter(Boolean)){const row=element('div','charge');row.append(badge(m),element('span','',m.name),element('strong','',usd(m.price===null?null:m.price*n)));box.append(row)}
  if(!pick||leader.price===null||pick.price===null){$('msave').textContent='Brak ceny do porównania.';return}
  const delta=leader.price-pick.price,points=leader.score-pick.score;
  $('msave').textContent=(delta===0?'Koszt taki sam':'O '+usd(Math.abs(delta)*n)+(delta>0?' taniej':' drożej'))+(delta?' niż u lidera':' jak u lidera')+' · '+(points===0?'remis punktowy':points+' pkt mniej')+'.';
 }
 function list(){
  const items=[...board.top];if($('morder').value==='price')items.sort((a,b)=>(a.price??Infinity)-(b.price??Infinity)||b.score-a.score);
  const box=$('mrows');box.replaceChildren();
  for(const m of items){const row=element('button','mrow');row.type='button';row.setAttribute('aria-pressed',String(m===pick));
   const name=element('span','mname',m.name),diff=leader.score-m.score;
   const track=element('span','meter'),bar=element('span');bar.style.width=(100*m.score/leader.score)+'%';track.append(bar);track.setAttribute('aria-hidden','true');
   row.append(element('span','mrank','#'+m.rank),badge(m),name,track,element('strong','mscore',number(m.score)+' pkt'),element('span','mgap',m===leader?'Lider':diff?'−'+diff+' pkt':'Remis'),element('span','mprice',usd(m.price)),element('span','mact',m===leader?'Lider':m===pick?'Wybrano':'Porównaj'));
   if(m===leader){row.disabled=true;row.classList.add('is-top')}else row.onclick=()=>{pick=m;for(const r of box.querySelectorAll('button:not(:disabled)')){r.setAttribute('aria-pressed',String(r===row));r.querySelector('.mact').textContent=r===row?'Wybrano':'Porównaj'}price();$('mquote').focus({preventScroll:true});$('mquote').scrollIntoView({block:'center'})};box.append(row)
  }
 }
 function render(){
  board=boards[key];leader=board.top[0];const video=kind==='video',title=modes[kind].find(t=>t[0]===key)[2];
  pick=board.top.slice(1).sort((x,y)=>(x.price??Infinity)-(y.price??Infinity)||y.score-x.score)[0];
  $('mqty').value=qty[kind];$('mlabel').textContent=video?'Liczba klipów':'Liczba obrazów';$('msource').href='https://arena.ai/leaderboard/'+key;$('msource').textContent='Źródło: Arena ↗';
  $('mtitle').textContent='№ 1  /  '+title;$('mwhen').textContent=date(board.day);
  const hero=$('mhero'),body=element('div');body.append(element('h2','',leader.name),element('span','',usd(leader.price)+' / '+(video?'klip':'obraz')+' · P50'));
  const score=element('strong','',number(leader.score));score.append(element('small','',' pkt Arena'));hero.replaceChildren(badge(leader),body,score);
  const runner=board.top[1],gap=leader.score-runner.score;
  $('mnext').textContent=gap?'Przewaga nad '+runner.name+': '+gap+' pkt.':'Remis z '+runner.name+'.';
  const ruler=$('mruler');ruler.replaceChildren();const low=board.top.at(-1).score;
  for(const m of board.top){const tick=element('i');tick.style.left=100*(m.score-low)/(leader.score-low||1)+'%';tick.title=m.name; ruler.append(tick)}
  ruler.append(element('span','',low+' pkt'),element('span','',leader.score+' pkt'));
  $('mcoverage').textContent='Kreski: wyniki top 10. Cała kategoria: '+number(board.total)+' modeli · '+number(board.votes)+' głosów';
  $('mtop').textContent='Top '+board.top.length+' · '+title;$('mguide').textContent='Cena P50 za '+(video?'klip':'obraz')+'. Wybierz model do porównania z liderem. Na start: najtańsza alternatywa z podaną ceną w top 10.';
  $('mquote').tabIndex=-1;price();list();
 }
 function show(k,save){
  key=k;kind=Object.keys(modes).find(t=>modes[t].some(v=>v[0]===k))||'text';const media=kind!=='text';
  if(media&&!boards?.[key]){kind='text';return show('text',false)}
  for(const t of tabs)t.setAttribute('aria-pressed',String(t.dataset.format===kind));
  $('studio').hidden=!media;$('studio').dataset.kind=kind;$('dashboard').hidden=media;$('metodologia').hidden=media;document.querySelector('.intro .dates').hidden=media;
  intro.textContent=media?'Sprawdź, co wybrali głosujący w Arena i ile może kosztować Twoja seria.':initial;
  const links=media?[['#mquote','Koszt serii'],['#media-ranking','Ranking'],['#media-method','Metodologia']]:textNav;
  nav.forEach((e,i)=>{e.href=links[i][0];e.textContent=links[i][1]});
  if(save){const u=new URL(location.href);u.hash='';if(media)u.searchParams.set('tryb',key);else u.searchParams.delete('tryb');history.replaceState(null,'',u)}
  if(!media)return;
  last[kind]=key;const group=$('mtypes');group.replaceChildren();
  for(const [slug,label] of modes[kind]){const btn=element('button','',label);btn.type='button';btn.setAttribute('aria-pressed',String(slug===key));btn.onclick=()=>{show(slug,true);group.querySelector('[aria-pressed=true]').focus({preventScroll:true})};group.append(btn)}
  render();
 }
 for(const t of tabs)t.onclick=()=>show(last[t.dataset.format]||'text',true);
 $('morder').onchange=list;$('mqty').oninput=price;
 show(new URLSearchParams(location.search).get('tryb')||'text',false);
}
