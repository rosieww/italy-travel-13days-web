import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Maximize2, Minimize2, MapPin, RotateCcw } from 'lucide-react';

type View = 'all' | 'mountains' | 'cities';
type Place = { id:string; name:string; english:string; at:L.LatLngTuple; day:string; note:string; mountain?:boolean; };
const places: Place[] = [
 {id:'milan',name:'米蘭',english:'Milano',at:[45.4642,9.19],day:'Day 1・11–13',note:'旅程起點與終點；多洛米蒂自駕從這裡出發。'},
 {id:'carezza',name:'卡雷扎湖',english:'Lago di Carezza',at:[46.4093,11.5755],day:'Day 1',note:'進入多洛米蒂後的湖畔停留。',mountain:true},
 {id:'selva',name:'塞爾瓦',english:'Selva di Val Gardena',at:[46.5547,11.7604],day:'Day 1–2',note:'山區前兩晚落腳處與纜車通行卡換卡地點。',mountain:true},
 {id:'siusi',name:'休斯高原',english:'Alpe di Siusi',at:[46.5403,11.6499],day:'Day 2',note:'高原健行與山景。標點為高原區域參考位置。',mountain:true},
 {id:'seceda',name:'刀鋒山',english:'Seceda',at:[46.6004,11.7257],day:'Day 2',note:'搭乘纜車欣賞稜線，班次請依現場公告。',mountain:true},
 {id:'sassolungo',name:'長石山',english:'Sassolungo',at:[46.5251,11.7351],day:'Day 3',note:'長石山與 Passo Sella 一帶；標點為山體參考位置。',mountain:true},
 {id:'cortina',name:'科爾蒂納',english:'Cortina d’Ampezzo',at:[46.5405,12.1357],day:'Day 3–4',note:'多洛米蒂後半段住宿據點。',mountain:true},
 {id:'trecime',name:'三尖峰',english:'Tre Cime di Lavaredo',at:[46.6187,12.3016],day:'Day 4',note:'三尖峰與魔戒線路健行；標點為山區參考位置。',mountain:true},
 {id:'braies',name:'布萊埃斯湖',english:'Lago di Braies',at:[46.6945,12.0856],day:'Day 5',note:'湖畔散步後開車前往威尼斯還車。',mountain:true},
 {id:'venice',name:'威尼斯',english:'Venezia',at:[45.4408,12.3155],day:'Day 5–7',note:'結束山區自駕，改以步行、水上交通與火車旅行。'},
 {id:'florence',name:'佛羅倫斯',english:'Firenze',at:[43.7696,11.2558],day:'Day 8–10',note:'城市散步、藝術、美食與比薩半日遊。'},
 {id:'pisa',name:'比薩',english:'Pisa',at:[43.7228,10.4017],day:'Day 10',note:'從佛羅倫斯搭火車往返的半日行程。'},
 {id:'varenna',name:'瓦倫納',english:'Varenna',at:[46.0109,9.2838],day:'Day 12',note:'從米蘭搭火車進入科莫湖的門戶。'},
 {id:'bellagio',name:'貝拉焦',english:'Bellagio',at:[45.9872,9.261],day:'Day 12',note:'從瓦倫納搭渡輪抵達的湖畔小鎮。'},
 {id:'como',name:'科莫',english:'Como',at:[45.8081,9.0852],day:'Day 12・彈性安排',note:'依時間與船班決定是否前往。'},
 {id:'murano',name:'穆拉諾玻璃島',english:'Murano',at:[45.4585,12.3531],day:'Day 7',note:'威尼斯跳島行程。'},
 {id:'burano',name:'布拉諾彩色島',english:'Burano',at:[45.4854,12.4175],day:'Day 7',note:'威尼斯跳島行程。'},
];
const byId = Object.fromEntries(places.map(p=>[p.id,p]));
const viewLabels:Record<View,string> = {all:'全程總覽',mountains:'多洛米蒂細節',cities:'北義城市'};
const routes: {ids:string[]; mode:'drive'|'train'|'boat'; optional?:boolean}[] = [
 {ids:['milan','carezza','selva','cortina','braies','venice'],mode:'drive'},
 {ids:['selva','siusi','seceda','selva','sassolungo','cortina','trecime','cortina'],mode:'drive'},
 {ids:['venice','florence','pisa','florence','milan','varenna'],mode:'train'},
 {ids:['varenna','bellagio'],mode:'boat'},
 {ids:['bellagio','como'],mode:'boat',optional:true},
 {ids:['venice','murano','burano'],mode:'boat'},
];
const color = {drive:'#b77739',train:'#4a2c1d',boat:'#447c87'};

