// For MyBaby: loads page.html into the YouCan landing page and puts the YouCan order form in place of the WhatsApp form.
(function () {
  if (document.getElementById('fmb')) return;
  var BASE = 'https://raw.githubusercontent.com/mery1993fh-ui/formybaby-page/main/';
  var FONTS = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=DM+Serif+Display&family=Nunito:wght@400;600;700;800&display=swap';
  var SEL = '.inner-express-checkout-form, .page-builder-express-checkout-wrapper, #express-checkout-section, [class*="express-checkout"]';

  function attach(c) {
    var sec = c.closest('section') || c;
    var old = document.getElementById('order');
    if (!old || sec.closest('#fmb')) return;
    var box = document.createElement('div');
    box.className = 'fmb-yc';
    var h = old.querySelector('h3');
    if (h) box.appendChild(h.cloneNode(true));
    box.appendChild(sec);
    old.parentNode.insertBefore(box, old);
    old.id = 'order-wa';
    old.style.display = 'none';
    box.id = 'order';
  }

  fetch(BASE + 'page.html?v=' + Date.now()).then(function (r) { return r.text(); }).then(function (html) {
    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    var l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = FONTS;
    document.head.appendChild(l);
    document.head.appendChild(tmp.querySelector('style'));
    var page = tmp.querySelector('#fmb');
    var app = document.getElementById('app');
    if (app && app.parentNode) app.parentNode.insertBefore(page, app);
    else document.body.insertBefore(page, document.body.firstChild);
    var s = document.createElement('script');
    s.textContent = tmp.querySelector('script').textContent;
    document.body.appendChild(s);
    var n = 0;
    (function wait() {
      var c = document.querySelector(SEL);
      if (c) { try { attach(c); } catch (e) {} }
      else if (n++ < 60) setTimeout(wait, 250);
    })();
  });
})();
