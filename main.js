// Mobile menu — instant toggle (no transition)
const toggle = document.querySelector('[data-menu-toggle]');
const menu = document.querySelector('[data-mobile-menu]');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.hidden;
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.innerHTML = open ? '<i class="bi bi-x-lg" aria-hidden="true"></i>' : '<i class="bi bi-list" aria-hidden="true"></i>';
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<i class="bi bi-list" aria-hidden="true"></i>';
  }));
}

// Scroll-spy
const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
['sweet-counter','bakery','fast-food','branches','gallery','order'].forEach(id => {
  const el = document.getElementById(id);
  if (el) spy.observe(el);
});

// Reveal on scroll
const revealer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealer.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealer.observe(el));

// FAQ accordion
document.querySelectorAll('.faq-item > button').forEach(btn => {
  btn.addEventListener('click', () => {
    const body = btn.nextElementSibling;
    const open = body.hidden;
    document.querySelectorAll('.faq-item').forEach(item => {
      item.querySelector('.faq-body').hidden = true;
      item.querySelector('button').setAttribute('aria-expanded', 'false');
      item.querySelector('button i').className = 'bi bi-plus-lg';
    });
    if (open) {
      body.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      btn.querySelector('i').className = 'bi bi-dash-lg';
    }
  });
});

// Lightbox gallery
const items = [...document.querySelectorAll('.g-item')];
const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('img');
const lbCap = lb.querySelector('figcaption');
let idx = 0;
function show(i) {
  idx = (i + items.length) % items.length;
  lbImg.src = items[idx].dataset.full;
  lbImg.alt = items[idx].querySelector('img').alt;
  lbCap.textContent = items[idx].dataset.caption;
}
items.forEach((item, i) => item.addEventListener('click', () => { show(i); lb.hidden = false; lb.querySelector('.lb-close').focus(); }));
lb.querySelector('.lb-close').addEventListener('click', () => { lb.hidden = true; });
lb.querySelector('.lb-prev').addEventListener('click', () => show(idx - 1));
lb.querySelector('.lb-next').addEventListener('click', () => show(idx + 1));
lb.addEventListener('click', e => { if (e.target === lb) lb.hidden = true; });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') lb.hidden = true;
  if (e.key === 'ArrowLeft') show(idx - 1);
  if (e.key === 'ArrowRight') show(idx + 1);
});
