'use strict';
// Original Second Level Games mark extracted from the supplied December calendar.
const DEFAULT_STORE_LOGO='data:image/png;base64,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';
const $=id=>document.getElementById(id);
const days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const themes={
 winter:{bg:'#e8f1f3',accent:'#28788b',ink:'#16394b',symbol:'snow'},
 autumn:{bg:'#f8e3a5',accent:'#ad5827',ink:'#492a1e',symbol:'leaf'},
 spooky:{bg:'#e9dfd3',accent:'#d66a16',ink:'#292037',symbol:'moon'},
 mint:{bg:'#dff3e7',accent:'#278265',ink:'#163f39',symbol:'spark'}
};
// Seasonal palettes are illustrative US Midwest seasons, not live weather forecasts.
const seasons=[
 ['January · Winter frost','#e5eff7','#356b91','#17364e','snow'],
 ['February · Groundhog Day','#eaf0f2','#527786','#273b46','groundhog'],
 ['March · Spring showers','#e0f0eb','#307d72','#23493f','rain'],
 ['April · April blooms','#f2e8f3','#85629a','#45334f','flowers'],
 ['May · Garden season','#e6f1df','#467a4b','#29432c','flowers'],
 ['June · Summer sun','#fff0c9','#a35e21','#50331d','sun'],
 ['July · Fireworks','#e6e9fa','#4e5c9c','#263052','fireworks'],
 ['August · Late summer','#f9e7c5','#a1642a','#50351e','sun'],
 ['September · Turning leaves','#f1e7cc','#89613d','#433627','leaf'],
 ['October · Spooky season','#ece1d5','#a64c24','#30283b','pumpkin'],
 ['November · Harvest','#f4e5cd','#925430','#493121','acorn'],
 ['December · Evergreen winter','#e0efeb','#286c62','#203e39','pine']
];
function seasonalTheme(month){
 const n=Math.max(1,Math.min(12,Number(month?.split('-')[1])||1));
 const [name,bg,accent,ink,symbol]=seasons[n-1];return {name,bg,accent,ink,symbol};
}
function syncTheme(){
 if(state.theme==='auto'){let {bg,accent,ink,symbol}=seasonalTheme(state.month);Object.assign(state,{bg,accent,ink,symbol});}
}
const initialWeekly=[
 [0,'Ultraman','11:00'],[0,'Cyberpunk','12:00'],[0,'Pokémon League','13:00'],[0,'Gundam','15:00'],
 [1,'Riftbound','19:00'],[2,'CF Vanguard','18:00'],[2,'Shadowverse','18:30'],[2,'Union Arena','19:00'],
 [3,'One Piece','19:00'],[4,'Palworld','18:00'],[4,'Azuki','19:00'],[4,'Gundam','19:00'],
 [5,'Hololive','18:00'],[5,'Final Fantasy TCG','19:30']
];
let uid=()=>globalThis.crypto?.randomUUID?.()||Math.random().toString(36).slice(2);
function defaults(){
 const d=new Date();
 return {version:1,month:d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'),store:'Second Level Games',theme:'auto',...themes.winter,font:'system-ui',sidebar:true,layoutVersion:2,
 weekly:initialWeekly.map(([day,name,time])=>({id:uid(),day,name,time})),specials:[],stickers:[],logo:'',showLogo:true,logoPlacement:{x:1439,y:57,size:98}};
}
const LOGO_DEFAULT={x:1439,y:57,size:98};
function normalizeLogo(p){
 const size=Math.max(35,Math.min(500,Number.isFinite(p?.size)?p.size:LOGO_DEFAULT.size));
 return {size,x:Math.max(size/2,Math.min(1536-size/2,Number.isFinite(p?.x)?p.x:LOGO_DEFAULT.x)),y:Math.max(size/2,Math.min(864-size/2,Number.isFinite(p?.y)?p.y:LOGO_DEFAULT.y))};
}
const key='tcg-calendar-studio-v1';
let state=defaults();
try{
 let saved=JSON.parse(localStorage.getItem(key));
 if(saved?.version===1&&Array.isArray(saved.weekly)&&Array.isArray(saved.specials)&&Array.isArray(saved.stickers)){
  state={...state,...saved};
  state.logoPlacement=normalizeLogo(saved.logoPlacement);
  if(state.store==='TCG Store')state.store='Second Level Games';
  if(!saved.layoutVersion){
   // Adopt the new default once, while preserving previously customized palettes.
   if(saved.theme==='winter'&&['bg','accent','ink'].every(k=>saved[k]===themes.winter[k]))state.theme='auto';
   else if(saved.theme==='winter')state.theme='custom';
   state.sidebar=true;state.layoutVersion=2;
  }
 }
}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(state));document.querySelector('.local').textContent='● Saved on this device';}catch{document.querySelector('.local').textContent='⚠ Storage full; changes are not saved';}}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const dateKey=(y,m,d)=>y+'-'+pad(m+1)+'-'+pad(d);
function timeLabel(t){if(!t)return '';let [h,m]=t.split(':').map(Number);return (h%12||12)+(m?':'+pad(m):'')+(h<12?' AM':' PM');}
function eventsFor(y,m,d){
 const date=dateKey(y,m,d), overrides=state.specials.filter(s=>s.date===date);
 if(overrides.some(s=>s.type==='closed'))return {closed:true,events:[]};
 const suppressed=new Set(overrides.filter(s=>s.type==='cancelWeekly'||s.type==='replaceWeekly').map(s=>s.weeklyId));
 let base=overrides.some(s=>s.type==='override')?[]:state.weekly.filter(w=>+w.day===new Date(y,m,d).getDay()&&!suppressed.has(w.id));
 const events=[...base,...overrides.filter(s=>['event','override','replaceWeekly'].includes(s.type))].sort((a,b)=>a.time.localeCompare(b.time));
 return {closed:new Date(y,m,d).getDay()===6 && events.length===0,events};
}
function text(x,y,str,size,extra=''){return '<text x="'+x+'" y="'+y+'" font-size="'+size+'" '+extra+'>'+esc(str)+'</text>';}
function wrap(str,max){
 const words=String(str).split(/\s+/),lines=[];let line='';
 for(let word of words){while(word.length>max){if(line){lines.push(line);line='';}lines.push(word.slice(0,max));word=word.slice(max);}
 if(line&&line.length+1+word.length>max){lines.push(line);line=word;}else line+=(line?' ':'')+word;
 }if(line)lines.push(line);return lines;
}
function ornament(x,y,kind,scale=1){
 let p='';
 if(kind==='snow'){for(let i=0;i<6;i++)p+='<g transform="rotate('+i*60+')"><path d="M0 0 V-24 M0 -15 L-8 -21 M0 -15 L8 -21" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></g>';}
 else if(kind==='leaf')p='<path d="M-18 17 Q-28 -17 18 -24 Q26 10 -18 17 M-18 17 L12 -14" fill="none" stroke="currentColor" stroke-width="4"/>';
 else if(kind==='moon')p='<path d="M10 -24 A25 25 0 1 0 23 14 A21 21 0 0 1 10 -24" fill="currentColor"/>';
 else p='<path d="M0 -24 L6 -6 L24 0 L6 6 L0 24 L-6 6 L-24 0 L-6 -6 Z" fill="currentColor"/>';
 return '<g transform="translate('+x+' '+y+') scale('+scale+')" style="color:'+esc(state.accent)+'">'+p+'</g>';
}
// Small original vector illustrations, centered at (x,y). No external artwork needed.
function seasonalArt(kind,x,y,scale=1){
 const stroke='#324746', line='stroke="'+stroke+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"';
 let art='';
 const path=(d,fill='none')=>'<path d="'+d+'" fill="'+fill+'" '+line+'/>';
 const circ=(cx,cy,r,fill)=>'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+fill+'" '+line+'/>';
 const snow=(cx,cy,r)=>{let z='';for(let i=0;i<6;i++)z+='<g transform="translate('+cx+' '+cy+') rotate('+i*60+')">'+path('M0 0 V-'+r+' M0 -'+(r*.62)+' l-6 -6 M0 -'+(r*.62)+' l6 -6')+'</g>';return z;};
 if(kind==='groundhog'){
  art=path('M-38 29 Q-32 3 -19 0 Q-30 -25 -13 -29 Q0 -36 14 -27 Q32 -24 25 1 Q36 9 39 29 Z','#a97950')+
   circ(-17,-22,7,'#c99b6e')+circ(17,-22,7,'#c99b6e')+path('M-22 -7 Q-20 -25 0 -25 Q22 -24 23 -5 Q25 15 0 20 Q-25 12 -22 -7Z','#bb8c60')+
   circ(-9,-7,2.8,stroke)+circ(9,-7,2.8,stroke)+path('M-8 3 Q0 -2 8 3 Q5 10 0 10 Q-5 10 -8 3Z','#5d4035')+
   path('M0 10 v5 M-16 5 l-13 -3 M-16 10 l-13 3 M16 5 l13 -3 M16 10 l13 3')+
   path('M-42 31 Q0 21 42 31','#d1dce0');
 }else if(kind==='snow'){art='<g style="color:'+stroke+'">'+snow(0,0,28)+'</g>'+circ(34,-23,3,'#fff')+circ(-34,20,3,'#fff');}
 else if(kind==='rain'){art=path('M-32 -4 Q-30 -25 -13 -23 Q0 -39 16 -22 Q34 -20 35 -4 Z','#a9c6cc')+path('M-23 6 l-5 12 M0 6 l-5 12 M22 6 l-5 12','none')+path('M-34 31 Q-5 23 32 31','#9fc9b0');}
 else if(kind==='flowers'){
  art=path('M0 34 Q-8 12 -4 -8 M-4 22 Q-22 19 -24 7 Q-7 8 -4 22 M-3 27 Q12 9 23 14 Q16 27 -3 27','#75a66d');
  for(let i=0;i<5;i++){let t=i*2*Math.PI/5;art+=circ(Math.cos(t)*14-4,Math.sin(t)*14-13,9,'#e6a5bd');}
  art+=circ(-4,-13,7,'#e9bd58');
 }else if(kind==='sun'){art=circ(0,0,22,'#f1bb53');for(let i=0;i<10;i++)art+='<g transform="rotate('+i*36+')">'+path('M0 -28 V-37')+'</g>';art+=path('M-39 34 Q0 25 39 34','#c9a66e');}
 else if(kind==='fireworks'){for(let [cx,cy,r,col] of [[-15,-8,23,'#dc8c57'],[19,9,19,'#8e9bd1']]){for(let i=0;i<8;i++)art+='<g transform="translate('+cx+' '+cy+') rotate('+i*45+')">'+path('M0 -6 V-'+r,'none')+'</g>';art+=circ(cx,cy,4,col);}}
 else if(kind==='leaf'){art=path('M-30 24 Q-36 -13 5 -29 Q26 -35 34 -31 Q38 2 12 20 Q-5 33 -30 24Z','#d69b50')+path('M-34 30 Q-4 5 25 -23 M-14 13 l-4 -16 M0 1 l-1 -18 M7 -6 l17 2');}
 else if(kind==='pumpkin'){art=path('M-5 -19 Q-4 -33 8 -35 L12 -28 Q3 -25 4 -16Z','#66854c')+circ(-17,5,20,'#d88038')+circ(17,5,20,'#d88038')+path('M0 -19 Q-20 -13 -18 10 Q-15 29 0 29 Q17 28 18 9 Q20 -13 0 -19Z','#e89c48');}
 else if(kind==='acorn'){art=path('M-21 -2 Q-23 22 0 34 Q24 22 22 -2Z','#b98253')+path('M-26 -4 Q-24 -23 0 -23 Q25 -21 26 -4 Q0 7 -26 -4Z','#785943')+path('M0 -23 Q0 -32 9 -35');}
 else if(kind==='pine'){art=path('M-5 27 H5 V36 H-5Z','#8a6148')+path('M0 -36 L-18 -12 H-10 L-28 8 H-16 L-36 28 H36 L16 8 H28 L10 -12 H18Z','#5b9171')+path('M-17 7 L0 12 L17 7 M-10 -11 L0 -7 L10 -11','none');}
 else if(kind==='moon'){art=path('M8 -32 A32 32 0 1 0 30 20 A27 27 0 0 1 8 -32Z','#e6b65f');}
 else {art=path('M0 -32 L8 -8 L32 0 L8 8 L0 32 L-8 8 L-32 0 L-8 -8Z','#e4bb63');}
 return '<g transform="translate('+x+' '+y+') scale('+scale+')" aria-hidden="true">'+art+'</g>';
}
function render(){
 const [y,mo]=state.month.split('-').map(Number),m=mo-1;
 if(!y||mo<1||mo>12)return;
 const first=new Date(y,m,1).getDay(),count=new Date(y,m+1,0).getDate(),rows=Math.ceil((first+count)/7);
 const monthName=new Date(y,m,1).toLocaleString('en-US',{month:'long',year:'numeric'});
 $('monthTitle').textContent=monthName;
 const left=42,top=145,gridW=state.sidebar?1115:1452,cw=gridW/7,rh=670/rows;
 let s='<svg xmlns="http://www.w3.org/2000/svg" width="1536" height="864" viewBox="0 0 1536 864" role="img" aria-label="'+esc(monthName)+' calendar"><rect width="1536" height="864" fill="'+esc(state.bg)+'"/><g font-family="'+esc(state.font)+'" fill="'+esc(state.ink)+'">';
 s+=text(left,70,monthName,48,'font-weight="800" letter-spacing="-2"');
 s+=text(left,105,state.store.toUpperCase()+'  /  EVENT CALENDAR',17,'font-weight="700" letter-spacing="2"');
 s+=seasonalArt(state.symbol||'spark',state.sidebar?1020:(state.showLogo?1300:1400),57,.93);

 days.forEach((d,i)=>{let x=left+i*cw;s+='<rect x="'+(x+2)+'" y="112" width="'+(cw-5)+'" height="30" rx="6" fill="'+esc(state.accent)+'"/>';s+=text(x+cw/2,134,d,17,'fill="#ffffff" font-weight="700" text-anchor="middle"');});
 let overflow=0;
 const blankCells=Array.from({length:rows*7},(_,i)=>i).filter(i=>i-first+1<1||i-first+1>count);
 for(let i=0;i<rows*7;i++){
  let x=left+(i%7)*cw+2, yy=top+Math.floor(i/7)*rh, day=i-first+1, valid=day>0&&day<=count;
  s+='<rect x="'+x+'" y="'+(yy+3)+'" width="'+(cw-5)+'" height="'+(rh-6)+'" rx="7" fill="#ffffff" fill-opacity="'+(valid?'.79':'.23')+'" stroke="'+esc(state.accent)+'" stroke-opacity=".28"/>';
  if(!valid){
   // Decorate only unused calendar cells; never cover event text.
   if(i===blankCells[0]||(state.symbol!=='groundhog'&&blankCells.length>2&&i===blankCells.at(-1)))
    s+='<g opacity=".68">'+seasonalArt(state.symbol||'spark',x+cw/2,yy+rh/2,Math.min(.8,rh/140))+'</g>';
   continue;
  }
  const ev=eventsFor(y,m,day);s+=text(x+10,yy+26,day,20,'font-weight="800" fill="'+esc(state.accent)+'"');
  if(ev.closed){s+=text(x+10,yy+52,'CLOSED',17,'font-weight="800"');continue;}
  let fs=state.sidebar?(rows===6?13:15):(rows===6?14:16),lines=[],capacity=0;
  function layoutCell(font){
   const max=Math.max(10,Math.floor((cw-20)/(font*.54))),out=[];
   ev.events.forEach(e=>{let label=e.name+' · '+timeLabel(e.time);wrap(label,max).forEach((line,j)=>out.push([line,j===0&&['event','override','replaceWeekly'].includes(e.type)]));});
   return out;
  }
  lines=layoutCell(fs);capacity=Math.floor((rh-44)/(fs+2))+1;
  while(lines.length>capacity&&fs>11){fs--;lines=layoutCell(fs);capacity=Math.floor((rh-44)/(fs+2))+1;}
  if(lines.length>capacity){overflow++;lines=lines.slice(0,Math.max(0,capacity-1));lines.push(['+ more · edit day',false]);}
  lines.forEach(([line,special],j)=>{s+=text(x+10,yy+38+j*(fs+2),line,fs,'font-weight="'+(special?'800':'600')+'"'+(special?' fill="'+esc(state.accent)+'"':''));});
 }
 if(state.sidebar){
  const x=1180;
  s+='<rect x="'+x+'" y="112" width="315" height="706" rx="12" fill="#ffffff" fill-opacity=".72"/>';
  const rows=[];
  days.forEach((d,i)=>{
   rows.push({kind:'day',label:d});
   const list=state.weekly.filter(w=>+w.day===i).sort((a,b)=>a.time.localeCompare(b.time));
   if(!list.length)rows.push({kind:'line',label:i===6?'Closed / no events':'No events'});
   list.forEach(w=>rows.push({kind:'line',label:w.name+' '+timeLabel(w.time)}));
  });
  rows.push({kind:'section',label:'Special events'});
  const monthSpecials=state.specials.filter(e=>e.date?.startsWith(state.month+'-')&&e.type!=='cancelWeekly')
   .sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time));
  const closedDates=new Set(monthSpecials.filter(e=>e.type==='closed').map(e=>e.date));
  monthSpecials.filter(e=>e.type==='closed'||!closedDates.has(e.date)).forEach(e=>{
   const day=Number(e.date.slice(-2)), label=e.type==='closed'?'Store closed':e.name+' '+timeLabel(e.time);
   rows.push({kind:'line',label:day+' · '+label});
  });
  if(!monthSpecials.length)rows.push({kind:'line',label:'None scheduled'});
  // Fit the list without shrinking below a legible minimum. Warn if it cannot all fit.
  let size=19,layout;
  function arrange(font){
   const result=[];let height=0, max=Math.floor(280/(font*.56));
   rows.forEach(r=>{
    if(r.kind==='section'){result.push({...r,h:font+19});height+=font+19;}
    else if(r.kind==='day'){result.push({...r,h:font+5});height+=font+5;}
    else for(let line of wrap(r.label,max)){result.push({kind:'line',label:line,h:font+3});height+=font+3;}
   });return {result,height};
  }
  layout=arrange(size);while(layout.height>625&&size>11){size--;layout=arrange(size);}
  s+=text(x+15,147,'Weekly events',25,'font-weight="800"');
  let yy=173;
  for(let r of layout.result){
   if(yy+r.h>810){s+=text(x+15,807,'+ more in editor',12,'font-weight="700"');overflow++;break;}
   if(r.kind==='section'){s+='<path d="M'+(x+15)+' '+(yy+5)+' h280" stroke="'+esc(state.accent)+'" stroke-opacity=".4"/>';s+=text(x+15,yy+size+14,r.label,size+2,'font-weight="800" fill="'+esc(state.accent)+'"');}
   else s+=text(x+15,yy+size,r.label,r.kind==='day'?size+1:size,r.kind==='day'?'font-weight="800" fill="'+esc(state.accent)+'"':'font-weight="600"');
   yy+=r.h;
  }
 }
 s+=text(left,850,'EVENT TIMES · CST (UTC−06:00)  /  '+(state.theme==='auto'?seasonalTheme(state.month).name:'Custom theme'),13,'font-weight="700" letter-spacing="1"');
 s+=ornament(1485,840,state.symbol||'spark',.65);
 if(state.showLogo){
  const {x,y,size}=state.logoPlacement;
  s+='<image data-logo="true" href="'+esc(state.logo||DEFAULT_STORE_LOGO)+'" x="'+(x-size/2)+'" y="'+(y-size/2)+'" width="'+size+'" height="'+size+'" preserveAspectRatio="xMidYMid meet" style="cursor:move"/>';
 }
 state.stickers.forEach((st,i)=>{let size=st.size||100;s+='<image data-sticker="'+i+'" href="'+esc(st.src)+'" x="'+(st.x-size/2)+'" y="'+(st.y-size/2)+'" width="'+size+'" height="'+size+'" preserveAspectRatio="xMidYMid meet" style="cursor:move"/>';});
 s+='</g></svg>'; $('canvas').innerHTML=s;
 $('warning').textContent=overflow?'Some calendar or sidebar entries do not fit. Shorten names or reduce entries before exporting.':'';
 return overflow;
}
function controls(){
 ['store','theme','bg','accent','ink','font','month'].forEach(id=>$(id).value=state[id]);
 $('sidebar').checked=state.sidebar;
 $('showLogo').checked=state.showLogo;
 logoControls();
}
function logoControls(){
 const p=state.logoPlacement;
 $('logoSize').value=p.size;
 $('logoX').value=Math.round(p.x/1536*100);
 $('logoY').value=Math.round(p.y/864*100);
 $('logoSizeValue').textContent=Math.round(p.size/98*100)+'%';
 $('logoPosition').hidden=!state.showLogo;
}
function weeklyUI(){
 $('weekly').innerHTML=days.map((d,i)=>'<div class="weekrow"><strong>'+d+'</strong>'+(state.weekly.filter(w=>+w.day===i).sort((a,b)=>a.time.localeCompare(b.time)).map(w=>row(w.name+' · '+timeLabel(w.time),'weekly',w.id)).join('')||'<div class="hint">No events</div>')+'</div>').join('');
 $('specials').innerHTML=state.specials.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(s=>row(s.date+' · '+specialLabel(s),'specials',s.id)).join('')||'<p class="hint">No special dates yet.</p>';
 $('stickers').innerHTML=state.stickers.map((s,i)=>'<div class="weekrow"><strong>Sticker '+(i+1)+'</strong><label>Size <input type="range" min="35" max="350" value="'+s.size+'" data-size="'+i+'"></label><button class="mini" data-remove-sticker="'+i+'">Remove</button></div>').join('')+(state.logo?'<button class="mini" id="removeLogo">Restore store logo</button>':'');
}
function specialLabel(s){
 const target=state.weekly.find(w=>w.id===s.weeklyId);
 if(s.type==='closed')return 'Closed';
 if(s.type==='cancelWeekly')return 'Cancelled: '+(target?.name||s.name||'Weekly event')+' '+timeLabel(target?.time||s.time);
 if(s.type==='replaceWeekly')return s.name+' '+timeLabel(s.time)+' (replaces '+(target?.name||'weekly event')+')';
 return s.name+' '+timeLabel(s.time)+(s.type==='override'?' (replaces all weeklies)':'');
}
function row(label,kind,id){return '<div class="eventrow"><span>'+esc(label)+'</span><span><button class="mini" data-edit="'+kind+'" data-id="'+esc(id)+'">Edit</button> <button class="mini" data-del="'+kind+'" data-id="'+esc(id)+'">×</button></span></div>';}
function refresh(){syncTheme();controls();weeklyUI();render();save();}
let editing=null;
$('day').innerHTML=days.map((d,i)=>'<option value="'+i+'">'+d+'</option>').join('');
function openEditor(kind,id){
 const item=id?state[kind].find(x=>x.id===id):null;editing={kind,id};
 $('dialogTitle').textContent=item?'Edit event':kind==='weekly'?'Add weekly event':'Add special date';
 $('dayWrap').hidden=kind!=='weekly';$('dateWrap').hidden=kind==='weekly';$('typeWrap').hidden=kind==='weekly';
 $('day').value=item?.day??0;$('date').value=item?.date||state.month+'-01';$('date').required=kind!=='weekly';
 $('type').value=item?.type||'event';$('name').value=item?.name||'';$('time').value=item?.time||'19:00';typeUI(item?.weeklyId);$('editor').showModal();
}
function typeUI(preferred){
 const type=editing?.kind==='specials'?$('type').value:'event';
 const target=type==='cancelWeekly'||type==='replaceWeekly', noDetails=type==='closed'||type==='cancelWeekly';
 $('targetWrap').hidden=!target;$('weeklyTarget').required=target;$('weeklyTarget').disabled=!target;
 if(target){
  const selected=typeof preferred==='string'?preferred:$('weeklyTarget').value;
  const [y,m,d]=$('date').value.split('-').map(Number);
  const weekday=new Date(y,m-1,d).getDay();
  const list=state.weekly.filter(w=>+w.day===weekday).sort((a,b)=>a.time.localeCompare(b.time));
  $('weeklyTarget').innerHTML='<option value="">'+(list.length?'Choose a weekly event':'No weeklies on this date')+'</option>'+list.map(w=>'<option value="'+esc(w.id)+'">'+esc(w.name+' · '+timeLabel(w.time))+'</option>').join('');
  if(list.some(w=>w.id===selected))$('weeklyTarget').value=selected;
 }
 $('details').hidden=noDetails;$('name').required=!noDetails;$('time').required=!noDetails;
}
$('date').onchange=()=>typeUI();
$('type').onchange=typeUI;$('addWeekly').onclick=()=>openEditor('weekly');$('addSpecial').onclick=()=>openEditor('specials');
$('cancelWeekly').onclick=()=>{openEditor('specials');$('type').value='cancelWeekly';typeUI();};
$('weeklyTarget').onchange=()=>{
 if($('type').value!=='replaceWeekly')return;
 const w=state.weekly.find(x=>x.id===$('weeklyTarget').value);
 if(w){$('name').value=w.name;$('time').value=w.time;}
};
$('cancel').onclick=()=>$('editor').close();
$('eventForm').onsubmit=e=>{
 e.preventDefault();let {kind,id}=editing, type=kind==='weekly'?'event':$('type').value;
 const target=(type==='cancelWeekly'||type==='replaceWeekly')?state.weekly.find(w=>w.id===$('weeklyTarget').value):null;
 if((type==='cancelWeekly'||type==='replaceWeekly')&&!target)return;
 let item={id:id||uid(),name:type==='closed'?'':type==='cancelWeekly'?target.name:$('name').value.trim(),time:type==='closed'?'':type==='cancelWeekly'?target.time:$('time').value,type};
 if(target)item.weeklyId=target.id;
 if(type!=='closed'&&!item.name)return;
 if(kind==='weekly')item.day=+$('day').value;else item.date=$('date').value;
 if(kind==='specials'){
  const existingClosure=state.specials.some(s=>s.id!==id&&s.date===item.date&&s.type==='closed');
  if(existingClosure){alert('This date is closed. Edit or remove the closure first.');return;}
  if(target&&state.specials.some(s=>s.id!==id&&s.date===item.date&&s.weeklyId===target.id&&['cancelWeekly','replaceWeekly'].includes(s.type))){
   alert('This weekly event already has a cancellation or replacement on that date. Edit the existing entry.');return;
  }
 }
 if(id)state[kind]=state[kind].map(x=>x.id===id?item:x);else state[kind].push(item);
 if(kind==='specials')state.month=item.date.slice(0,7);
 $('editor').close();refresh();
};
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;
 if(b.dataset.edit)openEditor(b.dataset.edit,b.dataset.id);
 if(b.dataset.del){state[b.dataset.del]=state[b.dataset.del].filter(x=>x.id!==b.dataset.id);refresh();}
 if(b.dataset.removeSticker!==undefined){state.stickers.splice(+b.dataset.removeSticker,1);refresh();}
 if(b.id==='removeLogo'){state.logo='';refresh();}
 if(b.dataset.tab){document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t===b));$('schedule').hidden=b.dataset.tab!=='schedule';$('design').hidden=b.dataset.tab!=='design';}
});
document.addEventListener('input',e=>{if(e.target.dataset.size!==undefined){state.stickers[+e.target.dataset.size].size=+e.target.value;render();save();}});
['store','bg','accent','ink','font'].forEach(id=>$(id).oninput=()=>{
 state[id]=$(id).value;
 if(['bg','accent','ink'].includes(id)){state.theme='custom';$('theme').value='custom';}
 render();save();
});
$('theme').onchange=()=>{
 state.theme=$('theme').value;
 if(themes[state.theme])Object.assign(state,themes[state.theme]);
 refresh();
};
$('showLogo').onchange=()=>{state.showLogo=$('showLogo').checked;logoControls();render();save();};
function placeLogo(p){state.logoPlacement=normalizeLogo(p);logoControls();render();save();}
$('logoSize').oninput=()=>placeLogo({...state.logoPlacement,size:+$('logoSize').value});
$('logoX').oninput=()=>placeLogo({...state.logoPlacement,x:+$('logoX').value/100*1536});
$('logoY').oninput=()=>placeLogo({...state.logoPlacement,y:+$('logoY').value/100*864});
$('resetLogoPlacement').onclick=()=>placeLogo({...LOGO_DEFAULT});
$('sidebar').onchange=()=>{state.sidebar=$('sidebar').checked;render();save();};
$('month').onchange=()=>{if(/^\d{4}-\d{2}$/.test($('month').value)){state.month=$('month').value;refresh();}};
function shift(n){let [y,m]=state.month.split('-').map(Number),d=new Date(y,m-1+n,1);state.month=dateKey(d.getFullYear(),d.getMonth(),1).slice(0,7);refresh();}
$('prev').onclick=()=>shift(-1);$('next').onclick=()=>shift(1);
function loadImage(file,cb){
 if(!file)return;if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>2*1024*1024){alert('Choose a PNG, JPEG or WebP under 2 MB.');return;}
 let r=new FileReader();r.onload=()=>{let img=new Image();img.onload=()=>{let c=document.createElement('canvas'),scale=Math.min(1,800/Math.max(img.width,img.height));c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);cb(c.toDataURL('image/png'));refresh();};img.onerror=()=>alert('Image could not be decoded.');img.src=r.result;};r.readAsDataURL(file);
}
$('logo').onchange=e=>{loadImage(e.target.files[0],src=>{state.logo=src;state.showLogo=true;});e.target.value='';};
$('sticker').onchange=e=>{loadImage(e.target.files[0],src=>state.stickers.push({src,x:1350,y:100,size:100}));e.target.value='';};
let drag=null;
function point(e,svg){let p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse());}

