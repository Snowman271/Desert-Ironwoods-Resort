document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     1. NAVBAR — scroll effect + subpage always-solid
     ============================================================ */
  const nav = document.getElementById('mainNav');

  if (nav) {
    // Subpages always show the solid nav
    if (document.body.classList.contains('subpage')) {
      nav.classList.add('scrolled');
    }

    const updateNav = () => {
      if (window.scrollY > 60) {
        nav.classList.add('scrolled');
      } else if (!document.body.classList.contains('subpage')) {
        nav.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
  }

  /* ============================================================
     2. MOBILE MENU — full screen overlay
     ============================================================ */
  const toggle  = document.getElementById('menuToggle');
  const overlay = document.getElementById('mobileOverlay');

  if (toggle && overlay) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      overlay.classList.toggle('active');
      document.body.classList.toggle('menu-open');
    });

    // Close on any link tap
    overlay.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        overlay.classList.remove('active');
        document.body.classList.remove('menu-open');
      });
    });

    // Close on Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && overlay.classList.contains('active')) {
        toggle.classList.remove('active');
        overlay.classList.remove('active');
        document.body.classList.remove('menu-open');
      }
    });
  }

  /* ============================================================
     3. SCROLL REVEAL — Intersection Observer
     ============================================================ */
  const reveals = document.querySelectorAll('[data-reveal]');

  if (reveals.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => observer.observe(el));
  } else {
    // Fallback: reveal everything if observer not supported
    reveals.forEach(el => el.classList.add('revealed'));
  }

  /* ============================================================
     4. CONTACT FORM — fake submit with success state
     ============================================================ */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();

      const btn = contactForm.querySelector('.form-submit');
      const successMsg = document.getElementById('formSuccess');

      btn.disabled = true;
      btn.textContent = 'Sending…';

      // Simulate a brief send delay
      setTimeout(() => {
        contactForm.reset();
        btn.textContent = 'Send Message';
        btn.disabled = false;

        if (successMsg) {
          successMsg.style.display = 'block';
          setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
        }
      }, 1200);
    });
  }

  /* ============================================================
     5. SMOOTH ANCHOR LINKS (offset for fixed nav)
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});
