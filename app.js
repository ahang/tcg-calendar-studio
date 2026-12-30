'use strict';
const $=id=>document.getElementById(id);
const days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const themes={
 winter:{bg:'#e8f1f3',accent:'#28788b',ink:'#16394b',symbol:'snow'},
 autumn:{bg:'#f8e3a5',accent:'#ad5827',ink:'#492a1e',symbol:'leaf'},
 spooky:{bg:'#e9dfd3',accent:'#d66a16',ink:'#292037',symbol:'moon'},
 mint:{bg:'#dff3e7',accent:'#278265',ink:'#163f39',symbol:'spark'}
};
const initialWeekly=[
 [0,'Ultraman','11:00'],[0,'Cyberpunk','12:00'],[0,'Pokémon League','13:00'],[0,'Gundam','15:00'],
 [1,'Riftbound','19:00'],[2,'CF Vanguard','18:00'],[2,'Shadowverse','18:30'],[2,'Union Arena','19:00'],
 [3,'One Piece','19:00'],[4,'Palworld','18:00'],[4,'Azuki','19:00'],[4,'Gundam','19:00'],
 [5,'Hololive','18:00'],[5,'Final Fantasy TCG','19:30']
];
let uid=()=>globalThis.crypto?.randomUUID?.()||Math.random().toString(36).slice(2);
function defaults(){
 const d=new Date();
 return {version:1,month:d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'),store:'TCG Store',theme:'winter',...themes.winter,font:'system-ui',sidebar:false,
 weekly:initialWeekly.map(([day,name,time])=>({id:uid(),day,name,time})),specials:[],stickers:[],logo:''};
}
const key='tcg-calendar-studio-v1';
let state=defaults();
try{let saved=JSON.parse(localStorage.getItem(key));if(saved?.version===1&&Array.isArray(saved.weekly)&&Array.isArray(saved.specials)&&Array.isArray(saved.stickers))state={...state,...saved};}catch{}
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
 s+=ornament(state.sidebar?1050:1325,64,state.symbol||'spark',1.35);
 if(state.logo)s+='<image href="'+esc(state.logo)+'" x="1400" y="15" width="90" height="90" preserveAspectRatio="xMidYMid meet"/>';
 days.forEach((d,i)=>{let x=left+i*cw;s+='<rect x="'+(x+2)+'" y="112" width="'+(cw-5)+'" height="30" rx="6" fill="'+esc(state.accent)+'"/>';s+=text(x+cw/2,134,d,17,'fill="#ffffff" font-weight="700" text-anchor="middle"');});
 let overflow=0;
 for(let i=0;i<rows*7;i++){
  let x=left+(i%7)*cw+2, yy=top+Math.floor(i/7)*rh, day=i-first+1, valid=day>0&&day<=count;
  s+='<rect x="'+x+'" y="'+(yy+3)+'" width="'+(cw-5)+'" height="'+(rh-6)+'" rx="7" fill="#ffffff" fill-opacity="'+(valid?'.79':'.23')+'" stroke="'+esc(state.accent)+'" stroke-opacity=".28"/>';
  if(!valid)continue;
  const ev=eventsFor(y,m,day);s+=text(x+10,yy+26,day,20,'font-weight="800" fill="'+esc(state.accent)+'"');
  if(ev.closed){s+=text(x+10,yy+52,'CLOSED',17,'font-weight="800"');continue;}
  let fs=rows===6?14:16, max=Math.max(12,Math.floor((cw-20)/(fs*.57))),lines=[];
  ev.events.forEach(e=>{let label=e.name+' · '+timeLabel(e.time);wrap(label,max).forEach((line,j)=>lines.push([line,j===0&&['event','override','replaceWeekly'].includes(e.type)]));});
  let capacity=Math.floor((rh-36)/(fs+3));
  if(lines.length>capacity){overflow++;lines=lines.slice(0,Math.max(0,capacity-1));lines.push(['+ more · edit day',false]);}
  lines.forEach(([line,special],j)=>{s+=text(x+10,yy+45+j*(fs+3),line,fs,'font-weight="'+(special?'800':'600')+'"'+(special?' fill="'+esc(state.accent)+'"':''));});
 }
 if(state.sidebar){
  let x=1180;s+='<rect x="'+x+'" y="112" width="315" height="706" rx="12" fill="#ffffff" fill-opacity=".65"/>';
  s+=text(x+15,147,'Weekly events',25,'font-weight="800"');let yy=180;
  days.forEach((d,i)=>{let list=state.weekly.filter(w=>+w.day===i).sort((a,b)=>a.time.localeCompare(b.time));s+=text(x+15,yy,d,17,'font-weight="800" fill="'+esc(state.accent)+'"');yy+=22;
   if(!list.length){s+=text(x+15,yy,'Closed / no events',15);yy+=20;}
   list.forEach(w=>{for(let line of wrap(w.name+' '+timeLabel(w.time),32)){if(yy<810)s+=text(x+15,yy,line,15);yy+=19;}});yy+=8;
  });
 }
 s+=text(left,850,'EVENT TIMES · LOCAL',13,'font-weight="700" letter-spacing="2"');
 s+=ornament(1485,840,state.symbol||'spark',.65);
 state.stickers.forEach((st,i)=>{let size=st.size||100;s+='<image data-sticker="'+i+'" href="'+esc(st.src)+'" x="'+(st.x-size/2)+'" y="'+(st.y-size/2)+'" width="'+size+'" height="'+size+'" preserveAspectRatio="xMidYMid meet" style="cursor:move"/>';});
 s+='</g></svg>'; $('canvas').innerHTML=s;
 $('warning').textContent=overflow?overflow+' day(s) have too many events to fit. Try the weekly sidebar or shorten event names before exporting.':'';
 return overflow;
}
function controls(){
 ['store','theme','bg','accent','ink','font','month'].forEach(id=>$(id).value=state[id]);
 $('sidebar').checked=state.sidebar;
}
function weeklyUI(){
 $('weekly').innerHTML=days.map((d,i)=>'<div class="weekrow"><strong>'+d+'</strong>'+(state.weekly.filter(w=>+w.day===i).sort((a,b)=>a.time.localeCompare(b.time)).map(w=>row(w.name+' · '+timeLabel(w.time),'weekly',w.id)).join('')||'<div class="hint">No events</div>')+'</div>').join('');
 $('specials').innerHTML=state.specials.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(s=>row(s.date+' · '+specialLabel(s),'specials',s.id)).join('')||'<p class="hint">No special dates yet.</p>';
 $('stickers').innerHTML=state.stickers.map((s,i)=>'<div class="weekrow"><strong>Sticker '+(i+1)+'</strong><label>Size <input type="range" min="35" max="350" value="'+s.size+'" data-size="'+i+'"></label><button class="mini" data-remove-sticker="'+i+'">Remove</button></div>').join('')+(state.logo?'<button class="mini" id="removeLogo">Remove logo</button>':'');
}
function specialLabel(s){
 const target=state.weekly.find(w=>w.id===s.weeklyId);
 if(s.type==='closed')return 'Closed';
 if(s.type==='cancelWeekly')return 'Cancelled: '+(target?.name||s.name||'Weekly event')+' '+timeLabel(target?.time||s.time);
 if(s.type==='replaceWeekly')return s.name+' '+timeLabel(s.time)+' (replaces '+(target?.name||'weekly event')+')';
 return s.name+' '+timeLabel(s.time)+(s.type==='override'?' (replaces all weeklies)':'');
}
function row(label,kind,id){return '<div class="eventrow"><span>'+esc(label)+'</span><span><button class="mini" data-edit="'+kind+'" data-id="'+esc(id)+'">Edit</button> <button class="mini" data-del="'+kind+'" data-id="'+esc(id)+'">×</button></span></div>';}
function refresh(){controls();weeklyUI();render();save();}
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
['store','bg','accent','ink','font'].forEach(id=>$(id).oninput=()=>{state[id]=$(id).value;render();save();});
$('theme').onchange=()=>{state.theme=$('theme').value;Object.assign(state,themes[state.theme]);refresh();};
$('sidebar').onchange=()=>{state.sidebar=$('sidebar').checked;render();save();};
$('month').onchange=()=>{if(/^\d{4}-\d{2}$/.test($('month').value)){state.month=$('month').value;refresh();}};
function shift(n){let [y,m]=state.month.split('-').map(Number),d=new Date(y,m-1+n,1);state.month=dateKey(d.getFullYear(),d.getMonth(),1).slice(0,7);refresh();}
$('prev').onclick=()=>shift(-1);$('next').onclick=()=>shift(1);
function loadImage(file,cb){
 if(!file)return;if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>2*1024*1024){alert('Choose a PNG, JPEG or WebP under 2 MB.');return;}
 let r=new FileReader();r.onload=()=>{let img=new Image();img.onload=()=>{let c=document.createElement('canvas'),scale=Math.min(1,800/Math.max(img.width,img.height));c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);cb(c.toDataURL('image/png'));refresh();};img.onerror=()=>alert('Image could not be decoded.');img.src=r.result;};r.readAsDataURL(file);
}
$('logo').onchange=e=>{loadImage(e.target.files[0],src=>state.logo=src);e.target.value='';};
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

