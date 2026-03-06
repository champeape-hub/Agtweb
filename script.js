/* =====================================================
   AGT INSTITUTE — SHARED JAVASCRIPT v2
   ===================================================== */

// ── Navbar scroll + topbar offset ──────────────────────
(function() {
  const navbar = document.querySelector('.navbar');
  const topbar = document.querySelector('.topbar');
  function updateNav() {
    const scrollY = window.scrollY;
    const topH = topbar ? topbar.offsetHeight : 0;
    if (scrollY > topH + 20) {
      navbar.classList.add('solid');
      navbar.classList.remove('transparent');
    } else {
      navbar.classList.remove('solid');
      navbar.classList.add('transparent');
    }
  }
  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });
})();

// ── Mobile menu ─────────────────────────────────────────
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const hamburger = document.getElementById('hamburger');
  if (!menu) return;
  const isOpen = menu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

document.addEventListener('click', function(e) {
  const menu = document.getElementById('mobileMenu');
  const hamburger = document.getElementById('hamburger');
  if (!menu || !hamburger) return;
  if (!menu.contains(e.target) && !hamburger.contains(e.target) && menu.classList.contains('open')) {
    menu.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ── AOS (Animate On Scroll) ─────────────────────────────
(function() {
  const els = document.querySelectorAll('[data-aos]');
  if (!els.length) return;

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseInt(el.dataset.delay || 0);
        setTimeout(function() { el.classList.add('in'); }, delay);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(function(el) { observer.observe(el); });
})();

// ── Counter animation ───────────────────────────────────
function animateCounter(el, target, duration) {
  const start = performance.now();
  const isFloat = String(target).includes('.');
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = eased * target;
    el.textContent = isFloat
      ? current.toFixed(1)
      : Math.floor(current).toLocaleString() + (progress === 1 && el.dataset.suffix ? el.dataset.suffix : '');
    if (progress < 1) requestAnimationFrame(update);
    else {
      el.textContent = target.toLocaleString() + (el.dataset.suffix || '');
    }
  }
  requestAnimationFrame(update);
}

(function() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        const el = entry.target;
        animateCounter(el, parseFloat(el.dataset.count), 1800);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(function(c) { obs.observe(c); });
})();

// ── Contact form ────────────────────────────────────────
function submitForm() {
  const name   = document.getElementById('f-name');
  const phone  = document.getElementById('f-phone');
  const course = document.getElementById('f-course');
  const btn    = document.getElementById('f-submit');
  const success = document.getElementById('f-success');

  if (!name || !phone || !course) return;

  if (!name.value.trim() || !phone.value.trim() || !course.value) {
    [name, phone, course].forEach(function(f) {
      if (!f.value.trim() && f.tagName !== 'SELECT') {
        f.style.borderColor = '#e53e3e';
        setTimeout(function() { f.style.borderColor = ''; }, 2000);
      } else if (f.tagName === 'SELECT' && !f.value) {
        f.style.borderColor = '#e53e3e';
        setTimeout(function() { f.style.borderColor = ''; }, 2000);
      }
    });
    return;
  }

  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(function() {
    if (success) success.classList.add('show');
    btn.textContent = '✓ Inquiry Sent';
    btn.style.background = '#2d6a4f';
    btn.style.color = '#fff';
  }, 900);
}

// ── Course filter (courses page) ────────────────────────
function filterCourses(cat) {
  document.querySelectorAll('.filter-btn').forEach(function(b) { b.classList.remove('active'); });
  event.currentTarget.classList.add('active');

  const cats = document.querySelectorAll('.course-category');
  cats.forEach(function(c) {
    if (cat === 'all') {
      c.style.display = 'block';
    } else {
      c.style.display = c.dataset.cat === cat ? 'block' : 'none';
    }
  });
}

// ── Smooth scroll for hash links ────────────────────────
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('a[href*="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      const href = link.getAttribute('href');
      if (!href || !href.includes('#')) return;
      const id = href.split('#')[1];
      const target = document.getElementById(id);
      if (target && href.startsWith('#')) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
