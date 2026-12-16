/* ===== 공통 엔진 (과목 파일에서 SUBJ를 먼저 정의) ===== */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=s=>esc(s).replace(/__(.+?)__/g,'<u>$1</u>').replace(/\^2/g,'²').replace(/\^3/g,'³');
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const W=(s,why,fix,r)=>({s,ok:false,why,fix,r});
const R=(s,why,r)=>({s,ok:true,why,r});
function fromItems(q,items,ansFn,type,extra){const its=shuf(items);return Object.assign({q,o:its.map(x=>x.s),ex:its,type},ansFn(its),extra||{})}
function single(q,correct,wrongs,type,extra){return fromItems(q,[correct,...wrongs],()=>({a:correct.s}),type,extra)}
/* 숫자 보기: 정답 + 후보(오답)에서 서로 다른 것 4개, 부족하면 근처 값 */
function numQ(q,ans,cands,unit,type,extra){
 const f=v=>`${v}${unit||''}`;const set=new Set([f(ans)]);const wr=[];
 for(const c of shuf(cands)){const t=f(c);if(!set.has(t)&&c!==undefined&&c!==null&&!Number.isNaN(c)){set.add(t);wr.push(t)}if(wr.length>=4)break}
 let k=1;while(wr.length<4){for(const d of [k,-k]){const v=typeof ans==='number'?ans+d*(Math.abs(ans)>=20?Math.round(Math.abs(ans)/10)||1:1):null;if(v===null)break;const t=f(v);if(!set.has(t)&&wr.length<4){set.add(t);wr.push(t)}}k++;if(k>50)break}
 return single(q,R(f(ans),extra&&extra.why||''),wr.map(t=>W(t,'')),type,extra);
}
function numIn(q,ans,cands,unit,type,extra){ /* 절반은 직접 입력 */
 if(Math.random()<0.5){const u=(unit||'').trim();const sh=`${ans}${unit||''}`;return Object.assign({q,input:true,a:String(ans),unit:u,accept:[String(ans),...((extra&&extra.alt)||[])],ashow:sh,ex:[],type,ph:u?`답을 단위까지 입력 (예: 12π ${u})`:'답 입력',unitHint:u?`단위(${u})까지 써야 정답이에요. π·²·³·° 는 아래 버튼으로 넣어요.`:'π는 아래 버튼으로 넣어요.'},extra||{})}
 return numQ(q,ans,cands,unit,type,extra)}
const LET='ⓐⓑⓒⓓⓔⓕ'.split('');
const TIPS={test:t=>`<div class="tip"><b>Test Point</b> ${t}</div>`,plus:t=>`<div class="tip" style="background:var(--priS);color:var(--priT)"><b>Plus Point</b> ${t}</div>`,top:t=>`<div class="tip" style="background:var(--okS);color:var(--ink)"><b>꼭 기억</b> ${t}</div>`};

/*ENGINE*/
if(!SUBJ.tabs.some(t=>t[0]==='types'))SUBJ.tabs.push(['types','유형 목록']);
const st={tab:SUBJ.tabs[0][0],open:0,topic:SUBJ.topics[0][0],
 bank:{mock:false,mk:SUBJ.mock?Object.assign({},SUBJ.mock.def):{1:0,2:0,3:0},view:'setup',topics:new Set(SUBJ.topics.map(t=>t[0])),types:new Set(SUBJ.TYPES.map(t=>t[0])),lv:new Set(['1','2','3','4','5']),n:20,list:[],i:0,score:0,done:0,wrong:[],ans:null,sel:new Set(),inp:'',fromNote:false},
 game:{mode:SUBJ.GAMES.length?SUBJ.GAMES[0].id:'',queue:[],cur:null,ans:null,ok:0,bad:0,total:0,run:false,intro:false,inf:true},x:{}};
let wrongNote=store.get(SUBJ.key+'_wrong',[]);let solved=store.get(SUBJ.key+'_solved',0);

function renderTabs(){$('#tabs').innerHTML=SUBJ.tabs.map(([id,l])=>`<button class="tab${st.tab===id?' on':''}" data-tab="${id}">${l}</button>`).join('')}
function go(t){st.tab=t;try{history.replaceState(null,'','#'+t)}catch(e){}renderTabs();render();window.scrollTo(0,0)}
function render(){const f={note:rNote,game:rGame,bank:rBank,types:rTypes,...(SUBJ.extraTabs||{})}[st.tab];$('#main').innerHTML=f();if(SUBJ.after)SUBJ.after();
 const inp=$('#binp');if(inp)try{inp.focus({preventScroll:true})}catch(_){}}

