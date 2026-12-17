{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const ICON={
 all:'<path d="M12 3l8 18-8-5-8 5z"/>',
 date:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
 work:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>',
 fit:'<path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12"/>',
 social:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c2.8 0 5 2.2 5 5"/>',
 travel:'<path d="M3 13l18-7-5 14-4-6z"/><path d="M12 14l4-4"/>',
 hg:'<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9"/>'
};
const TYPES={all:{n:'All missions',c:'#ffffff'},date:{n:'Dates',c:'#ff4f9a'},work:{n:'Work',c:'#19c2a8'},fit:{n:'Fitness',c:'#ff8a3d'},social:{n:'Social',c:'#a48bff'},travel:{n:'Travel',c:'#4aa8ff'}};
const KEYS=Object.keys(TYPES).filter(k=>k!=='all');
const PT={fun:{n:'Things to do',c:'#9b6bff',min:11.5,ic:'party'},bank:{n:'Banks',c:'#1f8a5b',min:14},food:{n:'Food',c:'#e0533d',min:15},car:{n:'Car dealers',c:'#2f6fd6',min:13},golf:{n:'Golf',c:'#3c9a3f',min:10}};
// everything else to do in the city: small coloured blips, icons when zoomed in (OpenMapTiles poi classes)
const BL={
 night:{n:'Nightlife',c:'#ff4f9a',ic:'champagne',cl:['bar','beer','nightclub','alcohol_shop','pub','biergarten','wine']},
 cafe:{n:'Cafés',c:'#b9773f',ic:'coffee',cl:['cafe','bakery','ice_cream']},
 eat:{n:'Food',c:'#e0533d',ic:'food',cl:['restaurant','fast_food']},
 shop:{n:'Shopping',c:'#9b6bff',ic:'bag',cl:['shop','clothing_store','grocery','jewelry','gift','books','florist','furniture','mobile_phone','toys','shoes','art','music','department_store','mall','cosmetics','perfumery','convenience','watches','tattoo','piercing','newsagent','kiosk','bridal','butcher','cheese','chocolate','confectionery','seafood','tea','beverages','pharmacy','chemist','pet','electronics','computer','supermarket','deli','garden_centre','boutique','beauty','optician']},
 see:{n:'Sights & culture',c:'#e8a317',ic:'castle',cl:['museum','art_gallery','theatre','cinema','attraction','castle','monument','aquarium','zoo','arts_centre','entertainment','memorial','viewpoint','theme_park','library','comedy_club','bowling_alley','casino','gambling','amusement_arcade','escape_game','miniature_golf','fountain','music_venue','place_of_worship']},
 fit:{n:'Fitness & sports',c:'#f07f2a',ic:'dumbbell',cl:['fitness','fitness_centre','sports','sports_centre','stadium','swimming','ice_rink','pitch','spa','sauna','massage','yoga','dance']},
 green:{n:'Parks',c:'#2bb673',ic:'park',cl:['park','garden','playground','dog_park','nature_reserve']},
 svc:{n:'Everyday services',c:'#6b7a99',ic:'scissors',cl:['hairdresser','barber','nail_salon','laundry','dry_cleaning','bicycle','bicycle_rental','fuel','car_wash','hospital','clinic','doctors','dentist','school','college','university','post','post_office','charging_station','car_rental','police','fire_station','hardware','doityourself','video_games','outdoor','camping','marina','ferry_terminal']},
 stay:{n:'Hotels',c:'#2fa8c9',ic:'heart',cl:['lodging','hotel','hostel','motel','guest_house']}};
const BLK=Object.keys(BL),BLC=['match',['get','class']];for(const k of BLK)BLC.push(BL[k].cl,k);BLC.push('');
// one icon per kind of place (OpenStreetMap subclass first, then class); names catch comedy clubs and karaoke
const PIC=[['popcorn',['cinema']],['masks',['theatre']],['mic',['comedy_club','karaoke_box']],['disco',['nightclub']],['beer',['bar','pub','biergarten','beer']],
 ['wine',['alcohol_shop','wine']],['coffee',['cafe','coffee']],['croissant',['bakery']],['cake',['pastry','confectionery','cake']],['chocolate',['chocolate']],['cheese',['cheese']],['meat',['butcher']],['fish',['seafood']],['teapot',['tea']],['juice',['beverages','juice']],['icecream',['ice_cream']],['burger',['fast_food']],['dinner',['restaurant','food_court']],
 ['museum',['museum']],['palette',['art_gallery','arts_centre','art']],['monument',['monument','memorial']],['camera',['attraction','viewpoint']],['castle',['castle']],['ticket',['theme_park','entertainment']],
 ['paw',['zoo','aquarium','dog_park','pet','veterinary']],['shirt',['clothes','clothing_store','boutique','fashion']],['shoe',['shoes']],['diamond',['jewelry']],['ring',['bridal','wedding']],['watch',['watches']],['tattoo',['tattoo','piercing']],['newspaper',['newsagent','kiosk']],['book',['books','library']],
 ['flower',['florist','garden_centre']],['basket',['grocery','supermarket','convenience']],['sandwich',['deli','sandwich']],['fruit',['greengrocer','fruit']],['phone',['mobile_phone','electronics','computer']],['gift',['gift','toys']],
 ['bed',['lodging','hotel','motel','guest_house']],['backpack',['hostel']],['swim',['swimming','swimming_pool','water_park']],['note',['music']],['guitar',['musical_instrument','music_venue']],['pill',['pharmacy','chemist']],
 ['scissors',['hairdresser','barber']],['lipstick',['beauty','cosmetics','perfumery','nail_salon']],['washer',['laundry','dry_cleaning']],['bike',['bicycle','bicycle_rental']],
 ['fuel',['fuel']],['car',['car_wash','car_repair','car']],['key',['car_rental']],['parking',['parking']],['badge',['police']],['helmet',['fire_station']],['cross',['hospital','clinic','doctors']],['tooth',['dentist']],['gradcap',['school','college','university','kindergarten']],['envelope',['post','post_office']],
 ['bus',['bus','bus_station']],['train',['railway','station','subway','train_station','halt']],['boat',['ferry_terminal','marina','harbour']],['bowling',['bowling_alley']],['dice',['casino','gambling']],
 ['spa',['spa','sauna','massage']],['hammer',['hardware','doityourself']],['sofa',['furniture','interior_decoration']],['glasses',['optician']],['gamepad',['video_games','amusement_arcade','games']],
 ['plug',['charging_station']],['tent',['outdoor','camping']],['golf',['golf','golf_course','miniature_golf']],['bank',['bank']],['money',['atm','bureau_de_change','money_transfer']],
 ['dumbbell',['fitness','fitness_centre','gym','yoga','dance']],['skate',['ice_rink']],['stadium',['stadium']],['soccer',['pitch']],['basketball',['sports_centre','sports']],['slide',['playground']],['park',['park','garden','nature_reserve']],['fountain',['fountain']],['museum',['place_of_worship']]];
const PICM=f=>{const e=['match',['get',f]];for(const [ic,v] of PIC)e.push(v,ic);return e};
const NAMEIC=['downcase',['coalesce',['get','name:en'],['get','name'],'']];
// words in a name that say more than the OSM type does (cuisines, comedy clubs…)
// words in a name that say more than the OSM type does: venues anywhere, cuisines only for places that serve food
const CHURCHW=['church','cathedral','chapel','basilica','parish'];
const NAMEW=[['tennis',['tennis']],
 ['baseball',['baseball','batting cage']],
 ['soccer',['soccer','futbol']],
 ['guitar',['music venue','bowery ballroom','music hall of','guitar']],
 ['tattoo',['tattoo']],
 ['ring',['bridal','wedding']],
 ['backpack',['hostel']],
 ['mic',['comedy','karaoke','open mic']],
 ['note',['jazz','blues club','music hall']],
 ['bowling',['bowling','bowlero']],
 ['dice',['casino']],
 ['gamepad',['arcade']],
 ['spa',[' spa','spa ']]];
const FOODW=[['steak',['steak','chophouse']],
 ['chicken',['chicken','wings','popeyes','kfc']],
 ['hotdog',['hot dog','nathan','gray\'s papaya']],
 ['curry',['indian','curry','tandoor','masala','biryani']],
 ['dumpling',['dumpling','dim sum','xiao long']],
 ['teapot',['tea house','teahouse','tea room']],
 ['juice',['juice','smoothie','jugo']],
 ['salad',['salad','sweetgreen','chopt','vegan']],
 ['fish',['seafood','oyster','fish market','fish house','fish bar','lobster','crab shack','crab house','poke bowl','poké']],
 ['pancakes',['pancake','waffle','diner','brunch']],
 ['cake',['cake','cupcake','dessert','magnolia bakery']],
 ['chocolate',['chocolate','chocolatier']],
 ['cheese',['cheese','fromagerie']],
 ['meat',['butcher','meats']],
 ['kebab',['halal','gyro','kebab','shawarma','falafel']],
 ['takeout',['chinese','wok','szechuan','sichuan','hunan']],
 ['food',['pizza','pizzeria']],
 ['sushi',['sushi','omakase']],
 ['taco',['taco','taqueria','burrito','cantina']],
 ['noodles',['ramen','noodle','pho ','udon','thai']],
 ['bagel',['bagel']],
 ['donut',['donut','doughnut']],
 ['cocktail',['cocktail','speakeasy','lounge']],
 ['boba',['boba','bubble tea']],
 ['sandwich',['sandwich','deli','bodega','hero shop']],
 ['croissant',['patisserie']],
 ['burger',['burger','shake shack']],
 ['icecream',['gelato','ice cream']]];
const FOODC=['restaurant','fast_food','cafe','bar','pub','food_court','ice_cream','bakery'];
const PICX=['case',['all',['==',['get','class'],'place_of_worship'],['any',...CHURCHW.map(w=>['>=',['index-of',w,NAMEIC],0])]],'church'];for(const [ic,ws] of NAMEW)PICX.push(['any',...ws.map(w=>['>=',['index-of',w,NAMEIC],0])],ic);
for(const [ic,ws] of FOODW)PICX.push(['all',['in',['get','class'],['literal',FOODC]],['any',...ws.map(w=>['>=',['index-of',w,NAMEIC],0])]],ic);PICX.push([...PICM('subclass'),[...PICM('class'),'bag']]);
function placeIcon(pr){const nm=String(pr['name:en']||pr.name||'').toLowerCase();if(pr.class==='place_of_worship'&&CHURCHW.some(w=>nm.includes(w)))return 'church';for(const [ic,ws] of NAMEW)if(ws.some(w=>nm.includes(w)))return ic;if(FOODC.includes(pr.class))for(const [ic,ws] of FOODW)if(ws.some(w=>nm.includes(w)))return ic;
 for(const f of ['subclass','class'])for(const [ic,v] of PIC)if(v.includes(pr[f]))return ic;return 'bag'}
const icOf=k=>BL[k]?BL[k].ic:k,PK=k=>PT[k]||BL[k];
const POIF={bank:['==',['get','class'],'bank'],food:['in',['get','class'],['literal',['restaurant','fast_food','cafe','bar','beer','ice_cream','bakery']]],car:['==',['get','subclass'],'car'],golf:['any',['==',['get','class'],'golf'],['==',['get','subclass'],'golf_course']]};
const GLYPH={
 bank:'<path d="M3 9.5L12 4l9 5.5" fill="none" stroke="#1f8a5b" stroke-width="2" stroke-linejoin="round"/><path d="M4 9.5h16v1.5H4z" fill="#1f8a5b"/><path d="M6 12.5v5M10 12.5v5M14 12.5v5M18 12.5v5" stroke="#1f8a5b" stroke-width="2"/><path d="M3.5 18.5h17v2h-17z" fill="#1f8a5b"/><circle cx="12" cy="7.6" r="1.1" fill="#fbfbfd"/>',
 food:'<path d="M7 3v7a2 2 0 0 0 2 2v9M5 3v5M9 3v5" fill="none" stroke="#e0533d" stroke-width="2" stroke-linecap="round"/><path d="M17 21V3c-2.5 1-3.5 4-3.5 8 0 1.5.8 2.5 2 2.5h1.5" fill="#e0533d" stroke="#e0533d" stroke-width="1.6" stroke-linejoin="round"/>',
 car:'<path d="M3 15.5v-3l2.2-4.3A2 2 0 0 1 7 7h10a2 2 0 0 1 1.8 1.2L21 12.5v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" fill="#2f6fd6"/><path d="M6.5 11.5l1.4-2.8h8.2l1.4 2.8z" fill="#cfe0fb"/><circle cx="7.5" cy="16.5" r="2.2" fill="#1e2230" stroke="#fbfbfd" stroke-width="1.2"/><circle cx="16.5" cy="16.5" r="2.2" fill="#1e2230" stroke="#fbfbfd" stroke-width="1.2"/>',
 golf:'<ellipse cx="12" cy="19.5" rx="8" ry="2.3" fill="#9ed49a"/><ellipse cx="12" cy="19.5" rx="2" ry=".8" fill="#1e2230"/><path d="M12 19.3V3.5" stroke="#1e2230" stroke-width="1.8" stroke-linecap="round"/><path d="M12.5 3.5l7 3-7 3z" fill="#e0533d"/>',
 plane:'<path d="M12 2c.9 0 1.5.9 1.5 2v5.2l7.5 4.3v2l-7.5-2.3v4.6l2.2 1.6V21L12 20l-3.7 1v-1.6l2.2-1.6v-4.6L3 15.5v-2l7.5-4.3V4c0-1.1.6-2 1.5-2z" fill="#fff" stroke="#1e2230" stroke-width="1.4" stroke-linejoin="round"/>'
};
const glyph=(c)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${GLYPH[c]}</svg>`;
const HOME=MM.home,AP=MM.airports,HOME0={...MM.home};
{const me=store.get('mm-me',null);if(me&&isFinite(me.lat)&&isFinite(me.lon))Object.assign(HOME,me)} // where you are, remembered
let now=new Date();
const mon=new Date(now.getFullYear(),now.getMonth(),now.getDate()-((now.getDay()+6)%7));
const DAYN=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const ALL=MM.missions.map(m=>({...m}));
for(const m of ALL){
 if(m.at){const [y,mo,dd,h,mi]=m.at.split(/[-T:]/).map(Number);m.start=new Date(y,mo-1,dd,h,mi)}else{const [h,mi]=m.t.split(':').map(Number);m.start=new Date(mon.getFullYear(),mon.getMonth(),mon.getDate()+m.d,h,mi)}
 m.end=new Date(+m.start+m.len*3600e3);
 if(m.flight){const a=AP[m.flight[0]],b=AP[m.flight[1]];m.lat=a.lat;m.lon=a.lon;m.place=`${a.n} → ${b.n} · ${a.city} to ${b.city}`}
}
ALL.sort((a,b)=>a.start-b.start);
for(const m of ALL){let best=null,bd=80;for(const [n,lat,lon] of MM.cities){const d=miles(m,{lat,lon});if(d<bd){bd=d;best=n}}m.city=best||m.place.split(',').pop().trim()}
const addD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const dayOf=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate());
const sd=d=>d.toLocaleDateString([], {month:'short',day:'numeric'});
const fmtT=d=>d.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});
const fmtD=d=>d.toLocaleDateString([], {weekday:'short',month:'short',day:'numeric'});
let doneSet=new Set(store.get('mm-done',[])),seen=new Set(store.get('mm-seen',[])),marks=store.get('mm-marks',[]);
const status=m=>doneSet.has(m.id)||now>m.end?'done':now>=m.start?'live':'up';
const soon=m=>status(m)==='up'&&m.start-now<6*3600e3;
function miles(a,b){const R=3958.8,r=Math.PI/180,dl=(b.lat-a.lat)*r,dn=(b.lon-a.lon)*r,x=Math.sin(dl/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(x))}
const fmtMi=v=>v<.1?Math.round(v*5280)+' ft':v<10?v.toFixed(1)+' mi':Math.round(v).toLocaleString()+' mi';
const fmtH=h=>{const m=Math.round(h*60);return `${Math.floor(m/60)}h ${String(m%60).padStart(2,'0')}m`};
const ico=(name,cls='')=>`<span class="ico ${cls}">${ICONS.svg(name)}</span>`;
const mono=(m,cls='mono')=>`<span class="${cls} ic ${m.main?'':'side'} ${status(m)==='done'?'dn':''}" style="--c:${TYPES[m.type].c}">${ICONS.svg(m.icon||'pin')}</span>`;
let M=ALL,R={from:mon,to:addD(mon,7)},kind='week',showCust=false;
let hiddenP=new Set(),hidden=new Set(),q='',day=-1,sel=null,dest=null,tab='map',map=null,ready=false,pitched=false;

/* ---------- Index panel ---------- */
function rangeLabel(){const {from,to}=R,n=Math.round((to-from)/864e5);
 if(n===7&&from.getDay()===1){const w=Math.round((from-mon)/(7*864e5));return w===0?'This week':w===1?'Next week':w===-1?'Last week':'Week of '+sd(from)}
 if(from.getDate()===1&&to.getDate()===1&&(to.getMonth()-from.getMonth()+12)%12===1)return from.toLocaleDateString([], {month:'long',year:from.getFullYear()===now.getFullYear()?undefined:'numeric'});
 return sd(from)+' – '+sd(addD(to,-1))}
const isWeek=()=>Math.round((R.to-R.from)/864e5)<=7;
function drawRail(){$('#rail').innerHTML=Object.entries(TYPES).map(([k,v])=>{const on=k==='all'?hidden.size===0:!hidden.has(k),list=k==='all'?M:M.filter(m=>m.type===k),n=list.length,nu=list.some(m=>!seen.has(m.id));return `<button id="f-${k}" aria-label="${k==='all'?(on?'Hide all':'Show all'):v.n} (${n})" title="${k==='all'?(on?'Hide all':'Show all'):(on?'Hide ':'Show ')+v.n}" aria-pressed="${on}" style="--c:${v.c}" data-k="${k}"><svg class="i" viewBox="0 0 24 24">${ICON[k]}</svg>${k==='all'?'':`<em>${n}</em>`}${nu&&k!=='all'?'<span class="nw"></span>':''}</button>`}).join('')
 +'<hr>'+Object.entries(PT).map(([k,v])=>`<button class="pl" id="f-${k}" data-p="${k}" aria-pressed="${!hiddenP.has(k)}" style="--c:${v.c}" title="${hiddenP.has(k)?'Show':'Hide'} ${v.n}" aria-label="${v.n}">${ICONS.svg(v.ic||k)}</button>`).join('')}
$('#rail').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.p){const k=b.dataset.p;hiddenP.has(k)?hiddenP.delete(k):hiddenP.add(k);if(ready)for(const l of (k==='fun'?['poi-fun','poi-funi']:['poi-'+k]))map.setLayoutProperty(l,'visibility',hiddenP.has(k)?'none':'visible');drawRail();$('#f-'+k)?.focus();return}
 const k=b.dataset.k;
 if(k==='all')hidden=hidden.size?new Set():new Set(KEYS);else hidden.has(k)?hidden.delete(k):hidden.add(k);
 $('#head h1').textContent=hidden.size===KEYS.length?'Free roam':rangeLabel();
 if(sel&&!sel.poi&&hidden.has(sel.type))close();else render();drawRail();$('#f-'+k)?.focus()});
$('#q').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();render()});
function drawDays(){const el=$('#days');if(!isWeek()){el.hidden=true;return}el.hidden=false;const t=+dayOf(now);
 el.innerHTML=`<button id="d-all" data-d="-1" aria-pressed="${day<0}"><b>All</b>wk</button>`+[0,1,2,3,4,5,6].map(i=>{const dt=addD(R.from,i);return `<button id="d-${i}" data-d="${+dt}" aria-pressed="${day===+dt}" class="${+dt===t?'today':''} ${M.some(m=>+dayOf(m.start)===+dt)?'has':''}" aria-label="${fmtD(dt)}"><b>${dt.getDate()}</b>${DAYN[(dt.getDay()+6)%7][0]}<i></i></button>`}).join('')}
$('#days').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;day=+b.dataset.d;drawDays();render();fitVisible()});
const PRE={week:'This week',next:'Next week',month:'This month',d30:'Next 30 days',m3:'Next 3 months',up:'All upcoming',custom:'Custom dates'};
$('#preset').innerHTML=Object.entries(PRE).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')+'<option value="cur" id="o-cur" hidden></option>';
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const parseD=v=>{const [y,m,d]=v.split('-').map(Number);return new Date(y,m-1,d)};
function setRange(from,to,k){R={from,to};kind=k||kind;day=-1;M=ALL.filter(m=>m.end>R.from&&m.start<R.to);
 const pk=PRE[kind]&&(kind!=='custom'||showCust)?kind:'cur';$('#o-cur').textContent=rangeLabel();$('#o-cur').hidden=pk!=='cur';$('#preset').value=pk;$('#cust').hidden=!showCust;
 $('#from').value=iso(R.from);$('#to').value=iso(addD(R.to,-1));
 $('#head h1').textContent=hidden.size===KEYS.length?'Free roam':rangeLabel();
 $('#range').textContent=`${sd(R.from)} – ${sd(addD(R.to,-1))}${addD(R.to,-1).getFullYear()!==now.getFullYear()?', '+addD(R.to,-1).getFullYear():''} · ${M.length} mission${M.length===1?'':'s'}`;
 if(sel&&!sel.poi&&!M.includes(sel)){sel=null;$('#card').classList.remove('on')}
 drawDays();drawRail();render();fitVisible()}
function preset(k){const t=dayOf(now);showCust=k==='custom';if(k==='cur')return;
 if(k==='week')setRange(mon,addD(mon,7),k);else if(k==='next')setRange(addD(mon,7),addD(mon,14),k);
 else if(k==='month')setRange(new Date(t.getFullYear(),t.getMonth(),1),new Date(t.getFullYear(),t.getMonth()+1,1),k);
 else if(k==='d30')setRange(t,addD(t,30),k);else if(k==='m3')setRange(t,new Date(t.getFullYear(),t.getMonth()+3,t.getDate()),k);
 else if(k==='up')setRange(t,ALL.length?addD(ALL[ALL.length-1].start,1):addD(t,365),k);else{kind='custom';$('#cust').hidden=false;$('#o-cur').hidden=true;$('#from').focus()}}
function shift(n){showCust=false;const {from,to}=R,len=Math.round((to-from)/864e5);
 if(from.getDate()===1&&to.getDate()===1&&len>=28&&len<=31)return setRange(new Date(from.getFullYear(),from.getMonth()+n,1),new Date(from.getFullYear(),from.getMonth()+n+1,1),'custom');
 const f=addD(from,n*len),w=Math.round((f-mon)/(7*864e5));setRange(f,addD(f,len),len===7&&f.getDay()===1&&(w===0||w===1)?(w?'next':'week'):'custom')}
$('#preset').onchange=e=>preset(e.target.value);
$('#prev').onclick=()=>shift(-1);$('#next').onclick=()=>shift(1);
$('#cust').addEventListener('change',()=>{showCust=true;const f=parseD($('#from').value),t=parseD($('#to').value);if(isNaN(f)||isNaN(t))return;setRange(f<=t?f:t,addD(f<=t?t:f,1),'custom')});

const vis=()=>M.filter(m=>!hidden.has(m.type)&&(day<0||+dayOf(m.start)===day)&&(!q||(m.title+' '+m.place+' '+m.brief).toLowerCase().includes(q)));
function row(m){const s=status(m);return `<button class="m ${s}" id="m-${m.id}" data-id="${m.id}" aria-current="${sel===m}">${mono(m)}<span class="t"><span>${esc(m.title)}</span>${seen.has(m.id)?'':'<i class="nw" title="New"></i>'}</span><small>${soon(m)?`<svg class="i hg" viewBox="0 0 24 24" aria-label="Starting soon">${ICON.hg}</svg>`:''}${s==='live'?'Now':isWeek()?DAYN[(m.start.getDay()+6)%7]+' '+fmtT(m.start):fmtD(m.start)}</small></button>`}
function render(){
 const v=vis(),a=v.filter(m=>m.main),b=v.filter(m=>!m.main);
 $('#missions').innerHTML=(a.length?`<h2 class="sec">Story <span>${a.length}</span></h2>`+a.map(row).join(''):'')+(b.length?`<h2 class="sec">Optional <span>${b.length}</span></h2>`+b.map(row).join(''):'')+(v.length?'':`<p class="empty">${q?'No missions match that search.':M.length?'No missions here. Enjoy the free roam.':'Nothing on the calendar for these dates. Try the arrows or another range.'}</p>`);
 const done=M.filter(m=>status(m)==='done').length;
 $('#hud').innerHTML=M.length?`<div>${M.length-done}<i style="--c:#ff4f9a">M</i></div><div>${done}<i style="--c:#19c2a8">✓</i></div>`:'';
 const cur=ALL.find(m=>status(m)==='live')||ALL.filter(m=>status(m)==='up')[0];
 const cb=$('#cur');cb.style.display=cur?'':'none';
 if(cur){cb.style.setProperty('--c',TYPES[cur.type].c);cb.dataset.id=cur.id;cb.innerHTML=`<b>${esc(cur.title)}</b><span>${status(cur)==='live'?'In progress':fmtD(cur.start)+', '+fmtT(cur.start)} · ${esc(cur.place)}</span>`}
 if(tab!=='map')drawSheet();
 drawPins();
}
$('#missions').addEventListener('click',e=>{const b=e.target.closest('.m');if(b)select(M.find(m=>m.id===b.dataset.id),true)});
$('#cur').addEventListener('click',()=>{setTab('map');openId($('#cur').dataset.id)});
function openId(id){const m=ALL.find(x=>x.id===id);if(!m)return;if(!M.includes(m)){const w=addD(mon,7*Math.floor((dayOf(m.start)-mon)/(7*864e5)));setRange(w,addD(w,7),+w===+mon?'week':+w===+addD(mon,7)?'next':'custom')}select(m,true)}
function tick(){now=new Date();$('#clock').innerHTML=`${now.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})}<small>${now.toLocaleDateString([], {weekday:'short'})}</small>`}
tick();setInterval(()=>{tick();render()},30000);

/* ---------- Brief and Progress ---------- */
const TABS=['map','brief','prog'];
function setTab(t){tab=t;for(const x of TABS)$('#t-'+x).setAttribute('aria-selected',x===t);$('#sheet').classList.toggle('on',t!=='map');if(t!=='map'){drawSheet();$('#card').classList.remove('on')}else if(sel)$('#card').classList.add('on')}
for(const x of TABS)$('#t-'+x).onclick=()=>setTab(x);
function drawSheet(){
 const sh=$('#sheet');
 if(tab==='brief'){const days=[...new Set(M.map(m=>+dayOf(m.start)))];
  sh.innerHTML=`<h2>Mission brief</h2><p class="sub">${esc(rangeLabel())}: everything on the books, day by day.</p>`+(days.length?'':'<p>Nothing on the calendar for these dates.</p>')+days.map(t=>{const dt=new Date(t),list=M.filter(m=>+dayOf(m.start)===t);return `<section class="day"><h3>${dt.toLocaleDateString([], {weekday:'short'})} ${isWeek()?'':dt.toLocaleDateString([], {month:'short'})}<b>${dt.getDate()}</b></h3><div>${list.map(m=>`<button class="br" data-id="${m.id}">${mono(m)}<span><b>${esc(m.title)}</b><span>${fmtT(m.start)} · ${esc(m.place)}</span><span>${esc(m.brief)}</span></span></button>`).join('')}</div></section>`}).join('');
 }else{
  const done=M.filter(m=>status(m)==='done').length,pct=M.length?Math.round(100*done/M.length):0;
  const fl=M.filter(m=>m.flight),air=fl.reduce((s,m)=>s+miles(AP[m.flight[0]],AP[m.flight[1]]),0),cities=new Set(M.map(m=>m.flight?AP[m.flight[1]].city:(m.place.split(',').pop().trim())));
  sh.innerHTML=`<h2>Progress</h2><p class="sub">${esc(rangeLabel())}: completion by mission type.</p><div class="big"><b>${pct}%</b><span>${done} of ${M.length} missions complete</span></div>`+KEYS.map(k=>{const l=M.filter(m=>m.type===k),d=l.filter(m=>status(m)==='done').length;return `<div class="bar" style="--c:${TYPES[k].c}"><span>${TYPES[k].n}</span><div><i style="width:${l.length?100*d/l.length:0}%"></i></div><span>${d}/${l.length}</span></div>`}).join('')
  +`<div class="big" style="margin-top:28px"><b>${Math.round(air).toLocaleString()}</b><span>miles flown on ${fl.length} flight${fl.length===1?'':'s'}</span></div>`;
 }
}
$('#sheet').addEventListener('click',e=>{const b=e.target.closest('.br');if(b){setTab('map');select(M.find(m=>m.id===b.dataset.id),true)}});

/* ---------- Map ---------- */
let pinMarkers=[],markMarkers=[],meMarker=null;
const ll=o=>[o.lon,o.lat];
function gc(a,b,n=96){ // great-circle points, unwrapped so the line never jumps across the map
 const r=Math.PI/180,[l1,p1]=[a.lon*r,a.lat*r],[l2,p2]=[b.lon*r,b.lat*r];
 const d=2*Math.asin(Math.sqrt(Math.sin((p2-p1)/2)**2+Math.cos(p1)*Math.cos(p2)*Math.sin((l2-l1)/2)**2));const out=[];let prev=null;
 for(let i=0;i<=n;i++){const f=i/n,A=Math.sin((1-f)*d)/Math.sin(d),B=Math.sin(f*d)/Math.sin(d);
  const x=A*Math.cos(p1)*Math.cos(l1)+B*Math.cos(p2)*Math.cos(l2),y=A*Math.cos(p1)*Math.sin(l1)+B*Math.cos(p2)*Math.sin(l2),z=A*Math.sin(p1)+B*Math.sin(p2);
  let lon=Math.atan2(y,x)/r;const lat=Math.atan2(z,Math.hypot(x,y))/r;if(prev!==null){while(lon-prev>180)lon-=360;while(lon-prev<-180)lon+=360}prev=lon;out.push([lon,lat])}
 return out}
function bearing(p,q){const r=Math.PI/180,y=Math.sin((q[0]-p[0])*r)*Math.cos(q[1]*r),x=Math.cos(p[1]*r)*Math.sin(q[1]*r)-Math.sin(p[1]*r)*Math.cos(q[1]*r)*Math.cos((q[0]-p[0])*r);return Math.atan2(y,x)/r}
function flightData(){
 const fl=vis().filter(m=>m.flight),lines=[],planes=[];
 const ends=[];let selPts=null;
 const hi=sel&&sel.flight?sel:(!sel&&dest&&dest.flight?dest:null); // highlighted flight
 for(const m of fl){const a=AP[m.flight[0]],b=AP[m.flight[1]],pts=gc(a,b);
  lines.push({type:'Feature',properties:{id:m.id,sel:hi===m?1:0,done:status(m)==='done'?1:0},geometry:{type:'LineString',coordinates:pts}});
  for(const p of [a,b])ends.push({type:'Feature',properties:{sel:hi===m?1:0},geometry:{type:'Point',coordinates:ll(p)}});
  if(hi===m)selPts=pts}
 return {lines:{type:'FeatureCollection',features:lines},ends:{type:'FeatureCollection',features:ends},selPts}}
// the selected flight gets a gradient trail and a plane gliding along it
let flyAnim=0;
function animatePlane(pts){cancelAnimationFrame(flyAnim);const src=map.getSource('planes'),sel_=map.getSource('flight-sel');
 if(!pts){src.setData({type:'FeatureCollection',features:[]});sel_.setData({type:'FeatureCollection',features:[]});return}
 sel_.setData({type:'Feature',properties:{},geometry:{type:'LineString',coordinates:pts}});
 const n=pts.length-1,still=RM(),t0=performance.now(),D=7000;
 const frame=t=>{const f=still?.5:((t-t0)%D)/D,e=f<.5?2*f*f:1-((-2*f+2)**2)/2,i=Math.min(n-1,Math.floor(e*n)),k=e*n-i,a=pts[i],b=pts[i+1];
  src.setData({type:'Feature',properties:{rot:bearing(a,b)},geometry:{type:'Point',coordinates:[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]}});
  if(!still)flyAnim=requestAnimationFrame(frame)};
 frame(t0)}
function destData(){const r=curRoute();return {type:'FeatureCollection',features:r?[{type:'Feature',properties:{},geometry:{type:'LineString',coordinates:r.line}}]:[]}}
function drawPins(){
 if(!ready)return;
 for(const p of pinMarkers)p.mk.remove();pinMarkers=[];
 for(const m of vis()){
  const el=document.createElement('button');
  el.className=`pin ${status(m)} ${m.main?'':'side'} ${sel===m?'sel':''} ${dest===m?'dest':''}`;el.dataset.id=m.id;el.style.setProperty('--c',TYPES[m.type].c);el.setAttribute('aria-label',m.title);
  el.innerHTML=`<span class="tt">${esc(m.title)} · ${fmtMi(miles(HOME,m))}</span>${seen.has(m.id)?'':'<i class="nw"></i>'}<span class="h">${ICONS.svg(m.icon||'pin')}${status(m)==='done'?'<i class="ok">✓</i>':''}</span><span class="tail"></span><span class="d">${dest===m?'Destination ':''}${fmtMi(miles(HOME,m))}</span>`;
  el.addEventListener('click',e=>{e.stopPropagation();select(m,false)});
  pinMarkers.push({m,el,mk:new maplibregl.Marker({element:el,anchor:'bottom'}).setLngLat(ll(m)).addTo(map)});
 }
 cluKey='';cluster();
 for(const k of markMarkers)k.remove();markMarkers=marks.map((k,i)=>{const el=document.createElement('button');el.className='mk';el.title='Your marker. Click to remove';el.setAttribute('aria-label',`Your marker ${i+1}, click to remove`);
  el.innerHTML='<svg width="26" height="32" viewBox="0 0 26 32"><path d="M13 31s11-11 11-18A11 11 0 0 0 2 13c0 7 11 18 11 18z" fill="#ffc93c" stroke="#1e2230" stroke-width="2"/><circle cx="13" cy="13" r="4" fill="#1e2230"/></svg>';
  el.addEventListener('click',e=>{e.stopPropagation();marks.splice(i,1);store.set('mm-marks',marks);toast('Marker removed');drawPins()});
  return new maplibregl.Marker({element:el,anchor:'bottom'}).setLngLat([k.lon,k.lat]).addTo(map)});
 const f=flightData();map.getSource('flights').setData(f.lines);map.getSource('ends').setData(f.ends);animatePlane(f.selPts);map.getSource('dest').setData(destData());
 const live=vis().filter(m=>status(m)==='live'&&!m.flight);
 map.getSource('zones').setData({type:'FeatureCollection',features:live.map(m=>({type:'Feature',properties:{c:TYPES[m.type].c},geometry:{type:'Point',coordinates:ll(m)}}))});
 place();
}
// Group pins that would overlap on screen into one badge per city, like a zoomed-out game map
let cluMarkers=[],cluKey='';
function cluster(){
 if(!ready)return;const R2=46,groups=[];
 for(const p of pinMarkers){const pt=map.project(ll(p.m));let g=groups.find(g=>sel!==p.m&&!g.locked&&Math.hypot(g.x-pt.x,g.y-pt.y)<R2);
  if(sel===p.m)g=null;
  if(g){g.items.push(p)}else groups.push({x:pt.x,y:pt.y,items:[p],locked:sel===p.m})}
 const key=groups.map(g=>g.items.map(p=>p.m.id).join('+')).join('|');
 if(key===cluKey)return;cluKey=key;
 for(const c of cluMarkers)c.remove();cluMarkers=[];
 for(const g of groups){
  const solo=g.items.length===1;for(const p of g.items)p.el.style.visibility=solo?'':'hidden';
  if(solo)continue;
  const ms=g.items.map(p=>p.m),city=[...new Set(ms.map(m=>m.city))];
  const el=document.createElement('button');el.className='clu';el.setAttribute('aria-label',`${ms.length} missions in ${city.join(', ')}. Zoom in`);
  el.innerHTML=`<span class="stk">${ms.slice(0,4).map(m=>`<span>${ICONS.svg(m.icon||'pin')}</span>`).join('')}<b>${ms.length}</b></span><span class="cn">${esc(city.length>1?city[0]+' +'+(city.length-1):city[0])}</span>`;
  el.addEventListener('click',e=>{e.stopPropagation();const pts=ms.map(ll);if(pts.every(p=>p[0]===pts[0][0]&&p[1]===pts[0][1]))map.flyTo({center:pts[0],zoom:map.getZoom()+3});else fitPts(pts)});
  const lon=ms.reduce((s,m)=>s+m.lon,0)/ms.length,lat=ms.reduce((s,m)=>s+m.lat,0)/ms.length;
  cluMarkers.push(new maplibregl.Marker({element:el,anchor:'bottom'}).setLngLat([lon,lat]).addTo(map));
 }
}
function boxM(){return $('#map').getBoundingClientRect()}
function place(){
 if(!ready)return;const box=boxM(),card=$('#card'),edge=$('#edge');
 if(sel){
  const p=map.project(ll(sel));let x=p.x,y=p.y;
  const off=x<0||y<0||x>box.width||y>box.height||!isFinite(x);
  if(off){const e=edgePt(x,y,box);edge.style.display='flex';edge.style.left=e[0]+'px';edge.style.top=e[1]+'px';edge.innerHTML=sel.poi?esc(sel.n):`${mono(sel)}${esc(sel.title)} · ${fmtMi(miles(HOME,sel))}`}else edge.style.display='none';
  const cw=card.offsetWidth||350,ch=card.offsetHeight||220;
  let cx=x+26,cy=y-ch/2-20;
  if(cx+cw>box.width-12)cx=x-cw-26;
  if(cx<12){cx=Math.max(12,x-cw/2);cy=y+18}
  if(off){cx=(box.width-cw)/2;cy=70}
  const minY=box.width>760?124:60;cy=Math.min(Math.max(minY,cy),box.height-ch-12);
  // keep clear of the destination bar: above it, beside it, or (last resort) over the map edge away from it
  const rt=$('#route');if(rt.classList.contains('on')){const q=rt.getBoundingClientRect(),r={l:q.left-box.left,t:q.top-box.top,r:q.right-box.left,b:q.bottom-box.top};
   const hit=(x,y)=>x<r.r+10&&x+cw>r.l-10&&y<r.b+10&&y+ch>r.t-10;
   if(hit(cx,cy)){const cands=[[cx,r.t-ch-12],[r.r+14,cy],[r.r+14,Math.min(Math.max(minY,r.t),box.height-ch-12)],[box.width-cw-12,minY],[r.l,r.t-ch-12]];
    const fits=([x,y])=>x>=12&&y>=minY-60&&x+cw<=box.width-12&&y+ch<=box.height-12&&!hit(x,y);
    const c=cands.find(fits)||cands.map(([x,y])=>[Math.min(Math.max(12,x),box.width-cw-12),Math.min(Math.max(12,y),box.height-ch-12)]).find(p=>!hit(...p));
    if(c){cx=c[0];cy=c[1]}else{rt.classList.add('tuck')}}else rt.classList.remove('tuck')}
  card.style.left=cx+'px';card.style.top=cy+'px';
 }else edge.style.display='none';
}
function edgePt(x,y,b){if(!isFinite(x))return [b.width/2,b.height-40];const cx=b.width/2,cy=b.height/2,dx=x-cx,dy=y-cy,s=Math.min((b.width/2-110)/Math.abs(dx||1e-9),(b.height/2-40)/Math.abs(dy||1e-9));return [cx+dx*s,cy+dy*s]}
// name of the street or area under the cursor ring, like the street bar on a game map
function areaName(){if(!ready)return;const b=boxM(),c=[b.width/2,b.height/2],z=map.getZoom();let t='';
 const near=(layers,r)=>{const fs=map.queryRenderedFeatures([[c[0]-r,c[1]-r],[c[0]+r,c[1]+r]],{layers}).filter(f=>f.properties.name);return fs[0]};
 if(z>=14){const s=near(['road'],8);if(s)t=s.properties['name:en']||s.properties.name}
 const h=near(z>=11?['place-hood','place-city']:['place-city','place-country'],z>=11?140:220);
 if(h){const n=h.properties['name:en']||h.properties.name;t=t?`${t} · ${n}`:n}
 if(!t){const w=near(['water'],2);t=w?'Open water':''}
 $('#area').textContent=t;return t}

function seeIt(m){if(!seen.has(m.id)){seen.add(m.id);store.set('mm-seen',[...seen]);drawRail()}}
function select(m,fly){
 if(!m)return;sel=m;seeIt(m);
 const c=TYPES[m.type].c,s=status(m),d=miles(HOME,m),card=$('#card');card.style.setProperty('--c',c);
 let extra='';
 if(m.flight){const a=AP[m.flight[0]],b=AP[m.flight[1]];const fx=m.fx||{};extra=`${fx.no?`<span class="orig"><b>${esc(fx.no.replace(/^(..)/,'$1 '))}</b>${fx.air?' · '+esc(fx.air):''}${fx.ac?' · '+esc(fx.ac):''}${fx.term?' · Terminal '+esc(fx.term):''}${fx.gate?' · Gate '+esc(fx.gate):''}${fx.st?' · '+esc(fx.st):''}${fx.v?' <i class="ver">Verified</i>':''}</span>`:''}<span><b>${a.n} → ${b.n}</b></span><span>${fmtMi(miles(a,b))}</span><span>${fmtH(m.len)} in the air</span><span>Lands ${fmtT(m.end)}</span>`}
 card.innerHTML=`<div class="top"><span class="av ic ${m.main?'':'side'}" style="--c:${c}">${ICONS.svg(m.icon||'pin')}</span><h2><span class="kind">${m.main?'Story':'Optional'} · ${m.flight?'Flight':TYPES[m.type].n}</span>${esc(m.title)}</h2><button class="x" id="cx" aria-label="Close">✕</button></div><p>${esc(m.brief)}</p><div class="meta"><span><b>${fmtD(m.start)}</b> ${fmtT(m.start)}</span>${m.orig&&!(window.CAL&&CAL.priv())?`<span class="orig">On your calendar: <b>${esc(m.orig)}</b></span>`:''}${m.flight?extra:`<span>${esc(m.place)}</span><span>${fmtMi(d)} away</span>`}${s==='done'?'<span><b>Mission complete</b></span>':s==='live'?'<span><b>In progress</b></span>':soon(m)?'<span><b>Starting soon</b></span>':''}</div><div class="act"><button class="pri" id="cw">${dest===m?'Remove destination':'Set destination'}</button><button id="cd">${doneSet.has(m.id)?'Undo complete':'Mark complete'}</button><button id="cs">Share</button>${m.flight&&window.CAL&&CAL.source==='mine'?'<button id="cer" title="Fix where this flight leaves from or lands">Edit route</button><button id="cnm" title="Leave this flight off your map and stats">Not my flight</button>':''}${m.link&&/^https:\/\/(www\.)?google\.com\/calendar\//.test(m.link)&&!(window.CAL&&CAL.priv())?`<a class="gcal" href="${esc(m.link)}" target="_blank" rel="noopener">Open in Google Calendar</a>`:''}</div>`;
 if(tab==='map')card.classList.add('on');
 render();syncKeys();
 if(fly)flyTo(m);else place();
 $('#cx').onclick=close;$('#cw').onclick=toggleDest;if($('#cnm'))$('#cnm').onclick=()=>CAL.notMine(m.id);
 if($('#cer'))$('#cer').onclick=()=>{if($('#rtf'))return;const f=document.createElement('form');f.id='rtf';f.className='rtf';
  f.innerHTML=`<label>From <input name="f" maxlength="40" value="${esc(m.flight[0])}" autocomplete="off"></label><span>→</span><label>To <input name="t" maxlength="40" value="${esc(m.flight[1])}" autocomplete="off"></label><button class="pri">Save</button><em role="status"></em>`;
  card.querySelector('.act').before(f);f.f.select();
  f.onsubmit=async e=>{e.preventDefault();const st=f.querySelector('em');st.textContent='Saving…';try{await CAL.setRoute(m.id,f.f.value,f.t.value)}catch(er){st.textContent=er.message}}};
 $('#cd').onclick=()=>{doneSet.has(m.id)?doneSet.delete(m.id):doneSet.add(m.id);store.set('mm-done',[...doneSet]);if(doneSet.has(m.id))passed(m);else toast('Mission back on the list');select(m,false)};
 $('#cs').onclick=async()=>{const u=location.href.split('#')[0]+'#'+m.id;try{await navigator.clipboard.writeText(u);toast('Mission link copied')}catch(e){toast('Copy this link: '+u)}};
 try{history.replaceState(null,'','#'+m.id)}catch(e){}
}
function showPlace(f){
 const p={poi:1,id:'poi',n:f.properties['name:en']||f.properties.name||'Unnamed place',c:f.layer.id.startsWith('poi-fun')?(BLK.find(k=>BL[k].cl.includes(f.properties.class))||'shop'):f.layer.id.slice(4),lat:f.geometry.coordinates[1],lon:f.geometry.coordinates[0],sub:(f.properties.subclass||f.properties.class||'').replace(/_/g,' '),ic:placeIcon(f.properties)};
 sel=p;const card=$('#card');card.style.setProperty('--c',PK(p.c).c);
 const nm=M.filter(m=>!m.flight&&miles(p,m)<.6).sort((a,b)=>miles(p,a)-miles(p,b))[0];
 card.innerHTML=`<div class="top"><span class="av ic" style="--c:${PK(p.c).c}">${ICONS.svg(p.ic||icOf(p.c))}</span><h2><span class="kind">Place · ${esc(p.sub||PK(p.c).n)}</span>${esc(p.n)}</h2><button class="x" id="cx" aria-label="Close">✕</button></div><div class="meta" style="margin-top:10px"><span>${fmtMi(miles(HOME,p))} from home</span><span>From OpenStreetMap</span></div>${nm?`<p style="margin:10px 0 0;font-size:15px;color:var(--mute)">Near your mission <b style="color:var(--ink)">${esc(nm.title)}</b>, ${fmtMi(miles(p,nm))} away.</p>`:''}<div class="act"><button class="pri" id="cw">${dest&&dest.lat===p.lat&&dest.lon===p.lon?'Remove destination':'Set destination'}</button></div>`;
 if(tab==='map')card.classList.add('on');syncKeys();place();
 $('#cx').onclick=close;$('#cw').onclick=toggleDest;
}
function close(){if(tab!=='map')return setTab('map');sel=null;$('#card').classList.remove('on');try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}render();syncKeys()}
function toggleDest(){if(!sel)return;const same=dest&&dest.lat===sel.lat&&dest.lon===sel.lon;dest=same?null:sel;
 if(dest){ // get the card out of the way and show the whole route, like a GPS
  sel=null;$('#card').classList.remove('on');try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  routes={};mode=store.get('mm-mode',null);render();syncKeys();routeBar();fitRoute();if(!dest.flight)planRoutes();autoNet();
 }else{toast('Destination removed');routeBar();if(sel.poi){$('#cw').textContent='Set destination';drawPins()}else select(sel,false)}}
