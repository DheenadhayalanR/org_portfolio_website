/* ══════════════════════════════════════════════════════════
   LINGO BROZ — main.js
   Full interactivity: Navbar scroll, mobile drawer,
   scroll reveal, stat counter, service pills, form validation,
   marquee pause-on-hover, smooth anchor nav.
══════════════════════════════════════════════════════════ */

'use strict';

/* ── Helpers ────────────────────────────────────────────── */
const qs  = (sel, ctx = document) => ctx.querySelector(sel);
const qsa = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ══════════════════════════════════════════════════════════
   1. NAVBAR — scroll state + active link highlight
══════════════════════════════════════════════════════════ */
(function initNavbar() {
  const navbar = qs('#navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active section tracking
  const sections = qsa('section[id]');
  const navLinks = qsa('.nav-link');

  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            link.classList.toggle('active', href === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach(s => sectionObserver.observe(s));
})();

/* ══════════════════════════════════════════════════════════
   2. MOBILE DRAWER
══════════════════════════════════════════════════════════ */
(function initMobileNav() {
  const hamburger  = qs('#hamburger');
  const mobileNav  = qs('#mobile-nav');
  const mobileLinks = qsa('.mobile-nav-link');
  if (!hamburger || !mobileNav) return;

  let open = false;

  function setOpen(state) {
    open = state;
    hamburger.classList.toggle('open', open);
    mobileNav.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
    mobileNav.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  hamburger.addEventListener('click', () => setOpen(!open));

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => setOpen(false));
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && open) setOpen(false);
  });

  // Close on outside click
  mobileNav.addEventListener('click', e => {
    if (e.target === mobileNav) setOpen(false);
  });
})();

/* ══════════════════════════════════════════════════════════
   3. SMOOTH ANCHOR NAVIGATION
══════════════════════════════════════════════════════════ */
(function initSmoothNav() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const navH = (document.querySelector('#navbar')?.offsetHeight || 72);
      const top  = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ══════════════════════════════════════════════════════════
   4. SCROLL REVEAL
══════════════════════════════════════════════════════════ */
(function initReveal() {
  const els = qsa('.reveal-up, .hero-eyebrow');
  if (!els.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -80px 0px', threshold: 0.1 }
  );

  els.forEach(el => observer.observe(el));
})();

/* ══════════════════════════════════════════════════════════
   5. ANIMATED STAT COUNTERS
══════════════════════════════════════════════════════════ */
(function initCounters() {
  const counters = qsa('.stat-number[data-target]');
  if (!counters.length) return;

  const easeOut = t => 1 - Math.pow(1 - t, 3);

  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const start    = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      el.textContent = Math.round(easeOut(progress) * target);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(c => observer.observe(c));
})();

/* ══════════════════════════════════════════════════════════
   6. MARQUEE — additional JS control (reverse on key)
══════════════════════════════════════════════════════════ */
(function initMarquee() {
  const track = qs('.marquee-track');
  if (!track) return;
  // CSS handles animation; JS adds interactivity
  track.addEventListener('mouseenter', () => {
    track.style.animationPlayState = 'paused';
  });
  track.addEventListener('mouseleave', () => {
    track.style.animationPlayState = 'running';
  });
})();

/* ══════════════════════════════════════════════════════════
   7. SERVICE PILLS (interactive toggle)
══════════════════════════════════════════════════════════ */
(function initServicePills() {
  const pills       = qsa('.service-pill');
  const hiddenInput = qs('#selected-services');
  if (!pills.length || !hiddenInput) return;

  const selected = new Set();

  pills.forEach(pill => {
    pill.setAttribute('role', 'checkbox');
    pill.setAttribute('aria-checked', 'false');

    pill.addEventListener('click', () => {
      const val = pill.dataset.value;
      if (selected.has(val)) {
        selected.delete(val);
        pill.classList.remove('selected');
        pill.setAttribute('aria-checked', 'false');
      } else {
        selected.add(val);
        pill.classList.add('selected');
        pill.setAttribute('aria-checked', 'true');
      }
      hiddenInput.value = [...selected].join(', ');
    });

    // Keyboard support
    pill.addEventListener('keydown', e => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        pill.click();
      }
    });
  });
})();

