// For MyBaby: loads page.html into the YouCan landing page and puts the YouCan order form in place of the WhatsApp form.
(function () {
  if (document.getElementById('fmb')) return;
  var BASE = 'https://raw.githubusercontent.com/mery1993fh-ui/formybaby-page/main/';
  var FONTS = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=DM+Serif+Display&family=Nunito:wght@400;600;700;800&display=swap';
  var SEL = '.inner-express-checkout-form, .page-builder-express-checkout-wrapper, #express-checkout-section, [class*="express-checkout"]';


  var TR = {
    ar: {'Prénom': 'الاسم', 'Nom': 'النسب', 'Numéro de téléphone': 'رقم الهاتف', 'Address': 'العنوان والمدينة', 'Adresse': 'العنوان والمدينة', 'Ville': 'المدينة', 'City': 'المدينة', 'اشتري الآن': 'اشتري الآن'},
    fr: {'Prénom': 'Prénom', 'Nom': 'Nom', 'Numéro de téléphone': 'Numéro de téléphone', 'Address': 'Adresse et ville', 'Adresse': 'Adresse et ville', 'Ville': 'Ville', 'City': 'Ville', 'اشتري الآن': 'Acheter maintenant'}
  };
  function relabel() {
    var box = document.querySelector('.fmb-yc');
    if (!box) return;
    var t = TR[document.documentElement.lang === 'fr' ? 'fr' : 'ar'];
    box.querySelectorAll('label, span, p, div, button, a').forEach(function (e) {
      if (e.children.length) return;
      var o = e.getAttribute('data-fmb-o') || e.textContent.trim();
      if (t[o] === undefined) return;
      e.setAttribute('data-fmb-o', o);
      if (e.textContent !== t[o]) e.textContent = t[o];
      var b = e.closest('button');
      if (b && o === 'اشتري الآن') b.classList.add('fmb-buy');
    });
    box.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(function (e) {
      var o = e.getAttribute('data-fmb-p') || e.placeholder;
      if (t[o] === undefined) return;
      e.setAttribute('data-fmb-p', o);
      e.placeholder = t[o];
    });
  }
  var CSS = '.fmb-yc .fmb-buy{background:linear-gradient(180deg,#ffe07a,#f4b62a)!important;color:#3a2306!important;font-weight:800!important;font-size:20px!important;min-height:58px!important;border-radius:14px!important;border:0!important;box-shadow:0 6px 16px rgba(244,182,42,.35)!important;text-transform:none!important}' +
    '.fmb-yc .fmb-buy *{color:#3a2306!important;font-weight:800!important;font-size:20px!important}';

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
    relabel();
    new MutationObserver(relabel).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
    var k = 0, iv = setInterval(function () { relabel(); if (++k > 20) clearInterval(iv); }, 500);
  }

  fetch(BASE + 'page.html?v=' + Date.now()).then(function (r) { return r.text(); }).then(function (html) {
    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    var l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = FONTS;
    document.head.appendChild(l);
    document.head.appendChild(tmp.querySelector('style'));
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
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
