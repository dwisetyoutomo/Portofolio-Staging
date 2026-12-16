/* RC3: enhance only; content is always available without JS. */
(()=>{'use strict';
const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>[...r.querySelectorAll(s)];
const motion=matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window&&!motion.matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('rc3-animate');observer.unobserve(e.target);}}),{threshold:.12});
 qa('.rc3-scene,.key-results>div,.business-case,.gallery-card,.contact-methods article,#business-impact article').forEach(e=>observer.observe(e));
}
const hero=q('.intro-actions'), original=q('.featured [data-video="showreel"]');
if(hero&&original){
 const button=document.createElement('button');button.className='rc3-showreel';button.type='button';button.textContent='▶  Showreel · 45 detik';
 button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls','player');button.addEventListener('click',()=>original.click());hero.append(button);
}
const caseCards=qa('#riwayat-iklan .business-case');
if(caseCards.length===4){
 const filters=[['all','Semua'],['management','Manajemen'],['marketing','Pemasaran'],['operations','Operasional']];
 const groups={cahaya:['management','marketing','operations'],silindo:['marketing'],nuansa:['marketing','operations'],'jc-sticker':['management','marketing','operations']};
 const bar=document.createElement('div');bar.className='rc3-case-filters';bar.setAttribute('role','group');bar.setAttribute('aria-label','Filter studi kasus perusahaan');
 const status=document.createElement('p');status.className='impact-context';status.setAttribute('role','status');
 const buttons=[];
 function show(key){let n=0;caseCards.forEach(c=>{const visible=key==='all'||(groups[c.id]||[]).includes(key);c.hidden=!visible;if(visible)n++;});buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.key===key)));status.textContent=n+' dari 4 studi kasus perusahaan ditampilkan.';}
 filters.forEach(([key,label])=>{const b=document.createElement('button');b.type='button';b.className='rc3-case-filter';b.dataset.key=key;b.textContent=label;b.addEventListener('click',()=>show(key));bar.append(b);buttons.push(b);});
 caseCards[0].before(bar,status);show('all');
 const restore=()=>{if(caseCards.some(c=>location.hash==='#'+c.id))show('all');};addEventListener('hashchange',restore);restore();
}
})();
