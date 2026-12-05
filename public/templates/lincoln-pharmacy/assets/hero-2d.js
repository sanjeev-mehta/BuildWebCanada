/* Temporary 2D hero treatment. The existing WebGL source remains untouched. */
(() => {
  const mount = () => {
    const hero = document.querySelector('.unified-hero .hero');
    const art = hero?.querySelector('.hero-art');
    if (!hero || !art || art.querySelector('.hero-deals-image')) return;

    const image = document.createElement('img');
    image.className = 'hero-deals-image';
    image.src = './art/lincoln-pharmacy-deals-hero.webp';
    image.alt = 'Floating Lincoln Pharmacy medicine bottle and capsules';
    image.decoding = 'async';
    image.fetchPriority = 'high';
    art.append(image);

    let pointerFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const updatePointer = () => {
      pointerFrame = 0;
      const bounds = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', `${((pointerX - bounds.left) / bounds.width - .5) * 22}px`);
      hero.style.setProperty('--my', `${((pointerY - bounds.top) / bounds.height - .5) * 18}px`);
    };
    hero.addEventListener('pointermove', (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!pointerFrame) pointerFrame = requestAnimationFrame(updatePointer);
    });
    hero.addEventListener('pointerleave', () => {
      hero.style.setProperty('--mx', '0px');
      hero.style.setProperty('--my', '0px');
    });

    let target = 0;
    let current = 0;
    let frame = 0;
    let isNearViewport = true;
    const update = () => {
      frame = 0;
      const bounds = hero.getBoundingClientRect();
      const range = Math.max(1, hero.parentElement.offsetHeight - window.innerHeight);
      target = Math.min(1, Math.max(0, -bounds.top / range));
      current += (target - current) * 0.09;
      hero.style.setProperty('--bottle-progress', current.toFixed(4));
      hero.style.setProperty('--hero-p', current.toFixed(4));
      if (Math.abs(target - current) > 0.0005) frame = requestAnimationFrame(update);
    };
    const schedule = () => { if (isNearViewport && !frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    new IntersectionObserver(([entry]) => {
      isNearViewport = entry.isIntersecting;
      if (isNearViewport) schedule();
    }, { rootMargin: '160px 0px' }).observe(hero);
    schedule();
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();
