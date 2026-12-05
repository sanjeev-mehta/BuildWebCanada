/* Appointment form enhancement for the compiled preview. */
(() => {
  const appointmentLabel = /ask about appointments|ask about doctor visits|book a doctor|talk to a pharmacist/i;

  const removeUnconfirmedFooterClaims = () => {
    const claim = [...document.querySelectorAll('[aria-label]')]
      .find((element) => element.getAttribute('aria-label') === 'Professional affiliation and delivery artwork');
    if (claim) claim.remove();
    return Boolean(claim);
  };

  const mount = () => {
    if (document.getElementById('appointment-request-dialog')) return;

    const dialog = document.createElement('dialog');
    dialog.id = 'appointment-request-dialog';
    dialog.className = 'appointment-dialog';
    dialog.innerHTML = `
      <form class="appointment-form" novalidate>
        <button class="appointment-close" type="button" aria-label="Close appointment request form">×</button>
        <p class="appointment-kicker">LINCOLN PHARMACY</p>
        <h2>Request an appointment</h2>
        <p>Tell us how we can help. Sending this form opens a prefilled email to our pharmacy team.</p>
        <div class="appointment-grid">
          <label>Full name<input name="name" autocomplete="name" required></label>
          <label>Email address<input name="email" type="email" autocomplete="email" required></label>
          <label>Phone number<input name="phone" type="tel" autocomplete="tel" required></label>
          <label>Appointment type<select name="type" required><option value="Doctor visit">Doctor visit</option><option value="Travel health consultation">Travel health consultation</option><option value="Vaccination">Vaccination</option><option value="Pharmacist consultation">Pharmacist consultation</option><option value="Other">Other</option></select></label>
        </div>
        <label>Preferred date or time<input name="preferredTime" placeholder="For example: weekday morning"></label>
        <label>How can we help?<textarea name="message" rows="4" placeholder="Please do not include private health information."></textarea></label>
        <p class="appointment-privacy">For medical emergencies, call 911. Please do not include private health information in this request.</p>
        <button class="appointment-submit" type="submit">Continue to email <span aria-hidden="true">↗</span></button>
      </form>`;
    document.body.append(dialog);

    const form = dialog.querySelector('form');
    dialog.querySelector('.appointment-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const body = [
        `Name: ${data.get('name')}`,
        `Email: ${data.get('email')}`,
        `Phone: ${data.get('phone')}`,
        `Appointment type: ${data.get('type')}`,
        `Preferred date or time: ${data.get('preferredTime') || 'Not specified'}`,
        '',
        `Message: ${data.get('message') || 'Not specified'}`,
      ].join('\n');
      window.location.href = `mailto:LincolnPharmacyBC@gmail.com?subject=${encodeURIComponent(`Appointment request — ${data.get('type')}`)}&body=${encodeURIComponent(body)}`;
      dialog.close();
    });

    const openForm = (event) => {
      event.preventDefault();
      dialog.showModal();
      dialog.querySelector('[name="name"]').focus();
    };
    document.querySelectorAll('button').forEach((button) => {
      if (!appointmentLabel.test(button.textContent.trim())) return;
      const replacement = button.cloneNode(true);
      replacement.addEventListener('click', openForm);
      button.replaceWith(replacement);
    });

    // The service card itself has a compiled React click handler. Capture it
    // before React so a click anywhere on the pharmacist consultation control
    // consistently opens the appointment request form instead of its preview.
    document.addEventListener('click', (event) => {
      const control = event.target.closest('button, [role="button"]');
      if (!control || !/pharmacist consultations?|talk to a pharmacist/i.test(control.textContent)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      openForm(event);
    }, true);

    if (!removeUnconfirmedFooterClaims()) {
      const observer = new MutationObserver(() => {
        if (removeUnconfirmedFooterClaims()) observer.disconnect();
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();
