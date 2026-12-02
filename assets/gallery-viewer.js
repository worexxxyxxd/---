(() => {
  const grid = document.getElementById('photo-gallery');
  const lightbox = document.getElementById('photo-lightbox');
  if (!grid || !lightbox) return;

  const cards = [...grid.querySelectorAll('a.photo-card')];
  if (!cards.length) return;
  const image = lightbox.querySelector('img');
  const caption = lightbox.querySelector('figcaption');
  const closeButton = lightbox.querySelector('.lightbox-close');
  const prevButton = lightbox.querySelector('.lightbox-prev');
  const nextButton = lightbox.querySelector('.lightbox-next');
  const controls = [closeButton, prevButton, nextButton];
  const primaryCount = cards.filter(card => card.dataset.photoGroup === 'primary').length;
  let current = 0;
  let opener = null;

  function show(index) {
    current = (index + cards.length) % cards.length;
    const card = cards[current];
    image.src = card.href;
    image.alt = card.querySelector('img').alt;
    const primary = card.dataset.photoGroup === 'primary';
    const number = primary ? current + 1 : current - primaryCount + 1;
    const total = primary ? primaryCount : cards.length - primaryCount;
    const label = primary ? 'ФОТОГРАФИЯ' : 'ПОРТФОЛИО · ФОТО';
    caption.hidden = primary && (number === 1 || number === 6);
    caption.textContent = caption.hidden ? '' : `${label} ${String(number).padStart(2, '0')} / ${total}`;
  }

  function close() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    opener?.focus();
    opener = null;
  }

  cards.forEach((card, index) => {
    card.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = card;
      show(index);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lightbox-open');
      closeButton.focus();
    });
  });

  closeButton.addEventListener('click', close);
  prevButton.addEventListener('click', () => show(current - 1));
  nextButton.addEventListener('click', () => show(current + 1));
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) close();
  });
  document.addEventListener('keydown', event => {
    if (!opener) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
    if (event.key === 'Tab') {
      const currentControl = controls.indexOf(document.activeElement);
      const last = controls.length - 1;
      if (event.shiftKey && currentControl <= 0) {
        event.preventDefault();
        controls[last].focus();
      } else if (!event.shiftKey && (currentControl === last || currentControl === -1)) {
        event.preventDefault();
        controls[0].focus();
      }
    }
  });
})();