// ---- Transit options: drive, rideshare, subway, bike, walk ----
// Drive, bike and walk follow real streets via the free OSRM servers at routing.openstreetmap.de (OpenStreetMap data).
// Subway and rideshare are estimates. If routing is unreachable every mode falls back to an estimate.
const MODES={
 drive:{n:'Drive',c:'#ff4f9a',p:'routed-car',mph:14,svg:'<path d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11v6h-2.2v-1.6H7.2V17H5zM7 11h10l-1.1-3.2H8.1zm.5 3a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2zm9 0a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2z"/>'},
 ride:{n:'Rideshare',c:'#9b6bff',svg:'<path d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11v6h-2.2v-1.6H7.2V17H5zM7 11h10l-1.1-3.2H8.1z"/><circle cx="12" cy="3.2" r="2" />'},
 subway:{n:'Subway',c:'#2f7dea',dash:[1.2,1.4],svg:'<path d="M7 3h10a3 3 0 0 1 3 3v8a3 3 0 0 1-2.2 2.9L19.5 19h-2.3l-1.5-2H8.3l-1.5 2H4.5l1.7-2.1A3 3 0 0 1 4 14V6a3 3 0 0 1 3-3zm-1 4v4h12V7zm2 8.2a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4zm8 0a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z"/>'},
 bike:{n:'Bike',c:'#1fa86b',p:'routed-bike',mph:9.5,max:25,svg:'<path d="M5.5 18.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7zm0-1.8a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4zm13 1.8a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7zm0-1.8a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4zM10 7h3.4l1.3 2.6h-4.3l2.2 4.6-1.6.8-3.4-7zm4.6-2.5h2.6V6h-1.7zM12 13.6l3.3-4 3.6 5.3-1.5 1-2.3-3.5-2 2.4z"/>'},
 walk:{n:'Walk',c:'#f29a1f',p:'routed-foot',mph:3,max:5,dash:[0.1,2],svg:'<circle cx="13" cy="4" r="2"/><path d="M10.7 7.4l2.9-.6 2 3.5 2.6 1-.6 1.6-3.2-1.2-.9-1.5-.8 3.5 2.4 2.6.8 4.7h-1.8l-.7-3.9-2.4-2.3-1 4.6-1.4 1.6H7.4l2-2.7z"/>'}};
