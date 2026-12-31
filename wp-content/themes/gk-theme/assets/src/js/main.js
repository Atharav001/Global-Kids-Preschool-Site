/**
 * Global Kids Preschool - Main Client Bundle (Vanilla ES6, < 15 KB)
 * Adheres to WCAG 2.2 AA accessibility and PRD/DESIGN requirements
 */

(function () {
  'use strict';

  // 1. Sticky Header Shadow
  const header = document.querySelector('.site-header');
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 8) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  document.querySelectorAll('.nav-item').forEach((item) => {
    const link = item.querySelector('.nav-link');
    if (!item.querySelector('.nav-dropdown')) return;
    item.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        link.focus();
        item.classList.add('dismissed');
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        item.classList.remove('dismissed');
        item.querySelector('.nav-dropdown a').focus();
      }
    });
    item.addEventListener('pointerenter', () => item.classList.remove('dismissed'));
    link.addEventListener('focus', () => item.classList.remove('dismissed'));
  });

  // 2. Accessible Mobile Navigation Sheet
  const menuToggle = document.querySelector('.btn-menu-toggle');
  const menuOverlay = document.querySelector('.mobile-menu-overlay');
  const menuDrawer = document.querySelector('.mobile-menu-drawer');
  const menuCloseBtn = document.querySelector('.btn-menu-close');

  if (menuToggle && menuDrawer && menuOverlay) {
    const openMenu = () => {
      menuOverlay.classList.add('open');
      menuDrawer.classList.add('open');
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (menuCloseBtn) menuCloseBtn.focus();
    };

    const closeMenu = () => {
      menuOverlay.classList.remove('open');
      menuDrawer.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      menuToggle.focus();
    };

    menuToggle.addEventListener('click', openMenu);
    if (menuCloseBtn) menuCloseBtn.addEventListener('click', closeMenu);
    menuOverlay.addEventListener('click', closeMenu);

    const desktop = window.matchMedia('(min-width: 72em)');
    desktop.addEventListener('change', () => {
      if (desktop.matches && menuDrawer.classList.contains('open')) closeMenu();
    });

    menuDrawer.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
      if (event.key !== 'Tab') return;
      const targets = [...menuDrawer.querySelectorAll('a, button')].filter((el) => el.offsetWidth);
      const first = targets[0];
      const last = targets[targets.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  // 2b. Mobile Navigation Sub-menu Accordion
  document.querySelectorAll('.mobile-nav-group-toggle').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const group = toggle.closest('.mobile-nav-group');
      if (!group) return;
      const isOpen = group.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  // Each flower is a native toggle, so the garden works with touch and keyboard.
  const garden = document.querySelector('.garden');
  if (garden) {
    const colours = ['Pink', 'Orange', 'Purple', 'Blue', 'Red'];
    const petals = Array.from({ length: 8 }, (_, index) =>
      `<ellipse cx="40" cy="19" rx="11" ry="16" transform="rotate(${index * 45} 40 40)"/>`
    ).join('');
    const flowers = colours.map((colour) => `
      <button type="button" class="flower" aria-label="${colour} flower" aria-pressed="false">
        <svg viewBox="0 0 80 124" aria-hidden="true">
          <path class="stem" d="M40 121Q32 86 40 41" fill="none" stroke-width="6" stroke-linecap="round"/>
          <path class="leaves" d="M39 112Q10 111 7 86Q35 85 39 112M38 103Q40 78 70 76Q65 100 38 103"/>
          <g class="blossom">
            <g fill="currentColor">${petals}</g>
            <circle class="pollen" cx="40" cy="40" r="18"/>
            <path class="smile" d="M33 36v3m14-3v3m-12 5q5 7 10 0" fill="none" stroke-width="2.6" stroke-linecap="round"/>
          </g>
        </svg>
      </button>`).join('');

    garden.innerHTML = `
      <div class="container garden-inner">
        <div class="garden-copy">
          <h2>Grow a little garden</h2>
          <p aria-live="polite">Tap a flower to help it grow</p>
        </div>
        <div class="flower-bed" role="group" aria-label="Grow flowers">
          ${flowers}
          <span class="garden-bee" aria-hidden="true"></span>
        </div>
        <button class="sound-switch" type="button" aria-label="Flower sounds" aria-pressed="true">Sound on</button>
      </div>`;

    const pop = new Audio();
    pop.preload = 'none';
    pop.src = garden.dataset.pop;
    pop.volume = 0.35;
    const sound = garden.querySelector('.sound-switch');
    const status = garden.querySelector('[aria-live]');
    const bee = garden.querySelector('.garden-bee');
    let soundOn = true;

    function setSound(enabled) {
      soundOn = enabled;
      sound.setAttribute('aria-pressed', String(enabled));
      sound.textContent = enabled ? 'Sound on' : 'Sound off';
      if (!enabled) pop.pause();
    }

    function playPop() {
      if (!soundOn) return;
      pop.currentTime = 0;
      pop.play().catch((error) => {
        if (error.name !== 'AbortError') setSound(false);
      });
    }

    sound.addEventListener('click', () => {
      setSound(!soundOn);
      playPop();
    });

    garden.querySelectorAll('.flower').forEach((flower, index) => {
      flower.addEventListener('click', () => {
        const grow = flower.getAttribute('aria-pressed') !== 'true';
        flower.setAttribute('aria-pressed', String(grow));
        const count = garden.querySelectorAll('.flower[aria-pressed="true"]').length;
        status.textContent = count === colours.length
          ? 'All five are in bloom!'
          : `${count} of ${colours.length} flowers in bloom`;
        bee.style.transform = `translateX(${index * 100}%)`;
        playPop();
      });
    });
  }

  // 4. Announcement Bar Dismissal
  const announcementBar = document.querySelector('.announcement-bar');
  const announcementDismiss = document.querySelector('.announcement-dismiss');
  if (announcementBar && announcementDismiss) {
    const dismissedKey = 'gk_announcement_dismissed';
    if (localStorage.getItem(dismissedKey) === 'true') {
      announcementBar.style.display = 'none';
    }
    announcementDismiss.addEventListener('click', () => {
      announcementBar.style.display = 'none';
      localStorage.setItem(dismissedKey, 'true');
    });
  }

  // 5. Native <dialog> Lightbox
  const lightbox = document.querySelector('.gk-lightbox');
  if (lightbox) {
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const lightboxClose = lightbox.querySelector('.lightbox-close-btn');

    document.querySelectorAll('[data-lightbox-src]').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const src = thumb.getAttribute('data-lightbox-src');
        const alt = thumb.getAttribute('data-lightbox-alt') || '';
        if (lightboxImg) {
          lightboxImg.src = src;
          lightboxImg.alt = alt;
        }
        if (lightboxCaption) {
          lightboxCaption.textContent = alt;
        }
        lightbox.showModal();
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightbox.close();
      });
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.close();
      }
    });
  }

  // Only reveal below-the-fold sections. Keep content visible without JavaScript.
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.replace('pending-reveal', 'revealed');
        observer.unobserve(target);
      });
    });

    document.querySelectorAll('.section-header.reveal-item').forEach((heading) => {
      if (heading.getBoundingClientRect().top >= window.innerHeight) {
        heading.classList.add('pending-reveal');
        observer.observe(heading);
      }
    });
  }

  // 7. Privacy-Gated Consent Banner & GA4 Hook
  const consentBanner = document.querySelector('.consent-banner');
  if (consentBanner) {
    const consentChoice = localStorage.getItem('gk_cookie_consent');
    if (!consentChoice) {
      consentBanner.classList.remove('hidden');
    } else {
      consentBanner.classList.add('hidden');
    }

    const acceptBtn = consentBanner.querySelector('[data-consent-action="accept"]');
    const declineBtn = consentBanner.querySelector('[data-consent-action="decline"]');

    if (acceptBtn) {
      acceptBtn.addEventListener('click', () => {
        localStorage.setItem('gk_cookie_consent', 'accepted');
        consentBanner.classList.add('hidden');
        window.dispatchEvent(new CustomEvent('gk-consent-granted'));
      });
    }

    if (declineBtn) {
      declineBtn.addEventListener('click', () => {
        localStorage.setItem('gk_cookie_consent', 'declined');
        consentBanner.classList.add('hidden');
      });
    }
  }

  // 8. Analytics Event Tracking
  const trackEvent = (eventName, params = {}) => {
    if (localStorage.getItem('gk_cookie_consent') === 'accepted' && typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  };

  document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
    link.addEventListener('click', () => trackEvent('call_click', { phone: link.href }));
  });

  document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
    link.addEventListener('click', () => trackEvent('whatsapp_click', { url: link.href }));
  });

  document.querySelectorAll('a[data-track="brochure_download"]').forEach((link) => {
    link.addEventListener('click', () => trackEvent('brochure_download'));
  });

  document.querySelectorAll('a[data-track="directions_click"]').forEach((link) => {
    link.addEventListener('click', () => trackEvent('directions_click'));
  });

  // 9. Interactive Form Validation (Progressive Enhancement)
  const forms = document.querySelectorAll('form[data-gk-validate="true"]');
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      let hasError = false;
      const phoneInput = form.querySelector('input[name="phone"]');
      const consentCheckbox = form.querySelector('input[name="consent"]');
      const nameInput = form.querySelector('input[name="parent_name"]');

      if (nameInput && !nameInput.value.trim()) {
        hasError = true;
        nameInput.closest('.form-group')?.classList.add('has-error');
      } else if (nameInput) {
        nameInput.closest('.form-group')?.classList.remove('has-error');
      }

      if (phoneInput) {
        const cleaned = phoneInput.value.replace(/[^0-9]/g, '');
        if (cleaned.length !== 10) {
          hasError = true;
          phoneInput.closest('.form-group')?.classList.add('has-error');
        } else {
          phoneInput.closest('.form-group')?.classList.remove('has-error');
        }
      }

      if (consentCheckbox && !consentCheckbox.checked) {
        hasError = true;
        consentCheckbox.closest('.consent-checkbox-row')?.classList.add('has-error');
      } else if (consentCheckbox) {
        consentCheckbox.closest('.consent-checkbox-row')?.classList.remove('has-error');
      }

      if (hasError) {
        e.preventDefault();
        const firstErr = form.querySelector('.has-error input, .has-error');
        if (firstErr) firstErr.focus();
      } else {
        trackEvent('visit_form_submit');
      }
    });
  });

  // 10. Interactive Campus Spaces Explorer Tabs
  const spaceTabBtns = document.querySelectorAll('.space-tab-btn');
  const spacePanels = document.querySelectorAll('.space-panel-content');
  if (spaceTabBtns.length > 0 && spacePanels.length > 0) {
    spaceTabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target-panel');
        spaceTabBtns.forEach(b => b.classList.remove('active'));
        spacePanels.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const activePanel = document.getElementById(targetId);
        if (activePanel) activePanel.classList.add('active');
      });
    });
  }

  // 11. Interactive Child Milestone Calculator
  const calcSelect = document.getElementById('calc-age-select');
  const calcResultBox = document.getElementById('calc-result-display');
  if (calcSelect && calcResultBox) {
    const milestoneData = {
      'toddler': {
        prog: 'Toddler Explorers (1.5 – 2.5 yrs)',
        ratio: '1:5 Educator Ratio',
        timings: '09:00 AM – 11:30 AM',
        milestones: 'Sensory tactile exploration, receptive vocabulary, finger grasp, and gentle separation confidence.',
        settling: '3-day gradual settling sessions with parent in lounge.'
      },
      'playgroup': {
        prog: 'Playgroup Pioneers (2.0 – 3.0 yrs)',
        ratio: '1:7 Educator Ratio',
        timings: '09:00 AM – 12:00 PM',
        milestones: 'Phonemic rhythm songs, 2-word phrase sentences, shape sorting, independent handwashing, and peer sharing.',
        settling: '4-day staggered transition with dedicated settling buddy educator.'
      },
      'nursery': {
        prog: 'Nursery Discoverers (3.0 – 4.0 yrs)',
        ratio: '1:8 Educator Ratio',
        timings: '08:45 AM – 12:30 PM',
        milestones: 'Jolly Phonics letter sounds, number concepts (1–20), scissor control, pencil grasp, and theme-based inquiries.',
        settling: '5-day confidence building program with morning circle games.'
      },
      'kindergarten': {
        prog: 'Kindergarten Leaders (4.0 – 6.0 yrs)',
        ratio: '1:10 Educator Ratio',
        timings: '08:30 AM – 01:00 PM',
        milestones: 'Independent reading, sentence formation, mental math, STEM curiosity, public speaking, and primary school readiness.',
        settling: 'Immediate engagement with team STEM discovery activities.'
      },
      'daycare': {
        prog: 'Full-Day Daycare & Extended Care (1.5 – 10 yrs)',
        ratio: '1:6 Attendant Ratio',
        timings: '08:30 AM – 06:30 PM',
        milestones: 'Warm home-cooked hot meals, supervised sanitized nap suites, evening storytelling, chess, and homework guidance.',
        settling: 'Personalized sleep and dietary schedule matching home routine.'
      }
    };

    calcSelect.addEventListener('change', () => {
      const selected = calcSelect.value;
      const data = milestoneData[selected];
      if (data) {
        calcResultBox.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; border-bottom: 1px solid var(--line); padding-bottom: 0.75rem;">
            <strong style="font-family: var(--font-head); font-size: 1.15rem; color: var(--blue);">${data.prog}</strong>
            <span class="sticker-badge" style="transform:none;">${data.ratio}</span>
          </div>
          <div style="font-size: var(--fs-sm); color: var(--ink); margin-top: 0.5rem;">
            <strong>Classroom Timings:</strong> ${data.timings}
          </div>
          <div style="font-size: var(--fs-sm); color: var(--ink-soft); margin-top: 0.25rem;">
            <strong>Key Milestone Focus:</strong> ${data.milestones}
          </div>
          <div style="font-size: var(--fs-xs); color: var(--ok); font-weight: 600; margin-top: 0.4rem;">
            ✔ Gentle Settling Protocol: ${data.settling}
          </div>
          <div style="margin-top: 1rem;">
            <a href="/admissions/?programme=${encodeURIComponent(data.prog)}#visit" class="btn btn-primary btn-sm">Schedule Visit for this Batch →</a>
          </div>
        `;
      }
    });
  }

})();
