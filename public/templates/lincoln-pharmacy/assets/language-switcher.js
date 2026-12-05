/* Visual language selector only; translation behavior will be connected later. */
(() => {
  const mount = () => {
    const header = document.querySelector('header.signature-nav, header');
    if (!header || header.querySelector('.language-switcher')) return Boolean(header);

    const selector = document.createElement('div');
    selector.className = 'language-switcher';
    selector.setAttribute('aria-label', 'Language options: English and Chinese');
    selector.innerHTML = '<span class="language-globe" aria-hidden="true">◎</span><button class="language-option language-current" type="button" data-language="en" aria-pressed="true">EN</button><button class="language-option" type="button" data-language="fa" aria-pressed="false" lang="fa" dir="rtl">فارسی</button><button class="language-option" type="button" data-language="zh" aria-pressed="false" lang="zh-Hans">中文</button>';

    const actions = header.querySelector('.nav-actions');
    if (actions) actions.before(selector);
    else header.append(selector);

    const navigation = header.querySelector('nav');
    if (navigation && !navigation.querySelector('.language-switcher-mobile')) {
      const mobileSelector = selector.cloneNode(true);
      mobileSelector.classList.add('language-switcher-mobile');
      navigation.append(mobileSelector);
    }
    return true;
  };

  if (!mount()) {
    const observer = new MutationObserver(() => {
      if (mount()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  document.addEventListener('click', (event) => {
    const option = event.target.closest('[data-language]');
    if (!option || typeof window.setHeroLanguage !== 'function') return;
    window.setHeroLanguage(option.dataset.language);
  });
})();
