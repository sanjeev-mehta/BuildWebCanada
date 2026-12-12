(() => {
  const blogUrl = 'https://nvmedcenter.com/blog/';
  const mount = () => {
    const footer = document.querySelector('footer');
    if (!footer || document.querySelector('.health-journal')) return Boolean(footer);

    const section = document.createElement('section');
    section.className = 'health-journal';
    section.innerHTML = `
      <div class="health-journal__head">
        <div><p class="health-journal__eyebrow"><span></span> Lincoln Pharmacy Journal</p><h2>Guidance for<br><em>healthier days.</em></h2></div>
        <a class="health-journal__all" href="${blogUrl}" target="_blank" rel="noopener noreferrer">Explore the journal <span aria-hidden="true">↗</span></a>
      </div>
      <div class="health-journal__grid">
        <a class="health-journal__feature" href="${blogUrl}" target="_blank" rel="noopener noreferrer"><span class="health-journal__number">01</span><div><p>Featured reading</p><h3>Helpful health information, made clear.</h3><span class="health-journal__arrow" aria-hidden="true">↗</span></div></a>
        <a class="health-journal__article" href="${blogUrl}" target="_blank" rel="noopener noreferrer"><p>Everyday care</p><h3>Thoughtful guidance for your pharmacy questions.</h3><span aria-hidden="true">Read article ↗</span></a>
        <a class="health-journal__article" href="${blogUrl}" target="_blank" rel="noopener noreferrer"><p>Travel health</p><h3>Plan ahead with practical travel wellness resources.</h3><span aria-hidden="true">Read article ↗</span></a>
      </div>`;
    footer.insertAdjacentElement('beforebegin', section);
    return true;
  };

  if (!mount()) {
    const observer = new MutationObserver(() => { if (mount()) observer.disconnect(); });
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