// Accept image files dropped anywhere on the calendar, without navigating away.
const canvas=$('canvas');
let fileDragDepth=0;
function hasFiles(e){return Array.from(e.dataTransfer?.types||[]).includes('Files');}
function clearFileDrag(){fileDragDepth=0;canvas.classList.remove('file-over');}
canvas.addEventListener('dragenter',e=>{
 if(!hasFiles(e))return;
 e.preventDefault();fileDragDepth++;canvas.classList.add('file-over');
});
canvas.addEventListener('dragover',e=>{
 if(!hasFiles(e))return;
 e.preventDefault();e.dataTransfer.dropEffect='copy';canvas.classList.add('file-over');
});
canvas.addEventListener('dragleave',e=>{
 if(!hasFiles(e))return;
 e.preventDefault();fileDragDepth=Math.max(0,fileDragDepth-1);
 if(!fileDragDepth)canvas.classList.remove('file-over');
});
canvas.addEventListener('drop',e=>{
 if(!hasFiles(e))return;
 e.preventDefault();clearFileDrag();
 const svg=canvas.querySelector('svg');if(!svg)return;
 const p=point(e,svg), files=Array.from(e.dataTransfer.files||[]);
 const images=files.filter(f=>['image/png','image/jpeg','image/webp'].includes(f.type)&&f.size<=2*1024*1024);
 if(images.length!==files.length)alert('Only PNG, JPEG or WebP images under 2 MB can be added.');
 images.forEach((file,i)=>{
  const x=Math.max(50,Math.min(1486,p.x+i*25));
  const y=Math.max(50,Math.min(814,p.y+i*25));
  loadImage(file,src=>state.stickers.push({src,x,y,size:100}));
 });
});
// Prevent a dropped image outside the preview from opening in this tab.
window.addEventListener('dragover',e=>{if(hasFiles(e))e.preventDefault();});
window.addEventListener('drop',e=>{if(hasFiles(e))e.preventDefault();clearFileDrag();});

