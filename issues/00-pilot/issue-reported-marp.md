---
marp: true
title: FREE RETURNS — Vector 00
description: A reported, finite magazine issue about the people and machinery behind an effortless return.
author: Vector
size: 16:9
paginate: false
html: true
style: |
  :root { --paper:#f4f2ec; --ink:#090909; --red:#ff3b30; --green:#b7ff2a; --blue:#dce8ff; }
  section {
    display:block; width:1280px; height:720px; padding:64px 72px; overflow:hidden;
    background:var(--paper); color:var(--ink); font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;
    font-size:29px; line-height:1.2; letter-spacing:0;
  }
  section::after { content:attr(data-marpit-pagination); position:absolute; right:28px; bottom:20px; font:500 11px/1 'SFMono-Regular',Consolas,monospace; opacity:.45; }
  h1,h2,h3,p,blockquote { margin:0; }
  h1 { max-width:1120px; font-size:92px; line-height:.92; font-weight:900; text-transform:uppercase; }
  h2 { max-width:1080px; font-size:61px; line-height:.98; font-weight:800; }
  h3 { font:500 14px/1 'SFMono-Regular',Consolas,monospace; text-transform:uppercase; }
  a { color:inherit; text-decoration-color:var(--red); text-decoration-thickness:2px; text-underline-offset:4px; }
  .issue-mark { position:absolute; z-index:2; top:27px; left:34px; font:500 12px/1 'SFMono-Regular',Consolas,monospace; }
  .bottom { position:absolute; left:72px; right:72px; bottom:58px; }
  .display { font-size:112px; line-height:.84; font-weight:900; text-transform:uppercase; }
  .serif { font-family:Georgia,serif; font-weight:400; }
  .red { color:var(--red); } .green { color:var(--green); } .blue { color:#234b87; }
  section.black { background:var(--ink) !important; color:var(--paper) !important; }
  section.red-bg { background:var(--red) !important; color:var(--ink) !important; }
  section.green-bg { background:var(--green) !important; color:var(--ink) !important; }
  section.blue-bg { background:var(--blue) !important; color:#153b73 !important; }
  section.photo { color:#fff !important; text-shadow:0 2px 18px rgba(0,0,0,.78); }
  section.photo h1,section.photo h2,section.photo p { color:#fff !important; }
  section.cover h1 { font-size:126px; }
  section.cover .dek { width:500px; font-size:25px; }
  .source { position:absolute; left:72px; right:72px; bottom:26px; font:400 10px/1.3 'SFMono-Regular',Consolas,monospace; color:#62625e; }
  section.photo .source,section.black .source { color:#ddd !important; text-shadow:0 1px 5px #000; }
  .prose { max-width:1040px; margin-top:112px; font-family:Georgia,serif; font-size:30px; line-height:1.36; }
  .prose p + p { margin-top:18px; }
  .prose strong { font-family:'Helvetica Neue',Helvetica,Arial,sans-serif; font-weight:800; }
  .prose.tight { font-size:27px; line-height:1.32; }
  .byline { margin-top:22px; font:500 13px/1 'SFMono-Regular',Consolas,monospace; text-transform:uppercase; }
  .quote { max-width:1040px; margin-top:125px; font-family:Georgia,serif; font-size:57px; line-height:1.08; }
  .quote-credit { margin-top:28px; font:500 14px/1.3 'SFMono-Regular',Consolas,monospace; text-transform:uppercase; }
  .recon { position:absolute; right:30px; bottom:24px; padding:7px 10px; background:rgba(0,0,0,.72); color:#fff; font:500 10px/1 'SFMono-Regular',Consolas,monospace; text-shadow:none; }
  .split { display:grid; grid-template-columns:1fr 1fr; gap:72px; height:100%; align-items:center; }
  .split > div { min-width:0; }
  .rule { border-top:7px solid currentColor; padding-top:16px; }
  .metrics { display:grid; grid-template-columns:repeat(4,1fr); gap:22px; margin-top:88px; }
  .metric { border-top:7px solid var(--ink); padding-top:14px; }
  .metric b { display:block; color:var(--red); font-size:54px; line-height:1; }
  .metric span { display:block; margin-top:16px; font-size:20px; font-weight:700; }
  .steps { display:grid; grid-template-columns:repeat(4,1fr); gap:28px; margin-top:82px; }
  .steps div { border-top:7px solid currentColor; padding-top:14px; font-size:27px; font-weight:800; }
  .steps small { display:block; margin-bottom:45px; font:500 12px/1 'SFMono-Regular',Consolas,monospace; }
  .actions { display:grid; grid-template-columns:repeat(4,1fr); gap:18px; margin-top:70px; }
  .actions span { min-height:90px; border-left:6px solid var(--red); padding-left:14px; font-size:25px; font-weight:800; }
  .routes { display:grid; grid-template-columns:repeat(5,1fr); gap:10px; margin-top:95px; }
  .routes div { min-height:185px; padding:18px 14px; background:#111; color:#fff; font-size:21px; font-weight:800; }
  .routes div:nth-child(2){background:#34495e}.routes div:nth-child(3){background:#486b63}.routes div:nth-child(4){background:#7b7435}.routes div:nth-child(5){background:var(--red);color:#111}
  .routes small { display:block; margin-bottom:72px; font:500 11px/1 'SFMono-Regular',Consolas,monospace; }
  .gate { display:grid; grid-template-columns:1fr 1fr; gap:22px; margin-top:80px; }
  .gate > div { border-top:8px solid var(--ink); padding-top:18px; }
  .gate b { font-size:82px; line-height:1; }
  .gate p { margin-top:16px; font-size:22px; }
  .causal { display:grid; grid-template-columns:1fr 30px 1fr 30px 1fr 30px 1fr; gap:10px; align-items:center; margin-top:180px; }
  .causal .stage { min-height:135px; border-top:7px solid var(--ink); padding-top:14px; }
  .causal b { display:block; margin-bottom:26px; font:500 12px/1 'SFMono-Regular',Consolas,monospace; text-transform:uppercase; }
  .causal span { display:block; font-size:25px; font-weight:800; line-height:1.02; }
  .causal .arrow { color:var(--red); font-size:46px; font-weight:900; }
  .feedback { margin-top:62px; border-bottom:7px solid var(--red); padding-bottom:12px; color:var(--red); font-size:36px; font-weight:900; text-align:right; text-transform:uppercase; }
  .shelf { display:grid; grid-template-columns:155px 1fr; column-gap:32px; row-gap:17px; margin-top:31px; font-size:17px; line-height:1.18; }
  .shelf .tag { color:var(--red); font:500 10px/1.3 'SFMono-Regular',Consolas,monospace; text-transform:uppercase; }
  .status { display:inline-block; margin-right:10px; padding:5px 8px; border:1px solid currentColor; font:500 10px/1 'SFMono-Regular',Consolas,monospace; text-transform:uppercase; }
  @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
---

<!-- _class: cover photo -->
![bg](assets/returns-loop.png)
<div class="issue-mark">VECTOR / 00 / REPORTED EDITION / JUL 2026</div>
# FREE<br>RETURNS
<p class="dek bottom">The button is effortless.<br>The decision keeps moving.</p>

---

<!-- _class: black -->
<div class="issue-mark">APARNA / THE SHOPPER</div>
<blockquote class="quote">“Where do all these returned clothes go?”</blockquote>
<p class="quote-credit">Aparna Mehta / TED@UPS / July 2018</p>
<p class="source"><a href="https://www.ted.com/talks/aparna_mehta_where_do_your_online_returns_go">TED: Where do your online returns go?</a></p>

---

<div class="issue-mark">BEFORE THE QUESTION</div>
<div class="prose">
<p>Mehta worked in global customer solutions at UPS. She also ordered clothes online in several sizes and colours, tried them at home, and returned what did not work.</p>
<p>Two identities occupied the same person: the shopper who saw a free button, and the logistics executive who knew that nothing moved for free.</p>
<p>Her daughter watched another batch leave the house and told her she had a problem. Mehta’s first reaction was reasonable: the store had designed the system this way.</p>
</div>
<p class="source"><span class="status">Reported account</span> Mehta’s first-person TED@UPS talk, 2018.</p>

---

<!-- _class: red-bg -->
<div class="issue-mark">THE FACE</div>
<p class="display" style="margin-top:155px;">BUY<br>THREE.</p>
<p class="display" style="position:absolute;right:72px;bottom:62px;text-align:right;">KEEP<br>ONE.</p>

---

<!-- _class: photo -->
![bg](assets/bracketing-home-reconstruction.png)
<div class="issue-mark">AUDREY / THE HOME FITTING ROOM</div>
<h2 class="bottom">One shirt.<br>Two unresolved answers.</h2>
<div class="recon">EDITORIAL RECONSTRUCTION — NOT AUDREY</div>

---

<div class="issue-mark">A METHOD, NOT A MISTAKE</div>
<div class="prose tight">
<p>In 2017, California style writer Audrey described ordering a white twist-front T-shirt in two sizes. Reviews warned that it ran large, but they could not settle which size would fit her.</p>
<p>She read measurements, searched reviews for bodies like hers and compared garment dimensions with clothes she owned. She ordered both sizes because return shipping was free, and because waiting to exchange the wrong one risked finding the right one sold out.</p>
<p><strong>The spare shirt was insurance against missing information.</strong></p>
</div>
<p class="source"><a href="https://puttingmetogether.com/tips-for-shopping-online-for-clothes/">Putting Me Together: Your Guide to Shopping for Clothes Online</a>. First-person affiliate-supported style post; not a representative sample.</p>

---

<div class="issue-mark">WHAT THE SCREEN CANNOT SETTLE</div>
<div class="split">
  <div><h2>A size is a claim made before the evidence arrives.</h2></div>
  <div class="rule"><p class="serif" style="font-size:38px;">The photograph can show colour and silhouette. It cannot reveal pull, pressure, texture, movement or the private threshold between fitted and uncomfortable.</p></div>
</div>
<p class="source"><a href="https://onlinelibrary.wiley.com/doi/full/10.1002/nav.22048">Balaram, Perdikaki & Galbreth</a> distinguish size uncertainty from preference uncertainty in their analysis of bracketing.</p>

---

<div class="issue-mark">TWO WAYS TO RESOLVE UNCERTAINTY</div>
<div class="split">
  <div class="rule"><h3>Sequential</h3><p style="margin-top:26px;font-size:34px;font-weight:800;">Order → wait → try → return → reorder → hope it remains in stock.</p></div>
  <div class="rule"><h3>Bracketed</h3><p style="margin-top:26px;font-size:34px;font-weight:800;">Order several → compare at home → keep one → return the rest.</p></div>
</div>

---

<div class="issue-mark">THE POLICY CHANGES THE BASKET</div>
<h2>When one fashion retailer introduced free returns in Denmark, orders changed.</h2>
<div class="metrics">
  <div class="metric"><b>+9.15%</b><span>average order value</span></div>
  <div class="metric"><b>+8.74%</b><span>product variety</span></div>
  <div class="metric"><b>+9.71%</b><span>gross margin per order</span></div>
  <div class="metric"><b>+7.86%</b><span>items returned</span></div>
</div>
<p class="source"><a href="https://doi.org/10.1002/joom.1135">Patel et al., Journal of Operations Management</a>. Single-retailer natural experiment; the measured return-shipping cost exceeded added gross profit in that setting.</p>

---

<!-- _class: green-bg -->
<div class="issue-mark">THE FIRST REVERSAL</div>
<h2 style="margin-top:120px;">Free returns do not merely forgive a purchase.</h2>
<p class="display bottom" style="font-size:76px;">THEY HELP<br>CREATE IT.</p>

---

<!-- _class: black -->
<div class="issue-mark">THE BUTTON</div>
<p class="display" style="margin-top:165px;">RETURN<br><span class="green">ACCEPTED</span></p>
<p class="bottom serif" style="font-size:43px;">For the shopper, the decision is over.</p>

---

<div class="issue-mark">BREINIGSVILLE, PENNSYLVANIA</div>
<div class="prose">
<p>At a reverse-logistics facility in the Lehigh Valley, boxes rose in pallet towers. Returned clothing, overstock, appliances and home goods waited to be opened and assigned another future.</p>
<p>The forward system begins with known inventory moving toward a named customer. The reverse system begins with questions.</p>
<p><strong>Possession has returned. Certainty has not.</strong></p>
</div>
<p class="source"><a href="https://www.theatlantic.com/technology/archive/2023/12/holiday-return-shipping-retail-reverse-logistics/676294/">Amanda Mull, The Atlantic, December 2023</a>.</p>

---

<!-- _class: photo -->
![bg](assets/inspection-table.png)
<div class="issue-mark">THE VERDICT TABLE</div>
<h1 class="bottom">Every return<br>is another decision.</h1>
<div class="recon">EDITORIAL RECONSTRUCTION</div>

---

<div class="issue-mark">THE BLACK SWEATER</div>
<div class="prose tight">
<p>During a photographed 2022 visit to the same facility, a worker held a black sweater against a bright inspection table. She checked for damage, smells, stains and attached tags. A lint roller could restore the surface while also revealing hair that suggested wear.</p>
<p>Software supplied the retailer’s questions. The worker supplied touch, sight, smell and judgment.</p>
<p><strong>The report never disclosed the sweater’s grade or destination.</strong></p>
</div>
<p class="source"><span class="status">Evidence boundary</span> <a href="https://www.yahoo.com/news/inside-massive-warehouse-handles-returned-095500597.html">Insider warehouse visit syndicated by Yahoo, 2022</a>. The next photographed garment was a different object.</p>

---

<!-- _class: black -->
<div class="issue-mark">THE MISSING VERDICT</div>
<p class="display" style="margin-top:185px;">FATE:<br><span class="red">NOT REPORTED</span></p>
<p class="bottom serif" style="font-size:35px;">A magazine should not turn adjacent photographs into a journey the evidence cannot support.</p>

---

<div class="issue-mark">MICHAEL / ONE MINUTE</div>
<div class="prose tight">
<p>In 2023, reporter Amanda Mull watched a material handler identified only as Michael evaluate a pink button-down. He matched the item number, unbuttoned it, smelled it, turned it inside out, searched for defects, removed the paper price, rebuttoned it, lint-rolled it, folded it and placed it in a new clear bag.</p>
<p>The retailer’s instructions extended to the seal.</p>
<p><strong>The pink shirt received two pieces of tape.</strong></p>
</div>
<p class="source"><a href="https://www.theatlantic.com/technology/archive/2023/12/holiday-return-shipping-retail-reverse-logistics/676294/">The Atlantic</a>. Michael disclosed only his first name and was working during the observation.</p>

---

<!-- _class: photo -->
![bg](assets/pink-shirt-reconstruction.png)
<div class="issue-mark">THE PINK SHIRT</div>
<h2 class="bottom">A condition.<br>A channel.<br>Permission to continue.</h2>
<div class="recon">EDITORIAL RECONSTRUCTION — NOT MICHAEL OR THE FACILITY</div>

---

<div class="issue-mark">THE HUMAN SENSOR</div>
<div class="actions">
  <span>Match<br>the item</span><span>Open and<br>smell</span><span>Turn and<br>inspect</span><span>Remove<br>the price</span>
  <span>Button</span><span>Lint-roll</span><span>Fold to<br>specification</span><span>Seal with<br>two strips</span>
</div>
<p class="bottom serif" style="font-size:37px;">The barcode identifies what the shirt was supposed to be. Michael decides what it has become.</p>

---

<!-- _class: blue-bg -->
<div class="issue-mark">CORRECTION INSIDE THE STORY</div>
<h2 style="margin-top:110px;">The pink shirt was overstock, not a documented customer return.</h2>
<p class="bottom serif" style="font-size:38px;max-width:1040px;">Different histories converged on the same table because both objects posed the same commercial question: which market, if any, would still accept them?</p>

---

<div class="issue-mark">FIVE POSSIBLE FUTURES</div>
<div class="routes">
  <div><small>01</small>Return to inventory</div><div><small>02</small>Liquidation</div><div><small>03</small>Donation</div><div><small>04</small>Recycling</div><div><small>05</small>Destruction</div>
</div>
<p class="source">The five bins were observed at Inmar’s garment stations. A route is not proof of a final outcome: donation, recycling and liquidation can still lead to later disposal.</p>

---

<div class="issue-mark">MARTHA / THE REPETITION</div>
<div class="split">
  <div><p class="display red" style="font-size:88px;">950,000</p><p style="margin-top:18px;font-size:28px;font-weight:800;">products reviewed in a reported week</p></div>
  <div class="rule"><p class="serif" style="font-size:37px;">Workers described repetitive tasks that were hard on their bodies. Production supervisor Martha Cabrera also said the work kept presenting new things to learn.</p></div>
</div>
<p class="source"><a href="https://www.lehighvalleypublicmedia.org/news/local/in-search-of-balance-between-economic-growth-and-too-many-warehouses/">Lehigh Valley Public Media, 2024</a>. Facility-reported volume; not independently audited.</p>

---

<!-- _class: black -->
<div class="issue-mark">THE BACKEND</div>
<h2>A familiar movement, repeated.</h2>
<p class="display red bottom" style="font-size:75px;">AN UNFAMILIAR<br>OBJECT, JUDGED.</p>

---

<!-- _class: photo -->
![bg](assets/tuna-return-reconstruction.png)
<div class="issue-mark">BAILEY / THE WRONG OBJECT</div>
<h1 class="bottom">$275 ASHTRAY.<br><span class="red">ONE TUNA CAN.</span></h1>
<div class="recon">EDITORIAL RECONSTRUCTION OF A REPORTED INCIDENT</div>

---

<div class="issue-mark">THE FAILURE THAT ESCAPED THE WAREHOUSE</div>
<div class="prose tight">
<p>Bailey Cormier ordered a Dolce & Gabbana ashtray from Saks.com. Inside the designer packaging she found a can of tuna. Saks corrected her order.</p>
<p>The available reporting does not establish who substituted the object or where inspection failed. It establishes something more useful: packaging and inventory records can preserve the identity of a product after the product itself has disappeared.</p>
<p><strong>A return is an authentication problem before it is a logistics problem.</strong></p>
</div>
<p class="source"><a href="https://apnews.com/article/saks-online-return-fraud-marc-metrick-097106bb82e290eae54f9af95aa554e6">Associated Press interview with Marc Metrick</a>.</p>

---

<div class="issue-mark">MARC METRICK / THE MERCHANT</div>
<blockquote class="quote" style="font-size:48px;">“It’s a very small percentage. It’s not yet statistically a problem … one thing going out like that is too many.”</blockquote>
<p class="quote-credit">Then-CEO of Saks’s online business / on return fraud</p>
<p class="source">AP interview. Saks handled about nine million packages annually at the time. Fraud should not be confused with ordinary permitted returns.</p>

---

<!-- _class: red-bg -->
<div class="issue-mark">THE RETURN DESK BECOMES A CHECKPOINT</div>
<p class="display" style="margin-top:145px;font-size:94px;">CAMERA.<br>PHOTO ID.<br>INSPECTION.</p>
<p class="bottom serif" style="font-size:33px;">The purchase remains inviting. The reversal becomes evidentiary.</p>
<p class="source" style="color:#111;">AP reported enhanced surveillance and photo-ID requirements at Saks’s Manhattan flagship, with versions planned for all 39 stores.</p>

---

<div class="issue-mark">TSKENYA-SARAH FRAZER / THE CUSTOMER</div>
<div class="prose tight">
<p>In 2025, ASOS closed Frazer’s account after what it described as too many returns. Frazer described herself as tall, plus-sized and neurodivergent. She said inconsistent sizing forced her to order multiple sizes, while many physical shops failed to accommodate her body or sensory needs.</p>
<p>“Online shopping isn’t just a preference, it’s a necessity,” she told <em>The Guardian</em>.</p>
<p><strong>The shopper saw an access problem. The retailer saw an unsustainable pattern. Both descriptions could be true.</strong></p>
</div>
<p class="source"><a href="https://www.theguardian.com/business/2025/jun/27/asos-customers-banned-returns-fair-use-policy">The Guardian, June 2025</a>. The report does not publish Frazer’s order history or ASOS’s case-specific evidence.</p>

---

<div class="issue-mark">THE POLICY NOW WATCHES THE SHOPPER</div>
<div class="gate">
  <div><b>70%</b><p>return rate + at least 3 orders: ASOS may deduct £3.95 per returned parcel.</p></div>
  <div><b>80%</b><p>return rate + at least 5 orders: deduction plus an additional £3.95 handling fee may apply.</p></div>
</div>
<p class="bottom serif" style="font-size:35px;">A percentage now stands where a universal promise once stood.</p>
<p class="source"><a href="https://www.asos.com/customer-care/returns-refunds/what-is-your-fair-use-policy/">Current ASOS UK Fair Use Policy</a>, applied to new orders from January or February 2026 depending on membership. Do not apply these thresholds retroactively to Frazer’s 2025 case.</p>

---

<div class="issue-mark">RIGHT ≠ SUBSIDY</div>
<div class="split">
  <div class="rule"><h3>Consumer protection</h3><p style="margin-top:24px;font-size:39px;font-weight:800;">In the EU, a general 14-day right to withdraw from most distance purchases.</p></div>
  <div class="rule"><h3>Commercial strategy</h3><p style="margin-top:24px;font-size:39px;font-weight:800;">A retailer’s promise to absorb postage, effort or both.</p></div>
</div>
<p class="source"><a href="https://europa.eu/youreurope/citizens/consumers/shopping/returns/index_en.htm">EU consumer guidance</a>: consumers can still bear direct return-postage costs when properly informed. Defect remedies are separate.</p>

---

<div class="issue-mark">THE RETURN IS NO LONGER ONE POLICY</div>
<div class="steps">
  <div><small>OBJECT</small>Return it</div><div><small>CHANNEL</small>Bring it to a store</div><div><small>VALUE</small>Keep it; take the refund</div><div><small>HISTORY</small>Pay, wait or prove more</div>
</div>
<p class="bottom serif" style="font-size:35px;">Behind the public promise sits a private valuation of the object, route, customer and relationship.</p>

---

<!-- _class: green-bg -->
<div class="issue-mark">THE INFRASTRUCTURE LEARNS</div>
<p class="display" style="margin-top:140px;">10,000<br>RETURN BARS</p>
<p class="bottom serif" style="font-size:34px;max-width:970px;">By April 2026, UPS said its Happy Returns network could scan, verify and consolidate box-free returns at 10,000 US locations.</p>
<p class="source" style="color:#111;"><a href="https://about.ups.com/us/en/our-stories/customer-first/the-largest-box-free--label-free-return-network-in-the-u-s--is-b.html">UPS network update</a>. Company-reported reach and cycle times.</p>

---

<div class="issue-mark">THE LOOP</div>
<div class="causal">
  <div class="stage"><b>System</b><span>Online uncertainty</span></div><div class="arrow">›</div>
  <div class="stage"><b>Structure</b><span>Easy, subsidized returns</span></div><div class="arrow">›</div>
  <div class="stage"><b>Effect</b><span>Buy now, decide later</span></div><div class="arrow">›</div>
  <div class="stage"><b>Impact</b><span>Volume, scrutiny, new infrastructure</span></div>
</div>
<div class="feedback">Impact rewrites the next system ↶</div>

---

<!-- _class: black -->
<div class="issue-mark">THE SECOND REVERSAL</div>
<h2>The return system was built to protect the sale.</h2>
<p class="display red bottom" style="font-size:82px;">THEN IT BEGAN<br>TO DESIGN IT.</p>

---

<div class="issue-mark">SOURCE SHELF / PEOPLE AND SCENES</div>
<h2>Enter through the witnesses.</h2>
<div class="shelf">
  <div class="tag">First person</div><div><a href="https://www.ted.com/talks/aparna_mehta_where_do_your_online_returns_go">Aparna Mehta, Where do your online returns go?</a></div>
  <div class="tag">First person</div><div><a href="https://puttingmetogether.com/tips-for-shopping-online-for-clothes/">Audrey, Your Guide to Shopping for Clothes Online</a></div>
  <div class="tag">Warehouse</div><div><a href="https://www.theatlantic.com/technology/archive/2023/12/holiday-return-shipping-retail-reverse-logistics/676294/">Amanda Mull, This Is What Happens to All the Stuff You Don’t Want</a></div>
  <div class="tag">Merchant</div><div><a href="https://apnews.com/article/saks-online-return-fraud-marc-metrick-097106bb82e290eae54f9af95aa554e6">AP, Marc Metrick on return authentication and fraud</a></div>
  <div class="tag">Access</div><div><a href="https://www.theguardian.com/business/2025/jun/27/asos-customers-banned-returns-fair-use-policy">The Guardian, ASOS customers and its fair-use policy</a></div>
</div>

---

<div class="issue-mark">SOURCE SHELF / SYSTEMS AND POLICIES</div>
<h2>Then inspect the machinery.</h2>
<div class="shelf">
  <div class="tag">Field study</div><div><a href="https://doi.org/10.1002/joom.1135">Patel et al., Free returns and customer purchase behaviour</a></div>
  <div class="tag">Operations</div><div><a href="https://onlinelibrary.wiley.com/doi/full/10.1002/nav.22048">Balaram et al., Managing consumer bracketing</a></div>
  <div class="tag">Law</div><div><a href="https://europa.eu/youreurope/citizens/consumers/shopping/returns/index_en.htm">European Union, Returns and the right of withdrawal</a></div>
  <div class="tag">Policy</div><div><a href="https://www.asos.com/customer-care/returns-refunds/what-is-your-fair-use-policy/">ASOS, current UK Fair Use Policy</a></div>
  <div class="tag">Infrastructure</div><div><a href="https://about.ups.com/us/en/our-stories/customer-first/the-largest-box-free--label-free-return-network-in-the-u-s--is-b.html">UPS, Happy Returns network expansion</a></div>
</div>

---

<!-- _class: blue-bg -->
<div class="issue-mark">EDITORIAL LEDGER</div>
<h2>What kind of statement are you reading?</h2>
<div class="prose tight" style="margin-top:65px;">
<p><span class="status">Reported</span> A named source, observed scene or published policy.</p>
<p><span class="status">Company data</span> Useful evidence whose interested origin remains visible.</p>
<p><span class="status">Inference</span> The magazine’s synthesis of multiple reported facts.</p>
<p><span class="status">Reconstruction</span> Generated editorial imagery that does not claim to show the named person, object or facility.</p>
</div>

---

<!-- _class: photo -->
![bg](assets/doorstep-loop.png)
<div class="issue-mark">VECTOR / 00 / END</div>
<h1 class="bottom">Nothing was free.<br><span class="red">The decision moved.</span></h1>
