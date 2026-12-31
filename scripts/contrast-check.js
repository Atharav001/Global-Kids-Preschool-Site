/**
 * WCAG 2.2 AA Contrast Verification Script
 * Validates design token combinations from DESIGN.md §2.1
 */

function hexToRgb(hex) {
  const cleanHex = hex.replace('#', '');
  const bigint = parseInt(cleanHex, 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255
  };
}

function luminance(r, g, b) {
  const a = [r, g, b].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function contrast(hex1, hex2) {
  const rgb1 = hexToRgb(hex1);
  const rgb2 = hexToRgb(hex2);
  const lum1 = luminance(rgb1.r, rgb1.g, rgb1.b);
  const lum2 = luminance(rgb2.r, rgb2.g, rgb2.b);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return (brightest + 0.05) / (darkest + 0.05);
}

const colors = {
  plum: '#452075',
  purple: '#6930A6',
  skyLight: '#793BB6',
  sunshine: '#FFDA38',
  navy: '#096061',
  lightCopy: '#DEF1E9',
  berry: '#A33F35',
  bg: '#FFFCF5',
  surface: '#FFFFFF',
  ink: '#113D42',
  inkSoft: '#445E61',
  sun: '#FFCE49',
  onSun: '#113D42',
  blue: '#075D68',
  navy900: '#073E46',
  tintSky: '#E2F3FF',
  tintMint: '#DDF6EB',
  tintBlush: '#FFE5DE',
  tintLilac: '#EDE6FF',
  tintSun: '#FFF0BF'
};

const checks = [
  { name: 'Header on white', fg: colors.plum, bg: colors.surface, min: 4.5 },
  { name: 'Visit button', fg: colors.plum, bg: colors.sunshine, min: 4.5 },
  { name: 'Active link on white', fg: colors.purple, bg: colors.surface, min: 4.5 },
  { name: 'Welcome on lightest purple', fg: colors.surface, bg: colors.skyLight, min: 4.5 },
  { name: 'Yellow title on lightest purple', fg: colors.sunshine, bg: colors.skyLight, min: 3 },
  { name: 'White banner title on teal', fg: colors.surface, bg: colors.navy, min: 4.5 },
  { name: 'Banner copy on teal', fg: colors.lightCopy, bg: colors.navy, min: 4.5 },
  { name: 'Gold highlight on teal', fg: colors.sun, bg: colors.navy, min: 4.5 },
  { name: 'Berry heading on Sky', fg: colors.berry, bg: colors.tintSky, min: 4.5 },
  { name: 'Berry heading on Cream', fg: colors.berry, bg: colors.bg, min: 4.5 },
  { name: 'Ink on App BG (body)', fg: colors.ink, bg: colors.bg, min: 4.5 },
  { name: 'Ink on White Surface (body)', fg: colors.ink, bg: colors.surface, min: 4.5 },
  { name: 'Ink Soft on App BG (secondary)', fg: colors.inkSoft, bg: colors.bg, min: 4.5 },
  { name: 'Ink Soft on White Surface (secondary)', fg: colors.inkSoft, bg: colors.surface, min: 4.5 },
  { name: 'On-Sun Text on Sun Button', fg: colors.onSun, bg: colors.sun, min: 4.5 },
  { name: 'Trust Blue on App BG (headings/links)', fg: colors.blue, bg: colors.bg, min: 4.5 },
  { name: 'Trust Blue on White Surface', fg: colors.blue, bg: colors.surface, min: 4.5 },
  { name: 'White Text on Navy Footer', fg: '#FFFFFF', bg: colors.navy900, min: 4.5 },
  { name: 'Ink on Sky Tint', fg: colors.ink, bg: colors.tintSky, min: 4.5 },
  { name: 'Ink on Mint Tint', fg: colors.ink, bg: colors.tintMint, min: 4.5 },
  { name: 'Ink on Blush Tint', fg: colors.ink, bg: colors.tintBlush, min: 4.5 },
  { name: 'Ink on Lilac Tint', fg: colors.ink, bg: colors.tintLilac, min: 4.5 },
  { name: 'Ink on Sun Tint', fg: colors.ink, bg: colors.tintSun, min: 4.5 }
];

console.log('=== WCAG 2.2 AA Contrast Verification ===');
let failed = 0;

checks.forEach((item) => {
  const ratio = contrast(item.fg, item.bg);
  const passed = ratio >= item.min;
  const status = passed ? 'PASS' : 'FAIL';
  console.log(`[${status}] ${item.name}: ${ratio.toFixed(2)}:1 (Requires >= ${item.min}:1)`);
  if (!passed) failed++;
});

if (failed > 0) {
  console.error(`\nFailed ${failed} contrast checks!`);
  process.exit(1);
} else {
  console.log('\nAll contrast checks PASSED successfully!');
}
