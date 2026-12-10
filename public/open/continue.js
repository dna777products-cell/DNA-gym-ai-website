import { continueTarget, isHandheldDevice, openOnHandheld } from './link-policy.mjs';

const params = new URLSearchParams(window.location.search);
const target = continueTarget(params.get('next'));
const handheld = isHandheldDevice({
  userAgent: navigator.userAgent,
  maxTouchPoints: navigator.maxTouchPoints,
});
const desktop = document.querySelector('#continue-desktop');
const phone = document.querySelector('#continue-phone');
const invalid = document.querySelector('#continue-invalid');
const button = document.querySelector('#continue-button');

if (!target) {
  if (desktop) desktop.hidden = true;
  if (phone) phone.hidden = true;
  if (invalid) invalid.hidden = false;
} else if (handheld) {
  if (desktop) desktop.hidden = true;
  if (phone) phone.hidden = false;
}

button?.addEventListener('click', () => {
  const next = openOnHandheld(handheld, target);
  if (next) window.location.assign(next);
});
