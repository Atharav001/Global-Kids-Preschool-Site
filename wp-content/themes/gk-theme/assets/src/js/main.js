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

  // Browsers may withhold permission until a gesture. Respect an explicit pause.
  const music = document.querySelector('.music-toggle');
  if (music) {
    const track = new Audio();
    const preference = 'gk-music';
    track.loop = true;
    track.preload = 'none';
    track.volume = 0.38;
    track.src = music.dataset.track;
    music.hidden = false;
    // Continue the tune across navigation in this tab.
    track.addEventListener('loadedmetadata', () => {
      try {
        const resume = Number(sessionStorage.getItem('gk-position'));
        if (resume > 0 && resume < track.duration) track.currentTime = resume;
      } catch { /* Storage disabled. */ }
    }, { once: true });
    window.addEventListener('pagehide', () => {
      try {
        if (track.currentTime) sessionStorage.setItem('gk-position', String(track.currentTime));
      } catch { /* Storage disabled. */ }
    });
    let enabled = true;
    try { enabled = localStorage.getItem(preference) !== 'off'; } catch { /* Session only. */ }

    function updateMusic() {
      music.setAttribute('aria-pressed', String(!track.paused));
      music.title = track.paused ? 'Play music' : 'Pause music';
    }
    function startMusic() {
      track.play().catch(updateMusic);
    }
    function firstInteraction(event) {
      if (!enabled || music.contains(event.target) || !track.paused) return;
      startMusic();
    }
    function stopListening() {
      document.removeEventListener('click', firstInteraction);
      document.removeEventListener('keydown', firstInteraction);
    }
    track.addEventListener('playing', stopListening);
    track.addEventListener('play', updateMusic);
    track.addEventListener('pause', updateMusic);
    music.addEventListener('click', () => {
      stopListening();
      enabled = track.paused;
      if (enabled) startMusic();
      else track.pause();
      try { localStorage.setItem(preference, enabled ? 'on' : 'off'); } catch { /* Session only. */ }
    });
    if (enabled) {
      document.addEventListener('click', firstInteraction);
      document.addEventListener('keydown', firstInteraction);
      startMusic();
    }
  }

  // Keep the audio element alive between public preview pages. WordPress,
  // forms, downloads and private pages retain normal browser navigation.
  if (document.querySelector('main[data-school-page]')) {
    const routes = new Set([...document.querySelectorAll('.nav-link')].map(link => link.pathname));
    let pending;
    async function navigate(url, push) {
      pending?.abort();
      const request = new AbortController();
      pending = request;
      try {
        const response = await fetch(url, { signal: request.signal });
        if (!response.ok || response.redirected) throw new Error('Navigate normally');
        const page = new DOMParser().parseFromString(await response.text(), 'text/html');
        const next = page.querySelector('main[data-school-page]');
        if (!next) throw new Error('Navigate normally');
        if (request.signal.aborted) return;
        if (push) history.pushState(null, '', url);
        document.title = page.title;
        document.querySelector('meta[name="description"]').content =
          page.querySelector('meta[name="description"]').content;
        document.querySelector('main').replaceWith(next);
        document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
          const active = link.pathname === url.pathname;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'page');
          else link.removeAttribute('aria-current');
        });
        const target = document.getElementById(url.hash.slice(1)) || next;
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        if (target === next) window.scrollTo({ top: 0, behavior: 'instant' });
        else target.scrollIntoView({ behavior: 'instant' });
      } catch (error) {
        if (!request.signal.aborted) location.assign(url.href);
      }
    }
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href]');
      if (!link || event.defaultPrevented || event.button || event.ctrlKey || event.shiftKey ||
          event.altKey || event.metaKey || link.target || link.hasAttribute('download')) return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || !routes.has(url.pathname) || url.search ||
          url.pathname === location.pathname) return;
      event.preventDefault();
      if (menuDrawer?.classList.contains('open')) menuCloseBtn.click();
      navigate(url, true);
    });
    window.addEventListener('popstate', () => {
      if (menuDrawer?.classList.contains('open')) menuCloseBtn.click();
      if (location.pathname !== document.querySelector('main').dataset.schoolPage) {
        navigate(new URL(location.href), false);
      } else pending?.abort();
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

  // Pair each value with its column heading when a comparison stacks on mobile.
  document.querySelectorAll('table.data-table').forEach((table) => {
    const labels = Array.from(table.querySelectorAll('thead th'), (th) => th.textContent.trim());
    const rows = Array.from(table.querySelectorAll('tbody tr'));
    if (!labels.length || !rows.every((row) => row.cells.length === labels.length)) return;
    rows.forEach((row) => Array.from(row.cells).forEach((cell, index) => {
      cell.dataset.label = labels[index];
    }));
    table.classList.add('stacked');
  });

  // 5. Native <dialog> Lightbox
  const lightbox = document.querySelector('.gk-lightbox');
  if (lightbox) {
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const lightboxClose = lightbox.querySelector('.lightbox-close-btn');

    const thumbnails = Array.from(document.querySelectorAll('[data-lightbox-src]'));
    const controls = lightbox.querySelector('.lightbox-controls');
    let index = 0;

    function showPhoto(next) {
      index = (next + thumbnails.length) % thumbnails.length;
      const { lightboxSrc, lightboxAlt = '' } = thumbnails[index].dataset;
      lightboxImg.src = lightboxSrc;
      lightboxImg.alt = lightboxAlt;
      lightboxCaption.textContent = lightboxAlt;
    }

    thumbnails.forEach((thumb, position) => {
      thumb.addEventListener('click', () => {
        showPhoto(position);
        lightbox.showModal();
      });
    });

    if (controls && thumbnails.length > 1) {
      controls.hidden = false;
      controls.querySelectorAll('[data-step]').forEach((button) => {
        button.addEventListener('click', () => showPhoto(index + Number(button.dataset.step)));
      });
      lightbox.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        showPhoto(index + (event.key === 'ArrowLeft' ? -1 : 1));
      });
      let startPoint;
      lightboxImg.addEventListener('pointerdown', (event) => {
        startPoint = event.isPrimary ? event : null;
      });
      lightboxImg.addEventListener('pointerup', (event) => {
        if (event.pointerId !== startPoint?.pointerId) return;
        const delta = event.clientX - startPoint.clientX;
        if (Math.abs(delta) > 48 && Math.abs(delta) > Math.abs(event.clientY - startPoint.clientY)) {
          showPhoto(index + (delta < 0 ? 1 : -1));
        }
        startPoint = null;
      });
    }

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

  function trackEvent(type) {
    if (typeof window.gtag === 'function' && localStorage.getItem('gk_cookie_consent') === 'accepted') {
      window.gtag('event', type);
    }
  }

  // Delegate contact tracking so it also applies after an internal navigation.
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link) return;
    const type = link.protocol === 'tel:' ? 'call_click' :
      link.hostname === 'wa.me' ? 'whatsapp_click' : link.dataset.track;
    if (type) trackEvent(type);
  });

  // 9. Interactive Form Validation (Progressive Enhancement)
  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!form.matches('form[data-gk-validate="true"]')) return;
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