/* 개념 정리 */
function rNote(){
 const list=SUBJ.NOTE.map((n,i)=>[n,i]).filter(([n])=>n.l===st.topic);
 return `<div class="card"><h2>개념 정리</h2><div class="mut">${SUBJ.noteSub||'핵심 3줄을 먼저 보고, 자세히를 눌러 펼쳐 보세요.'}</div>
 <div class="chips" style="margin-top:10px">${SUBJ.topics.map(([id,l])=>`<button class="chip${st.topic===id?' on':''}" data-nt="${id}">${l}</button>`).join('')}</div>
 <div class="row" style="margin-top:12px"><button class="btn" data-tab="bank">바로 문제 풀기</button>${SUBJ.GAMES.length?'<button class="btn ghost" data-tab="game">빠른 게임</button>':''}</div></div>
 ${list.map(([n,i])=>`<section class="sum"><h3>${n.t} 핵심 3줄</h3><ol>${n.sum.map(x=>`<li>${x}</li>`).join('')}</ol></section>
 <button class="acc${st.open===i?' on':''}" data-acc="${i}"><span>${n.t} 자세히</span><span class="cnt">${st.open===i?'▲':'▼'}</span></button>${st.open===i?`<div class="accb pop"><section class="card concept">${n.body}</section></div>`:''}`).join('')}`;
}

/* 빠른 게임 */
function gameDef(){return SUBJ.GAMES.find(g=>g.id===st.game.mode)}
function gStart(){const G=st.game;G.queue=shuf(gameDef().pool());G.total=G.queue.length;G.ok=0;G.bad=0;G.run=true;G.intro=false;G.cur=G.queue.shift();G.ans=null}
function gNext(){const G=st.game;if(!G.queue.length&&G.inf){let q=shuf(gameDef().pool());if(G.cur&&q.length>1&&q[0].p===G.cur.p)q.push(q.shift());G.queue=q}G.cur=G.queue.shift()||null;G.ans=null}
function rGame(){
 const G=st.game,gd=gameDef();
 const head=`<div class="card"><h2>빠른 게임</h2><div class="mut">눈에 익을 때까지 빠르게 반복해요. 틀린 건 조금 뒤에 다시 나와요.</div>
  <div class="chips" style="margin-top:10px">${SUBJ.GAMES.map(g=>`<button class="chip${G.mode===g.id?' on':''}" data-gm="${g.id}">${g.label}</button>`).join('')}</div>
  <div class="chips" style="margin-top:8px"><button class="chip${!G.inf?' on':''}" data-ginf="0">한 바퀴</button><button class="chip${G.inf?' on':''}" data-ginf="1">무한 (그만할 때까지)</button></div></div>`;
 if(!G.run&&G.intro)return head+`<div class="card pop"><h3>이렇게 풀어요</h3>${gd.intro}<button class="btn" data-gstart="1" style="width:100%;margin-top:14px">알겠어요, 시작</button></div>`;
 if(!G.run)return head+`<div class="card" style="text-align:center"><div class="mut" style="margin-bottom:12px">${gd.desc}</div><button class="btn" data-gintro="1" style="width:100%">시작</button></div>`;
 if(!G.cur)return head+`<div class="card pop" style="text-align:center"><div class="big">${G.ok+G.bad}개 완료!</div><div style="font-weight:700;margin:6px 0 14px">맞힘 ${G.ok}번 · 틀림 ${G.bad}번</div><button class="btn" data-gstart="1" style="width:100%">다시 하기</button></div>`;
 const c=G.cur,done=G.ans!==null,left=G.queue.length+(done?0:1);
 return head+`<div class="card pop"><div class="stat">${G.inf?`<span>푼 문제 <b>${G.ok+G.bad}</b></span>`:`<span>남은 <b>${left}</b></span>`}<span>맞힘 <b>${G.ok}</b></span><span>틀림 <b>${G.bad}</b></span><button class="chip" style="margin-left:auto" data-gquit="1">그만하기</button></div>
  ${G.inf?'<div style="height:12px"></div>':`<div class="bar"><i style="width:${((G.total-left)/G.total*100).toFixed(1)}%"></i></div>`}
  ${c.fig?`<div class="fig">${c.fig}</div>`:''}
  <div style="text-align:center;font-size:${c.big?'clamp(34px,9vw,52px)':'20px'};font-weight:900;margin:14px 0;line-height:1.4;white-space:pre-line">${fmt(c.p)}</div>
  <div class="opts">${gd.opts.map(([v,l],i)=>{let cl='';if(done){if(v===c.a)cl=' ok';else if(v===G.ans)cl=' bad'}return `<button class="opt${cl}" data-go="${v}"${done?' disabled':''}><span class="n">${i+1}</span><span>${l}</span></button>`}).join('')}</div>
  ${done?`<div class="exp ${G.ans===c.a?'ok':'bad'}"><b>${G.ans===c.a?'정답!':'아쉬워요 · 정답: '+esc((gd.opts.find(o=>o[0]===c.a)||['',''])[1])}</b><div>${esc(c.why||'')}</div></div><button class="btn" data-gnext="1" style="width:100%;margin-top:12px">다음</button>`:''}</div>`;
}


