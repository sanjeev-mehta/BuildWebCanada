/* Keep the first screen responsive; non-critical polish starts after it is usable. */
(() => {
  const deferImages = () => {
    document.querySelectorAll('main img').forEach((image) => {
      if (image.closest('.hero-v4-composition')) return;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.fetchPriority = 'low';
    });
  };

  const loadEnhancements = () => {
    deferImages();
    [
      'contact-details.js', 'appointment-request.js', 'faq-details.js',
      'service-card-links.js', 'team-photo.js', 'travel-offer-ticker.js',
      'travel-clinic-booking.js', 'testimonials-section.js', 'blog-section.js'
    ].forEach((file) => {
      const script = document.createElement('script');
      script.src = `./assets/${file}`;
      script.async = true;
      document.body.append(script);
    });
  };

  if ('requestIdleCallback' in window) {
    window.addEventListener('load', () => requestIdleCallback(loadEnhancements, { timeout: 1200 }), { once: true });
  } else {
    window.addEventListener('load', () => setTimeout(loadEnhancements, 120), { once: true });
  }
})();
