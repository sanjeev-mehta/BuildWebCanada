/* Motion-only glass rings layered over the static hero artwork. */
(() => {
  // Disabled: this artwork already contains glass rings, so an additional overlay duplicates them.
  return;

  const mount = () => {
    const art = document.querySelector('.unified-hero .hero-art');
    if (!art || art.querySelector('.hero-ring-scene')) return Boolean(art);

    const scene = document.createElement('div');
    scene.className = 'hero-ring-scene';
    scene.setAttribute('aria-hidden', 'true');
    scene.innerHTML = `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
        <defs>
          <linearGradient id="ring-blue-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#ffffff" stop-opacity=".12"/>
            <stop offset=".32" stop-color="#f9fdff" stop-opacity=".92"/>
            <stop offset=".55" stop-color="#75cbff" stop-opacity=".52"/>
            <stop offset=".8" stop-color="#ffffff" stop-opacity=".82"/>
            <stop offset="1" stop-color="#ffffff" stop-opacity=".05"/>
          </linearGradient>
          <linearGradient id="ring-blue-b" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffffff" stop-opacity=".08"/>
            <stop offset=".28" stop-color="#dff5ff" stop-opacity=".88"/>
            <stop offset=".6" stop-color="#3e9ee2" stop-opacity=".46"/>
            <stop offset=".83" stop-color="#ffffff" stop-opacity=".9"/>
            <stop offset="1" stop-color="#ffffff" stop-opacity=".05"/>
          </linearGradient>
          <filter id="ring-soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation=".18"/>
          </filter>
        </defs>
        <g class="hero-ring hero-ring-back">
          <ellipse cx="64" cy="53" rx="49" ry="20" fill="none" stroke="url(#ring-blue-a)" stroke-width=".75"/>
          <ellipse cx="64" cy="53" rx="48.4" ry="19.4" fill="none" stroke="#e9faff" stroke-opacity=".38" stroke-width=".18"/>
        </g>
        <g class="hero-ring hero-ring-mid">
          <ellipse cx="62" cy="57" rx="42" ry="24" fill="none" stroke="url(#ring-blue-b)" stroke-width=".85"/>
          <ellipse cx="62" cy="57" rx="41.3" ry="23.3" fill="none" stroke="#f3fcff" stroke-opacity=".32" stroke-width=".2"/>
        </g>
        <g class="hero-ring hero-ring-front">
          <ellipse cx="65" cy="59" rx="48" ry="17" fill="none" stroke="url(#ring-blue-a)" stroke-width="1"/>
          <ellipse cx="65" cy="59" rx="47.1" ry="16.3" fill="none" stroke="#ffffff" stroke-opacity=".46" stroke-width=".2"/>
        </g>
      </svg>`;
    art.append(scene);
    return true;
  };

  if (!mount()) {
    const observer = new MutationObserver(() => { if (mount()) observer.disconnect(); });
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
