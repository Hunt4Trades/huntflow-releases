/* Hunt4Trades site add-ons: pricing on the home page, /terms and /paxgroup pages.
   Loaded site-wide from Squarespace footer code injection. Built from h4t-site.src.js by build.py. */
(function(){
var L={"FM": "https://buy.stripe.com/fZu6oH51c4oyeAv6Kn3Ru00", "FY": "https://buy.stripe.com/8x23cvctEcV40JF6Kn3Ru01", "FL": "https://buy.stripe.com/cNibJ1gJUaMW63Zd8L3Ru02", "PM": "https://buy.stripe.com/cNi9AT0KWf3c63ZecP3Ru06", "PY": "https://buy.stripe.com/5kQeVdalw5sCcsn1q33Ru07", "PL": "https://buy.stripe.com/3cIaEXfFQ3kudwr0lZ3Ru08", "PORTAL": "https://billing.stripe.com/p/login/fZu6oH51c4oyeAv6Kn3Ru00", "API": "https://huntflow-members.hunter-1f0.workers.dev", "EL": "https://buy.stripe.com/eVq5kD1P06wG63Z8Sv3Ru09", "XM": "https://buy.stripe.com/4gMaEX9hs4oy4ZV9Wz3Ru0a", "XY": "https://buy.stripe.com/aFa8wP0KW08i2RN3yb3Ru0b", "XL": "https://buy.stripe.com/eVq14n2T4cV49gb3yb3Ru0c", "XE": "https://buy.stripe.com/bJe8wPctE3kucsn3yb3Ru0d", "RM": "https://buy.stripe.com/6oUeVdeBM1cm0JFc4H3Ru03", "RY": "https://buy.stripe.com/9B6fZh9hsg7g0JFgkX3Ru04", "RL": "https://buy.stripe.com/00w8wPfFQ1cmgID5Gj3Ru05"};
var HOME_PRICING=true;
// (12/16) contributors (already paid) never see prices: set when one logs in to the member area, on this browser
function noPay(){try{return localStorage.getItem('h4t_nopay')==='1'}catch(e){return false}}   // turn on to show pricing on the home page (launch)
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
.h4p.strip{padding:26px 16px 6px;max-width:1120px;margin:0 auto}
.h4p .striphead{display:flex;align-items:center;justify-content:space-between;gap:10px 20px;flex-wrap:wrap;margin-bottom:14px}
.h4p .striphead .cmp{color:#8fb0ff;text-decoration:none;font-size:15px}
.h4p .mini{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.h4p .mini .m{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:18px 20px;display:flex;flex-direction:column}
.h4p .mini .m.best{border-color:var(--blue);box-shadow:0 0 0 1px var(--blue)}
.h4p .mini h3{margin:0 0 6px;font-size:18px}
.h4p .mini .price{font-size:34px;font-weight:700}
.h4p .mini p{margin:4px 0 14px;color:var(--mute);font-size:14px}
.h4p .mini .buy{margin-top:auto;padding:11px;min-height:0}
.h4p .mini .all{color:#cfdcff}
.h4p.strip.inslot{padding:0;max-width:none}
.h4p .mini ul{list-style:none;padding:0;margin:0 0 18px}
.h4p .mini li{padding-left:22px;position:relative;margin:0 0 8px;color:#cfd4db;font-size:15px;line-height:1.45}
.h4p .mini li:before{content:'\\2713';position:absolute;left:0;top:0;color:#3D7BFF}
.h4p .incl{border-top:1px solid var(--line);padding-top:14px;margin:0 0 22px}
.h4p .incl>span{font-size:12px;color:var(--mute);text-transform:uppercase;letter-spacing:.07em;font-weight:600}
.h4p .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}
.h4p .chips i{font-style:normal;font-size:12.5px;padding:4px 10px;border-radius:999px;background:#18203a;border:1px solid #2c3a62;color:#cfdcff}
@media(max-width:700px){.h4p .mini{grid-template-columns:minmax(0,1fr)}}
/* (Hunter 12/16) hover life: buttons lift and glow, cards rise */
#h4t .btn,.h4p .buy,.h4p .cta{transition:transform .16s ease,box-shadow .16s ease,background-color .16s ease,border-color .16s ease,filter .16s ease}
#h4t .btn:hover,.h4p .buy:hover,.h4p .cta:hover{transform:translateY(-2px)}
#h4t .btn:active,.h4p .buy:active,.h4p .cta:active{transform:translateY(0) scale(.98)}
#h4t .btn.blue:hover,.h4p .best .buy:hover,.h4p .cta:hover{box-shadow:0 10px 26px rgba(61,123,255,.38);filter:brightness(1.08)}
#h4t .btn:not(.blue):hover,.h4p .plan:not(.best) .buy:hover,.h4p .mini .m:not(.best) .buy:hover,#h4tpage .top nav a:hover{border-color:#3D7BFF;background:#3D7BFF;color:#fff!important;box-shadow:0 10px 26px rgba(61,123,255,.32)}
#h4tpage .top nav a{transition:background-color .15s ease,color .15s ease;padding:6px 10px;border-radius:8px}
#h4t nav a:not(.btn):hover{color:#fff!important;background:#1d2433}
.h4p .plan,.h4p .mini .m{transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease}
.h4p .plan:hover,.h4p .mini .m:hover{transform:translateY(-4px);box-shadow:0 22px 48px rgba(0,0,0,.45)}
.h4p .plan:not(.best):hover,.h4p .mini .m:not(.best):hover{border-color:#3a4a72}
.h4p .plan.best:hover{box-shadow:0 0 0 1px var(--blue),0 30px 70px rgba(61,123,255,.22)}
#h4t nav a{transition:color .15s ease,background-color .15s ease}
.h4p .striphead .cmp:hover{text-decoration:underline}
@media(prefers-reduced-motion:reduce){#h4t .btn,.h4p .buy,.h4p .cta,.h4p .plan,.h4p .mini .m{transition:none}#h4t .btn:hover,.h4p .buy:hover,.h4p .cta:hover,.h4p .plan:hover,.h4p .mini .m:hover{transform:none}}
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
  '<h3>'+p.t+'</h3><p class="sub">'+p.s+'</p><div>'+(p.was?'<span class="was">$'+p.was+'</span>':'')+'<span class="price">$'+p.now+'</span><span class="per">'+p.per+'</span></div>'+
  (p.save?'<span class="save">'+p.save+'</span>':'')+'<ul>'+p.f.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'+
  '<div class="incl"><span>Every tool included</span><div class="chips">'+TOOLS.map(function(t){return '<i>'+t+'</i>'}).join('')+'</div></div>'+
  '<a class="buy" href="'+p.url+'">'+p.cta+'</a>'+(p.note?'<div class="note">'+p.note+'</div>':'')+'</div>'}).join('');
}
// (Hunter 12/16) list what's included instead of 'Everything in HuntFlow'
var INC=['HuntDOM: the ladder with bids and offers, recent volume, pulls and stacks','Heatmap: resting liquidity with trade bubbles','Footprint and candles: with volume profiles and VWAP','HuntBoard: every market on one quote board','Click-to-trade: brackets, hotkeys and risk guard on the DOM and charts','Opening range levels: the 30-second opening range on every window'];
var TOOLS=['HuntDOM','Heatmap','Footprint','Candles','HuntBoard','Click-to-trade','Risk guard','OR levels','All updates'];
var INCL='<section class="inc"><h2>Every plan includes every tool</h2><div class="grid">'+INC.map(function(x){var k=x.indexOf(': ');return '<div><p>'+(k>0?'<b>'+x.slice(0,k)+'</b><br>'+x.slice(k+2):x)+'</p></div>'}).join('')+'<div><p><b>Updates and support</b><br>One-click updates, the Help Center and support from inside the app</p></div></div><p style="margin:18px 0 0;color:#9aa0aa;font-size:15px">Optional add-ons are sold separately. Lifetime includes every add-on while HuntFlow is sold and supported.</p></section>';
function faq(price,days){days=days||7;return '<section class="faq"><h2>Before you buy</h2>'+
 '<details><summary>What do I need?</summary><p>NinjaTrader 8 desktop on Windows (a Mac works through Parallels) and a data connection with market depth. HuntFlow uses your NinjaTrader data, so there\u2019s no separate HuntFlow feed. The DOM depth and the heatmap need Level 2, which some accounts buy from their data provider.</p></details>'+
 price+
 '<details><summary>How do I get access after I buy?</summary><p>You get the download, your personal access code and the setup guide by email, usually within minutes.</p></details>'+
 '<details><summary>Is there a free trial or a guarantee?</summary><p>Monthly starts with a '+days+'-day free trial: you add a card, pay nothing for '+days+' days, and we email you before the first charge. Yearly and lifetime come with a 14-day money-back guarantee on your first purchase. Cancel monthly or yearly any time and keep access to the end of the period you paid for; renewals aren\u2019t refunded.</p></details>'+
 '<details><summary>How do I cancel or update my card?</summary><p>Use <a href="'+L.PORTAL+'">Manage billing</a> with the email you bought with, or the link in any receipt.</p></details>'+
 '</section><p class="fine">By buying you agree to the <a href="/terms">terms, billing and refund policy</a>. Already a customer? <a href="'+L.PORTAL+'">Manage billing</a>.<br><br>Futures trading involves substantial risk of loss and isn\u2019t suitable for everyone. HuntFlow is software for viewing market data and placing orders; it isn\u2019t trading advice and makes no promise of results. Hunt4Trades LLC is not a broker.</p>';}

/* ---------- home: pricing replaces Request access ---------- */
function home(){
  var root=document.getElementById('h4t');if(!root||document.getElementById('h4pstrip')||root.getAttribute('data-h4p'))return;
  root.setAttribute('data-h4p','1');
  // (12/16) founders' prices last until the 33 founders' spots are taken (yearly + lifetime from every link, see the member service /spots)
  var go=function(sp){root.removeAttribute('data-h4p');homeBuild(root,sp||{taken:0,left:33,show:false,full:false})};
  fetch(L.API+'/spots').then(function(r){return r.json()}).then(go,function(){go(null)});
}
function pricingSection(sp){
  var full=!!sp.full;
  var P=full?[
   {t:'Monthly',s:'Free for 7 days. Card required, cancel anytime.',now:55,per:'/month',f:['7-day free trial, card required','Cancel any time','All updates while subscribed'],cta:'Start 7-day free trial',url:L.RM,note:'Free for 7 days, then $55/month. Cancel before day 7 and you won\u2019t be charged.'},
   {t:'Yearly',s:'About two months free compared with monthly.',now:555,per:'/year',f:['Best value: about $46 a month','14-day money-back guarantee','All updates while subscribed'],cta:'Start yearly',url:L.RY,best:true},
   {t:'Lifetime',s:'Pay once, keep it.',now:999,per:' once',f:['Pay once, no renewals ever','Every update and add-on while HuntFlow is supported','14-day money-back guarantee'],cta:'Get lifetime',url:L.RL}]:[
   {t:'Monthly',s:'Free for 7 days. Card required, cancel anytime.',was:55,now:44,per:'/month',save:'Founders\u2019 price: $44/month for as long as you stay',f:['7-day free trial, card required','$44 locked in for as long as you stay subscribed','Cancel any time'],cta:'Start 7-day free trial',url:L.FM,note:'Free for 7 days, then $44/month. Cancel before day 7 and you won\u2019t be charged.'},
   {t:'Yearly',s:'About two months free compared with monthly.',was:555,now:444,per:'/year',save:'Save $111 vs the $555 regular yearly \u00b7 founders\u2019 price kept on renewal',f:['Best value: about $37 a month','Founders\u2019 price kept on every renewal','Takes one of the 33 founders\u2019 spots','14-day money-back guarantee'],cta:'Start yearly',url:L.FY,best:true},
   {t:'Lifetime',s:'Pay once, keep it.',was:999,now:777,per:' once',save:'Save $222 vs the $999 regular lifetime \u00b7 founders\u2019 price',f:['Pay once, no renewals ever','Every update and add-on while HuntFlow is supported','Takes one of the 33 founders\u2019 spots','14-day money-back guarantee'],cta:'Get lifetime',url:L.FL}];
  var spotsTxt=full?'Regular pricing':sp.show?(sp.left+' of 33 founders\u2019 spots left'):'Limited to 33 founders\u2019 spots';
  var sec=document.createElement('section');sec.id='pricing';sec.className='h4p';
  sec.innerHTML='<div class="sale"><span class="tag"><b></b>'+(full?'Now available':'Early access \u00b7 '+spotsTxt)+'</span>'+
   '<h2>Trade the open with <span>HuntFlow</span></h2><p>The DOM, heatmap, footprint and quote board, all inside the NinjaTrader 8 you already use.'+(full?'':' Join early, lock in the founders\u2019 price.')+'</p></div>'+
   '<section class="plans">'+plansHtml(P)+'</section>'+INCL+
   faq(full?'':'<details><summary>What\u2019s the founders\u2019 price?</summary><p>Join during early access and you pay $44 a month, $444 a year or $777 lifetime instead of the regular $55, $555 or $999. Founders\u2019 prices last until 33 founders\u2019 spots are taken (yearly and lifetime plans take a spot). Monthly and yearly founders keep their price for as long as they stay subscribed.</p></details>');
  return sec;
}
/* (Hunter 12/16 19:13) the full pricing lives on its own page, /pricing; the home page gets a short strip right under the first (full layout) video */
function stripHtml(sp){
  var full=!!sp.full,tag=full?'Now available':'Early access \u00b7 '+(sp.show?(sp.left+' of 33 founders\u2019 spots left'):'Limited to 33 founders\u2019 spots');
  var C=full?[['Monthly','$55','/month','7-day free trial',L.RM,'Start free trial',0,['Card required, cancel before day 7 and you pay nothing','Cancel any time']],['Yearly','$555','/year','About two months free',L.RY,'Start yearly',1,['About $46 a month','14-day money-back guarantee']],['Lifetime','$999',' once','Pay once, keep it',L.RL,'Get lifetime',0,['No renewals, ever','Every update and add-on while HuntFlow is supported','14-day money-back guarantee']]]
            :[['Monthly','$44','/month','7-day free trial',L.FM,'Start free trial',0,['Card required, cancel before day 7 and you pay nothing','$44 locked in while you stay subscribed','Cancel any time']],['Yearly','$444','/year','Save $111 vs $555 regular',L.FY,'Start yearly',1,['About $37 a month','Founders\u2019 price on every renewal','14-day money-back guarantee']],['Lifetime','$777',' once','Save $222 vs $999 regular \u00b7 pay once',L.FL,'Get lifetime',0,['No renewals, ever','Every update and add-on while HuntFlow is supported','14-day money-back guarantee']]];
  return '<div class="striphead"><span class="tag"><b></b>'+tag+'</span><a class="cmp" href="/pricing">Compare plans and what\u2019s included \u2192</a></div>'+
   '<div class="mini">'+C.map(function(c){return '<div class="m'+(c[6]?' best':'')+'"><h3>'+c[0]+'</h3><div><span class="price">'+c[1]+'</span><span class="per">'+c[2]+'</span></div><p>'+c[3]+'</p>'+(c[7]?'<ul>'+c[7].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>':'')+'<a class="buy" href="'+c[4]+'">'+c[5]+'</a></div>'}).join('')+'</div>';
}
function homeBuild(root,sp){
  if(document.getElementById('h4pstrip'))return;
  addStyle();
  var st=document.createElement('section');st.id='h4pstrip';st.className='h4p strip';st.innerHTML=stripHtml(sp);
  var slot=document.getElementById('h4p-slot');   // (12/16) new home page: the cards sit low on the page
  if(slot){st.className+=' inslot';slot.appendChild(st);}
  else{var home=document.getElementById('home'),first=home&&home.querySelector('.band');
  if(first&&first.parentNode)first.parentNode.insertBefore(st,first.nextSibling);else root.insertBefore(st,root.firstChild);}
  var trial=document.getElementById('trial');if(trial)trial.style.display='none';   // the old Request access form
  // links: Request access -> Pricing; Terms -> /terms; add Manage billing
  root.querySelectorAll('a[href="#trial"],a[href="#pricing"]').forEach(function(a){
    var t=a.textContent.trim();
    a.setAttribute('href','/pricing');
    if(/^Request access$/i.test(t))a.textContent='Get HuntFlow';
    else if(/Request HuntFlow access/i.test(t))a.textContent='Get HuntFlow';
  });
  root.querySelectorAll('a[href="#terms"]').forEach(function(a){a.setAttribute('href','/terms');a.textContent='Terms, billing and refunds';});
  // (12/16) not in the top menu (it pushed the menu onto two lines); footer and pricing still have Manage billing
  var help=[].slice.call(root.querySelectorAll('a[href="/help"]')).filter(function(a){return !a.closest('nav')&&!a.closest('.bar')});
  help.forEach(function(a){var b=a.cloneNode(false);b.setAttribute('href',L.PORTAL);b.textContent='Manage billing';a.parentNode.insertBefore(b,a.nextSibling);if(a.nextSibling!==b){}});
}

/* ---------- full pages ---------- */
function page(html,title){
  if(document.getElementById('h4tpage'))return;
  addStyle();document.body.classList.add('h4t-page');
  var d=document.createElement('div');d.id='h4tpage';
  d.innerHTML='<header class="top"><a class="home" href="/">'+MARK+'<span>HUNT<span style="color:#3D7BFF">4</span>TRADES</span></a><nav>'+(HOME_PRICING&&!noPay()?'<a href="/pricing">Pricing</a>':'')+'<a href="/help">Help</a><a href="/members">Member area</a></nav></header>'+html;
  document.body.insertBefore(d,document.body.firstChild);
  if(title)document.title=title;
  if(location.hash){var t=document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView();}
}
function terms(){page('<main class="h4p doc">'+"\n<h1>Terms, billing and refunds</h1>\n<p class=\"updated\">HuntFlow by Hunt4Trades LLC \u00b7 Last updated December 2026</p>\n\n<nav class=\"toc\" aria-label=\"Contents\"><ol>\n<li><a href=\"#who\">Who we are</a></li>\n<li><a href=\"#license\">Your license</a></li>\n<li><a href=\"#plans\">Plans and billing</a></li>\n<li><a href=\"#trial\">7-day free trial</a></li>\n<li><a href=\"#cancel\">Canceling</a></li>\n<li><a href=\"#refunds\">Refunds</a></li>\n<li><a href=\"#changes\">Upgrades and price changes</a></li>\n<li><a href=\"#codes\">Access codes</a></li>\n<li><a href=\"#requirements\">Requirements</a></li>\n<li><a href=\"#risk\">Trading risk</a></li>\n<li><a href=\"#liability\">Warranty and liability</a></li>\n<li><a href=\"#privacy\">Privacy</a></li>\n<li><a href=\"#law\">Changes and governing law</a></li>\n</ol></nav>\n\n<h2 id=\"who\">1. Who we are</h2>\n<p>HuntFlow is made and sold by Hunt4Trades LLC, an Iowa limited liability company (\"Hunt4Trades\", \"we\", \"us\"). Contact us at <a href=\"mailto:hunter@hunt4trades.com\">hunter@hunt4trades.com</a>. By buying, starting a trial of or using HuntFlow, you agree to these terms.</p>\n\n<h2 id=\"license\">2. Your license</h2>\n<ul>\n<li>You get a personal, non-exclusive, non-transferable license to run HuntFlow on your own computers under your personal access code, for as long as your plan is active (or for good, with a lifetime license).</li>\n<li>You may not share, resell, rent or publish HuntFlow or your access code, or decompile, reverse-engineer or remove its licensing.</li>\n<li>HuntFlow stays the property of Hunt4Trades LLC. You're buying a license to use it, not the software itself.</li>\n</ul>\n\n<h2 id=\"plans\">3. Plans and billing</h2>\n<ul>\n<li><b>Monthly and yearly</b> plans are subscriptions. They renew automatically at the end of each month or year and charge the card on file until you cancel.</li>\n<li><b>Lifetime</b> is a single payment. It covers HuntFlow and its updates for as long as we sell and support HuntFlow, with no renewals.</li>\n<li>Prices are in US dollars and include any sales tax or VAT that applies.</li>\n<li>Payments are processed by Stripe, which acts as the reseller and merchant of record for your purchase, so your receipt and card statement may show Stripe or \"HUNT4TRADE\". We never see your full card number.</li>\n<li>If a renewal payment fails, Stripe will retry it and email you. If it still can't be collected, your access code is paused until the payment goes through.</li>\n</ul>\n\n<h2 id=\"trial\">4. 7-day free trial (monthly plan)</h2>\n<div class=\"key\"><p>The monthly plan starts with a 7-day free trial. You add a card at checkout and pay nothing for 7 days. Unless you cancel before the trial ends, your card is charged the monthly price on day 7 and every month after that until you cancel. We email you a reminder before the first charge.</p></div>\n<ul>\n<li>Pax room members' monthly plan starts with a 14-day free trial instead, charged on day 14.</li>\n<li>One free trial per person. Trials can't be restarted with a new email or card.</li>\n<li>Canceling during the trial ends your access when the trial ends, and you aren't charged.</li>\n</ul>\n\n<h2 id=\"cancel\">5. Canceling</h2>\n<ul>\n<li>Cancel any time from the billing link in your receipt email, or email us and we'll do it for you.</li>\n<li>When you cancel, you keep access until the end of the period you've already paid for. Then your plan stops renewing and your access code turns off.</li>\n</ul>\n\n<h2 id=\"refunds\">6. Refunds</h2>\n<div class=\"key\"><p><b>14-day money-back guarantee:</b> if you're not happy with your <b>first</b> yearly or lifetime purchase, email us within 14 days of buying and we'll refund it in full. Your access code is turned off when the refund is issued.</p></div>\n<ul>\n<li>Monthly plans come with the free trial instead of a money-back guarantee, so monthly charges aren't refunded.</li>\n<li>Renewals of monthly or yearly plans aren't refunded. Cancel before the renewal date to avoid the next charge.</li>\n<li>Where the law in your country gives you more rights (for example a cooling-off period), those rights still apply.</li>\n<li>If you dispute a charge with your bank instead of contacting us first, your access code may be turned off while the dispute is open.</li>\n</ul>\n\n<h2 id=\"changes\">7. Upgrades and price changes</h2>\n<ul>\n<li>You can move from monthly to yearly or lifetime at any time. Email us and we'll credit what's left of your current month.</li>\n<li>Founders' and group prices stay the same at renewal for as long as that subscription stays active. If you cancel and come back later, the price at that time applies.</li>\n<li>We may change regular prices for new purchases at any time. If we ever change the price of an active subscription, we'll email you at least 30 days before the renewal it affects, and you can cancel before then.</li>\n<li>Sale and launch prices are available only during the dates shown, and limited offers (such as a set number of lifetime licenses) end when they sell out.</li>\n</ul>\n\n<h2 id=\"codes\">8. Access codes</h2>\n<ul>\n<li>Your access code is personal and tied to you. HuntFlow checks it when NinjaTrader starts.</li>\n<li>We may pause or turn off an access code that's shared, resold, used after a refund or chargeback, or tied to an unpaid plan.</li>\n</ul>\n\n<h2 id=\"requirements\">9. Requirements</h2>\n<ul>\n<li>HuntFlow runs inside NinjaTrader 8 desktop on Windows, with a data connection that includes market depth. NinjaTrader and your data connection are separate products with their own terms and fees.</li>\n<li>We work to keep HuntFlow compatible with new NinjaTrader versions, but we can't guarantee it will work with every future version, setup or data feed.</li>\n<li>Try HuntFlow on a free trial or a simulated account before you rely on it.</li>\n</ul>\n\n<h2 id=\"risk\">10. Trading risk</h2>\n<div class=\"key risk\"><p>Futures trading involves substantial risk of loss and isn't suitable for everyone. Past results don't guarantee future results. HuntFlow is software for viewing market data and placing orders. It isn't investment advice, a signal service or a recommendation to buy or sell anything, and it makes no promise of results. Hunt4Trades LLC is not a broker or an investment adviser.</p></div>\n<ul>\n<li>You're responsible for every order you place, including orders placed with HuntFlow's order entry, hotkeys, brackets or risk tools. Always check your positions and orders in NinjaTrader, and if anything looks wrong, flatten your position through NinjaTrader.</li>\n<li>Software, internet connections, data feeds and brokers can fail, lag or show wrong data. Don't trade with money you can't afford to lose.</li>\n</ul>\n\n<h2 id=\"liability\">11. Warranty and liability</h2>\n<ul>\n<li>HuntFlow is provided \"as is\" and \"as available\", without warranties of any kind, to the fullest extent the law allows.</li>\n<li>Hunt4Trades LLC isn't liable for trading losses, lost profits, missed trades or any indirect or consequential damages arising from your use of HuntFlow.</li>\n<li>Our total liability for any claim is limited to the amount you paid us for HuntFlow in the 12 months before the claim.</li>\n</ul>\n\n<h2 id=\"privacy\">12. Privacy</h2>\n<ul>\n<li>We collect your name, email and access code name to give you access and support. Stripe collects your payment details and billing address under its own privacy policy.</li>\n<li>When NinjaTrader starts, HuntFlow sends the name tied to your access code, your display name, the build version and a scrambled computer ID so we can check your license. If you tick \"Include diagnostics\" on a support request, log files from your HuntFlow folder are sent too.</li>\n<li>HuntFlow never sends your account numbers, balances, orders or passwords. We don't sell your information. To see or delete your data, email <a href=\"mailto:hunter@hunt4trades.com\">hunter@hunt4trades.com</a>.</li>\n</ul>\n\n<h2 id=\"law\">13. Changes and governing law</h2>\n<ul>\n<li>We may update these terms. The date at the top shows the latest version, and we'll email active customers about important changes.</li>\n<li>These terms are governed by the laws of the State of Iowa, USA.</li>\n</ul>\n"+'</main>','Terms, billing and refunds | HuntFlow by Hunt4Trades');}
function pax(){
  var m=document.createElement('meta');m.name='robots';m.content='noindex,nofollow';document.head.appendChild(m);
  var P=[
   {t:'Monthly',s:'Free for 14 days. Card required, cancel anytime.',was:55,now:33,per:'/month',save:'Room price: $33/month for as long as you stay',f:['Pax room edition','14-day free trial, card required','$33 room price locked while you stay subscribed','Cancel any time'],cta:'Start 14-day free trial',url:L.PM,note:'Free for 14 days, then $33/month. Cancel before day 14 and you won\u2019t be charged.'},
   {t:'Yearly',s:'About two months free compared with monthly.',was:555,now:333,per:'/year',save:'Save $222 vs the $555 regular yearly \u00b7 room price kept on renewal',f:['Pax room edition','Best value: about $28 a month','Room price kept on every renewal','14-day money-back guarantee'],cta:'Start yearly',url:L.PY,best:true},
   {t:'Lifetime',s:'Pay once, keep it.',was:999,now:777,per:' once',save:'Save $222 vs the $999 regular lifetime',f:['Pax room edition','Pay once, no renewals ever','Every update and add-on while HuntFlow is supported','14-day money-back guarantee'],cta:'Get lifetime',url:L.PL}];
  page('<div class="h4p"><div class="sale"><span class="tag"><b></b>Pax room members</span><h2>HuntFlow for the <span>Pax room</span></h2><p>Your room price, kept for as long as you stay subscribed. Includes the Pax room edition of HuntFlow.</p></div>'+
   '<section class="plans">'+plansHtml(P)+'</section>'+INCL+
   faq('<details><summary>What\u2019s the room price?</summary><p>Pax room members pay $33 a month, $333 a year or $777 lifetime instead of the regular $55, $555 or $999. Monthly and yearly keep that price for as long as you stay subscribed. Please keep this page within the room.</p></details>',14)+'</div>','HuntFlow for the Pax room');
}


/* ---------- member area ---------- */
function members(){
  var API=L.API;
  // (12/16) start() runs again every 250 ms for a few seconds; only build the member area once (re-running reloaded it and wiped what was typed)
  var old=document.getElementById('memv');if(old&&old.getAttribute('data-on'))return;
  page('<main class="h4p doc" id="mem"><h1>Member area</h1><p class="updated">Your HuntFlow code, download and billing.</p><div id="memv"></div></main>','Member area | HuntFlow by Hunt4Trades');
  var v=document.getElementById('memv'),TK='h4t_member';v.setAttribute('data-on','1');
  // "Remember me" keeps the login in this browser for 30 days; without it the login ends when the browser closes
  function tok(){try{return localStorage.getItem(TK)||sessionStorage.getItem(TK)||''}catch(e){return ''}}
  function setTok(t,rem){try{localStorage.removeItem(TK);sessionStorage.removeItem(TK);if(t)(rem===false?sessionStorage:localStorage).setItem(TK,t)}catch(e){}}
  var REM='<label style="display:flex;gap:8px;align-items:center;margin:4px 0 12px;cursor:pointer"><input id="mrem" type="checkbox" checked style="width:18px;height:18px"> Remember me for 30 days</label>';
  function rem(){var r=document.getElementById('mrem');return !r||r.checked}
  function call(path,body){var t=tok();return fetch(API+path,{method:body?'POST':'GET',headers:Object.assign({'Content-Type':'application/json'},t?{Authorization:'Bearer '+t}:{}),body:body?JSON.stringify(body):undefined}).then(function(r){return r.json().then(function(j){j._s=r.status;return j})}).catch(function(){return {ok:false,error:'Couldn\u2019t reach the member service. Check your internet and try again.'}})}
  var box='background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:22px;margin:0 0 18px';
  var inp='width:100%;background:#0E0E0E;border:1px solid #3a3f48;border-radius:10px;color:#F2F4F8;padding:12px 14px;font:16px Inter,sans-serif;margin:6px 0 12px';
  var btn='display:inline-block;background:#3D7BFF;color:#fff!important;border:0;border-radius:10px;padding:12px 18px;font:600 15px Inter,sans-serif;cursor:pointer;text-decoration:none;margin:4px 8px 4px 0';
  var btn2=btn.replace('#3D7BFF','#22262d')+';border:1px solid #3a3f48';
  function err(m){return m?'<p style="color:#ffb3bd;margin:8px 0 0">'+m+'</p>':''}
  function loginView(msg,email){
    v.innerHTML='<div style="'+box+'"><h2 style="margin-top:0">Log in</h2>'+
      '<label>Email<input id="me" type="email" autocomplete="email" style="'+inp+'" value="'+(email||'').replace(/"/g,'&quot;')+'"></label>'+
      '<label>Password<input id="mp" type="password" autocomplete="current-password" style="'+inp+'"></label>'+REM+
      '<button id="mpl" style="'+btn+'">Log in</button>'+err(msg)+
      '<p style="margin:16px 0 6px;color:#9aa2ad;font-size:14px">First time here, or forgot your password? We\u2019ll email you a 6-digit code, and you can set a password once you\u2019re in.</p>'+
      '<button id="mb" style="'+btn2+'">Email me a code</button></div>'+
      '<p>Have an invite code? <a href="#" id="minv">Redeem it here</a>. Haven\u2019t joined yet? See <a href="/#pricing">pricing</a>. Need help? <a href="mailto:hunter@hunt4trades.com">hunter@hunt4trades.com</a></p>';
    document.getElementById('minv').onclick=function(ev){ev.preventDefault();redeemView()};
    var em=function(){return document.getElementById('me').value.trim()};
    var code=function(){var e=em();if(!e)return loginView('Enter your HuntFlow email.');document.getElementById('mb').disabled=true;
      call('/login/start',{email:e}).then(function(j){j.ok?codeView(e):loginView(j.error,e)})};
    var pw=function(){var e=em(),p=document.getElementById('mp').value;if(!e||!p)return loginView('Enter your email and password.',e);var r=rem();document.getElementById('mpl').disabled=true;
      call('/login/password',{email:e,password:p,remember:r}).then(function(j){if(j.ok){setTok(j.token,r);load()}else loginView(j.error,e)})};
    document.getElementById('mb').onclick=code;document.getElementById('mpl').onclick=pw;
    document.getElementById('mp').onkeydown=function(ev){if(ev.key==='Enter')pw()};
    document.getElementById('me').onkeydown=function(ev){if(ev.key==='Enter')document.getElementById('mp').focus()};
    document.getElementById(email?'mp':'me').focus();
  }
  function redeemView(msg,email,name,code){
    var q=function(s){return (s||'').replace(/"/g,'&quot;')};
    v.innerHTML='<div style="'+box+'"><h2 style="margin-top:0">Redeem an invite</h2><p>Enter the invite code you were given and your email. We\u2019ll email you your own HuntFlow access code.</p>'+
      '<label>Invite code<input id="ri" style="'+inp+';text-transform:uppercase;letter-spacing:2px" value="'+q(code)+'"></label>'+
      '<label>Your email<input id="re" type="email" autocomplete="email" style="'+inp+'" value="'+q(email)+'"></label>'+
      '<label>Your name<input id="rn" maxlength="30" autocomplete="given-name" style="'+inp+'" value="'+q(name)+'"></label>'+
      '<button id="rb" style="'+btn+'">Get my access code</button><button id="rx" style="'+btn2+'">Back to log in</button>'+err(msg)+'</div>';
    document.getElementById('rx').onclick=function(){loginView()};
    document.getElementById('rb').onclick=function(){var b=this,e=document.getElementById('re').value.trim(),n=document.getElementById('rn').value.trim(),c=document.getElementById('ri').value.trim();
      if(!c||!e)return redeemView('Enter the invite code and your email.',e,n,c);b.disabled=true;
      call('/redeem',{invite:c,email:e,display:n}).then(function(j){if(j.ok){v.innerHTML='<div style="'+box+'"><h2 style="margin-top:0">You\u2019re in</h2><p>Your access code is on its way to <b>'+e.replace(/</g,'&lt;')+'</b>, with the download and setup steps. You can log in here with that email any time.</p><button id="rl" style="'+btn+'">Log in</button></div>';document.getElementById('rl').onclick=function(){loginView('',e)}}else redeemView(j.error,e,n,c)})};
  }
  function codeView(email,msg){
    v.innerHTML='<div style="'+box+'"><h2 style="margin-top:0">Check your email</h2><p>If <b>'+email.replace(/</g,'&lt;')+'</b> is a HuntFlow member, a 6-digit code is on its way. It works for 10 minutes.</p>'+
      '<label>Code<input id="mc" inputmode="numeric" autocomplete="one-time-code" maxlength="6" style="'+inp+';letter-spacing:6px;font-size:22px"></label>'+
      REM+'<button id="mv" style="'+btn+'">Log in</button><button id="mx" style="'+btn2+'">Back</button>'+err(msg)+'</div>';
    var go=function(){var r=rem();call('/login/verify',{email:email,code:document.getElementById('mc').value,remember:r}).then(function(j){if(j.ok){setTok(j.token,r);load()}else codeView(email,j.error)})};
    document.getElementById('mv').onclick=go;document.getElementById('mc').onkeydown=function(ev){if(ev.key==='Enter')go()};
    document.getElementById('mx').onclick=function(){loginView('',email)};document.getElementById('mc').focus();
  }
  var ST={active:['Active','#3D7BFF'],paused:['Paused: payment didn\u2019t go through','#E04556'],ended:['Ended','#9aa2ad'],refunded:['Refunded','#9aa2ad']};
  var PL={monthly:'Monthly',yearly:'Yearly',lifetime:'Lifetime'};
  function dash(m){
    try{m.tier==='contributor_quiet'?localStorage.setItem('h4t_nopay','1'):localStorage.removeItem('h4t_nopay')}catch(e){}
    var st=ST[m.status]||[m.status,'#9aa2ad'];
    var free=m.source==='legacy'||m.source==='comp'||m.source==='admin'||m.source==='founder';
    var exp=m.expires?new Date(m.expires.replace(' ','T')+'Z').toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}):'';
    var planTxt=m.source==='founder'?'Founding Member \u00b7 highest tier, no cost':m.source==='legacy'?'Early user \u00b7 free access'+(exp?' until '+exp:''):m.source==='comp'?'Invite \u00b7 free access'+(exp?' until '+exp:''):m.source==='admin'?'Owner':'Founding Supporter \u00b7 '+(PL[m.plan]||m.plan)+' plan';
    var pax=m.edition==='pax',pre='?prefilled_email='+encodeURIComponent(m.email);
    var plans=pax?[['Monthly','$33/mo',L.PM],['Yearly','$333/yr',L.PY],['Lifetime','$777 once',L.PL]]:[['Monthly','$44/mo',L.FM],['Yearly','$444/yr',L.FY],['Lifetime','$777 once',L.FL]];
    // (Hunter 12/16) early users + Founding Members until Jan 31, 2027: $555 early-user lifetime, $777 supporter lifetime, $333 yearly or $33 monthly
    // (Hunter 12/16) friends: Pax prices on the Standard edition, never the early-user $555 offer
    var friend=m.tier==='friend';
    var quiet=m.tier==='contributor_quiet';
    // (Hunter 12/16 15:41) only the $555 lifetime ends Jan 31 (friends get their own Standard $555 link); $777 / $333 / $33 stay after that
    // (Hunter 12/16 16:06) current Pax users (early + Founding Members) keep $555 for good, no deadline and no pressure; friends' $555 ends Jan 31
    var early=(m.source==='legacy'||m.source==='founder')&&!!L.EL;   // (Hunter 18:22) friends keep $555 for good too
    if(friend)plans=early?[['Early-user lifetime','$555 once',L.XE],['Supporter lifetime','$777 once',L.XL],['Yearly','$333/yr',L.XY],['Monthly','$33/mo',L.XM]]:[['Monthly','$33/mo',L.XM],['Yearly','$333/yr',L.XY],['Lifetime','$777 once',L.XL]];
    else if(early)plans=[['Early-user lifetime','$555 once',L.EL],['Supporter lifetime','$777 once',L.PL],['Yearly','$333/yr',L.PY],['Monthly','$33/mo',L.PM]];
    var planBtns=plans.map(function(x){return '<a style="'+btn+'" href="'+x[2]+pre+'">'+x[0]+' \u00b7 '+x[1]+'</a>'}).join('');
    var note=m.status==='paused'?'<p>Update your card in <b>Manage billing</b> and your code turns back on automatically.</p>':
      (m.status!=='active'?'<p>Your plan isn\u2019t active, so your code is off. You can rejoin from <a href="/#pricing">pricing</a>.</p>':'');
    v.innerHTML=
     '<div style="'+box+'"><p style="margin:0 0 6px;color:#9aa2ad">Signed in as '+m.email+'</p><h2 style="margin:0 0 8px">'+(m.display||'Your plan')+'</h2>'+
       '<p style="margin:0"><span style="display:inline-block;border-radius:999px;padding:3px 12px;font-size:14px;border:1px solid '+st[1]+';color:'+st[1]+'">'+st[0]+'</span> '+
       '&nbsp;'+planTxt+(m.edition==='pax'?' \u00b7 Pax room edition':'')+'</p>'+note+'</div>'+
     (m.code?'<div style="'+box+'"><h2 style="margin-top:0">Your access code</h2><p style="font:700 26px monospace;letter-spacing:2px;background:#0E0E0E;border:1px solid #2a2f38;border-radius:10px;padding:14px;text-align:center;margin:0 0 12px" id="mcode">'+m.code+'</p>'+
       '<button id="mcopy" style="'+btn2+'">Copy code</button><p style="color:#9aa2ad;font-size:14px">Personal to you: please don\u2019t share it.</p></div>':'')+
     (m.download?'<div style="'+box+'"><h2 style="margin-top:0">Download HuntFlow</h2><p>Don\u2019t unzip it. In NinjaTrader: Tools &gt; Import &gt; NinjaScript Add-On &gt; pick the zip, click Yes, restart, then enter your code. Updates install from inside HuntFlow after that.</p>'+
       '<a style="'+btn+'" href="'+m.download+'">Download HuntFlow</a><a style="'+btn2+'" href="'+m.setup_video+'" target="_blank" rel="noopener">Setup video</a><a style="'+btn2+'" href="'+m.help+'">Help center</a></div>':'')+
     (m.paid||!free?'<div style="'+box+'"><h2 style="margin-top:0">Your plan</h2><p>'+planTxt+'</p><p style="color:#9aa2ad;font-size:14px">'+(m.plan==='lifetime'?'Lifetime access with every update included. Receipts are under Manage plan.':'Change your card, see receipts, or cancel under Manage plan. To move to yearly or lifetime, email <a href="mailto:hunter@hunt4trades.com">hunter@hunt4trades.com</a> and we\u2019ll credit your current month.')+'</p><button id="mbill" style="'+btn2+'">Manage plan</button></div>':
      (m.source!=='admin'?'<div style="'+box+'"><h2 style="margin-top:0">Your plan</h2><p>'+planTxt+'</p>'+'<button id="mplan" style="'+btn2+'">Manage plan</button>'+'<div id="mplans" style="display:'+(quiet?'none':'block')+'"><p>'+(m.source==='founder'?'You\u2019re on the highest tier at no cost. Keep sending me ideas and feedback. If you\u2019d like to contribute more to the project, the best and easiest way is to contribute financially with a plan below.'+(early?' <b>$555</b> is the early-user lifetime, and it stays available to you. <b>$777</b> is the supporter lifetime, and $333 a year or $33 a month are there too. Every supporter\u2019s contribution goes straight back into helping me build HuntFlow, to give you the best tool I can.':'')+' Use this same email at checkout so it lands on your account.</p>':'Your access is free'+(exp?' until '+exp:'')+'. Keep sending me ideas and feedback. If you\u2019d like to contribute more to the project, the best and easiest way is to contribute financially with a plan'+(early?' (including the $555 early-user lifetime)':friend?' at the friends\u2019 price':pax?' at the Pax room price':' at the founders\u2019 price')+'. Use this same email at checkout so it lands on your account.</p>')+planBtns+'</div></div>':''))+
     '<div style="'+box+'"><h2 style="margin-top:0">Contact info</h2><p style="color:#9aa2ad;font-size:14px">So we can reach you about updates and support. To change your email, contact support.</p>'+
       '<label>Name<input id="cd" style="'+inp+'" maxlength="30" value="'+(m.display||'').replace(/"/g,'&quot;')+'"></label>'+
       '<label>Phone (optional)<input id="cp" style="'+inp+'" maxlength="30" value="'+(m.phone||'').replace(/"/g,'&quot;')+'"></label>'+
       '<label>Discord (optional)<input id="cdi" style="'+inp+'" maxlength="40" value="'+(m.discord||'').replace(/"/g,'&quot;')+'"></label>'+
       '<button id="csave" style="'+btn2+'">Save</button><span id="cmsg" style="margin-left:8px;color:#9aa2ad"></span></div>'+
     '<div style="'+box+(m.has_password?'':';border-color:#3D7BFF')+'" id="pwbox"><h2 style="margin-top:0">'+(m.has_password?'Password':'Set your password')+'</h2>'+
       '<p style="color:#9aa2ad;font-size:14px">'+(m.has_password?'Change it here. Your other devices are logged out when you do.':'So you can log in with your email and password from now on. At least 8 characters.')+'</p>'+
       '<label>New password<input id="pw1" type="password" autocomplete="new-password" style="'+inp+'"></label>'+
       '<label>Type it again<input id="pw2" type="password" autocomplete="new-password" style="'+inp+'"></label>'+
       '<button id="pwsave" style="'+btn+'">'+(m.has_password?'Change password':'Set password')+'</button><span id="pwmsg" style="margin-left:8px;color:#9aa2ad"></span></div>'+
     (m.admin?'<div style="'+box+'" id="adm"><h2 style="margin-top:0">Admin</h2><p style="color:#9aa2ad">Only you see this.</p>'+
       '<h3>Make an invite code</h3><p style="color:#9aa2ad;font-size:14px">Free access for someone (a longer trial, family). They redeem it on this page with their email.</p>'+
       '<label>Who it\u2019s for<input id="ail" style="'+inp+'" maxlength="60" placeholder="Dad"></label>'+
       '<label>Free for<select id="aid" style="'+inp+'"><option value="14">14 days</option><option value="30">30 days</option><option value="90">90 days</option><option value="365">1 year</option><option value="0">No end date</option></select></label>'+
       '<label>Edition<select id="aie" style="'+inp+'"><option value="standard">Standard</option><option value="pax">Pax room</option></select></label>'+
       '<label>Uses<input id="aiu" type="number" min="1" max="100" value="1" style="'+inp+'"></label>'+
       '<button id="aib" style="'+btn+'">Make code</button><p id="aio" style="font:700 22px monospace;letter-spacing:2px"></p>'+
       '<h3>Add early users</h3><p style="color:#9aa2ad;font-size:14px">One per line: email, name. They get free access and see your plans once when they first log in. No email is sent.</p>'+
       '<textarea id="ael" rows="5" style="'+inp+';font-size:14px" placeholder="name@example.com, Courtney"></textarea>'+
       '<label>Free for<select id="aed" style="'+inp+'"><option value="0">No end date</option><option value="14">14 days</option><option value="30">30 days</option><option value="90">90 days</option><option value="365">1 year</option></select></label>'+
       '<label>Edition<select id="aee" style="'+inp+'"><option value="pax">Pax room</option><option value="standard">Standard</option></select></label>'+
       '<label>Type<select id="aek" style="'+inp+'"><option value="early">Early user (sees your plans once)</option><option value="contributor">Founding Member (no cost, sees plans like early users)</option><option value="contributor_quiet">Founding Member, quiet (no pop-up; plans only behind Manage plan)</option><option value="friend">Friend (Standard edition, sees friends\u2019 prices $33 / $333 / $777)</option></select></label>'+
       '<button id="aeb" style="'+btn+'">Add them</button><pre id="aeo" style="white-space:pre-wrap;color:#9aa2ad"></pre>'+
       '<h3>Email a group</h3><p style="color:#9aa2ad;font-size:14px">Each person gets their own email from Hunter at Hunt4Trades. Anyone who already got it is skipped. Preview first, then send yourself a test.</p>'+
       '<label>Group<select id="agg" style="'+inp+'"><option value="founding">Founding Members</option><option value="paxearly">Pax early users</option><option value="friends">Friends</option></select></label>'+
       '<button id="agp" style="'+btn2+'">Preview</button><button id="agt" style="'+btn2+'">Send me a test</button><button id="ags" style="'+btn+'">Send to this group</button><div id="ago" style="margin-top:10px"></div>'+
       '<h3>Members</h3><div id="aml" style="overflow-x:auto"><button id="amb" style="'+btn2+'">Load members</button></div>'+
       '<h3>Partner requests</h3><div id="apl"><button id="apb" style="'+btn2+'">Load requests</button></div>'+
       '<h3>Updates list</h3><p style="color:#9aa2ad;font-size:14px">People who signed up for updates on the home page.</p><div id="asl"><button id="asb" style="'+btn2+'">Load list</button></div></div>':'')+
     '<p><button id="mout" style="'+btn2+'">Log out</button></p>'+
     (m.offer?'<div id="offer" style="position:fixed;inset:0;background:rgba(0,0,0,.72);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px"><div style="'+box+';max-width:520px;margin:0"><h2 style="margin-top:0">Welcome to the member area</h2>'+
       '<p>Thanks for being one of the first HuntFlow users. Your access stays free'+(exp?' until '+exp:'')+', and nothing changes in NinjaTrader.</p>'+
       (early?'<p>HuntFlow is built by one trader, and the people using it now are helping shape where it goes. Keep sending me ideas and feedback. If you\u2019d like to contribute more to the project, the best and easiest way is to contribute financially. I set aside an early-user lifetime price of <b>$555</b> for you, with no deadline.</p>'+'<p style="color:#9aa2ad;font-size:14px;margin-top:-6px"><b>$777</b> lifetime is the supporter price, and $333 a year or $33 a month are there too. Every supporter\u2019s contribution goes straight back into helping me build HuntFlow, to give you the best tool I can.</p>':
         '<p>Keep sending me ideas and feedback. If you\u2019d like to contribute more to the project, the best and easiest way is to contribute financially, and you get the '+(friend?'friends\u2019':pax?'Pax room':'founders\u2019')+' price, locked in for as long as you keep your plan:</p>')+planBtns+
       '<p><button id="ono" style="'+btn2+'">Not now</button></p><p style="color:#9aa2ad;font-size:13px">You can find these anytime under Your plan \u203a Manage plan.</p></div></div>':'');
    var mp=document.getElementById('mplan');if(mp)mp.onclick=function(){var d=document.getElementById('mplans');if(d.style.display==='none'){d.style.display='block'}else{try{d.scrollIntoView({behavior:'smooth',block:'center'})}catch(e){}}};
    var o=document.getElementById('ono');if(o)o.onclick=function(){call('/me/offer-seen',{});var d=document.getElementById('offer');if(d)d.remove()};
    if(m.admin)admin();
    var c=document.getElementById('mcopy');if(c)c.onclick=function(){try{navigator.clipboard.writeText(m.code);c.textContent='Copied'}catch(e){}};
    var mb=document.getElementById('mbill');if(mb)mb.onclick=function(){var b=this;b.textContent='Opening\u2026';call('/me/billing',{}).then(function(j){if(j.url)location.href=j.url;else b.textContent='Manage plan'})};
    document.getElementById('csave').onclick=function(){call('/me/contact',{display:document.getElementById('cd').value,phone:document.getElementById('cp').value,discord:document.getElementById('cdi').value}).then(function(j){document.getElementById('cmsg').textContent=j.ok?'Saved':(j.error||'Couldn\u2019t save')})};
    document.getElementById('mout').onclick=function(){call('/logout',{}).then(function(){setTok('');loginView()})};
    document.getElementById('pwsave').onclick=function(){var a=document.getElementById('pw1').value,b=document.getElementById('pw2').value,o=document.getElementById('pwmsg');
      if(a.length<8){o.textContent='Use at least 8 characters.';return}if(a!==b){o.textContent='The two don\u2019t match.';return}
      o.textContent='Saving\u2026';call('/me/password',{password:a}).then(function(j){if(j.ok){o.textContent='Saved. Next time, log in with your email and password.';document.getElementById('pw1').value='';document.getElementById('pw2').value=''}else o.textContent=j.error||'Couldn\u2019t save'})};
    if(!m.has_password&&!m.offer){var pb=document.getElementById('pwbox');if(pb&&location.hash!=='#top')setTimeout(function(){try{pb.scrollIntoView({behavior:'smooth',block:'center'})}catch(e){}},300)}
  }
  function admin(){
    var $=function(i){return document.getElementById(i)};
    $('aib').onclick=function(){call('/admin/invite',{label:$('ail').value,days:$('aid').value,edition:$('aie').value,uses:$('aiu').value}).then(function(j){$('aio').textContent=j.ok?j.code:(j.error||'Couldn\u2019t make it')})};
    $('aeb').onclick=function(){call('/admin/early',{list:$('ael').value,days:$('aed').value,edition:$('aee').value,kind:$('aek').value}).then(function(j){$('aeo').textContent=j.ok?j.result.join('\n'):(j.error||'Couldn\u2019t add')})};
    var gx=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
    $('agp').onclick=function(){$('ago').textContent='Loading\u2026';call('/admin/email',{group:$('agg').value,action:'preview'}).then(function(j){if(!j.ok){$('ago').textContent=j.error||'Couldn\u2019t load';return}
      var left=j.recipients.filter(function(r){return !r.sent}).length;
      $('ago').innerHTML='<p><b>'+gx(j.label)+'</b>: '+j.recipients.length+' in this group, '+left+' not emailed yet.'+(j.scheduled?(j.scheduled.done?' Scheduled send ran '+gx(j.scheduled.done)+' UTC.':' <b>Scheduled to send '+new Date(j.scheduled.at*1000).toLocaleString(undefined,{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'})+'.</b>'):'')+'</p>'+
        '<pre style="white-space:pre-wrap;color:#9aa2ad;font-size:13px">'+(j.recipients.map(function(r){return gx(r.display||'')+' <'+gx(r.email)+'>'+(r.sent?'  (sent '+gx(r.sent.slice(0,16))+')':'')}).join('\n')||'Nobody yet. Add them under Add early users first.')+'</pre>'+
        '<p style="color:#9aa2ad;font-size:14px">Subject: '+gx(j.subject)+'</p><iframe id="agf" style="width:100%;height:760px;border:1px solid #2a2f38;border-radius:10px;background:#0E0E0E"></iframe>';
      $('agf').srcdoc=j.html;$('ags').setAttribute('data-n',left)})};
    $('agt').onclick=function(){$('ago').textContent='Sending a test\u2026';call('/admin/email',{group:$('agg').value,action:'test'}).then(function(j){$('ago').textContent=j.result||j.error||'Done'})};
    $('ags').onclick=function(){var n=$('ags').getAttribute('data-n');if(n===null){$('ago').textContent='Click Preview first so you can check the list and the email.';return}
      if(!confirm('Send this email to '+n+' people in \u201c'+$('agg').options[$('agg').selectedIndex].text+'\u201d? Each gets their own copy.'))return;
      $('ago').textContent='Sending\u2026 (about a second per person)';call('/admin/email',{group:$('agg').value,action:'send'}).then(function(j){$('ago').innerHTML='<pre style="white-space:pre-wrap;color:#9aa2ad;font-size:13px">'+gx((j.result||[j.error||'Couldn\u2019t send']).join('\n'))+'</pre>';$('ags').removeAttribute('data-n')})};
    $('agg').onchange=function(){$('ags').removeAttribute('data-n');$('ago').textContent=''};
    $('apb').onclick=function(){call('/admin/partners').then(function(j){if(!j.ok)return;var e=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
      $('apl').innerHTML=j.partners.length?j.partners.map(function(r){return '<div style="border-top:1px solid #2a2f38;padding:8px 0"><b>'+e(r.name)+'</b> \u00b7 '+e(r.email)+' \u00b7 '+e(r.size)+' \u00b7 '+e(r.created.slice(0,10))+'<br><span style="color:#9aa2ad;white-space:pre-wrap">'+e(r.where_)+(r.note?'\n'+e(r.note):'')+'</span></div>'}).join(''):'<p>No requests yet.</p>'})};
    $('asb').onclick=function(){call('/admin/subscribers').then(function(j){if(!j.ok)return;$('asl').innerHTML='<p>'+j.subscribers.length+' signed up</p><textarea readonly rows="6" style="'+inp+';font-size:13px">'+j.subscribers.map(function(r){return r.email}).join('\n').replace(/</g,'&lt;')+'</textarea>'})};
    var mtype=function(r){var p={monthly:'monthly',yearly:'yearly',lifetime:'lifetime'}[r.plan]||r.plan||'';
      if(r.source==='admin')return 'Owner';if(r.source==='founder')return r.tier==='contributor_quiet'?'Founding Member (quiet)':'Founding Member';
      if(r.source==='legacy')return r.tier==='friend'?'Friend':'Early user';if(r.source==='comp')return 'Invite';
      return 'Paid \u00b7 '+({founders:'founders',regular:'regular',pax:'Pax room',friend:'friend',early:'early-user'}[r.tier]||r.tier||'')+' '+p};
    $('amb').onclick=function(){call('/admin/members').then(function(j){if(!j.ok)return;
      var e=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
      $('aml').innerHTML='<table style="width:100%;font-size:13px;border-collapse:collapse"><tr style="color:#9aa2ad;text-align:left"><th>Email</th><th>Name</th><th>Type</th><th>Edition</th><th>Status</th><th>Ends</th><th></th></tr>'+
        j.members.map(function(r){return '<tr style="border-top:1px solid #2a2f38"><td>'+e(r.email)+'</td><td>'+e(r.display)+'</td><td>'+e(mtype(r))+'</td><td>'+(r.edition==='pax'?'Pax room':'Standard')+'<br><button data-id="'+r.id+'" data-a="edition" data-ed="'+(r.edition==='pax'?'standard':'pax')+'" style="'+btn2+';padding:2px 8px;font-size:12px;margin-top:4px">'+(r.edition==='pax'?'Make Standard':'Make Pax room')+'</button></td><td>'+e(r.status)+'</td><td>'+e((r.expires||'').slice(0,10))+'</td><td>'+
          (r.source!=='stripe'?(r.status==='active'?'<button data-id="'+r.id+'" data-a="off" style="'+btn2+';padding:4px 10px;font-size:13px">Turn off</button>':'<button data-id="'+r.id+'" data-a="on" style="'+btn2+';padding:4px 10px;font-size:13px">Turn on</button>'):'')+'</td></tr>'}).join('')+'</table>';
      Array.prototype.forEach.call($('aml').querySelectorAll('button[data-id]'),function(b){b.onclick=function(){if(b.getAttribute('data-a')==='edition'&&!confirm('Switch this member to '+(b.getAttribute('data-ed')==='pax'?'the Pax room':'Standard')+' edition? HuntFlow picks it up the next time they open it.'))return;call('/admin/member',{id:b.getAttribute('data-id'),action:b.getAttribute('data-a'),edition:b.getAttribute('data-ed')}).then(function(){$('amb')?0:0;$('aml').innerHTML='<button id="amb" style="'+btn2+'">Load members</button>';admin();$('amb').click()})}});
    })};
  }
  function load(){if(!tok())return loginView();v.innerHTML='<p>Loading\u2026</p>';call('/me').then(function(j){if(j.ok)dash(j.member);else{setTok('');loginView(j._s===401?'':j.error)}})}
  if(!API){v.innerHTML='<p>The member area is opening soon.</p>';return}
  load();
}

/* ---------- home, always: Member area link + "Get updates" signup (idempotent: start() runs again a few times) ---------- */
function homeAlways(){
  var nav=document.querySelector('.bar nav');
  // (12/16) keep the top menu on one line with "Member area": tablets drop Video / NinjaTrader, phones also About / HuntFlow (all still on the page)
  if(nav&&!document.getElementById('h4t-navfit')){var nf=document.createElement('style');nf.id='h4t-navfit';nf.textContent='#home .screen figcaption,#home .screen .cap,.bar nav a[href="#video"],.bar nav a[href="#ninjatrader"]{display:none!important}@media(min-width:900px){#h4t .bar{max-width:1480px;flex-wrap:nowrap;justify-content:space-between}#h4t .bar nav{flex-wrap:nowrap;margin-left:auto}#h4t .bar nav a{white-space:nowrap;padding:10px 9px}}@media(max-width:800px){.bar nav a[href="#huntcharts"],.bar nav a[href="#huntboard"]{display:none!important}}@media(max-width:480px){.bar nav a[href="#about"],.bar nav a[href="#huntdom"]{display:none!important}}';document.head.appendChild(nf)}
  if(nav&&!nav.querySelector('a[href="/members"]')){var a=document.createElement('a');a.href='/members';a.textContent='Member area';a.title='Your code, download and billing';var ra=[].filter.call(nav.querySelectorAll('a'),function(x){return /Request access|Pricing/i.test(x.textContent)})[0];nav.insertBefore(a,ra||null)}
  var ft=document.querySelector('.foot');
  if(ft&&!ft.querySelector('a[href="/members"]')){var f=document.createElement('a');f.href='/members';f.textContent='Member area';var hl=ft.querySelector('a[href="/help"]');(hl&&hl.parentNode===ft?ft:ft).insertBefore(f,hl?hl.nextSibling:null)}
  if(ft&&!ft.querySelector('a[href="/partners"]')){var pa=document.createElement('a');pa.href='/partners';pa.textContent='Partners';ft.appendChild(pa)}
  if(!L.API||document.getElementById('h4t-upd'))return;
  var anchor=document.querySelector('.foot');if(!anchor)return;
  var s=document.createElement('section');s.id='h4t-upd';
  s.style.cssText='background:#111318;border-top:1px solid #23262d;border-bottom:1px solid #23262d;padding:44px 20px;text-align:center;font-family:Inter,system-ui,sans-serif;color:#F2F4F8';
  s.innerHTML='<h2 style="font:700 28px \'Space Grotesk\',Inter,sans-serif;margin:0 0 8px;color:#F2F4F8">Not ready yet? Get HuntFlow updates</h2>'+
    '<p style="color:#9aa2ad;margin:0 auto 18px;max-width:560px">New features, videos and launch news. A few emails a month at most, and you can unsubscribe any time.</p>'+
    '<form id="h4t-updf" style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;max-width:520px;margin:0 auto">'+
    '<input id="h4t-upde" type="email" required autocomplete="email" placeholder="you@example.com" style="flex:1;min-width:220px;padding:12px 14px;border-radius:8px;border:1px solid #2a2f38;background:#0b0d10;color:#F2F4F8;font-size:16px">'+
    '<input name="website" id="h4t-updw" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px">'+
    '<button style="padding:12px 20px;border-radius:8px;border:0;background:#3D7BFF;color:#fff;font:700 15px Inter,sans-serif;cursor:pointer">Keep me posted</button></form>'+
    '<p id="h4t-updm" style="color:#9aa2ad;margin:12px 0 0;min-height:20px"></p>';
  anchor.parentNode.insertBefore(s,anchor);
  document.getElementById('h4t-updf').onsubmit=function(ev){ev.preventDefault();var e=document.getElementById('h4t-upde').value.trim(),m=document.getElementById('h4t-updm');
    m.textContent='Saving\u2026';fetch(L.API+'/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:e,website:document.getElementById('h4t-updw').value,source:'home'})})
    .then(function(r){return r.json()}).then(function(j){m.textContent=j.ok?'You\u2019re on the list. Thanks!':(j.error||'Couldn\u2019t save that. Try again.')}).catch(function(){m.textContent='Couldn\u2019t save that. Try again.'})};
}

/* ---------- /partners: partnership / affiliate requests ---------- */
function partners(){
  var host=document.getElementById('h4t-partners');if(host)return;
  var main=document.querySelector('main')||document.body;
  var inp='display:block;width:100%;margin:6px 0 14px;padding:12px 14px;border-radius:8px;border:1px solid #2a2f38;background:#0b0d10;color:#F2F4F8;font-size:16px;box-sizing:border-box';
  var d=document.createElement('div');d.id='h4t-partners';
  d.style.cssText='max-width:680px;margin:0 auto;padding:48px 20px;font-family:Inter,system-ui,sans-serif;color:#F2F4F8';
  d.innerHTML='<h1 style="font:700 40px \'Space Grotesk\',Inter,sans-serif;margin:0 0 10px">Partner with HuntFlow</h1>'+
    '<p style="color:#c9ced6">Run a trading room, a YouTube channel or a community of futures traders? Tell me about it. Approved partners get a code their audience can use, and we work out the details together.</p>'+
    '<form id="pf" style="margin-top:24px">'+
    '<label>Your name<input id="pn" required maxlength="60" style="'+inp+'"></label>'+
    '<label>Email<input id="pe" type="email" required autocomplete="email" style="'+inp+'"></label>'+
    '<label>Where your audience is (links: room, channel, Discord, X\u2026)<textarea id="pw" required rows="3" maxlength="600" style="'+inp+'"></textarea></label>'+
    '<label>About how many traders<input id="ps" maxlength="40" placeholder="200 in our room, 5k on YouTube" style="'+inp+'"></label>'+
    '<label>Anything else<textarea id="pm" rows="3" maxlength="1000" style="'+inp+'"></textarea></label>'+
    '<input id="ph" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px">'+
    '<button style="padding:12px 22px;border-radius:8px;border:0;background:#3D7BFF;color:#fff;font:700 16px Inter,sans-serif;cursor:pointer">Send request</button>'+
    '<p id="pr" style="color:#9aa2ad;min-height:22px"></p></form>';
  main.innerHTML='';main.appendChild(d);document.title='Partners | HuntFlow by Hunt4Trades';
  var g=function(i){return document.getElementById(i).value.trim()};
  document.getElementById('pf').onsubmit=function(ev){ev.preventDefault();var r=document.getElementById('pr');if(!L.API){r.textContent='Email hunter@hunt4trades.com for now.';return}
    r.textContent='Sending\u2026';fetch(L.API+'/partner',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:g('pn'),email:g('pe'),where:g('pw'),size:g('ps'),note:g('pm'),website:g('ph')})})
    .then(function(x){return x.json()}).then(function(j){r.textContent=j.ok?'Thanks! I\u2019ll get back to you by email.':(j.error||'Couldn\u2019t send. Try again.')}).catch(function(){r.textContent='Couldn\u2019t send. Try again.'})};
}

function pricingPage(){
  if(document.getElementById('h4tpage'))return;
  page('<div id="pp"><p style="text-align:center;color:#9aa2ad;padding:60px 0">Loading\u2026</p></div>','HuntFlow pricing | Hunt4Trades');
  var go=function(sp){var pp=document.getElementById('pp');if(!pp)return;pp.innerHTML='';pp.appendChild(pricingSection(sp||{taken:0,left:33,show:false,full:false}))};
  fetch(L.API+'/spots').then(function(r){return r.json()}).then(go,function(){go(null)});
}
function start(){
  var p=location.pathname.replace(/\/+$/,'')||'/';
  if(p.toLowerCase()==='/home'){location.replace('/'+location.search+location.hash);return;}   // (12/21) one homepage address
  if(p==='/')homeAlways();
  if(p==='/'&&HOME_PRICING&&!noPay())home();
  else if(p==='/terms')terms();
  else if(p==='/paxgroup')pax();
  else if(p==='/pricing')pricingPage();
  else if(p==='/members')members();
  else if(p==='/partners')partners();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
// the home content is shown by another footer script; retry briefly in case it runs later
var n=0,iv=setInterval(function(){n++;start();if(n>20)clearInterval(iv)},250);
})();
