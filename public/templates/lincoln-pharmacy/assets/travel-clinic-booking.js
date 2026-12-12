(() => {
  const bookingUrl = 'https://coquitlamtravelclinic.com/make-an-appointment/';

  const mount = () => {
    const travel = document.querySelector('.travel');
    if (!travel) return false;
    const cta = [...travel.querySelectorAll('a, button')]
      .find((element) => /visit travel clinic/i.test(element.textContent));
    if (!cta || cta.dataset.bookingLinked) return Boolean(cta);

    const link = document.createElement('a');
    link.className = cta.className;
    link.href = bookingUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.dataset.bookingLinked = 'true';
    link.setAttribute('aria-label', 'Book an appointment with Coquitlam Travel Clinic');
    link.innerHTML = 'Visit travel clinic <span aria-hidden="true">↗</span>';
    cta.replaceWith(link);
    return true;
  };

  if (!mount()) {
    const observer = new MutationObserver(() => { if (mount()) observer.disconnect(); });
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
