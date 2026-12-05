const express=require('express'), http=require('http'), {Server}=require('socket.io'), crypto=require('crypto');
const UNIT_CATALOG=require('./public/unit-catalog');
const app=express(), server=http.createServer(app), io=new Server(server);
app.use(express.static(__dirname+'/public'));
const rooms=new Map(), types=[{cost:100,range:85,damage:25,delay:.65},{cost:130,range:175,damage:18,delay:.7},{cost:160,range:145,damage:30,delay:1.1}];
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function make(){return {hp:100,wave:0,remaining:0,spawn:0,active:false,units:[],enemies:[],players:{},next:1,ended:false};}
function leave(s){const r=rooms.get(s.data.room);if(!r)return;delete r.players[s.id];r.units=r.units.filter(u=>u.owner!==s.id);s.leave(s.data.room);if(!Object.keys(r.players).length)rooms.delete(s.data.room);s.data.room=null;}
io.on('connection',s=>{
s.on('join',(code,ack)=>{if(typeof ack!=='function')return;code=String(code||'').trim().toUpperCase();if(!code)code=crypto.randomBytes(3).toString('hex').toUpperCase();else if(!rooms.has(code))return ack({error:'방이 없습니다'});if(s.data.room===code)return ack({code,id:s.id});let r=rooms.get(code);if(r&&Object.keys(r.players).length>=4)return ack({error:'방이 가득 찼습니다'});leave(s);if(!r){r=make();rooms.set(code,r);}r.players[s.id]={gold:400};s.data.room=code;s.join(code);ack({code,id:s.id});});
s.on('action',a=>{const r=rooms.get(s.data.room),p=r?.players[s.id];if(!p||r.ended||!a||typeof a!=='object')return;
if(a.kind==='wave'&&!r.active&&r.wave<20){r.wave++;r.remaining=8+r.wave*3;r.spawn=0;r.active=true;}
if(a.kind==='buy'){const t=types[a.type];if(!t||!Number.isInteger(a.type)||!Number.isFinite(a.x)||!Number.isFinite(a.y)||a.x<25||a.x>775||a.y<25||a.y>575||dist(a,{x:400,y:300})<65||r.units.some(u=>dist(u,a)<35)||p.gold<t.cost||r.units.length>=100)return;p.gold-=t.cost;r.units.push({id:r.next++,unitId:['knight','archer','mage'][a.type],faction:'ally',owner:s.id,type:a.type,x:a.x,y:a.y,lv:[0,0,0],cd:0,flash:0});}
if(a.kind==='upgrade'){const u=r.units.find(u=>u.id===a.id&&u.owner===s.id),i=a.path;if(!u||!Number.isInteger(i)||i<0||i>2)return;const l=u.lv,c=70*(l[i]+1);if(l[i]>=5||(!l[i]&&l.filter(Boolean).length>=2)||(l[i]>=2&&l.some((v,j)=>j!==i&&v>=2&&v>2))||p.gold<c)return;p.gold-=c;l[i]++;}
});
s.on('disconnect',()=>leave(s));
});
function tick(r,dt){if(r.ended||!r.active)return;
r.spawn-=dt;if(r.remaining>0&&r.spawn<=0){r.remaining--;r.spawn=.55;const a=Math.random()*Math.PI*2,rad=470;const x=400+Math.cos(a)*rad,y=300+Math.sin(a)*rad;let boss=r.wave%5===0&&r.remaining===0;let hp=(24+r.wave*12)*(boss?9:1)*(1+.45*(Object.keys(r.players).length-1));r.enemies.push({id:r.next++,unitId:UNIT_CATALOG.enemy.goblin.id,faction:'enemy',x,y,hp,max:hp,boss,slow:0});}
for(const e of r.enemies){const d=dist(e,{x:400,y:300});if(d<34){r.hp=Math.max(0,r.hp-(e.boss?15:3));e.hp=0;e.leaked=true;continue;}e.slow=Math.max(0,e.slow-dt);const speed=(27+r.wave*1.4)*(e.slow>0?.55:1)*(e.boss?.65:1);e.x+=(400-e.x)/d*speed*dt;e.y+=(300-e.y)/d*speed*dt;}
for(const u of r.units){u.cd-=dt;u.flash=Math.max(0,u.flash-dt);if(u.cd>0)continue;const t=types[u.type], [a,b,c]=u.lv;const range=t.range+c*12;const targets=r.enemies.filter(e=>e.hp>0&&dist(e,u)<=range).sort((x,y)=>dist(x,{x:400,y:300})-dist(y,{x:400,y:300}));if(!targets.length)continue;u.cd=t.delay/(1+b*.24);u.flash=.15;u.tx=targets[0].x;u.ty=targets[0].y;for(const e of targets.slice(0,1+Math.floor(c/2))){e.hp-=t.damage*(1+a*.55);if(u.type===2&&c>0)e.slow=1+c*.2;}}
for(const e of r.enemies)if(e.hp<=0&&!e.leaked)for(const p of Object.values(r.players))p.gold+=Math.ceil((12+r.wave*2)/Object.keys(r.players).length)*(e.boss?4:1);
r.enemies=r.enemies.filter(e=>e.hp>0);if(r.hp<=0){r.ended=true;return;}if(!r.remaining&&!r.enemies.length){r.active=false;for(const p of Object.values(r.players))p.gold+=100+r.wave*15;if(r.wave===20)r.ended=true;}}
setInterval(()=>{for(const [code,r] of rooms){tick(r,.05);io.to(code).emit('state',r);}},50);
server.listen(process.env.PORT||3000,()=>console.log('PROJECT 5 ready'));
