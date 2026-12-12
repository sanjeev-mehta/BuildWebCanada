(() => {
  const mount = () => {
    const travel = document.querySelector('.travel');
    if (!travel || travel.querySelector('.travel-offer-ticker')) return Boolean(travel);

    const ticker = document.createElement('aside');
    ticker.className = 'travel-offer-ticker';
    ticker.setAttribute('aria-label', 'Patient benefit: free local prescription delivery available across Coquitlam');
    ticker.innerHTML = `
      <div class="travel-offer-ticker__label"><span></span> Patient benefit</div>
      <div class="travel-offer-ticker__viewport" aria-hidden="true">
        <div class="travel-offer-ticker__track">
          <span>Free local prescription delivery <b>•</b> Available across Coquitlam <b>•</b></span>
          <span>Free local prescription delivery <b>•</b> Available across Coquitlam <b>•</b></span>
        </div>
      </div>
      <a href="tel:+16044641033">Ask about delivery <i aria-hidden="true">↗</i></a>`;
    travel.append(ticker);
    return true;
  };

  if (!mount()) {
    const observer = new MutationObserver(() => { if (mount()) observer.disconnect(); });
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
