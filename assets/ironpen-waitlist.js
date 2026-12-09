/* Iron Pen Publishing: on-site waiting list for books on HOLD (Chief order 2026-12-08).
   Any element with data-waitlist-book="<book-id>" and data-waitlist-author="sedrick|angela"
   opens a modal form on this site. The request goes to the Iron Pen waiting-list workflow,
   which adds the reader to Kit with the book and source tags. No mailto, no email client.
   Book ids: greatest-show-on-earth, destiny-before-diamonds. */
(function () {
  var ENDPOINT = 'https://n8n.srv1325780.hstgr.cloud/webhook/ironpen-waitlist';
  var SUCCESS = "You're on the waiting list! We'll email you as soon as this book becomes available.";
  var css =
    '.ipw-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(15,12,20,.62);display:flex;align-items:center;justify-content:center;padding:18px;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}' +
    '.ipw-box{position:relative;width:100%;max-width:440px;max-height:calc(100vh - 36px);overflow:auto;background:#fff;color:#1d1a22;border-radius:16px;box-shadow:0 30px 80px -20px rgba(0,0,0,.55);padding:30px 26px 24px;font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:left}' +
    '.ipw-x{position:absolute;top:10px;right:12px;width:40px;height:40px;border:0;background:transparent;font-size:26px;line-height:1;color:#555;cursor:pointer}' +
    '.ipw-k{display:inline-block;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#8a6d1f;background:#f6efd9;border-radius:999px;padding:4px 10px;margin-bottom:10px}' +
    '.ipw-box h2{font-size:22px;line-height:1.25;margin:0 0 6px;font-weight:700;color:#1d1a22}' +
    '.ipw-box p{margin:0 0 16px;color:#4a4552;font-size:15px}' +
    '.ipw-box label{display:block;font-size:14px;font-weight:600;margin:12px 0 6px;color:#1d1a22}' +
    '.ipw-box input[type=text],.ipw-box input[type=email]{width:100%;box-sizing:border-box;height:48px;border:1px solid #cfc8d6;border-radius:10px;padding:0 14px;font-size:16px;color:#1d1a22;background:#fff}' +
    '.ipw-box input:focus{outline:2px solid #b8932f;outline-offset:1px}' +
    '.ipw-c{display:flex;gap:10px;align-items:flex-start;margin:16px 0 4px;font-size:14px;font-weight:400;color:#4a4552}' +
    '.ipw-c input{width:20px;height:20px;margin:2px 0 0;flex:0 0 20px}' +
    '.ipw-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}' +
    '.ipw-go{display:block;width:100%;height:52px;margin-top:18px;border:0;border-radius:10px;background:#1d1a22;color:#fff;font-size:16px;font-weight:700;letter-spacing:.04em;cursor:pointer}' +
    '.ipw-go[disabled]{opacity:.6;cursor:wait}' +
    '.ipw-err{color:#a3262e;font-size:14px;margin-top:10px;min-height:1px}' +
    '.ipw-ok{text-align:center;padding:10px 0 4px}.ipw-ok .ipw-tick{width:56px;height:56px;border-radius:50%;background:#e8f3ea;color:#24723a;font-size:30px;line-height:56px;margin:0 auto 14px}' +
    '.ipw-ok p{font-size:17px;color:#1d1a22;margin:0 0 18px}';
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function open(book, author, title) {
    if (!document.getElementById('ipw-css')) { var st = el('style', { id: 'ipw-css' }); st.textContent = css; document.head.appendChild(st); }
    var last = document.activeElement;
    var ov = el('div', { class: 'ipw-ov', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'ipw-h' });
    var box = el('div', { class: 'ipw-box' });
    box.innerHTML =
      '<button type="button" class="ipw-x" aria-label="Close">&times;</button>' +
      '<span class="ipw-k">Coming soon</span>' +
      '<h2 id="ipw-h">Join the waiting list</h2>' +
      '<p>Be the first to know when <strong>' + esc(title) + '</strong> is available.</p>' +
      '<form novalidate>' +
      '<label for="ipw-fn">First name</label><input id="ipw-fn" type="text" name="first_name" autocomplete="given-name" maxlength="60" required>' +
      '<label for="ipw-em">Email address</label><input id="ipw-em" type="email" name="email" autocomplete="email" inputmode="email" maxlength="254" required>' +
      '<div class="ipw-hp" aria-hidden="true"><input type="text" name="company" tabindex="-1" autocomplete="off"></div>' +
      '<label class="ipw-c"><input type="checkbox" name="consent" required><span>Yes, email me when this book becomes available. I can unsubscribe at any time.</span></label>' +
      '<button type="submit" class="ipw-go">JOIN THE WAITING LIST</button>' +
      '<div class="ipw-err" role="alert" aria-live="polite"></div>' +
      '</form>';
    ov.appendChild(box);
    document.body.appendChild(ov);
    var prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function close() { ov.remove(); document.body.style.overflow = prevOverflow; document.removeEventListener('keydown', onKey); if (last && last.focus) last.focus(); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    box.querySelector('.ipw-x').addEventListener('click', close);
    var f = box.querySelector('form'), err = box.querySelector('.ipw-err'), go = box.querySelector('.ipw-go');
    setTimeout(function () { box.querySelector('#ipw-fn').focus(); }, 30);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      err.textContent = '';
      var fn = f.first_name.value.trim(), em = f.email.value.trim();
      if (!fn) { err.textContent = 'Please enter your first name.'; f.first_name.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { err.textContent = 'Please enter a valid email address.'; f.email.focus(); return; }
      if (!f.consent.checked) { err.textContent = 'Please check the box so we can email you when the book is available.'; return; }
      go.disabled = true; go.textContent = 'JOINING...';
      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ first_name: fn, email: em, consent: true, book: book, author: author, company: f.company.value, page: location.pathname })
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.ok, j: j }; }); })
        .then(function (res) {
          if (!res.ok) throw new Error((res.j && res.j.error) || 'failed');
          box.innerHTML = '<button type="button" class="ipw-x" aria-label="Close">&times;</button><div class="ipw-ok"><div class="ipw-tick">&#10003;</div><p>' + SUCCESS + '</p><button type="button" class="ipw-go">Done</button></div>';
          box.querySelector('.ipw-x').addEventListener('click', close);
          box.querySelector('.ipw-go').addEventListener('click', close);
        })
        .catch(function () {
          go.disabled = false; go.textContent = 'JOIN THE WAITING LIST';
          err.textContent = 'Something went wrong. Please try again in a moment.';
        });
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-waitlist-book]');
    if (!b) return;
    e.preventDefault();
    open(b.getAttribute('data-waitlist-book'), b.getAttribute('data-waitlist-author'), b.getAttribute('data-waitlist-title') || 'this book');
  });
  window.IronPenWaitlist = { open: open };
})();
