/* ═══════════════════════════════════════════
   Muhammad Mahad — Portfolio JavaScript
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── NAVBAR ────────────────────────────────────
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinksArr = navLinks.querySelectorAll('a');

  // Scroll → shrink navbar
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveNav();
  });

  // Mobile menu toggle
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');
  });

  // Close mobile menu on link click
  navLinksArr.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
    });
  });

  // Highlight active nav link based on scroll position
  function updateActiveNav() {
    const sections = document.querySelectorAll('.section');
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinksArr.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // ─── INTERSECTION OBSERVER — SCROLL ANIMATIONS ───
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.12
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        
        // Trigger special animations
        if (entry.target.classList.contains('skill-card')) {
          animateSkillBar(entry.target);
        }
        if (entry.target.classList.contains('stat-item')) {
          animateCounter(entry.target.querySelector('.stat-number'));
        }
        if (entry.target.classList.contains('timeline-item')) {
          // Stagger bullet point animations are handled by CSS
        }
        
        // Only observe once
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Select all elements to animate
  const animateElements = document.querySelectorAll(
    '.reveal-up, .slide-in-left, .slide-in-right, .reveal-scale, ' +
    '.cert-cascade, .achieve-zoom, .edu-drop-in, .edu-rise-up, ' +
    '.slide-in-bottom-left, .slide-in-bottom-right, .timeline-item, ' +
    '.education-card, .stat-item'
  );

  animateElements.forEach(el => observer.observe(el));

  // ─── SKILL BAR ANIMATION ──────────────────────────
  function animateSkillBar(card) {
    const bar = card.querySelector('.skill-bar');
    const fill = card.querySelector('.skill-bar-fill');
    const percentEl = card.querySelector('.skill-percent');
    const target = parseInt(bar.dataset.percent);

    // Set CSS variable for the fill width
    bar.style.setProperty('--bar-width', target + '%');
    bar.classList.add('animated');

    // Animate the percentage number
    animateNumber(percentEl, 0, target, 1200, '%');
  }

  // ─── COUNTER ANIMATION ────────────────────────────
  function animateCounter(el) {
    if (!el || el.dataset.counted) return;
    el.dataset.counted = 'true';
    const target = parseInt(el.dataset.target);
    animateNumber(el, 0, target, 1500, '');
  }

  function animateNumber(el, start, end, duration, suffix) {
    const startTime = performance.now();
    
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease-out curve
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (end - start) * eased);
      
      el.textContent = current + suffix;
      
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }
    
    requestAnimationFrame(update);
  }

  // ─── CERTIFICATION CARD TILT ──────────────────────
  const certCards = document.querySelectorAll('.cert-card');
  
  certCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const tiltX = ((y - centerY) / centerY) * 3.5;
      const tiltY = ((centerX - x) / centerX) * 3.5;
      
      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });

  // ─── CONTACT FORM ─────────────────────────────────
  const contactForm = document.getElementById('contactForm');
  const sendBtn = document.getElementById('sendBtn');

  // Pulse the send button after form appears
  const formObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          sendBtn.classList.add('pulse-once');
          sendBtn.addEventListener('animationend', () => {
            sendBtn.classList.remove('pulse-once');
          }, { once: true });
        }, 1200);
        formObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  
  formObserver.observe(contactForm);

  // Form submission — mailto
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('formName').value;
    const email = document.getElementById('formEmail').value;
    const subject = document.getElementById('formSubject').value;
    const message = document.getElementById('formMessage').value;

    const mailtoLink = `mailto:mahadkaleem004@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    window.location.href = mailtoLink;
  });

  // Add placeholder attribute for floating label trick
  document.querySelectorAll('.form-group input, .form-group textarea').forEach(field => {
    field.setAttribute('placeholder', ' ');
  });

  // ─── INITIAL LANDING ANIMATIONS ───────────────────
  // These fire immediately on page load for above-the-fold content
  setTimeout(() => {
    document.querySelectorAll('.section-landing .reveal-up').forEach(el => {
      el.classList.add('animated');
    });
  }, 200);

  // ─── SMOOTH SCROLL FOR ANCHOR LINKS ───────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const offset = 70; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ─── INITIAL ACTIVE NAV ───────────────────────────
  updateActiveNav();

});
