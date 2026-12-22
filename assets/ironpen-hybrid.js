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
    'nfc-2': { asin: 'B0HSFDSD9J', live: true },
    'dbd': { asin: 'B0HVD3NHSM', live: true },  /* Destiny Before Diamonds paperback (Angela only). Chief relayed the live link 2026-12-09. */
    'gsoe': { asin: 'B0HWZFXB1K', live: true },  /* The Greatest Show on Earth, live on Amazon (Chief 2026-12-20) */
    'stg': { asin: 'B0HWZ4XYG6', live: true },   /* Smarter Than GOD, Edition 2, live on Amazon (Chief 2026-12-20) */
    'nfc-3': { asin: 'B0HSF4FDJP', live: true }, /* No Fake Christians Vol. 3 paperback, Live on KDP since 2026-12-09 (Amazon link audit 2026-12-22) */
    'fifty-shades': { asin: 'B0HSBMBNYF', live: true }  /* 50 Shades of Christianity, live on Amazon (same ASIN as godsprisoner.com; audit 2026-12-22) */
  };
  function amazonUrl(key) {
    var b = BOOKS[key];
    return b && b.live ? 'https://www.amazon.com/dp/' + b.asin : '';
  }
  var CSS = '.ip-amz-wrap{display:block;flex-basis:100%;margin-top:10px}.ip-amz-badge{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#8a5a00;background:#fff4d6;border:1px solid #e8c56a;border-radius:999px;padding:4px 10px;margin:0 0 6px}';
  function ensureCss() {
    if (document.getElementById('ip-amz-css')) return;
    var st = document.createElement('style'); st.id = 'ip-amz-css'; st.textContent = CSS; document.head.appendChild(st);
  }
  function amazonButton(key, cls) {
    var u = amazonUrl(key);
    if (!u) return '';
    ensureCss();
    return '<span class="ip-amz-wrap"><span class="ip-amz-badge">AVAILABLE ON AMAZON</span><br><a class="' + (cls || 'ip-amz') + '" href="' + u + '" target="_blank" rel="noopener noreferrer" data-buy="amazon">Buy Paperback on Amazon</a></span>';
  }
  var NOTE = 'Order the paperback on Amazon for fast delivery, or order direct from Iron Pen Publishing right here on our site. Amazon sets its own delivery times.';
  window.IronPenHybrid = { AUTHORS: AUTHORS, amazonUrl: amazonUrl, amazonButton: amazonButton, NOTE: NOTE };
})();
