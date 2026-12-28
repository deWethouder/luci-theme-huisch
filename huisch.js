(()=>{
'use strict';
const q=s=>document.querySelector(s),root=document.documentElement;
const make=(tag,cls='',str='')=>{let e=document.createElement(tag);e.className=cls;e.textContent=str;return e};
const paths={
status:'M3 12h4l3-8 4 16 3-8h4',
system:'M4 5h16v14H4z M8 9h8 M8 14h3',
services:'M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2 M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0',
network:'M2 8q10-9 20 0 M5 12q7-6 14 0 M8 16q4-3 8 0 M12 20h.1',
logout:'M10 4H4v16h6 M9 12h12 M16 7l5 5-5 5',
menu:'M3 6h18 M3 12h18 M3 18h18',
home:'M3 11l9-8 9 8v10h-6v-8H9v8H3z'};
Object.assign(paths,{
status:'M3 17a10 10 0 1 1 18 0l-3 3H6z M12 14l5-6 M14 14a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M5 12h1 M12 5v1 M18 12h1',
services:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
system:'M5 6h16 M3 12h13 M9 18h12 M3 6h1 M19 12h2 M3 18h3 M9 4v4 M16 10v4 M7 16v4',
network:'M16 5a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M9 19a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M23 19a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M12 9v3H5v3 M12 12h7v3',
overview:'M2 4h20v13H2z M12 17v4 M7 21h10 M5 11h3l2-4 3 7 2-3h4',
uow:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
wireless:'M2 8q10-9 20 0 M5 12q7-6 14 0 M8 16q4-3 8 0 M12 20h.1',
firewall:'M3 4h18v16H3z M3 9h18 M3 15h18 M9 4v5 M15 9v6 M9 15v5',
logs:'M5 2h10l4 4v16H5z M9 8h5 M9 12h6 M9 16h6',
processes:'M2 12h5l3-9 4 18 3-9h5',
routes:'M3 19h4q5 0 5-6V6 M8 9l4-4 4 4 M12 14h9 M18 11l3 3-3 3',
channel_analysis:'M3 20v-4 M8 20V9 M13 20V4 M18 20V7 M22 20v-8',
realtime:'M3 3v18h18 M6 16l5-7 4 3 6-8',
admin:'M12 2l9 4v6q-1 6-9 10-8-4-9-10V6z M8 12l3 3 5-6',
'package-manager':'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M8 5l9 5',
startup:'M9 5v14l11-7z',
crontab:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 3',
leds:'M9 17q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4z M10 21h4',
flash:'M3 15v6h18v-6 M12 3v13 M7 11l5 5 5-5',
reboot:'M12 2v10 M6 5a9 9 0 1 0 12 0',
dhcp:'M3 4h18v6H3z M3 14h18v6H3z M6 7h1 M6 17h1',
dns:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 12h20 M12 2q-9 10 0 20 9-10 0-20',
diagnostics:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6 M6 10h2l2-3 2 6 2-3',
port:'M3 5h18v12h-5v3H8v-3H3z M7 8v3 M10 8v3 M14 8v3 M17 8v3'
});
paths.nftables=paths.firewall;

function icon(key){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 const p=document.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',paths[key]||paths.system);
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.append(p);return svg
}
const dark=matchMedia('(prefers-color-scheme: dark)');
let mode='auto';try{mode=localStorage.getItem('huisch-mode')||mode}catch{}
const toggle=make('button','hh-mode');
function setMode(){
 root.dataset.darkmode=String(mode==='auto'?dark.matches:mode==='dark');
 toggle.textContent=({auto:'◐  Automatisch',light:'☼  Licht',dark:'☾  Donker'})[mode];
 toggle.title='Kleurmodus wijzigen'
}
toggle.onclick=()=>{mode=mode==='auto'?'dark':mode==='dark'?'light':'auto';try{localStorage.setItem('huisch-mode',mode)}catch{}setMode()};
dark.addEventListener('change',setMode);setMode();
const menu=q('#topmenu'),head=q('header');
if(!menu||!head)return;
const current=location.pathname;
function build(){
 if(!menu.querySelector('a')||q('#hh-nav'))return;
 const nav=make('nav');nav.id='hh-nav';nav.setAttribute('aria-label','Hoofdnavigatie');
 const title=make('a','hh-title','Huisch');title.href='/';title.prepend(icon('home'));nav.append(title);
 const scroll=make('div','hh-scroll');nav.append(scroll);
 // Old LuCI tabs may retain a menu snapshot from before UOW was installed.
 if(menu.dataset.uow && !menu.querySelector('a[href*="/services/uow"]')){
  const entry=make('li'),anchor=make('a','','UOW');anchor.href=menu.dataset.uow;
  entry.append(anchor);
  const old=menu.querySelector('a[href*="/admin/services/"]')?.closest('ul');
  if(old && old!==menu) old.append(entry);
  else {
   const group=make('li'),top=make('a','','Services'),list=make('ul');
   top.href='#';list.append(entry);group.append(top,list);
   menu.insertBefore(group,menu.querySelector('a[href*="/admin/network/"]')?.closest('#topmenu > li')||null)
  }
 }
 for(const li of menu.children){
 const a=li.querySelector('a');if(!a)continue;
 const links=[...li.querySelectorAll(':scope > ul a')];
 const key=(links[0]||a).pathname.split('/admin/')[1]?.split('/')[0];
 if(!links.length){const exit=a.cloneNode(true);exit.prepend(icon(key));exit.className='hh-exit';nav.append(exit);continue}
 const group=make('details'),label=make('summary','',a.textContent.replace(/&darr;|↓/g,'').trim());label.prepend(icon(key));group.append(label);
 for(const item of links){
 const link=make('a','',item.textContent);link.href=item.href;
 const page=item.pathname.split('/').pop();link.prepend(icon(page==='network'?'port':page));
 if(current===item.pathname||current.startsWith(item.pathname+'/')){link.setAttribute('aria-current','page');group.open=true}
 group.append(link)
 }
 if(key==='services'&&links.length===1)group.open=true;
 scroll.append(group)
 }
 const rail=make('div','hu-rail'),search=make('input','hu-search'),fold=make('button','hu-fold');
 search.type='search';search.placeholder='Zoek in OpenWrt';search.setAttribute('aria-label','Zoek in OpenWrt');
 const groups=[...scroll.querySelectorAll('details')],original=groups.map(g=>g.open);
 const empty=make('div','hu-none','Geen pagina gevonden');empty.hidden=true;scroll.append(empty);
 function narrow(on){
 document.body.classList.toggle('hu-narrow',on);
 fold.textContent=on?'⇥':'⇤';fold.title=on?'Menu uitklappen':'Menu inklappen';fold.setAttribute('aria-label',fold.title);
 try{localStorage.setItem('huisch-fold',on?'1':'0')}catch{}
 }
 fold.onclick=()=>narrow(!document.body.classList.contains('hu-narrow'));
 let folded=false;try{folded=localStorage.getItem('huisch-fold')==='1'}catch{}narrow(folded);
 function filter(){
 const term=search.value.trim().toLowerCase();
 groups.forEach((g,i)=>{
 const all=g.firstElementChild.textContent.toLowerCase().includes(term);
 const links=[...g.querySelectorAll('a')];
 links.forEach(l=>l.hidden=!(all||l.textContent.toLowerCase().includes(term)));
 g.hidden=links.every(l=>l.hidden);g.open=term?!g.hidden:original[i]
 });
 empty.hidden=groups.some(g=>!g.hidden)
 }
 search.oninput=filter;search.onkeydown=e=>{if(e.key==='Escape'){search.value='';filter()}};
 groups.forEach(g=>{
 const btn=make('button','hu-icon'),label=g.firstElementChild;
 btn.title=label.textContent;btn.setAttribute('aria-label','Menu '+btn.title);btn.append(label.querySelector('svg').cloneNode(true));
 if(g.querySelector('[aria-current]'))btn.classList.add('hu-current');
 btn.onclick=()=>{narrow(false);search.value='';filter();groups.forEach(other=>other.open=other===g);g.scrollIntoView({block:'nearest'});label.focus()};
 rail.append(btn)
 });
 const exit=nav.querySelector('.hh-exit');if(exit){exit.title=exit.textContent;rail.append(exit)}
 nav.prepend(rail,search,fold);
 const site=make('a','hu-site','Huisch');site.href='/';site.title='Netwerkoverzicht';
 head.prepend(site);

 const hamburger=make('button','hh-menu');hamburger.append(icon('menu'));hamburger.setAttribute('aria-label','Menu');hamburger.setAttribute('aria-controls',nav.id);
 const shade=make('div','hh-shade');
 function open(on){document.body.classList.toggle('hh-open',on);hamburger.setAttribute('aria-expanded',String(on))}
 hamburger.onclick=()=>open(!document.body.classList.contains('hh-open'));shade.onclick=()=>open(false);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
 head.prepend(hamburger);head.append(toggle);document.body.append(shade,nav);document.body.classList.add('hh-ready');
 // Page navigation and connector follow the existing LuCI menu.
 const navKey=location.pathname.split('/admin/')[1]?.split('/')[0];
 const railButtons=[...rail.querySelectorAll('.hu-icon')];
 const selected=rail.querySelector('.hu-current')||railButtons.find(b=>b.title.toLowerCase()===navKey)||railButtons[0];
 const selectedTitle=selected?.title;
 const ns=document.createElementNS.bind(document,'http://www.w3.org/2000/svg');
 const wire=ns('svg');wire.classList.add('hu-wire');wire.setAttribute('aria-hidden','true');nav.append(wire);
 const linksStyle=make('style');
 nav.append(linksStyle);
 const redraws=railButtons.map((btn,i)=>{
  const title=groups[i].querySelector('summary'),curve=ns('path');
  btn.removeAttribute('title');btn.dataset.huid=title.dataset.huid=curve.dataset.huid=String(i);
  wire.append(curve);
  const scope='#hh-nav:has(.hu-icon[data-huid="'+i+'"]:is(:hover,:focus-visible))';
  linksStyle.textContent+=scope+' .hu-wire path[data-huid="'+i+'"]{opacity:1}'+scope+' details summary[data-huid="'+i+'"]{color:var(--hh-blue);box-shadow:inset 0 0 0 1px var(--hh-blue);border-radius:5px;background:var(--hh-card)}';
  function draw(){
   const r=nav.getBoundingClientRect(),a=btn.getBoundingClientRect(),b=title.getBoundingClientRect(),v=scroll.getBoundingClientRect();
   if(!b.width||b.top<v.top-1||b.bottom>v.bottom+1){curve.removeAttribute('d');return}
   const x=a.right-r.left-5,y=a.top-r.top+a.height/2,X=b.left-r.left,Y=b.top-r.top+b.height/2;
   const mid=(x+X)/2,dir=Math.sign(Y-y),radius=Math.min(5,Math.abs(Y-y)/2);
   curve.setAttribute('d','M'+x+' '+y+' H'+(mid-radius)+' Q'+mid+' '+y+' '+mid+' '+(y+dir*radius)+' V'+(Y-dir*radius)+' Q'+mid+' '+Y+' '+(mid+radius)+' '+Y+' H'+X);
  }
  function reveal(){
   if(!title.getClientRects().length)return;
   const b=title.getBoundingClientRect(),v=scroll.getBoundingClientRect();
   if(b.bottom>v.bottom)scroll.scrollTop+=b.bottom-v.bottom+3;
   if(b.top<v.top)scroll.scrollTop-=v.top-b.top+3;
   draw()
  }
  btn.addEventListener('mouseenter',reveal);btn.addEventListener('focus',reveal);
  return draw
 });
 const redraw=()=>redraws.forEach(f=>f());
 scroll.addEventListener('scroll',redraw,{passive:true});scroll.addEventListener('toggle',redraw,true);
 search.addEventListener('input',redraw);
 const ro=new ResizeObserver(redraw);[scroll,...groups].forEach(el=>ro.observe(el));redraw();

 const page=document.querySelector('#view');
 if(page){
  const currentLink=nav.querySelector('a[aria-current]');
  const breadcrumb=make('div','hu-crumb');
  if(currentLink&&selected&&currentLink.textContent.trim()!==selectedTitle.trim()&&!current.endsWith("/status/overview")){
   breadcrumb.append(currentLink.querySelector('svg').cloneNode(true),make('span','',selectedTitle),make('span','hu-sep','›'),make('strong','',currentLink.textContent));
   document.querySelector('#maincontent').prepend(breadcrumb);
  }
  if(current.endsWith('/status/channel_analysis')){
   let scheduled=false;
   const places=()=>{
    scheduled=false;
    for(const graph of page.querySelectorAll('[id="channel_graph"] svg')){
     const w=graph.clientWidth,h=graph.clientHeight;
     if(!w||!h)continue;
     const used=[];
     const labels=[...graph.querySelectorAll('g > text')].filter(n=>n.parentNode.querySelector('polyline'));
     labels.sort((a,b)=>+a.getAttribute('y')-b.getAttribute('y'));
     for(const label of labels){
      const origX=+label.getAttribute('x'),origY=+label.getAttribute('y');
      const width=label.getComputedTextLength()+8;
      const x=Math.max(6,Math.min(w-width,origX));
      let y=Math.max(32,Math.min(h-8,origY-5));
      for(let j=0;j<Math.ceil(h/16);j++){
       const cand=y+Math.ceil(j/2)*(j%2?16:-16);
       if(cand>=30&&cand<=h-6&&!used.some(u=>Math.abs(u.y-cand)<15&&x<u.right&&x+width>u.x)){y=cand;break}
      }
      used.push({x,y,right:x+width});
      label.setAttribute('transform','translate('+(x-origX)+' '+(y-origY)+')');
      const line=label.parentNode.querySelector('polyline');
      let color=['#1479ef','#029b89','#8262df','#dc8c25','#4377ac','#d46288'][labels.indexOf(label)%6];
      if(label.textContent.includes('Local Interface'))color='#006aff';
      line.style.stroke=color;line.style.fill=color;line.style.fillOpacity='.13';line.style.strokeWidth='1.5';
     }
    }
   };
   const queue=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(places)}};
   new MutationObserver(queue).observe(page,{subtree:true,childList:true});
   new ResizeObserver(queue).observe(page);page.addEventListener('click',queue);queue()
  }
 }
 if(current.endsWith('/status/overview') && menu.dataset.uow)overview()
}
const obs=new MutationObserver(()=>{if(menu.querySelector('a')){obs.disconnect();build()}});
obs.observe(menu,{subtree:true,childList:true});build();
async function overview(){
 const fs=await L.require('fs'),poll=await L.require('poll');
 const wrap=make('section','hh-overview'),row=make('div','hh-cards'),name=make('h2','','Netwerkoverzicht');
 const more=make('a','','UOW openen →');more.href=L.url('admin','services','uow');name.append(more);
 wrap.append(name,row);q('#maincontent').prepend(wrap);
 const history=[];
 function card(k,v,n){
 const el=make('div','hh-card');el.append(make('small','',k),make('strong',v==='Verbonden'?'hu-good':'',v),make('small','',n));row.append(el);return el
 }
 async function refresh(){
 try{
 const data=await fs.exec('/usr/libexec/uow-status',[]);
 if(data.code||!data.stdout.startsWith('state '))throw Error();
 const lines=data.stdout.trim().split('\n').map(l=>l.split(/\s+/)),r=lines.filter(x=>x[0]==='radio'),m=r.find(x=>x[2]==='managed'&&+x[6]);
 row.replaceChildren();
 card('Controller · TCP',data.stdout.includes('connected 1')?'Verbonden':'Geen sessie',lines[0][2]==='true'?'Geadopteerd':'Adoptie niet bevestigd');
 for(const [band,min,max] of [['2,4 GHz',2300,2500],['5 GHz',4900,5925]]){
 const b=r.filter(x=>x[2]==='AP'&&x[4]>=min&&x[4]<max);
 if(b.length){const n=b.reduce((s,x)=>s+Number(x[6]),0);card(band,n+(n===1?' client':' clients'),'Kanaal '+b[0][3]+' · '+b[0][5]+' MHz')}
 }
 if(!r.some(x=>x[2]==='managed')){card('Ethernetlink',data.stdout.includes('eth0 up')?'Verbonden':'Geen link','eth0');return}
 const el=card('Mesh · laatste 2 min',m?m[10]+' dBm':'Geen uplink',m?'TX '+m[11]+' · RX '+m[12]+' Mbit/s':'');
 if(!m){history.length=0;return}
 history.push(+m[10]);if(history.length>25)history.shift();
 const c=make('canvas');c.width=180;c.height=64;el.append(c);const ctx=c.getContext('2d');ctx.strokeStyle='#1687ff';ctx.lineWidth=4;ctx.beginPath();
 history.forEach((v,i)=>ctx.lineTo((25-history.length+i)*7.4,Math.min(62,Math.max(2,-v-28))));ctx.stroke()
 }catch{row.textContent='Actuele radiometing niet beschikbaar.'}
 }
 await refresh();poll.add(refresh,5)
}
})();
