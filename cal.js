/* Grand Theft Agenda calendar link.
   Reads Google Calendar or Outlook (read only), or an .ics file from any calendar app and turns events into missions. The public site shows demo missions with
   made-up names; your own events only ever live in this browser (localStorage) after you sign in.
   Runs before app.js: if you chose "My calendar", it swaps MM.missions for your cached missions. */
(function(){
'use strict';
const CFG=window.GP_CONFIG||{};
const S={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SCOPE='https://www.googleapis.com/auth/calendar.readonly';
const GAPI='https://www.googleapis.com/calendar/v3';
const MODEL='claude-opus-5-5';
const SDK_URL='https://esm.sh/@anthropic-ai/sdk@1.20.0';
const TYPES=['date','work','fit','social','travel'];
const PARSER=6,BUILD='Dec 17 · v6 (Outlook + calendar files)'; // bump PARSER when event reading changes, so old synced data asks for a re-sync

/* ---------- swap in your missions (before app.js reads MM) ---------- */
const cache=S.get('gp-cal',null);
const mine=S.get('gp-cal-mode','demo')==='mine'&&cache&&Array.isArray(cache.missions);
if(mine){const ov=S.get('gp-flt',{}),rt=S.get('gp-route',{});
 for(const m of cache.missions){const r=rt[m.id];if(m.flight&&r){m.flight=[r.f.n,r.t.n];if(m.fx)delete m.fx.v;for(const a of [r.f,r.t])(cache.airports||(cache.airports={}))[a.n]=a;m.brief=`Wheels up to ${r.t.city}. Clear security early, the gate closes 15 minutes before departure.`;m.fixed=1}}MM.missions=cache.missions.filter(m=>!m.flight||(m.id in ov?!!ov[m.id]:!m.other));Object.assign(MM.airports,cache.airports||{});for(const c of cache.cities||[])MM.cities.push(c)}
window.CAL={setRoute:async(id,f,t)=>{await airports();const code=x=>{x=(x||'').trim();return AIR[x.toUpperCase()]&&!NOTAIR.has(x.toUpperCase())?x.toUpperCase():cityAir(x)};const fa=code(f),tb=code(t);
  if(!fa||!tb)throw new Error('Use airport codes like JFK or TPA');if(fa===tb)throw new Error('From and To are the same');const a=AIR[fa],b=AIR[tb];
  const rt=S.get('gp-route',{});rt[id]={f:{n:fa,city:a[1],lat:a[2],lon:a[3]},t:{n:tb,city:b[1],lat:b[2],lon:b[3]}};S.set('gp-route',rt);location.reload()},notMine:id=>{const o=S.get('gp-flt',{});o[id]=0;S.set('gp-flt',o);location.reload()},source:mine?'mine':'demo',src:mine?(cache.src||'google'):'',files:mine?(cache.files||[]):[],priv:()=>!!S.get('gp-priv',false),synced:mine?cache.synced:0,stale:mine&&cache.v!==PARSER};

/* ---------- small helpers ---------- */
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};
const pick=(arr,key)=>arr[parseInt(hash(key),36)%arr.length];
const pad=n=>String(n).padStart(2,'0');
const localAt=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const miles=(a,b)=>{const R=3958.8,r=Math.PI/180,dl=(b.lat-a.lat)*r,dn=(b.lon-a.lon)*r,x=Math.sin(dl/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
const ago=t=>{const m=Math.round((Date.now()-t)/60000);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'};
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.async=true;s.onload=ok;s.onerror=()=>no(new Error('could not load '+src));document.head.appendChild(s)})}

/* ---------- built-in mission writer (private: runs in the browser, never uses people's names) ---------- */
// [pattern, type, icon, main, titles, briefs]. Briefs can use {place}, {time} and {day}.
const RULES=[
 [/\bflight\b|\bfly(ing)? to\b|✈/,'travel','plane',1,['Wheels Up','Catch the Flight','Take to the Sky'],['Get to the airport early. The gate waits for no one.']],
 [/\b(hotel|check[- ]?in|airbnb|resort|hostel)\b/,'travel','bed',0,['Home Base','Check In','Drop the Bags'],['Drop the bags at {place} and get the lay of the land.']],
 [/\b(train|amtrak|acela|lirr|metro-north|nj transit)\b/,'travel','train',0,['All Aboard','Catch the Train','Ride the Rails'],['Platform by {time}. Grab a window seat and watch the city roll by.']],
 [/\b(road trip|drive to|rental car)\b/,'travel','car',1,['Road Trip','Hit the Highway','Open Road'],['Snacks packed, playlist ready. Wheels roll at {time}.']],
 [/\b(date night|date|anniversary|valentine)\b|♥|❤|💕/,'date','heart',1,['Date Night','Table for Two','Make It Count'],['{place} at {time}. Look sharp, show up early and leave the phone in your pocket.']],
 [/\b(wedding|engagement|bridal|shower)\b/,'social','ring',1,['Big Day','Say Cheers','Dress to Impress'],['A big day at {place}. Bring the gift and your best dance moves.']],
 [/\b(birthday|bday|b-day)\b/,'social','cake',1,['Birthday Run','Make a Wish','Light the Candles'],['Celebrate at {place}. Don\'t forget the card.']],
 [/\b(new year|nye|gala|party|celebration|holiday party)\b/,'social','party',1,['Work the Room','Party Up','Count It Down'],['The party starts at {time}. Make an entrance at {place}.']],
 [/\b(broadway|musical|theater|theatre|play|opera|ballet)\b/,'social','masks',1,['Curtain Up','Opening Act','Take Your Seat'],['Curtain at {time}. Find your seat at {place} before the lights go down.']],
 [/\b(comedy|stand-?up show|open mic|improv)\b/,'social','mic',0,['Laugh Track','Open Mic Night','Tough Crowd'],['Grab a seat near the front at {place}. Laugh loud.']],
 [/\b(concert|gig|festival|live music|dj set)\b/,'social','guitar',1,['Front Row','Turn It Up','Encore'],['Doors at {time}. Get to {place} early for a good spot.']],
 [/\b(movie|film|cinema|imax|screening)\b/,'social','popcorn',0,['Movie Night','Lights, Camera','Big Screen'],['Showtime at {time}. Popcorn first, phone on silent.']],
 [/\b(museum|gallery|exhibit|exhibition|moma)\b/,'social','museum',0,['Culture Run','Gallery Crawl','See the Art'],['Take your time at {place}. Find one piece you won\'t forget.']],
 [/\b(knicks|nets|yankees|mets|rangers|giants|jets|liberty|game day|vs\.?|playoffs?)\b/,'social','stadium',1,['Game Day','Rivalry Night','Hit the Arena'],['Tip-off at {time}. Wear the colors and bring your voice to {place}.']],
 [/\b(golf|tee time|driving range)\b/,'fit','golf',0,['Swing Lab','Tee It Up','Fix the Slice'],['Tee time at {time}. Keep your head down and swing easy.']],
 [/\b(tennis|pickleball|padel)\b/,'fit','tennis',0,['Match Point','Court Time','Serve It Up'],['Court booked at {time}. Warm up, then win the first set.']],
 [/\b(marathon|half marathon|5k|10k|run club|long run|run)\b/,'fit','shoe',0,['Run It','Hit the Pavement','Go the Distance'],['Laces tight at {time}. Start slow, finish strong.']],
 [/\b(yoga|pilates|stretch|meditat\w*|barre)\b/,'fit','spa',0,['Find Your Flow','Reset','Breathe In'],['Mat down at {time}. Leave the stress at the door.']],
 [/\b(swim|pool|laps)\b/,'fit','swim',0,['Hit the Water','Laps','Dive In'],['Goggles on at {time}. Count the laps, not the minutes.']],
 [/\b(bike|cycling|spin|soulcycle|peloton)\b/,'fit','bike',0,['Spin Cycle','Pedal Up','Ride Out'],['Clip in at {time}. Climb hard, coast easy.']],
 [/\b(gym|workout|work out|lift|leg day|training|crossfit|boxing|climb\w*|bootcamp)\b/,'fit','dumbbell',0,['Leg Day','Hit the Iron','Get Stronger'],['Show up at {place} by {time}. Nobody skips a session on this crew.']],
 [/\b(dentist|orthodont\w*)\b/,'fit','tooth',0,['Bright Smile','Chair Time','Checkup'],['Appointment at {time}. Floss beforehand, they can tell.']],
 [/\b(doctor|dr\.?|physical|checkup|clinic|therapy|appointment)\b/,'fit','cross',0,['Checkup','Tune Up','Health Check'],['Be at {place} ten minutes early with your card ready.']],
 [/\b(haircut|barber|salon|nails|spa)\b/,'social','scissors',0,['Fresh Cut','Look Sharp','Touch Up'],['Chair at {time}. Walk out looking like a new person.']],
 [/\b(interview)\b/,'work','badge',1,['The Interview','Make Your Case','First Impression'],['Arrive early at {place}. Firm handshake, three good stories.']],
 [/\b(pitch|presentation|demo day|keynote|launch|deadline|board meeting|all hands|offsite)\b/,'work','office',1,['Pitch Day','Big Room','Seal the Deal'],['Nail the first two minutes and the rest follows. {time} at {place}.']],
 [/\b(class|lecture|course|workshop|exam|seminar|study)\b/,'work','gradcap',0,['Hit the Books','Class Is In','Level Up'],['Notebook out at {time}. Pick up one new trick.']],
 [/\b(conference|summit|expo|meetup|networking)\b/,'work','badge',1,['Work the Floor','Badge Up','Make Connections'],['Badge on at {place}. Swap cards, not excuses.']],
 [/\b(call|zoom|meet|sync|standup|stand-up|1:1|one on one|1-1|meeting|review|office|work|team|client|check-in)\b/,'work','office',0,['Clock In','Make the Call','Team Huddle','Get It Done'],['{time} sharp. Come with notes and leave with next steps.']],
 [/\b(brunch)\b/,'social','pancakes',0,['Brunch Run','Bottomless','Late Breakfast'],['First one to {place} holds the table.']],
 [/\b(breakfast)\b/,'social','croissant',0,['Early Bird','Fuel Up','Morning Run'],['Breakfast at {place} at {time}. Order the special.']],
 [/\b(coffee|café|cafe|latte|espresso)\b/,'social','coffee',0,['Caffeine Run','Coffee Break','Fresh Brew'],['Grab a table at {place} and order the good stuff.']],
 [/\b(lunch)\b/,'social','sandwich',0,['Lunch Run','Midday Refuel','Lunch Break'],['Lunch at {place}. Back before anyone notices.']],
 [/\b(dinner|supper|reservation)\b/,'social','dinner',0,['Dinner Run','Reservation','Table Is Ready'],['Table at {place} at {time}. Order something you can\'t pronounce.']],
 [/\b(wine|tasting|vineyard)\b/,'social','wine',0,['Pour Decisions','Wine Run','Tasting Room'],['Swirl, sniff, sip at {place}.']],
 [/\b(drinks|happy hour|bar|cocktails?|beers?|pub)\b/,'social','cocktail',0,['Happy Hour','Last Call','First Round'],['First round at {place}. Pace yourself.']],
 [/\b(shopping|mall|outlet|pick up|pickup|errand\w*)\b/,'social','bag',0,['Shopping Spree','Pick It Up','Errand Run'],['Hit {place}. In and out, no impulse buys.']],
 [/\b(beach)\b/,'social','beach',0,['Hit the Beach','Sun and Sand','Shoreline'],['Sunscreen on. Find a spot at {place}.']],
 [/\b(park|picnic|hike|walk|trail)\b/,'social','park',0,['Fresh Air','Take a Walk','Park Life'],['Meet at {place}. Bring water and good shoes.']],
 [/\b(church|mass|service|temple|synagogue|mosque)\b/,'social','church',0,['Sunday Service','Quiet Time','Show Up'],['Service at {time} at {place}.']],
 [/\b(vet|dog|puppy|cat)\b/,'social','paw',0,['Vet Run','Good Boy','Paws Up'],['Treats in your pocket. {place} at {time}.']],
];
const FALL={date:['Date Night','Make It Count'],work:['Clock In','Get It Done'],fit:['Get Moving','Train Hard'],social:['Side Quest','Show Up','On the Move'],travel:['On the Road','Hit the Road']};
function write(ev){ // ev: {summary,place,start,len}
 const txt=(ev.summary+' | '+(ev.place||'')).toLowerCase();
 let r=RULES.find(r=>r[0].test(txt));
 const type=r?r[1]:'social',icon=r?r[2]:'pin',key=ev.summary+ev.start;
 const title=pick(r?r[4]:FALL[type],key);
 const time=ev.allDay?'the start of the day':ev.start.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});
 const day=ev.start.toLocaleDateString([], {weekday:'long'});
 const place=(ev.place||'the spot').split(',')[0];
 const brief=(r?pick(r[5],key):'Be at {place} by {time}. Don\'t be late.').replace(/\{place\}/g,place).replace(/\{time\}/g,time).replace(/\{day\}/g,day);
 const main=!!(r&&r[3])||(ev.len>=3&&type!=='work'&&!ev.allDay);
 return {type,icon,title,brief,main};
}

