/**
 * Classic script so Safari, Chrome, Gmail's in-app browser and Android browsers
 * can run it. The one-time link is opened only after a tap.
 * Keep the checks aligned with link-policy.mjs.
 */
(function () {
  var VERIFY_HOSTS = {
    'auth.dnagymai.com': true,
    'gdvxkctbcsuvbmzuzbsx.supabase.co': true,
  };
  var APP_REDIRECT = 'dnagymai://auth/callback';

  function isHandheldDevice(input) {
    var ua = (input && input.userAgent) || '';
    if (/Android|iPhone|iPod|iPad|Mobile|GSA|CriOS|FxiOS|EdgiOS/i.test(ua)) return true;
    var points = input && input.maxTouchPoints ? input.maxTouchPoints : 0;
    return points > 1 && /Macintosh|Mac OS X/i.test(ua);
  }

  function continueTarget(raw) {
    if (!raw) return null;
    var url;
    try {
      url = new URL(raw);
    } catch (error) {
      return null;
    }
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    if (!VERIFY_HOSTS[url.hostname]) return null;
    if (url.pathname !== '/auth/v1/verify') return null;
    if (url.searchParams.get('type') !== 'recovery') return null;
    if (url.searchParams.get('redirect_to') !== APP_REDIRECT) return null;
    var token = url.searchParams.get('token') || '';
    if (token.length < 16) return null;
    if (url.searchParams.has('password') || url.searchParams.has('temporary_password')) return null;
    return url.toString();
  }

  var params = new URLSearchParams(window.location.search);
  var target = continueTarget(params.get('next'));
  var handheld = isHandheldDevice({
    userAgent: navigator.userAgent,
    maxTouchPoints: navigator.maxTouchPoints,
  });
  var desktop = document.querySelector('#continue-desktop');
  var phone = document.querySelector('#continue-phone');
  var invalid = document.querySelector('#continue-invalid');
  var button = document.querySelector('#continue-button');

  if (!target) {
    if (phone) phone.hidden = true;
    if (desktop) desktop.hidden = true;
    if (invalid) invalid.hidden = false;
  } else if (!handheld && desktop) {
    desktop.hidden = false;
  }

  if (button) {
    button.addEventListener('click', function () {
      var next = continueTarget(params.get('next'));
      if (next) window.location.assign(next);
    });
  }
  document.documentElement.dataset.passwordContinue = target ? (handheld ? 'phone' : 'computer') : 'invalid';
})();
