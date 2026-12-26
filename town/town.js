import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const bar=p=>new Promise(r=>{$('bar').style.width=p+'%';setTimeout(r)});
const rnd=(s=>()=>{s=s*16807%2147483647;return s/2147483647})(4242);
const small=Math.min(innerWidth,innerHeight)<700;

// ---------- data
const res=await fetch('uzynagash.json?v=2'),rd=res.body.getReader(),parts=[];let got=0;
for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;$('bar').style.width=4+Math.min(got/590e3,1)*36+'%'}
const D=JSON.parse(await new Blob(parts).text()),{S,N}=D;
const cell=2*S/N;
function H(x,z){ // ground height, metres above the town centre
  const u=Math.min(Math.max((x+S)/cell,0),N-.001),v=Math.min(Math.max((z+S)/cell,0),N-.001),i=u|0,j=v|0,a=u-i,b=v-j,k=j*(N+1)+i,n=D.near;
  return ((n[k]*(1-a)+n[k+1]*a)*(1-b)+(n[k+N+1]*(1-a)+n[k+N+2]*a)*b)/10}

// ---------- renderer
const R=new THREE.WebGLRenderer({canvas:$('view'),antialias:true,powerPreference:'high-performance'});
let ratio=Math.min(devicePixelRatio,small?1.6:2);R.setPixelRatio(ratio);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,1,4,150000);
scene.fog=new THREE.FogExp2(0xffffff,2.6e-5);
const sun=new THREE.DirectionalLight(0xffffff,3),hemi=new THREE.HemisphereLight(0xffffff,0x8a7f62,1.4);
sun.castShadow=true;sun.shadow.mapSize.set(small?2048:4096,small?2048:4096);sun.shadow.bias=-.0006;sun.shadow.normalBias=1.2;
scene.add(sun,sun.target,hemi);
const night={value:0};

// ---------- sky
const skyU={top:{value:new THREE.Color},hor:{value:new THREE.Color},sd:{value:new THREE.Vector3},glow:{value:new THREE.Color},night};
const sky=new THREE.Mesh(new THREE.SphereGeometry(1e5,48,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:skyU,
vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 d;uniform vec3 top,hor,sd,glow;uniform float night;
float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));float s=max(dot(n,sd),0.);
c+=glow*(pow(s,6.)*.28+pow(s,60.)*.35)+vec3(1.,.95,.85)*smoothstep(.99965,.9998,s)*(1.-night);
vec3 q=floor(n*620.);c+=step(.9990,h(q))*night*smoothstep(.05,.4,y)*(.35+.6*h(q+3.));gl_FragColor=vec4(c,1.);}`}));
sky.renderOrder=-1;sky.frustumCulled=false;scene.add(sky);

// ---------- far mountains
{const{M,FX,FZ0,FZ1,far}=D,p=[],c=[],ix=[],col=new THREE.Color,A=[[0,0x9a9a5e],[500,0x7f8f52],[1000,0x4f6b41],[1700,0x4a6048],[2200,0x7d7b6c],[2700,0xa7a7a3],[3000,0xf3f6f9],[9e3,0xffffff]];
 const pos=(i,j)=>[-FX+2*FX*i/M,FZ0+(FZ1-FZ0)*j/M];
 for(let j=0;j<=M;j++)for(let i=0;i<=M;i++){const[x,z]=pos(i,j);let y=far[j*(M+1)+i];const m=Math.max(Math.abs(x),Math.abs(z));const y0=y;if(m<S-650)y-=60;else if(m<S+250)y-=7;
  p.push(x,y,z);const h=y0+((i*7919+j*104729)%97-48)*3.2;let k=0;while(h>A[k+1][0])k++;
  col.set(A[k][1]).lerp(new THREE.Color(A[k+1][1]),THREE.MathUtils.clamp((h-A[k][0])/(A[k+1][0]-A[k][0]),0,1));c.push(col.r,col.g,col.b);
  if(i<M&&j<M){const a=j*(M+1)+i;ix.push(a,a+M+1,a+1,a+1,a+M+1,a+M+2)}}
 const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();
 scene.add(new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true})))}
await bar(48);

// ---------- painted ground: fields, gardens, streets
const TX=small?3072:4096,cv=document.createElement('canvas');cv.width=cv.height=TX;const g2=cv.getContext('2d'),k=TX/(2*S),X=v=>(v+S)*k;
const line=(a,s=0)=>{g2.beginPath();for(let i=s;i<a.length;i+=2)g2.lineTo(X(a[i]),X(a[i+1]))};
g2.fillStyle='#96995f';g2.fillRect(0,0,TX,TX);
for(let i=0;i<900;i++){g2.fillStyle=['#a5a269','#87905a','#b0a873','#7e8b55'][i%4]+'55';g2.beginPath();g2.ellipse(rnd()*TX,rnd()*TX,(30+rnd()*150)*TX/4096,(20+rnd()*70)*TX/4096,rnd()*3,0,7);g2.fill()}
g2.fillStyle='#a9a45c';for(const f of D.fields){line(f);g2.fill()}
const G=['#7d9150','#6d8549','#8b9a58','#97905f','#5f7b43','#a39a6c'];
for(let i=0;i<D.R.length;i+=7){if(D.R[i+6]!==1)continue;g2.save();g2.translate(X(D.R[i]/10),X(D.R[i+1]/10));g2.rotate(D.R[i+4]/1000);g2.fillStyle=G[rnd()*6|0];g2.fillRect(-15*k,-18*k,30*k,36*k);g2.fillStyle='#b5aa8b';g2.fillRect(-9*k,-8*k,18*k,16*k);g2.restore()}
g2.fillStyle='#b9b3a2';for(const q of D.Q){if(q[1]!==2)continue;g2.beginPath();for(let i=2;i<q.length;i+=2)g2.lineTo(X(q[i]/10),X(q[i+1]/10));g2.closePath();g2.fill();g2.strokeStyle='#b9b3a2';g2.lineWidth=16*k;g2.lineJoin='round';g2.stroke()}
g2.lineCap=g2.lineJoin='round';
for(const w of D.water){line(w);g2.strokeStyle='#5d7a45';g2.lineWidth=30*k;g2.stroke();g2.strokeStyle='#5b8ea3';g2.lineWidth=9*k;g2.stroke()}
for(const w of D.ponds){line(w);g2.closePath();g2.fillStyle='#4c87a3';g2.fill();g2.strokeStyle='#5d7a45';g2.lineWidth=14*k;g2.stroke()}
for(const r of[...D.roads].reverse()){line(r,1);g2.strokeStyle=r[0]>=8?'#a59f8f':'#a89f89';g2.lineWidth=(r[0]+(r[0]>=8?7:2.5))*k;g2.stroke()}
for(const r of[...D.roads].reverse()){line(r,1);g2.strokeStyle=r[0]>=8?'#5a5c60':r[0]>=5.5?'#85827b':'#99917f';g2.lineWidth=r[0]*k;g2.stroke()}
const st=D.marks.find(m=>m.id==='stadion');
for(const f of[...D.stad]){line(f);g2.closePath();g2.fillStyle='#4f8f45';g2.fill();g2.strokeStyle='#e8efe2';g2.lineWidth=1.2*k;g2.stroke()}
{line(st.p);g2.closePath();g2.strokeStyle='#b45a43';g2.lineWidth=8*k;g2.stroke()}
const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=R.capabilities.getMaxAnisotropy();
{const p=[],u=[],ix=[];for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){p.push(-S+i*cell,D.near[j*(N+1)+i]/10,-S+j*cell);u.push(i/N,1-j/N);if(i<N&&j<N){const a=j*(N+1)+i;ix.push(a,a+N+1,a+1,a+1,a+N+1,a+N+2)}}
 const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();
 const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map:tex}));m.receiveShadow=true;scene.add(m)}
await bar(60);

// ---------- buildings
const wallM=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),roofM=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
wallM.onBeforeCompile=s=>{s.uniforms.night=night;
 s.vertexShader='attribute vec3 wn;varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=wn;');
 s.fragmentShader='varying vec3 vW;uniform float night;float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 q=vec2(vW.x/3.1,vW.y/3.05),f=fract(q),e=fwidth(q)+.001;float fade=1.-smoothstep(.25,.9,max(e.x,e.y));
 float win=smoothstep(.27-e.x,.27+e.x,f.x)*(1.-smoothstep(.73-e.x,.73+e.x,f.x))*smoothstep(.32-e.y,.32+e.y,f.y)*(1.-smoothstep(.8-e.y,.8+e.y,f.y))*step(0.,vW.x);
 float on=step(.5,hh(floor(q)+vW.z));win=mix(.2*step(0.,vW.x),win,fade);on=mix(.5,on,fade);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.15,.19),win*.85);`)
 .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.62,.25)*win*on*night*1.25;')};
