// Original pastel "open-world" map style on OpenFreeMap vector tiles (OpenMapTiles schema, OpenStreetMap data).
window.missionStyle = function () {
 const C = {land:'#eceef1', sea:'#47c2d8', shallow:'#8fdbe8', park:'#c3e2b3', wood:'#cfe6c2', sand:'#f1dfa6', air:'#dde2ea',
  road:'#ffffff', casing:'#cfd4dc', major:'#fdfdfd', rail:'#b9c0cc', bld:'#b7c8dd', bldTop:'#c6d4e6', label:'#6f7889', halo:'#f4f6fa', water:'#e8fbff'};
 const F = ['Noto Sans Bold'], FR = ['Noto Sans Regular'], FI = ['Noto Sans Italic'];
 const MAJ = ['motorway','trunk','primary'];
 const roadW = (k) => ['interpolate', ['exponential', 1.6], ['zoom'], 10, ['match', ['get','class'], MAJ, 1*k, .3*k], 14, ['match', ['get','class'], MAJ, 5*k, 2.5*k], 18, ['match', ['get','class'], MAJ, 28*k, 14*k]];
 return {
  version: 8,
  projection: {type: 'globe'},
  sky: {'atmosphere-blend': ['interpolate', ['linear'], ['zoom'], 0, 1, 5, 1, 7, 0]},
  glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources: {omt: {type: 'vector', url: 'https://tiles.openfreemap.org/planet'}},
  layers: [
   {id:'bg', type:'background', paint:{'background-color':C.land}},
   {id:'wood', type:'fill', source:'omt', 'source-layer':'landcover', filter:['in',['get','class'],['literal',['wood','grass','farmland']]], paint:{'fill-color':C.wood,'fill-opacity':['interpolate',['linear'],['zoom'],4,.15,10,.5]}},
   {id:'sand', type:'fill', source:'omt', 'source-layer':'landcover', filter:['==',['get','class'],'sand'], paint:{'fill-color':C.sand}},
   {id:'park', type:'fill', source:'omt', 'source-layer':'park', paint:{'fill-color':C.park,'fill-opacity':.9}},
   {id:'golf', type:'fill', source:'omt', 'source-layer':'landcover', filter:['==',['get','subclass'],'golf_course'], paint:{'fill-color':'#b5dca5'}},
   {id:'air', type:'fill', source:'omt', 'source-layer':'aeroway', filter:['==',['geometry-type'],'Polygon'], paint:{'fill-color':C.air}},
   {id:'runway', type:'line', source:'omt', 'source-layer':'aeroway', filter:['in',['get','class'],['literal',['runway','taxiway']]], paint:{'line-color':'#cdd3dd','line-width':['interpolate',['linear'],['zoom'],10,1,15,14]}},
   {id:'shallow', type:'line', source:'omt', 'source-layer':'water', paint:{'line-color':C.shallow,'line-width':['interpolate',['linear'],['zoom'],4,1,10,4,15,14],'line-blur':2}},
   {id:'water', type:'fill', source:'omt', 'source-layer':'water', paint:{'fill-color':C.sea}},
   {id:'river', type:'line', source:'omt', 'source-layer':'waterway', paint:{'line-color':C.sea,'line-width':['interpolate',['linear'],['zoom'],8,.5,15,4]}},
   {id:'rail', type:'line', source:'omt', 'source-layer':'transportation', minzoom:11, filter:['==',['get','class'],'rail'], paint:{'line-color':C.rail,'line-width':1.2,'line-dasharray':[3,2]}},
   {id:'road-case', type:'line', source:'omt', 'source-layer':'transportation', minzoom:9, filter:['in',['get','class'],['literal',['motorway','trunk','primary','secondary','tertiary','minor','service']]], layout:{'line-cap':'round','line-join':'round'},
    paint:{'line-color':C.casing,'line-width':roadW(1.5)}},
   {id:'road', type:'line', source:'omt', 'source-layer':'transportation', minzoom:5, filter:['in',['get','class'],['literal',['motorway','trunk','primary','secondary','tertiary','minor','service']]], layout:{'line-cap':'round','line-join':'round'},
    paint:{'line-color':['match',['get','class'],['motorway','trunk'],'#fbfcfe',C.road],'line-width':roadW(1)}},
   {id:'border', type:'line', source:'omt', 'source-layer':'boundary', filter:['all',['==',['get','admin_level'],2],['!=',['get','maritime'],1]], paint:{'line-color':'#a3abba','line-width':['interpolate',['linear'],['zoom'],1,.6,8,1.6],'line-dasharray':[3,2]}},
   {id:'state', type:'line', source:'omt', 'source-layer':'boundary', minzoom:3, filter:['all',['==',['get','admin_level'],4],['!=',['get','maritime'],1]], paint:{'line-color':'#c2c8d3','line-width':.8,'line-dasharray':[2,2]}},
   {id:'bld', type:'fill-extrusion', source:'omt', 'source-layer':'building', minzoom:13,
    paint:{'fill-extrusion-color':['interpolate',['linear'],['coalesce',['get','render_height'],10],0,C.bldTop,120,'#a9bcd6',300,'#93abcb'],
     'fill-extrusion-height':['case',['boolean',['feature-state','flat'],false],0,['coalesce',['get','render_height'],8]],
     'fill-extrusion-base':['coalesce',['get','render_min_height'],0],'fill-extrusion-opacity':['interpolate',['linear'],['zoom'],13,0,14,.9]}},
   {id:'water-name', type:'symbol', source:'omt', 'source-layer':'water_name', filter:['==',['geometry-type'],'Point'], layout:{'text-field':['coalesce',['get','name:en'],['get','name']],'text-font':FI,'text-size':['interpolate',['linear'],['zoom'],2,11,12,15],'text-letter-spacing':.1,'text-max-width':6},
    paint:{'text-color':C.water,'text-halo-color':'rgba(47,169,196,.6)','text-halo-width':1}},
   {id:'water-name-line', type:'symbol', source:'omt', 'source-layer':'water_name', filter:['==',['geometry-type'],'LineString'], layout:{'text-field':['coalesce',['get','name:en'],['get','name']],'text-font':FI,'text-size':13,'text-letter-spacing':.1,'symbol-placement':'line'},
    paint:{'text-color':C.water,'text-halo-color':'rgba(47,169,196,.6)','text-halo-width':1}},
   {id:'street-name', type:'symbol', source:'omt', 'source-layer':'transportation_name', minzoom:14, layout:{'text-field':['coalesce',['get','name:en'],['get','name']],'text-font':FR,'text-size':11,'symbol-placement':'line'},
    paint:{'text-color':'#8790a1','text-halo-color':'#fff','text-halo-width':1.2}},
   {id:'place-hood', type:'symbol', source:'omt', 'source-layer':'place', minzoom:11, filter:['in',['get','class'],['literal',['suburb','neighbourhood','quarter']]],
    layout:{'text-field':['upcase',['coalesce',['get','name:en'],['get','name']]],'text-font':F,'text-size':['interpolate',['linear'],['zoom'],11,10,15,13],'text-letter-spacing':.08,'text-max-width':8},
    paint:{'text-color':'#8a93a4','text-halo-color':C.halo,'text-halo-width':1.2}},
   {id:'place-city', type:'symbol', source:'omt', 'source-layer':'place', minzoom:3, maxzoom:14, filter:['in',['get','class'],['literal',['city','town']]],
    layout:{'text-field':['upcase',['coalesce',['get','name:en'],['get','name']]],'text-font':F,'text-size':['interpolate',['linear'],['zoom'],3,10,8,15,12,20],'text-letter-spacing':.06,'symbol-sort-key':['get','rank']},
    paint:{'text-color':C.label,'text-halo-color':C.halo,'text-halo-width':1.5}},
   {id:'place-country', type:'symbol', source:'omt', 'source-layer':'place', maxzoom:7, filter:['==',['get','class'],'country'],
    layout:{'text-field':['upcase',['coalesce',['get','name:en'],['get','name']]],'text-font':F,'text-size':['interpolate',['linear'],['zoom'],1,10,6,16],'text-letter-spacing':.15,'text-max-width':7},
    paint:{'text-color':'#7c8596','text-halo-color':C.halo,'text-halo-width':1.5}}
  ]
 };
};
