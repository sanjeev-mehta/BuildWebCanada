/* Hero localization. */
(() => {
  const locales = {
    en: {
      lang: 'en', dir: 'ltr', eyebrow: 'COQUITLAM, BRITISH COLUMBIA · EST. 2006',
      title: '<span>Your neighbourhood</span><span>pharmacy in <em>Coquitlam.</em></span>',
      description: 'For nearly two decades, Lincoln Pharmacy has offered personal prescription support, trusted pharmacist advice and everyday convenience for our community.',
      primary: 'Submit your prescription online', secondary: 'Book a vaccine appointment', refill: 'Refill prescription'
    },
    fa: {
      lang: 'fa', dir: 'rtl', eyebrow: 'کوکیتلام، بریتیش کلمبیا',
      title: 'مراقبتی که <em>همراه شماست.</em>',
      description: 'رویکردی شخصی‌تر به داروخانه؛ برای نسخه‌های روزمره، راهنمایی تخصصی و مراقبتی نزدیک‌تر به خانه.',
      primary: 'خدمات را ببینید', secondary: 'خدمات ما', refill: 'تمدید نسخه'
    },
    zh: {
      lang: 'zh-Hans', dir: 'ltr', eyebrow: '高贵林，不列颠哥伦比亚省',
      title: '关怀，<em>与你同行。</em>',
      description: '以更贴心的方式提供药房服务：日常处方、专业指导，以及离您更近的健康关怀。',
      primary: '探索服务', secondary: '我们的服务', refill: '续配处方'
    }
  };

  window.setHeroLanguage = (language) => {
    const copy = locales[language] || locales.en;
    const hero = document.querySelector('.unified-hero .hero');
    if (!hero) return;
    const applyCopy = () => {
      hero.lang = copy.lang;
      hero.classList.toggle('hero-rtl', copy.dir === 'rtl');
      const heroCopy = hero.querySelector('.hero-copy');
      const eyebrow = hero.querySelector('.hero-copy .eyebrow');
      const title = hero.querySelector('.hero-copy h1');
      const description = hero.querySelector('.hero-copy p');
      const actions = hero.querySelectorAll('.hero-copy .actions > *');
      const rxActions = hero.querySelectorAll('.hero-rx-actions > *');
      if (heroCopy) {
        heroCopy.lang = copy.lang;
        heroCopy.dir = copy.dir;
      }
      if (eyebrow) eyebrow.textContent = copy.eyebrow;
      if (title) title.innerHTML = copy.title;
      if (description) description.textContent = copy.description;
      if (description && !hero.querySelector('.hero-delivery-note')) {
        const delivery = document.createElement('p');
        delivery.className = 'hero-delivery-note';
        delivery.innerHTML = '<strong>Free local delivery</strong><span>Prescription delivery across Coquitlam.</span>';
        description.insertAdjacentElement('afterend', delivery);
      }
      if (actions[0]) actions[0].textContent = copy.primary;
      if (actions[1]) actions[1].textContent = copy.secondary;
      if (rxActions[0]) rxActions[0].textContent = copy.refill;
      if (rxActions[1]) rxActions[1].remove();
      hero.dataset.language = language;
      document.querySelectorAll('[data-language]').forEach((option) => {
        option.classList.toggle('language-current', option.dataset.language === language);
        option.setAttribute('aria-pressed', String(option.dataset.language === language));
      });
    };

    if (!hero.dataset.language) {
      applyCopy();
      return;
    }
    if (hero.dataset.language === language) return;
    clearTimeout(hero._languageTimer);
    hero.classList.add('hero-language-transition');
    hero._languageTimer = setTimeout(() => {
      applyCopy();
      hero.classList.remove('hero-language-transition');
    }, 180);
  };

  const mount = () => {
    if (document.querySelector('.unified-hero .hero')) {
      window.setHeroLanguage('en');
      return true;
    }
    return false;
  };
  if (!mount()) {
    const observer = new MutationObserver(() => { if (mount()) observer.disconnect(); });
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