/* ---------- airports (flights) ---------- */
let AIR=null,AIRCITY=null;
async function airports(){if(AIR)return AIR;const r=await fetch('airports.json');AIR=await r.json();AIRCITY={};
 for(const [k,v] of Object.entries(AIR)){const c=v[1].toLowerCase();if(!AIRCITY[c]||AIR[AIRCITY[c]][4]<v[4])AIRCITY[c]=k}return AIR}
// Airport codes need a strong signal: "(JFK)", "JFK → TPA", "from JFK", "JFK-TPA" or the event location.
// Bare capital words elsewhere are ignored (USA, CEO and NYC are not where you fly from).
const NOTAIR=new Set(['USA','CEO','CFO','COO','CTO','VIP','NYC','EST','EDT','PST','PDT','CST','CDT','MST','UTC','GMT','THE','AND','FOR','YOU','DAY','RSVP','PDF','APP','FAQ','TBD','TBA','ETA','ETD','SEAT','ROW','REF','PNR']);
function airCodes(txt,strongOnly){const out=[];const add=c=>{c=c.toUpperCase();if(AIR[c]&&!NOTAIR.has(c)&&!out.includes(c))out.push(c)};
 for(const m of txt.matchAll(/\(([A-Z]{3})\)/g))add(m[1]);
 for(const m of txt.matchAll(/\b([A-Z]{3})\s*(?:→|->|–|—|-|to)\s*([A-Z]{3})\b/g)){add(m[1]);add(m[2])}
 for(const m of txt.matchAll(/\b(?:from|depart\w*|leaving|arriv\w*|to)\s+([A-Z]{3})\b/g))add(m[1]);
 if(!strongOnly)for(const m of txt.matchAll(/\b([A-Z]{3})\b/g))if(AIR[m[1]]&&AIR[m[1]][4]>=3)add(m[1]);
 return out}
const ALIAS={la:'LAX','los angeles':'LAX',nyc:'JFK','new york city':'JFK',sf:'SFO','san francisco':'SFO',dc:'DCA','washington dc':'DCA','washington':'DCA',vegas:'LAS','las vegas':'LAS',indy:'IND',chi:'ORD',chicago:'ORD',philly:'PHL',nola:'MSY','new orleans':'MSY',atl:'ATL',miami:'MIA',dallas:'DFW',houston:'IAH',boston:'BOS',seattle:'SEA',denver:'DEN',phoenix:'PHX',orlando:'MCO',tampa:'TPA','fort lauderdale':'FLL','ft lauderdale':'FLL','san diego':'SAN',austin:'AUS',nashville:'BNA',london:'LHR',paris:'CDG',tokyo:'HND',rome:'FCO',lisbon:'LIS',barcelona:'BCN',cancun:'CUN','puerto rico':'SJU','san juan':'SJU',hawaii:'HNL',honolulu:'HNL',maui:'OGG'};
function cityAir(name){name=name.split(',')[0];const c=name.trim().toLowerCase().replace(/[.]/g,'');if(ALIAS[c]&&AIR[ALIAS[c]])return ALIAS[c];return AIR[name.trim().toUpperCase()]&&!NOTAIR.has(name.trim().toUpperCase())?name.trim().toUpperCase():AIRCITY[c]||null}
function homeAir(home){const k=S.get('gp-home-air','');if(AIR[k])return k;
 let best=null,bd=1e9;for(const [c,v] of Object.entries(AIR)){if(v[4]<3)continue;const d=miles(home,{lat:v[2],lon:v[3]});if(d<bd){bd=d;best=c}}
 if(best&&AIR[best][1]==='New York'&&AIR.JFK)return 'JFK';return best}
