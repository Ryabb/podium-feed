(function () {
  var PORT = 47123;  // the app listens here, on this computer only
  var msg = document.getElementById('msg');
  var q = new URLSearchParams(window.location.search);
  var error = q.get('error'), code = q.get('code'), state = q.get('state');
  // Don't leave the one-time code in the address bar or browser history.
  if (window.location.search) history.replaceState(null, '', window.location.pathname);
  var ok = /^[A-Za-z0-9._~-]{1,2048}$/;
  if (error) {
    msg.textContent = 'Zoom did not complete the sign-in. You can close this page and try again from the app.';
  } else if (code && !state && ok.test(code)) {
    msg.textContent = 'Authorized. Open Speaker Feed for NDI and click "Sign in with Zoom" to finish.';
  } else if (code && state && ok.test(code) && ok.test(state)) {
    msg.textContent = 'Returning to the app on this computer. If nothing happens, make sure the app is open and click "Sign in with Zoom" again.';
    window.location.replace('http://127.0.0.1:' + PORT + '/callback?code=' +
      encodeURIComponent(code) + '&state=' + encodeURIComponent(state));
  } else {
    msg.textContent = 'This page is only used while signing in to Speaker Feed for NDI.';
  }
})();
