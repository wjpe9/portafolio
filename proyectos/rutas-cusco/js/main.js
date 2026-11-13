'use strict';

// Shared behavior for the entire static website. No frameworks or backend needed.
const root = document.body.dataset.root || '';
const tours = window.RUTAS_TOURS || [];

// When an image isn't reachable (for example, offline), show its local SVG backup.
function imageFallback(image) {
  if (!image || image.dataset.fallbackReady === 'true') return;
  image.dataset.fallbackReady = 'true';
  const fallback = () => {
    if (!image.dataset.fallback || image.dataset.fallbackUsed === 'true') return;
    image.dataset.fallbackUsed = 'true';
    image.src = image.dataset.fallback;
  };
  image.addEventListener('error', fallback);
  if (image.complete && !image.naturalWidth) fallback();
}
document.querySelectorAll('img[data-fallback]').forEach(imageFallback);

// Consistent responsive navigation across all 9 pages.
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#site-nav');
if (menu && menuToggle) {
  const setMenu = (open) => {
    menu.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenu(false);
      menuToggle.focus();
    }
  });
  document.addEventListener('click', e => {
    if (menu.classList.contains('is-open') && !menu.contains(e.target) && !menuToggle.contains(e.target)) setMenu(false);
  });
  const wide = window.matchMedia('(min-width: 851px)');
  wide.addEventListener('change', e => { if (e.matches) setMenu(false); });
}

// Interactive catalog: used on the home page and the dedicated tours page.
const grid = document.querySelector('#tour-grid');
const filters = document.querySelector('#tour-filters');
const count = document.querySelector('#tour-count');
const dialog = document.querySelector('#tour-dialog');
let lastFocusedElement = null;

function createCard(tour) {
  const article = document.createElement('article');
  article.className = 'tour-card';

  const imageWrap = document.createElement('div');
  imageWrap.className = 'card-image-wrap';
  const imageLink = document.createElement('a');
  imageLink.className = 'card-image-link';
  imageLink.href = `${root}tours/${tour.id}.html`;
  imageLink.setAttribute('aria-label', `Explore ${tour.name}`);
  const image = document.createElement('img');
  image.className = 'card-image';
  image.src = tour.image;
  image.dataset.fallback = `${root}assets/images/${tour.fallback}`;
  image.alt = tour.alt;
  image.loading = 'lazy';
  image.decoding = 'async';
  imageFallback(image);
  imageLink.append(image);
  const tag = document.createElement('span');
  tag.className = 'card-category';
  tag.textContent = tour.label;
  imageWrap.append(imageLink, tag);

  const content = document.createElement('div');
  content.className = 'card-content';
  const title = document.createElement('h3');
  const titleLink = document.createElement('a');
  titleLink.href = `${root}tours/${tour.id}.html`;
  titleLink.textContent = tour.name;
  title.append(titleLink);
  const teaser = document.createElement('p');
  teaser.className = 'card-description';
  teaser.textContent = tour.teaser;
  const meta = document.createElement('p');
  meta.className = 'card-meta';
  meta.textContent = `${tour.duration}  ·  ${tour.difficulty}`;
  const bottom = document.createElement('div');
  bottom.className = 'card-bottom';
  const price = document.createElement('span');
  price.className = 'card-price';
  price.innerHTML = `<small>From / person</small>$${tour.price} <span class="sr-only">USD</span>`;

  if (dialog) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'card-link';
    button.dataset.id = tour.id;
    button.textContent = 'Quick details →';
    button.setAttribute('aria-label', `Quick details for ${tour.name}`);
    bottom.append(price, button);
  } else {
    const link = document.createElement('a');
    link.href = `${root}tours/${tour.id}.html`;
    link.className = 'card-link';
    link.textContent = 'View tour →';
    bottom.append(price, link);
  }
  content.append(title, teaser, meta, bottom);
  article.append(imageWrap, content);
  return article;
}

