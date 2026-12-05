/* Official public contact details; keeps the compiled preview code unchanged. */
(() => {
  const mount = () => {
    const contact = document.getElementById('contact');
    const footer = document.querySelector('footer');
    if (!footer || footer.querySelector('.footer-contact-details')) return;

    const details = document.createElement('div');
    details.className = 'footer-contact-details';
    details.id = 'footer-contact';
    details.innerHTML = `
      <section class="footer-contact-intro">
        <p class="footer-contact-kicker">VISIT &amp; CONTACT</p>
        <h2>Here when you need us.</h2>
        <a class="footer-directions" href="https://www.google.com/maps/search/?api=1&amp;query=3030+Lincoln+Avenue+Coquitlam+BC" target="_blank" rel="noopener">Get directions <span aria-hidden="true">↗</span></a>
      </section>
      <dl class="footer-contact-list">
        <div><dt>Address</dt><dd><a href="https://www.google.com/maps/search/?api=1&amp;query=3030+Lincoln+Avenue+Coquitlam+BC" target="_blank" rel="noopener">137–3030 Lincoln Avenue<br>Coquitlam, BC V3B 6B4</a></dd></div>
        <div><dt>Hours</dt><dd>Monday–Friday: 9:30 AM–5:30 PM<br>Saturday–Sunday: Closed</dd></div>
        <div><dt>Contact</dt><dd><a href="tel:+16044641033">604-464-1033</a><br><a href="mailto:LincolnPharmacyBC@gmail.com">LincolnPharmacyBC@gmail.com</a><br><span>Fax: 604-464-1035</span></dd></div>
      </dl>
      <p class="footer-contact-note">Wheelchair accessible · Closed on public holidays. Please call ahead to confirm hours and appointment availability.</p>`;

    const note = footer.querySelector('.footer-note');
    if (note) footer.insertBefore(details, note);
    else footer.append(details);
    if (contact) contact.remove();
    footer.querySelectorAll('.footer-wordmark').forEach((wordmark) => wordmark.remove());
    document.querySelectorAll('a').forEach((link) => {
      if (link.getAttribute('href') === '#contact' || link.href.endsWith('#contact')) {
        link.setAttribute('href', '#footer-contact');
      }
    });
  };

  const waitForFooter = () => {
    mount();
    if (!document.querySelector('footer')) {
      const observer = new MutationObserver(() => {
        mount();
        if (document.querySelector('footer')) observer.disconnect();
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', waitForFooter, { once: true });
  else waitForFooter();
})();