const C=6,chunks=Array.from({length:C*C},()=>({wp:[],wn:[],wc:[],ww:[],rp:[],rn:[],rc:[]}));
const walls=[0xe9e2d2,0xf3efe6,0xd9c6a5,0xc98f6b,0xdcd8cf,0xe6d3ae,0xb9775a,0xefe9dc].map(c=>new THREE.Color(c)),roofs=[0x8f9396,0x7a4a3b,0x9a3f30,0x6d7478,0x8a5a44,0x4d6f5c,0x3f6485,0xa8a7a2,0xa04c38,0x85888a].map(c=>new THREE.Color(c));
const flat=[0x9a9c9e,0xb4b2ab,0x86898c,0xa79c8c].map(c=>new THREE.Color(c));
const a3=new THREE.Vector3,b3=new THREE.Vector3;
function tri(p,n,c,A,B,Cc,col){a3.set(B[0]-A[0],B[1]-A[1],B[2]-A[2]);b3.set(Cc[0]-A[0],Cc[1]-A[1],Cc[2]-A[2]);a3.cross(b3).normalize();let f=1;if(a3.y<0)f=-1;p.push(...A,...(f>0?B:Cc),...(f>0?Cc:B));for(let i=0;i<3;i++){n.push(a3.x*f,a3.y*f,a3.z*f);c.push(col.r,col.g,col.b)}}
function wall(h,ax,az,bx,bz,ox,oz,y0,y1,col,win,seed){const L=Math.hypot(bx-ax,bz-az);if(L<.3)return;let nx=(bz-az)/L,nz=-(bx-ax)/L;if(nx*((ax+bx)/2-ox)+nz*((az+bz)/2-oz)<0){nx=-nx;nz=-nz}
 // counter-clockwise seen from outside, so DoubleSide keeps the normal
 const cw=(bx-ax)*nz-(bz-az)*nx>0;if(!cw){[ax,az,bx,bz]=[bx,bz,ax,az]}
 const n=Math.max(1,Math.round(L/3.1)),u=win&&L>2.6?n*3.1:-1,u0=u<0?-1:0,v0=y0,b=y0-1.5;
 h.wp.push(ax,b,az,ax,y1,az,bx,y1,bz,ax,b,az,bx,y1,bz,bx,b,bz);
 h.ww.push(u0,-1.5,seed,u0,y1-v0,seed,u,y1-v0,seed,u0,-1.5,seed,u,y1-v0,seed,u,-1.5,seed);
 for(let i=0;i<6;i++){h.wn.push(nx,0,nz);h.wc.push(col.r,col.g,col.b)}}
