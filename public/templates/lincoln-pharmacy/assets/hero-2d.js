/* Lincoln Pharmacy V4: horizontal orbital bottle treatment. */
(() => {
  const mount = () => {
    const hero = document.querySelector('.unified-hero .hero');
    const art = hero?.querySelector('.hero-art');
    if (!hero || !art || art.querySelector('.hero-v4-orbit')) return;
    const image = (className, source, alt = '') => {
      const node = document.createElement('img');
      node.className = className;
      node.src = source;
      node.alt = alt;
      node.decoding = 'async';
      return node;
    };
    const orbit = (front = false) => {
      const layer = document.createElement('div');
      layer.className = `hero-v4-orbit${front ? ' hero-v4-front' : ''}`;
      layer.append(image('hero-v4-layer', './art/hero-v4-rings.webp'));
      return layer;
    };
    const composition = document.createElement('div');
    composition.className = 'hero-v4-composition';
    composition.setAttribute('role', 'img');
    composition.setAttribute('aria-label', 'Lincoln Pharmacy bottle with horizontal orbiting glass rings and capsules');
    composition.append(
      orbit(),
      image('hero-v4-layer hero-v4-bottle', './art/hero-v4-bottle.webp', 'Lincoln Pharmacy medicine bottle'),
      orbit(true),
      image('hero-v4-layer hero-v4-pill hero-v4-pill-one', './art/hero-v4-pill1.webp'),
      image('hero-v4-layer hero-v4-pill hero-v4-pill-two', './art/hero-v4-pill2.webp'),
      image('hero-v4-layer hero-v4-pill hero-v4-pill-three', './art/hero-v4-pill3.webp'),
      image('hero-v4-layer hero-v4-pill hero-v4-pill-four', './art/hero-v4-pill4.webp'),
    );
    art.append(composition);
  };
  const schedule = () => requestAnimationFrame(mount);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule, { once: true });
  else schedule();
})();
