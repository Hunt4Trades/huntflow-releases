/* Hunt4Trades site add-ons: pricing on the home page, /terms and /paxgroup pages.
   Loaded site-wide from Squarespace footer code injection. Built from h4t-site.src.js by build.py. */
(function(){
var L={"FM": "https://buy.stripe.com/fZu6oH51c4oyeAv6Kn3Ru00", "FY": "https://buy.stripe.com/8x23cvctEcV40JF6Kn3Ru01", "FL": "https://buy.stripe.com/cNibJ1gJUaMW63Zd8L3Ru02", "PM": "https://buy.stripe.com/cNi9AT0KWf3c63ZecP3Ru06", "PY": "https://buy.stripe.com/5kQeVdalw5sCcsn1q33Ru07", "PL": "https://buy.stripe.com/3cIaEXfFQ3kudwr0lZ3Ru08", "PORTAL": "https://billing.stripe.com/p/login/fZu6oH51c4oyeAv6Kn3Ru00"};
var HOME_PRICING=false;   // turn on to show pricing on the home page (launch)
var FONT='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&display=swap">';
var CSS=`
.h4p{--bg:#0E0E0E;--panel:#161a20;--line:#2a2f38;--ink:#F2F4F8;--mute:#9aa2ad;--blue:#3D7BFF;--red:#E04556;color:var(--ink);font:16px/1.55 Inter,system-ui,sans-serif;box-sizing:border-box}
.h4p *{box-sizing:border-box;min-width:0}
.h4p h1,.h4p h2,.h4p h3,.h4p .price{font-family:"Space Grotesk",system-ui,sans-serif!important;line-height:1.1;color:var(--ink)!important;letter-spacing:0}
.h4p a{color:#8fb0ff}
.h4p .sale{text-align:center;padding:clamp(40px,6vw,72px) 16px 20px}
.h4p .tag{display:inline-flex;gap:8px;align-items:center;border:1px solid #3a4a72;background:#131b2c;border-radius:999px;padding:6px 14px;font-size:14px;color:#cfdcff}
.h4p .tag b{width:8px;height:8px;border-radius:50%;background:var(--red);box-shadow:0 0 0 4px rgba(224,69,86,.2)}
.h4p .sale h2{font-size:clamp(32px,4.6vw,52px);margin:18px auto 12px;max-width:18ch}
.h4p .sale h2 span{color:var(--blue)!important}
.h4p .sale p{color:#c3c9d2;font-size:18px;max-width:60ch;margin:0 auto}
.h4p .clock{display:flex;justify-content:center;gap:10px;margin-top:22px}
.h4p .clock div{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:10px 0;width:76px}
.h4p .clock b{display:block;font:700 26px "Space Grotesk",sans-serif}
.h4p .clock small{color:var(--mute);font-size:12.5px}
.h4p .plans{max-width:1120px;margin:0 auto;padding:28px 16px 8px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.h4p .plan{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:26px 24px;display:flex;flex-direction:column;position:relative;text-align:left}
.h4p .plan.best{border-color:var(--blue);box-shadow:0 0 0 1px var(--blue),0 30px 60px rgba(61,123,255,.12)}
.h4p .flag{position:absolute;top:-13px;left:24px;background:var(--blue);color:#fff;font-size:13px;font-weight:600;border-radius:999px;padding:4px 12px}
.h4p .plan h3{margin:0 0 4px;font-size:22px}
.h4p .sub{color:var(--mute);font-size:14.5px;margin:0 0 18px}
.h4p .was{color:var(--mute);text-decoration:line-through;font-size:17px;margin-right:6px}
.h4p .price{font-size:46px;font-weight:700}
.h4p .per{color:var(--mute);font-size:16px;font-weight:500}
.h4p .save{display:inline-block;margin:10px 0 18px;font-size:13.5px;color:#ffd0d6;background:#2a1418;border:1px solid #5c2b33;border-radius:8px;padding:4px 10px}
.h4p .plan ul{list-style:none;padding:0;margin:0 0 22px;display:grid;gap:9px;font-size:15px;color:#dfe3e8}
.h4p .plan li{padding-left:24px;position:relative;margin:0}
.h4p .plan li::before{content:"";position:absolute;left:2px;top:7px;width:10px;height:6px;border-left:2px solid var(--blue);border-bottom:2px solid var(--blue);transform:rotate(-45deg)}
.h4p .buy{margin-top:auto;display:block;text-align:center;text-decoration:none!important;font-weight:600;border-radius:12px;padding:14px;min-height:48px;border:1px solid #3a3f48;color:var(--ink)!important;background:#22262d}
.h4p .best .buy{background:var(--blue);border-color:var(--blue);color:#fff!important}
.h4p .note{font-size:13.5px;color:var(--mute);margin-top:10px;text-align:center}
.h4p .inc{max-width:1120px;margin:0 auto;padding:30px 16px}
.h4p .inc h2{font-size:28px;margin:0 0 16px}
.h4p .grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.h4p .grid div{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:18px}
.h4p .grid h3{font-size:18px;margin:0 0 6px}
.h4p .grid p{margin:0;color:#c3c9d2;font-size:14.5px}
.h4p .faq{max-width:820px;margin:0 auto;padding:6px 16px 40px;text-align:left}
.h4p .faq h2{font-size:28px;margin:0 0 10px}
.h4p details{border-bottom:1px solid var(--line);padding:14px 0}
.h4p summary{cursor:pointer;font-weight:600;font-size:16.5px}
.h4p details p{color:#c3c9d2;margin:10px 0 0}
.h4p .fine{max-width:1120px;margin:0 auto;padding:0 16px 40px;color:var(--mute);font-size:13px;text-align:center}
.h4p :focus-visible{outline:2px solid var(--blue);outline-offset:2px}
@media(max-width:860px){.h4p .plans{grid-template-columns:minmax(0,1fr);max-width:520px}.h4p .grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:520px){.h4p .grid{grid-template-columns:minmax(0,1fr)}}
body.h4t-page{margin:0;background:#0E0E0E}
body.h4t-page #siteWrapper{display:none!important}
#h4tpage{min-height:100vh;background:#0E0E0E}
#h4tpage .top{border-bottom:1px solid #2a2f38;padding:14px max(4vw,16px);display:flex;align-items:center;justify-content:space-between;gap:12px}
#h4tpage .top a.home{display:flex;align-items:center;gap:10px;color:#F2F4F8!important;text-decoration:none;font:700 18px "Space Grotesk",sans-serif}
#h4tpage .top nav a{color:#c3c9d2!important;text-decoration:none;margin-left:18px;font-size:15px}
.h4p.doc{max-width:780px;margin:0 auto;padding:clamp(32px,5vw,56px) max(4vw,18px) 70px}
.h4p.doc h1{font-size:clamp(32px,4.6vw,46px);margin:0 0 8px}
.h4p.doc .updated{color:var(--mute);margin:0 0 26px}
.h4p.doc .toc{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:16px 20px;margin-bottom:34px}
.h4p.doc .toc ol{margin:0;padding-left:20px;columns:2;column-gap:28px;font-size:15px}
.h4p.doc h2{font-size:24px;margin:38px 0 10px;scroll-margin-top:16px}
.h4p.doc p,.h4p.doc li{color:#d5dae1}
.h4p.doc ul{padding-left:20px}
.h4p.doc li{margin:5px 0}
.h4p.doc .key{border-left:3px solid var(--blue);background:#131b2c;border-radius:0 12px 12px 0;padding:14px 18px;margin:16px 0}
.h4p.doc .key p{margin:0}
.h4p.doc .risk{border-left-color:var(--red);background:#21141a}
@media(max-width:600px){.h4p.doc .toc ol{columns:1}}
`;
var MARK='<svg width="28" height="28" viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="96" fill="#2A2A2A"/><g fill="#E04556"><rect x="123" y="92" width="60" height="12" rx="2"/><rect x="123" y="77" width="66" height="12" rx="2"/><rect x="123" y="62" width="52" height="12" rx="2"/></g><g fill="#3D7BFF"><rect x="43" y="130" width="74" height="12" rx="2"/><rect x="65" y="145" width="52" height="12" rx="2"/><rect x="55" y="160" width="62" height="12" rx="2"/></g><g fill="#F2F4F8"><rect x="28" y="117" width="184" height="6"/><rect x="117" y="28" width="6" height="184"/></g><circle cx="120" cy="120" r="96" fill="none" stroke="#F2F4F8" stroke-width="8"/><circle cx="120" cy="120" r="25" fill="#0E0E0E" stroke="#F2F4F8" stroke-width="4"/><text x="120" y="131" font-size="29" font-family="Space Grotesk,sans-serif" font-weight="700" text-anchor="middle" fill="#3D7BFF">4</text></svg>';

function addStyle(){
  if(document.getElementById('h4p-css'))return;
  document.head.insertAdjacentHTML('beforeend',FONT);
  var s=document.createElement('style');s.id='h4p-css';s.textContent=CSS;document.head.appendChild(s);
}
function plansHtml(P){
  return P.map(function(p){return '<div class="plan'+(p.best?' best':'')+'">'+(p.best?'<span class="flag">Most popular</span>':'')+
  '<h3>'+p.t+'</h3><p class="sub">'+p.s+'</p><div><span class="was">$'+p.was+'</span><span class="price">$'+p.now+'</span><span class="per">'+p.per+'</span></div>'+
  '<span class="save">'+p.save+'</span><ul>'+p.f.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'+
  '<a class="buy" href="'+p.url+'">'+p.cta+'</a>'+(p.note?'<div class="note">'+p.note+'</div>':'')+'</div>'}).join('');
}
var INCL='<section class="inc"><h2>Every plan includes everything</h2><div class="grid">'+
 '<div><h3>HuntDOM</h3><p>The ladder: bids and offers, pulls and stacks, profiles, tape speed dial, brackets and risk guard.</p></div>'+
 '<div><h3>HuntCharts</h3><p>Heatmap, footprint and candles in tabs, with VWAP, profiles and chart trading.</p></div>'+
 '<div><h3>HuntScan</h3><p>Every market\u2019s day, week, month, quarter and year on one board, with tape speed.</p></div>'+
 '<div><h3>Updates and support</h3><p>One-click updates, the help center and support from inside the app.</p></div></div></section>';
function faq(price){return '<section class="faq"><h2>Before you buy</h2>'+
 '<details><summary>What do I need?</summary><p>NinjaTrader 8 desktop on Windows (a Mac works through Parallels) and a data connection with market depth. HuntFlow uses your NinjaTrader data; there\u2019s no extra data subscription.</p></details>'+
 price+
 '<details><summary>How do I get access after I buy?</summary><p>You get the download, your personal access code and the setup guide by email, usually within minutes.</p></details>'+
 '<details><summary>Is there a free trial or a guarantee?</summary><p>Monthly starts with a 7-day free trial: you add a card, pay nothing for 7 days, and we email you before the first charge. Yearly and lifetime come with a 14-day money-back guarantee on your first purchase. Cancel monthly or yearly any time and keep access to the end of the period you paid for; renewals aren\u2019t refunded.</p></details>'+
 '<details><summary>How do I cancel or update my card?</summary><p>Use <a href="'+L.PORTAL+'">Manage billing</a> with the email you bought with, or the link in any receipt.</p></details>'+
 '</section><p class="fine">By buying you agree to the <a href="/terms">terms, billing and refund policy</a>. Already a customer? <a href="'+L.PORTAL+'">Manage billing</a>.<br><br>Futures trading involves substantial risk of loss and isn\u2019t suitable for everyone. HuntFlow is software for viewing market data and placing orders; it isn\u2019t trading advice and makes no promise of results. Hunt4Trades LLC is not a broker.</p>';}

/* ---------- home: pricing replaces Request access ---------- */
function home(){
  var root=document.getElementById('h4t');if(!root||document.getElementById('pricing'))return;
  addStyle();
  var P=[
   {t:'Monthly',s:'Free for 7 days. Card required, cancel anytime.',was:55,now:44,per:'/month',save:'Founders\u2019 price: $44/month for as long as you stay',f:['Everything in HuntFlow','7-day free trial','All updates while subscribed','Cancel any time'],cta:'Start 7-day free trial',url:L.FM,note:'Free for 7 days, then $44/month. Cancel before day 7 and you won\u2019t be charged.'},
   {t:'Yearly',s:'About two months free compared with monthly.',was:555,now:444,per:'/year',save:'Save $111 \u00b7 founders\u2019 price kept on renewal',f:['Everything in HuntFlow','14-day money-back guarantee','All updates while subscribed','Best price per month (about $37)'],cta:'Start yearly',url:L.FY,best:true},
   {t:'Lifetime',s:'Pay once, keep it.',was:999,now:777,per:' once',save:'Save $222 \u00b7 limited to 33 founders',f:['Everything in HuntFlow','14-day money-back guarantee','Every future update','No renewals'],cta:'Get lifetime',url:L.FL,note:'Limited to 33 founders\u2019 lifetime licenses'}];
  var sec=document.createElement('section');sec.id='pricing';sec.className='h4p';
  sec.innerHTML='<div class="sale"><span class="tag"><b></b>Early access \u00b7 Founders\u2019 prices end December 26</span>'+
   '<h2>Trade the open with <span>HuntFlow</span></h2><p>The DOM, heatmap, footprint and quote board, all inside the NinjaTrader 8 you already use. Join early, lock in the founders\u2019 price.</p>'+
   '<div class="clock" id="h4pclock" aria-label="Time left in the founders\u2019 sale"></div></div>'+
   '<section class="plans">'+plansHtml(P)+'</section>'+INCL+
   faq('<details><summary>What\u2019s the founders\u2019 price?</summary><p>Join during early access and you pay $44 a month, $444 a year or $777 lifetime instead of the regular $55, $555 or $999. Monthly and yearly founders keep that price for as long as they stay subscribed. Founders\u2019 lifetime is limited to 33 licenses.</p></details>');
  var trial=document.getElementById('trial');
  if(trial){trial.parentNode.replaceChild(sec,trial);}else{root.appendChild(sec);}
  // links: Request access -> Pricing; Terms -> /terms; add Manage billing
  root.querySelectorAll('a[href="#trial"]').forEach(function(a){
    var t=a.textContent.trim();
    a.setAttribute('href','#pricing');
    if(/^Request access$/i.test(t))a.textContent='Pricing';
    else if(/Request HuntFlow access/i.test(t))a.textContent='See pricing';
  });
  root.querySelectorAll('a[href="#terms"]').forEach(function(a){a.setAttribute('href','/terms');a.textContent='Terms, billing and refunds';});
  var help=[].slice.call(root.querySelectorAll('a[href="/help"]'));
  help.forEach(function(a){var b=a.cloneNode(false);b.setAttribute('href',L.PORTAL);b.textContent='Manage billing';a.parentNode.insertBefore(b,a.nextSibling);if(a.nextSibling!==b){}});
  // countdown
  var end=new Date('2026-12-27T05:59:59Z'),el=document.getElementById('h4pclock');
  function tick(){var s=Math.max(0,Math.floor((end-new Date())/1000));if(!s){el.parentNode.querySelector('.tag').innerHTML='<b></b>Founders\u2019 sale has ended';el.style.display='none';return}
   var d=Math.floor(s/86400);s%=86400;var h=Math.floor(s/3600);s%=3600;var m=Math.floor(s/60);
   el.innerHTML=[[d,'days'],[h,'hours'],[m,'minutes']].map(function(x){return '<div><b>'+x[0]+'</b><small>'+x[1]+'</small></div>'}).join('')}
  tick();setInterval(tick,30000);
}

/* ---------- full pages ---------- */
function page(html,title){
  if(document.getElementById('h4tpage'))return;
  addStyle();document.body.classList.add('h4t-page');
  var d=document.createElement('div');d.id='h4tpage';
  d.innerHTML='<header class="top"><a class="home" href="/">'+MARK+'<span>HUNT<span style="color:#3D7BFF">4</span>TRADES</span></a><nav>'+(HOME_PRICING?'<a href="/#pricing">Pricing</a>':'')+'<a href="/help">Help</a><a href="'+L.PORTAL+'">Manage billing</a></nav></header>'+html;
  document.body.insertBefore(d,document.body.firstChild);
  if(title)document.title=title;
  if(location.hash){var t=document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView();}
}
function terms(){page('<main class="h4p doc">'+"\n<h1>Terms, billing and refunds</h1>\n<p class=\"updated\">HuntFlow by Hunt4Trades LLC \u00b7 Last updated December 2026</p>\n\n<nav class=\"toc\" aria-label=\"Contents\"><ol>\n<li><a href=\"#who\">Who we are</a></li>\n<li><a href=\"#license\">Your license</a></li>\n<li><a href=\"#plans\">Plans and billing</a></li>\n<li><a href=\"#trial\">7-day free trial</a></li>\n<li><a href=\"#cancel\">Canceling</a></li>\n<li><a href=\"#refunds\">Refunds</a></li>\n<li><a href=\"#changes\">Upgrades and price changes</a></li>\n<li><a href=\"#codes\">Access codes</a></li>\n<li><a href=\"#requirements\">Requirements</a></li>\n<li><a href=\"#risk\">Trading risk</a></li>\n<li><a href=\"#liability\">Warranty and liability</a></li>\n<li><a href=\"#privacy\">Privacy</a></li>\n<li><a href=\"#law\">Changes and governing law</a></li>\n</ol></nav>\n\n<h2 id=\"who\">1. Who we are</h2>\n<p>HuntFlow is made and sold by Hunt4Trades LLC, an Iowa limited liability company (\"Hunt4Trades\", \"we\", \"us\"). Contact us at <a href=\"mailto:hunter@hunt4trades.com\">hunter@hunt4trades.com</a>. By buying, starting a trial of or using HuntFlow, you agree to these terms.</p>\n\n<h2 id=\"license\">2. Your license</h2>\n<ul>\n<li>You get a personal, non-exclusive, non-transferable license to run HuntFlow on your own computers under your personal access code, for as long as your plan is active (or for good, with a lifetime license).</li>\n<li>You may not share, resell, rent or publish HuntFlow or your access code, or decompile, reverse-engineer or remove its licensing.</li>\n<li>HuntFlow stays the property of Hunt4Trades LLC. You're buying a license to use it, not the software itself.</li>\n</ul>\n\n<h2 id=\"plans\">3. Plans and billing</h2>\n<ul>\n<li><b>Monthly and yearly</b> plans are subscriptions. They renew automatically at the end of each month or year and charge the card on file until you cancel.</li>\n<li><b>Lifetime</b> is a single payment. It covers HuntFlow and its updates for as long as we sell and support HuntFlow, with no renewals.</li>\n<li>Prices are in US dollars and include any sales tax or VAT that applies.</li>\n<li>Payments are processed by Stripe, which acts as the reseller and merchant of record for your purchase, so your receipt and card statement may show Stripe or \"HUNT4TRADE\". We never see your full card number.</li>\n<li>If a renewal payment fails, Stripe will retry it and email you. If it still can't be collected, your access code is paused until the payment goes through.</li>\n</ul>\n\n<h2 id=\"trial\">4. 7-day free trial (monthly plan)</h2>\n<div class=\"key\"><p>The monthly plan starts with a 7-day free trial. You add a card at checkout and pay nothing for 7 days. Unless you cancel before the trial ends, your card is charged the monthly price on day 7 and every month after that until you cancel. We email you a reminder before the first charge.</p></div>\n<ul>\n<li>One free trial per person. Trials can't be restarted with a new email or card.</li>\n<li>Canceling during the trial ends your access when the trial ends, and you aren't charged.</li>\n</ul>\n\n<h2 id=\"cancel\">5. Canceling</h2>\n<ul>\n<li>Cancel any time from the billing link in your receipt email, or email us and we'll do it for you.</li>\n<li>When you cancel, you keep access until the end of the period you've already paid for. Then your plan stops renewing and your access code turns off.</li>\n</ul>\n\n<h2 id=\"refunds\">6. Refunds</h2>\n<div class=\"key\"><p><b>14-day money-back guarantee:</b> if you're not happy with your <b>first</b> yearly or lifetime purchase, email us within 14 days of buying and we'll refund it in full. Your access code is turned off when the refund is issued.</p></div>\n<ul>\n<li>Monthly plans come with the free trial instead of a money-back guarantee, so monthly charges aren't refunded.</li>\n<li>Renewals of monthly or yearly plans aren't refunded. Cancel before the renewal date to avoid the next charge.</li>\n<li>Where the law in your country gives you more rights (for example a cooling-off period), those rights still apply.</li>\n<li>If you dispute a charge with your bank instead of contacting us first, your access code may be turned off while the dispute is open.</li>\n</ul>\n\n<h2 id=\"changes\">7. Upgrades and price changes</h2>\n<ul>\n<li>You can move from monthly to yearly or lifetime at any time. Email us and we'll credit what's left of your current month.</li>\n<li>Founders' and group prices stay the same at renewal for as long as that subscription stays active. If you cancel and come back later, the price at that time applies.</li>\n<li>We may change regular prices for new purchases at any time. If we ever change the price of an active subscription, we'll email you at least 30 days before the renewal it affects, and you can cancel before then.</li>\n<li>Sale and launch prices are available only during the dates shown, and limited offers (such as a set number of lifetime licenses) end when they sell out.</li>\n</ul>\n\n<h2 id=\"codes\">8. Access codes</h2>\n<ul>\n<li>Your access code is personal and tied to you. HuntFlow checks it when NinjaTrader starts.</li>\n<li>We may pause or turn off an access code that's shared, resold, used after a refund or chargeback, or tied to an unpaid plan.</li>\n</ul>\n\n<h2 id=\"requirements\">9. Requirements</h2>\n<ul>\n<li>HuntFlow runs inside NinjaTrader 8 desktop on Windows, with a data connection that includes market depth. NinjaTrader and your data connection are separate products with their own terms and fees.</li>\n<li>We work to keep HuntFlow compatible with new NinjaTrader versions, but we can't guarantee it will work with every future version, setup or data feed.</li>\n<li>Try HuntFlow on a free trial or a simulated account before you rely on it.</li>\n</ul>\n\n<h2 id=\"risk\">10. Trading risk</h2>\n<div class=\"key risk\"><p>Futures trading involves substantial risk of loss and isn't suitable for everyone. Past results don't guarantee future results. HuntFlow is software for viewing market data and placing orders. It isn't investment advice, a signal service or a recommendation to buy or sell anything, and it makes no promise of results. Hunt4Trades LLC is not a broker or an investment adviser.</p></div>\n<ul>\n<li>You're responsible for every order you place, including orders placed with HuntFlow's order entry, hotkeys, brackets or risk tools. Always check your positions and orders in NinjaTrader, and if anything looks wrong, flatten your position through NinjaTrader.</li>\n<li>Software, internet connections, data feeds and brokers can fail, lag or show wrong data. Don't trade with money you can't afford to lose.</li>\n</ul>\n\n<h2 id=\"liability\">11. Warranty and liability</h2>\n<ul>\n<li>HuntFlow is provided \"as is\" and \"as available\", without warranties of any kind, to the fullest extent the law allows.</li>\n<li>Hunt4Trades LLC isn't liable for trading losses, lost profits, missed trades or any indirect or consequential damages arising from your use of HuntFlow.</li>\n<li>Our total liability for any claim is limited to the amount you paid us for HuntFlow in the 12 months before the claim.</li>\n</ul>\n\n<h2 id=\"privacy\">12. Privacy</h2>\n<ul>\n<li>We collect your name, email and access code name to give you access and support. Stripe collects your payment details and billing address under its own privacy policy.</li>\n<li>When NinjaTrader starts, HuntFlow sends the name tied to your access code, your display name, the build version and a scrambled computer ID so we can check your license. If you tick \"Include diagnostics\" on a support request, log files from your HuntFlow folder are sent too.</li>\n<li>HuntFlow never sends your account numbers, balances, orders or passwords. We don't sell your information. To see or delete your data, email <a href=\"mailto:hunter@hunt4trades.com\">hunter@hunt4trades.com</a>.</li>\n</ul>\n\n<h2 id=\"law\">13. Changes and governing law</h2>\n<ul>\n<li>We may update these terms. The date at the top shows the latest version, and we'll email active customers about important changes.</li>\n<li>These terms are governed by the laws of the State of Iowa, USA.</li>\n</ul>\n"+'</main>','Terms, billing and refunds | HuntFlow by Hunt4Trades');}
function pax(){
  var m=document.createElement('meta');m.name='robots';m.content='noindex,nofollow';document.head.appendChild(m);
  var P=[
   {t:'Monthly',s:'Free for 7 days. Card required, cancel anytime.',was:55,now:33,per:'/month',save:'Room price: $33/month for as long as you stay',f:['Everything in HuntFlow + the Pax room edition','7-day free trial','All updates while subscribed','Cancel any time'],cta:'Start 7-day free trial',url:L.PM,note:'Free for 7 days, then $33/month. Cancel before day 7 and you won\u2019t be charged.'},
   {t:'Yearly',s:'About two months free compared with monthly.',was:555,now:333,per:'/year',save:'Save $222 \u00b7 room price kept on renewal',f:['Everything in HuntFlow + the Pax room edition','14-day money-back guarantee','All updates while subscribed','Best price per month (about $28)'],cta:'Start yearly',url:L.PY,best:true},
   {t:'Lifetime',s:'Pay once, keep it.',was:999,now:777,per:' once',save:'Save $222',f:['Everything in HuntFlow + the Pax room edition','14-day money-back guarantee','Every future update','No renewals'],cta:'Get lifetime',url:L.PL}];
  page('<div class="h4p"><div class="sale"><span class="tag"><b></b>Pax room members</span><h2>HuntFlow for the <span>Pax room</span></h2><p>Your room price, kept for as long as you stay subscribed. Includes the Pax room edition of HuntFlow.</p></div>'+
   '<section class="plans">'+plansHtml(P)+'</section>'+INCL+
   faq('<details><summary>What\u2019s the room price?</summary><p>Pax room members pay $33 a month, $333 a year or $777 lifetime instead of the regular $55, $555 or $999. Monthly and yearly keep that price for as long as you stay subscribed. Please keep this page within the room.</p></details>')+'</div>','HuntFlow for the Pax room');
}

function start(){
  var p=location.pathname.replace(/\/+$/,'')||'/';
  if(p==='/'&&HOME_PRICING)home();
  else if(p==='/terms')terms();
  else if(p==='/paxgroup')pax();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
// the home content is shown by another footer script; retry briefly in case it runs later
var n=0,iv=setInterval(function(){n++;start();if(n>20)clearInterval(iv)},250);
})();
