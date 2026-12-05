/* Make the complete prescription-service cards activate their existing actions. */
(() => {
  const cards = [
    { match: /^refill a prescription$/i, label: 'Start a prescription refill request' },
    { match: /^transfer a prescription$/i, label: 'Start a prescription transfer request' },
    { match: /^talk to a pharmacist$/i, label: 'Request a pharmacist consultation' },
  ];

  const mount = () => {
    cards.forEach(({ match, label }) => {
      const action = [...document.querySelectorAll('button')]
        .find((button) => match.test(button.textContent.trim()));
      if (!action || action.dataset.cardActionBound) return;

      const card = action.closest('.tile, .cascade-card, .care-tile, article') || action.parentElement;
      if (!card) return;
      action.dataset.cardActionBound = 'true';
      card.classList.add('service-card-clickable');
      card.setAttribute('data-card-action', label);

      card.addEventListener('click', (event) => {
        if (event.target.closest('button, a, input, select, textarea, label')) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        action.click();
      }, true);
    });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();