/* 유형 목록 */
function typeNo(id){const t=SUBJ.TYPES.find(x=>x[0]===id);if(!t)return '';const ti=SUBJ.topics.findIndex(x=>x[0]===t[2]);const k=SUBJ.TYPES.filter(x=>x[2]===t[2]).indexOf(t);return `${ti+1}-${String(k+1).padStart(2,'0')}`}
const TX={open:new Set(),ex:{}};
function exHTML(q){const isA=o=>q.multi?q.a.includes(o):o===q.a;return `<div style="margin-top:10px;padding:12px;border-radius:12px;background:var(--bg)"><div style="font-weight:700">${fmt(q.q)}</div>${q.fig?`<div class="fig">${q.fig}</div>`:''}${q.ctx?`<div style="white-space:pre-line;margin-top:8px">${fmt(q.ctx)}</div>`:''}
 ${q.o&&!q.input?`<ol style="margin:8px 0 0 18px;padding:0">${q.o.map((o,i)=>`<li${isA(o)?' style="color:var(--ok);font-weight:700"':''}>${q.oh?q.oh[i]:fmt(o)}</li>`).join('')}</ol>`:''}
 <div style="margin-top:8px;font-weight:700;color:var(--ok)">정답: ${q.multi?q.a.map(fmt).join(', '):fmt(q.input?q.ashow||q.a:q.a)}</div></div>`}
function rTypes(){
 return `<div class="card"><h2>유형 목록</h2><div class="mut">시험에 나오는 유형을 단원별로 모았어요. 예시를 보고 ‘이 유형만 풀기’로 그 유형만 계속 풀 수 있어요.</div>
 <div class="stat" style="margin-top:8px"><span>전체 <b>${SUBJ.TYPES.length}</b>개 유형</span></div></div>
 ${SUBJ.topics.map(([tid,tl],ti)=>{const ts=SUBJ.TYPES.filter(t=>t[2]===tid);if(!ts.length)return '';return `<section class="card"><h3>${ti+1}. ${esc(tl)} <span class="mut" style="font-weight:500">(${ts.length}종)</span></h3>
  ${ts.map(t=>{const no=typeNo(t[0]);const op=TX.open.has(t[0]);return `<div style="padding:10px 0;border-top:1px solid var(--line)"><div style="display:flex;gap:10px;align-items:flex-start"><b style="color:var(--priT);min-width:44px">${no}</b><div style="flex:1"><div style="font-weight:700">${esc(t[1])}${t[3]?` <span class="tag">${LVN[t[3]]}</span>`:''}</div>${t[4]?`<div class="mut" style="font-size:14px;margin-top:2px">${esc(t[4])}</div>`:''}
   <div class="chips" style="margin-top:8px"><button class="chip${op?' on':''}" data-tex="${t[0]}">${op?'예시 닫기':'예시 보기'}</button><button class="chip" data-tnew="${t[0]}"${op?'':' style="display:none"'}>다른 예시</button><button class="chip" data-tonly="${t[0]}" style="background:var(--pri);color:#fff;border-color:var(--pri)">이 유형만 풀기</button></div>
   ${op?exHTML(TX.ex[t[0]]):''}</div></div></div>`}).join('')}</section>`}).join('')}`}

/* 문제은행 */
const LVN=Object.assign({'1':'기본','2':'중','3':'상 (고난도)','4':'최상 (초고난도)'},SUBJ.lvNames||{});
const visTypes=()=>SUBJ.TYPES.filter(t=>st.bank.topics.has(t[2]));
const actTypes=()=>visTypes().filter(t=>st.bank.types.has(t[0])&&(!t[3]||st.bank.lv.has(String(t[3])))).map(t=>t[0]);
function genQ(types){const t=pick(types);const q=SUBJ.GEN[t]();q.type=q.type||t;const td=SUBJ.TYPES.find(x=>x[0]===t);if(SUBJ.mock&&q.pt){const m=SUBJ.mock.pts;q.lv=+Object.keys(m).find(k=>m[k]===q.pt)||q.lv}if(td&&td[3])q.lv=q.lv||td[3];return q}
const MLV=()=>SUBJ.mock?Object.keys(SUBJ.mock.pts).map(Number):[];
function mockBuild(){const B=st.bank,M=SUBJ.mock;const list=[];const seen=new Set();const ts=SUBJ.TYPES.filter(t=>B.topics.has(t[2]));
 for(const L of MLV()){const need=B.mk[L];const pref=ts.filter(t=>t[3]===L).map(t=>t[0]);const any=ts.map(t=>t[0]);let got=0,g=0;if(!any.length)continue;
  while(got<need&&g++<need*60){const q=genQ(pref.length&&g<need*40?pref:any);if(q.lv!==L)continue;const k=q.q+'|'+(q.ctx||'')+'|'+q.a;if(seen.has(k))continue;seen.add(k);q.pt=M.pts[L];list.push(q);got++}}
 return shuf(list)}
