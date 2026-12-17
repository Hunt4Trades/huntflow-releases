(function(){
function start(){
if(document.getElementById('hc'))return;
document.body.classList.add('h4t-help');
var d=document.createElement('div');d.id='hc';d.innerHTML="<header class=\"top\"><div class=\"bar\">\n<a class=\"brand\" href=\"#home\" aria-label=\"HuntFlow Help home\">\n<svg width=\"30\" height=\"30\" viewBox=\"0 0 240 240\" aria-hidden=\"true\"><circle cx=\"120\" cy=\"120\" r=\"96\" fill=\"#2A2A2A\"/><g fill=\"#E04556\"><rect x=\"123\" y=\"92\" width=\"60\" height=\"12\" rx=\"2\"/><rect x=\"123\" y=\"77\" width=\"66\" height=\"12\" rx=\"2\" opacity=\".9\"/><rect x=\"123\" y=\"62\" width=\"52\" height=\"12\" rx=\"2\" opacity=\".75\"/><rect x=\"123\" y=\"47\" width=\"44\" height=\"12\" rx=\"2\" opacity=\".55\"/></g><g fill=\"#3D7BFF\"><rect x=\"43\" y=\"130\" width=\"74\" height=\"12\" rx=\"2\"/><rect x=\"65\" y=\"145\" width=\"52\" height=\"12\" rx=\"2\" opacity=\".9\"/><rect x=\"55\" y=\"160\" width=\"62\" height=\"12\" rx=\"2\" opacity=\".75\"/><rect x=\"71\" y=\"175\" width=\"46\" height=\"12\" rx=\"2\" opacity=\".55\"/></g><g fill=\"#F2F4F8\"><rect x=\"28\" y=\"117\" width=\"184\" height=\"6\"/><rect x=\"117\" y=\"28\" width=\"6\" height=\"184\"/></g><circle cx=\"120\" cy=\"120\" r=\"96\" fill=\"none\" stroke=\"#F2F4F8\" stroke-width=\"8\"/><circle cx=\"120\" cy=\"120\" r=\"25\" fill=\"#0E0E0E\" stroke=\"#F2F4F8\" stroke-width=\"4\"/><text x=\"120\" y=\"131\" font-size=\"29\" font-family=\"Space Grotesk,sans-serif\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#3D7BFF\">4</text></svg>\n<span>Hunt<b>Flow</b></span><small>Help Center</small></a>\n<div class=\"topsearch\" id=\"ts\"></div>\n<a class=\"site\" href=\"https://hunt4trades.com\">hunt4trades.com \u2197</a>\n</div></header>\n\n\n<main id=\"main\" tabindex=\"-1\"></main>\n\n\n\n\n\n\n<footer><div>HuntFlow is software for viewing market data and placing orders in NinjaTrader 8. It isn't trading advice; futures trading involves substantial risk of loss. \u00a9 Hunt4Trades</div></footer>";
document.body.appendChild(d);

{
const K=s=>s.split('+').map(k=>`<kbd>${k}</kbd>`).join('+');
const P=s=>`<span class="path">${s}</span>`;
const SHOT=s=>`<div class="shot">Screenshot coming: ${s}</div>`;
const VID=s=>`<div class="shot vid">Video coming: ${s}</div>`;
const T=(h,rows)=>`<table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const I={
play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/>',
ladder:'<path d="M5 4h14M5 8h14M5 12h14M5 16h14M5 20h14"/><path d="M12 4v16"/>',
chart:'<path d="M4 20V4M4 20h16"/><path d="M8 15v-4M12 13V7M16 16v-6"/>',
grid:'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
palette:'<path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.6-1 1.1-1.9-.6-1 .1-2.1 1.2-2.1H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
life:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"/>'};
const ico=(k,c)=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${c||'#0E0E0E'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;

// Sections \u2192 topics \u2192 articles
const S=[
{id:'start',t:'Getting started',ic:'play',d:'Install HuntFlow, enter your access code and open your first windows.',subs:[
{t:'Welcome',a:[
{id:'what-is-huntflow',t:'What HuntFlow is',s:'One NinjaTrader 8 add-on with a DOM, charts, a quote board and a positions window.',b:`
<p>HuntFlow is a single add-on that runs inside the NinjaTrader 8 desktop platform. No second platform and no second data feed: it uses the market data from your NinjaTrader connection.</p>
${T(['Window','What it is'],[['HuntDOM','The ladder. Order entry, bids and offers, recent volume, pulls and stacks, profiles, levels and the tape speed dial.'],['HuntCharts','Heatmap, footprint and candle charts in tabs, with studies, chart trading and drawing tools.'],['HuntBoard','The quote board: day, week, month, quarter and year for every market you follow, with tape speed.'],['Hunt4Trades window','Every account\'s positions and today\'s P&L, with buttons to open everything else.']])}
<p>Open them from the Hunt4Trades window buttons, or from ${P('New \u25b8 HuntFlow')} in the Control Center.</p>`},
{id:'requirements',t:'Requirements',s:'What you need before installing.',b:`
<ul><li><strong>NinjaTrader 8</strong> desktop (8.1.x) on Windows. A Mac works through Windows on Parallels.</li>
<li><strong>Level 2 market depth</strong> for the DOM's depth columns, pulls and stacks, and the heatmap.</li>
<li><strong>Tick data</strong> for the footprint, candles and studies (any normal futures data connection has it).</li>
<li>Live, Sim and prop accounts all work.</li>
<li>A dedicated graphics card is recommended for busy heatmaps, but not required.</li></ul>`},
{id:'first-steps',t:'Your first 10 minutes',s:'A short path from a fresh install to a working layout.',b:`
<ol><li><strong>Open the Hunt4Trades window</strong> (it opens by itself the first time). Its buttons open a DOM, a Chart and the Board.</li>
<li><strong>Open a HuntDOM</strong>, pick your instrument and your account. See <a href="#dom-quick-start">HuntDOM quick start</a>.</li>
<li><strong>Set your risk limits</strong> before your first trade: \u2699 \u25b8 Risk. See <a href="#dom-risk">Risk guard</a>.</li>
<li><strong>Open a chart</strong> and pick Heatmap, Footprint or Candles. See <a href="#charts-quick-start">HuntCharts quick start</a>.</li>
<li><strong>Pick a color scheme</strong> if you want a different look. See <a href="#color-schemes">Color schemes</a>.</li>
<li><strong>Save your workspace</strong> in NinjaTrader so everything reopens where you left it.</li></ol>
<div class="note">Open NinjaTrader 30 to 60 minutes before the session you trade. NinjaTrader keeps no order-book history, so the heatmap and pulls and stacks start when you open them.</div>`}]},
{t:'Install and update',a:[
{id:'onedrive',t:'Before you install: check OneDrive',s:'The number one cause of failed imports on Windows 11.',b:`
<p>NinjaTrader keeps everything in <strong>Documents\\NinjaTrader 8</strong>. On many Windows 11 PCs OneDrive takes over Documents, which breaks imports and settings.</p>
<ol><li>In File Explorer, right-click <strong>Documents \u25b8 Properties \u25b8 Location</strong>.</li>
<li>If the path contains <strong>OneDrive</strong> (for example C:\\Users\\you\\OneDrive\\Documents), close NinjaTrader.</li>
<li>Right-click the OneDrive cloud icon by the clock \u25b8 <strong>Settings \u25b8 Sync and back up \u25b8 Manage back up</strong>, turn off Documents and click <strong>Stop backup</strong>.</li>
<li>Copy the whole <strong>NinjaTrader 8</strong> folder from the OneDrive Documents folder into your local Documents folder.</li>
<li>If NinjaTrader still opens from OneDrive, reinstall NinjaTrader. Your files stay in the folder you copied.</li></ol>`},
{id:'install',t:'Install HuntFlow',s:'Import the .zip into NinjaTrader and restart.',b:`
${VID('installing HuntFlow from scratch (the full setup video is on YouTube)')}
<ol><li>Download <strong>HuntFlow.zip</strong>. <strong>Don't unzip it</strong>; NinjaTrader imports the .zip itself.</li>
<li>In the Control Center: ${P('Tools \u25b8 Import \u25b8 NinjaScript Add-On\u2026')} and pick the .zip.</li>
<li>NinjaTrader asks whether to authorize the add-on (HuntFlowAddOn). Click <strong>Yes</strong>. This is normal for any add-on.</li>
<li>When the import finishes, <strong>restart NinjaTrader</strong>.</li>
<li>Enter your access code (next article), then open ${P('New \u25b8 HuntFlow \u25b8 DOM')}.</li></ol>
<p>Full walkthrough: <a href="https://youtu.be/O3nIT2VKHdU">setup video on YouTube</a>.</p>`},
{id:'access-code',t:'Access code and terms',s:'Activating HuntFlow the first time it starts.',b:`
<ol><li>The first time HuntFlow starts, a window asks for your personal access code (it looks like HS-XXXX-XXXX).</li>
<li>Type it and click <strong>Activate</strong>.</li>
<li>Read and agree to the Terms of Use and Risk Disclosure. The tools open once both are done.</li></ol>
<p>The code is remembered on your PC and keeps working for 7 days without internet. Lost it or changed PCs? Use ${P('New \u25b8 HuntFlow \u25b8 Enter access code')} or ask for a new one through Support. When the terms change, HuntFlow asks you to agree to the new version.</p>
<p>HuntFlow is invite-only. Don't have a code yet? <a href="#request-access">Request access</a>.</p>`},
{id:'updating',t:'Updating to a new version',s:'One click with Update now, or by hand.',b:`
<p>You don't need to watch for updates: when a new version is out, a pop-up tells you when NinjaTrader starts and every HuntDOM title shows <strong>UPDATE AVAILABLE</strong>. ${P('New \u25b8 HuntFlow \u25b8 Check for updates')} checks right away and shows your version.</p>
<p><strong>Update now</strong> in the pop-up does it for you: close NinjaTrader when it asks, then open it again. To update by hand:</p>
<ol><li>Download the new .zip.</li>
<li>${P('Tools \u25b8 Remove NinjaScript Assembly\u2026')}, remove <strong>HuntFlow</strong> and restart NinjaTrader.</li>
<li>${P('Tools \u25b8 Import \u25b8 NinjaScript Add-On\u2026')}, pick the new .zip, click Yes, and restart again.</li></ol>
<div class="note">Always remove the old version first. Two copies at once give duplicate-name errors. Your settings are separate files and are kept. Test on Sim after each update before you trade live.</div>`}]}
]},
{id:'dom',t:'HuntDOM',ic:'ladder',d:'The ladder: reading it, order entry, brackets, hotkeys and risk.',subs:[
{t:'Basics',a:[
{id:'dom-quick-start',t:'HuntDOM quick start',s:'Open it, pick a market and account, place and manage a trade.',b:`
${VID('HuntDOM quick start')}
<ol><li><strong>Open it:</strong> ${P('New \u25b8 HuntFlow \u25b8 DOM')} or the DOM button on the Hunt4Trades window.</li>
<li><strong>Pick the instrument</strong> in the bottom row. The title shows <strong>[L2]</strong> when full depth is coming in.</li>
<li><strong>Pick the account.</strong> Nothing trades until one is picked. Start on Sim.</li>
<li><strong>Pick a bracket</strong> (stop and targets for new entries), or None.</li>
<li><strong>Enter:</strong> click the @Bid column to buy at market or the @Offer column to sell at market, or click a price in the Bids / Offers columns for a resting order.</li>
<li><strong>Manage:</strong> drag the stop, use STOP and BE, scale out with <kbd>S</kbd> / <kbd>D</kbd>.</li>
<li><strong>Get out:</strong> <kbd>X</kbd> or Close flattens and cancels every order on that market.</li></ol>
${SHOT('HuntDOM with each part numbered')}`},
{id:'dom-window',t:'The window and its controls',s:'Title bar, link color, pin, and the buttons under the ladder.',b:`
${T(['Part','What it does'],[['Title bar','Clock (CT or ET), data status ([L2] full depth, [TOB] top of book only, [T] trades only) and the position badge: blue long, red short, with size, average and ticks. Click the badge for the position panel.'],['Link square','Small square left of the window buttons. Pick a color and every HuntDOM and HuntCharts tab with that color changes instrument together. Hollow grey = not linked.'],['Pin','Keeps the window on top of other windows. Grey = off, blue = on.'],['Trading row','BUY under @Bid and SELL under @Offer (market orders), STOP under Bids, BE under Offers, quantity presets and the Quantity box.'],['Middle row','Close (flatten and cancel), MICRO / MINI, LOCK and \u2699 settings.'],['Bottom row','Instrument, Account, Bracket and TIF (time in force).'],['LOCK','Hides every trading control and blocks every order from this window, and from HuntCharts on the same account and contract, until you unlock.']])}`},
{id:'dom-settings',t:'Settings, templates and contract roll',s:'Where settings live and how to copy them between markets.',b:`
<ul><li><strong>\u2699 Settings</strong> opens on the everyday settings. Tick <strong>Show advanced settings</strong> for fine-tuning, or use the search box.</li>
<li>Changes apply at once and save automatically, per instrument family (ES, NQ, CL, GC, ZB\u2026). Micros share their own family.</li>
<li><strong>Colors\u2026</strong> opens the colors for that window. See <a href="#color-schemes">Color schemes</a>.</li>
<li><strong>Templates:</strong> save or load Colors, Layout or Everything. Use Colors to copy your look to another market without touching its layout.</li>
<li><strong>Contract tab:</strong> contract, days left and a switch to any month. HuntFlow never rolls by itself: in roll week, once the next month trades more volume, the title says so (for example ES MAR27 TRADES MORE).</li></ul>`}]},
{t:'Reading the ladder',a:[
{id:'dom-ladder',t:'The ladder columns',s:'What each column shows.',b:`
${SHOT('ladder columns labeled')}
<p>Show, hide, reorder and resize every column in \u2699 \u25b8 Layout, or drag a header edge. Clicking a column header resets that column's data.</p>
${T(['Column','What it shows'],[['Price','The ladder. Ticks per row, price labels every N ticks, Ctrl + wheel changes row height. With more than one tick per row, hovering shows a magnifier with the exact tick.'],['@Bid / @Offer','Contracts traded at the bid and at the offer at each price, live. The number changing right now is white, an outline marks the latest trade, and old numbers grey out.'],['Bids / Offers','Resting size in the book. Levels beyond the ones shown continue as faint depth memory.'],['Pull / stack','Change in resting size at each level while it\'s showing: colored = stacked, grey = pulled.'],['Profile 1 / 2 / 3','Volume profiles split by buyers and sellers, with POC and value area. Anchor to the day, RTH, rolling minutes or TPO periods.'],['Leg \u0394 / Leg Vol','Delta and volume of the current swing; restarts when price reverses by your leg ticks.'],['T&S I / II','Two time and sales tapes. See <a href="#dom-tas">Time & Sales</a>.']])}`},
{id:'dom-pulls-stacks',t:'Pulls and stacks',s:'See resting size being pulled or added before price gets there.',b:`
${VID('pulls and stacks explained')}
<ul><li><strong>Stacked</strong> (size added) shows in your bid color on the bids and your offer color on the offers.</li>
<li><strong>Pulled</strong> (size removed) shows in grey, as -N.</li>
<li>Each side's net total shows on the first row past the last level shown. The column title shortens to P/S when it's narrow.</li>
<li>Press <kbd>R</kbd> over the column, or click its header, to reset it.</li></ul>
<div class="note">Pulls and stacks need full depth. If they stay empty, check the title shows [L2].</div>`},
{id:'dom-tape-dial',t:'Tape speed dial',s:'How fast the tape is moving right now, against what\'s usual for this time of day.',b:`
<p>Turn it on in ${P('\u2699 \u25b8 General \u25b8 Tape speed dial')} and pick a corner of the ladder.</p>
<ul><li><strong>The number in the middle</strong> is the pace of the last 30 seconds against the usual pace for this minute of the day, from the last 20 sessions. 1.0\u00d7 is a normal tape, 2\u00d7 twice as busy.</li>
<li><strong>The circle is split in half:</strong> one side fills with the buyers' pace, the other with the sellers', in your color scheme's colors.</li>
<li>The number is grey when the tape is slower than usual, and otherwise takes the color of the bigger side.</li></ul>
<div class="note">The dial shows how busy the market is, not which way it will go. A fast tape tends to mean bigger moves in either direction.</div>`},
{id:'dom-tas',t:'Time & Sales',s:'Two tapes with size filters, sweeps, coloring and more.',b:`
<p>Add the T&S I and T&S II columns in \u2699 \u25b8 Layout. Each has its own settings:</p>
${T(['Option','What it does'],[['Minimum / maximum size','Show only prints in a size range.'],['Show','All prints, buys only or sells only.'],['Large prints','Highlight prints at or above a size you pick.'],['Color by','Side (buys and sells) or tick (up-tick, down-tick, same).'],['Sweeps','Highlight prints that took out several prices at once.'],['Reconstructed trades','Shows one aggressive order as one print, when your data feed stamps trades to the millisecond.'],['Hide leading digits','Shorter prices, like the Price column.'],['Day high / low','Prints at the day\'s high or low show with their colors swapped.']])}`},
{id:'dom-levels',t:'Levels on the ladder',s:'Key highs and lows, the opening range and session prints, as tags.',b:`
<p>Levels show as tags on the ladder. Turn each group on or off in \u2699 \u25b8 Levels.</p>
<ul><li><strong>Key highs and lows:</strong> high and low of day (live), previous day, week, month, quarter and year, with their previous ones.</li>
<li><strong>Opening range and rotations:</strong> the 30-second opening range from the Pax process, drawn from each market's open.</li>
<li><strong>Session prints:</strong> the open, the 18:00 reopen, settlement, closing range, pay lines and gap 50%.</li></ul>
<p>One tag per row shows the highest timeframe. <strong>Hover any tag</strong> to see every level on that row with its exact price. Levels off the ladder show as one tag at the top and one at the bottom.</p>`}]},
{t:'Order entry',a:[
{id:'dom-orders',t:'Placing and managing orders',s:'Click to trade, move, resize and cancel orders.',b:`
${VID('placing a trade in HuntDOM')}
${T(['Where you click','What happens'],[['@Bid column','Buy at market'],['@Offer column','Sell at market'],['Bids column, below the market','Resting buy (Limit)'],['Bids column, at the offer','Buy at market'],['Bids column, above the market','Buy stop'],['Offers column','The same, mirrored for sells']])}
<p>A click against an open position exits it first. The order shows the moment you click and turns solid once the broker confirms it.</p>
<ul><li><strong>Move:</strong> drag the order, or its SL / TP tag.</li>
<li><strong>Size:</strong> hover the order and use \u25b2 \u25bc, or the mouse wheel.</li>
<li><strong>Cancel:</strong> the \u00d7 beside it, or right-click the order.</li>
<li><strong>Move your stop to a price:</strong> Shift+click the price, or hover it and press <kbd>F</kbd>.</li></ul>
<div class="note">Use <strong>Limit</strong> for resting entries, especially on prop accounts. Many prop connections don't accept MIT orders. Set order types in \u2699 \u25b8 Trading/Brackets.</div>`},
{id:'dom-brackets',t:'Brackets, stops and breakeven',s:'Automatic stops and targets that stay matched to your position.',b:`
<ul><li><strong>Brackets:</strong> pick a preset in the bottom row and every entry gets one stop sized to the whole position plus up to five targets. Edit presets in \u2699 \u25b8 Trading/Brackets.</li>
<li><strong>Stops stay matched:</strong> scale out and the stop shrinks, add and it grows, go flat and it's cancelled.</li>
<li><strong>Safety stop for adds:</strong> when every lot already has a stop and you add, the new contracts get a stop at your Quick stop distance behind the newest entry.</li>
<li><strong>STOP button:</strong> places a stop at your Quick stop distance from the average (8 ticks by default). Right-click STOP to change the distance.</li>
<li><strong>BE button:</strong> moves the stop to breakeven.</li>
<li><strong>Stop risk:</strong> hover or drag a stop to see its dollar risk.</li></ul>`},
{id:'dom-micro',t:'Watch the mini, trade the micro',s:'See ES or NQ and send orders to MES or MNQ.',b:`
<p>Click <strong>MICRO</strong> on the middle row. The ladder keeps showing the mini (ES, NQ) and your orders go to the micro (MES, MNQ) at the same price. The button lights up blue and the title shows, for example, ES \u2192 MES MAR27. Risk limits use the micro's settings.</p>`},
{id:'dom-hotkeys',t:'Hotkeys and mouse buttons',s:'The default keys. Change any of them in \u2699 \u25b8 Hotkeys.',b:`
${T(['Key','Action'],[[K('C'),'Recenter the ladder (middle-click too)'],[K('R'),'Reset the column under the mouse'],[K('S')+' / '+K('D'),'Close 25% / 50% of the position at market'],[K('Z'),'Close 1 contract at market'],[K('A'),'Breakeven'],[K('F'),'Move the stop to the hovered price'],[K('X'),'Flatten: close the position and cancel every order on this market'],[K('Shift+A'),'Safety stop at your Quick stop distance'],['1 \u2013 4','Quantity presets 1 to 4'],['Mouse 4 / Shift+Mouse 4','Close 50% / 25% at market'],['Mouse 5','Breakeven'],[K('Ctrl+Shift+P'),'Performance overlay']])}
<p>Buy and sell at market have no hotkey by default; add them in \u2699 \u25b8 Hotkeys. Side mouse buttons act on the DOM under the pointer.</p>`}]},
{t:'Position and risk',a:[
{id:'dom-position',t:'Your position: tags, lots and the panel',s:'How your position shows on the ladder and in the Hunt4Trades window.',b:`
<ul><li><strong>Position display</strong> (\u2699 \u25b8 Orders & Position): <strong>FIFO</strong> (the default) or LIFO shows each entry as its own lot with an AVG label; Average shows one tag at the average price.</li>
<li>A long's tag sits on the Bids column, a short's on the Offers column. Off the ladder, it pins to the top or bottom edge with price and P&L.</li>
<li><strong>Position panel</strong> (click the title badge) and the <strong>Hunt4Trades window</strong> list one row per lot: price, ticks, its own stop with \u2212 / + and dollar risk, STOP, BE and \u2715, plus BE avg and Flatten.</li></ul>
<div class="note warn">FIFO and LIFO are display only. P&L per lot won't match the P&L your broker or NinjaTrader shows, which uses one average price for the whole position. Your broker always nets the position, and the stop always covers the whole position.</div>`},
{id:'dom-risk',t:'Risk guard and LOCK',s:'Limit your size, cap your exits and lock trading.',b:`
<div class="note warn">Set your max position in \u2699 \u25b8 Risk before your first trade.</div>
<ul><li><strong>Max position per instrument:</strong> position + resting orders on the same side + the new order must stay at or under it. Market exits are never blocked. With MICRO on, the micro's limit applies.</li>
<li><strong>Exit cap:</strong> resting stops can't total more than the position, and neither can resting targets.</li>
<li><strong>Backstop:</strong> any order on that account that breaks the rule, from anywhere in NinjaTrader, is cancelled the moment it appears.</li>
<li><strong>Lock after first trade:</strong> your first fill of the day locks the limits until 5:00 PM CT (or Friday with Lock lasts = Week). Restarting doesn't unlock them.</li>
<li><strong>LOCK button:</strong> blocks every order from that DOM and its chart until you unlock.</li></ul>`}]}
]},
{id:'charts',t:'HuntCharts',ic:'chart',d:'Heatmap, footprint and candles in tabs, with studies, chart trading and drawing.',subs:[
{t:'Basics',a:[
{id:'charts-quick-start',t:'HuntCharts quick start',s:'Open a chart, pick a view and timeframe, find your way around.',b:`
${VID('HuntCharts quick start')}
<ol><li>Open ${P('New \u25b8 HuntFlow \u25b8 CHARTS')} or the Chart button on the Hunt4Trades window.</li>
<li>Pick the <strong>instrument</strong> and the <strong>View</strong>: Heatmap, Footprint, Candles, Volume candles, Hollow candles or OHLC bars.</li>
<li>Pick a <strong>timeframe</strong> (Time, Tick, Volume or Range, any size) and how many <strong>Days</strong> to load.</li>
<li>Add tabs with <strong>+</strong> or ${K('Ctrl+T')}. Each tab keeps its own settings.</li>
<li>Turn on studies with ${K('Ctrl+I')}.</li></ol>
${SHOT('HuntCharts with the toolbar labeled')}`},
{id:'charts-toolbar',t:'Toolbar, tabs and navigating',s:'Every toolbar control, plus pan, zoom and reset.',b:`
${T(['Control','What it does'],[['Instrument','The contract this tab shows; link color square in the title bar, same as the DOM.'],['View','Heatmap, Footprint, Candles, Volume candles, Hollow candles or OHLC bars.'],['Timeframe \u25be','Time, Tick, Volume or Range in any size. \u2605 saves a favorite.'],['Days','Sessions to load. Older days load in the background and are saved on your PC.'],['Session','ETH (from 18:00 ET), RTH or a custom window.'],['FRVP / AVP / AVWAP','Fixed range volume profile, anchored volume profile and anchored VWAP.'],['Account, Qty, \u2699','The account shown and traded, order size, settings for this tab.']])}
<h2>Navigating</h2>
<ul><li>Drag to pan; the mouse wheel zooms time around the cursor.</li>
<li>Drag the price axis to stretch price (turns auto-scale off); drag the time axis to stretch time.</li>
<li><strong>A</strong> (bottom right) = auto-scale. <strong>\u21ba Reset</strong> or a double-click goes back to live.</li>
<li>Middle-click, Center or ${K('Ctrl+Space')} centers on price.</li>
<li>Tabs: ${K('Ctrl+W')} or middle-click closes, ${K('Ctrl+Tab')} next, right-click to duplicate or move.</li></ul>`},
{id:'charts-settings',t:'Chart settings and templates',s:'Per-tab settings, templates and the performance overlay.',b:`
<ul><li>Settings are per tab and apply at once. Tick <strong>Show advanced settings</strong> for fine-tuning.</li>
<li><strong>Templates:</strong> Save as, Load, Delete, and Save as default so new tabs start from your setup.</li>
<li>${K('Ctrl+Shift+P')} shows the performance overlay.</li></ul>`}]},
{t:'Chart types',a:[
{id:'charts-heatmap',t:'Heatmap',s:'Every resting order over time, with trade bubbles.',b:`
${VID('reading the heatmap')}
<ul><li>Bids and offers in your color scheme's colors. Thin size runs from black through grey to near white; the heaviest is bright, with a white stripe on large orders.</li>
<li>The <strong>smart color scale</strong> sets the shades from the book on screen, so quiet and busy markets both show color.</li>
<li><strong>Trade bubbles</strong> are sized by volume and colored by who won.</li>
<li>A <strong>book column</strong> on the right shows the current book with remembered levels.</li></ul>
<div class="note">NinjaTrader keeps no order-book history. The heatmap starts recording when a chart on that market opens and keeps the last hour, so open the platform 30 to 60 minutes before the session you trade.</div>`},
{id:'charts-footprint',t:'Footprint',s:'Three layouts, imbalances, POC and value area per bar.',b:`
${T(['Layout','What it shows'],[['DeltaVolume (default)','A volume box per price (value area lighter, POC outlined) and the delta per price over a volume bar colored by who won the row.'],['Split','Candle in the middle, sells into the bids on the left, buys from the offers on the right, the bar\'s delta under it.'],['BidAsk','Sells \u00d7 buys per price shaded by delta, imbalances lit brightest, volume bars and a delta / volume / delta % row under each bar.']])}
<ul><li>Options: highlight imbalances, stacked imbalances, POC and value area per candle, unfinished auctions.</li>
<li>Price levels are grouped into rows so numbers stay readable (\u2699 \u25b8 Footprint \u25b8 Group price levels). Zoomed out, each bar becomes a small profile.</li></ul>`},
{id:'charts-candles',t:'Candles',s:'Candles, hollow, OHLC and volume candles, with optional delta colors.',b:`
<p>Candles use your color scheme, with optional volume bars. Delta coloring is in \u2699 \u25b8 Delta Colors: each candle is compared with candles at the same time of day on earlier days, so overnight, RTH and every timeframe color the same way. Load 3 days for the best result.</p>`}]},
{t:'Studies and drawing',a:[
{id:'charts-studies',t:'Studies and panes',s:'Levels, VWAP, EMAs, profiles, large trades and more.',b:`
${T(['Study','What it shows'],[['Levels','The same levels as the DOM, tagged at the right end of each line.'],['VWAP','With bands, on its own reset (daily by default), full day or RTH.'],['EMAs','Up to four, each on its own timeframe, with no look-ahead.'],['Volume profile','Session, several sessions or the visible range; ETH and RTH profiles.'],['Large trades','Big aggressive trades as circles. Off by default.'],['Leg to Leg','Each swing\'s profile, delta and volume.'],['Positions','Your position, P&L, working orders and executions as arrows joined entry to exit.']])}
<p><strong>Panes</strong> (Indicators \u25b8 Pane 1 / Pane 2): Tape, Delta, Cumulative delta, Volume and COT. COT needs ${P('Tools \u25b8 Options \u25b8 Market data \u25b8 Download COT data at startup')} and one restart.</p>`},
{id:'charts-drawing',t:'Drawing tools',s:'Shortcuts and per-drawing settings.',b:`
${T(['Shortcut','Tool'],[[K('Alt+T'),'Trend line'],[K('Alt+H'),'Horizontal line'],[K('Alt+J'),'Horizontal ray'],[K('Alt+V'),'Vertical line'],[K('Alt+R'),'Rectangle'],[K('Alt+F'),'Fibonacci'],[K('Alt+Y'),'Ray'],[K('Alt+X'),'Text'],[K('Shift')+' + drag','Measure'],[K('Esc'),'Back to the cursor']])}
<p>Double-click a drawing for its settings. <strong>Template \u25be \u25b8 Save as default</strong> makes that look the start for every new drawing of that type.</p>`}]},
{t:'Order entry',a:[
{id:'charts-trading',t:'Trading from the chart',s:'Right-click orders, drag to move, linked to your DOM.',b:`
<ul><li>Right-click the chart: below the market Buy Limit / Buy MIT / Sell Stop, above it Sell Limit / Sell MIT / Buy Stop, plus Buy / Sell Market, Cancel all orders and Close position.</li>
<li>Drag an order line to move it (Esc cancels). Hover an order tag for \u25b2 \u25bc \u00d7; hovering a stop shows its dollar risk.</li>
<li>With a HuntDOM on the same account and contract, chart entries go through it and get its bracket, size and risk check. HuntDOM's LOCK blocks chart orders too.</li></ul>`}]}
]},
{id:'scan',t:'HuntBoard',ic:'grid',d:'The quote board: every market\'s day, week, month, quarter and year, with tape speed.',subs:[
{t:'The board',a:[
{id:'huntscan',t:'HuntBoard quote board',s:'Every market at a glance.',b:`
<p>Open it with the <strong>Board</strong> button on the Hunt4Trades window, or ${P('New \u25b8 HuntFlow \u25b8 BOARD')}.</p>
<ul><li><strong>Add a market:</strong> right-click \u25b8 Add instrument\u2026 Type the month too (ES 03-27) to pick a contract.</li>
<li>Blocks for the day (from 18:00 ET), week, month, quarter and year, each with open, high, low, last and change.</li>
<li>The bar beside each block runs from the period's low to its high, with an arrow at the open.</li>
<li><strong>Stats:</strong> RVOL, ATR and the daily EMAs. Hover for today's volume and open interest of this contract and the next one, to see a roll coming.</li>
<li>Click a market's header to open it in a new HuntDOM or chart, or send it to a link color.</li></ul>`},
{id:'huntscan-speed',t:'Speed block and Tape column',s:'Tape speed for every market on the board.',b:`
<ul><li><strong>Speed block:</strong> the same split dial as the DOM's tape speed dial, for each market. See <a href="#dom-tape-dial">Tape speed dial</a>.</li>
<li><strong>Tape column:</strong> the pace of the last 30 seconds against the usual pace for this time of day, as a number and a bar.</li>
<li>Turn either on or off from the board's right-click menu.</li></ul>`}]}
]},
{id:'window',t:'Hunt4Trades window and colors',ic:'palette',d:'Positions and P&L across accounts, and color schemes for every window.',subs:[
{t:'Hunt4Trades window',a:[
{id:'hunt4trades-window',t:'The Hunt4Trades window',s:'Positions and P&L for every account, and buttons to open everything.',b:`
<ul><li>One row of buttons: DOM, Chart, Board, \u2699 Settings, Support and Updates.</li>
<li>Every account's positions with each lot's stop controls; Real and Unreal P&L, with <strong>Flatten all</strong> on the bottom line.</li>
<li>When flat, it lists today's realized, unrealized and total P&L for every account that traded.</li>
<li>It opens by itself when your workspace doesn't have one.</li></ul>`}]},
{t:'Colors',a:[
{id:'color-schemes',t:'Color schemes',s:'Pick a preset look, change it, save it and share it.',b:`
${VID('flipping through the color schemes')}
<p>${P('Hunt4Trades window \u25b8 \u2699 Settings \u25b8 Color schemes')}</p>
<ul><li><strong>Presets:</strong> Blue Bid Red Offer (the default), Colored Buyers, Colored Sellers, Green and Red, Hunt4Trades, and the dark schemes (Blue and Red Dark, Hunt4Trades Dark, Green and Grey Dark, Cardinals).</li>
<li><strong>Apply to</strong> All, DOMs and the Hunt4Trades window, Charts, Heatmap or Board.</li>
<li>Change any of the six palette colors (Bids, Offers, Background, Panels, Text, Grid), then <strong>Save as</strong> to keep your own. <strong>Copy folder path</strong> finds the file so you can share it.</li>
<li>Advanced colors: the <strong>Colors\u2026</strong> button in any settings window, for all DOMs and charts or one market or tab.</li></ul>`}]}
]},
{id:'help',t:'Troubleshooting and support',ic:'life',d:'Fix import problems, flicker and missing data, and contact support.',subs:[
{t:'Get help',a:[
{id:'support',t:'Contact support',s:'The fastest way to get help is the Support button inside HuntFlow.',b:`
<ol><li>Click <strong>Support</strong> on the Hunt4Trades window (or ${P('New \u25b8 HuntFlow \u25b8 Support')}).</li>
<li>Describe what happened, with the exact error text if there is one.</li>
<li>Leave <strong>Include diagnostics</strong> ticked.</li></ol>
<p>Diagnostics send your versions, connection type, open HuntFlow windows and HuntFlow's recent log messages. No account names or numbers.</p>
<p>Email: <strong>hunter@hunt4trades.com</strong></p>`},
{id:'faq',t:'FAQ',s:'Short answers to common questions.',b:`
<h2>Does HuntFlow need its own data feed?</h2><p>No. It uses the data from your NinjaTrader connection.</p>
<h2>Does it work with prop firm accounts?</h2><p>Yes, live, Sim and prop accounts all work. Use Limit orders for resting entries, since many prop connections don't accept MIT.</p>
<h2>Does it work on a Mac?</h2><p>Yes, in Windows on Parallels. Give the virtual machine more CPU cores and memory.</p>
<h2>What does HuntFlow send?</h2><p>When NinjaTrader starts, it sends the name tied to your code, your display name, the HuntFlow build and a scrambled PC id, so access codes and versions can be managed. Support messages with Include diagnostics also send log files from your HuntFlow folder. No account numbers, balances, orders or passwords.</p>
<h2>Is HuntFlow trading advice?</h2><p>No. It's software for viewing market data and placing orders. You're responsible for every trade you place.</p>`},
{id:'request-access',t:'Request access',s:'HuntFlow is invite-only.',b:`<p>Request access from the <a href="https://hunt4trades.com/#trial">Hunt4Trades website</a>. Once approved, you get the download, your personal access code and the setup steps.</p>`}]},
{t:'Fix a problem',a:[
{id:'import-errors',t:'It won\'t import or compile',s:'Duplicate names, errors in other files and other import problems.',b:`
<ul><li><strong>Duplicate name errors:</strong> an older HuntFlow is still installed (remove it in ${P('Tools \u25b8 Remove NinjaScript Assembly\u2026')}), or an old HuntDom.cs, HuntFlow.cs, HuntBoard.cs or HuntBoard.cs file is still in Documents\\NinjaTrader 8\\bin\\Custom\\AddOns\\ (delete it). Then restart.</li>
<li><strong>Errors in other files:</strong> NinjaTrader compiles every script together, so one broken indicator stops everything. If the error names another file, fix or remove that file.</li>
<li><strong>Unzipped the file:</strong> import the original .zip, not its contents.</li>
<li><strong>Documents is on OneDrive:</strong> see <a href="#onedrive">Check OneDrive</a>.</li></ul>`},
{id:'flicker',t:'Flicker, freezes or slow windows',s:'Graphics card settings and the old drawing switch.',b:`
<p>HuntDOM and HuntCharts draw with your graphics card. Most PCs need nothing. If a window flickers, freezes or feels slow:</p>
<ol><li><strong>Make Windows use your graphics card:</strong> Settings \u25b8 System \u25b8 Display \u25b8 Graphics \u25b8 add C:\\Program Files\\NinjaTrader 8\\bin\\NinjaTrader.exe \u25b8 High performance.</li>
<li><strong>Desktops:</strong> plug your monitors into the graphics card, not the motherboard.</li>
<li><strong>Gaming laptops:</strong> use the card-only graphics mode in the maker's app.</li>
<li><strong>G-Sync / FreeSync:</strong> if the screen flashes white, turn it off.</li>
<li><strong>Still flickers:</strong> ${P('Hunt4Trades window \u25b8 \u2699 Settings \u25b8 Drawing \u25b8 Old drawing (WPF)')}, then restart NinjaTrader.</li></ol>`},
{id:'missing-data',t:'Empty depth, profiles or heatmap',s:'When columns stay blank or the heatmap is empty.',b:`
<ul><li><strong>Depth or pulls and stacks empty:</strong> the DOM title should show [L2]. [TOB] means top of book only and [T] trades only; check your data plan includes market depth.</li>
<li><strong>Heatmap empty at first:</strong> it records from when a chart on that market opens. NinjaTrader keeps no book history.</li>
<li><strong>Connected late:</strong> if NinjaTrader opened before your data connected, HuntFlow loads the day once data arrives.</li>
<li><strong>"NO TRADES FROM FEED" in the DOM title:</strong> NinjaTrader stopped sending trades while the book kept moving. Disconnect and reconnect your connection in the Control Center.</li>
<li><strong>Market Replay:</strong> everything works in replay; the heatmap needs replay data recorded with market depth.</li></ul>`}]}
]}
];

