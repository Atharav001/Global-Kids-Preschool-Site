/**
 * Global Kids Preschool — Localhost Preview Server
 * Native Node.js (zero external dependencies).
 *
 * Responsive preview of the preschool theme using the local seed settings.
 */

const http = require('http');
const { imageDir, publishedImages, schoolPhoto } = require('./photography');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT_DIR = path.resolve(__dirname, '..');

const settings = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'seed/settings.sample.json'), 'utf8'));
const content = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'seed/content.json'), 'utf8'));
const SITE_URL = process.env.SITE_URL || `http://localhost:${PORT}`;

/* ------------------------------------------------------------------ *
 * Helpers
 * ------------------------------------------------------------------ */

function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function wa(customMsg = '') {
  const number = (settings.whatsapp_e164 || '919876543210').replace(/[^0-9]/g, '');
  const msg = customMsg || settings.whatsapp_default_msg;
  return `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
}

/* ------------------------------------------------------------------ *
 * Official school crest
 * ------------------------------------------------------------------ */

function renderEmblem(className = 'school-emblem') {
  return `<svg class="${className}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Global Kids Preschool crest">
    <circle cx="50" cy="50" r="47" stroke="#E7A100" stroke-width="2.5" fill="#142A5C"/>
    <circle cx="50" cy="50" r="44" stroke="#E7A100" stroke-width="1" stroke-dasharray="2 2"/>
    <circle cx="50" cy="50" r="38" fill="#FFFFFF"/>
    <path d="M50 16 L68 22 C68 38 64 54 50 63 C36 54 32 38 32 22 Z" fill="#F7F9FC" stroke="#142A5C" stroke-width="2"/>
    <path d="M33 22.5 C40 24 60 24 67 22.5 C67 36 60 44 50 48 C40 44 33 36 33 22.5 Z" fill="#EAF1FB"/>
    <circle cx="50" cy="32" r="7" fill="#E7A100"/>
    <path d="M50 20 L50 23 M42 24 L44 26 M58 24 L56 26 M39 32 L42 32 M58 32 L61 32" stroke="#C78B00" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M42 41 C45 40 48 40.5 50 42 C52 40.5 55 40 58 41 L58 47 C55 46 52 46.5 50 48 C48 46.5 45 46 42 47 Z" fill="#FFFFFF" stroke="#142A5C" stroke-width="1.2"/>
    <line x1="50" y1="42" x2="50" y2="48" stroke="#142A5C" stroke-width="1.2"/>
    <path d="M50 56 C50 53 50 50 50 49" stroke="#1E7A55" stroke-width="2" stroke-linecap="round"/>
    <path d="M50 52 C46 51 44 49 45 47 C48 47 50 50 50 52 Z" fill="#1E7A55"/>
    <path d="M50 50 C54 49 56 47 55 45 C52 45 50 48 50 50 Z" fill="#1E7A55"/>
    <path d="M26 42 C24 52 28 64 36 71" stroke="#E7A100" stroke-width="2" stroke-linecap="round" fill="none"/>
    <path d="M74 42 C76 52 72 64 64 71" stroke="#E7A100" stroke-width="2" stroke-linecap="round" fill="none"/>
    <polygon points="50,9 51.5,13 55,13 52,15.5 53.5,19.5 50,17 46.5,19.5 48,15.5 45,13 48.5,13" fill="#E7A100"/>
    <path d="M22 75 L30 73 L50 75 L70 73 L78 75 L74 81 L68 79 L50 82 L32 79 L26 81 Z" fill="#E7A100" stroke="#142A5C" stroke-width="1.2"/>
    <text x="50" y="79" font-family="'Plus Jakarta Sans', sans-serif" font-size="5" font-weight="800" fill="#142A5C" text-anchor="middle" letter-spacing="0.5">ESTD 2014</text>
  </svg>`;
}

/* ------------------------------------------------------------------ *
 * Icon set (inline SVG, no external sprite)
 * ------------------------------------------------------------------ */

const svg = (paths, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

const icons = {
  phone: svg('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>'),
  whatsapp: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm4.52 11.53c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.07-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.47c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.12-.22-.19-.47-.32z"/></svg>`,
  mail: svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>'),
  mapPin: svg('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'),
  clock: svg('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'),
  check: svg('<polyline points="20 6 9 17 4 12"/>', 18),
  arrowRight: svg('<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>', 18),
  chevronDown: svg('<polyline points="6 9 12 15 18 9"/>', 16),
  menu: svg('<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>', 24),
  close: svg('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>', 24),
  users: svg('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
  shield: svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>'),
  book: svg('<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>'),
  award: svg('<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>'),
  calendar: svg('<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>'),
  file: svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>'),
  download: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>'),
  building: svg('<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>'),
  heart: svg('<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>'),
  star: svg('<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'),
  graduation: svg('<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>'),
  leaf: svg('<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/>'),
  palette: svg('<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>'),
  puzzle: svg('<path d="M19.439 7.85c0-1.57.802-2.5 2.1-2.5.4 0 .7.1 1 .2V4a2 2 0 0 0-2-2h-3.85c-.1.3-.2.6-.2 1 0 1.3-.93 2.1-2.5 2.1-1.57 0-2.5-.8-2.5-2.1 0-.4-.1-.7-.2-1H7a2 2 0 0 0-2 2v1.46c.3.1.6.2 1 .2 1.3 0 2.1.93 2.1 2.5 0 1.57-.8 2.5-2.1 2.5-.4 0-.7-.1-1-.2V16a2 2 0 0 0 2 2h1.46c.1-.3.2-.6.2-1 0-1.3.93-2.1 2.5-2.1 1.57 0 2.5.8 2.5 2.1 0 .4.1.7.2 1H20a2 2 0 0 0 2-2v-3.85c-.3-.1-.6-.2-1-.2-1.3 0-2.1-.93-2.1-2.5z"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),
  lock: svg('<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),
  bus: svg('<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M4 12h16"/><path d="M8 21v-2M16 21v-2"/><circle cx="8" cy="16" r="1"/><circle cx="16" cy="16" r="1"/>'),
  utensils: svg('<path d="M3 2v7c0 1.1.9 2 2 2h0a2 2 0 0 0 2-2V2M5 11v11M9 2v20"/>'),
  camera: svg('<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>'),
  sparkles: svg('<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>'),
  alert: svg('<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>'),
};

/* ------------------------------------------------------------------ *
 * Primary navigation
 * ------------------------------------------------------------------ */
const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Programmes', href: '/programmes/' },
  { label: 'Admissions', href: '/admissions/' },
  { label: 'Facilities', href: '/facilities-safety/' },
  { label: 'Parents', href: '/parents/' },
  { label: 'News', href: '/news/' },
  { label: 'Contact', href: '/contact/' },
];

function navItems(activeSlug, mobile = false) {
  const current = activeSlug === 'home' ? '/' : '/' + activeSlug + '/';
  const tag = mobile ? 'li' : 'div';
  return NAV.map(({ href, label }) => {
    const active = current === href;
    return `<${tag}${mobile ? '' : ' class="nav-item"'}><a href="${href}" class="${mobile ? 'mobile-nav-link' : 'nav-link'}${active ? ' active' : ''}"${active ? ' aria-current="page"' : ''}>${label}</a></${tag}>`;
  }).join('');
}

function renderHeader(activeSlug) {
  const items = navItems(activeSlug);
  return `
  <header class="site-header" role="banner">
    <div class="container header-inner">
      <a href="/" class="brand-logo" aria-label="${esc(settings.school_name)} — home">
        ${renderEmblem()}
        <span class="brand-text">
          <span class="brand-title">${esc(settings.school_name)}</span>
          <span class="brand-subtitle">${esc(settings.area)} · ${esc(settings.city)}</span>
        </span>
      </a>

      <nav class="primary-nav" aria-label="Primary">
        <div class="nav-menu-desktop">${items}</div>
      </nav>

      <div class="header-cta-group">
        <button type="button" class="music-toggle" hidden aria-label="Background music" title="Play music" aria-pressed="false" data-track="/assets/src/playtime.mp3">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 18V6l11-3v12M9 10l11-3"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="17" cy="15" rx="3" ry="2.5"/><path class="muted" d="M3 3l18 18"/></svg>
        </button>
        <button class="btn-menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu-drawer" aria-label="Open navigation menu">
          ${icons.menu}
        </button>
      </div>
    </div>
  </header>`;
}

function renderMobileNav(activeSlug) {
  const items = navItems(activeSlug, true);
  return `
  <div class="mobile-menu-overlay" aria-hidden="true"></div>
  <aside id="mobile-menu-drawer" class="mobile-menu-drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation">
    <div class="mobile-menu-header">
      <a href="/" class="brand-logo">${renderEmblem()}<span class="brand-text"><span class="brand-title">${esc(settings.school_name)}</span></span></a>
      <button class="btn-menu-close btn-menu-toggle" type="button" aria-label="Close navigation menu">${icons.close}</button>
    </div>
    <ul class="mobile-nav-list">${items}</ul>
    <div class="mobile-menu-actions">
      <a href="/admissions/#visit" class="btn btn-primary">Book a visit</a>
    </div>
  </aside>`;
}

const campusAddress = [
  settings.address_line1, settings.address_line2,
  settings.address_line1?.includes(settings.area) ? '' : settings.area,
  [settings.city, settings.pincode].filter(Boolean).join(' – '),
].filter(Boolean).join(', ');

function renderFooter() {
  return `
  <footer class="site-footer" role="contentinfo">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:0.9rem;">
            ${renderEmblem()}
            <h4 style="margin:0;">${esc(settings.school_name)}</h4>
          </div>
          <div class="footer-contact-item">${icons.mapPin}<span>${esc(campusAddress)}</span></div>
        </div>
        <div class="footer-col"><h4>School</h4><ul class="footer-links-list">
          <li><a href="/about/">About us</a></li>
          <li><a href="/programmes/">Programmes</a></li>
          <li><a href="/facilities-safety/">Facilities &amp; safety</a></li>
        </ul></div>
        <div class="footer-col"><h4>Families</h4><ul class="footer-links-list">
          <li><a href="/admissions/">Admissions</a></li>
          <li><a href="/parents/">For parents</a></li>
          <li><a href="/news/">News</a></li>
        </ul></div>
        <div class="footer-col">
          <h4>Contact &amp; Hours</h4>
          <div class="footer-contact-item">${icons.phone}<a href="tel:${esc(settings.phone_e164)}">${esc(settings.phone_display)}</a></div>
          <div class="footer-contact-item">${icons.mail}<a href="mailto:${esc(settings.email)}">${esc(settings.email)}</a></div>
          <div class="footer-contact-item">${icons.clock}<span>${esc(settings.hours_text)}</span></div>
          <div style="margin-top:1rem;">
            <a href="${esc(settings.maps_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">Get Directions</a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div>&copy; ${new Date().getFullYear()} ${esc(settings.school_name)}. All rights reserved.</div>
        <ul class="footer-legal-links">
          <li><a href="/privacy-policy/">Privacy Policy</a></li>
          <li><a href="/terms/">Terms of Service</a></li>
          <li><a href="/photo-child-safety-policy/">Child Safety &amp; Photo Policy</a></li>
        </ul>
      </div>
    </div>
  </footer>`;
}

/* ------------------------------------------------------------------ *
 * Small content helpers
 * ------------------------------------------------------------------ */

function breadcrumbs(trail) {
  const parts = trail.map((item, i) => {
    const last = i === trail.length - 1;
    return last
      ? `<span class="current">${item[0]}</span>`
      : `<a href="${item[1]}">${item[0]}</a> <span aria-hidden="true">/</span>`;
  }).join(' ');
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">${parts}</nav>`;
}

function pageBanner(title, subtitle, trail) {
  return `<section class="page-banner">
    <div class="container">
      ${breadcrumbs(trail)}
      <h1>${title}</h1>
      ${subtitle ? `<p>${subtitle}</p>` : ''}
    </div>
  </section>`;
}

function ctaBand() {
  return `<section class="section-cta">
    <div class="container">
      <div>
        <h2>Come and see our school</h2>
        <p>Visit a classroom, meet our teachers and ask about your child’s first day.</p>
      </div>
      <div class="cta-actions">
        <a href="/admissions/#visit" class="btn btn-gold">Book a visit</a>
        <a href="tel:${esc(settings.phone_e164)}" class="btn tour-chat">${icons.phone} Call us</a>
        <a href="${wa()}" class="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
      </div>
    </div>
  </section>`;
}

function enquiryForm(formTitle, formIntro, opts = {}) {
  const selected = opts.selected || '';
  return `<form action="/submit-enquiry" method="POST" class="gk-form" data-gk-validate="true">
    <input type="text" name="website_url" style="display:none;" tabindex="-1" autocomplete="off">
    <input type="hidden" name="form_timestamp" value="${Date.now()}">
    <div class="form-group">
      <label class="form-label" for="${opts.idPrefix || 'e'}_name">Parent / Guardian Name <span class="required">*</span></label>
      <input type="text" id="${opts.idPrefix || 'e'}_name" name="parent_name" class="form-control" required autocomplete="name">
      <span class="form-error-msg">Please enter your name.</span>
    </div>
    <div class="form-grid-2">
      <div class="form-group">
        <label class="form-label" for="${opts.idPrefix || 'e'}_phone">Mobile Number <span class="required">*</span></label>
        <input type="tel" id="${opts.idPrefix || 'e'}_phone" name="phone" class="form-control" required autocomplete="tel-national" placeholder="10-digit mobile" pattern="[0-9]{10}">
        <span class="form-error-msg">Please enter a valid 10-digit mobile number.</span>
      </div>
      <div class="form-group">
        <label class="form-label" for="${opts.idPrefix || 'e'}_email">Email (optional)</label>
        <input type="email" id="${opts.idPrefix || 'e'}_email" name="email" class="form-control" autocomplete="email">
      </div>
    </div>
    <div class="form-grid-2">
      <div class="form-group">
        <label class="form-label" for="${opts.idPrefix || 'e'}_prog">Programme of Interest <span class="required">*</span></label>
        <select id="${opts.idPrefix || 'e'}_prog" name="programme" class="form-control" required>
          <option value="">Select programme</option>
          ${content.programmes.map((p) => `<option value="${esc(p.title)}"${selected.includes(p.title) ? ' selected' : ''}>${esc(p.title)} (${esc(p.age_band)})</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label" for="${opts.idPrefix || 'e'}_date">Preferred Visit Date</label>
        <input type="date" id="${opts.idPrefix || 'e'}_date" name="visit_date" class="form-control">
      </div>
    </div>
    <div class="form-group">
      <label class="form-label" for="${opts.idPrefix || 'e'}_msg">Questions (optional)</label>
      <textarea id="${opts.idPrefix || 'e'}_msg" name="message" class="form-control" placeholder="Timings, transport, dietary needs, settling routines..."></textarea>
    </div>
    <label class="consent-checkbox-row">
      <input type="checkbox" name="consent" required value="1">
      <span class="consent-text">I agree to the <a href="/privacy-policy/">Privacy Policy</a> and consent to ${esc(settings.school_name)} contacting me about my enquiry. We never share your details. <span class="required">*</span></span>
    </label>
    <button type="submit" class="btn btn-primary" style="width:100%;">${formTitle} ${icons.arrowRight}</button>
  </form>`;
}

/* ------------------------------------------------------------------ *
 * Page assembly
 * ------------------------------------------------------------------ */

function renderPage({ title, active, contentHtml, description = '' }) {
  const pagePath = active === 'home' ? '/' : '/' + active + '/';
  const pageTitle = title === 'Home'
    ? `${esc(settings.school_name)} · Preschool in ${esc(settings.area)}, ${esc(settings.city)}`
    : `${title} · ${esc(settings.school_name)}, ${esc(settings.city)}`;
  const metaDesc = description || `${esc(settings.school_name)} — a child-centred preschool in ${esc(settings.area)}, ${esc(settings.city)}. Explore programmes, contact the school and arrange a visit.`;

  const schema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Preschool',
    name: settings.school_name,
    description: settings.tagline,
    url: SITE_URL,
    telephone: settings.phone_e164,
    email: settings.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings.address_line1,
      addressLocality: settings.city,
      addressRegion: settings.state,
      postalCode: settings.pincode,
      addressCountry: 'IN',
    },
    geo: { '@type': 'GeoCoordinates', latitude: settings.lat, longitude: settings.lng },
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>${pageTitle}</title>
  ${settings._gk_sample || active === 'thank-you' ? '<meta name="robots" content="noindex">' : ''}
  <meta name="description" content="${esc(metaDesc)}">
  <link rel="preload" href="/assets/src/fonts/fredoka.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/src/css/main.css">
  <script type="application/ld+json">${schema}</script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>

  ${renderHeader(active)}
  ${renderMobileNav(active)}

  <main id="main-content" tabindex="-1"${NAV.some(item => item.href === pagePath) ? ` data-school-page="${pagePath}"` : ''}>
    ${contentHtml}
  </main>

  <aside class="consent-banner hidden" aria-label="Cookie and analytics consent">
    <p>May we use analytics to see how families find our school? <a href="/privacy-policy/">Privacy policy</a>.</p>
    <div class="consent-banner-actions">
      <button type="button" class="btn btn-primary btn-sm" data-consent-action="accept">Accept</button>
      <button type="button" class="btn btn-secondary btn-sm" data-consent-action="decline">Decline</button>
    </div>
  </aside>

  ${renderFooter()}

  <script src="/assets/src/js/main.js" defer></script>
</body>
</html>`;
}

/* ------------------------------------------------------------------ *
 * Home page
 * ------------------------------------------------------------------ */

function sectionPhoto(slot) {
  const photo = schoolPhoto(slot);
  return photo ? `<img class="section-photo" src="${photo.src}" alt="${esc(photo.alt)}" width="1200" height="900" loading="lazy">` : '';
}

function getHomeHtml() {
  const photo = schoolPhoto('morning') || { src: '/assets/images/morning.svg', alt: '' };
  return `
  <section class="morning">
    <div class="morning-copy">
      <p class="location">${esc(settings.area)} · ${esc(settings.city)}</p>
      <h1>A first day<br>at <em>school.</em></h1>
      <p>Come in with your child. Meet the teacher, find a place for their bag and see what happens after you say goodbye.</p>
      <a href="/admissions/#visit" class="btn btn-primary">Plan a visit ${icons.arrowRight}</a>
    </div>
    <img src="${photo.src}" alt="${esc(photo.alt)}" width="840" height="680" fetchpriority="high">
  </section>
  <section class="container journal">
    <div><h2>Who will look after my child?</h2>${sectionPhoto('welcome')}</div>
    <div><p>Start with the person who’ll greet your child at the door. Tell the teacher what helps at home, whether it’s a familiar song or a few minutes with a book.</p>
    <p>Before you leave, agree on how you’ll hear about the morning and who to contact if plans change.</p>
    <a href="/about/">Meeting the teachers →</a></div>
  </section>
  <section class="container journal">
    <div><h2>From a pile of blocks to a bridge</h2>${sectionPhoto('bridge')}</div>
    <div><p>Two blocks stand upright. A third goes across the top. Can a toy bus fit underneath? What would make the bridge taller?</p>
    <p>A question like that gives children a reason to count, compare sizes and try again when the bridge falls.</p>
    <a href="/programmes/">Explore the age groups →</a></div>
  </section>
  ${ctaBand()}`;
}

function guide(title, intro, sections, tail = '') {
  return `${pageBanner(title, intro, [['Home', '/'], [title]])}
    <div class="container guide">${sections.map(([id, heading, body]) =>
      `<section class="journal" id="${id}"><div><h2>${heading}</h2>${sectionPhoto(id)}</div><div>${body}</div></section>`).join('')}</div>
    ${tail}`;
}

function getAboutHtml() {
  return guide('Meet the school', esc(settings.school_name), [
    ['teachers', 'The first conversation', `<p>Ask to meet the teacher for your child’s age group. What happens when a child wants to watch before joining in? How will you hear about their day?</p><p>Bring a question about your own child, too. A favourite game or a tricky goodbye is a good place to start.</p>`],
    ['office', 'Speak to the school office', `<p>To arrange a conversation with the head of school, call <a href="tel:${esc(settings.phone_e164)}">${esc(settings.phone_display)}</a>.</p><p>${esc(settings.hours_text)}</p><a href="/contact/">Get directions →</a>`],
  ], ctaBand());
}

function getProgrammesHtml() {
  const groups = content.programmes.map(p => [
    esc(p.slug), esc(p.title),
    `<p><strong>${esc(p.age_band)}</strong> · ${esc(p.timings)}</p>
     <p>${p.curriculum.map(esc).join(' · ')}</p>
     <details><summary>Daily routine</summary><ul>${p.schedule.split(' · ').map(item => `<li>${esc(item)}</li>`).join('')}</ul></details>`
  ]);
  return guide('Programmes', 'Compare age groups, classroom activities and timings.', [
    ['eligibility', 'Choosing a group', `<p>${esc(settings.admission_cutoff_text)}</p><p>For help deciding between two groups, <a href="/contact/">ask the school office</a>.</p>`],
    ...groups,
  ], ctaBand());
}

function getAdmissionsHtml(query = {}) {
  return guide('Admissions', settings.announce_enabled ? esc(settings.announce_text) : '', [
    ['process', 'How to apply', `<ol><li>Check the <a href="/programmes/">age groups and timings</a>.</li><li>Request a visit below. Wait for the office to confirm the date.</li><li>Meet the teacher and ask about availability in the group.</li><li>Complete registration in person once a place is offered.</li></ol>`],
    ['documents', 'What to bring', '<p>For registration, bring the birth certificate, immunisation record, proof of address and passport photographs. Please keep these documents off the enquiry form.</p>'],
    ['fees', 'Fees', `<p>Ask for the current fee schedule for your programme, including any materials, meals or extended care.</p><a href="${wa('Please send me the current programme fees.')}">Request fees on WhatsApp →</a>`],
    ['visit', 'Request a visit', enquiryForm('Request a visit', '', { selected: query.programme, idPrefix: 'adm' })],
  ]);
}

function getFacilitiesSafetyHtml() {
  return guide('Facilities &amp; safety', 'What to look for on your walk around the school.', [
    ['rooms', 'Inside the classroom', '<p>Start at your child’s height. Can they reach the books, find their water bottle and get to the washroom? Ask to see where they can rest when they need a break.</p>'],
    ['yard', 'Outside and at play', '<p>Walk the route from the classroom to the play area. Ask where children play in hot weather, who supervises the yard and who handles first aid.</p>'],
    ['pickup', 'Going home', '<p>Check who can collect your child and how the school verifies a change of pickup. Agree on a backup contact before the first day.</p><a href="/photo-child-safety-policy/">Child safety and photo policy →</a>'],
  ], ctaBand());
}

function getParentsHtml() {
  return guide('For parents', 'Getting ready for the first morning and keeping in touch.', [
    ['packing', 'Packing the bag', '<p>Choose a bag your child can open. Pack a water bottle and a change of clothes, and check with the teacher before sending snacks or a comfort toy.</p>'],
    ['goodbye', 'When goodbye is hard', '<p>Practise a short goodbye together. Use something your child recognises to explain when you’ll return, such as “after lunch”. Check the day’s routine with the teacher first.</p>'],
    ['updates', 'School updates', `<p><a href="/news/">Read public notices</a>. For a class circular, handbook or a change to today’s collection arrangements, contact the office directly.</p><a href="tel:${esc(settings.phone_e164)}">Call ${esc(settings.phone_display)}</a>`],
  ]);
}

function getNewsHtml() {
  const notices = settings.announce_enabled && settings.announce_text
    ? [['announcement', esc(settings.announce_text), '<p>Check the registration documents and request a date to meet the school.</p><a href="/admissions/">Admissions details →</a>']]
    : [['announcement', 'School notices', '<p>There are no public notices at the moment.</p>']];
  return guide('News', 'Current announcements from the school office.', notices);
}

function getContactHtml() {
  return `
  ${pageBanner('Contact Us', 'We would be glad to welcome you to our campus.', [['Home', '/'], ['Contact', '/contact/']])}
  <section class="section">
    <div class="container sidebar-layout">
      <div class="reveal-item">
        <h2>Get in touch</h2>
        <div class="contact-details">
          <div class="contact-detail"><div class="cd-icon">${icons.mapPin}</div><div><h3>Campus Address</h3><p>${esc(campusAddress)}</p></div></div>
          <div class="contact-detail"><div class="cd-icon">${icons.phone}</div><div><h3>Admissions Line</h3><a href="tel:${esc(settings.phone_e164)}">${esc(settings.phone_display)}</a></div></div>
          <div class="contact-detail"><div class="cd-icon">${icons.whatsapp}</div><div><h3>WhatsApp Helpdesk</h3><a href="${wa()}" target="_blank" rel="noopener noreferrer">Chat with us on WhatsApp</a></div></div>
          <div class="contact-detail"><div class="cd-icon">${icons.mail}</div><div><h3>Email</h3><a href="mailto:${esc(settings.email)}">${esc(settings.email)}</a></div></div>
          <div class="contact-detail"><div class="cd-icon">${icons.clock}</div><div><h3>Office &amp; Visiting Hours</h3><p>${esc(settings.hours_text)}</p></div></div>
        </div>
        <div style="margin-top:1.5rem;">
          <a href="${esc(settings.maps_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Get Directions ${icons.arrowRight}</a>
        </div>
      </div>
      <div class="side-card reveal-item" id="visit">
        <h2>Send an enquiry</h2>
        <p style="font-size:var(--fs-sm); margin-bottom:1.25rem;">Have a question about admissions, timings or transport? Reach out and we will respond promptly.</p>
        ${enquiryForm('Send Enquiry', '', { idPrefix: 'contact' })}
      </div>
    </div>
  </section>`;
}

function getThankYouHtml(refId = 'GK-VISIT-2026') {
  return `
  <section class="section" style="text-align:center;">
    <div class="container container-narrow">
      <div class="side-card reveal-item" style="padding:3rem 2rem;">
        <div style="width:64px; height:64px; background:var(--tint-mint); color:var(--ok); display:flex; align-items:center; justify-content:center; margin:0 auto 1.5rem;">${icons.check}</div>
        <h1>Thank you — your enquiry is received</h1>
        <p style="font-size:var(--fs-lg); color:var(--ink); margin:1rem auto; max-width:52ch;">We have recorded your enquiry under reference number <strong>${esc(refId)}</strong>.</p>
        <p style="color:var(--ink-soft); margin:0 auto 2rem; max-width:52ch;">Our admissions coordinator will contact you by phone within one working day to confirm your campus tour slot and share directions.</p>
        <div style="display:flex; gap:1rem; justify-content:center; flex-wrap:wrap;">
          <a href="${wa('Hi! I just submitted an enquiry on your website with reference ' + refId + '.')}" class="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
          <a href="/" class="btn btn-secondary">Return to Homepage</a>
        </div>
      </div>
    </div>
  </section>`;
}

function getPrivacyPolicyHtml() {
  return `
  ${pageBanner('Privacy Policy', 'Last updated: June 2026. Compliant with the DPDP Act 2023.', [['Home', '/'], ['Privacy Policy', '/privacy-policy/']])}
  <section class="section">
    <div class="container">
      <article class="prose">
        <h2>1. Our commitment</h2>
        <p>${esc(settings.school_name)} (“we”, “our”, “the school”) is committed to safeguarding personal information and practises strict data minimisation.</p>
        <h2>2. Data we collect</h2>
        <p>Through this website we collect only minimal prospective-parent enquiry data: parent or guardian name, a 10-digit mobile number, an optional email address, programme of interest and preferred visit time.</p>
        <p><strong>We do not collect children’s names, dates of birth or photographs through our online forms.</strong></p>
        <h2>3. Parental photo consent</h2>
        <p>Photographs published in our gallery or social channels are used only after obtaining signed written consent from parents. We never publish a child’s full name alongside a photograph.</p>
        <h2>4. Retention &amp; deletion</h2>
        <p>Prospective-parent enquiries are retained securely in our private administrative system for a maximum of ${esc(settings.retention_months)} months, after which they are purged. Parents may request immediate deletion of their contact record at any time by emailing <a href="mailto:${esc(settings.email)}">${esc(settings.email)}</a>.</p>
        <h2>5. Consent &amp; contact</h2>
        <p>By submitting an enquiry you consent to being contacted about your enquiry. You may withdraw consent at any time. For any privacy request, contact us at <a href="mailto:${esc(settings.email)}">${esc(settings.email)}</a>.</p>
      </article>
    </div>
  </section>`;
}

function getTermsHtml() {
  return `
  ${pageBanner('Terms of Service', 'The terms that govern the use of this website.', [['Home', '/'], ['Terms of Service', '/terms/']])}
  <section class="section">
    <div class="container">
      <article class="prose">
        <p>Welcome to the official website of ${esc(settings.school_name)}. By browsing this website, scheduling a visit or using our enquiry services, you agree to these terms.</p>
        <h2>1. Informational content</h2>
        <p>Programme descriptions, curriculum outlines and schedules reflect our ongoing educational framework. Final terms of enrolment, policies and fee structures are formalised in writing during campus registration.</p>
        <h2>2. Child protection</h2>
        <p>Users may not scrape, reproduce or reuse photographs or materials from this site.</p>
        <h2>3. Acceptable use</h2>
        <p>You agree not to misuse this website, submit false information or attempt to disrupt its operation.</p>
        <h2>4. Changes</h2>
        <p>We may update these terms from time to time. Continued use of the website constitutes acceptance of the revised terms.</p>
      </article>
    </div>
  </section>`;
}

function getChildSafetyPolicyHtml() {
  return `
  ${pageBanner('Child Safety &amp; Photo Policy', 'How we protect children’s privacy and digital identity.', [['Home', '/'], ['Child Safety Policy', '/photo-child-safety-policy/']])}
  <section class="section">
    <div class="container">
      <article class="prose">
        <h2>1. No online child identity exposure</h2>
        <p>We safeguard the privacy and digital identity of every child. Children’s full names, home addresses and pick-up routes are never shared online or in public materials.</p>
        <h2>2. Written parental consent</h2>
        <p>Before any group activity or celebration photograph is considered for publication, written consent from the parents of participating children is verified and logged.</p>
        <h2>3. Safe photography guidelines</h2>
        <p>Photographs focus on educational engagement, creative work and collaborative play. Staff and visitor personal devices are not used to photograph children during school hours.</p>
        <h2>4. Reporting a concern</h2>
        <p>Any child-safety concern may be raised directly with the school office at <a href="tel:${esc(settings.phone_e164)}">${esc(settings.phone_display)}</a> or <a href="mailto:${esc(settings.email)}">${esc(settings.email)}</a>.</p>
      </article>
    </div>
  </section>`;
}

function get404Html() {
  return `
  <section class="section" style="text-align:center;">
    <div class="container container-narrow">
      <div class="reveal-item">
        <span style="font-size:4.5rem; font-family:var(--font-head); font-weight:800; color:var(--navy); line-height:1;">404</span>
        <h1 style="margin:1rem 0;">Page not found</h1>
        <p style="margin:0 auto 2rem;">The page you are looking for may have moved or no longer exists. Let’s get you back on track.</p>
        <div style="display:flex; gap:1rem; justify-content:center; flex-wrap:wrap;">
          <a href="/" class="btn btn-primary">Return to Homepage</a>
          <a href="/programmes/" class="btn btn-secondary">Explore programmes</a>
          <a href="/admissions/#visit" class="btn btn-whatsapp">Book a visit</a>
        </div>
      </div>
    </div>
  </section>`;
}

/* ------------------------------------------------------------------ *
 * Router
 * ------------------------------------------------------------------ */

const ROUTES = {
  '/': () => ({ title: 'Home', active: 'home', html: getHomeHtml() }),

  '/about': () => ({ title: 'About Our School', active: 'about', html: getAboutHtml() }),
  '/programmes': () => ({ title: 'Programmes', active: 'programmes', html: getProgrammesHtml() }),
  '/admissions': () => ({ title: 'Admissions', active: 'admissions', html: getAdmissionsHtml(currentQuery) }),
  '/facilities-safety': () => ({ title: 'Facilities & Safety', active: 'facilities-safety', html: getFacilitiesSafetyHtml() }),
  '/news': () => ({ title: 'News', active: 'news', html: getNewsHtml() }),
  '/parents': () => ({ title: 'For parents', active: 'parents', html: getParentsHtml() }),
  '/contact': () => ({ title: 'Contact Us', active: 'contact', html: getContactHtml() }),
  '/thank-you': () => ({ title: 'Thank You', active: 'thank-you', html: getThankYouHtml(currentQuery.ref) }),
  '/privacy-policy': () => ({ title: 'Privacy Policy', active: 'privacy-policy', html: getPrivacyPolicyHtml() }),
  '/terms': () => ({ title: 'Terms of Service', active: 'terms', html: getTermsHtml() }),
  '/photo-child-safety-policy': () => ({ title: 'Child Safety & Photo Policy', active: 'safety-policy', html: getChildSafetyPolicyHtml() }),
};

// Share the local and deployed redirect map.
const redirects = new Map(require('../vercel.json').redirects.map(({ source, destination }) =>
  [source.replace(/\/$/, ''), destination]));
let currentQuery = {};

function resolvePage(pathname, query = {}) {
  currentQuery = query;
  const route = Object.hasOwn(ROUTES, pathname) ? ROUTES[pathname] : null;
  let status = 200;
  let result;

  if (route) {
    result = route();
  } else {
    status = 404;
    result = { title: 'Page Not Found', active: '404', html: get404Html() };
  }

  const html = renderPage({
    title: result.title,
    active: result.active || pathname.slice(1),
    contentHtml: result.html,
  });

  return { html, status };
}

module.exports = { ROUTES, resolvePage };

/* ------------------------------------------------------------------ *
 * Static assets
 * ------------------------------------------------------------------ */

const MIME = {
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.woff2': 'font/woff2',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

/* ------------------------------------------------------------------ *
 * Server
 * ------------------------------------------------------------------ */

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname.replace(/\/+$/, '') || '/';

  if (req.method === 'POST' && pathname === '/submit-enquiry') {
    let body = '';
    req.on('data', (chunk) => { body += chunk.toString(); });
    req.on('end', () => {
      const params = new URLSearchParams(body);
      if (params.get('website_url')) {
        res.writeHead(400, { 'Content-Type': 'text/plain' });
        return res.end('Spam detected.');
      }
      const refId = 'GK-' + Math.floor(100000 + Math.random() * 900000);
      res.writeHead(302, { Location: `/thank-you/?ref=${refId}` });
      return res.end();
    });
    return;
  }

  if (pathname.startsWith('/assets/')) {
    const filePath = path.join(ROOT_DIR, 'wp-content/themes/gk-theme', pathname);
    if (path.dirname(filePath) === imageDir && !publishedImages.has(path.basename(filePath))) {
      res.writeHead(404);
      return res.end();
    }
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
      return fs.createReadStream(filePath).pipe(res);
    }
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    return res.end('Asset not found');
  }

  if (redirects.has(pathname)) {
    const [target, fragment] = redirects.get(pathname).split('#');
    res.writeHead(308, { Location: target + parsedUrl.search + (fragment ? '#' + fragment : '') });
    return res.end();
  }
  currentQuery = Object.fromEntries(parsedUrl.searchParams);

  const { html, status } = resolvePage(pathname, currentQuery);

  res.writeHead(status, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log('\n======================================================');
    console.log('  Global Kids Preschool — Preview Server Running');
    console.log(`  http://localhost:${PORT}`);
    console.log('======================================================\n');
  });
}
