/* ===== 수학: 평면도형 · 입체도형 · 단면 · 전개도와 꼬인 위치 ===== */
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const KL='ㄱㄴㄷㄹㅁㅂㅅㅇ'.split('');
const CIR='①②③④⑤⑥'.split('');
const NUMK=['','','','삼','사','오','육','칠','팔','구','십','십일','십이'];
const nk=n=>NUMK[n]||String(n);
/* π 식 문자열: a·π + b */
function piStr(a,b){a=+a;b=+b;const A=a===1?'π':a===-1?'-π':`${a}π`;if(a===0)return String(b);if(!b)return A;if(a<0)return `${b}-${a===-1?'':-a}π`;return b>0?`${A}+${b}`:`${A}-${-b}`}
function piAlt(a,b){const T=a===1?'π':a===-1?'-π':`${a}π`,T1=`${a}π`;const o=new Set([piStr(a,b)]);for(const tt of [T,T1]){if(!b)o.add(tt);else{o.add(tt+(b>0?'+':'')+b);o.add(b+(a>0?'+':'')+tt)}}return [...o]}
function sqrtStr(n){if(n===0)return '0';let o=1,r=n;for(let k=2;k*k<=r;k++)while(r%(k*k)===0){r/=k*k;o*=k}return r===1?String(o):(o===1?`√${r}`:`${o}√${r}`)}
/* ---------- 3D ---------- */
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.sqrt(dot(a,a));
const EPS=1e-7,isZ=v=>len(v)<1e-6;
/* 직선 관계: 'same','par','meet','skew' */
function lineRel(p1,q1,p2,q2){const d1=sub(q1,p1),d2=sub(q2,p2);const c=cross(d1,d2);
 if(isZ(c)){return isZ(cross(d1,sub(p2,p1)))?'same':'par'}
 return Math.abs(dot(sub(p2,p1),c))<1e-6?'meet':'skew'}
/* 입체 만들기: P {이름:[x,y,z]}, F [[이름...]] */
function mkSolid(name,P,F){const E=[];const key=(a,b)=>[a,b].sort().join('');const seen={};
 F.forEach((f,fi)=>f.forEach((a,i)=>{const b=f[(i+1)%f.length],k=key(a,b);if(!seen[k]){seen[k]={a,b,faces:[]};E.push(seen[k])}seen[k].faces.push(fi)}));
 const cen=mul(Object.values(P).reduce(add,[0,0,0]),1/Object.keys(P).length);
 const N=F.map(f=>{let n=cross(sub(P[f[1]],P[f[0]]),sub(P[f[2]],P[f[0]]));if(dot(n,sub(P[f[0]],cen))<0)n=mul(n,-1);return n});
 return {name,P,F,E,N}}
const PRJ={k:0.5,c:Math.cos(Math.PI/5),s:Math.sin(Math.PI/5)};
const proj=p=>[p[0]+PRJ.k*p[1]*PRJ.c,-(p[2]+PRJ.k*p[1]*PRJ.s)];
const VIEW=[-PRJ.k*PRJ.c,1,-PRJ.k*PRJ.s]; /* 보는 방향(앞→뒤) */
function drawSolid(S,o){o=o||{};const pts=Object.fromEntries(Object.entries(S.P).map(([k,p])=>[k,proj(p)]));
 const xs=Object.values(pts).map(p=>p[0]),ys=Object.values(pts).map(p=>p[1]);
 const mx=Math.min(...xs),Mx=Math.max(...xs),my=Math.min(...ys),My=Math.max(...ys);const sc=(o.w||240)/Math.max(Mx-mx,My-my);const pad=30;
 const T=p=>[(p[0]-mx)*sc+pad,(p[1]-my)*sc+pad];const W=(Mx-mx)*sc+pad*2,H=(My-my)*sc+pad*2;
 const vis=S.N.map(n=>dot(n,VIEW)<-1e-9);
 let s=`<svg viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" width="100%" style="max-width:${Math.round(W*1.15)}px" role="img" aria-label="${S.name} 그림">`;
 if(o.poly){const pp=o.poly.map(p=>T(proj(p)));s+=`<path d="M${pp.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}Z" fill="var(--pri)" fill-opacity=".25" stroke="var(--pri)" stroke-width="2"/>`}
 for(const e of S.E){const h=!e.faces.some(fi=>vis[fi]);const[a,b]=[T(pts[e.a]),T(pts[e.b])];const hl=o.hi&&o.hi.includes(e.a+e.b)||o.hi&&o.hi.includes(e.b+e.a);
  s+=`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${hl?'var(--bad)':'var(--ink)'}" stroke-width="${hl?3.2:1.8}" ${h?'stroke-dasharray="5 4" opacity=".7"':''}/>`}
 const c2=T(proj(mul(Object.values(S.P).reduce(add,[0,0,0]),1/Object.keys(S.P).length)));
 const onV=m=>Object.entries(S.P).find(([,q])=>len(sub(q,m.p))<1e-6);
 if(!o.nolabel)for(const[k,p0]of Object.entries(pts)){const p=T(p0);let d=[p[0]-c2[0],p[1]-c2[1]];const L=Math.hypot(...d)||1;d=[d[0]/L,d[1]/L];
  const mk=(o.marks||[]).find(m=>{const v=onV(m);return v&&v[0]===k});
  s+=`<text x="${(p[0]+d[0]*16).toFixed(1)}" y="${(p[1]+d[1]*16+5).toFixed(1)}" font-size="15" font-weight="700" text-anchor="middle" fill="var(--ink)">${k}${mk?`<tspan fill="var(--bad)" font-weight="900">(${mk.l})</tspan>`:''}</text>`}
 for(const m of o.marks||[]){const p=T(proj(m.p));s+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.5" fill="var(--bad)"/>`;
  if(o.nolabel||!onV(m)){let d=[p[0]-c2[0],p[1]-c2[1]];const L=Math.hypot(...d)||1;d=[d[0]/L,d[1]/L];s+=`<text x="${(p[0]+d[0]*16).toFixed(1)}" y="${(p[1]+d[1]*16+5).toFixed(1)}" font-size="15" font-weight="900" text-anchor="middle" fill="var(--bad)">${m.l}</text>`}}
 return s+'</svg>'}
/* 기본 입체들 */
function prism(n,lab){const L=lab||'ABCDEFGHIJKL'.slice(0,2*n).split('');const P={};const rr=1.3;
 for(let i=0;i<n;i++){const t=(n===4?Math.PI/4:-Math.PI/2+Math.PI/n)+2*Math.PI*i/n;const x=rr*Math.cos(t),y=rr*Math.sin(t);P[L[i]]=[x,y,2.2];P[L[n+i]]=[x,y,0]}
 const top=L.slice(0,n),bot=L.slice(n);const F=[top.slice().reverse(),bot];for(let i=0;i<n;i++)F.push([top[i],top[(i+1)%n],bot[(i+1)%n],bot[i]]);
 return mkSolid(n===4?'직육면체':nk(n)+'각기둥',P,F)}
function cuboid(){const P={A:[0,0,2],B:[3,0,2],C:[3,2,2],D:[0,2,2],E:[0,0,0],F:[3,0,0],G:[3,2,0],H:[0,2,0]};
 return mkSolid('직육면체',P,[['A','B','C','D'],['E','F','G','H'],['A','B','F','E'],['B','C','G','F'],['C','D','H','G'],['D','A','E','H']])}
function cube(){const P={A:[0,0,2],B:[2,0,2],C:[2,2,2],D:[0,2,2],E:[0,0,0],F:[2,0,0],G:[2,2,0],H:[0,2,0]};
 return mkSolid('정육면체',P,[['A','B','C','D'],['E','F','G','H'],['A','B','F','E'],['B','C','G','F'],['C','D','H','G'],['D','A','E','H']])}
function triPrism(){const P={A:[0,0,2.2],B:[2.6,0,2.2],C:[0.9,1.8,2.2],D:[0,0,0],E:[2.6,0,0],F:[0.9,1.8,0]};
 return mkSolid('삼각기둥',P,[['A','B','C'],['D','E','F'],['A','B','E','D'],['B','C','F','E'],['C','A','D','F']])}
function pyramid(n){const L='ABCDEF'.slice(0,n).split('');const P={O:[0,0,2.4]};const rr=1.4;
 for(let i=0;i<n;i++){const t=(n===4?Math.PI/4+Math.PI:-Math.PI/2+Math.PI/n)+2*Math.PI*i/n;P[L[i]]=[rr*Math.cos(t),rr*Math.sin(t),0]}
 const F=[L];for(let i=0;i<n;i++)F.push(['O',L[i],L[(i+1)%n]]);return mkSolid(nk(n)+'각뿔',P,F)}
function frustum(n){const L='ABCDEFGHIJKL'.slice(0,2*n).split('');const P={};
 for(let i=0;i<n;i++){const t=(n===4?Math.PI/4:-Math.PI/2+Math.PI/n)+2*Math.PI*i/n;P[L[i]]=[0.7*Math.cos(t),0.7*Math.sin(t),1.6];P[L[n+i]]=[1.5*Math.cos(t),1.5*Math.sin(t),0]}
 const top=L.slice(0,n),bot=L.slice(n);const F=[top.slice().reverse(),bot];for(let i=0;i<n;i++)F.push([top[i],top[(i+1)%n],bot[(i+1)%n],bot[i]]);
 return mkSolid(nk(n)+'각뿔대',P,F)}
const SOLIDS=[{f:cuboid,lv:2},{f:triPrism,lv:2},{f:()=>prism(5),lv:3},{f:()=>prism(6),lv:3},{f:()=>pyramid(4),lv:2},{f:()=>pyramid(3),lv:2},{f:()=>frustum(4),lv:3},{f:()=>frustum(3),lv:3}];
function relsOf(S,e){const r={same:[],par:[],meet:[],skew:[]};for(const g of S.E){if(g===e)continue;r[lineRel(S.P[e.a],S.P[e.b],S.P[g.a],S.P[g.b])].push(g)}return r}
const en=e=>`모서리 ${e.a}${e.b}`;

/* ---------- 정육면체 단면 ---------- */
const CU=cube();
const CPTS=(()=>{const L=[];for(const[k,p]of Object.entries(CU.P))L.push({n:`꼭짓점 ${k}`,s:k,p});for(const e of CU.E)L.push({n:`모서리 ${e.a}${e.b}의 중점`,s:'mid',e:e.a+e.b,p:mul(add(CU.P[e.a],CU.P[e.b]),0.5)});return L})();
function cubeSection(p1,p2,p3){const n=cross(sub(p2,p1),sub(p3,p1));if(isZ(n))return null;const d=dot(n,p1);
 /* 면과 같은 평면이면 제외 */
 const nz=n.filter(v=>Math.abs(v)>1e-9).length;if(nz===1){const ax=n.findIndex(v=>Math.abs(v)>1e-9);const off=d/n[ax];if(Math.abs(off)<1e-9||Math.abs(off-2)<1e-9)return null}
 const pts=[];const addP=p=>{if(!pts.some(q=>len(sub(p,q))<1e-6))pts.push(p)};
 for(const e of CU.E){const A=CU.P[e.a],B=CU.P[e.b];const sa=dot(n,A)-d,sb=dot(n,B)-d;if(Math.abs(sa)<1e-9)addP(A);if(Math.abs(sb)<1e-9)addP(B);if(sa*sb<-1e-12){const t=sa/(sa-sb);addP(add(A,mul(sub(B,A),t)))}}
 if(pts.length<3)return null;const c=mul(pts.reduce(add,[0,0,0]),1/pts.length);const u=sub(pts[0],c),un=mul(u,1/len(u)),vn=cross(mul(n,1/len(n)),un);
 pts.sort((a,b)=>Math.atan2(dot(sub(a,c),vn),dot(sub(a,c),un))-Math.atan2(dot(sub(b,c),vn),dot(sub(b,c),un)));
 return pts}
function classify(P){const n=P.length;const sides=P.map((p,i)=>sub(P[(i+1)%n],p));const L2=sides.map(v=>Math.round(dot(v,v)*1e6)/1e6);
 const par=(a,b)=>isZ(cross(a,b));const eqL=(a,b)=>Math.abs(a-b)<1e-6;const right=(a,b)=>Math.abs(dot(a,b))<1e-6;
 const T={};
 if(n===3){const allEq=eqL(L2[0],L2[1])&&eqL(L2[1],L2[2]);const iso=eqL(L2[0],L2[1])||eqL(L2[1],L2[2])||eqL(L2[0],L2[2]);
  const ang=[0,1,2].map(i=>dot(mul(sides[(i+2)%3],-1),sides[i]));const rightT=ang.some(a=>Math.abs(a)<1e-6),obt=ang.some(a=>a< -1e-6);
  T['정삼각형']=allEq;T['이등변삼각형']=iso;T['직각삼각형']=rightT;T['둔각삼각형']=obt;T['예각삼각형']=!rightT&&!obt;
  T.best=allEq?'정삼각형':iso?'이등변삼각형':'예각삼각형'}
 if(n===4){const p1=par(sides[0],sides[2]),p2=par(sides[1],sides[3]);const trap=p1||p2,pg=p1&&p2;const rh=pg&&eqL(L2[0],L2[1]);const rc=pg&&right(sides[0],sides[1]);
  T['사다리꼴']=trap;T['평행사변형']=pg;T['마름모']=rh;T['직사각형']=rc;T['정사각형']=rh&&rc;T['평행한 변이 없는 사각형']=!trap;
  T.best=rh&&rc?'정사각형':rc?'직사각형':rh?'마름모':pg?'평행사변형':'사다리꼴'}
 if(n===5){T['오각형']=true;T['정오각형']=false;T.best='오각형'}
 if(n===6){const reg=L2.every(x=>eqL(x,L2[0]))&&sides.every((v,i)=>Math.abs(dot(v,sides[(i+1)%6])-dot(sides[0],sides[1]))<1e-6);T['육각형']=true;T['정육각형']=reg;T.best=reg?'정육각형':'육각형'}
 T.L2=L2;T.n=n;return T}
const SHAPES=['정삼각형','이등변삼각형','직각삼각형','둔각삼각형','정사각형','직사각형','마름모','평행사변형','사다리꼴','오각형','정오각형','정육각형','육각형'];
function ptName(p){const k=Object.entries(CU.P).find(([,q])=>len(sub(p,q))<1e-6);if(k)return `꼭짓점 ${k[0]}`;const m=CPTS.find(c=>c.s==='mid'&&len(sub(c.p,p))<1e-6);if(m)return m.n;
 const e=CU.E.find(e=>{const A=CU.P[e.a],B=CU.P[e.b];return isZ(cross(sub(B,A),sub(p,A)))&&dot(sub(p,A),sub(p,B))<0});return e?`모서리 ${e.a}${e.b} 위의 점`:'점'}

/* ---------- 정육면체 전개도 접기 ---------- */
const NETS=[["X...","XXXX","X..."],["X...","XXXX",".X.."],["X...","XXXX","..X."],["X...","XXXX","...X"],[".X..","XXXX",".X.."],[".X..","XXXX","..X."],
 ["XX..",".XXX",".X.."],["XX..",".XXX","..X."],["XX..",".XXX","...X"],["XX..",".XX.","..XX"],["XXX..","..XXX"]];
function foldNet(rows){const cells=[];rows.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='X')cells.push([x,y])}));
 const key=(x,y)=>x+','+y;const has=new Set(cells.map(c=>key(...c)));const fr={};const r0=cells[0];
 fr[key(...r0)]={O:[0,0,0],U:[1,0,0],V:[0,1,0],N:[0,0,1]};const q=[r0];
 while(q.length){const[x,y]=q.shift();const f=fr[key(x,y)];
  for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=key(x+dx,y+dy);if(!has.has(k)||fr[k])continue;let g;
   if(dx===1)g={O:add(f.O,f.U),U:f.N,V:f.V,N:mul(f.U,-1)};
   if(dx===-1)g={O:add(f.O,f.N),U:mul(f.N,-1),V:f.V,N:f.U};
   if(dy===1)g={O:add(f.O,f.V),U:f.U,V:f.N,N:mul(f.V,-1)};
   if(dy===-1)g={O:add(f.O,f.N),U:f.U,V:mul(f.N,-1),N:f.V};
   fr[k]=g;q.push([x+dx,y+dy])}}
 const P3={};const r=v=>v.map(a=>Math.round(a));
 for(const[x,y]of cells){const f=fr[key(x,y)];for(const[u,v]of[[0,0],[1,0],[0,1],[1,1]]){const p=r(add(add(f.O,mul(f.U,u)),mul(f.V,v)));const gk=key(x+u,y+v);if(P3[gk]&&P3[gk].join()!==p.join())throw new Error('fold mismatch');P3[gk]=p}}
 const faces=cells.map(([x,y])=>{const f=fr[key(x,y)];return {x,y,N:r(f.N),cen:add(add(f.O,mul(f.U,.5)),mul(f.V,.5))}});
 /* 격자 점 이름 */
 const gpts=Object.keys(P3).map(k=>k.split(',').map(Number)).sort((a,b)=>a[1]-b[1]||a[0]-b[0]);const names={};gpts.forEach((g,i)=>names[key(...g)]='ABCDEFGHIJKLMN'[i]);
 /* 선분(단위) */
 const segs=[];const cnt={};for(const[x,y]of cells)for(const[a,b]of[[[x,y],[x+1,y]],[[x,y+1],[x+1,y+1]],[[x,y],[x,y+1]],[[x+1,y],[x+1,y+1]]]){const k=key(...a)+'|'+key(...b);cnt[k]=(cnt[k]||0)+1;if(cnt[k]===1)segs.push({a:key(...a),b:key(...b)})}
 segs.forEach(s=>{s.bd=cnt[s.a+'|'+s.b]===1;s.p=P3[s.a];s.q=P3[s.b];s.na=names[s.a];s.nb=names[s.b];s.e3=[P3[s.a].join(),P3[s.b].join()].sort().join('|')});
 return {rows,cells,P3,names,segs,faces}}
const FOLDED=NETS.map(foldNet);
function drawNet(F,o){o=o||{};const C=44,pad=22;const W=Math.max(...F.rows.map(r=>r.length))*C+pad*2,H=F.rows.length*C+pad*2;
 let s=`<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W+40}px" role="img" aria-label="정육면체 전개도">`;
 F.faces.forEach((f,i)=>{s+=`<rect x="${pad+f.x*C}" y="${pad+f.y*C}" width="${C}" height="${C}" fill="${o.faceHi&&o.faceHi.includes(i)?'var(--priS)':'var(--card)'}" stroke="var(--ink)" stroke-width="1.5"/>`;if(o.faceText)s+=`<text x="${pad+f.x*C+C/2}" y="${pad+f.y*C+C/2+7}" font-size="20" font-weight="900" text-anchor="middle" fill="${/^[0-9]$/.test(o.faceText[i])?'var(--ink)':'var(--bad)'}">${o.faceText[i]}</text>`;if(o.faceNum)s+=`<text x="${pad+f.x*C+C/2}" y="${pad+f.y*C+C/2+7}" font-size="19" font-weight="700" text-anchor="middle" fill="var(--priT)">${CIR[i]}</text>`});
 for(const sg of o.segHi||[]){const[a,b]=[sg.a,sg.b].map(k=>k.split(',').map(Number));s+=`<line x1="${pad+a[0]*C}" y1="${pad+a[1]*C}" x2="${pad+b[0]*C}" y2="${pad+b[1]*C}" stroke="${sg.c||'var(--bad)'}" stroke-width="4"/>`}
 if(!o.nolabel)for(const[k,nm]of Object.entries(F.names)){const[x,y]=k.split(',').map(Number);const hl=o.ptHi&&o.ptHi.includes(nm);
  /* 바깥쪽으로 살짝 */let dx=0,dy=0;const cellAt=(cx,cy)=>F.cells.some(c=>c[0]===cx&&c[1]===cy);const around=[[x-1,y-1],[x,y-1],[x-1,y],[x,y]].map(c=>cellAt(...c));
  if(!around[0]&&!around[2])dx-=1;if(!around[1]&&!around[3])dx+=1;if(!around[0]&&!around[1])dy-=1;if(!around[2]&&!around[3])dy+=1;if(!dx&&!dy){const q=[[-1,-1],[1,-1],[-1,1],[1,1]][around.findIndex(v=>!v)];dx=q[0];dy=q[1]}
  s+=`<circle cx="${pad+x*C}" cy="${pad+y*C}" r="2.6" fill="${hl?'var(--bad)':'var(--ink)'}"/>`;
  s+=`<text x="${pad+x*C+dx*10}" y="${pad+y*C+dy*10+5}" font-size="13" font-weight="${hl?900:700}" text-anchor="middle" fill="${hl?'var(--bad)':'var(--mut)'}">${nm}</text>`}
 return s+'</svg>'}

/* ---------- 평면 그림 ---------- */
function shadeFig(kind,a,lab){const S=170,pad=20,W=S+pad*2;let s=`<svg viewBox="0 0 ${W} ${kind==='semi'?S/2+pad*2+30:W+22}" width="100%" style="max-width:230px" role="img" aria-label="색칠한 도형">`;const x0=pad,y0=pad,x1=pad+S,y1=pad+S;const sh='fill="var(--pri)" fill-opacity=".35"';
 if(kind==='lens')s+=`<rect x="${x0}" y="${y0}" width="${S}" height="${S}" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M${x1} ${y0} A${S} ${S} 0 0 0 ${x0} ${y1} A${S} ${S} 0 0 0 ${x1} ${y0}Z" ${sh} stroke="var(--ink)" stroke-width="1.5"/>`;
 if(kind==='corner')s+=`<path d="M${x0} ${y0} H${x1} V${y1} H${x0}Z" ${sh} stroke="var(--ink)" stroke-width="1.5"/><path d="M${x0} ${y0} V${y1} H${x1} A${S} ${S} 0 0 0 ${x0} ${y0}Z" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5"/>`;
 if(kind==='incircle')s+=`<rect x="${x0}" y="${y0}" width="${S}" height="${S}" ${sh} stroke="var(--ink)" stroke-width="1.5"/><circle cx="${x0+S/2}" cy="${y0+S/2}" r="${S/2}" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5"/>`;
 if(kind==='semi'){const yb=pad+S/2+4;s+=`<path d="M${x0} ${yb} A${S/2} ${S/2} 0 0 1 ${x1} ${yb}Z" ${sh} stroke="var(--ink)" stroke-width="1.5"/><path d="M${x0} ${yb} A${S/4} ${S/4} 0 0 1 ${x0+S/2} ${yb} A${S/4} ${S/4} 0 0 1 ${x1} ${yb}Z" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5"/>`}
 if(kind==='band'){const cx=x0+10,cy=y1-10,R1=70,R2=S-10;const t=a*Math.PI/180;const P=(r,t)=>`${(cx+r*Math.cos(t)).toFixed(1)} ${(cy-r*Math.sin(t)).toFixed(1)}`;
  s+=`<path d="M${P(R1,0)} L${P(R2,0)} A${R2} ${R2} 0 0 0 ${P(R2,t)} L${P(R1,t)} A${R1} ${R1} 0 0 1 ${P(R1,0)}Z" ${sh} stroke="var(--ink)" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="3" fill="var(--ink)"/><text x="${cx+22}" y="${cy-8}" font-size="13" fill="var(--ink)">${a}°</text>`}
 const TX=(x,y,v)=>`<text x="${x}" y="${y}" font-size="14" font-weight="700" text-anchor="middle" fill="var(--priT)">${v}</text>`;
 if(lab!==undefined){if(['lens','corner','incircle'].includes(kind))s+=TX(x0+S/2,y1+18,lab);
  if(kind==='semi')s+=`<line x1="${x0+S/2}" y1="${pad+S/2+4}" x2="${x1}" y2="${pad+S/2+4}" stroke="var(--pri)" stroke-width="2"/><circle cx="${x0+S/2}" cy="${pad+S/2+4}" r="2.5" fill="var(--ink)"/>`+TX(x0+S*3/4,pad+S/2+22,lab);
  if(kind==='band'){const cx=x0+10,cy=y1-10,R1=70,R2=S-10;s+=TX(cx+R1/2,cy+16,lab[0])+`<line x1="${cx}" y1="${cy+24}" x2="${cx+R2}" y2="${cy+24}" stroke="var(--pri)" stroke-width="1.2"/>`+TX(cx+R2/2+20,cy+38,lab[1])}}
 return s+'</svg>'}

/* ---------- 개념 ---------- */
const tbl=(h,rows)=>`<div class="scroll"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
const REG=[['정사면체','정삼각형',3,4,6,4],['정육면체','정사각형',3,6,12,8],['정팔면체','정삼각형',4,8,12,6],['정십이면체','정오각형',3,12,30,20],['정이십면체','정삼각형',5,20,30,12]];
const CUTS={
 '정육면체':{y:['정삼각형','이등변삼각형','정사각형','직사각형','사다리꼴','평행사변형','마름모','오각형','육각형','정육각형'],n:['직각삼각형','둔각삼각형','정오각형','칠각형','원','평행한 변이 없는 사각형'],
  why:{'직각삼각형':'삼각형 단면은 항상 예각삼각형이에요 (한 꼭짓점 근처 세 면을 자르므로)','둔각삼각형':'삼각형 단면은 항상 예각삼각형','정오각형':'오각형 단면에는 평행한 변이 생겨서 정오각형이 될 수 없어요','칠각형':'면이 6개라 최대 육각형까지','원':'곡면이 없어요','평행한 변이 없는 사각형':'사각형 단면은 마주 보는 두 면을 꼭 지나서 평행한 변이 생겨요'}},
 '원기둥':{y:['원','직사각형','정사각형','타원'],n:['삼각형','사다리꼴','오각형','정삼각형'],why:{'삼각형':'꼭짓점이 없어서 삼각형이 안 생겨요','사다리꼴':'회전축 포함 단면은 직사각형','오각형':'불가능','정삼각형':'불가능'}},
 '원뿔':{y:['원','타원','이등변삼각형'],n:['직사각형','정사각형','사다리꼴','원기둥 모양'],why:{'직사각형':'원뿔 단면에 직사각형은 없어요','정사각형':'불가능','사다리꼴':'사다리꼴은 원뿔대의 단면','원기둥 모양':'단면은 평면도형'}},
 '원뿔대':{y:['원','타원','사다리꼴'],n:['삼각형','직사각형','정사각형'],why:{'삼각형':'꼭짓점이 없어서 불가능 (원뿔과 달라요)','직사각형':'회전축 포함 단면은 사다리꼴','정사각형':'불가능'}},
 '구':{y:['원'],n:['타원','반원','정사각형','삼각형'],why:{'타원':'구는 어느 방향으로 잘라도 항상 원','반원':'단면 전체는 원','정사각형':'불가능','삼각형':'불가능'}},
 '정사면체':{y:['정삼각형','이등변삼각형','정사각형','직사각형','사다리꼴'],n:['오각형','육각형','원'],why:{'오각형':'면이 4개라 최대 사각형','육각형':'면이 4개라 최대 사각형','원':'곡면이 없어요'}}};
const NOTE=[
{l:'poly',t:'다각형',sum:['n각형의 대각선 개수 = n(n−3)/2 (한 꼭짓점에서 n−3개)','내각의 합 = 180°×(n−2), 외각의 합 = 항상 360°','정n각형 한 내각 = 180°×(n−2)/n, 한 외각 = 360°/n'],
 body:`<h3>대각선</h3><p>한 꼭짓점에서 그을 수 있는 대각선 <b>n−3</b>개 → 삼각형 <b>n−2</b>개로 나뉨<br>대각선 총 개수 <b>n(n−3) ÷ 2</b> (한 대각선을 두 번 세었으니 ÷2)</p>
 ${tbl(['n','3','4','5','6','7','8','9','10','12'],[['대각선',...[3,4,5,6,7,8,9,10,12].map(n=>n*(n-3)/2)],['내각의 합',...[3,4,5,6,7,8,9,10,12].map(n=>180*(n-2)+'°')]])}
 <h3>내각과 외각</h3><p>• 한 꼭짓점에서 (내각) + (외각) = 180°<br>• 삼각형의 한 외각 = 이웃하지 않는 두 내각의 합<br>• 별 모양(오각별) 꼭짓점 다섯 각의 합 = 180°</p>
 ${TIPS.top('외각의 합은 n에 상관없이 항상 360°! “한 외각”부터 구하면 계산이 쉬워요')}
 <h3>고난도 단골</h3><p>• 대각선 개수 → n 거꾸로 구하기: n(n−3)=2×(개수)<br>• 원탁에 n명, 이웃 빼고 모두 악수 = n(n−3)/2, 모두와 악수(리그전) = n(n−1)/2<br>• 한 내각 : 한 외각 = a : b → 한 외각 = 180°×b/(a+b) → n = 360 ÷ 한 외각</p>`},
{l:'circ',t:'원과 부채꼴',sum:['한 원에서 부채꼴의 호의 길이·넓이는 중심각의 크기에 정비례','현의 길이, 활꼴·삼각형 넓이는 중심각에 정비례하지 않아요','호 l = 2πr × x/360, 넓이 S = πr² × x/360 = ½rl'],
 body:`<h3>중심각과 비례</h3>${tbl(['','중심각에 정비례?'],[['호의 길이','⭕'],['부채꼴의 넓이','⭕'],['현의 길이','❌ (중심각이 같으면 길이는 같아요)'],['활꼴의 넓이','❌'],['중심과 현으로 만든 삼각형 넓이','❌']])}
 <h3>공식</h3><p>원: 둘레 2πr, 넓이 πr²<br>부채꼴(반지름 r, 중심각 x°): 호 <b>l = 2πr × x/360</b>, 넓이 <b>S = πr² × x/360</b><br>호의 길이를 알면 <b>S = ½ r l</b> · 부채꼴 둘레 = 2r + l</p>
 <h3>색칠한 부분 단골</h3><div class="fig">${shadeFig('lens')}${shadeFig('corner')}</div>
 <p>• 렌즈 모양(한 변 a 정사각형, 사분원 2개): 넓이 = (사분원 − 직각삼각형)×2 = a²(π/2 − 1), 둘레 = πa<br>• 정사각형 − 사분원: a² − πa²/4</p>`},
{l:'solid',t:'다면체',sum:['각기둥: 면 n+2, 모서리 3n, 꼭짓점 2n (옆면 직사각형)','각뿔: 면 n+1, 모서리 2n, 꼭짓점 n+1 (옆면 삼각형) · 각뿔대: 면 n+2, 모서리 3n, 꼭짓점 2n (옆면 사다리꼴)','정다면체는 5가지뿐: 정사면체·정육면체·정팔면체·정십이면체·정이십면체'],
 body:`<h3>각기둥·각뿔·각뿔대</h3>${tbl(['n각…','면','모서리','꼭짓점','옆면'],[['기둥','n+2','3n','2n','직사각형'],['뿔','n+1','2n','n+1','삼각형'],['뿔대','n+2','3n','2n','사다리꼴']])}
 <p>오일러: <b>꼭짓점 − 모서리 + 면 = 2</b> (모든 다면체)<br>각기둥과 각뿔대는 면·모서리·꼭짓점 개수가 같아요 → 옆면 모양으로 구분!</p>
 <h3>정다면체</h3>${tbl(['이름','면 모양','한 꼭짓점 면','면','모서리','꼭짓점'],REG)}
 <p>• 5가지뿐인 이유: 한 꼭짓점에 3개 이상의 면이 모이고, 모인 각의 합이 360°보다 작아야 해요<br>• 면의 중심을 이으면: 정육면체 ↔ 정팔면체, 정십이면체 ↔ 정이십면체, 정사면체 → 정사면체<br>• 모서리 = (면 수 × 한 면의 변 수) ÷ 2, 꼭짓점 = (면 수 × 한 면의 변 수) ÷ (한 꼭짓점의 면 수)</p>
 ${TIPS.top('면 모양이 정삼각형인 것은 3개(4·8·20면체) → 한 꼭짓점에 모이는 면 3·4·5개로 구분')}`},
{l:'solid',t:'회전체',sum:['직사각형 → 원기둥, 직각삼각형 → 원뿔, 사다리꼴 → 원뿔대, 반원 → 구','회전축에 수직인 평면으로 자르면 단면은 항상 원','회전축을 포함하는 평면으로 자르면 선대칭도형 (원기둥 직사각형, 원뿔 이등변삼각형, 원뿔대 등변사다리꼴, 구 원)'],
 body:`<h3>회전체</h3>${tbl(['회전시킨 도형','회전체','축 포함 단면','축 수직 단면'],[['직사각형 (한 변이 축)','원기둥','직사각형','원'],['직각삼각형 (직각을 낀 변이 축)','원뿔','이등변삼각형','원'],['사다리꼴 (두 밑변에 수직인 변이 축)','원뿔대','등변사다리꼴','원'],['반원 (지름이 축)','구','원','원']])}
 <p>• 축 포함 단면은 회전시킨 도형을 축에 대해 <b>대칭으로 붙인</b> 모양 → 넓이 = 원래 도형 넓이 × 2<br>• 도형이 축에서 떨어져 있으면 가운데가 빈 회전체 (단면이 고리 모양)</p>`},
{l:'solid',t:'단면 (평면으로 자르기)',sum:['정육면체 단면: 삼각형(예각만)·사각형·오각형·육각형 가능','정육면체로 안 되는 것: 직각·둔각삼각형, 정오각형, 칠각형 이상, 평행한 변이 없는 사각형','원뿔: 원·타원·이등변삼각형 / 원기둥: 원·타원·직사각형 / 구: 원만'],
 body:`<h3>나올 수 있는 단면 vs 없는 단면</h3>${tbl(['입체','나올 수 있어요','나올 수 없어요'],Object.entries(CUTS).map(([k,v])=>[`<b>${k}</b>`,v.y.join(', '),v.n.join(', ')]))}
 <h3>정육면체 단면의 원리</h3><p>• 자른 면 하나가 단면의 변 하나 → 면이 6개라 <b>최대 육각형</b><br>• 마주 보는 두 면을 자르면 두 변이 <b>평행</b> → 사각형 단면엔 평행한 변이 꼭 있음, 오각형엔 평행한 변 2쌍 → <b>정오각형 불가</b><br>• 삼각형 단면은 한 꼭짓점에 모인 세 면을 자른 것 → 항상 <b>예각삼각형</b> (직각·둔각 불가)</p>
 <div class="fig">${(()=>{const p=[CU.P.B,CU.P.D,CU.P.G];return drawSolid(CU,{poly:cubeSection(...p),w:170})})()}${(()=>{const m=CPTS.filter(c=>['AB','BC','CG','GH','HE','EA'].includes(c.e)||['BA','CB','GC','HG','EH','AE'].includes(c.e));return drawSolid(CU,{poly:cubeSection(m[0].p,m[1].p,m[2].p),w:170})})()}</div>
 <p class="mut" style="text-align:center">세 꼭짓점 B, D, G → 정삼각형 · 여섯 모서리의 중점 → 정육각형</p>`},
{l:'solid',t:'전개도와 꼬인 위치',sum:['전개도를 접으면 만나는 점 = 겹치는 점, 붙는 변 = 겹치는 모서리','꼬인 위치: 만나지도 않고 평행하지도 않은 두 직선 (공간에서만 생김)','전개도를 접은 정육면체에서 한 모서리와 꼬인 위치인 모서리는 항상 4개'],
 body:`<h3>전개도에서 겹치는 점</h3><p>• 정육면체 전개도 꼭짓점은 14개, 접으면 8개 → 여러 점이 한 꼭짓점으로 모여요<br>• 접는 선 끝에서 시작해 “직각으로 꺾인 곳의 두 변이 붙는다”를 따라가면 찾을 수 있어요<br>• 한 줄로 이어진 4개 면 중 1번째·3번째, 2번째·4번째가 마주 보는 면</p>
 <div class="fig">${drawNet(FOLDED[0],{faceNum:1})}</div>
 <h3>두 직선의 위치 관계 (공간)</h3>${tbl(['관계','뜻'],[['한 점에서 만난다','교점 1개'],['평행하다','한 평면 위, 만나지 않음'],['일치한다','같은 직선'],['꼬인 위치','만나지도 평행하지도 않음 → 한 평면 위에 있지 않음']])}
 <p>• 정육면체 한 모서리와 꼬인 위치인 모서리: 항상 <b>4개</b><br>• 전개도에서 따질 때는 먼저 머릿속으로 접어서 두 모서리가 정육면체의 어디에 오는지 확인해요</p>
 ${TIPS.top('꼬인 위치 찾기: 같은 면에 있거나 만나는 것, 평행한 것을 지우고 남은 것')}`}
];

/* ---------- 빠른 게임 ---------- */
const GAMES=[
 {id:'cut',label:'단면이 될까?',desc:'입체도형을 한 평면으로 자를 때 그 단면이 나올 수 있는지 빠르게 판단해요.',
  intro:`<p>• 정육면체: 삼각형은 <b>예각</b>만, 사각형엔 평행한 변이 꼭 있음, <b>정오각형·칠각형 불가</b>, 육각형까지</p><p>• 원기둥: 원·타원·직사각형 / 원뿔: 원·타원·이등변삼각형 / 원뿔대: 원·타원·사다리꼴 / 구: 원만</p><p>• 정사면체: 삼각형·사각형까지 (정사각형 가능!)</p>`,
  opts:[['y','나올 수 있어요'],['n','나올 수 없어요']],
  pool:()=>Object.entries(CUTS).flatMap(([k,v])=>[...v.y.map(s=>({p:`${k}의 단면 → ${s}`,a:'y',why:`${k}의 단면으로 ${s} 가능`})),...v.n.map(s=>({p:`${k}의 단면 → ${s}`,a:'n',why:(v.why[s]||`${k}로는 불가능`)}))])},
 {id:'reg',label:'정다면체 맞히기',desc:'특징을 보고 어떤 정다면체인지 골라요.',
  intro:`<p>${REG.map(r=>`${r[0]}: ${r[1]}, 한 꼭짓점 ${r[2]}면, 면 ${r[3]} · 모서리 ${r[4]} · 꼭짓점 ${r[5]}`).join('<br>')}</p>`,
  opts:REG.map(r=>[r[0],r[0]]),
  pool:()=>REG.flatMap(r=>[{p:`면이 ${r[3]}개`,a:r[0]},{p:`꼭짓점이 ${r[5]}개`,a:r[0]},{p:`면 모양 ${r[1]}, 한 꼭짓점에 ${r[2]}개의 면`,a:r[0]}].map(x=>({...x,why:`${r[0]}: ${r[1]}, 한 꼭짓점 ${r[2]}면, 면 ${r[3]}, 모서리 ${r[4]}, 꼭짓점 ${r[5]}`}))).concat([{p:'모서리가 30개이고 면이 정오각형',a:'정십이면체',why:'모서리 30개는 정십이면체·정이십면체'},{p:'모서리가 30개이고 면이 정삼각형',a:'정이십면체',why:'모서리 30개 중 정삼각형 면은 정이십면체'},{p:'모서리가 12개이고 면이 정삼각형',a:'정팔면체',why:'모서리 12개 중 정삼각형 면은 정팔면체'},{p:'모서리가 12개이고 면이 정사각형',a:'정육면체',why:'정육면체'}])},
 {id:'kind',label:'기둥·뿔·뿔대',desc:'개수를 보고 어떤 입체인지 골라요. (n은 알아서!)',
  intro:`<p>• 각기둥: 면 n+2, 모서리 3n, 꼭짓점 2n, 옆면 직사각형<br>• 각뿔: 면 n+1, 모서리 2n, 꼭짓점 n+1, 옆면 삼각형<br>• 각뿔대: 면 n+2, 모서리 3n, 꼭짓점 2n, 옆면 사다리꼴</p>`,
  opts:[['p','각기둥'],['y','각뿔'],['f','각뿔대']],
  pool:()=>{const o=[];for(let n=3;n<=8;n++){o.push({p:`꼭짓점 ${n+1}개, 모서리 ${2*n}개`,a:'y',why:`${nk(n)}각뿔: 꼭짓점 n+1, 모서리 2n`});o.push({p:`옆면이 사다리꼴, 모서리 ${3*n}개`,a:'f',why:`${nk(n)}각뿔대`});o.push({p:`옆면이 직사각형, 꼭짓점 ${2*n}개`,a:'p',why:`${nk(n)}각기둥`});o.push({p:`두 밑면이 합동이고 평행, 면 ${n+2}개`,a:'p',why:`${nk(n)}각기둥 (뿔대는 밑면 크기가 달라요)`})}return o}},
 {id:'rot',label:'회전체 맞히기',desc:'평면도형을 회전시키면 어떤 입체가 되는지 골라요.',
  intro:`<p>직사각형 → 원기둥, 직각삼각형 → 원뿔, 사다리꼴 → 원뿔대, 반원 → 구</p>`,
  opts:[['c','원기둥'],['k','원뿔'],['t','원뿔대'],['s','구']],
  pool:()=>[['직사각형을 한 변을 축으로','c'],['직각삼각형을 직각을 낀 한 변을 축으로','k'],['사다리꼴(두 밑변에 수직인 변이 있는)을 그 변을 축으로','t'],['반원을 지름을 축으로','s'],['회전축 포함 단면이 직사각형','c'],['회전축 포함 단면이 이등변삼각형','k'],['회전축 포함 단면이 등변사다리꼴','t'],['어느 방향으로 잘라도 단면이 원','s'],['이등변삼각형을 밑변의 수직이등분선을 축으로','k'],['원을 지름을 축으로','s']].map(([p,a])=>({p,a,why:{c:'원기둥',k:'원뿔',t:'원뿔대',s:'구'}[a]}))}
];

/* ---------- 문제 생성기 ---------- */
const GEN={};
/* 다각형 */
GEN.diag=()=>{const n=rint(4,15);const m=rint(0,2);
 if(m===0)return numIn(`${nk(n)}각형의 대각선의 총 개수는?`,n*(n-3)/2,[n*(n-3),n*(n-2)/2,(n-3),n*(n-1)/2],'개','diag',{steps:[`n(n−3) ÷ 2 = ${n}×${n-3} ÷ 2 = ${n*(n-3)/2}`],rules:['한 꼭짓점에서 n−3개, 두 번 세었으니 ÷2']});
 if(m===1)return numIn(`${nk(n)}각형의 한 꼭짓점에서 그을 수 있는 대각선의 개수는?`,n-3,[n-2,n-1,n,n*(n-3)/2],'개','diag',{steps:[`자기 자신과 이웃한 두 꼭짓점을 빼면 ${n}−3 = ${n-3}`]});
 return numIn(`${nk(n)}각형의 한 꼭짓점에서 대각선을 모두 그으면 몇 개의 삼각형으로 나뉠까요?`,n-2,[n-3,n-1,n,2*n],'개','diag',{steps:[`n−2 = ${n-2}`],rules:['삼각형 n−2개 → 내각의 합 180°×(n−2)']})};
GEN.diagrev=()=>{const n=rint(6,20);const D=n*(n-3)/2;const m=rint(0,1);
 if(m)return numIn(`대각선의 총 개수가 ${D}개인 다각형의 꼭짓점은 몇 개일까요?`,n,[n-1,n+1,D/n|0,n+3],'개','diagrev',{steps:[`n(n−3)/2 = ${D} → n(n−3) = ${2*D}`,`연속하지 않은 두 수의 곱: ${n} × ${n-3} = ${2*D}`,`n = ${n}`]});
 return numIn(`대각선의 총 개수가 ${D}개인 다각형의 내각의 크기의 합은?`,180*(n-2),[180*n,180*(n-3),180*(n-1),360*(n-2)],'°','diagrev',{steps:[`n(n−3) = ${2*D} → n = ${n}`,`180° × (${n}−2) = ${180*(n-2)}°`]})};
GEN.angsum=()=>{const n=rint(5,20);const m=rint(0,3);
 if(m===0)return numIn(`${nk(n)}각형의 내각의 크기의 합은?`,180*(n-2),[180*n,180*(n-1),180*(n-3),360*n],'°','angsum',{steps:[`180° × (${n}−2) = ${180*(n-2)}°`]});
 if(m===1)return numIn(`내각의 크기의 합이 ${180*(n-2)}°인 다각형은 몇 각형일까요?`,n,[n-2,n+2,n-1,n+1],'각형','angsum',{steps:[`180 × (n−2) = ${180*(n-2)} → n−2 = ${n-2} → n = ${n}`]});
 if(m===2)return numIn(`${nk(n)}각형의 외각의 크기의 합은?`,360,[180*(n-2),180,360*n/2|0,180*n],'°','angsum',{steps:['외각의 합은 모든 다각형에서 360°'],rules:['n과 상관없이 360°']});
 return numIn(`내각의 합과 외각의 합을 더했더니 ${180*n}°였어요. 이 다각형의 대각선은 몇 개일까요?`,n*(n-3)/2,[n*(n-3),(n-2)*(n-5)/2,n-3,(n+2)*(n-1)/2],'개','angsum',{lv:3,steps:[`180(n−2) + 360 = 180n = ${180*n} → n = ${n}`,`대각선 ${n}×${n-3}÷2 = ${n*(n-3)/2}`]})};
GEN.regang=()=>{const n=pick([5,6,8,9,10,12,15,18,20,24,30,36]);const m=rint(0,2);
 if(m===0)return numIn(`정${nk(n)}각형의 한 내각의 크기는?`,180*(n-2)/n,[360/n,180*(n-2),180-180/n,180*n/(n+2)].map(x=>Math.round(x)),'°','regang',{steps:[`한 외각 = 360° ÷ ${n} = ${360/n}°`,`한 내각 = 180° − ${360/n}° = ${180*(n-2)/n}°`]});
 if(m===1)return numIn(`한 외각의 크기가 ${360/n}°인 정다각형은 몇 각형일까요?`,n,[n-2,n+2,180/(360/n)|0,n*2],'각형','regang',{steps:[`360° ÷ ${360/n}° = ${n}`]});
 return numIn(`한 내각의 크기가 ${180*(n-2)/n}°인 정다각형의 대각선은 모두 몇 개일까요?`,n*(n-3)/2,[n*(n-3),n-3,(n-1)*(n-4)/2,n*(n-1)/2],'개','regang',{steps:[`한 외각 = 180° − ${180*(n-2)/n}° = ${360/n}°`,`n = 360 ÷ ${360/n} = ${n}`,`대각선 = ${n}×${n-3}÷2 = ${n*(n-3)/2}`]})};
GEN.ratio=()=>{const n=pick([5,6,8,9,10,12,14,18,20]);const g=gcd(n-2,2);const a=(n-2)/g,b=2/g;const m=rint(0,1);
 const st=[`한 외각 = 180° × ${b}/(${a}+${b}) = ${360/n}°`,`n = 360 ÷ ${360/n} = ${n}`];
 if(m)return numIn(`한 내각과 한 외각의 크기의 비가 ${a} : ${b}인 정다각형의 대각선의 개수는?`,n*(n-3)/2,[n*(n-3),(n+1)*(n-2)/2,(n-1)*(n-4)/2,n],'개','ratio',{steps:[...st,`대각선 = ${n*(n-3)/2}`],rules:['내각 + 외각 = 180°를 비로 나누기']});
 return numIn(`한 내각과 한 외각의 크기의 비가 ${a} : ${b}인 정다각형의 내각의 합은?`,180*(n-2),[180*n,180*(n-3),360*(n-2)],'°','ratio',{steps:[...st,`180° × ${n-2} = ${180*(n-2)}°`]})};
GEN.hand=()=>{const m=rint(0,3);
 if(m===0){const n=rint(8,16);const v=n*(n-5)/2;return numIn(`${n}명이 원탁에 둘러앉아, 바로 옆 사람과 그 옆 사람(양쪽으로 두 명씩)을 제외한 모든 사람과 한 번씩 악수를 했어요. 악수는 모두 몇 번일까요?`,v,[n*(n-3)/2,n*(n-4)/2|0,n*(n-5),n*(n-1)/2].filter(x=>x!==v),'번','hand',{steps:[`한 사람이 악수하는 사람 = ${n} − 1(자기) − 4(양옆 두 명씩) = ${n-5}명`,`${n} × ${n-5}번이면 같은 악수를 두 번 센 것 → ÷ 2`,`${n} × ${n-5} ÷ 2 = ${v}번`]})}
 if(m===1){const g=pick([2,3,4]);const t=pick([4,5,6]);const top=2;const fin=g*top;const v=g*t*(t-1)/2+fin*(fin-1)/2;return numIn(`${g*t}개 팀을 ${t}팀씩 ${g}개 조로 나누어 조별로 리그전을 하고, 각 조 상위 ${top}팀이 모여 다시 리그전을 해요. 경기는 모두 몇 번일까요?`,v,[g*t*(t-1)/2,(g*t)*(g*t-1)/2,v-fin*(fin-1)/2+fin,g*t*(t-1)+fin*(fin-1)].filter(x=>x!==v),'번','hand',{steps:[`조별 리그: 한 조 ${t}×${t-1}÷2 = ${t*(t-1)/2}번 × ${g}개 조 = ${g*t*(t-1)/2}번`,`본선: ${fin}팀 리그 ${fin}×${fin-1}÷2 = ${fin*(fin-1)/2}번`,`합 ${v}번`]})}
 if(m===2){const n=rint(8,20);const N=n*(n-1)/2;return numIn(`어느 대회에서 참가한 팀끼리 서로 한 번씩 경기(리그전)를 했더니 경기 수가 모두 ${N}번이었어요. 참가한 팀은 몇 팀일까요?`,n,[n+1,n-1,2*n,N/n|0].filter(x=>x!==n),'팀','hand',{steps:['팀 수를 n이라 하면 경기 수 = n(n − 1) ÷ 2',`n(n − 1) = ${2*N}`,`연속하는 두 수의 곱 → ${n} × ${n-1} = ${2*N} → n = ${n}`]})}
 const n=rint(7,18);const d=n*(n-3)/2-n;return numIn(`대각선의 개수가 변의 개수보다 ${d}개 많은 다각형의 내각의 크기의 합은?`,180*(n-2),[180*n,180*(n-3),180*(n-1),360*(n-2)].filter(x=>x!==180*(n-2)),'°','hand',{steps:[`n(n − 3)/2 − n = ${d} → n(n − 3) − 2n = ${2*d} → n(n − 5) = ${2*d}`,`다섯 차이 나는 두 수의 곱 → ${n} × ${n-5} → n = ${n}`,`내각의 합 = 180° × ${n-2} = ${180*(n-2)}°`]})};
function starLab(n,k,labs){const R=85,cx=100,cy=102;const P=i=>{const t=-Math.PI/2+2*Math.PI*i/n;return [cx+R*Math.cos(t),cy+R*Math.sin(t)]};let d='',j=0;for(let i=0;i<=n;i++){const p=P(j);d+=(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1);j=(j+k)%n}
 const T=labs.map((l,i)=>{const t=-Math.PI/2+2*Math.PI*i/n;return `<text x="${(cx+66*Math.cos(t)).toFixed(1)}" y="${(cy+4+66*Math.sin(t)).toFixed(1)}" font-size="12" font-weight="700" text-anchor="middle" fill="var(--priT)">${l}</text>`}).join('');
 return `<svg viewBox="0 0 200 195" width="100%" style="max-width:220px" role="img" aria-label="별 모양"><path d="${d}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>${T}</svg>`}
GEN.star=()=>{const m=rint(0,2);
 if(m===0){for(let g=0;g<300;g++){const s=Array.from({length:6},()=>rint(45,100));const x=540-s.reduce((a,b)=>a+b,0);if(x<30||x>110)continue;return numIn('그림은 원 위의 7개의 점을 한 칸씩 건너뛰며 이어 만든 별 모양이에요. ∠x의 크기는? (그림의 각은 실제 크기와 다를 수 있어요.)',x,[180-s.reduce((a,b)=>a+b,0)+360,360-s.reduce((a,b)=>a+b,0)+180,x+180,x-180].filter(v=>v>0&&v!==x),'°','star',{fig:starLab(7,2,['x',...s.map(v=>v+'°')]),steps:['7개 점에서 한 칸 건너(2번째 점)씩 이은 별: 따라 걸으면 원을 2바퀴 돌아요','꺾는 각의 합 = 360° × 2 = 720° → 꼭짓점 각의 합 = 180° × 7 − 720° = 540°',`x = 540° − (${s.join(' + ')})° = ${x}°`],rules:['n개 점, k번째씩 이은 별 → 꼭짓점 각의 합 = 180° × (n − 2k)']})}}
 if(m===1){for(let g=0;g<300;g++){const s=Array.from({length:3},()=>rint(20,45));const r=180-s.reduce((a,b)=>a+b,0);if(r%3)continue;const x=r/3;if(x<10||2*x>70)continue;return numIn('그림과 같은 별 모양에서 ∠x의 크기는?',x,[r,r/2,2*x,180-x].filter(v=>Number.isInteger(v)&&v!==x),'°','star',{fig:starLab(5,2,['x',s[0]+'°',s[1]+'°','2x',s[2]+'°']),steps:['오각별 다섯 꼭짓점 각의 합 = 180°',`x + 2x + ${s.join(' + ')} = 180 → 3x = ${r}`,`x = ${x}°`]})}}
 for(let g=0;g<300;g++){const s=Array.from({length:6},()=>rint(15,35));const x=180-s.reduce((a,b)=>a+b,0);if(x<12||x>40)continue;return numIn('그림은 원 위의 7개의 점을 두 칸씩 건너뛰며(3번째 점과) 이어 만든 별 모양이에요. ∠x의 크기는? (그림의 각은 실제 크기와 다를 수 있어요.)',x,[540-s.reduce((a,b)=>a+b,0),360-s.reduce((a,b)=>a+b,0),x+180].filter(v=>v>0&&v!==x),'°','star',{fig:starLab(7,3,['x',...s.map(v=>v+'°')]),steps:['3번째 점씩 이으면 원을 3바퀴 돌아요 → 꺾는 각의 합 360° × 3 = 1080°','꼭짓점 각의 합 = 180° × 7 − 1080° = 180°',`x = 180° − (${s.join(' + ')})° = ${x}°`]})}};
GEN.ext=()=>{const A=rint(30,80),B=rint(30,80);const m=rint(0,1);
 if(m)return numIn(`삼각형 ABC에서 ∠A = ${A}°, ∠B = ${B}°일 때, ∠C의 외각의 크기는?`,A+B,[180-A-B,180-A,180-B,360-A-B],'°','ext',{steps:[`한 외각 = 이웃하지 않는 두 내각의 합 = ${A}° + ${B}° = ${A+B}°`]});
 return numIn(`삼각형 ABC에서 ∠C의 외각이 ${A+B}°, ∠A = ${A}°일 때 ∠B의 크기는?`,B,[180-A-B,A+B-90<1?B+10:A+B-90,180-(A+B),B+A].map(v=>Math.max(1,v)),'°','ext',{steps:[`외각 = ∠A + ∠B → ${A+B} = ${A} + ∠B → ∠B = ${B}°`]})};
/* 원과 부채꼴 */
function secNums(){for(let t=0;t<100;t++){const r=pick([2,3,4,5,6,8,9,10,12]);const x=pick([30,36,40,45,60,72,90,120,135,150,180,210,240,270,300]);const l=2*r*x/360,S=r*r*x/360;if(Number.isInteger(l)&&Number.isInteger(S))return{r,x,l,S}}return{r:6,x:60,l:2,S:6}}
GEN.sec=()=>{const{r,x,l,S}=secNums();const m=rint(0,4);
 if(m===0)return numIn(`반지름 ${r}cm, 중심각 ${x}°인 부채꼴의 호의 길이는?`,piStr(l,0),[piStr(S,0),piStr(2*l,0),piStr(l,2*r),piStr(r*x/90,0)],' cm','sec',{alt:piAlt(l,0),steps:[`2π × ${r} × ${x}/360 = ${piStr(l,0)} cm`]});
 if(m===1)return numIn(`반지름 ${r}cm, 중심각 ${x}°인 부채꼴의 넓이는?`,piStr(S,0),[piStr(l,0),piStr(2*S,0),piStr(S*2+1,0),piStr(r*r,0)],' cm²','sec',{alt:piAlt(S,0),steps:[`π × ${r}² × ${x}/360 = ${piStr(S,0)} cm²`]});
 if(m===2)return numIn(`반지름 ${r}cm, 중심각 ${x}°인 부채꼴의 둘레의 길이는?`,piStr(l,2*r),[piStr(l,0),piStr(l,r),piStr(2*l,2*r),piStr(S,2*r)],' cm','sec',{lv:2,alt:piAlt(l,2*r),steps:[`호 = ${piStr(l,0)}`,`둘레 = 호 + 반지름 2개 = ${piStr(l,2*r)} cm`],rules:['부채꼴 둘레 = 2r + l (반지름 두 개 빼먹지 않기!)']});
 if(m===3)return numIn(`반지름이 ${r}cm이고 호의 길이가 ${piStr(l,0)}cm인 부채꼴의 중심각은?`,x,[x/2,x*2,180-x>0?180-x:x+30,x+30],'°','sec',{lv:2,steps:[`2π × ${r} × x/360 = ${l}π`,`x = ${l} × 360 ÷ ${2*r} = ${x}°`]});
 return numIn(`반지름이 ${r}cm이고 호의 길이가 ${piStr(l,0)}cm인 부채꼴의 넓이는?`,piStr(S,0),[piStr(r*l,0),piStr(l,0),piStr(S*2,0),piStr(S+r,0)],' cm²','sec',{lv:2,alt:piAlt(S,0),steps:['S = ½ × r × l',`½ × ${r} × ${l}π = ${piStr(S,0)} cm²`]})};
GEN.prop=()=>{const T=[['호의 길이','중심각에 정비례해요'],['부채꼴의 넓이','중심각에 정비례해요'],['중심각의 크기가 같은 두 부채꼴의 호의 길이','같아요'],['중심각의 크기가 같은 두 현의 길이','같아요']];const F=[['현의 길이','정비례하지 않아요 (중심각 2배여도 현은 2배보다 짧아요)'],['활꼴의 넓이','정비례하지 않아요'],['중심과 현의 양 끝을 이은 삼각형의 넓이','정비례하지 않아요'],['현의 길이와 호의 길이','정비례 관계가 아니에요']];
 if(rint(0,1))return single('한 원에서 중심각의 크기에 정비례하는 것은?',R(pick(T.slice(0,2))[0],'중심각에 정비례'),shuf(F).slice(0,4).map(([s,w])=>W(s,w)),'prop',{rules:['정비례 ⭕: 호의 길이, 부채꼴 넓이','정비례 ❌: 현의 길이, 활꼴·삼각형 넓이']});
 const xs=rint(2,4);const a=pick([20,30,40]);const L=pick([3,4,5,6]);
 return numIn(`한 원에서 중심각이 ${a}°인 부채꼴의 호의 길이가 ${L}cm일 때, 중심각이 ${a*xs}°인 부채꼴의 호의 길이는?`,L*xs,[L*xs*xs,L+xs,L*(xs+1),L*2],' cm','prop',{steps:[`중심각이 ${xs}배 → 호의 길이도 ${xs}배`,`${L} × ${xs} = ${L*xs} cm`]})};
GEN.shade=()=>{const k=pick(['lens2','corner4','incsq','arb','band']);let q,steps,ans,cands,alt,perim=rint(0,1),unit,farg=0,flab;
 if(k==='lens2'){const a=pick([2,4,6,8]);if(perim){ans=piStr(2*a,0);cands=[piStr(a,0),piStr(4*a,0),piStr(2*a,4*a),piStr(a,4*a)];steps=['정사각형 2개에 각각 렌즈 모양 1개씩',`렌즈 하나의 둘레 = 사분원 호 2개 = 2 × 2π × ${a} × 90/360 = ${piStr(a,0)}`,`2개 → ${piStr(2*a,0)}`];alt=piAlt(2*a,0)}else{ans=piStr(a*a,-2*a*a);cands=[piStr(a*a/2,-a*a),piStr(a*a,0),piStr(2*a*a,-2*a*a),piStr(a*a,-a*a)];steps=[`렌즈 하나 = (사분원 − 직각삼각형) × 2 = (${piStr(a*a/4,0)} − ${a*a/2}) × 2 = ${piStr(a*a/2,-a*a)}`,`정사각형 2개 → 렌즈 2개 = ${piStr(a*a,-2*a*a)}`];alt=piAlt(a*a,-2*a*a)}
  flab=`${a}cm`;q=`가로 ${2*a}cm, 세로 ${a}cm인 직사각형을 한 변이 ${a}cm인 정사각형 2개로 나누고, 각 정사각형 안에 마주 보는 두 꼭짓점을 중심으로 하는 사분원을 그렸어요. 색칠한 렌즈 모양 2개의 ${perim?'둘레의 길이의 합':'넓이의 합'}은?`}
 if(k==='corner4'){const a=pick([4,8,12]);const r=a/2;if(perim){ans=piStr(a,0);cands=[piStr(a/2,0),piStr(2*a,0),piStr(a,4*a),piStr(a,2*a)];steps=[`네 꼭짓점의 사분원 반지름 = ${r}`,`사분원 호 4개 = 원 1개의 둘레 = 2π × ${r} = ${piStr(a,0)}`,'정사각형의 변은 모두 사분원에 덮여서 둘레에 없어요 (함정!)'];alt=piAlt(a,0)}else{ans=piStr(-r*r,a*a);cands=[piStr(-r*r/4,a*a),piStr(-a*a,a*a),piStr(r*r,0),piStr(-r*r,2*a*a)];steps=[`사분원 4개 = 반지름 ${r}인 원 1개 = ${piStr(r*r,0)}`,`${a*a} − ${piStr(r*r,0)}`];alt=piAlt(-r*r,a*a)}
  flab=`${a}cm`;q=`한 변이 ${a}cm인 정사각형의 네 꼭짓점을 각각 중심으로 하고 반지름이 ${r}cm인 사분원을 정사각형 안쪽으로 그렸어요. 사분원을 뺀 가운데 부분의 ${perim?'둘레의 길이':'넓이'}는?`}
 if(k==='incsq'){const r=pick([2,3,4,5,6]);perim=0;ans=piStr(r*r,-2*r*r);cands=[piStr(r*r,-r*r),piStr(r*r,-4*r*r),piStr(4*r*r,0).replace(/π/,'')+'',piStr(r*r/2,-r*r)];steps=[`원 넓이 π × ${r}² = ${piStr(r*r,0)}`,`원에 꼭 맞는 정사각형은 대각선 = 지름 ${2*r} → 넓이 = 대각선 × 대각선 ÷ 2 = ${2*r*r}`,`${piStr(r*r,0)} − ${2*r*r}`];alt=piAlt(r*r,-2*r*r);
  flab=`${r}cm`;q=`반지름이 ${r}cm인 원 안에 네 꼭짓점이 모두 원 위에 있는 정사각형을 그렸어요. 원에서 정사각형을 뺀 부분의 넓이는?`}
 if(k==='arb'){let a,b;do{a=pick([2,4,6,8]);b=pick([2,4,6,8,10])}while(a===b);if(perim){ans=piStr(a+b,0);cands=[piStr((a+b)/2,0),piStr(2*(a+b),0),piStr(a+b,a+b),piStr(a,0)];steps=[`큰 반원 호 = π × ${a+b} ÷ 2 = ${piStr((a+b)/2,0)}`,`작은 반원 호 = π × ${a}÷2 + π × ${b}÷2 = ${piStr((a+b)/2,0)}`,`합 = ${piStr(a+b,0)} (작은 반원 크기가 달라도 큰 호와 같아요)`];alt=piAlt(a+b,0)}else{const v=a*b/4;ans=piStr(v,0);cands=[piStr(v*2,0),piStr((a+b)**2/8,0),piStr(v/2,0),piStr((a*a+b*b)/8,0)];steps=[`큰 반원 = π × (${(a+b)/2})² ÷ 2 = ${piStr((a+b)**2/8,0)}`,`작은 반원 = π × (${a/2})² ÷ 2 + π × (${b/2})² ÷ 2 = ${piStr((a*a+b*b)/8,0)}`,`차 = ${piStr(v,0)}`];alt=piAlt(v,0)}
  flab=`${a+b}cm`;q=`지름이 ${a+b}cm인 반원 안에, 지름 위에서 이어지는 지름 ${a}cm, ${b}cm인 두 반원을 그렸어요. 큰 반원에서 두 작은 반원을 뺀 부분의 ${perim?'둘레의 길이':'넓이'}는?`}
 if(k==='lens'){const a=pick([2,4,6,8,10]);if(perim){ans=piStr(a,0);cands=[piStr(2*a,0),piStr(a/2,0),piStr(a,2*a),piStr(a*a/2,0)];steps=[`호 1개 = 2π × ${a} × 90/360 = ${piStr(a/2,0)}`,`호 2개 = ${piStr(a,0)}`]}else{ans=piStr(a*a/2,-a*a);cands=[piStr(a*a/4,-a*a/2),piStr(a*a/2,0),piStr(a*a,-a*a),piStr(a*a/2,-a*a/2)];steps=[`사분원 넓이 = π×${a}²÷4 = ${piStr(a*a/4,0)}`,`직각삼각형 = ${a}×${a}÷2 = ${a*a/2}`,`(사분원 − 삼각형) × 2 = ${piStr(a*a/2,-a*a)}`]}
  flab=`${a}cm`;q=`그림은 한 변이 ${a}cm인 정사각형 안에 두 꼭짓점을 중심으로 하는 사분원을 그린 것이에요. 색칠한 부분의 ${perim?'둘레의 길이':'넓이'}는?`;alt=piAlt(...(perim?[a,0]:[a*a/2,-a*a]))}
 if(k==='corner'){const a=pick([2,4,6,8,10]);if(perim){ans=piStr(a/2,2*a);cands=[piStr(a/2,4*a),piStr(a,2*a),piStr(a/2,a),piStr(a/4,2*a)];steps=[`호 = 2π×${a}×90/360 = ${piStr(a/2,0)}`,`정사각형의 두 변 ${a}+${a} = ${2*a}`,`둘레 = ${piStr(a/2,2*a)}`];alt=piAlt(a/2,2*a)}else{ans=piStr(-a*a/4,a*a);cands=[piStr(-a*a/2,a*a),piStr(a*a/4,0),piStr(a*a/4,-a*a),piStr(-a*a/4,a*a/2)];steps=[`정사각형 ${a*a} − 사분원 π×${a}²÷4 = ${a*a} − ${piStr(a*a/4,0)}`];alt=piAlt(-a*a/4,a*a)}
  flab=`${a}cm`;q=`그림은 한 변이 ${a}cm인 정사각형에서 한 꼭짓점을 중심으로 하는 사분원을 뺀 것이에요. 색칠한 부분의 ${perim?'둘레의 길이':'넓이'}는?`}
 if(k==='incircle'){const a=pick([2,4,6,8,10,12]);perim=0;ans=piStr(-a*a/4,a*a);cands=[piStr(-a*a/2,2*a*a),piStr(-a*a/2,a*a),piStr(a*a/4,0),piStr(-a*a/4,2*a*a)];steps=[`정사각형 ${a*a}`,`원의 반지름 ${a/2} → 넓이 ${piStr(a*a/4,0)}`,`${a*a} − ${piStr(a*a/4,0)}`];alt=piAlt(-a*a/4,a*a);
  flab=`${a}cm`;q=`한 변이 ${a}cm인 정사각형 안에 꼭 맞는 원을 그렸어요. 색칠한 부분의 넓이는?`}
 if(k==='semi'){const r=pick([2,4,6,8,10]);if(perim){ans=piStr(2*r,0);cands=[piStr(r,0),piStr(3*r,0),piStr(2*r,2*r),piStr(r*r,0)];steps=[`큰 반원 호 = π × ${r} = ${piStr(r,0)}`,`작은 반원 호 2개 = π × ${r/2} × 2 = ${piStr(r,0)}`,`합 = ${piStr(2*r,0)}`];alt=piAlt(2*r,0)}else{ans=piStr(r*r/4,0);cands=[piStr(r*r/2,0),piStr(r*r/8,0),piStr(r*r,0),piStr(3*r*r/8,0)];steps=[`큰 반원 = π×${r}²÷2 = ${piStr(r*r/2,0)}`,`작은 반원 2개 = π×${r/2}²÷2×2 = ${piStr(r*r/4,0)}`,`차 = ${piStr(r*r/4,0)}`];alt=piAlt(r*r/4,0)}
  flab=`${r}cm`;q=`그림은 반지름이 ${r}cm인 반원 안에 지름이 ${r}cm인 반원 2개를 그린 것이에요. 색칠한 부분의 ${perim?'둘레의 길이':'넓이'}는?`}
 if(k==='band'){let r1,r2,x,Ar,L;for(;;){r1=pick([2,3,4,5,6]);r2=r1+pick([2,3,4,6]);x=pick([45,60,90,120]);Ar=(r2*r2-r1*r1)*x/360;L=(r1+r2)*2*x/360;if(Number.isInteger(Ar)&&Number.isInteger(L))break}farg=x;
  if(perim){ans=piStr(L,2*(r2-r1));cands=[piStr(L,0),piStr(L,r2-r1),piStr(2*r2*x/360*1,2*(r2-r1)),piStr(L*2,2*(r2-r1))];steps=[`큰 호 2π×${r2}×${x}/360, 작은 호 2π×${r1}×${x}/360 → 합 ${piStr(L,0)}`,`직선 부분 (${r2}−${r1})×2 = ${2*(r2-r1)}`,`둘레 = ${piStr(L,2*(r2-r1))}`];alt=piAlt(L,2*(r2-r1))}
  else{ans=piStr(Ar,0);cands=[piStr((r2-r1)**2*x/360||1,0),piStr(r2*r2*x/360,0),piStr(Ar*2,0),piStr(Ar+r1,0)];steps=[`큰 부채꼴 − 작은 부채꼴 = π(${r2}² − ${r1}²) × ${x}/360 = ${piStr(Ar,0)}`];alt=piAlt(Ar,0)}
  flab=[`${r1}cm`,`${r2}cm`];q=`그림은 중심이 같고 반지름이 ${r1}cm, ${r2}cm인 두 부채꼴(중심각 ${x}°)로 만든 도형이에요. 색칠한 부분의 ${perim?'둘레의 길이':'넓이'}는?`}
 unit=perim?' cm':' cm²';return numIn(q,ans,cands,unit,'shade',{fig:shadeFig(k,farg,flab),alt,steps});
};
/* 입체 */
const KINDS={p:['각기둥',n=>[n+2,3*n,2*n],'직사각형'],y:['각뿔',n=>[n+1,2*n,n+1],'삼각형'],f:['각뿔대',n=>[n+2,3*n,2*n],'사다리꼴']};
const WH=['면','모서리','꼭짓점'];
GEN.count=()=>{const k=pick(['p','y','f']);const n=rint(3,10);const w=rint(0,2);const v=KINDS[k][1](n)[w];
 return numIn(`${nk(n)}${KINDS[k][0]}의 ${WH[w]}의 개수는?`,v,['p','y','f'].map(o=>KINDS[o][1](n)[w]).concat(KINDS[k][1](n)),'개','count',{steps:[`${KINDS[k][0]}: 면 ${k==='y'?'n+1':'n+2'}, 모서리 ${k==='y'?'2n':'3n'}, 꼭짓점 ${k==='p'||k==='f'?'2n':'n+1'}`,`n = ${n} → ${WH[w]} ${v}개`]})};
GEN.polyid=()=>{const k=pick(['p','y','f']);const n=rint(3,9);const c=KINDS[k][1](n);const ws=shuf([0,1,2]).slice(0,2).sort();
 const txt=ws.map(w=>`${WH[w]} ${c[w]}개`).join(', ');const side=k==='y'?'':`, 옆면이 ${KINDS[k][2]}`;
 const ans=`${nk(n)}${KINDS[k][0]}`;const wr=[];for(const o of ['p','y','f'])for(const m of [n-1,n,n+1]){const s=`${nk(m)}${KINDS[o][0]}`;if(s!==ans&&m>=3){const cc=KINDS[o][1](m);const ok=ws.every(w=>cc[w]===c[w])&&(k==='y'||o===k||o==='y');if(!ok)wr.push(W(s,`${WH.map((h,i)=>`${h} ${cc[i]}`).join(', ')}`))}}
 return single(`${txt}${side}인 입체도형은?`,R(ans,`${WH.map((h,i)=>`${h} ${c[i]}`).join(', ')}`),shuf(wr).slice(0,4),'polyid',{rules:['각기둥과 각뿔대는 개수가 같아요 → 옆면 모양으로 구분']})};
GEN.combo=()=>{const m=rint(0,2);
 if(m===0){const n=2*rint(3,7);const e=3*n,mm=e/2;return numIn(`면이 ${n+2}개인 각기둥의 모서리의 개수와, 어떤 각뿔의 모서리의 개수가 같아요. 이 각뿔과 밑면의 모양이 같은 각뿔대의 꼭짓점의 개수는?`,2*mm,[mm+1,2*n,3*mm,mm].filter(v=>v!==2*mm),'개','combo',{steps:[`각기둥 면 n + 2 = ${n+2} → n = ${n}, 모서리 3 × ${n} = ${e}`,`각뿔 모서리 2m = ${e} → 밑면 ${mm}각형`,`${mm}각뿔대 꼭짓점 = 2 × ${mm} = ${2*mm}개`]})}
 if(m===1){const k=pick([5,6,10,15]);const E=6*k/ (k%2?1:1);const n1=E/3,m1=E/2;if(!Number.isInteger(n1))return GEN.combo();const sum=(n1+2)+(m1+1)+(n1+2);return numIn(`모서리의 개수가 모두 ${E}개인 각기둥, 각뿔, 각뿔대의 면의 개수의 합은?`,sum,[3*(E/3+2),(n1+2)*2+n1+1,sum+2,E].filter(v=>v!==sum),'개','combo',{steps:[`각기둥 3n = ${E} → 면 ${n1+2}`,`각뿔 2n = ${E} → 밑면 ${m1}각형, 면 ${m1+1} (각뿔만 n이 달라요!)`,`각뿔대 3n = ${E} → 면 ${n1+2}`,`합 = ${sum}`]})}
 const n=rint(5,12);const v=2*n,e=3*n,f=n+2;const X=e-v+f;return numIn(`(꼭짓점의 개수) × 2 = (모서리의 개수) + ${n}인 각뿔대가 있어요. 이 각뿔대의 면의 개수는?`,f,[n,f+1,n+1,2*n].filter(v2=>v2!==f),'개','combo',{steps:['n각뿔대: 꼭짓점 2n, 모서리 3n',`2n × 2 = 3n + ${n} → 4n = 3n + ${n} → n = ${n}`,`면 = n + 2 = ${f}개`]})};
GEN.euler=()=>{const k=pick(['p','y','f']);const n=rint(3,12);const c=KINDS[k][1](n);const miss=rint(0,2);const w=[0,1,2].filter(i=>i!==miss);
 const ans=c[miss];return numIn(`어떤 다면체의 ${WH[w[0]]}${w[0]===1?'가':'이'} ${c[w[0]]}개, ${WH[w[1]]}${w[1]===1?'가':'이'} ${c[w[1]]}개일 때 ${WH[miss]}의 개수는? (오일러 공식 이용)`,ans,[ans+2,ans-2,ans+1,c[w[0]]+c[w[1]]],'개','euler',{steps:['꼭짓점 − 모서리 + 면 = 2',`${miss===2?'v':c[2]} − ${miss===1?'e':c[1]} + ${miss===0?'f':c[0]} = 2 → ${ans}`]})};
GEN.reg=()=>{const r=pick(REG);const m=rint(0,3);
 if(m===0){const w=pick([[3,'면'],[4,'모서리'],[5,'꼭짓점']]);return numIn(`${r[0]}의 ${w[1]}의 개수는?`,r[w[0]],REG.map(x=>x[w[0]]).concat([r[3],r[4],r[5]]),'개','reg',{steps:[REG.map(x=>`${x[0]}: 면 ${x[3]}, 모서리 ${x[4]}, 꼭짓점 ${x[5]}`).join(' / ')]})}
 if(m===1)return single(`면의 모양이 ${r[1]}이고, 한 꼭짓점에 모인 면이 ${r[2]}개인 정다면체는?`,R(r[0],''),REG.filter(x=>x!==r).map(x=>W(x[0],`${x[1]}, 한 꼭짓점 ${x[2]}면`)),'reg');
 if(m===2){const T=['정다면체는 5가지뿐이에요','정다면체의 면은 모두 합동인 정다각형이에요','면의 모양이 정삼각형인 정다면체는 3가지예요','정육면체와 정팔면체의 모서리 수는 같아요','정십이면체와 정이십면체의 모서리 수는 같아요'];const F=[['면의 모양이 정육각형인 정다면체가 있어요','정육각형 3개만 모여도 360° → 꼭짓점이 안 만들어져요'],['정팔면체의 한 꼭짓점에 모인 면은 3개예요','4개예요'],['정이십면체의 꼭짓점은 20개예요','12개예요 (면이 20개)'],['정다면체는 6가지예요','5가지뿐'],['정십이면체의 면은 정삼각형이에요','정오각형']];
  if(rint(0,1)){const f=pick(F);return single('정다면체에 대한 설명으로 옳지 않은 것은?',{s:f[0],ok:false,why:'틀린 설명 → '+f[1],tag:'❌'},shuf(T).slice(0,4).map(t=>({s:t,ok:true,why:'옳은 설명',tag:'⭕ 옳음'})),'reg')}
  return single('정다면체에 대한 설명으로 옳은 것은?',R(pick(T),'옳은 설명'),shuf(F).slice(0,4).map(f=>W(f[0],f[1])),'reg')}
 const w=pick(REG);return numIn(`${w[0]}의 (꼭짓점의 개수) − (모서리의 개수) + (면의 개수)는?`,2,[0,1,4,w[4]],'','reg',{steps:['오일러 공식: v − e + f = 2',`${w[5]} − ${w[4]} + ${w[3]} = 2`]})};
GEN.regx=()=>{const m=rint(0,3);
 if(m===0){const it=pick([['정육면체','정팔면체'],['정팔면체','정육면체'],['정사면체','정사면체'],['정십이면체','정이십면체'],['정이십면체','정십이면체']]);
  return single(`${it[0]}의 각 면의 한가운데 점을 꼭짓점으로 하여 만든 입체도형은?`,R(it[1],`면의 수 ↔ 꼭짓점의 수가 바뀌어요 (${it[0]} 면 ${REG.find(r=>r[0]===it[0])[3]}개 → 새 입체 꼭짓점 ${REG.find(r=>r[0]===it[0])[3]}개)`),REG.filter(r=>r[0]!==it[1]).map(r=>W(r[0],`꼭짓점이 ${r[5]}개라 맞지 않아요`)),'regx',{rules:['정육면체 ↔ 정팔면체, 정십이면체 ↔ 정이십면체, 정사면체 → 정사면체']})}
 if(m===1){const base=pick([['정육면체',8,12,6,3],['정사면체',4,6,4,3],['정팔면체',6,12,8,4]]);const[nm,v,e,f,k]=base;const w=rint(0,2);const res=[f+v,e+v*k,v*k];
  return numIn(`${nm}의 각 꼭짓점 부근을 한 번씩 잘라 내어(꼭짓점에 모인 모서리들의 한가운데보다 가까운 곳에서) 새로운 입체도형을 만들었어요. 이 입체의 ${WH[w]}의 개수는?`,res[w],[res[(w+1)%3],res[(w+2)%3],[f,e,v][w],res[w]+v],'개','regx',{steps:[`꼭짓점 ${v}개마다 새 면 1개(${k}각형) → 면 ${f}+${v} = ${f+v}`,`잘린 꼭짓점마다 새 모서리 ${k}개 → 모서리 ${e}+${v*k} = ${e+v*k}`,`꼭짓점 1개가 ${k}개로 → 꼭짓점 ${v*k}`,`확인: ${v*k} − ${e+v*k} + ${f+v} = 2`]})}
 if(m===2){const r=pick(REG);const sides={정삼각형:3,정사각형:4,정오각형:5}[r[1]];const ask=rint(0,1);const val=ask?r[4]+r[5]:r[4]-r[5];
  return numIn(`어떤 정다면체의 면은 모두 ${r[1]}이고 한 꼭짓점에 ${r[2]}개의 면이 모여요. 이 정다면체의 면이 ${r[3]}개일 때, (모서리의 개수) ${ask?'+':'−'} (꼭짓점의 개수)는?`,val,[r[3]*sides+(ask?r[5]:-r[5]),r[4]+(ask?r[3]:-r[3]),val+2,r[3]*sides].filter(v=>v!==val),'','regx',{steps:[`면 ${r[3]}개 × 한 면의 변 ${sides}개 = ${r[3]*sides} → 모서리는 두 면이 함께 쓰므로 ÷ 2 = ${r[4]}`,`꼭짓점은 ${r[2]}개의 면이 함께 쓰므로 ${r[3]*sides} ÷ ${r[2]} = ${r[5]}`,`${r[4]} ${ask?'+':'−'} ${r[5]} = ${val}`,`확인: ${r[5]} − ${r[4]} + ${r[3]} = 2`]})}
 return single('정다면체가 다섯 가지뿐인 이유로 가장 알맞은 것은?',R('한 꼭짓점에 3개 이상의 면이 모이고, 그 각의 합이 360°보다 작아야 하기 때문','정삼각형 3·4·5개, 정사각형 3개, 정오각형 3개만 가능'),[W('면의 개수가 짝수여야 하기 때문','정다면체 조건이 아니에요'),W('모서리의 개수가 30개를 넘을 수 없기 때문','결과일 뿐 이유가 아니에요'),W('한 꼭짓점에 2개의 면만 모여도 되기 때문','2개로는 입체가 안 돼요'),W('정육각형으로도 만들 수 있기 때문','정육각형 3개는 360° → 평면')],'regx')};
GEN.rot=()=>{const it=pick([['직사각형을 한 변을 회전축으로','원기둥'],['직각삼각형을 직각을 낀 한 변을 회전축으로','원뿔'],['두 밑변에 수직인 변이 있는 사다리꼴을 그 변을 회전축으로','원뿔대'],['반원을 지름을 회전축으로','구']]);
 if(rint(0,1))return single(`${it[0]} 1회전 시킬 때 생기는 입체도형은?`,R(it[1],''),['원기둥','원뿔','원뿔대','구','각뿔'].filter(x=>x!==it[1]).map(x=>W(x,x==='각뿔'?'회전체가 아니에요':'')),'rot');
 return single('다음 중 회전체가 아닌 것은?',R(pick(['삼각뿔','사각기둥','정육면체','오각뿔대','정팔면체']),'다면체예요 (평면도형을 회전해서 만들 수 없어요)'),shuf(['원기둥','원뿔','원뿔대','구','반구']).slice(0,4).map(x=>W(x,'회전체예요')),'rot')};
GEN.rotsec=()=>{const m=rint(0,4);
 if(m===0){const a=rint(2,7),b=rint(3,9);return numIn(`가로 ${a}cm, 세로 ${b}cm인 직사각형을 세로를 회전축으로 1회전 시켰어요. 회전축을 포함하는 평면으로 자른 단면의 넓이는?`,2*a*b,[a*b,4*a*b,2*a+2*b],' cm²','rotsec',{steps:[`단면 = 가로 ${2*a}cm(반지름×2), 세로 ${b}cm 직사각형`,`${2*a} × ${b} = ${2*a*b}`]})}
 if(m===1){const a=rint(2,8),b=rint(3,9);return numIn(`밑변 ${a}cm, 높이 ${b}cm인 직각삼각형을 높이를 회전축으로 1회전 시켰어요. 회전축을 포함하는 평면으로 자른 단면의 넓이는?`,a*b,[a*b/2,2*a*b,a*b*3/2],' cm²','rotsec',{steps:[`단면 = 밑변 ${2*a}cm, 높이 ${b}cm인 이등변삼각형`,`${2*a} × ${b} ÷ 2 = ${a*b}`]})}
 if(m===2){const a=rint(2,5),c=a+rint(1,4),h=rint(3,8);return numIn(`윗변 ${a}cm, 아랫변 ${c}cm, 높이 ${h}cm인 사다리꼴을 두 밑변에 수직인 변을 회전축으로 1회전 시켰어요. 회전축을 포함하는 평면으로 자른 단면의 넓이는?`,(a+c)*h,[(a+c)*h/2,2*(a+c)*h,a*c*h/2],' cm²','rotsec',{steps:[`단면 = 윗변 ${2*a}, 아랫변 ${2*c}, 높이 ${h}인 사다리꼴`,`(${2*a}+${2*c}) × ${h} ÷ 2 = ${(a+c)*h}`]})}
 if(m===3){const r=rint(2,9);return numIn(`반지름이 ${r}cm인 구를 한 평면으로 자를 때, 생기는 단면 중 가장 큰 단면의 넓이는?`,piStr(r*r,0),[piStr(2*r,0),piStr(r*r*2,0),piStr(r*r/2||1,0),piStr(4*r*r,0)],' cm²','rotsec',{alt:piAlt(r*r,0),steps:['중심을 지나도록 자를 때 단면이 가장 커요',`π × ${r}² = ${piStr(r*r,0)}`]})}
 const d=rint(1,3),a=rint(2,4),b=rint(2,6);return numIn(`가로 ${a}cm, 세로 ${b}cm인 직사각형을 회전축에서 ${d}cm 떨어진 곳에(세로가 축과 평행하게) 놓고 1회전 시켰어요. 회전축에 수직인 평면으로 자른 단면의 넓이는?`,piStr((d+a)**2-d*d,0),[piStr((d+a)**2,0),piStr(a*a,0),piStr(2*a*b,0),piStr((d+a)**2+d*d,0)],' cm²','rotsec',{lv:3,alt:piAlt((d+a)**2-d*d,0),steps:[`단면 = 큰 원(반지름 ${d+a}) − 작은 원(반지름 ${d}) 모양의 고리`,`π(${(d+a)**2} − ${d*d}) = ${piStr((d+a)**2-d*d,0)}`]})};
/* 단면 */
const jos=w=>{const c=w.charCodeAt(w.length-1)-0xAC00;return c>=0&&c<11172&&c%28?'을':'를'};
GEN.cutok=()=>{const ks=Object.keys(CUTS);const k=pick(ks);const c=CUTS[k];const neg=rint(0,1);
 if(neg){if(c.y.length<4)return GEN.cutok();const bad=pick(c.n);return single(`${k}${jos(k)} 한 평면으로 자를 때 생기는 단면이 될 수 <b>없는</b> 것은?`.replace(/<\/?b>/g,'__'),{s:bad,ok:false,why:c.why[bad]||'불가능',tag:'❌'},shuf(c.y).slice(0,4).map(s=>({s,ok:true,why:'나올 수 있어요',tag:'⭕ 가능'})),'cutok',{rules:[`${k} 단면 가능: ${c.y.join(', ')}`,`불가능: ${c.n.join(', ')}`]})}
 const good=pick(c.y);return single(`${k}${jos(k)} 한 평면으로 자를 때 생기는 단면이 될 수 있는 것은?`,R(good,'나올 수 있어요'),shuf(c.n).slice(0,4).map(s=>W(s,c.why[s]||'불가능')),'cutok',{rules:[`${k} 단면 가능: ${c.y.join(', ')}`]})};
GEN.cutmulti=()=>{const c=CUTS['정육면체'];const k=rint(2,3);const Y=shuf(c.y).slice(0,k),N=shuf(c.n.filter(x=>x!=='원')).slice(0,5-k);
 const its=shuf([...Y.map(s=>({s,ok:true,why:'가능'})),...N.map(s=>({s,ok:false,why:c.why[s]}))]);its.forEach((x,i)=>x.lab=KL[i]);const right=its.filter(x=>x.ok).map(x=>x.lab).join(', ');
 const labs=its.map(x=>x.lab);const all=[right];while(all.length<5){const cc=shuf(labs).slice(0,rint(2,4)).sort((a,b)=>labs.indexOf(a)-labs.indexOf(b)).join(', ');if(!all.includes(cc))all.push(cc)}
 return {q:'정육면체를 한 평면으로 자를 때 생길 수 있는 단면의 모양만을 <보기>에서 있는 대로 고른 것은?',ctx:'<보기>\n'+its.map(x=>`${x.lab}. ${x.s}`).join('\n'),o:shuf(all),a:right,ex:its,type:'cutmulti',rules:['삼각형은 예각만, 사각형은 평행한 변 필수, 오각형(정오각형 X), 육각형까지']}};
GEN.cutaxis=()=>{const it=pick([['원기둥','직사각형'],['원뿔','이등변삼각형'],['원뿔대','사다리꼴'],['구','원']]);const perp=rint(0,1);
 const ans=perp?'원':it[1];return single(`${it[0]}를 회전축${perp?'에 수직인':'을 포함하는'} 평면으로 자를 때 생기는 단면의 모양은?`,R(ans,perp?'회전축에 수직이면 항상 원':'회전시킨 도형을 축에 대칭으로 붙인 모양'),['원','직사각형','이등변삼각형','사다리꼴','정사각형','직각삼각형'].filter(x=>x!==ans&&(perp||x!==it[1])).slice(0,4).map(x=>W(x,'')),'cutaxis')};
GEN.cubecut=()=>{for(let t=0;t<200;t++){const pts=shuf(CPTS).slice(0,3);const ps=pts.map(x=>x.p);const sec=cubeSection(...ps);if(!sec)continue;const T=classify(sec);if(!T.best)continue;
  if(T.n===3&&!T['정삼각형']&&!T['이등변삼각형']&&Math.random()<0.7)continue;
  const lb=['P','Q','R'];const desc=pts.map((x,i)=>x.s==='mid'?`${lb[i]}: ${x.n}`:`${lb[i]}: ${x.n}`).join('\n');
  const wrong=SHAPES.filter(s=>s!==T.best&&!T[s]);
  const fWrong=shuf(wrong.filter(s=>s!==T.best&&!T[s])).slice(0,4);if(fWrong.length<4)continue;
  const named=sec.map(ptName);const L2=T.L2;
  const steps=[`세 점을 지나는 평면이 정육면체와 만나는 점을 모두 찾으면 ${sec.length}개 → ${['','','','삼각형','사각형','오각형','육각형'][sec.length]}`,`꼭짓점: ${named.join(', ')}`,`각 변이 정육면체의 면 위에서 가로·세로로 몇 칸을 지나는지 비교 (한 모서리 = 2칸): ${sec.map((p,i)=>{const q=sec[(i+1)%sec.length];const d=[0,1,2].map(k=>Math.round(Math.abs(q[k]-p[k])*100)/100).filter(v=>v>1e-6).sort((a,b)=>a-b);return d.length===1?d[0]+'칸 (모서리 위)':'('+d.join(', ')+')'}).join(', ')}`,'칸 수가 같은 변 → 합동인 직각삼각형의 빗변이라 길이가 같아요'];
  if(T.n===4){steps.push(T['평행사변형']?'마주 보는 두 쌍의 변이 각각 평행 (마주 보는 면을 자름)':'한 쌍의 변만 평행')}
  steps.push(`→ ${T.best}`);
  return single('정육면체를 세 점 P, Q, R을 지나는 평면으로 자를 때 생기는 단면의 모양은?',R(T.best,'아래 풀이 참고'),fWrong.map(s=>W(s,s==='직각삼각형'||s==='둔각삼각형'?'정육면체 단면 삼각형은 항상 예각':s==='정오각형'?'정오각형은 불가능':'')),'cubecut',{ctx:desc,fig:drawSolid(CU,{marks:pts.map((x,i)=>({p:x.p,l:lb[i]})),w:200}),exfig:drawSolid(CU,{poly:sec,marks:pts.map((x,i)=>({p:x.p,l:lb[i]})),w:200}),steps})}
 return GEN.cutok()};
/* 꼬인 위치 */
GEN.skewcnt=()=>{const S=pick(SOLIDS).f();const e=pick(S.E);const r=relsOf(S,e);const m=rint(0,2);const fig=drawSolid(S,{hi:[e.a+e.b],w:200});
 if(m===0)return numIn(`그림의 ${S.name}에서 모서리 ${e.a}${e.b}와 꼬인 위치에 있는 모서리의 개수는?`,r.skew.length,[r.skew.length+1,r.skew.length+2,r.par.length,r.meet.length,Math.max(0,r.skew.length-1)],'개','skewcnt',{fig,steps:[`만나는 모서리 (연장 포함): ${r.meet.map(g=>g.a+g.b).join(', ')||'없음'}`,`평행한 모서리: ${r.par.map(g=>g.a+g.b).join(', ')||'없음'}`,`꼬인 위치: ${r.skew.map(g=>g.a+g.b).join(', ')||'없음'} → ${r.skew.length}개`],rules:S.name.includes('뿔대')?['각뿔대의 옆 모서리는 연장하면 한 점에서 만나요 → 꼬인 위치 아님']:['꼬인 위치 = 만나지도 평행하지도 않은 것']});
 if(m===1)return numIn(`그림의 ${S.name}에서 모서리 ${e.a}${e.b}와 평행한 모서리의 개수는?`,r.par.length,[r.par.length+1,r.skew.length,r.meet.length,r.par.length+2],'개','skewcnt',{fig,steps:[`평행한 모서리: ${r.par.map(g=>g.a+g.b).join(', ')||'없음'}`]});
 if(!r.skew.length)return GEN.skewcnt();const ans=pick(r.skew);const ws=shuf([...r.meet,...r.par]).slice(0,4);if(ws.length<3)return GEN.skewcnt();
 return single(`그림의 ${S.name}에서 모서리 ${e.a}${e.b}와 꼬인 위치에 있는 모서리는?`,R(en(ans),'만나지도 않고 평행하지도 않아요'),ws.map(g=>W(en(g),r.par.includes(g)?'평행해요':S.name.includes('뿔대')&&!(g.a===e.a||g.a===e.b||g.b===e.a||g.b===e.b)?'연장하면 만나요':'만나요')),'skewcnt',{fig})};
GEN.facepar=()=>{const S=pick(SOLIDS.filter(s=>s.lv===2)).f();const fi=rint(0,S.F.length-1);const f=S.F[fi];const n=S.N[fi];const fname=`면 ${f.join('')}`;
 const parE=S.E.filter(e=>{const d=sub(S.P[e.b],S.P[e.a]);return Math.abs(dot(d,n))<1e-6&&Math.abs(dot(sub(S.P[e.a],S.P[f[0]]),n))>1e-6});
 const perpE=S.E.filter(e=>isZ(cross(sub(S.P[e.b],S.P[e.a]),n)));const m=rint(0,1);const fig=drawSolid(S,{w:200});
 if(m||!perpE.length)return numIn(`그림의 ${S.name}에서 ${fname}과 평행한 모서리의 개수는?`,parE.length,[parE.length+1,parE.length+2,Math.max(0,parE.length-1),f.length],'개','facepar',{fig,steps:[`면 위에 있지 않고 면과 만나지 않는 모서리: ${parE.map(e=>e.a+e.b).join(', ')||'없음'}`]});
 return numIn(`그림의 ${S.name}에서 ${fname}과 수직인 모서리의 개수는?`,perpE.length,[perpE.length+1,perpE.length+2,parE.length,f.length],'개','facepar',{fig,steps:[`수직인 모서리: ${perpE.map(e=>e.a+e.b).join(', ')}`]})};
/* 전개도 */
GEN.netpt=()=>{const F=pick(FOLDED);const groups={};for(const[k,p]of Object.entries(F.P3)){(groups[p.join()]||(groups[p.join()]=[])).push(F.names[k])}
 const multi=Object.values(groups).filter(g=>g.length>=2);const g=pick(multi);const me=pick(g);const ans=g.filter(x=>x!==me);
 const others=shuf(Object.values(F.names).filter(x=>!g.includes(x))).slice(0,5-ans.length);
 const opts=shuf([...ans,...others]);const ex=opts.map(x=>({s:`점 ${x}`,ok:ans.includes(x),why:ans.includes(x)?'접으면 같은 꼭짓점':'다른 꼭짓점이 돼요'}));
 return {q:`전개도로 정육면체를 만들 때, 점 ${me}와 겹치는 점을 ${ans.length>1?'모두 ':''}고르면?`,o:opts.map(x=>`점 ${x}`),a:ans.length>1?ans.map(x=>`점 ${x}`):`점 ${ans[0]}`,multi:ans.length>1,ex,type:'netpt',fig:drawNet(F),exfig:drawNet(F,{ptHi:g}),steps:[`접으면 ${g.join(', ')}가 한 꼭짓점에서 만나요`],rules:['직각으로 꺾인 곳의 두 변이 붙어요 → 그 끝점끼리 겹쳐요','정육면체 한 꼭짓점에는 최대 3개의 점이 모여요']}};
GEN.netedge=()=>{const F=pick(FOLDED);const bd=F.segs.filter(s=>s.bd);const s0=pick(bd);const mate=bd.find(s=>s!==s0&&s.e3===s0.e3);
 const nm=s=>{/* 겹치는 순서대로 이름 */return s.na+s.nb};const ord=(s,m)=>{const pa=F.P3[s.a].join();return F.P3[m.a].join()===pa?m.na+m.nb:m.nb+m.na};
 const ans=`모서리 ${ord(s0,mate)}`;const wr=shuf(bd.filter(s=>s!==s0&&s!==mate)).slice(0,4).map(s=>W(`모서리 ${nm(s)}`,'붙는 모서리가 아니에요'));
 return single(`전개도로 정육면체를 만들 때, 모서리 ${s0.na}${s0.nb}와 겹치는 모서리는? (${s0.na}와 겹치는 점부터 써요)`,R(ans,`접으면 ${s0.na}${s0.nb}와 ${ord(s0,mate)}가 붙어요`),wr,'netedge',{fig:drawNet(F),exfig:drawNet(F,{segHi:[s0,mate]})})};
GEN.netface=()=>{const F=pick(FOLDED);const i=rint(0,5);const fi=F.faces[i];const j=F.faces.findIndex(f=>f.N.every((v,k)=>v===-fi.N[k]));
 return single(`전개도로 정육면체를 만들 때, 면 ${CIR[i]}과 마주 보는(평행한) 면은?`,R(`면 ${CIR[j]}`,'접으면 서로 마주 봐요'),F.faces.map((_,k)=>k).filter(k=>k!==i&&k!==j).map(k=>W(`면 ${CIR[k]}`,`면 ${CIR[i]}과 이웃해요 (수직)`)),'netface',{fig:drawNet(F,{faceNum:1,nolabel:1}),exfig:drawNet(F,{faceNum:1,nolabel:1,faceHi:[i,j]}),rules:['일렬로 붙은 면은 하나 건너 마주 봐요']})};
GEN.netskew=()=>{const F=pick(FOLDED);const sg=F.segs;const s0=pick(sg);const uniq={};sg.forEach(s=>{(uniq[s.e3]||(uniq[s.e3]=[])).push(s)});
 const rel=s=>{if(s.e3===s0.e3)return 'same';return lineRel(s0.p,s0.q,s.p,s.q)};
 const cand=Object.values(uniq).map(a=>pick(a));const skew=cand.filter(s=>rel(s)==='skew'),non=cand.filter(s=>rel(s)==='meet'||rel(s)==='par');
 if(!skew.length||non.length<4)return GEN.netskew();const neg=rint(0,1);
 if(neg){const ans=pick(non);return single(`전개도로 정육면체를 만들 때, 모서리 ${s0.na}${s0.nb}와 꼬인 위치에 있지 <b>않은</b> 모서리는?`.replace(/<\/?b>/g,'__'),{s:`모서리 ${ans.na}${ans.nb}`,ok:false,why:rel(ans)==='par'?'평행해요':'만나요',tag:'❌ 꼬인 위치 아님'},shuf(skew).slice(0,4).map(s=>({s:`모서리 ${s.na}${s.nb}`,ok:true,why:'꼬인 위치',tag:'⭕ 꼬인 위치'})),'netskew',{fig:drawNet(F),exfig:drawNet(F,{segHi:[s0,{...ans,c:'var(--ok)'}]}),rules:['정육면체 한 모서리와 꼬인 위치인 모서리는 4개']})}
 const ans=pick(skew);return single(`전개도로 정육면체를 만들 때, 모서리 ${s0.na}${s0.nb}와 꼬인 위치에 있는 모서리는?`,R(`모서리 ${ans.na}${ans.nb}`,'만나지도 평행하지도 않아요'),shuf(non).slice(0,4).map(s=>W(`모서리 ${s.na}${s.nb}`,rel(s)==='par'?'평행해요':'만나요')),'netskew',{fig:drawNet(F),exfig:drawNet(F,{segHi:[s0,{...ans,c:'var(--ok)'}]}),steps:['전개도를 머릿속으로 접어서 두 모서리가 정육면체의 어디에 오는지 확인해요','같은 면에 있거나 한 꼭짓점에서 만나면 ❌, 평행하면 ❌'],rules:['정육면체 한 모서리와 꼬인 위치인 모서리는 4개']})};

const TYPES=[['diag','대각선',"poly",1],['angsum','내각·외각의 합',"poly",1],['regang','정다각형의 각',"poly",1],['ext','삼각형 외각',"poly",1],['diagrev','대각선 개수로 거꾸로',"poly",2],['hand','악수·리그전·배수 조건',"poly",3],['ratio','내각:외각 비',"poly",3],['star','별 모양 각',"poly",3],
 ['prop','중심각과 비례',"circ",1],['sec','부채꼴 호·넓이',"circ",2],['shade','색칠한 부분',"circ",3],
 ['count','면·모서리·꼭짓점',"solid",1],['reg','정다면체',"solid",1],['rot','회전체',"solid",1],['polyid','입체 찾기',"solid",2],['euler','오일러 공식',"solid",2],['rotsec','회전체 단면 넓이',"solid",2],['combo','개수 조건 (고난도)',"solid",3],['regx','정다면체 응용',"solid",3],
 ['cutaxis','회전축과 단면',"solid",1],['cutok','나올 수 없는 단면',"solid",2],['cutmulti','단면 보기 고르기',"solid",3],['cubecut','세 점 지나는 단면',"solid",3],
 ['netface','마주 보는 면',"solid",1],['netpt','겹치는 점',"solid",2],['netedge','겹치는 모서리',"solid",2],['netskew','전개도 꼬인 위치',"solid",3]];
/* ===== 겉넓이와 부피 ===== */
const VL=(x,y,t,a)=>`<text x="${x}" y="${y}" font-size="14" font-weight="700" text-anchor="${a||'middle'}" fill="var(--priT)">${t}</text>`;
const SV=(w,h,inner,lab)=>`<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${Math.round(w*1.1)}px" role="img" aria-label="${lab||'입체도형'}">${inner}</svg>`;
const DSH='stroke-dasharray="5 4" opacity=".7"',STK='stroke="var(--ink)" stroke-width="1.8" fill="none"';
function cylFig(r,h,o){o=o||{};const cx=110,rx=70,ry=20,top=30,bot=170;let s='';
 s+=`<path d="M${cx-rx} ${top} V${bot} A${rx} ${ry} 0 0 0 ${cx+rx} ${bot} V${top}" ${STK}/><ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" ${STK}/><path d="M${cx-rx} ${bot} A${rx} ${ry} 0 0 1 ${cx+rx} ${bot}" ${STK} ${DSH}/>`;
 if(o.hole){const k=o.hole;s+=`<ellipse cx="${cx}" cy="${top}" rx="${rx*k}" ry="${ry*k}" ${STK}/><path d="M${cx-rx*k} ${top} V${bot}" ${STK} ${DSH}/><path d="M${cx+rx*k} ${top} V${bot}" ${STK} ${DSH}/>`+`<line x1="${cx}" y1="${top}" x2="${cx-rx*k}" y2="${top}" stroke="var(--bad)" stroke-width="1.6"/>`+VL(cx-rx*k/2,top+16,o.rin)}
 s+=`<line x1="${cx}" y1="${top}" x2="${cx+rx}" y2="${top}" stroke="var(--pri)" stroke-width="1.6"/><circle cx="${cx}" cy="${top}" r="2.5" fill="var(--ink)"/>`+VL(cx+rx/2+(o.hole?10:0),top-(o.hole?ry+4:6),r)+VL(cx+rx+8,(top+bot)/2+5,h,'start');
 return SV(240,200,s,'원기둥')}
function coneFig(r,h,l){const cx=110,rx=72,ry=20,ap=22,bot=170;let s=`<path d="M${cx-rx} ${bot} L${cx} ${ap} L${cx+rx} ${bot} A${rx} ${ry} 0 0 1 ${cx-rx} ${bot}" ${STK}/><path d="M${cx-rx} ${bot} A${rx} ${ry} 0 0 1 ${cx+rx} ${bot}" ${STK} ${DSH}/>`;
 if(h)s+=`<line x1="${cx}" y1="${ap}" x2="${cx}" y2="${bot}" stroke="var(--pri)" stroke-width="1.6" stroke-dasharray="4 3"/>`+VL(cx-6,(ap+bot)/2+5,h,'end');
 s+=`<line x1="${cx}" y1="${bot}" x2="${cx+rx}" y2="${bot}" stroke="var(--pri)" stroke-width="1.6"/><circle cx="${cx}" cy="${bot}" r="2.5" fill="var(--ink)"/>`+VL(cx+rx/2,bot-6,r);
 if(l)s+=VL(cx+rx/2+14,(ap+bot)/2,l,'start');return SV(240,200,s,'원뿔')}
function frustFig(r1,r2,h){const cx=110,top=40,bot=170;const R1=35,R2=75;let s=`<ellipse cx="${cx}" cy="${top}" rx="${R1}" ry="10" ${STK}/><path d="M${cx-R1} ${top} L${cx-R2} ${bot} A${R2} 20 0 0 0 ${cx+R2} ${bot} L${cx+R1} ${top}" ${STK}/><path d="M${cx-R2} ${bot} A${R2} 20 0 0 1 ${cx+R2} ${bot}" ${STK} ${DSH}/>`;
 s+=`<line x1="${cx}" y1="${top}" x2="${cx+R1}" y2="${top}" stroke="var(--pri)"/><line x1="${cx}" y1="${bot}" x2="${cx+R2}" y2="${bot}" stroke="var(--pri)"/><line x1="${cx}" y1="${top}" x2="${cx}" y2="${bot}" stroke="var(--pri)" stroke-dasharray="4 3"/>`+VL(cx+R1/2,top-14,r1)+VL(cx+R2/2,bot-6,r2)+VL(cx-6,(top+bot)/2,h,'end');
 return SV(240,200,s,'원뿔대')}
function sphFig(r,hemi){const cx=110,cy=hemi?130:105,R=80;let s=hemi?`<path d="M${cx-R} ${cy} A${R} ${R} 0 0 1 ${cx+R} ${cy}" ${STK}/><ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="20" ${STK}/>`:`<circle cx="${cx}" cy="${cy}" r="${R}" ${STK}/><path d="M${cx-R} ${cy} A${R} 20 0 0 0 ${cx+R} ${cy}" ${STK}/><path d="M${cx-R} ${cy} A${R} 20 0 0 1 ${cx+R} ${cy}" ${STK} ${DSH}/>`;
 s+=`<line x1="${cx}" y1="${cy}" x2="${cx+R}" y2="${cy}" stroke="var(--pri)" stroke-width="1.6"/><circle cx="${cx}" cy="${cy}" r="2.5" fill="var(--ink)"/>`+VL(cx+R/2,cy-6,r);return SV(220,hemi?170:200,s,hemi?'반구':'구')}
function boxFig(a,b,c){const k=16;const A=a*k>150?150:a*k,B=Math.min(b*k*0.5,60),C=c*k>130?130:c*k;const x0=20,y0=20+B*0.7;const p=(x,y,z)=>[x0+x+y*0.75,y0+C-z-y*0.7];
 const P={a:p(0,0,C),b:p(A,0,C),c:p(A,B,C),d:p(0,B,C),e:p(0,0,0),f:p(A,0,0),g:p(A,B,0),h:p(0,B,0)};const L=(u,v,d)=>`<line x1="${P[u][0]}" y1="${P[u][1]}" x2="${P[v][0]}" y2="${P[v][1]}" stroke="var(--ink)" stroke-width="1.8" ${d?DSH:''}/>`;
 let s=['ab','bc','cd','da','ae','bf','cg','fg','ef'].map(x=>L(x[0],x[1])).join('')+['dh','eh','gh'].map(x=>L(x[0],x[1],1)).join('');
 s+=VL((P.e[0]+P.f[0])/2,P.e[1]+18,a)+VL((P.f[0]+P.g[0])/2+12,(P.f[1]+P.g[1])/2+10,b,'start')+VL(P.e[0]-6,(P.a[1]+P.e[1])/2+5,c,'end');
 return SV(x0+A+B*0.75+50,y0+C+30,s,'직육면체')}
function triPrismFig(a,b,h){const s=`<path d="M40 40 L40 150 L150 150" ${STK}/><path d="M40 40 L150 150" ${STK}/><path d="M40 40 L90 15 L90 125 L200 125 L150 150" ${STK} /><path d="M90 15 L200 125" ${STK}/><path d="M40 150 L90 125" ${STK} ${DSH}/><path d="M90 125 L90 15" ${STK} ${DSH}/><path d="M90 125 L200 125" ${STK} ${DSH}/><path d="M40 140 h10 v10" fill="none" stroke="var(--ink)"/>`+VL(28,100,a,'end')+VL(95,168,b)+VL(185,150,h,'start');
 return SV(240,180,s,'삼각기둥')}
function pyrFig(a,h,sl){const B=[[30,160],[150,160],[200,125],[80,125]],T=[115,25];let s=`<path d="M${B[0]} L${B[1]} L${B[2]}" ${STK}/><path d="M${B[2]} L${B[3]} L${B[0]}" ${STK} ${DSH}/>`+B.map((b,i)=>`<line x1="${T[0]}" y1="${T[1]}" x2="${b[0]}" y2="${b[1]}" stroke="var(--ink)" stroke-width="1.8" ${i===3?DSH:''}/>`).join('');
 if(h)s+=`<line x1="${T[0]}" y1="${T[1]}" x2="115" y2="142" stroke="var(--pri)" stroke-dasharray="4 3"/>`+VL(110,95,h,'end');
 if(sl)s+=`<line x1="${T[0]}" y1="${T[1]}" x2="90" y2="160" stroke="var(--pri)" stroke-width="1.6"/>`+VL(70,100,sl,'end');
 s+=VL(90,178,a)+VL(185,155,a,'start');return SV(240,190,s,'정사각뿔')}
function coneNetFig(l,x,r,hideAng){const cx=100,cy=100,R=80;const t0=-90-x/2,t1=-90+x/2;const P=t=>[(cx+R*Math.cos(t*Math.PI/180)).toFixed(1),(cy+R*Math.sin(t*Math.PI/180)).toFixed(1)];const a=P(t0),b=P(t1);
 const rr=Math.max(14,R*r/l);let s=`<path d="M${cx} ${cy} L${a[0]} ${a[1]} A${R} ${R} 0 ${x>180?1:0} 1 ${b[0]} ${b[1]}Z" ${STK}/><circle cx="${cx}" cy="${cy+rr+2+ (x>180?R-cy+cy:0)*0}" r="0" />`;
 const cyc=x>180?cy+R+rr+2:cy+rr+2;s+=`<circle cx="${cx}" cy="${cyc}" r="${rr}" ${STK}/>`;
 s+=VL((cx+Number(a[0]))/2-8,(cy+Number(a[1]))/2,l,'end')+(r?VL(cx+rr+6,cyc+5,'반지름 '+r,'start'):'')+(x&&!hideAng?`<text x="${cx}" y="${cy-14}" font-size="13" text-anchor="middle" fill="var(--ink)">${x}°</text>`:'');
 return SV(230,cyc+rr+10,s,'원뿔의 전개도')}
const FR=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):`${n}/${d}`};

NOTE.push({l:'vol',t:'겉넓이와 부피',sum:['기둥: 겉넓이 = 밑넓이×2 + 옆넓이, 부피 = 밑넓이 × 높이','뿔: 겉넓이 = 밑넓이 + 옆넓이, 부피 = ⅓ × 밑넓이 × 높이 (원뿔 옆넓이 = πrl)','구: 겉넓이 4πr², 부피 ⁴⁄₃πr³ · 원뿔 : 구 : 원기둥 = 1 : 2 : 3'],
 body:`<h3>기둥</h3>${tbl(['','겉넓이','부피'],[['각기둥','(밑넓이)×2 + (옆넓이)','(밑넓이) × (높이)'],['원기둥','2πr² + 2πrh','πr²h']])}
 <p>• 옆면을 펼치면 직사각형: 가로 = 밑면의 둘레(원기둥은 2πr), 세로 = 높이</p>
 <h3>뿔</h3>${tbl(['','겉넓이','부피'],[['각뿔','(밑넓이) + (옆면 삼각형들)','⅓ × (밑넓이) × (높이)'],['원뿔 (모선 l)','πr² + πrl','⅓πr²h']])}
 <div class="fig">${coneNetFig(10,216,6)}</div>
 <p>• 원뿔 전개도: 옆면은 반지름이 <b>모선 l</b>인 부채꼴, 부채꼴의 호 = 밑면 둘레 2πr<br>• 그래서 <b>중심각 = 360° × r ÷ l</b>, 옆넓이 = ½ × l × 2πr = <b>πrl</b><br>• 뿔대: 겉넓이 = 두 밑넓이 + 옆넓이, 부피 = 큰 뿔 − 작은 뿔</p>
 <h3>구</h3><p>• 겉넓이 <b>4πr²</b> (반지름이 r인 원 넓이의 4배), 부피 <b>⁴⁄₃πr³</b><br>• 반구 겉넓이 = 4πr² ÷ 2 + πr²(잘린 단면) = <b>3πr²</b> ← 단면 빼먹기 단골!<br>• 원기둥에 꼭 맞는 원뿔·구·원기둥 부피 비 = <b>1 : 2 : 3</b></p>
 ${TIPS.top('뿔은 ⅓, 겉넓이는 “밑면 몇 개?”부터 (기둥 2개, 뿔 1개, 구멍 뚫리면 안쪽 옆넓이 추가)')}
 <h3>고난도 단골</h3><p>• 구멍 뚫린 기둥: 부피 = 바깥 − 안쪽, 겉넓이 = 밑넓이×2 + 바깥 옆넓이 + <b>안쪽 옆넓이</b><br>• 원뿔대·원뿔 그릇의 물: 큰 원뿔 − 작은 원뿔 (주어진 반지름과 높이를 그대로 넣어 계산)<br>• 정육면체 꼭짓점을 잘라 낸 삼각뿔: ⅓ × (직각삼각형 밑넓이) × 높이</p>`});
GAMES.push({id:'vf',label:'공식 맞히기',desc:'입체도형의 겉넓이·부피 공식을 빠르게 골라요.',
 intro:'<p>• 기둥 부피 = 밑넓이 × 높이, 뿔 부피 = ⅓ × 밑넓이 × 높이</p><p>• 원기둥 겉넓이 2πr² + 2πrh, 원뿔 겉넓이 πr² + πrl</p><p>• 구 겉넓이 4πr², 구 부피 ⁴⁄₃πr³</p>',
 opts:[['p','밑넓이 × 높이'],['y','⅓ × 밑넓이 × 높이'],['cs','2πr² + 2πrh'],['ks','πr² + πrl'],['ss','4πr²'],['sv','⁴⁄₃πr³']],
 pool:()=>[['원기둥의 부피','p'],['각기둥의 부피','p'],['직육면체의 부피','p'],['원뿔의 부피','y'],['사각뿔의 부피','y'],['삼각뿔의 부피','y'],['원기둥의 겉넓이','cs'],['원뿔의 겉넓이 (모선 l)','ks'],['구의 겉넓이','ss'],['구의 부피','sv'],['반지름이 r인 원 넓이의 4배인 것','ss'],['원기둥 부피의 ⅓인 것 (밑면·높이가 같을 때)','y']].map(([p,a])=>({p,a,why:{p:'기둥 부피 = 밑넓이 × 높이',y:'뿔 부피 = 기둥의 ⅓',cs:'밑면 2개 2πr² + 옆면 2πr×h',ks:'밑면 πr² + 옆면 부채꼴 πrl',ss:'구 겉넓이 4πr²',sv:'구 부피 ⁴⁄₃πr³'}[a]}))});

const TRI=[[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17]];
GEN.vbase=()=>{const k=pick(['box','tri','cyl','cone','pyr']);const sv=rint(0,1);
 if(k==='box'){const a=rint(2,9),b=rint(2,8),c=rint(2,9);const V=a*b*c,S=2*(a*b+b*c+c*a);
  return sv?numIn(`가로 ${a}cm, 세로 ${b}cm, 높이 ${c}cm인 직육면체의 부피는?`,V,[S,V/3|0,a+b+c,2*V],' cm³','vbase',{fig:boxFig(a,b,c),steps:[`${a} × ${b} × ${c} = ${V}`]}):numIn(`가로 ${a}cm, 세로 ${b}cm, 높이 ${c}cm인 직육면체의 겉넓이는?`,S,[S/2,V,a*b*2+(a+b)*c,S+a*b],' cm²','vbase',{fig:boxFig(a,b,c),steps:[`밑넓이 ${a}×${b} = ${a*b} → 2개 = ${2*a*b}`,`옆넓이 (둘레 ${2*(a+b)}) × ${c} = ${2*(a+b)*c}`,`합 ${S}`]})}
 if(k==='tri'){const[a,b,c]=pick(TRI.slice(0,3));const h=rint(3,10);const B=a*b/2;const V=B*h,S=2*B+(a+b+c)*h;
  return sv?numIn(`밑면이 그림과 같은 직각삼각형(직각을 낀 두 변 ${a}cm, ${b}cm)이고 높이가 ${h}cm인 삼각기둥의 부피는?`,V,[a*b*h,V/3,S,V+B],' cm³','vbase',{fig:triPrismFig(a,b,h),steps:[`밑넓이 ${a}×${b}÷2 = ${B}`,`${B} × ${h} = ${V}`]}):numIn(`밑면이 세 변 ${a}cm, ${b}cm, ${c}cm인 직각삼각형이고 높이가 ${h}cm인 삼각기둥의 겉넓이는?`,S,[B+(a+b+c)*h,2*B+(a+b)*h,V,S+2*B],' cm²','vbase',{fig:triPrismFig(a,b,h),steps:[`밑넓이 ${B} × 2 = ${2*B}`,`옆넓이 = 둘레 ${a+b+c} × 높이 ${h} = ${(a+b+c)*h}`,`합 ${S}`]})}
 if(k==='cyl'){const r=rint(2,8),h=rint(3,10);const V=r*r*h,S1=2*r*r+2*r*h;
  return sv?numIn(`밑면의 반지름이 ${r}cm, 높이가 ${h}cm인 원기둥의 부피는?`,piStr(V,0),[piStr(2*r*h,0),piStr(V/3|0||1,0),piStr(4*r*r*h,0),piStr(S1,0)],' cm³','vbase',{alt:piAlt(V,0),fig:cylFig(r,h),steps:[`π × ${r}² × ${h} = ${piStr(V,0)}`]}):numIn(`밑면의 반지름이 ${r}cm, 높이가 ${h}cm인 원기둥의 겉넓이는?`,piStr(S1,0),[piStr(r*r+2*r*h,0),piStr(2*r*r+r*h,0),piStr(V,0),piStr(2*r*h,0)],' cm²','vbase',{alt:piAlt(S1,0),fig:cylFig(r,h),steps:[`밑넓이 π×${r}² × 2 = ${piStr(2*r*r,0)}`,`옆넓이 = (2π×${r}) × ${h} = ${piStr(2*r*h,0)}`,`합 ${piStr(S1,0)}`]})}
 if(k==='cone'){const[r,h,l]=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,6,10],[12,5,13]]);const V=r*r*h/3,S=r*r+r*l;
  return sv?numIn(`밑면의 반지름이 ${r}cm, 높이가 ${h}cm인 원뿔의 부피는?`,piStr(V,0),[piStr(r*r*h,0),piStr(r*r*l/3|0,0),piStr(S,0),piStr(V*2,0)],' cm³','vbase',{alt:piAlt(V,0),fig:coneFig(r,h),steps:[`⅓ × π × ${r}² × ${h} = ${piStr(V,0)}`],rules:['뿔은 ⅓ 잊지 않기!']}):numIn(`밑면의 반지름이 ${r}cm, 모선의 길이가 ${l}cm인 원뿔의 겉넓이는?`,piStr(S,0),[piStr(r*l,0),piStr(r*r+2*r*l,0),piStr(r*r+r*h,0),piStr(2*r*r+r*l,0)],' cm²','vbase',{alt:piAlt(S,0),fig:coneFig(r,0,l),steps:[`밑넓이 π×${r}² = ${piStr(r*r,0)}`,`옆넓이 π×${r}×${l} = ${piStr(r*l,0)}`,`합 ${piStr(S,0)}`]})}
 let a,h;do{a=rint(3,10);h=rint(3,12)}while(a*a*h%3);const sl=rint(Math.max(4,Math.ceil(a/2)+1),12);
 return sv?numIn(`밑면이 한 변 ${a}cm인 정사각형이고 높이가 ${h}cm인 사각뿔의 부피는?`,a*a*h/3,[a*a*h,a*a*h/2,a*h,a*a*h/3*2],' cm³','vbase',{fig:pyrFig(a,h),steps:[`⅓ × ${a}² × ${h} = ${a*a*h/3}`]}):numIn(`밑면이 한 변 ${a}cm인 정사각형이고, 옆면이 높이 ${sl}cm인 합동인 이등변삼각형 4개인 사각뿔의 겉넓이는?`,a*a+2*a*sl,[4*a*sl/2,a*a+4*a*sl,2*a*a+2*a*sl,a*a+a*sl],' cm²','vbase',{fig:pyrFig(a,0,sl),steps:[`밑넓이 ${a*a}`,`옆면 ${a}×${sl}÷2 × 4 = ${2*a*sl}`,`합 ${a*a+2*a*sl}`]})};
GEN.vsph=()=>{const m=rint(0,3);
 if(m===0){const r=rint(1,9);return numIn(`반지름이 ${r}cm인 구의 겉넓이는?`,piStr(4*r*r,0),[piStr(r*r,0),piStr(2*r*r,0),piStr(3*r*r,0),piStr(4*r*r*r/3|0||5,0)],' cm²','vsph',{alt:piAlt(4*r*r,0),fig:sphFig(r),steps:[`4π × ${r}² = ${piStr(4*r*r,0)}`]})}
 if(m===1){const r=pick([3,6,9]);const V=4*r**3/3;return numIn(`반지름이 ${r}cm인 구의 부피는?`,piStr(V,0),[piStr(4*r*r,0),piStr(r**3,0),piStr(V/2,0),piStr(4*r**3,0)],' cm³','vsph',{alt:piAlt(V,0),fig:sphFig(r),steps:[`⁴⁄₃π × ${r}³ = ${piStr(V,0)}`]})}
 if(m===2){const r=rint(1,9);return numIn(`반지름이 ${r}cm인 반구의 겉넓이는?`,piStr(3*r*r,0),[piStr(2*r*r,0),piStr(4*r*r,0),piStr(r*r,0),piStr(5*r*r,0)],' cm²','vsph',{lv:2,alt:piAlt(3*r*r,0),fig:sphFig(r,1),steps:[`곡면 4π×${r}²÷2 = ${piStr(2*r*r,0)}`,`잘린 단면(원) π×${r}² = ${piStr(r*r,0)}`,`합 ${piStr(3*r*r,0)}`],rules:['반구는 잘린 원 넓이를 꼭 더해요']})}
 const r=pick([3,6]);const V=2*r**3/3;return numIn(`반지름이 ${r}cm인 반구의 부피는?`,piStr(V,0),[piStr(4*r**3/3,0),piStr(3*r*r,0),piStr(r**3,0),piStr(V/2,0)],' cm³','vsph',{lv:2,alt:piAlt(V,0),fig:sphFig(r,1),steps:[`⁴⁄₃π×${r}³ ÷ 2 = ${piStr(V,0)}`]})};
GEN.vnet=()=>{const m=rint(0,2);const[r,l]=pick([[3,5],[6,10],[5,13],[9,15],[4,12],[2,6],[3,9],[4,10],[5,15]]);const x=360*r/l;
 if(m===0&&Number.isInteger(x))return numIn(`밑면의 반지름이 ${r}cm, 모선의 길이가 ${l}cm인 원뿔의 전개도에서 옆면인 부채꼴의 중심각의 크기는?`,x,[360*l/r>720?x*2:Math.round(360*l/r),x/2,180-x>0?180-x:x+30,x+60],'°','vnet',{fig:coneNetFig(l,x,r,1),steps:['부채꼴의 호 = 밑면 둘레',`2π×${l}×x/360 = 2π×${r}`,`x = 360 × ${r} ÷ ${l} = ${x}°`],rules:['중심각 = 360° × r ÷ l']});
 if(m===1&&Number.isInteger(x))return numIn(`그림과 같이 반지름이 ${l}cm, 중심각이 ${x}°인 부채꼴을 옆면으로 하는 원뿔을 만들 때 밑면의 반지름은?`,r,[l*x/180|0,r*2,l-r,Math.max(1,r-1)],' cm','vnet',{fig:coneNetFig(l,x,0),steps:[`부채꼴 호 = 2π×${l}×${x}/360 = ${piStr(2*r,0)}`,`2πr = ${piStr(2*r,0)} → r = ${r}`]});
 const S=r*r+r*l;return numIn(`그림의 전개도로 만든 원뿔의 겉넓이는? (부채꼴 반지름 ${l}cm, 밑면 반지름 ${r}cm)`,piStr(S,0),[piStr(r*l,0),piStr(l*l,0),piStr(r*r+2*r*l,0),piStr(l*l*x/360+r*r+1|0,0)],' cm²','vnet',{alt:piAlt(S,0),fig:coneNetFig(l,x,r,1),steps:[`밑면 π×${r}² = ${piStr(r*r,0)}`,`옆면 π×${r}×${l} = ${piStr(r*l,0)}`,`합 ${piStr(S,0)}`]})};
GEN.vrot=()=>{const m=rint(0,2);
 if(m===0){const a=rint(2,6),b=rint(3,9);return numIn(`가로 ${a}cm, 세로 ${b}cm인 직사각형을 세로를 회전축으로 1회전 시킬 때 생기는 입체도형의 부피는?`,piStr(a*a*b,0),[piStr(b*b*a,0),piStr(a*a*b/3|0||1,0),piStr(2*a*b,0),piStr(4*a*a*b,0)],' cm³','vrot',{alt:piAlt(a*a*b,0),steps:[`원기둥: 반지름 ${a}, 높이 ${b}`,`π×${a}²×${b} = ${piStr(a*a*b,0)}`]})}
 if(m===1){let a,b;do{a=rint(2,9);b=rint(2,9)}while(a*a*b%3);return numIn(`밑변 ${a}cm, 높이 ${b}cm인 직각삼각형을 높이를 회전축으로 1회전 시킬 때 생기는 입체도형의 부피는?`,piStr(a*a*b/3,0),[piStr(a*a*b,0),piStr(b*b*a/3|0||1,0),piStr(a*b,0),piStr(2*a*a*b/3,0)],' cm³','vrot',{alt:piAlt(a*a*b/3,0),steps:[`원뿔: 반지름 ${a}, 높이 ${b}`,`⅓×π×${a}²×${b} = ${piStr(a*a*b/3,0)}`]})}
 const r=pick([3,6]);return numIn(`반지름이 ${r}cm인 반원을 지름을 회전축으로 1회전 시킬 때 생기는 입체도형의 부피는?`,piStr(4*r**3/3,0),[piStr(2*r**3/3,0),piStr(4*r*r,0),piStr(r**3,0)],' cm³','vrot',{alt:piAlt(4*r**3/3,0),steps:[`구: ⁴⁄₃π×${r}³ = ${piStr(4*r**3/3,0)}`]})};
GEN.vratio=()=>{const r=pick([2,3,4,5,6]);const cyl=2*r**3,cone=2*r**3/3,sph=4*r**3/3;const m=rint(0,2);
 const fig=SV(240,200,`<rect x="40" y="20" width="160" height="160" ${STK}/><circle cx="120" cy="100" r="80" ${STK}/><path d="M40 180 L120 20 L200 180" ${STK} ${DSH}/>`,'원기둥 안의 구와 원뿔');
 if(m===0&&cone%1===0&&cyl%3===0)return numIn(`그림과 같이 원기둥에 꼭 맞는 구와 원뿔이 있어요. 원기둥의 부피가 ${piStr(cyl,0)}cm³일 때 구의 부피는?`,piStr(sph,0),[piStr(cone,0),piStr(cyl/2,0),piStr(cyl*3/4,0)],' cm³','vratio',{fig,alt:piAlt(sph,0),steps:['원뿔 : 구 : 원기둥 = 1 : 2 : 3',`구 = 원기둥 × ⅔ = ${piStr(sph,0)}`]});
 if(m===1&&sph%1===0)return numIn(`그림과 같이 원기둥에 꼭 맞는 구와 원뿔이 있어요. 구의 부피가 ${piStr(sph,0)}cm³일 때 원뿔의 부피는?`,piStr(sph/2,0),[piStr(sph*3/2,0),piStr(sph/3|0||1,0),piStr(sph*2,0)],' cm³','vratio',{fig,alt:piAlt(sph/2,0),steps:['원뿔 : 구 : 원기둥 = 1 : 2 : 3',`원뿔 = 구 × ½ = ${piStr(sph/2,0)}`]});
 return single('원기둥에 꼭 맞는 원뿔, 구, 원기둥의 부피의 비는?',R('1 : 2 : 3','원뿔 ⅔πr³, 구 ⁴⁄₃πr³, 원기둥 2πr³'),[W('1 : 3 : 4',''),W('1 : 2 : 4',''),W('2 : 3 : 4',''),W('1 : 3 : 6','')],'vratio',{fig,steps:[`원기둥 πr²×2r = 2πr³`,`원뿔 ⅓ × 2πr³ = ⅔πr³`,`구 ⁴⁄₃πr³`,'⅔ : ⁴⁄₃ : 2 = 1 : 2 : 3']})};
GEN.vhollow=()=>{const R0=rint(4,8),r=rint(1,R0-2),h=rint(4,10);const V=(R0*R0-r*r)*h,S=2*(R0*R0-r*r)+2*R0*h+2*r*h;const m=rint(0,1);const fig=cylFig(R0,h,{hole:r/R0,rin:r});
 if(m)return numIn(`그림과 같이 반지름 ${R0}cm인 원기둥의 가운데에서 반지름 ${r}cm인 원기둥 모양 구멍을 뚫었어요(높이 ${h}cm). 이 입체의 부피는?`,piStr(V,0),[piStr((R0-r)**2*h,0),piStr(R0*R0*h,0),piStr(V+r*r*h*2,0),piStr((R0*R0-r*r)*h/3|0||1,0)],' cm³','vhollow',{fig,alt:piAlt(V,0),steps:[`바깥 π×${R0}²×${h} − 안쪽 π×${r}²×${h}`,`= π(${R0*R0} − ${r*r})×${h} = ${piStr(V,0)}`]});
 return numIn(`그림과 같이 반지름 ${R0}cm인 원기둥의 가운데에서 반지름 ${r}cm인 원기둥 모양 구멍을 뚫었어요(높이 ${h}cm). 이 입체의 겉넓이는?`,piStr(S,0),[piStr(2*(R0*R0-r*r)+2*R0*h,0),piStr(2*R0*R0+2*R0*h+2*r*h,0),piStr(2*(R0*R0-r*r)+2*R0*h-2*r*h,0),piStr(S+2*r*r,0)],' cm²','vhollow',{fig,alt:piAlt(S,0),steps:[`밑넓이(고리) π(${R0}²−${r}²) × 2 = ${piStr(2*(R0*R0-r*r),0)}`,`바깥 옆넓이 2π×${R0}×${h} = ${piStr(2*R0*h,0)}`,`안쪽 옆넓이 2π×${r}×${h} = ${piStr(2*r*h,0)}`,`합 ${piStr(S,0)}`],rules:['구멍 뚫린 입체는 안쪽 옆넓이까지 더해요']})};
GEN.vfrust=()=>{const m=rint(0,1);const[r2,h2]=pick([[6,8],[4,6],[6,9],[8,6],[6,12],[4,9],[10,6]]);const r1=r2/2,h1=h2/2;
 if(m===0){const V=(r2*r2*h2-r1*r1*h1)/3,v=r1*r1*h1/3;if(V%1||v%1)return GEN.vfrust();return numIn(`밑면의 반지름이 ${r2}cm, 높이가 ${h2}cm인 원뿔을 높이의 한가운데에서 밑면에 평행하게 잘랐더니, 잘린 단면은 반지름이 ${r1}cm인 원이었어요. 아래쪽 원뿔대의 부피는 위쪽 원뿔의 부피의 몇 배인가?`,7,[8,4,2,3,6],'배','vfrust',{fig:frustFig(r1,r2,h2-h1),steps:[`큰 원뿔 ⅓π × ${r2}² × ${h2} = ${piStr(r2*r2*h2/3,0)}`,`위쪽 작은 원뿔 ⅓π × ${r1}² × ${h1} = ${piStr(v,0)}`,`원뿔대 = ${piStr(V,0)} → ${V} ÷ ${v} = 7배`,'높이를 반으로 잘라도 부피는 반이 아니에요 (8분의 1 : 8분의 7)']})}
 const [R,r,L,l]=pick([[6,3,10,5],[8,4,10,5],[9,3,15,5],[6,2,9,3],[10,5,12,6],[12,4,15,5]]);const S=r*r+R*R+R*L-r*l;return numIn(`밑면의 반지름이 ${R}cm, 모선의 길이가 ${L}cm인 원뿔에서 꼭짓점 쪽의 작은 원뿔(밑면의 반지름 ${r}cm, 모선의 길이 ${l}cm)을 잘라 냈어요. 남은 원뿔대의 겉넓이는?`,piStr(S,0),[piStr(R*L-r*l,0),piStr(R*R+R*L,0),piStr(r*r+R*R+R*L,0),piStr(R*R+R*L-r*l,0)].filter(x=>x!==piStr(S,0)),'cm²','vfrust',{fig:frustFig(r,R,4),alt:piAlt(S,0),steps:[`옆넓이 = 큰 원뿔 옆넓이 − 작은 원뿔 옆넓이 = π × ${R} × ${L} − π × ${r} × ${l} = ${piStr(R*L-r*l,0)}`,`두 밑면 = π × ${R}² + π × ${r}² = ${piStr(R*R+r*r,0)}`,`합 = ${piStr(S,0)} (잘린 윗면을 빼먹으면 함정)`]})};
GEN.vcut=()=>{const m=rint(0,1);
 if(m){const a=pick([3,6,9,12]);const cut=a**3/6;return numIn(`한 모서리가 ${a}cm인 정육면체에서 한 꼭짓점에 모인 세 모서리의 다른 끝점을 지나는 평면으로 잘라 삼각뿔을 떼어 냈어요. 남은 입체의 부피는?`,a**3-cut,[cut,a**3-a**3/3,a**3/2,a**3-cut*2],' cm³','vcut',{fig:drawSolid(CU,{poly:cubeSection(CU.P.B,CU.P.D,CU.P.E),w:180,nolabel:1}),steps:[`떼어 낸 삼각뿔 = ⅓ × (${a}×${a}÷2) × ${a} = ${cut}`,`남은 부분 = ${a**3} − ${cut} = ${a**3-cut}`]})}
 let p,q,r;do{p=rint(2,8);q=rint(2,8);r=rint(2,8)}while(p*q*r%6);const V=p*q*r/6;
 return numIn(`직육면체의 한 꼭짓점에서 세 모서리 위에 그 꼭짓점으로부터 각각 ${p}cm, ${q}cm, ${r}cm인 점을 잡고, 세 점을 지나는 평면으로 잘라 낸 삼각뿔의 부피는?`,V,[p*q*r,p*q*r/2,p*q*r/3,V*2],' cm³','vcut',{steps:[`밑면 = 직각삼각형 ${p}×${q}÷2 = ${p*q/2}`,`높이 ${r}`,`⅓ × ${p*q/2} × ${r} = ${V}`]})};
GEN.vwater=()=>{const m=rint(0,1);
 if(m===0){const [R,H,r,h]=pick([[6,9,4,6],[6,12,3,6],[9,12,6,8],[8,12,4,6],[10,15,4,6]]);const full=R*R*H/3,w=r*r*h/3;return numIn(`밑면의 반지름이 ${R}cm, 높이가 ${H}cm인 원뿔 모양 그릇(꼭짓점이 아래)에 물을 부었더니, 물의 높이가 ${h}cm이고 수면의 반지름이 ${r}cm였어요. 그릇을 가득 채우려면 물을 몇 cm³ 더 부어야 할까요?`,piStr(full-w,0),[piStr(w,0),piStr(full,0),piStr(R*R*H-r*r*h,0),piStr((R*R-r*r)*(H-h)/3,0)].filter(x=>!/\./.test(x)&&x!==piStr(full-w,0)),'cm³','vwater',{alt:piAlt(full-w,0),steps:[`그릇 전체 ⅓π × ${R}² × ${H} = ${piStr(full,0)}`,`지금 물 = 반지름 ${r}, 높이 ${h}인 원뿔 = ${piStr(w,0)}`,`더 부을 양 = ${piStr(full-w,0)} (남은 부분은 원뿔대라 바로 공식이 없어요 → 빼서 구해요)`]})}
 const [r,h,R2]=pick([[6,9,3],[6,12,4],[3,12,2],[6,6,2],[9,8,6],[4,9,2]]);const V=r*r*h/3;const H2=V/(R2*R2);if(!Number.isInteger(H2))return GEN.vwater();return numIn(`밑면의 반지름이 ${r}cm, 높이가 ${h}cm인 원뿔 모양 그릇에 물을 가득 채운 뒤, 이 물을 밑면의 반지름이 ${R2}cm인 원기둥 모양 그릇에 모두 옮겨 부었어요. 원기둥 그릇에서 물의 높이는?`,H2,[h/3,V/(R2*R2)*3,h,r*r*h/(R2*R2)].filter(v=>Number.isInteger(v)&&v!==H2),'cm','vwater',{steps:[`원뿔 물 = ⅓π × ${r}² × ${h} = ${piStr(V,0)}`,`원기둥: π × ${R2}² × (높이) = ${piStr(V,0)}`,`높이 = ${V} ÷ ${R2*R2} = ${H2}cm (반지름이 달라서 ‘⅓’만 쓰면 함정)`]})};
GEN.vcombo=()=>{const m=rint(0,1);
 if(m){const r=pick([3,6]);const h=rint(3,10);const V=r*r*h+2*r**3/3;return numIn(`반지름 ${r}cm, 높이 ${h}cm인 원기둥 위에 같은 반지름의 반구를 붙인 입체의 부피는?`,piStr(V,0),[piStr(r*r*h+4*r**3/3,0),piStr(r*r*h,0),piStr(r*r*h+r**3,0)],' cm³','vcombo',{alt:piAlt(V,0),steps:[`원기둥 π×${r}²×${h} = ${piStr(r*r*h,0)}`,`반구 ⁴⁄₃π×${r}³÷2 = ${piStr(2*r**3/3,0)}`,`합 ${piStr(V,0)}`]})}
 const[r,h,l]=pick([[3,4,5],[6,8,10],[5,12,13]]);const H=rint(3,10);const S=r*r+2*r*H+r*l;
 return numIn(`반지름 ${r}cm, 높이 ${H}cm인 원기둥 위에 모선의 길이가 ${l}cm인 원뿔을 붙여 연필 모양 입체를 만들었어요. 이 입체의 겉넓이는?`,piStr(S,0),[piStr(2*r*r+2*r*H+r*l,0),piStr(r*r+2*r*H,0),piStr(r*r+r*H+r*l,0),piStr(S+r*r,0)],' cm²','vcombo',{alt:piAlt(S,0),steps:[`아래 밑면 π×${r}² = ${piStr(r*r,0)} (붙은 면은 안 보여요)`,`원기둥 옆넓이 2π×${r}×${H} = ${piStr(2*r*H,0)}`,`원뿔 옆넓이 π×${r}×${l} = ${piStr(r*l,0)}`,`합 ${piStr(S,0)}`],rules:['붙인 면(맞닿은 면)은 겉넓이에서 빼요']})};
TYPES.push(['vbase','기둥·뿔 기본 공식','vol',1],['vsph','구·반구','vol',1],['vnet','원뿔 전개도','vol',2],['vrot','회전체의 부피','vol',2],['vratio','원뿔:구:원기둥 비','vol',2],['vhollow','구멍 뚫린 기둥','vol',3],['vfrust','원뿔대 부피','vol',3],['vcut','잘라 낸 삼각뿔','vol',3],['vwater','원뿔 그릇에 물 붓기','vol',3],['vcombo','붙인 입체','vol',3]);

/* ===== 최상 (초고난도) ===== */
function starFig(n,k){const R=85,cx=100,cy=102;const P=i=>{const t=-Math.PI/2+2*Math.PI*i/n;return [(cx+R*Math.cos(t)).toFixed(1),(cy+R*Math.sin(t)).toFixed(1)]};
 let d='',g=gcd(n,k);for(let s0=0;s0<g;s0++){let i=s0;d+=`M${P(i).join(' ')}`;for(let c=0;c<n/g;c++){i=(i+k)%n;d+=`L${P(i).join(' ')}`}}
 return SV(200,200,`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`+Array.from({length:n},(_,i)=>`<circle cx="${P(i)[0]}" cy="${P(i)[1]}" r="2.5" fill="var(--bad)"/>`).join(''),'별 모양')}
function petalFig(a){const S=170,p=20,x0=p,y0=p,x1=p+S,y1=p+S,cx=p+S/2,cy=p+S/2,r=S/2;const c=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
 let s=`<rect x="${x0}" y="${y0}" width="${S}" height="${S}" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`;
 for(const[x,y]of c)s+=`<path d="M${x} ${y} A${r} ${r} 0 0 1 ${cx} ${cy} A${r} ${r} 0 0 1 ${x} ${y}Z" fill="var(--pri)" fill-opacity=".35" stroke="var(--ink)" stroke-width="1.3"/>`;
 return SV(210,232,s+VL(cx,y1+20,a+'cm'),'꽃잎 모양')}
function rollFig(shape,r){const s0=shape==='sq'?`<rect x="60" y="60" width="110" height="110" fill="var(--priS)" stroke="var(--ink)" stroke-width="1.5"/>`:`<path d="M115 50 L175 160 L55 160Z" fill="var(--priS)" stroke="var(--ink)" stroke-width="1.5"/>`;
 const c=shape==='sq'?[60-16,60-16]:[55-14,160+8];return SV(230,220,s0+`<circle cx="${c[0]+(shape==='sq'?16:0)}" cy="${c[1]+(shape==='sq'?0:0)}" r="16" fill="none" stroke="var(--bad)" stroke-width="2"/>`+(shape==='sq'?`<rect x="44" y="44" width="142" height="142" rx="16" fill="none" stroke="var(--bad)" stroke-dasharray="5 4"/>`:''),'원이 굴러가는 그림')}
function bandFig(kind,n){let cs=[];const r=22;if(kind==='row')cs=Array.from({length:n},(_,i)=>[30+i*2*r,40]);if(kind==='tri')cs=[[60,80],[104,80],[82,42]];if(kind==='sq')cs=[[50,40],[94,40],[50,84],[94,84]];
 const W=Math.max(...cs.map(c=>c[0]))+40,H=Math.max(...cs.map(c=>c[1]))+40;return SV(W,H,cs.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5"/>`).join(''),'원기둥 묶음')}
function dogFig(a,b,L){const k=12,ox=90,oy=110;const A=a*k,B=b*k,R=L*k;let s=`<rect x="${ox}" y="${oy-B}" width="${A}" height="${B}" fill="var(--priS)" stroke="var(--ink)" stroke-width="1.5"/><text x="${ox+A/2}" y="${oy-B/2+5}" font-size="13" text-anchor="middle" fill="var(--priT)" font-weight="700">집</text>`;
 s+=`<circle cx="${ox}" cy="${oy}" r="4" fill="var(--bad)"/>`+VL(ox+A/2,oy+16,a+'m')+VL(ox+A+6,oy-B/2,b+'m','start')+VL(ox-8,oy+18,'끈 '+L+'m','end');
 return SV(ox+A+60,oy+40,s,'집과 강아지')}
GEN.xang=()=>{const m=rint(0,1);
 if(m===0){const n=pick([3,4,5,6,9,10,12,15,18]);const d=180/n;if(!Number.isInteger(d))return GEN.xang();const N=2*n;const D=N*(N-3)/2;return numIn(`변의 개수의 비가 1 : 2인 두 정다각형 A, B가 있어요. B의 한 내각의 크기가 A의 한 내각의 크기보다 ${d}° 클 때, B의 대각선의 개수는?`,D,[n*(n-3)/2,N*(N-3),(N+1)*(N-2)/2,(N-1)*(N-4)/2].filter(v=>v>0&&v!==D),'개','xang',{steps:['A를 정n각형이라 하면 B는 정2n각형','한 내각 = 180° − (한 외각) → 차이 = (A의 외각) − (B의 외각) = 360/n − 360/(2n) = 180/n',`180/n = ${d} → n = ${n}, B는 정${N}각형`,`대각선 = ${N} × ${N-3} ÷ 2 = ${D}개`]})}
 const [p,q]=pick([[3,1],[4,1],[5,1],[7,2],[8,1],[9,1],[3,2],[5,3],[2,1]]);const ext=180*q/(p+q);const n=360/ext;if(!Number.isInteger(n))return GEN.xang();const D=n*(n-3)/2,S=180*(n-2);const m2=rint(0,1);
 return numIn(m2?`한 내각과 한 외각의 크기의 비가 ${p} : ${q}인 정다각형의 대각선의 개수와 내각의 크기의 합을 차례로 구할 때, 내각의 크기의 합은?`:`한 내각과 한 외각의 크기의 비가 ${p} : ${q}인 정다각형의 대각선의 개수는?`,m2?S:D,m2?[180*n,S-180,360*q,S+360].filter(v=>v!==S):[n*(n-3),(n-1)*(n-4)/2,n-3,(n+1)*(n-2)/2].filter(v=>v>0&&v!==D),m2?'°':'개','xang',{steps:[`한 외각 = 180° × ${q}/${p+q} = ${ext}°`,`n = 360 ÷ ${ext} = ${n}`,m2?`내각의 합 = 180° × ${n-2} = ${S}°`:`대각선 = ${n} × ${n-3} ÷ 2 = ${D}개`]})};
GEN.xstar=()=>{const L=[[5,2],[9,2],[15,2],[8,3],[10,3],[20,3],[7,2],[7,3],[12,5],[9,4],[11,4],[18,5],[20,7],[16,5],[10,3]].filter(([n,k])=>Number.isInteger(180*(n-2*k)/n));const [n,k]=pick(L);const tip=180*(n-2*k)/n;const m=rint(0,1);
 const st=[`${k}번째 점씩 이으면 처음 점으로 돌아올 때까지 원을 ${k}바퀴 돌아요`,`따라 걸으며 꺾는 각(180° − 꼭짓점의 각)의 합 = 360° × ${k}`,`꼭짓점 각의 합 = 180° × n − 360° × ${k}, 정다각형이라 모든 꼭짓점 각이 같아요`];
 if(m===0)return numIn(`정다각형의 각 꼭짓점에서 시계 방향으로 ${k}번째 꼭짓점을 차례로 이어 하나로 이어진 별 모양을 만들었더니, 뾰족한 꼭짓점 하나의 각이 ${tip}°였어요. 처음 정다각형의 대각선의 개수는?`,n*(n-3)/2,[n,n-3,n*(n-3),(n+1)*(n-2)/2,(n-1)*(n-4)/2].filter(v=>v>0&&v!==n*(n-3)/2),'개','xstar',{steps:[...st,`(180n − ${360*k}) ÷ n = ${tip} → 180n − ${360*k} = ${tip}n → ${180-tip}n = ${360*k} → n = ${n}`,`대각선 = ${n} × ${n-3} ÷ 2 = ${n*(n-3)/2}개`]});
 return numIn(`정${KOR_N[n]||n}각형의 각 꼭짓점에서 시계 방향으로 k번째 꼭짓점을 차례로 이어 하나로 이어진 별 모양을 만들었더니, 뾰족한 꼭짓점 하나의 각이 ${tip}°였어요. k의 값은?`,k,[k+1,k-1,k+2,n-k].filter(v=>v>1&&v!==k),'','xstar',{steps:[...st,`꼭짓점 각의 합 = ${tip}° × ${n} = ${tip*n}°`,`180° × ${n} − 360° × k = ${tip*n} → 360k = ${180*n-tip*n} → k = ${k}`]})};
GEN.xpetal=()=>{const a=pick([2,4,6,8,10,12]);const m=rint(0,1);
 if(m)return numIn(`한 변이 ${a}cm인 정사각형의 각 변을 지름으로 하는 반원 4개를 정사각형 안쪽으로 그렸어요. 색칠한 꽃잎 부분의 넓이는?`,piStr(a*a/2,-a*a),[piStr(a*a/4,-a*a/2),piStr(a*a/2,0),piStr(a*a,-a*a),piStr(a*a/2,-a*a/2)],' cm²','xpetal',{fig:petalFig(a),alt:piAlt(a*a/2,-a*a),steps:[`반원 4개 넓이의 합 = 4 × ½ × π × ${a/2}² = ${piStr(a*a/2,0)}`,'반원 4개를 합치면 정사각형 전체를 덮고, 꽃잎 부분은 두 번 겹쳐 세어져요',`꽃잎 = (반원 4개) − (정사각형) = ${piStr(a*a/2,0)} − ${a*a} = ${piStr(a*a/2,-a*a)}`],rules:['겹친 부분 = 합 − 전체']});
 return numIn(`한 변이 ${a}cm인 정사각형의 각 변을 지름으로 하는 반원 4개를 정사각형 안쪽으로 그렸어요. 색칠한 꽃잎 4장의 둘레의 길이의 합은?`,piStr(2*a,0),[piStr(a,0),piStr(4*a,0),piStr(a,4*a),piStr(a/2*3,0)],' cm','xpetal',{fig:petalFig(a),alt:piAlt(2*a,0),steps:['꽃잎 둘레는 모두 반원의 호로 되어 있어요','반원 4개의 호를 모두 합하면 꽃잎 둘레 전체와 같아요',`4 × (π × ${a} ÷ 2) = ${piStr(2*a,0)}`]})};
GEN.xroll=()=>{const sh=pick(['sq','tri']);const a=rint(4,12),r=rint(1,4);const P=sh==='sq'?4*a:3*a;const m=rint(0,1);const nm=sh==='sq'?`한 변이 ${a}cm인 정사각형`:`한 변이 ${a}cm인 정삼각형`;
 if(m)return numIn(`반지름이 ${r}cm인 원이 ${nm}의 둘레를 따라 바깥쪽으로 한 바퀴 굴러 제자리로 돌아왔어요. 원의 중심이 움직인 거리는?`,piStr(2*r,P),[piStr(0,P),piStr(r,P),piStr(2*r,P+2*r*(sh==='sq'?4:3)),piStr(4*r,P)],' cm','xroll',{fig:rollFig(sh,r),alt:piAlt(2*r,P),steps:[`변을 따라 갈 때: 변의 길이만큼 → ${sh==='sq'?4:3} × ${a} = ${P}`,`꼭짓점을 돌 때: 중심이 반지름 ${r}인 부채꼴 호를 그리고, 꼭짓점에서 도는 각을 모두 합하면 360°`,`→ 2π × ${r} = ${piStr(2*r,0)}`,`합 ${piStr(2*r,P)}`],rules:['꼭짓점에서 도는 각의 합 = 외각의 합 = 360°']});
 const A=2*r*P;return numIn(`반지름이 ${r}cm인 원이 ${nm}의 둘레를 따라 바깥쪽으로 한 바퀴 굴러 제자리로 돌아왔어요. 원이 지나간 부분의 넓이는?`,piStr(4*r*r,A),[piStr(r*r,A),piStr(4*r*r,A/2),piStr(2*r*r,A),piStr(4*r*r,r*P)],' cm²','xroll',{fig:rollFig(sh,r),alt:piAlt(4*r*r,A),steps:[`변 쪽: 직사각형(${P} × 지름 ${2*r}) = ${A}`,`꼭짓점 쪽: 반지름 ${2*r}인 부채꼴들의 중심각 합 360° → π × ${2*r}² = ${piStr(4*r*r,0)}`,`합 ${piStr(4*r*r,A)}`]})};
GEN.xband=()=>{const r=rint(2,6);const kind=pick(['row','tri','sq']);const n=kind==='row'?rint(2,5):kind==='tri'?3:4;const st=kind==='row'?4*r*(n-1):kind==='tri'?6*r:8*r;const lab=kind==='row'?`${n}개를 한 줄로 붙여`:kind==='tri'?'3개를 서로 맞닿게 삼각형 모양으로':'4개를 정사각형 모양으로 맞닿게';
 return numIn(`밑면의 반지름이 ${r}cm인 원기둥 ${lab} 놓고, 끈으로 한 바퀴 팽팽하게 묶었어요. 필요한 끈의 최소 길이는? (매듭은 생각하지 않아요)`,piStr(2*r,st),[piStr(2*r,st/2),piStr(r,st),piStr(2*r*n,st),piStr(2*r,st+2*r)],' cm','xband',{fig:bandFig(kind,n),alt:piAlt(2*r,st),steps:[`직선 부분: 원의 중심끼리 이은 도형의 둘레와 같아요 → ${st}`,'곡선 부분: 각 원에서 끈이 감싸는 호의 중심각을 합하면 360° → 2π × '+r+` = ${piStr(2*r,0)}`,`합 ${piStr(2*r,st)}`],rules:['곡선 부분의 합은 항상 원 하나의 둘레']})};
GEN.xdog=()=>{for(let t=0;t<200;t++){const a=rint(3,8),b=rint(2,7),L=rint(Math.max(a,b)+1,a+b);if(L-a>b||L-b>a)continue;const c4=3*L*L+(L-a)**2+(L-b)**2;if(c4%4)continue;const C=c4/4;
  return numIn(`가로 ${a}m, 세로 ${b}m인 직사각형 모양 집의 한 모퉁이에 길이 ${L}m인 끈으로 강아지를 묶어 두었어요. 강아지가 집 밖에서 움직일 수 있는 부분의 넓이의 최댓값은? (강아지 크기, 끈 매듭은 생각하지 않아요)`,piStr(C,0),[piStr(3*L*L/4|0,0),piStr(L*L,0),piStr(C+(L-a)**2/4|0||C+1,0),piStr((3*L*L+(L-a)**2)/4|0,0)],' m²','xdog',{fig:dogFig(a,b,L),alt:piAlt(C,0),steps:[`집에 막히지 않는 쪽: 반지름 ${L}인 원의 ¾ → ${FR(3*L*L,4)}π`,`가로 쪽을 돌아가면 끈 ${L-a}m 남음 → 반지름 ${L-a}인 사분원 ${FR((L-a)**2,4)}π`,`세로 쪽을 돌아가면 끈 ${L-b}m 남음 → 반지름 ${L-b}인 사분원 ${FR((L-b)**2,4)}π`,`합 = ${piStr(C,0)}`],rules:['모퉁이를 돌면 남은 끈 길이가 새 반지름','두 사분원이 겹치지 않는지 확인']})}return GEN.xpetal()};
GEN.xconeroll=()=>{const r=rint(2,6),k=rint(2,5);const l=k*r;const m=rint(0,1);
 if(m)return numIn(`밑면의 반지름이 ${r}cm인 원뿔을 꼭짓점을 중심으로 바닥에서 굴렸더니 정확히 ${k}바퀴 돌고 처음 자리로 돌아왔어요. 이 원뿔의 겉넓이는?`,piStr(r*r*(1+k),0),[piStr(r*r*k,0),piStr(r*r+2*r*l,0),piStr(r*r*(2+k),0),piStr(l*l,0)],' cm²','xconeroll',{alt:piAlt(r*r*(1+k),0),steps:['굴러간 자취 = 반지름이 모선 l인 원',`원 둘레 2πl = 밑면 둘레 × ${k} → 2πl = ${k} × 2π×${r} → l = ${l}`,`겉넓이 = π×${r}² + π×${r}×${l} = ${piStr(r*r*(1+k),0)}`]});
 return numIn(`어떤 원뿔을 꼭짓점을 중심으로 바닥에서 굴렸더니 정확히 ${k}바퀴 돌고 처음 자리로 돌아왔어요. 이 원뿔의 전개도에서 옆면인 부채꼴의 중심각의 크기는?`,360/k,[360*k,180/k,360/(k+1),90].map(v=>Math.round(v)),'°','xconeroll',{steps:[`2πl = ${k} × 2πr → l = ${k}r`,`중심각 = 360° × r ÷ l = 360° ÷ ${k} = ${360/k}°`]})};
GEN.xsph=()=>{const m=rint(0,2);
 if(m===0){const[r,R]=pick([[3,6],[6,12],[9,18],[3,3],[6,6],[3,2]].filter(([r,R])=>R>=r));const h=4*r**3/(3*R*R);
  return numIn(`밑면의 반지름이 ${R}cm인 원기둥 모양 그릇에 물이 들어 있어요. 반지름이 ${r}cm인 쇠공을 넣었더니 완전히 잠겼고 물은 넘치지 않았어요. 물의 높이는 몇 cm 올라갈까요?`,h,[h*3,h*2,4*r**3/(R*R),h+1].map(v=>Math.round(v*100)/100),' cm','xsph',{steps:[`늘어난 물의 부피 = 쇠공의 부피 = ⁴⁄₃π×${r}³ = ${piStr(4*r**3/3,0)}`,`π×${R}²×h = ${piStr(4*r**3/3,0)}`,`h = ${4*r**3/3} ÷ ${R*R} = ${h}`]})}
 if(m===1){const a=pick([6,12]);return numIn(`한 모서리가 ${a}cm인 정육면체의 각 면의 한가운데 점을 이어 만든 정팔면체의 부피는?`,a**3/6,[a**3/3,a**3/2,a**3/8,a**3/4],' cm³','xsph',{steps:['정팔면체 = 밑면이 같은 정사각뿔 2개',`가운데 정사각형: 대각선이 ${a}인 정사각형 → 넓이 ${a}×${a}÷2 = ${a*a/2}`,`사각뿔 하나 높이 ${a/2} → ⅓ × ${a*a/2} × ${a/2} = ${a**3/12}`,`× 2 = ${a**3/6}`],rules:['정육면체 안 정팔면체 부피 = 정육면체의 ⅙']})}
 const a=pick([3,6,9]);return numIn(`한 모서리가 ${a}cm인 정육면체 ABCD-EFGH에서 네 꼭짓점 A, C, F, H를 이어 만든 삼각뿔(정사면체)의 부피는?`,a**3/3,[a**3/6,a**3/2,2*a**3/3,a**3/4].map(v=>Math.round(v*100)/100),' cm³','xsph',{fig:drawSolid(CU,{w:180}),steps:['정육면체에서 정사면체 바깥에 남는 부분 = 모서리를 따라 잘린 삼각뿔 4개',`삼각뿔 하나 = ⅓ × (${a}×${a}÷2) × ${a} = ${a**3/6}`,`정사면체 = ${a**3} − 4 × ${a**3/6} = ${a**3/3}`],rules:['정육면체 꼭짓점을 하나 건너 이은 정사면체 = 정육면체의 ⅓']})};
GEN.xwater=()=>{const[r,h]=pick([[6,8],[4,6],[6,12],[8,6],[10,12],[6,4]]);const full=r*r*h/3,top=full/8,W=full-top;
 return numIn(`밑면의 반지름이 ${r}cm, 높이가 ${h}cm인 원뿔 모양 그릇을 꼭짓점이 위로 향하게 놓고, 바닥에서부터 높이 ${h/2}cm까지 물을 채웠어요. 이때 수면의 반지름은 ${r/2}cm예요. 물의 부피는?`,piStr(W,0),[piStr(top,0),piStr(full/2,0),piStr(full,0),piStr(full*3/4,0)].map(s=>s.includes('.')?piStr(Math.round(parseFloat(s)),0):s),' cm³','xwater',{alt:piAlt(W,0),steps:[`그릇 전체 ⅓π×${r}²×${h} = ${piStr(full,0)}`,`물이 없는 윗부분 = 반지름 ${r/2}, 높이 ${h/2}인 작은 원뿔 = ⅓π×${r/2}²×${h/2} = ${piStr(top,0)}`,`물 = ${piStr(full,0)} − ${piStr(top,0)} = ${piStr(W,0)}`],rules:['꼭짓점이 위면 물 = 전체 − 빈 부분(작은 원뿔)']})};
GEN.xdice=()=>{const F=pick(FOLDED);const pairs={};F.faces.forEach((f,i)=>{const k=f.N.map(Math.abs).join();(pairs[k]||(pairs[k]=[])).push(i)});const ps=shuf(Object.values(pairs));
 const val=[];const nums=shuf([[1,6],[2,5],[3,4]]);ps.forEach((p,j)=>{const[a,b]=rint(0,1)?nums[j]:[nums[j][1],nums[j][0]];val[p[0]]=a;val[p[1]]=b});
 const hid=[ps[0][rint(0,1)],ps[1][rint(0,1)]];const txt=val.map((v,i)=>hid.includes(i)?(i===hid[0]?'㉠':'㉡'):String(v));const m=rint(0,1);const ans=m?val[hid[0]]*val[hid[1]]:val[hid[0]]+val[hid[1]];
 return numIn(`그림은 마주 보는 면에 적힌 두 수의 합이 7인 주사위의 전개도예요. ㉠, ㉡에 들어갈 수의 ${m?'곱':'합'}은?`,ans,m?[val[hid[0]]+val[hid[1]],(7-val[hid[0]])*(7-val[hid[1]]),ans+2,ans*2]:[(7-val[hid[0]])+(7-val[hid[1]]),val[hid[0]]*val[hid[1]],ans+1,ans-1].filter(v=>v>0),'','xdice',{fig:drawNet(F,{faceText:txt,nolabel:1}),exfig:drawNet(F,{faceText:val.map(String),nolabel:1,faceHi:hid}),steps:[`접었을 때 ㉠과 마주 보는 면은 ${val[ps[0].find(i=>i!==hid[0])]} → ㉠ = ${val[hid[0]]}`,`㉡과 마주 보는 면은 ${val[ps[1].find(i=>i!==hid[1])]} → ㉡ = ${val[hid[1]]}`,`${m?'곱':'합'} = ${ans}`],rules:['일렬로 이어진 면은 하나 건너 마주 봐요']})};
TYPES.push(['xang','내각−외각 차 (최상)','poly',4],['xstar','n각 별의 각 (최상)','poly',4],['xpetal','꽃잎 넓이·둘레 (최상)','circ',4],['xroll','굴러가는 원 (최상)','circ',4],['xband','원기둥 끈 묶기 (최상)','circ',4],['xdog','강아지 끈 (최상)','circ',4],['xconeroll','굴린 원뿔 (최상)','vol',4],['xsph','쇠공·정팔면체·정사면체 (최상)','vol',4],['xwater','원뿔 그릇 물 (최상)','vol',4],['xdice','주사위 전개도 (최상)','solid',4]);

/* ===== 중1 쎈식 추가 유형 ===== */
function PG(P,o){o=o||{};const xs=Object.values(P).map(p=>p[0]),ys=Object.values(P).map(p=>p[1]);const mx=Math.min(...xs),Mx=Math.max(...xs),my=Math.min(...ys),My=Math.max(...ys);
 const sc=(o.w||230)/Math.max(Mx-mx,(My-my)*1.2,1);const pad=30;const T=p=>[(p[0]-mx)*sc+pad,(My-p[1])*sc+pad];const W=(Mx-mx)*sc+pad*2,H=(My-my)*sc+pad*2;
 const c=o.c||[(mx+Mx)/2,(my+My)/2];let s=`<svg viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" width="100%" style="max-width:${Math.round(W*1.2)}px" role="img" aria-label="도형">`;
 for(const pg of o.fill||[])s+=`<path d="M${pg.map(k=>T(P[k]).map(v=>v.toFixed(1)).join(' ')).join('L')}Z" fill="var(--pri)" fill-opacity=".2"/>`;
 for(const sg of o.seg||[]){const[a,b]=[T(P[sg[0]]),T(P[sg[1]])];s+=`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="var(--ink)" stroke-width="1.8" ${sg[2]==='d'?'stroke-dasharray="5 4"':''}/>`}
 for(const ar of o.arcs||[]){const a=T(P[ar[0]]),b=T(P[ar[1]]);s+=`<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)} A${(ar[2]*sc).toFixed(1)} ${(ar[2]*sc).toFixed(1)} 0 0 ${ar[3]} ${b[0].toFixed(1)} ${b[1].toFixed(1)}" fill="none" stroke="var(--ink)" stroke-width="1.8"/>`}
 for(const an of o.ang||[]){const p=T(P[an[0]]);s+=`<text x="${(p[0]+(an[2]||0)).toFixed(1)}" y="${(p[1]+(an[3]||0)+5).toFixed(1)}" font-size="13" font-weight="700" text-anchor="middle" fill="${an[1]==='x'?'var(--bad)':'var(--priT)'}">${an[1]}</text>`}
 for(const t of o.txt||[]){const p=T(t[0]);s+=`<text x="${p[0].toFixed(1)}" y="${(p[1]+5).toFixed(1)}" font-size="13" font-weight="700" text-anchor="middle" fill="var(--mut)">${t[1]}</text>`}
 for(const[k,p0]of Object.entries(P)){if((o.hide||[]).includes(k)||k.startsWith('_'))continue;const p=T(p0);const q=T(c);let d=[p[0]-q[0],p[1]-q[1]];const L=Math.hypot(...d)||1;s+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.2" fill="var(--ink)"/><text x="${(p[0]+d[0]/L*14).toFixed(1)}" y="${(p[1]+d[1]/L*14+5).toFixed(1)}" font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink)">${k}</text>`}
 return s+'</svg>'}
const DG=x=>`${x}°`;
/* 평행선 */
GEN.gpar=()=>{const m=rint(0,2);
 if(m===0){const a=rint(25,70),b=rint(25,70);const P={_l1:[0,4],_l2:[8,4],_m1:[0,0],_m2:[8,0],A:[2,4],X:[5,2],B:[2,0]};
  return numIn('그림에서 l∥m일 때, ∠x의 크기는?',a+b,[180-a-b,Math.abs(a-b),a+b+10,180-a],'°','gpar',{fig:PG(P,{seg:[['_l1','_l2'],['_m1','_m2'],['A','X'],['X','B']],ang:[['A',DG(a),18,10],['B',DG(b),18,-10],['X','x',-16,0]],txt:[[[8.4,4],'l'],[[8.4,0],'m']],hide:['A','B','X']}),steps:['꺾인 점 X를 지나고 l에 평행한 직선을 그어요',`엇각으로 위쪽 ${a}°, 아래쪽 ${b}°`,`∠x = ${a}° + ${b}° = ${a+b}°`],rules:['평행선 사이 꺾인 선: 왼쪽을 향한 각의 합 = 오른쪽을 향한 각의 합']})}
 if(m===1){const a=rint(30,70),y=rint(40,90),b=rint(20,60);const x=a+y-b;if(x<20||x>160)return GEN.gpar();const P={_l1:[0,6],_l2:[9,6],_m1:[0,0],_m2:[9,0],A:[2,6],X:[5,4.2],Y:[2.5,2],B:[5.5,0]};
  return numIn('그림에서 l∥m일 때, ∠x의 크기는?',x,[a+b+y-180>0?a+b+y-180:x+10,a+y+b,Math.abs(a-b)+y,x+20],'°','gpar',{fig:PG(P,{seg:[['_l1','_l2'],['_m1','_m2'],['A','X'],['X','Y'],['Y','B']],ang:[['A',DG(a),20,12],['X','x',18,0],['Y',DG(y),-20,0],['B',DG(b),-20,-12]],txt:[[[9.4,6],'l'],[[9.4,0],'m']],hide:['A','B','X','Y']}),steps:['꺾인 점마다 l에 평행한 직선을 그어요','오른쪽을 향한 각의 합 = 왼쪽을 향한 각의 합',`${a}° + ${y}° = x + ${b}° → x = ${x}°`]})}
 const p=rint(35,70),q=rint(p+40,155);if(q<100)return GEN.gpar();const R2=d=>d*Math.PI/180;const cA=1/Math.tan(R2(p)),cC=1/Math.tan(R2(180-q));const H=Math.min(4,6.2/(cA+cC));const Bx=0.9,Ax=Bx+H*cA,Cx=Ax+H*cC;
 const P={_l1:[0,H],_l2:[8,H],_m1:[0,0],_m2:[8,0],A:[Ax,H],B:[Bx,0],C:[Cx,0]};
 return numIn('그림에서 l∥m이고 점 A는 직선 l 위에, 두 점 B, C는 직선 m 위에 있어요. ∠x의 크기는?',q-p,[180-p-q+360>0?Math.abs(180-p-q):p,180-q,q,p,180-p].filter(v=>v>0&&v!==q-p),'°','gpar',{fig:PG(P,{seg:[['_l1','_l2'],['_m1','_m2'],['A','B'],['A','C']],ang:[['A',DG(p),-44,11],['C',DG(q),24,-10],['A','x',4,28]],txt:[[[8.4,H],'l'],[[8.4,0],'m'],[[Ax,H+0.35],'A'],[[Bx-0.25,-0.35],'B'],[[Cx,-0.4],'C']],hide:['A','B','C']}),steps:[`l∥m이므로 엇각: ∠ABC = (l과 AB가 이루는 각) = ${p}°`,`C에서 ${q}°는 삼각형 밖의 각 → ∠ACB = 180° − ${q}° = ${180-q}°`,`삼각형 ABC의 내각의 합: ∠x = 180° − ${p}° − ${180-q}° = ${q-p}°`,`(한 번에) 삼각형의 외각 = 이웃하지 않는 두 내각의 합 → ${q}° = ${p}° + ∠x`]})}
/* 각의 이등분선 */
GEN.gbis=()=>{const A=2*rint(10,50);const m=rint(0,1);const P={A:[2,4],B:[0,0],C:[5,0],I:[2.3,1.3]};
 if(m)return numIn(`△ABC에서 ∠B와 ∠C의 이등분선의 교점을 I라 할 때, ∠A = ${A}°이면 ∠BIC의 크기는?`,90+A/2,[180-A,90-A/2,A*2,180-A/2],'°','gbis',{fig:PG(P,{seg:[['A','B'],['B','C'],['C','A'],['B','I'],['C','I']]}),steps:[`∠B + ∠C = 180° − ${A}° = ${180-A}°`,`∠IBC + ∠ICB = ½(∠B + ∠C) = ${(180-A)/2}°`,`∠BIC = 180° − ${(180-A)/2}° = ${90+A/2}°`],rules:['∠BIC = 90° + ½∠A']});
 const P2={A:[2,4],B:[0,0],C:[4,0],D:[6.5,1.3],_E:[6,0]};return numIn(`△ABC에서 ∠B의 이등분선과 ∠C의 외각의 이등분선의 교점을 D라 할 때, ∠A = ${A}°이면 ∠D의 크기는?`,A/2,[A,90-A/2,90+A/2,A/3],'°','gbis',{fig:PG(P2,{seg:[['A','B'],['B','_E'],['C','A'],['B','D'],['C','D']],hide:['_E']}),steps:['△DBC에서 ∠C의 외각의 ½ = ∠DBC + ∠D','△ABC에서 ∠C의 외각 = ∠A + ∠B',`양변을 ½ 하면 ∠D = ½∠A = ${A/2}°`],rules:['내각 이등분선 + 외각 이등분선 → ∠D = ½∠A']})};
/* 부메랑 */
GEN.gboom=()=>{const a=rint(20,50),b=rint(20,50),c=rint(30,80);const P={A:[3,5],B:[0,0],C:[6,0],D:[3,2]};
 return numIn('그림과 같은 오목한 사각형 ABDC에서 ∠x의 크기는?',a+b+c,[180-c+a,a+b+c-20,360-a-b-c,a+b],'°','gboom',{fig:PG(P,{seg:[['A','B'],['A','C'],['B','D'],['C','D']],ang:[['A',DG(c),0,22],['B',DG(a),22,-8],['C',DG(b),-22,-8],['D','x',0,-18]]}),steps:['AD를 이어 연장하면 두 삼각형의 외각이 생겨요',`∠x = ∠A + ∠B + ∠C = ${c}° + ${a}° + ${b}° = ${a+b+c}°`],rules:['부메랑(△ 오목) 모양: 안쪽 각 = 나머지 세 각의 합']})};
/* 연속 이등변 */
function isoFig(x,n){const R=d=>d*Math.PI/180;const u1=[1,0],u2=[Math.cos(R(x)),Math.sin(R(x))];const names=['O','A','B','C','D','E'];let d1=0,d2=1;const pts={O:[0,0],A:[u2[0],u2[1]]};
 for(let k=1;k<n;k++){const L=2*Math.cos(R(k*x));if(k%2){d1+= (k===1?2*Math.cos(R(x)):L);pts[names[k+1]]=[d1,0]}else{d2+=L;pts[names[k+1]]=[u2[0]*d2,u2[1]*d2]}}
 const far=Math.max(d1,d2)+0.6;pts._X=[far,0];pts._Y=[u2[0]*far,u2[1]*far];const seg=[['O','_X'],['O','_Y']];for(let k=0;k<n;k++)seg.push([names[k],names[k+1]]);return PG(pts,{seg,hide:['_X','_Y']})}
GEN.giso=()=>{const m=rint(0,2);
 if(m===0){const x=pick([10,12,14,15,16,18,20]);const n=4;const ap=180-6*x;return numIn(`그림에서 OA = AB = BC = CD이고 ∠O = ${x}°일 때, ∠BCD의 크기는?`,ap,[3*x,180-3*x,180-4*x,6*x,180-2*x].filter(v=>v!==ap),'°','giso',{fig:isoFig(x,4),steps:[`△OAB: ∠O = ∠ABO = ${x}°`,`A에서 외각 → △ABC의 밑각 ∠BAC = ∠BCA = ${2*x}°`,`B에서 외각 → △BCD의 밑각 ∠CBD = ∠CDB = ${x}° + ${2*x}° = ${3*x}°`,`꼭지각 ∠BCD = 180° − 2 × ${3*x}° = ${ap}° (밑각 ${3*x}°를 답하면 함정)`]})}
 if(m===1){const x=pick([10,12,15,18]);const ext=5*x;return numIn(`그림에서 OA = AB = BC = CD = DE이고, 점 D에서 DE와 반직선 OX(D를 지나 뻗은 쪽)가 이루는 ∠EDX = ${ext}°일 때, ∠O의 크기는?`,x,[ext/4,ext/3,ext/2,4*x,ext/6].filter(v=>Number.isInteger(v)&&v!==x),'°','giso',{fig:isoFig(x,5),steps:['∠O = x라 하면 이등변삼각형의 밑각이 차례로 x, 2x, 3x, 4x로 커져요','△ODE에서 ∠EDX는 외각 → ∠O + ∠OED = x + 4x = 5x',`5x = ${ext}° → x = ${x}°`]})}
 const x=pick([10,12,15,18,20]);const apB=180-4*x,apD=180-8*x;if(apD<=0)return GEN.giso();return numIn(`그림에서 OA = AB = BC = CD = DE이고 ∠ABC = ${apB}°일 때, ∠CDE의 크기는?`,apD,[180-4*x,8*x,4*x,180-6*x,apB-x].filter(v=>v>0&&v!==apD),'°','giso',{fig:isoFig(x,5),steps:[`꼭지각 ∠ABC = 180° − 2 × 2x = ${apB}° → x = ${x}°`,'밑각: △ABC 2x, △BCD 3x, △CDE 4x',`∠CDE = 180° − 2 × ${4*x}° = ${apD}°`]})};
/* 여러 각의 합 */
function bowFig(A,B,C,bis){const R=d=>d*Math.PI/180;const phi=180-A-B,Dd=180-C-phi;const ang=t=>[Math.cos(R(t)),Math.sin(R(t))];const tA=180-phi/2,tB=180+phi/2;
 const sA=Math.sin(R(B)),sB=Math.sin(R(A));const Ap=ang(tA).map(v=>v*sA*4),Bp=ang(tB).map(v=>v*sB*4),Dp=ang(tA+180).map(v=>v*Math.sin(R(C))*4),Cp=ang(tB+180).map(v=>v*Math.sin(R(Dd))*4);
 const P={A:Ap,B:Bp,C:Cp,D:Dp,E:[0,0]};const o={seg:[['A','D'],['B','C'],['A','B'],['C','D']],ang:[]};
 if(bis){const bs=(P0,Q,S0)=>{const u=[Q[0]-P0[0],Q[1]-P0[1]],v=[S0[0]-P0[0],S0[1]-P0[1]];const lu=Math.hypot(...u),lv=Math.hypot(...v);return [u[0]/lu+v[0]/lv,u[1]/lu+v[1]/lv]};
  const b1=bs(Bp,Ap,Cp),b2=bs(Dp,Cp,Ap);const den=b1[0]*b2[1]-b1[1]*b2[0];const t=((Dp[0]-Bp[0])*b2[1]-(Dp[1]-Bp[1])*b2[0])/den;P.P=[Bp[0]+t*b1[0],Bp[1]+t*b1[1]];o.seg.push(['B','P'],['D','P'])}
 return {P,o}}
GEN.gmulti=()=>{const m=rint(0,2);
 if(m<2){for(let g=0;g<200;g++){const A=rint(45,85),B=rint(40,80),C=rint(40,85);const phi=180-A-B,Dd=180-C-phi;if(phi<30||Dd<30||(A+C)%2)continue;const x=(A+C)/2;const {P,o}=bowFig(A,B,C,1);
  const st=['∠ABP = ∠PBC = ½∠B, ∠CDP = ∠PDA = ½∠D 라 해요','나비넥타이 ABED: ∠A + ½∠B = ∠P + ½∠D … ①','나비넥타이 PBCD 쪽: ∠P + ½∠B = ∠C + ½∠D … ②','①과 ②를 변끼리 더하면 ∠A + ∠C + ½∠B + ½∠B = 2∠P + ½∠D + ½∠D','큰 나비넥타이에서 ∠A + ∠B = ∠C + ∠D이므로 정리하면 2∠P = ∠A + ∠C'];
  if(m===0){o.ang=[['A',DG(A),16,18],['C',DG(C),-22,14],['P','x',0,26]];return numIn(`그림에서 AD와 BC가 점 E에서 만나고, BP와 DP는 각각 ∠ABC와 ∠CDA의 이등분선이에요. ∠A = ${A}°, ∠C = ${C}°일 때, ∠x(∠BPD)의 크기는?`,x,[A+C,180-x,x+B/2|0,Math.abs(A-C),180-A].filter(v=>v!==x),'°','gmulti',{fig:PG(P,o),steps:[...st,`∠x = (${A}° + ${C}°) ÷ 2 = ${x}°`],rules:['이등분선 나비넥타이: ∠P = (∠A + ∠C) ÷ 2']})}
  o.ang=[['A',DG(A),16,18],['P',DG(x),0,26],['C','x',-22,14]];return numIn(`그림에서 AD와 BC가 점 E에서 만나고, BP와 DP는 각각 ∠ABC와 ∠CDA의 이등분선이에요. ∠A = ${A}°, ∠BPD = ${x}°일 때, ∠x(∠BCD)의 크기는?`,C,[2*x+A,x,180-2*x,A,2*x-A+10].filter(v=>v>0&&v!==C),'°','gmulti',{fig:PG(P,o),steps:[...st,`2 × ${x}° = ${A}° + ∠C → ∠C = ${C}°`]})}}
 for(let g=0;g<200;g++){const A=rint(50,85),B=rint(40,80);const phi=180-A-B;if(phi<30)continue;const [p,q]=pick([[1,2],[2,3],[1,3],[3,4],[2,5]]);const tot=A+B;if(tot%(p+q))continue;const C=tot/(p+q)*p,Dd=tot/(p+q)*q;if(C<25||Dd<25||C+phi>=180)continue;const {P,o}=bowFig(A,B,C,0);
  o.ang=[['A',DG(A),14,20],['B',DG(B),14,-18]];return numIn(`그림에서 AD와 BC가 점 E에서 만나요. ∠A = ${A}°, ∠B = ${B}°이고 ∠C : ∠D = ${p} : ${q}일 때, ∠D의 크기는?`,Dd,[C,tot,180-Dd,Dd+10,180-tot].filter(v=>v>0&&v!==Dd),'°','gmulti',{fig:PG(P,o),steps:['맞꼭지각 ∠AEB = ∠CED','두 삼각형의 내각의 합에서 ∠A + ∠B = ∠C + ∠D',`∠C + ∠D = ${tot}°, ${p} : ${q}로 나누면 ∠D = ${tot} × ${q}/${p+q} = ${Dd}°`]})}};
/* 다각형 그림 ∠x */
GEN.gpolyx=()=>{const n=pick([5,6]);const S=180*(n-2);for(let t=0;t<50;t++){const as=Array.from({length:n-1},()=>rint(80,150));const x=S-as.reduce((p,q)=>p+q,0);if(x<60||x>170)continue;
  const P={};const L='ABCDEF';for(let i=0;i<n;i++){const th=Math.PI/2+2*Math.PI*i/n;P[L[i]]=[Math.cos(th)*3+(i%2?0.3:0),Math.sin(th)*3]}
  const seg=[];for(let i=0;i<n;i++)seg.push([L[i],L[(i+1)%n]]);const ang=[...as.map((v,i)=>[L[i],DG(v)]),[L[n-1],'x']].map(([k,t])=>{const p=P[k];const L2=Math.hypot(...p)||1;return[k,t,-p[0]/L2*24,p[1]/L2*20]});
  return numIn(`그림의 ${nk(n)}각형에서 ∠x의 크기는?`,x,[x+10,x-10,360-as.slice(0,3).reduce((p,q)=>p+q,0)>0?Math.abs(S-x-180):x+20,S-x].filter(v=>v>0&&v!==x),'°','gpolyx',{fig:PG(P,{seg,ang,c:[0,0]}),steps:[`${nk(n)}각형의 내각의 합 = 180° × ${n-2} = ${S}°`,`x = ${S}° − (${as.join(' + ')})° = ${x}°`]})}return GEN.gpolyx()};
/* 평행선과 호 */
GEN.carc=()=>{const t=pick([20,30,36,40,45,60]);const k=rint(1,4);const bd=k*t/ gcd(k*t,1);const BD=pick([2,3,4,5]);const AC=BD*(180-2*t)/t;if(AC%1)return GEN.carc();
 const r=3,ang=a=>[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)];const P={A:ang(180),B:ang(0),O:[0,0],C:ang(180-(180-2*t)),D:ang(t)};
 return numIn(`AB가 지름인 반원 O에서 AC∥OD, ∠BOD = ${t}°이고 호 BD의 길이가 ${BD} cm일 때 호 AC의 길이는?`,AC,[BD*2,BD*(180-t)/t,AC+BD,BD].map(v=>Math.round(v*10)/10),' cm','carc',{fig:PG({...P,_T:[0,3]},{seg:[['A','B'],['A','C'],['O','C'],['O','D']],arcs:[['A','B',3,1]],c:[0,1],hide:['_T']}),steps:[`AC∥OD → ∠CAO = ∠DOB = ${t}° (동위각)`,`OA = OC → ∠OCA = ${t}° → ∠AOC = ${180-2*t}°`,`호의 길이는 중심각에 비례: ${BD} : AC = ${t} : ${180-2*t}`,`AC = ${AC} cm`],rules:['평행선 → 동위각·엇각, 반지름 → 이등변삼각형']})};
/* 호 길이 비 */
GEN.cratio=()=>{const[a,b,c]=[rint(1,5),rint(1,5),rint(1,5)];const s=a+b+c;if(360*a%s)return GEN.cratio();const m=rint(0,1);
 if(m)return numIn(`원 O 위의 세 점 A, B, C에 대하여 호 AB : 호 BC : 호 CA = ${a} : ${b} : ${c}일 때 ∠AOB의 크기는?`,360*a/s,[180*a/s,360*b/s,360/s,360*c/s].map(v=>Math.round(v)),'°','cratio',{steps:[`중심각도 ${a} : ${b} : ${c}`,`∠AOB = 360° × ${a}/${s} = ${360*a/s}°`]});
 const L=s*rint(2,4);return numIn(`둘레의 길이가 ${L}π cm인 원 위의 세 점 A, B, C에 대하여 ∠AOB : ∠BOC : ∠COA = ${a} : ${b} : ${c}일 때 호 BC의 길이는?`,`${L*b/s}π`,[`${L*a/s}π`,`${L*c/s}π`,`${L/s}π`,`${L*b/s*2}π`],' cm','cratio',{alt:piAlt(L*b/s,0),steps:[`호 BC = 둘레 × ${b}/${s} = ${L*b/s}π`]})};
/* 등적 이동 (태극) */
GEN.cmove=()=>{let a,b;do{a=pick([2,4,6,8]);b=pick([2,4,6,8])}while(a===b);const r=(a+b)/2;const m=rint(0,1);const K=80/r;const xl=20,xm=20+a*K,xr=180;
 const fig=`<svg viewBox="0 0 200 200" width="100%" style="max-width:200px" role="img" aria-label="크기가 다른 태극 모양"><circle cx="100" cy="100" r="80" fill="var(--card)" stroke="var(--ink)" stroke-width="1.6"/><path d="M${xl} 100 A${(a*K/2).toFixed(1)} ${(a*K/2).toFixed(1)} 0 0 1 ${xm.toFixed(1)} 100 A${(b*K/2).toFixed(1)} ${(b*K/2).toFixed(1)} 0 0 0 ${xr} 100 A80 80 0 0 0 ${xl} 100Z" fill="var(--pri)" fill-opacity=".35" stroke="var(--ink)" stroke-width="1.4"/><text x="${((xl+xm)/2).toFixed(1)}" y="118" font-size="12" text-anchor="middle" font-weight="700">${a}cm</text><text x="${((xm+xr)/2).toFixed(1)}" y="92" font-size="12" text-anchor="middle" font-weight="700">${b}cm</text></svg>`;
 if(m){const v=(r*r)/2+(b*b-a*a)/8;return numIn(`지름이 ${a+b}cm인 원의 지름을 ${a}cm와 ${b}cm로 나누고, 각각을 지름으로 하는 반원을 그림처럼 S자로 그렸어요. 색칠한 부분의 넓이는?`,piStr(v,0),[piStr(r*r/2,0),piStr(r*r/2+(a*a-b*b)/8,0),piStr(r*r,0),piStr((a*a+b*b)/8,0)].filter(x=>x!==piStr(v,0)),'cm²','cmove',{fig,alt:piAlt(v,0),steps:['두 작은 반원의 크기가 달라서 옮기기만으로는 반원이 안 돼요 (함정!)',`색칠한 부분 = 큰 원의 반쪽 + 색칠한 쪽으로 튀어나온 지름 ${b} 반원 − 안으로 파인 지름 ${a} 반원`,`= ${piStr(r*r/2,0)} + ${piStr(b*b/8,0)} − ${piStr(a*a/8,0)} = ${piStr(v,0)}`]})}
 return numIn(`지름이 ${a+b}cm인 원의 지름을 ${a}cm와 ${b}cm로 나누고, 각각을 지름으로 하는 반원을 그림처럼 S자로 그렸어요. 색칠한 부분의 둘레의 길이는?`,piStr(2*r,0),[piStr(r,0),piStr(3*r,0),piStr(2*r,a+b),piStr((a+b)/2+r,0)].filter(x=>x!==piStr(2*r,0)),'cm','cmove',{fig,alt:piAlt(2*r,0),steps:[`큰 반원 호 = π × ${a+b} ÷ 2 = ${piStr(r,0)}`,`작은 반원 호 = π × ${a} ÷ 2 + π × ${b} ÷ 2 = ${piStr(r,0)}`,`합 = ${piStr(2*r,0)} (작은 반원 크기와 상관없어요)`]})};
/* 회전체 → 회전시킨 도형 */
const RF=[['원기둥 위에 같은 밑면의 원뿔이 붙은 입체','직사각형 위에 직각삼각형이 붙은 오각형 (한 변이 축)'],['원뿔대','두 각이 직각인 사다리꼴 (수직인 변이 축)'],['원기둥 두 개를 쌓은 입체 (아래가 더 넓음)','ㄴ자 모양 (계단형) 도형'],['가운데가 빈 원기둥 (두꺼운 관)','회전축에서 떨어진 직사각형'],['반구','사분원 (반지름 하나가 축)'],['원뿔 두 개를 밑면끼리 붙인 입체','직각삼각형 두 개를 붙인 이등변삼각형 (높이가 축)'],['구 위에 원뿔이 붙은 입체','반원 위에 직각삼각형이 붙은 도형']];
GEN.srotf=()=>{const it=pick(RF);if(rint(0,1))return single(`어떤 평면도형을 한 직선을 축으로 1회전 시켰더니 ‘${it[0]}’이 되었어요. 회전시킨 평면도형은?`,R(it[1],'회전체를 축으로 반 자른 모양이 회전시킨 도형'),shuf(RF.filter(x=>x!==it)).slice(0,4).map(x=>W(x[1],`이걸 돌리면 ${x[0]}`)),'srotf',{rules:['회전축을 포함한 단면의 절반 = 회전시킨 평면도형']});
 return single(`‘${it[1]}’을 1회전 시킬 때 생기는 회전체는?`,R(it[0],''),shuf(RF.filter(x=>x!==it)).slice(0,4).map(x=>W(x[0],`그건 ${x[1]}을 회전한 것`)),'srotf')};
/* 정다면체 전개도 */
function rnetFig(k){const T=(x,y,up)=>{const h=Math.sqrt(3)/2*40;return up?`M${x} ${y+h}L${x+20} ${y}L${x+40} ${y+h}Z`:`M${x} ${y}L${x+40} ${y}L${x+20} ${y+h}Z`};let d='',W=200,H=120;const h=Math.sqrt(3)/2*40;
 if(k==='tet'){d=T(40,10,1)+T(60,10,0)+T(80,10,1)+T(60,10+h,1);/* 큰 삼각형 */d=T(60,10,1)+T(40,10+h,1)+T(60,10+h,0)+T(80,10+h,1);H=10+2*h+10;W=160}
 if(k==='ico'){for(let i=0;i<5;i++){d+=T(40+i*40,10,1);d+=T(20+i*40,10+h,1)+T(40+i*40,10+h,0);d+=T(20+i*40,10+2*h,0)}W=260;H=10+3*h+10}
 if(k==='cube'){const sq=(x,y)=>`M${x} ${y}h36v36h-36Z`;d=sq(56,6)+sq(20,42)+sq(56,42)+sq(92,42)+sq(128,42)+sq(56,78);W=180;H=120}
 if(k==='oct'){/* 육각형 띠 + 위아래 하나씩 */for(let i=0;i<3;i++){d+=T(20+i*40,10+h,1)+T(40+i*40,10+h,0)}d+=T(60,10,1)+T(100,10+2*h,0);W=180;H=10+3*h+10}
 return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W+30}px" role="img" aria-label="정다면체의 전개도"><path d="${d}" fill="var(--priS)" stroke="var(--ink)" stroke-width="1.4"/></svg>`}
GEN.sregnet=()=>{const k=pick(['tet','cube','ico']);const nm={tet:'정사면체',cube:'정육면체',ico:'정이십면체'}[k];const r=REG.find(x=>x[0]===nm);const m=rint(0,1);
 if(m)return single('그림의 전개도로 만들 수 있는 정다면체는?',R(nm,`${r[1]} ${r[3]}개`),REG.filter(x=>x[0]!==nm).map(x=>W(x[0],`${x[1]} ${x[3]}개`)),'sregnet',{fig:rnetFig(k),rules:['면의 모양과 개수를 세요']});
 return numIn('그림의 전개도로 만든 정다면체의 꼭짓점의 개수는?',r[5],[r[4],r[3],r[5]+2,r[3]*3/2],'개','sregnet',{fig:rnetFig(k),steps:[`면 ${r[1]} ${r[3]}개 → ${nm}`,`꼭짓점 ${r[5]}개`]})};
/* 전개도 겉넓이 */
GEN.vnets=()=>{const m=rint(0,1);
 if(m){const[a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13]]);const h=rint(3,10);const S=a*b+(a+b+c)*h;const fig=`<svg viewBox="0 0 ${(a+b+c)*12+60} ${h*12+b*12*2+20}" width="100%" style="max-width:320px" role="img" aria-label="삼각기둥 전개도"><rect x="20" y="${b*12+10}" width="${(a+b+c)*12}" height="${h*12}" fill="var(--priS)" stroke="var(--ink)"/>${[a,a+b].map(v=>`<line x1="${20+v*12}" y1="${b*12+10}" x2="${20+v*12}" y2="${b*12+10+h*12}" stroke="var(--ink)" stroke-dasharray="4 3"/>`).join('')}<path d="M${20+a*12} ${b*12+10} L${20+a*12} 10 L${20} ${b*12+10}Z" fill="var(--priS)" stroke="var(--ink)"/><path d="M${20+a*12} ${b*12+10+h*12} L${20+a*12} ${b*12*2+10+h*12} L${20} ${b*12+10+h*12}Z" fill="var(--priS)" stroke="var(--ink)"/><text x="${20+a*6}" y="${b*12+h*12+26}" font-size="12" text-anchor="middle">${a}</text><text x="${20+a*12+b*6}" y="${b*12+h*12+24}" font-size="12" text-anchor="middle">${b}</text><text x="${20+(a+b)*12+c*6}" y="${b*12+h*12+24}" font-size="12" text-anchor="middle">${c}</text><text x="${(a+b+c)*12+30}" y="${b*12+10+h*6}" font-size="12">${h}</text></svg>`;
  return numIn(`그림은 밑면이 직각삼각형(세 변 ${a}, ${b}, ${c} cm)인 삼각기둥의 전개도예요. 높이가 ${h} cm일 때 겉넓이는?`,S,[a*b/2+(a+b+c)*h,(a+b+c)*h,S+a*b,a*b*h/2],' cm²','vnets',{fig,steps:[`밑넓이 ½×${a}×${b} = ${a*b/2}, 2개 = ${a*b}`,`옆넓이 = 가로 (${a}+${b}+${c}) × 세로 ${h} = ${(a+b+c)*h}`,`겉넓이 ${S}`]})}
 const r=rint(2,6),h=rint(3,10);return numIn(`원기둥의 전개도에서 옆면인 직사각형의 가로가 ${2*r}π cm, 세로가 ${h} cm일 때 이 원기둥의 겉넓이는?`,piStr(2*r*r+2*r*h,0),[piStr(2*r*h,0),piStr(r*r+2*r*h,0),piStr(4*r*r+2*r*h,0),piStr(2*r*r+r*h,0)],' cm²','vnets',{alt:piAlt(2*r*r+2*r*h,0),steps:[`옆면 가로 2πr = ${2*r}π → r = ${r}`,`밑넓이 π×${r}² × 2 = ${piStr(2*r*r,0)}`,`옆넓이 ${2*r}π × ${h} = ${piStr(2*r*h,0)}`,`합 ${piStr(2*r*r+2*r*h,0)}`]})};
/* 그릇 기울이기 */
function tiltFig(a,b,h,c){/* 기울인 그릇을 옆에서 본 모습 (물의 윗면이 수평) */
 const th=Math.atan2(c,a);const cs=Math.cos(th),sn=Math.sin(th);const R=([x,y])=>[x*cs-y*sn,x*sn+y*cs];
 const F=[[0,0],[a,0],[a,h],[0,h]].map(R),W=[[0,0],[a,0],[0,c]].map(R);
 const mnx=Math.min(...F.map(p=>p[0])),mxx=Math.max(...F.map(p=>p[0])),mny=Math.min(...F.map(p=>p[1])),mxy=Math.max(...F.map(p=>p[1]));
 const k=Math.min(190/(mxx-mnx),170/(mxy-mny));const P=([x,y])=>[70+(x-mnx)*k,25+(mxy-y)*k];
 const poly=(pts,st)=>`<path d="M${pts.map(p=>P(p).map(v=>v.toFixed(1)).join(' ')).join(' L')}Z" ${st}/>`;
 let g=poly(W,'fill="var(--pri)" fill-opacity=".35" stroke="none"')+poly(F,'fill="none" stroke="var(--ink)" stroke-width="2"');
 const s1=P(W[1]),s2=P(W[2]);g+=`<line x1="${s2[0].toFixed(1)}" y1="${s2[1].toFixed(1)}" x2="${s1[0].toFixed(1)}" y2="${s1[1].toFixed(1)}" stroke="var(--pri)" stroke-width="2"/>`;
 const g0=P(F[0]);g+=`<line x1="20" y1="${(g0[1]+1).toFixed(1)}" x2="320" y2="${(g0[1]+1).toFixed(1)}" stroke="var(--line)" stroke-width="2"/>`;
 const cen=P([(F[0][0]+F[2][0])/2,(F[0][1]+F[2][1])/2]);
 const lab=(p1,p2,t,out,col)=>{const a1=P(p1),a2=P(p2);const m=[(a1[0]+a2[0])/2,(a1[1]+a2[1])/2];let nx=a2[1]-a1[1],ny=-(a2[0]-a1[0]);const L=Math.hypot(nx,ny)||1;nx/=L;ny/=L;if((m[0]-cen[0])*nx+(m[1]-cen[1])*ny<0){nx=-nx;ny=-ny}return `<text x="${(m[0]+nx*out).toFixed(1)}" y="${(m[1]+ny*out+4).toFixed(1)}" font-size="13" text-anchor="middle" font-weight="700" fill="${col||'var(--ink)'}">${t}</text>`};
 g+=lab(F[0],F[1],`${a}cm`,16)+lab(F[1],F[2],`${h}cm`,20)+lab(F[0],R([0,c]),`${c}cm`,20,'var(--pri)');
 {const t=P(R([a/3,c/3]));g+=`<text x="${t[0].toFixed(1)}" y="${(t[1]+4).toFixed(1)}" font-size="13" text-anchor="middle" fill="var(--pri)" font-weight="700">물</text>`}
 const H=Math.ceil(50+(mxy-mny)*k);g+=`<text x="170" y="${H-4}" font-size="12" text-anchor="middle" fill="var(--mut,#667)">옆에서 본 모습 (앞뒤 깊이 ${b}cm)</text>`;
 return `<svg viewBox="0 0 340 ${H}" width="100%" style="max-width:320px" role="img" aria-label="기울인 그릇을 옆에서 본 모습">${g}</svg>`}
GEN.vtilt=()=>{const a=rint(4,10),b=rint(3,8),h=a+rint(1,4),c=rint(2,h-1);const V=a*c*b/2;const m=rint(0,1);const fig=tiltFig(a,b,h,c);
 if(m)return numIn(`가로 ${a} cm, 세로(안쪽 깊이) ${b} cm, 높이 ${h} cm인 직육면체 그릇에 물을 담아 그림처럼 기울였더니 물이 삼각기둥 모양이 되었어요. 물의 부피는?`,V,[a*c*b,a*b*h/2,V+a*b,a*c/2],' cm³','vtilt',{fig,steps:['물 = 밑면이 직각삼각형인 삼각기둥',`밑넓이 ½ × ${a} × ${c} = ${a*c/2}`,`× 깊이 ${b} = ${V}`]});
 return numIn(`가로 ${a} cm, 세로 ${b} cm, 높이 ${h} cm인 직육면체 그릇을 그림처럼 기울였을 때의 물을, 그릇을 바르게 놓으면 물의 높이는 몇 cm가 될까요?`,c/2,[c,c*2,h/2,c/3].map(v=>Math.round(v*10)/10),' cm','vtilt',{fig,steps:[`물의 부피 ½ × ${a} × ${c} × ${b} = ${V}`,`바르게 놓으면 ${a} × ${b} × 높이 = ${V}`,`높이 = ${c/2} cm`]})};
/* 옮겨 담기 */
GEN.vsame=()=>{const m=rint(0,1);
 if(m){const r1=rint(2,6),h1=rint(4,12),r2=pick([r1*2,r1,Math.max(1,r1-1)]);const h2=r1*r1*h1/(r2*r2);if(h2%1)return GEN.vsame();return numIn(`밑면의 반지름이 ${r1} cm, 높이가 ${h1} cm인 원기둥 그릇에 가득 담긴 물을 밑면의 반지름이 ${r2} cm인 원기둥 그릇에 모두 옮겨 담으면 물의 높이는?`,h2,[h1*r1/r2,h1,h2*2,h2/2].map(v=>Math.round(v*10)/10),' cm','vsame',{steps:[`π×${r1}²×${h1} = π×${r2}²×h`,`h = ${r1*r1*h1} ÷ ${r2*r2} = ${h2}`]})}
 const r=rint(2,6),h=rint(3,12)*3;return numIn(`밑면의 반지름이 ${r} cm, 높이가 ${h} cm인 원뿔 모양 그릇에 가득 담긴 물을 밑면의 반지름이 같은 원기둥 모양 그릇에 모두 부으면 물의 높이는?`,h/3,[h,h/2,h*3,2*h/3],' cm','vsame',{steps:[`원뿔 부피 = ⅓ × π×${r}²×${h}`,`원기둥 π×${r}²×H와 같으므로 H = ${h} ÷ 3 = ${h/3}`],rules:['밑면이 같으면 원뿔 = 원기둥의 ⅓']})};
TYPES.push(['gpar','평행선의 성질을 이용하여 ∠x 구하기','poly',2,'꺾인 선·평행선 사이 각, 동위각·엇각'],['gbis','각의 이등분선을 이용하여 각의 크기 구하기','poly',2,'∠BIC = 90° + ½∠A, 내각+외각 이등분선 ½∠A'],['gboom','오목한 사각형(부메랑)에서 ∠x','poly',2,'∠x = ∠a + ∠b + ∠c'],['giso','이등변삼각형이 이어질 때 각의 크기','poly',3,'x, 2x, 3x … 외각 연쇄'],['gmulti','복잡한 도형에서 여러 각의 크기의 합','poly',3,'나비넥타이, 별 모양'],['gpolyx','다각형 그림에서 ∠x 구하기','poly',1,'내각의 합에서 나머지 각 빼기'],
 ['carc','평행선과 호의 길이','circ',3,'반원에서 AC∥OD → 동위각·이등변 → 호의 비'],['cratio','호의 길이의 비와 중심각','circ',2,'호의 비 = 중심각의 비'],['cmove','넓이를 옮겨서 구하기 (등적 이동)','circ',3,'태극 모양: 옮기면 반원'],
 ['srotf','회전체를 보고 회전시킨 평면도형 찾기','solid',2,'회전축 포함 단면의 절반'],['sregnet','정다면체의 전개도','solid',2,'전개도 → 정다면체·꼭짓점 수'],
 ['vnets','전개도가 주어진 기둥의 겉넓이','vol',1,'옆면 가로 = 밑면 둘레'],['vtilt','그릇을 기울였을 때 물의 부피','vol',3,'물 = 삼각기둥'],['vsame','부피가 같을 때 높이 구하기','vol',2,'옮겨 담기, 원뿔 → 원기둥 ⅓']);


/* ===== 서울대신중 기출 변형 킬러 (닮음·피타고라스·원주각·연립/이차방정식 없이) ===== */
const ZSV=(w,h,inner)=>`<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${Math.round(w*1.15)}px" role="img" aria-label="도형">${inner}</svg>`;
const ZT=(x,y,t,c,sz)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${sz||13}" font-weight="700" text-anchor="middle" fill="${c||'var(--ink)'}">${t}</text>`;
const ZL=(a,b,d)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="var(--ink)" stroke-width="1.7"${d?' stroke-dasharray="5 4"':''}/>`;
const ZRAD=d=>d*Math.PI/180;
const zpp=(c,r,deg)=>[c[0]+r*Math.cos(ZRAD(deg)),c[1]-r*Math.sin(ZRAD(deg))];
const zArc=(c,r,d1,d2)=>{const a=zpp(c,r,d1),b=zpp(c,r,d2);return `A${r.toFixed(1)} ${r.toFixed(1)} 0 ${Math.abs(d2-d1)>180?1:0} ${d2>d1?0:1} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`};
const zsh='fill="var(--pri)" fill-opacity=".22" stroke="var(--ink)" stroke-width="1.7"';
const ndist=(a,b,ex)=>{const o=new Set();a.forEach(v=>{if(v!==b&&!ex.includes(v)&&o.size<4)o.add(v)});return [...o]};

/* 1. 이등변삼각형 지그재그 (외각 연쇄) */
function zigFig(x,k){const A=[20,0],s=60;const u1=[1,0],u2=[Math.cos(ZRAD(x)),Math.sin(ZRAD(x))];const pts=[A];let prev=[0,0];const out=[];
 for(let i=1;i<=k;i++){const u=i%2?u1:u2;const pu=prev[0]*u[0]+prev[1]*u[1];const pl2=prev[0]**2+prev[1]**2;const t=pu+Math.sqrt(Math.max(0,s*s-(pl2-pu*pu)));const P=[t*u[0],t*u[1]];out.push(P);prev=P}
 const mxX=Math.max(...out.map(p=>p[0]))+40;const H=Math.max(...out.map(p=>p[1]))+40;const T=p=>[p[0]+20,H-p[1]+10];
 let g=ZL(T([0,0]),T([mxX,0]))+ZL(T([0,0]),T([mxX,mxX*Math.tan(ZRAD(x))]));let prv=T([0,0]);out.forEach((P,i)=>{g+=ZL(prv,T(P));prv=T(P);const q=T(P);g+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="2.2"/>`+ZT(q[0],q[1]+(i%2?-0:0)+(i%2?-8:16),'P'+(i+1))});
 g+=ZT(T([0,0])[0]-10,T([0,0])[1]+5,'A')+ZT(T([mxX,0])[0]-6,T([mxX,0])[1]+16,'X','var(--mut)')+ZT(T([mxX,mxX*Math.tan(ZRAD(x))])[0]-6,T([mxX,mxX*Math.tan(ZRAD(x))])[1]-6,'Y','var(--mut)');
 return ZSV(mxX+50,H+30,g)}
GEN.x_zig=()=>{const k=rint(3,4);const x=pick(k===4?[12,14,15,16,18,20,22,24]:[15,18,20,24,25,28,30]);const m=rint(0,2);
 const cond=k===4?'AP₁ = P₁P₂ = P₂P₃ = P₃P₄':'AP₁ = P₁P₂ = P₂P₃';const pre=`∠XAY에서 점 P₁, P₃은 반직선 AX 위에, 점 P₂${k===4?', P₄':''}는 반직선 AY 위에 있어요. ${cond}이에요.`;
 const fig=zigFig(x,k);const base=['△AP₁P₂: AP₁ = P₁P₂ → ∠AP₂P₁ = ∠A = x','P₁에서의 외각: ∠P₂P₁P₃ = x + x = 2x, P₁P₂ = P₂P₃ → ∠P₂P₃P₁ = 2x','P₂에서의 외각: ∠P₃P₂Y = x + 2x = 3x'+(k===4?', P₂P₃ = P₃P₄ → ∠P₃P₄P₂ = 3x':'')];
 if(k===4){if(m===0)return numIn(`${pre} ∠AP₄P₃ = ${3*x}°이면 ∠P₂P₃P₄의 크기는?`,180-6*x,[x,3*x,180-3*x,180-4*x,4*x],'°','x_zig',{fig,steps:[...base,`3x = ${3*x}° → x = ${x}°`,`△P₂P₃P₄: ∠P₂P₃P₄ = 180° − 3x − 3x = ${180-6*x}°`]});
  if(m===1)return numIn(`${pre} ∠P₄P₃X = ${4*x}°이면 ∠XAY의 크기는?`,x,[2*x,x+4,x-3,4*x,3*x],'°','x_zig',{fig,steps:[...base,'P₃에서의 외각: ∠P₄P₃X = ∠A + ∠AP₄P₃ = x + 3x = 4x',`4x = ${4*x}° → x = ${x}°`]});
  return numIn(`${pre} ∠XAY = ${x}°이면 ∠P₁P₂P₃의 크기는?`,180-4*x,[180-2*x,3*x,180-3*x,2*x,4*x],'°','x_zig',{fig,steps:[...base.slice(0,2),`△P₁P₂P₃: ∠P₁P₂P₃ = 180° − 2x − 2x = ${180-4*x}°`]})}
 if(m===0)return numIn(`${pre} ∠XAY = ${x}°이면 ∠P₁P₂P₃의 크기는?`,180-4*x,[180-2*x,3*x,180-3*x,2*x],'°','x_zig',{fig,steps:[...base.slice(0,2),`△P₁P₂P₃: 180° − 2x − 2x = ${180-4*x}°`]});
 if(m===1)return numIn(`${pre} ∠AP₃P₂ = ${2*x}°이면 ∠P₁P₂P₃의 크기는?`,180-4*x,[180-2*x,2*x,180-6*x,4*x],'°','x_zig',{fig,steps:[...base.slice(0,2),`2x = ${2*x}° → x = ${x}°`,`△P₁P₂P₃: 180° − 2x − 2x = ${180-4*x}°`]});
 return numIn(`${pre} ∠P₃P₂Y = ${3*x}°이면 ∠XAY의 크기는?`,x,[3*x/2,2*x,x+5,x-5],'°','x_zig',{fig,steps:[...base,`3x = ${3*x}° → x = ${x}°`]})};

/* 2. 동심원 고리 부채꼴 */
function ringFig(th,r,R,l1,l2,d){const S=140/R;const c=[150,175];const a0=90+th/2,a1=90-th/2;const ro=R*S,ri=r*S;
 const P=(rr,dg)=>zpp(c,rr,dg);const o1=P(ro,a0),o2=P(ro,a1),i2=P(ri,a1),i1=P(ri,a0);
 const path=`M${o1[0].toFixed(1)} ${o1[1].toFixed(1)} ${zArc(c,ro,a0,a1)} L${i2[0].toFixed(1)} ${i2[1].toFixed(1)} ${zArc(c,ri,a1,a0)} Z`;
 const ys=[o1[1],o2[1],i1[1],i2[1],c[1]-ro];const top=Math.min(...ys)-26,bot=Math.max(...ys)+26;
 return ZSV(300,bot-top,`<g transform="translate(0,${-top})"><path d="${path}" ${zsh}/>${ZT(c[0],c[1]-ro-8,l2,'var(--priT)')}${ZT(c[0],c[1]-ri+18,l1,'var(--priT)')}${ZT((o2[0]+i2[0])/2+16,(o2[1]+i2[1])/2,d,'var(--priT)')}</g>`)}
GEN.x_ring=()=>{for(let g=0;g<200;g++){const th=pick([60,72,90,120,135,144,150]);const r=rint(2,12),d=rint(4,20);const R=r+d;const a1=r*th/180,a2=R*th/180;
  if(!Number.isInteger(a1)||!Number.isInteger(a2)||((a1+a2)*d)%2)continue;const area=(a1+a2)*d/2;const m=rint(0,2);
  const P1=piStr(a1,0),P2=piStr(a2,0);const fig=ringFig(th,r,R,P1,P2,d);const q0=`중심이 같은 두 원에서 두 호와 두 선분으로 둘러싸인 도형이에요. 두 호의 길이가 ${P1}, ${P2}이고 두 선분의 길이가 각각 ${d}일 때,`;
  const st=[`작은 반지름을 r이라 하면 호의 길이는 반지름에 비례 → r : (r + ${d}) = ${a1} : ${a2}`,`${a2}r = ${a1}r + ${a1*d} → ${a2-a1}r = ${a1*d} → r = ${r}, 큰 반지름 ${R}`,`중심각: 2π × ${r} × (x/360) = ${P1} → x = ${th}°`];
  if(m===0)return numIn(`${q0} 이 도형의 넓이는?`,piStr(area,0),[area*2,a2*d,(a2-a1)*d,area+d,a1*d,area+2*d,area-d,(a1+a2)*d+d].filter(v=>v>0&&v!==area).map(v=>piStr(v,0)),'','x_ring',{fig,alt:[`${area}pi`],steps:[...st,`넓이 = (큰 부채꼴) − (작은 부채꼴) = ½×${R}×${P2} − ½×${r}×${P1} = ${piStr(area,0)}`,`빠른 공식: ½ × (${P1} + ${P2}) × ${d} = ${piStr(area,0)} (사다리꼴처럼!)`]});
  if(m===1)return numIn(`${q0} 이 부채꼴들의 중심각의 크기는?`,th,[th/2,180-th,th+30,360-th].filter(v=>v>0),'°','x_ring',{fig,steps:st});
  return numQ(`${q0} 처음 작은 원의 반지름의 길이는?`,r,[R,d,r+2,a1,Math.max(1,r-2)],'','x_ring',{fig,steps:st.slice(0,2)})}};

/* 3. 직각이등변삼각형 + 두 부채꼴 */
function leafFig(mode){const h=110,c=[150,150];const B=[c[0]-h,c[1]],C=[c[0]+h,c[1]],A=[c[0],c[1]-h];const r=h*Math.SQRT2;const P=[B[0]+r,c[1]],Q=[C[0]-r,c[1]];
 const lens=`M${Q[0].toFixed(1)} ${Q[1]} A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${A[0]} ${A[1]} A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${P[0].toFixed(1)} ${P[1]} Z`;
 let g='';if(mode==='lens')g+=`<path d="${lens}" ${zsh}/>`;else{g+=`<path d="M${B[0]} ${B[1]} L${A[0]} ${A[1]} L${C[0]} ${C[1]} Z" fill="var(--pri)" fill-opacity=".22"/><path d="${lens}" fill="var(--card,#fff)" stroke="var(--ink)" stroke-width="1.7"/>`}
 g+=ZL(B,A)+ZL(A,C)+ZL(B,C)+`<path d="M${Q[0].toFixed(1)} ${Q[1]} A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${A[0]} ${A[1]} A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${P[0].toFixed(1)} ${P[1]}" fill="none" stroke="var(--ink)" stroke-width="1.7"/>`;
 g+=ZT(B[0]-8,B[1]+16,'B')+ZT(C[0]+8,C[1]+16,'C')+ZT(A[0],A[1]-8,'A')+ZT(P[0],P[1]+18,'P')+ZT(Q[0],Q[1]+18,'Q')+`<path d="M${A[0]-8} ${A[1]+8} L${A[0]} ${A[1]+16} L${A[0]+8} ${A[1]+8}" fill="none" stroke="var(--ink)"/>`;
 return ZSV(300,180,g)}
GEN.x_leaf=()=>{const r=pick([4,8,12]);const m=rint(0,2);const S=r*r/4,T=r*r/2;/* 부채꼴 하나 = πr²/8 */
 const st=[`∠B = ∠C = 45° → 부채꼴 하나 = π×${r}²×45/360 = ${r*r/8}π`,`두 부채꼴의 넓이 합 = ${S}π (삼각형을 다 덮고 가운데가 두 번 겹쳐요)`,`삼각형 넓이 = ½×${r}×${r} = ${T}`];
 const q0=`(단위: cm, cm²) ∠A = 90°이고 AB = AC = ${r}cm인 직각이등변삼각형 ABC에서, 점 B, C를 중심으로 하고 반지름이 ${r}cm인 원이 BC와 만나는 점을 각각 P, Q라 할 때,`;
 if(m===0)return numIn(`${q0} 두 부채꼴이 겹쳐진 색칠한 부분의 넓이는?`,piStr(S,-T),[piStr(S,-r*r),piStr(S/2,-T/2),piStr(2*S,-T),piStr(S,-T/2),piStr(r*r/8,0)],'','x_leaf',{fig:leafFig('lens'),alt:piAlt(S,-T),steps:[...st,`겹친 부분 = (두 부채꼴 합) − (삼각형) = ${piStr(S,-T)}`]});
 if(m===1)return numIn(`${q0} 삼각형에서 두 부채꼴이 겹친 부분을 뺀 나머지(색칠한 부분)의 넓이는?`,piStr(-S,r*r),[piStr(S,-T),piStr(-S,T),piStr(-S/2,T),piStr(-S,2*r*r)],'','x_leaf',{fig:leafFig('rest'),alt:piAlt(-S,r*r),steps:[...st,`겹친 부분 = ${piStr(S,-T)}`,`나머지 = ${T} − (${piStr(S,-T)}) = ${piStr(-S,r*r)}`]});
 return numQ(`${q0} 두 부채꼴 중 한 부채꼴에만 속하는 부분(겹치지 않은 부분)의 넓이의 합은?`,piStr(-S,r*r),[piStr(S,-T),piStr(-S,T),piStr(S,0),piStr(-S/2,T)],'','x_leaf',{fig:leafFig('rest'),steps:[...st,'두 부채꼴이 삼각형을 빈틈없이 덮으므로, 한 부채꼴에만 속하는 부분 = 삼각형 − 겹친 부분',`= ${T} − (${piStr(S,-T)}) = ${piStr(-S,r*r)}`]})};

/* 4. 호 n등분 + 수선의 발 등적변형 */
function eqFig(n,i,toB){const c=[30,200],R=170;let g='';const a1=i*90/n,a2=(n-i)*90/n;const p1=zpp(c,R,toB?a2:a1),p2=zpp(c,R,toB?a1:a2);
 const f=p=>toB?[p[0],c[1]]:[c[0],p[1]];const f1=f(p1),f2=f(p2);
 g+=`<path d="M${f1[0].toFixed(1)} ${f1[1].toFixed(1)} L${p1[0].toFixed(1)} ${p1[1].toFixed(1)} ${zArc(c,R,toB?a2:a1,toB?a1:a2)} L${f2[0].toFixed(1)} ${f2[1].toFixed(1)} Z" ${zsh}/>`;
 g+=`<path d="M${c[0]} ${c[1]} L${c[0]} ${c[1]-R} ${zArc(c,R,90,0)} Z" fill="none" stroke="var(--ink)" stroke-width="1.7"/>`;
 for(let k=1;k<n;k++){const p=zpp(c,R,k*90/n);g+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.4"/>`}
 g+=ZT(c[0]-10,c[1]+14,'O')+ZT(c[0]-10,c[1]-R+4,'A')+ZT(c[0]+R+10,c[1]+14,'B');return ZSV(230,230,g)}
GEN.x_eq=()=>{const cfg=pick([[3,1],[4,1],[6,1],[6,2],[5,1],[5,2]]);const [n,i]=cfg;const ang=(n-2*i)*90/n;const r=pick([6,8,10,12].filter(r=>Number.isInteger(r*r*ang/360*100)));const toB=rint(0,1);
 const a=r*r*ang/360;const aS=Number.isInteger(a)?a:+a.toFixed(2);const ord=['','첫','두','세','네','다섯'];
 const q=`반지름이 ${r}cm, 중심각이 90°인 부채꼴 AOB에서 호 AB를 ${n}등분하는 점을 A에서 가까운 것부터 차례로 잡았어요. A에서 ${ord[i]} 번째 점과 B에서 ${ord[i]} 번째 점에서 선분 ${toB?'OB':'OA'}에 수선을 그었을 때, 두 수선과 선분 ${toB?'OB':'OA'}, 호로 둘러싸인 색칠한 부분의 넓이는?`;
 return numIn(q,`${aS}π`,[...new Set([r*r*(90/n)/360,a*2,r*r/4,a+r/2,r*r*((n-i)*90/n)/360,a/2,a+r,r*r/8,a*3].map(v=>+v.toFixed(2)))].filter(v=>v!==+a.toFixed(2)).map(v=>`${v}π`),'cm²','x_eq',{fig:eqFig(n,i,toB),alt:[`${aS}pi`],steps:[`두 점의 중심각 위치는 ${i*90/n}°, ${(n-i)*90/n}°로 대칭이에요`,'두 점과 O, 수선의 발로 만든 두 직각삼각형은 합동 → 넓이가 같아요',`색칠한 부분 = 부채꼴 + 한 삼각형 − 다른 삼각형 = 가운데 부채꼴`,`중심각 ${ang}° → π×${r}²×${ang}/360 = ${aS}π`]})};

/* 5. 구멍 뚫린 입체 */
GEN.x_hole=()=>{const m=rint(0,3);
 if(m===0){const R=rint(3,6),r=rint(1,R-1),h=rint(4,10);const s=2*(R*R-r*r)+2*R*h+2*r*h;
  return numIn(`밑면의 반지름이 ${R}, 높이가 ${h}인 원기둥의 가운데를 반지름이 ${r}인 원기둥 모양으로 완전히 뚫었어요. 남은 입체도형의 겉넓이는?`,`${s}π`,[`${s-2*r*h}π`,`${2*R*R+2*R*h}π`,`${s+2*r*r}π`,`${2*(R*R-r*r)+2*R*h}π`,`${s-2*(R*R-r*r)}π`],'','x_hole',{fig:cylHoleFig(),alt:[`${s}pi`],steps:[`밑넓이(도넛) = π×${R}² − π×${r}² = ${R*R-r*r}π, 위아래 2개 → ${2*(R*R-r*r)}π`,`바깥 옆넓이 = 2π×${R}×${h} = ${2*R*h}π`,`구멍 안쪽 옆넓이 = 2π×${r}×${h} = ${2*r*h}π ← 빼먹기 쉬운 함정!`,`합 = ${s}π`]})}
 if(m===1){const a=pick([4,6,8,10]),r=rint(1,a/2-1),h=rint(5,12);const pc=2*r*h-2*r*r,cn=2*a*a+4*a*h;
  return numIn(`밑면이 한 변 ${a}인 정사각형이고 높이가 ${h}인 사각기둥의 가운데를 밑면의 반지름이 ${r}인 원기둥 모양으로 완전히 뚫었어요. 남은 입체도형의 겉넓이는?`,piStr(pc,cn),[piStr(-2*r*r,cn),piStr(2*r*h,cn),piStr(pc,2*a*a+2*a*h),piStr(2*r*h+2*r*r,cn)],'','x_hole',{alt:piAlt(pc,cn),steps:[`밑면 2개 = 2×(${a}² − π×${r}²) = ${2*a*a} − ${2*r*r}π`,`바깥 옆면 = 4×${a}×${h} = ${4*a*h}`,`구멍 옆넓이 = 2π×${r}×${h} = ${2*r*h}π`,`합 = ${piStr(pc,cn)}`]})}
 if(m===2){const R=rint(2,6),h=rint(4,10);const pc=R*R+R*h,cn=2*R*h;
  return numIn(`밑면의 반지름이 ${R}, 높이가 ${h}인 원기둥을 두 밑면의 중심을 지나는 평면으로 잘라 반으로 나누었어요. 그중 한 조각의 겉넓이는?`,piStr(pc,cn),[`${pc}π`,piStr(2*R*R+R*h,cn),piStr(pc,R*h),piStr(R*R+2*R*h,cn)],'','x_hole',{alt:piAlt(pc,cn),steps:[`반원 밑면 2개 = π×${R}²÷2×2 = ${R*R}π`,`곡면 = 2π×${R}×${h}÷2 = ${R*h}π`,`잘린 직사각형 면 = 지름×높이 = ${2*R}×${h} = ${cn} ← 놓치기 쉬운 면`,`합 = ${piStr(pc,cn)}`]})}
 const R=rint(3,6),r=rint(1,R-1),h=rint(4,10);const v=(R*R-r*r)*h;
 return numIn(`밑면의 반지름이 ${R}, 높이가 ${h}인 원기둥의 가운데를 반지름이 ${r}인 원기둥 모양으로 뚫었어요. 남은 입체도형의 부피는?`,`${v}π`,[`${R*R*h}π`,`${(R-r)*(R-r)*h}π`,`${v*2}π`,`${(R*R+r*r)*h}π`],'','x_hole',{fig:cylHoleFig(),alt:[`${v}pi`],steps:[`(π×${R}² − π×${r}²) × ${h} = ${v}π`,'(R − r)²으로 계산하면 틀려요!']})};
function cylHoleFig(){return ZSV(200,190,`<ellipse cx="100" cy="35" rx="80" ry="22" fill="var(--pri)" fill-opacity=".15" stroke="var(--ink)" stroke-width="1.7"/><ellipse cx="100" cy="35" rx="25" ry="8" fill="var(--card,#fff)" stroke="var(--ink)" stroke-width="1.7"/>${ZL([20,35],[20,155])}${ZL([180,35],[180,155])}<path d="M20 155 A80 22 0 0 0 180 155" fill="none" stroke="var(--ink)" stroke-width="1.7"/><path d="M20 155 A80 22 0 0 1 180 155" fill="none" stroke="var(--ink)" stroke-dasharray="5 4"/>${ZL([75,35],[75,155],1)}${ZL([125,35],[125,155],1)}<ellipse cx="100" cy="155" rx="25" ry="8" fill="none" stroke="var(--ink)" stroke-dasharray="5 4"/>`)}

/* 6. 수로 (단위 변환 함정) */
GEN.x_flow=()=>{for(let g=0;g<300;g++){const sh_=rint(0,1);let area,desc,st0;
  if(sh_===0){const b=rint(2,6),a=b+2*rint(1,3),h=pick([1,1.5,2,2.5,3]);area=(a+b)*h/2;desc=`윗변 ${a}m, 아랫변 ${b}m, 깊이 ${h}m인 사다리꼴`;st0=`단면 넓이 = (${a} + ${b}) × ${h} ÷ 2 = ${area}m²`}
  else{const w=rint(2,6),h1=pick([1,1.5,2]),h2=pick([1,2,3]);area=w*h1+w*h2/2;desc=`가로 ${w}m, 세로 ${h1}m인 직사각형 아래에 밑변 ${w}m, 높이 ${h2}m인 삼각형이 붙은 오각형`;st0=`단면 넓이 = ${w}×${h1} + ${w}×${h2}÷2 = ${area}m²`}
  const u=pick(['s-m','m-s','h-m']);let v,t,dist,tx,s1;
  if(u==='s-m'){v=pick([0.2,0.3,0.4,0.5]);t=pick([2,3,5,10]);dist=v*60*t;tx=`초속 ${v}m로 ${t}분 동안`;s1=`${t}분 = ${t*60}초 → 흐른 거리 = ${v} × ${t*60} = ${+dist.toFixed(2)}m`}
  else if(u==='m-s'){v=pick([12,18,24,30]);t=pick([20,30,40,50]);dist=v*t/60;tx=`분속 ${v}m로 ${t}초 동안`;s1=`${t}초 = ${t}/60분 → 흐른 거리 = ${v} × ${t}/60 = ${+dist.toFixed(2)}m`}
  else{v=pick([0.36,0.72,1.08]);t=pick([5,10,20]);dist=v*1000/60*t;tx=`시속 ${v}km로 ${t}분 동안`;s1=`시속 ${v}km = 분속 ${+(v*1000/60).toFixed(2)}m → ${t}분 동안 ${+dist.toFixed(2)}m`}
  const vol=area*dist;if(!Number.isInteger(vol)||!Number.isInteger(+dist.toFixed(6)))continue;
  const wrong=[area*v*t,vol*60,vol/2,area*dist*2,Math.round(vol/60)].map(x=>+x.toFixed(2));
  return numIn(`어떤 수로의 단면이 ${desc} 모양이에요. 이 수로에 물이 ${tx} 흐를 때 흐르는 물의 양은? (단, 물은 단면을 가득 채워 일정하게 흐른다.)`,vol,wrong,'m³','x_flow',{steps:[st0,s1,`물의 양 = 단면 넓이 × 흐른 거리 = ${area} × ${+dist.toFixed(2)} = ${vol}m³`,'단위(초·분·시, km·m)를 맞추지 않으면 함정에 걸려요']})}};

/* 7. 각뿔대 쪼개기 */
GEN.x_frust=()=>{const e=rint(1,3),h=pick([3,6,9]);const a=rint(3,8);const A=a+2*e;
 const c1=a*a*h,c2=4*e*h*a/2*1,c3=4*e*e*h/3;const V=c1+2*e*h*a+c3;const m=rint(0,2);
 const st=[`가운데 사각기둥: ${a}×${a}×${h} = ${a*a*h}`,`네 변 쪽 삼각기둥 4개: (½×${e}×${h})×${a}×4 = ${2*e*h*a}`,`네 귀퉁이 사각뿔 4개: ⅓×${e}×${e}×${h}×4 = ${c3}`];
 if(m<2)return numIn(`윗면이 한 변 ${a}인 정사각형, 아랫면이 한 변 ${A}인 정사각형이고 높이가 ${h}인 정사각뿔대가 있어요. 윗면의 각 변을 포함하고 밑면에 수직인 평면으로 잘라 부피를 구하면?`,V,[a*a*h+2*e*h*a,V+2*c3,A*A*h,(a*a+A*A)*h/2,a*a*h+e*h*a+c3,V-c3/2],'','x_frust',{steps:[...st,`합 = ${V}`,'각뿔대 부피는 잘라 낸 각뿔의 높이를 몰라도 쪼개서 구할 수 있어요']});
 const per=a*a+2*e*a+4*e*e/3;return numIn(`윗면이 한 변 ${a}인 정사각형, 아랫면이 한 변 ${A}인 정사각형인 정사각뿔대의 부피가 ${V}일 때, 높이는? (윗면의 각 변을 포함하고 밑면에 수직인 평면으로 잘라서 생각한다.)`,h,[h+3,h*2,Math.max(1,h-1),h+1,Math.round(V/(A*A))].filter(v=>v!==h),'','x_frust',{steps:[`높이를 h라 하면 가운데 ${a*a}h + 삼각기둥 ${2*e*a}h + 사각뿔 ${4*e*e}/3 h`,`= (${3*a*a+6*e*a+4*e*e}/3) h = ${V}`,`h = ${V} × 3 ÷ ${3*a*a+6*e*a+4*e*e} = ${h}`]})};

/* 8. 원기둥·구·원뿔 1:2:3 */
GEN.x_ratio=()=>{const r=pick([3,6,9]);const sp=4*r**3/3,co=2*r**3/3,cy=2*r**3;const m=rint(0,3);
 const pre=`원기둥 안에 구와 원뿔이 꼭 맞게 들어 있어요.`;const st=[`원뿔 : 구 : 원기둥 = 1 : 2 : 3`,`구의 반지름 ${r} → 구 ${sp}π, 원뿔 ${co}π, 원기둥 ${cy}π`];
 if(m===0)return numIn(`${pre} 구의 겉넓이가 ${4*r*r}π일 때, 원뿔과 원기둥의 부피의 합은?`,`${co+cy}π`,[`${sp+cy}π`,`${cy}π`,`${co+sp}π`,`${(co+cy)*2}π`],'','x_ratio',{alt:[`${co+cy}pi`],steps:[`4πr² = ${4*r*r}π → r = ${r}`,...st,`원뿔 + 원기둥 = ${co+cy}π`]});
 if(m===1)return numQ(`${pre} (원기둥의 부피) − (원뿔의 부피)는 구의 부피의 몇 배인가?`,'1배',['2배','3배','½배','1.5배'],'','x_ratio',{steps:[...st.slice(0,1),'원기둥 − 원뿔 = 3 − 1 = 2 = 구','→ 정확히 1배!']});
 if(m===2)return numIn(`${pre} 원뿔의 부피가 ${co}π일 때, 구와 원기둥의 부피의 차는?`,`${cy-sp}π`,[`${sp}π`,`${cy}π`,`${co*2}π`,`${cy+sp}π`],'','x_ratio',{alt:[`${cy-sp}pi`],steps:[...st,`원기둥 − 구 = ${cy-sp}π (= 원뿔의 부피와 같아요)`]});
 return numIn(`${pre} 원기둥의 겉넓이가 ${6*r*r}π일 때, 구의 부피는?`,`${sp}π`,[`${cy}π`,`${co}π`,`${4*r*r}π`,`${sp*2}π`],'','x_ratio',{alt:[`${sp}pi`],steps:[`원기둥의 높이 = 2r → 겉넓이 = 2πr² + 2πr×2r = 6πr²`,`6πr² = ${6*r*r}π → r = ${r}`,`구 = ⁴⁄₃π×${r}³ = ${sp}π`]})};

/* 9. 모두 고르시오 (정답 1~3개 무작위) */
function multiQ(q,T,F,type,extra){const neg=extra&&extra.neg;const k=Math.min(extra&&extra.k||rint(1,3),T.length,3);const its=shuf([...shuf(T).slice(0,k).map(x=>({s:x[0],ans:1,ok:!neg,tag:neg?'❌ 옳지 않음':'⭕ 옳음',why:x[1]})),...shuf(F).slice(0,5-k).map(x=>({s:x[0],ok:!!neg,tag:neg?'⭕ 옳음':'❌ 옳지 않음',why:x[1]}))]);
 return Object.assign({q,o:its.map(x=>x.s),a:its.filter(x=>x.ans).map(x=>x.s),multi:true,ex:its,type},(({k,neg,...r})=>r)(extra||{}))}
const diagN=n=>n*(n-3)/2;
GEN.m_poly=()=>{const n=rint(7,16),k=rint(6,15),j=rint(5,12),neg=rint(0,1);
 const T=[[`${n}각형의 대각선의 총 개수는 ${diagN(n)}개이다.`,`${n}×${n-3}÷2`],[`n각형의 한 꼭짓점에서 그은 대각선으로 나누어지는 삼각형은 (n − 2)개이다.`,'맞아요'],[`n각형의 내부의 한 점에서 각 꼭짓점에 선분을 그으면 삼각형이 n개 생긴다.`,'꼭짓점 수만큼 n개'],[`정${k}각형의 한 외각의 크기는 ${+(360/k).toFixed(2)}°이다.`,'360 ÷ n'],[`한 꼭짓점에서 그을 수 있는 대각선이 ${j-3}개인 다각형은 ${j}각형이다.`,'n − 3'],[`다각형의 외각의 크기의 합은 변의 개수와 관계없이 360°이다.`,'항상 360°'],[`내각의 크기의 합이 ${180*(k-2)}°인 다각형은 ${k}각형이다.`,'180(n−2)']];
 const F=[[`정다각형의 대각선의 길이는 모두 같다.`,'정육각형만 봐도 짧은 대각선과 긴 대각선이 있어요'],[`${n}각형의 대각선의 총 개수는 ${n*(n-3)}개이다.`,`2로 나눠야 해요 → ${diagN(n)}개`],[`n각형의 한 꼭짓점에서 그을 수 있는 대각선은 (n − 2)개이다.`,'(n − 3)개'],[`n각형의 내부의 한 점에서 각 꼭짓점에 선분을 그으면 삼각형이 (n − 2)개 생긴다.`,'n개'],[`모든 변의 길이가 같은 다각형은 정다각형이다.`,'각의 크기도 같아야 해요 (마름모!)'],[`정${k}각형의 한 내각의 크기는 ${+(360/k).toFixed(2)}°이다.`,'그건 외각이에요'],[`다각형의 내각의 크기의 합은 항상 360°이다.`,'외각의 합이 360°'],[`한 꼭짓점에서 그을 수 있는 대각선의 개수가 오각형의 대각선의 총 개수와 같은 다각형은 칠각형이다.`,'오각형 대각선 5개 → n − 3 = 5 → 팔각형']];
 return neg?multiQ('다각형에 대한 다음 설명 중 옳지 않은 것을 모두 고르면?',F,T,'m_poly',{neg:1}):multiQ('다각형에 대한 다음 설명 중 옳은 것을 모두 고르면?',T,F,'m_poly')};
const PH=n=>[[`${n}각기둥`,2*n,3*n,n+2],[`${n}각뿔`,n+1,2*n,n+1],[`${n}각뿔대`,2*n,3*n,n+2]];
const REGP=[['정사면체',4,6,4],['정육면체',8,12,6],['정팔면체',6,12,8],['정십이면체',20,30,12],['정이십면체',12,30,20]];
const ZNUM=['','','','삼','사','오','육','칠','팔','구','십','십일','십이','십삼','십사','십오','십육','십칠','십팔','십구','이십'];
GEN.m_cond=()=>{for(let g=0;g<200;g++){const pool=[];for(let n=3;n<=20;n++)PH(n).forEach(p=>pool.push([p[0].replace(String(n),ZNUM[n]),p[1],p[2],p[3]]));REGP.forEach(p=>pool.push(p));
  const keys=[['꼭짓점',1],['모서리',2],['면',3]];const two=shuf(keys).slice(0,2);const tgt=pick(pool);const ok=pool.filter(p=>two.every(k=>p[k[1]]===tgt[k[1]]));const no=pool.filter(p=>!ok.includes(p)&&two.some(k=>p[k[1]]===tgt[k[1]]||Math.abs(p[k[1]]-tgt[k[1]])<=3));
  if(ok.length<1||ok.length>3||no.length<5-ok.length)continue;const info=p=>`꼭짓점 ${p[1]}, 모서리 ${p[2]}, 면 ${p[3]}`;
  return multiQ(`다음 조건을 모두 만족하는 다면체를 모두 고르면?\n(조건 1) ${two[0][0]}의 개수는 ${tgt[two[0][1]]}개이다.\n(조건 2) ${two[1][0]}의 개수는 ${tgt[two[1][1]]}개이다.`,ok.map(p=>[p[0],info(p)]),no.map(p=>[p[0],info(p)]),'m_cond',{k:ok.length,rules:['n각기둥·n각뿔대: 꼭짓점 2n, 모서리 3n, 면 n+2','n각뿔: 꼭짓점 n+1, 모서리 2n, 면 n+1']})}};
GEN.m_reg=()=>{const T=[['정다면체는 다섯 종류뿐이다.','정사면체·정육면체·정팔면체·정십이면체·정이십면체'],['정이십면체를 둘러싸고 있는 면의 모양은 정삼각형이다.','맞아요'],['한 꼭짓점에 모인 면의 개수가 3인 정다면체는 정사면체, 정육면체, 정십이면체이다.','맞아요'],['정팔면체와 정육면체는 모서리의 개수가 12개로 같다.','둘 다 12'],['정십이면체와 정이십면체는 모서리의 개수가 30개로 같다.','둘 다 30'],['면의 모양이 정삼각형인 정다면체는 세 가지이다.','정사면체·정팔면체·정이십면체'],['정십이면체의 꼭짓점의 개수는 20개이다.','맞아요']];
 const F=[['각 꼭짓점에 모인 면의 개수가 같은 다면체는 정다면체이다.','모든 면이 합동인 정다각형이어야 해요'],['정다면체는 면의 모양에 따라 이름이 결정된다.','면의 개수로 이름이 정해져요'],['면의 모양이 정오각형인 정다면체는 두 가지이다.','정십이면체 하나뿐'],['정육각형으로 이루어진 정다면체가 있다.','한 꼭짓점에 360° 이상 → 만들 수 없어요'],['정팔면체의 꼭짓점의 개수는 8개이다.','6개'],['한 꼭짓점에 모인 면의 개수가 4인 정다면체는 정육면체이다.','정팔면체'],['정이십면체의 꼭짓점의 개수는 20개이다.','12개']];
 return rint(0,1)?multiQ('정다면체에 대한 설명 중 옳은 것을 모두 고르면?',T,F,'m_reg'):multiQ('정다면체에 대한 설명 중 옳지 않은 것을 모두 고르면?',F,T,'m_reg',{neg:1})};
GEN.m_rot=()=>{const T=[['원뿔대를 회전축에 수직인 평면으로 자른 단면은 원이다.','맞아요'],['구는 어느 방향으로 잘라도 단면이 원이다.','맞아요'],['원기둥을 회전축을 포함하는 평면으로 자른 단면은 직사각형이다.','맞아요'],['원뿔을 회전축을 포함하는 평면으로 자른 단면은 이등변삼각형이다.','맞아요'],['원뿔대의 전개도에는 사다리꼴이 없다.','옆면은 부채꼴의 일부(굽은 띠)']];
 const F=[['원뿔대의 전개도에는 사다리꼴이 있다.','옆면은 사다리꼴이 아니에요'],['원기둥을 회전축에 수직인 평면으로 자른 단면은 직사각형이다.','원'],['직각삼각형을 빗변을 축으로 회전하면 원뿔이 된다.','원뿔 두 개를 붙인 모양'],['회전체를 회전축을 포함하는 평면으로 자른 단면은 모두 합동인 원이다.','선대칭 도형, 원은 아님'],['구의 전개도를 그릴 수 있다.','구는 전개도가 없어요']];
 return rint(0,1)?multiQ('회전체에 대한 설명 중 옳은 것을 모두 고르면?',T,F,'m_rot'):multiQ('회전체에 대한 설명 중 옳지 않은 것을 모두 고르면?',F,T,'m_rot',{neg:1})};

/* 10. 외각의 이등분선 교점 */
GEN.x_exb=()=>{const m=rint(0,2);
 if(m===0){const A=pick([20,30,40,50,60,70,80,100,110,120]);const I=90+A/2,D=90-A/2;return numIn(`△ABC에서 ∠B, ∠C의 이등분선의 교점을 I, ∠B, ∠C의 외각의 이등분선의 교점을 D라 하자. ∠BIC = ${I}°일 때, ∠BDC의 크기는?`,D,[I,180-I+A,A,90+D,A/2].filter(v=>v!==D),'°','x_exb',{steps:[`∠BIC = 90° + ½∠A = ${I}° → ∠A = ${A}°`,`∠BDC = 90° − ½∠A = ${D}°`,'(한 번에) ∠BIC + ∠BDC = 180° — BI ⟂ BD, CI ⟂ CD라서 사각형 IBDC에서 두 직각']})}
 if(m===1){const A=pick([40,60,80,100,120,140]);const D=90-A/2,E=A/2;return numIn(`△ABC에서 ∠B, ∠C의 외각의 이등분선의 교점을 D, ∠B의 이등분선과 ∠C의 외각의 이등분선의 교점을 E라 하자. ∠BDC = ${D}°일 때, ∠BEC의 크기는?`,E,[D,90+E,A,180-D].filter(v=>v!==E),'°','x_exb',{steps:[`∠BDC = 90° − ½∠A = ${D}° → ∠A = ${A}°`,'∠B 내각 이등분선과 ∠C 외각 이등분선의 교점: ∠BEC = ½∠A',`∠BEC = ${E}°`]})}
 const A=pick([64,80,96,112,128,144,160]);const k=pick([2,3,4]);const v=A/2**k;return numIn(`△ABC에서 ∠B의 이등분선과 ∠C의 외각의 이등분선의 교점을 D₁, △D₁BC에서 ∠D₁BC의 이등분선과 ∠D₁CE의 이등분선의 교점을 D₂라 하고 같은 방법으로 D₃, D₄, ⋯를 잡아요(E는 BC의 연장선 위의 점). ∠A = ${A}°일 때, ∠BD${'₀₁₂₃₄'[k]}C의 크기는?`,v,[A/2,A/2**(k+1),A/k,90-v,A-v].filter(v2=>v2!==v),'°','x_exb',{steps:['내각 이등분선 + 외각 이등분선의 교점 → 각이 ½이 돼요',`∠BD₁C = ½ × ${A}° = ${A/2}°`,`한 번 더 할 때마다 ½ → ∠BD${'₀₁₂₃₄'[k]}C = ${A}° ÷ ${2**k} = ${v}°`]})};
/* 11. 서답형 */
function essay(q,ans,unit,type,steps,alt){return {q:'[서답형] '+q,input:true,a:String(ans),unit:unit||'',accept:[String(ans),...(alt||[])],ashow:`${ans}${unit||''}`,ex:[],type,ph:unit?`답을 단위까지 입력 (예: 12${unit})`:'답 입력',steps,rules:['실제 시험은 풀이 과정까지 써야 해요 (부분 점수)']}}
const RAT=[[13,2],[11,1],[7,2],[8,1],[5,1],[4,1],[3,1],[9,1],[3,2],[17,1],[7,1],[2,1]];
GEN.s_ratio=()=>{const [p,q]=pick(RAT);const ext=180*q/(p+q),n=360/ext;const m=rint(0,2);
 const st=[`한 내각 + 한 외각 = 180° → 한 외각 = 180° × ${q}/${p+q} = ${ext}°`,`360° ÷ n = ${ext}° → n = ${n} (정${ZNUM[n]||n}각형)`];
 if(m===0)return essay(`한 내각의 크기와 한 외각의 크기의 비가 ${p} : ${q}인 정다각형의 내각의 크기의 합을 구하시오.`,180*(n-2),'°','s_ratio',[...st,`내각의 합 = 180° × (${n} − 2) = ${180*(n-2)}°`,'단위(°)가 없으면 감점!']);
 if(m===1)return essay(`한 내각의 크기와 한 외각의 크기의 비가 ${p} : ${q}인 정다각형의 대각선의 총 개수를 구하시오.`,diagN(n),'개','s_ratio',[...st,`대각선 = ${n}×${n-3}÷2 = ${diagN(n)}개`]);
 const k=(n-2)/2;if(Number.isInteger(k))return essay(`내각의 크기의 합과 외각의 크기의 합의 비가 ${k} : 1인 정다각형의 한 내각의 크기를 구하시오.`,180*(n-2)/n,'°','s_ratio',[`외각의 합 = 360° → 내각의 합 = ${360*k}°`,`180°×(n − 2) = ${360*k}° → n = ${n}`,`한 내각 = ${360*k}° ÷ ${n} = ${180*(n-2)/n}°`]);
 return essay(`한 내각의 크기와 한 외각의 크기의 비가 ${p} : ${q}인 정다각형의 한 꼭짓점에서 그을 수 있는 대각선의 개수를 구하시오.`,n-3,'개','s_ratio',[...st,`n − 3 = ${n-3}개`])};
GEN.s_split=()=>{const k=pick([2,3,4,5]);const N=k**3;const m=rint(0,2);
 if(m===0)return essay(`반지름이 R인 구 모양의 지방 덩어리를 크기가 같은 구 모양 알갱이 ${N}개로 잘게 나누었어요. 알갱이들의 겉넓이의 합은 처음 덩어리의 겉넓이의 몇 배인지 구하시오. (부피는 변하지 않는다.)`,k,'배','s_split',[`작은 구의 반지름을 r이라 하면 ${N} × ⁴⁄₃πr³ = ⁴⁄₃πR³ → r³ = R³/${N} → r = R/${k}`,`처음 겉넓이 = 4πR²`,`알갱이 겉넓이 합 = ${N} × 4π(R/${k})² = ${N/(k*k)} × 4πR²`,`→ ${k}배 (소화가 잘 되는 이유!)`]);
 if(m===1)return essay(`한 모서리의 길이가 a인 정육면체를 똑같은 작은 정육면체 ${N}개로 잘랐어요. 작은 정육면체들의 겉넓이의 합은 처음 정육면체의 겉넓이의 몇 배인지 구하시오.`,k,'배','s_split',[`한 모서리를 ${k}등분 → 작은 정육면체 한 모서리 = a/${k}`,`처음 겉넓이 = 6a²`,`합 = ${N} × 6(a/${k})² = ${k} × 6a²`,`→ ${k}배`]);
 return essay(`반지름이 R인 구를 크기가 같은 작은 구로 나누었더니 겉넓이의 합이 처음의 ${k}배가 되었어요. 작은 구는 몇 개인지 구하시오. (부피는 변하지 않는다.)`,N,'개','s_split',[`작은 구 반지름 = R/m 이면 개수 = m³, 겉넓이 = m배`,`m = ${k} → 개수 = ${k}³ = ${N}개`])};

['x_zig','x_exb','m_poly','x_ring','x_leaf','x_eq','m_cond','m_reg','m_rot','x_hole','x_ratio','x_flow','x_frust'].forEach(id=>{const f=GEN[id];GEN[id]=()=>{let q;for(let i=0;i<40;i++){q=f();if(q&&(q.input||(q.o&&q.o.length===5&&new Set(q.o).size===5)))return q}return q}});
TYPES.push(['x_zig','이등변삼각형 지그재그 외각 연쇄 (킬러)','poly',4,'x → 2x → 3x → 4x'],['x_exb','외각의 이등분선 교점','poly',3,'∠BDC = 90° − ½∠A'],['m_poly','다각형 개념 모두 고르기','poly',2,'정답 1~3개'],
 ['x_ring','동심원 고리 넓이·중심각 (킬러)','circ',4,'½ × (두 호의 합) × 폭'],['x_leaf','직각이등변삼각형 + 두 부채꼴','circ',3,'두 부채꼴 합 − 삼각형'],['x_eq','호 n등분 + 수선 등적변형','circ',3,'결국 가운데 부채꼴'],
 ['m_cond','조건 만족 다면체 모두 고르기','solid',2,'꼭짓점·모서리·면'],['m_reg','정다면체 모두 고르기','solid',2,'정답 1~3개'],['m_rot','회전체 모두 고르기','solid',2,'단면·전개도'],
 ['x_hole','구멍 뚫린·반으로 자른 입체','vol',3,'안쪽 옆넓이·잘린 면 함정'],['x_ratio','원기둥·구·원뿔 1:2:3','vol',3,'거꾸로 구하기'],['x_flow','수로 물의 양 (단위 변환)','vol',4,'단면 × 흐른 거리'],['x_frust','정사각뿔대 쪼개기 부피 (킬러)','vol',4,'기둥 + 삼각기둥 + 각뿔, 높이 거꾸로'],
 ['s_ratio','[서답형] 정다각형 내각·외각의 비','poly',5,'n 구하기 → 내각의 합·대각선'],['s_split','[서답형] 쪼갤 때 겉넓이 배수','vol',5,'부피 일정 → 겉넓이 k배']);


/* ===== 서울대신중 실전 고난도 (학생 문제집·기출 변형) — 중1 2학기 범위만 ===== */
const Hgcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const Hfr=(n,d)=>{const g=Hgcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d}return d===1?String(n):`${n}/${d}`};
const Hrat=(a,b)=>{const g=Hgcd(a,b);return `${a/g} : ${b/g}`};
const HP=(p,c)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.6" fill="${c||'var(--ink)'}"/>`;
const HX=(P,Q,R,S)=>{const d=(Q[0]-P[0])*(S[1]-R[1])-(Q[1]-P[1])*(S[0]-R[0]);const t=((R[0]-P[0])*(S[1]-R[1])-(R[1]-P[1])*(S[0]-R[0]))/d;return [P[0]+t*(Q[0]-P[0]),P[1]+t*(Q[1]-P[1])]};

/* 1. 원 + 지름 + 평행한 현 (엇각·이등변) */
function chordFig(a){const c=[130,120],r=95;const P=d=>zpp(c,r,d);const A=P(180),B=P(0),C=P(180-a),E=P(-a),D=P(180-2*a);
 let g=`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="none" stroke="var(--ink)" stroke-width="1.7"/>`+ZL(A,B)+ZL(C,E)+ZL(D,B)+HP(c);
 [[A,'A',-12,5],[B,'B',12,5],[C,'C',-8,-6],[D,'D',-4,-8],[E,'E',8,14]].forEach(([p,t,dx,dy])=>g+=HP(p)+ZT(p[0]+dx,p[1]+dy,t));g+=ZT(c[0]+2,c[1]+18,'O');
 return ZSV(260,240,g)}
GEN.h_chord=()=>{for(let g=0;g<50;g++){const a=pick([20,30,36,40,45]);const L=rint(2,12);const k=(180-2*a)/a;const BD=L*k;if(!Number.isInteger(BD))continue;const m=rint(0,2);
  const st=[`∠BOE = ∠AOC = ${a}° (맞꼭지각)`,`DB ∥ CE → ∠OBD = ∠BOE = ${a}° (엇각)`,`OB = OD (반지름) → ∠ODB = ∠OBD = ${a}°`,`∠BOD = 180° − ${2*a}° = ${180-2*a}°`];
  const q0=`원 O에서 AB, CE는 지름이고 DB ∥ CE예요. ∠AOC = ${a}°, 호 BE의 길이가 ${L}cm일 때,`;
  if(m===0)return numIn(`${q0} 호 BD의 길이는?`,BD,[BD+L,BD-L,L*2,2*BD,L*(180-a)/a].filter(v=>v>0&&Number.isInteger(v)),'cm','h_chord',{fig:chordFig(a),steps:[...st,`호의 길이는 중심각에 비례 → ${a} : ${180-2*a} = ${L} : (호 BD)`,`호 BD = ${BD}cm`]});
  if(m===1)return numIn(`${q0} 호 AD의 길이는?`,2*L,[BD,L,3*L,BD+L],'cm','h_chord',{fig:chordFig(a),steps:[...st,`∠AOD = 180° − ${180-2*a}° = ${2*a}°`,`${a} : ${2*a} = ${L} : (호 AD) → ${2*L}cm`]});
  return numIn(`${q0} 호 CD의 길이는?`,L,[2*L,BD,BD-L,L+2].filter(v=>v>0),'cm','h_chord',{fig:chordFig(a),steps:[...st,`∠AOD = ${2*a}°, ∠AOC = ${a}° → ∠COD = ${a}°`,`∠COD = ∠BOE → 호 CD = 호 BE = ${L}cm (함정: 계산 안 해도 같아요!)`]})}};

/* 2. 두 부채꼴의 반지름·호·넓이·중심각의 비 */
GEN.h_ratio=()=>{for(let g=0;g<100;g++){const r1=rint(1,6),r2=rint(1,6),t1=rint(1,6),t2=rint(1,6);if(r1===r2||t1===t2)continue;
  const R=Hrat(r1,r2),T=Hrat(t1,t2),Lr=Hrat(r1*t1,r2*t2),Sr=Hrat(r1*r1*t1,r2*r2*t2);if(new Set([R,T,Lr,Sr]).size<4)continue;const m=rint(0,2);
  const wrongs=(a)=>{const s=new Set();[R,T,Lr,Sr,Hrat(t2,t1),Hrat(r2,r1),Hrat(r1*r1,r2*r2),Hrat(r1*t2,r2*t1),Hrat(r1+t1,r2+t2)].forEach(x=>{if(x!==a&&!/^1 : 1$/.test(x))s.add(x)});return [...s]};
  const base=['호의 길이 = 2πr × (중심각/360) → (반지름 × 중심각)에 비례','넓이 = πr² × (중심각/360) → (반지름² × 중심각)에 비례','또는 넓이 = ½ × 반지름 × 호의 길이'];
  if(m===0)return numQ(`두 부채꼴 A, B의 호의 길이의 비가 ${Lr}이고 넓이의 비가 ${Sr}일 때, 두 부채꼴 A, B의 중심각의 크기의 비는?`,T,wrongs(T),'','h_ratio',{steps:[...base,`넓이 = ½ × r × l → 반지름의 비 = (넓이 ÷ 호) → ${R}`,`중심각 ∝ 호 ÷ 반지름 → ${T}`]});
  if(m===1)return numQ(`반지름의 길이의 비가 ${R}인 두 부채꼴 A, B의 넓이의 비가 ${Sr}일 때, 두 부채꼴 A, B의 호의 길이의 비는?`,Lr,wrongs(Lr),'','h_ratio',{steps:[...base,`호 ∝ 넓이 ÷ 반지름 → ${Lr}`]});
  return numQ(`두 부채꼴 A, B의 반지름의 길이의 비가 ${R}이고 중심각의 크기의 비가 ${T}일 때, 두 부채꼴 A, B의 넓이의 비는?`,Sr,wrongs(Sr),'','h_ratio',{steps:[...base,`넓이 ∝ r² × 중심각 → ${Sr}`,`호의 비(${Lr})와 헷갈리지 않기`]})}};

/* 3. 정사각형 + 네 사분원 가운데 둘레 */
function quadFig(){const s=180,o=[20,20];const X=x=>o[0]+x*s,Y=y=>o[1]+(1-y)*s;
 const arc=(cx,cy,d1,d2)=>{let t='';for(let i=0;i<=30;i++){const d=(d1+(d2-d1)*i/30)*Math.PI/180;t+=(i?' L':'M')+X(cx+Math.cos(d)).toFixed(1)+' '+Y(cy+Math.sin(d)).toFixed(1)}return t};
 const reg=arc(0,1,-60,-30).replace(/^M/,'M')+arc(0,0,30,60).replace(/^M/,' L')+arc(1,0,120,150).replace(/^M/,' L')+arc(1,1,210,240).replace(/^M/,' L')+'Z';
 let g=`<rect x="${o[0]}" y="${o[1]}" width="${s}" height="${s}" fill="none" stroke="var(--ink)" stroke-width="1.7"/><path d="${reg}" ${zsh}/>`;
 [[0,0,0,90],[1,0,90,180],[1,1,180,270],[0,1,270,360]].forEach(([cx,cy,a1,a2])=>g+=`<path d="${arc(cx,cy,a1,a2)}" fill="none" stroke="var(--ink)" stroke-width="1.2"/>`);
 return ZSV(220,220,g)}
GEN.h_quad=()=>{const a=pick([3,6,9,12,15]);const m=rint(0,1);
 if(m===0)return numIn(`한 변의 길이가 ${a}cm인 정사각형의 네 꼭짓점을 각각 중심으로 하고 반지름이 ${a}cm인 사분원을 그렸어요. 가운데 색칠한 부분의 둘레의 길이는?`,piStr(2*a/3,0),[piStr(a/3,0),piStr(a,0),piStr(4*a/3,0),piStr(a/2,0),piStr(2*a,0)],'cm','h_quad',{fig:quadFig(),alt:piAlt(2*a/3,0),steps:['색칠한 부분의 한 꼭짓점과 정사각형의 두 꼭짓점을 이으면 세 변이 모두 반지름 → 정삼각형 (한 각 60°)','한 사분원(90°)에서 60° 두 개가 겹치므로 가운데 호의 중심각 = 60° + 60° − 90° = 30°',`호 하나 = 2π × ${a} × 30/360 = ${piStr(a/6,0)}`,`네 개 → ${piStr(2*a/3,0)}`]});
 return numQ(`한 변의 길이가 ${a}cm인 정사각형의 네 꼭짓점을 각각 중심으로 하고 반지름이 ${a}cm인 사분원을 그렸어요. 가운데 색칠한 부분의 둘레를 이루는 호 하나의 중심각의 크기는?`,30,[45,60,15,90,22.5],'°','h_quad',{fig:quadFig(),steps:['정삼각형 → 60°','60° + 60° − 90° = 30°']})};

/* 4. ∠B, ∠C의 삼등분선이 만드는 사각형 */
function triFig(A){const Bd=(180-A)/2+rint(-6,6),Cd=180-A-Bd;const B=[20,200],C=[300,200];const lineAt=(P,deg,dir)=>[P[0]+dir*Math.cos(RADh(deg))*400,P[1]-Math.sin(RADh(deg))*400];
 const Ap=HX(B,lineAt(B,Bd,1),C,lineAt(C,Cd,-1));const b=Bd/3,c=Cd/3;
 const BD=lineAt(B,2*b,1),BE=lineAt(B,b,1),CF=lineAt(C,2*c,-1),CG=lineAt(C,c,-1);
 const P=HX(B,BD,C,CF),Q=HX(B,BD,C,CG),Rr=HX(B,BE,C,CG),S=HX(B,BE,C,CF);
 let g=`<path d="M${P[0]} ${P[1]} L${Q[0]} ${Q[1]} L${Rr[0]} ${Rr[1]} L${S[0]} ${S[1]} Z" ${zsh}/>`+ZL(B,C)+ZL(B,Ap)+ZL(C,Ap)+ZL(B,P)+ZL(B,S)+ZL(C,P)+ZL(C,Q);
 g+=ZT(Ap[0],Ap[1]-8,'A')+ZT(B[0]-10,B[1]+6,'B')+ZT(C[0]+10,C[1]+6,'C')+ZT(P[0],P[1]-7,'P')+ZT(Q[0]-10,Q[1],'Q')+ZT(Rr[0],Rr[1]+15,'R')+ZT(S[0]+10,S[1],'S');
 const ys=[Ap[1],P[1]];const top=Math.min(...ys)-22;return ZSV(320,230-top,`<g transform="translate(0,${-top})">${g}</g>`)}
const RADh=d=>d*Math.PI/180;
GEN.h_tri=()=>{const A=pick([36,45,51,57,60,66,72,81,87,90]);const s=(180-A)/3;const m=rint(0,3);
 const def=`△ABC에서 ∠B의 삼등분선을 BD, BE(BD가 BA에 가까움), ∠C의 삼등분선을 CF, CG(CF가 CA에 가까움)라 하고, BD와 CF의 교점을 P, BD와 CG의 교점을 Q, BE와 CG의 교점을 R, BE와 CF의 교점을 S라 해요. ∠A = ${A}°일 때,`;
 const st=[`∠B + ∠C = 180° − ${A}° = ${180-A}° → (∠B + ∠C)의 1/3 = ${s}°`];
 if(m===0)return numIn(`${def} ∠PQR + ∠PSR의 크기는?`,180-A,[A,180+A,2*s,360-A,90+s],'°','h_tri',{fig:triFig(A),steps:[...st,'△QBC: ∠BQC = 180° − (⅔∠B + ⅓∠C)','△SBC: ∠BSC = 180° − (⅓∠B + ⅔∠C)',`∠BQC + ∠BSC = 360° − (∠B + ∠C) = ${180+A}°`,`∠PQR = 180° − ∠BQC, ∠PSR = 180° − ∠BSC → 합 = 360° − ${180+A}° = ${180-A}°`]});
 if(m===1)return numIn(`${def} ∠BQC + ∠BSC의 크기는?`,180+A,[180-A,2*A,360-A,180+s],'°','h_tri',{fig:triFig(A),steps:[...st,'∠BQC = 180° − (⅔∠B + ⅓∠C), ∠BSC = 180° − (⅓∠B + ⅔∠C)',`합 = 360° − (∠B + ∠C) = 360° − ${180-A}° = ${180+A}°`]});
 if(m===2)return numIn(`${def} ∠BPC의 크기는?`,180-2*s,[180-s,2*s,180-A,90+A/2].filter(v=>Number.isInteger(v)),'°','h_tri',{fig:triFig(A),steps:[...st,'P는 B, C에서 각각 ⅔씩 → △PBC의 두 밑각의 합 = ⅔(∠B + ∠C)',`∠BPC = 180° − ${2*s}° = ${180-2*s}°`]});
 return numIn(`${def} ∠BRC − ∠BPC의 크기는?`,s,[2*s,180-A,A/3|0,180-2*s].filter(v=>Number.isInteger(v)&&v!==s),'°','h_tri',{fig:triFig(A),steps:[...st,`∠BPC = 180° − ⅔×${180-A}° = ${180-2*s}°`,`∠BRC = 180° − ⅓×${180-A}° = ${180-s}°`,`∠BRC − ∠BPC = ${s}° (= ⅓(∠B + ∠C))`]})};

/* 5. 정다각형 둥글게 이어 붙이기 */
const RINGS=[[5,'정오각형',108,10],[6,'정육각형',120,6],[8,'정팔각형',135,4],[12,'정십이각형',150,3]];
GEN.h_ring=()=>{const [m,nm,I,N]=pick(RINGS);const md=rint(0,2);const st=[`${nm}의 한 내각 = 180° × (${m} − 2) ÷ ${m} = ${I}°`,`붙인 곳에서 안쪽 빈 공간의 각 = 360° − ${I}° × 2 = ${360-2*I}°`,`한 내각이 ${360-2*I}°인 정다각형 → 180°(n − 2) = ${360-2*I}°n → n = ${N}`];
 if(md===0)return numIn(`합동인 ${nm}을 한 변씩 맞닿게 계속 이어 붙여서, 마지막 ${nm}이 처음 것과 맞닿아 고리 모양이 되게 하려고 해요. 가운데에 정다각형 모양의 빈 공간이 생길 때, 필요한 ${nm}은 모두 몇 개인가?`,N,[m,2*N,N+2,360/I|0,N-1].filter(v=>v>0),'개','h_ring',{steps:st});
 if(md===1)return numIn(`합동인 ${nm}을 한 변씩 맞닿게 둥글게 이어 붙여 고리를 만들었어요. 가운데 생긴 정다각형 모양의 빈 공간의 한 내각의 크기는?`,360-2*I,[I,180-I,2*I-180,360-I],'°','h_ring',{steps:st.slice(0,2)});
 return numQ(`합동인 정다각형을 한 변씩 맞닿게 둥글게 이어 붙였더니 가운데에 정${{3:'삼',4:'사',6:'육',10:'십'}[N]}각형 모양의 빈 공간이 생겼어요. 이어 붙인 정다각형은?`,nm,RINGS.filter(r=>r[1]!==nm).map(r=>r[1]).concat(['정칠각형','정구각형']),'','h_ring',{steps:[`빈 공간 한 내각 = ${360-2*I}°`,`→ 붙인 도형의 한 내각 = (360° − ${360-2*I}°) ÷ 2 = ${I}°`,`→ ${nm}`]})};

/* 6. 다각형 삼각형 개수 a + b */
GEN.h_ab=()=>{const n=rint(7,22);const a=n-2,b=n;const m=rint(0,2);const st=[`한 꼭짓점에서 대각선을 그으면 삼각형 a = n − 2개`,`내부의 한 점에서 각 꼭짓점에 그으면 삼각형 b = n개`,`(n − 2) + n = ${a+b} → n = ${n}`];
 if(m===0)return numIn(`어떤 다각형의 한 꼭짓점에서 대각선을 모두 그었을 때 생기는 삼각형의 개수를 a, 내부의 한 점에서 각 꼭짓점에 선분을 그었을 때 생기는 삼각형의 개수를 b라 하자. a + b = ${a+b}일 때, 이 다각형의 한 꼭짓점에서 그을 수 있는 대각선의 개수는?`,n-3,[n-2,n,n-1,n-4],'개','h_ab',{steps:[...st,`n − 3 = ${n-3}개`]});
 if(m===1)return numIn(`어떤 다각형의 한 꼭짓점에서 대각선을 모두 그었을 때 생기는 삼각형의 개수를 a, 내부의 한 점에서 각 꼭짓점에 선분을 그었을 때 생기는 삼각형의 개수를 b라 하자. a + b = ${a+b}일 때, 이 다각형의 대각선의 총 개수는?`,n*(n-3)/2,[n*(n-3),(n-1)*(n-4)/2|0,n*(n-2)/2,(n+1)*(n-2)/2],'개','h_ab',{steps:[...st,`${n} × ${n-3} ÷ 2 = ${n*(n-3)/2}개`]});
 return numIn(`어떤 다각형의 한 꼭짓점에서 대각선을 모두 그었을 때 생기는 삼각형의 개수를 a, 내부의 한 점에서 각 꼭짓점에 선분을 그었을 때 생기는 삼각형의 개수를 b라 하자. a + b = ${a+b}일 때, 이 다각형의 내각의 크기의 합은?`,180*(n-2),[180*n,180*(n-3),360*(n-2)/2+180,180*(n-1)],'°','h_ab',{steps:[...st,`180° × ${n-2} = ${180*(n-2)}°`]})};

/* 7. 정다각형의 두 변 연장 */
function extFig(n,k){const c=[120,110],r=70;const V=i=>zpp(c,r,-90-180/n+i*360/n);const vs=[...Array(n).keys()].map(V);
 const P=HX(vs[0],vs[1],vs[k+1],vs[k+2]);let g=`<path d="M${vs.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')} Z" fill="none" stroke="var(--ink)" stroke-width="1.7"/>`;
 g+=ZL(vs[1],P,1)+ZL(vs[k+1],P,1)+HP(P)+ZT(P[0]+12,P[1]+4,'P');const xs=[...vs.map(v=>v[0]),P[0]],ys=[...vs.map(v=>v[1]),P[1]];
 const mnx=Math.min(...xs)-20,mny=Math.min(...ys)-20,mxx=Math.max(...xs)+24,mxy=Math.max(...ys)+20;return ZSV(mxx-mnx,mxy-mny,`<g transform="translate(${-mnx},${-mny})">${g}</g>`)}
const KOR_N={5:'오',6:'육',7:'칠',8:'팔',9:'구',10:'십',12:'십이',15:'십오',18:'십팔',20:'이십'};
GEN.h_ext=()=>{const k=rint(1,2);const n=pick(k===1?[5,6,8,9,10,12]:[8,9,10,12]);const e=360/n;const ang=k===1?180-2*e:180-3*e;const m=rint(0,1);
 const sides=k===1?'사이에 한 변을 두고 있는 두 변':'사이에 두 변을 두고 있는 두 변';
 const st=k===1?[`한 외각 = 360° ÷ ${n} = ${e}°`,'연장선과 가운데 변이 만드는 삼각형에서 두 밑각은 모두 외각',`∠P = 180° − 2 × ${e}° = ${ang}°`]:[`한 외각 = ${e}°, 한 내각 = ${180-e}°`,'P와 세 꼭짓점이 만드는 오목사각형에서 양 끝 꼭짓점의 각은 외각',`가운데 꼭짓점에서 사각형의 각 = 360° − ${180-e}° = ${180+e}° (내각을 그대로 쓰면 함정!)`,`∠P = 360° − (${e}° × 2 + ${180+e}°) = ${ang}°`];
 if(m===0||k===2)return numIn(`정${KOR_N[n]}각형에서 ${sides}을 그림과 같이 연장하여 만나는 점을 P라 할 때, ∠P의 크기는?`,ang,[180-2*e,180-e,e,2*e,180-3*e,180*(n-2)/n].filter(v=>v>0&&v!==ang),'°','h_ext',{fig:extFig(n,k),steps:st});
 return numIn(`정다각형에서 사이에 한 변을 두고 있는 두 변을 연장하여 만나는 점을 P라 했더니 ∠P = ${ang}°였어요. 이 정다각형의 한 내각의 크기는?`,180-e,[e,ang,180-ang,2*e,180-2*e].filter(v=>v>0&&v!==180-e),'°','h_ext',{steps:[`∠P = 180° − 2 × (한 외각) → 한 외각 = (180° − ${ang}°) ÷ 2 = ${e}°`,`n = 360 ÷ ${e} = ${n}`,`한 내각 = 180° − ${e}° = ${180-e}°`]})};

/* 8. 직각삼각형 회전 → 점이 움직인 거리 */
GEN.h_rot=()=>{const c=rint(2,9);const b=2*c;const m=rint(0,2);const pre=`∠A = 90°, AC = ${c}cm, BC = ${b}cm, ∠ACB = 60°인 직각삼각형 ABC가 변 BC가 직선 l 위에 놓이도록 있어요. 점 C를 중심으로 회전시켜`;
 const PI=v=>Number.isInteger(v)?piStr(v,0):`${Hfr(Math.round(v*6),6)}π`;
 const st=['A가 처음 B가 있던 쪽의 반대편 l 위에 오려면 ∠ACB(60°)의 보각만큼 → 회전한 각 = 180° − 60° = 120°',`A: 2π × ${c} × 120/360 = ${PI(2*c/3)}`,`B: 2π × ${b} × 120/360 = ${PI(4*c/3)}`];
 if(m===0)return numQ(`${pre} 점 A가 처음 B가 있던 쪽의 반대편 직선 l 위에 오도록 했을 때, 점 A가 움직인 거리를 a cm, 점 B가 움직인 거리를 b cm라 하자. a + b의 값은?`,piStr(2*c,0),[PI(c),PI(3*c),PI(4*c),PI(c*4/3),PI(c*2/3)],'','h_rot',{steps:[...st,`a + b = ${piStr(2*c,0)} (60°로 계산하면 함정!)`]});
 if(m===1)return numQ(`${pre} 점 A가 처음 B가 있던 쪽의 반대편 직선 l 위에 오도록 했을 때, 점 B가 움직인 거리는?`,PI(4*c/3)+' cm',[PI(2*c/3),PI(2*c),PI(c),PI(8*c/3),PI(2*c/3*2+c)].map(x=>x+' cm'),'','h_rot',{steps:st});
 return numQ(`${pre} 점 B가 처음 위치의 반대편 직선 l 위에 오도록 했을 때, 점 A가 움직인 거리는?`,PI(c)+' cm',[PI(2*c/3),PI(2*c),PI(c/2),PI(b),PI(4*c/3)].map(x=>x+' cm'),'','h_rot',{steps:['B가 C를 지나 반대편 l 위 → 180° 회전',`A가 움직인 거리 = 2π × ${c} × 180/360 = ${piStr(c,0)}`]})};

/* 9. 원기둥 + 공 k개 → 남은 물의 높이 */
GEN.h_ball=()=>{const k=pick([2,3,4,6]);const d=pick([3,6,9,12]);const r=d/2;const hh=k*d/3;const m=rint(0,1);
 const st=[`공의 반지름 r = ${r}, 케이스 높이 = ${k} × ${d} = ${k*d}`,`케이스 부피 = π × ${r}² × ${k*d}`,`공 ${k}개 = ${k} × ⁴⁄₃π × ${r}³`,`남은 물 = π r² × ${2*k}r − ${k}×⁴⁄₃πr³ = ${Hfr(2*k,3)}πr³`,`높이 = 남은 물 ÷ πr² = ${Hfr(2*k,3)}r = ${hh}cm`];
 if(m===0)return numIn(`지름이 ${d}cm인 공 ${k}개가 꼭 맞게 들어가는 원기둥 모양의 케이스에 물을 가득 담은 후 공 ${k}개를 넣었다가 다시 꺼냈어요. 남은 물의 높이는?`,hh,[d,k*d-hh,hh*2,k*d/2,d/2],'cm','h_ball',{steps:st});
 return numQ(`지름이 ${d}cm인 공 ${k}개가 꼭 맞게 들어가는 원기둥 모양의 케이스가 있어요. 공 ${k}개를 넣은 상태에서 케이스의 빈 공간의 부피는 케이스 부피의 몇 배인가?`,'⅓배',['½배','⅔배','¼배','⅕배'],'','h_ball',{steps:['케이스 = πr² × 2kr = 2kπr³, 공 k개 = ⁴⁄₃kπr³','빈 공간 = ⅔kπr³ → 2kπr³의 ⅓',`공의 개수(${k}개)와 상관없이 항상 ⅓배!`]})};

/* 10. 원뿔을 꼭짓점과 두 점으로 자른 입체 */
GEN.h_cone=()=>{for(let g=0;g<80;g++){const r=rint(2,9),h=rint(3,12);if((r*r*h)%12)continue;const pc=r*r*h/4,cn=r*r*h/6;const m=rint(0,1);
  const pre=`밑면의 반지름이 ${r}cm, 높이가 ${h}cm인 원뿔을 꼭짓점 P와 밑면의 둘레 위의 두 점 A, B를 지나는 평면으로 잘랐어요. 밑면의 중심 O에 대하여 ∠AOB = 90°일 때,`;
  if(m===0)return numIn(`${pre} 남은 큰 입체도형(작은 조각을 떼어 낸 나머지)의 부피는?`,piStr(pc,cn),[piStr(pc,0),piStr(pc,-cn),piStr(r*r*h/3,0),piStr(pc,2*cn),piStr(r*r*h/12,cn)],'cm³','h_cone',{alt:piAlt(pc,cn),steps:[`원뿔의 ¾ 부분: ¾ × ⅓ × π × ${r}² × ${h} = ${pc}π`,`삼각뿔 P-OAB: ⅓ × (½ × ${r} × ${r}) × ${h} = ${cn}`,`합 = ${piStr(pc,cn)} (삼각뿔을 빠뜨리기 쉬워요)`]});
  return numIn(`${pre} 떼어 낸 작은 조각의 부피는?`,piStr(r*r*h/12,-cn),[piStr(r*r*h/12,0),piStr(r*r*h/12,cn),piStr(pc,-cn),piStr(r*r*h/4,-cn)],'cm³','h_cone',{alt:piAlt(r*r*h/12,-cn),steps:[`원뿔의 ¼: ¼ × ⅓π × ${r}² × ${h} = ${r*r*h/12}π`,`여기서 삼각뿔 P-OAB(${cn})를 빼요`,`${piStr(r*r*h/12,-cn)}`]})}};

/* 11. 페인트 칠하기 (원기둥 + 반구 2개) */
GEN.h_paint=()=>{for(let g=0;g<300;g++){const R=rint(5,12),h=rint(4,12),r1=rint(2,R-2),r2=rint(1,R-r1);if(r1+r2>R||r1===r2)continue;const tot=2*R*h+R*R+r1*r1+r2*r2;const k=pick([2,3,4,5,6]);if(tot%k)continue;
  return numIn(`밑면의 반지름이 ${R}m, 높이가 ${h}m인 원기둥의 윗면 위에 반지름이 ${r1}m, ${r2}m인 두 반구가 놓여 있는 시설물이 바닥에 놓여 있어요. 페인트 1통으로 ${k}π m²를 칠할 수 있을 때, 바닥에 닿은 면을 제외한 모든 겉면을 칠하려면 페인트가 몇 통 필요한가?`,tot/k,[(tot+r1*r1+r2*r2)/k|0,(2*R*h+R*R+2*r1*r1+2*r2*r2)/k|0,(2*R*h+2*R*R+r1*r1+r2*r2)/k|0,(2*R*h+R*R)/k|0,tot/k+1],'통','h_paint',{steps:[`옆넓이 = 2π×${R}×${h} = ${2*R*h}π`,`윗면 = π×${R}² − (반구 밑면 π×${r1}² + π×${r2}²) = ${R*R-r1*r1-r2*r2}π`,`반구 곡면 = 2π×${r1}² + 2π×${r2}² = ${2*r1*r1+2*r2*r2}π`,`합 = ${tot}π → ${tot}π ÷ ${k}π = ${tot/k}통`,'함정: 반구가 가린 윗면을 빼야 해요']})}};

/* 12. 원뿔 그릇 물 채우는 시간 */
GEN.h_fill=()=>{for(let g=0;g<100;g++){const s=rint(1,4);const k=rint(2,4)*s/ s;const j=rint(1,3),K=j+rint(1,3);const a=pick([3,4,5]),b=pick([4,5,6].filter(x=>x!==a));
  const R=a*K,H=b*K,r=a*j,hh=b*j;const t=pick([j**3,2*j**3,3*j**3,4*j**3,6*j**3]);const more=t*(K**3-j**3)/j**3;if(!Number.isInteger(more))continue;
  const full=R*R*H/3,wat=r*r*hh/3;if(!Number.isInteger(full)||!Number.isInteger(wat))continue;
  return numIn(`밑면의 반지름이 ${R}cm, 높이가 ${H}cm인 원뿔 모양의 그릇에 일정한 속도로 물을 넣고 있어요. 물의 높이가 ${hh}cm가 되었을 때 수면의 반지름이 ${r}cm였고, 여기까지 ${t}초가 걸렸어요. 그릇을 가득 채우는 데 더 필요한 시간은?`,more,[more+t,t*K/j,t*(K*K-j*j)/(j*j),t*(K-j)/j,more/2].filter(v=>Number.isInteger(v)&&v>0),'초','h_fill',{steps:[`지금 물 = ⅓π × ${r}² × ${hh} = ${wat}π`,`1초에 ${wat}π ÷ ${t}`,`그릇 전체 = ⅓π × ${R}² × ${H} = ${full}π`,`남은 양 = ${full-wat}π → ${more}초`,'‘더’ 필요한 시간 → 전체 시간 아님!']})}};

/* 13. 원기둥 캔 → 원뿔 컵 */
GEN.h_can=()=>{for(let g=0;g<300;g++){const R=pick([2,3,4,6]),r=pick([2,3,4,6]),ch=pick([5,6,9,10,12]);const n=rint(3,8);const [fn,fd]=pick([[4,5],[2,3],[3,4],[1,2]]);
  const cup=r*r*ch/3;const used=n*cup*fn/fd;const dh=used/(R*R);if(dh>24||!Number.isInteger(cup)||!Number.isInteger(used)||!Number.isInteger(dh))continue;const t=rint(2,9);
  return numIn(`밑면의 반지름이 ${R}cm인 원기둥 모양의 캔에 가득 담긴 주스를, 밑면의 반지름이 ${r}cm이고 높이가 ${ch}cm인 원뿔 모양의 컵 ${n}개에 각각 컵 부피의 ${fn}/${fd}만큼씩 나누어 담았더니 캔에 남은 주스의 높이가 ${t}cm가 되었어요. 처음 캔에 담겨 있던 주스의 높이는?`,t+dh,[dh,t+dh*fd/fn|0,t+3*dh,t+dh/n|0,t+n*r*r*ch/(R*R)|0].filter(v=>v>0),'cm','h_can',{steps:[`컵 하나 = ⅓π × ${r}² × ${ch} = ${cup}π`,`${n}개 × ${fn}/${fd} = ${used}π`,`캔에서 줄어든 높이 = ${used}π ÷ (π × ${R}²) = ${dh}cm`,`처음 높이 = ${t} + ${dh} = ${t+dh}cm`]})}};

/* 14. 정사각형 접어서 삼각뿔 */
GEN.h_fold3=()=>{const a=pick([6,12,18,24]);const m=rint(0,1);const pre=`한 변의 길이가 ${a}cm인 정사각형 ABCD에서 BC, CD의 중점을 각각 E, F라 할 때, AE, AF, EF를 접는 선으로 하여 접어 삼각뿔을 만들었어요.`;
 if(m===0)return numIn(`${pre} 이 삼각뿔의 부피는?`,a**3/24,[a**3/12,a**3/6,a**3/8,a**3/48,a**3/24*3],'cm³','h_fold3',{steps:['B, C, D가 한 점에서 만나고, 그 점에서 세 모서리가 서로 수직',`밑면 = △ECF(직각, ${a/2} × ${a/2} ÷ 2 = ${a*a/8}), 높이 = AB = ${a}`,`⅓ × ${a*a/8} × ${a} = ${a**3/24}cm³`]});
 return numIn(`${pre} 이 삼각뿔의 겉넓이는?`,a*a,[a*a/2,a*a*3/4,a*a*3/8,2*a*a],'cm²','h_fold3',{steps:['접기만 했으니 겉면은 처음 정사각형 그대로!',`겉넓이 = ${a}² = ${a*a}cm² (계산하지 않아도 되는 함정)`]})};

/* 15. 정육면체 모서리 잘라 내기 */
GEN.h_cube=()=>{for(let g=0;g<200;g++){const a=rint(3,9);const p=rint(1,a-1),q=rint(1,a-1),r=rint(1,a-1);if((p*q*r)%6)continue;const cut=p*q*r/6;const m=rint(0,1);
  const pre=`한 모서리의 길이가 ${a}cm인 정육면체에서, 한 꼭짓점 O에 모인 세 모서리 위에 O로부터 각각 ${p}cm, ${q}cm, ${r}cm 떨어진 점을 지나는 평면으로 잘라 삼각뿔을 떼어 냈어요.`;
  if(m===0)return numIn(`${pre} 남은 입체도형의 부피는?`,a**3-cut,[a**3-p*q*r/3,a**3-p*q*r/2,a**3-p*q*r,a**3-cut*2],'cm³','h_cube',{steps:[`떼어 낸 삼각뿔 = ⅓ × (½ × ${p} × ${q}) × ${r} = ${cut}`,`${a**3} − ${cut} = ${a**3-cut}cm³`]});
  return numQ(`${pre} 남은 입체도형의 면, 모서리, 꼭짓점의 개수를 차례로 구한 것은?`,'7, 15, 10',['6, 12, 8','7, 12, 10','7, 15, 9','8, 15, 10','6, 15, 10'],'','h_cube',{steps:['자른 면 1개 추가 → 면 7','꼭짓점 O 1개가 없어지고 새 꼭짓점 3개 → 8 − 1 + 3 = 10','모서리 12 + 3 = 15']})}};

/* 16. 공이 움직일 수 있는 공간 */
GEN.h_space=()=>{const s=pick([6,12,18,24,30]);const w=rint(0,2);const where=['한 꼭짓점','한 모서리의 한가운데','한 면의 한가운데'][w];const frac=[[7,8],[3,4],[1,2]][w];const v=4*s**3/3*frac[0]/frac[1];
 const big=s+pick([10,20,30]);return numIn(`가로, 세로, 높이가 모두 ${big*2}cm보다 긴 직육면체 모양 상자의 바깥쪽 ${where}에 길이가 ${s}cm인 줄로 공을 매달았어요. 공이 움직일 수 있는 공간의 최대 부피는? (단, 공의 크기와 줄의 두께는 생각하지 않고, 상자 안으로는 들어갈 수 없다.)`,piStr(v,0),[piStr(4*s**3/3,0),piStr(4*s**3/3*7/8,0),piStr(4*s**3/3*3/4,0),piStr(4*s**3/3/2,0),piStr(4*s**3/3/8,0)].filter(x=>x!==piStr(v,0)),'cm³','h_space',{alt:piAlt(v,0),steps:[`반지름 ${s}인 구 = ⁴⁄₃π × ${s}³ = ${4*s**3/3}π`,`${where}에서는 상자가 구의 ${['⅛','¼','½'][w]}을 막아요`,`→ 구의 ${frac[0]}/${frac[1]} = ${v}π`]})};

TYPES.push(['h_tri','삼등분선이 만드는 사각형의 각 (실전 킬러)','poly',4,'360° − (180° + ∠A)'],['h_ring','정다각형 고리 만들기','poly',4,'360° − 2 × 내각'],['h_ab','삼각형 개수 a + b → n','poly',3,'(n − 2) + n'],['h_ext','정다각형 두 변 연장','poly',4,'180° − 2 × 외각'],
 ['h_chord','지름 + 평행한 현 → 호의 길이','circ',4,'엇각 + 이등변'],['h_ratio','두 부채꼴의 비 (반지름·호·넓이·중심각)','circ',4,'넓이 = ½ r l'],['h_quad','정사각형 네 사분원 가운데 둘레','circ',4,'정삼각형 → 30°'],['h_rot','직각삼각형 회전 → 점이 움직인 거리','circ',4,'회전각 120°'],
 ['h_cube','정육면체 모서리 잘라 내기','solid',3,'삼각뿔 떼기'],
 ['h_ball','공이 든 원기둥 → 남은 물','vol',4,'항상 ⅓'],['h_cone','잘린 원뿔 부피 (킬러)','vol',4,'¾ 원뿔 + 삼각뿔'],['h_paint','페인트 통 수 (원기둥 + 반구)','vol',4,'가린 면 빼기'],['h_fill','원뿔 그릇 물 채우는 시간','vol',4,'더 필요한 시간'],['h_can','캔 → 원뿔 컵 나누기','vol',4,'줄어든 높이'],['h_fold3','정사각형 접어 삼각뿔','vol',3,'겉넓이 함정'],['h_space','줄에 매단 공이 움직이는 공간','vol',4,'⅞ · ¾ · ½ 구']);
['h_chord','h_ratio','h_quad','h_tri','h_ring','h_ab','h_ext','h_rot','h_ball','h_cone','h_paint','h_fill','h_can','h_fold3','h_cube','h_space'].forEach(id=>{const f=GEN[id];GEN[id]=()=>{let q;for(let i=0;i<40;i++){q=f();if(q&&(q.input||(q.o&&q.o.length===5&&new Set(q.o).size===5)))return q}return q}});


/* ===== 실전 응용 킬러 2 (중1 2학기 범위) ===== */
const Q2arc=(O,k,r,d1,d2)=>{let t='';for(let i=0;i<=36;i++){const d=(d1+(d2-d1)*i/36)*Math.PI/180;t+=(i?' L':'M')+(O[0]+r*k*Math.cos(d)).toFixed(1)+' '+(O[1]-r*k*Math.sin(d)).toFixed(1)}return t};
const Q2sec=(O,k,r,d1,d2,st)=>`<path d="M${O[0].toFixed(1)} ${O[1].toFixed(1)} ${Q2arc(O,k,r,d1,d2).replace(/^M/,'L')} Z" ${st||zsh}/>`;
const Q2pi=(n,d)=>{const f=Hfr(n,d);return f==='1'?'π':f+'π'};
const Q2gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a};

/* 1. 염소 끈 */
function goatFig(a,b,L){const k=170/(2*L),O=[20+L*k,20+L*k];const P=(x,y)=>[O[0]+x*k,O[1]-y*k];
 let g=Q2sec(O,k,L,90,360)+Q2sec(P(a,0),k,L-a,0,90)+(L>b?Q2sec(P(0,b),k,L-b,0,90):'');
 g+=`<rect x="${O[0]}" y="${(O[1]-b*k).toFixed(1)}" width="${(a*k).toFixed(1)}" height="${(b*k).toFixed(1)}" fill="var(--ink)" fill-opacity=".55"/>`+HP(O,'var(--bad)');
 g+=ZT(O[0]+a*k/2,O[1]+14,`${a}m`)+ZT(O[0]-14,O[1]-b*k/2,`${b}m`)+ZT(O[0]+a*k/2,O[1]-b*k/2+5,'창고','#fff');
 const W=20+L*k+Math.max(L,a+(L-a))*k+10;return ZSV(Math.max(W,210),210,g)}
GEN.h_goat=()=>{for(let g=0;g<300;g++){const a=rint(4,10),b=rint(3,a),L=rint(a+1,a+b);if(L<=b)continue;const S=3*L*L+(L-a)**2+(L-b)**2;if(S%4)continue;const ar=S/4;const m=rint(0,1);
  const st=[`창고를 피해서 갈 수 있는 큰 부분: 반지름 ${L}, 중심각 270° → ¾ × π × ${L}² = ${3*L*L/4}π`,`줄이 가로 ${a}m 모서리에 걸리면 남는 줄 ${L-a}m → 사분원 ¼ × π × ${L-a}² = ${(L-a)**2/4}π`,`줄이 세로 ${b}m 모서리에 걸리면 남는 줄 ${L-b}m → 사분원 ¼ × π × ${L-b}² = ${(L-b)**2/4}π`,`${L-a} ≤ ${b}이므로 두 사분원은 창고 뒤에서 겹치지 않아요`,`합 = ${ar}π`];
  if(3*L*L%4||(L-a)**2%4||(L-b)**2%4)st.splice(0,3,`큰 부분 ¾π×${L}², 작은 사분원 ¼π×${L-a}², ¼π×${L-b}²`);
  if(m===0)return numIn(`가로 ${a}m, 세로 ${b}m인 직사각형 모양 창고의 한 꼭짓점에 길이 ${L}m인 줄로 염소를 묶어 놓았어요. 염소가 창고 밖에서 움직일 수 있는 영역의 최대 넓이는? (단, 염소의 크기와 줄의 두께는 생각하지 않아요.)`,piStr(ar,0),[piStr(3*L*L/4,0),piStr(L*L,0),piStr((3*L*L+(L-a)**2)/4,0),piStr((3*L*L+2*(L-a)**2)/4,0),piStr((3*L*L+(L-a)**2+(L-b)**2)/2,0)].filter(x=>!/\./.test(x)),'m²','h_goat',{fig:goatFig(a,b,L),alt:piAlt(ar,0),steps:st});
  return numIn(`가로 ${a}m, 세로 ${b}m인 직사각형 모양 창고의 한 꼭짓점에 길이 ${L}m인 줄로 염소를 묶어 놓았어요. 염소가 창고 밖에서 움직일 수 있는 영역의 둘레의 길이는? (창고와 맞닿은 부분은 빼고, 곡선 부분만 생각해요.)`,piStr((3*L+(L-a)+(L-b))/2,0),[piStr(3*L/2,0),piStr(2*L,0),piStr((3*L+(L-a))/2,0),piStr(3*L+(L-a)+(L-b),0)].filter(x=>!/\./.test(x)),'m','h_goat',{fig:goatFig(a,b,L),alt:piAlt((3*L+(L-a)+(L-b))/2,0),steps:[`큰 호: 2π × ${L} × ¾ = ${Q2pi(3*L,2)}`,`작은 호: 2π × ${L-a} × ¼ = ${Q2pi(L-a,2)}, 2π × ${L-b} × ¼ = ${Q2pi(L-b,2)}`,`합 = ${piStr((3*L+(L-a)+(L-b))/2,0)}`]})}};
{const f=GEN.h_goat;GEN.h_goat=()=>{for(;;){const q=f();if(!/\./.test(q.a))return q}}}

/* 2. 직사각형 안쪽을 굴러가는 원 */
function Q2rollFig(a,b,r){const k=Math.min(190/a,150/b);const o=[15,15];const W=a*k,H=b*k;const rr=r*k;
 let g=`<rect x="${o[0]}" y="${o[1]}" width="${W.toFixed(1)}" height="${H.toFixed(1)}" fill="var(--pri)" fill-opacity=".25" stroke="var(--ink)" stroke-width="1.7"/>`;
 const ix=o[0]+2*rr,iy=o[1]+2*rr,iw=W-4*rr,ih=H-4*rr;g+=`<rect x="${ix.toFixed(1)}" y="${iy.toFixed(1)}" width="${iw.toFixed(1)}" height="${ih.toFixed(1)}" fill="#fff" stroke="var(--ink)" stroke-dasharray="4 3"/>`;
 [[o[0],o[1]],[o[0]+W,o[1]],[o[0],o[1]+H],[o[0]+W,o[1]+H]].forEach(([x,y])=>{const sx=x===o[0]?1:-1,sy=y===o[1]?1:-1;const cx=x+sx*rr,cy=y+sy*rr;g+=`<path d="M${x} ${y} L${cx} ${y} A${rr.toFixed(1)} ${rr.toFixed(1)} 0 0 ${sx*sy>0?0:1} ${x} ${cy} Z" fill="#fff" stroke="none"/>`});
 g+=`<circle cx="${(o[0]+W/2).toFixed(1)}" cy="${(o[1]+rr).toFixed(1)}" r="${rr.toFixed(1)}" fill="none" stroke="var(--ink)" stroke-width="1.4"/>`;
 return ZSV(W+30,H+30,g)}
GEN.h_roll=()=>{for(let g=0;g<100;g++){const r=rint(1,3),a=rint(6,14)*r/r,b=rint(5,12);if(a<4*r+2||b<4*r+2||a<b)continue;const m=rint(0,1);const nm=a===b?`한 변의 길이가 ${a}cm인 정사각형`:`가로 ${a}cm, 세로 ${b}cm인 직사각형`;
  const pre=`반지름이 ${r}cm인 원이 ${nm}의 안쪽에서 변에 닿은 채로 미끄러지지 않고 한 바퀴 돌았어요.`;
  if(m===0){const P=2*(a-2*r)+2*(b-2*r);return numIn(`${pre} 원의 중심이 움직인 거리는?`,P,[2*a+2*b,P+2*r,2*(a-r)+2*(b-r),2*(a-4*r)+2*(b-4*r)].filter(v=>v>0&&v!==P),'cm','h_roll',{fig:Q2rollFig(a,b,r),steps:['안쪽에서는 꼭짓점에서 원이 회전하지 않고 방향만 바꿔요 → 곡선 부분 없음 (바깥쪽과 다른 함정!)',`중심은 각 변에서 ${r}cm 떨어진 직사각형을 그려요: 가로 ${a} − ${2*r} = ${a-2*r}, 세로 ${b} − ${2*r} = ${b-2*r}`,`둘레 = 2 × (${a-2*r} + ${b-2*r}) = ${P}cm`]})}
  const A=a*b-(a-4*r)*(b-4*r)-4*r*r;return numIn(`${pre} 원이 지나간 부분의 넓이는?`,piStr(r*r,A),[String(a*b-(a-4*r)*(b-4*r)),piStr(r*r,A-r*r),piStr(-r*r,a*b-(a-4*r)*(b-4*r)),piStr(4*r*r,A),piStr(r*r,a*b-(a-2*r)*(b-2*r)-4*r*r)],'cm²','h_roll',{fig:Q2rollFig(a,b,r),alt:piAlt(r*r,A),steps:[`가운데 원이 닿지 못하는 직사각형: (${a} − ${4*r}) × (${b} − ${4*r}) = ${(a-4*r)*(b-4*r)}`,`네 모서리에도 원이 닿지 못하는 부분이 있어요: 한 변 ${r}인 정사각형 − 사분원 → ${r*r} − ¼π${r}²`,`네 개 합 = ${4*r*r} − ${piStr(r*r,0)}`,`넓이 = ${a*b} − ${(a-4*r)*(b-4*r)} − (${4*r*r} − ${piStr(r*r,0)}) = ${piStr(r*r,A)}`]})}};
/* 4. 다면체 조건 거꾸로 */
const SOL={'각기둥':{면:[1,2],모서리:[3,0],꼭짓점:[2,0]},'각뿔':{면:[1,1],모서리:[2,0],꼭짓점:[1,1]},'각뿔대':{면:[1,2],모서리:[3,0],꼭짓점:[2,0]}};
GEN.h_polyrev=()=>{for(let g=0;g<100;g++){const S=Object.keys(SOL);const s1=pick(S),s2=pick(S.filter(x=>x!==s1)),s3=pick(S);const A=['면','모서리','꼭짓점'];const a1=pick(A),a2=pick(A),a3=pick(A);if(s3===s1&&a3===a1||s3===s2&&a3===a2)continue;const n=rint(5,12);
  const f=(s,a)=>SOL[s][a][0]*n+SOL[s][a][1];const tot=f(s1,a1)+f(s2,a2);const co=SOL[s1][a1][0]+SOL[s2][a2][0],cs=SOL[s1][a1][1]+SOL[s2][a2][1];const ans=f(s3,a3);
  const ex=(s,a)=>`${s}의 ${a} = ${SOL[s][a][0]===1?'':SOL[s][a][0]}n${SOL[s][a][1]?' + '+SOL[s][a][1]:''}`;
  return numIn(`밑면의 모양이 모두 같은 각기둥, 각뿔, 각뿔대가 있어요. ${s1}의 ${a1}의 개수와 ${s2}의 ${a2}의 개수의 합이 ${tot}일 때, ${s3}의 ${a3}의 개수는?`,ans,[ans+1,ans-1,ans+2,tot-ans,f(s3,a3==='면'?'모서리':'면')].filter(v=>v>0&&v!==ans),'개','h_polyrev',{steps:['밑면을 n각형이라 하면',ex(s1,a1)+', '+ex(s2,a2),`합 = ${co}n${cs?' + '+cs:''} = ${tot} → n = ${n}`,`${ex(s3,a3)} = ${ans}`]})}};

/* 5. 회전체 (원기둥 + 반구 모양 홈) */
function revFig(R,h,r){const k=Math.min(150/h,110/R);const ax=60,top=20;const X=x=>ax+x*k,Y=y=>top+(h-y)*k;
 const d=`M${X(r)} ${Y(h)} L${X(R)} ${Y(h)} L${X(R)} ${Y(0)} L${X(0)} ${Y(0)} L${X(0)} ${Y(h-r)} ${Q2arc([X(0),Y(h)],k,r,270,360).replace(/^M[^L]*/,'')}`;
 let g=`<line x1="${ax}" y1="8" x2="${ax}" y2="${Y(0)+12}" stroke="var(--ink)" stroke-dasharray="6 4"/><path d="${d}Z" ${zsh}/>`+ZT(X(R/2+r/2),Y(h)-6,`${R}`)+ZT(X(R)+12,Y(h/2),`${h}`)+ZT(X(r/2),Y(h)+14,`${r}`)+ZT(ax-10,8,'l');
 return ZSV(X(R)+40,Y(0)+24,g)}
GEN.h_revcut=()=>{for(let g=0;g<100;g++){const R=rint(3,9),h=rint(4,10),r=pick([3,6]);if(r>=R||r>=h)continue;const m=rint(0,1);const pre=`가로 ${R}cm, 세로 ${h}cm인 직사각형에서 한 꼭짓점을 중심으로 하는 반지름 ${r}cm인 사분원을 잘라 낸 도형을 직선 l을 회전축으로 하여 1회전시켰어요.`;
  if(m===0){const S=2*R*h+2*R*R+r*r;return numIn(`${pre} 생기는 회전체의 겉넓이는?`,piStr(S,0),[piStr(2*R*h+2*R*R-r*r,0),piStr(2*R*h+2*R*R+3*r*r,0),piStr(2*R*h+2*R*R+2*r*r,0),piStr(2*R*h+2*R*R,0),piStr(R*h+2*R*R+r*r,0)],'cm²','h_revcut',{fig:revFig(R,h,r),alt:piAlt(S,0),steps:['원기둥 윗면에 반구 모양의 홈이 파인 입체예요',`옆넓이 2π × ${R} × ${h} = ${2*R*h}π, 밑면 π × ${R}² = ${R*R}π`,`윗면(고리) = π × ${R}² − π × ${r}² = ${R*R-r*r}π`,`홈(반구 곡면) = ½ × 4π × ${r}² = ${2*r*r}π`,`합 = ${S}π (홈을 빼먹거나 윗면을 통째로 더하면 함정)`]})}
  const V=R*R*h-2*r*r*r/3;return numIn(`${pre} 생기는 회전체의 부피는?`,piStr(V,0),[piStr(R*R*h-4*r**3/3,0),piStr(R*R*h-r**3/3,0),piStr(R*R*h,0),piStr(R*R*h+2*r**3/3,0)],'cm³','h_revcut',{fig:revFig(R,h,r),alt:piAlt(V,0),steps:[`원기둥 π × ${R}² × ${h} = ${R*R*h}π`,`반구 = ½ × ⁴⁄₃π × ${r}³ = ${2*r**3/3}π`,`${R*R*h}π − ${2*r**3/3}π = ${V}π`]})}};

/* 6. 육상 트랙 */
function trackFig(L,r,w,K){const sp=5;const k=Math.min(150/(L+2*r),45/r);const c1=[110-L*k/2,80],c2=[110+L*k/2,80];let g='';
 for(let j=K;j>=0;j--){const p=r*k+j*sp;g+=`<line x1="${c1[0].toFixed(1)}" y1="${c1[1]}" x2="${c2[0].toFixed(1)}" y2="${c2[1]}" stroke="var(--ink)" stroke-width="${(2*p+1.4).toFixed(1)}" stroke-linecap="round"/><line x1="${c1[0].toFixed(1)}" y1="${c1[1]}" x2="${c2[0].toFixed(1)}" y2="${c2[1]}" stroke="${j===0?'#9fd39a':'#f3c9a8'}" stroke-width="${(2*p-1.4).toFixed(1)}" stroke-linecap="round"/>`}
 g+=ZT(110,85,`${L}m`)+ZT(c1[0],c1[1]+5,`r=${r}`,'var(--ink)',11)+ZT(c2[0]+r*k+K*sp/2,c2[1]+4,`${K}`,'var(--ink)',10);return ZSV(220,160,g)}
GEN.h_track=()=>{const L=pick([80,84,90,100]),r=pick([30,32,35,36]),w=pick([1,2]),K=rint(3,6);const m=rint(0,2);
 const pre=`그림과 같이 직선 구간의 길이가 ${L}m이고 양 끝이 반원인 트랙이 있어요. 1번 레인 안쪽 반원의 반지름은 ${r}m이고, 레인의 폭은 ${w}m예요. (각 선수는 자기 레인의 안쪽 선을 따라 달린다고 해요.)`;
 if(m===0)return numIn(`${pre} 1번 레인과 ${K}번 레인 선수가 같은 거리만큼 달려 한 바퀴를 돌고 같은 곳에서 끝나게 하려면, ${K}번 레인 선수의 출발선을 1번 레인보다 몇 m 앞에 그려야 하나요?`,piStr(2*w*(K-1),0),[piStr(w*(K-1),0),piStr(2*w*K,0),piStr(4*w*(K-1),0),String(2*w*(K-1)),piStr(w*K,0)].filter(x=>x!=='0'),'m','h_track',{fig:trackFig(L,r,w,K),alt:piAlt(2*w*(K-1),0),steps:['직선 구간은 모든 레인이 같아요 → 차이는 곡선(반원 2개 = 원 1개)에서만',`${K}번 레인 반지름 = ${r} + ${w} × ${K-1} = ${r+w*(K-1)}`,`둘레 차이 = 2π × ${r+w*(K-1)} − 2π × ${r} = ${2*w*(K-1)}π`,'반지름 '+r+'과 직선 길이는 답과 상관없어요 (함정)']});
 if(m===1)return numIn(`${pre} 곡선 구간을 반 바퀴(반원 1개)만 지나는 경기에서 ${K}번 레인 선수의 출발선을 1번 레인보다 몇 m 앞에 그려야 하나요?`,piStr(w*(K-1),0),[piStr(2*w*(K-1),0),piStr(w*K,0),piStr(w*(K-1)/2,0),String(w*(K-1))].filter(x=>!/\./.test(x)),'m','h_track',{fig:trackFig(L,r,w,K),alt:piAlt(w*(K-1),0),steps:['반원 1개만 차이 → π × (반지름 차)',`반지름 차 = ${w} × ${K-1} = ${w*(K-1)} → ${piStr(w*(K-1),0)}`]});
 return numIn(`${pre} ${K}번 레인을 따라 한 바퀴 달린 거리는?`,piStr(2*(r+w*(K-1)),2*L),[piStr(2*(r+w*K),2*L),piStr(r+w*(K-1),2*L),piStr(2*(r+w*(K-1)),L),piStr(2*r,2*L)],'m','h_track',{fig:trackFig(L,r,w,K),alt:piAlt(2*(r+w*(K-1)),2*L),steps:[`${K}번 레인 반지름 = ${r} + ${w} × (${K} − 1) = ${r+w*(K-1)} (${K}배 아님!)`,`직선 2개 = ${2*L}, 반원 2개 = 원 = ${2*(r+w*(K-1))}π`]})};

/* 7. 다면체 꼭짓점 깎기 (축구공) */
const TRN=[['정사면체',4,6,4,3],['정육면체',6,12,8,3],['정팔면체',8,12,6,4],['정십이면체',12,30,20,3],['정이십면체',20,30,12,5]];
GEN.h_trunc=()=>{const [nm,F,E,V,d]=pick(TRN);const nF=F+V,nE=E+V*d,nV=V*d;const m=rint(0,2);const pre=`${nm}의 각 꼭짓점을 그 꼭짓점에 모인 모서리의 길이의 ⅓이 되는 지점들을 지나는 평면으로 모두 잘라 냈어요.`;
 const st=[`${nm}: 면 ${F}, 모서리 ${E}, 꼭짓점 ${V}, 한 꼭짓점에 모인 면(모서리) ${d}개`,`꼭짓점 하나를 자를 때마다 ${['','','','삼','사','오'][d]}각형 면 1개가 새로 생기고, 모서리 ${d}개가 늘고, 꼭짓점 1개가 ${d}개로 바뀌어요`];
 if(m===0)return numIn(`${pre} 생긴 입체도형의 모서리의 개수는?`,nE,[E+V,E*d,nE-V,nE+V,2*E+V].filter(v=>v!==nE),'개','h_trunc',{steps:[...st,`모서리 = ${E} + ${V} × ${d} = ${nE}`]});
 if(m===1)return numIn(`${pre} 생긴 입체도형의 꼭짓점의 개수는?`,nV,[V+d,V*d+V,E*2,nV-d].filter(v=>v!==nV),'개','h_trunc',{steps:[...st,`꼭짓점 = ${V} × ${d} = ${nV}`]});
 if(m===2)return numIn(`${pre} 생긴 입체도형의 면의 개수는?`,nF,[F,F+E,F+V*d,V].filter(v=>v!==nF),'개','h_trunc',{steps:[...st,`면 = ${F} + ${V} = ${nF}`]});
};

/* 8. 원통 묶는 끈 */
const BELT=[['line2','2개를 한 줄로',4],['line3','3개를 한 줄로',8],['line4','4개를 한 줄로',12],['tri','3개를 삼각형 모양으로',6],['sq','4개를 정사각형 모양으로',8],['hex','7개를 육각형 모양으로(가운데 1개, 둘레 6개)',12]];
function beltFig(t,r){const k=14;const C={line2:[[0,0],[2,0]],line3:[[0,0],[2,0],[4,0]],line4:[[0,0],[2,0],[4,0],[6,0]],tri:[[0,0],[2,0],[1,Math.sqrt(3)]],sq:[[0,0],[2,0],[2,2],[0,2]],hex:[[0,0],...[0,1,2,3,4,5].map(i=>[2*Math.cos(i*Math.PI/3),2*Math.sin(i*Math.PI/3)])]}[t];
 const hull={line2:[0,1],line3:[0,2],line4:[0,3],tri:[0,1,2],sq:[0,1,2,3],hex:[1,2,3,4,5,6]}[t];const xs=C.map(p=>p[0]),ys=C.map(p=>p[1]);const mnx=Math.min(...xs),mny=Math.min(...ys);
 const P=p=>[30+(p[0]-mnx)*k*1.6,30+(Math.max(...ys)-p[1])*k*1.6];const rr=k*1.6;const H=hull.map(i=>P(C[i]));const d='M'+H.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')+(H.length>2?'Z':'');
 let g=`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="${(2*rr+3).toFixed(1)}" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="#fff" stroke="#fff" stroke-width="${(2*rr-0.5).toFixed(1)}" stroke-linejoin="round" stroke-linecap="round"/>`;
 C.forEach(p=>{const q=P(p);g+=`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${(rr-1).toFixed(1)}" fill="var(--pri)" fill-opacity=".2" stroke="var(--ink)" stroke-width="1.4"/>`});
 const W=Math.max(...C.map(p=>P(p)[0]))+30,Hh=Math.max(...C.map(p=>P(p)[1]))+30;return ZSV(W,Hh,g)}
GEN.h_belt=()=>{const [t,nm,c]=pick(BELT);const r=rint(2,9);const st=r*c;const m=rint(0,1);
 if(m===0)return numIn(`밑면의 반지름이 ${r}cm인 원기둥 모양의 통 ${nm} 붙여 놓고 끈으로 팽팽하게 한 바퀴 묶었어요. 필요한 끈의 최소 길이는? (매듭은 생각하지 않아요.)`,piStr(2*r,st),[piStr(r,st),piStr(2*r*(t==='hex'?6:t==='sq'?4:t==='tri'?3:1),st),piStr(2*r,st/2),piStr(2*r,2*st),piStr(4*r,st)],'cm','h_belt',{fig:beltFig(t,r),alt:piAlt(2*r,st),steps:['직선 부분: 맞닿은 두 원의 중심 사이 거리 = 지름',`직선 부분의 합 = 지름 ${2*r} × ${c/2} = ${st}`,'곡선 부분: 바깥쪽을 도는 호들의 중심각을 모두 더하면 360° → 원 1개의 둘레',`곡선 = 2π × ${r} = ${2*r}π`,`합 = ${piStr(2*r,st)}`]});
 return numIn(`밑면의 반지름이 ${r}cm인 원기둥 모양의 통 ${nm} 붙여 놓고 끈으로 팽팽하게 한 바퀴 묶었어요. 끈 중에서 통에 닿아 있는 곡선 부분의 길이의 합은?`,piStr(2*r,0),[piStr(2*r*(t==='hex'?6:t==='sq'?4:t==='tri'?3:2),0),piStr(r,0),piStr(4*r,0),piStr(2*r,st)].filter(x=>x!==piStr(2*r,0)),'cm','h_belt',{fig:beltFig(t,r),alt:piAlt(2*r,0),steps:['바깥 원마다 닿은 호의 중심각을 모두 더하면 360° (끈이 한 바퀴 방향을 바꾸므로)',`통이 몇 개든 곡선 합 = 2π × ${r} = ${piStr(2*r,0)}`]})};

/* 9. 원뿔 굴리기 */
GEN.h_coneroll=()=>{const r=rint(2,8),k=pick([2,3,4,5,6]);const l=k*r;const m=rint(0,2);const pre=`밑면의 반지름이 ${r}cm인 원뿔을 꼭짓점 O를 중심으로 바닥 위에서 굴렸더니 ${k}바퀴 돌고 처음 자리로 돌아왔어요.`;
 const st=[`원뿔이 굴러간 자취 = 반지름이 모선의 길이인 원`,`원의 둘레 = 밑면 둘레 × ${k} → 2π × (모선) = 2π × ${r} × ${k}`,`모선의 길이 = ${l}cm`];
 if(m===0)return numIn(`${pre} 이 원뿔의 겉넓이는?`,piStr(r*r+r*l,0),[piStr(r*l,0),piStr(r*r+2*r*l,0),piStr(r*r+l*l,0),piStr(2*r*r+r*l,0)],'cm²','h_coneroll',{alt:piAlt(r*r+r*l,0),steps:[...st,`옆넓이 = π × ${r} × ${l} = ${r*l}π, 밑넓이 = ${r*r}π`,`겉넓이 = ${r*r+r*l}π`]});
 if(m===1)return numIn(`${pre} 이 원뿔의 전개도에서 옆면인 부채꼴의 중심각의 크기는?`,360/k,[360*k,360/(k+1),180/k,90*k].filter(v=>Number.isInteger(v)&&v<360&&v!==360/k),'°','h_coneroll',{steps:[...st,`중심각 = 360° × ${r}/${l} = ${360/k}°`]});
 return numIn(`${pre} 원뿔이 지나간 부분(바닥 위의 원)의 넓이는?`,piStr(l*l,0),[piStr(r*r*k,0),piStr(r*l,0),piStr(r*r,0),piStr(2*l*l,0)],'cm²','h_coneroll',{alt:piAlt(l*l,0),steps:[...st,`π × ${l}² = ${l*l}π`]})};

/* 10. 색칠한 두 부분 넓이가 같다 */
function Q2eqFig(r){const k=120/r,O=[30,150];const x=Math.PI*r/4;const d=`M${O[0]} ${O[1]} L${O[0]+r*k} ${O[1]} ${Q2arc(O,k,r,0,90).replace(/^M[^L]*/,'')} Z M${O[0]} ${O[1]} L${(O[0]+x*k).toFixed(1)} ${O[1]} L${(O[0]+x*k).toFixed(1)} ${O[1]-r*k} L${O[0]} ${O[1]-r*k} Z`;
 return ZSV(170,175,`<path d="${d}" fill="var(--pri)" fill-opacity=".3" fill-rule="evenodd" stroke="var(--ink)" stroke-width="1.6"/>`+ZT(O[0]-8,O[1]+14,'A')+ZT(O[0]+x*k,O[1]+14,'B')+ZT(O[0]+x*k+6,O[1]-r*k-4,'C')+ZT(O[0]-8,O[1]-r*k,'D')+ZT(O[0]+r*k,O[1]+14,'E'))}
GEN.h_eqarea=()=>{const r=pick([4,8,12,16,20]);const m=rint(0,1);const pre=`직사각형 ABCD와 점 A를 중심으로 하고 반지름이 AD = ${r}cm인 사분원 ADE가 있어요(E는 AB의 연장선 위). 색칠한 두 부분의 넓이가 같을 때,`;
 const st=['색칠한 두 부분에 겹친 부분(흰 부분)을 각각 더하면','(사분원 넓이) = (직사각형 넓이) ← 핵심!',`¼ × π × ${r}² = ${r*r/4}π = ${r} × AB`];
 if(m===0)return numIn(`${pre} AB의 길이는?`,piStr(r/4,0),[piStr(r/2,0),piStr(r,0),piStr(r/8,0),String(r/2),piStr(r*r/4,0)],'cm','h_eqarea',{fig:Q2eqFig(r),alt:piAlt(r/4,0),steps:[...st,`AB = ${piStr(r/4,0)}`]});
 return numIn(`${pre} 직사각형 ABCD의 둘레의 길이는?`,piStr(r/2,2*r),[piStr(r/4,2*r),piStr(r/2,r),piStr(r,2*r),piStr(r/4,r)],'cm','h_eqarea',{fig:Q2eqFig(r),alt:piAlt(r/2,2*r),steps:[...st,`AB = ${piStr(r/4,0)}`,`둘레 = 2 × (${piStr(r/4,0)} + ${r}) = ${piStr(r/2,2*r)}`]})};

TYPES.push(['h_goat','줄에 묶인 염소가 움직이는 넓이','circ',4,'¾원 + 사분원 2개'],['h_roll','직사각형 안쪽을 굴러가는 원','circ',4,'모서리에 못 닿는 부분'],['h_track','육상 트랙 출발선 앞당기기','circ',4,'곡선 차이만'],['h_belt','원통 묶는 끈의 길이','circ',4,'곡선 합 = 원 1개'],['h_eqarea','색칠한 두 부분 넓이가 같다','circ',4,'사분원 = 직사각형'],
 ['h_polyrev','조건으로 다면체 거꾸로 찾기','solid',4,'n으로 식 세우기'],['h_trunc','다면체 꼭짓점 깎기 (축구공)','solid',4,'면 + V, 모서리 + Vd'],['h_revcut','홈 파인 회전체 겉넓이·부피','vol',4,'홈 곡면 + 고리'],['h_coneroll','원뿔 굴리기','vol',4,'모선 = k × 반지름']);
['h_goat','h_roll','h_track','h_belt','h_eqarea','h_polyrev','h_trunc','h_revcut','h_coneroll'].forEach(id=>{const f=GEN[id];GEN[id]=()=>{let q;for(let i=0;i<40;i++){q=f();if(q&&(q.input||(q.o&&q.o.length===5&&new Set(q.o).size===5)))return q}return q}});


/* ===== 기출 변형 3 (3·7·9·17번 모양 바꾸기) ===== */
/* A. 3번 변형: 평행사변형 + 같은 길이 지그재그 */
function y_zigFig(a,mark){const R=d=>d*Math.PI/180;const s=1,ha=R(a/2);const ul=[Math.cos(ha),-Math.sin(ha)],um=[Math.cos(ha),Math.sin(ha)],ub=[1,0];
 const AB=s,AD=2*s*Math.cos(ha),AE=s+2*s*Math.cos(R(a)),AG=AD+2*s*Math.cos(R(1.5*a)),AH=AE+2*s*Math.cos(R(2*a));const k=250/(AH*Math.cos(ha)+0.3);const O=[20,110];
 const P=(u,t)=>[O[0]+u[0]*t*k,O[1]+u[1]*t*k];const A=O,B=P(ul,AB),C=P(um,AB),D=P(ub,AD),E=P(ul,AE),F=P(um,AE),G=P(ub,AG),H=P(ul,AH),I=P(um,AH),Le=P(ul,AH+0.35),Me=P(um,AH+0.35);
 let g=ZL(A,Le)+ZL(A,Me)+ZL(B,D)+ZL(C,D)+ZL(D,E)+ZL(D,F)+ZL(E,G)+ZL(F,G)+ZL(G,H)+ZL(G,I);
 [[A,'A',-10,4],[B,'B',0,-8],[C,'C',0,16],[D,'D',0,16],[E,'E',0,-8],[F,'F',0,17],[G,'G',12,4],[H,'H',0,-8],[I,'I',0,17]].forEach(([p,t,dx,dy])=>g+=ZT(p[0]+dx,p[1]+dy,t));
 g+=ZT(Le[0]+8,Le[1],'l')+ZT(Me[0]+8,Me[1]+4,'m');return ZSV(300,220,g)}
GEN.y_zig=()=>{const m=rint(0,4);const pre='그림에서 점 A, B, E, H는 직선 l 위의 점이고, 점 A, C, F, I는 직선 m 위의 점이에요. BD = CD = ED = FD = EG = FG = HG = IG이고, 사각형 ACDB는 평행사변형이에요.';
 const base=['평행사변형 ACDB에서 BD = CD → 네 변이 모두 같아요(마름모) → AD는 ∠A의 이등분선, AB = BD','∠A = a라 하면 △ABD: ∠BAD = ∠BDA = a/2 → B에서의 외각 ∠DBE = a','BD = ED → ∠DEB = a, D에서: ∠EDG = a/2 + a = 3a/2 (외각)','ED = EG → ∠EGD = 3a/2, E에서: ∠GEH = a/2 + 3a/2 = 2a (외각)','EG = HG → ∠GHE = 2a, G에서 GH와 AG 연장선이 이루는 각 = a/2 + 2a = 5a/2'];
 if(m===4){const x=pick([10,12,15,18,20,22,25,30]);const n=Math.ceil(90/x)-1;return numIn(`∠XAY = ${x}°일 때, 반직선 AX 위의 점 P₁에서 시작하여 AP₁ = P₁P₂ = P₂P₃ = ⋯ 이 되도록 두 반직선 AX, AY 위를 번갈아 오가며 점 P₂, P₃, ⋯을 잡으려고 해요. 같은 길이의 선분(AP₁ 포함)은 최대 몇 개까지 그릴 수 있나요?`,n+1,[n,n+2,Math.floor(180/x),Math.floor(90/x)].filter(v=>v>0&&v!==n+1),'개','y_zig',{steps:['선분이 하나 늘 때마다 이등변삼각형의 밑각이 x, 2x, 3x, ⋯로 커져요','이등변삼각형이 만들어지려면 밑각 < 90°',`${n} × ${x}° = ${n*x}° < 90°, ${n+1} × ${x}° = ${(n+1)*x}° ≥ 90°`,`밑각이 ${n}x까지 가능 → 선분은 AP₁ 포함 ${n+1}개`]})}
 for(;;){const a=pick([12,14,16,18,20,22,24,26,28,30,32,34]);const fig=y_zigFig(a);
  if(m===0){if(5*a>=180)continue;return numIn(`${pre} ∠HGI = ${5*a}°일 때, ∠EDF의 크기는? (∠HGI는 점 A의 반대쪽을 향한 각)`,3*a,[a,2*a,5*a/2|0,4*a,180-3*a].filter(v=>v>0&&v!==3*a),'°','y_zig',{fig,steps:[...base,`∠HGI = 2 × 5a/2 = 5a = ${5*a}° → a = ${a}°`,`∠EDF = 2 × ∠EDG = 3a = ${3*a}°`]})}
  if(m===1)return numIn(`${pre} ∠BAC = ${a}°일 때, ∠DEG의 크기는?`,180-3*a,[3*a,180-2*a,2*a,180-a].filter(v=>v!==180-3*a),'°','y_zig',{fig,steps:[...base.slice(0,3),'EDFG도 네 변이 같은 마름모 → ∠EDF = 3a',`이웃한 두 각의 합 180° → ∠DEG = 180° − ${3*a}° = ${180-3*a}°`]});
  if(m===2){if(5*a>=180)continue;return numIn(`${pre} ∠EGF = ${3*a}°일 때, ∠HGI의 크기는? (∠HGI는 점 A의 반대쪽을 향한 각)`,5*a,[3*a,4*a,6*a,180-3*a].filter(v=>v>0&&v<360&&v!==5*a),'°','y_zig',{fig,steps:[...base,'EDFG는 마름모 → ∠EGF = ∠EDF = 3a',`3a = ${3*a}° → a = ${a}°`,`∠HGI = 5a = ${5*a}°`]})}
  return numIn(`${pre} ∠BDC = ${a}°일 때, ∠EHG의 크기는?`,2*a,[a,3*a,180-2*a,180-a].filter(v=>v!==2*a),'°','y_zig',{fig,steps:['마름모의 마주 보는 각은 같아요 → ∠BAC = ∠BDC = '+a+'° (함정: 180° − a 아님)',...base.slice(1),`∠EHG = 2a = ${2*a}°`]})}};

/* B. 17번 변형: 직사각형 밑면 뿔대 · 사다리꼴 기둥 */
GEN.y_frust=()=>{for(let g=0;g<200;g++){const t=rint(1,3);const a=2*t*rint(1,3),b=a+2*t*rint(1,2);const kk=rint(1,2);const E=a*kk/2,F=b*kk/2;if(!Number.isInteger(E)||!Number.isInteger(F))continue;const h=pick([3,6,9]);
  const A=a+2*E,B=b+2*F;const c1=a*b*h,c2=F*h*a,c3=E*h*b,c4=4*E*F*h/3;const V=c1+c2+c3+c4;if(!Number.isInteger(V))continue;const m=rint(0,2);
  const st=[`가운데 직육면체: ${a} × ${b} × ${h} = ${c1}`,`길이 ${a}인 변 쪽 삼각기둥 2개: 2 × (½ × ${F} × ${h}) × ${a} = ${c2}`,`길이 ${b}인 변 쪽 삼각기둥 2개: 2 × (½ × ${E} × ${h}) × ${b} = ${c3}`,`네 귀퉁이 사각뿔 4개: 4 × ⅓ × ${E} × ${F} × ${h} = ${c4}`];
  if(m===0)return numIn(`윗면이 가로 ${a}, 세로 ${b}인 직사각형, 아랫면이 가로 ${A}, 세로 ${B}인 직사각형이고 높이가 ${h}인 사각뿔대가 있어요. 윗면의 각 변을 포함하고 밑면에 수직인 평면으로 잘라 부피를 구하면?`,V,[c1+c2+c3,V+c4,A*B*h,(a*b+A*B)*h/2,c1+2*c2+c4,V-c4/2].filter(v=>Number.isInteger(v)&&v!==V),'','y_frust',{steps:[...st,`합 = ${V}`,'가로·세로 쪽 삼각기둥의 길이가 서로 달라요 — 정사각뿔대처럼 4개를 똑같이 계산하면 함정']});
  if(m===1)return numIn(`윗면이 가로 ${a}, 세로 ${b}인 직사각형, 아랫면이 가로 ${A}, 세로 ${B}인 직사각형인 사각뿔대의 부피가 ${V}${/[2459]$/.test(String(V))&&!/0$/.test(String(V))?'예요':'이에요'}. 윗면의 각 변을 포함하고 밑면에 수직인 평면으로 잘라서 생각할 때, 이 사각뿔대의 높이는?`,h,[h+3,2*h,h+1,Math.round(V/(A*B))].filter(v=>v>0&&v!==h),'','y_frust',{steps:[`높이를 h라 하면 직육면체 ${a*b}h + 삼각기둥 ${F*a}h + ${E*b}h + 사각뿔 ${4*E*F}/3 h`,`= ${Hfr(3*(a*b+F*a+E*b)+4*E*F,3)} h = ${V}`,`h = ${h}`]});
  const w=a,L=b,d=E;const Vp=(w+(w+2*d))*h/2*L;return numIn(`윗면이 가로 ${w}, 세로 ${L}인 직사각형이고 아랫면이 가로 ${w+2*d}, 세로 ${L}인 직사각형이며 높이가 ${h}인 입체도형이 있어요. 가로 방향의 두 옆면만 비스듬하고 나머지 두 옆면은 밑면에 수직이에요. 이 입체도형의 부피는?`,Vp,[w*L*h,(w+2*d)*L*h,Vp+4*d*d*h/3|0,w*L*h+d*h*L/2|0].filter(v=>v!==Vp),'','y_frust',{steps:['세로 방향 옆면이 수직 → 앞뒤 면이 합동인 사다리꼴 → 사다리꼴을 밑면으로 하는 사각기둥이에요 (뿔대 아님! 귀퉁이 사각뿔 없음)',`사다리꼴 넓이 = (${w} + ${w+2*d}) × ${h} ÷ 2 = ${(2*w+2*d)*h/2}`,`부피 = ${(2*w+2*d)*h/2} × ${L} = ${Vp}`]})}};

/* C. 9번 변형: 반원 4등분 · 거꾸로 반지름 · 호의 길이로 주기 */
function y_semiFig(){const c=[150,150],R=120;let g=`<path d="M${c[0]-R} ${c[1]} L${c[0]+R} ${c[1]} ${zArc(c,R,0,180)}" fill="none" stroke="var(--ink)" stroke-width="1.7"/>`;
 const Cp=zpp(c,R,135),Dp=zpp(c,R,45);const E=[Cp[0],c[1]],F=[Dp[0],c[1]];g=`<path d="M${E[0].toFixed(1)} ${E[1]} L${Cp[0].toFixed(1)} ${Cp[1].toFixed(1)} ${zArc(c,R,135,45)} L${F[0].toFixed(1)} ${F[1]} Z" ${zsh}/>`+g;
 g+=ZL(Cp,E)+ZL(Dp,F)+HP(c)+ZT(c[0],c[1]+16,'O')+ZT(c[0]-R-8,c[1]+14,'A')+ZT(c[0]+R+8,c[1]+14,'B')+ZT(Cp[0]-8,Cp[1]-6,'C')+ZT(Dp[0]+8,Dp[1]-6,'D')+ZT(E[0],E[1]+16,'E')+ZT(F[0],F[1]+16,'F');return ZSV(300,175,g)}
GEN.y_eq=()=>{const m=rint(0,2);
 if(m===0){const r=pick([2,4,6,8,10]);return numIn(`지름 AB의 길이가 ${2*r}cm인 반원 O에서 호 AB를 4등분하는 세 점 중 A에 가장 가까운 점을 C, B에 가장 가까운 점을 D라 하고, C, D에서 지름 AB에 내린 수선의 발을 각각 E, F라 했어요. 선분 CE, DF, EF와 호 CD로 둘러싸인 색칠한 부분의 넓이는?`,piStr(r*r/4,r*r/2),[piStr(r*r/4,0),piStr(r*r/2,0),piStr(r*r/4,r*r),piStr(r*r/2,r*r/2),piStr(r*r/4,-r*r/2)],'cm²','y_eq',{fig:y_semiFig(),alt:piAlt(r*r/4,r*r/2),steps:[`4등분 → ∠AOC = 45°, ∠COD = 90°, ∠DOB = 45°`,`색칠한 부분 = 부채꼴 COD + △OCE + △ODF (사분원 문제와 달리 두 삼각형이 빠지지 않고 더해져요!)`,`부채꼴 COD = π × ${r}² × 90/360 = ${piStr(r*r/4,0)}`,`△OCE: ∠COE = 45°인 직각이등변삼각형, 빗변 OC = ${r} → 넓이 = ${r}² ÷ 4 = ${r*r/4}`,`합 = ${piStr(r*r/4,0)} + ${r*r/4} × 2 = ${piStr(r*r/4,r*r/2)}`]})}
 const [n,i]=pick([[3,1],[6,1],[6,2],[4,1]]);const ang=(n-2*i)*90/n;const r=pick([6,12]);const S=r*r*ang/360;if(!Number.isInteger(S))return GEN.y_eq();const ord=['','첫','두','세'];
 const desc=`중심각이 90°인 부채꼴 AOB에서 호 AB를 ${n}등분하는 점 중 A에서 ${ord[i]} 번째 점과 B에서 ${ord[i]} 번째 점을 각각 C, D라 하고, C, D에서 선분 OA에 내린 수선의 발을 E, F라 했어요.`;
 const st=[`두 점은 ∠AOC = ∠BOD로 대칭 → △OCE ≡ △ODF (넓이 같음)`,`색칠한 부분(CE, DF, EF, 호 CD) = 부채꼴 COD`,`∠COD = 90° − 2 × ${i*90/n}° = ${ang}°`];
 if(m===1)return numIn(`${desc} 선분 CE, DF, EF와 호 CD로 둘러싸인 부분의 넓이가 ${piStr(S,0)}cm²일 때, 부채꼴 AOB의 반지름의 길이는?`,r,[r/2,2*r,r+3,Math.round(Math.sqrt(S*4)),r-3].filter(v=>v>0&&v!==r),'cm','y_eq',{fig:eqFig(n,i,false),steps:[...st,`π × r² × ${ang}/360 = ${piStr(S,0)} → r² = ${r*r} → r = ${r}`]});
 return numIn(`${desc} 호 AB의 길이가 ${piStr(2*r/4,0)}cm일 때, 선분 CE, DF, EF와 호 CD로 둘러싸인 부분의 넓이는?`,piStr(S,0),[piStr(r*r/4,0),piStr(S*2,0),piStr(r*r*(90/n)/360,0),piStr(S/2,0)].filter(x=>!/\./.test(x)),'cm²','y_eq',{fig:eqFig(n,i,false),alt:piAlt(S,0),steps:[`호 AB = 2π × r × 90/360 = ${piStr(r/2,0)} → r = ${r}`,...st,`π × ${r}² × ${ang}/360 = ${piStr(S,0)}`]})};

/* D. 7번 변형: 동심원 부채꼴 띠 거꾸로 */
GEN.y_ring=()=>{for(let g=0;g<300;g++){const th=pick([60,72,90,120,135,144,150]);const r=rint(2,12),d=rint(3,15);const R=r+d;const a1=r*th/180,a2=R*th/180;if(!Number.isInteger(a1)||!Number.isInteger(a2)||((a1+a2)*d)%2)continue;const S=(a1+a2)*d/2;const m=rint(0,2);
  const P1=piStr(a1,0),P2=piStr(a2,0);
  if(m===0)return numIn(`중심이 같은 두 원에서 두 호와 두 선분으로 둘러싸인 도형의 넓이가 ${piStr(S,0)}예요. 두 선분의 길이가 각각 ${d}이고 안쪽 호의 길이가 ${P1}일 때, 바깥쪽 호의 길이는?`,P2,[piStr(2*S/d,0),piStr(a1+d,0),piStr(S/d,0),piStr(2*S/d+a1,0)].filter(x=>x!==P2&&!/\./.test(x)),'','y_ring',{fig:ringFig(th,r,R,P1,'?',d),alt:piAlt(a2,0),steps:['넓이 = ½ × (안쪽 호 + 바깥쪽 호) × (두 반지름의 차) — 사다리꼴처럼',`${piStr(S,0)} = ½ × (${P1} + x) × ${d}`,`${P1} + x = ${piStr(2*S/d,0)} → x = ${P2}`]});
  if(m===1)return numIn(`중심이 같은 두 원에서 두 호와 두 선분으로 둘러싸인 도형이 있어요. 두 호의 길이가 ${P1}, ${P2}이고 넓이가 ${piStr(S,0)}일 때, 이 도형의 둘레의 길이는?`,piStr(a1+a2,2*d),[piStr(a1+a2,d),piStr(a1+a2,0),piStr(a1+a2,4*d),piStr(a2,2*d)],'','y_ring',{fig:ringFig(th,r,R,P1,P2,'?'),alt:piAlt(a1+a2,2*d),steps:['넓이 = ½ × (두 호의 합) × (선분의 길이)',`${piStr(S,0)} = ½ × ${piStr(a1+a2,0)} × d → d = ${d}`,`둘레 = ${P1} + ${P2} + ${d} × 2 = ${piStr(a1+a2,2*d)} (선분 2개!)`]});
  const Sa=th*(R*R-r*r)/360;if(!Number.isInteger(Sa))continue;return numIn(`중심이 같은 두 원에서 중심각이 ${th}°인 두 부채꼴로 만든 띠 모양 도형이 있어요. 두 선분의 길이가 각각 ${d}이고 넓이가 ${piStr(Sa,0)}일 때, 안쪽 원의 반지름의 길이는?`,r,[R,d,r+1,r-1,Math.round(Math.sqrt(Sa*360/th))].filter(v=>v>0&&v!==r),'','y_ring',{fig:ringFig(th,r,R,'','',d),steps:[`안쪽 반지름 r, 바깥 r + ${d}`,`넓이 = π{(r + ${d})² − r²} × ${th}/360 = π × ${d} × (2r + ${d}) × ${th}/360`,`= ${piStr(Sa,0)} → 2r + ${d} = ${2*r+d} → r = ${r}`,'(곱셈 공식은 몰라도 ½ × (호 + 호) × d 로 풀 수 있어요)']})}};

TYPES.push(['y_zig','기출 3번 변형: 평행사변형 + 같은 길이 지그재그','poly',4,'a → 3a/2 → 2a → 5a/2'],['y_ring','기출 7번 변형: 동심원 부채꼴 띠 거꾸로','circ',4,'½ × (호 + 호) × d'],['y_eq','기출 9번 변형: 반원 4등분 · 반지름 거꾸로','circ',4,'대칭 삼각형 옮기기'],['y_frust','기출 17번 변형: 직사각형 뿔대 · 사다리꼴 기둥','vol',4,'귀퉁이 사각뿔 4개']);
['y_zig','y_ring','y_eq','y_frust'].forEach(id=>{const f=GEN[id];GEN[id]=()=>{let q;for(let i=0;i<40;i++){q=f();if(q&&(q.input||(q.o&&q.o.length===5&&new Set(q.o).size===5)))return q}return q}});


/* ===== 구조가 안 보이는 기괴한 도형 (중1 2학기 범위) ===== */
const W4={
 fit(pts,W,H,m){m=m||28;const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);const k=Math.min((W-2*m)/((x1-x0)||1),(H-2*m)/((y1-y0)||1));const ox=(W-(x1-x0)*k)/2,oy=(H-(y1-y0)*k)/2;return {k,P:p=>[ox+(p[0]-x0)*k,oy+(y1-p[1])*k]}},
 ang(P,Q,R){const u=[Q[0]-P[0],Q[1]-P[1]],v=[R[0]-P[0],R[1]-P[1]];return Math.acos(Math.max(-1,Math.min(1,(u[0]*v[0]+u[1]*v[1])/Math.hypot(...u)/Math.hypot(...v))))*180/Math.PI},
 poly(n,s){/* A=(0,0), B=(s,0), 반시계 방향 */const V=[[0,0],[s,0]];let d=0;for(let i=2;i<n;i++){d+=360/n;const p=V[i-1];V.push([p[0]+s*Math.cos(d*Math.PI/180),p[1]+s*Math.sin(d*Math.PI/180)])}return V},
 lab(c,p,t,col){/* 중심 c에서 바깥쪽으로 라벨 */const d=[p[0]-c[0],p[1]-c[1]];const L=Math.hypot(...d)||1;return ZT(p[0]+d[0]/L*13,p[1]+d[1]/L*13+4,t,col)},
 path(pts){return 'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')+'Z'},
 int(v){return Math.abs(v-Math.round(v))<1e-6}
};
const NGK={3:'정삼각형',4:'정사각형',5:'정오각형',6:'정육각형',8:'정팔각형',10:'정십각형',12:'정십이각형'};
const VN='ABCDEFGHIJKL';

/* 1. 정다각형 안에 정삼각형 */
GEN.w_eqin=()=>{for(let g=0;g<50;g++){const n=pick([4,5,5,6,10]);const I=180-360/n;const V=W4.poly(n,1);const F=[0.5,Math.sqrt(3)/2];const m=rint(0,2);
  const C=V[2],L=V[n-1];let q,ans,st,extra=[];const bF=(240-I)/2;
  if(m===0){if(n===6)continue;ans=W4.ang(F,C,L);q=`그림과 같이 ${NGK[n]} ${VN.slice(0,n).split('').join('')}의 내부에 정삼각형 ABP를 그렸어요. ∠CP${VN[n-1]}의 크기는?`;st=[`${NGK[n]}의 한 내각 = ${I}°`,`∠PBC = ${I}° − 60° = ${I-60}°`,`BP = BA = BC (정삼각형의 변 = 정다각형의 변) → △BCP는 이등변삼각형!`,`∠BPC = (180° − ${I-60}°) ÷ 2 = ${bF}°, 같은 방법으로 ∠AP${VN[n-1]} = ${bF}°`,`P 주위의 각: 360° − 60° − ${bF}° × 2 = ${360-60-2*bF}°`];extra=[[F,C],[F,L]]}
  else if(m===1){ans=W4.ang(C,F,V[3]);q=`그림과 같이 ${NGK[n]} ${VN.slice(0,n).split('').join('')}의 내부에 정삼각형 ABP를 그렸어요. ∠PCD의 크기는?`;st=[`${NGK[n]}의 한 내각 = ${I}°`,`BP = BC → △BCP는 이등변삼각형 (구조가 숨어 있어요)`,`∠PBC = ${I-60}° → ∠BCP = (180° − ${I-60}°) ÷ 2 = ${bF}°`,`∠PCD = ${I}° − ${bF}° = ${I-bF}°`];extra=[[F,C]]}
  else{if(n!==5)continue;const D=V[3];ans=W4.ang(F,C,D);q='그림과 같이 정오각형 ABCDE의 내부에 정삼각형 ABP를 그렸어요. ∠CPD의 크기는?';st=['BP = BC → △BCP 이등변: ∠BCP = (180° − 48°) ÷ 2 = 66° → ∠PCD = 108° − 66° = 42°','정오각형은 D와 AB의 중점을 잇는 선에 대해 대칭이고, P도 그 위에 있어요 → ∠CDP = 108° ÷ 2 = 54°','△CPD: ∠CPD = 180° − 42° − 54° = 84°'];extra=[[F,C],[F,D]]}
  if(!W4.int(ans))continue;ans=Math.round(ans);
  const {P}=W4.fit(V.concat([F]),260,230);const PV=V.map(P),PF=P(F);const cen=P(V.reduce((s,p)=>[s[0]+p[0]/n,s[1]+p[1]/n],[0,0]));
  let fig=`<path d="${W4.path(PV)}" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="${W4.path([PV[0],PV[1],PF])}" fill="var(--pri)" fill-opacity=".18" stroke="var(--ink)" stroke-width="1.6"/>`+extra.map(([a,b])=>ZL(P(a),P(b))).join('')+PV.map((p,i)=>W4.lab(cen,p,VN[i])).join('')+ZT(PF[0],PF[1]-8,'P');
  return numIn(q,ans,[bF,I-60,180-ans,ans-10,360-ans,I].filter(v=>v>0&&v<360&&v!==ans&&W4.int(v)),'°','w_eqin',{fig:ZSV(260,230,fig),steps:st})}};

/* 2. 한 변을 공유하는 두 정다각형 */
const TWIN=[[5,4],[4,5],[5,6],[6,5],[6,4],[4,6],[5,3],[4,3],[10,5],[5,10],[8,4],[12,6],[6,12],[12,4]];
GEN.w_twin=()=>{for(let g=0;g<80;g++){const [n1,n2]=pick(TWIN);const I1=180-360/n1,I2=180-360/n2;const V1=W4.poly(n1,1);const V2=W4.poly(n2,1).map(p=>[p[0],-p[1]]);/* 아래쪽으로 */
  const A=V1[0],E=V1[n1-1],Dd=V1[n1-2],Q=V2[n2-1];const aEQ=W4.ang(E,A,Q),dEQ=W4.ang(E,Dd,Q),eAQ=W4.ang(A,E,Q);if(!W4.int(aEQ)||!W4.int(dEQ)||eAQ<5)continue;const m=rint(0,1);
  const ans=Math.round(m?dEQ:aEQ);const ea=Math.round(eAQ);const out=360-I1-I2;
  const st=[`${NGK[n1]}의 한 내각 ${I1}°, ${NGK[n2]}의 한 내각 ${I2}°`,`점 A 주위: ∠EAQ = 360° − ${I1}° − ${I2}°${out>180?` = ${out}° → 삼각형 쪽 각은 360° − ${out}° = ${ea}°`:` = ${ea}°`}`,`AE = AB = AQ (두 정다각형의 변의 길이가 같아요) → △AEQ는 이등변삼각형!`,`∠AEQ = (180° − ${ea}°) ÷ 2 = ${Math.round(aEQ)}°`];
  if(m)st.push(Math.round(dEQ)===Math.round(I1-aEQ)?`∠DEQ = ∠DEA − ∠AEQ = ${I1}° − ${Math.round(aEQ)}° = ${ans}°`:`∠DEQ = ∠DEA + ∠AEQ = ${I1}° + ${Math.round(aEQ)}° = ${ans}°`);
  const lab1=['A','B',...['C','F','G','H','I','J','K','L'].slice(0,n1-4),'D','E'];
  const lab2=['A','B',...'PRSTUVWXYZ'.split('').slice(0,n2-3),'Q'];
  if(n1===3)continue;
  const {P}=W4.fit(V1.concat(V2),270,270);const c1=P(V1.reduce((s,p)=>[s[0]+p[0]/n1,s[1]+p[1]/n1],[0,0])),c2=P(V2.reduce((s,p)=>[s[0]+p[0]/n2,s[1]+p[1]/n2],[0,0]));
  let fig=`<path d="${W4.path(V1.map(P))}" fill="var(--pri)" fill-opacity=".12" stroke="var(--ink)" stroke-width="1.7"/><path d="${W4.path(V2.map(P))}" fill="none" stroke="var(--ink)" stroke-width="1.7"/>`+ZL(P(E),P(Q));
  V1.forEach((p,i)=>{if(i>1)fig+=W4.lab(c1,P(p),lab1[i])});V2.forEach((p,i)=>{if(i>1)fig+=W4.lab(c2,P(p),lab2[i])});fig+=ZT(P(A)[0]-10,P(A)[1]+4,'A')+ZT(P(V1[1])[0]+10,P(V1[1])[1]+4,'B');
  const q=`그림은 ${NGK[n1]}과 ${NGK[n2]}이 변 AB를 공유하도록 붙여 놓은 것이에요. 두 점 E, Q를 이었을 때, ${m?'∠DEQ':'∠AEQ'}의 크기는?`;
  return numIn(q,ans,[ea,180-ans,Math.round(aEQ)*2,I1-ans,(I1+I2)/2,out].filter(v=>v>0&&v<360&&v!==ans&&W4.int(v)).map(Math.round),'°','w_twin',{fig:ZSV(270,270,fig),steps:st})}};

/* 3. 평행선 사이 꺾인 선 + 두 이등분선 */
GEN.w_bisz=()=>{for(let g=0;g<100;g++){const al=2*rint(12,35),be=2*rint(12,35);const C0=al+be;if(C0>150)continue;const H=4;const R=d=>d*Math.PI/180;const A=[0,H];const t=H*0.5/Math.sin(R(al));const C=[A[0]+t*Math.cos(R(al)),A[1]-t*Math.sin(R(al))];const s=C[1]/Math.sin(R(be));const B=[C[0]-s*Math.cos(R(be)),0];
  const dA=[Math.cos(R(al/2)),-Math.sin(R(al/2))],dB=[Math.cos(R(be/2)),Math.sin(R(be/2))];const den=dA[0]*dB[1]-dA[1]*dB[0];const tt=((B[0]-A[0])*dB[1]-(B[1]-A[1])*dB[0])/den;const Pp=[A[0]+tt*dA[0],A[1]+tt*dA[1]];
  const x=W4.ang(Pp,A,B);if(Math.abs(x-C0/2)>1e-6)continue;const m=rint(0,1);
  const xs=[A[0],B[0],C[0],Pp[0]];const lo=Math.min(...xs)-1.2,hi=Math.max(...xs)+1.5;const {P}=W4.fit([[lo,H],[hi,0]],300,200,24);
  let fig=ZL(P([lo,H]),P([hi,H]))+ZL(P([lo,0]),P([hi,0]))+ZL(P(A),P(C))+ZL(P(C),P(B))+ZL(P(A),P(Pp),1)+ZL(P(B),P(Pp),1);
  fig+=ZT(P(A)[0],P(A)[1]-8,'A')+ZT(P(B)[0],P(B)[1]+16,'B')+ZT(P(C)[0]+12,P(C)[1]+4,'C')+ZT(P(Pp)[0]+12,P(Pp)[1]+4,'P')+ZT(P([hi,H])[0]+10,P([hi,H])[1]+4,'l')+ZT(P([hi,0])[0]+10,P([hi,0])[1]+4,'m');
  const pre='그림에서 l∥m이고, AP는 직선 l과 AC가 이루는 각(∠C 쪽)의 이등분선, BP는 직선 m과 BC가 이루는 각(∠C 쪽)의 이등분선이에요.';
  const st=['점 C를 지나고 l에 평행한 보조선을 그어요 (구조가 여기서 보여요)',`엇각 → ∠ACB = (l과 AC가 이루는 각) + (m과 BC가 이루는 각)`,'점 P를 지나는 평행선도 그으면 → ∠APB = (그 두 각의 절반) + (절반)','∴ ∠APB = ½ × ∠ACB — 두 각이 각각 얼마인지 몰라도 돼요!'];
  if(m===0)return numIn(`${pre} ∠ACB = ${C0}°일 때, ∠APB의 크기는?`,C0/2,[C0,180-C0,90-C0/2,180-C0/2,C0/3|0].filter(v=>v!==C0/2),'°','w_bisz',{fig:ZSV(300,200,fig),steps:[...st,`∠APB = ${C0}° ÷ 2 = ${C0/2}°`]});
  return numIn(`${pre} ∠APB = ${C0/2}°이고 직선 l과 AC가 이루는 각이 ${al}°일 때, 직선 m과 BC가 이루는 각의 크기는?`,be,[C0/2-al/2|0,C0-al/2,al,C0/2,180-C0].filter(v=>v>0&&v!==be),'°','w_bisz',{fig:ZSV(300,200,fig),steps:[...st,`∠ACB = 2 × ${C0/2}° = ${C0}°`,`${C0}° − ${al}° = ${be}°`]})}};

/* 4. 정사각형 + 사분원 + 반원: 두 부분의 차 */
GEN.w_diff=()=>{const a=pick([4,8,12,16]);const k=180/a,o=[20,20];const X=x=>o[0]+x*k,Y=y=>o[1]+(a-y)*k;const R=a*k;
 const quarter=`M${X(0)} ${Y(0)} L${X(a)} ${Y(0)} A${R} ${R} 0 0 0 ${X(0)} ${Y(a)} Z`;const r=R/2;const semi=`M${X(a)} ${Y(0)} A${r} ${r} 0 0 1 ${X(a)} ${Y(a)} Z`;
 const id='wd'+rint(1,1e6);
 let fig=`<defs><clipPath id="${id}"><path d="${quarter}"/></clipPath></defs><path d="${quarter}" fill="#9fc3ff" fill-opacity=".55"/><path d="${semi}" fill="#ffb38a" fill-opacity=".75"/><path d="${semi}" fill="#fff" clip-path="url(#${id})"/>`;
 fig+=`<rect x="${X(0)}" y="${Y(a)}" width="${R}" height="${R}" fill="none" stroke="var(--ink)" stroke-width="1.7"/><path d="${quarter}" fill="none" stroke="var(--ink)" stroke-width="1.3"/><path d="${semi}" fill="none" stroke="var(--ink)" stroke-width="1.3"/>`;
 fig+=ZT(X(a*0.93),Y(a*0.86),'㉮')+ZT(X(a*0.3),Y(a*0.35),'㉯')+ZT(X(0)-9,Y(a)+4,'A')+ZT(X(0)-9,Y(0)+6,'B')+ZT(X(a)+9,Y(0)+6,'C')+ZT(X(a)+9,Y(a)+4,'D');
 const v=a*a/8;
 const st=['㉮, ㉯를 각각 구할 수는 없어요 — 둘 다에 공통인 흰 부분 W를 생각해요','반원 = ㉮ + W, 사분원 = ㉯ + W',`㉯ − ㉮ = (사분원) − (반원) = ¼ × π × ${a}² − ½ × π × ${a/2}²`,`= ${piStr(a*a/4,0)} − ${piStr(a*a/8,0)} = ${piStr(v,0)}`];
 return numIn(`한 변이 ${a}cm인 정사각형 ABCD 안에 점 B를 중심으로 하는 사분원과 CD를 지름으로 하는 반원을 그렸어요. 색칠한 두 부분 ㉯와 ㉮의 넓이의 차(㉯ − ㉮)는?`,piStr(v,0),[piStr(a*a/4,0),piStr(a*a/2,0),piStr(v,-a*a/4),piStr(a*a/16,0),piStr(3*a*a/8,0)].filter(x=>x!==piStr(v,0)&&!/\./.test(x)),'cm²','w_diff',{fig:ZSV(220,220,fig),alt:piAlt(v,0),steps:st})};

/* 5. 사분원 안의 두 반원: 안 덮인 부분 = 겹친 부분 */
GEN.w_lens=()=>{const r=pick([4,8,12,16]);const k=180/r,o=[25,15];const X=x=>o[0]+x*k,Y=y=>o[1]+(r-y)*k;const R=r*k;
 const quarter=`M${X(0)} ${Y(0)} L${X(r)} ${Y(0)} A${R} ${R} 0 0 0 ${X(0)} ${Y(r)} Z`;const s1=`M${X(0)} ${Y(0)} L${X(r)} ${Y(0)} A${R/2} ${R/2} 0 0 0 ${X(0)} ${Y(0)} Z`,s2=`M${X(0)} ${Y(0)} L${X(0)} ${Y(r)} A${R/2} ${R/2} 0 0 1 ${X(0)} ${Y(0)} Z`;
 let fig=`<path d="${quarter}" fill="var(--pri)" fill-opacity=".35"/><path d="${s1}" fill="#fff"/><path d="${s2}" fill="#fff"/><path d="${quarter}" fill="none" stroke="var(--ink)" stroke-width="1.7"/><path d="${s1}" fill="none" stroke="var(--ink)" stroke-width="1.3"/><path d="${s2}" fill="none" stroke="var(--ink)" stroke-width="1.3"/>`;
 fig+=ZT(X(0)-9,Y(0)+6,'O')+ZT(X(r)+9,Y(0)+6,'A')+ZT(X(0)-9,Y(r)+4,'B');
 const v1=r*r/8,v2=r*r/4;const m=rint(0,1);
 const st=['색칠한 부분을 직접 구하기 어려워요 → 두 반원의 넓이 합과 사분원의 넓이를 비교',`두 반원의 합 = 2 × ½ × π × ${r/2}² = ${piStr(r*r/4,0)}, 사분원 = ¼ × π × ${r}² = ${piStr(r*r/4,0)} → 같아요!`,'사분원 = 색칠한 부분 + (두 반원의 합) − (두 반원이 겹친 부분) → 색칠한 부분 = 겹친 부분',`겹친 부분 = 2 × (반지름 ${r/2}인 사분원 − 직각이등변삼각형) = 2 × (${piStr(r*r/16,0)} − ${r*r/8})`,`= ${piStr(v1,-v2)}`];
 if(m===0)return numIn(`반지름이 ${r}cm인 사분원 OAB 안에 OA, OB를 각각 지름으로 하는 반원을 그렸어요. 색칠한 부분(두 반원 밖의 부분)의 넓이는?`,piStr(v1,-v2),[piStr(r*r/4,-v2),piStr(v1,0),piStr(r*r/4,0),piStr(v1,-v2/2),piStr(r*r/16,-r*r/8)].filter(x=>x!==piStr(v1,-v2)),'cm²','w_lens',{fig:ZSV(220,210,fig),alt:piAlt(v1,-v2),steps:st});
 return numIn(`반지름이 ${r}cm인 사분원 OAB 안에 OA, OB를 각각 지름으로 하는 반원을 그렸어요. 색칠한 부분(두 반원 밖의 부분)의 둘레의 길이는?`,piStr(r,0),[piStr(r/2,0),piStr(r,r),piStr(3*r/2,0),piStr(r/2,r),piStr(2*r,0)].filter(x=>x!==piStr(r,0)),'cm','w_lens',{fig:ZSV(220,210,fig),alt:piAlt(r,0),steps:[`큰 호 = 2π × ${r} × ¼ = ${piStr(r/2,0)}`,`두 반원의 호 중 색칠한 부분에 닿는 건 각각 반쪽(사분원 호) → 2 × 2π × ${r/2} × ¼ = ${piStr(r/2,0)}`,`합 = ${piStr(r,0)} (선분 OA, OB는 색칠한 부분의 둘레가 아니에요)`]})};

/* 6. 세 방향으로 뚫린 정육면체 */
function tunFig(a,b){const k=110/a;const O=[70,150];const ex=[k,0],ey=[k*0.55,-k*0.4],ez=[0,-k];const P=(x,y,z)=>[O[0]+x*ex[0]+y*ey[0]+z*ez[0],O[1]+x*ex[1]+y*ey[1]+z*ez[1]];const pth=a=>W4.path(a);const h=(a-b)/2;
 const F=[[P(0,0,0),P(a,0,0),P(a,0,a),P(0,0,a)],[P(a,0,0),P(a,a,0),P(a,a,a),P(a,0,a)],[P(0,0,a),P(a,0,a),P(a,a,a),P(0,a,a)]];
 const H=[[P(h,0,h),P(h+b,0,h),P(h+b,0,h+b),P(h,0,h+b)],[P(a,h,h),P(a,h+b,h),P(a,h+b,h+b),P(a,h,h+b)],[P(h,h,a),P(h+b,h,a),P(h+b,h+b,a),P(h,h+b,a)]];
 const sh=['#dbe7ff','#c4d6fb','#eef3ff'];return ZSV(240,210,F.map((f,i)=>`<path d="${pth(f)}" fill="${sh[i]}" stroke="var(--ink)" stroke-width="1.5"/>`).join('')+H.map(f=>`<path d="${pth(f)}" fill="#556" fill-opacity=".75" stroke="var(--ink)" stroke-width="1.2"/>`).join('')+ZT(P(a/2,0,0)[0],P(a/2,0,0)[1]+16,a+'cm')+ZT(P(h+b/2,0,h)[0],P(h+b/2,0,h)[1]+14,b+'cm','var(--bad)',11))}
GEN.w_tunnel=()=>{const [a,b]=pick([[3,1],[5,1],[5,3],[6,2],[7,3],[9,3],[8,2],[7,1]]);const m=rint(0,1);const pre=`한 모서리가 ${a}cm인 정육면체의 세 쌍의 마주 보는 면 한가운데에서, 한 변이 ${b}cm인 정사각형 모양으로 반대쪽 면까지 곧게 구멍을 뚫었어요.`;
 if(m===0){const V=a**3-3*b*b*a+2*b**3;return numIn(`${pre} 남은 입체도형의 부피는?`,V,[a**3-3*b*b*a,a**3-3*b*b*a+b**3,a**3-b*b*a,a**3-3*b**3,a**3-3*b*b*a+3*b**3].filter(v=>v!==V),'cm³','w_tunnel',{fig:tunFig(a,b),steps:[`구멍 하나 = ${b} × ${b} × ${a} = ${b*b*a}, 세 개면 ${3*b*b*a}`,`그런데 세 구멍이 한가운데 ${b}×${b}×${b} 정육면체에서 겹쳐요 — 3번 뺐으니 2번(${2*b**3}) 더해야 해요`,`${a**3} − ${3*b*b*a} + ${2*b**3} = ${V}cm³`]})}
 const S=6*a*a-6*b*b+12*b*(a-b);return numIn(`${pre} 남은 입체도형의 겉넓이는?`,S,[6*a*a,6*a*a-6*b*b,6*a*a-6*b*b+12*a*b,6*a*a+12*b*(a-b),S+6*b*b].filter(v=>v!==S),'cm²','w_tunnel',{fig:tunFig(a,b),steps:[`바깥 면: 6 × (${a}² − ${b}²) = ${6*(a*a-b*b)}`,'구멍 안쪽 벽: 한 구멍은 가운데 교차 부분을 빼고 길이 '+`${a} − ${b} = ${a-b}`+'만큼 벽이 있어요',`벽 4개 × 폭 ${b} × 길이 ${a-b} × 구멍 3개 = ${12*b*(a-b)}`,`합 = ${S}cm² (가운데에서 구멍이 만나는 걸 빼먹으면 함정)`]})};

/* 7. 부메랑 두 개가 이어진 모양 */
GEN.w_dart=()=>{for(let g=0;g<300;g++){const a=rint(15,35),b=rint(20,45),c1=rint(15,35),c2=rint(15,35),d=rint(20,45),e=rint(15,35);const X=a+b+c1,Y=c2+d+e;if(X>=160||Y>=160)continue;const ans=c1+c2;
  const pts={A:[0,3],B:[1.2,0],C:[3,2.6],D:[4.8,0],E:[6,3],P:[1.5,1.7],Q:[4.5,1.7]};const {P}=W4.fit(Object.values(pts),300,180,26);const Pp=k=>P(pts[k]);
  let fig=ZL(Pp('A'),Pp('B'))+ZL(Pp('B'),Pp('C'))+ZL(Pp('A'),Pp('P'))+ZL(Pp('P'),Pp('C'))+ZL(Pp('C'),Pp('D'))+ZL(Pp('D'),Pp('E'))+ZL(Pp('C'),Pp('Q'))+ZL(Pp('Q'),Pp('E'));
  fig+=ZT(Pp('A')[0]-10,Pp('A')[1],'A')+ZT(Pp('B')[0],Pp('B')[1]+16,'B')+ZT(Pp('C')[0],Pp('C')[1]-8,'C')+ZT(Pp('D')[0],Pp('D')[1]+16,'D')+ZT(Pp('E')[0]+10,Pp('E')[1],'E')+ZT(Pp('P')[0],Pp('P')[1]+17,'P')+ZT(Pp('Q')[0],Pp('Q')[1]+17,'Q');
  fig+=ZT(Pp('P')[0],Pp('P')[1]-10,X+'°','var(--priT)',12)+ZT(Pp('Q')[0],Pp('Q')[1]-10,Y+'°','var(--priT)',12);
  return numIn(`그림에서 ∠APC = ${X}°, ∠CQE = ${Y}°(오목하게 들어간 쪽의 각)이고, ∠PAB = ${a}°, ∠ABC = ${b}°, ∠CDE = ${d}°, ∠DEQ = ${e}°예요. ∠BCP + ∠QCD의 크기는?`,ans,[X+Y-a-b,X+Y,360-X-Y,X-a-b,180-ans].filter(v=>v>0&&v!==ans),'°','w_dart',{fig:ZSV(300,180,fig),steps:['A, B, C, P로 이루어진 부메랑(오목사각형)을 찾아요','선분 BP를 연장하면 삼각형의 외각이 두 번 나와요 → 오목한 각 ∠APC = ∠PAB + ∠ABC + ∠BCP',`${X}° = ${a}° + ${b}° + ∠BCP → ∠BCP = ${c1}°`,`오른쪽 부메랑도 같은 방법: ${Y}° = ∠QCD + ${d}° + ${e}° → ∠QCD = ${c2}°`,`합 = ${ans}°`]})}};

TYPES.push(['w_eqin','정다각형 안의 정삼각형 (숨은 이등변)','poly',4,'BP = BC'],['w_twin','변을 공유한 두 정다각형','poly',4,'AE = AQ 이등변'],['w_dart','부메랑 두 개가 이어진 모양','poly',4,'오목한 각 = 세 끝의 합'],['w_bisz','평행선 사이 꺾인 선의 두 이등분선','poly',4,'∠P = ½∠C'],['w_diff','사분원 · 반원 색칠 부분의 차','circ',4,'공통 부분 지우기'],['w_lens','사분원 안 두 반원: 안 덮인 부분','circ',4,'두 반원 합 = 사분원'],['w_tunnel','세 방향으로 뚫린 정육면체','vol',4,'가운데 겹침']);
['w_eqin','w_twin','w_dart','w_bisz','w_diff','w_lens','w_tunnel'].forEach(id=>{const f=GEN[id];GEN[id]=()=>{let q;for(let i=0;i<40;i++){q=f();if(q&&(q.input||(q.o&&q.o.length===5&&new Set(q.o).size===5)))return q}return q}});

{const ord=['poly','circ','solid','vol'];const ix=new Map(TYPES.map((x,i)=>[x,i]));TYPES.sort((p,q)=>ord.indexOf(p[2])-ord.indexOf(q[2])||(p[3]||0)-(q[3]||0)||ix.get(p)-ix.get(q))}
const SUBJ={key:'math',tabs:[['note','개념 정리'],['game','빠른 게임'],['bank','문제은행']],
 topics:[['poly','다각형'],['circ','원과 부채꼴'],['solid','다면체와 회전체 (단면·전개도 포함)'],['vol','겉넓이와 부피']],NOTE,GAMES,GEN,TYPES,
 lvNames:{1:'기본',2:'중 (모두 고르기)',3:'상',4:'최상 (킬러)',5:'서답형'},
 mock:{pts:{1:4.6,2:4.8,3:5.2,4:5.4,5:5},def:{1:4,2:5,3:6,4:3,5:2},presets:[['실전 (4·5·6·3·2)',[4,5,6,3,2]],['킬러 많이 (2·4·5·7·2)',[2,4,5,7,2]],['개념 위주 (8·6·3·1·2)',[8,6,3,1,2]],['킬러만 (0·0·0·10·0)',[0,0,0,10,0]]]},
 bankSub:'난이도를 골라 풀어요. 상은 쎈 C단계, 최상은 서울대신중 기출을 변형한 킬러예요. 직접 입력 문제는 단위까지 써야 정답이에요.',
 figs:{drawSolid,drawNet,shadeFig,FOLDED,CU,cubeSection,classify,SOLIDS,relsOf,lineRel,CPTS}};