export default function CountryRouteMap() {
 const container = useRef<HTMLDivElement>(null);
 const mapRef = useRef<L.Map|null>(null);
 const layerRef = useRef<L.LayerGroup|null>(null);
 const [view,setView] = useState<View>('all');
 const viewRef = useRef<View>('all');
 viewRef.current=view;
 const [expanded,setExpanded] = useState(false);
 const [selected,setSelected] = useState<Place|null>(null);
 const [tileError,setTileError] = useState(false);
 const resetView = () => {
  const map=mapRef.current; if(!map)return;
  const points=view==='mountains'?places.filter(p=>p.mountain):view==='cities'?places.filter(p=>!p.mountain):places;
  map.fitBounds(L.latLngBounds(points.map(p=>p.at)),{padding:[42,48],maxZoom:view==='mountains'?10:8,animate:false});
 };
 useEffect(()=>{
  if(!container.current)return;
  const map=L.map(container.current,{scrollWheelZoom:false,zoomControl:false,attributionControl:true,minZoom:4,maxZoom:16,zoomSnap:.25});
  mapRef.current=map;
  L.control.zoom({position:'bottomright'}).addTo(map);
  L.control.scale({position:'bottomleft',imperial:false}).addTo(map);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
   maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
  }).on('tileerror',()=>setTileError(true)).on('tileload',()=>setTileError(false)).addTo(map);
  layerRef.current=L.layerGroup().addTo(map);
  const observer=new ResizeObserver(()=>{
   map.invalidateSize();
   const current=viewRef.current;
   const points=current==='mountains'?places.filter(p=>p.mountain):current==='cities'?places.filter(p=>!p.mountain):places;
   map.fitBounds(L.latLngBounds(points.map(p=>p.at)),{padding:[42,48],maxZoom:current==='mountains'?10:8,animate:false});
  });
  observer.observe(container.current);
  return()=>{observer.disconnect();map.remove();mapRef.current=null;layerRef.current=null;};
 },[]);
 useEffect(()=>{
  const map=mapRef.current,layer=layerRef.current;if(!map||!layer)return;
  layer.clearLayers();setSelected(null);
  for(const route of routes){
   if(view==='mountains'&&route.mode!=='drive')continue;
   if(view==='all'&&route.ids.includes('siusi'))continue;
   if(view==='cities'&&route.mode==='drive')continue;
   const points=route.ids.filter(id=>view!=='mountains'||byId[id].mountain).map(id=>byId[id].at);
   if(points.length<2)continue;
   L.polyline(points,{color:'#fffdf8',weight:7,opacity:.85,interactive:false}).addTo(layer);
   L.polyline(points,{color:color[route.mode],weight:3,opacity:.9,dashArray:route.optional?'2 7':route.mode==='train'?'8 6':route.mode==='boat'?'3 5':undefined,interactive:false}).addTo(layer);
  }
  const visible=view==='mountains'?places.filter(p=>p.mountain):view==='all'?places.filter(p=>['milan','selva','cortina','venice','florence','pisa','varenna'].includes(p.id)):places.filter(p=>!p.mountain);
  visible.forEach(p=>{
   const marker=L.marker(p.at,{title:`${p.name} ${p.day}`,keyboard:true,icon:L.divIcon({className:'itinerary-map-pin',html:`<span class="map-pin-dot ${p.mountain?'is-mountain':''}"></span>`,iconSize:[20,20],iconAnchor:[10,10]})}).addTo(layer);
   const label=document.createElement('span');label.textContent=p.id==='selva'&&view==='all'?'多洛米蒂':p.id==='varenna'&&view==='all'?'科莫湖 / 瓦倫納':p.name;
   marker.bindTooltip(label,{permanent:(view==='all'&&p.id!=='cortina')||view==='mountains',direction:p.id==='varenna'?'right':p.id==='pisa'||p.id==='siusi'?'left':p.id==='sassolungo'?'bottom':'top',offset:[0,-7],className:'itinerary-map-label'});
   marker.on('click',()=>{setSelected(p);});
  });
  resetView();
 },[view]);
 useEffect(()=>{const id=requestAnimationFrame(()=>{mapRef.current?.invalidateSize();resetView();});return()=>cancelAnimationFrame(id);},[expanded]);
 useEffect(()=>{
  if(!expanded)return;
  const overflow=document.body.style.overflow;document.body.style.overflow='hidden';
  const close=(event:KeyboardEvent)=>{if(event.key==='Escape')setExpanded(false);};
  document.addEventListener('keydown',close);
  return()=>{document.body.style.overflow=overflow;document.removeEventListener('keydown',close);};
 },[expanded]);
 return <figure className={`real-map-card ${expanded?'map-expanded':''}`} aria-label="義大利真實地理行程地圖">
  <div className="real-map-toolbar">
   <div className="real-map-views" role="group" aria-label="地圖顯示範圍">{(Object.keys(viewLabels) as View[]).map(v=><button key={v} aria-pressed={view===v} onClick={()=>setView(v)}>{viewLabels[v]}</button>)}</div>
   <button className="map-expand-button" onClick={()=>setExpanded(!expanded)} aria-expanded={expanded} aria-label={expanded?'縮小地圖':'放大地圖'}>{expanded?<Minimize2 size={17}/>:<Maximize2 size={17}/>}</button>
  </div>
  <div className="real-map-canvas" ref={container} aria-label="可拖曳與縮放的義大利地圖，使用加減按鈕縮放"/>
  <div className="real-map-legend"><span><i className="legend-drive"/>山區自駕</span><span><i className="legend-train"/>城市火車</span><span><i className="legend-boat"/>船遊・跳島</span><button onClick={resetView}><RotateCcw size={13}/>重設視角</button></div>
  {selected&&<div className="real-map-place" aria-live="polite"><MapPin size={18}/><div><strong>{selected.name} <small>{selected.english} · {selected.day}</small></strong><p>{selected.note}</p></div><button aria-label="關閉景點說明" onClick={()=>setSelected(null)}>×</button></div>}
  {tileError&&<p className="map-load-notice" role="status">部分底圖尚未載入，請確認網路連線。<a href="https://www.openstreetmap.org/#map=7/45.4/11.3" target="_blank" rel="noopener noreferrer">開啟原始地圖</a></p>}
  <figcaption>景點標點依實際經緯度定位；連線僅表示行程串聯，非道路、鐵路或步道導航。科莫為彈性安排。底圖需網路連線。</figcaption>
 </figure>;
}