$('canvas').addEventListener('pointerdown',e=>{let t=e.target.closest('[data-sticker]');if(!t)return;let svg=t.ownerSVGElement,p=point(e,svg),i=+t.dataset.sticker;drag={i,dx:p.x-state.stickers[i].x,dy:p.y-state.stickers[i].y};$('canvas').setPointerCapture(e.pointerId);});
$('canvas').addEventListener('pointermove',e=>{if(!drag)return;let svg=$('canvas').querySelector('svg'),p=point(e,svg),st=state.stickers[drag.i];st.x=Math.max(0,Math.min(1536,p.x-drag.dx));st.y=Math.max(0,Math.min(864,p.y-drag.dy));let el=svg.querySelector('[data-sticker="'+drag.i+'"]');el.setAttribute('x',st.x-st.size/2);el.setAttribute('y',st.y-st.size/2);});
function endDrag(){if(drag){drag=null;save();}}$('canvas').addEventListener('pointerup',endDrag);$('canvas').addEventListener('pointercancel',endDrag);
$('export').onclick=async()=>{
 if(render()&&!confirm('Some days have more events than fit. Export anyway?'))return;
 let svg=$('canvas').querySelector('svg'),blob=new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml;charset=utf-8'}),url=URL.createObjectURL(blob);
 try{let img=new Image();await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=url;});let c=document.createElement('canvas');c.width=1536;c.height=864;c.getContext('2d').drawImage(img,0,0);let out=await new Promise(resolve=>c.toBlob(resolve,'image/png'));if(!out)throw Error();let link=document.createElement('a');link.href=URL.createObjectURL(out);link.download='calendar-'+state.month+'.png';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);}
 catch{alert('PNG export failed in this browser. Try removing unsupported artwork.');}finally{URL.revokeObjectURL(url);}
};
$('reset').onclick=()=>{if(confirm('Reset all events and artwork on this device?')){state=defaults();refresh();}};
refresh();
