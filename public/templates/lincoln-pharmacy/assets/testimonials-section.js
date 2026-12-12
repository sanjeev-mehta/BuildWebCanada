(() => {
  const googleReviewsUrl = 'https://www.google.com/search?q=lincoln+pharmacy&ie=UTF-8#lrd=0x54867f34289ad03d:0x3305132f59dda1d2,1,,,,';
  const reviews = [
    ['Allan', '“I have been a customer for over 10 years. Always great service and very good at shots.”'],
    ['Rice', '“The customer service provided by both the pharmacy and the store staff is exceptional.”'],
    ['Debbie', '“Nancy is very knowledgeable and helpful.”'],
  ];

  const mount = () => {
    const journal = document.querySelector('.health-journal');
    const footer = document.querySelector('footer');
    if ((!journal && !footer) || document.querySelector('.patient-testimonials')) return Boolean(journal || footer);
    const section = document.createElement('section');
    section.className = 'patient-testimonials';
    section.setAttribute('aria-label', 'Patient testimonials');
    section.innerHTML = `
      <div class="patient-testimonials__intro">
        <p class="patient-testimonials__eyebrow"><span></span> Patient testimonials</p>
        <h2>Kind words from<br><em>our community.</em></h2>
        <p>Experiences shared by patients who have visited Lincoln Pharmacy.</p>
      </div>
      <div class="patient-testimonials__content">
        <div class="patient-testimonials__grid">${reviews.map(([name, quote], index) => `<article class="patient-testimonial"><span class="patient-testimonial__number">0${index + 1}</span><div class="patient-testimonial__stars" aria-label="Five stars">★★★★★</div><blockquote>${quote}</blockquote><div class="patient-testimonial__author"><span class="patient-testimonial__initial">${name.charAt(0)}</span><strong>${name}</strong></div></article>`).join('')}</div>
        <a class="patient-testimonials__link" href="${googleReviewsUrl}" target="_blank" rel="noopener noreferrer">View reviews on Google <span aria-hidden="true">↗</span></a>
      </div>`;
    (journal || footer).insertAdjacentElement('beforebegin', section);
    return true;
  };

  if (!mount()) {
    const observer = new MutationObserver(() => { if (mount()) observer.disconnect(); });
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
