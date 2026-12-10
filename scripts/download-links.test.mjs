import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { publicStoreLink, storePresentation } from '../public/download/store-links.mjs';
import { continueTarget, isHandheldDevice } from '../public/open/link-policy.mjs';

const verify = 'https://auth.dnagymai.com/auth/v1/verify?token=setup-token-value-99&type=recovery&redirect_to=dnagymai%3A%2F%2Fauth%2Fcallback';
const headers = readFileSync(new URL('../public/_headers', import.meta.url), 'utf8');

const browsers = [
  ['iPhone Safari', 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1', 5],
  ['iPhone Gmail', 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) GSA/343.0 Mobile/15E148 Safari/604.1', 5],
  ['iPhone Chrome', 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0.6778.73 Mobile/15E148 Safari/604.1', 5],
  ['Android Chrome', 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.6778.39 Mobile Safari/537.36', 5],
  ['Android Gmail', 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.6778.39 Mobile Safari/537.36 GSA/343.0', 5],
];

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
  it('accepts a phone tap and rejects an untrusted address', () => {
    assert.equal(continueTarget(verify)?.includes('/auth/v1/verify'), true);
    assert.equal(continueTarget('https://evil.example/auth/v1/verify?token=setup-token-value-99&type=recovery&redirect_to=dnagymai%3A%2F%2Fauth%2Fcallback'), null);
    assert.equal(continueTarget('https://auth.dnagymai.com/auth/v1/verify?token=setup-token-value-99&type=recovery&redirect_to=https%3A%2F%2Fevil.example'), null);
    for (const [name, userAgent, maxTouchPoints] of browsers) {
      assert.equal(isHandheldDevice({ userAgent, maxTouchPoints }), true, name);
    }
    assert.equal(isHandheldDevice({
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko)',
      maxTouchPoints: 0,
    }), false);
    assert.equal(isHandheldDevice({
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko)',
      maxTouchPoints: 5,
    }), true);

    const page = readFileSync(new URL('../public/open/continue.js', import.meta.url), 'utf8');
    const clickAt = page.indexOf("addEventListener('click'");
    const assignAt = page.indexOf('location.assign');
    assert.ok(clickAt > -1 && assignAt > clickAt);
    assert.equal(page.indexOf('location.assign', assignAt + 1), -1);
    assert.doesNotMatch(page, /location\s*=|fetch\(|sendBeacon|google-analytics|cloudflareinsights|console\./);
    const html = readFileSync(new URL('../public/open/index.html', import.meta.url), 'utf8');
    assert.equal(html.includes('auth/v1/verify'), false);
    assert.match(html, /https:\/\/dnagymai\.com\/download/);
    assert.match(html, /<button type="button" id="continue-button"/);
    assert.doesNotMatch(html, /id="continue-phone" hidden/);
    assert.doesNotMatch(html, /type="module"/);
    const policies = headers.match(/Content-Security-Policy:.*/g) ?? [];
    assert.equal(policies.length, 1);
    assert.match(policies[0], /script-src 'self'/);
    assert.match(policies[0], /connect-src 'self'/);
    assert.doesNotMatch(policies[0], /unsafe-inline|unsafe-eval|\*/);
  });
});