function bankStart(list){const B=st.bank;B.list=list;B.i=0;B.score=0;B.done=0;B.earned=0;B.wrong=[];B.ans=null;B.sel=new Set();B.inp='';B.view='play';render();window.scrollTo(0,0)}
function curQ(){const B=st.bank;if(B.n===0&&!B.fromNote&&B.i>=B.list.length)B.list.push(genQ(actTypes()));return B.list[B.i]}
function expHTML(q){
 if(!q.ex)return `<div style="white-space:pre-line;margin-top:4px">${esc(q.e||'')}</div>`;
 const tagOf=x=>x.tag||(x.ok?'⭕':'❌');const AA=(Array.isArray(q.a)?q.a:String(q.a).split(', '));const isA=x=>AA.includes(x.s)||(x.lab&&AA.includes(x.lab));
 const showEx=q.ex.filter(x=>x.why||x.fix);
 return `${q.head?`<div style="margin-top:6px;font-weight:700">${fmt(q.head)}</div>`:''}
 ${q.exfig?`<div class="fig">${q.exfig}</div>`:''}
 ${q.steps?`<ol class="steps" style="margin-top:8px">${q.steps.map(s=>`<li>${fmt(s)}</li>`).join('')}</ol>`:''}
 ${showEx.length?`<div class="exl">${showEx.map(x=>`<div class="exi ${x.ok?'g':'r'}"><div>${isA(x)?'<span class="tag" style="background:var(--pri);color:#fff">정답</span> ':''}<span class="tag">${esc(tagOf(x))}</span>${x.lab?esc(x.lab)+' ':''}<b>${fmt(x.s)}</b></div>${x.why?`<div>→ ${fmt(x.why)}</div>`:''}${x.fix?`<div class="fix">✏️ ${fmt(x.fix)}</div>`:''}</div>`).join('')}</div>`:''}
 ${q.rules&&q.rules.length?`<div class="rule"><b>핵심</b>${q.rules.map(r=>`<div>• ${r}</div>`).join('')}</div>`:''}`;
}
const normU=s=>String(s).toLowerCase().replace(/\s/g,'').replace(/파이|pi/g,'π').replace(/㎠|cm\^2|cm2/g,'cm²').replace(/㎤|cm\^3|cm3/g,'cm³').replace(/도$/,'°').replace(/^\+/,'');
const normNum=s=>String(s).toLowerCase().replace(/\s/g,'').replace(/파이|pi/g,'π').replace(/cm²|cm³|cm|㎠|㎤|°|도|개|번|명|시간|분|ml|기압|n\/m²/g,'').replace(/^\+/,'');
function rBank(){
 const B=st.bank;
 if(B.view==='setup'){
  const hasLv=SUBJ.TYPES.some(t=>t[3]);
  const M=SUBJ.mock;const mkT=M?MLV().reduce((s,L)=>s+B.mk[L],0):0;
  const mockCard=M?`<div class="card"><h2>모의고사</h2><div class="mut">아래 ‘범위’에서 고른 단원으로 문제가 랜덤으로 나와요. 난이도별 문항 수를 직접 정할 수 있고, 배점은 모의고사에서만 붙어요.</div>
   <div class="chips" style="margin-top:10px">${M.presets.map(p=>`<button class="chip" data-mpre="${p[1].join(',')}">${p[0]}</button>`).join('')}</div>
   ${MLV().map(L=>`<div style="display:flex;align-items:center;margin-top:10px;gap:8px;flex-wrap:nowrap"><b style="width:64px">${LVN[L]}</b><span class="mut" style="width:44px">${M.pts[L].toFixed(1)}점</span><button class="chip" style="width:44px;flex:none;font-size:20px" data-mk="${L}:-1">−</button><b style="width:32px;text-align:center;font-size:18px">${B.mk[L]}</b><button class="chip" style="width:44px;flex:none;font-size:20px" data-mk="${L}:1">+</button><span class="mut">${mkT?Math.round(B.mk[L]/mkT*100):0}%</span></div>`).join('')}
   <div class="mut" style="margin-top:10px">총 <b>${mkT}</b>문항 · 만점 ${MLV().reduce((s,L)=>s+B.mk[L]*M.pts[L],0).toFixed(1)}점 (결과는 100점 만점으로도 보여 줘요)</div>
   <button class="btn" style="width:100%;margin-top:12px" data-mstart="1"${mkT&&B.topics.size?'':' disabled'}>모의고사 시작</button></div>`:'';
  return mockCard+`<div class="card"><h2>문제은행</h2><div class="mut">${SUBJ.bankSub||'문제가 계속 새로 만들어져요. 많이 풀수록 늘어요.'}</div>
  <div class="stat" style="margin-top:8px"><span>지금까지 푼 문제 <b>${solved}</b></span><span>오답 노트 <b>${wrongNote.length}</b></span></div></div>
  <div class="card"><h3>범위</h3><div class="chips">${SUBJ.topics.map(([id,l])=>`<button class="chip${B.topics.has(id)?' on':''}" data-bto="${id}">${l}</button>`).join('')}</div>
  ${hasLv?`<h3 style="margin-top:16px">난이도</h3><div class="chips">${['1','2','3','4','5'].filter(l=>SUBJ.TYPES.some(t=>String(t[3])===l)).map(l=>`<button class="chip${B.lv.has(l)?' on':''}" data-blv="${l}">${LVN[l]}</button>`).join('')}</div>`:''}
  <h3 style="margin-top:16px">유형</h3><div class="chips"><button class="chip" data-ball="1">전체 켜기 / 끄기</button></div>
  ${SUBJ.topics.filter(([id])=>B.topics.has(id)).map(([id,l])=>`<div class="mut" style="margin:10px 0 6px">${l}</div><div class="chips">${SUBJ.TYPES.filter(t=>t[2]===id&&(!t[3]||B.lv.has(String(t[3])))).map(t=>`<button class="chip${B.types.has(t[0])?' on':''}" data-bt="${t[0]}">${t[1]}${t[3]?` <span class="mut">${LVN[t[3]].replace(/ \(.*\)/,'').replace('난도','')}</span>`:''}</button>`).join('')}</div>`).join('')}
  <h3 style="margin-top:16px">문제 수</h3><div class="chips">${[[10,'10문제'],[20,'20문제'],[50,'50문제'],[0,'무한 (그만할 때까지)']].map(([n,l])=>`<button class="chip${B.n===n?' on':''}" data-bn="${n}">${l}</button>`).join('')}</div><div><input id="ncnt" type="number" inputmode="numeric" min="1" max="999" placeholder="직접 입력 (예: 35)" value="${[10,20,50,0].includes(B.n)?'':B.n}" style="margin-top:8px;width:200px;padding:9px 14px;border:1.5px solid var(--line);border-radius:999px;font-size:15px;background:var(--card,#fff);color:inherit"> <span class="mut">문제</span></div>
  <div class="row" style="margin-top:18px"><button class="btn" data-bstart="1"${actTypes().length?'':' disabled'}>시작하기 (${actTypes().length}개 유형)</button><button class="btn ghost" data-bwrong="1"${wrongNote.length?'':' disabled'}>오답 노트 풀기 (${wrongNote.length})</button></div>
  ${wrongNote.length?'<button class="chip" style="margin-top:10px" data-bclear="1">오답 노트 비우기</button>':''}</div>`;
 }
 if(B.view==='play'){
  const q=curQ();const done=B.ans!==null;const tot=B.n===0&&!B.fromNote?'∞':B.list.length;
  const isA=o=>q.multi?q.a.includes(o):o===q.a;
  let body;
  if(q.input){body=done?`<div class="opt ${B.right?'ok':'bad'}" style="margin-top:14px;cursor:default">내 답: ${esc(B.ans)}</div>`:`<form id="bform" class="row" style="margin-top:14px"><input class="inp" id="binp" autocomplete="off" inputmode="text" placeholder="${esc(q.ph||'답 입력')}" style="flex:2 1 160px"><button class="btn" type="submit" style="flex:1 1 90px">확인</button><div class="chips" style="flex-basis:100%">${['π','²','³','°'].map(s=>`<button type="button" class="chip" data-ins="${s}" style="min-width:52px;font-size:18px;font-weight:700">${s}</button>`).join('')}</div></form>${q.unitHint?`<div class="mut" style="margin-top:6px">${esc(q.unitHint)}</div>`:''}<button class="chip" data-bskip="1" style="margin-top:8px">모르겠어요</button>`}
  else body=`<div class="opts">${q.o.map((o,i)=>{let cl='';if(done){if(isA(o))cl=' ok';else if(q.multi?B.ans.includes(o):o===B.ans)cl=' bad'}else if(q.multi&&B.sel.has(i))cl=' sel';
    return `<button class="opt${cl}" data-bo="${i}"${done?' disabled':''}><span class="n">${q.multi&&!done&&B.sel.has(i)?'✓':i+1}</span>${q.oh?`<span>${q.oh[i]}</span>`:`<span>${fmt(o)}</span>`}</button>`}).join('')}</div>
   ${q.multi&&!done?`<button class="btn" data-bsub="1" style="width:100%;margin-top:12px"${B.sel.size?'':' disabled'}>제출 (${B.sel.size}개 고름)</button>`:''}`;
  return `<div class="card pop"><div class="stat"><span>${B.i+1} / ${tot}</span><span>맞힘 <b>${B.score}</b></span><span>${typeNo(q.type)} ${esc((SUBJ.TYPES.find(t=>t[0]===q.type)||['',''])[1])}${q.lv?` · ${LVN[q.lv]}`:''}</span><button class="chip" style="margin-left:auto" data-bquit="1">그만하기</button></div>
   ${tot!=='∞'?`<div class="bar"><i style="width:${(B.i/B.list.length*100).toFixed(1)}%"></i></div>`:'<div style="height:12px"></div>'}
   <div class="q">${B.mock&&q.pt?`<span class="tag" style="${q.pt>=4.4?'background:var(--bad);color:#fff':q.pt>=4?'background:var(--pri);color:#fff':''}">${Number(q.pt).toFixed(1)}점</span>`:''}${fmt(q.q)}${q.multi?' <span class="tag">모두 고르기</span>':''}</div>
   ${q.fig?`<div class="fig">${q.fig}</div>`:''}
   ${q.ctx?`<div class="card" style="margin:12px 0 0;border:1px solid var(--line);white-space:pre-line;font-size:${q.ctx.length>400?15:17}px;line-height:1.7">${fmt(q.ctx)}</div>`:''}
   ${body}
   ${done?`<div class="exp ${B.right?'ok':'bad'}"><b>${B.right?'정답이에요!':'아쉬워요'}</b>${!B.right?`${B.unitMiss?'<div><b>숫자는 맞았는데 단위가 빠졌거나 틀렸어요!</b></div>':''}<div>정답: ${q.multi?q.a.map(fmt).join(' / '):fmt(q.input?q.ashow||q.a:q.a)}</div>`:''}${expHTML(q)}</div>
   <button class="btn" style="width:100%;margin-top:12px" data-bnext="1">${B.n===0&&!B.fromNote||B.i+1<B.list.length?'다음 문제':'결과 보기'}</button>`:''}</div>`;
 }
 const tot=B.done,p=tot?Math.round(B.score/tot*100):0;
 if(B.mock){const full=B.list.reduce((s,q)=>s+(q.pt||0),0);const h=full?Math.round(B.earned/full*1000)/10:0;const by=MLV().map(L=>{const qs=B.list.filter(q=>q.lv===L);const ok=qs.filter(q=>q._ok).length;return qs.length?`<span>${LVN[L]} <b>${ok}/${qs.length}</b></span>`:''}).join('');
  return `<div class="card pop" style="text-align:center"><div class="mut">모의고사 결과</div><div class="big">${h}점</div><div style="margin-top:6px">${B.earned.toFixed(1)} / ${full.toFixed(1)}점 · ${B.score}/${B.list.length}문항 정답</div><div class="stat" style="justify-content:center;margin-top:10px">${by}</div>${B.done<B.list.length?`<div class="mut" style="margin-top:6px">안 푼 ${B.list.length-B.done}문항은 틀린 것으로 계산했어요.</div>`:''}</div>
 <div class="row">${B.wrong.length?'<button class="btn" data-bretry="1">틀린 문제만 다시 풀기</button>':''}<button class="btn ghost" data-bnew="1">새로 풀기</button></div>`}
 return `<div class="card pop" style="text-align:center"><div class="mut">결과</div><div class="big">${B.score} / ${tot}</div><div style="font-size:18px;font-weight:700;margin-top:6px">${p>=90?'완벽해요!':p>=70?'좋아요! 틀린 것만 다시 보면 끝.':'괜찮아요. 많이 풀수록 늘어요.'}</div></div>
 <div class="row">${B.wrong.length?'<button class="btn" data-bretry="1">틀린 문제만 다시 풀기</button>':''}<button class="btn ghost" data-bnew="1">새로 풀기</button></div>`;
}
function bankAnswer(v){
 const B=st.bank;const q=curQ();if(B.ans!==null)return;let ok;
 if(q.input){B.ans=v;const acc=(q.accept||[q.a]).map(normU);let x=normU(v),uok=true;const un=q.unit?normU(q.unit):'';if(un){if(x.endsWith(un))x=x.slice(0,-un.length);else uok=false}const nok=acc.includes(x)||acc.includes(normNum(x));ok=nok&&uok;B.unitMiss=nok&&!uok}
 else if(q.multi){B.ans=[...B.sel].map(i=>q.o[i]);ok=B.ans.length===q.a.length&&B.ans.every(x=>q.a.includes(x))}
 else{B.ans=v;ok=v===q.a}
 B.right=ok;B.done++;solved++;store.set(SUBJ.key+'_solved',solved);
 const key=JSON.stringify([q.q,q.ctx||'',q.a,q.fig?q.fig.length:0]);
 const kOf=w=>JSON.stringify([w.q,w.ctx||'',w.a,w.fig?w.fig.length:0]);
 if(ok){B.score++;if(B.mock){B.earned+=q.pt||0;q._ok=true}if(B.fromNote){wrongNote=wrongNote.filter(w=>kOf(w)!==key);store.set(SUBJ.key+'_wrong',wrongNote)}}
 else{B.wrong.push(q);if(!wrongNote.some(w=>kOf(w)===key)){wrongNote.push(q);if(wrongNote.length>150)wrongNote.shift();store.set(SUBJ.key+'_wrong',wrongNote)}}
 render();
}
const reshuf=q=>(q.fixed||q.keep||q.input||q.oh)?q:{...q,o:shuf(q.o)};

