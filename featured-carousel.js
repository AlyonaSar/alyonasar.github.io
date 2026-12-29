(() => {
  const v = document.querySelector('.featured-marquee');
  if (!v) return;
  const g = v.querySelector('.featured-group');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0, pos = 0, last = 0, pauseUntil = 0, hover = false, touching = false;
  function resize() {
    const w = g.getBoundingClientRect().width;
    if (!w) return;
    pos = width ? w + ((pos % width + width) % width) / width * w : w;
    width = w; v.scrollLeft = pos;
  }
  function normalize() {
    if (width && (pos < width || pos >= 2 * width)) pos = width + ((pos % width + width) % width);
  }
  function tick(t) {
    const dt = last ? Math.min(t-last,50) : 0; last=t;
    if (width && !motion.matches && !hover && !touching && !v.contains(document.activeElement) && t > pauseUntil) {
      pos += dt * .025; normalize(); v.scrollLeft = pos;
    }
    requestAnimationFrame(tick);
  }
  v.addEventListener('scroll', () => {
    if (Math.abs(v.scrollLeft-pos)>1) { pos=v.scrollLeft; pauseUntil=performance.now()+1800; if(!touching){normalize();v.scrollLeft=pos;} }
  }, {passive:true});
  v.addEventListener('pointerenter',()=>hover=true);
  v.addEventListener('pointerleave',()=>hover=false);
  v.addEventListener('touchstart',()=>touching=true,{passive:true});
  v.addEventListener('touchend',()=>{touching=false;pos=v.scrollLeft;normalize();v.scrollLeft=pos;},{passive:true});
  v.addEventListener('touchcancel',()=>touching=false);
  v.closest('.featured-carousel').querySelectorAll('[data-direction]').forEach(b=>b.addEventListener('click',()=>{
    const card=g.querySelector('.project-card');
    const gap=parseFloat(getComputedStyle(g).columnGap)||0;
    pos=v.scrollLeft+Number(b.dataset.direction)*(card.getBoundingClientRect().width+gap);
    normalize();v.scrollLeft=pos;pauseUntil=performance.now()+2500;
  }));
  new ResizeObserver(resize).observe(g);
  resize();requestAnimationFrame(tick);
})();