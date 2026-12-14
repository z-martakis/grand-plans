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
 try{const r=await fetch(u,{signal:ctl.signal});if(!r.ok)throw Error('HERE '+r.status);return await r.json()}finally{clearTimeout(t)}}
const TM={drive:'car',bike:'bicycle',walk:'pedestrian'};
// car / bicycle / pedestrian, departing now (so driving includes live traffic)
async function route(mode,o,d){const u=`https://router.hereapi.com/v8/routes?transportMode=${TM[mode]}&origin=${o.lat},${o.lon}&destination=${d.lat},${d.lon}&departureTime=now&return=polyline,summary&apiKey=${encodeURIComponent(key())}`;
 const j=await get(u),rt=j.routes&&j.routes[0];if(!rt)throw Error('no route');
 let line=[],sec=0,base=0,len=0;for(const s of rt.sections){line=line.concat(decode(s.polyline));sec+=s.summary.duration;base+=s.summary.baseDuration??s.summary.duration;len+=s.summary.length}
 return {line,min:sec/60,mi:len/1609.34,delay:Math.max(0,(sec-base)/60),live:1}}
// public transit: real lines and the next departure
async function transit(o,d){const u=`https://transit.router.hereapi.com/v8/routes?origin=${o.lat},${o.lon}&destination=${d.lat},${d.lon}&return=polyline,travelSummary&apiKey=${encodeURIComponent(key())}`;
 const j=await get(u),rt=j.routes&&j.routes[0];if(!rt)throw Error('no transit');
 let line=[],len=0,lines=[],leave=null;
 for(const s of rt.sections){if(s.polyline)line=line.concat(decode(s.polyline));len+=(s.travelSummary&&s.travelSummary.length)||0;
  if(s.type==='transit'&&s.transport){lines.push({n:s.transport.shortName||s.transport.name||s.transport.mode,c:s.transport.color||'#2f7dea',m:s.transport.mode});if(!leave)leave=s.departure.time}}
 const t0=new Date(rt.sections[0].departure.time),t1=new Date(rt.sections[rt.sections.length-1].arrival.time);
 return {line,min:(t1-t0)/60000,mi:len/1609.34,lines,leave:leave&&new Date(leave),start:t0,live:1}}
window.LIVE={on:()=>!!key(),route,transit,decode};
})();
