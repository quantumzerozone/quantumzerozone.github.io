(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=s=>document.querySelector(s);
// Scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
window.fx=()=>document.querySelectorAll('section h2,.grid li,.person,.rating').forEach((e,i)=>{e.classList.add('rv');e.style.transitionDelay=(i%4)*90+'ms';io.observe(e)});
// Cards: spotlight and 3D tilt
let card;
addEventListener('pointermove',e=>{
  const c=e.target.closest?.('.grid li');
  if(card&&card!==c)card.style.transform='';
  card=c;if(!c||calm)return;
  const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  c.style.setProperty('--x',x+'px');c.style.setProperty('--y',y+'px');
  c.style.transform=`perspective(700px) rotateX(${(.5-y/r.height)*9}deg) rotateY(${(x/r.width-.5)*9}deg)`;
});
// Saturn ring: starts as the logo's slash, then opens and turns
let boost=0,spin=0,last=0,orbSeen=true;
const orb=$('#orb');orb.onclick=()=>boost=1;
const paths=id=>document.querySelectorAll('#'+id+' path');
function ring(now){
  if(!calm&&(!orbSeen||now-last<32))return requestAnimationFrame(ring);
  const dt=Math.min(now-last,50);last=now;spin+=dt*(.0006+boost*.012);boost*=.97;
  const ry=calm?24:4+44*(1-Math.cos(spin*1.3))/2,a=(-38+Math.sin(spin)*14)*Math.PI/180;
  const P=t=>[160+145*Math.cos(t)*Math.cos(a)-ry*Math.sin(t)*Math.sin(a),160+145*Math.cos(t)*Math.sin(a)+ry*Math.sin(t)*Math.cos(a)];
  const arc=(from)=>'M'+Array.from({length:41},(_,i)=>P(from+Math.PI*i/40).join(' ')).join('L');
  paths('front').forEach(p=>p.setAttribute('d',arc(0)));paths('back').forEach(p=>p.setAttribute('d',arc(Math.PI)));
  document.querySelectorAll('.glint').forEach(p=>p.style.strokeDashoffset=-spin*220);
  const t=(spin*2.4)%(2*Math.PI),m=$('#moon'),[x,y]=P(t);
  m.setAttribute('cx',x);m.setAttribute('cy',y);m.style.opacity=t<Math.PI?1:0;
  if(!calm)requestAnimationFrame(ring);
}
new IntersectionObserver(e=>orbSeen=e[0].isIntersecting).observe(orb);
requestAnimationFrame(ring);
// Background: a live transaction network
const cv=$('#net'),g=cv.getContext('2d');let W,H,N=[],mx=-999,my=-999,waves=[];
const halo=document.createElement('canvas');halo.width=halo.height=32;
const hg=halo.getContext('2d'),gr=hg.createRadialGradient(16,16,0,16,16,16);
gr.addColorStop(0,'#fff');gr.addColorStop(.2,'#5eead4cc');gr.addColorStop(.5,'#3b82f655');gr.addColorStop(1,'#3b82f600');
hg.fillStyle=gr;hg.fillRect(0,0,32,32);
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;N=Array.from({length:Math.min(36,W*H/32000|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.7,vy:(Math.random()-.5)*.7}))}
let drawn=0;
function draw(now){
  if(!calm&&now-drawn<32)return requestAnimationFrame(draw);
  drawn=now;
  g.clearRect(0,0,W,H);
  N.forEach((n,i)=>{
    if(!calm){n.x=(n.x+n.vx+W)%W;n.y=(n.y+n.vy+H)%H}
    for(let j=i+1;j<N.length;j++){const m=N[j],d=Math.hypot(n.x-m.x,n.y-m.y);if(d>130)continue;
      g.strokeStyle=`rgba(45,212,191,${(1-d/130)*.25})`;g.beginPath();g.moveTo(n.x,n.y);g.lineTo(m.x,m.y);g.stroke();
      if((i*7+j)%11===0){const k=(now/1400+i*.13)%1;g.fillStyle='#fbbf24';g.fillRect(n.x+(m.x-n.x)*k-1.5,n.y+(m.y-n.y)*k-1.5,3,3)}}
    const near=Math.hypot(n.x-mx,n.y-my)<150,s=(near?34:22)+(calm?0:Math.sin(now/600+i)*5);
    g.drawImage(halo,n.x-s/2,n.y-s/2,s,s);
    g.fillStyle='#fff';g.beginPath();g.arc(n.x,n.y,near?2.6:1.9,0,7);g.fill();
  });
  waves=waves.filter(w=>w.r<220);
  waves.forEach(w=>{w.r+=5;g.strokeStyle=`rgba(45,212,191,${1-w.r/220})`;g.beginPath();g.arc(w.x,w.y,w.r,0,7);g.stroke()});
  if(!calm)requestAnimationFrame(draw);
}
addEventListener('resize',()=>{size();if(calm)draw(0)});
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});
addEventListener('pointerdown',e=>{if(!calm)waves.push({x:e.clientX,y:e.clientY,r:4})});
size();requestAnimationFrame(draw);
})();