const ALL=[];
S.forEach(g=>g.subs.forEach(sb=>sb.a.forEach(a=>{a.g=g;a.sb=sb;ALL.push(a);a.txt=(a.t+' '+a.s+' '+a.b.replace(/<[^>]+>/g,' ')).toLowerCase()})));
const byId=Object.fromEntries(ALL.map(a=>[a.id,a])), byG=Object.fromEntries(S.map(g=>[g.id,g]));
const count=g=>g.subs.reduce((n,s)=>n+s.a.length,0);
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const main=document.getElementById('main'),root=document.getElementById('hc'),ts=document.getElementById('ts');
const SBOX=ph=>`<div class="sbox"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c3c9d2" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input type="search" placeholder="${ph}" aria-label="Search help" autocomplete="off"><div class="results" role="listbox"></div></div>`;

function home(){
root.classList.remove('inner');ts.innerHTML='';
main.innerHTML=`<section class="hero"><h1>HuntFlow Help Center</h1>${SBOX('Search for articles\u2026')}</section>
<div class="body"><div class="in">
<div class="quick"><a href="#what-is-huntflow">Welcome to HuntFlow</a><a href="#install">Install HuntFlow</a><a href="#first-steps">Your first 10 minutes</a></div>
<div class="cards">${S.map(g=>`<a class="card" href="#${g.id}"><div class="ic">${ico(g.ic)}</div><h3>${g.t}</h3><p>${g.d}</p><span>${count(g)} articles</span></a>`).join('')}</div>
</div></div>`;
document.title='HuntFlow Help Center';
}
function section(g){
root.classList.add('inner');ts.innerHTML=SBOX('Search for articles\u2026');
main.innerHTML=`<div class="body"><div class="in"><div class="crumb"><a href="#home">Help Center</a> \u203a ${g.t}</div>
<div class="sechead"><div class="ic">${ico(g.ic)}</div><h1>${g.t}</h1></div><p class="secsum">${g.d} ${count(g)} articles.</p>
<div class="subs">${g.subs.map(sb=>`<div class="sub"><h2>${sb.t}</h2><p>${sb.a.length} article${sb.a.length>1?'s':''}</p>${sb.a.map(a=>`<a href="#${a.id}">${a.t}</a>`).join('')}</div>`).join('')}</div>
</div></div>`;
document.title=g.t+' \u00b7 HuntFlow Help';
}
function article(a){
root.classList.add('inner');ts.innerHTML=SBOX('Search for articles\u2026');
const g=a.g,list=g.subs.flatMap(s=>s.a),i=list.indexOf(a),pv=list[i-1],nx=list[i+1];
main.innerHTML=`<div class="body"><div class="in"><div class="crumb"><a href="#home">Help Center</a> \u203a <a href="#${g.id}">${g.t}</a> \u203a ${a.sb.t}</div>
<div class="wrap"><nav class="side" aria-label="${g.t} articles">${g.subs.map(sb=>`<h4>${sb.t}</h4>${sb.a.map(x=>`<a href="#${x.id}" class="${x===a?'on':''}">${x.t}</a>`).join('')}`).join('')}</nav>
<article><h1>${a.t}</h1><p class="sum">${a.s}</p>${a.b}
<p class="help">Still stuck? <a href="#support">Contact support</a> from inside HuntFlow.</p>
<div class="pn">${pv?`<a href="#${pv.id}"><small>Previous</small>${pv.t}</a>`:''}${nx?`<a class="n" href="#${nx.id}"><small>Next</small>${nx.t}</a>`:''}</div></article></div>
</div></div>`;
document.title=a.t+' \u00b7 HuntFlow Help';
}
function route(){const id=location.hash.slice(1);if(byId[id])article(byId[id]);else if(byG[id])section(byG[id]);else home();window.scrollTo(0,0)}
addEventListener('hashchange',route);route();

