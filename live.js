// Live routing from HERE (https://developer.here.com): traffic-aware driving, bike, walk and public transit.
// The key in config.js is public by design: it only works from the trusted domains set in the HERE portal.
(function(){
const A='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
// HERE flexible polyline -> [[lon,lat],...]  (spec: github.com/heremaps/flexible-polyline)
function decode(s){const v=[];let r=0,sh=0;
 for(const ch of s){const x=A.indexOf(ch);if(x<0)throw Error('bad polyline');r+=(x&31)*2**sh;if(x&32)sh+=5;else{v.push(r);r=0;sh=0}}
 const hdr=v[1],prec=10**(hdr&15),dim3=Math.floor(hdr/16)&7,step=dim3?3:2,out=[];let lat=0,lon=0;
 const sg=n=>n%2?-(n+1)/2:n/2;
 for(let i=2;i+1<v.length;i+=step){lat+=sg(v[i]);lon+=sg(v[i+1]);out.push([lon/prec,lat/prec])}
 return out}
const key=()=>(window.GP_CONFIG&&GP_CONFIG.hereKey)||'';
async function get(u){const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),9000);
 try{const r=await fetch(u,{signal:ctl.signal});
  if(!r.ok){let m='';try{const j=await r.json();m=j.title||j.error_description||j.error||j.cause||''}catch(e){}LIVE.err=`HERE ${r.status}${m?': '+m:''}`;throw Error(LIVE.err)}
  LIVE.err='';return await r.json()}catch(e){if(!LIVE.err)LIVE.err=e.name==='AbortError'?'HERE did not answer in time':'could not reach HERE';throw e}finally{clearTimeout(t)}}
const TM={drive:'car',bike:'bicycle',walk:'pedestrian'};
// car / bicycle / pedestrian, departing now (so driving includes live traffic), with turn-by-turn steps
async function route(mode,o,d){const u=`https://router.hereapi.com/v8/routes?transportMode=${TM[mode]}&origin=${o.lat},${o.lon}&destination=${d.lat},${d.lon}&departureTime=now&lang=en-US&return=polyline,summary,actions,instructions&apiKey=${encodeURIComponent(key())}`;
 const j=await get(u),rt=j.routes&&j.routes[0];if(!rt)throw Error('no route');
 let line=[],sec=0,base=0,len=0,steps=[];
 for(const s of rt.sections){const pl=decode(s.polyline);line=line.concat(pl);sec+=s.summary.duration;base+=s.summary.baseDuration??s.summary.duration;len+=s.summary.length;
  for(const a of s.actions||[])steps.push({t:a.instruction||a.action,a:a.action,dir:a.direction||a.severity||'',mi:(a.length||0)/1609.34,min:(a.duration||0)/60,at:pl[a.offset]||null})}
 return {line,min:sec/60,mi:len/1609.34,delay:Math.max(0,(sec-base)/60),steps,live:1}}
// public transit: several itineraries with every leg, stop list, transfers and times
async function transit(o,d){const u=`https://transit.router.hereapi.com/v8/routes?origin=${o.lat},${o.lon}&destination=${d.lat},${d.lon}&alternatives=5&lang=en-US&return=polyline,travelSummary,intermediate&apiKey=${encodeURIComponent(key())}`;
 const j=await get(u);if(!j.routes||!j.routes.length)throw Error('no transit');
 const alts=j.routes.map(rt=>{let line=[],len=0;const legs=[];
  for(const s of rt.sections){const pl=s.polyline?decode(s.polyline):[];line=line.concat(pl);const ts=s.travelSummary||{};len+=ts.length||0;
   const dep=new Date(s.departure.time),arr=new Date(s.arrival.time),min=(ts.duration!=null?ts.duration/60:(arr-dep)/60000);
   const pn=p=>p&&p.place&&(p.place.name||(p.place.type==='place'?'':''))||'';
   if(s.type==='pedestrian')legs.push({kind:'walk',min,mi:(ts.length||0)/1609.34,from:pn(s.departure),to:pn(s.arrival),line:pl,dep,arr});
   else if(s.type==='transit'){const t=s.transport||{};const stops=(s.intermediateStops||[]).map(x=>pn(x.departure)).filter(Boolean);
    legs.push({kind:'ride',mode:t.mode||'transit',name:t.shortName||t.name||t.category||'Transit',long:t.longName||'',color:t.color||'#2f7dea',text:t.textColor||'#fff',head:t.headsign||'',agency:(s.agency&&s.agency.name)||'',
     from:pn(s.departure),to:pn(s.arrival),dep,arr,min:(arr-dep)/60000,stops,n:stops.length+1,line:pl,alert:!!(s.notices&&s.notices.length)})}}
  const t0=new Date(rt.sections[0].departure.time),t1=new Date(rt.sections[rt.sections.length-1].arrival.time),rides=legs.filter(l=>l.kind==='ride');
  return {line,min:(t1-t0)/60000,mi:len/1609.34,legs,start:t0,end:t1,lines:rides.map(l=>({n:l.name,c:l.color,m:l.mode})),leave:rides[0]&&rides[0].dep,
   walk:legs.filter(l=>l.kind==='walk').reduce((a,l)=>a+l.min,0),stops:rides.reduce((a,l)=>a+l.n,0),transfers:Math.max(0,rides.length-1),live:1}});
 // how often the same combination of lines leaves, from the alternatives
 for(const a of alts){const sig=a.lines.map(l=>l.n).join('>'),same=alts.filter(b=>b.lines.map(l=>l.n).join('>')===sig&&b.leave).map(b=>+b.leave).sort((x,y)=>x-y);
  if(same.length>1){const gaps=same.slice(1).map((t,i)=>(t-same[i])/60000).filter(g=>g>0);if(gaps.length)a.every=Math.round(gaps.reduce((x,y)=>x+y,0)/gaps.length)}}
 const best=alts.slice().sort((a,b)=>a.end-b.end)[0];return {...best,alts}}
// next departures from the stations around a point (any city HERE covers), with live delays where the agency shares them
async function departures(lat,lon){const u=`https://transit.hereapi.com/v8/departures?in=${lat},${lon};r=300&maxPlaces=3&maxPerBoard=10&lang=en-US&apiKey=${encodeURIComponent(key())}`;
 const j=await get(u);return (j.boards||[]).map(b=>({place:b.place?.name||'',deps:(b.departures||[]).map(d=>{const t=d.transport||{};
  return {t:new Date(d.time),delay:+d.delay||0,name:t.name||t.shortName||t.category||'',mode:t.mode||'',head:t.headsign||'',color:t.color||'',text:t.textColor||'',agency:d.agency?.name||''}})})).filter(b=>b.deps.length)}
const LIVE=window.LIVE={on:()=>!!key(),route,transit,departures,decode,err:''};
})();
