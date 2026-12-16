/* V3.14 RC2: optional enhancements; existing site.js remains authoritative. */
(() => {
  'use strict';
  const one = (s, r = document) => r.querySelector(s);
  const all = (s, r = document) => Array.from(r.querySelectorAll(s));
  const header = one('.top'), menu = one('#menu'), nav = one('#navlinks');
  if (header) {
    const progress = document.createElement('div');
    progress.className = 'reading-progress';
    progress.setAttribute('aria-hidden','true');
    header.append(progress);
    let queued = false;
    const update = () => {
      queued = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1,Math.max(0,window.scrollY/max)) : 0) + ')';
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    const queue = () => { if (!queued) { queued=true; requestAnimationFrame(update); } };
    addEventListener('scroll',queue,{passive:true});
    addEventListener('resize',queue,{passive:true});
    document.addEventListener('toggle',queue,true);
    queue();
  }
  if(menu && nav){
    const close = () => {nav.classList.remove('open');menu.setAttribute('aria-expanded','false');};
    document.addEventListener('pointerdown',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!menu.contains(e.target))close();});
    const desktop=matchMedia('(min-width:761px)');
    desktop.addEventListener?.('change',e=>{if(e.matches)close();});
  }
  // Actual category filtering; no JavaScript means original anchor navigation stays available.
  const jump=one('.gallery-jump');
  if(jump){
    const groups=[
      {key:'professional',label:'Karya profesional',nodes:[one('.gallery-featured'),one('#film')]},
      {key:'strategy',label:'Strategi & sistem',nodes:[one('#bukti-tambahan')]},
      {key:'personal',label:'Proyek pribadi',nodes:[one('#proyek-pribadi')]}
    ];
    if(groups.every(g=>g.nodes.every(Boolean))){
      const bar=document.createElement('div');
      bar.className='gallery-viewbar';
      bar.setAttribute('role','group');
      bar.setAttribute('aria-label','Filter kategori karya');
      const status=document.createElement('p');
      status.className='gallery-view-status';
      status.setAttribute('role','status');
      const buttons=[];
      const show=(key)=>{
        groups.forEach(g=>g.nodes.forEach(n=>{n.hidden=key!=='all'&&g.key!==key;}));
        buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.galleryView===key)));
        status.textContent=key==='all'?'Semua kategori ditampilkan.':groups.find(g=>g.key===key).label+' ditampilkan.';
      };
      [{key:'all',label:'Semua karya'},...groups].forEach(g=>{
        const b=document.createElement('button');
        b.type='button';b.className='gallery-view';b.dataset.galleryView=g.key;b.textContent=g.label;
        b.addEventListener('click',()=>show(g.key));buttons.push(b);bar.append(b);
      });
      jump.after(bar,status);jump.hidden=true;show('all');
      const restoreHash=()=>{const id=decodeURIComponent(location.hash.slice(1));const node=document.getElementById(id);if(node&&groups.some(g=>g.nodes.some(n=>n===node||n.contains(node))))show('all');};
      addEventListener('hashchange',restoreHash);
      restoreHash();
    }
  }
  // Current resume section indicator without hiding content.
  const anchors=all('.rr-jump a[href^="#"]');
  if(anchors.length && 'IntersectionObserver' in window){
    const setActive=(id)=>anchors.forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
    const io=new IntersectionObserver(entries=>{
      const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
      if(visible.length)setActive(visible[0].target.id);
    },{rootMargin:'-90px 0px -65% 0px'});
    anchors.forEach(a=>{const target=document.getElementById(a.hash.slice(1));if(target)io.observe(target);a.addEventListener('click',()=>setActive(a.hash.slice(1)));});
  }
})();