const MODE_KEYS=Object.keys(MODES);
// cities where "Subway" makes sense
const METROS=[['New York',40.73,-73.95,22],['Boston',42.35,-71.07,10],['Miami',25.77,-80.2,12],['Lisbon',38.73,-9.15,8],['Barcelona',41.39,2.16,9]];
let mode=store.get('mm-mode',null),routes={},routeReq=0;
const metroOf=p=>METROS.find(c=>miles(p,{lat:c[1],lon:c[2]})<c[3]);
// where the trip starts: home, or the arrival airport when the mission is in another city
function origin(){if(miles(HOME,dest)<80)return {lat:HOME.lat,lon:HOME.lon,name:'Home'};
 const a=Object.entries(AP).sort((x,y)=>miles(x[1],dest)-miles(y[1],dest))[0];return {lat:a[1].lat,lon:a[1].lon,name:a[0]}}
function modesFor(){const o=origin(),d=miles(o,dest),m=metroOf(o),n=metroOf(dest);
 return MODE_KEYS.filter(k=>k==='subway'?(d>.7&&(window.LIVE&&LIVE.on()?d<80:m&&m===n)):!(MODES[k].max&&d>MODES[k].max))}
function defaultMode(){const ok=modesFor(),d=miles(origin(),dest);if(mode&&ok.includes(mode))return mode;return d<1.2?'walk':ok.includes('subway')?'subway':'drive'}
function estimate(k,o){const d=miles(o,dest),line=gc(o,dest,24);
 if(k==='subway'){const walk=Math.min(d,.5)*2/3*60; // walk to and from stations
  return {line,min:walk+5+d*1.25/17*60,mi:d*1.25,est:1}}
 const mph=MODES[k==='ride'?'drive':k].mph,f=k==='walk'?1.25:1.3;return {line,min:d*f/mph*60+(k==='ride'?5:0),mi:d*f,est:1}}
