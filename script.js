/* =========================================================
   ADARSH UPADHYAY — PORTFOLIO SCRIPT
   Vanilla JS only. Organized by feature.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileNav();
  initSmoothScrollActiveNav();
  initScrollReveal();
  initSkillBars();
  initTerminalTyping();
  initProjectFilters();
  initContactForm();
  initBackToTop();
  initFooterYear();
});

/* ---------- Theme toggle (dark / light) ---------- */
function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');

  // In-memory preference only (no localStorage per artifact rules,
  // but this is a static site — localStorage is fine to enable outside sandboxes).
  let theme = 'dark';

  const apply = (t) => {
    theme = t;
    if (t === 'light') {
      root.setAttribute('data-theme', 'light');
    } else {
      root.removeAttribute('data-theme');
    }
  };

  apply(theme);

  toggleBtn.addEventListener('click', () => {
    apply(theme === 'dark' ? 'light' : 'dark');
  });
}

/* ---------- Mobile hamburger nav ---------- */
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------- Active nav link on scroll ---------- */
function initSmoothScrollActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const setActive = (id) => {
    navLinks.forEach(link => {
      link.classList.toggle('active-link', link.dataset.section === id);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActive(entry.target.id);
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(section => observer.observe(section));
}

/* ---------- Scroll reveal animations ---------- */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));
}

/* ---------- Animated skill bars ---------- */
function initSkillBars() {
  const bars = document.querySelectorAll('.bar-fill');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const level = el.dataset.level || 0;
        el.style.width = level + '%';
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.4 });

  bars.forEach(bar => observer.observe(bar));
}

/* ---------- Terminal typing effect (hero signature element) ---------- */
function initTerminalTyping() {
  const lines = document.querySelectorAll('#terminalBody .typed');
  if (!lines.length) return;

  let lineIndex = 0;

  function typeLine() {
    if (lineIndex >= lines.length) return;
    const el = lines[lineIndex];
    const text = el.dataset.text || '';
    let charIndex = 0;

    const interval = setInterval(() => {
      el.textContent = text.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex >= text.length) {
        clearInterval(interval);
        lineIndex++;
        setTimeout(typeLine, 350);
      }
    }, 38);
  }

  // Start typing once the hero terminal scrolls into view
  const terminal = document.querySelector('.hero-terminal');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        typeLine();
        obs.disconnect();
      }
    });
  }, { threshold: 0.3 });
  observer.observe(terminal);
}

/* ---------- Project filtering ---------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active-filter'));
      btn.classList.add('active-filter');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.cat === filter;
        card.style.display = match ? '' : 'none';
      });
    });
  });
}

/* ---------- Contact form validation ---------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const status = document.getElementById('formStatus');
  const fields = {
    name: document.getElementById('cf-name'),
    email: document.getElementById('cf-email'),
    subject: document.getElementById('cf-subject'),
    message: document.getElementById('cf-message'),
  };

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(fieldKey, message) {
    const field = fields[fieldKey];
    const errorEl = document.getElementById('err-' + fieldKey);
    field.closest('.form-row').classList.add('invalid');
    errorEl.textContent = message;
  }

  function clearError(fieldKey) {
    const field = fields[fieldKey];
    const errorEl = document.getElementById('err-' + fieldKey);
    field.closest('.form-row').classList.remove('invalid');
    errorEl.textContent = '';
  }

  function validate() {
    let valid = true;

    if (!fields.name.value.trim()) {
      showError('name', 'Please enter your name.');
      valid = false;
    } else {
      clearError('name');
    }

    if (!fields.email.value.trim()) {
      showError('email', 'Please enter your email.');
      valid = false;
    } else if (!emailPattern.test(fields.email.value.trim())) {
      showError('email', 'Please enter a valid email address.');
      valid = false;
    } else {
      clearError('email');
    }

    if (!fields.subject.value.trim()) {
      showError('subject', 'Please enter a subject.');
      valid = false;
    } else {
      clearError('subject');
    }

    if (!fields.message.value.trim()) {
      showError('message', 'Please write a message.');
      valid = false;
    } else if (fields.message.value.trim().length < 10) {
      showError('message', 'Message should be at least 10 characters.');
      valid = false;
    } else {
      clearError('message');
    }

    return valid;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validate()) {
      status.textContent = 'Please fix the highlighted fields.';
      status.className = 'form-status mono bad';
      return;
    }

    // NOTE: No backend is connected. This only simulates a submission.
    // To actually send messages, integrate a service like Formspree or EmailJS.
    status.textContent = 'Message ready — connect a backend/email service to actually send it.';
    status.className = 'form-status mono ok';
    form.reset();
  });

  // Clear individual field errors as the user types
  Object.keys(fields).forEach(key => {
    fields[key].addEventListener('input', () => clearError(key));
  });
}

/* ---------- Back to top button ---------- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------- Dynamic copyright year ---------- */
function initFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}