const chunk=(x,z)=>chunks[Math.min(C-1,Math.max(0,(x+S)/(2*S)*C|0))+C*Math.min(C-1,Math.max(0,(z+S)/(2*S)*C|0))];
for(let i=0;i<D.R.length;i+=7){const[x,z,w,d,an,ht,kind]=[D.R[i]/10,D.R[i+1]/10,D.R[i+2]/20,D.R[i+3]/20,D.R[i+4]/1000,D.R[i+5]/10,D.R[i+6]],h=chunk(x,z),y=H(x,z),t=y+ht,co=Math.cos(an),si=Math.sin(an),sd=rnd()*90;
 const P=(u,v)=>[x+u*co-v*si,z+u*si+v*co],q=[P(-w,-d),P(w,-d),P(w,d),P(-w,d)],wc=walls[rnd()*8|0];
 for(let j=0;j<4;j++){const a=q[j],b=q[(j+1)%4];wall(h,a[0],a[1],b[0],b[1],x,z,y,t,wc,kind>0,sd)}
 const o=kind?.55:.2,e=[P(-w-o,-d-o),P(w+o,-d-o),P(w+o,d+o),P(-w-o,d+o)].map(p=>[p[0],t-.05,p[1]]),rc=roofs[rnd()*10|0],T=(a,b,c)=>tri(h.rp,h.rn,h.rc,a,b,c,rc);
 if(!kind){e[0][1]+=.5;e[1][1]+=.5;T(e[0],e[2],e[1]);T(e[0],e[3],e[2]);continue}
 const rise=Math.min(d*.62,3.4),inn=Math.max(w-d*(rnd()<.5?.85:.12),0),r1=P(-inn,0),r2=P(inn,0),A=[r1[0],t+rise,r1[1]],B=[r2[0],t+rise,r2[1]];
 T(e[0],A,B);T(e[0],B,e[1]);T(e[2],B,A);T(e[2],A,e[3]);T(e[1],B,e[2]);T(e[3],A,e[0])}
for(const q of D.Q){const ht=q[0]/10,pt=[];let x=0,z=0;for(let i=2;i<q.length;i+=2){pt.push(new THREE.Vector2(q[i]/10,q[i+1]/10));x+=q[i]/10;z+=q[i+1]/10}x/=pt.length;z/=pt.length;
 const h=chunk(x,z),y=H(x,z),t=y+ht,wc=walls[rnd()*8|0],rc=q[1]===2?flat[rnd()*4|0]:roofs[rnd()*10|0],cw=THREE.ShapeUtils.area(pt)>0?1:-1,sd=rnd()*90;
 pt.forEach((a,i)=>{const b=pt[(i+1)%pt.length],nx=(b.y-a.y)*cw,nz=-(b.x-a.x)*cw;wall(h,a.x,a.y,b.x,b.y,(a.x+b.x)/2-nx,(a.y+b.y)/2-nz,y,t+(q[1]===2?.7:0),wc,q[1]>0,sd)});
 for(const f of THREE.ShapeUtils.triangulateShape(pt,[])){const v=f.map(i=>[pt[i].x,t,pt[i].y]);tri(h.rp,h.rn,h.rc,v[0],v[1],v[2],rc)}}
for(const h of chunks){if(!h.wp.length)continue;const mk=(p,n,c,m,w)=>{const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));if(w)g.setAttribute('wn',new THREE.Float32BufferAttribute(w,3));const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=true;scene.add(o)};
 mk(h.wp,h.wn,h.wc,wallM,h.ww);mk(h.rp,h.rn,h.rc,roofM)}
chunks.length=0;await bar(78);

// ---------- mosque dome (schematic)
const CAT={tarih:['Тарихи орын','#8A5A2B'],kesene:['Кесене','#5B4B8A'],madeniet:['Мәдениет','#B0416B'],organ:['Мемлекеттік мекеме','#1F5FA8'],kafe:['Кафе, мейрамхана','#C2541B'],sauda:['Базар, дүкен','#A3720A'],mektep:['Мектеп, колледж','#2A7A5A'],med:['Аурухана','#C23B3B'],meshit:['Мешіт','#16808C'],qyzmet:['Төлем, байланыс','#5A6B2E'],sport:['Спорт','#34679A'],tabigat:['Табиғат','#3F7A34']};
const mid=m=>{let x=0,z=0,n=m.p.length/2;for(let i=0;i<m.p.length;i+=2){x+=m.p[i]/n;z+=m.p[i+1]/n}return[x,z]};
{const gm=new THREE.MeshLambertMaterial({color:0x3f93b8}),wm=new THREE.MeshLambertMaterial({color:0xf3efe6}),go=new THREE.MeshLambertMaterial({color:0xe5b84a});
 for(const m of D.marks){if(m.k!=='meshit')continue;const[x,z]=mid(m),y=H(x,z)+Math.max(m.h||0,6)+.4,s=Math.min(Math.sqrt(m.a)/21,1.1);
  const add=(g,mt,X,Y,Z)=>{const o=new THREE.Mesh(g,mt);o.position.set(X,Y,Z);o.castShadow=true;scene.add(o)};add(new THREE.CylinderGeometry(5*s,5*s,3,24),wm,x,y+1.5,z);add(new THREE.SphereGeometry(5.2*s,28,14,0,7,0,1.6),gm,x,y+3,z);add(new THREE.ConeGeometry(.35,4,8),go,x,y+4.8+5*s,z);
  const X=x+Math.sqrt(m.a)*.62,Z=z+Math.sqrt(m.a)*.62,Y=H(X,Z);add(new THREE.CylinderGeometry(1,1.3,19,14),wm,X,Y+9.5,Z);add(new THREE.CylinderGeometry(1.7,1.7,.7,14),wm,X,Y+15.5,Z);add(new THREE.ConeGeometry(1.3,4,14),gm,X,Y+21,Z)}
 // the granite memorial on the highway and the hilltop obelisk, schematic
 const gr=new THREE.MeshLambertMaterial({color:0x9b8f86}),ob=(id,h,w)=>{const m=D.marks.find(m=>m.id===id);if(!m)return;const[x,z]=mid(m),y=H(x,z),b=new THREE.Mesh(new THREE.BoxGeometry(w*4,1.2,w*4),gr),c=new THREE.Mesh(new THREE.CylinderGeometry(w*.55,w,h,4),gr);b.position.set(x,y+.4,z);c.position.set(x,y+h/2+1,z);b.castShadow=c.castShadow=true;scene.add(b,c)};ob('memorial_saurik',17,3.2);ob('kolpakovsky',11,2);ob('otan',9,1.8);ob('qarasai_esk',7,1.6)}