/* ══════════════════════════════════════════════════════════
   8. CONTACT FORM — validation + submission
══════════════════════════════════════════════════════════ */
(function initContactForm() {
  const form       = qs('#contact-form');
  const successEl  = qs('#form-success');
  const resetBtn   = qs('#reset-form');
  const submitBtn  = qs('#submit-btn');
  if (!form) return;

  const rules = {
    'full-name':      { required: true, minLen: 2,   errId: 'err-name',    label: 'Full name' },
    'work-email':     { required: true, isEmail: true, errId: 'err-email', label: 'Work email' },
    'project-details':{ required: true, minLen: 20,  errId: 'err-details', label: 'Project details' },
  };

  function showError(id, msg) {
    const el = qs(`#${id}`);
    if (el) el.textContent = msg;
  }
  function clearError(id) {
    const el = qs(`#${id}`);
    if (el) el.textContent = '';
  }
  function markField(fieldId, hasError) {
    const el = qs(`#${fieldId}`);
    if (el) el.classList.toggle('error', hasError);
  }

  function validate() {
    let valid = true;
    Object.entries(rules).forEach(([fieldId, rule]) => {
      const el    = qs(`#${fieldId}`);
      const val   = el ? el.value.trim() : '';
      let err     = '';

      if (rule.required && !val) {
        err = `${rule.label} is required.`;
      } else if (rule.minLen && val.length < rule.minLen) {
        err = `${rule.label} must be at least ${rule.minLen} characters.`;
      } else if (rule.isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        err = 'Please enter a valid email address.';
      }

      if (err) {
        showError(rule.errId, err);
        markField(fieldId, true);
        valid = false;
      } else {
        clearError(rule.errId);
        markField(fieldId, false);
      }
    });
    return valid;
  }

  // Live clear errors on input
  Object.keys(rules).forEach(id => {
    const el = qs(`#${id}`);
    if (el) {
      el.addEventListener('input', () => {
        clearError(rules[id].errId);
        markField(id, false);
      });
    }
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate()) return;

    // Simulate async submission
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
      form.style.display = 'none';
      successEl.classList.add('show');
      successEl.style.display = 'flex';
    }, 1400);
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      // Reset pills
      qsa('.service-pill').forEach(p => {
        p.classList.remove('selected');
        p.setAttribute('aria-checked', 'false');
      });
      const hiddenInput = qs('#selected-services');
      if (hiddenInput) hiddenInput.value = '';
      // Reset errors
      Object.values(rules).forEach(rule => clearError(rule.errId));
      // Show form, hide success
      form.style.display = 'flex';
      successEl.classList.remove('show');
      successEl.style.display = 'none';
    });
  }
})();

/* ══════════════════════════════════════════════════════════
   9. SERVICE ROW — cursor parallax tilt micro-interaction
══════════════════════════════════════════════════════════ */
(function initServiceRows() {
  const rows = qsa('.service-row');
  rows.forEach(row => {
    row.addEventListener('mousemove', e => {
      const rect   = row.getBoundingClientRect();
      const relX   = (e.clientX - rect.left) / rect.width;  // 0–1
      const offset = (relX - 0.5) * 6; // ±3px
      row.style.transform = `translateX(${offset}px)`;
    });
    row.addEventListener('mouseleave', () => {
      row.style.transform = '';
    });
  });
})();

/* ══════════════════════════════════════════════════════════
   10. PRODUCT CARDS — hover glow spotlight
══════════════════════════════════════════════════════════ */
(function initProductCards() {
  const cards = qsa('.product-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x    = e.clientX - rect.left;
      const y    = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
})();

/* ══════════════════════════════════════════════════════════
   11. NAV ACTIVE LINK STYLES (CSS injection)
══════════════════════════════════════════════════════════ */
(function injectActiveStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .nav-link.active { color: var(--text-primary); }
    .nav-link.active::after { width: 60%; }
    .product-card::after {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(300px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(123,94,248,0.06), transparent 70%);
      border-radius: inherit;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.3s;
    }
    .product-card:hover::after { opacity: 1; }
    .product-card { position: relative; }
  `;
  document.head.appendChild(style);
})();

/* ══════════════════════════════════════════════════════════
   12. HERO PARALLAX (subtle)
══════════════════════════════════════════════════════════ */
(function initHeroParallax() {
  const glow = qs('.hero-glow');
  if (!glow) return;

  window.addEventListener('mousemove', e => {
    const mx = (e.clientX / window.innerWidth  - 0.5) * 20;
    const my = (e.clientY / window.innerHeight - 0.5) * 10;
    glow.style.transform = `translateX(calc(-50% + ${mx}px)) translateY(${my}px)`;
  }, { passive: true });
})();

/* ══════════════════════════════════════════════════════════
   13. PAGE LOAD — trigger hero eyebrow
══════════════════════════════════════════════════════════ */
(function initHeroLoad() {
  const heroEls = qsa('.hero .reveal-up, .hero-eyebrow');
  // Small delay so CSS transitions fire after paint
  requestAnimationFrame(() => {
    setTimeout(() => {
      heroEls.forEach(el => el.classList.add('visible'));
    }, 120);
  });
})();

/* ══════════════════════════════════════════════════════════
   14. FOOTER YEAR (auto-update)
══════════════════════════════════════════════════════════ */
(function updateYear() {
  const copy = qs('.footer-copy');
  if (!copy) return;
  const year = new Date().getFullYear();
  copy.textContent = `© ${year} LINGO BROZ. All rights reserved.`;
})();

console.log('%c L·LINGOBROZ ', 'background:#7b5ef8;color:#fff;font-weight:bold;padding:4px 8px;border-radius:4px;');
console.log('Website loaded. Technology, creativity & operations. In sync.');
