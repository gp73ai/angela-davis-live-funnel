/* Iron Pen Study Club membership: the one public pricing source for both author websites.
   Authoritative record: Supabase ironpen.tiers (Reader 799c/3cr, Student 1499c/6cr, Disciple 2499c/9cr, Disciple Duo 3999c/12cr shared)
   and ironpen.features. Change prices there first, then here; this file is copied unchanged to
   godsprisoner.com and angeladavislive.com. Enrollment OPEN per Chief order 2026-12-08: each card goes to its
   tested checkout (godsprisoner.com/study-club/join/?tier=...). Bonus = selected bonus studies (ironpen.tiers). */
(function () {
  var IRONPEN_MEMBERSHIP = {
    enrollmentOpen: true,
    joinUrl: function (code) {
      var ref = /angeladavislive\.com$/.test(location.hostname) ? 'angela' : 'godsprisoner';
      return 'https://godsprisoner.com/study-club/join/?tier=' + code + '&ref=' + ref;
    },
    loginUrl: function () {
      return 'https://members.myironpen.com/api/member/enter' + (/angeladavislive\.com$/.test(location.hostname) ? '?from=angela' : '');
    },
    tiers: [
      { code: 'reader', name: 'Reader', price: '$7.99', credits: 3,
        benefits: ['3 study credits every month', 'Your private vault of owned studies', 'Members Lounge community', 'Beyond the Pages member sessions'] },
      { code: 'student', name: 'Student', price: '$14.99', credits: 6, featured: true,
        benefits: ['6 study credits every month', 'Everything in Reader', '1 bonus study each month', 'Extended sessions, teaching archive and behind-the-scenes content'] },
      { code: 'disciple', name: 'Disciple', price: '$24.99', credits: 9,
        benefits: ['9 study credits every month', 'Everything in Student', '2 bonus studies each month', 'Early access, publication previews and priority questions'] },
      { code: 'disciple_duo', name: 'Disciple Duo', price: '$39.99', credits: 12, creditsLabel: '12 shared study credits a month',
        benefits: ['Two individually registered student accounts on one monthly payment', '12 shared study credits and 15 shared Pen Pal Credits a month', '2 shared bonus studies a month',
                   'Full Foundations 110 and Writing Room access for both', 'Credits are shared; each member keeps their own academic progress and records'] }
    ]
  };
  window.IRONPEN_MEMBERSHIP = IRONPEN_MEMBERSHIP;

  var css = '.ipm{max-width:1040px;margin:0 auto;padding:8px 0;font-family:inherit}' +
    '.ipm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px}' +
    '.ipm-card{border:1px solid rgba(128,128,128,.35);border-radius:14px;padding:24px 22px;background:rgba(255,255,255,.04);display:flex;flex-direction:column;text-align:left}' +
    '.ipm-card.featured{border-color:#c9a24a;box-shadow:0 0 0 1px #c9a24a inset}' +
    '.ipm-name{font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;margin-bottom:6px}' +
    '.ipm-price{font-size:34px;font-weight:800;line-height:1.1}.ipm-price span{font-size:14px;font-weight:400;opacity:.7}' +
    '.ipm-credits{font-size:13px;opacity:.8;margin:6px 0 14px}' +
    '.ipm-card ul{list-style:none;padding:0;margin:0 0 18px;flex:1}.ipm-card li{font-size:14px;line-height:1.45;padding:5px 0 5px 20px;position:relative}' +
    '.ipm-card li:before{content:"\\2713";position:absolute;left:0;color:#c9a24a;font-weight:700}' +
    '.ipm-btn{display:block;text-align:center;padding:12px 16px;border-radius:10px;font-weight:700;font-size:14px;text-decoration:none;background:#c9a24a;color:#1a1208;border:0}' +
    '.ipm-btn[aria-disabled="true"]{opacity:.6;cursor:default}' +
    '.ipm-note{text-align:center;font-size:13px;opacity:.75;margin-top:14px}' +
    '.ipm-why{max-width:760px;margin:0 auto 22px;text-align:center}.ipm-why h3{font-size:22px;font-weight:800;margin:0 0 8px}.ipm-why p{font-size:15px;line-height:1.6;opacity:.85;margin:0}' +
    '.ipm-login{text-align:center;font-size:14px;margin-top:10px}.ipm-login a{font-weight:700;text-decoration:underline;color:inherit}';

  function render(mount) {
    var m = IRONPEN_MEMBERSHIP, h = '<div class="ipm"><div class="ipm-why"><h3>Why become a member?</h3>' +
      '<p>My Iron Pen Study Club gives you a structured path for spiritual growth: monthly study credits for the Bible Growth Guides and studies you choose, ' +
      'your own private Study Vault that keeps every study you unlock, My Growth Journey to follow your progress, and member benefits from both authors. Cancel anytime.</p></div>' +
      '<div class="ipm-grid">';
    m.tiers.forEach(function (t) {
      h += '<div class="ipm-card' + (t.featured ? ' featured' : '') + '" data-tier="' + t.code + '">' +
        '<div class="ipm-name">' + t.name + '</div>' +
        '<div class="ipm-price">' + t.price + '<span>/month</span></div>' +
        '<div class="ipm-credits">' + (t.creditsLabel || (t.credits + ' study credits a month')) + '</div><ul>';
      t.benefits.forEach(function (b) { h += '<li>' + b + '</li>'; });
      h += '</ul>' + (m.enrollmentOpen
        ? '<a class="ipm-btn" href="' + m.joinUrl(t.code) + '" data-tier="' + t.code + '">Become a ' + t.name + '</a>'
        : '<span class="ipm-btn" aria-disabled="true">Enrollment opens soon</span>') + '</div>';
    });
    h += '</div><p class="ipm-note">One membership across Apostle Sedrick Davis and Apostle Angela Davis. Studies you redeem are yours to keep. Billed monthly through secure checkout.</p>' +
      '<p class="ipm-login">Already a member? <a href="' + m.loginUrl() + '">Member Login</a> to open your Study Vault.</p></div>';
    mount.innerHTML = h;
  }

  function init() {
    if (!document.getElementById('ipm-css')) {
      var s = document.createElement('style'); s.id = 'ipm-css'; s.textContent = css; document.head.appendChild(s);
    }
    var nodes = document.querySelectorAll('[data-ironpen-membership]');
    for (var i = 0; i < nodes.length; i++) render(nodes[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
