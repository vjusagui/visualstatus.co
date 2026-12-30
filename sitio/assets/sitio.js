{
const PAG={0:['produccion-virtual-y-streaming','p-virtual','Producción virtual y streaming | VisualStatus Studio'],1:['realidad-virtual-aumentada-extendida','p-xr','Experiencias Realidad virtual / aumentada / extendida (VR, AR, XR) | VisualStatus Studio'],2:['video-mapping','p-mapping','Video mapping | VisualStatus Studio'],3:['experiencias-e-instalaciones-interactivas','p-interactivas','Experiencias e instalaciones interactivas | VisualStatus Studio'],5:['produccion-tecnica-vj-y-escenografia','p-streaming','Producción técnica, VJ y escenografía | VisualStatus Studio'],sobre:['sobre-mi','p-sobre','Andrés Betancur, productor y desarrollador multimedia | VisualStatus Studio'],4:['produccion-audiovisual-y-multimedia','p-audiovisual','Producción audiovisual y multimedia | VisualStatus Studio']},T0="VisualStatus Studio | Producción virtual, 3D y video mapping en Bogotá";let av=0;const avisa=x=>{const m=document.getElementById('av');m.textContent=x;clearTimeout(av);av=setTimeout(()=>m.textContent='',4500)};
let visto=true;new IntersectionObserver(e=>{visto=e[e.length-1].isIntersecting}).observe(document.getElementById('s'));
const G='#3bff00',A='#0000ff',W='#ffffff',K='#020f15',g='#a9b7be',LG='#00a3ff',$=i=>document.getElementById(i),s=$('s'),c=$('c'),o=c.getContext('2d');
const rm=false,suave=matchMedia('(prefers-reduced-motion:reduce)').matches;
const N=[['Producción','virtual','y streaming'],['Realidad virtual','/ aumentada','/ extendida'],['Video','mapping'],['Experiencias','e instalaciones','interactivas'],['Producción','audiovisual','y multimedia'],['Producción','técnica, VJ','y escenografía']];
// ---------- iconos propios Q1: línea simple, dibujados en una caja de 32 x 27 ----------
const L='#6fa0ff';
const cur=(x,y,k,o)=>[[0,0],[0,8.6],[2.3,6.6],[3.9,9.9],[5.6,9.1],[4.1,5.9],[7,5.7]].map(p=>[x+p[0]*k,y+p[1]*k]);
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const visor=(D,o={},x=6,y=7,w=20,h=12)=>{const P=[];const q=(a,b,c)=>{for(let i=0;i<=8;i++){const t=i/8,m=lerp(a,b,t),n=lerp(b,c,t);P.push(lerp(m,n,t))}};q([x,y+3],[x,y],[x+3,y]);q([x+w-3,y],[x+w,y],[x+w,y+3]);q([x+w,y+h-3.5],[x+w,y+h],[x+w-3.5,y+h]);q([x+w*.67,y+h],[x+w*.6,y+h],[x+w*.56,y+h-2.6]);q([x+w*.54,y+h-3.8],[x+w*.5,y+h-4.2],[x+w*.46,y+h-3.8]);q([x+w*.44,y+h-2.6],[x+w*.4,y+h],[x+w*.33,y+h]);q([x+3.5,y+h],[x,y+h],[x,y+h-3.5]);D.p(P,o)};
const S1=[
D=>{// teseracto: un cubo dentro de otro, unidos vértice con vértice
const cubo=(s,d)=>{const x=16-(s+d)/2,y=13.5-(s-d)/2;return[[x,y],[x+s,y],[x+s,y+s],[x,y+s],[x+d,y-d],[x+d+s,y-d],[x+d+s,y-d+s],[x+d,y-d+s]]},A=cubo(18.6,4.6),B=cubo(6.4,2.2),ar=(C,o,m)=>{D.p(C.slice(4),m);for(let i=0;i<4;i++)D.l([C[i],C[i+4]],o);D.p(C.slice(0,4),o)};
A.forEach((v,i)=>D.l([v,B[i]],{c:L,w:.46}));ar(A,{w:.56},{w:.56});ar(B,{c:W,w:.5},{c:W,w:.5})},
D=>{D.l([[6,10],[2.2,9.4],[2.2,15.6],[6,15]],{c:L});D.l([[26,10],[29.8,9.4],[29.8,15.6],[26,15]],{c:L});visor(D);D.r(8.6,9.6,14.8,4.8,1.6,{c:W});D.l([[11,12.8],[13,10.9]],{c:W});D.l([[14,12.8],[16,10.9]],{c:W})},
D=>{D.r(2,10.5,6,6,1,{});D.c(8,13.5,1.5,{c:W,f:4,fc:W,x:1});[[9.8,12.6,19,4],[10,13.5,19,13.5],[9.8,14.4,19,23]].forEach(v=>D.l([[v[0],v[1]],[v[2],v[3]]],{c:L}));D.p([[20.5,3],[29,6],[29,21],[20.5,24]],{});D.l([[24.7,4.5],[24.7,22.5]]);D.l([[20.5,10],[29,11]]);D.l([[20.5,17],[29,16]])},
D=>{for(const r of[3.6,7,10.4])D.a(13,10.5,r,r>7?1.35:1.5,r>7?6.45:6.4,{c:r>7?L:G});D.p(cur(13,10.5,1.45),{c:W,x:1})},
D=>{// ventana con pirámides sobre un piso en perspectiva (mezcla 42 + 44)
const t={c:L,w:.45},p=(x,w,h,o)=>{D.p([[x-w,17.2],[x,17.2-h],[x+w,17.2]],{...o,x:1});D.l([[x,17.2-h],[x+w*.35,17.2]],o)};
D.c(24.6,9.2,1.5,{c:W,f:4,fc:W});p(22.6,4.2,3.9,{c:L});p(12.4,7,9,{});
D.l([[3,20.2],[29,20.2]],t);for(const[a,b]of[[16,16],[13,7.6],[19,24.4]])D.l([[a,17.2],[b,25]],t);D.l([[10,17.2],[3,22]],t);D.l([[22,17.2],[29,22]],t);
D.l([[3,17.2],[29,17.2]]);D.l([[3,6],[29,6]]);[5.4,8,10.6].forEach(x=>D.r(x-.35,3.65,.7,.7,0,{c:W,f:4,fc:W,w:.3}));D.r(3,2,26,23,1,{})},
D=>{// portátil con salidas HDMI a tres pantallas que arman una sola imagen
const yt=x=>3.9+Math.abs(x-15)*.55,z={c:W,w:.75};
D.l([[2.2,yt(2.2)],[7.6,yt(7.6)]],z);D.l([[11.2,yt(11.2)],[15,yt(15)],[18.8,yt(18.8)]],z);D.l([[22.4,yt(22.4)],[27.8,yt(27.8)]],z);
D.r(1.6,4.6,6.6,8.2,.3,{c:L});D.r(10.6,1.4,8.8,10.4,.3,{});D.r(21.8,4.6,6.6,8.2,.3,{c:L});
for(const[x,y]of[[4.9,13.9],[15,12.9],[25.1,13.9]]){D.r(x-1.4,y,2.8,1.9,0,{c:W,f:4,fc:W,w:.3});D.r(x-.6,y-.7,1.2,.5,0,{c:W,f:4,fc:W,w:.3})}
D.l([[4.9,16],[4.9,20.2],[10,20.2]],{c:L});D.l([[25.1,16],[25.1,20.2],[20,20.2]],{c:L});D.l([[15,15],[15,17]],{c:L});
D.r(10,17,10,6,.5,{x:1});D.p([[9.6,23],[20.4,23],[22.2,25.6],[7.8,25.6]],{x:1});D.l([[12.4,21.2],[15,19],[17.6,21.2]],{c:W,w:.6})}];

function icono(i,an,p){const al=an*27/32,z4=4,q=document.createElement('canvas');q.width=an*z4;q.height=al*z4;const c=q.getContext('2d',{willReadFrequently:true}),U=an*z4/32;c.lineCap=c.lineJoin='round';
const fin=o=>{if(o.x){c.globalCompositeOperation='destination-out';c.fill();c.globalCompositeOperation='source-over'}if(o.f){c.fillStyle=o.fc||L;c.fill()}c.strokeStyle=o.c||G;c.lineWidth=(o.w||.62)*(movil?2.35:1.85)*U;c.stroke()},pt=(P,k)=>{c.beginPath();P.forEach((v,j)=>j?c.lineTo(v[0]*U,v[1]*U):c.moveTo(v[0]*U,v[1]*U));if(k)c.closePath()};
S1[i]({l:(P,o={})=>{pt(P);fin(o)},p:(P,o={})=>{pt(P,1);fin(o)},r:(x,y,w,h,k,o={})=>{c.beginPath();c.roundRect(x*U,y*U,w*U,h*U,k*U);fin(o)},c:(x,y,k,o={})=>{c.beginPath();c.arc(x*U,y*U,k*U,0,6.3);fin(o)},a:(x,y,k,m,n,o={})=>{c.beginPath();c.arc(x*U,y*U,k*U,m,n);fin(o)}});
const d=c.getImageData(0,0,q.width,q.height).data,R=[];for(let y=p/2;y<al;y+=p)for(let x=p/2;x<an;x+=p){const o=((y*z4|0)*q.width+(x*z4|0))*4;if(d[o+3]>120)R.push([x-p/2,y-p/2,p*(movil?1.02:.9),`rgb(${d[o]},${d[o+1]},${d[o+2]})`])}return R}


// z = distancia de cada caja (menor = más cerca y más rápida). GR = grosor. S = recorrido lateral
const F=820,PW=346,PH=172,GR=230,ZD=[220,-40,120,150,-130,260],ZM=[40,20,120,30,0,110],ZN=300;
let w,h,E,CX,CY,WW,WH,movil,S,pan=0,ver=0,X,Y,on=false,hov=-1,sel=-1,gl=0,T=0,RED=[],nom=[],tn=[],LU={},LU0={},cont=[],vent=[],pn=[],logo=[],sala=[],aire=[],his=[],est=[],ie=0,DT=0,vX=0,vY=0,aX=null,aY=0,vi=0;
const O={L:2,N:2,F:1};
// colores de las cajas: en celular van intercalados en damero
const azul=i=>movil?[0,3,4].includes(i):i%2==0;
const es=z=>F/(F+z),vel=z=>Math.pow(es(z),2.2);
// parallax lateral: el desplazamiento depende de la distancia
const pr=(x,y,z)=>{const e=es(z),v=vel(z);return[CX+(x-CX)*e-pan*S*v,CY+(y-CY)*e-ver*22*v,e]};
function lee(an,al,p,f){const q=document.createElement('canvas');q.width=an;q.height=al;const z=q.getContext('2d',{willReadFrequently:true});f(z);const d=z.getImageData(0,0,an,al).data,r=[];for(let y=p/2;y<al;y+=p)for(let x=p/2;x<an;x+=p){const a=d[((y|0)*an+(x|0))*4+3];if(a>80)r.push([x-p/2,y-p/2,p*(a>170?.84:.55),Math.random()*6.28])}return r}
const texto=(t,f,p)=>{let a=0;const r=lee(1700,Math.ceil(f*1.5),p,z=>{z.font=`${f}px WbF,monospace`;z.fillStyle='#fff';a=z.measureText(t).width;z.fillText(t,0,f*25/24)});return{r,a}};
function arma(){const r=s.getBoundingClientRect();if(r.width<2||r.height<2)return;const d=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;c.width=w*d;c.height=h*d;nitido=Math.min(d,1.5);talla();movil=w<700;const bw=movil?760:1280,bh=movil?1240:720;E=Math.min(w/bw,h/bh);WW=w/E;WH=h/E;CX=WW/2;CY=WH/2+(movil?112:0);S=movil?48:150;o.setTransform(d*E,0,0,d*E,0,0);if(!on){X=CX;Y=CY}
const en=es(ZN),junto=O.L<3,f=(movil?60:junto?74:80)/en,p=f/24,paso=1.02*f,im=$('lg'),lw=movil?210:196;
const ms=['Andrés Betancur','VisualStatus Studio'].map(t=>texto(t,f,p)),mw=Math.max(...ms.map(m=>m.a)),tot=lw/en+34/en+mw,y0=CY+(movil?-505:-4)/en-(movil?0:paso);
nom=ms.map((m,i)=>{const x=movil||!junto?CX-m.a/2:CX-tot/2+lw/en+34/en;return m.r.map(q=>{const c=(Math.round(q[1]/p)+2)%3==0;return[q[0]+x,q[1]+y0+i*paso+(c?p*.45:0),p*1.03,q[3],c?p*.58:p*1.03]})});
tn=ms.map((m,i)=>{const X0=movil||!junto?CX-m.a/2:CX-tot/2+lw/en+34/en,q=document.createElement('canvas');q.width=m.a+8;q.height=f*1.5;const z=q.getContext('2d');z.fillStyle=i?'#052a00':'#00007a';for(const v of m.r)z.fillRect(v[0],v[1],v[2]*1.15,v[2]*1.15);return{q,x:X0,y:y0+i*paso,a:m.a,f,p}});
LU={w:lw/en,h:lw/en*330/459,x:movil?CX-lw/en/2:CX-tot/2,y:movil?CY-690/en:y0+paso-lw/en*330/459/2+f*.06};
if(im.naturalWidth&&!LU0.t){const q=document.createElement('canvas');q.width=459;q.height=330;const z=q.getContext('2d');z.drawImage(im,0,0);z.globalCompositeOperation='source-in';z.fillStyle='#004f8f';z.fillRect(0,0,459,330);LU0.t=q;const h2=document.createElement('canvas');h2.width=699;h2.height=570;const y=h2.getContext('2d');y.shadowColor='#0058c8';y.shadowOffsetX=2000;for(const n of[95,45]){y.shadowBlur=n;y.drawImage(im,120-2000,120)}LU0.ha=h2;LU0.g=document.createElement('canvas');LU0.g.width=918;LU0.g.height=660}Object.assign(LU,LU0);
pn=N.map((n,i)=>{const z=(movil?ZM:ZD)[i],e=es(z),k=movil?i%2:i%3,j=movil?i>>1:i/3|0,mx=movil?[-178,178][k]:[i==3?-450:-385,0,i==5?445:385][k],my=movil?-230+j*262+(k?34:0):(j?222+[10,8,-6][k]:-226+[14,-8,4][k]);
const tres=n.length>2,L0=movil?(tres?64:78):tres?84:104,LA=L0*27/32,ic=icono(i,L0,movil?2:1.6);
let fz=movil?(tres?35:46):tres?32:40;const mx2=movil?PW-L0-32:PW-(tres?112:130);while(Math.max(...n.map(u=>texto(u,fz,4).a))>mx2&&fz>14)fz-=.5;
const R3=3,hoja=(an,al,pts,c)=>{const q=document.createElement('canvas');q.width=an*R3;q.height=al*R3;const z=q.getContext('2d');z.scale(R3,R3);z.fillStyle=c;for(const v of pts){if(!c)z.fillStyle=v[3];z.fillRect(v[0],v[1],v[2],v[2])}return{q,a:an,b:al}};
const az0=azul(i);
// en celular el texto va en letra sólida: los puntos no se leen a ese tamaño
const liso=c=>{const q=document.createElement('canvas'),al=n.length*fz*1.1+14;const k4=movil?2.4:4;q.width=PW*k4;q.height=al*k4;const y=q.getContext('2d');y.scale(k4,k4);y.font=`${fz}px WbF,monospace`;y.fillStyle=c;n.forEach((u,k)=>y.fillText(u,0,fz*(.95+k*1.06)));return{q,a:PW,b:al}};
const im2={g:hoja(L0,LA,ic,0),k:hoja(L0,LA,ic,K),s:hoja(L0,LA,ic,az0?'#00007a':'#010a0e'),sa:hoja(L0,LA,ic,'#146000'),w:liso(W),wk:liso(K),wv:liso(G)};
return{i,z,x:CX+mx/e-PW/2,y:CY+my/e-PH/2,im2,tx:movil?L0+20:tres?100:122,iy:18+(PH-18-LA)/2,ty:18+(PH-18-n.length*fz*1.06)/2}});
const L=movil?1150:1500,lp=movil?17:16;if(im.naturalWidth){const lh=L*330/459|0,q=lee(L,lh,lp,z=>z.drawImage(im,0,0,L,lh)),K2=new Set(q.map(v=>Math.round(v[0]/lp)+','+Math.round(v[1]/lp)));cont=q.filter(v=>{const i=Math.round(v[0]/lp),j=Math.round(v[1]/lp);return![[1,0],[-1,0],[0,1],[0,-1]].every(d=>K2.has((i+d[0])+','+(j+d[1])))}).map(v=>[v[0]+CX-L/2,v[1]+CY-lh/2,lp*.72,0])}
let sd=11;const R=()=>(sd=sd*16807%2147483647)/2147483647;vent=Array.from({length:movil?26:38},(_,i)=>{const z=420+i/(movil?26:38)*1300,W0=260+R()*300;return{z,x:CX+(R()-.5)*(WW+2*S)/es(z)*1.05,y:CY+(R()-.5)*WH/es(z)*.95,a:W0,b:W0*(.45+R()*.3)}}).sort((m,n)=>n.z-m.z);
const X0=-S-24,X1=WW+S+24,Y0=-26,Y1=WH+26,nu=movil?26:56,nv=movil?46:32,nz=movil?22:30;sala=[];
const led=(x,y,z,u,v,m)=>{const e=es(z);sala.push([CX+(x-CX)*e,CY+(y-CY)*e,vel(z),e,u,v,m])};
for(let j=0;j<nv;j++){const y=Y0+(j+.5)/nv*(Y1-Y0);for(let i=0;i<nu;i++)led(X0+(i+.5)/nu*(X1-X0),y,990,i,j,0);for(let k=0;k<nz;k++){const z=(k+.5)/nz*990;led(X0,y,z,k-nz,j,1);led(X1,y,z,nu+nz-k,j,1)}}
for(let k=0;k<nz;k++){const z=(k+.5)/nz*990;for(let i=0;i<nu;i++){const x=X0+(i+.5)/nu*(X1-X0);led(x,Y0,z,i,k-nz,2);led(x,Y1,z,i,nv+nz-k,2)}}
RED=[];const lr=(...p)=>RED.push(p);for(let i=0;i<=8;i++){const x=X0+i/8*(X1-X0);lr(x,Y0,0,x,Y0,990);lr(x,Y1,0,x,Y1,990);lr(x,Y0,990,x,Y1,990)}for(let j=0;j<=6;j++){const y=Y0+j/6*(Y1-Y0);lr(X0,y,0,X0,y,990);lr(X1,y,0,X1,y,990);lr(X0,y,990,X1,y,990)}for(const z of[110,250,430,680]){lr(X0,Y0,z,X1,Y0,z);lr(X0,Y1,z,X1,Y1,z);lr(X0,Y0,z,X0,Y1,z);lr(X1,Y0,z,X1,Y1,z)}
// flotantes: polvo fino al fondo, píxeles en medio y cubos pequeños cerca
const mk=(n,v0,v1,s0,s1,tipo)=>Array.from({length:n},()=>({x:(Math.random()*2-1)*(WW*.5+S*.8),y:(Math.random()*2-1)*WH*.49,z:-320+Math.random()*1290,vz:v0+Math.random()*(v1-v0),tipo,s:s0+Math.random()*(s1-s0),f:Math.random()*6.28,q:.6+Math.random()*1.8,c:Math.random()*5|0}));
aire=[...mk(movil?90:190,70,190,3,5.5,0),...mk(movil?36:80,130,300,4,7.5,1),...mk(movil?12:26,110,230,9,16,2)];
est=Array.from({length:movil?240:520},()=>({v:0}));dib(T)}
function puntos(a,x0,y0,z,col,t,huye,bd){let en=false;o.fillStyle=col;const[bx,by,e]=pr(x0,y0,z);for(const[x,y,q,f,al]of a){if(bd){const k=y>=bd[0]&&y<bd[1];if(k!=en){en=k;o.fillStyle=k?bd[2]:col}}let u=bx+x*e,v=by+y*e;if(huye){const i=u-X,j=v-Y,m=i*i+j*j;if(m<8100){const l=Math.sqrt(m)||1,k=(1-l/90)*44;u+=i/l*k+Math.cos(f+t*5)*k*.45;v+=j/l*k+Math.sin(f+t*5)*k*.45}}o.fillRect(u,v,q*e,(al||q)*e)}}
const poli=(a,f,l)=>{o.beginPath();a.forEach((p,i)=>i?o.lineTo(p[0],p[1]):o.moveTo(p[0],p[1]));o.closePath();o.fillStyle=f;o.fill();if(l){o.strokeStyle=l;o.lineWidth=2;o.lineJoin='round';o.stroke()}};
const bots=N.map((n,i)=>{const lk=PAG[i],b=$('b').children[i];const m=a=>{hov=a;gl=T+.16;if(rm)dib(0)};b.onpointerenter=()=>m(i);b.onpointerleave=()=>m(-1);b.onclick=()=>{if(lk)return;sel=i;gl=T+.24;if(rm)dib(0);avisa('La página de '+n.join(' ')+' todavía no está hecha.')};return b});
function caja(p,t){const act=p.i==(hov>=0?hov:sel),az=azul(p.i),q=[[p.x,p.y],[p.x+PW,p.y],[p.x+PW,p.y+PH],[p.x,p.y+PH]],f=q.map(v=>pr(...v,p.z)),b=q.map(v=>pr(...v,p.z+GR)),l=act?W:az?'#8fa0ff':g;
const tono=act?['#2bbd00','#1f8f00','#146000','#1f8f00']:az?['#2a2acc','#0000a0','#00005c','#0000a0']:['#134355','#0a2f3d','#041d27','#0a2f3d'];
// caras visibles según hacia dónde se deslizó la caja
const ve=[b[0][1]<f[0][1],b[1][0]>f[1][0],b[2][1]>f[2][1],b[0][0]<f[0][0]];poli(b,tono[2]);
for(let k=0;k<4;k++)if(ve[k]){const m=(k+1)%4;poli([f[k],f[m],b[m],b[k]],tono[k],l);o.strokeStyle=l;o.globalAlpha=.35;o.lineWidth=1.5;for(let r=1;r<4;r++){const u=r/4;o.beginPath();o.moveTo(f[k][0]+(b[k][0]-f[k][0])*u,f[k][1]+(b[k][1]-f[k][1])*u);o.lineTo(f[m][0]+(b[m][0]-f[m][0])*u,f[m][1]+(b[m][1]-f[m][1])*u);o.stroke()}o.globalAlpha=1}
poli(f,act?G:az?A:'#03202b',l);const[x,y,e]=f[0];o.fillStyle=act?K:l;o.fillRect(x,y,PW*e,18*e);[0,1,2].forEach(k=>{o.fillStyle=act?G:K;o.fillRect(x+(9+k*15)*e,y+5*e,8*e,8*e)});
const hj=(m,x,y,z)=>{const[u,v,e]=pr(x,y,z);o.drawImage(m.q,u,v,m.a*e,m.b*e)};hj(act?p.im2.sa:p.im2.s,p.x+11,p.y+p.iy+2,p.z);hj(act?p.im2.k:p.im2.g,p.x+11,p.y+p.iy,p.z-13);hj(act?p.im2.wk:p.im2.w,p.x+p.tx,p.y+p.ty,p.z-6);
if(movil&&!rm&&!act){const m=p.im2.wv,[u,v,e]=pr(p.x+p.tx,p.y+p.ty,p.z-6),a=m.b*.15,y=(t/2.4%1)*(m.b+a*2)-a,y0=Math.max(0,y),y1=Math.min(m.b,y+a),k=m.q.height/m.b;if(y1>y0)o.drawImage(m.q,0,y0*k,m.q.width,(y1-y0)*k,u,v+y0*e,m.a*e,(y1-y0)*e)}

const B=bots[p.i].style;B.width=PW*e*E+'px';B.height=PH*e*E+'px';B.transform=`translate(${x*E}px,${y*E}px)`;B.zIndex=1000-p.z}
// si el equipo va lento, baja sola la nitidez de las paredes
let nitido=1.5,cal=1,mt=0,mn=0;const talla=()=>{lc.width=Math.max(2,w*nitido*cal);lc.height=Math.max(2,h*nitido*cal)};
const lc=$('led'),gl3=lc.getContext('webgl2',{antialias:false,alpha:false});let U=null;
if(gl3)try{const V0='#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',F0=`#version 300 es
precision highp float;uniform vec2 R,C;uniform vec4 B;uniform float E,S,pan,ver,t,cel,H,gg;out vec4 col;
float res(float s,float w,float d){float e=s/w;for(int i=0;i<5;i++){float a=max(e,.02);e-=(w*a-d*pow(a,2.2)-s)/(w-2.2*d*pow(a,1.2));}return e;}
float az(float n){return fract(sin(n*91.7)*4375.3);}
void main(){vec2 s=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/E-C;vec2 d=vec2(pan*S,ver*22.);
float eb=820./1810.;float e=eb;int m=0;
float a=res(s.x,B.x-C.x,d.x),b=res(s.x,B.z-C.x,d.x),c=res(s.y,B.y-C.y,d.y),f=res(s.y,B.w-C.y,d.y);
if(a>e&&a<3.){e=a;m=1;}if(b>e&&b<3.){e=b;m=2;}if(c>e&&c<3.){e=c;m=3;}if(f>e&&f<3.){e=f;m=4;}
float z=820./e-820.;vec2 w=(s+d*pow(e,2.2))/e+C-B.xy;vec2 g,u;float an=B.z-B.x,al=B.w-B.y;
if(m==0){g=w;u=w;}else if(m==1){g=vec2(z,w.y);u=vec2(z-990.,w.y);}else if(m==2){g=vec2(z,w.y);u=vec2(an+990.-z,w.y);}else if(m==3){g=vec2(w.x,z);u=vec2(w.x,z-990.);}else{g=vec2(w.x,z);u=vec2(w.x,al+990.-z);}
vec2 q=floor(g/cel),l=fract(g/cel)-.5;vec2 U=(floor(u/cel)+.5)*cel/27.;
float n=floor(t/2.3),k=floor(t*12.),on=gg<0.?0.:max(step(mod(t,2.3),.32),gg),y0=az(n)*al/27.*.85,al2=2.5+az(n+3.)*4.;int G=0;
if(on>.5){if(U.y>y0&&U.y<y0+al2){U.x+=(az(k)-.5)*18.*(mod(q.y,4.)<2.?1.:-1.);G=1;}else{vec2 r=vec2(az(n+7.)*an/27.,az(n+9.)*al/27.*.8);if(U.x>r.x&&U.x<r.x+11.&&U.y>r.y&&U.y<r.y+5.)G=2;}}
float v=sin(U.x*.17-t*1.25)+sin(U.y*.3+t*.7)+sin((U.x+U.y)*.085+t*.5);
v+=.35*sin(U.x*1.1+t*2.)*sin(U.y*1.3-t);
if(mod(U.y-t*8.,44.)<1.2)v+=1.2;
vec3 c0=vec3(.016,.085,.115),x=c0;x=mix(x,vec3(0.,.06,.36),smoothstep(-.4,.1,v));x=mix(x,vec3(0.,.07,.68),smoothstep(.6,1.,v));x=mix(x,vec3(.05,.22,.95),smoothstep(1.4,1.9,v));
if(G==1&&v>-.3)x=az(q.x*3.1+q.y*7.7+k)<.22?vec3(.62,.72,.75):vec3(.11,.62,0.);
if(G==2)x=az(q.x+q.y*5.3+k)<.4?vec3(.11,.62,0.):vec3(.05,.22,.95);
vec2 fw=max(fwidth(g)/cel,vec2(.001));fw=min(fw,vec2(1.));vec2 h=abs(l);vec2 mk=1.-smoothstep(vec2(.36)-fw*.5,vec2(.36)+fw*.5,h);float M=mix(mk.x*mk.y,.5,smoothstep(.45,.9,max(fw.x,fw.y)));
vec3 o=mix(vec3(.008,.045,.06),x,M);
vec2 mo=vec2(cel*16.),li=abs(fract(g/mo+.5)-.5)*mo/max(fwidth(g),vec2(.01));o=mix(o,vec3(.05,.24,.32),.65*(1.-smoothstep(.4,1.4,min(li.x,li.y))));
o*=mix(.72,1.,smoothstep(0.,700.,z));col=vec4(o,1.);}`;
const sh=(a,b)=>{const x=gl3.createShader(a);gl3.shaderSource(x,b);gl3.compileShader(x);if(!gl3.getShaderParameter(x,gl3.COMPILE_STATUS))throw Error(gl3.getShaderInfoLog(x));return x},P0=gl3.createProgram();gl3.attachShader(P0,sh(gl3.VERTEX_SHADER,V0));gl3.attachShader(P0,sh(gl3.FRAGMENT_SHADER,F0));gl3.bindAttribLocation(P0,0,'p');gl3.linkProgram(P0);if(!gl3.getProgramParameter(P0,gl3.LINK_STATUS))throw Error('enlace');gl3.useProgram(P0);
gl3.bindBuffer(gl3.ARRAY_BUFFER,gl3.createBuffer());gl3.bufferData(gl3.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl3.STATIC_DRAW);gl3.enableVertexAttribArray(0);gl3.vertexAttribPointer(0,2,gl3.FLOAT,false,0,0);
U=n=>gl3.getUniformLocation(P0,n);const M={};for(const n of['R','C','B','E','S','pan','ver','t','cel','H','gg'])M[n]=U(n);U=M}catch(e){U=null;console.warn(e)}
lc.addEventListener('webglcontextlost',()=>{U=null;lc.style.display='none'});
function muro(t,gt){const d=lc.width/w;gl3.viewport(0,0,lc.width,lc.height);gl3.uniform2f(U.R,lc.width,lc.height);gl3.uniform2f(U.C,CX,CY);gl3.uniform4f(U.B,-S-24,-26,WW+S+24,WH+26);gl3.uniform1f(U.E,d*E);gl3.uniform1f(U.S,S);gl3.uniform1f(U.pan,pan);gl3.uniform1f(U.ver,ver);gl3.uniform1f(U.t,rm?.9:t%2300);gl3.uniform1f(U.cel,movil?13:9);gl3.uniform1f(U.gg,suave?-1:gt?1:0);gl3.drawArrays(gl3.TRIANGLES,0,3)}
// estela: brotan por donde pasas, giran como un fluido y se apagan de blanco a verde y a azul
const nace=(x,y,vx,vy,vida,m)=>{const p=est[ie=(ie+1)%est.length];p.x=x;p.y=y;p.vx=vx;p.vy=vy;p.v=p.V=vida;p.m=m;p.f=Math.random()*6.28};
function estela(t){if(!est.length)return;if(aX==null){aX=X;aY=Y}const mx=X-aX,my=Y-aY,d=Math.hypot(mx,my);
if(DT){vX+=(mx/DT-vX)*.3;vY+=(my/DT-vY)*.3;const n=Math.min(movil?22:46,d*.4+DT*26+Math.random())|0;for(let i=0;i<n;i++){const k=Math.random(),a=Math.random()*6.28,f=12+Math.random()*46;nace(aX+mx*k+Math.cos(a)*5,aY+my*k+Math.sin(a)*5,vX*.16+Math.cos(a)*f,vY*.16+Math.sin(a)*f,.6+Math.random()*1.1,3.5+Math.random()*5)}
vi+=(Math.max(-900,Math.min(900,vX))*-.16-vi)*.06}aX=X;aY=Y;
const G0=3,co=[[],[],[],[]];for(const p of est){if(p.v<=0)continue;p.v-=DT;if(p.v<=0)continue;const a=(Math.sin(p.x*.011+t*.9)+Math.cos(p.y*.013-t*.7))*3.1+p.f*.12;p.vx+=(Math.cos(a)*150-p.vx*1.7)*DT;p.vy+=(Math.sin(a)*150-p.vy*1.7)*DT;p.x+=p.vx*DT;p.y+=p.vy*DT;const l=p.v/p.V;co[l>.78?0:l>.42?1:l>.2?2:3].push(Math.round(p.x/G0)*G0,Math.round(p.y/G0)*G0,Math.max(1.5,p.m*Math.min(1,l*1.5)))}
co.forEach((a,k)=>{o.fillStyle=[W,G,'#2f6bff','#0000c8'][k];for(let i=0;i<a.length;i+=3)o.fillRect(a[i]-a[i+2]/2,a[i+1]-a[i+2]/2,a[i+2],a[i+2])});
// anillo de píxeles alrededor de la mira
const n=movil?14:22,R0=30+Math.min(26,Math.hypot(vX,vY)*.02);for(let i=0;i<n;i++){const a=i/n*6.283+t*1.1,k=R0+Math.sin(t*3+i*1.7)*4,z=i%3?2.5:4;o.fillStyle=i%3?(i%3==1?G:'#2f6bff'):W;o.fillRect(Math.round((X+Math.cos(a)*k)/2)*2-z/2,Math.round((Y+Math.sin(a)*k)/2)*2-z/2,z,z)}}
// destello: un reflejo que responde al movimiento y una franja de luz que cruza el logo cada 4 s
function brillo(im,t,lam){const z=LU.g.getContext('2d');z.globalCompositeOperation='source-over';z.clearRect(0,0,918,660);z.drawImage(im,0,0,918,660);z.globalCompositeOperation='source-atop';
const fr=(c,an,f,col)=>{const x=c*1500-290,d=z.createLinearGradient(x-an,0,x+an,an*.9);d.addColorStop(0,`rgba(${col},0)`);d.addColorStop(.5,`rgba(${col},${f})`);d.addColorStop(1,`rgba(${col},0)`);z.fillStyle=d;z.fillRect(0,0,918,660)};
fr(.45-pan*.34,210,.42,'170,228,255');const c=rm?.55:(t%4)/1.15;if(c<1.25){fr(c,95,.95,'255,255,255');fr(c-.13,26,.8,'255,255,255')}
const k=LU.w/459,pu=rm?.5:.42+.2*Math.sin(t*1.6)+(c<1.25?.25*Math.sin(Math.min(1,c)*3.14):0);o.save();o.globalCompositeOperation='lighter';o.globalAlpha=Math.min(1,pu);lam(LU.ha,LU.x-120*k,LU.y-120*k,699*k,570*k,ZN+30);o.restore();
lam(LU.g,LU.x,LU.y,LU.w,LU.h,ZN);
for(const[fx,fy,m,cc]of[[.69,.035,30,.62],[.05,.05,20,.12],[.93,.8,22,.98]]){const l=Math.max(0,1-Math.abs(c-cc)/.2);if(l<=0)continue;const[u,v,e]=pr(LU.x+LU.w*fx,LU.y+LU.h*fy,ZN-8),g=m*l*(movil?.8:1);o.fillStyle=W;for(const[a,b]of[[g,2.2],[g*.5,5]]){o.fillRect(u-a,v-b/2,a*2,b);o.fillRect(u-b/2,v-a,b,a*2)}o.fillRect(u-4,v-4,8,8)}}
function dib(t){T=t;if(!pn.length||!c.width||!c.height)return;const gt=!suave&&(t<gl||t%3.6<.2);if(U){o.clearRect(0,0,WW,WH);muro(t,gt)}else{o.fillStyle=K;o.fillRect(0,0,WW,WH);
const tt=rm?0:t,cu=[[],[],[],[],[],[]],gc=!suave&&t%2.3<.32||gt,gn=Math.floor(t/2.3),gf=Math.floor(t*12),g0=(gn*17+5)%(movil?46:30),g1=g0+4+gn%5,gx=((gf*7)%19)-9,bu=(gn*29)%(movil?22:52),bv=(gn*11)%(movil?40:26);
for(const q of sala){let u=q[4],v=q[5],gl2=0;if(gc){if(v>=g0&&v<g1){u+=gx*(v%2?1:-1);gl2=1}else if(u>=bu&&u<bu+12&&v>=bv&&v<bv+6)gl2=2}
const f=Math.sin(u*.17-tt*1.25)+Math.sin(v*.3+tt*.7)+Math.sin((u+v)*.085+tt*.5),b=((v*1-tt*8)%44+44)%44<2;let k=f>1.55?3:f>.75?2:f>-.25?1:0;if(b&&k<3)k++;if(gl2==1&&k)k=(u*3+v)%4<1?5:4;if(gl2==2)k=(u*5+v*3+gf)%3<1?4:3;cu[k].push(q)}
cu.forEach((a,k)=>{o.fillStyle=['#06202b','#000f52','#00109a','#0a32e6','#1c9c00','#9fb4bf'][k];const am=pan*S,bm=ver*22;for(const q of a){const h=(k?9.5:7)*q[3],l=q[6]==1?h*.62:h,n=q[6]==2?h*.5:h;o.fillRect(q[0]-am*q[2]-l/2,q[1]-bm*q[2]-n/2,l,n)}});
o.strokeStyle='#0b3a4c';o.lineWidth=1.5;o.beginPath();for(const q of RED){const m=pr(q[0],q[1],q[2]),n=pr(q[3],q[4],q[5]);o.moveTo(m[0],m[1]);o.lineTo(n[0],n[1])}o.stroke()}
let q=0;const VC=['#3bff00','#2f6bff','#ffffff','#a9b7be','#0000ff'],VA=['#0f5a00','#0a1f7a','#5c6a71','#38464d','#00004a'],TL=['#1a8a00','#0000a8','#5c6a71','#38464d','#000070'],TR=['#167000','#00008a','#4a565c','#2c383e','#00005a'];
// historial para la estela: cada tramo usa la posición de hace un instante
if(DT){his.unshift([t,pan,ver]);while(his.length>60)his.pop()}
const atras=d=>{for(const v of his)if(t-v[0]>=d)return v;return his[his.length-1]||[t,pan,ver]},NT=8,HT=Array.from({length:NT},(_,k)=>atras((k+1)*.06));
if(DT){for(const p of aire){p.z-=p.vz*DT;p.x+=(Math.sin(t*.5+p.f)*7+vi*es(p.z)*.8)*DT;p.y+=Math.cos(t*.4+p.f)*5*DT;const lx=WW*.5+S*.8;if(p.x>lx)p.x-=2*lx;if(p.x<-lx)p.x+=2*lx;if(p.z<-330){p.z=970;p.x=(Math.random()*2-1)*lx;p.y=(Math.random()*2-1)*WH*.49;p.n=t}}aire.sort((m,n)=>n.z-m.z)}
const VM=['#1e9400','#1b3f9e','#9aa7ae','#5f6e75','#0000a0'];
const polvo=z=>{for(;q<aire.length&&aire[q].z>=z;q++){const p=aire[q],[u,v,e]=pr(CX+p.x,CY+p.y,p.z),m=p.s*e*Math.min(1,(985-p.z)/160);
if(!rm)for(let k=(p.tipo?NT:5)-1;k>=0;k--){const H=HT[k],zz=p.z+p.vz*(k+1)*.06*(p.tipo?1.6:1.9);if(zz>980)continue;const ee=es(zz),vv=vel(zz),l=m*(.8-k*.085)*(p.tipo==2?.75:1);if(l<.6)continue;o.fillStyle=(k<3?VM:VA)[p.c];o.fillRect(CX+p.x*ee-H[1]*S*vv-l/2,CY+p.y*ee-H[2]*22*vv-l/2,l,l)}
if(p.tipo<2){const l=Math.sin(t*p.q+p.f);o.fillStyle=VC[p.c];o.fillRect(u-m/2,v-m/2,m,m);if(p.tipo&&l>.75){o.fillRect(u-m*1.3,v-m*.15,m*2.6,m*.3);o.fillRect(u-m*.15,v-m*1.3,m*.3,m*2.6)}}
else{const[g1,g2]=pr(CX+p.x,CY+p.y,p.z+p.s*2.2),ax=g1-u,ay=g2-v,h=m/2,sx=ax>0?1:-1,sy=ay>0?1:-1;o.fillStyle=TR[p.c];o.beginPath();o.moveTo(u+h*sx,v-h);o.lineTo(u+h*sx+ax,v-h*.8+ay);o.lineTo(u+h*sx+ax,v+h*.8+ay);o.lineTo(u+h*sx,v+h);o.fill();o.fillStyle=TL[p.c];o.beginPath();o.moveTo(u-h,v+h*sy);o.lineTo(u-h*.8+ax,v+h*sy+ay);o.lineTo(u+h*.8+ax,v+h*sy+ay);o.lineTo(u+h,v+h*sy);o.fill();o.fillStyle=VC[p.c];o.fillRect(u-h,v-h,m,m)}}};
polvo(620);if(O.L==3)puntos(cont,0,0,620,LG,t,false);polvo(ZN);
const im=$('lg'),lam=(q,x,y,a,b,z)=>{const[u,v,e]=pr(x,y,z);o.drawImage(q,u,v,a*e,b*e)};
if(O.L<3&&LU.t){if(O.L==2)for(let i=12;i>0;i--)lam(LU.t,LU.x,LU.y,LU.w,LU.h,ZN+i*9);brillo(im,t,lam)}
if(O.N==2)for(let i=5;i>0;i--)tn.forEach(n=>lam(n.q,n.x,n.y,n.q.width,n.q.height,ZN+i*9));
if(O.N==3)tn.forEach(n=>{const x=n.x-n.p*4,y=n.y+n.f*.02,a=n.a+n.p*8,b=n.f*1.3,C=[[x,y],[x+a,y],[x+a,y+b],[x,y+b]],F1=C.map(v=>pr(...v,ZN+4)),B1=C.map(v=>pr(...v,ZN+70));for(const k of[0,1,2,3]){const m=(k+1)%4;poli([F1[k],F1[m],B1[m],B1[k]],'#0a2f3d',g)}poli(F1,'#000608',g);o.fillStyle='#0b2a36';const[bx,by,e]=pr(n.x,n.y,ZN),q=n.p*.6*e;for(let i=-3;i<n.a/n.p+3;i++)for(let j=1;j<b/n.p-1;j++)o.fillRect(bx+i*n.p*e,by+j*n.p*e,q,q)});
if(gt){nom.forEach((r,i)=>{puntos(r,-13,4,ZN,A,t,true);puntos(r,13,-4,ZN,i?W:G,t,true)})}{let y=0,a=0;if(movil&&!rm&&nom[0].length){const y1=nom[0][0][1],h=nom[1][nom[1].length-1][1]-y1;a=h*.13;y=y1-a+(t/2.4%1)*(h+a*3)}nom.forEach((r,i)=>puntos(r,0,0,ZN,i?G:W,t,true,a?[y,y+a,i?W:G]:0))}
for(const p of[...pn].sort((a,b)=>b.z-a.z)){polvo(p.z);caja(p,t)}polvo(-999);
if(!rm)estela(t);
o.strokeStyle=g;o.lineWidth=3;o.strokeRect(10,10,WW-20,WH-20);o.strokeStyle=G;o.lineWidth=6;o.beginPath();for(const[a,b,i,j]of[[10,10,1,1],[WW-10,10,-1,1],[WW-10,WH-10,-1,-1],[10,WH-10,1,-1]]){o.moveTo(a+i*44,b);o.lineTo(a,b);o.lineTo(a,b+j*44)}o.stroke();
if(on){o.strokeStyle=W;o.lineWidth=2.5;o.beginPath();for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){o.moveTo(X+a*20,Y+b*10);o.lineTo(X+a*20,Y+b*20);o.lineTo(X+a*10,Y+b*20)}o.moveTo(X-4,Y);o.lineTo(X+4,Y);o.moveTo(X,Y-4);o.lineTo(X,Y+4);o.stroke()}
if(gt){o.save();o.setTransform(1,0,0,1,0,0);const n=Math.floor(t*14),H=c.height;for(let i=0;i<6;i++){const y=(n*173+i*197)*H/900%(H*.92)|0,al=(12+(n*31+i*47)%44)*H/800|0,d=(((n*67+i*89)%80)-40)*c.width/1300|0;o.drawImage(c,0,y,c.width,al,d,y,c.width,al)}o.restore()}}
const lim=v=>Math.max(-1,Math.min(1,v));
// sigue el mouse y el dedo; si el equipo pide menos movimiento, igual responde a la mano
const mv=e=>{if(!w||s.hidden)return;const r=s.getBoundingClientRect();X=(e.clientX-r.left)/E;Y=(e.clientY-r.top)/E;on=true;if(rm){pan=lim((X/WW-.5)*2);ver=lim((Y/WH-.5)*2);dib(0)}};
for(const n of['pointermove','pointerdown','mousemove'])addEventListener(n,mv,{passive:true});for(const n of['touchstart','touchmove'])addEventListener(n,e=>mv(e.touches[0]),{passive:true});
document.documentElement.addEventListener('mouseleave',()=>on=false);for(const n of['touchend','touchcancel'])addEventListener(n,()=>on=false,{passive:true});
// giroscopio: inclinar el celular mueve el parallax; la posición inicial es el centro
let giro=false,b0=null,l0=0,gX=0,gY=0;
const inc=e=>{if(e.gamma==null||e.beta==null)return;const a=(screen.orientation&&screen.orientation.angle)||0,la=a==90?e.beta:a==270?-e.beta:e.gamma,ve=a==90?-e.gamma:a==270?e.gamma:e.beta;if(b0==null||Math.abs(la-l0)>70){l0=la;b0=ve}l0+=(la-l0)*.004;b0+=(ve-b0)*.004;gX=lim((la-l0)/20);gY=lim((ve-b0)/20);giro=true};
if(!rm&&'DeviceOrientationEvent'in window){addEventListener('deviceorientation',inc);const pide=DeviceOrientationEvent.requestPermission;if(typeof pide=='function')addEventListener('click',()=>{try{pide.call(DeviceOrientationEvent).catch(()=>{})}catch(e){}},{once:true})}
let ua=0;function cua(m){requestAnimationFrame(cua);if(!visto||!w||!pn.length){ua=m;return}if(!isFinite(pan+ver+X+Y+vi+vX+vY)){pan=ver=vi=vX=vY=0;aX=null;on=false;X=CX;Y=CY}const t=m/1e3,dt=m-ua;ua=m;DT=Math.min(.05,dt/1e3);if(U&&w&&dt<400){mt+=dt;if(++mn==30){if(t>2.5&&mt/30>30&&cal>.6){cal*=.8;talla()}mt=mn=0}}if(!on){X=giro?CX+gX*WW*.42:CX+Math.sin(t*.8)*WW*.46;Y=giro?CY+gY*WH*.3:CY+Math.sin(t*.55)*WH*.1}pan+=((giro?gX:lim((X/WW-.5)*2))-pan)*.16;ver+=((giro?gY:lim((Y/WH-.5)*2))-ver)*.16;dib(t)}
// ---------- páginas y transición de glitch ----------
const iconos=d=>d.querySelectorAll('[data-ic]').forEach(k=>{const z=k.getContext('2d'),e=k.width/320,m0=movil;movil=false;for(const v of icono(+k.dataset.ic,320,2.6)){z.fillStyle=v[3];z.fillRect(v[0]*e,v[1]*e,v[2]*e,v[2]*e)}movil=m0});
const gc=$('gl'),ruta=h=>h.replace(/^\/+|\/+$/g,'').replace(/\/?index\.html$/,''),pagina=h=>Object.values(PAG).find(p=>p[0]==ruta(h));
let vista=(pagina(location.pathname)||[''])[0],cambia=false;iconos(document);
// cada página es un archivo propio; aquí solo se trae su contenido para conservar la transición
const HT={},trae=p=>HT[p[0]]||(HT[p[0]]=fetch('/'+p[0]+'/').then(r=>{if(!r.ok)throw 0;return r.text()}).catch(e=>{delete HT[p[0]];throw e}));
const nueva=t=>document.adoptNode(new DOMParser().parseFromString(t,'text/html').querySelector('main.pg'));
function muestra(p,t){vista=p?p[0]:'';document.querySelectorAll('main.pg').forEach(q=>q.remove());s.hidden=!!p;if(p){const q=nueva(t);gc.before(q);iconos(q);dispatchEvent(new Event('pagina'))}document.title=p?p[2]:T0;hov=sel=-1;scrollTo(0,0);if(p)$(p[1]).querySelector('h1').focus({preventScroll:true})}
function abre(h,hist){const p=pagina(h);if((p?p[0]:'')===vista){if(!p)scrollTo(0,0);return}if(cambia)return;cambia=true;(p?trae(p):Promise.resolve('')).then(t=>pasa(p,h,hist,t),()=>{location.href=h})}
function pasa(p,h,hist,t){if(hist)history.pushState(null,'',p?'/'+p[0]+'/':'/');
if(suave){muestra(p,t);cambia=false;return}const W0=gc.width=innerWidth,H0=gc.height=innerHeight,z=gc.getContext('2d');let foto=null;
if(!s.hidden&&w){dib(T);foto=document.createElement('canvas');foto.width=c.width;foto.height=c.height;const f=foto.getContext('2d');f.drawImage(lc,0,0,c.width,c.height);f.drawImage(c,0,0)}
const r0=s.getBoundingClientRect(),cu=[.12,.34,.68,1,.72,.4,.16],q=Math.max(16,Math.round(W0/46));gc.style.display='block';let k=0,t0=performance.now()-70;
const paso=m=>{if(m-t0>=62){t0=m;if(k==3)muestra(p,t);if(k>=cu.length){gc.style.display='none';cambia=false;if(ruta(location.pathname)!==vista)abre(location.pathname,false);return}z.clearRect(0,0,W0,H0);
if(k<3&&foto){const n=9+k*5,x=foto.width/r0.width;for(let i=0;i<n;i++){const y=Math.random()*r0.height,a=10+Math.random()*50*(k+1),d=(Math.random()-.5)*(90+k*170);z.drawImage(foto,0,y*x,foto.width,a*x,d+r0.left,r0.top+y,r0.width,a)}}
const co=['#020f15','#00187a','#0000ff','#03202b','#00187a','#020f15','#3bff00'];
if(k==3){z.fillStyle='#00187a';z.fillRect(0,0,W0,H0)}
for(let y=0;y<H0;y+=q){const fila=Math.random()<cu[k];let x=-Math.random()*q*4|0;while(x<W0){const l=q*(1+(Math.random()*9|0));if(fila&&Math.random()<cu[k]*.85+.1){z.fillStyle=co[Math.random()*(k==3?6:7)|0];z.fillRect(x,y,l,Math.random()<.3?q/3:q)}x+=l}}k++}requestAnimationFrame(paso)};requestAnimationFrame(paso)}
document.addEventListener('click',e=>{const l=e.target.closest('a.ir');if(!l||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();abre(l.getAttribute('href'),true)});
addEventListener('popstate',()=>abre(location.pathname,false));
// adelanta la página que se va a tocar, para que el cambio sea inmediato
for(const n of['pointerover','touchstart','focusin'])document.addEventListener(n,e=>{const l=e.target.closest&&e.target.closest('a.ir'),p=l&&pagina(l.getAttribute('href'));if(p)trae(p).catch(()=>{})},{passive:true});
// correo: abre la app de correo y, por si está bloqueada, copia y muestra la dirección
document.querySelectorAll('a[href^="mailto:"]').forEach(a=>a.addEventListener('click',()=>{const c=a.getAttribute('href').slice(7),viejo=()=>{const t=document.createElement('textarea');t.value=c;t.style.cssText='position:fixed;opacity:0';document.body.append(t);t.select();let k=false;try{k=document.execCommand('copy')}catch(e){}t.remove();return k},di=k=>avisa(k?'Correo copiado: '+c:'Escríbeme a '+c);if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(c).then(()=>di(true),()=>di(viejo()));else di(viejo())}));
const hora=()=>{const d=new Date;$('rel').textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};hora();setInterval(hora,5000);
const ro=new ResizeObserver(arma);arma();ro.observe(s);Promise.all(['WbF'].map(x=>document.fonts.load('40px '+x,'aéó'))).then(arma);$('lg').decode().then(arma,()=>{});if(!rm)requestAnimationFrame(cua);
}
(()=>{
// nivel 1: habilidades · nivel 2: tecnologías · nivel 3: servicios
const SV={av:[['Producción','audiovisual','y multimedia'],'Crea las imágenes que alimentan a todos los demás: escenarios, proyecciones, visuales y mundos virtuales.','Audiovisual y multimedia'],
vi:[['Producción','virtual','y streaming'],'Une cámara y mundos 3D en vivo con Unreal Engine, y transmite el resultado a cualquier lugar.','Producción virtual y streaming'],
st:[['Producción','técnica, VJ','y escenografía'],'Reúne imagen, sonido y luz sobre el escenario, y los opera al ritmo del show.','Producción técnica, VJ y escenografía'],
ma:[['Video','mapping'],'Saca el contenido de la pantalla y lo pone sobre el espacio. Con sensores, también responde al público.','Video mapping'],
en:[['Experiencias e','instalaciones','interactivas'],'Convierte la presencia de las personas en parte del contenido.','Instalaciones interactivas'],
xr:[['Realidad virtual','/ aumentada','/ extendida'],'Abre los mundos 3D para que el público entre, los recorra y los transforme.','Realidad virtual / aumentada / extendida']},
TE={ca:[['Cámaras'],'av vi st','pd'],cr:[['Croma'],'av vi st','d3 pd'],il:[['Iluminación'],'av vi st en ma','di pd'],mo:[['Captura de','movimiento'],'av xr en vi','d3 id'],tr:[['Tracking'],'vi xr en ma','pr id'],vr:[['Visores','y móviles'],'xr en','d3 pr id'],se:[['Sensores'],'en xr ma st','pr id'],so:[['Sonido'],'av st en xr ma','di pd'],py:[['Proyección'],'ma en st xr','di d3 pd'],sv:[['Servidores','de video'],'ma st en vi','pd pr'],le:[['Pantallas LED'],'vi st ma en','di d3 pd'],si:[['Transmisión'],'st vi av','pd']},
BA={di:[['Diseño'],'av vi st ma en xr','Le da forma, intención y estilo a cada experiencia.'],d3:[['3D y animación'],'av vi st ma en xr','Construye los objetos, espacios y personajes que después viven en cualquier formato.'],pd:[['Producción'],'av vi st ma en xr','Convierte la idea en un plan y lo lleva hasta el día del estreno.'],id:[['Investigación','y desarrollo'],'xr en vi ma st av','Prueba tecnologías nuevas y les encuentra un uso antes de que se vuelvan comunes.'],pr:[['Programación'],'xr en vi ma st','Hace que los sistemas se entiendan entre sí y respondan al público.']},
SS=['av vi','vi st','st ma','ma en','en xr','xr av','av ma','av en','av st','vi xr','vi ma','vi en','ma xr','en st'],
PC={W:1184,H:850,sw:214,sh:112,sf:25,th:40,tf:17,c:10,p:30,bh:42,bf:17,bc:9.8,bp:34,av:[592,58],vi:[1070,200],st:[1070,640],ma:[592,790],en:[114,640],xr:[114,200],
il:[470,182],cr:[722,182],ca:[850,262],si:[905,362],le:[895,468],sv:[848,572],py:[705,655],so:[480,655],se:[336,572],vr:[289,468],tr:[279,362],mo:[334,258],di:[592,292],d3:[722,375],pd:[676,508],id:[492,515],pr:[462,378]},
MO={W:366,H:680,sw:116,sh:72,sf:13.5,th:28,tf:12,c:6.9,p:14,bh:28,bf:11.5,bc:6.5,bp:18,av:[183,38],vi:[306,122],st:[306,560],ma:[183,641],en:[60,560],xr:[60,122],
mo:[60,200],di:[183,196],cr:[306,204],tr:[60,256],il:[183,248],ca:[306,256],pr:[62,310],id:[183,310],d3:[304,310],vr:[60,366],py:[183,372],si:[306,364],se:[60,424],pd:[183,430],le:[306,418],so:[60,478],sv:[306,476]};
let A=null,L;const NS='http://www.w3.org/2000/svg',quieto=false,E=[],sp=t=>t.split(' ');
for(const k in BA){for(const v of sp(BA[k][1]))E.push([k,v,'bs']);for(const t in TE)if(sp(TE[t][2]).includes(k))E.push([k,t,'bt'])}
for(const t in TE)for(const k of sp(TE[t][1]))E.push([t,k,'ts']);
[['di','d3'],['d3','pd'],['pd','id'],['id','pr'],['pr','di'],['di','pd'],['di','id'],['d3','pr'],['d3','id'],['pd','pr']].forEach((a,i)=>E.push([...a,i<5?'hh':'hx']));SS.forEach((a,i)=>E.push([...sp(a),i<6?'ss':'sx']));
const REP={bs:0,bt:.3,hh:.9,hx:0,ts:.34,ss:.95,sx:0};
const el=(n,a,p,t)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(t)e.textContent=t;p.append(e);return e};
function pinta(){L=innerWidth<=700?MO:PC;const g=document.getElementById('gred');if(!g)return;g.textContent='';const s=el('svg',{viewBox:`0 0 ${L.W} ${L.H}`,role:'group','aria-label':'Red de servicios, tecnologías y base'},g),m=L==MO?.6:1;
for(const e of E){const[a,b,k]=e,[x1,y1]=L[a],[x2,y2]=L[b],z=k[0]=='s';e.n=el('line',{x1,y1,x2,y2,stroke:k!='ts'?'#3bff00':'#6f8cff','stroke-width':(z?4:2)*m,'stroke-dasharray':z?`${10*m} ${7*m}`:'none'},s)}
const pg=el('g',{},s);for(const e of E){const f=e[2][0]=='s';e.p=el('rect',{width:(f?9:6)*m,height:(f?9:6)*m,fill:f?'#fff':'#3bff00'},pg);e.f=Math.random()}
const nodo=(k,n)=>{const q=el('g',{tabindex:0,role:'button','aria-label':n},s);q.k=k;q.onclick=()=>elige(A==k&&!matchMedia('(hover:hover)').matches?null:k);q.onfocus=()=>{if(q.matches(':focus-visible'))elige(k)};q.onkeydown=v=>{if(v.key=='Enter'||v.key==' '){v.preventDefault();elige(k)}};q.onmouseenter=()=>{if(matchMedia('(hover:hover)').matches)elige(k)};return q};
const txt=(q,x,y,n,f,fam,c,lh)=>n.forEach((r,i)=>el('text',{x,y:y-(n.length-1)*lh/2+i*lh+f*.35,'text-anchor':'middle',fill:c,'font-size':f,'font-weight':fam=='Oxa'?600:400,'font-family':fam},q,r));
for(const t in TE){const[x,y]=L[t],n=TE[t][0],w=Math.max(...n.map(r=>r.length))*L.c+L.p,h=n.length>1?L.th*1.45:L.th,q=nodo(t,n.join(' '));el('rect',{x:x-w/2,y:y-h/2,width:w,height:h,fill:'#03202b',stroke:'#3bff00','stroke-width':2*m},q);txt(q,x,y,n,L.tf,'Oxa','#fff',L.tf*1.15)}
for(const k in BA){const[x,y]=L[k],n=BA[k][0],w=Math.max(...n.map(r=>r.length))*L.bc+L.bp,h=n.length>1?L.bh*1.4:L.bh,q=nodo(k,n.join(' '));el('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:L.bh/2,fill:'#3bff00'},q);txt(q,x,y,n,L.bf,'Oxa','#020f15',L.bf*1.12)}
for(const k in SV){const[x,y]=L[k],q=nodo(k,SV[k][0].join(' ')),X=x-L.sw/2,Y=y-L.sh/2,b=14*m;el('rect',{x:X,y:Y,width:L.sw,height:L.sh,fill:'#0000ff',stroke:'#8fa0ff','stroke-width':2.5*m},q);el('rect',{x:X,y:Y,width:L.sw,height:b,fill:'#8fa0ff'},q);for(let i=0;i<3;i++)el('rect',{x:X+(8+i*11)*m,y:Y+4*m,width:6*m,height:6*m,fill:'#020f15'},q);txt(q,x,y+b/2,SV[k][0],L.sf,'WbF','#fff',L.sf*1.1)}
s.onmouseleave=()=>elige(null);elige(A)}
const nom=k=>SV[k]?SV[k][2]:(TE[k]||BA[k])[0].join(' '),lista=a=>{a=a.map(nom);return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' y '+a.at(-1)};
function elige(k){A=k;const v=new Set(k?[k]:[]);for(const e of E){const on=k?(e[0]==k||e[1]==k):REP[e[2]]>0;if(k&&on){v.add(e[0]);v.add(e[1])}e.n.style.opacity=k?(on?1:0):REP[e[2]];e.p.style.opacity=on?1:0;e.on=on}
document.querySelectorAll('#gred g[tabindex]').forEach(q=>q.style.opacity=!k||v.has(q.k)?1:.2);
const o=[...v].filter(x=>x!=k),B=o.filter(x=>BA[x]),T=o.filter(x=>TE[x]),S=o.filter(x=>SV[x]),f=[];
document.querySelector('.red .d b').textContent=k?(SV[k]?SV[k][0].join(' '):nom(k)):'Una sola red';document.querySelector('.red .d p').textContent=!k?'Seis servicios, doce tecnologías y cinco habilidades que trabajan juntas en un mismo estudio.':SV[k]?SV[k][1]:TE[k]?'Una misma tecnología al servicio de '+S.length+' áreas del estudio.':BA[k][2];
if(B.length)f.push([BA[k]?'Trabaja junto a':'Habilidades',B]);if(T.length)f.push(['Tecnologías',T]);if(S.length)f.push([SV[k]?'Se complementa con':'Servicios',S]);
const d=document.querySelector('.red .d dl');d.textContent='';for(const[a,b]of f){const x=document.createElement('dt'),y=document.createElement('dd');x.textContent=a;y.textContent=lista(b);d.append(x,y)}}
function anda(t){if(!document.getElementById('gred')){if(!quieto)requestAnimationFrame(anda);return}for(const e of E){if(!e.on)continue;const u=(t/(e[2][0]=='s'?4200:5200)+e.f)%1,a=L[e[0]],b=L[e[1]],w=+e.p.getAttribute('width')/2;e.p.setAttribute('x',a[0]+(b[0]-a[0])*u-w);e.p.setAttribute('y',a[1]+(b[1]-a[1])*u-w)}if(!quieto)requestAnimationFrame(anda)}
pinta();addEventListener('pagina',()=>{A=null;pinta()});requestAnimationFrame(anda);let an=innerWidth;addEventListener('resize',()=>{if(innerWidth!=an){an=innerWidth;pinta()}});
})()
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-e]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();var n=a.querySelector('strong').textContent,d=document.createElement('figure'),q=document.createElement('section'),f=document.createElement('iframe'),p=document.createElement('p'),l=document.createElement('a');d.className='em';d.dataset.t=a.dataset.t;q.className='q';f.title=n;f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.src=a.dataset.e;l.href=a.href;l.target='_blank';l.rel='noopener';l.textContent='Abrir en '+a.dataset.d;p.append(l);q.append(f);if(a.classList.contains('fijo')){d.classList.add('fijo');d.append(f)}else d.append(q,p);d.volver=a;a.replaceWith(d);f.focus();d.scrollIntoView({block:'nearest'})});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a.vm');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();var d=document.createElement('section'),f=document.createElement('iframe');d.className='vm';d.style.cssText=a.style.cssText;f.src='https://player.vimeo.com/video/'+a.dataset.v+'?autoplay=1&dnt=1&title=0&byline=0&portrait=0&color=3bff00';f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;f.title=a.getAttribute('aria-label').replace('Reproducir: ','');d.appendChild(f);a.replaceWith(d);f.focus()});
// WhatsApp: el mensaje ya viene escrito según la página y si es el botón de un proyecto donde se toca el botón
(function(){var M={'':'Vi tu web y quiero contarte un proyecto.','p-sobre':'Conocí tu trabajo en la web y me gustaría hablar contigo.','p-virtual':'Quiero grabar con producción virtual. ¿Qué formato me conviene?','p-xr':'Tengo una idea para una experiencia de realidad virtual o aumentada. ¿Cómo la hacemos?','p-mapping':'Quiero hacer un video mapping. Te envío una foto del lugar.','p-interactivas':'Quiero una experiencia interactiva para mi público. ¿Qué se puede hacer?','p-audiovisual':'Necesito contenido 3D o animación. Te cuento la idea.','p-streaming':'Tengo un evento y necesito producción técnica o visuales. La fecha es: '};
var R={'p-virtual':'Vi la producción virtual que hiciste y quiero llevar mi marca a ese nivel. ¿Hablamos?','p-xr':'Vi las experiencias de realidad virtual que hiciste y quiero una para mi marca. ¿Hablamos?','p-mapping':'Vi el video mapping que hiciste y quiero sorprender así a mi público. ¿Hablamos?','p-interactivas':'Vi la instalación interactiva que hiciste y quiero que mi público viva algo así. ¿Hablamos?','p-audiovisual':'Vi las animaciones 3D que hiciste y quiero que mi producto se vea así. ¿Hablamos?','p-streaming':'Vi los visuales en vivo que hiciste y quiero ese impacto en mi evento. ¿Hablamos?'};
function pon(e){var a=e.target.closest&&e.target.closest('a[href^="https://wa.me/"]');if(!a)return;var m=document.querySelector('main.pg'),i=m?m.id:'',t=a.closest('article')&&R[i]||M[i]||M[''];a.href=a.href.split('?')[0]+'?text='+encodeURIComponent('Hola, Andrés. '+t)}
['pointerdown','focusin','contextmenu','click'].forEach(function(n){document.addEventListener(n,pon,true)})})();
