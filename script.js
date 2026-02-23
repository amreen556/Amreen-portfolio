// Amreen's Portfolio Interactions
// - Theme toggle (light/dark)
// - Mobile nav toggle
// - Scroll reveal
// - Parallax on hero decorations
// - Contact form validation with mailto fallback

(function () {
  const doc = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const navToggle = document.querySelector('.nav__toggle');
  const navList = document.getElementById('nav-list');
  const yearEl = document.getElementById('year');


  // Set current year
  yearEl.textContent = new Date().getFullYear();


  // Theme toggle - default to light mode
  const saved = localStorage.getItem('theme');

  if (saved) {
    doc.setAttribute('data-theme', saved);
    themeToggle.textContent = saved === 'dark' ? '☀️' : '🌙';
  } else {
    // Default to light mode
    doc.setAttribute('data-theme', 'light');
    themeToggle.textContent = '🌙';
  }

  themeToggle.addEventListener('click', () => {
    const isDark = doc.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    doc.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
    themeToggle.setAttribute('aria-pressed', String(next === 'dark'));
  });


  // Mobile nav
  navToggle.addEventListener('click', () => {
    const open = navList.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(open));
    navList.setAttribute('aria-expanded', String(open));
  });


  // Scroll reveal
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    }
  }, { threshold: 0.12 });

  document.querySelectorAll('.section, .card, .stat, .skill').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });


  // Parallax effect on hero decorations (subtle)
  const decor1 = document.querySelector('.decor--1');
  const decor2 = document.querySelector('.decor--2');

  window.addEventListener('mousemove', (e) => {
    const { innerWidth: w, innerHeight: h } = window;
    const x = (e.clientX - w / 2) / w; // -0.5..0.5
    const y = (e.clientY - h / 2) / h;

    decor1.style.transform = `translate(${x * 10}px, ${y * 8}px)`;
    decor2.style.transform = `translate(${x * -12}px, ${y * -10}px)`;
  });


  // Contact form validation and mailto fallback
  const form = document.getElementById('contact-form');
  const statusEl = document.querySelector('.form__status');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name');
    const email = data.get('email');
    const message = data.get('message');

    // Simple validation
    if (!name || !email || !message) {
      statusEl.textContent = 'Please fill out all fields.';
      return;
    }

    // mailto: fallback
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:amreen@example.com?subject=${subject}&body=${body}`;
    statusEl.textContent = 'Opening your mail app…';
  });

})();