// search (works for whichever search box is on screen)
document.addEventListener('input',e=>{
const q=e.target.closest('.sbox input');if(!q)return;const res=q.parentElement.querySelector('.results');
const w=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
if(!w.length){res.style.display='none';return}
const hits=ALL.map(a=>({a,sc:w.every(x=>a.txt.includes(x))?w.reduce((n,x)=>n+(a.t.toLowerCase().includes(x)?5:0)+(a.s.toLowerCase().includes(x)?2:0)+1,0):0})).filter(h=>h.sc).sort((x,y)=>y.sc-x.sc).slice(0,8);
res.innerHTML=hits.length?hits.map(h=>`<a href="#${h.a.id}">${esc(h.a.t)}<small>${esc(h.a.g.t)} \u203a ${esc(h.a.sb.t)} \u00b7 ${esc(h.a.s)}</small></a>`).join(''):`<p>No matches for \u201c${esc(q.value)}\u201d. Try another word, or <a href="#support">contact support</a>.</p>`;
res.style.display='block'});
document.addEventListener('keydown',e=>{const q=e.target.closest&&e.target.closest('.sbox input');if(!q)return;const res=q.parentElement.querySelector('.results');
if(e.key==='Enter'){const f=res.querySelector('a');if(f)location.hash=f.getAttribute('href')}
if(e.key==='Escape'){q.value='';res.style.display='none'}});
document.addEventListener('click',e=>{if(!e.target.closest('.sbox'))document.querySelectorAll('#hc .results').forEach(r=>r.style.display='none')});
}

}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
