/* =========================================================
   BELTRON (BSEDC) — site interactions
   ========================================================= */

// ===== Mobile nav toggle + backdrop =====
(function () {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (!toggle || !links) return;

  // backdrop
  let backdrop = document.querySelector('.nav-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    document.body.appendChild(backdrop);
  }
  const close = () => { links.classList.remove('open'); backdrop.classList.remove('show'); };
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    backdrop.classList.toggle('show', open);
  });
  backdrop.addEventListener('click', close);

  // Mobile: tapping a parent item with a dropdown toggles the submenu
  links.querySelectorAll('.nav-item > a').forEach(a => {
    a.addEventListener('click', (e) => {
      if (window.matchMedia('(max-width:820px)').matches) {
        const item = a.parentElement;
        if (item.querySelector('.dropdown')) {
          e.preventDefault();
          item.classList.toggle('open');
        }
      }
    });
  });

  // Close after clicking a real link
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      if (!a.closest('.nav-item') || !a.parentElement.classList.contains('nav-item') || a.closest('.dropdown')) {
        close();
      }
    });
  });
})();

// ===== Sticky header shadow on scroll =====
(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// ===== Scroll reveal =====
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
})();

// ===== Animated counters =====
(function () {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const run = (el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const dur = 1400;
    let start = null;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = (target % 1 === 0 ? Math.round(val) : val.toFixed(1)) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.5 });
  counters.forEach(c => io.observe(c));
})();

// ===== Project filter chips =====
(function () {
  const chips = document.querySelectorAll('.chip');
  const items = document.querySelectorAll('[data-cat]');
  if (!chips.length || !items.length) return;
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const f = chip.dataset.filter;
      items.forEach(it => {
        const show = f === 'all' || it.dataset.cat === f;
        it.style.display = show ? '' : 'none';
      });
    });
  });
})();

// ===== Contact form (demo handler) =====
function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const alert = document.getElementById('formAlert');
  if (alert) {
    alert.classList.add('show');
    alert.textContent = '✅ Thank you! Your enquiry has been received. Our team will contact you within one business day.';
  }
  form.reset();
  if (alert) alert.scrollIntoView({ behavior: 'smooth', block: 'center' });
  return false;
}

// ===== Footer year =====
(function () {
  const y = document.querySelectorAll('[data-year]');
  // 2026 is fixed in markup; this keeps it current if rendered later
  y.forEach(el => { if (!el.textContent.trim()) el.textContent = '2026'; });
})();
