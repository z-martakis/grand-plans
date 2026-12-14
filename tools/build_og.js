// Renders og.png (the link preview card). Needs the step-1 map data (map.json from build_map_data.py) and Playwright with Chromium.
const {chromium}=require('/opt/node-tools/node_modules/playwright-core');const fs=require('fs');
const D=JSON.parse(fs.readFileSync('/mnt/project-files/mission-map/map.json'));
const src=fs.readFileSync('/home/user/grand-plans/icons.js','utf8');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'});const p=await b.newPage({viewport:{width:1200,height:630}});
const f=lat=>Math.log(Math.tan(Math.PI/4+lat*Math.PI/360));
const mx=lon=>(lon-D.W)*D.SC,my=lat=>(f(D.N)-f(lat))*D.SC*180/Math.PI;
// view box around lower/mid Manhattan and Brooklyn
const cx=mx(-73.968),cy=my(40.738),vw=3600,vh=2600*630/700;
const pins=[['dinner','#ff4f9a',-74.0036,40.7332,1],['office','#19c2a8',-73.9832,40.7536,1],['ornament','#ff4f9a',-73.962,40.776,0],['coffee','#a48bff',-73.984,40.724,0],['champagne','#a48bff',-73.951,40.714,1],['dumbbell','#ff8a3d',-74.0083,40.7525,0]];
const html=`<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@500;600;700&display=block" rel="stylesheet"><style>
body{margin:0;width:1200px;height:630px;overflow:hidden;font-family:"Barlow Condensed",Impact,"Arial Narrow",sans-serif;background:#47c2d8;position:relative}
svg.map{position:absolute;right:0;top:0;width:700px;height:630px}
.fade{position:absolute;inset:0;background:linear-gradient(90deg,#1e2230 0,#1e2230 470px,rgba(30,34,48,.6) 560px,rgba(30,34,48,0) 700px)}
.t{position:absolute;left:64px;top:64px;color:#fff;width:560px}
.t small{display:block;font:600 19px Barlow,Arial,sans-serif;letter-spacing:.28em;text-transform:uppercase;color:#9fd8ff}
.t h1{margin:14px 0 6px;font-size:150px;line-height:.86;font-weight:700;text-transform:uppercase;letter-spacing:.01em;font-stretch:condensed}
.t h1 span{color:#ff4f9a}
.t p{font:500 27px/1.35 Barlow,Arial,sans-serif;color:#d7dbe6;margin:22px 0 0;width:430px}
.chips{position:absolute;left:64px;bottom:56px;display:flex;gap:10px}
.chips b{font:600 18px Barlow,Arial,sans-serif;color:#fff;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);padding:8px 14px;border-radius:999px}
.pin{position:absolute;width:64px;height:64px;transform:translate(-50%,-100%);filter:drop-shadow(0 6px 8px rgba(0,0,0,.35))}
.pin svg{width:64px;height:64px;border-radius:50%;box-shadow:0 0 0 4px #fff, 0 0 0 7px var(--c)}
</style></head><body>
<svg class="map" viewBox="${cx-vw/2} ${cy-vh/2} ${vw} ${vh}" preserveAspectRatio="xMidYMid slice">
<rect x="${cx-vw}" y="${cy-vh}" width="${vw*2}" height="${vh*2}" fill="#47c2d8"/>
<path d="${D.land}" fill="#eef0e8"/><path d="${D.parks}" fill="#bfe3a8"/><path d="${D.streets}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
<path d="${D.blds}" fill="#dfe1ea"/><path d="${D.tall}" fill="#cfd2de"/></svg>
<div class="fade"></div>
<div id="pins"></div>
<div class="t"><small>My calendar, as an open world</small><h1>Grand <span>Plans</span></h1><p>Every event becomes a mission on a live map of the real world.</p></div>
<div class="chips"><b>Google Calendar</b><b>Live routes</b><b>Flights</b><b>Built with Claude</b></div>
<script>${src}
const pins=${JSON.stringify(pins)},box={x:${cx-vw/2},y:${cy-vh/2},w:${vw},h:${vh}};
const mx=${mx.toString()},my=${my.toString()},f=${f.toString()},D={W:${D.W},N:${D.N},SC:${D.SC}};
const s=Math.max(700/box.w,630/box.h),ox=(700-box.w*s)/2,oy=(630-box.h*s)/2;
for(const [ic,c,lon,lat,big] of pins){const x=500+ox+(mx(lon)-box.x)*s,y=oy+(my(lat)-box.y)*s;const d=document.createElement('div');d.className='pin';d.style.cssText='left:'+x+'px;top:'+y+'px;--c:'+c+(big?';transform:translate(-50%,-100%) scale(1.25)':'');d.innerHTML=ICONS.svg(ic,64);document.getElementById('pins').appendChild(d)}
</script></body></html>`;
await p.setContent(html);await p.waitForTimeout(2500);await p.screenshot({path:'/home/user/grand-plans/og.png'});await b.close()})();