document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tab){go(d.tab);return}
 if(d.nt){st.topic=d.nt;st.open=-1;render();return}
 if(d.acc!==undefined){st.open=st.open===+d.acc?-1:+d.acc;render();return}
 if(d.ins){const i=$('#binp');if(!i)return;const s=i.selectionStart??i.value.length,en=i.selectionEnd??s;i.value=i.value.slice(0,s)+d.ins+i.value.slice(en);i.focus();try{i.setSelectionRange(s+d.ins.length,s+d.ins.length)}catch(_){}return}
 if(SUBJ.onClick&&SUBJ.onClick(d,b))return;
 if(d.tex){if(TX.open.has(d.tex))TX.open.delete(d.tex);else{TX.open.add(d.tex);if(!TX.ex[d.tex])TX.ex[d.tex]=genQ([d.tex])}render();return}
 if(d.tnew){TX.ex[d.tnew]=genQ([d.tnew]);render();return}
 if(d.tonly){st.bank.mock=false;const t=SUBJ.TYPES.find(x=>x[0]===d.tonly);const B=st.bank;B.topics.add(t[2]);B.types=new Set([t[0]]);if(t[3])B.lv.add(String(t[3]));B.n=0;B.fromNote=false;st.tab='bank';try{history.replaceState(null,'','#bank')}catch(e){}renderTabs();bankStart([genQ([t[0]])]);window.scrollTo(0,0);return}
 const G=st.game;
 if(d.gm){G.mode=d.gm;G.run=false;G.intro=false;render();return}
 if(d.ginf!==undefined){G.inf=d.ginf==='1';render();return}
 if(d.gintro){G.intro=true;render();return}
 if(d.gstart){gStart();render();return}
 if(d.go!==undefined){if(G.ans!==null)return;G.ans=d.go;if(G.ans===G.cur.a)G.ok++;else{G.bad++;G.queue.splice(Math.min(3,G.queue.length),0,G.cur)}render();return}
 if(d.gnext){gNext();render();return}
 if(d.gquit){if(G.ok+G.bad>0){G.cur=null;G.queue=[]}else G.run=false;render();return}
 const B=st.bank;
 if(d.bto){if(B.topics.has(d.bto)){if(B.topics.size>1)B.topics.delete(d.bto)}else B.topics.add(d.bto);render();return}
 if(d.blv){if(B.lv.has(d.blv)){if(B.lv.size>1)B.lv.delete(d.blv)}else B.lv.add(d.blv);render();return}
 if(d.ball){const v=visTypes().map(t=>t[0]);if(v.every(id=>B.types.has(id)))v.forEach(id=>B.types.delete(id));else v.forEach(id=>B.types.add(id));render();return}
 if(d.bt){B.types.has(d.bt)?B.types.delete(d.bt):B.types.add(d.bt);render();return}
 if(d.bn!==undefined){B.n=+d.bn;render();return}
 if(d.mstart){B.mock=true;B.fromNote=false;const L=mockBuild();if(!L.length)return;B.n=L.length;bankStart(L);return}
 if(d.mk){const [L,dv]=d.mk.split(':').map(Number);B.mk[L]=Math.max(0,Math.min(40,(B.mk[L]||0)+dv));render();return}
 if(d.mpre){const v=d.mpre.split(',').map(Number);B.mk={};MLV().forEach((L,i)=>B.mk[L]=v[i]||0);render();return}
 if(d.bstart){B.mock=false;B.fromNote=false;const ts=actTypes();if(!ts.length)return;bankStart(B.n===0?[genQ(ts)]:Array.from({length:B.n},()=>genQ(ts)));return}
 if(d.bwrong){B.mock=false;B.fromNote=true;bankStart(shuf(wrongNote).map(reshuf));return}
 if(d.bclear){wrongNote=[];store.set(SUBJ.key+'_wrong',[]);render();return}
 if(d.bo!==undefined){const q=curQ();if(B.ans!==null)return;const i=+d.bo;if(q.multi){B.sel.has(i)?B.sel.delete(i):B.sel.add(i);render()}else bankAnswer(q.o[i]);return}
 if(d.bsub){bankAnswer();return}
 if(d.bskip){bankAnswer('');return}
 if(d.bnext){B.ans=null;B.unitMiss=false;B.sel=new Set();B.i++;if(!(B.n===0&&!B.fromNote)&&B.i>=B.list.length)B.view='end';render();window.scrollTo(0,0);return}
 if(d.bquit){if(B.ans===null&&B.done===0)B.view='setup';else B.view='end';render();return}
 if(d.bretry){B.mock=false;B.fromNote=false;if(B.n===0)B.n=20;bankStart(shuf(B.wrong.map(reshuf)));return}
 if(d.bnew){B.view='setup';render();return}
});
document.addEventListener('submit',e=>{if(e.target.id==='bform'){e.preventDefault();const v=($('#binp')?.value||'').trim();if(v)bankAnswer(v)}});
document.addEventListener('input',e=>{if(e.target.id==='ncnt'){const v=parseInt(e.target.value,10);if(v>=1){st.bank.n=Math.min(v,999);document.querySelectorAll('[data-bn]').forEach(b=>b.classList.remove('on'))}}});
document.addEventListener('keydown',e=>{
 if(e.target.matches('input'))return;
 if(st.tab==='bank'&&st.bank.view==='play'){const B=st.bank;const q=curQ();
  if(B.ans===null&&!q.input&&/^[1-5]$/.test(e.key))$(`[data-bo="${+e.key-1}"]`)?.click();
  else if(e.key==='Enter')($('[data-bnext]')||$('[data-bsub]:not([disabled])'))?.click();}
 if(st.tab==='game'&&st.game.run&&st.game.cur){if(st.game.ans===null&&/^[1-6]$/.test(e.key)){const o=gameDef().opts[+e.key-1];if(o)$(`[data-go="${o[0]}"]`)?.click()}else if(e.key==='Enter')$('[data-gnext]')?.click()}
 if(SUBJ.onKey)SUBJ.onKey(e);
});
const h0=location.hash.slice(1);if(SUBJ.tabs.some(t=>t[0]===h0))st.tab=h0;
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(SUBJ.tabs.some(t=>t[0]===h)&&h!==st.tab){st.tab=h;renderTabs();render()}});
renderTabs();render();
window.__S={SUBJ,genQ,st};
/* ===== 보기 표시(X ? O) — 폰에서 노트 대신 지우면서 풀기 ===== */
(function(){
 if(window.__MARKS)return;window.__MARKS=1;
 const css=document.createElement('style');
 css.textContent=`.opt{position:relative}.opt .mkb{margin-left:auto;flex:none;min-width:40px;height:34px;padding:0 8px;border-radius:9px;border:1.5px dashed var(--line,#ccd);display:grid;place-items:center;font-size:15px;font-weight:800;color:var(--mut,#99a);background:transparent;user-select:none;-webkit-user-select:none;touch-action:manipulation}
.opt .mkb[data-s="x"]{border:1.5px solid #e5484d;color:#fff;background:#e5484d}.opt .mkb[data-s="q"]{border:1.5px solid #f5a524;color:#fff;background:#f5a524}.opt .mkb[data-s="o"]{border:1.5px solid #30a46c;color:#fff;background:#30a46c}
.opt.mk-x>span:not(.n):not(.mkb){text-decoration:line-through;opacity:.45}.opt.mk-x{background:var(--line,#eee)}.opt.mk-o{border-color:#30a46c}.opt.mk-q{border-color:#f5a524}
.mkhint{font-size:12.5px;color:var(--mut,#889);margin-top:6px}`;
 document.head.appendChild(css);
 const ST={'':['x','X'],x:['q','?'],q:['o','O'],o:['','표시']};const LAB={'':'표시',x:'X',q:'?',o:'O'};
 let store=new Map(),lastQ=null;
 const qText=box=>{let el=box;for(let i=0;i<6&&el;i++){el=el.parentElement;const q=el&&el.querySelector('.q');if(q)return q.textContent.trim()}return ''};
 function decorate(){
  document.querySelectorAll('.opts').forEach(box=>{
   const qt=qText(box);if(qt!==lastQ){store=new Map();lastQ=qt}
   const btns=[...box.querySelectorAll(':scope > .opt')];if(btns.length<3)return;
   if(!box.dataset.mkh&&!btns[0].disabled){box.dataset.mkh=1;const h=document.createElement('div');h.className='mkhint';h.textContent='오른쪽 칸을 누르면 X → ? → O 표시 (고르기 전 지우면서 풀기)';box.after(h)}
   btns.forEach(b=>{let m=b.querySelector(':scope > .mkb');const key=(b.textContent||'').replace(/(표시|X|\?|O)$/,'').trim();
    if(!m){m=document.createElement('span');m.className='mkb';b.appendChild(m)}
    m.dataset.key=key;const s=store.get(key)||'';m.dataset.s=s;m.textContent=LAB[s];
    b.classList.remove('mk-x','mk-q','mk-o');if(s)b.classList.add('mk-'+s)});
  });
 }
 const swallow=e=>{const m=e.target.closest&&e.target.closest('.mkb');if(!m)return null;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();return m};
 window.addEventListener('click',e=>{const m=swallow(e);if(!m)return;const b=m.closest('.opt');if(b&&b.disabled)return;
  const s=store.get(m.dataset.key)||'';store.set(m.dataset.key,ST[s][0]);decorate()},true);
 ['pointerdown','mousedown','touchstart','pointerup','mouseup','touchend'].forEach(t=>window.addEventListener(t,e=>{if(e.target.closest&&e.target.closest('.mkb'))e.stopPropagation()},true));
 let pend=false;
 const obs=new MutationObserver(()=>{if(pend)return;pend=true;(window.requestAnimationFrame||setTimeout)(()=>{pend=false;obs.disconnect();decorate();obs.observe(document.body,{childList:true,subtree:true})})});
 const start=()=>{decorate();obs.observe(document.body,{childList:true,subtree:true})};
 if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