function flightOf(ev,ctx){
 if(!/\bflight\b|\bfly(ing)? to\b|✈|\b(airlines?|airways)\b|\b[A-Z][A-Z0-9]\s?\d{2,4}\b/i.test(ev.summary))return null;
 const loc=ev.location||'',desc=(ev.description||'').slice(0,3000);
 // destination: "to Tampa" or "to TPA" in the title wins
 let to=null,from=null;const m=ev.summary.match(/\bto\s+([A-Za-zÀ-ÿ .'-]+?)(\s*\(|\s*,|\s+on\b|\s+at\b|\s+for\b|\s*[-–—|]|$)/i);if(m)to=cityAir(m[1]);
 const strong=[...airCodes(ev.summary,false),...airCodes(loc,false),...airCodes(desc,true)].filter((c,i,a)=>a.indexOf(c)===i);
 if(!to&&/^[A-Z]{3}$/.test(loc.trim().split(/\s+/).pop()||'')&&strong.length>=2)to=strong[1];
 from=strong.find(c=>c!==to)||null;
 if(strong.length&&!to){to=strong.length>1?strong[1]:strong[0];if(to===from)from=null}
 if(!to)return null;
 // no origin in the event: you leave from your home airport, unless you landed somewhere else in the last 5 days
 // and nothing on your calendar has put you back home since (ctx.last is cleared by any event near home)
 if(!from)from=ctx.last&&ctx.last.to!==to&&ev.startMs-ctx.last.t<5*864e5?ctx.last.to:ctx.home;
 if(!from||from===to)return null;
 return [from,to];
}

/* ---------- whose flight is it? Shared calendars hold other people's trips ---------- */
const CONF=/\b(confirmation|conf\.?|record locator|booking (?:ref(?:erence)?|code|number)|reservation (?:code|number|#)|pnr|e-?ticket)\b\s*(?:#|no\.?|number|code)?\s*[:#]?\s*([A-Z0-9]{5,8})\b/i;
const PAX=/\b(passengers?|travell?ers?|names?)\b\s*:/i;
function flightMine(c,e,summary,no){
 const fc=S.get('gp-flt-cals',null),calOk=c.file||(fc?fc.includes(c.id):c.primary); // a file you uploaded is yours
 if(!calOk)return 'from a shared calendar';
 const txt=[summary,e.location||'',e.description||''].join('\n'),me=S.get('gp-my-name','').trim().toLowerCase();
 const named=me&&me.split(/\s+/).filter(w=>w.length>1).some(w=>new RegExp('\\b'+w.replace(/[^a-z\u00c0-\u024f'-]/g,'')+'\\b','i').test(txt));
 if(me&&(PAX.test(txt)||(e.organizer&&!e.organizer.self))&&!named)return 'your name is not on it';
 if(e.eventType==='fromGmail'||CONF.test(txt)||named||no)return '';
 return 'no confirmation number';
}

/* ---------- flight numbers (AeroDataBox on RapidAPI, your own key, called only when you sync) ---------- */
const fnCache=S.get('gp-fn',{});let lastFn=0;
function flightNo(summary){const m=summary.match(/\(([A-Z0-9]{2})\s?(\d{1,4})\)/)||(/\bflight\b|✈|\b(airlines?|airways)\b/i.test(summary)&&summary.match(/\b([A-Z][A-Z0-9]|[0-9][A-Z])\s?(\d{1,4})\b/));
 return m?m[1].toUpperCase()+m[2]:null}
const fnProxy=()=>(CFG.flightProxy||'').replace(/\/+$/,'');
const canLookup=()=>!!(S.get('gp-fn-key','')||fnProxy());
async function lookupFlight(no,date){const key=S.get('gp-fn-key',''),px=fnProxy();if(!key&&!px)return null;const ck=no+'|'+date;
 if(ck in fnCache&&(fnCache[ck]||fnCache[ck+'#t']>Date.now()-864e5))return fnCache[ck]||null;
 const w=1100-(Date.now()-lastFn);if(w>0)await sleep(w);lastFn=Date.now();
 let hit=null;
 try{const r=key?await fetch(`https://aerodatabox.p.rapidapi.com/flights/number/${encodeURIComponent(no)}/${date}?withAircraftImage=false&withLocation=false&dateLocalRole=Departure`,{headers:{'x-rapidapi-key':key,'x-rapidapi-host':'aerodatabox.p.rapidapi.com'}})
   :await fetch(`${px}/flights/number/${encodeURIComponent(no)}/${date}`);
  if(r.status===401||r.status===403)throw new Error('the flight lookup key was refused');
  if(r.status===429)throw new Error('the flight lookup limit was reached for now');
  if(r.ok&&r.status!==204){const arr=await r.json();const f=(Array.isArray(arr)?arr:[]).find(x=>x.departure?.airport?.iata&&x.arrival?.airport?.iata);
   if(f){const t=(e,k)=>e?.[k]?.utc||e?.[k+'Utc']||null,ap=a=>({iata:a.iata,city:a.municipalityName||a.shortName||a.name,lat:a.location?.lat,lon:a.location?.lon});
    hit={from:ap(f.departure.airport),to:ap(f.arrival.airport),dep:t(f.departure,'scheduledTime')||t(f.departure,'revisedTime'),arr:t(f.arrival,'scheduledTime')||t(f.arrival,'revisedTime'),
     airline:f.airline?.name||'',ac:f.aircraft?.model||'',term:f.departure.terminal||'',gate:f.departure.gate||'',status:f.status&&f.status!=='Unknown'?f.status:'',mi:f.greatCircleDistance?.mile||0}}}
 }catch(e){if(/key|limit/.test(e.message))throw e}
 fnCache[ck]=hit;if(!hit)fnCache[ck+'#t']=Date.now();S.set('gp-fn',fnCache);return hit}

/* ---------- geocoding (HERE first, then OpenStreetMap), cached in this browser ---------- */
const geoCache=S.get('gp-geo',{});let lastNom=0;
const isVirtual=s=>/https?:\/\/|zoom\.us|meet\.google|teams\.microsoft|webex|\b(virtual|online|remote|phone|tbd|tba)\b/i.test(s);
async function geocode(q,home){
 if(q in geoCache)return geoCache[q];
 let hit=null;
 if(CFG.hereKey){try{const r=await fetch(`https://geocode.search.hereapi.com/v1/geocode?q=${encodeURIComponent(q)}&at=${home.lat},${home.lon}&limit=1&lang=en-US&apiKey=${encodeURIComponent(CFG.hereKey)}`);
  if(r.ok){const it=(await r.json()).items?.[0];if(it)hit=[it.position.lat,it.position.lng,it.address?.city||it.address?.county||'']}}catch(e){}}
 if(!hit){try{const w=1100-(Date.now()-lastNom);if(w>0)await sleep(w);lastNom=Date.now();
  const r=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&addressdetails=1&q=${encodeURIComponent(q)}`);
  if(r.ok){const it=(await r.json())[0];if(it){const a=it.address||{};hit=[+it.lat,+it.lon,a.city||a.town||a.village||a.county||'']}}}catch(e){}}
 geoCache[q]=hit||0;S.set('gp-geo',geoCache);return hit;
}

/* ---------- Google sign-in and reading ---------- */
let token=null,tokenExp=0;
async function getToken(){
 if(token&&Date.now()<tokenExp-60000)return token;
 if(!CFG.googleClientId)throw new Error('This site has no Google client ID yet.');
 if(!window.google?.accounts?.oauth2)await loadScript('https://accounts.google.com/gsi/client');
 return new Promise((ok,no)=>{
  const tc=google.accounts.oauth2.initTokenClient({client_id:CFG.googleClientId,scope:SCOPE,
   callback:r=>{if(r.error||!r.access_token)return no(new Error(/access_denied|unauthorized|admin_policy/.test(r.error||'')?'This Google account isn\'t invited to the preview yet. The demo missions show everything the site can do.':(r.error_description||'Google sign-in was cancelled.')));
    if(google.accounts.oauth2.hasGrantedAllScopes&&!google.accounts.oauth2.hasGrantedAllScopes(r,SCOPE))return no(new Error('Calendar access was not granted.'));
    token=r.access_token;tokenExp=Date.now()+(+r.expires_in||3600)*1000;ok(token)},
   error_callback:e=>no(new Error(e?.type==='popup_closed'?'The Google window was closed.':'Google sign-in failed.'))});
  tc.requestAccessToken({prompt:S.get('gp-consented',false)?'':'consent'});
 });
}
async function gget(path,params){const t=await getToken();const u=new URL(GAPI+path);for(const [k,v] of Object.entries(params||{}))u.searchParams.set(k,v);
 const r=await fetch(u,{headers:{Authorization:'Bearer '+t}});if(!r.ok)throw new Error('Google Calendar '+r.status+(r.status===403?' (is the Calendar API enabled?)':''));return r.json()}
async function listCalendars(){const d=await gget('/users/me/calendarList',{minAccessRole:'reader',maxResults:'250'});
 return (d.items||[]).map(c=>({id:c.id,name:c.summaryOverride||c.summary,primary:!!c.primary,color:c.backgroundColor,on:!!c.primary||(!!c.selected&&!/#(holiday|contacts|weeknum)@|addressbook#/.test(c.id))}))}
async function listEvents(calId,from,to){const out=[];let pageToken='';
 do{const d=await gget('/calendars/'+encodeURIComponent(calId)+'/events',{timeMin:from.toISOString(),timeMax:to.toISOString(),singleEvents:'true',orderBy:'startTime',maxResults:'2500',
   fields:'items(id,summary,location,description,start,end,status,htmlLink,eventType,attendees(self,responseStatus),organizer(self)),nextPageToken',...(pageToken?{pageToken}:{})});
  out.push(...(d.items||[]));pageToken=d.nextPageToken||''}while(pageToken&&out.length<5000);
 return out}

/* ---------- calendar files (.ics from Apple, Outlook, Proton, Fastmail...): read here, never uploaded ---------- */
const WINTZ={'eastern standard time':'America/New_York','us eastern standard time':'America/New_York','central standard time':'America/Chicago','mountain standard time':'America/Denver','us mountain standard time':'America/Phoenix',
 'pacific standard time':'America/Los_Angeles','alaskan standard time':'America/Anchorage','hawaiian standard time':'Pacific/Honolulu','atlantic standard time':'America/Halifax','gmt standard time':'Europe/London','greenwich standard time':'Atlantic/Reykjavik',
 'w. europe standard time':'Europe/Berlin','romance standard time':'Europe/Paris','central europe standard time':'Europe/Budapest','central european standard time':'Europe/Warsaw','e. europe standard time':'Europe/Bucharest','gtb standard time':'Europe/Athens',
 'fle standard time':'Europe/Helsinki','russian standard time':'Europe/Moscow','israel standard time':'Asia/Jerusalem','arabian standard time':'Asia/Dubai','india standard time':'Asia/Kolkata','china standard time':'Asia/Shanghai','singapore standard time':'Asia/Singapore',
 'tokyo standard time':'Asia/Tokyo','korea standard time':'Asia/Seoul','aus eastern standard time':'Australia/Sydney','e. australia standard time':'Australia/Brisbane','new zealand standard time':'Pacific/Auckland','sa pacific standard time':'America/Bogota',
 'e. south america standard time':'America/Sao_Paulo','argentina standard time':'America/Argentina/Buenos_Aires','central standard time (mexico)':'America/Mexico_City','utc':'UTC','coordinated universal time':'UTC'};
const tzOk={};
function zone(tz){if(!tz)return null;tz=tz.replace(/^"|"$/g,'').replace(/^\/[^/]+\/[^/]+\//,''); // strip "/mozilla.org/20050126_1/" style prefixes
 const z=WINTZ[tz.toLowerCase()]||tz;if(z in tzOk)return tzOk[z];try{new Intl.DateTimeFormat('en-US',{timeZone:z});tzOk[z]=z}catch(e){tzOk[z]=null}return tzOk[z]}
// wall clock (y,m,d,h,mi as a UTC Date) in a time zone -> the real instant
function wallToMs(w,tz){if(!tz)return new Date(w.getUTCFullYear(),w.getUTCMonth(),w.getUTCDate(),w.getUTCHours(),w.getUTCMinutes()).getTime(); // floating: this browser's time
 if(tz==='UTC')return +w;
 const f=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'});
 const off=t=>{const o=Object.fromEntries(f.formatToParts(new Date(t)).map(x=>[x.type,x.value]));return Date.UTC(+o.year,o.month-1,+o.day,+o.hour%24,+o.minute)-Math.floor(t/6e4)*6e4};
 let t=+w-off(+w);t=+w-off(t);return t}
function icsDate(v,params){const m=v.match(/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)?(Z)?)?/);if(!m)return null;
 const w=new Date(Date.UTC(+m[1],m[2]-1,+m[3],+(m[4]||0),+(m[5]||0)));
 if(!m[4]||params.VALUE==='DATE')return {allDay:1,w,tz:null};
 return {w,tz:m[7]?'UTC':zone(params.TZID)}}
const ymd=w=>`${w.getUTCFullYear()}-${pad(w.getUTCMonth()+1)}-${pad(w.getUTCDate())}`;
function durMs(v){const m=(v||'').match(/^([+-])?P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/);if(!m)return null;
 return (m[1]==='-'?-1:1)*((+m[2]||0)*6048e5+(+m[3]||0)*864e5+(+m[4]||0)*36e5+(+m[5]||0)*6e4+(+m[6]||0)*1e3)}
const unesc=s=>s.replace(/\\([nN])/g,'\n').replace(/\\([,;\\])/g,'$1');
function parseIcs(text){
 const lines=text.replace(/\r\n?/g,'\n').replace(/\n[ \t]/g,'').split('\n'),out=[],calName=[];let ev=null,depth=0;
 for(const ln of lines){
  if(/^BEGIN:VEVENT$/i.test(ln)){ev={p:{}};depth=0;continue}
  if(/^END:VEVENT$/i.test(ln)){if(ev)out.push(ev);ev=null;continue}
  const c=ln.indexOf(':');if(c<0)continue;
  let head=ln.slice(0,c),val=ln.slice(c+1);
  // a colon inside a quoted parameter (TZID="..:..") belongs to the head
  while((head.match(/"/g)||[]).length%2){const n=val.indexOf(':');if(n<0)break;head+=':'+val.slice(0,n);val=val.slice(n+1)}
  const [name,...ps]=head.split(';'),key=name.toUpperCase(),params={};for(const x of ps){const i=x.indexOf('=');if(i>0)params[x.slice(0,i).toUpperCase()]=x.slice(i+1).replace(/^"|"$/g,'')}
  if(!ev){if(key==='X-WR-CALNAME')calName.push(unesc(val));continue}
  if(/^BEGIN:/i.test(ln)){depth++;continue}if(/^END:/i.test(ln)){depth--;continue}if(depth)continue; // skip VALARM inside events
  if(key==='EXDATE'||key==='RDATE')(ev.p[key]||(ev.p[key]=[])).push(...val.split(',').map(v=>[v,params]));
  else if(!(key in ev.p))ev.p[key]=[val,params];
 }
 return {events:out,name:calName[0]||''};
}
const DOW=['SU','MO','TU','WE','TH','FR','SA'];
// every start of a repeating event inside [lo,hi), as wall-clock Dates
function expand(start,rule,lo,hi){
 const r=Object.fromEntries(rule.split(';').map(x=>x.split('=')).map(([k,v])=>[k.toUpperCase(),v||'']));
 const f=r.FREQ,iv=Math.max(1,+r.INTERVAL||1),count=+r.COUNT||0,until=r.UNTIL?icsDate(r.UNTIL,{}):null,untilW=until?(until.tz==='UTC'?null:until.w):null,untilMs=until&&until.tz==='UTC'?+until.w:null;
 const byday=(r.BYDAY||'').split(',').filter(Boolean).map(x=>{const m=x.match(/^([+-]?\d+)?([A-Z]{2})$/i);return m?{n:+m[1]||0,d:DOW.indexOf(m[2].toUpperCase())}:null}).filter(Boolean);
 const bymd=(r.BYMONTHDAY||'').split(',').filter(Boolean).map(Number),bymo=(r.BYMONTH||'').split(',').filter(Boolean).map(Number);
 const hms=[start.getUTCHours(),start.getUTCMinutes()],out=[];let n=0,guard=0;
 const at=(y,mo,d)=>new Date(Date.UTC(y,mo,d,...hms));
 const nth=(y,mo,b)=>{const days=[];const last=new Date(Date.UTC(y,mo+1,0)).getUTCDate();for(let d=1;d<=last;d++)if(new Date(Date.UTC(y,mo,d)).getUTCDay()===b.d)days.push(d);
  return b.n?[days[b.n>0?b.n-1:days.length+b.n]].filter(Boolean):days};
 const push=w=>{if(w<start)return true;if(untilW&&w>untilW)return false;if(untilMs!=null&&+w-36e5*14>untilMs)return false;if(count&&n>=count)return false;n++;if(w>=lo&&w<hi)out.push(w);return w<hi};
 let y=start.getUTCFullYear(),mo=start.getUTCMonth(),d0=start.getUTCDate();
 for(let i=0;guard++<5000;i++){let cand=[];
  if(f==='DAILY')cand=[at(y,mo,d0+i*iv)];
  else if(f==='WEEKLY'){const ws=at(y,mo,d0-start.getUTCDay()+i*7*iv);const ds=byday.length?byday.map(b=>b.d):[start.getUTCDay()];
   cand=ds.sort((a,b)=>a-b).map(d=>at(ws.getUTCFullYear(),ws.getUTCMonth(),ws.getUTCDate()+d))}
  else if(f==='MONTHLY'){const m=new Date(Date.UTC(y,mo+i*iv,1)),Y=m.getUTCFullYear(),M=m.getUTCMonth(),last=new Date(Date.UTC(Y,M+1,0)).getUTCDate();
   if(byday.length)cand=byday.flatMap(b=>nth(Y,M,b)).map(d=>at(Y,M,d));
   else cand=(bymd.length?bymd:[d0]).map(d=>d<0?last+1+d:d).filter(d=>d>=1&&d<=last).map(d=>at(Y,M,d))}
  else if(f==='YEARLY'){const Y=y+i*iv,ms=bymo.length?bymo.map(x=>x-1):[mo];
   cand=ms.flatMap(M=>byday.length?byday.flatMap(b=>nth(Y,M,b)).map(d=>at(Y,M,d)):[at(Y,M,d0)].filter(w=>w.getUTCMonth()===M))}
  else return out;
  cand.sort((a,b)=>a-b);let go=true;for(const w of cand)if(!push(w)){go=false;break}
  if(!go)break}
 return out}
async function importIcs(files,progress){
 const now=new Date(),lo=new Date(Date.UTC(now.getFullYear(),0,1)),hi=new Date(Date.UTC(now.getFullYear()+2,0,1)); // same window as Google: this year and next
 const evs=[],names=[];
 for(const file of files){
  progress(`Reading ${file.name}…`);const text=await file.text();
  if(!/BEGIN:VCALENDAR/i.test(text))throw new Error(`${file.name} is not a calendar file. Export an .ics file from your calendar app.`);
  const {events,name}=parseIcs(text),label=name||file.name.replace(/\.(ics|ical|ifb|icalendar)$/i,''),cal={id:'file:'+label,name:label,file:1};names.push(label);
  const moved={};for(const e of events)if(e.p['RECURRENCE-ID']){const r=icsDate(...e.p['RECURRENCE-ID']);if(r)moved[(e.p.UID||[''])[0]+'|'+wallToMs(r.w,r.tz)]=1}
  for(const e of events){const P=k=>e.p[k]?e.p[k][0]:'';
   const st=e.p.DTSTART&&icsDate(...e.p.DTSTART);if(!st)continue;
   let len;const en=e.p.DTEND&&icsDate(...e.p.DTEND),du=durMs(P('DURATION'));
   len=en?(st.allDay?en.w-st.w:wallToMs(en.w,en.tz)-wallToMs(st.w,st.tz)):du!=null?du:st.allDay?864e5:0;
   const uid=P('UID')||hash(P('SUMMARY')+P('DTSTART')),geo=(P('GEO').match(/^(-?[\d.]+)[;,](-?[\d.]+)$/)||(e.p['X-APPLE-STRUCTURED-LOCATION']||[''])[0].match(/geo:(-?[\d.]+),(-?[\d.]+)/));
   const base={summary:unesc(P('SUMMARY')),location:unesc(P('LOCATION')).replace(/\s*\n+\s*/g,', '),description:unesc(P('DESCRIPTION')),status:/cancel/i.test(P('STATUS'))?'cancelled':'confirmed',
    htmlLink:/^https?:\/\//.test(P('URL'))?P('URL'):'',...(geo?{geo:[+geo[1],+geo[2]]}:{})};
   let starts=[st.w];
   if(e.p.RRULE&&!e.p['RECURRENCE-ID']){starts=expand(st.w,P('RRULE'),new Date(+lo-864e5*400),hi);
    for(const [v,pr] of e.p.RDATE||[]){const r=icsDate(v,{...e.p.DTSTART[1],...pr});if(r)starts.push(r.w)}
    const ex=new Set((e.p.EXDATE||[]).map(([v,pr])=>{const r=icsDate(v,{...e.p.DTSTART[1],...pr});return r?(st.allDay?ymd(r.w):wallToMs(r.w,r.tz)):null}));
    starts=starts.filter(w=>!ex.has(st.allDay?ymd(w):wallToMs(w,st.tz))&&!moved[uid+'|'+wallToMs(w,st.tz)])}
   for(const w of starts){
    const ms=st.allDay?0:wallToMs(w,st.tz);if(st.allDay?(w<lo||w>=hi):(ms<+lo-864e5||ms>=+hi))continue;
    const ev={...base,id:uid+'|'+(st.allDay?ymd(w):ms)};
    if(st.allDay){const e2=new Date(+w+Math.max(len,864e5));ev.start={date:ymd(w)};ev.end={date:ymd(e2)}}
    else{ev.start={dateTime:new Date(ms).toISOString()};ev.end={dateTime:new Date(ms+Math.max(len,0)).toISOString()}}
    evs.push([cal,ev]);if(evs.length>=8000)break}
  }
 }
 if(!evs.length)throw new Error(`No events from ${now.getFullYear()} or ${now.getFullYear()+1} in ${files.length>1?'those files':'that file'}.`);
 progress(`Found ${evs.length} events. Building missions…`);
 return build(evs,progress,{src:'file',files:names});
}

/* ---------- Outlook / Microsoft 365 (sign-in with PKCE in a popup, read only through Microsoft Graph) ---------- */
const MS_AUTH='https://login.microsoftonline.com/common/oauth2/v2.0',MS_SCOPE='https://graph.microsoft.com/Calendars.Read',GRAPH='https://graph.microsoft.com/v1.0';
const msRedirect=()=>new URL('ms-auth.html',location.href.split(/[?#]/)[0].replace(/[^/]*$/,'')).href;
let msToken=null,msExp=0;
const b64u=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function msGetToken(){
 if(msToken&&Date.now()<msExp-60000)return msToken;
 if(!CFG.microsoftClientId)throw new Error('This site has no Microsoft client ID yet.');
 const verifier=b64u(crypto.getRandomValues(new Uint8Array(32))),state=b64u(crypto.getRandomValues(new Uint8Array(16)));
 const challenge=b64u(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier)));
 const u=new URL(MS_AUTH+'/authorize');
 for(const [k,v] of Object.entries({client_id:CFG.microsoftClientId,response_type:'code',redirect_uri:msRedirect(),response_mode:'query',scope:MS_SCOPE,state,code_challenge:challenge,code_challenge_method:'S256',prompt:'select_account'}))u.searchParams.set(k,v);
 const w=window.open(u.href,'gp-ms','width=520,height=680');if(!w)throw new Error('Your browser blocked the Microsoft sign-in window. Allow pop-ups for this site and try again.');
 const q=await new Promise((ok,no)=>{
  const done=e=>{if(e.origin!==location.origin||!e.data||e.data.gpMs===undefined)return;cleanup();ok(new URLSearchParams(e.data.gpMs))};
  const t=setInterval(()=>{if(w.closed){cleanup();no(new Error('The Microsoft window was closed.'))}},600);
  function cleanup(){clearInterval(t);removeEventListener('message',done)}
  addEventListener('message',done)});
 if(q.get('state')!==state)throw new Error('Microsoft sign-in could not be verified. Try again.');
 if(q.get('error'))throw new Error(/consent_required|admin/.test(q.get('error')+q.get('error_description'))?'Your organization needs an admin to approve calendar access. A personal Microsoft account or a calendar file works right away.':q.get('error')==='access_denied'?'Calendar access was not granted.':(q.get('error_description')||'Microsoft sign-in failed.').split('\n')[0].replace(/^AADSTS\d+:\s*/,''));
 const r=await fetch(MS_AUTH+'/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},
  body:new URLSearchParams({client_id:CFG.microsoftClientId,grant_type:'authorization_code',code:q.get('code'),redirect_uri:msRedirect(),code_verifier:verifier,scope:MS_SCOPE})});
 const j=await r.json().catch(()=>({}));if(!r.ok||!j.access_token)throw new Error((j.error_description||'Microsoft sign-in failed.').split('\n')[0].replace(/^AADSTS\d+:\s*/,''));
 msToken=j.access_token;msExp=Date.now()+(+j.expires_in||3600)*1000;return msToken}
async function mget(url){const t=await msGetToken();const r=await fetch(url.startsWith('http')?url:GRAPH+url,{headers:{Authorization:'Bearer '+t,Prefer:'outlook.timezone="UTC"'}});
 if(r.status===401){msToken=null;throw new Error('Your Microsoft sign-in expired. Try again.')}
 if(!r.ok)throw new Error('Outlook said '+r.status+'. Try again in a minute.');return r.json()}
async function syncOutlook(progress){
 const now=new Date(),from=new Date(now.getFullYear(),0,1),to=new Date(now.getFullYear()+2,0,1);
 progress('Signing in to Microsoft…');await msGetToken();
 progress('Reading your calendars…');
 const d=await mget('/me/calendars?$top=100&$select=id,name,hexColor,isDefaultCalendar');
 let cals=(d.value||[]).map(c=>({id:'ms:'+c.id,raw:c.id,name:c.name,primary:!!c.isDefaultCalendar,color:/^#[0-9a-f]{6}$/i.test(c.hexColor||'')?c.hexColor:'',on:!!c.isDefaultCalendar||!/^(birthdays|united states holidays|.* holidays)$/i.test(c.name)}));
 const saved=S.get('gp-cals',null);if(saved&&cals.some(c=>saved.includes(c.id)))cals=cals.map(c=>({...c,on:saved.includes(c.id)}));
 S.set('gp-cal-list',cals.map(({raw,...c})=>c));
 const evs=[];
 for(const c of cals.filter(c=>c.on)){progress(`Reading ${c.name}…`);
  let next=`/me/calendars/${encodeURIComponent(c.raw)}/calendarView?startDateTime=${from.toISOString()}&endDateTime=${to.toISOString()}&$top=500&$select=id,subject,location,start,end,isAllDay,isCancelled,responseStatus,isOrganizer,webLink,bodyPreview,showAs`;
  while(next&&evs.length<8000){const p=await mget(next);
   for(const e of p.value||[]){const z=s=>s&&!/Z$|[+-]\d\d:\d\d$/.test(s)?s+'Z':s,loc=e.location||{},a=loc.address||{},co=loc.coordinates||{};
    const addr=[a.street,a.city,a.state,a.countryOrRegion].filter(Boolean).join(', '),place=[loc.displayName,addr].filter(Boolean).filter((x,i,arr)=>!(i&&arr[0].includes(x))).join(', ');
    evs.push([c,{id:e.id,summary:e.subject||'',location:place,description:e.bodyPreview||'',status:e.isCancelled?'cancelled':'confirmed',htmlLink:e.webLink||'',
     start:e.isAllDay?{date:e.start.dateTime.slice(0,10)}:{dateTime:z(e.start.dateTime)},end:e.isAllDay?{date:e.end.dateTime.slice(0,10)}:{dateTime:z(e.end.dateTime)},
     attendees:e.responseStatus?.response==='declined'?[{self:true,responseStatus:'declined'}]:[],organizer:{self:!!e.isOrganizer},
     ...(isFinite(co.latitude)&&isFinite(co.longitude)&&(co.latitude||co.longitude)?{geo:[co.latitude,co.longitude]}:{})}])}
   next=p['@odata.nextLink']||''}}
 return build(evs,progress,{src:'outlook'});
}

/* ---------- sync: events -> missions ---------- */
async function sync(progress){
 const now=new Date();
 const from=new Date(now.getFullYear(),0,1),to=new Date(now.getFullYear()+2,0,1); // this year and next, January to December
 progress('Signing in to Google…');await getToken();S.set('gp-consented',true);
 progress('Reading your calendars…');
 let cals=await listCalendars();const saved=S.get('gp-cals',null);if(saved&&cals.some(c=>saved.includes(c.id)))cals=cals.map(c=>({...c,on:saved.includes(c.id)}));S.set('gp-cal-list',cals);
 const evs=[];for(const c of cals.filter(c=>c.on)){progress(`Reading ${c.name}…`);for(const e of await listEvents(c.id,from,to))evs.push([c,e])}
 return build(evs,progress,{src:'google'});
}
async function build(evs,progress,meta){
 const home=S.get('mm-me',null)||MM.home;
 await airports();
 const missions=[],usedAir={},cities=[],seenCity=[...MM.cities];let skipped=0,n=0;const fctx={home:homeAir(home),last:null};
 evs.sort((a,b)=>new Date(a[1].start?.dateTime||a[1].start?.date)-new Date(b[1].start?.dateTime||b[1].start?.date));
 for(const [c,e] of evs){n++;
  if(e.status==='cancelled'||['workingLocation','outOfOffice','focusTime','birthday'].includes(e.eventType))continue;
  if((e.attendees||[]).some(a=>a.self&&a.responseStatus==='declined'))continue;
  const allDay=!e.start?.dateTime,start=allDay?new Date(e.start.date+'T09:00'):new Date(e.start.dateTime);
  const end=allDay?new Date(e.end.date+'T00:00'):new Date(e.end.dateTime);
  const len=Math.max(.25,(end-start)/3600e3),summary=(e.summary||'Busy').trim();
  const base={id:'g'+hash(c.id+'|'+e.id),at:localAt(start),len:+len.toFixed(2),orig:summary,link:e.htmlLink||''};
  let fl=flightOf({...e,summary,startMs:+start},fctx),fx=null;const no=flightNo(summary);
  const why=fl||no?flightMine(c,e,summary,no):'';
  if(no&&!why&&canLookup()){progress(`Looking up flight ${no}…`);
   try{const x=await lookupFlight(no,localAt(start).slice(0,10));
    if(x&&x.from.iata&&x.to.iata){for(const a of [x.from,x.to])if(!AIR[a.iata]&&isFinite(a.lat))AIR[a.iata]=[a.city,a.city,a.lat,a.lon,2];
     if(AIR[x.from.iata]&&AIR[x.to.iata]){fl=[x.from.iata,x.to.iata];fx={no,air:x.airline,ac:x.ac,term:x.term,gate:x.gate,st:x.status,v:1};
      if(x.dep&&x.arr){const d=new Date(x.dep.replace(' ','T')),a=new Date(x.arr.replace(' ','T'));if(a>d){base.at=localAt(d);base.len=+((a-d)/3600e3).toFixed(2)}}}}}
   catch(er){progress('Flight lookup: '+er.message+'. Using the calendar text.');await sleep(1200)}}
  else if(no)fx={no};
  if(!fl&&no&&why&&why!=='no confirmation number')continue; // someone else's flight we could not place
  if(fl&&!why)fctx.last={to:fl[1],t:+end};
  if(fl){for(const k of fl){const v=AIR[k];usedAir[k]={n:k,city:v[1],lat:v[2],lon:v[3]}}
   const w=write({summary,place:AIR[fl[1]][1],start,len,allDay});
   missions.push({...base,flight:fl,...(fx?{fx}:{}),...(why?{other:1,why}:{}),type:'travel',icon:'plane',main:1,mono:'✈',title:w.type==='travel'?w.title:'Wheels Up',brief:`Wheels up to ${AIR[fl[1]][1]}. Clear security early, the gate closes 15 minutes before departure.`});continue}
  const loc=(e.location||'').trim();
  if(!loc||isVirtual(loc)){skipped++;continue}
  progress(`Finding places… ${n} of ${evs.length}`);
  const g=await geocode(loc,home)||(e.geo?[e.geo[0],e.geo[1],'']:null);if(!g){skipped++;continue}
  const parts=loc.split(',').map(s=>s.trim()).filter(Boolean),city=g[2]||'';
  const place=parts[0]+(city&&parts[0]!==city?', '+city:'');
  if(city&&!seenCity.some(x=>miles({lat:x[1],lon:x[2]},{lat:g[0],lon:g[1]})<40)){const row=[city,g[0],g[1]];cities.push(row);seenCity.push(row)}
  const w=write({summary,place,start,len,allDay});
  missions.push({...base,...w,mono:w.type[0].toUpperCase(),place,lat:g[0],lon:g[1]});
  if(fctx.last&&+start>fctx.last.t&&isFinite(home.lat)&&miles(home,{lat:g[0],lon:g[1]})<60)fctx.last=null; // back home
 }
 const data={v:PARSER,...meta,missions,airports:usedAir,cities,synced:Date.now(),skipped,total:evs.length};
 if(S.get('gp-ai-on',false)&&S.get('gp-ai-key',''))try{await aiWrite(data,progress)}catch(e){progress('Claude could not write missions ('+e.message+'). Using the built-in writer.');await sleep(1500)}
 S.set('gp-cal',data);S.set('gp-cal-mode','mine');return data;
}

/* ---------- Claude mission writer (optional, uses your own API key) ---------- */
const AI_SYS=`You write mission cards for a personal calendar styled like an original open-world action game map.
For each calendar event, write:
- title: 2 to 4 words, Title Case, punchy and playful, like a game mission name.
- brief: one or two short sentences, at most 140 characters, second person, present tense. Mention the place or time naturally.
- type: date (romantic plans), work, fit (exercise, sports you play, health), social (friends, food, fun, errands) or travel.
- icon: the single best icon name from the list provided.
- main: true for big moments (flights, dates, interviews, pitches, concerts, birthdays, weddings, games), false for routine ones.
Rules: never include any person's name, initials or contact details, even if the event has them; say "your date", "the crew", "your manager" and so on. Never mention any real video game, game studio or game character. Keep it fun and clean: no crime, violence or weapons.`;
async function aiWrite(data,progress){
 const key=S.get('gp-ai-key','');if(!key)throw new Error('no API key');
 const aiCache=S.get('gp-ai',{});const todo=data.missions.filter(m=>!m.flight&&!aiCache[hash(m.orig+'|'+m.place)]);
 if(todo.length){
  progress('Loading Claude…');
  const {default:Anthropic}=await import(SDK_URL);
  const client=new Anthropic({apiKey:key,dangerouslyAllowBrowser:true});
  const schema={type:'object',additionalProperties:false,required:['missions'],properties:{missions:{type:'array',items:{type:'object',additionalProperties:false,required:['id','title','brief','type','icon','main'],
   properties:{id:{type:'string'},title:{type:'string'},brief:{type:'string'},type:{type:'string',enum:TYPES},icon:{type:'string',enum:ICONS.names},main:{type:'boolean'}}}}}};
  for(let i=0;i<todo.length;i+=40){const batch=todo.slice(i,i+40);progress(`Claude is writing missions… ${Math.min(i+40,todo.length)} of ${todo.length}`);
   const events=batch.map(m=>{const d=new Date(m.at);return {id:m.id,event:m.orig,place:m.place,when:d.toLocaleString('en-US',{weekday:'long',hour:'numeric',minute:'2-digit'}),hours:m.len}});
   const res=await client.beta.messages.create({model:MODEL,max_tokens:16000,betas:['server-side-fallback-2026-07-01'],fallbacks:'default',
    system:AI_SYS,output_config:{effort:'low',format:{type:'json_schema',schema}},
    messages:[{role:'user',content:'Write a mission for each of these calendar events:\n'+JSON.stringify(events)}]});
   if(res.stop_reason==='refusal'||res.stop_reason==='max_tokens')throw new Error('Claude stopped early ('+res.stop_reason+')');
   const txt=res.content.filter(b=>b.type==='text').map(b=>b.text).join('');
   let out;try{out=JSON.parse(txt).missions}catch(e){throw new Error('Claude sent back something unreadable')}
   const byId=Object.fromEntries(batch.map(m=>[m.id,m]));
   for(const o of out||[]){const m=byId[o.id];if(!m||!TYPES.includes(o.type))continue;
    aiCache[hash(m.orig+'|'+m.place)]={title:String(o.title).slice(0,40),brief:String(o.brief).slice(0,220),type:o.type,icon:ICONS.names.includes(o.icon)?o.icon:m.icon,main:!!o.main}}
   S.set('gp-ai',aiCache)}
 }
 for(const m of data.missions){const a=!m.flight&&aiCache[hash(m.orig+'|'+m.place)];if(a){Object.assign(m,a,{mono:a.type[0].toUpperCase(),ai:1})}}
 data.ai=1;
}

/* ---------- panel ---------- */
function ui(){
 const note=document.getElementById('note');if(!note)return;
 const set=()=>{note.innerHTML=CAL.source==='mine'
  ?`<span><b>${{file:'Your calendar file',outlook:'Your Outlook calendar'}[CAL.src]||'Your Google Calendar'}</b> · ${CAL.src==='file'?'loaded':'synced'} ${ago(CAL.synced)}${CAL.stale?`<br><em class="stale">${CAL.src==='file'?'Upload your file again to get the latest mission writer.':'Your whole year can load now. Sync to update.'}</em>`:''}</span><button id="calGo" type="button">Calendar</button>`
  :`<span><b>You're viewing demo missions.</b> The names are made up, the map is real. Connect Google or Outlook, or upload an .ics file from Apple Calendar.</span><button id="calGo" type="button">Connect a calendar</button>`;
  note.querySelector('#calGo').onclick=()=>toggle(true)};
 set();
 const p=document.createElement('div');p.id='calp';p.setAttribute('role','dialog');p.setAttribute('aria-label','Calendar');
 document.getElementById('app').appendChild(p);
 const draw=()=>{const cals=S.get('gp-cal-list',[]),c=S.get('gp-cal',null),fcals=S.get('gp-flt-cals',null),ov=S.get('gp-flt',{}),
  left=(c&&c.missions||[]).filter(m=>m.flight&&!(m.id in ov?ov[m.id]:!m.other)),ai=S.get('gp-ai-on',false),hasKey=!!S.get('gp-ai-key','');
  p.innerHTML=`<div class="ch"><b>Calendar</b><button class="x" id="calX" aria-label="Close">✕</button></div>
  <div class="cs" role="radiogroup" aria-label="Missions from"><button id="calDemo" role="radio" aria-checked="${CAL.source==='demo'}">Demo missions</button><button id="calMine" role="radio" aria-checked="${CAL.source==='mine'}">My calendar</button></div>
  ${CFG.googleClientId||CFG.microsoftClientId?`<div class="cg">${CFG.googleClientId?`<button class="pri" id="calSync">${c&&(c.src||'google')==='google'?'Sync Google':'Connect Google'}</button>`:''}${CFG.microsoftClientId?`<button class="pri ms" id="calMs">${c&&c.src==='outlook'?'Sync Outlook':'Connect Outlook'}</button>`:''}</div>`:''}
  <div class="cu" id="calDrop"><button class="up" id="calFile" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4m0 0-5 5m5-5 5 5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>${c&&c.src==='file'?'Upload a newer .ics file':'Upload a calendar file (.ics)'}</button>
   <input type="file" id="calIcs" accept=".ics,.ical,.ifb,.icalendar,text/calendar" multiple hidden>
   <p class="cm">Apple, Outlook, Proton, Fastmail or any app that exports .ics. You can also drop the file anywhere on the map.</p>
   <details class="chow"><summary>How do I export one?</summary><ul>
    <li><b>Apple Calendar (Mac):</b> select a calendar, then File › Export › Export…</li>
    <li><b>Outlook (Windows):</b> open Calendar, then File › Save Calendar, and choose Whole calendar under More Options.</li>
    <li><b>Outlook (web or new Outlook):</b> Settings › Calendar › Shared calendars › Publish a calendar, then download the ICS link.</li>
    <li><b>iPhone only:</b> turn on iCloud Calendars, then export from icloud.com/calendar on a computer.</li></ul></details></div>
  <p class="cm">${c?'':CFG.googleClientId?`<b>Private preview:</b> Google sign-in is invite only for now. ${CFG.microsoftClientId?'Outlook and calendar files work':'Calendar files work'} for everyone. `:''}Read only: your events stay in this browser, and files are never uploaded.${c?` ${c.src==='file'?`Loaded ${esc((c.files||[]).join(', '))}`:`Last ${c.src==='outlook'?'Outlook':'Google'} sync`} ${ago(c.synced)}: ${c.missions.length} missions${c.skipped?`, ${c.skipped} events with no place were left off the map`:''}.`:''}</p>
  ${cals.length?`<fieldset class="cl"><legend>Calendars to read</legend>${cals.map(k=>`<div class="clr"><label><input type="checkbox" value="${esc(k.id)}" ${k.on?'checked':''}><i style="background:${/^#[0-9a-f]{3,8}$/i.test(k.color||'')?k.color:'#888'}"></i>${esc(k.name)}</label><label class="cfl" title="Count flights from this calendar as yours"><input type="checkbox" data-fl="${esc(k.id)}" ${(fcals?fcals.includes(k.id):k.primary)?'checked':''}> my flights</label></div>`).join('')}</fieldset>`:''}
  <fieldset class="cy"><legend>Your flights only</legend>
   <p class="cm">A flight counts when it is on a calendar marked "my flights" and has a flight number or confirmation number, or came from your Gmail. Add your name as it appears on tickets so trips booked for someone else are left out.</p>
   <input id="calName" autocomplete="off" value="${esc(S.get('gp-my-name',''))}" placeholder="Your name on tickets (optional)" aria-label="Your name on tickets">
   ${left.length?`<details><summary>${left.length} flight${left.length>1?'s':''} not counted</summary><ul>${left.map(m=>`<li><span><b>${esc(CAL.priv()?'Flight':m.orig)}</b> ${esc(m.at.slice(0,10))} · ${esc(m.flight.join(' → '))}<br><em>${esc(m.why||'you marked it not yours')}</em></span><button data-mine="${esc(m.id)}">I was on it</button></li>`).join('')}</ul></details>`:''}
  </fieldset>
  <fieldset class="cw"><legend>Mission writer</legend>
   <label><input type="radio" name="cwr" value="0" ${ai?'':'checked'}> Built-in: instant and private</label>
   <label><input type="radio" name="cwr" value="1" ${ai?'checked':''}> Claude: richer titles and briefs</label>
   <div class="ck" ${ai?'':'hidden'}><input id="calKey" type="password" placeholder="${hasKey?'API key saved in this browser':'Anthropic API key'}" autocomplete="off" aria-label="Anthropic API key">
   <p class="cm">Your key stays in this browser. Event titles, places and times are sent to Anthropic to write missions; Claude is told never to use anyone's name.</p>
   ${c?'<button id="calAi">Rewrite my missions with Claude</button>':''}</div></fieldset>
  ${fnProxy()?'<p class="cm cfa">✈ Flight numbers (like DL 2870) are looked up automatically when you sync, for the real airports, times and aircraft.</p>':`<fieldset class="cf"><legend>Flight lookup</legend><input id="calFn" type="password" autocomplete="off" placeholder="${S.get('gp-fn-key','')?'Key saved in this browser':'RapidAPI key for AeroDataBox (optional)'}" aria-label="AeroDataBox RapidAPI key">
   <p class="cm">Finds the real airports and times from the flight number (like DL 2870) when you sync. The key stays in this browser; only flight numbers and dates are sent.</p></fieldset>`}
  <label class="ca">Home airport <input id="calAir" maxlength="3" autocomplete="off" value="${esc(S.get('gp-home-air',''))}" placeholder="Auto" aria-label="Home airport code"></label>
  <label class="cp"><input type="checkbox" id="calPriv" ${CAL.priv()?'checked':''}> Recording mode: hide real event names and links</label>
  ${c?'<button class="dz" id="calClear">Disconnect and clear my events</button>':''}
  <p class="cm cst" aria-live="polite">${CAL.stale?'Grand Theft Agenda now reads your whole year. Click Sync now to update your missions.':''}</p><p class="cm cv">Build ${BUILD}</p>`;
  const st=t=>{p.querySelector('.cst').textContent=t||''};
  p.querySelector('#calX').onclick=()=>toggle(false);
  p.querySelector('#calDemo').onclick=()=>{if(CAL.source==='demo')return;S.set('gp-cal-mode','demo');location.reload()};
  p.querySelector('#calMine').onclick=()=>{if(CAL.source==='mine')return;if(S.get('gp-cal',null)){S.set('gp-cal-mode','mine');location.reload()}else if(CFG.googleClientId)run();else if(CFG.microsoftClientId)run(syncOutlook,'#calMs');else p.querySelector('#calIcs').click()};
  const run=async(fn=sync,id='#calSync')=>{const b=p.querySelector(id);if(b)b.disabled=true;try{const d=await fn(st);st(`Loaded ${d.missions.length} missions. Opening your map…`);setTimeout(()=>location.reload(),600)}catch(e){st(e.message);if(b)b.disabled=false}};
  p.querySelector('#calSync')&&(p.querySelector('#calSync').onclick=()=>run());
  p.querySelector('#calMs')&&(p.querySelector('#calMs').onclick=()=>run(syncOutlook,'#calMs'));
  const fi=p.querySelector('#calIcs');p.querySelector('#calFile').onclick=()=>fi.click();fi.onchange=()=>{if(fi.files.length)runFile([...fi.files])};
  p.querySelectorAll('.cl input[data-fl]').forEach(i=>i.onchange=()=>{S.set('gp-flt-cals',[...p.querySelectorAll('.cl input[data-fl]:checked')].map(x=>x.dataset.fl));st('Sync now to apply.')});
  p.querySelector('#calName').onchange=e=>{S.set('gp-my-name',e.target.value.trim());st('Sync now to apply.')};
  p.querySelectorAll('[data-mine]').forEach(b=>b.onclick=()=>{const o=S.get('gp-flt',{});o[b.dataset.mine]=1;S.set('gp-flt',o);location.reload()});
  p.querySelectorAll('.cl input:not([data-fl])').forEach(i=>i.onchange=()=>{const on=[...p.querySelectorAll('.cl input:not([data-fl]):checked')].map(x=>x.value);S.set('gp-cals',on);st('Sync now to apply.')});
  p.querySelectorAll('input[name=cwr]').forEach(i=>i.onchange=()=>{S.set('gp-ai-on',i.value==='1');p.querySelector('.ck').hidden=i.value!=='1'});
  const k=p.querySelector('#calKey');k.onchange=()=>{const v=k.value.trim();if(v){S.set('gp-ai-key',v);k.value='';k.placeholder='API key saved in this browser';st('Key saved in this browser.')}};
  p.querySelector('#calAi')&&(p.querySelector('#calAi').onclick=async e=>{e.target.disabled=true;const d=S.get('gp-cal',null);try{if(k.value.trim())k.onchange();await aiWrite(d,st);S.set('gp-cal',d);st('Done. Reloading your map…');setTimeout(()=>location.reload(),600)}catch(er){st('Claude could not write missions: '+er.message);e.target.disabled=false}});
  if(p.querySelector('#calFn'))p.querySelector('#calFn').onchange=e=>{const v=e.target.value.trim();if(v){S.set('gp-fn-key',v);e.target.value='';e.target.placeholder='Key saved in this browser';for(const k in fnCache)if(!fnCache[k])delete fnCache[k];S.set('gp-fn',fnCache);st('Flight key saved. Click Sync now to look up your flights.')}};
  p.querySelector('#calAir').onchange=e=>{const v=e.target.value.trim().toUpperCase();e.target.value=v;S.set('gp-home-air',v);st(v?`Flights with no origin will start at ${v}. Sync now to apply.`:'Home airport set to automatic. Sync now to apply.')};
  p.querySelector('#calPriv').onchange=e=>{S.set('gp-priv',e.target.checked);st(e.target.checked?'Real event names are hidden.':'Real event names are shown.')};
  p.querySelector('#calClear')&&(p.querySelector('#calClear').onclick=()=>{msToken=null;if(token&&window.google?.accounts?.oauth2)google.accounts.oauth2.revoke(token,()=>{});
   for(const x of ['gp-cal','gp-cal-list','gp-cals','gp-geo','gp-ai','gp-consented','gp-fn'])S.del(x);S.set('gp-cal-mode','demo');location.reload()});
 };
 async function runFile(files){
  files=files.filter(f=>/\.(ics|ical|ifb|icalendar)$/i.test(f.name)||f.type==='text/calendar');
  const st=t=>{const el=p.querySelector('.cst');if(el)el.textContent=t||''};
  if(!p.classList.contains('on'))toggle(true);
  if(!files.length){st('That is not a calendar file. Choose an .ics file exported from your calendar app.');return}
  p.querySelectorAll('button').forEach(b=>{if(b.id!=='calX')b.disabled=true});
  try{const d=await importIcs(files,st);st(`Loaded ${d.missions.length} missions from ${d.total} events. Opening your map…`);setTimeout(()=>location.reload(),700)}
  catch(e){st(e.message);p.querySelectorAll('button').forEach(b=>b.disabled=false)}
 }
 // drop an .ics anywhere on the page
 let dragN=0;const hasFiles=e=>[...(e.dataTransfer?.types||[])].includes('Files');
 document.addEventListener('dragenter',e=>{if(!hasFiles(e))return;dragN++;document.body.classList.add('icsdrag')});
 document.addEventListener('dragleave',e=>{if(!hasFiles(e))return;if(--dragN<=0){dragN=0;document.body.classList.remove('icsdrag')}});
 document.addEventListener('dragover',e=>{if(hasFiles(e)){e.preventDefault();e.dataTransfer.dropEffect='copy'}});
 document.addEventListener('drop',e=>{if(!hasFiles(e))return;e.preventDefault();dragN=0;document.body.classList.remove('icsdrag');runFile([...e.dataTransfer.files])});
 function toggle(on){on=on??!p.classList.contains('on');p.classList.toggle('on',on);if(on){draw();setTimeout(()=>p.querySelector('.cs [aria-checked=true]')?.focus(),30)}}
 CAL.toggle=toggle;
 if(CAL.stale)setTimeout(()=>{if(!document.getElementById('intro'))toggle(true);else{const w=setInterval(()=>{if(!document.getElementById('intro')){clearInterval(w);toggle(true)}},500)}},800);
 document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select'))return;if(e.key==='Escape'&&p.classList.contains('on')){toggle(false);e.stopImmediatePropagation()}else if((e.key==='c'||e.key==='C')&&!e.metaKey&&!e.ctrlKey)toggle()},true);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ui);else ui();
})();