// ---------- trees, kept off roofs and streets
{const m=document.createElement('canvas');m.width=m.height=1700;const c=m.getContext('2d',{willReadFrequently:true}),q=1700/(2*S),Y=v=>(v+S)*q;c.fillStyle=c.strokeStyle='#fff';
 for(let i=0;i<D.R.length;i+=7){c.save();c.translate(Y(D.R[i]/10),Y(D.R[i+1]/10));c.rotate(D.R[i+4]/1000);const w=D.R[i+2]/10+4,d=D.R[i+3]/10+4;c.fillRect(-w*q/2,-d*q/2,w*q,d*q);c.restore()}
 for(const r of D.Q){c.beginPath();for(let i=2;i<r.length;i+=2)c.lineTo(Y(r[i]/10),Y(r[i+1]/10));c.closePath();c.fill();c.lineWidth=1.5;c.stroke()}
 for(const r of D.roads){c.beginPath();for(let i=1;i<r.length;i+=2)c.lineTo(Y(r[i]),Y(r[i+1]));c.lineWidth=(r[0]+4)*q;c.stroke()}
 for(const s of[st.p,...D.stad,...D.ponds]){c.beginPath();for(let i=0;i<s.length;i+=2)c.lineTo(Y(s[i]),Y(s[i+1]));c.closePath();c.fill()}
 const px=c.getImageData(0,0,1700,1700).data,ok=(x,z)=>Math.abs(x)<S-20&&Math.abs(z)<S-20&&!px[((Y(z)|0)*1700+(Y(x)|0))*4+3],T=[];
 const put=(x,z,p)=>{if(ok(x,z))T.push([x,z,p])};
 for(let i=0;i<D.R.length;i+=7){if(D.R[i+6]!==1)continue;const n=small?1:2;for(let j=0;j<n;j++){const a=rnd()*7,r=9+rnd()*17;put(D.R[i]/10+Math.cos(a)*r,D.R[i+1]/10+Math.sin(a)*r,rnd()<.13)}}
 const along=(l,s,w,step,p)=>{for(let i=s;i+3<l.length;i+=2){const dx=l[i+2]-l[i],dz=l[i+3]-l[i+1],L=Math.hypot(dx,dz)||1;for(let t=0;t<L;t+=step*(.7+rnd()*.6))for(const e of[-1,1])put(l[i]+dx*t/L-dz/L*w*e*(.9+rnd()*.3),l[i+1]+dz*t/L+dx/L*w*e*(.9+rnd()*.3),rnd()<p)}};
 for(const r of D.roads)if(r[0]>=9)along(r,1,r[0]/2+7,13,.5);for(const w of D.water)along(w,0,13,9,.35);for(const w of D.rows)along(w,0,2,8,.8);
 const g=new THREE.IcosahedronGeometry(1,1),pa=g.attributes.position;for(let i=0;i<pa.count;i++){const s=1+.22*Math.sin(pa.getX(i)*7+pa.getY(i)*5+pa.getZ(i)*9);pa.setXYZ(i,pa.getX(i)*s,pa.getY(i)*s,pa.getZ(i)*s)}g.computeVertexNormals();
 const I=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial({flatShading:true}),T.length),M=new THREE.Matrix4,Q=new THREE.Quaternion,up=new THREE.Vector3(0,1,0),p=new THREE.Vector3,s=new THREE.Vector3,cl=new THREE.Color,gr=[0x4f7238,0x5f8040,0x456a36,0x718b48,0x3f6133];
 T.forEach(([x,z,pop],i)=>{const h=pop?5+rnd()*3.5:2.2+rnd()*2,w=pop?1.5+rnd()*.5:h*(.85+rnd()*.3);M.compose(p.set(x,H(x,z)+h*(pop?1:1.15),z),Q.setFromAxisAngle(up,rnd()*7),s.set(w,h,w));I.setMatrixAt(i,M);I.setColorAt(i,cl.set(gr[rnd()*5|0]))});
 I.castShadow=I.receiveShadow=true;I.frustumCulled=false;scene.add(I)}
await bar(90);

// ---------- main roads, traffic, lamps
const main=D.roads.filter(r=>r[0]>=8).map(r=>{const p=[],w=r[0];for(let i=1;i+3<r.length;i+=2){const n=Math.ceil(Math.hypot(r[i+2]-r[i],r[i+3]-r[i+1])/18);for(let j=0;j<n;j++)p.push([r[i]+(r[i+2]-r[i])*j/n,r[i+1]+(r[i+3]-r[i+1])*j/n])}p.push(r.slice(-2));let L=0;p.forEach((a,i)=>{if(i)L+=Math.hypot(a[0]-p[i-1][0],a[1]-p[i-1][1]);a[2]=L});return{p,w,L}});
{const p=[],ix=[],lp=[],lx=[];const quad=(P,I,a,b,o,w,lift)=>{const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)||1,nx=-dz/L,nz=dx/L,k=P.length/3;for(const q of[a,b])for(const s of[-1,1]){const x=q[0]+nx*(o+s*w/2),z=q[1]+nz*(o+s*w/2);P.push(x,H(q[0],q[1])+lift,z)}I.push(k,k+1,k+2,k+1,k+3,k+2)};
 for(const r of main)for(let i=1;i<r.p.length;i++){quad(p,ix,r.p[i-1],r.p[i],0,r.w,.35);const a=r.p[i-1],b=r.p[i],m=[a[0]+(b[0]-a[0])*.45,a[1]+(b[1]-a[1])*.45];quad(lp,lx,a,m,0,.35,.5)}
 const mk=(P,I,c,o)=>{const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.setAttribute('normal',new THREE.Float32BufferAttribute(P.map((_,i)=>i%3===1?1:0),3));const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-o,polygonOffsetUnits:-o*4}));m.receiveShadow=true;m.renderOrder=o;scene.add(m)};
 mk(p,ix,0x54565a,2);mk(lp,lx,0xe9e7df,4)}
const dot=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'#ffffffaa');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const glowM=(size,o)=>new THREE.PointsMaterial({size,map:dot,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,...o});
const lampM=glowM(26,{color:0xffb765});
{const p=[];for(const r of main){let n=0;for(const a of r.p){if(a[2]<n)continue;n=a[2]+38;p.push(a[0],H(a[0],a[1])+8,a[1])}}
 // street lamps on side streets, thinner
 for(const r of D.roads)if(r[0]<8&&r[0]>5)for(let i=1;i<r.length;i+=2)if(rnd()<.55)p.push(r[i],H(r[i],r[i+1])+6,r[i+1]);
 const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));const o=new THREE.Points(g,lampM);o.frustumCulled=false;scene.add(o)}
