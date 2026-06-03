/* ============================================
   PERSONAL PORTFOLIO — INTERACTIVE ENGINE
   Vanilla ES6+ — Zero dependencies
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ---- Initialize ----
  initTheme();
  initNavigation();
  initScrollAnimations();
  initTypingAnimation();
  initSkillBars();
  initProjectFilters();
  initContactForm();
  initBackToTop();
  initActiveSection();
});

/* ============================================
   THEME TOGGLE (Dark / Light)
   ============================================ */
function initTheme() {
  const toggle = document.getElementById('theme-toggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  // Load saved preference or use system preference
  const saved = localStorage.getItem('portfolio-theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
  } else {
    document.documentElement.setAttribute('data-theme', prefersDark.matches ? 'dark' : 'light');
  }

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });

  // Listen for system preference changes
  prefersDark.addEventListener('change', (e) => {
    if (!localStorage.getItem('portfolio-theme')) {
      document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
  });
}

/* ============================================
   NAVIGATION
   ============================================ */
function initNavigation() {
  const nav = document.querySelector('.nav');
  const hamburger = document.querySelector('.nav__hamburger');
  const links = document.querySelector('.nav__links');
  const overlay = document.querySelector('.nav__overlay');
  const navLinks = document.querySelectorAll('.nav__link');

  // Scroll effect — add shadow
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }, { passive: true });

  // Mobile hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    links.classList.toggle('open');
    overlay.classList.toggle('active');
    document.body.style.overflow = links.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile nav on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      links.classList.remove('open');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Close on overlay click
  overlay.addEventListener('click', () => {
    hamburger.classList.remove('active');
    links.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ============================================
   SCROLL-DRIVEN REVEAL ANIMATIONS
   ============================================ */
function initScrollAnimations() {
  const reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    });

    reveals.forEach(el => observer.observe(el));
  } else {
    // Fallback: show all
    reveals.forEach(el => el.classList.add('revealed'));
  }
}

/* ============================================
   TYPING ANIMATION (Hero)
   ============================================ */
function initTypingAnimation() {
  const element = document.getElementById('typing-text');
  if (!element) return;

  const words = [
    'AI & Data Science Student',
    'Machine Learning Enthusiast',
    'Python Developer',
    'Web App Builder',
    'Tech Explorer',
    'Problem Solver'
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      element.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      element.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at end of word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 400;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ============================================
   SKILL BARS ANIMATION
   ============================================ */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-item__fill');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const width = entry.target.getAttribute('data-width');
          entry.target.style.width = width;
          entry.target.classList.add('animated');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.3
    });

    bars.forEach(bar => observer.observe(bar));
  } else {
    bars.forEach(bar => {
      bar.style.width = bar.getAttribute('data-width');
    });
  }
}

/* ============================================
   PROJECT FILTERING
   ============================================ */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const category = card.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
          card.style.display = '';
          // Re-trigger animation
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          });
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 400);
        }
      });
    });
  });
}

/* ============================================
   CONTACT FORM VALIDATION
   ============================================ */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Clear previous errors
    form.querySelectorAll('.form__group').forEach(g => g.classList.remove('error'));

    // Name validation
    const name = form.querySelector('#form-name');
    if (!name.value.trim()) {
      showError(name, 'Please enter your name');
      isValid = false;
    }

    // Email validation
    const email = form.querySelector('#form-email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
      showError(email, 'Please enter your email');
      isValid = false;
    } else if (!emailRegex.test(email.value.trim())) {
      showError(email, 'Please enter a valid email');
      isValid = false;
    }

    // Subject validation
    const subject = form.querySelector('#form-subject');
    if (!subject.value.trim()) {
      showError(subject, 'Please enter a subject');
      isValid = false;
    }

    // Message validation
    const message = form.querySelector('#form-message');
    if (!message.value.trim()) {
      showError(message, 'Please enter a message');
      isValid = false;
    }

    if (isValid) {
      // Show success
      const formContent = form.querySelector('.form__fields');
      const successMsg = form.querySelector('.form__success');
      if (formContent) formContent.style.display = 'none';
      if (successMsg) successMsg.classList.add('visible');

      // Reset after 3s
      setTimeout(() => {
        form.reset();
        if (formContent) formContent.style.display = '';
        if (successMsg) successMsg.classList.remove('visible');
      }, 4000);
    }
  });

  function showError(input, message) {
    const group = input.closest('.form__group');
    group.classList.add('error');
    const errorEl = group.querySelector('.form__error');
    if (errorEl) errorEl.textContent = message;
  }

  // Clear error on input
  form.querySelectorAll('.form__input, .form__textarea').forEach(input => {
    input.addEventListener('input', () => {
      input.closest('.form__group').classList.remove('error');
    });
  });
}

/* ============================================
   BACK TO TOP BUTTON
   ============================================ */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================
   ACTIVE SECTION TRACKING
   ============================================ */
function initActiveSection() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link[href^="#"]');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    }, {
      threshold: 0.3,
      rootMargin: `-${getComputedStyle(document.documentElement).getPropertyValue('--nav-height') || '72px'} 0px -40% 0px`
    });

    sections.forEach(section => observer.observe(section));
  }
}
