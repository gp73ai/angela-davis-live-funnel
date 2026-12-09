/* Iron Pen Publishing: hybrid purchase options (Chief order 2026-12-08).
   One source of truth for Amazon paperback links and Amazon author pages, shared by every
   funnel and bookstore page. Iron Pen direct (Shopify + Lulu) stays the primary button;
   Amazon is offered to customers who prefer Amazon delivery.
   ADDING A BOOK: add its ASIN with live:false. Set live:true ONLY after the listing is
   confirmed LIVE (Muse/Chief). While live is false nothing is rendered anywhere.
   Never state or promise delivery dates: Amazon sets its own. */
(function () {
  var AUTHORS = {
    sedrick: { name: 'Sedrick Davis', url: 'https://www.amazon.com/author/iamgodsprisoner' },
    angela: { name: 'Angela Davis', url: 'https://www.amazon.com/author/angeladavislive' }
  };
  var BOOKS = {
    'nfc-1': { asin: 'B0HF1Q4KLG', live: true },
    'nfc-2': { asin: 'B0HSFDSD9J', live: true }
    /* 'nfc-3': { asin: '...', live: true }  HOLD: add only after Muse confirms Vol. 3 is LIVE */
  };
  function amazonUrl(key) {
    var b = BOOKS[key];
    return b && b.live ? 'https://www.amazon.com/dp/' + b.asin : '';
  }
  function amazonButton(key, cls) {
    var u = amazonUrl(key);
    if (!u) return '';
    return '<a class="' + (cls || 'ip-amz') + '" href="' + u + '" target="_blank" rel="noopener noreferrer" data-buy="amazon">Buy the Paperback on Amazon ↗</a>';
  }
  var NOTE = 'Order the paperback on Amazon for fast delivery, or order direct from Iron Pen Publishing right here on our site. Amazon sets its own delivery times.';
  window.IronPenHybrid = { AUTHORS: AUTHORS, amazonUrl: amazonUrl, amazonButton: amazonButton, NOTE: NOTE };
})();