async function osrm(k,o){const prof=MODES[k].p,u=`https://routing.openstreetmap.de/${prof}/route/v1/driving/${o.lon},${o.lat};${dest.lon},${dest.lat}?overview=full&geometries=geojson&steps=true`;
 const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),8000);
 try{const r=await fetch(u,{signal:ctl.signal});const j=await r.json();const rt=j.routes&&j.routes[0];if(!rt)throw 0;
  return {line:rt.geometry.coordinates,min:rt.duration/60,mi:rt.distance/1609.34,steps:osrmSteps(rt)}}finally{clearTimeout(t)}}
// fill routes[] for every mode; real streets where possible, estimates otherwise
// fill routes[] for every mode: live HERE data when a key is set, else real streets from OSRM, else estimates
async function planRoutes(refresh){const id=++routeReq,o=origin(),key=`${o.lat},${o.lon}>${dest.lat},${dest.lon}`;
 if(!refresh){if(routes.key===key)return;routes={key};altSel=0;for(const k of modesFor())routes[k]=estimate(k,o);routeBar();drawRoute()}
 const done=(k,r)=>{if(id!==routeReq||!dest)return;if(k==='subway'&&r.alts){if(refresh&&routes.subway&&routes.subway.alts)altSel=Math.min(altSel,r.alts.length-1);else altSel=r.alts.indexOf(r.alts.slice().sort((a,b)=>a.end-b.end)[0]);r={...r.alts[altSel],alts:r.alts}}routes[k]=r;if(k==='drive'&&routes.ride)routes.ride={...r,min:r.min+5};
  routeBar();if(mode===k||(k==='drive'&&mode==='ride')){drawRoute();if(!refresh)fitRoute()}};
 const live=window.LIVE&&LIVE.on(),d={lat:dest.lat,lon:dest.lon};
 const jobs=['drive','bike','walk'].filter(k=>routes[k]).map(k=>(live?LIVE.route(k,o,d).catch(()=>osrm(k,o)):osrm(k,o)).then(r=>done(k,r)).catch(()=>{}));
 if(live&&routes.subway)jobs.push(LIVE.transit(o,d).then(r=>done('subway',r)).catch(()=>{}));
 await Promise.all(jobs);if(id===routeReq)routes.at=Date.now()}
// keep live times fresh while a destination is set
setInterval(()=>{if(dest&&!dest.flight&&window.LIVE&&LIVE.on()&&!document.hidden)planRoutes(true)},120000);
const mName=k=>k==='subway'&&window.LIVE&&LIVE.on()&&!metroOf(dest)?'Transit':MODES[k].n;
const fmtMin=m=>m<60?`${Math.max(1,Math.round(m))} min`:fmtH(m/60);
function curRoute(){return dest&&!dest.flight&&routes[mode]}
function drawRoute(){if(!ready)return;let r=curRoute(),src=map.getSource('dest');if(!src)return;
 if(drawTrip())r=null;
 src.setData(r?{type:'FeatureCollection',features:[{type:'Feature',properties:{},geometry:{type:'LineString',coordinates:r.line}}]}:{type:'FeatureCollection',features:[]});
 const md=MODES[mode]||MODES.drive;map.setPaintProperty('dest','line-color',md.c);map.setPaintProperty('dest','line-dasharray',md.dash||undefined);map.setPaintProperty('dest-case','line-opacity',md.dash?0:.35)}
function setMode(k){if(!dest||dest.flight||!routes[k])return;mode=k;store.set('mm-mode',k);autoNet();routeBar();drawRoute();fitRoute()}
let netAuto=false;
// the transit map turns on by itself with the Subway option, and off again when it was not the person's choice
function autoNet(){const want=!!(dest&&!dest.flight&&mode==='subway');if(want&&!netOn){netAuto=true;setNet(true)}else if(!want&&netAuto){netAuto=false;setNet(false)}}
// hand the trip to Google Maps for live traffic and transit (free deep link, no key)
function gmLink(){if(dest.flight)return '';const o=origin(),tm={drive:'driving',ride:'driving',subway:'transit',bike:'bicycling',walk:'walking'}[mode]||'driving';
 const u=`https://www.google.com/maps/dir/?api=1&origin=${o.lat},${o.lon}&destination=${dest.lat},${dest.lon}&travelmode=${tm}`;
 return `<a id="rg" href="${u}" target="_blank" rel="noopener" title="Live directions in Google Maps" aria-label="Open live directions in Google Maps"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z"/></svg>Live</a>`}
function routeBar(){const el=$('#route');if(!dest){el.classList.remove('on');routes={};routeReq++;autoNet();drawTrip();return}
 const name=dest.poi?dest.n:dest.title,ic=dest.poi?(dest.ic||icOf(dest.c)):(dest.icon||'pin');let info='',chips='';
 if(dest.flight){const d=miles(AP[dest.flight[0]],AP[dest.flight[1]]);info=`${dest.flight[0]} → ${dest.flight[1]} · ${fmtMi(d)} · ${fmtH(dest.len)} flight`}
 else{if(!routes[mode])mode=defaultMode();const r=routes[mode],o=origin();
  info=r?`${fmtMi(r.mi)} · ${r.est?'about ':''}${fmtMin(r.min)} by ${mName(mode).toLowerCase()}${o.name!=='Home'?' from '+o.name:''}`:'Planning route…';
  if(r&&r.delay>=1)info+=` · <em class="nb tr ${r.delay>=10?'bad':''}">+${Math.round(r.delay)} min traffic</em>`;
  if(r&&r.lines&&r.lines.length)info+=` · <em class="nb">${r.lines.map(l=>`<em class="ln" style="--lc:${l.c}">${esc(l.n)}</em>`).join(' → ')}</em>${r.leave?` · <em class="nb">leaves ${r.leave.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}</em>`:''}`;
  chips='<div class="modes" role="radiogroup" aria-label="How to get there">'+modesFor().map((k,i)=>{const r=routes[k];return `<button role="radio" aria-checked="${k===mode}" data-m="${k}" style="--mc:${MODES[k].c}" title="${mName(k)} (${i+1})"><svg viewBox="0 0 24 24" aria-hidden="true">${MODES[k].svg}</svg><span><b>${r?fmtMin(r.min):'…'}</b><i>${r&&r.live?'<u class="lv"></u>':''}${mName(k)}${r&&r.est?' · est.':''}</i></span></button>`}).join('')+'</div>'}
const tp=tripPanel();el.classList.toggle('tall',/class="(alts|tturn)"/.test(tp));
 el.style.setProperty('--mc',dest.flight?'#4aa8ff':MODES[mode].c);
 el.innerHTML=`<div class="rr"><span class="ri">${ICONS.svg(ic)}</span><span class="rt"><small>Destination</small><b>${esc(name)}</b><span>${info}</span></span>${gmLink()}<button id="rd">Details</button><button id="rx" aria-label="Remove destination">✕</button></div>${chips}${window.LIVE&&LIVE.on()&&LIVE.err&&!dest.flight&&!Object.values(routes).some(r=>r&&r.live)?`<p class="lerr">Live traffic is off right now (${esc(LIVE.err)}). Showing open map routes instead.</p>`:''}${tp}`;
 el.classList.add('on');
 el.querySelectorAll('.modes button').forEach(b=>b.onclick=()=>setMode(b.dataset.m));bindTrip(el);
 $('#rd').onclick=()=>{dest.poi?(sel=dest,$('#card').classList.add('on'),place()):select(dest,false);setTimeout(()=>{if(sel===dest)fitRoute()},60)};
 $('#route .rt').onclick=fitRoute;$('#route .rt').title='Show the whole route';
 $('#rx').onclick=()=>{dest=null;routeBar();render();syncKeys();toast('Destination removed')}}
function syncKeys(){$('#kWay span').textContent=(sel&&dest===sel)||(!sel&&dest)?'Remove destination':'Set destination';$('#kWay').disabled=!sel&&!dest}
function addMarker(){if(!ready)return;const c=map.getCenter();marks.push({lat:+c.lat.toFixed(5),lon:+c.lng.toFixed(5)});store.set('mm-marks',marks);toast('Marker added under the ring');drawPins()}
function step(n){const v=vis();if(!v.length)return;const i=sel&&!sel.poi?v.indexOf(sel):-1;select(v[(i+n+v.length)%v.length],true);$('#m-'+sel.id)?.scrollIntoView({block:'nearest'})}
let tt;function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('on'),2200)}
const RM=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const pad=()=>{const w=boxM().width,b=dest?150:80;return w>620?{top:130,bottom:b,left:80,right:260}:{top:100,bottom:b,left:30,right:30}};
function flyTo(m){if(!ready)return;
 if(m.flight){const pts=gc(AP[m.flight[0]],AP[m.flight[1]]);return fitPts(pts)}
 const w=boxM().width;map.flyTo({center:ll(m),zoom:Math.max(map.getZoom(),14.5),padding:{left:0,top:120,right:w>620?240:0,bottom:0},speed:1.4,essential:true,...(RM()?{duration:0}:{})})}
function fitPts(pts){if(!ready||!pts.length)return;let b=new maplibregl.LngLatBounds(pts[0],pts[0]);for(const p of pts)b.extend(p);map.setPadding({top:0,bottom:0,left:0,right:0});map.fitBounds(b,{padding:pad(),maxZoom:13.5,duration:RM()?0:1600})}
function routePts(){if(dest.flight)return gc(AP[dest.flight[0]],AP[dest.flight[1]],64);const r=curRoute();return r?r.line:gc(origin(),dest,24)}
// Frame the whole route, endpoint to endpoint, inside the part of the map that no overlay covers
function routePad(){const b=boxM(),vis=el=>el&&el.offsetParent!==null&&getComputedStyle(el).opacity!=='0',r=el=>el.getBoundingClientRect();
 let top=20,bottom=44,left=90,right=90;
 for(const id of ['#tl','#tabs','#hud']){const el=$(id);if(vis(el))top=Math.max(top,r(el).bottom-b.top+16)}
 top+=62; // pins and the "Destination" tag stand above their point
 const rt=$('#route');if(rt.classList.contains('on')){const q=r(rt);
  if(q.height>b.height*.4&&q.right-b.left<b.width*.6)left=Math.max(left,q.right-b.left+40); // docked as a side sheet
  else bottom=Math.max(bottom,b.bottom-q.top+28)}
 const k=$('#keys');if(vis(k))right=Math.max(right,b.right-r(k).left+16);
 const cd=$('#card');if(cd.classList.contains('on')&&dest&&sel===dest)right=Math.max(right,cd.offsetWidth+56); // leave room for the open card beside the pin
 const fit=(a,c,size)=>{const s=a+c,max=size*.6;return s>max?[a*max/s,c*max/s]:[a,c]};
 [top,bottom]=fit(top,bottom,b.height);[left,right]=fit(left,right,b.width);
 return{top:Math.round(top),bottom:Math.round(bottom),left:Math.round(left),right:Math.round(right)}}
function fitRoute(){if(!ready||!dest)return;const pts=routePts().map(p=>Array.isArray(p)?p:[p.lon,p.lat]);
 let b=new maplibregl.LngLatBounds(pts[0],pts[0]);for(const p of pts)b.extend(p);
 map.stop();map.setPadding({top:0,bottom:0,left:0,right:0});map.fitBounds(b,{padding:routePad(),maxZoom:16,bearing:map.getBearing(),pitch:map.getPitch(),duration:RM()?0:1400,essential:true})}
function fitVisible(){const v=vis();if(!v.length)return;const pts=[ll(HOME)];for(const m of v){pts.push(ll(m));if(m.flight)pts.push(ll(AP[m.flight[1]]))}fitPts(pts)}
function toggleIdx(){$('#app').classList.toggle('closed');setTimeout(()=>{map?.resize();place()},320)}
function toggleView(){if(!ready)return;pitched=!pitched;map.easeTo({pitch:pitched?55:0,bearing:pitched?-17:0,duration:RM()?0:800});$('#kView span').textContent=pitched?'2D view':'3D view'}
$('#kRe').onclick=()=>ready&&map.flyTo({center:ll(HOME),zoom:Math.max(map.getZoom(),13.5),...(RM()?{duration:0}:{})});
$('#kMk').onclick=addMarker;$('#kNet').onclick=()=>{netAuto=false;setNet(!netOn)};$('#kX').onclick=close;$('#kWay').onclick=()=>{if(!sel&&dest){dest=null;routeBar();render();syncKeys();toast('Destination removed')}else toggleDest()};$('#kIdx').onclick=toggleIdx;$('#kView').onclick=toggleView;
addEventListener('keydown',e=>{if(e.target.matches('input,textarea,select')){if(e.key==='Escape')e.target.blur();return}
 const k=e.key;
 if(k==='/'){e.preventDefault();if($('#app').classList.contains('closed'))toggleIdx();$('#q').focus()}
 else if(k==='Escape'){if($('#help'))toggleHelp(false);else if($('#yir'))toggleYir(false);else if($('#locp').classList.contains('on'))toggleLoc(false);else close()}else if(k==='?')toggleHelp();else if(k==='y'||k==='Y')toggleYir();else if(k==='w'||k==='W'){if(!$('#wrap'))wrapped(yirYear??(yrs().includes(now.getFullYear())?now.getFullYear():0))}else if(k==='p'||k==='P')replayIntro();else if(k==='l'||k==='L')toggleLoc();else if(k==='t'||k==='T'){netAuto=false;setNet(!netOn)}else if(/^[1-5]$/.test(k)&&dest&&!dest.flight){const m=modesFor()[+k-1];if(m)setMode(m)}else if(k==='r'||k==='R')$('#kRe').click();else if(k==='m'||k==='M')addMarker();else if(k==='i'||k==='I')toggleIdx();else if(k==='v'||k==='V')toggleView();
 else if(k==='q'||k==='Q')setTab(TABS[(TABS.indexOf(tab)+2)%3]);else if(k==='e'||k==='E')setTab(TABS[(TABS.indexOf(tab)+1)%3]);
 else if(k==='ArrowDown'){e.preventDefault();step(1)}else if(k==='ArrowUp'){e.preventDefault();step(-1)}
 else if(k==='Enter'&&(sel||dest)&&!e.target.closest('button'))$('#kWay').click()});
addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(id&&id!==sel?.id)openId(id)});

function svgImage(svg,size){return new Promise((res,rej)=>{const img=new Image(size,size);img.onload=()=>res(img);img.onerror=rej;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})}
async function addIcons(){
 const S=64;
 for(const k of Object.keys(PT)){if(k==='fun')continue;
  map.addImage('i-'+k,await svgImage(ICONS.svg(k,S),S),{pixelRatio:2});
 }
 for(const k of new Set([...PIC.map(p=>p[0]),...NAMEW.map(p=>p[0]),...FOODW.map(p=>p[0]),'church','bag']))map.addImage('p-'+k,await svgImage(ICONS.svg(k,48),48),{pixelRatio:2});
 map.addImage('i-plane',await svgImage(`<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 24 24">${GLYPH.plane}</svg>`,S),{pixelRatio:2});
}
function boot(){
 try{
  map=new maplibregl.Map({container:'gl',style:missionStyle(),center:ll(HOME),zoom:2,attributionControl:{compact:true,customAttribution:'<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> Data from <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> · Transit: MTA, PATH, NJ Transit GTFS · Routing: HERE, OSRM'},maxPitch:70});
 }catch(e){$('#load').textContent='This map needs WebGL, which this browser has turned off.';return}
 map.on('error',e=>console.warn(e&&e.error));
 setTimeout(()=>{if(!ready&&$('#load'))$('#load').innerHTML='<span style="max-width:340px;text-align:center;line-height:1.3">The map is taking longer than usual. Your missions are in the list, and the map will appear as soon as it loads.</span>'},15000);
 map.on('load',async()=>{
  await addIcons().catch(console.error);
  map.addSource('zones',{type:'geojson',data:{type:'FeatureCollection',features:[]}});
  map.addLayer({id:'zones',type:'circle',source:'zones',paint:{'circle-color':['get','c'],'circle-opacity':.16,'circle-stroke-color':['get','c'],'circle-stroke-width':2,'circle-stroke-opacity':.6,'circle-radius':['interpolate',['exponential',2],['zoom'],10,4,16,240],'circle-pitch-alignment':'map'}},'water-name');
  map.addLayer({id:'poi-fun',type:'circle',source:'omt','source-layer':'poi',minzoom:11.5,maxzoom:15.6,filter:['!=',BLC,''],layout:{visibility:hiddenP.has('fun')?'none':'visible','circle-sort-key':['get','rank']},paint:{'circle-color':['match',BLC,...BLK.flatMap(k=>[k,BL[k].c]),'#888'],'circle-radius':['interpolate',['linear'],['zoom'],11.5,1.4,13,2.4,15,3.6],'circle-stroke-color':'#ffffff','circle-stroke-width':['interpolate',['linear'],['zoom'],11.5,.4,14,1],'circle-opacity':['interpolate',['linear'],['zoom'],11.5,.6,13,.95]}});
  map.addLayer({id:'poi-funi',type:'symbol',source:'omt','source-layer':'poi',minzoom:15.6,filter:['all',['!=',BLC,''],['!',['in',['get','class'],['literal',['restaurant','fast_food','cafe','bar','beer','ice_cream','bakery']]]]],layout:{visibility:hiddenP.has('fun')?'none':'visible','icon-image':['concat','p-',PICX],'icon-size':['interpolate',['linear'],['zoom'],15.6,.6,18,.85],'icon-allow-overlap':false,'icon-padding':1,'symbol-sort-key':['get','rank'],'text-field':['step',['zoom'],'',16.5,['coalesce',['get','name:en'],['get','name']]],'text-font':['Noto Sans Regular'],'text-size':10.5,'text-offset':[0,1.3],'text-anchor':'top','text-optional':true,'text-max-width':8},paint:{'text-color':'#4a5166','text-halo-color':'#fff','text-halo-width':1.4}});
  for(const [k,v] of Object.entries(PT))if(k!=='fun')map.addLayer({id:'poi-'+k,type:'symbol',source:'omt','source-layer':'poi',minzoom:v.min,filter:POIF[k],layout:{'icon-image':k==='food'?['concat','p-',PICX]:'i-'+k,'icon-size':['interpolate',['linear'],['zoom'],v.min,.75,17,1],'icon-allow-overlap':false,'symbol-sort-key':['get','rank'],
   'text-field':['step',['zoom'],'',16,['coalesce',['get','name:en'],['get','name']]],'text-font':['Noto Sans Regular'],'text-size':11,'text-offset':[0,1.4],'text-anchor':'top','text-optional':true},paint:{'text-color':'#5d6577','text-halo-color':'#fff','text-halo-width':1.2,'icon-opacity':.95}});
  map.addSource('flights',{type:'geojson',data:{type:'FeatureCollection',features:[]}});
  // other flights: a faint contrail. Selected flight: glowing gradient trail with a moving plane
  map.addLayer({id:'flight',type:'line',source:'flights',layout:{'line-cap':'round'},paint:{'line-color':'#2d3550','line-opacity':['case',['==',['get','sel'],1],0,['==',['get','done'],1],.15,.35],'line-width':['interpolate',['linear'],['zoom'],2,1.2,8,2]}});
  map.addLayer({id:'flight-hit',type:'line',source:'flights',paint:{'line-color':'#000','line-opacity':0,'line-width':14}});
  map.addSource('flight-sel',{type:'geojson',lineMetrics:true,data:{type:'FeatureCollection',features:[]}});
  map.addLayer({id:'flight-sel-glow',type:'line',source:'flight-sel',layout:{'line-cap':'round'},paint:{'line-color':'#ffffff','line-opacity':.45,'line-width':8,'line-blur':6}});
  map.addLayer({id:'flight-sel',type:'line',source:'flight-sel',layout:{'line-cap':'round'},paint:{'line-width':['interpolate',['linear'],['zoom'],2,2.2,8,3.5],'line-gradient':['interpolate',['linear'],['line-progress'],0,'rgba(74,168,255,0.2)',.6,'#4aa8ff',1,'#1f6fd6']}});
  map.addSource('ends',{type:'geojson',data:{type:'FeatureCollection',features:[]}});
  map.addLayer({id:'ends',type:'circle',source:'ends',paint:{'circle-radius':['case',['==',['get','sel'],1],4.5,3],'circle-color':'#ffffff','circle-stroke-color':'#1e2230','circle-stroke-width':1.5,'circle-opacity':['case',['==',['get','sel'],1],1,.7],'circle-stroke-opacity':['case',['==',['get','sel'],1],1,.5]}});
  map.addSource('planes',{type:'geojson',data:{type:'FeatureCollection',features:[]}});
  map.addLayer({id:'planes',type:'symbol',source:'planes',layout:{'icon-image':'i-plane','icon-size':.7,'icon-rotate':['get','rot'],'icon-rotation-alignment':'map','icon-allow-overlap':true,'icon-ignore-placement':true}});
  map.addSource('dest',{type:'geojson',data:{type:'FeatureCollection',features:[]}});
  map.addLayer({id:'dest-case',type:'line',source:'dest',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#1e2230','line-opacity':.35,'line-width':9}});
  map.addLayer({id:'dest',type:'line',source:'dest',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#ff4f9a','line-width':5}});
  addTransitLayers();if(netOn){netOn=false;setNet(true)}
  for(const k of [...Object.keys(PT).filter(k=>k!=='fun'),'fun','funi']){
   map.on('click','poi-'+k,e=>{const f=e.features&&e.features[0];if(f)showPlace(f)});
   map.on('mouseenter','poi-'+k,()=>map.getCanvas().style.cursor='pointer');map.on('mouseleave','poi-'+k,()=>map.getCanvas().style.cursor='');
  }
  map.on('click','flight-hit',e=>{const id=e.features?.[0]?.properties.id;const m=ALL.find(x=>x.id===id);if(m)select(m,false)});
  const meEl=document.createElement('div');meEl.id='me';meEl.innerHTML='<svg width="30" height="30" viewBox="0 0 30 30" aria-label="You"><circle cx="15" cy="15" r="13" fill="#1e2230" fill-opacity=".8"/><path d="M15 5l7 18-7-4.5-7 4.5z" fill="#fff" stroke-linejoin="round"/></svg>';
  meMarker=new maplibregl.Marker({element:meEl,draggable:true}).setLngLat(ll(HOME)).addTo(map);
  meMarker.on('dragstart',()=>meEl.classList.add('drag'));meMarker.on('dragend',()=>{meEl.classList.remove('drag');const p=meMarker.getLngLat();setMe(p.lat,p.lng,'Dropped pin',false)});
  meEl.title='You are here. Drag to move, click for location options';meEl.addEventListener('click',e=>{e.stopPropagation();if(!meEl.classList.contains('drag'))toggleLoc(true)});
  ready=true;$('#load').remove();
  if(innerWidth<=760)setTimeout(()=>document.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show'),300); // keep credits folded on phones
  let aT,cT=0;map.on('move',()=>{place();const t=performance.now();if(t-cT>120){cT=t;cluster()}});map.on('moveend',cluster);map.on('moveend',()=>{clearTimeout(aT);aT=setTimeout(areaName,80)});
  map.on('rotate',()=>{meEl.firstChild.style.transform=`rotate(${-map.getBearing()}deg)`});
  render();
  const hid=location.hash.slice(1),first=M.find(m=>status(m)!=='done')||M[0];
  // open on the globe, then fly into this week's missions
  const go=()=>{if(ALL.some(m=>m.id===hid))openId(hid);else{fitVisible();if(first)setTimeout(()=>{if(!$('#intro')&&!sel&&!dest)select(first,true)},1800)}};
  const go2=()=>{go();if(!store.get('gp-howto',0)&&!hid)setTimeout(()=>{if(!$('#intro')&&!$('#yir')&&!$('#calp.on'))toggleHelp(true)},2600)};
  if(!hid&&wantIntro())intro(go2);else setTimeout(go2,400);
 });
}
// Transit network (subway, PATH, LIRR, Metro-North, NJ Transit from open GTFS data) and the trip panel:
// transit itineraries with every stop and transfer, and turn-by-turn steps for drive, bike and walk.
let NET=null,netReq=null,netOn=false,altSel=0,stepsOpen=store.get('mm-steps',false);
const AGENCY_IC={'Subway':'subway','PATH':'subway','LIRR':'train','Metro-North':'train','NJ Transit':'train'};
function loadNet(){return netReq||(netReq=fetch('transit.json?'+((document.querySelector('script[src*="app.js"]')||{}).src||'').split('?')[1]).then(r=>r.json()).then(d=>{NET=d;return d}))}
function netGeo(){const R=NET.routes,A=NET.agencies;
 const lines={type:'FeatureCollection',features:NET.lines.map(([r,c])=>({type:'Feature',properties:{c:R[r][3],a:R[r][0],sub:R[r][0]===0?1:0},geometry:{type:'LineString',coordinates:c}}))};
 const st={type:'FeatureCollection',features:NET.stations.map(([n,x,y,a,rs],i)=>({type:'Feature',id:i,properties:{n,a,ag:A[a],sub:a===0?1:0,rs:rs.join(',')},geometry:{type:'Point',coordinates:[x,y]}}))};
 return {lines,st}}
function addTransitLayers(){
 const empty={type:'FeatureCollection',features:[]},before='dest-case';
 map.addSource('net',{type:'geojson',data:empty});map.addSource('net-st',{type:'geojson',data:empty});map.addSource('trip',{type:'geojson',data:empty});map.addSource('trip-st',{type:'geojson',data:empty});
 const vis={visibility:'none'};
 // every other city: rail, subway, light rail and tram lines and their stations straight from the map tiles
 const WSUB=['subway','light_rail','tram','monorail','rail','narrow_gauge','funicular'],WC=['match',['get','subclass'],'subway','#2f6fe0','light_rail','#19a38a','tram','#19a38a','monorail','#19a38a','funicular','#19a38a','#e8743b'];
 map.addLayer({id:'wnet-case',type:'line',source:'omt','source-layer':'transportation',minzoom:8,filter:['all',['in',['get','class'],['literal',['rail','transit']]],['in',['get','subclass'],['literal',WSUB]],['!=',['get','service'],'yard'],['!=',['get','service'],'siding']],layout:{...vis,'line-join':'round','line-cap':'round'},paint:{'line-color':'#ffffff','line-opacity':.8,'line-width':['interpolate',['linear'],['zoom'],8,1.6,12,3.4,15,6.5]}},before);
 map.addLayer({id:'wnet-line',type:'line',source:'omt','source-layer':'transportation',minzoom:8,filter:['all',['in',['get','class'],['literal',['rail','transit']]],['in',['get','subclass'],['literal',WSUB]],['!=',['get','service'],'yard'],['!=',['get','service'],'siding']],layout:{...vis,'line-join':'round','line-cap':'round'},paint:{'line-color':WC,'line-opacity':.85,'line-width':['interpolate',['linear'],['zoom'],8,.8,12,1.8,15,4]}},before);
 map.addLayer({id:'wnet-st',type:'circle',source:'omt','source-layer':'poi',minzoom:11,filter:['all',['==',['get','class'],'railway'],['in',['get','subclass'],['literal',['station','halt','subway','tram_stop','light_rail']]]],layout:vis,paint:{'circle-radius':['interpolate',['linear'],['zoom'],11,2.6,15,6],'circle-color':'#ffffff','circle-stroke-color':'#1e2230','circle-stroke-width':1.5}},before);
 map.addLayer({id:'wnet-st-label',type:'symbol',source:'omt','source-layer':'poi',minzoom:13,filter:['all',['==',['get','class'],'railway'],['in',['get','subclass'],['literal',['station','halt','subway','tram_stop','light_rail']]]],layout:{...vis,'text-field':['coalesce',['get','name:en'],['get','name']],'text-font':['Noto Sans Bold'],'text-size':11,'text-offset':[0,1],'text-anchor':'top','text-optional':true},paint:{'text-color':'#1e2230','text-halo-color':'#ffffff','text-halo-width':1.6}});
 map.addLayer({id:'net-case',type:'line',source:'net',layout:{...vis,'line-join':'round','line-cap':'round'},paint:{'line-color':'#ffffff','line-opacity':.85,'line-width':['interpolate',['linear'],['zoom'],8,1.5,12,3.5,15,7]}},before);
 map.addLayer({id:'net-line',type:'line',source:'net',layout:{...vis,'line-join':'round','line-cap':'round'},paint:{'line-color':['get','c'],'line-opacity':['case',['==',['get','sub'],1],.95,.8],'line-width':['interpolate',['linear'],['zoom'],8,['case',['==',['get','sub'],1],.8,1.2],12,2,15,4.5]}},before);
 map.addLayer({id:'net-st',type:'circle',source:'net-st',layout:vis,filter:['any',['==',['get','sub'],0],['>=',['zoom'],11]],paint:{'circle-radius':['interpolate',['linear'],['zoom'],8,1.8,12,3,15,5.5],'circle-color':'#ffffff','circle-stroke-color':'#1e2230','circle-stroke-width':['interpolate',['linear'],['zoom'],8,.8,14,1.6]}},before);
 map.addLayer({id:'net-st-label',type:'symbol',source:'net-st',minzoom:13,layout:{...vis,'text-field':['get','n'],'text-font':['Noto Sans Bold'],'text-size':11,'text-offset':[0,1],'text-anchor':'top','text-optional':true},paint:{'text-color':'#1e2230','text-halo-color':'#ffffff','text-halo-width':1.6}});
 // the chosen itinerary: other options faint, walking dotted, rides in line colours
 map.addLayer({id:'trip-alt',type:'line',source:'trip',filter:['==',['get','k'],'alt'],layout:{'line-join':'round','line-cap':'round'},paint:{'line-color':'#7d8aa8','line-opacity':.55,'line-width':5}},before);
 map.addLayer({id:'trip-case',type:'line',source:'trip',filter:['==',['get','k'],'r'],layout:{'line-join':'round','line-cap':'round'},paint:{'line-color':'#ffffff','line-width':10}});
 map.addLayer({id:'trip-walk',type:'line',source:'trip',filter:['==',['get','k'],'w'],layout:{'line-join':'round','line-cap':'round'},paint:{'line-color':'#4a5166','line-width':4.5,'line-dasharray':[.1,1.8]}});
 map.addLayer({id:'trip-ride',type:'line',source:'trip',filter:['==',['get','k'],'r'],layout:{'line-join':'round','line-cap':'round'},paint:{'line-color':['get','c'],'line-width':6}});
 map.addLayer({id:'trip-st',type:'circle',source:'trip-st',paint:{'circle-radius':6,'circle-color':'#ffffff','circle-stroke-color':['get','c'],'circle-stroke-width':3}});
 map.addLayer({id:'trip-st-label',type:'symbol',source:'trip-st',layout:{'text-field':['get','n'],'text-font':['Noto Sans Bold'],'text-size':12,'text-offset':[0,-1.3],'text-anchor':'bottom','text-optional':true},paint:{'text-color':'#1e2230','text-halo-color':'#ffffff','text-halo-width':2}});
 map.on('click','net-st',e=>{const f=e.features&&e.features[0];if(f)stationPop(f)});
 map.on('click','wnet-st',e=>{if(map.queryRenderedFeatures(e.point,{layers:['net-st']}).length)return;const f=e.features&&e.features[0];if(f)stationPop({properties:{n:f.properties['name:en']||f.properties.name||'Station',ag:'',rs:'',world:1},geometry:{coordinates:[e.lngLat.lng,e.lngLat.lat]}})});
 map.on('click','trip-alt',e=>{const i=+e.features?.[0]?.properties.i;if(!isNaN(i))pickAlt(i)});
 for(const l of ['net-st','wnet-st','trip-alt']){map.on('mouseenter',l,()=>map.getCanvas().style.cursor='pointer');map.on('mouseleave',l,()=>map.getCanvas().style.cursor='')}
}
async function setNet(on){netOn=on;if(!ready)return;
 if(on&&!NET){try{await loadNet();const g=netGeo();map.getSource('net').setData(g.lines);map.getSource('net-st').setData(g.st)}catch(e){toast('Could not load the New York lines')}}
 for(const l of ['wnet-case','wnet-line','wnet-st','wnet-st-label','net-case','net-line','net-st','net-st-label'])map.setLayoutProperty(l,'visibility',netOn?'visible':'none');
 $('#kNet span').textContent=netOn?'Hide transit':'Transit map';syncNet()}
function syncNet(){const b=$('#kNet');if(b)b.classList.toggle('on',netOn)}
// station popup: name, operator and every line that stops there
let pop=null;
function badge(name,color,text,round){const c=color&&color[0]!=='#'?'#'+color:color||'#2f7dea',t=text&&text[0]!=='#'?'#'+text:text||'#fff';
 return `<span class="bdg ${round?'rd':''}" style="background:${c};color:${t}">${esc(name)}</span>`}
function routeBadge(i){const r=NET.routes[i],sub=r[0]===0;return badge(sub?r[1]:(r[2]||r[1]).replace(/ Line$| Branch$/,''),r[3],['#F6BC26','#FFD411','#A4C9AA','#C1AA72'].includes(r[3])?'#1e2230':'#fff',sub)}
function stationPop(f){const p=f.properties,rs=NET?String(p.rs||'').split(',').filter(Boolean).map(Number):[];
 const seen=new Set(),bad=rs.filter(i=>{const k=NET.routes[i][1]+NET.routes[i][2];if(seen.has(k))return false;seen.add(k);return true}).map(routeBadge).join('');
 pop&&pop.remove();pop=new maplibregl.Popup({closeButton:true,className:'stpop',maxWidth:'300px',offset:10}).setLngLat(f.geometry.coordinates)
  .setHTML(`<small>${p.ag?esc(p.ag)+(p.ag==='Subway'?'':' station'):'Station'}</small><b>${esc(p.n)}</b>${bad?`<div class="bdgs">${bad}</div>`:''}<div class="deps">${LIVE.on()?'<p class="dn">Loading next departures…</p>':''}</div><a class="dgm" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.n+' station')}" target="_blank" rel="noopener">Schedule in Google Maps</a>`).addTo(map);
 const my=pop,[lon,lat]=f.geometry.coordinates;if(LIVE.on())LIVE.departures(lat,lon).then(bs=>{if(pop!==my)return;my.getElement().querySelector('.deps').innerHTML=depHTML(bs,p.n)}).catch(()=>{if(pop===my)my.getElement().querySelector('.deps').innerHTML='<p class="dn">Live departures are not available here right now.</p>'})}
if(/[?&]qa=1/.test(location.search))window.__qa={stationPop};
function depHTML(bs,name){if(!bs.length)return '<p class="dn">No departures in the next hour.</p>';
 const nm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,''),b=bs.find(x=>nm(x.place).includes(nm(name).slice(0,6)))||bs[0],now=Date.now();
 const rows=[...b.deps].sort((x,y)=>x.t-y.t).slice(0,6).map(d=>{const m=Math.max(0,Math.round((+d.t+d.delay*1000-now)/60000));
  return `<li>${badge(d.name||d.mode,d.color||'#2f7dea',d.text||'#fff',d.mode==='subway'&&d.name.length<=3)}<span>${esc(d.head||d.agency)}</span><em>${m<1?'Now':m+' min'}${d.delay>=60?` <i>+${Math.round(d.delay/60)}</i>`:''}</em></li>`}).join('');
 return `<small class="dh">Next departures${b.place&&nm(b.place)!==nm(name)?' · '+esc(b.place):''}</small><ul>${rows}</ul>`}
// ----- trip panel -----
const tf=d=>d?d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}):'';
const mi2=m=>m<.1?`${Math.round(m*5280/10)*10} ft`:fmtMi(m);
const WALK_IC='<svg viewBox="0 0 24 24" class="wk" aria-label="walk"><path d="'+MODES.walk.svg.match(/d="([^"]+)"/)[1]+'"/><circle cx="13" cy="4" r="2"/></svg>';
function legBadge(l){const sub=l.mode==='subway'&&l.name.length<=3;return badge(l.name,l.color,l.text,sub)}
function chain(a){return a.legs.map(l=>l.kind==='walk'?(l.min>=1?WALK_IC:''):legBadge(l)).filter(Boolean).join('<i class="ch">›</i>')}
function transitPanel(r){if(!r||!r.alts)return r&&r.est?'<p class="tp-note">Live trip options could not be loaded, so this is an estimate. Tap Live to see it in Google Maps.</p>':'';
 const rows=r.alts.map((a,i)=>`<button class="alt ${i===altSel?'on':''}" data-i="${i}"><span class="t1"><b>${tf(a.start)} – ${tf(a.end)}</b><span>${fmtMin(a.min)}</span></span><span class="chain">${chain(a)}</span><span class="t2">${a.leave?`Leaves ${tf(a.leave)}`:''}${a.legs.find(l=>l.kind==='ride')?` from ${esc(a.legs.find(l=>l.kind==='ride').from)}`:''} · ${WALK_IC}${Math.round(a.walk)} min · ${a.stops} stop${a.stops===1?'':'s'}${a.transfers?` · ${a.transfers} transfer${a.transfers>1?'s':''}`:''}${a.every?` · every ${a.every} min`:''}${a.legs.some(l=>l.alert)?' · <em class="al">⚠ alert</em>':''}</span></button>`).join('');
 const a=r.alts[altSel]||r.alts[0];
 const steps=a.legs.map((l,i)=>l.kind==='walk'?`<li class="sw">${WALK_IC}<span>Walk ${fmtMin(l.min)} (${mi2(l.mi)}) to ${esc(i===a.legs.length-1?(dest.poi?dest.n:dest.title):(l.to||(a.legs[i+1]&&a.legs[i+1].from)||'the station'))}</span></li>`
  :`<li class="sr" style="--lc:${l.color[0]==='#'?l.color:'#'+l.color}"><div class="sh">${legBadge(l)}<span><b>${esc(l.long||l.name)}</b>${l.head?` toward ${esc(l.head)}`:''}<small>${esc(l.agency)}</small></span></div>
   <div class="sp"><time>${tf(l.dep)}</time><b>${esc(l.from)}</b></div>
   ${l.stops.length?`<details><summary>Ride ${l.n} stop${l.n>1?'s':''} · ${fmtMin(l.min)}</summary><ol>${l.stops.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></details>`:`<p class="rs">Ride 1 stop · ${fmtMin(l.min)}</p>`}
   <div class="sp"><time>${tf(l.arr)}</time><b>${esc(l.to)}</b>${a.legs.slice(i+1).some(x=>x.kind==='ride')?'<em>Transfer</em>':''}</div></li>`).join('');
 return `<div class="alts">${rows}</div><div class="tp-h">Trip details</div><ol class="tsteps">${steps}<li class="se"><span class="flag">🏁</span><span>Arrive ${tf(a.end)} at ${esc(dest.poi?dest.n:dest.title)}</span></li></ol>`}
const TURN={left:'M14 6l-6 6 6 6M8 12h9v8',right:'M10 6l6 6-6 6M16 12H7v8',straight:'M12 20V5M6 11l6-6 6 6',arrive:'M6 21V4h11l-2 4 2 4H6',uturn:'M8 20V9a4 4 0 0 1 8 0v4M12 10l4 4 4-4',round:'M12 20v-5M12 15a4 4 0 1 0-4-4M8 6v5h5'};
function turnIc(s){const t=(s.a||'').toLowerCase(),d=(s.dir||'').toLowerCase(),txt=(s.t||'').toLowerCase();
 const k=t.includes('depart')?'straight':t.includes('arrive')?'arrive':t.includes('round')?'round':t.includes('uturn')||txt.includes('u-turn')?'uturn':d.includes('left')||/\bleft\b/.test(txt)?'left':d.includes('right')||/\bright\b/.test(txt)?'right':'straight';
 return `<svg viewBox="0 0 24 24" class="ti"><path d="${TURN[k]}"/></svg>`}
function stepsPanel(r){if(!r||!r.steps||!r.steps.length)return r&&r.est?'<p class="tp-note">Turn-by-turn steps appear when the live route loads.</p>':'';
 return `<button class="tp-tog" aria-expanded="${stepsOpen}">Turn-by-turn · ${r.steps.length} steps<span>${stepsOpen?'▴':'▾'}</span></button>${stepsOpen?`<ol class="tturn">${r.steps.map((s,i)=>`<li><button data-s="${i}">${turnIc(s)}<span>${esc(s.t)}</span><small>${s.mi>.005?mi2(s.mi):''}</small></button></li>`).join('')}</ol>`:''}`}
function tripPanel(){if(!dest||dest.flight)return '';const r=routes[mode];
 const h=mode==='subway'?transitPanel(r):stepsPanel(r);return h?`<div class="trip">${h}</div>`:''}
function bindTrip(el){el.querySelectorAll('.alt').forEach(b=>b.onclick=()=>pickAlt(+b.dataset.i));
 const t=el.querySelector('.tp-tog');if(t)t.onclick=()=>{stepsOpen=!stepsOpen;store.set('mm-steps',stepsOpen);routeBar();fitRoute()};
 el.querySelectorAll('.tturn button').forEach(b=>b.onclick=()=>{const s=routes[mode].steps[+b.dataset.s];if(s&&s.at)map.flyTo({center:s.at,zoom:Math.max(map.getZoom(),16.5),padding:routePad(),essential:true,...(RM()?{duration:0}:{})})})}
function pickAlt(i){const r=routes.subway;if(!r||!r.alts||!r.alts[i])return;altSel=i;routes.subway={...r.alts[i],alts:r.alts};routeBar();drawRoute();fitRoute()}
function drawTrip(){if(!ready||!map.getSource('trip'))return;const r=dest&&!dest.flight&&mode==='subway'&&routes.subway,F=[],S=[];
 if(r&&r.alts){r.alts.forEach((a,i)=>{if(i!==altSel&&a.line.length>1)F.push({type:'Feature',properties:{k:'alt',i},geometry:{type:'LineString',coordinates:a.line}})});
  const a=r.alts[altSel]||r.alts[0];
  for(const l of a.legs){if(l.line.length<2)continue;const c=l.kind==='ride'?(l.color[0]==='#'?l.color:'#'+l.color):'#4a5166';
   F.push({type:'Feature',properties:{k:l.kind==='ride'?'r':'w',c},geometry:{type:'LineString',coordinates:l.line}});
   if(l.kind==='ride'){S.push({type:'Feature',properties:{c,n:l.from},geometry:{type:'Point',coordinates:l.line[0]}});S.push({type:'Feature',properties:{c,n:l.to},geometry:{type:'Point',coordinates:l.line[l.line.length-1]}})}}}
 map.getSource('trip').setData({type:'FeatureCollection',features:F});map.getSource('trip-st').setData({type:'FeatureCollection',features:S});
 return !!(r&&r.alts)}
// OSRM (free fallback) steps in plain words
const compass=b=>typeof b==='number'?['north','northeast','east','southeast','south','southwest','west','northwest'][Math.round(((b%360)+360)%360/45)%8]:'out';
function osrmSteps(rt){const out=[];for(const leg of rt.legs||[])for(const s of leg.steps||[]){const m=s.maneuver||{},n=s.name?` onto ${s.name}`:'',mod=m.modifier||'';
 let t=m.type==='depart'?`Head ${compass(m.bearing_after)}${s.name?' on '+s.name:''}`:m.type==='arrive'?'Arrive at your destination':m.type==='roundabout'||m.type==='rotary'?`At the roundabout, take exit ${m.exit||1}${n}`:m.type==='turn'||m.type==='end of road'||m.type==='fork'||m.type==='on ramp'||m.type==='off ramp'?`${mod.includes('left')?'Turn left':mod.includes('right')?'Turn right':'Continue'}${n}`:`Continue${n}`;
 if(mod.startsWith('slight')&&m.type!=='depart')t=t.replace('Turn','Bear');
 out.push({t,a:m.type,dir:mod,mi:s.distance/1609.34,min:s.duration/60,at:m.location||null})}return out}

// ----- where you are: location services, address search, drag the arrow, or the spot under the ring -----
let watchId=null;
function setMe(lat,lon,label,fly=true){Object.assign(HOME,{lat:+lat,lon:+lon,label:label||'Custom location'});store.set('mm-me',{lat:HOME.lat,lon:HOME.lon,label:HOME.label});
 if(meMarker)meMarker.setLngLat(ll(HOME));drawPins();render();locUI();
 if(dest&&!dest.flight){routes={};planRoutes();fitRoute()}else if(fly&&ready)map.flyTo({center:ll(HOME),zoom:Math.max(map.getZoom(),14),essential:true,...(RM()?{duration:0}:{})});
 if(watchId===null)toast('You are now at '+HOME.label)}
function locate(follow){if(!window.isSecureContext)return locMsg('Location services need the https version of this page.');if(!navigator.geolocation)return locMsg('This browser has no location services.');
 const ok=p=>{const c=p.coords;if(watchId!==null&&miles(HOME,{lat:c.latitude,lon:c.longitude})<.012)return;setMe(c.latitude,c.longitude,follow?'Live location':'Current location',watchId===null||!locFollowFlown);locFollowFlown=true;locMsg(`Accurate to about ${Math.round(c.accuracy*3.28)} ft.`)},
  bad=e=>{locMsg(e.code===1?'Location is blocked. Allow it for this site in your browser settings, or search an address instead.':'Could not get your location. Try again or search an address.');stopFollow()};
 locMsg('Finding you…');
 if(follow){stopFollow();locFollowFlown=false;watchId=navigator.geolocation.watchPosition(ok,bad,{enableHighAccuracy:true,maximumAge:10000,timeout:20000})}
 else navigator.geolocation.getCurrentPosition(ok,bad,{enableHighAccuracy:true,timeout:12000,maximumAge:60000})}
let locFollowFlown=false;
function stopFollow(){if(watchId!==null)navigator.geolocation.clearWatch(watchId);watchId=null;locUI()}
async function geocode(q){
 if(window.GP_CONFIG&&GP_CONFIG.hereKey){try{const r=await fetch(`https://geocode.search.hereapi.com/v1/geocode?q=${encodeURIComponent(q)}&limit=5&at=${HOME.lat},${HOME.lon}&lang=en-US&apiKey=${encodeURIComponent(GP_CONFIG.hereKey)}`);
  if(r.ok){const j=await r.json();if(j.items&&j.items.length)return j.items.map(i=>({n:i.title,lat:i.position.lat,lon:i.position.lng}))}}catch(e){}}
 const r=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=${encodeURIComponent(q)}`,{headers:{'Accept-Language':'en'}});const j=await r.json();
 return j.map(i=>({n:i.display_name,lat:+i.lat,lon:+i.lon}))}
function locMsg(t){const el=$('#locp .lm');if(el)el.textContent=t||''}
function locUI(){const p=$('#locp');if(!p)return;p.querySelector('.lc b').textContent=HOME.label||'Sample home (East Village)';
 p.querySelector('#lFollow').setAttribute('aria-pressed',watchId!==null);p.querySelector('#lFollow').textContent=watchId!==null?'Stop following me':'Follow me as I move'}
function toggleLoc(on){const p=$('#locp');on=on??!p.classList.contains('on');p.classList.toggle('on',on);if(on){locUI();setTimeout(()=>$('#lq').focus(),50)}}
{const p=document.createElement('div');p.id='locp';p.setAttribute('role','dialog');p.setAttribute('aria-label','Set your location');
 p.innerHTML=`<div class="lh"><b>Your location</b><button class="x" id="lx" aria-label="Close">✕</button></div>
 <p class="lc">Now: <b></b></p>
 <button class="pri" id="lGps"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>Use my current location</button>
 <button id="lFollow" aria-pressed="false">Follow me as I move</button>
 <form id="lf"><input id="lq" type="search" placeholder="Search an address or place" autocomplete="off" aria-label="Search an address or place"><button type="submit">Go</button></form>
 <ol id="lr"></ol>
 <div class="lrow"><button id="lRing">Use the spot under the ring</button><button id="lReset">Reset</button></div>
 <p class="lt">Tip: drag the arrow on the map to move yourself.</p><p class="lm" aria-live="polite"></p>`;
 $('#map').appendChild(p);
 $('#lx').onclick=()=>toggleLoc(false);$('#lGps').onclick=()=>{stopFollow();locate(false)};$('#lFollow').onclick=()=>watchId!==null?(stopFollow(),locMsg('Stopped following.')):locate(true);
 $('#lRing').onclick=()=>{if(!ready)return;const c=map.getCenter();setMe(c.lat,c.lng,areaName()||'Pinned spot',false)};
 $('#lReset').onclick=()=>{stopFollow();store.set('mm-me',null);setMe(HOME0.lat,HOME0.lon,'Sample home (East Village)')};
 $('#lf').onsubmit=async e=>{e.preventDefault();const q=$('#lq').value.trim();if(!q)return;locMsg('Searching…');$('#lr').innerHTML='';
  try{const res=await geocode(q);if(!res.length)return locMsg('No matches. Try a fuller address.');locMsg('');
   $('#lr').innerHTML=res.map((r,i)=>`<li><button data-i="${i}">${esc(r.n)}</button></li>`).join('');
   $('#lr').querySelectorAll('button').forEach(b=>b.onclick=()=>{const r=res[+b.dataset.i];setMe(r.lat,r.lon,r.n.split(',').slice(0,2).join(','));$('#lr').innerHTML='';$('#lq').value=''})}
  catch(err){locMsg('Search is unavailable right now. Drag the arrow instead.')}};
}
$('#kLoc').onclick=()=>toggleLoc();
/* ---------- cinematic intro and mission complete banner ---------- */
let introEl=null;
function introShow(){try{sessionStorage.setItem('gp-intro','1')}catch(e){}
 const cities=new Set(M.map(m=>m.flight?AP[m.flight[1]].city:m.city)).size,story=M.filter(m=>m.main).length;
 const el=introEl=document.createElement('div');el.id='intro';el.setAttribute('role','status');
 el.innerHTML=`<div class="in"><small>${window.CAL&&CAL.source==='mine'?'My calendar':'A calendar'}, reimagined as an open world</small><h1><span>Grand Theft</span> <span>Agenda</span></h1><p>${M.length} mission${M.length===1?'':'s'} ${rangeLabel().toLowerCase()} · ${story} story · ${cities} cit${cities===1?'y':'ies'}</p></div><button id="inSkip" type="button">Skip intro <kbd>Esc</kbd></button>`;
 document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'));
 el.skip=false;const key=e=>{e.preventDefault();e.stopPropagation();el.skip=true;el.end&&el.end()};
 el.key=key;addEventListener('keydown',key,true);el.onclick=key;
 el.fail=setTimeout(()=>{if(!ready){el.skip=true;introHide()}},12000)} // the map is slow: don't hold the page hostage
function introHide(){const el=introEl;if(!el||el.gone)return;el.gone=true;clearTimeout(el.fail);removeEventListener('keydown',el.key,true);el.classList.add('out');setTimeout(()=>el.remove(),RM()?0:700)}
function wantIntro(){return !!introEl}
function intro(done){const el=introEl;let over=false,t1=0,t2=0;
 const end=el.end=()=>{if(over)return;over=true;map.stop();clearTimeout(t1);clearTimeout(t2);introHide();done()};
 if(el.skip||el.gone)return end();
 if(RM()){t1=setTimeout(end,1500);return}
 // a slow turn of the globe, then a dive into home
 map.jumpTo({center:[HOME.lon+110,HOME.lat*.4],zoom:1.4,pitch:0,bearing:0});
 map.easeTo({center:[HOME.lon+20,HOME.lat*.8],zoom:1.7,duration:2400,easing:t=>t});
 t1=setTimeout(()=>{if(!over)map.flyTo({center:ll(HOME),zoom:12.2,pitch:50,bearing:-20,duration:3800,curve:1.6,essential:true})},2400);
 t2=setTimeout(()=>{if(!over){map.easeTo({pitch:0,bearing:0,duration:900});end()}},6400);
}
let pT;function passed(m){let el=$('#passed');if(!el){el=document.createElement('div');el.id='passed';el.setAttribute('role','status');document.body.appendChild(el);el.onclick=()=>el.classList.remove('on')}
 const wk=M.filter(x=>!!x.main===!!m.main),n=wk.filter(x=>status(x)==='done').length;
 el.style.setProperty('--c',TYPES[m.type].c);
 el.innerHTML=`<div class="pb"><small>${m.main?'Story':'Optional'} mission</small><b>Mission complete</b><span>${esc(m.title)}</span><em>${n} of ${wk.length} ${m.main?'story':'optional'} missions done ${rangeLabel().toLowerCase()}</em></div>`;
 el.classList.remove('on');void el.offsetWidth;el.classList.add('on');clearTimeout(pT);pT=setTimeout(()=>el.classList.remove('on'),3200)}

/* ---------- replay intro and year in review ---------- */
function replayIntro(){if(!ready||$('#intro'))return;toggleYir(false);if(dest)$('#rx')?.click();close();introShow();intro(()=>{fitVisible()})}
const SHARE_ORDER=['date','travel','work','social','fit']; // adjacent colors checked for color-blind separation
const PERSONA={date:['The Romantic','Date night is a lifestyle.'],work:['The Closer','Meetings fear you.'],fit:['The Athlete','Rest days are a myth.'],social:['The Connector','Every plan has a crew.'],travel:['The Jet Setter','Your home is the gate.']};
const yrs=()=>[...new Set(ALL.map(m=>m.start.getFullYear()))].sort();
let yirYear=null;
function yirStats(y){
 const L=y?ALL.filter(m=>m.start.getFullYear()===y):ALL,first=L[0]?.start,last=L[L.length-1]?.start;
 const fl=L.filter(m=>m.flight),air=fl.reduce((s,m)=>s+miles(AP[m.flight[0]],AP[m.flight[1]]),0);
 const cityN={};for(const m of L){const c=m.flight?AP[m.flight[1]].city:m.city;if(c)cityN[c]=(cityN[c]||0)+1}
 const cities=Object.entries(cityN).sort((a,b)=>b[1]-a[1]);
 const hrs=L.filter(m=>!m.flight).reduce((s,m)=>s+m.len,0),done=L.filter(m=>status(m)==='done').length,story=L.filter(m=>m.main).length;
 const months=[];if(y)for(let i=0;i<12;i++){const d=new Date(y,i,1);months.push([d,L.filter(m=>m.start.getMonth()===i).length])}
  else if(first){let d=new Date(first.getFullYear(),first.getMonth(),1);while(d<=last&&months.length<24){const n=L.filter(m=>m.start.getFullYear()===d.getFullYear()&&m.start.getMonth()===d.getMonth()).length;months.push([d,n]);d=new Date(d.getFullYear(),d.getMonth()+1,1)}}
 const mx=Math.max(1,...months.map(x=>x[1])),busy=months.reduce((a,b)=>b[1]>a[1]?b:a,[null,0]);
 const typeN=SHARE_ORDER.map(k=>[k,L.filter(m=>m.type===k).length]).filter(x=>x[1]);
 const top=[...typeN].sort((a,b)=>b[1]-a[1])[0];
 const spot={};for(const m of L)if(!m.flight&&m.place)spot[m.place]=(spot[m.place]||0)+1;const fav=Object.entries(spot).sort((a,b)=>b[1]-a[1])[0];
 let far=null,fd=0;for(const m of L){const p=m.flight?AP[m.flight[1]]:m,d=miles(HOME,p);if(d>fd){fd=d;far=m}}
 const fcity=far?(far.flight?AP[far.flight[1]].city:far.city||far.place):'';
 return {y,L,first,last,fl,air,cities,hrs,done,story,months,mx,busy,typeN,top,fav,far,fd,fcity,dates:L.filter(m=>m.type==='date').length};
}
const moS=d=>d.toLocaleDateString([], {month:'short'}),yrL=d=>d.toLocaleDateString([], {month:'long',year:'numeric'}),moL=d=>d.toLocaleDateString([], {month:'long'});
function countUp(el){const nums=[...el.querySelectorAll('[data-n]')];if(RM()){nums.forEach(b=>b.textContent=(+b.dataset.n).toLocaleString());return}
 const t0=performance.now(),step=t=>{const f=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-f,3);for(const b of nums)b.textContent=Math.round(+b.dataset.n*e).toLocaleString();if(f<1&&el.isConnected)requestAnimationFrame(step)};requestAnimationFrame(step)}
function yirBody(S){const {L}=S,lab=S.y?String(S.y):'All years';
 if(!L.length)return `<div class="yempty"><b>No missions in ${lab} yet.</b><span>Pick another year above.</span></div>`;
 return `<div class="yhero">
   <div><b data-n="${L.length}">0</b><span>missions · ${S.story} story</span></div>
   <div><b data-n="${Math.round(S.air)}">0</b><span>miles flown · ${S.fl.length} flight${S.fl.length===1?'':'s'}</span></div>
   <div><b data-n="${S.cities.length}">0</b><span>cit${S.cities.length===1?'y':'ies'}</span></div>
   <div><b data-n="${Math.round(S.hrs)}">0</b><span>hours of plans</span></div></div>
  <div class="ygrid">
   <section><h3>Missions by month</h3><div class="ymon" role="img" aria-label="${esc(S.months.map(([d,n])=>moS(d)+' '+n).join(', '))}">${S.months.map(([d,n])=>`<div class="yb" title="${esc(yrL(d))}: ${n} mission${n===1?'':'s'}"><em>${n===S.busy[1]&&n?n:''}</em><i style="--h:${n/S.mx}"></i><span>${S.months.length>12?moS(d)[0]:moS(d)}</span></div>`).join('')}</div>
    <p class="ysub">${S.busy[0]&&S.busy[1]?`Busiest month: <b>${esc(yrL(S.busy[0]))}</b>, ${S.busy[1]} missions`:''}</p></section>
   <section><h3>Mission mix</h3><div class="yshare">${S.typeN.map(([k,n])=>`<i style="--c:${TYPES[k].c};flex:${n}" title="${TYPES[k].n}: ${n}"></i>`).join('')}</div>
    <ul class="ylg">${S.typeN.map(([k,n])=>`<li style="--c:${TYPES[k].c}"><i></i>${TYPES[k].n}<b>${n}</b><span>${Math.round(100*n/L.length)}%</span></li>`).join('')}</ul></section></div>
  <ul class="yfacts">
   ${S.fav?`<li><small>Favorite spot</small><b>${esc(S.fav[0])}</b><span>${S.fav[1]} visit${S.fav[1]===1?'':'s'}</span></li>`:''}
   ${S.far?`<li><small>Farthest mission</small><b>${esc(S.fcity)}</b><span>${fmtMi(S.fd)} from home</span></li>`:''}
   ${S.cities[0]?`<li><small>Top cities</small><b>${S.cities.slice(0,3).map(c=>esc(c[0])).join(' · ')}</b><span>${S.cities.length} in all</span></li>`:''}
   <li><small>Date nights</small><b>${S.dates}</b><span>${S.done} mission${S.done===1?'':'s'} complete so far</span></li></ul>`}
function toggleYir(on){const old=$('#yir');on=on??!old;if(!on){if(old){old.classList.add('out');setTimeout(()=>old.remove(),RM()?0:300)}return}if(old)return;
 const Y=yrs();if(yirYear===null||(yirYear&&!Y.includes(yirYear)))yirYear=Y.includes(now.getFullYear())?now.getFullYear():(Y[0]??0);
 const el=document.createElement('div');el.id='yir';el.setAttribute('role','dialog');el.setAttribute('aria-label','Year in review');
 el.innerHTML=`<div class="yw">
  <div class="yh"><div><small>${window.CAL&&CAL.source==='mine'?'My':'A'} year in missions</small><h2>Year in review</h2>
   <div class="yyrs" role="tablist" aria-label="Year">${Y.map(y=>`<button role="tab" data-y="${y}">${y}</button>`).join('')}${Y.length>1?'<button role="tab" data-y="0">All</button>':''}</div></div><div class="yhr"><button id="yPlay" class="yplay">▶ Play my year</button><button class="x" id="yX" aria-label="Close">✕</button></div></div>
  <div class="yb-body"></div>
  <div class="yact"><button id="yIntro">Replay intro <kbd>P</kbd></button><button id="yDone">Back to the map <kbd>Esc</kbd></button></div></div>`;
 document.body.appendChild(el);
 const show=y=>{yirYear=y;el.querySelectorAll('.yyrs button').forEach(b=>b.setAttribute('aria-selected',+b.dataset.y===y));const S=yirStats(y);const body=el.querySelector('.yb-body');body.innerHTML=yirBody(S);countUp(body);el.querySelector('#yPlay').disabled=!S.L.length};
 el.addEventListener('click',e=>{const yb=e.target.closest('.yyrs button');if(yb)return show(+yb.dataset.y);
  if(e.target===el||e.target.closest('#yX,#yDone'))toggleYir(false);else if(e.target.closest('#yIntro'))replayIntro();else if(e.target.closest('#yPlay'))wrapped(yirYear)});
 show(yirYear);requestAnimationFrame(()=>el.classList.add('on'));$('#yX').focus()}

/* ---------- Wrapped: story slides for one year ---------- */
function wrapX(S,y){ // extra Wrapped facts: rhythm, biggest week, firsts and lasts, flight map, what's next
 const L=S.L,DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],wd=[0,0,0,0,0,0,0];for(const m of L)wd[m.start.getDay()]++;
 const top=wd.indexOf(Math.max(...wd)),hrs=L.filter(m=>!m.flight).map(m=>m.start.getHours()+m.start.getMinutes()/60).sort((a,b)=>a-b),med=hrs.length?hrs[hrs.length>>1]:12;
 const clock=med<10?['The Early Bird','Your missions start before most people finish coffee.']:med<17?['The Day Shift','You get it done while the sun is up.']:med<20?['After Hours','Your day really starts after work.']:['The Night Owl','The city is yours after dark.'];
 const wk={};for(const m of L){const d=new Date(m.start);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));const k=+d;wk[k]=(wk[k]||0)+1}
 const bw=Object.entries(wk).sort((a,b)=>b[1]-a[1])[0],bwd=bw?new Date(+bw[0]):null;
 const now=new Date(),next=ALL.filter(m=>m.start>now&&(!y||m.start.getFullYear()>=y)),nx=next.find(m=>m.main)||next[0];
 let fmap='';const fl=S.fl;if(fl.length){
  const rt={};for(const m of fl){const [f,t]=m.flight,k=f<t?f+'|'+t:t+'|'+f;(rt[k]||(rt[k]={a:AP[f<t?f:t],b:AP[f<t?t:f],ca:f<t?f:t,cb:f<t?t:f,n:0})).n++}
  const R=Object.values(rt),pts=R.flatMap(r=>[r.a,r.b]);
  let x0=Math.min(...pts.map(p=>p.lon)),x1=Math.max(...pts.map(p=>p.lon)),y0=Math.min(...pts.map(p=>p.lat)),y1=Math.max(...pts.map(p=>p.lat));const pad=Math.max(3,(x1-x0)*.08,(y1-y0)*.08);x0-=pad;x1+=pad;y0-=pad;y1+=pad;
  const W=460,H=280,k=Math.min(W/(x1-x0),H/((y1-y0)*1.25)),ox=(W-(x1-x0)*k)/2,oy=(H-(y1-y0)*1.25*k)/2,X=p=>ox+(p.lon-x0)*k,Y=p=>oy+(y1-p.lat)*1.25*k;
  const step=Math.min(.18,2.2/R.length),seen={};
  const arcs=R.map((r,i)=>{const ax=X(r.a),ay=Y(r.a),bx=X(r.b),by=Y(r.b),mx=(ax+bx)/2+(ay-by)*.2,my=(ay+by)/2+(bx-ax)*.2;seen[r.ca]=r.a;seen[r.cb]=r.b;
   return `<path d="M${ax.toFixed(1)} ${ay.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}" pathLength="1" style="--d:${(.3+i*step).toFixed(2)}s;stroke-width:${Math.min(5,1.6+r.n*.5).toFixed(1)}"/>`}).join('');
  // labels: try above, below, right, left of each airport; skip a label only if every spot is taken
  const boxes=[],hit=(b)=>boxes.some(o=>b[0]<o[2]&&b[2]>o[0]&&b[1]<o[3]&&b[3]>o[1]);
  const ap=Object.entries(seen).map(([c,p])=>[c,X(p),Y(p)]).sort((a,b)=>(fl.filter(m=>m.flight.includes(b[0])).length)-(fl.filter(m=>m.flight.includes(a[0])).length));
  for(const [,x,y] of ap)boxes.push([x-6,y-6,x+6,y+6]);
  const dots=ap.map(([c,x,y])=>{const w=c.length*8.5+4,h=14,spots=[[0,-11,'middle'],[0,22,'middle'],[9,5,'start'],[-9,5,'end']];let lab='';
   for(const [dx,dy,al] of spots){const lx=al==='middle'?x+dx-w/2:al==='start'?x+dx:x+dx-w,ly=y+dy-12,bx=[lx,ly,lx+w,ly+h];if(!hit(bx)){boxes.push(bx);lab=`<text x="${dx}" y="${dy}" text-anchor="${al}">${esc(c)}</text>`;break}}
   return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="5"/>${lab}</g>`}).join('');
  fmap=`<svg class="wfly" viewBox="0 0 ${W} ${H}" role="img" aria-label="Map of your ${fl.length} flights on ${R.length} routes">${arcs}${dots}</svg>`}
 return {wd,DAYS,top,clock,bw,bwd,next,nx,fmap,first:L[0],last:L[L.length-1]}}
