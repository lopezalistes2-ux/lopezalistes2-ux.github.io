(function(){
var start=new Date(2026,11,19,0,0,0),end=new Date(2026,11,28,0,0,0);
var $=function(i){return document.getElementById(i)};
function pad(n){return n<10?"0"+n:""+n}
function tick(){
var now=new Date(),msg=$("msg");
if(now>=end){["d","h","m","s"].forEach(function(i){$(i).textContent="00"});msg.textContent="Gracias por venir. ¡Nos vemos la próxima Navidad!";return}
if(now>=start){["d","h","m","s"].forEach(function(i){$(i).textContent="00"});msg.textContent="🎄 ¡El poblado navideño ya está abierto! Hasta el 27 de diciembre.";return}
var t=Math.floor((start-now)/1000);
$("d").textContent=Math.floor(t/86400);$("h").textContent=pad(Math.floor(t%86400/3600));$("m").textContent=pad(Math.floor(t%3600/60));$("s").textContent=pad(t%60);
msg.textContent="Faltan para abrir las puertas del poblado";
}
tick();setInterval(tick,1000);
document.querySelectorAll(".bulbs").forEach(function(b){var n=Math.max(12,Math.round(b.parentNode.clientWidth/34)),x="";for(var k=0;k<n;k++)x+="<i></i>";b.innerHTML=x});
var s=$("snow"),h="";
for(var i=0;i<28;i++){h+='<i style="left:'+(i*3.6+Math.random()*3)+'%;animation-duration:'+(6+Math.random()*7)+'s;animation-delay:-'+Math.random()*10+'s"></i>'}
s.innerHTML=h;
var tn=new Date();if(tn.getFullYear()===2026&&tn.getMonth()===11){var dc=document.querySelector('.day[data-d="'+tn.getDate()+'"]');if(dc)dc.classList.add("today")}
})();

