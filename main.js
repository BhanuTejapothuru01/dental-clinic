/* ============================================================
   BrightSmile Dental — Shared JavaScript
   Handles: Drawer, Scroll Animations, FAQ, Counters, Banner
   ============================================================ */

(function () {
  'use strict';

  /* ---- Mobile Drawer ---- */
  const menuTrigger   = document.getElementById('menuTrigger');
  const closeDrawerBtn = document.getElementById('closeDrawer');
  const navDrawer     = document.getElementById('navDrawer');
  const drawerOverlay = document.getElementById('drawerOverlay');

  function openDrawer() {
    if (!navDrawer) return;
    navDrawer.classList.remove('-translate-x-full');
    drawerOverlay.classList.remove('hidden');
    requestAnimationFrame(() => drawerOverlay.classList.add('opacity-100'));
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!navDrawer) return;
    navDrawer.classList.add('-translate-x-full');
    drawerOverlay.classList.remove('opacity-100');
    setTimeout(() => drawerOverlay.classList.add('hidden'), 300);
    document.body.style.overflow = '';
  }

  if (menuTrigger) menuTrigger.addEventListener('click', openDrawer);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

  // Close drawer when nav links are clicked
  if (navDrawer) {
    navDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeDrawer);
    });
  }

  /* ---- Urgency Banner Dismiss ---- */
  const closeBanner = document.getElementById('closeBanner');
  const urgencyBanner = document.getElementById('urgencyBanner');

  if (closeBanner && urgencyBanner) {
    closeBanner.addEventListener('click', () => {
      urgencyBanner.style.maxHeight = urgencyBanner.offsetHeight + 'px';
      urgencyBanner.style.transition = 'max-height 0.3s ease, opacity 0.3s ease';
      requestAnimationFrame(() => {
        urgencyBanner.style.maxHeight = '0';
        urgencyBanner.style.opacity = '0';
        urgencyBanner.style.overflow = 'hidden';
      });
    });
  }

  /* ---- Intersection Observer (Scroll Animations) ---- */
  const ioOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Animate counters when stats section becomes visible
        const counters = entry.target.querySelectorAll('.counter');
        if (counters.length) {
          counters.forEach(animateCounter);
        }
        scrollObserver.unobserve(entry.target);
      }
    });
  }, ioOptions);

  document.querySelectorAll('.fade-in-section').forEach(el => {
    scrollObserver.observe(el);
  });

  // Make already-visible elements visible immediately (above the fold)
  document.querySelectorAll('.fade-in-section').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add('visible');
    }
  });

  /* ---- Animated Counters ---- */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    if (!target) return;
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = current.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  // Also trigger counters for stat sections already visible
  document.querySelectorAll('.counter').forEach(counter => {
    const rect = counter.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      animateCounter(counter);
    }
  });

  /* ---- FAQ Accordion ---- */
  document.querySelectorAll('.faq-trigger').forEach(trigger => {
    trigger.addEventListener('click', function () {
      const item = this.closest('.faq-item');
      const content = item.querySelector('.faq-content');
      const isOpen = this.getAttribute('aria-expanded') === 'true';

      // Close all other items
      document.querySelectorAll('.faq-item').forEach(otherItem => {
        const otherTrigger = otherItem.querySelector('.faq-trigger');
        const otherContent = otherItem.querySelector('.faq-content');
        if (otherItem !== item) {
          otherTrigger.setAttribute('aria-expanded', 'false');
          otherContent.classList.remove('open');
        }
      });

      // Toggle current
      if (isOpen) {
        this.setAttribute('aria-expanded', 'false');
        content.classList.remove('open');
      } else {
        this.setAttribute('aria-expanded', 'true');
        content.classList.add('open');
      }
    });
  });

  /* ---- Header Scroll Shrink ---- */
  const mainNav = document.getElementById('mainNav') || document.querySelector('nav');
  if (mainNav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        mainNav.classList.add('shadow-md');
      } else {
        mainNav.classList.remove('shadow-md');
      }
    }, { passive: true });
  }

  /* ---- Video Placeholder Click ---- */
  document.querySelectorAll('.video-container').forEach(container => {
    container.addEventListener('click', function() {
      // In a real implementation, this would launch a video modal
      // For now, we'll show a subtle pulse feedback
      this.style.transform = 'scale(0.98)';
      setTimeout(() => { this.style.transform = ''; }, 200);
    });
  });

})();
