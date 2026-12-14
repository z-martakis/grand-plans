// Sample data. Step 3 replaces MISSIONS with events read from Google Calendar.
// Missions with `d` are days after this week's Monday; missions with `at` use a fixed local date and time.
window.MM = {
 home: {lat: 40.7265, lon: -73.9815, n: 'Home'},
 airports: {
  JFK: {n: 'JFK', city: 'New York', lat: 40.6413, lon: -73.7781},
  LGA: {n: 'LaGuardia', city: 'New York', lat: 40.7769, lon: -73.874},
  EWR: {n: 'Newark', city: 'Newark', lat: 40.6895, lon: -74.1745},
  MIA: {n: 'MIA', city: 'Miami', lat: 25.7959, lon: -80.287},
  MCO: {n: 'MCO', city: 'Orlando', lat: 28.4312, lon: -81.3081},
  LIS: {n: 'LIS', city: 'Lisbon', lat: 38.7742, lon: -9.1342},
  BCN: {n: 'BCN', city: 'Barcelona', lat: 41.2974, lon: 2.0833}
 },
 cities: [['New York',40.7128,-74.006],['Miami',25.7617,-80.1918],['Orlando',28.5384,-81.3789],['Boston',42.3601,-71.0589],['Lisbon',38.7223,-9.1393],['Barcelona',41.3874,2.1686]],
 missions: [
  {id:'clock',icon:'office',d:0,t:'9:00',type:'work',main:1,mono:'W',title:'Clock In',brief:'Monday stand-up at nine. Show up, look sharp and get the numbers moving.',place:'Office, Bryant Park',lat:40.7536,lon:-73.9832,len:8},
  {id:'leg',icon:'dumbbell',d:1,t:'7:00',type:'fit',main:0,mono:'L',title:'Leg Day',brief:'Coach is waiting at the piers. Nobody skips leg day on this crew.',place:'Chelsea Piers Fitness',lat:40.7465,lon:-74.0083,len:1},
  {id:'garden',icon:'basketball',d:2,t:'19:30',type:'social',main:0,mono:'K',title:'Hit the Garden',brief:'Knicks tip off at 7:30. Meet the crew at the 33rd Street entrance and grab the 200s.',place:'Madison Square Garden',lat:40.7505,lon:-73.9934,len:3},
  {id:'rink',icon:'skate',d:3,t:'18:00',type:'date',main:0,mono:'J',title:'Skate Under the Tree',brief:'Jordan booked the rink at six. Stay upright, look smooth, hot chocolate is on you.',place:'The Rink at Rockefeller Center',lat:40.7587,lon:-73.9787,len:1.5},
  {id:'jordan',icon:'dinner',d:4,t:'20:00',type:'date',main:1,mono:'J',title:'Meet Jordan',brief:'Jordan has a table for two in the West Village. Get there on time and bring your A game.',place:'Via Carota, West Village',lat:40.7332,lon:-74.0036,len:2},
  {id:'brunch',icon:'coffee',d:5,t:'11:30',type:'social',main:0,mono:'B',title:'Brunch Run',brief:'The group chat picked Williamsburg. First one there holds the table.',place:'Bedford Ave, Williamsburg',lat:40.7178,lon:-73.9574,len:2},
  {id:'lights',icon:'ornament',d:5,t:'19:00',type:'date',main:0,mono:'J',title:'Chase the Lights',brief:'Jordan wants the full Dyker Heights tour. Find the brightest house on the block.',place:'Dyker Heights, Brooklyn',lat:40.6215,lon:-74.014,len:2},
  {id:'mia1',icon:'plane',d:6,t:'19:45',type:'travel',main:1,mono:'✈',title:'Fly to Miami',brief:'Wheels up from Terminal 4. Clear security early, the gate closes 15 minutes before departure.',flight:['JFK','MIA'],len:3.1},
  {id:'sobe',icon:'beach',d:7,t:'11:00',type:'social',main:0,mono:'S',title:'Hit South Beach',brief:'Sun, sand and a cafecito on Ocean Drive. Sunscreen is not optional.',place:'South Beach, Miami Beach',lat:25.7826,lon:-80.1341,len:4},
  {id:'mia2',icon:'plane',d:9,t:'8:30',type:'travel',main:1,mono:'✈',title:'Fly Home',brief:'Early flight back to the city. Grab a window seat for the skyline on approach.',flight:['MIA','JFK'],len:3},
  {id:'party',icon:'party',at:'2026-12-23T19:00',type:'work',main:0,mono:'W',title:'Work the Room',brief:'Year-end party on the 65th floor. Shake every hand, skip the karaoke, leave a legend.',place:'Rainbow Room, Rockefeller Center',lat:40.7593,lon:-73.9794,len:4},
  {id:'windows',icon:'bag',at:'2026-12-26T18:30',type:'date',main:0,mono:'J',title:'Window Shopping',brief:'Jordan wants the Fifth Avenue light show. Hot chocolate in one hand, Jordan\'s hand in the other.',place:'Saks Fifth Avenue windows',lat:40.758,lon:-73.977,len:1.5},
  {id:'nye',icon:'champagne',at:'2026-12-31T22:00',type:'social',main:1,mono:'N',title:'Count It Down',brief:'Rooftop, skyline, midnight. Get there before the elevators jam.',place:'Rooftop party, Williamsburg',lat:40.7209,lon:-73.9612,len:4},
  {id:'swing',icon:'golf',at:'2027-01-07T07:30',type:'fit',main:0,mono:'G',title:'Swing Lab',brief:'Hit a bucket over the Hudson before work. Fix that slice once and for all.',place:'Chelsea Piers Golf Club',lat:40.748,lon:-74.009,len:1},
  {id:'rival',icon:'basketball',at:'2027-01-13T19:30',type:'social',main:0,mono:'K',title:'Rivalry Night',brief:'Knicks and Celtics at the Garden. Wear orange and bring your voice.',place:'Madison Square Garden',lat:40.7505,lon:-73.9934,len:3},
  {id:'boston',icon:'car',at:'2027-01-21T09:00',type:'travel',main:1,mono:'B',title:'Road Trip North',brief:'Four hours up I-95. Snacks packed, playlist ready, Boston by lunch.',place:'Back Bay, Boston',lat:42.3503,lon:-71.081,len:5},
  {id:'carbone',icon:'dinner',at:'2027-01-29T20:00',type:'date',main:1,mono:'J',title:'Table at Carbone',brief:'Jordan finally landed the reservation. Dress sharp and order the spicy rigatoni.',place:'Carbone, Greenwich Village',lat:40.7279,lon:-74.0002,len:2},
  {id:'pitch',icon:'office',at:'2027-02-11T10:00',type:'work',main:1,mono:'W',title:'Pitch Day',brief:'The big room, the big deck. Nail the first two minutes and the rest follows.',place:'Office, Bryant Park',lat:40.7536,lon:-73.9832,len:3},
  {id:'valentine',icon:'heart',at:'2027-02-14T19:30',type:'date',main:1,mono:'J',title:'Be My Valentine',brief:'Window seat with the skyline at the River Café. Bring flowers and leave the phone in your pocket.',place:'The River Café, DUMBO',lat:40.7035,lon:-73.9946,len:2.5},
  {id:'half',icon:'shoe',at:'2027-03-07T07:00',type:'fit',main:1,mono:'R',title:'Run the Half',brief:'13.1 miles around Prospect Park. Start slow, finish loud.',place:'Prospect Park, Brooklyn',lat:40.6602,lon:-73.969,len:3},
  {id:'mco1',icon:'plane',at:'2027-03-26T16:10',type:'travel',main:1,mono:'✈',title:'Fly to Orlando',brief:'Friday afternoon escape to the sun. Carry-on only, no excuses.',flight:['JFK','MCO'],len:2.8},
  {id:'eola',icon:'park',at:'2027-03-28T10:00',type:'social',main:0,mono:'O',title:'Lake Eola Sunday',brief:'Farmers market, swan boats and a slow loop around the lake.',place:'Lake Eola Park, Orlando',lat:28.5434,lon:-81.373,len:3},
  {id:'mco2',icon:'plane',at:'2027-03-29T18:30',type:'travel',main:1,mono:'✈',title:'Fly Home',brief:'Back to New York. Charge your phone before boarding.',flight:['MCO','JFK'],len:2.6},
  {id:'lis1',icon:'plane',at:'2027-05-14T19:30',type:'travel',main:1,mono:'✈',title:'Cross the Atlantic',brief:'Overnight to Lisbon. Sleep on the plane and land ready for pastéis de nata.',flight:['JFK','LIS'],len:6.8},
  {id:'alfama',icon:'heart',at:'2027-05-15T15:00',type:'date',main:1,mono:'J',title:'Lost in Alfama',brief:'Jordan leads the way through the old quarter. Find the viewpoint, then find the fado.',place:'Alfama, Lisbon',lat:38.7114,lon:-9.13,len:4},
  {id:'sintra',icon:'castle',at:'2027-05-16T09:30',type:'social',main:0,mono:'S',title:'Palace Run',brief:'Day trip to Sintra. Beat the tour buses up to Pena Palace.',place:'Pena Palace, Sintra',lat:38.7876,lon:-9.3906,len:7},
  {id:'bcn1',icon:'plane',at:'2027-05-18T12:00',type:'travel',main:1,mono:'✈',title:'Hop to Barcelona',brief:'Short flight east. Window seat for the Pyrenees.',flight:['LIS','BCN'],len:2},
  {id:'tapas',icon:'food',at:'2027-05-19T21:00',type:'date',main:0,mono:'J',title:'Tapas Crawl',brief:'Three bars, six plates, one vermouth too many. El Born after dark.',place:'El Born, Barcelona',lat:41.3853,lon:2.1824,len:3},
  {id:'bunkers',icon:'sunset',at:'2027-05-20T19:30',type:'date',main:0,mono:'J',title:'Sunset at the Bunkers',brief:'The best view of the city at golden hour. Bring a blanket and Jordan.',place:'Bunkers del Carmel, Barcelona',lat:41.4192,lon:2.1617,len:2},
  {id:'bcn2',icon:'plane',at:'2027-05-21T11:00',type:'travel',main:1,mono:'✈',title:'Fly Home',brief:'Nine hours back to JFK. Download three movies before you leave the hotel.',flight:['BCN','JFK'],len:9}
 ]
};