(function(){
var svg=document.getElementById("map3d");if(!svg)return;
var S=.7,Z0=13,th=2.75,items=[],labels=[],CX=480,CY=290,PI=Math.PI,flat=false;
function rv(x,y){var c=Math.cos(th),s=Math.sin(th);return[x*c-y*s,x*s+y*c]}
function rp(x,y){return rv(x-CX,y-CY)}
function P(x,y,z){if(flat)return[x,y];var r=rp(x,y);return[450+(r[0]-r[1])*.866*S,250+(r[0]+r[1])*.5*S-z*S*1.1]}
function sh(h,f){var n=parseInt(h.slice(1),16);return"rgb("+Math.round((n>>16)*f)+","+Math.round((n>>8&255)*f)+","+Math.round((n&255)*f)+")"}
function pt(a,z){return a.map(function(p){var q=P(p[0],p[1],z);return q[0].toFixed(1)+","+q[1].toFixed(1)}).join(" ")}
function R(a,b,c,d){return[[a,b],[c,b],[c,d],[a,d]]}
function E(x,y,rx,ry,n,a0,a1){a0=a0||0;a1=a1==null?2*PI:a1;var o=[];for(var i=0;i<=n;i++){var a=a0+(a1-a0)*i/n;o.push([x+rx*Math.cos(a),y+ry*Math.sin(a)])}return o}
function cen(p){var x=0,y=0;p.forEach(function(q){x+=q[0];y+=q[1]});return[x/p.length,y/p.length]}
function X(poly,z,h,col,l){
 items.push({l:l==null?1:l,c:cen(poly),g:[poly,Z0+z,h],top:z+h,f:function(){
  if(flat){var sw=h>4&&!(l!=null&&l<0)?'<polygon points="'+pt(poly.map(function(p){return[p[0]+h*.16,p[1]+h*.16]}),0)+'" fill="rgba(20,33,61,.2)"/>':"";return sw+'<polygon points="'+pt(poly,0)+'" fill="'+col+'" stroke="'+sh(col,.7)+'" stroke-width=".8" stroke-linejoin="round"/>'}
  var zz=Z0+z,a=0,i,p,q,o="";
  for(i=0;i<poly.length;i++){p=poly[i];q=poly[(i+1)%poly.length];a+=p[0]*q[1]-q[0]*p[1]}
  var sg=a>0?1:-1;
  for(i=0;i<poly.length;i++){p=poly[i];q=poly[(i+1)%poly.length];
   var nx=(q[1]-p[1])*sg,ny=-(q[0]-p[0])*sg,L=Math.hypot(nx,ny);if(!L)continue;
   var r=rv(nx/L,ny/L);if(r[0]+r[1]<=.02)continue;
   var k=Math.min(.9,Math.max(.5,.58+.2*r[1]+.1*r[0]));
   o+='<polygon points="'+pt([p,q],zz)+" "+pt([q,p],zz+h)+'" fill="'+sh(col,k)+'"/>'}
  return o+'<polygon points="'+pt(poly,zz+h)+'" fill="'+col+'" stroke="'+sh(col,.7)+'" stroke-width=".6" stroke-linejoin="round"/>'}})
}
function path(a){items.push({l:-1,c:[0,0],f:function(){var s=pt(a,Z0+.4);return'<polyline points="'+s+'" fill="none" stroke="#f0cf94" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><polyline points="'+s+'" fill="none" stroke="#fff6dc" stroke-width="1.6" stroke-dasharray="4 6" stroke-linecap="round"/>'}})}
var TC=["#12a150","#0f7a41","#1b8a4b","#2fb36a"];
function tree(x,y,s,i){s=s||1;items.push({l:1,c:[x,y],t:[x,y,s],top:40,f:function(){var b=P(x,y,Z0),X0=b[0],Y0=b[1];s=s||1;var g=TC[i%4];
 if(flat)return'<circle cx="'+(X0+2*s)+'" cy="'+(Y0+3*s)+'" r="'+12*s+'" fill="rgba(20,33,61,.2)"/><circle cx="'+X0+'" cy="'+Y0+'" r="'+12*s+'" fill="'+g+'" stroke="'+sh(g,.7)+'" stroke-width=".8"/><circle cx="'+X0+'" cy="'+Y0+'" r="'+7*s+'" fill="'+sh(g,1.15)+'"/><circle cx="'+X0+'" cy="'+Y0+'" r="'+2.6*s+'" fill="#fff"/><circle cx="'+(X0-6*s)+'" cy="'+(Y0-3*s)+'" r="1.8" fill="#ffc83d"/><circle cx="'+(X0+5*s)+'" cy="'+(Y0+5*s)+'" r="1.8" fill="#ff3b5c"/><circle cx="'+(X0+4*s)+'" cy="'+(Y0-7*s)+'" r="1.8" fill="#ff3b5c"/>';
 return'<rect x="'+(X0-2*s)+'" y="'+(Y0-8*s)+'" width="'+4*s+'" height="'+8*s+'" fill="#7a4a21"/><polygon points="'+[X0-11*s,Y0-6*s,X0+11*s,Y0-6*s,X0,Y0-30*s]+'" fill="'+g+'"/><polygon points="'+[X0-8*s,Y0-20*s,X0+8*s,Y0-20*s,X0,Y0-42*s]+'" fill="'+sh(g,1.15)+'"/><polygon points="'+[X0-3*s,Y0-37*s,X0+3*s,Y0-37*s,X0,Y0-42*s]+'" fill="#fff"/><circle cx="'+(X0-4*s)+'" cy="'+(Y0-14*s)+'" r="2" fill="#ffc83d"/><circle cx="'+(X0+4*s)+'" cy="'+(Y0-24*s)+'" r="2" fill="#ff3b5c"/>'}})}
function lab(x,y,z,txt,bg,fg){labels.push([x,y,z,txt,bg||"#fff",fg||"#14213d"])}
var G=[[95,62],[480,44],[890,70],[890,525],[150,525],[95,470]];
X([[82,56],[480,30],[904,60],[904,539],[140,539],[82,482]],-13,10,"#ffffff",-3);
X(G,-3,3,"#86d993",-2);
[[[480,44],[480,150]],[[480,84],[835,84],[835,256]],[[480,84],[128,84],[128,205]],[[890,258],[592,258]],[[366,250],[390,258]],[[247,372],[247,335],[366,330]]].forEach(path);
X(R(105,128,410,188),0,2,"#bfe3ff",0);X(R(103,200,365,320),0,2,"#ffd1d9",0);X(R(632,176,832,254),0,2,"#c9f0d6",0);X(R(642,106,832,168),0,2,"#ffe1a8",0);X(R(596,298,888,523),0,2,"#6ee79a",0);
X(E(480,260,118,118,44),0,3,"#f4fbff",.2);
X(E(247,431,106,61,40),0,5,"#c9a36a",0);X(E(247,431,98,54,40),0,6,"#4fc3f7",.5);
X(R(120,72,230,120),0,24,"#9ec5ff");X(R(116,68,234,124),24,4,"#2563eb");
X(R(150,140,176,166),0,38,"#e11d48");[30,22,14,6].forEach(function(h,i){X(R(180+i*20,150,200+i*20,162),0,h,"#ffc83d")});
[[320,140],[380,140],[320,176],[380,176]].forEach(function(p){X(R(p[0],p[1],p[0]+4,p[1]+4),0,32,"#2563eb")});X(R(320,140,384,144),32,4,"#2563eb");X(R(320,176,384,180),32,4,"#2563eb");
[[340,150],[364,150]].forEach(function(p,i){X(R(p[0],p[1],p[0]+9,p[1]+9),6,3,i?"#f59e0b":"#e11d48")});
X(R(130,225,200,285),0,30,"#ff7eb6");[[126,221],[182,221],[126,267],[182,267]].forEach(function(p){X(R(p[0],p[1],p[0]+18,p[1]+18),0,48,"#ffd54a")});
X(E(290,262,32,32,26),0,8,"#1e293b");X(E(290,262,27,27,26),8,1,"#3b82f6");
X(R(652,118,722,160),0,18,"#f59e0b");X(R(646,112,728,166),18,6,"#ffd36b");
X(R(752,120,822,162),0,28,"#c77d3a");X(R(746,114,828,168),28,12,"#e11d48");X(R(766,126,808,156),40,5,"#ffffff");
X(E(480,260,52,52,30),3,8,"#d9f0ff");X(E(480,260,45,45,30),11,1.5,"#4cc3f7");X(E(480,260,8,8,10),11,26,"#ffffff");
var SC=["#e11d48","#12a150","#f59e0b","#2563eb","#9333ea"];
for(var i=0;i<5;i++){[[1.85+i*.24],[-.55+i*.275]].forEach(function(a,j){var x=480+96*Math.cos(a[0]),y=260+96*Math.sin(a[0]),c=SC[(i+j*2)%5];X(R(x-11,y-9,x+11,y+9),3,20,c);X(R(x-13,y-11,x+13,y+11),23,5,"#ffffff")})}
X(E(489,446,93,74,22,PI,2*PI),0,6,"#d8c2ff");X(E(489,446,70,55,22,PI,2*PI),6,6,"#c4a3ff");X(E(489,446,48,36,22,PI,2*PI),12,6,"#ae80ff");
X(R(396,448,582,524),0,10,"#c7a6ff");X(R(396,512,582,524),10,50,"#9333ea");
X(R(240,378,254,484),5,3,"#8b5a2b");X(R(231,414,263,448),5,22,"#ffffff");X(R(227,410,267,452),27,10,"#e11d48");
[[650,350],[760,440],[840,350]].forEach(function(p){X(E(p[0],p[1],8,8,12),2,.4,"#111111");X(R(p[0]-1,p[1]-1,p[0]+1,p[1]+1),2,30,"#ffffff");X(R(p[0]+1,p[1]-1,p[0]+16,p[1]+1),22,8,"#e11d48")});
X(R(710,370,740,400),2,36,"#ffffff");X(R(706,366,744,404),38,10,"#e11d48");X(R(620,405,700,411),2,10,"#8b5a2b");X(R(800,395,860,401),2,10,"#8b5a2b");
X(R(468,40,476,48),0,30,"#e11d48");X(R(484,40,492,48),0,30,"#e11d48");X(R(468,40,492,48),30,8,"#ffc83d");
X(R(886,244,894,252),0,30,"#e11d48");X(R(886,264,894,272),0,30,"#e11d48");X(R(886,244,894,272),30,8,"#ffc83d");
[[112,340],[120,372],[345,345],[380,350],[370,380],[368,420],[330,495],[380,505],[600,505],[860,505],[870,300],[868,110],[870,160],[868,215],[430,110],[535,110],[600,120],[600,160],[610,215],[660,230],[700,200],[760,230],[800,200],[130,505],[200,500]].forEach(function(p,i){tree(p[0],p[1],.9+(i%3)*.15,i)});
lab(175,96,30,"Baños");lab(350,158,46,"Toboganes y columpios");lab(210,255,56,"Castillo y camas elásticas");lab(687,165,24,"Pintacaras");lab(787,125,54,"Casita de Papá Noel");lab(732,215,6,"Parque de mayores");lab(480,260,42,"Fuente");lab(392,330,30,"Puestos","#e11d48","#fff");lab(570,262,30,"Puestos","#e11d48","#fff");lab(489,400,24,"Gradas");lab(489,490,64,"Escenario");lab(175,452,8,"Lago");lab(247,431,42,"Casita");lab(742,420,10,"Minigolf y actividades");lab(480,44,48,"Entrada 1","#e11d48","#fff");lab(890,258,48,"Entrada 2","#e11d48","#fff");
var VB={x:0,y:0,w:900,h:500};
function fit(){
 var keep=th,minX=1e9,maxX=-1e9,minY=1e9,maxY=-1e9;
 function add(p){if(p[0]<minX)minX=p[0];if(p[0]>maxX)maxX=p[0];if(p[1]<minY)minY=p[1];if(p[1]>maxY)maxY=p[1]}
 for(var k=0;k<(flat?1:48);k++){th=k*2*PI/48;
  items.forEach(function(it){
   if(it.g){it.g[0].forEach(function(p){add(P(p[0],p[1],it.g[1]));add(P(p[0],p[1],it.g[1]+it.g[2]))})}
   else if(it.t){var b=P(it.t[0],it.t[1],Z0);if(flat){add([b[0]-14*it.t[2],b[1]-14*it.t[2]]);add([b[0]+14*it.t[2],b[1]+14*it.t[2]])}else{add([b[0]-11*it.t[2],b[1]]);add([b[0]+11*it.t[2],b[1]]);add([b[0],b[1]-44*it.t[2]])}}
  });
  labels.forEach(function(l){var p=P(l[0],l[1],Z0+l[2]),w=l[3].length*7.4+16;if(flat){add([p[0]-w/2,p[1]-12]);add([p[0]+w/2,p[1]+16])}else{add([p[0]-w/2,p[1]-26]);add([p[0]+w/2,p[1]+4])}});
 }
 th=keep;
 var pad=16,hw=Math.max(450-minX,maxX-450)+pad;
 VB=flat?{x:minX-pad,y:minY-pad,w:maxX-minX+pad*2,h:maxY-minY+pad*2}:{x:450-hw,y:minY-pad,w:hw*2,h:maxY-minY+pad*2};
 svg.setAttribute("viewBox",VB.x.toFixed(1)+" "+VB.y.toFixed(1)+" "+VB.w.toFixed(1)+" "+VB.h.toFixed(1));
}
fit();
function draw(){
 items.sort(function(a,b){if(a.l!==b.l)return a.l-b.l;if(flat)return(a.top||0)-(b.top||0);var p=rp(a.c[0],a.c[1]),q=rp(b.c[0],b.c[1]);return(p[0]+p[1])-(q[0]+q[1])});
 var o="";items.forEach(function(i){o+=i.f()});
 var pl=[];labels.forEach(function(l){var p=P(l[0],l[1],Z0+l[2]),dy=flat?14:0;pl.push({l:l,x:p[0],y:p[1]+dy,oy:p[1],w:l[3].length*7.4+16})});
 pl.sort(function(a,b){return b.y-a.y});var done=[];
 pl.forEach(function(q){for(var n=0;n<8;n++){var hit=done.some(function(d){return Math.abs(d.x-q.x)<(d.w+q.w)/2+2&&Math.abs(d.y-q.y)<22});if(!hit)break;q.y-=22}q.y=Math.max(q.y,VB.y+26);done.push(q)});
 pl.forEach(function(q){var l=q.l,w=q.w,p=[q.x,q.y];if(q.oy-q.y>1)o+='<line x1="'+q.x+'" y1="'+(flat?q.y+10:q.y-4)+'" x2="'+q.x+'" y2="'+q.oy+'" stroke="#14213d" stroke-width="1.5" stroke-dasharray="3 3"/><circle cx="'+q.x+'" cy="'+q.oy+'" r="3" fill="#14213d"/>';o+='<g><rect x="'+(p[0]-w/2)+'" y="'+(p[1]-24)+'" width="'+w+'" height="20" rx="10" fill="'+l[4]+'" fill-opacity=".94" stroke="#14213d" stroke-opacity=".25"/><text x="'+p[0]+'" y="'+(p[1]-10)+'" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="12.5" fill="'+l[5]+'">'+l[3]+"</text></g>"});
 svg.innerHTML=o}
draw();
var raf=0;function sched(){if(!raf)raf=requestAnimationFrame(function(){raf=0;draw()})}
var anim=0;function turn(d){cancelAnimationFrame(anim);var from=th,t0=null,T=380;
 function step(t){if(t0==null)t0=t;var k=Math.min(1,(t-t0)/T),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;th=from+d*e;draw();if(k<1)anim=requestAnimationFrame(step)}
 if(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches){th=from+d;draw();return}
 anim=requestAnimationFrame(step)}
document.getElementById("rl").onclick=function(){turn(-.45)};
document.getElementById("rr").onclick=function(){turn(.45)};
var dx=null;svg.addEventListener("pointerdown",function(e){if(flat)return;cancelAnimationFrame(anim);dx=e.clientX;svg.setPointerCapture(e.pointerId);svg.style.cursor="grabbing"});
svg.addEventListener("pointermove",function(e){if(dx==null)return;th+=(e.clientX-dx)*.01;dx=e.clientX;sched()});
["pointerup","pointercancel"].forEach(function(n){svg.addEventListener(n,function(){dx=null;if(!flat)svg.style.cursor="grab"})});
var b3=document.getElementById("v3"),bf=document.getElementById("vf"),rot=document.getElementById("rot");
function setView(f){cancelAnimationFrame(anim);dx=null;flat=f;if(b3){b3.setAttribute("aria-pressed",String(!f));bf.setAttribute("aria-pressed",String(f))}if(rot)rot.hidden=f;svg.style.cursor=f?"default":"grab";svg.setAttribute("aria-label",f?"Plano del Parque del Duque visto desde arriba, con entradas, atracciones, plaza con fuente y puestos, escenario, lago y minigolf":"Mapa en 3D del Parque del Duque con entradas, atracciones, plaza con fuente y puestos, escenario, lago y minigolf");fit();draw()}
if(b3){b3.onclick=function(){setView(false)};bf.onclick=function(){setView(true)}}
})();
