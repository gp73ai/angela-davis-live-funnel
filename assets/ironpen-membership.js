/* Iron Pen Study Club membership: the one public pricing card source for both author websites.
   Authoritative register: ironpen-membership/docs/MEMBERSHIP_PRICING_AND_BENEFITS_REGISTER.md (generated with
   tools/membership/register.py from Supabase ironpen.tiers: Reader 799c/3cr/2pen, Student 1499c/6cr/1 bonus/5pen,
   Disciple 2499c/9cr/2 bonus/10pen, Disciple Duo 3999c/12cr shared/2 bonus/15pen shared). Change the register first,
   then regenerate; this file is copied unchanged to godsprisoner.com and angeladavislive.com. Each card goes to its
   tested checkout (godsprisoner.com/study-club/join/?tier=...). Register version 2026-12-21. */
(function () {
  var IRONPEN_MEMBERSHIP = {
    version: '2026-12-21',
    enrollmentOpen: true,
    joinUrl: function (code) {
      var ref = /angeladavislive\.com$/.test(location.hostname) ? 'angela' : 'godsprisoner';
      return 'https://godsprisoner.com/study-club/join/?tier=' + code + '&ref=' + ref;
    },
    loginUrl: function () {
      return 'https://members.myironpen.com/api/member/enter' + (/angeladavislive\.com$/.test(location.hostname) ? '?from=angela' : '');
    },
    tiers: [
      {
        "code": "reader",
        "name": "Reader",
        "price": "$7.99",
        "credits": 3,
        "creditsLabel": "3 study credits every month",
        "featured": false,
        "benefits": [
          "3 study credits every month to unlock the studies you choose",
          "2 Pen Pal Credits a month for Writing Room evaluations",
          "Your private Study Vault: every study you redeem is yours to keep",
          "Scripture Memory, study assessments and the Writing Room",
          "Your Academic Record and My Growth Journey"
        ],
        "soon": [
          "Beyond the Pages member sessions",
          "Members Lounge community"
        ]
      },
      {
        "code": "student",
        "name": "Student",
        "price": "$14.99",
        "credits": 6,
        "creditsLabel": "6 study credits every month plus 1 bonus study",
        "featured": true,
        "benefits": [
          "Everything in Reader",
          "6 study credits every month",
          "1 selected bonus study each month",
          "5 Pen Pal Credits a month for Writing Room evaluations"
        ],
        "soon": [
          "Extended Beyond the Pages sessions",
          "Teaching archive and behind-the-scenes content"
        ]
      },
      {
        "code": "disciple",
        "name": "Disciple",
        "price": "$24.99",
        "credits": 9,
        "creditsLabel": "9 study credits every month plus 2 bonus studies",
        "featured": false,
        "benefits": [
          "Everything in Student",
          "9 study credits every month",
          "2 selected bonus studies each month",
          "10 Pen Pal Credits a month for Writing Room evaluations"
        ],
        "soon": [
          "Early access to selected releases and publication previews",
          "Priority questions"
        ]
      },
      {
        "code": "disciple_duo",
        "name": "Disciple Duo",
        "price": "$39.99",
        "credits": 12,
        "creditsLabel": "12 shared study credits every month plus 2 shared bonus studies",
        "featured": false,
        "benefits": [
          "Two individual student accounts on one monthly payment",
          "12 shared Study Credits a month",
          "15 shared Pen Pal Credits a month",
          "2 shared bonus studies a month",
          "Separate academic records and learning progress for each member",
          "Individual Writing Room access for each member"
        ],
        "enrollmentPaused": true,
        "soon": []
      }
    ]
  };
  window.IRONPEN_MEMBERSHIP = IRONPEN_MEMBERSHIP;
  var css = '.ipm{max-width:1040px;margin:0 auto;padding:8px 0;font-family:inherit}' +
    '.ipm-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}@media(max-width:1100px){.ipm-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:620px){.ipm-grid{grid-template-columns:1fr}}' +
    '.ipm-card{border:1px solid rgba(128,128,128,.35);border-radius:14px;padding:24px 22px;background:rgba(255,255,255,.04);display:flex;flex-direction:column;text-align:left}' +
    '.ipm-card.featured{border-color:#c9a24a;box-shadow:0 0 0 1px #c9a24a inset}' +
    '.ipm-name{font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;margin-bottom:6px}' +
    '.ipm-price{font-size:34px;font-weight:800;line-height:1.1}.ipm-price span{font-size:14px;font-weight:400;opacity:.7}' +
    '.ipm-credits{font-size:13px;opacity:.8;margin:6px 0 14px}' +
    '.ipm-list{flex:1;margin:0 0 18px}.ipm-card ul{list-style:none;padding:0;margin:0}.ipm-soon-h{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.7;margin:12px 0 2px}.ipm-card ul.ipm-soon li{opacity:.75}.ipm-card ul.ipm-soon li:before{content:"\\2022";color:inherit}.ipm-pop{display:inline-block;align-self:flex-start;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:3px 9px;border-radius:999px;background:#c9a24a;color:#1a1208;margin-bottom:8px}.ipm-card li{font-size:14px;line-height:1.45;padding:5px 0 5px 20px;position:relative}' +
    '.ipm-card li:before{content:"\\2713";position:absolute;left:0;color:#c9a24a;font-weight:700}' +
    '.ipm-btn{display:block;text-align:center;padding:12px 16px;border-radius:10px;font-weight:700;font-size:14px;text-decoration:none;background:#c9a24a;color:#1a1208;border:0}' +
    '.ipm-btn[aria-disabled="true"]{opacity:.6;cursor:default}' +
    '.ipm-note{text-align:center;font-size:13px;opacity:.75;margin-top:14px}' +
    '.ipm-why{max-width:760px;margin:0 auto 22px;text-align:center}.ipm-why h3{font-size:22px;font-weight:800;margin:0 0 8px}.ipm-why p{font-size:15px;line-height:1.6;opacity:.85;margin:0}' +
    '.ipm-login{text-align:center;font-size:14px;margin-top:10px}.ipm-login a{font-weight:700;text-decoration:underline;color:inherit}';

  function render(mount) {
    var m = IRONPEN_MEMBERSHIP, h = '<div class="ipm"><div class="ipm-why"><h3>Why become a member?</h3>' +
      '<p>My Iron Pen Study Club gives you a structured path for spiritual growth: monthly study credits for the Bible Growth Guides and studies you choose, ' +
      'your own private Study Vault that keeps every study you unlock, Scripture Memory, study assessments, the Writing Room, your Academic Record and My Growth Journey to follow your progress. Cancel anytime.</p></div>' +
      '<div class="ipm-grid">';
    m.tiers.forEach(function (t) {
      h += '<div class="ipm-card' + (t.featured ? ' featured' : '') + '" data-tier="' + t.code + '">' +
        (t.featured ? '<span class="ipm-pop">Recommended</span>' : (t.code === 'disciple_duo' ? '<span class="ipm-pop">For two</span>' : '')) +
        '<div class="ipm-name">' + t.name + '</div>' +
        '<div class="ipm-price">' + t.price + '<span>/month</span></div>' +
        '<div class="ipm-credits">' + (t.creditsLabel || (t.credits + ' study credits a month')) + '</div><div class="ipm-list"><ul>';
      t.benefits.forEach(function (b) { h += '<li>' + b + '</li>'; });
      h += '</ul>';
      if (t.soon && t.soon.length) { h += '<p class="ipm-soon-h">Coming soon</p><ul class="ipm-soon">'; t.soon.forEach(function (b) { h += '<li>' + b + '</li>'; }); h += '</ul>'; }
      h += '</div>' + (t.enrollmentPaused ? '<span class="ipm-btn" aria-disabled="true" style="opacity:.55;cursor:default">Enrollment temporarily unavailable</span>' : m.enrollmentOpen
        ? '<a class="ipm-btn" href="' + m.joinUrl(t.code) + '" data-tier="' + t.code + '">Become a ' + t.name + '</a>'
        : '<span class="ipm-btn" aria-disabled="true">Enrollment opens soon</span>') + '</div>';
    });
    h += '</div><p class="ipm-note">One membership across Apostle Sedrick Davis and Apostle Angela Davis. Studies you redeem are yours to keep. Billed monthly through secure checkout.</p>' +
      '<p class="ipm-note">Renews monthly; cancel any time. 7-day refund on your first payment, minus the days or membership benefits used (whichever is greater). Renewals are not refunded. <a href="https://godsprisoner.com/terms/#refunds" style="color:inherit;text-decoration:underline">Refund policy</a></p>' +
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