function wrapped(y){const S=yirStats(y);if(!S.L.length)return;const lab=y?String(y):'My years';
 const P=S.top?PERSONA[S.top[0]]:null,c0=S.top?TYPES[S.top[0]].c:'#ff4f9a',X=wrapX(S,y),wmx=Math.max(1,...X.wd),dS=d=>d.toLocaleDateString([],{month:'short',day:'numeric'});
 const slides=[
  {c:'#ff4f9a',h:`<small>${lab}</small><h2>Your year<br>in missions</h2><p>Let's look back at everything you planned.</p>`},
  {c:'#a48bff',h:`<small>You took on</small><b class="huge" data-n="${S.L.length}">0</b><h2>missions</h2><p>${S.story} story missions. ${S.done} complete so far.</p>`},
  ...(S.fl.length?[{c:'#4aa8ff',h:`<small>You flew</small><b class="huge" data-n="${Math.round(S.air)}">0</b><h2>miles</h2><p>${S.fl.length} flight${S.fl.length===1?'':'s'}. That's ${(S.air/24901).toFixed(S.air>24901?1:2)} times around the Earth.</p>`}]:[]),
  ...(X.fmap?[{c:'#4aa8ff',h:`<small>Your year in the air</small>${X.fmap}<p>${S.fl.length} flight${S.fl.length===1?'':'s'}, every route replayed.</p>`,dur:7000}]:[]),
  {c:'#19c2a8',h:`<small>Your top cities</small><ol class="wl">${S.cities.slice(0,5).map(([n,k],i)=>`<li style="--i:${i}"><b>${i+1}</b>${esc(n)}<span>${k}</span></li>`).join('')}</ol>`},
  ...(S.busy[0]&&S.busy[1]?[{c:'#ffb020',h:`<small>Your busiest month</small><h2>${esc(moL(S.busy[0]))}</h2><div class="wmon">${S.months.map(([d,n])=>`<i class="${d===S.busy[0]?'on':''}" style="--h:${n/S.mx}" title="${esc(moS(d))}: ${n}"></i>`).join('')}</div><p>${S.busy[1]} missions in one month.</p>`}]:[]),
  {c:'#7ad36b',h:`<small>Your rhythm</small><h2>${esc(X.clock[0])}</h2><div class="wmon wwd">${X.wd.map((n,k)=>`<i class="${k===X.top?'on':''}" style="--h:${n/wmx}"><em>${X.DAYS[k][0]}</em></i>`).join('')}</div><p>${esc(X.clock[1])} ${['Sundays','Mondays','Tuesdays','Wednesdays','Thursdays','Fridays','Saturdays'][X.top]} are your busiest day.</p>`},
  ...(X.bw&&X.bw[1]>2?[{c:'#ffb020',h:`<small>Your biggest week</small><b class="huge" data-n="${X.bw[1]}">0</b><h2>missions in 7 days</h2><p>The week of ${esc(dS(X.bwd))}. Legendary.</p>`}]:[]),
  ...(S.fav&&S.fav[1]>1?[{c:'#ff8a3d',h:`<small>Your favorite spot</small><h2>${esc(S.fav[0])}</h2><p>You went ${S.fav[1]} time${S.fav[1]===1?'':'s'}.</p>`}]:[]),
  ...(P?[{c:c0,h:`<small>Your mission type</small><h2>${P[0]}</h2><p>${P[1]} ${Math.round(100*S.top[1]/S.L.length)}% of your missions were ${TYPES[S.top[0]].n.toLowerCase()}.</p>`}]:[]),
  ...(S.L.length>2?[{c:'#a48bff',h:`<small>Firsts and lasts</small><div class="wfl"><div><span>First mission · ${esc(dS(X.first.start))}</span><b>${esc(X.first.title)}</b></div><div><span>Latest mission · ${esc(dS(X.last.start))}</span><b>${esc(X.last.title)}</b></div></div>`}]:[]),
  ...(X.nx?[{c:'#19c2a8',h:`<small>Coming up</small><b class="huge" data-n="${X.next.length}">0</b><h2>missions ahead</h2><p>Next up: <b>${esc(X.nx.title)}</b>, ${esc(dS(X.nx.start))}${X.nx.flight?' to '+esc(AP[X.nx.flight[1]].city):X.nx.city?' in '+esc(X.nx.city):''}. The story continues.</p>`}]:[]),
  {c:'#ff4f9a',fin:1,h:`<div class="wcard"><small>Grand Theft Agenda · ${lab}</small><h2>${P?P[0]:'My year'}</h2><ul><li><b>${S.L.length.toLocaleString()}</b>missions</li><li><b>${Math.round(S.air).toLocaleString()}</b>miles flown</li><li><b>${S.cities.length}</b>cities</li><li><b>${S.busy[0]?esc(moS(S.busy[0])):'-'}</b>busiest month</li></ul>${S.cities[0]?`<p>Top city: <b>${esc(S.cities[0][0])}</b></p>`:''}</div><div class="wact"><button id="wSave">Save image</button><button id="wShare">Share link</button><button id="wAgain">Watch again</button></div>`}];
 const el=document.createElement('div');el.id='wrap';el.setAttribute('role','dialog');el.setAttribute('aria-label',lab+' wrapped');
 el.innerHTML=`<div class="wbars">${slides.map(()=>'<i><u></u></i>').join('')}</div><button class="x" id="wX" aria-label="Close">✕</button><div class="wslide"></div><button class="wnav wp" aria-label="Previous"></button><button class="wnav wn" aria-label="Next"></button>`;
 document.body.appendChild(el);let i=-1,tm=0;const DUR=5200;
 const go=n=>{clearTimeout(tm);i=Math.max(0,Math.min(slides.length-1,n));const s=slides[i],box=el.querySelector('.wslide');
  el.style.setProperty('--wc',s.c);box.innerHTML=`<div class="ws${s.fin?' fin':''}">${s.h}</div>`;countUp(box);
  el.querySelectorAll('.wbars i').forEach((b,k)=>{b.className=k<i?'d':k===i?'a':'';b.style.setProperty('--dur',(k===i&&s.dur||DUR)+'ms')});
  if(s.fin){el.querySelector('#wSave').onclick=()=>saveCard(S,lab,P);el.querySelector('#wShare').onclick=()=>{const u=location.origin+location.pathname;(navigator.share?navigator.share({title:'Grand Theft Agenda',text:'My calendar, as an open-world map',url:u}):navigator.clipboard.writeText(u).then(()=>toast('Link copied'))).catch(()=>{})};el.querySelector('#wAgain').onclick=()=>go(0)}
  else if(!RM())tm=setTimeout(()=>go(i+1),s.dur||DUR)};
 const end=()=>{clearTimeout(tm);removeEventListener('keydown',key,true);el.remove()};
 const key=e=>{if(e.key==='Escape'){e.stopPropagation();e.preventDefault();end()}else if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();e.stopPropagation();go(i+1)}else if(e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();go(i-1)}else e.stopPropagation()};
 addEventListener('keydown',key,true);
 el.addEventListener('click',e=>{if(e.target.closest('#wX'))end();else if(e.target.closest('.wn'))go(i+1);else if(e.target.closest('.wp'))go(i-1)});
 go(0)}