const lanes=main.filter(r=>r.L>250),tot=lanes.reduce((a,r)=>a+r.L,0),NC=small?130:220;
const cars=[];for(const r of lanes)for(let i=0;i<Math.max(1,Math.round(r.L/tot*NC));i++)cars.push({r,s:rnd()*r.L,d:rnd()<.5?1:-1,v:9+rnd()*7});
const carG=(()=>{const a=new THREE.BoxGeometry(1.9,.9,4.4).translate(0,.8,0).toNonIndexed(),b=new THREE.BoxGeometry(1.6,.7,2.2).translate(0,1.55,-.2).toNonIndexed(),g=new THREE.BufferGeometry;for(const n of['position','normal'])g.setAttribute(n,new THREE.Float32BufferAttribute([...a.attributes[n].array,...b.attributes[n].array],3));return g})();
const carI=new THREE.InstancedMesh(carG,new THREE.MeshLambertMaterial(),cars.length);carI.frustumCulled=false;scene.add(carI);
{const c=new THREE.Color,cs=[0xffffff,0xf2f2f0,0xc9ced2,0x2a2d31,0x7d858c,0xa82a22,0x2c4f86,0xe8e2d0];cars.forEach((_,i)=>carI.setColorAt(i,c.set(cs[rnd()*8|0])))}
const lg=[0,1].map(i=>{const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(cars.length*3),3));const m=glowM(i?10:15,{color:i?0xff2a18:0xfff0cf}),o=new THREE.Points(g,m);o.frustumCulled=false;scene.add(o);return{m,p:g.attributes.position}});
const cm=new THREE.Matrix4;
function drive(dt){cars.forEach((c,i)=>{c.s+=c.d*c.v*dt;if(c.s<0)c.s+=c.r.L;if(c.s>c.r.L)c.s-=c.r.L;const p=c.r.p;let a=0,b=p.length-1;while(b-a>1){const m=a+b>>1;p[m][2]<=c.s?a=m:b=m}
 const A=p[a],B=p[b],t=(c.s-A[2])/((B[2]-A[2])||1),L=Math.hypot(B[0]-A[0],B[1]-A[1])||1,fx=(B[0]-A[0])/L*c.d,fz=(B[1]-A[1])/L*c.d,o=c.r.w/4,x=A[0]+(B[0]-A[0])*t-fz*o,z=A[1]+(B[1]-A[1])*t+fx*o,y=H(x,z)+.4;
 cm.makeRotationY(Math.atan2(fx,fz));cm.setPosition(x,y,z);carI.setMatrixAt(i,cm);lg[0].p.setXYZ(i,x+fx*3,y+1,z+fz*3);lg[1].p.setXYZ(i,x-fx*2.8,y+1.1,z-fz*2.8)});
 carI.instanceMatrix.needsUpdate=true;if(night.value>.02)for(const l of lg)l.p.needsUpdate=true}