if (grid) {
  function renderTours(category = 'all') {
    const matches = category === 'all' ? tours : tours.filter(t => t.category === category);
    grid.replaceChildren(...matches.map(createCard));
    if (count) count.textContent = `${matches.length} ${matches.length === 1 ? 'tour' : 'tours'}`;
  }
  renderTours();

  if (filters) filters.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (!button || !filters.contains(button)) return;
    filters.querySelectorAll('button[data-filter]').forEach(filterButton => {
      const active = filterButton === button;
      filterButton.classList.toggle('is-active', active);
      filterButton.setAttribute('aria-pressed', String(active));
    });
    renderTours(button.dataset.filter);
  });

  if (dialog) {
    grid.addEventListener('click', event => {
      const button = event.target.closest('button[data-id]');
      if (!button) return;
      const tour = tours.find(item => item.id === button.dataset.id);
      if (!tour) return;
      lastFocusedElement = document.activeElement;
      const image = dialog.querySelector('#dialog-image');
      image.dataset.fallbackUsed = 'false';
      image.dataset.fallback = `${root}assets/images/${tour.fallback}`;
      image.src = tour.image;
      image.alt = tour.alt;
      imageFallback(image);
      dialog.querySelector('#dialog-category').textContent = tour.label.toUpperCase();
      dialog.querySelector('#dialog-title').textContent = tour.name;
      dialog.querySelector('#dialog-description').textContent = tour.description;
      dialog.querySelector('#dialog-duration').textContent = tour.duration;
      dialog.querySelector('#dialog-difficulty').textContent = tour.difficulty;
      dialog.querySelector('#dialog-price').textContent = `$${tour.price}`;
      dialog.querySelector('#dialog-full-link').href = `${root}tours/${tour.id}.html`;
      dialog.querySelector('#dialog-contact').href = `${root}contact.html?tour=${tour.id}`;
      dialog.showModal();
      dialog.querySelector('#dialog-close').focus();
    });
    dialog.querySelector('#dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { if (lastFocusedElement?.isConnected) lastFocusedElement.focus(); });
  }
}

// The same validation is reused in the home and contact forms.
const form = document.querySelector('#contact-form');
if (form) {
  const status = form.querySelector('#form-status');
  const inputs = ['full-name', 'email', 'message'].map(id => form.querySelector('#' + id));
  const errors = {'full-name': 'name-error', email: 'email-error', message: 'message-error'};
  const selectTour = form.querySelector('#tour');
  const requestedTour = new URLSearchParams(window.location.search).get('tour');
  if (selectTour && requestedTour && tours.some(t => t.id === requestedTour)) {
    selectTour.value = requestedTour;
  }
  function messageFor(input) {
    const value = input.value.trim();
    if (!value) return 'This field is required.';
    if (input.id === 'full-name' && value.length < 2) return 'Please enter at least 2 characters.';
    if (input.id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address.';
    if (input.id === 'message' && value.length < 10) return 'Please enter at least 10 characters.';
    return '';
  }
  function validate(input) {
    const error = messageFor(input);
    input.setAttribute('aria-invalid', String(Boolean(error)));
    form.querySelector('#' + errors[input.id]).textContent = error;
    return !error;
  }
  inputs.forEach(input => {
    input.addEventListener('blur', () => validate(input));
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') validate(input);
      status.textContent = '';
      status.className = 'form-status';
    });
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const valid = inputs.map(validate).every(Boolean);
    if (!valid) {
      status.textContent = 'Please review the highlighted fields.';
      status.className = 'form-status error';
      inputs.find(input => input.getAttribute('aria-invalid') === 'true')?.focus();
      return;
    }
    status.textContent = 'Your message is valid. This demo does not send or store any information.';
    status.className = 'form-status success';
    form.reset();
    inputs.forEach(input => input.setAttribute('aria-invalid', 'false'));
  });
}

document.querySelectorAll('.year, #year').forEach(element => {
  element.textContent = new Date().getFullYear();
});