canvas.addEventListener('pointerdown',e=>{
 const t=e.target.closest('[data-logo],[data-sticker]');if(!t||drag||e.button!==0)return;
 const p=point(e,t.ownerSVGElement),isLogo=t.hasAttribute('data-logo'),i=isLogo?null:+t.dataset.sticker;
 const st=isLogo?state.logoPlacement:state.stickers[i];
 drag={i,isLogo,pointerId:e.pointerId,dx:p.x-st.x,dy:p.y-st.y};
 canvas.setPointerCapture(e.pointerId);e.preventDefault();
});
canvas.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.pointerId)return;
 const svg=canvas.querySelector('svg'),p=point(e,svg);
 const st=drag.isLogo?state.logoPlacement:state.stickers[drag.i];
 const x=p.x-drag.dx,y=p.y-drag.dy;
 if(drag.isLogo){state.logoPlacement=normalizeLogo({...st,x,y});logoControls();}
 else {st.x=Math.max(0,Math.min(1536,x));st.y=Math.max(0,Math.min(864,y));}
 const pos=drag.isLogo?state.logoPlacement:st;
 const el=svg.querySelector(drag.isLogo?'[data-logo]':'[data-sticker="'+drag.i+'"]');
 if(el){el.setAttribute('x',pos.x-pos.size/2);el.setAttribute('y',pos.y-pos.size/2);}
});
function endDrag(e){if(drag&&e.pointerId===drag.pointerId){drag=null;save();}}
canvas.addEventListener('pointerup',endDrag);canvas.addEventListener('pointercancel',endDrag);canvas.addEventListener('lostpointercapture',endDrag);
// Rasterize the vector calendar separately from its embedded artwork. This
// avoids Safari's SVG blob/canvas restrictions for nested data-URL images.
function loadExportImage(src){
 return new Promise((resolve,reject)=>{
  const img=new Image(),timer=setTimeout(()=>{img.onload=img.onerror=null;reject(Error('Image loading timed out'));},15000);
  img.onload=()=>{clearTimeout(timer);resolve(img);};
  img.onerror=()=>{clearTimeout(timer);reject(Error('Image could not be rendered'));};
  img.src=src;
 });
}
async function calendarPng(svg){
 const copy=svg.cloneNode(true);
 const artwork=Array.from(copy.querySelectorAll('image')).map(el=>({
  src:el.getAttribute('href')||el.getAttribute('xlink:href'),
  x:+el.getAttribute('x'),y:+el.getAttribute('y'),w:+el.getAttribute('width'),h:+el.getAttribute('height')
 }));
 copy.querySelectorAll('image').forEach(el=>el.remove());
 const xml=new XMLSerializer().serializeToString(copy);
 const base=await loadExportImage('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml));
 const c=document.createElement('canvas');c.width=1536;c.height=864;
 const ctx=c.getContext('2d');if(!ctx)throw Error('Canvas unavailable');
 ctx.drawImage(base,0,0,1536,864);
 for(const a of artwork){
  if(!a.src||!a.src.startsWith('data:image/'))throw Error('Unsupported artwork');
  const img=await loadExportImage(a.src);
  const scale=Math.min(a.w/img.naturalWidth,a.h/img.naturalHeight);
  const w=img.naturalWidth*scale,h=img.naturalHeight*scale;
  ctx.drawImage(img,a.x+(a.w-w)/2,a.y+(a.h-h)/2,w,h);
 }
 const data=c.toDataURL('image/png');
 if(!data.startsWith('data:image/png'))throw Error('PNG encoding failed');
 // A data URL is also a visible image on iOS, where it can be long-pressed.
 const bytes=Uint8Array.from(atob(data.split(',')[1]),ch=>ch.charCodeAt(0));
 return {data,blob:new Blob([bytes],{type:'image/png'})};
}
let exportFile=null,exportUrl=null;
$('export').onclick=async()=>{
 if(render()&&!confirm('Some calendar or sidebar entries do not fit. Export anyway?'))return;
 const dialog=$('exportDialog');
 exportFile=null;$('exportPreview').hidden=true;$('sharePng').hidden=true;$('downloadPng').hidden=true;
 $('exportStatus').textContent='Preparing your calendar image…';
 if(!dialog.open)dialog.showModal();
 try{
  const result=await calendarPng($('canvas').querySelector('svg'));
  if(exportUrl)URL.revokeObjectURL(exportUrl);
  exportUrl=URL.createObjectURL(result.blob);
  const filename='calendar-'+state.month+'.png';
  exportFile=typeof File==='function'?new File([result.blob],filename,{type:'image/png'}):null;
  $('exportPreview').src=result.data;$('exportPreview').hidden=false;
  $('downloadPng').href=exportUrl;$('downloadPng').download=filename;$('downloadPng').hidden=false;
  const canShare=!!(exportFile&&navigator.canShare&&navigator.canShare({files:[exportFile]}));
  $('sharePng').hidden=!canShare;
  $('exportStatus').textContent=canShare?'Your PNG is ready. Share it or save it to Photos or Files.':'Your PNG is ready. Download it, or press and hold the image to save it.';
 }catch(err){$('exportStatus').textContent='Could not create the PNG. Close this window and try again. '+(err?.message||'');}
};
$('sharePng').onclick=async()=>{
 if(!exportFile)return;
 try{await navigator.share({files:[exportFile]});}
 catch(err){if(err?.name!=='AbortError')$('exportStatus').textContent='Sharing was unavailable. Download or press and hold the image instead.';}
};
$('closeExport').onclick=()=>$('exportDialog').close();
$('reset').onclick=()=>{if(confirm('Reset all events and artwork on this device?')){state=defaults();refresh();}};
refresh();


