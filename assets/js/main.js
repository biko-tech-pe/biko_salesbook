/**
 * MAIN JAVASCRIPT ENGINE
 * Biko Tech & Business Solutions - Salesbook Presentation
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const header = document.getElementById('site-header');
  const logoBtn = document.getElementById('logo-home-btn');
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.page-slide');

  /* ==========================================================================
     1. STICKY NAVBAR SCROLL SHADOW
     ========================================================================== */
  const handleHeaderScroll = () => {
    if (window.scrollY > 20) {
      header?.classList.add('is-scrolled');
    } else {
      header?.classList.remove('is-scrolled');
    }
  };

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  /* ==========================================================================
     2. LOGO CLICK - SMOOTH SCROLL TO TOP
     ========================================================================== */
  if (logoBtn) {
    logoBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      closeMobileMenu();
    });
  }

  /* ==========================================================================
     3. MOBILE HAMBURGER MENU DRAWER
     ========================================================================== */
  const toggleMobileMenu = () => {
    const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
    const nextState = !isExpanded;
    
    mobileToggle.setAttribute('aria-expanded', String(nextState));
    if (nextState) {
      mobileDrawer.classList.add('is-open');
    } else {
      mobileDrawer.classList.remove('is-open');
    }
  };

  const closeMobileMenu = () => {
    if (mobileToggle && mobileDrawer) {
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.classList.remove('is-open');
    }
  };

  if (mobileToggle) {
    mobileToggle.addEventListener('click', toggleMobileMenu);
  }

  /* ==========================================================================
     4. ANCHOR SMOOTH SCROLLING WITH OFFSET
     ========================================================================== */
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          const headerHeight = header ? header.offsetHeight : 64;
          const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
          const offsetPosition = elementPosition - headerHeight;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });

          closeMobileMenu();
        }
      }
    });
  });

  /* ==========================================================================
     5. INTERSECTION OBSERVER - SCROLLSPY (ACTIVE NAV ITEM)
     ========================================================================== */
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        if (id) {
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

  /* ==========================================================================
     6. INTERSECTION OBSERVER - REVEAL ON SCROLL
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.15
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
});
