(function(){
  const ORDER = ['home','story','work','life','contact'];
  const LABELS = {home:'Home',story:'The story',work:'The work',life:'Off-hours',contact:"Let's talk"};
  const pages = {}; ORDER.forEach(k => pages[k] = document.getElementById('page-' + k));
  const dotsHost = document.getElementById('dots');
  ORDER.forEach((k,i) => { const d=document.createElement('button'); d.className='pdot'; d.setAttribute('data-go',k); d.setAttribute('aria-label','Go to '+LABELS[k]); dotsHost.appendChild(d); });
  const wipe=document.getElementById('wipe'), wipeLabel=document.getElementById('wipe-label'), counter=document.getElementById('page-counter');
  let current=null, busy=false; const prefersReduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function setActive(name){
    Object.keys(pages).forEach(k=>pages[k].classList.toggle('active',k===name));
    document.querySelectorAll('[data-go]').forEach(btn=>{const target=btn.getAttribute('data-go');btn.classList.toggle('is-active',target===name&&btn.classList.contains('nav-link'));});
    [...dotsHost.children].forEach((d,i)=>d.classList.toggle('is-active',ORDER[i]===name));
    counter.textContent=String(ORDER.indexOf(name)+1).padStart(2,'0')+' / '+String(ORDER.length).padStart(2,'0');
    if(pages[name]) pages[name].scrollTop=0; current=name; history.replaceState(null,'','#'+name);
  }
  function goTo(name,{animate=true}={}){
    if(!ORDER.includes(name)||name===current||busy)return;
    if(!animate||prefersReduced){setActive(name);return;}
    busy=true;wipeLabel.textContent=LABELS[name];wipe.classList.remove('go');void wipe.offsetWidth;wipe.classList.add('go');
    setTimeout(()=>setActive(name),420);setTimeout(()=>{busy=false;},880);
  }
  document.addEventListener('click',e=>{const t=e.target.closest('[data-go]');if(!t)return;e.preventDefault();goTo(t.getAttribute('data-go'));});
  document.addEventListener('keydown',e=>{
    if(e.target.matches('input,textarea,button,a')) { if(e.target.matches('button,a') && !['ArrowRight','ArrowLeft','PageDown','PageUp','Home','End'].includes(e.key)) return; }
    const i=ORDER.indexOf(current);
    if(e.key==='ArrowRight'||e.key==='PageDown'){if(i<ORDER.length-1){e.preventDefault();goTo(ORDER[i+1]);}}
    else if(e.key==='ArrowLeft'||e.key==='PageUp'){if(i>0){e.preventDefault();goTo(ORDER[i-1]);}}
    else if(e.key==='Home'){e.preventDefault();goTo('home');}
    else if(e.key==='End'){e.preventDefault();goTo('contact');}
    else if(e.key>='1'&&e.key<='5'){const idx=parseInt(e.key,10)-1;if(ORDER[idx]){e.preventDefault();goTo(ORDER[idx]);}}
  });
  let touchX=null,touchY=null,lockDir=null;
  document.addEventListener('touchstart',e=>{touchX=e.touches[0].clientX;touchY=e.touches[0].clientY;lockDir=null;},{passive:true});
  document.addEventListener('touchmove',e=>{if(touchX===null)return;const dx=e.touches[0].clientX-touchX,dy=e.touches[0].clientY-touchY;if(!lockDir&&(Math.abs(dx)>8||Math.abs(dy)>8))lockDir=Math.abs(dx)>Math.abs(dy)?'x':'y';},{passive:true});
  document.addEventListener('touchend',e=>{if(touchX===null)return;const dx=e.changedTouches[0].clientX-touchX;touchX=null;touchY=null;if(lockDir!=='x'||Math.abs(dx)<80)return;const i=ORDER.indexOf(current);if(dx<0&&i<ORDER.length-1)goTo(ORDER[i+1]);if(dx>0&&i>0)goTo(ORDER[i-1]);},{passive:true});
  const startHash=(location.hash||'').replace('#','');setActive(ORDER.includes(startHash)?startHash:'home');
  window.addEventListener('hashchange',()=>{const h=(location.hash||'').replace('#','');if(ORDER.includes(h)&&h!==current)goTo(h);});
})();
