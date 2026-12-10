import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { publicStoreLink, storePresentation } from '../public/download/store-links.mjs';
import { continueTarget, isHandheldDevice, openOnHandheld } from '../public/open/link-policy.mjs';

const verify = 'https://auth.dnagymai.com/auth/v1/verify?token=setup-token-value-99&type=recovery&redirect_to=dnagymai%3A%2F%2Fauth%2Fcallback';

describe('download store buttons', () => {
  it('keeps empty and non-listing addresses off the page', () => {
    const hidden = storePresentation({ appleAppStoreUrl: '', googlePlayUrl: '' });
    assert.equal(hidden.apple, null);
    assert.equal(hidden.google, null);
    assert.equal(publicStoreLink('apple', 'https://testflight.apple.com/join/abc'), null);
    assert.equal(publicStoreLink('apple', 'https://apps.apple.com/app/id123')?.startsWith('https://apps.apple.com/'), true);
    assert.equal(publicStoreLink('google', 'https://play.google.com/store/apps/details?id=com.dna')?.includes('/store/apps/'), true);
    assert.equal(publicStoreLink('google', 'https://example.com/store/apps/details?id=com.dna'), null);
    const config = JSON.parse(readFileSync(new URL('../public/download/stores.json', import.meta.url), 'utf8'));
    assert.equal(config.appleAppStoreUrl, '');
    assert.equal(config.googlePlayUrl, '');
  });
});

describe('password continuation page', () => {
  it('does not follow a password link from a computer or an untrusted address', () => {
    assert.equal(continueTarget(verify)?.includes('/auth/v1/verify'), true);
    assert.equal(continueTarget('https://evil.example/auth/v1/verify?token=setup-token-value-99&type=recovery&redirect_to=dnagymai%3A%2F%2Fauth%2Fcallback'), null);
    assert.equal(continueTarget('https://auth.dnagymai.com/auth/v1/verify?token=setup-token-value-99&type=recovery&redirect_to=https%3A%2F%2Fevil.example'), null);
    assert.equal(isHandheldDevice({ userAgent: 'Mozilla/5.0 (Macintosh)', maxTouchPoints: 0 }), false);
    assert.equal(isHandheldDevice({ userAgent: 'Mozilla/5.0 (iPhone)', maxTouchPoints: 0 }), true);
    assert.equal(openOnHandheld(false, verify), null);
    assert.equal(openOnHandheld(true, continueTarget(verify))?.startsWith('https://auth.dnagymai.com/'), true);
    const page = readFileSync(new URL('../public/open/continue.js', import.meta.url), 'utf8');
    const clickAt = page.indexOf("addEventListener('click'");
    const assignAt = page.indexOf('location.assign');
    assert.ok(clickAt > -1 && assignAt > clickAt);
    assert.equal(page.indexOf('location.assign', assignAt + 1), -1);
    assert.doesNotMatch(page, /location\s*=/);
    const html = readFileSync(new URL('../public/open/index.html', import.meta.url), 'utf8');
    assert.equal(html.includes('auth/v1/verify'), false);
    assert.match(html, /https:\/\/dnagymai\.com\/download/);
  });
});
