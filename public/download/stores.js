import { storePresentation } from './store-links.mjs';

const buttons = document.querySelector('#store-buttons');
const appleNote = document.querySelector('#store-beta-apple');
const googleNote = document.querySelector('#store-beta-google');

function storeAnchor(label, href) {
  const link = document.createElement('a');
  link.className = 'store-link';
  link.href = href;
  link.rel = 'noopener noreferrer';
  link.textContent = label;
  return link;
}

try {
  const response = await fetch('/download/stores.json', { cache: 'no-store' });
  if (!response.ok) throw new Error('stores');
  const presentation = storePresentation(await response.json());
  if (presentation.apple && buttons) {
    buttons.hidden = false;
    buttons.append(storeAnchor('Download on the App Store', presentation.apple));
    if (appleNote) appleNote.hidden = true;
  }
  if (presentation.google && buttons) {
    buttons.hidden = false;
    buttons.append(storeAnchor('Get it on Google Play', presentation.google));
    if (googleNote) googleNote.hidden = true;
  }
} catch {
  // Beta instructions stay visible when the config cannot be read.
}