function saveCard(S,lab,P){const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
 const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#2a1240');gr.addColorStop(.55,'#1a1e2a');gr.addColorStop(1,'#0e3a4a');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.fillStyle='#ff4f9a';g.fillRect(0,0,W,14);
 const T=(t,x,y,f,c,al='left')=>{g.font=f;g.fillStyle=c;g.textAlign=al;g.fillText(t,x,y)};
 const BC='"Barlow Condensed", Impact, sans-serif',B='Barlow, Arial, sans-serif';
 T(('GRAND THEFT AGENDA · '+lab).toUpperCase(),90,140,'600 34px '+B,'#ff8fc0');
 {const t=(P?P[0]:'My year').toUpperCase();let fs=124;g.font='700 '+fs+'px '+BC;while(g.measureText(t).width>W-180&&fs>56){fs-=4;g.font='700 '+fs+'px '+BC}T(t,90,260,'700 '+fs+'px '+BC,'#fff')}
 const st=[[S.L.length.toLocaleString(),'missions'],[Math.round(S.air).toLocaleString(),'miles flown'],[String(S.cities.length),'cities'],[S.busy[0]?moL(S.busy[0]):'-','busiest month']];
 st.forEach(([v,l],k)=>{const x=90+(k%2)*470,y=470+Math.floor(k/2)*260;T(v,x,y,'700 130px '+BC,'#fff');T(l.toUpperCase(),x,y+56,'600 32px '+B,'#a9b0c2')});
 if(S.cities.length){T('TOP CITIES',90,1010,'600 30px '+B,'#a9b0c2');S.cities.slice(0,3).forEach(([n],k)=>T(`${k+1}  ${n}`,90,1070+k*58,'700 48px '+BC,'#fff'))}
 T('z-martakis.github.io/grand-plans',W-90,H-70,'600 28px '+B,'#a9b0c2','right');
 const a=document.createElement('a');a.download=`grand-plans-${lab.replace(/\s+/g,'-').toLowerCase()}.png`;a.href=cv.toDataURL('image/png');a.click()}
