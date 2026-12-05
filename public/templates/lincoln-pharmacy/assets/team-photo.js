/* Replace the concept artwork with the supplied Lincoln Pharmacy storefront photo. */
(() => {
  const mount = () => {
    const artwork = document.querySelector('.team-art');
    const image = artwork?.querySelector('img');
    if (!image || artwork.dataset.storefrontPhoto) return Boolean(image);
    image.src = './art/storefront.webp';
    image.alt = 'Lincoln Pharmacy storefront in Coquitlam';
    image.decoding = 'async';
    artwork.querySelectorAll('small').forEach((note) => note.remove());
    artwork.dataset.storefrontPhoto = 'true';
    return true;
  };

  if (!mount()) {
    const observer = new MutationObserver(() => {
      if (mount()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
