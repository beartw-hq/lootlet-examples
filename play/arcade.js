(()=>{
'use strict';
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),c=canvas.getContext('2d');
const id=document.body.dataset.game, sdk=window.lootlet;
const titles={flare:'Solar Dash',stack:'Dusk Stack',reef:'Reef Rush',echo:'Echo Peaks'};
const sibling={flare:'stack',stack:'flare',reef:'echo',echo:'reef'}[id];
const portfolio=[{title:titles[sibling],url:location.origin+'/play/'+sibling}];
const ship=new Image();
let running=false,round=0,points=0,t,last,y,vy,gates,tower,block,pearls,pattern,index,cue,flash,lit,mode='portfolio',sequence=0;
function rect(x,y,w,h,color,r=10){
 c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
}
function label(text,x,y,size=36){
 c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font='bold '+size+'px system-ui';c.fillText(text,x,y);
}
function gate(x){return {x,y:160+Math.random()*280}}
function pearl(i){
 return {x:150+i*220,y:180+Math.random()*260,v:Math.random()*6};
}
function reset(){
 t=points=vy=index=0;y=300;
 gates=[gate(760),gate(1230),gate(1700)];
 tower=[{x:325,w:310}];block={x:0,v:360};
 pearls=[0,1,2,3].map(pearl);pattern=[Math.floor(Math.random()*4)];cue=.5;lit=-1;flash=0;
}
function draw(){
 c.clearRect(0,0,960,600);
 if(id==='flare'){
  if(running)for(const g of gates){
   const gap=118;
   for(const [a,b] of [[-20,g.y-gap],[g.y+gap,620]]){
    rect(g.x,a,70,b-a,'#31195d');rect(g.x+10,a,14,b-a,'#6330a4');
    rect(g.x-9,a<0?b-22:a,88,22,'#77ffe9');
   }
  }
  c.save();c.translate(running?194:448,running?y:250);c.rotate(running?vy/1200:-.22);
  const w=running?104:370;
  if(ship.naturalWidth)c.drawImage(ship,-w/2,-w*.305,w,w*.61);c.restore();
 }
 if(id==='stack'){
  const row=(x,y,w,i)=>{rect(x,y,w,44,'#241448');rect(x,y,w,35,['#ff9c6a','#ff6385','#ae7cff','#76c9ff','#63f6cb'][i%5]);rect(x+6,y+4,Math.max(w-12,1),5,'#ffffff80')};
  if(!running){
   for(let i=0;i<5;i++)row(300+i*20,402-46*i,360-i*40,i);
  }else{
   const visible=tower.slice(-9);
   visible.forEach((b,i)=>row(b.x,550-i*46,b.w,tower.length-visible.length+i));
   row(block.x,550-visible.length*46,tower.at(-1).w,tower.length);
  }
 }
 if(id==='reef')pearls.forEach(({x,y},i)=>{
  const grad=c.createRadialGradient(x-24,y-33,4,x,y,82);
  grad.addColorStop(0,'white');grad.addColorStop(.31,'#b9f4ff');grad.addColorStop(.8,i===points%4?'#ff9a16':'#7584fa');grad.addColorStop(1,'#fbc1ff');
  c.fillStyle=grad;c.beginPath();c.arc(x,y,81,0,Math.PI*2);c.fill();
  c.shadowColor='#182994';c.shadowBlur=9;label((i===points%4?'★ ':'')+(i+1),x,y,52);c.shadowBlur=0;
 });
 if(id==='echo'){
  const showing=t<cue+pattern.length*.74;
  const on=showing?(t>=cue&&(t-cue)%.74<.51?pattern[Math.floor((t-cue)/.74)]:-1):t<flash?lit:-1;
  for(let i=0;i<4;i++){
   const x=54+220*i,up=on===i;
   rect(x,216,190,194,'#0d1839',26);
   rect(x,up?215:200,190,190,up?'white':['#ea4c75','#545af1','#008a8e','#d47b23'][i],26);
   if(up)rect(x+26,245,138,121,'#182153',20);
   label(i+1,x+95,302,66);
  }
  if(running)label(showing?'Watch the pattern':'Your turn',480,126);
 }
}
async function recommend(choice){
 mode=choice;const seq=++sequence;
 for(const btn of document.querySelectorAll('[data-mode]'))btn.setAttribute('aria-pressed',String(btn.dataset.mode===choice));
 $('source').textContent='Finding games…';
 const result=await sdk?.recommend({container:'#games',mode:choice,games:portfolio,limit:2});
 if(seq!==sequence)return;
 $('source').textContent=result?.shown?(choice==='portfolio'?'Another game from this demo studio.':'From the other demo studio. Pick a game and start a round.'):'No games available. Try the other tab or play again.';
}
function finish(){
 if(!running)return;
 running=false;sdk?.enter('results');
 $('hud').hidden=$('finish').hidden=true;
 $('overlay').hidden=$('next').hidden=false;
 $('overlay').classList.add('results');
 $('outcome').textContent=points+(points===1?' point':' points');
 $('start').textContent='Play again';
 $('note').textContent='Round complete · Switch tabs below to test both modes.';
 recommend(mode);
 $('start').focus({preventScroll:true});
}
function frame(now,key){
 if(!running||key!==round)return;
 const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;
 if(!document.hidden)t+=dt;
 if(document.hidden)return requestAnimationFrame(n=>frame(n,key));
 if(t>=20)return finish();
 if(id==='flare'){
  if(t>.7||vy!==0){vy+=830*dt;y+=vy*dt;}
  if(y<20||y>580)return finish();
  for(const g of gates){
   g.x-=dt*(250+points*10);
   if(g.x<226&&g.x+70>162&&Math.abs(y-g.y)>96)return finish();
   if(g.x+70<162&&!g.passed){g.passed=true;points++}
  }
  if(gates[0].x< -90){gates.shift();gates.push(gate(gates.at(-1).x+470))}
 }else if(id==='stack'){
  const max=960-tower.at(-1).w;block.x+=block.v*dt;
  if(block.x<=0||block.x>=max){block.x=Math.min(max,Math.max(0,block.x));block.v*=-1}
 }else if(id==='reef'){
  pearls.forEach((p,i)=>{p.x=150+i*220+24*Math.cos(t*3+p.v);p.y=318+150*Math.sin(t*2+p.v)});
 }
 $('score').value='Score '+points;$('time').textContent=Math.ceil(20-t)+'s';
 draw();requestAnimationFrame(n=>frame(n,key));
}
function act(x,y,key){
 if(!running)return;
 if(id==='flare')vy=-322;
 if(id==='stack'){
  const top=tower.at(-1),w=top.w-Math.abs(block.x-top.x);
  if(w<12)return finish();
  tower.push({x:Math.max(block.x,top.x),w});points++;
  block={x:points%2?960-w:0,v:(points%2?-1:1)*(360+points*32)};
 }
 if(id==='reef'){
  const i=key??pearls.findIndex(p=>Math.hypot(p.x-x,p.y-y)<89);
  if(i<0||i>3||i!==points%4)return;
  points++;pearls[i]=pearl(i);
 }
 if(id==='echo'&&t>=cue+pattern.length*.74){
  const i=key??(y>=200&&y<=410&&x>=54&&(x-54)%220<190?Math.floor((x-54)/220):-1);
  if(i<0||i>3)return;
  if(i!==pattern[index])return finish();
  index++;lit=i;flash=t+.25;
  if(index===pattern.length){points++;pattern.push(Math.floor(Math.random()*4));cue=t+.6;index=0}
 }
}
canvas.addEventListener('pointerdown',e=>{
 const r=canvas.getBoundingClientRect();act((e.clientX-r.left)*960/r.width,(e.clientY-r.top)*600/r.height);
});
document.addEventListener('keydown',e=>{
 if(!running||e.repeat||e.target.closest?.('button,summary,a'))return;
 if(e.code==='Space'&&['flare','stack'].includes(id)){e.preventDefault();act()}
 if(/^[1-4]$/.test(e.key)&&['reef','echo'].includes(id))act(0,0,+e.key-1);
});
$('start').onclick=async()=>{
 if(running)return;
 const key=++round;sequence++;
 $('overlay').hidden=$('next').hidden=true;
 $('hud').hidden=$('finish').hidden=false;
 $('note').textContent='20 second round · No paid ads';
 sdk?.enter('playing');
 reset();running=true;last=performance.now();frame(last,key);
 if(await sdk?.recordStart()&&key===round&&running)$('note').textContent='Cross-promotion start recorded ✓';
};
$('finish').onclick=finish;
for(const b of document.querySelectorAll('[data-mode]'))b.onclick=()=>recommend(b.dataset.mode);
reset();draw();ship.onload=draw;ship.src='/play/ship.svg';
if(location.hash.startsWith('#lootlet='))$('note').textContent='Cross-promotion link · Start to register this referral.';
})();
