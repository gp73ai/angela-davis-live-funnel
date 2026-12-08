/* Destiny Before Diamonds: release controls and commerce settings.
   One file to change at launch. Nothing below goes live until Chief flips a switch.
   - sales: false  -> buttons explain that checkout opens at release; no cart is created.
   - teaser: false -> the sign-up form shows a review notice; nothing is sent.
   Prices approved by Chief 2026-12-08 and set on the Shopify products (taxes and shipping additional).
   Revised book files are swapped in Shopify / private storage under the same names,
   so this page never needs rebuilding for a new manuscript version. */
window.DBD = {
  release: { sales: false, teaser: false },
  shop: 'https://cj52jm-ie.myshopify.com',
  editions: {
    paperback:   { variant: '53840548659511', price: '13.99', label: 'Paperback' },
    interactive: { variant: '53840614850871', price: '9.99',  label: 'Interactive digital edition' },
    bundle:      { variant: '53840648896823', price: '19.99', label: 'Paperback + Interactive edition' }
  },
  // Reserved for future Printify merchandise bundles (not active, not rendered). Add entries here as
  // { variant: '<Shopify variant id>', price: '0.00', label: '...' } and a matching card with data-edition.
  merch: {},
  teaserEndpoint: 'https://n8n.srv1325780.hstgr.cloud/webhook/ironpen-dbd-teaser-optin'
};

(function () {
  var D = window.DBD;
  function note(el, msg) {
    var n = el.parentNode.querySelector('.gate-note');
    if (!n) { n = document.createElement('p'); n.className = 'gate-note'; n.setAttribute('role', 'status'); el.parentNode.appendChild(n); }
    n.textContent = msg;
  }
  document.querySelectorAll('[data-edition]').forEach(function (btn) {
    var e = D.editions[btn.getAttribute('data-edition')];
    if (!e) return;
    btn.href = D.shop + '/cart/' + e.variant + ':1';
    var p = document.querySelector('[data-price="' + btn.getAttribute('data-edition') + '"]');
    if (p) p.textContent = '$' + e.price;
    if (!D.release.sales) {
      btn.dataset.gated = 'sales';
      btn.addEventListener('click', function (ev) {
        ev.preventDefault();
        note(btn, 'Checkout opens when this edition is released (' + e.label + ', $' + e.price + ').');
      });
    }
  });
  var f = document.querySelector('form.signup');
  if (f) {
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!D.release.teaser) { note(f, 'The free preview opens at release. Nothing was sent.'); return; }
      var email = f.querySelector('[name=email]').value.trim();
      var body = { email: email, author: 'angela', edition: 'Angela Davis Edition', booklet: 'dbd-teaser',
        consent_delivery: f.querySelector('[name=consent_delivery]').checked,
        consent_marketing: f.querySelector('[name=consent_marketing]').checked,
        website: f.querySelector('[name=website]').value };
      fetch(D.teaserEndpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) { note(f, r.ok ? 'Check your email for your free preview.' : 'Please check your email address and try again.'); })
        .catch(function () { note(f, 'Something went wrong. Please try again in a moment.'); });
    });
  }
})();
