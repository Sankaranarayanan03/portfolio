/* ============================================================
   PORTFOLIO JAVASCRIPT
   Interactions, animations, typing effect, scroll spy
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Theme Toggle (Day / Night Mode) ---- */
  const themeToggle = document.getElementById('theme-toggle');
  const html        = document.documentElement;

  // Apply saved theme or system preference on load
  const savedTheme  = localStorage.getItem('portfolio-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initTheme   = savedTheme || (prefersDark ? 'dark' : 'light');
  if (initTheme === 'light') html.setAttribute('data-theme', 'light');

  themeToggle.addEventListener('click', () => {
    const isLight = html.getAttribute('data-theme') === 'light';
    const next    = isLight ? 'dark' : 'light';

    // Apply spin animation
    themeToggle.classList.add('spinning');
    themeToggle.addEventListener('animationend', () => {
      themeToggle.classList.remove('spinning');
    }, { once: true });

    // Switch theme
    if (next === 'light') {
      html.setAttribute('data-theme', 'light');
    } else {
      html.removeAttribute('data-theme');
    }
    localStorage.setItem('portfolio-theme', next);
  });

  /* ---- Navbar scroll effect ---- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    updateActiveNavLink();
  }, { passive: true });

  /* ---- Hamburger menu ---- */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  /* ---- Active nav link on scroll ---- */
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNavLink() {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');
      const link   = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (link) {
        link.classList.toggle('active', scrollY >= top && scrollY < top + height);
      }
    });
  }

  /* ---- Typing effect ---- */
  const roles = [
    'Full Stack Developer',
    'Python Enthusiast',
    'AI Explorer',
    'Problem Solver',
    'B.Tech IT Student',
  ];
  const typingEl = document.getElementById('typing-text');
  let   roleIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const current = roles[roleIdx];
    if (!deleting) {
      typingEl.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 2000);
        return;
      }
    } else {
      typingEl.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting  = false;
        roleIdx   = (roleIdx + 1) % roles.length;
      }
    }
    setTimeout(type, deleting ? 60 : 90);
  }
  type();

  /* ---- Particle animation in hero ---- */
  const particleContainer = document.getElementById('hero-particles');
  const colours = ['#8b5cf6', '#06b6d4', '#ec4899', '#a78bfa', '#22d3ee'];

  function createParticle() {
    const p   = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 4 + 2;
    const x    = Math.random() * 100;
    const dur  = Math.random() * 10 + 8;
    const delay = Math.random() * 5;
    const clr  = colours[Math.floor(Math.random() * colours.length)];
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}%;
      background: ${clr};
      box-shadow: 0 0 ${size * 2}px ${clr};
      animation-duration: ${dur}s;
      animation-delay: ${delay}s;
    `;
    particleContainer.appendChild(p);
    setTimeout(() => p.remove(), (dur + delay) * 1000);
  }

  // Spawn particles periodically
  for (let i = 0; i < 15; i++) createParticle();
  setInterval(createParticle, 800);

  /* ---- Scroll-triggered animations ---- */
  const animObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  document.querySelectorAll('.animate-on-scroll').forEach(el => animObserver.observe(el));

  /* ---- Skill bar animation ---- */
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.skill-fill').forEach(fill => {
            const w = fill.style.width;
            fill.style.width = '0';
            setTimeout(() => { fill.style.width = w; }, 200);
          });
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  document.querySelectorAll('.skill-category').forEach(cat => skillObserver.observe(cat));

  /* ---- Contact form ---- */
  const contactForm = document.getElementById('contact-form');
  const toast       = document.getElementById('toast-notification');
  const toastMsg    = document.getElementById('toast-msg');

  function showToast(msg, isError = false) {
    toastMsg.textContent = msg;
    toast.querySelector('.toast-icon').textContent = isError ? '❌' : '✅';
    toast.style.borderColor = isError ? 'rgba(239,68,68,0.4)' : 'rgba(34,197,94,0.3)';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
  }

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('form-submit');
    btn.disabled = true;
    btn.querySelector('span').textContent = 'Sending…';

    // Simulate sending (replace with real fetch/EmailJS call)
    setTimeout(() => {
      showToast('Message sent! I\'ll get back to you soon. 🚀');
      contactForm.reset();
      btn.disabled = false;
      btn.querySelector('span').textContent = 'Send Message';
    }, 1200);
  });

  /* ---- Smooth nav link scroll ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = document.getElementById('navbar').offsetHeight;
        const top    = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---- Number counter animation for stats ---- */
  function animateCounter(el, target, suffix = '') {
    const start  = 0;
    const dur    = 1500;
    const step   = 16;
    const steps  = dur / step;
    let   current = start;

    const timer = setInterval(() => {
      current += target / steps;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + suffix;
    }, step);
  }

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const nums = entry.target.querySelectorAll('.stat-number');
          nums.forEach(num => {
            const raw = num.textContent;
            const value  = parseFloat(raw);
            const suffix = raw.replace(/[0-9.]/g, '');
            animateCounter(num, value, suffix);
          });
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);

  /* ---- Cursor-following glow on project cards ---- */
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x    = ((e.clientX - rect.left) / rect.width)  * 100;
      const y    = ((e.clientY - rect.top)  / rect.height) * 100;
      card.style.setProperty('--mouse-x', `${x}%`);
      card.style.setProperty('--mouse-y', `${y}%`);
    });
  });

  /* ---- Initial call ---- */
  updateActiveNavLink();

});
