/* Quick View sales description for the Angela Davis Study Vault.
   The embedded catalog has no description text, so the approved sales copy is read from the
   published Shopify product (the same copy shown on the product page) and placed in the Quick View.
   Text only: paragraphs are built with textContent, never innerHTML. Nothing is shown if the store
   cannot be reached. The heading line and the Format line are skipped because the Quick View already
   shows the category and the PDF format. */
(function () {
  'use strict';
  var SHOP = 'https://cj52jm-ie.myshopify.com';
  var cache = {};
  function paragraphs(html) {
    var box = document.createElement('div');
    box.innerHTML = String(html || '').replace(/<script[\s\S]*?<\/script>/gi, '');
    var out = [];
    Array.prototype.forEach.call(box.querySelectorAll('p, li'), function (n) {
      var t = (n.textContent || '').replace(/\s+/g, ' ').trim();
      if (!t || /^A Bible (Growth|Study) Guide\s*·/i.test(t) || /^Format:/i.test(t)) return;
      out.push(t);
    });
    if (!out.length) { var t = (box.textContent || '').replace(/\s+/g, ' ').trim(); if (t) out.push(t); }
    return out.slice(0, 3);
  }
  function handleFrom(dialog) {
    var a = dialog.querySelector('.vc-qlink');
    var m = a && /\/products\/([a-z0-9-]{2,120})/.exec(a.getAttribute('href') || '');
    return m ? m[1] : null;
  }
  function fill(dialog) {
    var box = dialog.querySelector('.vc-qdesc');
    var h = handleFrom(dialog);
    if (!box || !h || box.textContent.trim()) return;
    var paint = function (list) {
      if (!list || !list.length || box.textContent.trim() || handleFrom(dialog) !== h) return;
      list.forEach(function (t) { var p = document.createElement('p'); p.textContent = t; box.appendChild(p); });
    };
    if (cache[h]) return paint(cache[h]);
    fetch(SHOP + '/products/' + h + '.json', { headers: { Accept: 'application/json' } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && j.product) { cache[h] = paragraphs(j.product.body_html); paint(cache[h]); } })
      .catch(function () { /* the Quick View still works without the description */ });
  }
  var mo = new MutationObserver(function () {
    var d = document.querySelector('dialog.vc-quick[open]');
    if (d) fill(d);
  });
  mo.observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['open', 'href'] });
})();