// ---------- clouds and birds
const cloudM=(()=>{const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');for(let i=0;i<70;i++){const a=rnd()*6.3,r=Math.sqrt(rnd()),px=256+Math.cos(a)*r*165,py=150+Math.sin(a)*r*46-(1-r)*34,s=24+rnd()*42*(1.2-r),g=x.createRadialGradient(px,py,0,px,py,s);g.addColorStop(0,'#ffffff66');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,512,256)}return new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,fog:false})})();
const clouds=[];for(let i=0;i<20;i++){const s=new THREE.Sprite(cloudM),w=3800+rnd()*5200;s.scale.set(w,w*.42,1);s.position.set((rnd()-.5)*62000,4300+rnd()*2600,9000+rnd()*24000);clouds.push(s);scene.add(s)}
const birdG=new THREE.BufferGeometry;birdG.setAttribute('position',new THREE.Float32BufferAttribute([0,0,.5,0,0,-.4,2,1,-.2,0,0,.5,-2,1,-.2,0,0,-.4],3));
const birds=new THREE.InstancedMesh(birdG,new THREE.MeshBasicMaterial({color:0x26313a,side:THREE.DoubleSide}),36);birds.frustumCulled=false;scene.add(birds);
const bs=Array.from({length:36},(_,i)=>({g:i/12|0,x:rnd()*60-30,y:rnd()*22,z:rnd()*60-30,f:rnd()*7})),BC=[[-300,150,200],[700,120,900],[-900,170,-500]];
const bq=new THREE.Quaternion,bp=new THREE.Vector3,bz=new THREE.Vector3,Yup=new THREE.Vector3(0,1,0);
function flock(t){bs.forEach((b,i)=>{const[c,h,d]=BC[b.g],a=t*.07+b.g*2;bp.set(c+Math.cos(a)*240+b.x,h+b.y+Math.sin(t*.6+b.f)*4,d+Math.sin(a)*240+b.z);cm.compose(bp,bq.setFromAxisAngle(Yup,-a),bz.set(1,Math.sin(t*7+b.f),1));birds.setMatrixAt(i,cm)});birds.instanceMatrix.needsUpdate=true}

// ---------- time of day
const K=[[-.30,'#050a1c','#17233f','#000000'],[-.08,'#1b2a56','#7a5a72','#8a3a20'],[.03,'#33508c','#f39a5c','#ff7a30'],[.22,'#3f80c4','#f3d3a8','#ffb060'],[.55,'#2e7ccb','#c3deef','#fff0d0'],[1,'#2a76c8','#c6e0f1','#fff4e0']];
const raw=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255),cA=new THREE.Color;let sunDir=new THREE.Vector3,hour=0;
function setTime(t){hour=t;const a=Math.PI*(t-6)/13,el=Math.sin(a)*1.08,sy=Math.sin(el);sunDir.set(Math.cos(a)*Math.cos(el),sy,.2+.8*Math.max(Math.sin(a),0)*Math.cos(el)).normalize();
 const s=THREE.MathUtils.clamp(sy,-.299,.999);let i=0;while(s>K[i+1][0])i++;const f=(s-K[i][0])/(K[i+1][0]-K[i][0]);
 const mix=n=>{const p=raw(K[i][n]),q=raw(K[i+1][n]);return p.map((v,j)=>v+(q[j]-v)*f)};
 const top=mix(1),hor=mix(2),gl=mix(3);skyU.top.value.setRGB(...top,THREE.LinearSRGBColorSpace);skyU.hor.value.setRGB(...hor,THREE.LinearSRGBColorSpace);skyU.glow.value.setRGB(...gl,THREE.LinearSRGBColorSpace);skyU.sd.value.copy(sunDir);
 scene.fog.color.setRGB(...hor,THREE.SRGBColorSpace);const n=1-THREE.MathUtils.smoothstep(sy,-.1,.13);night.value=n;
 const day=THREE.MathUtils.smoothstep(sy,-.02,.3);
 if(sy>-.02){sun.color.set(0xff9a58).lerp(cA.set(0xfff3dd),THREE.MathUtils.smoothstep(sy,.05,.5));sun.intensity=1.5+1.8*day}else{sun.color.set(0x8fa8e0);sun.intensity=1.0}
 hemi.color.setRGB(...top.map((v,j)=>v*.45+hor[j]*.55),THREE.SRGBColorSpace);hemi.groundColor.set(0x8a7c60).multiplyScalar(.4+.6*day);hemi.intensity=2.5-day*.2+n*.9;
 lampM.opacity=n*.85;lg[0].m.opacity=n;lg[1].m.opacity=n;cloudM.color.setRGB(...hor.map(v=>Math.min(1,v*.55+.45*(.12+.88*day))),THREE.SRGBColorSpace);cloudM.opacity=.92-.55*n;birds.visible=n<.7;
 document.querySelectorAll('#pre button').forEach(b=>b.classList.toggle('on',Math.abs(b.dataset.t-t)<1.1));$('t').setAttribute('aria-valuetext',(t|0)+':'+String((t%1)*60|0).padStart(2,'0'));shade=1}
let shade=1,sc=new THREE.Vector3(1e9,0,0),se=0;
function shadows(){const d=cam.position.distanceTo(ctl.target),e=THREE.MathUtils.clamp(d*1.05,320,2600);const f=mode==='fly'?cam.position.clone().addScaledVector(cam.getWorldDirection(a3),260):ctl.target;
 if(!shade&&f.distanceTo(sc)<e*.12&&Math.abs(e-se)<se*.2)return;shade=0;sc.copy(f);se=e;const L=sun.shadow.camera;L.left=L.bottom=-e;L.right=L.top=e;L.near=100;L.far=9000;L.updateProjectionMatrix();
 sun.target.position.copy(f);const v=sunDir.y>-.02?sunDir.clone():new THREE.Vector3(-.4,.8,-.4);v.y=Math.max(v.y,.09);sun.position.copy(f).addScaledVector(v.normalize(),4500);R.shadowMap.needsUpdate=true}

// ---------- places
const pins=$('pins'),GID='https://zhambyl-gid.vercel.app/';let sel=null,cat='main';const vids={};
for(const m of D.marks){const[x,z]=mid(m);m.c=new THREE.Vector3(x,H(x,z),z);m.top=m.c.clone();m.top.y+=m.id==='stadion'||m.k==='tabigat'?4:m.k==='meshit'?23:m.id==='memorial_saurik'?21:Math.max(m.h||0,8)+4;
 const b=m.b=document.createElement('button'),s=document.createElement('span'),i=document.createElement('i');i.style.background=CAT[m.k][1];s.append(i,m.n.replace(/ \(.*\)$/,''));b.append(s);b.onclick=()=>pick(m);pins.append(b)}
const MINOR=new Set('qurylys auylshar adilet zher statistika tanbaly_ofis res qonaq konaev_meshit kitaphana oner zhetisu aziya kolledzh avtovokzal eleumet salyq'.split(' '));
const shown=m=>m===sel||(cat==='main'?m.k!=='kafe':m.k===cat);
const ring=new THREE.Mesh(new THREE.BufferGeometry,new THREE.MeshBasicMaterial({color:0xff5a2e,transparent:true,opacity:.42,side:THREE.DoubleSide,depthWrite:false}));scene.add(ring);
function outline(m){const p=[],n=m.p.length;for(let i=0;i<n;i+=2){const ax=m.p[i],az=m.p[i+1],bx=m.p[(i+2)%n],bz=m.p[(i+3)%n],o=q=>q+(0),s=1.04,X=v=>m.c.x+(v-m.c.x)*s,Z=v=>m.c.z+(v-m.c.z)*s,y=m.c.y-1,h=m.id==='stadion'?5:m.k==='tabigat'?2:Math.max(m.h||0,8)+3;p.push(X(ax),y,Z(az),X(bx),y,Z(bz),X(bx),y+h,Z(bz),X(ax),y,Z(az),X(bx),y+h,Z(bz),X(ax),y+h,Z(az))}ring.geometry.dispose();ring.geometry=new THREE.BufferGeometry;ring.geometry.setAttribute('position',new THREE.Float32BufferAttribute(p,3));ring.visible=true}
function pick(m){stopFly();sel=m;try{history.replaceState(null,'',m?'#'+m.id:location.pathname+location.search)}catch(e){}D.marks.forEach(q=>q.b.classList.toggle('on',q===m));document.body.classList.toggle('sel',!!m);$('card').hidden=!m;ring.visible=false;$('vid').pause();size();if(!m){ctl.autoRotate=false;return}
 outline(m);sheet(false);$('n').textContent=m.n;$('k').textContent=CAT[m.k][0];info(m);$('a').textContent=m.pt||m.new?'белгісіз':m.a.toLocaleString('ru')+' м²';$('e').textContent=m.el+' м';showVid();
 const r=THREE.MathUtils.clamp(Math.sqrt(m.a)*4,190,420),d=cam.position.clone().sub(ctl.target).setY(0).normalize();go(m.c.clone().addScaledVector(d,r).setY(m.c.y+r*.62),m.c.clone().setY(m.c.y+6),()=>{ctl.autoRotate=!still})}
function showVid(){const u=vids[sel.id],v=$('vid');v.hidden=!u;$('fl').textContent=u?'Басқа видео таңдау':'Дрон видеосын қосу';if(u){v.src=u;v.play().catch(()=>{})}else v.removeAttribute('src')}
$('file').onchange=e=>{const f=e.target.files[0];if(!f||!sel)return;if(vids[sel.id])URL.revokeObjectURL(vids[sel.id]);vids[sel.id]=URL.createObjectURL(f);e.target.value='';showVid()};
$('vid').onerror=()=>{if($('vid').hidden)return;$('hint').textContent='Бұл видео форматы ашылмады. MP4 (H.264) түрінде сақтап көріңіз.'};
$('x').onclick=()=>pick(null);
const firm=m=>m.g&&m.g[0]!=='g',wd=(ids,p,z)=>'https://widgets.2gis.com/widget?type=firmsonmap&options='+encodeURIComponent(JSON.stringify({pos:{lat:p[0],lon:p[1],zoom:z},opt:{city:'almaty'},org:ids.join(',')}));
function info(m){const f=(id,v)=>{$(id).hidden=!v;$(id).textContent=v||''};f('desc',m.d);f('warn',m.u);f('addr',m.ad);$('tel').hidden=!m.t;if(m.t){$('tel').href='tel:'+m.t;$('tel').textContent='Телефон: '+m.t.replace(/^(\+7)(\d{3})(\d{3})(\d\d)(\d\d)$/,'$1 $2 $3 $4 $5')}
 $('g1').href='https://2gis.kz/almaty/directions/points/%7C'+m.ll[1]+'%2C'+m.ll[0];$('g2').href=firm(m)?'https://2gis.kz/almaty/firm/'+m.g:'https://2gis.kz/almaty/geo/'+(m.g?m.g.slice(1):m.ll[1]+'%2C'+m.ll[0]);$('g3').href=GID+'#p='+m.id;$('card').scrollTop=0}
// ---------- list of places
const CH=[['main','Негізгі']].concat(Object.entries(CAT).filter(([k])=>D.marks.some(m=>m.k===k)).map(([k,v])=>[k,v[0]]));let gp=0;
const list=()=>{const q=$('find').value.trim().toLowerCase();$('list').replaceChildren(...D.marks.filter(m=>q?(m.n+' '+m.ad).toLowerCase().includes(q):shown(m)).map(m=>{const b=document.createElement('button'),i=document.createElement('i'),s=document.createElement('span'),a=document.createElement('small');i.style.background=CAT[m.k][1];s.textContent=m.n;a.textContent=m.ad;s.append(a);b.append(i,s);b.onclick=()=>pick(m);return b}));if(!$('list').children.length)$('list').textContent='Ештеңе табылмады'};
function setCat(c){cat=c;gp=0;document.querySelectorAll('#cats button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===c));list();gmap()}
for(const[k,n]of CH){const b=document.createElement('button');b.dataset.c=k;b.textContent=n;b.onclick=()=>{$('find').value='';setCat(k)};$('cats').append(b)}
function sheet(o){$('sheet').hidden=!o;document.body.classList.toggle('sheet',o);if(o){list()}}
$('open').onclick=()=>{const o=$('sheet').hidden;if(o){stopFly();pick(null)}sheet(o)};$('sx').onclick=()=>sheet(false);$('find').oninput=list;
function gmap(){if($('gis').hidden)return;const S=D.marks.filter(m=>firm(m)&&(cat==='main'?m.k!=='kafe':m.k===cat)),n=Math.ceil(S.length/25)||1;gp%=n;const P=S.slice(gp*25,gp*25+25);$('gf').src=P.length?wd(P.map(m=>m.g),[43.2165,76.315],14):'about:blank';$('gn').hidden=n<2;$('gn').textContent=`Келесі топ (${gp+1}/${n})`}
$('gopen').onclick=()=>{stopFly();$('gis').hidden=false;gmap();$('gx').focus()};$('gx').onclick=()=>{$('gis').hidden=true;$('gf').src='about:blank'};$('gn').onclick=()=>{gp++;gmap()};

// ---------- camera
const ctl=new OrbitControls(cam,$('view'));ctl.enableDamping=true;ctl.dampingFactor=.07;ctl.maxPolarAngle=1.5;ctl.minDistance=70;ctl.maxDistance=6500;ctl.autoRotateSpeed=.7;ctl.zoomSpeed=.8;
let mode='orbit',tw=null,ft=0;
const go=(p,t,end)=>{tw={p0:cam.position.clone(),t0:ctl.target.clone(),p,t,end,k:0,s:still?1:2.4};ctl.enabled=false};
const home=()=>[new THREE.Vector3(-760,H(-760,-820)+(small?330:235),small?-880:-780),new THREE.Vector3(-20,10,small?560:520)];
const by=i=>D.marks.find(m=>m.id===i).c;
const route=new THREE.CatmullRomCurve3([['master',95],['ualihanov',120],['akimat',95],['stadion',105],['meshit',75],['ryskulov',95],['sport',110],['batyr',90],['bazar',130]].map(([i,h])=>by(i).clone().add(new THREE.Vector3(0,h,0))).concat([[1500,330,300],[600,430,-900],[-700,300,-900]].map(a=>new THREE.Vector3(...a))),true,'centripetal');
const LEN=route.getLength();
function fly(){if(sel)pick(null);tw=null;mode='fly';ctl.enabled=false;ctl.autoRotate=false;let b=0,bd=1e9;for(let i=0;i<120;i++){const d=route.getPointAt(i/120).distanceTo(cam.position);if(d<bd){bd=d;b=i/120}}ft=b;fk=0;f0=cam.position.clone();q0=cam.quaternion.clone();$('fly').textContent='Тоқтату';$('hud').hidden=false;document.body.classList.add('fly')}
function stopFly(){if(mode!=='fly')return;mode='orbit';const d=cam.getWorldDirection(new THREE.Vector3);d.y=Math.min(d.y,-.15);ctl.target.copy(cam.position).addScaledVector(d.normalize(),380);ctl.enabled=true;$('fly').textContent='Дронмен ұшу';$('hud').hidden=true;document.body.classList.remove('fly');shade=1}
let fk=0,f0,q0,near='';
$('fly').onclick=()=>mode==='fly'?stopFly():fly();
$('view').addEventListener('pointerdown',()=>{stopFly();ctl.autoRotate=false;if(tw){tw=null;ctl.enabled=true}});
$('view').addEventListener('wheel',()=>{stopFly();ctl.autoRotate=false},{passive:true});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('gis').hidden)return $('gx').click();if(!$('sheet').hidden)return sheet(false);mode==='fly'?stopFly():pick(null)}});
$('t').oninput=e=>{tt=null;setTime(+e.target.value)};let tt=null;
$('pre').onclick=e=>{const t=e.target.dataset.t;if(t)tt=+t};
function size(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?60:46;if(sel&&w<=700)cam.setViewOffset(w,h,0,h*.2,w,h);else if(sel)cam.setViewOffset(w,h,170,0,w,h);else cam.clearViewOffset();cam.updateProjectionMatrix()}
addEventListener('resize',size);

