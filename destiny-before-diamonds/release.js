/* Destiny Before Diamonds: public release controls (Chief 2026-12-08 22:20).
   Each edition activates independently. Change one flag; nothing else needs rebuilding.
   - editions.<name>.live: true  -> button goes straight to secure Shopify checkout.
   - editions.<name>.live: false -> button and price hidden; paperback shows COMING TO AMAZON.
   - Amazon is the preferred paperback channel: when the ASIN is LIVE in /assets/ironpen-hybrid.js ('dbd'),
     the AVAILABLE ON AMAZON button appears on the paperback card automatically.
   - teaser: false hides the free-preview section until its delivery is tested. */
window.DBD = {
  shop: 'https://cj52jm-ie.myshopify.com',
  ref: 'angela-davis',
  teaser: true,
  editions: {
    interactive: { live: true,  variant: '53840614850871', price: '9.99',  label: 'Interactive digital edition' },
    paperback:   { live: false, variant: '53840548659511', price: '13.99', label: 'Paperback' },
    bundle:      { live: false, variant: '53840648896823', price: '19.99', label: 'Paperback + Interactive edition' }
  },
  teaserEndpoint: 'https://n8n.srv1325780.hstgr.cloud/webhook/ironpen-dbd-teaser-optin'
};
(function () {
  var D = window.DBD;
  function note(el, msg) {
    var n = el.parentNode.querySelector('.gate-note');
    if (!n) { n = document.createElement('p'); n.className = 'gate-note'; n.setAttribute('role', 'status'); el.parentNode.appendChild(n); }
    n.textContent = msg;
  }
  Object.keys(D.editions).forEach(function (k) {
    var e = D.editions[k];
    document.querySelectorAll('[data-edition="' + k + '"]').forEach(function (btn) {
      if (e.live) {
        btn.href = D.shop + '/cart/' + e.variant + ':1?ref=' + D.ref;
      } else {
        btn.hidden = true;
      }
    });
    document.querySelectorAll('[data-price="' + k + '"]').forEach(function (p) { p.textContent = '$' + e.price; });
    document.querySelectorAll('[data-edition-block="' + k + '"]').forEach(function (b) { b.hidden = !e.live; });
    document.querySelectorAll('[data-soon="' + k + '"]').forEach(function (s) { s.hidden = e.live; });
  });
  var amz = document.querySelector('[data-amazon="dbd"]');
  if (amz && window.IronPenHybrid) {
    var html = IronPenHybrid.amazonButton('dbd', 'btn btn-wine');
    if (html) { amz.innerHTML = html; var soon = document.querySelector('[data-soon="paperback"]'); if (soon) soon.hidden = true; }
  }
  var teaser = document.getElementById('teaser');
  if (teaser) teaser.hidden = !D.teaser;
  var f = document.querySelector('form.signup');
  if (f && D.teaser) {
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ph = f.querySelector('[name=phone]'); var body = { email: f.querySelector('[name=email]').value.trim(), phone: ph ? ph.value.replace(/[^0-9+]/g, '').slice(0, 16) : '', sms_consent: !!(f.querySelector('[name=sms_consent]') && f.querySelector('[name=sms_consent]').checked && ph && ph.value.replace(/[^0-9]/g, '').length >= 10), author: 'angela', edition: 'Angela Davis Edition', booklet: 'dbd-teaser',
        consent_delivery: f.querySelector('[name=consent_delivery]').checked,
        consent_marketing: f.querySelector('[name=consent_marketing]').checked,
        website: f.querySelector('[name=website]').value };
      var btn = f.querySelector('[type=submit]'); if (btn) btn.disabled = true;
      note(f, 'Sending your preview...');
      // Success is shown only when the backend explicitly confirms enrollment (2xx AND no ok:false / error in the reply).
      fetch(D.teaserEndpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) {
          return r.text().then(function (t) {
            var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) { j = null; }
            var rejected = !r.ok || (j && (j.ok === false || j.success === false || j.error || j.status === 'error'));
            if (rejected) {
              note(f, (j && j.message && typeof j.message === 'string' && j.message.length < 160) ? j.message : 'We could not send your preview. Please check your email address and try again.');
              if (btn) btn.disabled = false;
            } else {
              note(f, 'Your preview is on its way. Check your inbox for an email from Apostle Angela Davis. If you do not see it in a few minutes, look in your Promotions or Updates tab.');
            }
          });
        })
        .catch(function () { note(f, 'Something went wrong. Please try again in a moment.'); if (btn) btn.disabled = false; });
    });
  }
})();
