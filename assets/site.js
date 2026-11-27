const WHATSAPP_NUMBER = '919893971202'; // enquiry number
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Header and mobile menu */
const toggle = $('#menu-toggle');
const menu = $('#mobile-nav');
function setMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
toggle.addEventListener('click', () => setMenu(menu.hidden));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); } });
matchMedia('(min-width: 1180px)').addEventListener('change', () => setMenu(false));
$('#copyright-year').textContent = new Date().getFullYear();

/* Gentle reveal on scroll */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((list) => list.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.05 });
  $$('.reveal').forEach((el) => io.observe(el));
} else $$('.reveal').forEach((el) => el.classList.add('in'));

/* Forms: validate, then open WhatsApp with a formatted message */
const today = new Date().toLocaleDateString('en-CA');
$$('input[type="date"]').forEach((i) => { i.min = today; });
$$('[data-min-month]').forEach((i) => { i.min = today.slice(0, 7); });

function cleanMobile(v) {
  let n = v.replace(/[\s()-]/g, '').replace(/^\+91/, '');
  if (n.length === 12 && n.startsWith('91')) n = n.slice(2);
  if (n.length === 11 && n.startsWith('0')) n = n.slice(1);
  return /^[6-9]\d{9}$/.test(n) ? n : null;
}
function problem(el) {
  const v = el.value.trim();
  const label = el.labels[0].firstChild.textContent.trim().toLowerCase();
  if (el.validity.badInput) return `Enter a valid ${label}.`;
  if (el.required && !v) return el.tagName === 'SELECT' ? `Choose an option for ${label}.` : `Enter the ${label}.`;
  if (v && el.hasAttribute('data-mobile') && !cleanMobile(v)) return 'Enter a 10-digit Indian mobile number.';
  if (v && el.min && (el.type === 'date' || el.type === 'month') && v < el.min) return 'Choose today or a later date.';
  if (v && el.type === 'number' && !el.validity.valid) return 'Enter a whole number of 1 or more.';
  return '';
}
function check(el) {
  const message = el.disabled ? '' : problem(el);
  const out = $('#' + el.id + '-error');
  out.textContent = message;
  out.hidden = !message;
  el.toggleAttribute('aria-invalid', Boolean(message));
  if (message) el.setAttribute('aria-describedby', out.id); else el.removeAttribute('aria-describedby');
  return !message;
}
const pretty = (el) => {
  const v = el.value.trim();
  if (!v) return '';
  if (el.hasAttribute('data-mobile')) return cleanMobile(v);
  if (el.type === 'date') return v.split('-').reverse().join('-');
  if (el.type === 'month') return new Date(v + '-01T00:00').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  return v;
};
$$('form[data-wa]').forEach((form) => {
  const button = $('button[type="submit"]', form);
  const status = $('.status', form);
  const controls = () => $$('input, select, textarea', form);
  let busy = false;
  controls().forEach((el) => ['input', 'change'].forEach((n) => el.addEventListener(n, () => {
    if (el.hasAttribute('aria-invalid')) check(el);
    status.hidden = true;
  })));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (busy) return;
    const bad = controls().filter((el) => !check(el));
    if (bad.length) { bad[0].focus(); return; }
    busy = true;
    button.disabled = true;
    const label = button.textContent;
    button.textContent = 'Opening WhatsApp…';
    const lines = controls().filter((el) => !el.disabled && pretty(el)).map((el) => `*${el.name}:* ${pretty(el)}`);
    const text = [`*Mathur Tour & Travels*`, form.dataset.wa, '', ...lines].join('\n');
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    $('a', status).href = url;
    window.open(url, '_blank', 'noopener');
    status.hidden = false;
    setTimeout(() => { busy = false; button.disabled = false; button.textContent = label; }, 4000);
  });
});