$('#kYir').onclick=()=>toggleYir();$('#kWrap').onclick=()=>wrapped(yirYear??(yrs().includes(now.getFullYear())?now.getFullYear():0));$('#kIntro').onclick=()=>replayIntro();

/* ---------- how to play ---------- */
function toggleHelp(on){const old=$('#help');on=on??!old;if(!on){if(old){old.remove();store.set('gp-howto',1)}return}if(old)return;
 const touch=matchMedia('(pointer:coarse)').matches;
 const K=[['Click a pin or a mission','Open its mission card',''],['Set destination','Live routes by car, transit, bike and foot','↵'],['Map · Brief · Progress','Switch views','Q E'],['Index','Show or hide the mission list','I'],['Play my year','Your year as a story you can share','W'],['Year in review','Your year in numbers','Y'],['Replay intro','Play the opening again','P'],['My location','Use GPS, search an address or drag your arrow','L'],['Transit map','Lines, stations and live departures in any city','T'],['Calendar','Connect Google or Outlook, or upload an .ics file (Apple Calendar and more)','C'],['Recenter','Fly back to where you are','R'],['3D view','Tilt the map','V']];
 const el=document.createElement('div');el.id='help';el.setAttribute('role','dialog');el.setAttribute('aria-label','How to play');
 el.innerHTML=`<div class="hw"><small>Welcome to Grand Theft Agenda</small><h2>How to play</h2><p>Every event on the calendar is a mission pinned where it happens. <b>Story</b> missions are the big moments, <b>optional</b> ones are everything else.${window.CAL&&CAL.source==='mine'?'':' These are demo missions: press <b>Calendar</b> to connect your Google or Outlook calendar, or upload an .ics file from Apple Calendar and others.'}${touch?' Tap a pin to open it, and use the buttons along the bottom of the map.':''}</p>
  <ul>${K.map(([a,b,k])=>`<li>${k&&!touch?`<span class="hk">${k.split(' ').map(x=>`<kbd>${x}</kbd>`).join('')}</span>`:'<span class="hk"></span>'}<b>${a}</b><span>${b}</span></li>`).join('')}</ul>
  <button id="hGo" class="pri">Start exploring</button></div>`;
 document.body.appendChild(el);el.addEventListener('click',e=>{if(e.target===el||e.target.closest('#hGo'))toggleHelp(false)});$('#hGo').focus()}
$('#kHelp').onclick=()=>toggleHelp();

setRange(mon,addD(mon,7),'week');syncKeys();
{const q=new URLSearchParams(location.search);let want=false;try{want=!sessionStorage.getItem('gp-intro')}catch(e){}if(q.has('intro'))want=q.get('intro')!=='0';if(want&&!location.hash)introShow()}
if(window.maplibregl)boot();else{$('#load').textContent='The map library did not load. Check your connection and reload.'}
}