const pv=new THREE.Vector3;
function labels(){const W=innerWidth,Hh=innerHeight,used=[],hd=document.querySelector('header').getBoundingClientRect(),dk=$('dock').getBoundingClientRect(),cd=$('card').getBoundingClientRect();for(const r of[hd,dk,cd,$('sheet').getBoundingClientRect()])if(r.width)used.push([r.left,r.top,r.right,r.bottom]);
 for(const m of D.marks)if(!shown(m))m.b.style.visibility='hidden';
 const L=D.marks.filter(shown).map(m=>[m,cam.position.distanceTo(m.top)-(m===sel?1e6:0)+(cat==='main'&&MINOR.has(m.id)?2500:0)]).sort((a,b)=>a[1]-b[1]);
 for(const[m,d]of L){pv.copy(m.top).project(cam);const w=m.w||=m.b.offsetWidth,x=(pv.x*.5+.5)*W,y=(-pv.y*.5+.5)*Hh,b=[x-w/2-3,y-42,x+w/2+3,y];
  const ok=pv.z<1&&d<(m===sel?9e3:4200)&&b[0]>2&&b[2]<W-2&&b[1]>0&&y<Hh&&!used.some(u=>u[0]<b[2]&&u[2]>b[0]&&u[1]<b[3]&&u[3]>b[1]);m.b.style.visibility=ok?'visible':'hidden';if(ok){used.push(b);m.b.style.transform=`translate(${x-w/2|0}px,${y-44|0}px)`}}}