/* Contact form: show only the fields that suit the chosen service */
const service = $('#f-service-required');
if (service) {
  const rules = { // [pickup, destination label, people label]  null = hidden
    'Local Car Rental': ['Pickup location', 'Destination', 'Number of passengers'],
    'Outstation Travel': ['Pickup location', 'Destination', 'Number of passengers'],
    'Railway Pickup & Drop': ['Pickup location', 'Drop location', 'Number of passengers'],
    'Airport Transfer': ['Pickup location', 'Drop location', 'Number of passengers'],
    'Group Tour': ['Pickup location', 'Destination', 'Number of travellers'],
    'Wedding Transportation': ['Pickup location', 'Venue', 'Number of guests'],
    'Vintage Wedding Car': [null, 'Venue', 'Number of guests'],
    'DJ / Groom Entry': [null, 'Venue', 'Number of guests'],
    'Wedding SFX': [null, 'Venue', 'Number of guests'],
    'Other': [null, 'Destination / venue', null]
  };
  const names = ['pickup', 'destination', 'people'];
  const apply = () => {
    const rule = rules[service.value] || ['Pickup location', 'Destination / venue', 'Number of passengers or guests'];
    names.forEach((key, i) => {
      const el = $('#f-' + key);
      const wrap = $(`[data-field="f-${key}"]`);
      wrap.hidden = el.disabled = rule[i] === null;
      el.required = service.value !== 'Other';
      if (rule[i]) {
        el.name = rule[i];
        el.labels[0].innerHTML = rule[i] + (el.required ? '' : ' <small>(optional)</small>');
      }
      if (el.disabled) check(el);
    });
  };
  service.addEventListener('change', apply);
  const q = new URLSearchParams(location.search);
  if ([...service.options].some((o) => o.value === q.get('service'))) service.value = q.get('service');
  apply();
  if (q.get('destination')) $('#f-destination').value = q.get('destination').slice(0, 120);
  if (q.get('vehicle')) $('#f-additional-requirements').value = 'Preferred vehicle: ' + q.get('vehicle').slice(0, 30);
}

/* Trip cards choose the destination in the registration form */
$$('[data-trip]').forEach((a) => a.addEventListener('click', () => {
  const s = $('#f-preferred-destination'); s.value = a.dataset.trip; check(s);
}));

/* Gallery filters and image viewer */
const box = $('#lightbox');
if (box) {
  const filters = $$('[data-filter]');
  const shots = $$('.shot');
  let current = null;
  filters.forEach((b) => b.addEventListener('click', () => {
    filters.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    shots.forEach((f) => { f.hidden = b.dataset.filter !== 'all' && f.dataset.cat !== b.dataset.filter; });
    $('#gallery-empty').hidden = shots.some((f) => !f.hidden);
  }));
  const show = (shot) => {
    current = shot;
    const img = $('img', box);
    img.src = $('button', shot).dataset.full;
    img.alt = $('img', shot).alt;
    $('p', box).textContent = `${$('strong', shot).textContent}: ${$('span', shot).textContent}`;
  };
  const step = (d) => {
    const visible = shots.filter((f) => !f.hidden);
    show(visible[(visible.indexOf(current) + d + visible.length) % visible.length]);
  };
  shots.forEach((f) => $('button', f).addEventListener('click', () => { show(f); box.showModal(); }));
  $$('[data-step]', box).forEach((b) => b.addEventListener('click', () => step(Number(b.dataset.step))));
  $('[data-close]', box).addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
}


/* Site-wide motion polish: scroll progress, staggered reveals and gentle pointer drift */
document.documentElement.classList.add('motion-ready');
const progressBar = document.querySelector('#motion-progress span');
let progressQueued = false;
const updateProgress = () => {
  if (!progressBar) return;
  const max = document.documentElement.scrollHeight - innerHeight;
  const amount = max > 0 ? scrollY / max : 0;
  progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, amount))})`;
  progressQueued = false;
};
addEventListener('scroll', () => {
  if (!progressQueued) {
    progressQueued = true;
    requestAnimationFrame(updateProgress);
  }
}, { passive: true });
updateProgress();

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  const motionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      motionObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
  document.querySelectorAll('.reveal:not(.in)').forEach((el, index) => {
    el.style.setProperty('--reveal-order', index % 5);
    motionObserver.observe(el);
  });
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
}

/* Small pointer parallax on the hero art; disabled for touch and reduced-motion users */
if (!reduceMotion && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.hero-visual').forEach((visual) => {
    let frame = 0;
    visual.addEventListener('pointermove', (event) => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = visual.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        visual.style.setProperty('--pointer-x', `${x * 8}px`);
        visual.style.setProperty('--pointer-y', `${y * 8}px`);
      });
    });
    visual.addEventListener('pointerleave', () => {
      visual.style.setProperty('--pointer-x', '0px');
      visual.style.setProperty('--pointer-y', '0px');
    });
  });
}
