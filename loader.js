// For MyBaby: loads page.html into the YouCan landing page and puts the YouCan order form in place of the WhatsApp form.
(function () {
  if (document.getElementById('fmb')) return;
  var BASE = 'https://raw.githubusercontent.com/mery1993fh-ui/formybaby-page/main/';
  var FONTS = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=DM+Serif+Display&family=Nunito:wght@400;600;700;800&display=swap';
  var SEL = '.inner-express-checkout-form, .page-builder-express-checkout-wrapper, #express-checkout-section, [class*="express-checkout"]';


  var TR = {
    ar: {'Veuillez vérifier vos informations': 'عافاك تأكدي من المعلومات اللي كتبتي 👇', 'Veuillez saisir votre prénom': 'عافاك كتبي الإسم ديالك', 'Veuillez saisir votre nom': 'عافاك كتبي النسب ديالك', 'Veuillez saisir votre nom de famille': 'عافاك كتبي النسب ديالك', 'Veuillez saisir votre numéro de téléphone': 'عافاك كتبي رقم الهاتف', 'Veuillez sélectionner votre région': 'عافاك كتبي العنوان', 'Veuillez saisir votre ville': 'عافاك كتبي المدينة', 'الإسم الكامل': 'الاسم الكامل', 'الدفع عند الاستلام 💵 والتوصيل حتى لباب الدار': 'الدفع عند الاستلام 💵 والتوصيل حتى لباب الدار', 'Prénom': 'الإسم', 'Nom': 'النسب', 'Nom de famille': 'النسب', 'الإسم': 'الإسم', 'النسب': 'النسب', 'E-mail': 'الإيميل (اختياري)', 'Email': 'الإيميل (اختياري)', 'الإيميل (اختياري)': 'الإيميل (اختياري)', 'Numéro de téléphone': 'رقم الهاتف', 'Address': 'العنوان', 'Adresse': 'العنوان', 'Ville': 'المدينة', 'City': 'المدينة', 'اشتري الآن': 'اشتري الآن', 'الاسم الكامل': 'الاسم الكامل', 'المدينة': 'المدينة', 'العنوان': 'العنوان', 'رقم الهاتف': 'رقم الهاتف', 'Téléphone': 'رقم الهاتف', 'Region': 'العنوان', 'Nom complet': 'الاسم الكامل'},
    fr: {'الإسم الكامل': 'Nom complet', 'الدفع عند الاستلام 💵 والتوصيل حتى لباب الدار': 'Paiement à la livraison 💵 · Livraison à domicile', 'Prénom': 'Prénom', 'Nom': 'Nom', 'Nom de famille': 'Nom', 'الإسم': 'Prénom', 'النسب': 'Nom', 'E-mail': 'E-mail (facultatif)', 'Email': 'E-mail (facultatif)', 'الإيميل (اختياري)': 'E-mail (facultatif)', 'Numéro de téléphone': 'Numéro de téléphone', 'Address': 'Adresse', 'Adresse': 'Adresse', 'Ville': 'Ville', 'City': 'Ville', 'اشتري الآن': 'Acheter maintenant', 'الاسم الكامل': 'Nom complet', 'المدينة': 'Ville', 'العنوان': 'Adresse', 'رقم الهاتف': 'Numéro de téléphone', 'Téléphone': 'Numéro de téléphone', 'Region': 'Adresse', 'Nom complet': 'Nom complet'}
  };
  function toast() {
    var t = TR[document.documentElement.lang === 'fr' ? 'fr' : 'ar'];
    document.querySelectorAll('.toast .alert-message p, .toast .alert-message').forEach(function (e) {
      if (e.children.length) return;
      var o = e.getAttribute('data-fmb-o') || e.textContent.trim();
      if (t[o] === undefined) return;
      e.setAttribute('data-fmb-o', o);
      if (e.textContent !== t[o]) e.textContent = t[o];
    });
  }
  function relabel() {
    toast();
    var box = document.querySelector('.fmb-yc');
    if (!box) return;
    var t = TR[document.documentElement.lang === 'fr' ? 'fr' : 'ar'];
    box.querySelectorAll('label, span, p, div, button, a, strong').forEach(function (e) {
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
  var CSS = [
    '.toast{display:none!important}',
    '.toast.is-visible{display:block!important;position:fixed!important;top:78px!important;bottom:auto!important;left:12px!important;right:12px!important;transform:none!important;opacity:1!important;z-index:2147483000!important}',
    '.toast .alert{border-radius:14px!important;box-shadow:0 8px 24px rgba(0,0,0,.18)!important;margin:0!important}',
    '.toast .alert-message p{font-size:16px!important;font-weight:800!important;margin:0!important;font-family:Cairo,Tahoma,sans-serif!important}',
    '.fmb-yc .validate-error{color:#c0262d!important;font-weight:700!important;font-size:14px!important}',
    '.fmb-yc{background:var(--soft);border:2px solid var(--line);border-radius:22px;padding:20px 18px 18px;margin-top:8px;box-shadow:0 10px 28px rgba(178,58,107,.10)}',
    '.fmb-yc>h3{text-align:center;color:var(--rose);margin:0 0 6px}',
    '.fmb-yc section,.fmb-yc .inner-express-checkout-form,.fmb-yc .page-builder-express-checkout-wrapper,.fmb-yc .checkout,.fmb-yc .checkout .main,.fmb-yc #express-checkout-section,.fmb-yc .checkout-form,.fmb-yc .checkout-groups{background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;max-width:none!important;width:100%!important}',
    '.fmb-yc form{background:transparent!important;padding:0!important;margin:0!important;border-radius:0!important;display:block!important}',
    '.fmb-yc .product-price-container,.fmb-yc .checkout-heading,.fmb-yc .ec-form-pre-footer:empty,.fmb-yc .ec-form-footer:empty{display:none!important}',
    '.fmb-yc .fr-view p{margin:0 0 14px!important;text-align:center!important}',
    '.fmb-yc .fr-view p strong,.fmb-yc .fr-view p span{display:inline-block;background:#e9f7ef;color:#1f7a45!important;border:1.5px solid #1f9d55;border-radius:14px;padding:6px 14px;font-size:14px!important;font-weight:800}',
    '.fmb-yc .form-group{margin:0 0 12px!important;display:grid;gap:4px}',
    '.fmb-yc .form-label{font-weight:700!important;font-size:15px!important;color:var(--ink)!important;margin:0!important;text-align:start}',
    '.fmb-yc input{width:100%;min-height:50px!important;font-size:16px!important;border:1.5px solid var(--line)!important;border-radius:12px!important;padding:10px 14px!important;background:#fff!important;color:var(--ink)!important;box-shadow:none!important}',
    '.fmb-yc input:focus{border-color:var(--rose)!important;outline:0}',
    '.fmb-yc .add-to-cart-section{margin-top:6px!important}',
    '.fmb-yc .fmb-buy{width:100%;background:linear-gradient(180deg,#ffe07a,#f4b62a)!important;color:#3a2306!important;font-weight:800!important;font-size:20px!important;min-height:58px!important;border-radius:14px!important;border:0!important;box-shadow:0 6px 16px rgba(244,182,42,.35)!important;text-transform:none!important}',
    '.fmb-yc .fmb-buy *{color:#3a2306!important;font-weight:800!important;font-size:20px!important}'
  ].join('');

  function done() { document.documentElement.classList.remove('fmb-wait'); }
  function attach(c) {
    var sec = c.closest('section') || c;
    var old = document.getElementById('order');
    if (!old || sec.closest('#fmb')) return;
    var box = document.createElement('div');
    box.className = 'fmb-yc';
    var h = old.querySelector('h3');
    if (h) { var hc = h.cloneNode(true); hc.classList.remove('rv'); hc.style.transitionDelay = ''; box.appendChild(hc); }
    box.appendChild(sec);
    old.parentNode.insertBefore(box, old);
    old.id = 'order-wa';
    old.style.display = 'none';
    box.id = 'order';
    relabel();
    new MutationObserver(relabel).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
    var busy = 0, mo = new MutationObserver(function () { if (busy) return; busy = 1; relabel(); setTimeout(function () { busy = 0; }, 50); });
    mo.observe(box, {childList: true, subtree: true});
    new MutationObserver(function (ms) {
      var hit = ms.some(function (m) { return [].some.call(m.addedNodes, function (n) { return n.nodeType === 1 && (n.closest('.toast') || n.querySelector('.toast')); }); });
      if (!hit) return;
      toast();
      var f = box.querySelector('.has-error');
      if (f) f.scrollIntoView({behavior: 'smooth', block: 'center'});
    }).observe(document.body, {childList: true, subtree: true});
    var k = 0, iv = setInterval(function () { relabel(); if (++k > 20) clearInterval(iv); }, 500);
  }

  // Try GitHub first, then the jsDelivr copy, then GitHub once more, each with a 5 s limit,
  // so a slow or failed request doesn't leave the plain YouCan form on screen.
  var CDN = 'https://cdn.jsdelivr.net/gh/mery1993fh-ui/formybaby-page@main/';
  function get1(u) {
    var ctl = window.AbortController ? new AbortController() : null;
    var tm = ctl ? setTimeout(function () { ctl.abort(); }, 5000) : 0;
    return fetch(u, ctl ? {signal: ctl.signal} : undefined).then(function (r) {
      clearTimeout(tm);
      if (!r.ok) throw new Error('http ' + r.status);
      return r.text();
    }, function (e) { clearTimeout(tm); throw e; });
  }
  function getPage() {
    var urls = [BASE + 'page.html?v=' + Date.now(), CDN + 'page.html', BASE + 'page.html?r=' + Date.now()];
    return urls.reduce(function (p, u) { return p.catch(function () { return get1(u); }); }, Promise.reject());
  }

  getPage().then(function (html) {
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
      if (c) { try { attach(c); } catch (e) {} done(); }
      else if (n++ < 60) setTimeout(wait, 250);
      else done();
    })();
  }).catch(done);
})();
