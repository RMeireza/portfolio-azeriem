const D={
expense:["Expense Claim Court — LV. LIVE","Thermal-receipt expense court. Nebius argues, Monid evidence verifies, deterministic code scores. DENIED 40/100 on the mutated live hearing.",[["Play live","https://expense-claim-court.vercel.app"],["Code","https://github.com/RMeireza/expense-claim-court"]]],
dungeon:["Dungeon Shopkeeper — LV. LIVE","Interactive haggling shop. OpenUI Lang dialogue, deterministic price engine, Monid live appraisal.",[["Play live","https://dungeon-shopkeeper.vercel.app/"],["Code","https://github.com/RMeireza/dungeon-shopkeeper"]]],
sign:["SignReceipt — LV. LIVE","Confidence-gated ASL clinic check-in for IRIS 5. Uncertain phrases block export until signer verifies or holds for interpreter.",[["Try live","https://signreceipt.vercel.app"],["Code","https://github.com/RMeireza/signreceipt"]]],
rantai:["RantaiBayar — LV. SUBMITTED","Dependency-aware payout waves on Stellar for cooperatives and SME distributors.",[["Demo","https://rmeireza.github.io/rantaibayar/"],["Code","https://github.com/RMeireza/rantaibayar"]]],
blocker:["Blocker Broker — LV. SUBMITTED","Atlassian Codegeist entry. Finds the blocker, resequences work waves, JS calculates, AI narrates.",[]],
ifs:["ifslint — LV. SUBMITTED","QNX hackathon entry, submitted 5/5. Community voting Jan 2027.",[["Code","https://github.com/RMeireza/ifslint"],["Demo video","https://youtu.be/l3C1LV7qhqo"]]],
rally:["GenLayer Rally — RANK #2","GenLayer x SafeLabs thread reached #2 with 268 points, 11-day streak.",[["X profile","https://x.com/AzeriemX"]]],
qa:["Bug-bounty QA","Manual authorization testing: cross-account IDOR, state machines, AI prompt injection. Own test accounts, reproducible reports.",[]],
pixel:["Pixel art","8-bit sprites and game assets. SOLreaper collection, 2021/2022. Room sprites generated with Gemini, sliced locally.",[]],
party:["PARTY — MENU","Choose a shipped project. Every entry is live or submitted proof.",[]],
social:["SOCIAL MEDIA","Find azeriem online. Email is fastest for work.",[["X @AzeriemX","https://x.com/AzeriemX"],["GitHub RMeireza","https://github.com/RMeireza"],["LinkedIn","https://www.linkedin.com/in/rizkymeireza"],["Email","mailto:thereal.meireza@gmail.com"]]],
desk:["STUDYING DESK","Decoration for now. Later this desk will hold Azeriem's airdrop campaign and referral links.",[]],
player:["ABOUT — AZERIEM","Rizky Meireza, Bandung area, Indonesia (GMT+7). Skills: Indonesian + English Web3 content, community Q&A and local feedback, AI-agent prototypes with live demos, bug QA with reproducible reports, pixel art. Hire me: part-time evenings and weekends, target fixed $200-300/month remote. No affiliate-only or commission-only roles. Email is fastest.",[["Email me","mailto:thereal.meireza@gmail.com"],["GitHub","https://github.com/RMeireza"],["X @AzeriemX","https://x.com/AzeriemX"]]]};
const PARTY=[['expense','Expense Court'],['dungeon','Dungeon Shop'],['sign','SignReceipt'],['rantai','RantaiBayar'],['blocker','Blocker Broker'],['ifs','ifslint'],['rally','GenLayer Rally'],['qa','Bug QA'],['pixel','Pixel art']];
function show(k){const d=D[k];if(!d)return;document.getElementById('dialog').hidden=false;document.getElementById('dtitle').textContent=d[0];document.getElementById('dbody').textContent=d[1];const box=document.getElementById('dlinks');
const battle=(k==='party'||k==='social');
document.getElementById('dialog').classList.toggle('battle',battle);
if(k==='party'){box.innerHTML=PARTY.map(p=>'<button type="button" class="popbtn" data-k="'+p[0]+'">'+p[1]+'</button>').join('');box.querySelectorAll('[data-k]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.k)));}
else box.innerHTML=d[2].map(l=>'<a class="popbtn" rel="noopener noreferrer" href="'+l[1]+'">'+l[0]+'</a>').join('');
if(battle){const opts=[...box.querySelectorAll('.popbtn')];
const sel=el=>{opts.forEach(o=>o.classList.toggle('sel',o===el));};
if(opts[0])sel(opts[0]);
opts.forEach(o=>{o.addEventListener('mouseenter',()=>sel(o));o.addEventListener('focus',()=>sel(o));});}}

let robotTapped=false,visitorSigned=false;
const visitorForm=document.getElementById('visitor-form');
function showText(title,body,links=[]){document.getElementById('dialog').hidden=false;document.getElementById('dialog').classList.remove('battle');document.getElementById('dtitle').textContent=title;document.getElementById('dbody').textContent=body;visitorForm.hidden=true;const box=document.getElementById('dlinks');box.innerHTML=links.map(l=>'<a class="popbtn" rel="noopener noreferrer" href="'+l[1]+'">'+l[0]+'</a>').join('');}
function explainRoom(){showText('ROBOT COMPANION','Game console: joined campaigns and shipped work. TV/computer: social media pages. Bookshelf: About and hire Azeriem. Rug: RantaiBayar. Studying desk: airdrop and referral links later. Globe: visitor sign-in. Winston beside the bed: Rally. Bed: decoration.');}
function showWinston(){showText('WINSTON','join Rally and earn RLP: https://rally.fun/r/azeriemx',[['Join Rally','https://rally.fun/r/azeriemx']]);}
function showRobot(){if(!visitorSigned&&!robotTapped){robotTapped=true;showText('ROBOT COMPANION','visitor, please tap the globe first. if you need anything, just tap me');}else explainRoom();}
function showGlobe(){document.getElementById('dialog').hidden=false;document.getElementById('dialog').classList.remove('battle');document.getElementById('dtitle').textContent='GLOBE';document.getElementById('dbody').textContent='Hello, who are you:';document.getElementById('dlinks').innerHTML='';visitorForm.hidden=false;setTimeout(()=>document.getElementById('visitor-name')?.focus({preventScroll:true}),50);}
const baseShow=show;
show=function(k){if(k==='robot')return showRobot();if(k==='globe')return showGlobe();if(k==='winston')return showWinston();visitorForm.hidden=true;return baseShow(k);};
document.querySelectorAll('[data-room]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.room)));
visitorForm?.addEventListener('submit',async e=>{e.preventDefault();const input=document.getElementById('visitor-name'),status=document.getElementById('visitor-status'),visitor=input.value.trim();if(!visitor)return;
 const last=Number(localStorage.getItem('visitor-last')||0);if(Date.now()-last<60000){status.textContent='Please wait a minute before sending again.';return;}
 status.textContent='Sending...';
 try{const res=await fetch('/api/visitor',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({visitor,website:visitorForm.website.value,page:location.pathname,referrer:document.referrer})});
  if(!res.ok)throw new Error('not configured');
  localStorage.setItem('visitor-last',String(Date.now()));visitorSigned=true;visitorForm.hidden=true;showText('GLOBE',"thank you, I'll let Azeriem know that you're here");
 }catch{const text=encodeURIComponent('Hi Azeriem, I visited your portfolio. I am '+visitor);status.innerHTML='Alert is not configured yet. <a href="mailto:thereal.meireza@gmail.com?subject=Portfolio%20visit&body='+text+'">Email Azeriem</a> or <a rel="noopener noreferrer" href="https://x.com/AzeriemX">say hello on X</a>.';}
});
document.getElementById('dclose')?.addEventListener('click',()=>{document.getElementById('dialog').hidden=true;});
document.getElementById('copy')?.addEventListener('click',async()=>{const m=document.getElementById('msg');try{await navigator.clipboard.writeText('thereal.meireza@gmail.com');m.textContent='Email copied.';}catch{m.textContent='thereal.meireza@gmail.com';}});
// Original pixel room, drawn in code. Player sprite: assets/player-sheet.png (Gemini-generated, sliced locally).
const c=document.getElementById('room'),x=c.getContext('2d');const P=4;
function r(px,py,w,h,col){x.fillStyle=col;x.fillRect(px*P,py*P,w*P,h*P);}
const ink='#38101f',wall='#a83a5e',wall2='#7a1f45',pink='#f28bb4',pale='#fff0f6',floor='#fff7fa',tile='#f2a7c3',green='#39b54a',dark='#1d5c2e';
const imgs={};['floor','computer','bed','tv','console','controller','rug','bookshelf','desk','robot','globe-sheet','winston-sheet'].forEach(n=>{imgs[n]=new Image();imgs[n].decoding='async';imgs[n].src=(window.ASSET_DATA&&window.ASSET_DATA[n])||('assets/'+n+(n==='floor'?'.jpg':'.png'));});
const ITEMS=[
 {n:'rug',x:104,y:196,w:124,h:79,base:150},
 {n:'computer',x:8,y:46,w:58,h:82,base:128},
 {n:'bookshelf',x:118,y:44,w:46,h:68,base:112},
 {n:'bed',x:196,y:52,w:112,h:89,base:141},
 {n:'tv',x:12,y:208,w:60,h:74,base:282},
 {n:'console',x:78,y:240,w:36,h:40,base:280},
 {n:'controller',x:82,y:284,w:34,h:18,base:302},
 {n:'robot',x:219,y:142,w:42,h:64,base:206},
 {n:'globe-sheet',x:265,y:144,w:44,h:60,base:204},
 {n:'desk',x:198,y:222,w:114,h:80,base:302},
];
function drawItem(it){const im=imgs[it.n];if(!im.complete||!im.naturalWidth)return;if(it.n==='globe-sheet'){const frame=REDUCED?0:Math.floor(performance.now()/180)%8,fw=im.naturalWidth/8;x.drawImage(im,frame*fw,0,fw,im.naturalHeight,it.x,it.y,it.w,it.h);}else x.drawImage(im,it.x,it.y,it.w,it.h);}
function drawRoom(behind){
x.imageSmoothingEnabled=true;
if(behind){if(imgs.floor.complete&&imgs.floor.naturalWidth)x.drawImage(imgs.floor,0,0,320,320);else r(0,0,80,80,floor);}
// cozy room: computer=social, TV/console=shipped works, bookshelf=About, rug=RantaiBayar; bed + studying desk are decoration only (colliders, no interact/dialog). No stairs, no tree.
ITEMS.filter(it=>behind?it.base<=player.y:it.base>player.y).forEach(drawItem);
}
// --- Walking player ---
const sheet=new Image();sheet.decoding='async';sheet.src=(window.ASSET_DATA&&window.ASSET_DATA.player)||'assets/player-sheet.png';
const CELL_W=110,CELL_H=180,ROWS={down:0,up:1,left:2,right:3};
const player={x:166,y:190,dir:'down',frame:0,moving:false,anim:0};
let target=null,pendingInteract=null;
const keys={};const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
const colliders=[
 {x:10,y:86,w:54,h:42},
 {x:120,y:78,w:42,h:34},
 {x:200,y:92,w:104,h:49},
 {x:14,y:244,w:56,h:38},
 {x:80,y:256,w:32,h:24},
 {x:222,y:188,w:36,h:18},
 {x:270,y:186,w:34,h:18},
 {x:202,y:282,w:106,h:30},
];
const interactables=[
 {k:'social',label:'Computer: social media',x:38,y:146,r:38},
 {k:'party',label:'Console: Shipped works / PARTY',x:66,y:300,r:42},
 {k:'player',label:'Bookshelf: About / hire me',x:141,y:128,r:38},
 {k:'rantai',label:'Rug: RantaiBayar',x:166,y:238,r:44},
 {k:'robot',label:'Robot companion',x:240,y:218,r:38},
 {k:'globe',label:'Globe: visitor sign-in',x:287,y:216,r:38},
 {k:'desk',label:'Studying desk: referrals later',x:190,y:306,r:48},
 {k:'winston',label:'Winston: join Rally',x:178,y:176,r:42},
];
function feet(px,py){return{x:px-9,y:py-6,w:18,h:10};}
function hit(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;}
function blocked(px,py){
 if(px<16||px>304||py<84||py>310)return true;
 const f=feet(px,py);return colliders.some(col=>hit(f,col));
}
function nearInteract(){
 let best=null,bd=1e9;
 for(const it of interactables){const d=Math.hypot(player.x-it.x,player.y-it.y);if(d<it.r&&d<bd){bd=d;best=it;}}
 return best;
}
const promptEl=document.getElementById('prompt');
let lastPrompt='';
function updatePrompt(){
 const it=nearInteract();
 const t=it?('Press A: '+it.label):'Walk to the console, computer, or bookshelf, then press A.';
 if(t!==lastPrompt){lastPrompt=t;if(promptEl)promptEl.textContent=t;}
}
function interact(){const it=nearInteract();if(it)show(it.k);}
document.getElementById('abtn')?.addEventListener('click',interact);
const KEYMAP={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
addEventListener('keydown',e=>{
 if(e.target.matches('input,textarea'))return;
 if(e.code==='Escape'){document.getElementById('dialog').hidden=true;return;}
 if(e.target.closest&&e.target.closest('.dialog.battle')){
  const opts=[...document.querySelectorAll('#dlinks .popbtn')];const i=opts.indexOf(e.target);
  const step={ArrowRight:1,ArrowLeft:-1,ArrowDown:2,ArrowUp:-2}[e.code];
  if(step!==undefined&&i>=0){const n=opts[Math.max(0,Math.min(opts.length-1,i+step))];if(n)n.focus();e.preventDefault();return;}
  if(e.code==='Space')return; // let focused option activate
 }
 if(KEYMAP[e.code]){keys[KEYMAP[e.code]]=true;target=null;pendingInteract=null;e.preventDefault();}
 if(e.code==='Enter'||e.code==='Space'){if(document.activeElement===c||nearInteract()){interact();e.preventDefault();}}
});
addEventListener('keyup',e=>{if(KEYMAP[e.code])keys[KEYMAP[e.code]]=false;});
document.querySelectorAll('[data-dir]').forEach(b=>{
 const d=b.dataset.dir;
 const on=e=>{e.preventDefault();keys[d]=true;target=null;pendingInteract=null;};
 const off=e=>{keys[d]=false;};
 b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);
 b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off);
});
c.addEventListener('pointerdown',e=>{
 const rect=c.getBoundingClientRect();
 const tx=(e.clientX-rect.left)/rect.width*320, ty=(e.clientY-rect.top)/rect.height*320;
 // tap on an object: walk to its interact point, then open it
 const it=interactables.find(i=>Math.hypot(tx-i.x,ty-(i.y-24))<44);
 if(it){target={x:it.x,y:it.y};pendingInteract=it.k;}
 else{target={x:Math.max(16,Math.min(304,tx)),y:Math.max(84,Math.min(310,ty))};pendingInteract=null;}
 c.focus();
});
// Winston (Rally mascot) patrols slowly up/down beside the bed: front row walking down, back row walking up.
const winston={x:178,y:138,dir:1};
function drawWinston(now){
 const im=imgs['winston-sheet'];if(!im.complete||!im.naturalWidth)return;
 if(!REDUCED){const phase=(now/9000)%2;const tri=phase<1?phase:2-phase;winston.y=104+tri*64;winston.dir=phase<1?1:-1;}
 const row=winston.dir>0?0:1,frame=REDUCED?0:Math.floor(now/240)%4;
 x.fillStyle='rgba(56,16,31,.25)';x.beginPath();x.ellipse(winston.x,winston.y+2,11,3.5,0,0,Math.PI*2);x.fill();
 x.imageSmoothingEnabled=false;
 x.drawImage(im,frame*120,row*144,120,144,winston.x-20,winston.y-50,40,50);
}
let last=performance.now();
function tick(now){
 const dt=Math.min(50,now-last);last=now;
 let vx=0,vy=0;
 if(keys.left)vx-=1;if(keys.right)vx+=1;if(keys.up)vy-=1;if(keys.down)vy+=1;
 if(!vx&&!vy&&target){
  const dx=target.x-player.x,dy=target.y-player.y,d=Math.hypot(dx,dy);
  if(d<4){target=null;if(pendingInteract){show(pendingInteract);pendingInteract=null;}}
  else{vx=dx/d;vy=dy/d;}
 }
 player.moving=!!(vx||vy);
 if(player.moving){
  if(Math.abs(vx)>Math.abs(vy))player.dir=vx<0?'left':'right';
  else if(vy)player.dir=vy<0?'up':'down';
  const sp=(REDUCED?0.07:0.11)*dt,len=Math.hypot(vx,vy)||1;
  const nx=player.x+vx/len*sp, ny=player.y+vy/len*sp;
  if(!blocked(nx,player.y))player.x=nx;
  if(!blocked(player.x,ny))player.y=ny;
  player.anim+=dt;
  player.frame=REDUCED?1:[1,2,3,2][Math.floor(player.anim/140)%4];
  // stuck against wall while tap-moving: give up target
  if(target&&Math.hypot(target.x-player.x,target.y-player.y)>4&&blocked(nx,ny)&&blocked(nx,player.y)&&blocked(player.x,ny)){target=null;pendingInteract=null;}
 }else player.frame=0;
 drawRoom(true);
 if(winston.y<=player.y)drawWinston(now);
 // shadow + sprite (feet anchored at player.x/y)
 x.fillStyle='rgba(56,16,31,.25)';x.beginPath();x.ellipse(player.x,player.y+2,13,4,0,0,Math.PI*2);x.fill();
 if(sheet.complete&&sheet.naturalWidth){
  x.imageSmoothingEnabled=false;
  x.drawImage(sheet,player.frame*CELL_W,ROWS[player.dir]*CELL_H,CELL_W,CELL_H,player.x-17,player.y-56,34,56);
 }
 if(winston.y>player.y)drawWinston(now);
 drawRoom(false);
 updatePrompt();
 requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
// Deep link: ?show=party|social|player opens that popup (also used for screenshots); no menu shows by default
const q=new URLSearchParams(location.search).get('show');if(q&&(D[q]||['robot','globe','desk','winston'].includes(q)))show(q);
