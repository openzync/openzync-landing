// Static gtag init — no inline snippet, so the nonce-less static CSP holds.
// The measurement ID travels on the script tag's data-ga-id attribute.
(function () {
  var el = document.currentScript;
  var id = el ? el.getAttribute("data-ga-id") : null;
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;
  gtag("js", new Date());
  if (id) gtag("config", id);
})();
