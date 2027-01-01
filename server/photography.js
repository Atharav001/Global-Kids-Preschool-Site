const fs = require('fs');
const path = require('path');
const photos = require('../seed/photos.json');

const imageDir = path.resolve(__dirname, '../wp-content/themes/gk-theme/assets/images');
const slots = [
  'morning', 'welcome', 'bridge', 'teachers', 'office', 'toddler',
  'nursery', 'daycare', 'rooms', 'yard', 'packing', 'process',
];

function isApproved(photo) {
  return photo?.approved === true && typeof photo.alt === 'string' && photo.alt.trim().length > 0;
}

const publishedImages = new Set(['morning.svg']);
for (const slot of slots) {
  const name = slot + '.webp';
  if (isApproved(photos[slot]) && fs.existsSync(path.join(imageDir, name))) publishedImages.add(name);
}

function schoolPhoto(slot) {
  const name = slot + '.webp';
  if (!publishedImages.has(name)) return null;
  return { src: '/assets/images/' + name, alt: photos[slot].alt.trim() };
}

module.exports = { imageDir, isApproved, publishedImages, schoolPhoto };