const clock=new THREE.Clock;let T=0,slow=0,fr=0;const m4=new THREE.Matrix4,qq=new THREE.Quaternion,la=new THREE.Vector3,pp=new THREE.Vector3;
function step(dt){T+=dt;
 if(tt!==null){const d=tt-hour;if(Math.abs(d)<.03||still){setTime(tt);$('t').value=tt;tt=null}else{setTime(hour+Math.sign(d)*Math.min(Math.abs(d),dt*(1+Math.abs(d)*1.6)));$('t').value=hour}}
 if(!still){drive(dt);flock(T);for(const c of clouds){c.position.x+=dt*14;if(c.position.x>32000)c.position.x=-32000}}
 if(mode==='fly'){ft=(ft+dt*34/LEN)%1;fk=Math.min(1,fk+dt/3);route.getPointAt(ft,pp);route.getPointAt((ft+230/LEN)%1,la);la.y-=70;m4.lookAt(pp,la,Yup);qq.setFromRotationMatrix(m4);const e=fk*fk*(3-2*fk);cam.position.lerpVectors(f0,pp,e);cam.quaternion.slerpQuaternions(q0,qq,e);
  let b=D.marks[0],bd=1e9;for(const m of D.marks){const d=m.c.distanceTo(la);if(d<bd){bd=d;b=m}}const s=Math.round(cam.position.y-H(cam.position.x,cam.position.z))+' м'+(bd<330?', '+b.n:'');if(s!==near)$('hud').textContent=near=s}
 else if(tw){tw.k=Math.min(1,tw.k+dt/tw.s);const e=tw.k<.5?4*tw.k**3:1-((-2*tw.k+2)**3)/2;cam.position.lerpVectors(tw.p0,tw.p,e);ctl.target.lerpVectors(tw.t0,tw.t,e);cam.lookAt(ctl.target);if(tw.k===1){const f=tw.end;tw=null;ctl.enabled=true;f&&f()}}
 else{ctl.target.x=THREE.MathUtils.clamp(ctl.target.x,-2900,2900);ctl.target.z=THREE.MathUtils.clamp(ctl.target.z,-2900,2900);ctl.update(dt);const y=H(cam.position.x,cam.position.z)+14;if(cam.position.y<y)cam.position.y=y}
 sky.position.copy(cam.position);cam.updateMatrixWorld();shadows();R.render(scene,cam);labels()}
size();{const[p,t]=home();cam.position.copy(p);ctl.target.copy(t);cam.lookAt(t)}
setTime(17.2);drive(0);flock(0);ring.visible=false;await bar(100);step(0);$('load').hidden=true;
document.fonts?.ready.then(()=>D.marks.forEach(m=>m.w=0));
const app=window.town={run:true,step,pick,setCat,sheet,cam,ctl,fly,setTime,D};
function loop(){if(!app.run)return;requestAnimationFrame(loop);const d=clock.getDelta();step(Math.min(d,.08));
 if(++fr>40&&d<.5){slow=slow*.95+d*.05;if(fr>120&&slow>.036&&ratio>1){ratio=Math.max(1,ratio-.35);R.setPixelRatio(ratio);size();shade=1;fr=0}}}
setCat('main');const hash=()=>{const m=D.marks.find(m=>m.id===decodeURIComponent(location.hash.slice(1)));if(m)pick(m)};hash();addEventListener('hashchange',hash);
if(!location.search.includes('still'))loop();
