'use strict';
// Experimental web lens: rounded-rectangle distance field, encoded as an SVG displacement map.
window.createLiquidGlass = function createLiquidGlass(elements, onChange = () => {}) {
  const ns = 'http://www.w3.org/2000/svg';
  const defs = document.createElementNS(ns,'svg');
  defs.setAttribute('aria-hidden','true'); defs.setAttribute('width','0'); defs.setAttribute('height','0');
  defs.style.position = 'absolute'; document.body.prepend(defs);
  const reduced = [matchMedia('(prefers-reduced-transparency: reduce)'), matchMedia('(forced-colors: active)')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const canRefract = (!!window.chrome || /Chrom(e|ium)\//.test(navigator.userAgent)) && CSS.supports('backdrop-filter','url(#lens)');
  const canFrost = CSS.supports('backdrop-filter','blur(4px)') || CSS.supports('-webkit-backdrop-filter','blur(4px)');
  const salt = Math.random().toString(36).slice(2);
  const step = (tag, attrs, parent) => {
    const el = document.createElementNS(ns,tag);
    for (const [k,v] of Object.entries(attrs)) el.setAttribute(k,v);
    parent.append(el); return el;
  };
  let preference = 'liquid';
  const lenses = [...elements].map((el,i) => {
    const id = `liquid-${salt}-${i}`;
    const filter = step('filter',{id,x:'0%',y:'0%',width:'100%',height:'100%','color-interpolation-filters':'sRGB'},defs);
    const image = step('feImage',{result:'map',preserveAspectRatio:'none'},filter);
    const channels = step('feComponentTransfer',{in:'map',result:'centered-map'},filter);
    for (const ch of ['R','G']) step('feFunc'+ch,{type:'linear',slope:255/254,intercept:-1/254},channels);
    step('feDisplacementMap',{in:'SourceGraphic',in2:'centered-map',scale:el.id==='specimen'?39:21,xChannelSelector:'R',yChannelSelector:'G'},filter);
    el.addEventListener('pointermove',e=>{
      if(motion.matches || el.dataset.render==='solid' || e.pointerType==='touch') return;
      const box=el.getBoundingClientRect(); el.style.setProperty('--shine',`${(e.clientX-box.left)/box.width*100}%`);
    });
    el.addEventListener('pointerleave',()=>el.style.removeProperty('--shine'));
    return {el,id,image,key:'',layer:null};
  });
  function encode(lens,w,h,r) {
    const key=[w,h,r].join('/'); if(lens.key===key) return;
    const canvas=document.createElement('canvas'); canvas.width=w; canvas.height=h;
    const ctx=canvas.getContext('2d'); const frame=ctx.createImageData(w,h); const data=frame.data;
    const bezel=Math.min(h*.31,21); const cx=w/2, cy=h/2;
    for(let y=0,j=0;y<h;y++) for(let x=0;x<w;x++,j+=4){
      const dx=x+.5-cx, dy=y+.5-cy;
      const qx=Math.abs(dx)-(cx-r), qy=Math.abs(dy)-(cy-r);
      const ax=Math.max(0,qx), ay=Math.max(0,qy), d=Math.hypot(ax,ay);
      const inside=r-(d+Math.min(Math.max(qx,qy),0));
      let sx=0,sy=0;
      if(inside>=0 && inside<bezel){
        const t=inside/bezel, strength=Math.sin(Math.PI*t)*Math.pow(1-t,.7)*119;
        const nx=d>0?ax/d:Number(qx>=qy), ny=d>0?ay/d:Number(qy>qx);
        sx=Math.sign(dx)*nx*strength; sy=Math.sign(dy)*ny*strength;
      }
      data[j]=128+sx; data[j+1]=128+sy; data[j+2]=128; data[j+3]=255;
    }
    ctx.putImageData(frame,0,0); lens.image.setAttribute('href',canvas.toDataURL()); lens.key=key;
  }
  function render(){
    const forced=reduced.some(m=>m.matches);
    const mode=forced||preference==='solid'||!canFrost?'solid':preference==='liquid'&&canRefract?'liquid':'frost';
    let degraded=false;
    for(const lens of lenses){
      const {el,id}=lens; let value=mode;
      if(value==='liquid'){
        const w=el.offsetWidth,h=el.offsetHeight;
        if(!w||!h||w*h>180000) value='frost';
        else try{encode(lens,w,h,Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius)||0,h/2,w/2));}
        catch{value='frost';}
      }
      degraded ||= value!==mode;
      if(lens.layer && el.dataset.render===value) continue;
      const layer=document.createElement('span'); layer.className='lens-layer'; layer.setAttribute('aria-hidden','true');
      if(value==='liquid') layer.style.backdropFilter=`url(#${id}) blur(2.2px) saturate(1.14)`;
      el.dataset.render=value;
      if(lens.layer) lens.layer.replaceWith(layer); else el.prepend(layer);
      lens.layer=layer;
    }
    onChange(degraded?'frost':mode,forced);
  }
  const observer=new ResizeObserver(render); for(const {el} of lenses) observer.observe(el);
  for(const media of reduced) media.addEventListener('change',render);
  motion.addEventListener('change',()=>{if(motion.matches) for(const {el} of lenses) el.style.removeProperty('--shine');});
  render();
  return {set(mode){if(['liquid','frost','solid'].includes(mode)){preference=mode;render();}}};
};
createLiquidGlass(document.querySelectorAll('#tabs3'));
// The label stays still. Only the selected outline moves, using the actual tab geometry.
(() => {
 const dock=document.getElementById('tabs3');
 if(!dock || !CSS.supports('selector(:has(*))'))return;
 const knob=document.createElement('span'),motion=matchMedia('(prefers-reduced-motion: reduce)');
 knob.className='glider';knob.setAttribute('aria-hidden','true');dock.querySelector('button').before(knob);
 let last,flight;
 function place(animate){
  const tab=dock.querySelector('button[aria-pressed=true]');if(!tab)return;
  const x=tab.offsetLeft,y=tab.offsetTop,w=tab.offsetWidth,h=tab.offsetHeight;
  if(last&&x===last.x&&w===last.w&&y===last.y&&h===last.h)return;
  const start=knob.getBoundingClientRect(),base=dock.getBoundingClientRect();
  flight?.cancel();Object.assign(knob.style,{width:w+'px',height:h+'px',transform:`translate(${x}px,${y}px)`});
  if(animate&&last&&!motion.matches&&knob.animate&&w){
   const dx=start.left-base.left-dock.clientLeft-x;
   flight=knob.animate([{transform:`translate(${x+dx+(start.width-w)/2}px,${y}px) scaleX(${start.width/w})`},{transform:`translate(${x}px,${y}px)`}],{duration:220,easing:'cubic-bezier(.22,.9,.32,1.12)'});
  }
  last={x,y,w,h};
 }
 new MutationObserver(()=>place(true)).observe(dock,{attributes:true,subtree:true,attributeFilter:['aria-pressed']});
 const ro=new ResizeObserver(()=>place(false));ro.observe(dock);dock.querySelectorAll('button').forEach(b=>ro.observe(b));
 motion.addEventListener('change',()=>flight?.cancel());place(false);
})();
