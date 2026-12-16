{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=s=>esc(s).replace(/__(.+?)__/g,'<u>$1</u>');
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const LET='ⓐⓑⓒⓓⓔⓕ'.split('');

/* ===== 데이터 ===== */
/* [주어, 동사(과거), 간접목적어, 직접목적어, 전치사, 해석, 동사원형] */
const DAT=[
['He','gave','me','some flowers','to','그는 나에게 꽃을 주었다.','give'],
['Julie','sent','me','a letter','to','Julie는 나에게 편지를 보냈다.','send'],
['My dad','told','me','a fun story','to','아빠는 나에게 재미있는 이야기를 해 주셨다.','tell'],
['Mr. Lee','taught','us','history','to','이 선생님은 우리에게 역사를 가르치셨다.','teach'],
['She','showed','him','her pictures','to','그녀는 그에게 자기 사진들을 보여 주었다.','show'],
['My mom','read','me','a story','to','엄마는 나에게 이야기를 읽어 주셨다.','read'],
['Tom','lent','his friend','his bike','to','Tom은 친구에게 자전거를 빌려주었다.','lend'],
['She','handed','the teacher','her homework','to','그녀는 선생님께 숙제를 건넸다.','hand'],
['He','passed','me','the salt','to','그는 나에게 소금을 건네주었다.','pass'],
['He','sold','his cousin','his video game','to','그는 사촌에게 비디오 게임을 팔았다.','sell'],
['I','wrote','my grandma','a Christmas card','to','나는 할머니께 크리스마스 카드를 썼다.','write'],
['My aunt','sent','me','a sweater','to','이모는 나에게 스웨터를 보내 주셨다.','send'],
['Susan','gave','him','a nice birthday present','to','Susan은 그에게 멋진 생일 선물을 주었다.','give'],
['Ms. Smith','taught','us','science','to','Smith 선생님은 우리에게 과학을 가르치셨다.','teach'],
['He','showed','us','the way','to','그는 우리에게 길을 알려 주었다.','show'],
['She','made','me','hot chocolate','for','그녀는 나에게 핫초코를 만들어 주었다.','make'],
['He','bought','his son','a guitar','for','그는 아들에게 기타를 사 주었다.','buy'],
['My mom','made','us','a chocolate cake','for','엄마는 우리에게 초콜릿 케이크를 만들어 주셨다.','make'],
['Dad','cooked','us','Korean food','for','아빠는 우리에게 한국 음식을 요리해 주셨다.','cook'],
['She','found','me','a good seat','for','그녀는 나에게 좋은 자리를 찾아 주었다.','find'],
['He','got','his sister','a new bag','for','그는 여동생에게 새 가방을 구해 주었다.','get'],
['Paul','bought','Jane','some flowers','for','Paul은 Jane에게 꽃을 사 주었다.','buy'],
['The school','got','the soccer team','new balls','for','학교는 축구팀에게 새 공을 구해 주었다.','get'],
['I','made','my doll','some clothes','for','나는 인형에게 옷을 만들어 주었다.','make'],
['Dad','made','my dog','a house','for','아빠는 개에게 집을 만들어 주었다.','make'],
['I','cooked','my family','dinner','for','나는 가족에게 저녁을 요리해 주었다.','cook'],
['She','asked','me','a favor','of','그녀는 나에게 부탁을 했다.','ask'],
['He','asked','me','a small favor','of','그는 나에게 작은 부탁을 했다.','ask'],
['I','asked','the doctor','some questions','of','나는 의사에게 몇 가지 질문을 했다.','ask']
];
const PREPN={to:'전달하는 행동',for:'위하는 행동',of:'요구나 부탁'};
const POSS={me:'my',him:'his',us:'our'};
/* 4형식이 안 되는 동사: [주어, 동사, 목적어, 대상, 해석, 원형] */
const NV=[
['She','introduced','her friend','us','그녀는 우리에게 친구를 소개해 주었다.','introduce'],
['He','introduced','a new student','the class','그는 반 친구들에게 새 학생을 소개했다.','introduce'],
['He','explained','the rule','us','그는 우리에게 규칙을 설명해 주었다.','explain'],
['The teacher','explained','the problem','me','선생님은 나에게 그 문제를 설명해 주셨다.','explain'],
['She','said','hello','me','그녀는 나에게 인사했다.','say'],
['He','suggested','a new plan','us','그는 우리에게 새 계획을 제안했다.','suggest']
];
/* that 문장: t = obj(목적어절) subj(주어절) comp(보어절) it(가주어 진주어) pron(지시대명사) adj(지시형용사) */
const TH=[
['I think that this book is interesting.','obj','나는 이 책이 흥미롭다고 생각한다.'],
['I think that it is a great idea.','obj','나는 그것이 훌륭한 생각이라고 생각한다.'],
['We know that the news is true.','obj','우리는 그 소식이 사실이라는 것을 안다.'],
['The boy believes that Santa is real.','obj','그 소년은 산타가 진짜라고 믿는다.'],
['I know that she is honest.','obj','나는 그녀가 정직하다는 것을 안다.'],
['I guess that he likes this song.','obj','나는 그가 이 노래를 좋아한다고 추측한다.'],
['Everyone agreed that we did a good job.','obj','모두가 우리가 잘했다는 데 동의했다.'],
['I hope that you get well soon.','obj','나는 네가 곧 낫기를 바란다.'],
['I heard that she moved to Busan.','obj','나는 그녀가 부산으로 이사했다는 말을 들었다.'],
['He said that the weather was nice.','obj','그는 날씨가 좋다고 말했다.'],
['We knew that the answer was wrong.','obj','우리는 그 답이 틀렸다는 것을 알았다.'],
['I think that table tennis is fun.','obj','나는 탁구가 재미있다고 생각한다.'],
['I think that cooking is hard.','obj','나는 요리가 어렵다고 생각한다.'],
['She felt that it was a wonderful day.','obj','그녀는 멋진 날이라고 느꼈다.'],
['I realized that I was wrong.','obj','나는 내가 틀렸다는 것을 깨달았다.'],
['I believe that you can do it.','obj','나는 네가 할 수 있다고 믿는다.'],
['I know that he is rich.','obj','나는 그가 부자라는 것을 알고 있다.'],
['That she is kind is true.','subj','그녀가 친절하다는 것은 사실이다.'],
['That the Internet is useful is true.','subj','인터넷이 유용하다는 것은 사실이다.'],
['That she likes cats is true.','subj','그녀가 고양이를 좋아한다는 것은 사실이다.'],
['That he is honest is clear.','subj','그가 정직하다는 것은 분명하다.'],
['The problem is that we don\'t have enough time.','comp','문제는 우리가 충분한 시간이 없다는 것이다.'],
['The idea is that we should start early.','comp','그 생각은 우리가 일찍 시작해야 한다는 것이다.'],
['The truth is that I lost my key.','comp','사실은 내가 열쇠를 잃어버렸다는 것이다.'],
['It is true that she likes cats.','it','그녀가 고양이를 좋아한다는 것은 사실이다.'],
['It is important that you do your best.','it','네가 최선을 다하는 것은 중요하다.'],
['It is strange that he is late.','it','그가 늦는 것은 이상하다.'],
['That is my book.','pron','저것은 내 책이다.'],
['She says that is not safe for kids.','pron','그녀는 그것이 아이들에게 안전하지 않다고 말한다.'],
['That is a good idea.','pron','그것은 좋은 생각이다.'],
['I don\'t like that.','pron','나는 그것을 좋아하지 않는다.'],
['Is that your bag?','pron','저것이 네 가방이니?'],
['That book is mine.','adj','저 책은 내 것이다.'],
['I like that song.','adj','나는 그 노래를 좋아한다.'],
['That boy is my brother.','adj','저 소년은 내 남동생이다.'],
['Look at that bird.','adj','저 새를 봐.']
];
const TK={obj:'접속사 – 목적어절',subj:'접속사 – 주어절',comp:'접속사 – 보어절',it:'접속사 – 주어절',pron:'지시대명사',adj:'지시형용사'};
const TWHY={obj:'동사의 목적어 자리에 온 접속사 that → 생략할 수 있어요',subj:'문장 맨 앞 주어 자리의 접속사 that → 생략할 수 없어요',comp:'be동사 뒤 보어 자리의 접속사 that',it:'가주어 It, 진주어 that절 → that을 생략할 수 없어요',pron:'“저것, 그것”이라는 뜻의 지시대명사 → 생략할 수 없어요',adj:'뒤의 명사를 꾸미는 “저 ~, 그 ~” 지시형용사 → 생략할 수 없어요'};
const mark=s=>s.replace(/\b(that|That)\b/,'__$1__');
/* 시제 일치: [앞, 맞는 동사, 틀린 동사, 뒤, 진리 여부] */
const TEN=[
['He said that he','was','is','tired.',0],['I heard that he','was','is','late.',0],['She told me that she','was','is','busy.',0],['Yesterday he said that he','was','is','sick.',0],
['He said that the Earth','is','was','round.',1],['We learned that water','boils','boiled','at 100 degrees.',1],['The teacher said that the sun','rises','rose','in the east.',1]];
const tenS=(t,ok)=>`${t[0]} ${ok?t[1]:t[2]} ${t[3]}`;
const tenWhy=t=>t[4]?`변하지 않는 사실·과학적 진리는 주절이 과거여도 현재시제 → ${t[1]}`:`주절이 과거면 that절도 과거로 시제 일치 → ${t[1]}`;
/* 주어 that절 단수: [that절, 보어] */
const SUBJ=[['That she is kind','true'],['That Janet loves her dogs','true'],['That he is honest','clear'],['That the Internet is useful','true'],['That we won the game','amazing']];
/* 고정 오류 문장: [문장, 이유, 고친 문장, 규칙] */
const FIXW=[
['I worried that her angry with me.','that절에 「주어 + 동사」가 있어야 하는데 동사가 없고, 주어도 목적격(her)이에요','I worried that she was angry with me.','that'],
['That Janet loves her dogs are true.','that절이 주어 자리에 오면 단수 취급이라 are가 아니라 is','That Janet loves her dogs is true.','subj'],
['That he is honest are clear.','that절이 주어 자리에 오면 단수 취급이라 are가 아니라 is','That he is honest is clear.','subj'],
['I heard her moved to Busan.','that절의 주어는 주격이어야 해요 (her ✗ → she)','I heard (that) she moved to Busan.','that'],
['I heard of she moved to Busan.','전치사 of 뒤에는 「주어 + 동사」 절이 올 수 없어요','I heard (that) she moved to Busan.','that'],
['You must tell the truth your parents.','직접목적어(the truth)가 먼저 나온 3형식은 전치사가 꼭 필요해요 (tell → to)','You must tell the truth to your parents.','prep'],
['He introduced the class a new student.','introduce는 4형식으로 쓸 수 없는 동사예요','He introduced a new student to the class.','nv'],
['She explained us the rule.','explain은 4형식으로 쓸 수 없는 동사예요','She explained the rule to us.','nv'],
['He asked to me a small favor.','4형식(간접목적어 + 직접목적어)에는 전치사를 쓰지 않아요','He asked me a small favor.','form']
];
const RULE={
 prep:'to = 전달(give, send, tell, teach, show, read, lend, hand, pass, sell, write) / for = 위함(buy, make, cook, find, get) / of = 부탁(ask, require)',
 form:'4형식 = 주어 + 동사 + 간접목적어(~에게) + 직접목적어(…을), 전치사 ✗ / 3형식 = 주어 + 동사 + 직접목적어 + to·for·of + 간접목적어',
 nv:'say, explain, introduce, suggest는 4형식 불가 → 「목적어 + to + 대상」 3형식으로만',
 that:'that 뒤에 「주어 + 동사」 → 접속사 / that + 명사 → 지시형용사 / that 혼자 “그것, 저것” → 지시대명사',
 omit:'동사 뒤 목적어 자리의 접속사 that만 생략 가능. 주어 자리·가주어 It의 진주어·지시대명사·지시형용사 that은 생략 ✗',
 tense:'주절이 과거면 that절도 과거로 시제 일치. 단, 과학적 진리·변하지 않는 사실은 항상 현재',
 subj:'that절이 주어 자리에 오면 단수 취급 → is'
};

/* ===== 문장 생성 (모든 문장에 판정 이유 포함) ===== */
const s4=d=>`${d[0]} ${d[1]} ${d[2]} ${d[3]}.`;
const s3=d=>`${d[0]} ${d[1]} ${d[3]} ${d[4]} ${d[2]}.`;
const wp=d=>pick(['to','for','of'].filter(x=>x!==d[4]));
const nv3=n=>`${n[0]} ${n[1]} ${n[2]} to ${n[3]}.`;
const nv4=n=>`${n[0]} ${n[1]} ${n[3]} ${n[2]}.`;
const split4=d=>`주어 ${d[0]} / 동사 ${d[1]} / 간접목적어(~에게) ${d[2]} / 직접목적어(…을) ${d[3]}`;
const why4=d=>`4형식: 동사(${d[1]}) 뒤에 간접목적어(${d[2]}) + 직접목적어(${d[3]}) 순서, 전치사 없음`;
const why3=d=>`3형식: 직접목적어(${d[3]}) + ${d[4]} + 간접목적어(${d[2]}). ${d[6]}는 ${PREPN[d[4]]}이라 ${d[4]}`;
const whyTh=t=>`that = ${TK[t[1]]}. ${TWHY[t[1]]}`;
const W=(s,why,fix,r)=>({s,ok:false,why,fix,r});
const R=(s,why,r)=>({s,ok:true,why,r});
function wrongOne8(){
 const x=Math.random();
 if(x<.3){const d=pick(DAT),w=wp(d);return W(`${d[0]} ${d[1]} ${d[3]} ${w} ${d[2]}.`,`${d[6]}는 ${PREPN[d[4]]}이라 3형식에서 ${w}가 아니라 ${d[4]}를 써요`,s3(d),'prep')}
 if(x<.42){const d=pick(DAT);return W(`${d[0]} ${d[1]} ${d[4]} ${d[2]} ${d[3]}.`,`간접목적어 + 직접목적어 순서(4형식)에는 전치사 ${d[4]}를 쓰지 않아요`,`${s4(d)} 또는 ${s3(d)}`,'form')}
 if(x<.6){const n=pick(NV);return W(nv4(n),`${n[5]}는 4형식(대상 + 목적어)으로 쓸 수 없는 동사예요`,nv3(n),'nv')}
 if(x<.75){const t=pick(TEN);return W(tenS(t,0),t[4]?`과학적 진리·변하지 않는 사실은 주절이 과거여도 현재시제 (${t[2]} ✗)`:`주절이 과거라서 that절도 과거로 맞춰야 해요 (${t[2]} ✗)`,tenS(t,1),'tense')}
 const f=pick(FIXW);return W(f[0],f[1],f[2],f[3]);
}
function rightOne8(){
 const x=Math.random();
 if(x<.35){const d=pick(DAT);return Math.random()<.5?R(s4(d),why4(d),'form'):R(s3(d),why3(d),'prep')}
 if(x<.7){const t=pick(TH);return R(t[0],whyTh(t),'that')}
 if(x<.82){const n=pick(NV);return R(nv3(n),`${n[5]}는 4형식 불가 동사라서 「목적어(${n[2]}) + to + 대상(${n[3]})」 3형식으로 쓴 맞는 문장`,'nv')}
 if(x<.9){const s=pick(SUBJ);return R(`${s[0]} is ${s[1]}.`,'that절이 주어 자리 → 단수 취급이라 is','subj')}
 const t=pick(TEN);return R(tenS(t,1),t[4]?`과학적 진리라서 주절이 과거여도 현재(${t[1]})`:`주절이 과거라서 that절도 과거(${t[1]})로 시제 일치`,'tense');
}
function uniq(gen,n,avoid){const out=[],seen=new Set(avoid||[]);let g=0;while(out.length<n&&g++<300){const x=gen();if(!seen.has(x.s)){seen.add(x.s);out.push(x)}}return out}
const rulesOf=items=>[...new Set(items.map(x=>x.r).filter(Boolean))].map(k=>RULE[k]);
/* 보기 객체 배열 → 문제 */
function fromItems(q,items,ansFn,type,extra){const its=shuf(items);return Object.assign({q,o:its.map(x=>x.s),ex:its,type},ansFn(its),extra||{})}
function single(q,correct,wrongs,type,extra){return fromItems(q,[correct,...wrongs],()=>({a:correct.s}),type,extra)}

/* ===== 문제 유형 ===== */
const TYPES=[
['omit','that 생략 (모두 고르기)'],['trans','우리말 영작 (모두 고르기)'],['count','올바른 문장 개수'],['wset','틀린 문장 모두 고른 것'],['box','네모 어법 (A)(B)(C)'],
['prep','to / for / of 빈칸'],['conv','3형식 ↔ 4형식 바꾸기'],['role','that의 쓰임'],['kind','that 다른 것 고르기'],['tense','시제 일치'],['err','어법상 틀린 것'],['ok','어법상 올바른 것'],['order','단어 배열']];
const thItem=t=>({s:mark(t[0]),ok:t[1]==='obj',tag:t[1]==='obj'?'생략 ⭕':'생략 ❌',why:`${TK[t[1]]}. ${TWHY[t[1]]}${t[1]==='obj'?` → ${t[0].replace(' that ',' ')}`:''}`});
const GEN={
 omit(){
  const k=rint(1,3);const yes=shuf(TH.filter(t=>t[1]==='obj')).slice(0,k);const no=shuf(TH.filter(t=>['subj','it','pron','adj'].includes(t[1]))).slice(0,5-k);
  const its=shuf([...yes,...no]).map(thItem);
  return{q:'다음 중 밑줄 친 부분을 생략할 수 있는 것을 모두 고르면?',o:its.map(x=>x.s),ex:its,a:its.filter(x=>x.ok).map(x=>x.s),multi:true,keep:true,type:'omit',rules:[RULE.omit,RULE.that]};
 },
 trans(){
  const x=Math.random();
  if(x<.45){const d=pick(DAT);const ws=['to','for','of'].filter(p=>p!==d[4]);
   const its=[R(s4(d),why4(d)),R(s3(d),why3(d)),
    W(`${d[0]} ${d[1]} ${d[4]} ${d[2]} ${d[3]}.`,`간접목적어 + 직접목적어 순서(4형식)에는 전치사를 쓰지 않아요`,s4(d)),
    W(`${d[0]} ${d[1]} ${d[3]} ${ws[0]} ${d[2]}.`,`${d[6]}는 ${PREPN[d[4]]}이라 ${ws[0]}가 아니라 ${d[4]}`,s3(d)),
    W(`${d[0]} ${d[1]} ${ws[1]} ${d[2]} ${d[3]}.`,`4형식 자리에 전치사 ${ws[1]}를 넣으면 틀려요`,s4(d))];
   return fromItems('다음 우리말을 바르게 영작한 것을 모두 고르시오.',its,i=>({a:i.filter(y=>y.ok).map(y=>y.s)}),'trans',{multi:true,ctx:d[5],split:split4(d),rules:[RULE.form,RULE.prep]})}
  if(x<.6){const n=pick(NV);
   const its=[R(nv3(n),`${n[5]}는 3형식 「목적어 + to + 대상」으로만 써요`),W(nv4(n),`${n[5]}는 4형식(대상 + 목적어) 불가`,nv3(n)),W(`${n[0]} ${n[1]} to ${n[3]} ${n[2]}.`,'to + 대상이 목적어보다 앞에 올 수 없어요',nv3(n)),
    W(`${n[0]} ${n[1]} ${n[2]} for ${n[3]}.`,`${n[5]}는 for가 아니라 to`,nv3(n)),W(`${n[0]} ${n[1]} ${n[2]} of ${n[3]}.`,`${n[5]}는 of가 아니라 to`,nv3(n))];
   return fromItems('다음 우리말을 바르게 영작한 것을 모두 고르시오.',its,i=>({a:i.filter(y=>y.ok).map(y=>y.s)}),'trans',{multi:true,ctx:n[4],rules:[RULE.nv]})}
  const t=pick(TH.filter(y=>y[1]==='obj'));const [main,cl]=t[0].split(' that ');const sw={she:'her',he:'him',we:'us',they:'them',I:'me'};const fw=cl.split(' ')[0];
  const wr=[W(`${main} of ${cl}`,'전치사 of 뒤에는 「주어 + 동사」 절이 올 수 없어요',t[0]),W(`${main} what ${cl}`,'what은 뒤에 문장 성분이 하나 빠져 있어야 해요. 완전한 문장 앞에는 that',t[0]),W(`${main} when ${cl}`,'when을 쓰면 “~할 때”라는 뜻이 되어 우리말과 달라요',t[0])];
  if(sw[fw])wr.push(W(`${main} ${sw[fw]} ${cl.slice(fw.length+1)}`,`that절의 주어는 주격이어야 해요 (${sw[fw]} ✗ → ${fw})`,t[0]));
  const its=[R(t[0],'목적어 자리의 접속사 that'),R(`${main} ${cl}`,'목적어 자리 접속사 that은 생략할 수 있어요'),...shuf(wr).slice(0,3)];
  return fromItems('다음 우리말을 바르게 영작한 것을 모두 고르시오.',its,i=>({a:i.filter(y=>y.ok).map(y=>y.s)}),'trans',{multi:true,ctx:t[2],rules:[RULE.omit]});
 },
 count(){
  const c=rint(1,4);const ok=uniq(rightOne,c);const ng=uniq(wrongOne,5-c,ok.map(x=>x.s));const its=shuf([...ok,...ng]);
  return{q:'다음 중 어법상 올바른 문장의 개수는?',ctx:its.map(x=>'• '+x.s).join('\n'),o:['1개','2개','3개','4개','5개'],a:c+'개',type:'count',fixed:true,ex:its,head:`올바른 문장 ${c}개, 틀린 문장 ${5-c}개`,rules:rulesOf(its)};
 },
 wset(){
  const nw=Math.random()<.7?2:3;const ng=uniq(wrongOne,nw);const ok=uniq(rightOne,6-nw,ng.map(x=>x.s));const its=shuf([...ok,...ng]);
  its.forEach((x,i)=>x.lab=LET[i]);const ans=its.filter(x=>!x.ok).map(x=>x.lab).join(', ');
  const combos=new Set([ans]);let g=0;while(combos.size<5&&g++<200){const k=rint(2,3);combos.add(shuf([0,1,2,3,4,5]).slice(0,k).sort().map(i=>LET[i]).join(', '))}
  return{q:'다음 중 어법상 틀린 문장을 모두 고른 것은?',ctx:its.map(x=>`${x.lab} ${x.s}`).join('\n'),o:shuf([...combos]),a:ans,type:'wset',ex:its,head:`틀린 문장은 ${ans}`,rules:rulesOf(its)};
 },
 box(){
  const mk=[()=>{const d=pick(DAT.filter(x=>POSS[x[2]]));return{t:`${d[0]} ${d[1]} [A] ${d[3]}.`,a:d[2],b:POSS[d[2]],full:s4(d),why:`간접목적어 자리에는 목적격 ${d[2]} (소유격 ${POSS[d[2]]} ✗)`,r:'form'}},
   ()=>{const d=pick(DAT.filter(x=>x[4]!=='of'));const w=d[4]==='to'?'for':'to';return{t:`${d[0]} ${d[1]} ${d[3]} [A] ${d[2]}.`,a:d[4],b:w,full:s3(d),why:`${d[6]}는 ${PREPN[d[4]]} → ${d[4]}`,r:'prep'}},
   ()=>{const s=pick(SUBJ);return{t:`${s[0]} [A] ${s[1]}.`,a:'is',b:'are',full:`${s[0]} is ${s[1]}.`,why:'that절 주어는 단수 취급 → is',r:'subj'}},
   ()=>{const t=pick(TEN);return{t:`${t[0]} [A] ${t[3]}`,a:t[1],b:t[2],full:tenS(t,1),why:tenWhy(t),r:'tense'}},
   ()=>{const n=pick(NV);return{t:`${n[0]} ${n[1]} [A].`,a:`${n[2]} to ${n[3]}`,b:`${n[3]} ${n[2]}`,full:nv3(n),why:`${n[5]}는 4형식 불가 → 3형식`,r:'nv'}}];
  const pool=[...(LES.has('08')?mk:[]),...(LES.has('07')?BOX7:[])];const its=shuf(pool).slice(0,3).map(f=>f());const L=['A','B','C'];
  its.forEach((x,i)=>{const pr=Math.random()<.5?[x.a,x.b]:[x.b,x.a];x.t=x.t.replace('[A]',`(${L[i]}) [ ${pr[0]} / ${pr[1]} ]`)});
  const corr=its.map(x=>x.a).join('  —  ');const combos=new Set([corr]);let g=0;while(combos.size<5&&g++<100)combos.add(its.map(x=>Math.random()<.5?x.a:x.b).join('  —  '));
  return{q:'다음 (A)~(C)의 각 네모 안에서 어법에 맞는 것을 골라 바르게 짝지은 것은?',ctx:its.map(x=>'• '+x.t).join('\n'),o:shuf([...combos]),a:corr,type:'box',
   ex:its.map((x,i)=>({s:x.full,ok:true,tag:`(${L[i]}) ${x.a}`,why:`${x.why} (${x.b} ✗)`})),rules:rulesOf(its)};
 },
 prep(){
  const d=pick(DAT);const ws=['to','for','of','at','with'].filter(x=>x!==d[4]);
  const q={q:'빈칸에 알맞은 말은?',ctx:`${d[0]} ${d[1]} ${d[3]} (　　　　) ${d[2]}.`,o:shuf([d[4],...ws]),a:d[4],type:'prep',
   ex:[R(s3(d),why3(d))],extra:`4형식으로 쓰면: ${s4(d)}`,rules:[RULE.prep]};return q;
 },
 conv(){
  const d=pick(DAT),w=wp(d);
  if(Math.random()<.6)return single('다음 문장을 3형식으로 바르게 바꾼 것은?',R(s3(d),why3(d)),[W(`${d[0]} ${d[1]} ${d[3]} ${w} ${d[2]}.`,`${d[6]}는 ${w}가 아니라 ${d[4]}`,s3(d)),W(`${d[0]} ${d[1]} ${d[4]} ${d[2]} ${d[3]}.`,'전치사 + 간접목적어가 직접목적어보다 앞에 올 수 없어요',s3(d)),W(`${d[0]} ${d[1]} ${d[2]} ${d[4]} ${d[3]}.`,'전치사는 간접목적어(받는 사람) 앞에 붙어요',s3(d)),W(`${d[0]} ${d[1]} ${d[3]} ${d[2]}.`,'직접목적어가 먼저 오면 전치사가 꼭 필요해요',s3(d))],'conv',{ctx:s4(d),split:split4(d),rules:[RULE.form,RULE.prep]});
  return single('다음 문장을 4형식으로 바르게 바꾼 것은?',R(s4(d),why4(d)),[W(`${d[0]} ${d[1]} ${d[3]} ${d[2]}.`,'4형식은 간접목적어(~에게)가 먼저, 직접목적어(…을)가 나중',s4(d)),W(`${d[0]} ${d[1]} ${d[4]} ${d[2]} ${d[3]}.`,'4형식에는 전치사를 쓰지 않아요',s4(d)),W(`${d[0]} ${d[1]} ${d[2]} ${d[4]} ${d[3]}.`,'4형식에는 전치사를 쓰지 않아요',s4(d)),W(`${d[0]} ${d[1]} ${w} ${d[2]} ${d[3]}.`,'4형식에는 전치사를 쓰지 않아요',s4(d))],'conv',{ctx:s3(d),split:split4(d),rules:[RULE.form]});
 },
 role(){
  const t=pick(TH);const labs=['접속사 – 주어절','접속사 – 목적어절','접속사 – 보어절','지시대명사','지시형용사'];
  const hint={obj:'동사 뒤에서 “~라는 것을”',subj:'문장 맨 앞에서 “~라는 것은”',comp:'be동사 뒤에서 “~라는 것이다”',it:'가주어 It 대신 진짜 주어 역할',pron:'뒤에 주어+동사가 아니라 혼자서 “그것/저것”',adj:'바로 뒤 명사를 꾸밈'}[t[1]];
  return{q:'밑줄 친 that의 쓰임으로 알맞은 것은?',ctx:mark(t[0]),o:labs,a:TK[t[1]],type:'role',fixed:true,ex:[{s:mark(t[0]),ok:true,tag:TK[t[1]],why:`${t[2]} — ${hint}. ${TWHY[t[1]]}`}],rules:[RULE.that]};
 },
 kind(){
  if(Math.random()<.5){const conj=shuf(TH.filter(t=>['obj','subj','comp','it'].includes(t[1]))).slice(0,4);const d=pick(TH.filter(t=>['pron','adj'].includes(t[1])));
   const its=[{s:mark(d[0]),ok:true,tag:TK[d[1]],why:`${d[2]} — 정답. 혼자 쓰이거나 명사를 꾸미는 that`},...conj.map(t=>({s:mark(t[0]),ok:false,tag:TK[t[1]],why:`${t[2]} — 뒤에 주어 + 동사가 오는 접속사`}))];
   return fromItems('밑줄 친 that의 쓰임이 나머지 넷과 다른 것은?',its,i=>({a:mark(d[0])}),'kind',{rules:[RULE.that]})}
  const obj=shuf(TH.filter(t=>t[1]==='obj')).slice(0,4);const d=pick(TH.filter(t=>['subj','it','pron','adj'].includes(t[1])));
  const its=[{s:mark(d[0]),ok:true,tag:'생략 ❌',why:`${TK[d[1]]} — ${TWHY[d[1]]}`},...obj.map(t=>({s:mark(t[0]),ok:false,tag:'생략 ⭕',why:`목적어 자리 접속사 → ${t[0].replace(' that ',' ')}`}))];
  return fromItems('밑줄 친 that을 생략할 수 없는 것은?',its,()=>({a:mark(d[0])}),'kind',{rules:[RULE.omit]});
 },
 tense(){
  const ts=shuf(TEN);const ok=ts[0];
  const okIt=t=>R(tenS(t,1),t[4]?`과학적 진리 → 현재(${t[1]})`:`주절 과거 → that절도 과거(${t[1]})`);
  const ngIt=t=>W(tenS(t,0),t[4]?`과학적 진리는 현재로 써야 해요 (${t[2]} ✗)`:`주절이 과거라서 that절도 과거로 맞춰야 해요 (${t[2]} ✗)`,tenS(t,1));
  if(Math.random()<.5)return single('다음 중 어법상 올바른 것은?',okIt(ok),ts.slice(1,5).map(ngIt),'tense',{rules:[RULE.tense]});
  const q=single('다음 중 어법상 틀린 것은?',ngIt(ok),ts.slice(1,5).map(okIt),'tense',{rules:[RULE.tense]});return q;
 },
 err(){const w=wrongOne();const r=uniq(rightOne,4,[w.s]);return single('다음 중 어법상 틀린 것은?',w,r,'err',{rules:rulesOf([w,...r])})},
 ok(){const r=rightOne();const w=uniq(wrongOne,4,[r.s]);return single('다음 중 어법상 올바른 것은?',r,w,'ok',{rules:rulesOf([r,...w])})},
 order(){
  let x=Math.random();let s,ko,hint,why,split,rules;
  if(LES.has('07')&&(!LES.has('08')||Math.random()<.4)){
   if(Math.random()<.5){const c=pick(CS);s=csS(c,CM[c[2]][1]);ko=c[4];hint='비교급으로';why=`비교급 + than + 비교 대상. ${cmpWhy(c[2])}`;rules=[RULE.cmp]}
   else{const t=pick(WC);s=t[0];ko=t[1];hint='when을 넣어서';why='when + 주어 + 동사 = “~할 때”. 앞에 오면 콤마(,)';rules=[RULE.when,RULE.comma]}
   x=9}
  if(x===9){}
  else if(x<.6){const d=pick(DAT);const f4=Math.random()<.5;s=f4?s4(d):s3(d);ko=d[5];hint=f4?'4형식으로':'3형식으로';why=f4?why4(d):why3(d);split=split4(d);rules=[RULE.form,RULE.prep]}
  else if(x<.75){const n=pick(NV);s=nv3(n);ko=n[4];hint='3형식으로';why=`${n[5]}는 4형식 불가 → 「목적어 + to + 대상」`;rules=[RULE.nv]}
  else{const t=pick(TH.filter(y=>y[1]==='obj'));s=t[0];ko=t[2];hint='that을 넣어서';why='주어 + 동사 + that + 주어 + 동사 (that절이 목적어)';rules=[RULE.omit]}
  const words=s.replace(/[.?]$/,'').split(' ');
  return{q:`우리말과 같도록 단어를 바르게 배열하시오. (${hint})`,ctx:ko,order:true,words:shuf(words),a:words.join(' '),type:'order',ex:[R(s,why)],split,rules};
 }
};

/* ===================== Lesson 07 ===================== */
let LES=new Set(['07','08']);
const RK={er:'대부분 → 원급 + er',r:'-e로 끝남 → 원급 + r',y:'「자음 + y」로 끝남 → y를 i로 바꾸고 + er',dbl:'「단모음 + 단자음」으로 끝남 → 끝 자음 한 번 더 + er',more:'-ful, -ous, -ive, -less, -ing / 3음절 이상 / -ly 부사 → more + 원급',irr:'불규칙 변화'};
/* [원급, 비교급, 규칙] */
const CMP=[
['tall','taller','er'],['long','longer','er'],['fast','faster','er'],['short','shorter','er'],['high','higher','er'],['cold','colder','er'],['bright','brighter','er'],['small','smaller','er'],['old','older','er'],['strong','stronger','er'],
['wide','wider','r'],['large','larger','r'],['nice','nicer','r'],['cute','cuter','r'],
['busy','busier','y'],['easy','easier','y'],['happy','happier','y'],['heavy','heavier','y'],['pretty','prettier','y'],['early','earlier','y'],['funny','funnier','y'],
['big','bigger','dbl'],['hot','hotter','dbl'],['thin','thinner','dbl'],['fat','fatter','dbl'],['sad','sadder','dbl'],
['famous','more famous','more'],['difficult','more difficult','more'],['quickly','more quickly','more'],['beautiful','more beautiful','more'],['expensive','more expensive','more'],['interesting','more interesting','more'],['diligent','more diligent','more'],['useful','more useful','more'],['careful','more careful','more'],['exciting','more exciting','more'],['popular','more popular','more'],['slowly','more slowly','more'],['important','more important','more'],
['good','better','irr'],['well','better','irr'],['bad','worse','irr'],['many','more','irr'],['much','more','irr'],['little','less','irr']];
const CM=Object.fromEntries(CMP.map(x=>[x[0],x]));
const IRRW={good:['gooder','more good','more better'],well:['weller','more well','more better'],bad:['badder','more bad','worser'],many:['manier','more many','mores'],much:['mucher','more much','more more'],little:['littler','more little','littlier']};
function badForms(b){const x=CM[b],c=x[1];let w;
 if(x[2]==='irr')w=IRRW[b];
 else if(x[2]==='er')w=[`more ${b}`,`${b}${b.slice(-1)}er`,`more ${c}`];
 else if(x[2]==='more')w=[`${b}er`,`more ${b}er`,`${b}r`];
 else w=[`${b}er`,`more ${b}`,`more ${c}`];
 return [...new Set(w.filter(v=>v!==c))];}
const cmpWhy=b=>{const x=CM[b];return `${b} → ${x[1]} (${RK[x[2]]})`};
/* 비교 문장: [A, 동사, 원급, B, 해석] */
const CS=[
['An airplane','is','fast','a car','비행기는 자동차보다 더 빠르다.'],['Nancy','is','busy','Tom','Nancy는 Tom보다 더 바쁘다.'],['Busan','is','hot','Sokcho','부산은 속초보다 더 덥다.'],
['The movie','is','famous','the book','그 영화는 그 책보다 더 유명하다.'],['She','is','tall','her brother','그녀는 오빠보다 키가 더 크다.'],['She','is','diligent','other artists','그녀는 다른 예술가들보다 더 성실하다.'],
["Anna's hair",'is','long',"Sue's hair",'Anna의 머리는 Sue의 머리보다 더 길다.'],['A lion','is','big','a mouse','사자는 쥐보다 더 크다.'],['The black jacket','is','expensive','the blue jacket','검은 재킷은 파란 재킷보다 더 비싸다.'],
['One','is','bright','the other','하나는 다른 하나보다 더 밝다.'],['This mountain','is','high','that one','이 산은 저 산보다 더 높다.'],['This camera','is','expensive','mine','이 카메라는 내 것보다 더 비싸다.'],
['Math','is','difficult','English','수학은 영어보다 더 어렵다.'],['This bag','is','heavy','that bag','이 가방은 저 가방보다 더 무겁다.'],['My room','is','large','your room','내 방은 네 방보다 더 크다.'],
['This book','is','interesting','that book','이 책은 저 책보다 더 흥미롭다.'],['Today','is','cold','yesterday','오늘은 어제보다 더 춥다.'],['He','runs','fast','me','그는 나보다 더 빨리 달린다.'],
['She','sings','well','her sister','그녀는 언니보다 노래를 더 잘한다.'],['This pizza','is','good','that pizza','이 피자는 저 피자보다 더 맛있다.'],['My cat','is','cute','your cat','내 고양이는 네 고양이보다 더 귀엽다.'],
['This road','is','wide','that road','이 길은 저 길보다 더 넓다.'],['Tom','is','happy','Jerry','Tom은 Jerry보다 더 행복하다.'],['This room','is','hot','that room','이 방은 저 방보다 더 덥다.'],['He','drives','slowly','his dad','그는 아빠보다 더 천천히 운전한다.']];
const csS=(x,form,adv)=>`${x[0]} ${x[1]} ${adv?adv+' ':''}${form} than ${x[3]}.`;
const EMPH=['much','far','even','a lot','still'];
const THAN=[['Reading books is better than playing games.','Reading books is better than play games.','비교하는 두 대상의 형태를 맞춰요 (Reading ↔ playing)'],
 ['The weather in Seoul is colder than that in Busan.','The weather in Seoul is colder than Busan.','날씨와 날씨를 비교 → 부산의 날씨 = that in Busan'],
 ['Her brother is shorter than her.','Her brother is shorter then her.','“~보다”는 than (then ✗)'],
 ['Swimming is more fun than running.','Swimming is more fun than run.','비교하는 두 대상의 형태를 맞춰요 (Swimming ↔ running)']];
/* when */
const WC=[['When he was 33, he moved to Paris.','그가 33살이었을 때, 그는 파리로 이사했다.'],['When she was six years old, she was sick.','그녀가 6살이었을 때, 그녀는 아팠다.'],['When David met his friend, he smiled.','David가 친구를 만났을 때, 그는 미소 지었다.'],
 ['I saw the sun when I woke up.','내가 일어났을 때, 나는 해를 봤다.'],['When she was 20, a book changed her life.','그녀가 스무 살이었을 때, 책 한 권이 그녀의 인생을 바꾸었다.'],['She was sleeping when I called her.','내가 전화했을 때, 그녀는 자고 있었다.'],
 ['When Greena was 7, she watched a movie about the Earth.','Greena가 7살이었을 때, 그녀는 지구에 관한 영화를 봤다.'],['She felt sad when she saw the polar bear.','그녀는 북극곰을 봤을 때 슬펐다.'],['When she brushes her teeth, she uses a cup.','그녀는 이를 닦을 때 컵을 사용한다.']];
const WQ=[['When is your birthday?','네 생일은 언제니?'],['When is his birthday?','그의 생일은 언제니?'],['When did you meet him?','너는 그를 언제 만났니?'],['When does the class start?','수업은 언제 시작하니?'],['When will you come back?','너는 언제 돌아올 거니?'],['When do you go to bed?','너는 언제 자러 가니?']];
/* 시간 부사절 시제: [앞, 현재, 틀린 미래, 뒤, 해석] */
const WT=[['When I','get','will get','home, I will call you.','내가 집에 도착하면, 너에게 전화할게.'],['When Semi','comes','will come','back home, I will tell her the truth.','세미가 집에 오면, 나는 그녀에게 진실을 말할 것이다.'],
 ['When it','stops','will stop','raining, we will go out.','비가 그치면, 우리는 밖에 나갈 것이다.'],['When you','finish','will finish','your homework, you can watch TV.','숙제를 끝내면, 너는 TV를 봐도 된다.'],['When he','arrives','will arrive','at the station, I will meet him.','그가 역에 도착하면, 나는 그를 만날 것이다.']];
const wtS=(t,ok)=>`${t[0]} ${ok?t[1]:t[2]} ${t[3]}`;
const CONJ=[['(　　　　) you ride a bike, you should wear a helmet.','before','너는 자전거를 타기 전에 헬멧을 써야 해.'],['Please wait here (　　　　) I come back.','until','내가 돌아올 때까지 여기서 기다려 줘.'],
 ['(　　　　) he was 33, he moved to Paris.','when','그가 33살이었을 때, 그는 파리로 이사했다.'],['I brush my teeth (　　　　) I eat breakfast.','after','나는 아침을 먹은 후에 이를 닦는다.'],
 ['She listened to music (　　　　) she was studying.','while','그녀는 공부하는 동안 음악을 들었다.'],['I saw the sun (　　　　) I woke up.','when','내가 일어났을 때, 나는 해를 봤다.'],['Wash your hands (　　　　) you eat.','before','먹기 전에 손을 씻어라.'],['Let\'s play outside (　　　　) it gets dark.','until','어두워질 때까지 밖에서 놀자.']];
const CONJM={when:'~할 때, ~하면',before:'~하기 전에',after:'~한 후에',until:'~할 때까지',while:'~하는 동안',as:'~하면서, ~할 때'};
const markW=s=>s.replace(/\b(when|When)\b/,'__$1__');
/* 대화 표현 */
const ASK=["What do you think about ~?","What do you think of ~?","How do you feel about ~?","How do you like ~?","What's your opinion on ~?"];
const SAY=["I think (that) ~.","In my opinion, ~.","In my view, ~.","I'm not sure.","I have no idea."];
const AGR=["I feel the same.","I feel the same way.","I think so, too.","I agree with you.","So do I!","Same here.","Me too."];
const DIS=["I don't think so.","I have a different opinion.","I don't agree with you.","I see it differently.","I'm not sure about that."];
const TOP=[['the board game','보드게임','ev'],['the singing contest','노래 대회','ev'],['the field trip','체험 학습','ev'],['this hat','이 모자','wear'],['the school festival','학교 축제','ev'],['the magic show','마술 공연','ev'],['this song','이 노래','song'],['the flower design','꽃 디자인','see'],['this picture','이 그림','see'],['the new movie','새 영화','ev']];
const TOPE=TOP.filter(t=>t[2]==='ev');
const OPNK={ev:["I think it's really fun.","I think it is really exciting.","In my opinion, it's great.","In my view, it was the best part.","I have no idea. I didn't see it."],wear:["I think it looks great on you.","I think it's cute.","In my opinion, it's a little too big.","In my view, the color is nice.","I'm not sure. Try it on again."],song:["I think it's beautiful.","In my opinion, it's great.","In my view, the singer's voice is amazing.","I have no idea. I haven't heard it.","I think it's a little boring."],see:["I think it's cute.","In my opinion, it's wonderful.","In my view, the colors are beautiful.","I'm not sure. Let me see it again.","I think it's really interesting."]};
const IRR=["I think I can't go there.","Yes, I do.","I'd love to.","It's on Friday.","No, thank you.","It's 5 o'clock."];
Object.assign(RULE,{cmp:'비교급: 대부분 +er / -e → +r / 자음+y → ier / 단모음+단자음 → 자음 하나 더 +er / 긴 단어·-ly → more + 원급 / good·well → better, bad → worse, many·much → more, little → less',
 emph:'비교급 강조(훨씬): much, far, even, a lot, still + 비교급 (very ✗)',than:'비교급 + than + 비교 대상, 두 대상의 형태를 맞춰요 (Reading ↔ playing, the weather ↔ that)',
 when:'접속사 when + 주어 + 동사 = “~할 때, ~하면” / 의문사 When = “언제” (When is ~?)',wt:'시간을 나타내는 부사절(when ~)은 미래 일이라도 현재시제 (will ✗)',comma:'부사절이 주절 앞에 오면 부사절 뒤에 콤마(,)',
 dlg:'의견 묻기: What do you think about[of] ~? / How do you feel about ~? / How do you like ~? / What\'s your opinion on ~? (How do you think ✗)',agr:'공감: I feel the same (way). / I think so, too. / I agree with you. / So do I! / Same here. / Me too.',dis:'반대: I don\'t think so. / I have a different opinion. / I don\'t agree with you. / I see it differently. / I\'m not sure about that.'});
function wrongOne7(){
 const x=Math.random();
 if(x<.35){const c=pick(CS);const f=pick(badForms(c[2]));return W(csS(c,f),`${c[2]}의 비교급은 ${CM[c[2]][1]} (${RK[CM[c[2]][2]]})`,csS(c,CM[c[2]][1]),'cmp')}
 if(x<.55){const c=pick(CS);return W(csS(c,CM[c[2]][1],'very'),'very는 비교급을 꾸밀 수 없어요 → much, far, even, a lot, still',csS(c,CM[c[2]][1],'much'),'emph')}
 if(x<.7){const t=pick(THAN);return W(t[1],t[2],t[0],'than')}
 const t=pick(WT);return W(wtS(t,0),`시간 부사절(when ~)은 미래라도 현재시제 → ${t[1]}`,wtS(t,1),'wt');
}
function rightOne7(){
 const x=Math.random();
 if(x<.35){const c=pick(CS);return R(csS(c,CM[c[2]][1]),`비교급 + than: ${cmpWhy(c[2])}`,'cmp')}
 if(x<.5){const c=pick(CS),a=pick(EMPH);return R(csS(c,CM[c[2]][1],a),`${a}는 비교급 강조 “훨씬”`,'emph')}
 if(x<.6){const t=pick(THAN);return R(t[0],t[2],'than')}
 if(x<.8){const t=pick(WC);return R(t[0],`접속사 when “~할 때” + 주어 + 동사 (${t[1]})`,'when')}
 if(x<.9){const t=pick(WT);return R(wtS(t,1),`시간 부사절은 미래 일이라도 현재시제 (${t[1]})`,'wt')}
 const t=pick(WQ);return R(t[0],`의문사 When “언제” (${t[1]})`,'when');
}
function wrongOne(){return LES.has('07')&&(!LES.has('08')||Math.random()<.5)?wrongOne7():wrongOne8()}
function rightOne(){return LES.has('07')&&(!LES.has('08')||Math.random()<.5)?rightOne7():rightOne8()};
const BOX7=[
 ()=>{const c=pick(CS);const w=pick(badForms(c[2]));return{t:`${c[0]} ${c[1]} [A] than ${c[3]}.`,a:CM[c[2]][1],b:w,full:csS(c,CM[c[2]][1]),why:cmpWhy(c[2]),r:'cmp'}},
 ()=>{const c=pick(CS),a=pick(EMPH);return{t:`${c[0]} ${c[1]} [A] ${CM[c[2]][1]} than ${c[3]}.`,a,b:'very',full:csS(c,CM[c[2]][1],a),why:'비교급 강조는 much, far, even, a lot, still',r:'emph'}},
 ()=>{const t=pick(WT);return{t:`${t[0]} [A] ${t[3]}`,a:t[1],b:t[2],full:wtS(t,1),why:'시간 부사절은 미래라도 현재시제',r:'wt'}},
 ()=>{const t=pick(THAN.slice(0,2).concat([THAN[3]]));const m=t[0].match(/than (.+)\.$/)[1],n=t[1].match(/than (.+)\.$/)[1];return{t:t[0].replace(m,'[A]'),a:m,b:n,full:t[0],why:t[2],r:'than'}}];
const GEN7={
 cmpf(){const c=pick(CS);const cor=CM[c[2]][1];const bs=badForms(c[2]);while(bs.length<3)bs.push(`most ${c[2]}`);
  return single('괄호 안의 단어를 알맞은 형태로 바꿀 때 빈칸에 들어갈 말은?',R(cor,cmpWhy(c[2])),bs.slice(0,4).map(f=>W(f,`${c[2]}의 비교급은 ${cor}`,cor)),'cmpf',{ctx:`${c[0]} ${c[1]} (　　　　) than ${c[3]}. (${c[2]})\n→ ${c[4]}`,rules:[RULE.cmp]})},
 cmpx(){const xs=shuf(CMP).slice(0,5);const bi=0;const items=xs.map((x,i)=>i===bi?W(`${x[0]} – ${pick(badForms(x[0]))}`,`${x[0]}의 비교급은 ${x[1]} (${RK[x[2]]})`,`${x[0]} – ${x[1]}`):R(`${x[0]} – ${x[1]}`,RK[x[2]]));
  return single('원급과 비교급이 잘못 짝지어진 것은?',items[0],items.slice(1),'cmpx',{rules:[RULE.cmp]})},
 cmpe(){const c=pick(CS);const cor=CM[c[2]][1];const ok=shuf(EMPH).slice(0,4);
  return single('빈칸에 들어갈 수 없는 것은?',W('very','very는 비교급을 강조할 수 없어요',csS(c,cor,'much')),ok.map(a=>R(a,`${a} + 비교급 = “훨씬”`)),'cmpe',{ctx:`${c[0]} ${c[1]} (　　　　) ${cor} than ${c[3]}.`,rules:[RULE.emph]})},
 when1(){
  if(Math.random()<.6){const q=pick(WQ);const cs=shuf(WC).slice(0,4);
   return single('밑줄 친 when의 쓰임이 나머지 넷과 다른 것은?',{s:markW(q[0]),ok:true,tag:'의문사',why:`“언제” — ${q[1]}`},cs.map(c=>({s:markW(c[0]),ok:false,tag:'접속사',why:`“~할 때” + 주어 + 동사 — ${c[1]}`})),'when1',{rules:[RULE.when]})}
  const c=pick(WC);const qs=shuf(WQ).slice(0,4);
  return single('밑줄 친 when이 접속사로 쓰인 것은?',{s:markW(c[0]),ok:true,tag:'접속사',why:`“~할 때” — ${c[1]}`},qs.map(q=>({s:markW(q[0]),ok:false,tag:'의문사',why:`“언제” — ${q[1]}`})),'when1',{rules:[RULE.when]});
 },
 when2(){const ts=shuf(WT);const ok=ts[0];
  const okI=t=>R(wtS(t,1),`시간 부사절 → 현재시제 ${t[1]}`),ngI=t=>W(wtS(t,0),`when절은 미래 일이라도 현재시제 (${t[2]} ✗)`,wtS(t,1));
  if(Math.random()<.5)return single('다음 중 어법상 올바른 것은?',okI(ok),ts.slice(1,5).map(ngI),'when2',{rules:[RULE.wt]});
  return single('다음 중 어법상 틀린 것은?',ngI(ok),ts.slice(1,5).map(okI),'when2',{rules:[RULE.wt]})},
 when3(){const c=pick(CONJ);const opts=['when','before','after','until','while'];
  return single('우리말과 같도록 빈칸에 알맞은 말은?',R(c[1],`${c[1]} = ${CONJM[c[1]]}`),opts.filter(o=>o!==c[1]).map(o=>W(o,`${o} = ${CONJM[o]}`)),'when3',{ctx:`${c[0]}\n→ ${c[2]}`,rules:['when(~할 때), while(~하는 동안), as(~하면서), before(~하기 전에), after(~한 후에), until(~할 때까지)']})},
 dlg1(){const t=pick(TOPE);const x=rint(0,6);
  const F=[[`A: (　　　　) do you think about ${t[0]}?`,'What',['How','Who','Where','Why'],'“~에 대해 어떻게 생각하니?” = What do you think about ~? (How do you think ✗)'],
   [`A: How do you (　　　　) about ${t[0]}?`,'feel',['think','like','do','say'],'How do you feel about ~? (think는 What과 짝)'],
   [`A: How do you (　　　　) ${t[0]}?`,'like',['think','feel','do','go'],'How do you like ~? = ~을 어떻게 생각하니? (about 없이)'],
   [`A: I think ${t[0]} is great.\nB: I (　　　　) the same.`,'feel',['think','agree','do','say'],'I feel the same. = 나도 공감해'],
   [`A: I think ${t[0]} is great.\nB: I think so, (　　　　).`,'too',['also','either','so','same'],'I think so, too. = 나도 그렇게 생각해'],
   [`A: I think ${t[0]} is great.\nB: I (　　　　) with you.`,'agree',['feel','think','same','like'],'I agree with you. = 너에게 동의해'],
   [`A: I think ${t[0]} is boring.\nB: Well, I don't (　　　　) so. I really enjoyed it.`,'think',['feel','agree','like','do'],"I don't think so. = 나는 그렇게 생각하지 않아"]][x];
  return single('대화의 빈칸에 알맞은 말은?',R(F[1],F[3]),F[2].map(o=>W(o,`${o}는 이 자리에 맞지 않아요`)),'dlg1',{ctx:F[0],rules:[x<3?RULE.dlg:x<6?RULE.agr:RULE.dis]})},
 dlg2(){const t=pick(TOPE);const k=rint(0,2);
  if(k===0){const u=pick(AGR);const ok=shuf(AGR.filter(v=>v!==u)).slice(0,rint(2,3));const ng=shuf(DIS).slice(0,5-ok.length);
   return fromItems('다음 대화의 밑줄 친 부분과 바꿔 쓸 수 있는 것을 모두 고르면?',[...ok.map(v=>R(v,'공감·동의 표현')),...ng.map(v=>W(v,'반대하는 표현이라 뜻이 달라요'))],i=>({a:i.filter(y=>y.ok).map(y=>y.s)}),'dlg2',{multi:true,ctx:`A: I think ${t[0]} is great.\nB: __${u}__`,rules:[RULE.agr,RULE.dis]})}
  if(k===1){const u=pick(DIS);const ok=shuf(DIS.filter(v=>v!==u)).slice(0,rint(2,3));const ng=shuf(AGR).slice(0,5-ok.length);
   return fromItems('다음 대화의 밑줄 친 부분과 바꿔 쓸 수 있는 것을 모두 고르면?',[...ok.map(v=>R(v,'반대하는 표현')),...ng.map(v=>W(v,'공감·동의 표현이라 뜻이 반대예요'))],i=>({a:i.filter(y=>y.ok).map(y=>y.s)}),'dlg2',{multi:true,ctx:`A: I think ${t[0]} is boring.\nB: __${u}__ I really enjoyed it.`,rules:[RULE.dis,RULE.agr]})}
  const ok=[`How do you feel about ${t[0]}?`,`How do you like ${t[0]}?`,`What's your opinion on ${t[0]}?`,`What do you think of ${t[0]}?`];const okp=shuf(ok).slice(0,rint(2,3));
  const ng=[`How do you think about ${t[0]}?`,`What do you like ${t[0]}?`,`What do you feel about ${t[0]}?`,`Where do you think about ${t[0]}?`];
  return fromItems('다음 대화의 밑줄 친 부분과 바꿔 쓸 수 있는 것을 모두 고르면?',[...okp.map(v=>R(v,'의견을 묻는 표현')),...shuf(ng).slice(0,5-okp.length).map(v=>W(v,v.startsWith('How do you think')?'think는 What과 짝 (How do you think ✗)':v.startsWith('What do you feel')?'feel은 How와 짝 (What do you feel ✗)':'의견을 묻는 표현이 아니에요'))],i=>({a:i.filter(y=>y.ok).map(y=>y.s)}),'dlg2',{multi:true,ctx:`A: __What do you think about ${t[0]}?__\nB: I think it's really fun.`,rules:[RULE.dlg]});
 },
 dlg3(){const t=pick(TOP);const ok=shuf(OPNK[t[2]]).slice(0,4);const ir=pick(IRR);
  return single('다음 대화의 빈칸에 들어갈 말로 적절하지 않은 것은?',W(ir,'의견을 묻는 질문에 대한 의견 대답이 아니에요'),ok.map(o=>R(o,'의견을 말하거나 잘 모르겠다고 답하는 표현'))
   ,'dlg3',{ctx:`A: ${pick(['What do you think about','How do you feel about','How do you like'])} ${t[0]}?\nB: (　　　　)`,rules:[RULE.dlg,'의견 말하기: I think (that) ~ / In my opinion, ~ / In my view, ~ / I\'m not sure. / I have no idea.']})},
 dlg4(){const t=pick(TOPE);
  if(Math.random()<.5){const ok=pick(AGR);return single('대화의 흐름상 빈칸에 알맞은 것은?',R(ok,'뒤에 “정말 멋져”가 이어지니까 공감 표현'),shuf(DIS).slice(0,4).map(v=>W(v,'반대 표현이라 뒤 내용과 어울리지 않아요')),'dlg4',{ctx:`A: I think ${t[0]} is wonderful.\nB: (　　　　) It's fantastic.`,rules:[RULE.agr]})}
  const ok=pick(DIS);return single('대화의 흐름상 빈칸에 알맞은 것은?',R(ok,'뒤에 “나는 정말 재밌게 봤어”가 이어지니까 반대 표현'),shuf(AGR).slice(0,4).map(v=>W(v,'공감 표현이라 뒤 내용과 어울리지 않아요')),'dlg4',{ctx:`A: I think ${t[0]} is so boring.\nB: Well, (　　　　) I really enjoyed it.`,rules:[RULE.dis]});
 }
};
Object.assign(GEN,GEN7);
TYPES.forEach(t=>t[2]=['count','wset','box','err','ok','order'].includes(t[0])?'mix':'08');
TYPES.push(['cmpf','비교급 형태','07'],['cmpx','원급–비교급 짝','07'],['cmpe','비교급 강조 (very ✗)','07'],['when1','when 접속사 / 의문사','07'],['when2','when절 시제','07'],['when3','시간 접속사 빈칸','07'],['dlg1','대화 빈칸','07'],['dlg2','바꿔 쓸 수 있는 표현 (모두)','07'],['dlg3','적절하지 않은 응답','07'],['dlg4','대화 흐름 (공감/반대)','07']);

/* ===== 추가 유형 ===== */
const ALTW={to:['for','of'],for:['to','of'],of:['to','for'],is:['are','was'],are:['is','were'],was:['were','is'],were:['was','are'],that:['what','which'],what:['that','which'],much:['very','many'],very:['much','so'],will:['would','can'],than:['then','that'],me:['I','my'],him:['he','his'],her:['she','hers'],us:['we','our'],them:['they','their'],when:['what','where'],am:['is','was'],better:['more good','gooder'],worse:['more bad','badder'],more:['most','much']};
const altOf=w=>{const lw=w.toLowerCase();if(ALTW[lw])return ALTW[lw].map(a=>w[0]!==lw[0]?a[0].toUpperCase()+a.slice(1):a);if(/^[a-z]{3,}er$/.test(w)&&!/^(never|other|water|letter|teacher|sister|brother|mother|father|after|over|under|paper|soccer|singer|player|number|dinner|summer|winter|computer|flower|answer|tower|river|corner|power|finger|danger|weather|together)$/.test(lw))return['more '+w.replace(/(.)\1er$/,'$1').replace(/ier$/,'y').replace(/er$/,'')];return[]};
const diffSpan=(a,b)=>{const ta=a.replace(/__/g,'').replace(/\.$/,'').split(' '),tb=b.replace(/__/g,'').replace(/\.$/,'').split(' ');let i=0;while(i<ta.length&&i<tb.length&&ta[i]===tb[i])i++;let j=0;while(j<ta.length-i&&j<tb.length-i&&ta[ta.length-1-j]===tb[tb.length-1-j])j++;return [ta.slice(i,ta.length-j).join(' '),tb.slice(i,tb.length-j).join(' '),ta,i,ta.length-j]};
const GENX={
 efix(){for(let g=0;g<60;g++){const w=wrongOne();if(!w.fix||/또는|\(/.test(w.fix))continue;const[x,y,ta,i0,i1]=diffSpan(w.s,w.fix);if(!x||!y||x.split(' ').length>3||y.split(' ').length>3)continue;
   const right=`${x} → ${y}`;const c=new Set();(/er$/.test(y)?[]:altOf(y.split(' ').pop())).forEach(a=>{const yy=y.split(' ');yy[yy.length-1]=a;const s=`${x} → ${yy.join(' ')}`;if(yy.join(' ')!==x)c.add(s)});
   ta.forEach((tok,k)=>{if(k>=i0&&k<i1)return;const tk=tok.replace(/[,.]$/,'');altOf(tk).forEach(a=>c.add(`${tk} → ${a}`))});c.delete(right);[...c].forEach(s=>{const[p,q]=s.split(' → ');if(p.toLowerCase()===x.toLowerCase()&&(EMPH.includes(q)||q===y))c.delete(s)});
   const wr=shuf([...c]).slice(0,4);if(wr.length<4)continue;
   return single('다음 문장에서 어법상 틀린 부분을 바르게 고친 것은?',R(right,w.why),wr.map(s=>W(s,'이 부분은 고칠 필요가 없거나 잘못 고쳤어요')),'efix',{ctx:w.s.replace(/__/g,''),extra:'고친 문장: '+w.fix})}
  return GEN.err()},
 e34(){const d=pick(DAT);const to3=rint(0,1);const a=to3?s3(d):s4(d);
  return{q:`다음 문장을 ${to3?'3형식(전치사 사용)':'4형식(전치사 없이)'}으로 바꿔 쓰세요.`,ctx:`${to3?s4(d):s3(d)}\n→ ${d[5]}`,o:[],a,input:true,type:'e34',e:to3?why3(d):why4(d),rules:[RULE.form,RULE.prep]}},
 edlg(){const t=pick(TOPE);const ag=rint(0,1);
  const L=ag?[`B: I think it's great. What do you think?`,`A: I feel the same. I really like it.`,`B: Then let's do it again next time!`,`A: Sounds good.`]
   :[`B: In my opinion, it's boring. How about you?`,`A: I don't think so. I think it's exciting.`,`B: Really? Why do you think so?`,`A: Because I learned a lot from it.`];
  const GA=['(A)','(B)','(C)','(D)'];const lab=shuf([0,1,2,3]);const right=L.map((_,i)=>GA[lab[i]]).join(' - ');const all=[right];let g=0;while(all.length<5&&g++<300){const p=shuf([0,1,2,3]).map(i=>GA[i]).join(' - ');if(!all.includes(p))all.push(p)}
  return{q:'주어진 말에 이어질 대화의 순서로 알맞은 것은?',ctx:`A: What do you think about ${t[0]}?\n\n`+GA.map((g,j)=>`${g} ${L[lab.indexOf(j)]}`).join('\n'),o:shuf(all),a:right,type:'edlg',ex:all.map(s=>({s,ok:s===right,why:s===right?L.join(' / '):'흐름이 어색해요'})),rules:[RULE.dlg,ag?RULE.agr:RULE.dis]}},
 etrans(){const m=rint(0,2);const P=m===0?WC:m===1?DAT.map(d=>[s4(d),d[5]]):TH.filter(x=>x[2]).map(x=>[x[0],x[2]]);const x=pick(P);
  const wr=shuf([...new Map(P.filter(y=>y[1]!==x[1]).map(y=>[y[1],y])).values()]).slice(0,4).map(y=>W(y[1],`이건 “${y[0]}”의 해석`));
  return single('다음 문장을 바르게 해석한 것은?',R(x[1],''),wr,'etrans',{ctx:x[0]})},
 esame(){if(rint(0,1)){const G={obj:'c',subj:'c',comp:'c',it:'c',pron:'p',adj:'a'};const t=pick(TH.filter(x=>G[x[1]]));const g=G[t[1]];
   const same=pick(TH.filter(x=>x!==t&&G[x[1]]===g));const oth=shuf(TH.filter(x=>G[x[1]]&&G[x[1]]!==g)).slice(0,4);
   return single('<보기>의 밑줄 친 that과 쓰임이 같은 것은?',{s:mark(same[0]),ok:true,tag:TK[same[1]],why:TWHY[same[1]]},oth.map(x=>({s:mark(x[0]),ok:false,tag:TK[x[1]],why:TWHY[x[1]]})),'esame',{ctx:'<보기> '+mark(t[0])+`\n(${TK[t[1]]})`,rules:[RULE.that]})}
  const isQ=rint(0,1);const b=isQ?pick(WQ):pick(WC);const sm=isQ?pick(WQ.filter(x=>x!==b)):pick(WC.filter(x=>x!==b));const ot=shuf(isQ?WC:WQ).slice(0,4);
  return single('<보기>의 밑줄 친 when과 쓰임이 같은 것은?',{s:markW(sm[0]),ok:true,tag:isQ?'의문사':'접속사',why:sm[1]},ot.map(x=>({s:markW(x[0]),ok:false,tag:isQ?'접속사':'의문사',why:x[1]})),'esame',{ctx:'<보기> '+markW(b[0]),rules:[RULE.when]})}
};
Object.assign(GEN,GENX);
TYPES.push(['efix','틀린 곳 바르게 고친 것','mix'],['e34','3형식 ↔ 4형식 직접 쓰기','08'],['edlg','대화 순서 배열','07'],['etrans','문장 해석 고르기','mix'],['esame','that·when 같은 쓰임 찾기','mix']);

/* ===== 본문·대화 기출형 (7·8과 교과서 지문) ===== */
const CIRK=['ⓐ','ⓑ','ⓒ','ⓓ','ⓔ'];const NUMK=['①','②','③','④','⑤'];
const combos=(right,labs,k0,k1)=>{const all=[right];let g=0;while(all.length<5&&g++<400){const k=rint(k0,k1);const c=shuf(labs).slice(0,k).sort((a,b)=>labs.indexOf(a)-labs.indexOf(b)).join(', ');if(!all.includes(c))all.push(c)}return shuf(all)};
const perms=(right,labs,sep)=>{const all=[right];let g=0;while(all.length<5&&g++<400){const p=shuf(labs).join(sep);if(!all.includes(p))all.push(p)}return shuf(all)};
const wq=(q,o,a,type,pt,extra)=>Object.assign({q,o,a,type,pt},extra||{});

/* that · like */
const TX_CONJ=[['I think __that__ your red frindle is pretty.','8과 본문'],['I know __that__ you\'re not happy.','8과 본문'],['I hope __that__ you understand.','8과 본문'],['Mrs. Granger said __that__ frindle was not a real word.','8과 본문 변형'],['Nick knew __that__ everyone was using frindle.','8과 본문 변형'],['Kahlo thought __that__ she was stronger than anyone.','7과 본문 변형']];
const TX_DEM=[['On __that__ page, he found the word frindle!','8과 본문'],['I played __that__ role.','8과 본문'],['Nick picked up __that__ pen on the street.','8과 본문 변형'],['Mrs. Granger wrote __that__ letter for Nick.','8과 본문 변형']];
GEN.t_that=()=>{if(rint(0,1)){const d=pick(TX_DEM);const c=shuf(TX_CONJ).slice(0,4);
  return single('밑줄 친 that의 쓰임이 나머지 넷과 다른 것은?',{s:d[0],ok:true,tag:'지시형용사 (나머지와 다름)',why:'뒤의 명사를 꾸며요 (저, 그). 생략하면 문장이 이상해져요'},c.map(x=>({s:x[0],ok:false,tag:'접속사',why:'뒤에 완전한 문장이 오는 명사절 접속사 (생략 가능)'})),'t_that',{pt:3,rules:[RULE.that]})}
 const ds=shuf(TX_DEM);const b=ds[0];
 return single('밑줄 친 that의 쓰임이 <보기>와 같은 것은?',{s:ds[1][0],ok:true,tag:'지시형용사',why:'<보기>처럼 뒤의 명사를 꾸며요'},shuf(TX_CONJ).slice(0,4).map(x=>({s:x[0],ok:false,tag:'접속사',why:'뒤에 완전한 문장이 오는 명사절 접속사'})),'t_that',{pt:3,ctx:'<보기> '+b[0],rules:[RULE.that]})};
const TX_LP=['I will help sick people __like__ me.','What does she or he look __like__?','The duck looks __like__ a rabbit.','Nick wanted a pen __like__ the red frindle.'];
const TX_LV=['Which one do you __like__?','I __like__ the cat.','I __like__ it, too, but I don\'t see a duck.','I __like__ it. I think the duck is cute.','I __like__ the singer\'s voice.'];
GEN.t_like=()=>{const pw='전치사 (~처럼, ~같은)',vw='동사 (좋아하다)';
 if(rint(0,1)){const b=shuf(TX_LP);return single('밑줄 친 like의 쓰임이 <보기>와 같은 것은?',{s:b[1],ok:true,tag:'전치사',why:pw},shuf(TX_LV).slice(0,4).map(s=>({s,ok:false,tag:'동사',why:vw})),'t_like',{pt:3,ctx:'<보기> '+b[0]})}
 return single('밑줄 친 like의 쓰임이 나머지 넷과 다른 것은?',{s:pick(TX_LP),ok:true,tag:'전치사',why:pw},shuf(TX_LV).slice(0,4).map(s=>({s,ok:false,tag:'동사',why:vw})),'t_like',{pt:3})};

/* 의견 묻기 · 공감 · 제안 · 응답 */
const TX_ASKC=[['the magic show','I think it\'s amazing.'],['this flower design','I think it\'s going to look great on you.'],['the singer','I think his voice is beautiful.'],['English','I think it\'s hard.'],['the board game','I think it\'s fun.'],['the school festival','I think it\'s fun.'],['this picture','I like it. I think the duck is cute.']];
const ASK_OK=['What do you think about','How do you feel about','What is your opinion about'];
const ASK_NG=[['How do you think about','think는 How가 아니라 What과 써요'],['Why do you think about','Why는 이유를 묻는 말이에요'],['How do you like about','How do you like ~?에는 about을 쓰지 않아요'],['What do you feel about','feel은 What이 아니라 How와 써요']];
GEN.t_ask=()=>{const c=pick(TX_ASKC);const nOk=rint(2,3);const its=shuf([...shuf(ASK_OK).slice(0,nOk).map(s=>({s,ok:true,why:'의견을 묻는 표현'})),...shuf(ASK_NG).slice(0,5-nOk).map(x=>({s:x[0],ok:false,why:x[1]}))]);its.forEach((x,i)=>x.lab=CIRK[i]);
 const right=its.filter(x=>x.ok).map(x=>x.lab).join(', ');
 return wq('빈칸에 들어갈 수 있는 말을 모두 고른 것은?',combos(right,CIRK,2,4),right,'t_ask',4,{ctx:`A: (　　　　) ${c[0]}?\nB: ${c[1]}\n\n`+its.map(x=>`${x.lab} ${x.s}`).join('\n'),ex:its.map(x=>({s:`${x.lab} ${x.s}`,lab:x.lab,ok:x.ok,tag:x.ok?'⭕ 들어갈 수 있음':'❌ 들어갈 수 없음',why:x.why})),rules:['의견 묻기: What do you think about ~? = How do you feel about ~?','How do you think about ~? (✕)']})};
const TX_AGC=[['A: What do you think about the board game?\nB: I think it\'s fun.\nA: __I feel the same.__ I can enjoy it with my friends.'],['G: What do you think about the magic show?\nB: I think it\'s amazing.\nG: __I feel the same.__ I think magic is so cool.'],['G: The school festival is fun.\nB: __I feel the same.__ Look at these photos.'],['B: I think our school band is cool.\nG: __I feel the same.__'],['G: I think it\'s very useful. What about you?\nB: __I feel the same.__ We can fly around the world on it.']];
const AG_OK=['I think so, too.','I agree with you.','Me, too.','I think the same.'];
const AG_NG=[['I feel same.','the를 빼면 틀려요 → I feel the same.'],['I think so, either.','either는 부정문에만 써요 → I think so, too.'],['I don\'t think so.','반대하는 표현이에요'],['I agree to you.','사람에게 동의할 때는 agree with']];
GEN.t_agree=()=>{const c=pick(TX_AGC)[0];
 if(rint(0,1)){const ng=pick(AG_NG);return single('밑줄 친 말과 바꿔 쓸 수 없는 것은?',{s:ng[0],ok:false,tag:'❌ 바꿔 쓸 수 없음',why:ng[1]},shuf(AG_OK).map(s=>({s,ok:true,tag:'⭕ 바꿔 쓸 수 있음',why:'공감·동의 표현'})),'t_agree',{pt:3,ctx:c})}
 const k=rint(2,3);const its=shuf([...shuf(AG_NG).slice(0,k).map(x=>({s:x[0],ok:false,bad:1,tag:'❌ 바꿔 쓸 수 없음',why:x[1]})),...shuf(AG_OK).slice(0,5-k).map(s=>({s,ok:true,tag:'⭕ 바꿔 쓸 수 있음',why:'바꿔 쓸 수 있는 공감 표현'}))]);
 return {q:'밑줄 친 말과 바꿔 쓸 수 없는 것을 모두 고르면?',ctx:c,o:its.map(x=>x.s),a:its.filter(x=>x.bad).map(x=>x.s),multi:true,ex:its,type:'t_agree',pt:4,rules:['공감: I feel the same. = I think so, too. = I agree with you.']}};
/* 대화 흐름 어색한 것 */
const TX_DLG=[
 ['7과 Check Up B',['G: Josh, what do you think about English?','B: I think it\'s hard. What about you?','G: I think it\'s interesting.','B: Really? Why do you think so?','G: Because it\'s different from Korean.']],
 ['7과 Topic 1 B',['B: Suyeon, you got a face painting.','G: Yes, Minho. What do you think about it?','B: I think it\'s cute. I like the cat.','G: I feel the same.','B: I want to get a face painting, too.','G: Sure. There are four designs.','B: Hmm, what do you think about this flower design?','G: I think it\'s going to look great on you.','B: Okay. I\'m going to get it.']],
 ['7과 Topic 2 A',['Jiho: Look at this picture. What do you think about it, Yena?','Yena: I like it. I think the duck is cute.','Jiho: What about you, Andy?','Andy: I feel the same. The duck\'s eye is big.','Jiho: Kate, what do you think?','Kate: I like it, too, but I don\'t see a duck. I only see a rabbit.','Andy: Oh, now I can see the rabbit, too!','Yena: That\'s interesting! We can see different things in the same picture.']],
 ['8과 Topic 1 B',['B: Suji, what did you do last weekend?','G: I went to a volleyball game.','B: Which teams played?','G: The Spikers played the Flyers.','B: Which team did you cheer for?','G: The Spikers. They\'re my favorite team.','B: I see. How was the game?','G: It was really exciting. The Spikers won.','B: Great. I rode my bike in the park.','G: Sounds good.']],
 ['8과 Topic 2 A',['Kate: It snowed all day yesterday, Jiho.','Jiho: Yeah, Kate. The snow covered everything.','Kate: It was beautiful. Did you go outside?','Jiho: Of course. I had a snowball fight with my friends.','Kate: Sounds exciting. I made a snowman with my brother.','Jiho: Cool! We made little snow ducks.','Kate: Really? I want to make snow ducks, too.','Jiho: Why don\'t we make them now?','Kate: Sure. Let\'s go!']],
 ['8과 Topic 1 A-2',['B: Hana, what did you do last weekend?','G: I watched a movie with my sister.','B: How was the movie?','G: It was very sad. We cried a lot.']],
 ['8과 Check Up B',['G: Hey, Juho. What did you do last weekend?','B: I went to a rock festival.','G: How was the festival?','B: It was amazing. I saw my favorite band.','G: Really? That\'s great!']]];
const TX_BRK=[[/what do you think about/i,m=>m[0]==='W'?'How do you think about':'how do you think about','의견을 물을 때는 What do you think about ~?'],[/Why do you think so\?/,()=>'How do you think so?','이유를 물을 때는 Why do you think so?'],[/I feel the same\./,()=>'I feel same.','the를 꼭 써야 해요 → I feel the same.'],[/Why don't we make/,()=>'Why don\'t we making','Why don\'t we 뒤에는 동사원형'],[/Sounds good\./,()=>'Sound good.','주어 That이 생략된 것이라 Sounds'],[/Sounds exciting\./,()=>'Sounds excitingly.','sound 뒤에는 형용사'],[/Because it's/,()=>'Because of it\'s','Because 뒤에 주어+동사, because of 뒤에는 명사'],[/How was the (game|movie|festival)\?/,m=>`What was the ${m[1]}?`,'상태·느낌을 물을 때는 How was ~?'],[/what did you do last weekend\?/i,m=>m[0][0]==='W'?'What do you did last weekend?':'what do you did last weekend?','과거의 일은 did + 동사원형 → What did you do'],[/Which team did you cheer for\?/,()=>'Which team do you cheered for?','did + 동사원형'],[/I think it's cute\./,()=>'I think it cute.','think 뒤의 절에도 동사가 필요해요 → it\'s']];
GEN.t_flow=()=>{for(let g=0;g<50;g++){const [src,L]=pick(TX_DLG);if(L.length<5)continue;const st0=rint(0,L.length-5);const win=L.slice(st0,st0+5);const cand=[];win.forEach((l,i)=>TX_BRK.forEach(b=>{const m=l.match(b[0]);if(m)cand.push([i,b,m])}));if(!cand.length)continue;
  const [bi,b,m]=pick(cand);const shown=win.map((l,i)=>i===bi?l.replace(b[0],b[1](m)):l);const right=CIRK[bi];
  return wq('대화의 ⓐ~ⓔ 중 어법상 또는 흐름상 어색한 것은?',CIRK.slice(),right,'t_flow',3,{keep:true,ctx:shown.map((l,i)=>`${CIRK[i]} ${l}`).join('\n'),ex:CIRK.map((c,i)=>({s:`${c} ${shown[i]}`,lab:c,ok:i!==bi,tag:i===bi?'❌ 어색함':'⭕ 자연스러움',why:i===bi?`${b[2]} (원문: ${win[i]})`:'알맞은 표현'})),src})}};
const TX_SUG=[['make them now','making them now'],['make snow ducks','making snow ducks'],['go outside','going outside'],['get a face painting','getting a face painting'],['go to the school festival','going to the school festival'],['watch the magic show','watching the magic show']];
GEN.t_sug=()=>{const s=pick(TX_SUG);const ok=[`Why don't we ${s[0]}?`,`Let's ${s[0]}.`,`How about ${s[1]}?`,`What about ${s[1]}?`];
 if(rint(0,1))return single('다음 중 의미가 나머지 넷과 다른 것은?',{s:`Why didn't we ${s[0]}?`,ok:false,tag:'❌ 제안이 아님',why:'과거형 → “우리 왜 ~하지 않았지?”라는 이유 묻기가 돼요'},ok.map(x=>({s:x,ok:true,tag:'⭕ 제안하기',why:'모두 “~하자”'})),'t_sug',{pt:4});
 const ng=shuf([[`Why don't we ${s[1]}?`,'Why don\'t we 뒤에는 동사원형'],[`How about ${s[0]}?`,'How about 뒤에는 -ing'],[`Let's ${s[1]}.`,'Let\'s 뒤에는 동사원형']]);
 return single('제안하는 표현으로 어법상 알맞지 않은 것은?',{s:ng[0][0],ok:false,tag:'❌ 틀린 표현',why:ng[0][1]},shuf(ok).slice(0,4).map(x=>({s:x,ok:true,tag:'⭕ 맞는 표현',why:'알맞은 제안 표현'})),'t_sug',{pt:4})};
const TX_QA=[['What did you do on Saturday?','I read the book Charlotte\'s Web.','did'],['How was it?','It was great. The story was very touching.','how'],['How was the movie?','It was very sad. We cried a lot.','how'],['Which teams played?','The Spikers played the Flyers.','which'],['Which team did you cheer for?','The Spikers. They\'re my favorite team.','which'],['How was the game?','It was really exciting. The Spikers won.','how'],['Did you go outside?','Of course. I had a snowball fight with my friends.','yn'],['What do you think about the magic show?','I think it\'s amazing.','op'],['Why do you think so?','Because it\'s different from Korean.','why'],['Did you have a good weekend, Minji?','Yes. I got some rest at home.','yn'],['How was the festival?','It was amazing. I saw my favorite band.','how'],['What did you do last weekend?','I went to a volleyball game.','did'],['What do you think about the singer?','I think his voice is beautiful.','op']];
GEN.t_resp=()=>{const x=pick(TX_QA);const wr=[];shuf(TX_QA.filter(y=>y[2]!==x[2])).forEach(y=>{if(wr.length<4&&!wr.includes(y[1]))wr.push(y[1])});
 return single('다음 질문에 대한 대답으로 가장 알맞은 것은?',R(x[1],'질문에 맞는 대답'),wr.map(s=>W(s,'질문과 맞지 않는 대답')),'t_resp',{pt:3,ctx:'Q: '+x[0]})};

/* 어휘 */
const TX_VB=[['Can I (　　　　) your frindle?','borrow','lend','borrow 빌리다 ↔ lend 빌려주다','8과'],['He wanted to paint people, but models were too (　　　　).','expensive','cheap','모델을 구할 돈이 없었으니 expensive(비싼)','7과'],['He painted 36 self-portraits. They are all (　　　　).','different','same','모두 다르다 (different)','7과'],['Frindle is not a (　　　　) word.','real','fake','진짜 단어가 아니다 (real)','8과'],['When he turned 21, he (　　　　) a package from Mrs. Granger.','received','sent','선생님에게서 받았다 (received ↔ sent)','8과'],['He was not (　　　　) in his lifetime.','famous','popular','살아 있을 때 유명하지 않았다 (famous)','7과'],['Nick couldn\'t believe his (　　　　).','eyes','ears','자기 눈을 믿을 수 없었다','8과'],['But their paintings have one thing in (　　　　).','common','different','have ~ in common 공통점이 있다','7과'],['Time passed and Nick (　　　　). He forgot about frindle.','graduated','entered','시간이 흘러 졸업했다','8과'],['When she was 18, she was in a terrible bus (　　　　).','accident','trip','버스 사고 (accident)','7과'],['I was on your (　　　　) from the beginning!','side','back','on one\'s side ~의 편인','8과'],['On the way home, Nick saw a pen on the (　　　　).','street','desk','집에 오는 길에 거리에서','8과']];
GEN.t_vocab=()=>{const v=pick(TX_VB);const oth=shuf([...new Set(TX_VB.filter(x=>x!==v).map(x=>x[1]))].filter(w=>w!==v[1]&&w!==v[2])).slice(0,3);
 return single('빈칸에 들어갈 말로 가장 알맞은 것은?',R(v[1],v[3]),[W(v[2],'반대말·비슷한 말 함정'),...oth.map(s=>W(s,'문맥에 맞지 않아요'))],'t_vocab',{pt:3,ctx:v[0]})};
const TX_DEF=[['self-portrait','a picture that an artist makes of himself or herself'],['artist','a person who paints or draws pictures'],['expensive','costing a lot of money','costing very little money'],['famous','known by many people','known by only a few people'],['hospital','a place where sick people get help from doctors'],['borrow','to take something from someone and give it back later','to give something to someone for a short time'],['dictionary','a book that gives a list of words and their meanings'],['graduate','to finish your studies at a school','to start going to a new school'],['receive','to get something that someone gives or sends to you','to give something to someone'],['real','not fake; true','not true; made to look like something else'],['different','not the same','exactly like something else'],['weak','not having much power or strength','having a lot of power or strength'],['agree','to have the same opinion as someone','to have a different opinion from someone'],['forget','to not remember something','to keep something in your mind'],['classmate','a person in the same class at school'],['package','a box that is sent by mail']];
GEN.t_def=()=>{const bad=pick(TX_DEF.filter(x=>x[2]));const ok=shuf(TX_DEF.filter(x=>x!==bad)).slice(0,4);
 return single('영영풀이가 바르지 않은 것은?',{s:`${bad[0]}: ${bad[2]}`,ok:false,tag:'❌ 틀린 풀이',why:`반대 뜻이에요. 바른 풀이: ${bad[1]}`},ok.map(x=>({s:`${x[0]}: ${x[1]}`,ok:true,tag:'⭕ 바른 풀이',why:'알맞은 풀이'})),'t_def',{pt:4})};

/* 어법 (본문 변형) */
const TX_BAIT=[['What does she or he look like?','she or he는 단수 취급 → does'],['Every good story needs a "bad guy."','every + 단수명사 → 단수 동사 needs'],['Everyone is using it now.','Everyone은 단수 취급 → is'],['I will get well.','get well 회복하다 (well = 건강한, 형용사)'],['I\'m not going to give it to you today.','직접목적어가 대명사 it이면 3형식 (give it to you)']];
const TX_OKS=[['Van Gogh and Kahlo painted themselves for different reasons.','주어와 목적어가 같으면 재귀대명사'],['One is brighter than the other.','둘 중 하나 one, 나머지 하나 the other'],['I am stronger than anyone.','비교급 + than anyone'],['Her right leg became weaker than her left leg.','become + 비교급 + than'],['All his classmates were using it.','복수 주어 → were'],['Students in the whole country were using it.','주어 Students(복수) → were'],['You and your classmates should stop using it.','stop + -ing (~하는 것을 멈추다)'],['I will send you this letter some day.','send + 사람 + 물건 (4형식)'],['People give meanings to words.','give + 물건 + to + 사람 (3형식)'],['Does she look strong?','감각동사 look + 형용사'],['So, Kahlo started to paint herself.','주어 Kahlo = 목적어 → herself'],['He painted 36 self-portraits.','과거 시제']];
const TX_BAD=[['What do she or he look like?','she or he는 단수 → does'],['Everyone are using it now.','Everyone은 단수 → is'],['Every good story need a "bad guy."','every + 단수명사 → needs'],['All his classmates was using it.','복수 주어 → were'],['Students in the whole country was using it.','주어 Students(복수) → were'],['Van Gogh and Kahlo painted them for different reasons.','자기 자신 → themselves'],['So, Van Gogh started to paint him.','자기 자신 → himself'],['Kahlo said to her, "I look weak."','혼잣말 → said to herself'],['Kahlo said to herself, "I look weakly."','감각동사 look + 형용사 → weak'],['Does she look strongly?','감각동사 look + 형용사 → strong'],['I will get healthily.','get well (형용사)'],['You should stop to use it.','stop to use는 “쓰기 위해 멈추다” → stop using'],['I\'m not going to give you it today.','직접목적어가 대명사면 4형식 불가 → give it to you'],['People give meanings for words.','give는 to → give meanings to words'],['I will send this letter for you some day.','send는 to → send this letter to you'],['One is brighter than the others.','둘 중 나머지 하나 → the other'],['One is more bright than the other.','bright → brighter'],['I am more stronger than anyone.','more + 비교급 중복 → stronger'],['Her right leg became very weaker than her left leg.','very는 비교급 강조 불가 → much, even, still, far, a lot'],['Her right leg became weak than her left leg.','than 앞은 비교급 → weaker']];
GEN.t_err1=()=>{const bad=pick(TX_BAD);const k3=s=>s.split(' ').slice(0,3).join(' ');const nb=x=>k3(x[0])!==k3(bad[0]);const bait=shuf(TX_BAIT.filter(nb)).slice(0,2);const mid=shuf(TX_OKS.filter(nb)).slice(0,2); const seq=[...bait,...mid.slice(0,1),...(rint(0,1)?[bad,mid[1]]:[mid[1],bad])];
 const o=seq.map(x=>x[0]);return {q:'어법상 어색한 것은?',o,a:bad[0],keep:true,ex:seq.map(x=>({s:x[0],ok:x!==bad,tag:x===bad?'❌ 틀린 문장':'⭕ 맞는 문장',why:x[1]})),type:'t_err1',pt:4}};
GEN.t_all=()=>{const k=rint(2,3);const its=shuf([...shuf(TX_BAD).slice(0,k).map(x=>({s:x[0],bad:1,why:x[1]})),...shuf([...TX_OKS,...TX_BAIT]).slice(0,5-k).map(x=>({s:x[0],why:x[1]}))]);its.forEach((x,i)=>x.lab=CIRK[i]);
 const right=its.filter(x=>x.bad).map(x=>x.lab).join(', ');
 return wq('본문을 바꿔 쓴 문장 중 어법상 어색한 것을 모두 고른 것은?',combos(right,CIRK,2,3),right,'t_all',4,{ctx:its.map(x=>`${x.lab} ${x.s}`).join('\n'),ex:its.map(x=>({s:`${x.lab} ${x.s}`,lab:x.lab,ok:!x.bad,tag:x.bad?'❌ 틀린 문장':'⭕ 맞는 문장',why:x.why}))})};
const TX_SEG=[
 ['7과 본문 (반 고흐)','Vincent van Gogh {was|were|주어 he(단수) → was} a Dutch artist. He was not famous in his lifetime. When he was 33, he {moved|moves|과거 이야기 → moved} to Paris. He wanted to paint people, but models were {too|very much|형용사 앞 → too} expensive. He thought, "I don\'t have money for a model. What can I do?" So, Van Gogh started to paint {himself|him|자기 자신 → himself}. He painted 36 self-portraits. They {are|is|They(복수) → are} all different. Look at these two paintings. One is {brighter|more bright|bright → brighter} than {the other|the others|둘 중 나머지 하나 → the other}.'],
 ['7과 본문 (칼로)','When she was six years old, she was very sick. Her right leg became {weaker|more weak|weak → weaker} than her left leg. But she thought, "I will get {well|healthily|get + 형용사 → well}. I will help sick people like me." When she was 18, she was in a terrible bus accident. She stayed in the hospital for a long time. Kahlo said to {herself|her|혼잣말 → herself}, "I look {weak|weakly|look + 형용사 → weak}. But I am {stronger|more stronger|비교급 중복 → stronger} than anyone." So, Kahlo started to paint {herself|her|자기 자신 → herself}. Look at her paintings. Does she look {strong|strongly|look + 형용사 → strong}?'],
 ['8과 본문 (Frindle 1)','Nick Allen {was|were|주어 Nick(단수) → was} in the fifth grade. One day in English class, he asked his teacher. "{How|What|‘어떻게’ → How} do words get their meanings? Why {does|do|the word dog(단수) → does} the word dog mean a dog? Why can\'t it mean a book?" Mrs. Granger answered, "People give meanings {to|for|give는 to} words." On the way home, Nick saw a pen on the street. He {picked it up|picked up it|대명사는 동사와 부사 사이 → picked it up}.'],
 ['8과 본문 (Frindle 2)','She said, "Frindle is not a real word. You and your classmates should stop {using|to use|‘쓰는 것을 멈추다’ → stop using} it." Nick said, "I know {that|what|뒤가 완전한 문장 → that} you\'re not happy. I\'m really sorry, but it\'s too late. Everyone {is|are|Everyone(단수) → is} using it now." But more and more students {used|using|문장의 동사 → used} it. Soon, students in the whole country {were|was|students(복수) → were} using it.'],
 ['8과 본문 (Frindle 3)','She said, "I wrote this letter for you. But I\'m not going to {give it to you|give you it|대명사 it → 4형식 불가} today. I will send {you this letter|this letter you|4형식은 사람 + 물건} some day." When he turned 21, he received a package from Mrs. Granger. There {was|were|a note(단수) → was} a note on the dictionary. But every good story {needs|need|every + 단수 → needs} a "bad guy." I played that role. I hope {that|what|뒤가 완전한 문장 → that} you understand.']];
GEN.t_count=()=>{const [src,txt]=pick(TX_SEG);const spots=[];txt.replace(/\{(.+?)\|(.+?)\|(.+?)\}/g,(m,a,b,c)=>{spots.push([a,b,c]);return m});const use=new Set(shuf(spots.map((_,i)=>i)).slice(0,5));const k=rint(1,4);const badIdx=new Set(shuf([...use]).slice(0,k));
 let n=0,j=-1;const ex=[];const shown=txt.replace(/\{(.+?)\|(.+?)\|(.+?)\}/g,(m,a,b,c)=>{j++;if(!use.has(j))return a;const lab=CIRK[n++];const bad=badIdx.has(j);ex.push({s:`${lab} ${bad?b:a}`,lab,ok:!bad,tag:bad?'❌ 틀림':'⭕ 옳음',why:bad?c:'맞게 쓴 표현'});return `${lab}__${bad?b:a}__`});
 const right=`${k}개`;return wq('밑줄 친 ⓐ~ⓔ 중 어법상 틀린 것의 개수는?',['1개','2개','3개','4개','5개'],right,'t_count',4,{ctx:`[${src}]\n`+shown,ex,keep:true,head:`틀린 것: ${ex.filter(x=>!x.ok).map(x=>x.lab).join(', ')} → ${right}`})};

/* 독해 */
const TX_INS=[
 ['7과 본문',['Vincent van Gogh was a Dutch artist.','He was not famous in his lifetime.','When he was 33, he moved to Paris.','He wanted to paint people, but models were too expensive.','He thought, "I don\'t have money for a model. What can I do?"','So, Van Gogh started to paint himself.','He painted 36 self-portraits.','They are all different.'],5,'모델 살 돈이 없어서(원인) → 자기 자신을 그렸어요(결과)'],
 ['7과 본문',['When she was 18, she was in a terrible bus accident.','She stayed in the hospital for a long time.','Kahlo said to herself, "I look weak. But I am stronger than anyone."','So, Kahlo started to paint herself.','She painted 55 self-portraits in her lifetime.','Look at her paintings.','Does she look strong?'],3,'강해지겠다고 다짐한 뒤 → 자신을 그리기 시작 → 55점의 자화상'],
 ['8과 본문',['Time passed and Nick graduated.','He forgot about frindle.','When he turned 21, he received a package from Mrs. Granger.','It had a pen, a letter, and a dictionary.','There was a note on the dictionary. "See page 541."','Nick couldn\'t believe his eyes.','On that page, he found the word frindle!'],3,'뒤 문장의 the dictionary가 앞에서 먼저 나와야 해요'],
 ['8과 본문',['"How do words get their meanings?','Why does the word dog mean a dog?','Why can\'t it mean a book?"','Mrs. Granger answered, "People give meanings to words."','Nick asked, "How?"','Mrs. Granger said, "You, me, and everyone in the country agreed on the meaning."','Nick thought, "Really? I didn\'t agree."'],3,'Nick의 질문에 대한 답 → 그 답에 Nick이 “How?”라고 되물어요'],
 ['8과 본문',['On the way home, Nick saw a pen on the street.','He picked up the pen.','He had an idea.','"From today, your new name is frindle."','The next day, he told his friends about his new word.','By the end of the week, all his classmates were using it.'],4,'펜에 새 이름을 붙인 뒤 → 친구들에게 그 새 단어를 알렸어요'],
 ['8과 대화',['Kate: Sounds exciting. I made a snowman with my brother.','Jiho: Cool! We made little snow ducks.','Kate: Really? I want to make snow ducks, too.','Jiho: Why don\'t we make them now?','Kate: Sure. Let\'s go!'],3,'눈 오리를 만들고 싶다 → 지금 만들자(제안) → 좋아'],
 ['7과 대화',['G: Josh, what do you think about English?','B: I think it\'s hard. What about you?','G: I think it\'s interesting.','B: Really? Why do you think so?','G: Because it\'s different from Korean.'],3,'이유를 묻는 말 다음에 Because ~ 대답이 와요'],
 ['8과 대화',['B: Suji, what did you do last weekend?','G: I went to a volleyball game.','B: Which teams played?','G: The Spikers played the Flyers.','B: Which team did you cheer for?','G: The Spikers. They\'re my favorite team.','B: I see. How was the game?'],4,'어느 팀을 응원했는지 물어야 The Spikers라는 대답이 맞아요']];
GEN.t_ins=()=>{const [src,S,r,why]=pick(TX_INS);const red=S.filter((_,i)=>i!==r);const g=r;const len=red.length;const s0=Math.max(1,Math.min(g-rint(0,4),len-4));
 const gaps=[s0,s0+1,s0+2,s0+3,s0+4];let out=red[0];for(let i=1;i<=len;i++){const gi=gaps.indexOf(i);if(gi>=0)out+=` (${NUMK[gi]})`;if(i<len)out+=(src.includes('대화')?'\n':' ')+red[i]}
 const right=NUMK[gaps.indexOf(g)];return wq('글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 알맞은 곳은?',NUMK.slice(),right,'t_ins',4,{keep:true,ctx:`[주어진 문장] ${S[r]}\n\n`+out,ex:[{s:right,ok:true,why}]})};
const TX_WO=[['He wanted to paint people, but models were too expensive.','그는 사람들을 그리기를 원했지만, 모델들은 너무 비쌌다.'],['Her right leg became weaker than her left leg.','그녀의 오른쪽 다리는 왼쪽 다리보다 더 약해졌다.'],['She stayed in the hospital for a long time.','그녀는 병원에 오랫동안 머물렀다.'],['Van Gogh and Kahlo painted themselves for different reasons.','반 고흐와 칼로는 다른 이유로 그들 자신을 그렸다.'],['But their paintings have one thing in common.','하지만 그들의 그림들은 한 가지 공통점을 가지고 있다.'],['They touch the hearts of many people.','그것들은 많은 사람들의 마음을 감동시킨다.'],['He told his friends about his new word.','그는 친구들에게 그의 새로운 단어에 대해 말했다.'],['You and your classmates should stop using it.','너와 너희 반 친구들은 그것을 사용하는 것을 멈춰야 한다.'],['I will send this letter to you some day.','나는 언젠가 이 편지를 너에게 보낼 것이다.'],['By the end of the week, all his classmates were using it.','그 주의 끝 무렵에, 그의 반 친구들 모두가 그것을 사용하고 있었다.'],['When he turned 21, he received a package from Mrs. Granger.','그가 21살이 되었을 때, 그는 Granger 선생님으로부터 소포를 받았다.'],['Students in other schools started using it.','다른 학교의 학생들이 그것을 사용하기 시작했다.'],['Mrs. Granger gave Nick a letter.','Granger 선생님은 Nick에게 편지를 주었다.'],['One is brighter than the other.','하나는 다른 하나보다 더 밝다.']];
const ORDN=['첫','두','세','네','다섯','여섯','일곱','여덟','아홉','열','열한','열두','열세','열네'];
GEN.t_word=()=>{const [en,ko]=pick(TX_WO);const ws0=en.replace(/[.,!?]/g,'').split(' ');const ws=ws0.map((w,i)=>i===0&&!/^(Van|Mrs|Nick|I)$/.test(w)?w.toLowerCase():w);const uniq=[...new Set(ws)];
 const n=rint(2,ws.length-1);const ans=ws[n];const oth=shuf(uniq.filter(w=>w!==ans)).slice(0,4);
 return single(`우리말과 같은 뜻이 되도록 단어를 배열할 때, ${ORDN[n]} 번째로 오는 단어는?`,R(ans,en),oth.map(w=>W(w,'그 자리에 오는 단어가 아니에요')),'t_word',{pt:4,ctx:`${ko}\n( ${shuf(ws).join(' / ')} )`})};
const TX_NQ={p7:[[['Where was Van Gogh from?','How old was Van Gogh when he moved to Paris?','Why did Van Gogh paint himself?','How many self-portraits did Van Gogh paint?','When was Kahlo in a bus accident?','How many self-portraits did Kahlo paint?','What happened to Kahlo\'s right leg?','What do their paintings have in common?'],['How much money did a model cost?','Which hospital did Kahlo stay in?','How many days did Kahlo stay in the hospital?','Where did Van Gogh live before he moved to Paris?','Who taught Kahlo how to paint?']],'7과 본문 (위대한 화가들의 얼굴)'],
 p8:[[['What grade was Nick in?','Where did Nick find the pen?','What was the new name of the pen?','Who did Nick tell about his new word?','How old was Nick when he received the package?','What was in the package?','On what page did Nick find the word frindle?','Who played the "bad guy"?'],['What color was the pen Nick picked up?','How many students were in Nick\'s class?','Where did Nick go after he graduated?','Why did Mrs. Granger become a teacher?','When did Mrs. Granger write the letter?']],'8과 본문 (Frindle)']};
GEN.t_nogo=()=>{const k=pick(['p7','p8']);const [[ok,ng],src]=TX_NQ[k];const a=pick(ng);
 return single(`${src}을 읽고 답할 수 없는 질문은?`,{s:a,ok:false,tag:'❌ 답할 수 없음',why:'본문에 나오지 않는 내용이에요'},shuf(ok).slice(0,4).map(s=>({s,ok:true,tag:'⭕ 답할 수 있음',why:'본문에 답이 있어요'})),'t_nogo',{pt:4})};
const TX_KO={p7:[['반 고흐는 네덜란드의 화가였다.','반 고흐는 33살에 파리로 이사했다.','반 고흐는 36점의 자화상을 그렸다.','칼로는 여섯 살 때 많이 아팠다.','칼로는 18살에 버스 사고를 당했다.','칼로는 일생 동안 55점의 자화상을 그렸다.','반 고흐는 살아 있는 동안 유명하지 않았다.','칼로의 오른쪽 다리가 왼쪽 다리보다 약해졌다.'],[['반 고흐는 55점의 자화상을 그렸다.','반 고흐는 36점, 55점은 칼로'],['칼로는 36점의 자화상을 그렸다.','칼로는 55점'],['반 고흐는 18살에 파리로 이사했다.','33살'],['칼로는 여섯 살 때 버스 사고를 당했다.','여섯 살에는 아팠고, 사고는 18살'],['칼로의 왼쪽 다리가 오른쪽 다리보다 약해졌다.','오른쪽 다리가 약해졌어요'],['반 고흐는 모델을 구할 돈이 충분했다.','모델을 구할 돈이 없었어요'],['반 고흐는 멕시코의 화가였다.','네덜란드 화가, 멕시코는 칼로'],['반 고흐는 살아 있는 동안 유명했다.','유명하지 않았어요']],'7과 본문'],
 p8:[['Nick은 5학년이었다.','Nick은 집에 오는 길에 펜을 주웠다.','Nick은 다음 날 친구들에게 새 단어를 알려 주었다.','그 주가 끝날 무렵 반 친구들 모두 frindle을 쓰고 있었다.','Nick은 21살 때 소포를 받았다.','사전 위의 쪽지에는 541쪽을 보라고 적혀 있었다.','Granger 선생님은 처음부터 Nick의 편이었다.'],[['Nick은 6학년이었다.','5학년(the fifth grade)'],['Nick은 교실에서 펜을 주웠다.','집에 오는 길에 거리에서'],['Nick은 선생님에게 먼저 새 단어를 알려 주었다.','친구들에게 먼저'],['Nick은 20살 때 소포를 받았다.','21살'],['쪽지에는 451쪽을 보라고 적혀 있었다.','541쪽'],['Granger 선생님은 편지를 그날 바로 Nick에게 주었다.','언젠가 보내겠다고 하고 21살 때 보냈어요'],['다른 학교 학생들은 frindle을 쓰지 않았다.','다른 학교 학생들도 쓰기 시작했어요'],['소포에는 펜과 사전만 들어 있었다.','펜, 편지, 사전']],'8과 본문']};
GEN.t_ko=()=>{const [T,F,src]=TX_KO[pick(['p7','p8'])];const f=pick(F);
 return single(`${src}의 내용과 일치하지 않는 것은?`,{s:f[0],ok:false,tag:'❌ 불일치',why:f[1]},shuf(T).slice(0,4).map(s=>({s,ok:true,tag:'⭕ 일치',why:'본문 내용과 같아요'})),'t_ko',{pt:4})};

TYPES.push(['t_that','that 쓰임 구별 (접속사 vs 지시형용사)','txt'],['t_like','like 쓰임 구별 (전치사 vs 동사)','txt'],['t_resp','대화 질문에 알맞은 대답','txt'],['t_vocab','본문 어휘 빈칸 (반의어 함정)','txt'],['t_flow','대화 ⓐ~ⓔ 중 어색한 것','txt'],['t_agree','공감 표현 바꿔 쓰기','txt'],['t_ask','의견 묻기 표현 모두 고르기','txt'],['t_sug','제안하기 표현','txt'],['t_def','영영풀이 오답 찾기','txt'],['t_err1','단일 어법 오답 (미끼 정문)','txt'],['t_count','본문 변형 틀린 개수 세기','txt'],['t_all','본문 변형 어색한 것 모두 고르기','txt'],['t_ins','문장 삽입','txt'],['t_word','단어 배열 후 N번째 단어','txt'],['t_nogo','답할 수 없는 질문','txt'],['t_ko','한국어 세부 내용 불일치','txt']);

/* ===== 지문 인용 고난도 (7·8과 본문) ===== */
const PR8={ctx:'On the way home, Nick saw a pen on the street. He picked ⓐ__it__ up. He had an idea. "From today, your new name is frindle." The next day, he told his friends about his new word. By the end of the week, all his classmates were using ⓑ__it__. Mrs. Granger said, "Frindle is not a real word. You and your classmates should stop using ⓒ__it__." … When he turned 21, he received a package from Mrs. Granger. ⓓ__It__ had a pen, a letter, and a dictionary. There was a note on the dictionary. "See page 541." On ⓔ__that page__, he found the word frindle!',
 R:[['ⓐ','the pen on the street','길에서 주운 펜'],['ⓑ','the word frindle','친구들이 쓰기 시작한 건 펜이 아니라 새 단어'],['ⓒ','the word frindle','선생님이 쓰지 말라고 한 건 단어'],['ⓓ','the package from Mrs. Granger','펜·편지·사전이 들어 있던 것 = 소포'],['ⓔ','page 541','쪽지에 적힌 쪽수']],
 F:[['ⓐ','the word frindle','줍는 건 물건(펜) — 단어는 줍지 못해요'],['ⓑ','the pen on the street','반 친구들이 쓴 건 펜이 아니라 단어 frindle'],['ⓒ','the pen on the street','선생님은 단어 frindle을 쓰지 말라고 했어요'],['ⓓ','the dictionary','사전은 소포 안에 든 물건 중 하나'],['ⓓ','the letter','편지도 소포 안의 물건'],['ⓔ','page 451','541쪽이에요']]};
const PR7={ctx:'Van Gogh had no money for a model, so he started to paint himself. He painted 36 self-portraits. ⓐ__They__ are all different. … When Kahlo was 18, she was in a terrible bus accident. Kahlo said to ⓑ__herself__, "I look weak. But I am stronger than anyone." … Van Gogh and Kahlo painted ⓒ__themselves__ for different reasons. But ⓓ__their__ paintings have one thing in common. ⓔ__They__ touch the hearts of many people.',
 R:[['ⓐ','Van Gogh\'s 36 self-portraits','반 고흐의 자화상 36점'],['ⓑ','Kahlo','칼로가 자기 자신에게'],['ⓒ','Van Gogh and Kahlo','두 화가 자신'],['ⓓ','Van Gogh and Kahlo','두 화가의 그림'],['ⓔ','their paintings','많은 사람의 마음을 감동시키는 것 = 그림']],
 F:[['ⓐ','models','모델은 돈이 없어 구하지 못했어요'],['ⓑ','the bus driver','칼로가 자기 자신에게 한 말'],['ⓔ','many people','감동시키는 주체는 그림, 사람들은 감동받는 쪽'],['ⓔ','Van Gogh and Kahlo','두 화가가 아니라 their paintings'],['ⓓ','many people','두 화가의 그림이에요']]};
GEN.t_ref=()=>{const P=pick([PR7,PR8]);const src=P===PR7?'7과 본문 변형':'8과 본문 변형';const f2s=x=>`${x[0]} – ${x[1]}`;
 if(rint(0,1)){const f=pick(P.F);const T=shuf(P.R.filter(r=>r[0]!==f[0])).slice(0,4);const items=shuf([{s:f2s(f),ok:false,tag:'❌ 알맞지 않음',why:f[2]},...T.map(r=>({s:f2s(r),ok:true,tag:'⭕ 알맞음',why:r[2]}))]).sort((a,b)=>CIRK.indexOf(a.s[0])-CIRK.indexOf(b.s[0]));
  return {q:'밑줄 친 ⓐ~ⓔ가 가리키는 대상으로 알맞지 않은 것은?',ctx:`[${src}]\n`+P.ctx,o:items.map(x=>x.s),a:f2s(f),ex:items,keep:true,type:'t_ref',pt:4}}
 const r=pick(P.R);const F=shuf(P.F.filter(f=>f[0]!==r[0])).slice(0,4);const items=[{s:f2s(r),ok:true,tag:'⭕ 알맞음',why:r[2]},...F.map(f=>({s:f2s(f),ok:false,tag:'❌ 알맞지 않음',why:f[2]}))].sort((a,b)=>CIRK.indexOf(a.s[0])-CIRK.indexOf(b.s[0]));
 if(items.length<5)return GEN.t_ref();
 return {q:'밑줄 친 ⓐ~ⓔ가 가리키는 대상으로 알맞은 것은?',ctx:`[${src}]\n`+P.ctx,o:items.map(x=>x.s),a:f2s(r),ex:items,keep:true,type:'t_ref',pt:4}};

const TX_SAME=[['I am stronger than anyone.','7과 본문 (칼로)',['I am the strongest person.','No one is stronger than me.'],[['No one is weaker than me.','“나보다 약한 사람이 없다” = 내가 가장 약하다 — 반대!'],['Anyone is stronger than me.','누구든 나보다 강하다 — 반대'],['I am weaker than anyone.','“누구보다 약하다” — 반대'],['I am not as strong as anyone.','누구만큼도 강하지 않다 — 반대'],['Someone is stronger than me.','나보다 강한 사람이 있다 — 반대']]],
 ['Her right leg became weaker than her left leg.','7과 본문 (칼로)',['Her left leg became stronger than her right leg.'],[['Her left leg became weaker than her right leg.','좌우가 바뀌었어요'],['Her right leg became stronger than her left leg.','약해진 건 오른쪽 다리'],['Her right leg became as strong as her left leg.','두 다리가 같아진 게 아니에요'],['Her left leg became weaker than her right leg was.','왼쪽이 약해진 게 아니에요']]],
 ['Kahlo painted more self-portraits than Van Gogh.','7과 본문 응용 (55점 vs 36점)',['Van Gogh painted fewer self-portraits than Kahlo.'],[['Van Gogh painted more self-portraits than Kahlo.','반 고흐가 더 적게 그렸어요 (36점)'],['Kahlo painted fewer self-portraits than Van Gogh.','칼로가 더 많이 (55점)'],['Van Gogh painted as many self-portraits as Kahlo.','같은 수가 아니에요'],['Kahlo didn\'t paint as many self-portraits as Van Gogh.','칼로가 더 많이 그렸어요']]],
 ['Models were too expensive for Van Gogh.','7과 본문 (반 고흐)',['Van Gogh didn\'t have enough money for a model.'],[['Models were cheap enough for Van Gogh.','비쌌어요 — 반대'],['Van Gogh had a lot of money for models.','돈이 없었어요'],['Van Gogh didn\'t want to paint people.','사람을 그리고 싶어 했어요'],['Models didn\'t want to work for Van Gogh.','모델이 거절한 게 아니라 돈 문제']]],
 ['By the end of the week, all his classmates were using frindle.','8과 본문',['By the end of the week, every classmate of his was using frindle.'],[['By the end of the week, none of his classmates were using frindle.','모두 쓰고 있었어요 — 반대'],['By the end of the week, only Nick was using frindle.','반 친구 모두가 썼어요'],['By the end of the week, some of his classmates stopped using frindle.','그만둔 게 아니에요'],['At the beginning of the week, all his classmates were using frindle.','주말(끝) 무렵이에요']]]];
GEN.t_same=()=>{const [s,src,T,F]=pick(TX_SAME);const t=pick(T);return single('다음 문장과 의미가 같은 것은?',{s:t,ok:true,tag:'⭕ 같은 의미',why:'비교 대상과 방향을 정확히 바꿨어요'},shuf(F).slice(0,4).map(f=>({s:f[0],ok:false,tag:'❌ 다른 의미',why:f[1]})),'t_same',{pt:4,ctx:`[${src}] ${s}`})};

const TX_CW=[{src:'7과 본문',parts:['Van Gogh was not ','famous',' in his lifetime. He wanted to paint people, but models were too ','expensive','. He thought, "I don\'t have money for a model." So, Van Gogh started to paint ','himself','. … Kahlo said to herself, "I look ','weak','. But I am stronger than anyone." … Van Gogh and Kahlo painted themselves for ','different',' reasons.'],
  sw:{1:['cheap','모델 살 돈이 없다고 했으니 모델은 비쌌어야(expensive) 해요'],3:['strong','뒤에 But(역접)으로 “누구보다 강하다”가 이어지니 앞은 약해 보인다(weak)여야 해요'],4:['the same','반 고흐는 돈이 없어서, 칼로는 강해지려고 — 이유가 서로 달라요(different)'],0:['famous','—']}},
 {src:'8과 본문',parts:['On the way home, Nick saw a pen on the street. He ','picked up',' the pen. … By the end of the week, ','all',' his classmates were using it. Mrs. Granger said, "You and your classmates should ','stop',' using it." … When he turned 21, he ','received',' a package from Mrs. Granger. Nick couldn\'t ','believe',' his eyes. On that page, he found the word frindle!'],
  sw:{1:['none of','바로 뒤에 선생님이 “반 친구들과 함께 쓰지 말라”고 했으니 모두(all) 쓰고 있었어요'],2:['start','선생님은 frindle이 진짜 단어가 아니라며 쓰지 말라고(stop) 했어요'],3:['sent','from Mrs. Granger(선생님으로부터) 소포를 받은(received) 거예요']}}];
GEN.t_cw=()=>{const P=pick(TX_CW);const keys=Object.keys(P.sw).map(Number).filter(k=>P.sw[k][1]!=='—');const k=pick(keys);const n=(P.parts.length-1)/2|0;let out='',ex=[],j=0;
 for(let i=0;i<P.parts.length;i++){if(i%2===0){out+=P.parts[i];continue}const lab=CIRK[j];const bad=j===k;const w=bad?P.sw[j][0]:P.parts[i];out+=`${lab}__${w}__`;ex.push({s:`${lab} ${w}`,ok:!bad,tag:bad?'❌ 문맥상 어색함':'⭕ 자연스러움',why:bad?P.sw[j][1]+` → ${P.parts[i]}`:'문맥에 맞아요'});j++}
 return {q:'밑줄 친 ⓐ~ⓔ 중 문맥상 낱말의 쓰임이 적절하지 않은 것은?',ctx:`[${P.src} 변형]\n`+out,o:ex.map(x=>x.s),a:ex[k].s,ex,keep:true,type:'t_cw',pt:4}};

const TX_DAT=[['Mrs. Granger','sent','a package','to','Nick',1],['Nick','told','his new word','to','his friends',1],['Nick','showed','the pen','to','his classmates',1],['Nick','bought','a new pen','for','his sister',1],['Jiho','made','snow ducks','for','Kate',1],['Nick','asked','a question','of','Mrs. Granger',1],['Mrs. Granger','gave','a dictionary','to','Nick',1],
 ['Mrs. Granger','explained','the meaning of words','to','the students',0],['Nick','said','something funny','to','Mrs. Granger',0],['Mrs. Granger','introduced','a new dictionary','to','the class',0],['Nick','suggested','a new name','to','his friends',0]];
GEN.t_dat=()=>{const [S,V,D,P,I,ok]=pick(TX_DAT);const NO='4형식으로 바꿀 수 없다';const right=ok?`${S} ${V} ${I} ${D}.`:NO;

 const wr=ok?[[NO,`${V}는 4형식이 가능한 수여동사예요`],[`${S} ${V} ${D} ${I}.`,'4형식은 간접목적어(사람)가 먼저'],[`${S} ${V} ${I} ${P} ${D}.`,'4형식에는 전치사를 쓰지 않아요'],[`${S} ${V} ${D} ${P === 'to'?'for':'to'} ${I}.`,'4형식이 아니에요 (전치사가 있는 3형식 형태)']]
  :[[`${S} ${V} ${I} ${D}.`,`${V}(say·explain·introduce·suggest)는 4형식으로 쓸 수 없어요 — 가장 흔한 함정!`],[`${S} ${V} ${D} ${I}.`,'어순도 틀리고 4형식 자체가 불가'],[`${S} ${V} ${I} ${P} ${D}.`,'전치사 위치도 틀렸어요'],[`${S} ${V} ${D} ${P === 'to'?'for':'to'} ${I}.`,'4형식이 아니에요 (전치사가 있는 3형식 형태)']];
 return single('다음 문장을 4형식으로 바르게 바꾼 것은?',{s:right,ok:true,tag:'⭕ 알맞음',why:ok?`4형식: 주어 + 동사 + 간접목적어(${I}) + 직접목적어(${D}) — 전치사 ${P} 삭제`:`${V}는 4형식 불가 동사 (say·explain·introduce·suggest)`},wr.map(w=>({s:w[0],ok:false,tag:'❌ 알맞지 않음',why:w[1]})),'t_dat',{pt:4,ctx:`${S} ${V} ${D} ${P} ${I}.`})};

const TX_INT=[['7과 본문','Kahlo said to herself, “I look weak. __But I am stronger than anyone.__”','스스로 마음을 다잡는 다짐(결심)',[['자신의 약함을 받아들이고 그림을 포기하겠다는 체념','바로 뒤에 자화상을 그리기 시작했어요'],['다른 사람들에게 자신이 강하다고 자랑하는 말','자기 자신에게(to herself) 한 말이에요'],['사고를 낸 버스 운전사를 원망하는 말','원망의 내용이 없어요'],['병원 생활이 지루하다는 불평','불평이 아니에요']]],
 ['7과 본문','He thought, “__I don\'t have money for a model. What can I do?__”','모델을 구할 수 없는 상황에서 방법을 찾으려는 고민',[['모델 일을 하고 싶다는 바람','반 고흐는 화가예요'],['돈이 많아 무엇을 할지 모르겠다는 기쁨','돈이 없다고 했어요'],['다른 화가에게 그림을 팔겠다는 결심','본문에 없는 내용'],['파리로 이사한 것을 후회하는 마음','후회하는 내용이 아니에요']]],
 ['8과 본문 (편지)','“I know that you\'re not happy. … But every good story needs a bad guy. __I played that role.__ I hope that you understand.”','자신이 일부러 악역을 맡았음을 밝히며 이해를 구함',[['Nick이 이야기 속 악당이었다고 꾸짖음','악역(bad guy)을 맡은 건 Granger 선생님 자신이에요'],['frindle이라는 단어가 정말 싫었다고 고백함','일부러 악역을 했다는 뜻 — 실제로는 Nick의 편'],['연극에서 맡은 배역을 자랑함','that role = 이야기 속 악역'],['Nick에게 다시는 새 단어를 만들지 말라고 경고함','이해를 구하는 편지예요']]],
 ['8과 본문','Mrs. Granger said, “Frindle is not a real word. __You and your classmates should stop using it.__”','frindle 사용을 그만두라는 지시(충고)',[['frindle을 더 많이 쓰라는 격려','stop using = 그만 쓰다'],['frindle이 사전에 실렸다는 축하','그건 나중 이야기예요'],['새 단어를 함께 만들자는 제안','그만두라는 말이에요'],['펜을 잃어버린 것에 대한 걱정','관계없어요']]],
 ['8과 본문','Mrs. Granger said, “You, me, and everyone in the country agreed on the meaning.” Nick thought, “__Really? I didn\'t agree.__”','선생님의 설명에 동의하지 않는 의문·반발',[['선생님의 설명에 완전히 동의함','I didn\'t agree — 동의하지 않았어요'],['단어의 뜻을 몰라 사전을 찾아보겠다는 다짐','본문에 없어요'],['선생님께 사과하는 마음','사과가 아니에요'],['친구들의 의견을 칭찬함','관계없어요']]]];
GEN.t_int=()=>{const [src,txt,a,F]=pick(TX_INT);return single('밑줄 친 말에 담긴 화자의 의도나 심정으로 가장 알맞은 것은?',{s:a,ok:true,tag:'⭕ 알맞음',why:'앞뒤 문맥과 맞아요'},F.map(f=>({s:f[0],ok:false,tag:'❌ 알맞지 않음',why:f[1]})),'t_int',{pt:4,ctx:`[${src}]\n`+txt})};
TYPES.push(['t_ref','대명사가 가리키는 대상 (it·they 함정)','txt'],['t_same','의미가 같은 문장 (비교급 함정)','txt'],['t_cw','문맥상 어색한 낱말 (반의어 함정)','txt'],['t_dat','4형식 바꾸기 (바꿀 수 없다 함정)','txt'],['t_int','인용 문장의 의도·심정 추론','txt']);

/* ===== 가주어 It · 진주어 that절 ===== */
const GZ=[['true','she likes cats','그녀가 고양이를 좋아한다는 것은 사실이다'],['important','you do your best','네가 최선을 다하는 것은 중요하다'],['strange','he is late again','그가 또 늦는 것은 이상하다'],['clear','he is honest','그가 정직하다는 것은 분명하다'],['surprising','Nick made a new word','Nick이 새 단어를 만들었다는 것은 놀랍다'],['sad','Van Gogh was poor','반 고흐가 가난했다는 것은 슬프다'],['amazing','Kahlo painted 55 self-portraits','칼로가 자화상을 55점 그렸다는 것은 놀랍다'],['interesting','frindle is in the dictionary','frindle이 사전에 있다는 것은 흥미롭다'],['certain','our team will win','우리 팀이 이길 것은 확실하다'],['lucky','we have a kind teacher','우리에게 친절한 선생님이 있다는 것은 운이 좋다'],['true','Mrs. Granger helped Nick','Granger 선생님이 Nick을 도왔다는 것은 사실이다'],['important','we use the same words','우리가 같은 단어를 쓰는 것은 중요하다']];
const gzS=x=>x[1].charAt(0).toUpperCase()+x[1].slice(1);
const GZOK=(t)=>({s:t,ok:true,tag:'⭕ 맞는 문장'}),GZNO=(t,why)=>({s:t,ok:false,tag:'❌ 틀린 문장',why});
GEN.g_itconv=()=>{const x=pick(GZ);const ok=`It is ${x[0]} that ${x[1]}.`;
 const W=[[`That is ${x[0]} it ${x[1]}.`,'가주어는 It, 진주어 앞은 that'],[`It is ${x[0]} what ${x[1]}.`,'진주어를 이끄는 건 what이 아니라 that'],[`This is ${x[0]} that ${x[1]}.`,'가주어는 This가 아니라 It'],[`It ${x[1]} is ${x[0]} that.`,'that절은 통째로 문장 뒤로 보내요'],[`It is that ${x[1]} ${x[0]}.`,'It is + 형용사 + that절 순서'],[`It is ${x[0]} that ${x[1]} is.`,'that절 뒤에 동사를 또 쓰지 않아요']];
 return single(`다음 문장을 가주어 It을 써서 바르게 바꾼 것은?`,Object.assign(GZOK(ok),{why:'It(가주어) + is + 형용사 + that절(진주어)'}),shuf(W).slice(0,4).map(w=>GZNO(w[0],w[1])),'g_itconv',{ctx:`That ${x[1]} is ${x[0]}.`})};
GEN.g_itrev=()=>{const x=pick(GZ);const ok=`That ${x[1]} is ${x[0]}.`;
 const W=[[`That ${x[1]} are ${x[0]}.`,'that절 주어는 단수 취급 → is'],[`${gzS(x)} is ${x[0]} that.`,'that은 절 맨 앞에 와요'],[`It ${x[1]} is ${x[0]}.`,'가주어 It을 지우고 That으로 시작해요'],[`What ${x[1]} is ${x[0]}.`,'that 대신 what ✗'],[`That is ${x[0]} ${x[1]}.`,'That + 주어 + 동사가 한 덩어리 주어']];
 return single('다음 문장을 that절이 주어 자리에 오도록 바르게 바꾼 것은?',Object.assign(GZOK(ok),{why:'That + 주어 + 동사 (단수 취급) + is + 형용사'}),shuf(W).slice(0,4).map(w=>GZNO(w[0],w[1])),'g_itrev',{ctx:`It is ${x[0]} that ${x[1]}.`})};
const ITPRON=[['I found a pen on the street. It was blue.','앞에 나온 a pen을 가리키는 대명사'],['Nick made a new word. It was frindle.','앞에 나온 a new word를 가리키는 대명사'],['Look at this painting. It is a self-portrait.','앞에 나온 this painting'],['I have a new dictionary. It is very thick.','앞에 나온 a new dictionary'],['Mrs. Granger sent a package. It had a letter inside.','앞에 나온 a package']];
GEN.g_itfunc=()=>{const odd=rint(0,1);const gz=shuf(GZ).slice(0,4).map(x=>({s:`It is ${x[0]} that ${x[1]}.`,why:'가주어 It (진주어 = that절, “그것”이라고 해석 ✗)'}));const pr=pick(ITPRON);
 if(odd){const items=shuf([{s:pr[0],ok:false,tag:'❌ 쓰임이 다름',why:pr[1]+' → “그것”으로 해석'},...gz.map(g=>({s:g.s,ok:true,tag:'⭕ 가주어',why:g.why}))]);return {q:'밑줄 친 It의 쓰임이 나머지 넷과 다른 것은? (각 문장의 It)',o:items.map(x=>x.s),a:pr[0],ex:items,keep:true,type:'g_itfunc'}}
 const g=gz[0];const ps=shuf(ITPRON).slice(0,4);const items=shuf([{s:g.s,ok:false,tag:'❌ 쓰임이 다름',why:g.why},...ps.map(p=>({s:p[0],ok:true,tag:'⭕ 대명사 it',why:p[1]}))]);return {q:'It의 쓰임이 나머지 넷과 다른 것은?',o:items.map(x=>x.s),a:g.s,ex:items,keep:true,type:'g_itfunc'}};
GEN.g_iterr=()=>{const xs=shuf(GZ).slice(0,5);const kinds=[x=>[`It is ${x[0]} what ${x[1]}.`,'what ✗ → that'],x=>[`This is ${x[0]} that ${x[1]}.`,'가주어는 It'],x=>[`That ${x[1]} are ${x[0]}.`,'that절 주어는 단수 → is'],x=>[`It are ${x[0]} that ${x[1]}.`,'가주어 It → is']];
 const k=pick(kinds);const bad=k(xs[0]);const goods=xs.slice(1).map((x,i)=>i%2?`That ${x[1]} is ${x[0]}.`:`It is ${x[0]} that ${x[1]}.`);
 return single('어법상 틀린 문장은?',GZNO(bad[0],bad[1]),goods.map(g=>Object.assign(GZOK(g),{why:g.startsWith('It')?'It + is + 형용사 + that절':'That절 주어 + is (단수)'})),'g_iterr')};
GEN.g_itko=()=>{const x=pick(GZ);const ok=`It is ${x[0]} that ${x[1]}.`;const oth=pick(GZ.filter(y=>y[0]!==x[0]));
 const W=[[`It is ${oth[0]} that ${x[1]}.`,`${oth[0]} ≠ 우리말의 형용사`],[`${gzS(x)} is ${x[0]}.`,'that 없이 문장 두 개를 붙일 수 없어요'],[`It is ${x[0]} what ${x[1]}.`,'what ✗'],[`That is ${x[0]} that ${x[1]}.`,'가주어는 That이 아니라 It'],[`It ${x[1]} that is ${x[0]}.`,'어순 ✗']];
 return single('다음 우리말을 가주어 It을 써서 바르게 영작한 것은?',Object.assign(GZOK(ok),{why:'It is + 형용사 + that + 주어 + 동사'}),shuf(W).slice(0,4).map(w=>GZNO(w[0],w[1])),'g_itko',{ctx:x[2]+'.'})};
GEN.g_itcnt=()=>{const xs=shuf(GZ).slice(0,5);const kinds=[x=>`It is ${x[0]} what ${x[1]}.`,x=>`This is ${x[0]} that ${x[1]}.`,x=>`That ${x[1]} are ${x[0]}.`,x=>`It are ${x[0]} that ${x[1]}.`];const nb=rint(1,3);
 const its=xs.map((x,i)=>i<nb?{s:pick(kinds)(x),bad:1}:{s:rint(0,1)?`It is ${x[0]} that ${x[1]}.`:`That ${x[1]} is ${x[0]}.`,bad:0});const L=shuf(its);const good=L.filter(x=>!x.bad).length;
 const opts=['1개','2개','3개','4개','5개'];const ans=good+'개';
 return {q:'다음 중 어법상 올바른 문장의 개수는?',ctx:L.map((x,i)=>`${'ⓐⓑⓒⓓⓔ'[i]} ${x.s}`).join('\n'),o:opts,a:ans,ex:L.map((x,i)=>({s:`${'ⓐⓑⓒⓓⓔ'[i]} ${x.s}`,ok:!x.bad,tag:x.bad?'❌ 틀린 문장':'⭕ 맞는 문장',why:x.bad?(x.s.includes(' what ')?'what ✗ → that':x.s.startsWith('This')?'가주어는 It':x.s.includes(' are ')?'단수 → is':'It → is'):'맞아요'})),keep:true,type:'g_itcnt'}};
['g_itconv','g_itrev','g_itfunc','g_iterr','g_itko','g_itcnt'].forEach(id=>{const f=GEN[id];GEN[id]=()=>Object.assign(f(),{pt:4})});
TYPES.push(['g_itconv','That절 주어 → 가주어 It 문장으로 바꾸기','08'],['g_itrev','가주어 It 문장 → That절 주어로 바꾸기','08'],['g_itfunc','It의 쓰임 구별 (가주어 vs 대명사)','08'],['g_iterr','가주어·진주어 어법상 틀린 문장','08'],['g_itko','우리말 → 가주어 It 영작','08'],['g_itcnt','가주어·진주어 올바른 문장 개수','08']);

function genQ(types){return GEN[pick(types)]()}

/* ===== 개념 ===== */
const TIPS={
 test:(t)=>`<div class="tip"><b>Test Point</b> ${t}</div>`,
 plus:(t)=>`<div class="tip" style="background:var(--priS);color:var(--priT)"><b>Plus Point</b> ${t}</div>`,
 top:(t)=>`<div class="tip" style="background:var(--okS);color:var(--ink)"><b>1등급 비법</b> ${t}</div>`
};
const NOTE=[
 {l:'08',t:'1. 수여동사',sum:['수여동사 = 목적어 두 개 → “~에게 …을 (해) 주다”','4형식 ↔ 3형식: 4형식은 전치사 ✗, 3형식은 직접목적어 + <b>to/for/of</b> + 간접목적어','say · explain · introduce · suggest는 <b>4형식 불가</b>'],
  body:`<p>수여동사는 목적어 두 개를 갖는 동사예요 (give, send, buy, make, tell, teach, write 등).</p>
  <div class="fx">4형식: 주어 + 수여동사 + <b>간접목적어(~에게)</b> + <b>직접목적어(…을)</b></div>
  <table><tbody>${[['I will send you this letter.','나는 너에게 이 편지를 보낼 거야.'],['My dad tells me fun stories.','아빠는 내게 재미있는 이야기를 해 주신다.'],['She made me hot chocolate.','그녀는 나에게 핫초코를 만들어 주었다.'],['Mr. Lee teaches us history.','이 선생님은 우리에게 역사를 가르치신다.'],['He bought his son a guitar.','그는 아들에게 기타를 사 주었다.']].map(r=>`<tr><td><b>${r[0]}</b></td><td class="mut">${r[1]}</td></tr>`).join('')}</tbody></table>
  <h3 style="margin-top:16px">① 4형식 → 3형식</h3>
  <div class="fx">[4형식] Julie sent <u>me</u> <u>a letter</u>.<br>[3형식] Julie sent <u>a letter</u> <b>to</b> <u>me</u>. (주어 + 수여동사 + 직접목적어 + 전치사 + 간접목적어)</div>
  ${TIPS.test('4형식 문장을 3형식으로, 또는 3형식 문장을 4형식으로 바꾸는 문제가 자주 나와요.')}
  <h3 style="margin-top:16px">② 동사에 따라 전치사가 달라요</h3>
  <table><thead><tr><th>전치사</th><th>뜻</th><th>동사</th></tr></thead><tbody>
  <tr><td><b>to</b></td><td>전달하는 행동</td><td>give, send, tell, teach, show, read, lend, hand, pass, sell, write</td></tr>
  <tr><td><b>for</b></td><td>위하는 행동</td><td>buy, make, cook, find, get</td></tr>
  <tr><td><b>of</b></td><td>요구나 부탁</td><td>ask, require</td></tr></tbody></table>
  <ul class="steps"><li>He gave me some flowers. → He gave some flowers <b>to</b> me.</li><li>My mom made me a cake. → My mom made a cake <b>for</b> me.</li><li>She asked me a favor. → She asked a favor <b>of</b> me.</li></ul>
  ${TIPS.test('3형식으로 바꿀 때 동사에 따라 전치사가 달라서, 이걸 묻는 문제가 자주 나와요.')}
  ${TIPS.plus('4형식이 안 되는 동사: <b>say, explain, introduce, suggest</b>는 3형식으로만 써요.<br>She introduced her friend <b>to</b> us. (O) / She introduced us her friend. (X)')}`},
 {l:'08',t:'2. 접속사 that',sum:['접속사 that + 주어 + 동사 → 명사절 (주어·목적어·보어 역할)','목적어 자리 that은 <b>생략 가능</b> / 주어 자리·지시대명사·지시형용사는 생략 ✗','주절이 과거면 that절도 과거 (진리는 현재) · that절 주어는 <b>단수</b>'],
  body:`<table><tbody>${[['I think (that) your red frindle is pretty.','나는 너의 빨간 frindle이 예쁘다고 생각한다.'],['I think (that) this book is interesting.','나는 이 책이 흥미롭다고 생각한다.'],['I think (that) it\'s a great idea.','나는 그것이 훌륭한 생각이라고 생각한다.'],['We know (that) the news is true.','우리는 그 소식이 사실이라는 것을 안다.'],['The boy believes (that) Santa is real.','그 소년은 산타가 진짜라고 믿는다.']].map(r=>`<tr><td><b>${r[0]}</b></td><td class="mut">${r[1]}</td></tr>`).join('')}</tbody></table>
  <h3 style="margin-top:16px">① that절의 역할</h3>
  <ul class="steps"><li><b>주어</b>: <u>That she is kind</u> is true. (그녀가 친절하다는 것은 사실이다.)</li><li><b>목적어</b>: I know <u>that she is honest</u>. (나는 그녀가 정직한 것을 안다.)</li><li><b>보어</b>: The problem is <u>that we don't have enough time</u>. (문제는 우리가 충분한 시간이 없다는 것이다.)</li></ul>
  ${TIPS.test('that이 절을 이끄는 접속사인지, 지시대명사나 지시형용사인지 구분하는 문제가 자주 나와요.')}
  <h3 style="margin-top:16px">② that절을 목적어로 쓰는 동사와 that 생략</h3>
  <p>think, believe, know, guess, imagine, agree, expect, realize, say, tell, report, hear, feel, worry, hope 뒤에서 “~하는 것을”. 이때 <b>that은 생략 가능</b>해요.</p>
  <ul class="steps"><li>I know (that) he is rich.</li><li>He said (that) the weather was nice.</li></ul>
  ${TIPS.top('주절이 <b>과거</b>면 that절 동사도 <b>과거</b>로 맞춰요. 단, 변하지 않는 사실이나 과학적 진리는 <b>현재</b>.<br>I heard that he <b>was</b> late. (시제 일치) / He said that the Earth <b>is</b> round. (과학적 진리)')}
  ${TIPS.plus('① 지시대명사(저것, 그것)·지시형용사(저 ~, 그 ~)로도 쓰여요: <b>That</b> is my book. / <b>That</b> book is mine.<br>② 가주어 It: That she likes cats is true. = <b>It</b> is true that she likes cats.<br>cf. that이 이끄는 명사절 주어는 <b>단수</b> 취급 (is).')}`},
 {l:'08',t:'3. 문제 풀이 요령 (예시 문제에서)',sum:['“생략할 수 있는 것 모두” → 동사 바로 뒤 목적어 자리 접속사 that만','“바르게 영작한 것 모두” → 4형식 + 3형식(맞는 전치사) 둘 다, that 있는 것 + 없는 것 둘 다','“어법상 틀린 것” 단골: 전치사, 4형식 불가 동사, 단수 is, 절의 주어 격'],
  body:`<ul class="steps">
  <li><b>14번 유형 (that 생략)</b>: I guess that ~, Everyone agreed that ~ 처럼 <b>목적어 자리</b>만 생략 가능. That ~ is true(주어), It is ~ that(진주어), She says that is ~(지시대명사)는 생략 ✗</li>
  <li><b>15번 유형 (ask)</b>: He asked me a small favor. (4형식) / He asked a small favor <b>of</b> me. (3형식) 둘 다 정답. asked to me ✗, asked of me a favor ✗</li>
  <li><b>16번 유형 (hear)</b>: I heard she moved ~ / I heard that she moved ~ 둘 다 정답. heard <b>her</b> moved ✗ (절의 주어는 주격), heard <b>of</b> she ✗, heard <b>when</b> ✗(뜻이 달라짐)</li>
  <li><b>18번 유형 (개수)</b>: that 뒤에 동사가 빠진 문장(that her angry ✗), 3형식인데 전치사 빠진 문장(tell the truth your parents ✗)을 찾아요</li>
  <li><b>19번 유형 (모두 고른 것)</b>: That Janet loves her dogs <b>are</b> ✗ → is / introduced the class a new student ✗ → 4형식 불가. They know that is not safe는 맞는 문장(that = 지시대명사 주어)</li></ul>`}
];

const NOTE7=[
 {l:'07',t:'1. 의견 말하기 (대화)',sum:['의견 묻기: <b>What</b> do you think about[of] ~? (How do you think ✗)','How do you <b>feel</b> about ~? / How do you <b>like</b> ~? / What\'s your opinion on ~?','의견 말하기: I think (that) ~ / In my opinion, ~ / In my view, ~ / I\'m not sure. / I have no idea.'],
  body:`<div class="fx">A: What do you think about the board game? (너는 보드게임에 대해 어떻게 생각하니?)<br>B: I think it's fun. (나는 그것이 재미있다고 생각해.)</div>
  <p><b>Study Point</b> 의견을 말할 때는 「I think + 주어 + 동사 ~」(나는 ~라고 생각해), 의견을 물을 때는 「What do you think about + 명사 ~?」(너는 ~에 대해 어떻게 생각하니?)</p>
  <h3 style="margin-top:14px">의견을 묻는 표현</h3><ul class="steps"><li>What do you think about[of] this dress?</li><li>How do you feel about this picture?</li><li>How do you like this song?</li><li>What's your opinion on this topic?</li></ul>
  <h3 style="margin-top:14px">의견을 말하는 표현</h3><ul class="steps"><li>I think that the school festival is fun.</li><li>In my opinion, we need more games.</li><li>In my view, the food was the best part.</li><li>I'm not sure. (잘 모르겠어.) / I have no idea. (전혀 모르겠어.)</li></ul>
  ${TIPS.test('「What do you think about + 명사?」에서 알맞은 의문사(What)를 고르는 문제나, about 대신 쓸 수 있는 단어(of)·동사를 묻는 문제가 자주 나와요.')}
  ${TIPS.plus('Check Up 함정: “What do you think about the singing contest?”에 “I think I can’t go to the contest.”는 의견이 아니라서 적절하지 않은 대답이에요.')}`},
 {l:'07',t:'2. 공감 표현하기 (대화)',sum:['I feel the same. = 나도 공감해 (the same = 상대방 의견과 똑같음)','공감: I feel the same way. / I think so, too. / I agree with you. / So do I! / Same here. / Me too.','반대: I don\'t think so. / I have a different opinion. / I don\'t agree with you. / I see it differently. / I\'m not sure about that.'],
  body:`<div class="fx">A: I think our school band is cool. (나는 우리 학교 밴드가 멋지다고 생각해.)<br>B: I feel the same. (나도 공감해.)</div>
  <p><b>Study Point</b> I feel the same.은 상대방의 의견에 동의·공감하는 표현이에요. the same은 상대방이 말한 의견이나 감정과 내 것이 똑같다는 뜻이에요.</p>
  <table><thead><tr><th>공감·동의</th><th>반대</th></tr></thead><tbody>${[["I feel the same way.","I don't think so."],["I think so, too.","I have a different opinion."],["I agree with you.","I don't agree with you."],["So do I! / Same here. / Me too.","I see it differently."],["","I'm not sure about that."]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table>
  ${TIPS.plus('Check Up: “I feel the same.”과 바꿔 쓸 수 있는 것 → I think so, too. / I agree with you. (I see it differently, I don’t think so, I don’t agree with you는 반대 표현)')}`},
 {l:'07',t:'3. 비교급',sum:['형용사[부사]의 비교급 + than + 비교 대상 = “~보다 더 …한[하게]”','+er / +r / y→ier / 자음 한 번 더 +er / more + 원급 / 불규칙(better, worse, more, less)','강조는 much, far, even, a lot, still (very ✗) · 비교 대상의 형태를 맞춰요'],
  body:`<table><tbody>${[['One is brighter than the other.','하나는 다른 하나보다 더 밝다.'],['An airplane is faster than a car.','비행기는 자동차보다 더 빠르다.'],['Nancy is busier than Tom.','Nancy는 Tom보다 더 바쁘다.'],['Busan is hotter than Sokcho.','부산은 속초보다 더 덥다.'],['The movie is more famous than the book.','그 영화는 그 책보다 더 유명하다.']].map(r=>`<tr><td><b>${r[0]}</b></td><td class="mut">${r[1]}</td></tr>`).join('')}</tbody></table>
  <h3 style="margin-top:14px">① 비교급 만들기</h3>
  <table><thead><tr><th>경우</th><th>방법</th><th>예</th></tr></thead><tbody>
  <tr><td>대부분</td><td>원급 + -er</td><td>tall – taller, long – longer</td></tr><tr><td>-e로 끝남</td><td>원급 + -r</td><td>wide – wider, large – larger</td></tr>
  <tr><td>자음 + y</td><td>y를 i로 + -er</td><td>busy – busier, easy – easier</td></tr><tr><td>단모음 + 단자음</td><td>끝 자음 한 번 더 + -er</td><td>big – bigger, hot – hotter</td></tr>
  <tr><td>-ful, -ous, -ive, -less, -ing / 3음절 이상 / -ly 부사</td><td>more + 원급</td><td>famous – more famous, difficult – more difficult, quickly – more quickly</td></tr>
  <tr><td>불규칙</td><td></td><td>good/well – better, bad – worse, many/much – more, little – less</td></tr></tbody></table>
  <h3 style="margin-top:14px">② 비교급 구문</h3><ul class="steps"><li>She is <b>taller than</b> her brother. = Her brother is <b>shorter than</b> her.</li><li>She is <b>more diligent than</b> other artists.</li></ul>
  ${TIPS.plus('① 비교급 강조 “훨씬”: <b>much, far, even, a lot, still</b> + 비교급 (very ✗)<br>This camera is <b>much</b> more expensive than mine. / This mountain is <b>far</b> higher than that one.<br>② 비교 대상의 형태를 맞춰요: <i>Reading</i> books is better than <i>playing</i> games. / <i>The weather</i> in Seoul is colder than <i>that</i> in Busan.')}`},
 {l:'07',t:'4. 접속사 when',sum:['when + 주어 + 동사 = “~할 때, ~하면” (시간 부사절)','부사절이 주절 앞에 오면 콤마(,) · 미래 일이라도 when절은 현재시제','의문사 When = “언제” (When is your birthday?) · while, as, before, after, until'],
  body:`<table><tbody>${[['When he was 33, he moved to Paris.','그가 33살이었을 때, 그는 파리로 이사했다.'],['When she was six years old, she was sick.','그녀가 6살이었을 때, 그녀는 아팠다.'],['When David met his friend, he smiled.','David가 친구를 만났을 때, 그는 미소 지었다.'],['I saw the sun when I woke up.','내가 일어났을 때, 나는 해를 봤다.']].map(r=>`<tr><td><b>${r[0]}</b></td><td class="mut">${r[1]}</td></tr>`).join('')}</tbody></table>
  <h3 style="margin-top:14px">① 부사절의 위치와 콤마</h3><ul class="steps"><li><u>When she was 20</u>, <u>a book changed her life.</u> (부사절이 앞 → 콤마)</li><li><u>She was sleeping</u> <u>when I called her.</u> (부사절이 뒤 → 콤마 없음)</li></ul>
  <h3 style="margin-top:14px">② 시간 부사절의 시제</h3><p>미래의 일이라도 <b>현재시제</b>를 써요.</p><ul class="steps"><li>When Semi <b>comes</b> back home, I will tell her the truth. (will come ✗)</li><li>When I <b>get</b> home, I will call you.</li></ul>
  ${TIPS.test('when이 접속사로 쓰였는지, 의문사로 쓰였는지 구분하는 문제가 자주 나와요. <b>When</b> is your birthday? (의문사)')}
  ${TIPS.plus('① 의문사 when “언제”: When is his birthday?<br>② 기타 시간 접속사: while(~하는 동안), as(~하면서, ~할 때), before(~하기 전에), after(~한 후에), until(~할 때까지)<br>Before you ride a bike, you should wear a helmet. / Please wait here until I come back.')}`}
];
/* ===== 상태 ===== */

/* ---------- 유형 목록 ---------- */
const TGRP=[['07','Lesson 07 (비교급 · when · 의견/공감 대화)'],['08','Lesson 08 (수여동사 · that)'],['mix','공통 (어법 종합)'],['txt','7·8과 본문·대화 기출형 (우리 학교 스타일)']];
const tyNo=id=>{const t=TYPES.find(x=>x[0]===id);if(!t)return '';const gi=TGRP.findIndex(g=>g[0]===t[2]);const k=TYPES.filter(x=>x[2]===t[2]).indexOf(t);return `${gi+1}-${String(k+1).padStart(2,'0')}`};
const TYX={open:new Set(),ex:{}};
function tyGen(id){const old=LES;LES=new Set(['07','08']);try{return GEN[id]()}finally{LES=old}}
function tyAns(q){if(Array.isArray(q.a))return q.a.join(' / ');return q.a}
function rTypes(){return `<div class="card"><h2>유형 목록</h2><div class="mut">시험에 나오는 유형을 Lesson별로 모았어요. 예시를 보고 ‘이 유형만 풀기’로 그 유형만 계속 풀 수 있어요.</div><div class="stat" style="margin-top:8px"><span>전체 <b>${TYPES.length}</b>개 유형</span></div></div>
 ${TGRP.map(([g,gl],gi)=>{const ts=TYPES.filter(t=>t[2]===g);return `<section class="card"><h3>${gi+1}. ${esc(gl)} <span class="mut" style="font-weight:500">(${ts.length}종)</span></h3>${ts.map(t=>{const op=TYX.open.has(t[0]);const q=TYX.ex[t[0]];return `<div style="padding:10px 0;border-top:1px solid var(--line)"><div style="display:flex;gap:10px"><b style="color:var(--priT);min-width:44px">${tyNo(t[0])}</b><div style="flex:1"><div style="font-weight:700">${esc(t[1])}</div>
 <div class="chips" style="margin-top:8px"><button class="chip${op?' on':''}" data-tyx="${t[0]}">${op?'예시 닫기':'예시 보기'}</button>${op?`<button class="chip" data-tyn="${t[0]}">다른 예시</button>`:''}<button class="chip" data-tyo="${t[0]}" style="background:var(--pri);color:#fff;border-color:var(--pri)">이 유형만 풀기</button></div>
 ${op&&q?`<div style="margin-top:10px;padding:12px;border-radius:12px;background:var(--bg)"><div style="font-weight:700">${esc(q.q)}</div>${q.ctx?`<div style="white-space:pre-line;margin-top:6px">${fmt(q.ctx)}</div>`:''}${q.o&&q.o.length?`<ol style="margin:8px 0 0 18px;padding:0">${q.o.map(o=>{const ok=Array.isArray(q.a)?q.a.includes(o):o===q.a;return `<li${ok?' style="color:var(--ok);font-weight:700"':''}>${fmt(o)}</li>`}).join('')}</ol>`:''}<div style="margin-top:8px;font-weight:700;color:var(--ok)">정답: ${fmt(tyAns(q))}</div></div>`:''}</div></div></div>`}).join('')}</section>`}).join('')}`}

const MEMSRC={p7:{n:"7과 본문 (위대한 화가들의 얼굴)",S:[[null, "Who is your favorite artist?", "당신이 가장 좋아하는 화가는 누구인가요?"], [null, "What does she or he look like?", "그녀나 그는 어떻게 생겼나요?"], [null, "Some artists painted self-portraits.", "몇몇 화가들은 자화상을 그렸습니다."], [null, "Why did they paint themselves? Let's find out.", "왜 그들은 그들 자신을 그렸을까요? 알아봅시다."], [null, "Vincent van Gogh was a Dutch artist.", "빈센트 반 고흐는 네덜란드의 화가였습니다."], [null, "He was not famous in his lifetime.", "그는 그의 일생 동안 유명하지 않았습니다."], [null, "When he was 33, he moved to Paris.", "그가 33살이었을 때, 그는 파리로 이사했습니다."], [null, "He wanted to paint people, but models were too expensive.", "그는 사람들을 그리기를 원했지만, 모델들은 너무 비쌌습니다."], [null, "He thought, \"I don't have money for a model.", "그는 생각했습니다, \"나는 모델을 구할 돈이 없어."], [null, "What can I do?\"", "내가 무엇을 할 수 있을까?\""], [null, "So, Van Gogh started to paint himself.", "그래서, 반 고흐는 그 자신을 그리기 시작했습니다."], [null, "He painted 36 self-portraits.", "그는 36점의 자화상을 그렸습니다."], [null, "They are all different.", "그것들은 모두 다릅니다."], [null, "Look at these two paintings.", "이 두 그림을 보아라."], [null, "One is brighter than the other.", "하나는 다른 하나보다 더 밝습니다."], [null, "Which one do you like?", "당신은 어느 것을 좋아하나요?"], [null, "Frida Kahlo was a Mexican artist.", "프리다 칼로는 멕시코의 화가였습니다."], [null, "When she was six years old, she was very sick.", "그녀가 여섯 살이었을 때, 그녀는 매우 아팠습니다."], [null, "Her right leg became weaker than her left leg.", "그녀의 오른쪽 다리는 그녀의 왼쪽 다리보다 더 약해졌습니다."], [null, "But she thought, \"I will get well.", "하지만 그녀는 생각했습니다, \"나는 회복할 거야."], [null, "I will help sick people like me.\"", "나는 나 같은 아픈 사람들을 도울 거야.\""], [null, "When she was 18, she was in a terrible bus accident.", "그녀가 열여덟 살이었을 때, 그녀는 끔찍한 버스 사고를 당했습니다."], [null, "She stayed in the hospital for a long time.", "그녀는 병원에 오랫동안 머물렀습니다."], [null, "Kahlo said to herself, \"I look weak.", "칼로는 혼잣말했습니다, \"나는 약해 보여."], [null, "But I am stronger than anyone.\"", "하지만 나는 누구보다 더 강해.\""], [null, "So, Kahlo started to paint herself.", "그래서, 칼로는 그녀 자신을 그리기 시작했습니다."], [null, "She painted 55 self-portraits in her lifetime.", "그녀는 일생 동안 55점의 자화상을 그렸습니다."], [null, "Look at her paintings.", "그녀의 그림들을 보아라."], [null, "Does she look strong?", "그녀는 강해 보이나요?"], [null, "Van Gogh and Kahlo painted themselves for different reasons.", "반 고흐와 칼로는 다른 이유로 그들 자신을 그렸습니다."], [null, "But their paintings have one thing in common.", "하지만 그들의 그림들은 한 가지 공통점을 가지고 있습니다."], [null, "They touch the hearts of many people.", "그것들은 많은 사람들의 마음을 감동시킵니다."]]},p8:{n:"8과 본문 (Frindle)",S:[[null, "Nick Allen was in the fifth grade.", "Nick Allen은 5학년이었습니다."], [null, "One day in English class, he asked his teacher.", "어느 날 영어 시간에, 그는 그의 선생님께 물었습니다."], [null, "\"How do words get their meanings?", "\"어떻게 단어들은 그들의 의미를 갖게 되나요?"], [null, "Why does the word dog mean a dog?", "왜 '개'라는 단어는 개를 의미하나요?"], [null, "Why can't it mean a book?\"", "왜 그것이 책을 의미할 수 없나요?\""], [null, "Mrs. Granger answered, \"People give meanings to words.\"", "Granger 선생님은 대답했습니다, \"사람들은 단어들에 의미를 부여한단다.\""], [null, "Nick asked, \"How?\"", "Nick이 물었습니다, \"어떻게요?\""], [null, "Mrs. Granger said, \"You, me, and everyone in the country agreed on the meaning.\"", "Granger 선생님은 말했습니다, \"너, 나, 그리고 나라에 있는 모든 사람이 그 의미에 동의했어.\""], [null, "Nick thought, \"Really? I didn't agree.\"", "Nick은 생각했습니다, \"정말? 나는 동의하지 않았는데.\""], [null, "On the way home, Nick saw a pen on the street.", "집에 오는 길에, Nick은 거리에서 펜 하나를 보았습니다."], [null, "He picked up the pen. He had an idea.", "그는 그 펜을 주웠습니다. 그는 한 가지 생각이 떠올랐습니다."], [null, "\"From today, your new name is frindle.\"", "\"오늘부터, 너의 새 이름은 'frindle'이야.\""], [null, "The next day, he told his friends about his new word.", "다음 날, 그는 그의 친구들에게 그의 새로운 단어에 대해 말했습니다."], [null, "By the end of the week, all his classmates were using it.", "그 주의 끝 무렵에, 그의 학급 친구들 모두가 그것을 사용하고 있었습니다."], [null, "\"Can I borrow your frindle?\"", "\"내가 너의 'frindle'을 빌려도 될까?\""], [null, "\"I think that your red frindle is pretty.\"", "\"나는 너의 빨간 'frindle'이 예쁘다고 생각해.\""], [null, "One day after class, Mrs. Granger called Nick.", "어느 날 수업 후, Granger 선생님은 Nick을 불렀습니다."], [null, "She said, \"Frindle is not a real word.", "그녀는 말했습니다, \"'Frindle'은 진짜 단어가 아니야."], [null, "You and your classmates should stop using it.\"", "너와 너희 반 친구들은 그것을 사용하는 것을 멈춰야 해.\""], [null, "Nick said, \"I know that you're not happy.", "Nick은 말했습니다, \"저는 선생님이 기분이 좋지 않으시다는 것을 알겠어요."], [null, "I'm really sorry, but it's too late. Everyone is using it now.\"", "정말 죄송해요, 하지만 너무 늦었어요. 모두가 이제 그것을 사용하고 있어요.\""], [null, "Mrs. Granger took out a letter.", "Granger 선생님은 편지 한 통을 꺼냈습니다."], [null, "She said, \"I wrote this letter for you.", "그녀는 말했습니다, \"나는 너를 위해 이 편지를 썼어."], [null, "But I'm not going to give it to you today.", "하지만 나는 오늘 그것을 너에게 주지 않을 거야."], [null, "I will send you this letter some day.\"", "나는 언젠가 너에게 이 편지를 보낼 거야.\""], [null, "The next morning, Mrs. Granger told the class.", "다음 날 아침, Granger 선생님은 학급에 말했습니다."], [null, "\"Stop using frindle! Frindle is not a real word.\"", "\"'frindle'을 사용하는 것을 멈추거라! 'Frindle'은 진짜 단어가 아니야.\""], [null, "But more and more students used it.", "하지만 점점 더 많은 학생들이 그것을 사용했습니다."], [null, "Students in other schools started using it.", "다른 학교의 학생들이 그것을 사용하는 것을 시작했습니다."], [null, "Soon, students in the whole country were using it.", "곧, 전국의 학생들이 그것을 사용하고 있었습니다."], [null, "Time passed and Nick graduated. He forgot about frindle.", "시간이 흘렀고 Nick은 졸업했습니다. 그는 'frindle'에 대해 잊었습니다."], [null, "When he turned 21, he received a package from Mrs. Granger.", "그가 21살이 되었을 때, 그는 Granger 선생님으로부터 소포 하나를 받았습니다."], [null, "It had a pen, a letter, and a dictionary.", "그것에는 펜 한 자루, 편지 한 통, 그리고 사전 하나가 있었습니다."], [null, "There was a note on the dictionary. \"See page 541.\"", "사전 위에 쪽지가 있었습니다. \"541쪽을 봐라.\""], [null, "Nick couldn't believe his eyes. On that page, he found the word frindle!", "Nick은 그의 눈을 믿을 수 없었습니다. 그 페이지에서, 그는 'frindle'이라는 단어를 발견했습니다!"], [null, "Dear Nick,", "Nick에게,"], [null, "Congratulations! Frindle is now a real word.", "축하한다! 'Frindle'은 이제 진짜 단어야."], [null, "I was on your side from the beginning!", "나는 처음부터 너의 편이었어!"], [null, "But every good story needs a \"bad guy.\"", "하지만 모든 좋은 이야기에는 '나쁜 사람(악역)'이 필요해."], [null, "I played that role. I hope that you understand...", "나는 그 역할을 했어. 나는 네가 이해해 주기를 바라..."]]},d7:{n:"7과 대화문",S:[["Topic 1 A-1|G", "The school festival is fun.", "학교 축제가 재미있다."], ["Topic 1 A-1|B", "I feel the same. Look at these photos.", "나도 같은 생각이야. 이 사진들을 봐."], ["Topic 1 A-1|G", "What do you think about them?", "그것들에 대해 어떻게 생각하니?"], ["Topic 1 A-1|B", "I think they're wonderful.", "나는 그것들이 멋지다고 생각해."], ["Topic 1 A-2|B", "I think our school band is cool.", "나는 우리 학교 밴드가 멋지다고 생각해."], ["Topic 1 A-2|G", "I feel the same.", "나도 같은 생각이야."], ["Topic 1 A-2|B", "What do you think about the singer?", "그 가수에 대해서는 어떻게 생각하니?"], ["Topic 1 A-2|G", "I think his voice is beautiful.", "나는 그의 목소리가 아름답다고 생각해."], ["Topic 1 A-3|G", "What do you think about the magic show?", "마술 쇼에 대해 어떻게 생각하니?"], ["Topic 1 A-3|B", "I think it's amazing.", "나는 그것이 놀랍다고 생각해."], ["Topic 1 A-3|G", "I feel the same. I think magic is so cool.", "나도 같은 생각이야. 나는 마술이 정말 멋지다고 생각해."], ["Topic 1 B|B", "Suyeon, you got a face painting.", "수연아, 너 페이스 페인팅을 받았구나."], ["Topic 1 B|G", "Yes, Minho. What do you think about it?", "응, 민호야. 그것에 대해 어떻게 생각하니?"], ["Topic 1 B|B", "I think it's cute. I like the cat.", "나는 그것이 귀엽다고 생각해. 나는 그 고양이가 마음에 들어."], ["Topic 1 B|G", "I feel the same.", "나도 같은 생각이야."], ["Topic 1 B|B", "I want to get a face painting, too.", "나도 페이스 페인팅을 받고 싶어."], ["Topic 1 B|G", "Sure. There are four designs.", "그래. 네 가지 디자인이 있어."], ["Topic 1 B|B", "Hmm, what do you think about this flower design?", "음, 이 꽃 디자인에 대해 어떻게 생각하니?"], ["Topic 1 B|G", "I think it's going to look great on you.", "나는 그것이 너에게 아주 잘 어울릴 것 같아."], ["Topic 1 B|B", "Okay. I'm going to get it.", "좋아. 나는 그것으로 할게."], ["Topic 1 C|A", "What do you think about the board game?", "그 보드게임에 대해 어떻게 생각하니?"], ["Topic 1 C|B", "I think it's fun.", "나는 그것이 재미있다고 생각해."], ["Topic 1 C|A", "I feel the same. I can enjoy it with my friends.", "나도 같은 생각이야. 나는 친구들과 그것을 즐길 수 있어."], ["Topic 2 A|Jiho", "Look at this picture. What do you think about it, Yena?", "이 그림을 봐. 그것에 대해 어떻게 생각하니, 예나야?"], ["Topic 2 A|Yena", "I like it. I think the duck is cute.", "나는 그게 마음에 들어. 나는 그 오리가 귀엽다고 생각해."], ["Topic 2 A|Jiho", "What about you, Andy?", "너는 어때, Andy?"], ["Topic 2 A|Andy", "I feel the same. The duck's eye is big.", "나도 같은 생각이야. 그 오리의 눈은 커."], ["Topic 2 A|Jiho", "Kate, what do you think?", "Kate, 너는 어떻게 생각하니?"], ["Topic 2 A|Kate", "I like it, too, but I don't see a duck. I only see a rabbit.", "나도 마음에 들지만, 나는 오리가 보이지 않아. 나는 토끼만 보여."], ["Topic 2 A|Andy", "Oh, now I can see the rabbit, too!", "오, 이제 나도 토끼가 보여!"], ["Topic 2 A|Yena", "That's interesting! We can see different things in the same picture.", "그것 참 흥미롭네! 우리는 같은 그림에서 서로 다른 것들을 볼 수 있구나."], ["Check Up A|B", "Look over there! What do you think about it?", "저쪽을 봐! 그것에 대해 어떻게 생각하니?"], ["Check Up A|G", "I think it's very useful. What about you?", "나는 그것이 매우 유용하다고 생각해. 너는 어때?"], ["Check Up A|B", "I feel the same. We can fly around the world on it.", "나도 같은 생각이야. 우리는 그것을 타고 전 세계를 날아다닐 수 있어."], ["Check Up B|G", "Josh, what do you think about English?", "Josh, 너는 영어에 대해 어떻게 생각하니?"], ["Check Up B|B", "I think it's hard. What about you?", "나는 그것이 어렵다고 생각해. 너는 어때?"], ["Check Up B|G", "I think it's interesting.", "나는 그것이 흥미롭다고 생각해."], ["Check Up B|B", "Really? Why do you think so?", "정말? 왜 그렇게 생각하니?"], ["Check Up B|G", "Because it's different from Korean.", "왜냐하면 그것은 한국어와 다르기 때문이야."]]},d8:{n:"8과 대화문",S:[["Topic 1 A-1|G", "Jack, what did you do on Saturday?", "Jack, 너는 토요일에 무엇을 했니?"], ["Topic 1 A-1|B", "I read the book Charlotte's Web.", "나는 '샬롯의 거미줄'이라는 책을 읽었어."], ["Topic 1 A-1|G", "How was it?", "그것은 어땠니?"], ["Topic 1 A-1|B", "It was great. The story was very touching.", "그것은 멋졌어. 이야기가 매우 감동적이었어."], ["Topic 1 A-2|B", "Hana, what did you do last weekend?", "하나야, 너는 지난 주말에 무엇을 했니?"], ["Topic 1 A-2|G", "I watched a movie with my sister.", "나는 여동생과 영화를 보았어."], ["Topic 1 A-2|B", "How was the movie?", "그 영화는 어땠니?"], ["Topic 1 A-2|G", "It was very sad. We cried a lot.", "그것은 매우 슬펐어. 우리는 많이 울었어."], ["Topic 1 A-3|G", "Inho, did you have a good weekend?", "인호야, 너는 좋은 주말을 보냈니?"], ["Topic 1 A-3|B", "Yes. I went ice skating with my friends. How about you?", "응. 나는 친구들과 아이스 스케이팅을 타러 갔어. 너는 어땠어?"], ["Topic 1 A-3|G", "I took a snowboarding lesson. It was really fun.", "나는 스노보드 강습을 받았어. 그것은 정말 재미있었어."], ["Topic 1 B|B", "Suji, what did you do last weekend?", "수지야, 너는 지난 주말에 무엇을 했니?"], ["Topic 1 B|G", "I went to a volleyball game.", "나는 배구 경기에 갔어."], ["Topic 1 B|B", "Which teams played?", "어느 팀들이 경기했니?"], ["Topic 1 B|G", "The Spikers played the Flyers.", "Spikers 팀이 Flyers 팀과 경기했어."], ["Topic 1 B|B", "Which team did you cheer for?", "너는 어느 팀을 응원했니?"], ["Topic 1 B|G", "The Spikers. They're my favorite team.", "Spikers 팀. 그들은 내가 가장 좋아하는 팀이야."], ["Topic 1 B|B", "I see. How was the game?", "그렇구나. 경기는 어땠니?"], ["Topic 1 B|G", "It was really exciting. The Spikers won. How was your weekend, Eddie?", "그것은 정말 신났어. Spikers 팀이 이겼어. 너의 주말은 어땠니, Eddie?"], ["Topic 1 B|B", "Great. I rode my bike in the park.", "좋았어. 나는 공원에서 자전거를 탔어."], ["Topic 1 B|G", "Sounds good.", "좋겠네."], ["Topic 2 A|Kate", "It snowed all day yesterday, Jiho.", "어제 하루 종일 눈이 내렸어, 지호야."], ["Topic 2 A|Jiho", "Yeah, Kate. The snow covered everything.", "응, Kate. 눈이 모든 것을 덮었어."], ["Topic 2 A|Kate", "It was beautiful. Did you go outside?", "그것은 아름다웠어. 너는 밖에 나갔니?"], ["Topic 2 A|Jiho", "Of course. I had a snowball fight with my friends.", "물론이지. 나는 친구들과 눈싸움을 했어."], ["Topic 2 A|Kate", "Sounds exciting. I made a snowman with my brother.", "신났겠다. 나는 남동생과 눈사람을 만들었어."], ["Topic 2 A|Jiho", "Cool! We made little snow ducks.", "멋지다! 우리는 작은 눈 오리들을 만들었어."], ["Topic 2 A|Kate", "Really? I want to make snow ducks, too.", "정말? 나도 눈 오리를 만들고 싶어."], ["Topic 2 A|Jiho", "Why don't we make them now?", "우리 지금 그것들을 만드는 게 어때?"], ["Topic 2 A|Kate", "Sure. Let's go!", "좋아. 가자!"], ["Topic 2 B|G", "Hi, I'm Yena. Look at this picture. It's my family camping trip. I had a barbecue. It was great. It's my favorite memory of this year.", "안녕, 나는 예나야. 이 사진을 봐. 그것은 나의 가족 캠핑 여행이야. 나는 바비큐를 먹었어. 그것은 멋졌어. 그것은 올해의 내가 가장 좋아하는 기억이야."], ["Check Up A|B", "Did you have a good weekend, Minji?", "너는 좋은 주말을 보냈니, 민지야?"], ["Check Up A|G", "Yes. I got some rest at home. How was your weekend, Tony?", "응. 나는 집에서 휴식을 좀 취했어. 너의 주말은 어땠니, Tony?"], ["Check Up A|B", "It was wonderful. I went shopping with my family.", "그것은 멋졌어. 나는 가족과 함께 쇼핑하러 갔어."], ["Check Up B|G", "Hey, Juho. What did you do last weekend?", "안녕, 주호야. 너는 지난 주말에 무엇을 했니?"], ["Check Up B|B", "I went to a rock festival.", "나는 록 페스티벌에 갔어."], ["Check Up B|G", "How was the festival?", "그 축제는 어땠니?"], ["Check Up B|B", "It was amazing. I saw my favorite band.", "그것은 놀라웠어. 나는 내가 가장 좋아하는 밴드를 보았어."], ["Check Up B|G", "Really? That's great!", "정말? 그것 참 멋지다!"]]}};
/* ===== 본문 외우기 ===== */
const MEMODES=[['read','읽으며 외우기'],['blank','빈칸 채우기'],['first','첫 글자 힌트'],['write','해석 보고 영작'],['order','문장 순서 맞추기']];
const MLV=[['1','쉬움 (1칸)'],['3','보통 (30%)'],['6','어려움 (60%)']];
const mNorm=s=>s.replace(/[’‘]/g,"'").replace(/[“”"]/g,'').replace(/[.,!?…:;]/g,' ').replace(/\s+/g,' ').trim().toLowerCase();
const mWords=s=>s.replace(/[’‘]/g,"'").split(/\s+/).filter(Boolean);
const mCore=w=>w.replace(/^[“”"'(]+|[“”"'.,!?…:;)]+$/g,'');
function mSentences(src){return MEMSRC[src].S.map(([h,e,k],i)=>({i,h,e,k,sp:h?h.split('|')[1]:'',grp:h?h.split('|')[0]:''}))}
function mBlanks(e,lv){const ws=mWords(e);const idx=ws.map((w,i)=>i).filter(i=>/[A-Za-z0-9]/.test(mCore(ws[i])));const big=shuf(idx.filter(i=>mCore(ws[i]).length>=3)),small=shuf(idx.filter(i=>mCore(ws[i]).length<3));const n=lv==='1'?1:Math.max(1,Math.round(idx.length*(lv==='3'?0.3:0.6)));return [...big,...small].slice(0,n).sort((x,y)=>x-y)}
function mFirst(e){return mWords(e).map(w=>{const c=mCore(w);if(!c)return w;const pre=w.slice(0,w.indexOf(c)),post=w.slice(w.indexOf(c)+c.length);return pre+c[0]+c.slice(1).replace(/[A-Za-z]/g,'_')+post}).join(' ')}
function mDiff(exp,got){const A=mNorm(exp).split(' '),B=mNorm(got).split(' ').filter(Boolean);const n=A.length,m=B.length;const L=Array.from({length:n+1},()=>Array(m+1).fill(0));for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=A[i]===B[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 const ok=new Set();let i=0,j=0;while(i<n&&j<m){if(A[i]===B[j]){ok.add(i);i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else j++}const ws=mWords(exp);return {html:ws.map((w,k)=>ok.has(k)?esc(w):`<b style="color:var(--bad);text-decoration:underline">${esc(w)}</b>`).join(' '),miss:n-ok.size,extra:m-ok.size}}
const MEM={src:'p7',mode:'read',lv:'3',hideK:false,hideE:false,rev:new Set(),q:[],i:0,ok:0,done:0,res:null,blanks:[],ord:null,wrong:[]};
function memStart(retry){const S=mSentences(MEM.src);MEM.q=retry?MEM.wrong.slice():S.map(s=>s.i);MEM.wrong=[];MEM.i=0;MEM.ok=0;MEM.done=0;MEM.res=null;MEM.blanks=[];MEM.ord=null;if(MEM.mode==='order')memOrd()}
function memOrd(){const S=mSentences(MEM.src);const st0=MEM.i;const seg=S.slice(st0,st0+5);MEM.ord={seg:seg.map(s=>s.i),pick:[],sh:shuf(seg.map(s=>s.i)),bad:0}}
function memCur(){const S=mSentences(MEM.src);return S[MEM.q[MEM.i]]}
function rMem(){const S=mSentences(MEM.src);const head=`<div class="card"><h2>본문 외우기</h2><div class="mut">7·8과 본문과 대화문을 문장 단위로 외워요. 영작은 대소문자·마침표·따옴표는 신경 쓰지 않고 채점해요.</div>
 <h3 style="margin-top:14px">어떤 글?</h3><div class="chips">${Object.entries(MEMSRC).map(([k,v])=>`<button class="chip${MEM.src===k?' on':''}" data-msrc="${k}">${esc(v.n)} (${v.S.length}문장)</button>`).join('')}</div>
 <h3 style="margin-top:14px">방법</h3><div class="chips">${MEMODES.map(([k,l])=>`<button class="chip${MEM.mode===k?' on':''}" data-mmode="${k}">${l}</button>`).join('')}</div>
 ${MEM.mode==='blank'?`<h3 style="margin-top:14px">빈칸 수</h3><div class="chips">${MLV.map(([k,l])=>`<button class="chip${MEM.lv===k?' on':''}" data-mlv="${k}">${l}</button>`).join('')}</div>`:''}</div>`;
 if(MEM.mode==='read'){return head+`<div class="card"><div class="row" style="margin-bottom:8px"><button class="chip${MEM.hideE?' on':''}" data-mhe="1">영어 가리기</button><button class="chip${MEM.hideK?' on':''}" data-mhk="1">해석 가리기</button><span class="mut" style="align-self:center">가린 문장은 눌러서 확인해요</span></div>
  ${S.map(s=>{const open=MEM.rev.has(s.i);const showE=!MEM.hideE||open,showK=!MEM.hideK||open;const g=s.grp&&(s.i===0||S[s.i-1].grp!==s.grp)?`<div class="tag" style="margin-top:10px">${esc(s.grp)}</div>`:'';return g+`<button class="memline" data-mrev="${s.i}" style="display:block;width:100%;text-align:left;background:none;border:0;border-top:1px solid var(--line);padding:9px 2px;color:inherit;font:inherit;cursor:pointer"><span class="mut" style="min-width:26px;display:inline-block">${s.sp?esc(s.sp)+':':(s.i+1)+'.'}</span> <span style="font-size:17px;font-weight:600">${showE?esc(s.e):'<span style="color:var(--mut)">▒▒▒ (눌러서 보기)</span>'}</span>${showK?`<div class="mut" style="margin-left:30px">${esc(s.k)}</div>`:''}</button>`}).join('')}</div>`}
 if(!MEM.q.length||MEM.q.length&&MEM.q.some(i=>i>=S.length))memStart();
 if(MEM.i>=MEM.q.length&&MEM.mode!=='order'||MEM.mode==='order'&&MEM.i>=S.length){const tot=MEM.done;return head+`<div class="card"><h2>끝!</h2><div style="font-size:22px;font-weight:800;margin:8px 0">${MEM.ok} / ${tot} ${MEM.mode==='order'?'묶음 (5문장씩) 한 번에 맞힘':'문장 맞힘'}</div><div class="row">${MEM.wrong.length&&MEM.mode!=='order'?`<button class="btn" data-mretry="1">틀린 문장만 다시 (${MEM.wrong.length})</button>`:''}<button class="btn ghost" data-mrestart="1">처음부터 다시</button></div></div>`}
 const bar=`<div class="stat"><span>${MEM.mode==='order'?Math.min(MEM.i+1,S.length)+'~'+Math.min(MEM.i+5,S.length):MEM.i+1} / ${MEM.mode==='order'?S.length:MEM.q.length}</span><span>맞힘 <b>${MEM.ok}</b></span></div>`;
 if(MEM.mode==='order'){const O=MEM.ord;const left=O.sh.filter(i=>!O.pick.includes(i));const fin=O.pick.length===O.seg.length;
  return head+`<div class="card">${bar}<h3 style="margin-top:10px">문장을 본문 순서대로 눌러요</h3>
  <div style="margin:8px 0">${O.pick.map((i,k)=>`<div style="padding:8px;border-radius:10px;background:var(--priS);margin-bottom:6px"><b>${k+1}.</b> ${esc(S[i].sp?S[i].sp+': ':'')}${esc(S[i].e)}</div>`).join('')}</div>
  ${fin?`<div style="font-weight:700;color:${O.bad?'var(--bad)':'var(--ok,#1a7f37)'}">${O.bad?`실수 ${O.bad}번 — 다시 한 번 읽어 봐요`:'완벽해요!'}</div><button class="btn" style="width:100%;margin-top:10px" data-monext="1">${MEM.i+5>=S.length?'결과 보기':'다음 5문장'}</button>`:left.map(i=>`<button class="chip" style="display:block;width:100%;text-align:left;margin-bottom:6px;min-height:46px;font-size:15px" data-mord="${i}">${esc(S[i].sp?S[i].sp+': ':'')}${esc(S[i].e)}</button>`).join('')}</div>`}
 const s=memCur();const R=MEM.res;const kline=`<div class="mut" style="margin-bottom:6px">${s.grp?esc(s.grp)+' · ':''}${s.sp?esc(s.sp)+' · ':''}${esc(s.k)}</div>`;
 if(MEM.mode==='blank'){if(!MEM.blanks.length)MEM.blanks=mBlanks(s.e,MEM.lv);const ws=mWords(s.e);let bi=0;
  const body=ws.map((w,k)=>{if(!MEM.blanks.includes(k))return esc(w);const c=mCore(w);const pre=w.slice(0,w.indexOf(c)),post=w.slice(w.indexOf(c)+c.length);const n=bi++;if(R){const ok=R.ok[n];return esc(pre)+`<b style="color:${ok?'var(--ok,#1a7f37)':'var(--bad)'}">${esc(c)}</b>${ok?'':`<s class="mut">${esc(R.got[n]||'—')}</s>`}`+esc(post)}return esc(pre)+`<input class="mblank" data-bi="${n}" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:${Math.max(3,c.length)*0.62+1.2}em;height:34px;font-size:17px;border:0;border-bottom:2px solid var(--pri);background:var(--priS);border-radius:6px;text-align:center;color:inherit">`+esc(post)}).join(' ');
  return head+`<div class="card">${bar}${kline}<div style="font-size:19px;line-height:2.1;margin:10px 0">${body}</div>${R?`<button class="btn" style="width:100%" data-mnext="1">다음 문장</button>`:`<button class="btn" style="width:100%" data-mchk="1">확인</button><button class="btn ghost" style="width:100%;margin-top:8px" data-mgive="1">모르겠어요</button>`}</div>`}
 const prompt=MEM.mode==='first'?`<div style="font-size:19px;font-weight:700;letter-spacing:.5px;margin:10px 0;font-family:ui-monospace,monospace">${esc(mFirst(s.e))}</div>`:'';
 return head+`<div class="card">${bar}${kline}${prompt}${R?`<div style="margin:10px 0;font-size:18px;line-height:1.7">${R.html}</div><div style="font-weight:700;color:${R.ok?'var(--ok,#1a7f37)':'var(--bad)'}">${R.ok?'정답이에요!':`빨간 단어를 놓쳤어요${R.got?` · 내가 쓴 답: ${esc(R.got)}`:''}`}</div><button class="btn" style="width:100%;margin-top:10px" data-mnext="1">다음 문장</button>`
  :`<textarea id="mwr" rows="3" class="inp" style="height:auto;font-size:17px;font-weight:500;padding:10px" placeholder="영어 문장을 써요" autocapitalize="off" spellcheck="false"></textarea><button class="btn" style="width:100%;margin-top:8px" data-mchk="1">확인</button><button class="btn ghost" style="width:100%;margin-top:8px" data-mgive="1">모르겠어요</button>`}</div>`}
function memCheck(give){const s=memCur();MEM.done++;
 if(MEM.mode==='blank'){const ws=mWords(s.e);const got=[...document.querySelectorAll('.mblank')].map(x=>x.value);const ok=MEM.blanks.map((k,n)=>!give&&mNorm(got[n]||'')===mNorm(mCore(ws[k])));MEM.res={ok,got};if(ok.every(Boolean))MEM.ok++;else MEM.wrong.push(s.i);return}
 const got=give?'':(document.getElementById('mwr')?.value||'');const d=mDiff(s.e,got);const ok=!give&&mNorm(got)===mNorm(s.e);MEM.res={ok,html:d.html,got};if(ok)MEM.ok++;else MEM.wrong.push(s.i)}
try{window.__MEM={MEM,memCur:()=>memCur(),mWords,mCore,mSentences}}catch(_){}
function memClick(d){
 if(d.msrc){MEM.src=d.msrc;MEM.rev=new Set();memStart();render();return true}
 if(d.mmode){MEM.mode=d.mmode;memStart();render();return true}
 if(d.mlv){MEM.lv=d.mlv;MEM.blanks=[];MEM.res=null;render();return true}
 if(d.mhe){MEM.hideE=!MEM.hideE;MEM.rev=new Set();render();return true}
 if(d.mhk){MEM.hideK=!MEM.hideK;MEM.rev=new Set();render();return true}
 if(d.mrev!==undefined){const i=+d.mrev;if(MEM.rev.has(i))MEM.rev.delete(i);else MEM.rev.add(i);render();return true}
 if(d.mchk){memCheck(false);render();return true}
 if(d.mgive){memCheck(true);render();return true}
 if(d.mnext){MEM.i++;MEM.res=null;MEM.blanks=[];render();const f=document.querySelector('.mblank,#mwr');if(f)f.focus();return true}
 if(d.mretry){memStart(true);render();return true}
 if(d.mrestart){memStart();render();return true}
 if(d.mord!==undefined){const O=MEM.ord;const i=+d.mord;const want=O.seg[O.pick.length];if(i===want){O.pick.push(i)}else{O.bad++;const b=document.querySelector(`[data-mord="${i}"]`);if(b){b.style.borderColor='var(--bad)';b.style.background='var(--badS,#fde8e8)'}return true}if(O.pick.length===O.seg.length){MEM.done++;if(!O.bad)MEM.ok++}render();return true}
 if(d.monext){MEM.i+=5;const S=mSentences(MEM.src);if(MEM.i<S.length)memOrd();render();return true}
 return false}

const TABS=[['note','개념 정리'],['mem','본문 외우기'],['game','빠른 게임'],['bank','문제은행'],['types','유형 목록']];
const st={tab:'note',open:0,
 bank:{view:'setup',lessons:new Set(['07','08']),types:new Set(TYPES.map(t=>t[0])),n:20,list:[],i:0,score:0,done:0,wrong:[],ans:null,sel:new Set(),built:[],fromNote:false},
 game:{mode:'prep',queue:[],cur:null,ans:null,ok:0,bad:0,total:0,run:false}};
let wrongNote=store.get('eg_wrong',[]);let solved=store.get('eg_solved',0);

/* ===== 렌더 ===== */
function renderTabs(){$('#tabs').innerHTML=TABS.map(([id,l])=>`<button class="tab${st.tab===id?' on':''}" data-tab="${id}">${l}</button>`).join('')}
function go(t){st.tab=t;try{history.replaceState(null,'','#'+t)}catch(e){}renderTabs();render();window.scrollTo(0,0)}
function render(){$('#main').innerHTML={note:rNote,mem:rMem,game:rGame,bank:rBank,types:rTypes}[st.tab]()}

const TRAPS=[
 ['의사소통 표현',[['의견 묻기','What do you think about ~? = How do you feel about ~? = What is your opinion about ~?','How do you think about ~? (✕) · What do you feel about ~? (✕) · Why do you think about ~? (✕)'],['공감하기','I feel the same. = I think so, too. = I agree with you. = Me, too.','I feel same. (the 빠짐 ✕) · I think so, either. (✕) · I agree to you. (✕) · I don\'t think so. (반대)'],['이유 묻기','Why do you think so? → Because + 주어 + 동사','How do you think so? (✕) · Because of it\'s ~ (✕, because of + 명사)'],['제안하기','Why don\'t we + 동사원형? = Let\'s + 동사원형 = How/What about + -ing?','Why don\'t we making (✕) · How about make (✕) · Why didn\'t we ~? (과거 → 이유 묻기, 제안 아님)'],['긍정 반응','Sounds good. / Sounds exciting. (That 생략) · I see. = I understand.','Sound good. (✕) · Sounds well. (✕) · Sounds excitingly. (✕)'],['과거 묻기','What did you do last weekend? · How was the movie?','What do you did ~? (✕) · What was the movie? (느낌을 물을 땐 How)']]],
 ['수일치',[['she or he','What does she or he look like?','What do she or he ~ (✕)'],['Everyone / every + 단수명사','Everyone is using it. · Every good story needs ~','Everyone are (✕) · every story need (✕)'],['복수 주어','All his classmates were ~ · Students in the whole country were ~','was (✕) — 바로 앞 country에 속지 말기']]],
 ['재귀대명사',[['주어 = 목적어','paint themselves / himself / herself · said to herself','paint them / him / her · said to her (✕)']]],
 ['감각동사 + 형용사',[['look, get','I look weak. · Does she look strong? · I will get well.','weakly, strongly (✕) · get healthily (✕)']]],
 ['동명사 목적어',[['stop -ing','stop using it (쓰는 것을 멈추다)','stop to use it (쓰기 위해 멈추다 → 뜻이 달라져서 오답)']]],
 ['수여동사',[['4형식 ↔ 3형식','People give words meanings. = People give meanings to words. · send you this letter = send this letter to you','give meanings for words (✕)'],['전치사','give, send, tell, show, teach → to · make, buy, cook, get, find → for · ask → of','send ~ for you (✕)'],['대명사 직접목적어','give it to you','give you it (✕) — 직접목적어가 대명사면 4형식 불가']]],
 ['비교급',[['둘 중 하나/나머지','One is brighter than the other.','the others (✕) · more bright (✕)'],['비교급 + than','became weaker than · stronger than anyone (= 최상급 의미)','more stronger (✕) · weak than (✕)'],['비교급 강조','much, even, still, far, a lot + 비교급','very + 비교급 (✕)']]],
 ['that · like 구별',[['that','접속사: think / know / hope that + 완전한 문장 (생략 가능)','지시형용사: On that page, that role (명사 꾸밈, 생략 불가)'],['like','전치사 (~처럼, ~같은): look like, sick people like me','동사 (좋아하다): Which one do you like? / I like the cat.']]],
 ['본문 숫자·인물 함정',[['7과','반 고흐: 네덜란드, 33살 파리, 자화상 36점, 살아서 유명하지 않음 · 칼로: 멕시코, 6살 아픔(오른쪽 다리), 18살 버스 사고, 자화상 55점','36 ↔ 55 바꾸기 · 6살 ↔ 18살 바꾸기 · 오른쪽 ↔ 왼쪽 · 화가 국적 바꾸기'],['8과','Nick: 5학년, 집에 오는 길 거리에서 펜, 다음 날 친구들에게, 주말 끝 무렵 반 전체 사용, 21살에 소포(펜·편지·사전), 541쪽','6학년 · 교실에서 · 선생님에게 먼저 · 20살 · 451쪽 · 펜과 사전만'],['답할 수 없는 질문','본문에 나온 것만 답할 수 있어요','red frindle은 친구가 말한 펜 → Nick이 주운 펜 색깔은 안 나옴 · 병원에 머문 기간은 “오랫동안”뿐']]],
 ['어휘 반의어 함정',[['짝','borrow 빌리다 ↔ lend 빌려주다 · expensive ↔ cheap · different ↔ same · real ↔ fake · received ↔ sent','Can I lend your frindle? (✕) · models were too cheap (✕)']]]];
function rTrap(){return `<div class="card"><h2>함정 총정리</h2><div class="mut">우리 학교 출제 스타일(3점 기본형 · 4점 변별 문항)에서 자주 노리는 함정만 모았어요. 왼쪽이 맞는 표현, 오른쪽이 오답으로 바꾸는 방식이에요.</div>
 <div class="row" style="margin-top:12px"><button class="btn" data-btxtgo="1">본문·대화 기출형 바로 풀기</button></div></div>
 ${TRAPS.map(([h,rows])=>`<section class="card concept"><h3>${h}</h3><table><thead><tr><th style="width:22%">구분</th><th>맞는 표현</th><th>함정 (오답)</th></tr></thead><tbody>${rows.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td style="color:var(--bad)">${esc(r[2])}</td></tr>`).join('')}</tbody></table></section>`).join('')}
 <section class="card concept"><h3>시험 구성 (총 33문항 객관식)</h3><table><tbody><tr><td><b>3점</b></td><td>어휘 빈칸, 대화문 응답, 밑줄 친 단어 쓰임 구별(that·like), 단순 내용 일치</td></tr><tr><td><b>4점</b></td><td>영영풀이 오답, 단일 어법 오답(1~2번 미끼 정문, 4~5번 비문), 틀린 개수 세기, 어색한 것 모두 고르기, 문장 삽입, 단어 배열 N번째, 답할 수 없는 질문, 세부 내용 불일치</td></tr></tbody></table></section>`}

function rNote(){
 const L=st.noteL||'07';const tabs=`<div class="chips" style="margin-bottom:12px"><button class="chip${L==='07'?' on':''}" data-nl="07">Lesson 07</button><button class="chip${L==='08'?' on':''}" data-nl="08">Lesson 08</button><button class="chip${L==='trap'?' on':''}" data-nl="trap">함정 총정리</button></div>`;if(L==='trap')return tabs+rTrap();const list=(L==='07'?NOTE7:NOTE).map((n,i)=>[n,i]);
 return `<div class="card"><h2>개념 정리</h2><div class="mut">교과서 사이드 팁(Test Point, Plus Point, 1등급 비법)까지 모두 넣었어요.</div>
 <div class="chips" style="margin-top:10px"><button class="chip${L==='07'?' on':''}" data-nl="07">Lesson 07 · 비교급 · when · 대화</button><button class="chip${L==='08'?' on':''}" data-nl="08">Lesson 08 · 수여동사 · that</button><button class="chip" data-nl="trap">함정 총정리</button></div>
 <div class="row" style="margin-top:12px"><button class="btn" data-tab="bank">바로 문제 풀기</button><button class="btn ghost" data-tab="game">빠른 게임</button></div></div>
 ${list.map(([n,i])=>`<section class="sum"><h3>${n.t} 핵심 3줄</h3><ol>${n.sum.map(x=>`<li>${x}</li>`).join('')}</ol></section>
 <button class="acc${st.open===i?' on':''}" data-acc="${i}"><span>${n.t} 자세히</span><span class="cnt">${st.open===i?'▲':'▼'}</span></button>${st.open===i?`<div class="accb pop"><section class="card concept">${n.body}</section></div>`:''}`).join('')}`;
}

/* 빠른 게임 */
const GV=[['give','to'],['send','to'],['tell','to'],['teach','to'],['show','to'],['read','to'],['lend','to'],['hand','to'],['pass','to'],['sell','to'],['write','to'],
 ['buy','for'],['make','for'],['cook','for'],['find','for'],['get','for'],['ask','of'],['require','of'],['say','x'],['explain','x'],['introduce','x'],['suggest','x']];
const GOPT={cmp:[['er','+ er'],['r','+ r'],['y','y → i + er'],['dbl','끝 자음 한 번 더 + er'],['more','more + 원급'],['irr','불규칙']],when:[['c','접속사 (~할 때)'],['q','의문사 (언제)']],dlg:[['ask','의견 묻기'],['say','의견 말하기'],['agr','공감 · 동의'],['dis','반대']],prep:[['to','to'],['for','for'],['of','of'],['x','4형식 불가']],that:[['obj','접속사 – 목적어절'],['subj','접속사 – 주어절'],['comp','접속사 – 보어절'],['pron','지시대명사'],['adj','지시형용사']],omit:[['y','생략 가능'],['n','생략 불가']]};
function gPool(){const G=st.game;const m=G.mode;
 if(m==='prep')return GV.map(v=>({p:v[0],a:v[1]}));
 if(m==='that')return TH.map(t=>({p:mark(t[0]),a:t[1]==='it'?'subj':t[1],k:t[1]}));
 if(m==='omit')return TH.map(t=>({p:mark(t[0]),a:t[1]==='obj'?'y':'n',k:t[1]}));
 if(m==='cmp')return CMP.map(x=>({p:x[0],a:x[2],why:`${x[0]} → ${x[1]} (${RK[x[2]]})`}));
 if(m==='when')return [...WC.map(x=>({p:markW(x[0]),a:'c',why:`접속사 when “~할 때” + 주어 + 동사 — ${x[1]}`})),...WQ.map(x=>({p:markW(x[0]),a:'q',why:`의문사 When “언제” — ${x[1]}`}))];
 return [...ASK.map(x=>({p:x,a:'ask',why:'상대방의 의견을 묻는 표현'})),...SAY.map(x=>({p:x,a:'say',why:'자신의 의견을 말하는 표현 (잘 모를 때 포함)'})),...AGR.map(x=>({p:x,a:'agr',why:'상대방 의견에 공감·동의하는 표현'})),...DIS.map(x=>({p:x,a:'dis',why:'상대방 의견에 동의하지 않는 표현'}))];}
function gStart(){const G=st.game;G.queue=shuf(gPool());G.total=G.queue.length;G.ok=0;G.bad=0;G.n=0;G.run=true;G.cur=G.queue.shift();G.ans=null}
function gNext(){const G=st.game;if(!G.queue.length&&G.inf){let q=shuf(gPool());if(G.cur&&q.length>1&&q[0].p===G.cur.p)q.push(q.shift());G.queue=q}G.cur=G.queue.shift()||null;G.ans=null}
function rGameMain(){
 const G=st.game;const modes=[['cmp','L07 비교급 규칙'],['when','L07 when 접속사/의문사'],['dlg','L07 대화 표현 분류'],['prep','L08 동사 → to / for / of'],['that','L08 that 쓰임 구별'],['omit','L08 that 생략 O / X']];
 const head=`<div class="card"><h2>빠른 게임</h2><div class="mut">눈에 익을 때까지 빠르게 반복해요. 틀린 건 조금 뒤에 다시 나와요.</div>
  <div class="chips" style="margin-top:10px">${modes.map(([m,l])=>`<button class="chip${G.mode===m?' on':''}" data-gm="${m}">${l}</button>`).join('')}</div>
  <div class="chips" style="margin-top:8px"><button class="chip${!G.inf?' on':''}" data-ginf="0">한 바퀴</button><button class="chip${G.inf?' on':''}" data-ginf="1">무한 (그만할 때까지)</button></div></div>`;
 const INTRO={
  prep:`<ul class="steps" style="margin:0"><li><b>4형식으로 쓸 수 있는 동사</b> → 3형식으로 바꿀 때 쓰는 전치사를 골라요<br><span class="mut">예: give → <b>to</b>, buy → <b>for</b>, ask → <b>of</b></span></li>
   <li><b>4형식으로 쓸 수 없는 동사</b> → <b>4형식 불가</b>를 골라요<br><span class="mut">예: say → <b>4형식 불가</b></span></li></ul>
   <div class="tip" style="margin-top:10px">say, explain, introduce, suggest도 3형식에서는 to를 쓰지만(She introduced her friend to us.), 이 게임에서는 <b>4형식 불가</b>를 골라요.</div>`,
  that:`<ul class="steps" style="margin:0"><li>that 뒤에 <b>주어 + 동사</b>가 오면 → 접속사. 그 절이 문장에서 어느 자리인지 골라요 (주어절 / 목적어절 / 보어절)</li><li>that 바로 뒤에 <b>명사</b> → 지시형용사 (예: <u>that</u> book)</li><li>that이 <b>혼자</b> “그것, 저것” → 지시대명사 (예: <u>That</u> is my book.)</li><li>가주어 It ~ that절은 주어절이에요</li></ul>`,
  cmp:`<ul class="steps" style="margin:0"><li>원급을 보고 비교급을 만드는 <b>규칙</b>을 골라요</li><li>대부분 <b>+er</b> (tall → taller) / -e로 끝나면 <b>+r</b> (wide → wider) / 자음+y는 <b>y→i+er</b> (busy → busier)</li><li>단모음+단자음은 <b>끝 자음 한 번 더 +er</b> (big → bigger) / 긴 단어·-ly 부사는 <b>more + 원급</b> (famous → more famous)</li><li>good·well → better, bad → worse, many·much → more, little → less는 <b>불규칙</b></li></ul>`,
  when:`<ul class="steps" style="margin:0"><li>when 뒤에 <b>주어 + 동사</b>, “~할 때” → <b>접속사</b> (When he was 33, he moved to Paris.)</li><li>“언제”라고 묻는 의문문 → <b>의문사</b> (When is your birthday?)</li></ul>`,
  dlg:`<ul class="steps" style="margin:0"><li><b>의견 묻기</b>: What do you think about ~? / How do you feel about ~? …</li><li><b>의견 말하기</b>: I think ~ / In my opinion, ~ / I'm not sure. …</li><li><b>공감·동의</b>: I feel the same. / I think so, too. / Me too. …</li><li><b>반대</b>: I don't think so. / I see it differently. …</li></ul>`,
  omit:`<ul class="steps" style="margin:0"><li>동사 바로 뒤 <b>목적어 자리 접속사 that</b> → 생략 ⭕ (예: I know (that) he is rich.)</li><li>문장 맨 앞 주어 자리, 가주어 It의 진주어, 지시대명사, 지시형용사 that → 생략 ❌</li></ul>`};
 if(!G.run&&G.intro)return head+`<div class="card pop"><h3>이렇게 풀어요</h3>${INTRO[G.mode]}<button class="btn" data-gstart="1" style="width:100%;margin-top:14px">알겠어요, 시작</button></div>`;
 if(!G.run)return head+`<div class="card" style="text-align:center"><div class="mut" style="margin-bottom:12px">${G.mode==='cmp'?'원급을 보고 비교급 만드는 규칙을 골라요.':G.mode==='when'?'밑줄 친 when이 접속사인지 의문사인지 골라요.':G.mode==='dlg'?'대화 표현이 어떤 기능인지 골라요.':G.mode==='prep'?'동사를 보고 전치사(to/for/of) 또는 4형식 불가를 골라요.':G.mode==='that'?'밑줄 친 that이 무슨 역할인지 골라요.':'밑줄 친 that을 생략할 수 있는지 골라요.'}</div><button class="btn" data-gintro="1" style="width:100%">시작</button></div>`;
 if(!G.cur)return head+`<div class="card pop" style="text-align:center"><div class="big">${G.total}개 완료!</div><div style="font-weight:700;margin:6px 0 14px">맞힘 ${G.ok}번 · 틀림 ${G.bad}번</div><button class="btn" data-gstart="1" style="width:100%">다시 하기</button></div>`;
 const c=G.cur,done=G.ans!==null,left=G.queue.length+(done?0:1);
 const why=c.why?c.why:G.mode==='prep'?(c.a==='x'?`${c.p}: 4형식으로 쓸 수 없는 동사라서 정답은 “4형식 불가”${G.ans==='to'?'. 3형식에서 쓰는 전치사는 to가 맞지만, 4형식으로 못 쓰는 동사는 4형식 불가를 골라요':''} (3형식: ${c.p} + 목적어 + to + 대상)`:`${c.p}는 4형식으로 쓸 수 있고, 3형식으로 바꿀 때 ${c.a} (${PREPN[c.a]})`):(TWHY[c.k]);
 return head+`<div class="card pop"><div class="stat">${G.inf?`<span>푼 문제 <b>${G.ok+G.bad}</b></span>`:`<span>남은 <b>${left}</b></span>`}<span>맞힘 <b>${G.ok}</b></span><span>틀림 <b>${G.bad}</b></span><button class="chip" style="margin-left:auto" data-gquit="1">그만하기</button></div>
  ${G.inf?'<div style="height:12px"></div>':`<div class="bar"><i style="width:${((G.total-left)/G.total*100).toFixed(1)}%"></i></div>`}
  <div style="text-align:center;font-size:${G.mode==='prep'||G.mode==='cmp'?'clamp(44px,12vw,64px)':'22px'};font-weight:900;margin:14px 0">${fmt(c.p)}</div>${G.mode==='prep'?'<div class="mut" style="text-align:center;margin:-6px 0 10px">4형식 가능 → 3형식 전치사 / 4형식 불가 → 4형식 불가</div>':''}
  <div class="opts">${GOPT[G.mode].map(([v,l],i)=>{let cl='';if(done){if(v===c.a)cl=' ok';else if(v===G.ans)cl=' bad'}return `<button class="opt${cl}" data-go="${v}"${done?' disabled':''}><span class="n">${i+1}</span><span>${l}</span></button>`}).join('')}</div>
  ${done?`<div class="exp ${G.ans===c.a?'ok':'bad'}"><b>${G.ans===c.a?'정답!':'아쉬워요'}</b><div>${esc(why)}</div></div><button class="btn" data-gnext="1" style="width:100%;margin-top:12px">다음</button>`:''}</div>`;
}

/* 동사 도감: [동사, 뜻, 전치사, 4형식 가능?, 4형식 예문, 3형식 예문] */
const DEX=[
['give','주다','to',1,'He gave me some flowers.','He gave some flowers to me.'],['send','보내다','to',1,'Julie sent me a letter.','Julie sent a letter to me.'],
['tell','말해 주다','to',1,'My dad told me a fun story.','My dad told a fun story to me.'],['teach','가르치다','to',1,'Mr. Lee taught us history.','Mr. Lee taught history to us.'],
['show','보여 주다','to',1,'She showed him her pictures.','She showed her pictures to him.'],['read','읽어 주다','to',1,'My mom read me a story.','My mom read a story to me.'],
['lend','빌려주다','to',1,'Tom lent his friend his bike.','Tom lent his bike to his friend.'],['hand','건네주다','to',1,'She handed the teacher her homework.','She handed her homework to the teacher.'],
['pass','건네주다','to',1,'He passed me the salt.','He passed the salt to me.'],['sell','팔다','to',1,'He sold his cousin his video game.','He sold his video game to his cousin.'],
['write','써 주다','to',1,'I wrote my grandma a Christmas card.','I wrote a Christmas card to my grandma.'],
['buy','사 주다','for',1,'He bought his son a guitar.','He bought a guitar for his son.'],['make','만들어 주다','for',1,'My mom made me a cake.','My mom made a cake for me.'],
['cook','요리해 주다','for',1,'Dad cooked us Korean food.','Dad cooked Korean food for us.'],['find','찾아 주다','for',1,'She found me a good seat.','She found a good seat for me.'],
['get','구해 주다','for',1,'He got his sister a new bag.','He got a new bag for his sister.'],
['ask','묻다, 부탁하다','of',1,'She asked me a favor.','She asked a favor of me.'],['require','요구하다','of',1,'',''],
['say','말하다','to',0,'She said me hello.','She said hello to me.'],['explain','설명하다','to',0,'He explained us the rule.','He explained the rule to us.'],
['introduce','소개하다','to',0,'She introduced us her friend.','She introduced her friend to us.'],['suggest','제안하다','to',0,'He suggested us a new plan.','He suggested a new plan to us.']];
let dexGot=new Set(store.get('eg_dex',[]));
function dexDetail(v){const x=DEX.find(y=>y[0]===v);if(!x)return '';
 return `<div class="card pop" style="border:2px solid ${x[3]?'var(--pri)':'var(--bad)'};margin:10px 0 0">
  <div style="font-size:26px;font-weight:900">${x[0]} <span class="mut" style="font-size:16px;font-weight:500">${x[1]}</span></div>
  <div style="margin-top:6px;font-size:17px">3형식 전치사: <b>${x[2]}</b> <span class="mut">(${PREPN[x[2]]})</span></div>
  <div style="margin-top:2px;font-size:17px;font-weight:900;color:${x[3]?'var(--ok)':'var(--bad)'}">${x[3]?'4형식 가능 동사':'4형식 불가 동사'}</div>
  ${x[4]?`<div class="exl">${x[3]?`<div class="exi g">4형식 ⭕ <b>${esc(x[4])}</b></div><div class="exi g">3형식 ⭕ <b>${esc(x[5])}</b></div>`:`<div class="exi r">4형식 ❌ <b>${esc(x[4])}</b></div><div class="exi g">3형식 ⭕ <b>${esc(x[5])}</b></div>`}</div>`:''}
  ${dexGot.has(x[0])?'<div class="tag" style="margin-top:8px">✓ 모은 동사</div>':'<div class="mut" style="margin-top:8px">빠른 게임에서 맞히면 도감에 ✓가 찍혀요</div>'}</div>`}
function rDex(){
 const G=st.game;const grp=[['to','to (전달)'],['for','for (위함)'],['of','of (부탁)']];
 const chip=x=>`<button class="chip${G.dex===x[0]?' on':''}" data-dex="${x[0]}" style="${x[3]?'':'border-color:var(--bad)'}">${dexGot.has(x[0])?'✓ ':''}${x[0]}</button>`;
 return `<section class="card"><h3>동사 도감 <span class="mut" style="font-weight:500">${DEX.filter(x=>dexGot.has(x[0])).length} / ${DEX.length}</span></h3>
  <div class="mut" style="margin:-6px 0 10px">동사를 누르면 전치사와 4형식 가능 여부가 나와요</div>
  <div style="font-weight:900;color:var(--bad);margin-bottom:6px">4형식 불가 동사</div>
  <div class="chips" style="padding:8px;border-radius:12px;background:var(--badS)">${DEX.filter(x=>!x[3]).map(chip).join('')}</div>
  ${grp.map(([p,l])=>`<div style="font-weight:700;margin:12px 0 6px">${l}</div><div class="chips">${DEX.filter(x=>x[3]&&x[2]===p).map(chip).join('')}</div>`).join('')}
  ${G.dex?dexDetail(G.dex):''}</section>`;
}
function rGame(){
 const main=rGameMain();
 if(st.game.mode!=='prep')return main;
 return `<div class="gwrap"><div>${main}</div><aside>${rDex()}</aside></div>`;
}

/* 문제은행 */
function bankStart(list){const B=st.bank;B.list=list;B.i=0;B.score=0;B.done=0;B.wrong=[];B.ans=null;B.sel=new Set();B.built=[];B.view='play';render();window.scrollTo(0,0)}
function curQ(){const B=st.bank;if(B.n===0&&!B.fromNote&&B.i>=B.list.length)B.list.push(genQ(actTypes()));return B.list[B.i]}
const visTypes=()=>TYPES.filter(t=>t[2]==='mix'||t[2]==='txt'||st.bank.lessons.has(t[2]));
const actTypes=()=>visTypes().filter(t=>st.bank.types.has(t[0])).map(t=>t[0]);
function rBank(){
 const B=st.bank;
 if(B.view==='setup')return `<div class="card"><h2>문제은행</h2><div class="mut">예시로 주신 14·15·16·18·19번 유형과 시험에 자주 나오는 유형으로 문제가 계속 새로 만들어져요. 영어는 많이 풀수록 늘어요.</div>
  <div class="stat" style="margin-top:8px"><span>지금까지 푼 문제 <b>${solved}</b></span><span>오답 노트 <b>${wrongNote.length}</b></span></div></div>
  <div class="card"><h3>범위</h3><div class="chips">${[['07','Lesson 07 (비교급 · when · 의견/공감 대화)'],['08','Lesson 08 (수여동사 · that)']].map(([l,t])=>`<button class="chip${B.lessons.has(l)?' on':''}" data-bl="${l}">${t}</button>`).join('')}</div>
  <h3 style="margin-top:16px">유형</h3><div class="chips"><button class="chip${actTypes().length===visTypes().length?' on':''}" data-ball="1">전체</button><button class="chip" data-btxt="1">본문·대화 기출형만</button></div>
  ${[['txt','7·8과 본문·대화 기출형 (우리 학교 스타일)'],['mix','공통 (어법 종합)'],['07','Lesson 07'],['08','Lesson 08']].filter(([g])=>g==='mix'||g==='txt'||B.lessons.has(g)).map(([g,gl])=>`<div class="mut" style="margin:10px 0 6px">${gl}</div><div class="chips">${TYPES.filter(t=>t[2]===g).map(([id,l])=>`<button class="chip${B.types.has(id)?' on':''}" data-bt="${id}">${l}</button>`).join('')}</div>`).join('')}
  <h3 style="margin-top:16px">문제 수</h3><div class="chips">${[[10,'10문제'],[20,'20문제'],[50,'50문제'],[0,'무한 (그만할 때까지)']].map(([n,l])=>`<button class="chip${B.n===n?' on':''}" data-bn="${n}">${l}</button>`).join('')}</div><div><input id="ncnt" type="number" inputmode="numeric" min="1" max="999" placeholder="직접 입력 (예: 35)" value="${[10,20,50,0].includes(B.n)?'':B.n}" style="margin-top:8px;width:200px;padding:9px 14px;border:1.5px solid var(--line);border-radius:999px;font-size:15px;background:var(--card,#fff);color:inherit"> <span class="mut">문제</span></div>
  <div class="row" style="margin-top:18px"><button class="btn" data-bstart="1"${actTypes().length?'':' disabled'}>시작하기 (${actTypes().length}개 유형)</button><button class="btn ghost" data-bwrong="1"${wrongNote.length?'':' disabled'}>오답 노트 풀기 (${wrongNote.length})</button></div>
  ${wrongNote.length?'<button class="chip" style="margin-top:10px" data-bclear="1">오답 노트 비우기</button>':''}</div>`;
 if(B.view==='play'){
  const q=curQ();const done=B.ans!==null;const tot=B.n===0&&!B.fromNote?'∞':B.list.length;
  let body='';
  if(q.order){
   const used=new Set(B.built);
   body=`<div class="card" style="margin:12px 0 0;border:1.5px dashed var(--line);min-height:60px;display:flex;flex-wrap:wrap;gap:6px;align-items:center">${B.built.length?B.built.map((wi,k)=>`<button class="chip on" data-bb="${k}"${done?' disabled':''}>${esc(q.words[wi])}</button>`).join(''):'<span class="mut">아래 단어를 순서대로 눌러요</span>'}</div>
   <div class="chips" style="margin-top:10px">${q.words.map((w,wi)=>`<button class="chip" data-bw="${wi}"${used.has(wi)||done?' disabled style="opacity:.3"':''}>${esc(w)}</button>`).join('')}</div>
   ${done?'':`<div class="row" style="margin-top:12px"><button class="btn gray" data-bbclr="1">다시 놓기</button><button class="btn" data-bsub="1"${B.built.length===q.words.length?'':' disabled'}>제출</button></div>`}`;
  }else if(q.input){
   body=`<div class="row" style="margin-top:12px"><input class="inp" id="binp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="영어 문장 쓰기" ${done?'disabled':''} value="${done?esc(B.ans):''}" style="flex:1 1 240px;font-size:17px">${done?'':'<button class="btn" data-bin="1">제출</button>'}</div>`;
  }else{
   const isA=o=>q.multi?q.a.includes(o):o===q.a;
   body=`<div class="opts">${q.o.map((o,i)=>{let cl='';if(done){if(isA(o))cl=' ok';else if(q.multi?B.ans.includes(o):o===B.ans)cl=' bad'}else if(q.multi&&B.sel.has(i))cl=' sel';
    return `<button class="opt${cl}" data-bo="${i}"${done?' disabled':''}><span class="n">${q.multi&&!done?(B.sel.has(i)?'✓':i+1):i+1}</span><span>${fmt(o)}</span></button>`}).join('')}</div>
   ${q.multi&&!done?`<button class="btn" data-bsub="1" style="width:100%;margin-top:12px"${B.sel.size?'':' disabled'}>제출 (${B.sel.size}개 고름)</button>`:''}`;
  }
  const right=done&&B.right;
  return `<div class="card pop"><div class="stat"><span>${B.i+1} / ${tot}</span><span>맞힘 <b>${B.score}</b></span><span>${tyNo(q.type)} ${esc((TYPES.find(t=>t[0]===q.type)||['',''])[1])}</span><button class="chip" style="margin-left:auto" data-bquit="1">그만하기</button></div>
   ${tot!=='∞'?`<div class="bar"><i style="width:${(B.i/B.list.length*100).toFixed(1)}%"></i></div>`:'<div style="height:12px"></div>'}
   <div class="q">${esc(q.q)}${q.multi?' <span class="tag">모두 고르기</span>':''}</div>
   ${q.ctx?`<div class="card" style="margin:12px 0 0;border:1px solid var(--line);white-space:pre-line;font-size:17px;line-height:1.7">${fmt(q.ctx)}</div>`:''}
   ${body}
   ${done?`<div class="exp ${right?'ok':'bad'}"><b>${right?'정답이에요!':'아쉬워요'}</b>${!right?`<div>정답: ${q.order?esc(q.a):q.multi?q.a.map(fmt).join(' / '):fmt(q.a)}</div>`:''}${expHTML(q)}</div>
   <button class="btn" style="width:100%;margin-top:12px" data-bnext="1">${B.n===0&&!B.fromNote||B.i+1<B.list.length?'다음 문제':'결과 보기'}</button>`:''}</div>`;
 }
 const tot=B.done,p=tot?Math.round(B.score/tot*100):0;
 return `<div class="card pop" style="text-align:center"><div class="mut">결과</div><div class="big">${B.score} / ${tot}</div><div style="font-size:18px;font-weight:700;margin-top:6px">${p>=90?'완벽해요!':p>=70?'좋아요! 틀린 것만 다시 보면 끝.':'괜찮아요. 많이 풀수록 늘어요.'}</div></div>
 <div class="row">${B.wrong.length?'<button class="btn" data-bretry="1">틀린 문제만 다시 풀기</button>':''}<button class="btn ghost" data-bnew="1">새로 풀기</button></div>`;
}
function expHTML(q){
 if(!q.ex)return `<div style="white-space:pre-line;margin-top:4px">${esc(q.e)}</div>`;
 const gram=/어법|문장|고친|고쳐/.test(q.q)&&!/대화|응답|대답/.test(q.q);const tagOf=x=>x.tag||(gram?(x.ok?'⭕ 맞는 문장':'❌ 틀린 문장'):(x.ok?'⭕ 알맞음':'❌ 알맞지 않음'));const AA=(Array.isArray(q.a)?q.a:String(q.a).split(', '));const isA=x=>AA.includes(x.s)||(x.lab&&AA.includes(x.lab))||(x.lab&&String(q.a).split(', ').includes(x.lab));
 return `${q.head?`<div style="margin-top:6px;font-weight:700">${esc(q.head)}</div>`:''}
 ${q.split?`<div style="margin-top:6px;font-size:14px">문장 성분: ${esc(q.split)}</div>`:''}
 <div class="exl">${q.ex.map(x=>`<div class="exi ${x.ok?'g':'r'}"><div>${isA(x)?'<span class="tag" style="background:var(--pri);color:#fff">정답</span> ':''}<span class="tag">${esc(tagOf(x))}</span>${x.lab&&!String(x.s).startsWith(x.lab)?esc(x.lab)+' ':''}<b>${fmt(x.s)}</b></div>${x.why?`<div>→ ${esc(x.why)}</div>`:''}${x.fix?`<div class="fix">✏️ ${esc(x.fix)}</div>`:''}</div>`).join('')}</div>
 ${q.extra?`<div style="margin-top:6px;font-size:14px">${esc(q.extra)}</div>`:''}
 ${q.rules&&q.rules.length?`<div class="rule"><b>핵심 규칙</b>${q.rules.map(r=>`<div>• ${esc(r)}</div>`).join('')}</div>`:''}`;
}
function bankAnswer(v){
 const B=st.bank;const q=curQ();if(B.ans!==null)return;
 let ok;if(q.order){B.ans=B.built.map(i=>q.words[i]).join(' ');ok=B.ans===q.a}
 else if(q.multi){B.ans=[...B.sel].map(i=>q.o[i]);ok=B.ans.length===q.a.length&&B.ans.every(x=>q.a.includes(x))}
 else if(q.input){B.ans=v;const nz=s=>s.toLowerCase().replace(/[.!?]/g,'').replace(/\s+/g,' ').trim();ok=nz(v)===nz(q.a)}
 else{B.ans=v;ok=v===q.a}
 B.right=ok;B.done++;solved++;store.set('eg_solved',solved);
 const key=q.q+'|'+(q.ctx||'')+'|'+JSON.stringify(q.a);
 if(ok){B.score++;if(B.fromNote){wrongNote=wrongNote.filter(w=>w.q+'|'+(w.ctx||'')+'|'+JSON.stringify(w.a)!==key);store.set('eg_wrong',wrongNote)}}
 else{B.wrong.push(q);if(!wrongNote.some(w=>w.q+'|'+(w.ctx||'')+'|'+JSON.stringify(w.a)===key)){wrongNote.push(q);if(wrongNote.length>200)wrongNote.shift();store.set('eg_wrong',wrongNote)}}
 render();
}
const reshuf=q=>q.order?{...q,words:shuf(q.words)}:(q.fixed||q.keep?q:{...q,o:shuf(q.o)});

/* ===== 이벤트 ===== */
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tab){go(d.tab);return}
 if(memClick(d))return;
 if(d.tyx){if(TYX.open.has(d.tyx))TYX.open.delete(d.tyx);else{TYX.open.add(d.tyx);if(!TYX.ex[d.tyx])TYX.ex[d.tyx]=tyGen(d.tyx)}render();return}
 if(d.tyn){TYX.ex[d.tyn]=tyGen(d.tyn);render();return}
 if(d.tyo){const t=TYPES.find(x=>x[0]===d.tyo);const B=st.bank;if(t[2]!=='mix')B.lessons.add(t[2]);else B.lessons=new Set(['07','08']);B.types=new Set([t[0]]);B.n=0;B.fromNote=false;LES=new Set(B.lessons);st.tab='bank';try{history.replaceState(null,'','#bank')}catch(_){}renderTabs();bankStart([genQ([t[0]])]);return}
 if(d.nl){st.noteL=d.nl;st.open=0;render();return}
 if(d.acc!==undefined){st.open=st.open===+d.acc?-1:+d.acc;render();return}
 const G=st.game;
 if(d.gm){G.mode=d.gm;G.run=false;G.intro=false;render();return}
 if(d.gintro){G.intro=true;render();return}
 if(d.gstart){G.intro=false;gStart();render();return}
 if(d.dex){G.dex=G.dex===d.dex?null:d.dex;render();return}
 if(d.go!==undefined){if(G.ans!==null)return;G.ans=d.go;if(G.ans===G.cur.a){G.ok++;if(G.mode==='prep'&&!dexGot.has(G.cur.p)){dexGot.add(G.cur.p);store.set('eg_dex',[...dexGot])}}else{G.bad++;G.queue.splice(Math.min(3,G.queue.length),0,G.cur)}render();return}
 if(d.gnext){G.n=(G.n||0)+1;gNext();render();return}
 if(d.ginf!==undefined){G.inf=d.ginf==='1';render();return}
 if(d.gquit){if(G.inf&&G.ok+G.bad>0){G.cur=null;G.queue=[];G.total=G.ok+G.bad}else G.run=false;render();return}
 const B=st.bank;
 if(d.ball){const v=visTypes().map(t=>t[0]);if(actTypes().length===v.length)v.forEach(id=>B.types.delete(id));else v.forEach(id=>B.types.add(id));render();return}
 if(d.bl){if(B.lessons.has(d.bl)){if(B.lessons.size>1)B.lessons.delete(d.bl)}else B.lessons.add(d.bl);render();return}
 if(d.bt){B.types.has(d.bt)?B.types.delete(d.bt):B.types.add(d.bt);render();return}
 if(d.bn!==undefined){B.n=+d.bn;render();return}
 if(d.bstart){B.fromNote=false;LES=new Set(B.lessons);const ts=actTypes();if(!ts.length)return;bankStart(B.n===0?[genQ(ts)]:Array.from({length:B.n},()=>genQ(ts)));return}
 if(d.bwrong){B.fromNote=true;bankStart(shuf(wrongNote).map(reshuf));return}
 if(d.bclear){wrongNote=[];store.set('eg_wrong',[]);render();return}
 if(d.bo!==undefined){const q=curQ();if(B.ans!==null)return;const i=+d.bo;if(q.multi){B.sel.has(i)?B.sel.delete(i):B.sel.add(i);render()}else bankAnswer(q.o[i]);return}
 if(d.bw!==undefined){B.built.push(+d.bw);render();return}
 if(d.bb!==undefined){B.built.splice(+d.bb,1);render();return}
 if(d.bbclr){B.built=[];render();return}
 if(d.btxtgo){const B=st.bank;B.types=new Set(TYPES.filter(t=>t[2]==='txt').map(t=>t[0]));go('bank');return}
 if(d.btxt){B.types=new Set(TYPES.filter(t=>t[2]==='txt').map(t=>t[0]));render();return}
 if(d.bsub){bankAnswer();return}
 if(d.bin){const v=($('#binp')?.value||'').trim();if(v)bankAnswer(v);return}
 if(d.bnext){B.ans=null;B.sel=new Set();B.built=[];B.i++;if(!(B.n===0&&!B.fromNote)&&B.i>=B.list.length)B.view='end';render();window.scrollTo(0,0);return}
 if(d.bquit){if(B.ans===null&&B.done===0){B.view='setup'}else B.view='end';render();return}
 if(d.bretry){B.fromNote=false;const w=B.wrong.map(reshuf);B.n=B.n===0?20:B.n;bankStart(shuf(w));return}
 if(d.bnew){B.view='setup';render();return}
});
document.addEventListener('input',e=>{if(e.target.id==='ncnt'){const v=parseInt(e.target.value,10);if(v>=1){st.bank.n=Math.min(v,999);document.querySelectorAll('[data-bn]').forEach(b=>b.classList.remove('on'))}}});
document.addEventListener('keydown',e=>{
 if(st.tab==='mem'&&e.key==='Enter'&&!e.shiftKey&&(e.target.classList?.contains('mblank')||e.target.id==='mwr')){e.preventDefault();const bs=[...document.querySelectorAll('.mblank')];const k=bs.indexOf(e.target);if(k>=0&&k<bs.length-1&&!bs[k+1].value){bs[k+1].focus();return}memCheck(false);render();return}
 if(st.tab==='mem'&&e.key==='Enter'&&MEM.res&&!(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')){const b=document.querySelector('[data-mnext]');if(b){e.preventDefault();b.click();return}}
 if(e.target.id==='binp'){if(e.key==='Enter'){e.preventDefault();$('[data-bin]')?.click()}return}
 if(st.tab!=='bank'||st.bank.view!=='play')return;const B=st.bank;const q=curQ();
 if(B.ans===null&&!q.order&&/^[1-5]$/.test(e.key)){$(`[data-bo="${+e.key-1}"]`)?.click()}
 else if(e.key==='Enter'){($('[data-bnext]')||$('[data-bsub]:not([disabled])'))?.click()}
});
/* ===== 뜻 비교: 바꿔 썼을 때 뜻이 같은가? (모든 보기는 문법적으로 맞는 문장) ===== */
const SM_OK=(s,why)=>({s,ok:true,tag:'⭕ 같은 뜻',why}),SM_NO=(s,why)=>({s,ok:false,tag:'❌ 뜻이 다름',why});
const DLG_T=[['the singer','his voice is beautiful'],['the movie','the story is really touching'],['the new library','it is quiet and clean'],['the school festival','it was so much fun'],['the magic show','it was amazing'],['this hat','it looks great on you'],['the board game','it is really exciting'],['the field trip','we learned a lot'],['the new teacher','she is very kind'],['the soccer game','our team played well']];
GEN.m_dlg=()=>{const [t,op]=pick(DLG_T);const ask=pick(['What do you think about','What do you think of','How do you feel about',"What's your opinion on"]);const k=rint(0,3);
 const base=[`B: ${ask} ${t}?`,`G: I think ${op}.`];
 if(k<=1){const u=pick(AGR);const ok=shuf(AGR.filter(v=>v!==u&&!(u.startsWith('I feel the same')&&v.startsWith('I feel the same')))).slice(0,4);const ng=pick(DIS.filter(v=>!v.startsWith("I'm not sure")));
  return single('다음 대화의 밑줄 친 부분과 바꿔 쓸 수 없는 것은?',SM_NO(ng,'반대하는 표현 → 바꾸면 뜻이 정반대가 돼요'),ok.map(v=>SM_OK(v,'공감·동의 표현 → 뜻이 같아요')),'m_dlg',{ctx:[...base,`B: __${u}__`].join('\n'),rules:[RULE.agr,RULE.dis]})}
 if(k===2){const DS=[...DIS.filter(v=>!v.startsWith("I'm not sure")),"I don't feel the same way."];const u=pick(DS);const ok=shuf(DS.filter(v=>v!==u)).slice(0,4);const ng=pick(AGR);
  return single('다음 대화의 밑줄 친 부분과 바꿔 쓸 수 없는 것은?',SM_NO(ng,'공감 표현 → 뒤에 반대 이유가 오니 뜻이 맞지 않아요'),ok.map(v=>SM_OK(v,'반대하는 표현 → 뜻이 같아요')),'m_dlg',{ctx:[...base,`B: __${u}__`].join('\n'),rules:[RULE.dis,RULE.agr]})}
 const askU=ask;const ok=['What do you think about','What do you think of','How do you feel about',"What's your opinion on",'How do you like'].filter(a=>a!==askU).slice(0,4).map(a=>SM_OK(`${a} ${t}?`,'의견을 묻는 표현 → 뜻이 같아요'));
 const ng=pick([[`What do you know about ${t}?`,'아는 것을 묻는 말 (의견 ✗)'],[`Do you know ${t}?`,'알고 있는지 묻는 말 (의견 ✗)'],[`When did you see ${t}?`,'언제 봤는지 묻는 말 (의견 ✗)']]);
 return single('다음 대화의 밑줄 친 부분과 바꿔 쓸 수 없는 것은?',SM_NO(ng[0],ng[1]),ok,'m_dlg',{ctx:[`B: __${ask} ${t}?__`,`G: I think ${op}.`].join('\n'),rules:[RULE.dlg]})};
const CMPP=[['tall','short','taller','shorter','키가 큰','person'],['old','young','older','younger','나이가 많은','person'],['fast','slow','faster','slower','빠른','person'],['heavy','light','heavier','lighter','무거운','thing'],['long','short','longer','shorter','긴','thing'],['big','small','bigger','smaller','큰','thing'],['expensive','cheap','more expensive','cheaper','비싼','thing']];
const CPEO=[['Tom','Jim'],['Mina','Sora'],['My brother','my sister'],['Jake','his cousin']],CTHG={heavy:[['This bag','that bag'],['My box','your box']],long:[['This river','that river'],['The red pencil','the blue pencil']],big:[['This box','that box'],['Our classroom','their classroom']],expensive:[['This watch','that watch'],['The red shoes','the blue shoes']]};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1),low=s=>/^(My|The|This|That|Our|Your|Their|His|Her)\b/.test(s)?s.charAt(0).toLowerCase()+s.slice(1):s;
GEN.m_cmp=()=>{const p=pick(CMPP);const [a,b]=pick(p[5]==='person'?CPEO:CTHG[p[0]]);const A=cap(a),B=cap(b),a2=low(a),b2=low(b);const be=/s$/.test(a.split(' ').pop())&&!/(Tom|Jim|class|glass)$/.test(a)?'are':'is';const be2=/shoes$/.test(b)?'are':'is';
 const other=pick(CMPP.filter(x=>x[5]===p[5]&&x[0]!==p[0]&&x[1]!==p[1]));
 const right=SM_OK(`${B} ${be2} ${p[3]} than ${a2}.`,`주어를 바꾸고 반대말(${p[1]})의 비교급을 쓰면 뜻이 같아요`);
 const W4=[SM_NO(`${B} ${be2} ${p[2]} than ${a2}.`,'주어만 바꾸고 형용사는 그대로 → 뜻이 반대'),SM_NO(`${A} ${be} ${p[3]} than ${b2}.`,'반대말만 쓰고 주어는 그대로 → 뜻이 반대'),SM_NO(`${A} ${be} not ${p[2]} than ${b2}.`,'not이 들어가서 뜻이 반대'),SM_NO(`${B} ${be2} ${other[3]} than ${a2}.`,`비교하는 내용이 달라요 (${other[1]} ≠ ${p[1]})`)];
 return single('다음 문장과 뜻이 같은 것은?',right,W4,'m_cmp',{ctx:`${A} ${be} ${p[2]} than ${b2}.`,rules:['A is 비교급 than B. = B is 반대말 비교급 than A. (주어와 형용사를 둘 다 바꿔야 같은 뜻)']})};
const SUBJ2O={He:'him',She:'her',I:'me',We:'us'},O2SUBJ={me:'I',us:'We',him:'He',her:'She'};
GEN.m_dat=()=>{const d=pick(DAT.filter(x=>O2SUBJ[x[2]]&&!/\b(his|her|my|their)\b/.test(x[3])&&!/\b(his|her|my)\b/i.test(x[0])));
 const [S,V,IO,DO,pr,,base]=d;const so=SUBJ2O[S]||low(S);const ns=O2SUBJ[IO];const sv=V;
 const right=SM_OK(`${S} ${V} ${DO} ${pr} ${IO}.`,`4형식 → 3형식: 직접목적어 + ${pr} + 간접목적어 (뜻은 같아요)`);
 const otherIO=pick(['him','her','us','me'].filter(x=>x!==IO&&x!==so));
 const W4=[SM_NO(`${ns} ${sv} ${so} ${DO}.`,'주는 사람과 받는 사람이 바뀌었어요'),SM_NO(`${ns} ${sv} ${DO} ${pr} ${so}.`,'형식은 바꿨지만 주는 사람과 받는 사람이 바뀌었어요'),SM_NO(`${S} will ${base} ${IO} ${DO}.`,'과거(했다)가 미래(할 것이다)로 바뀌었어요'),SM_NO(`${S} ${V} ${DO} ${pr} ${otherIO}.`,`받는 사람이 ${IO}가 아니라 ${otherIO}로 바뀌었어요`)];
 return single('다음 문장과 뜻이 같은 것은?',right,W4,'m_dat',{ctx:`${S} ${V} ${IO} ${DO}.`})};
const ITNEAR=[['surprising','amazing'],['true','certain','clear']];
GEN.m_it=()=>{const x=pick(GZ);const near=ITNEAR.find(g=>g.includes(x[0]))||[x[0]];const adjs=shuf([...new Set(GZ.map(g=>g[0]))].filter(a=>!near.includes(a)));const c=x[1];
 const art=a=>/^[aeiou]/.test(a)?'an':'a';
 if(rint(0,1)){const right=SM_OK(`It is ${x[0]} that ${c}.`,'That절 주어 → 가주어 It + 진주어 that절 (뜻은 같아요)');
  const W4=[SM_NO(`It is not ${x[0]} that ${c}.`,'not이 들어가서 뜻이 반대'),SM_NO(`It is ${adjs[0]} that ${c}.`,`${x[0]} ≠ ${adjs[0]} → 뜻이 달라요`),SM_NO(`It is ${adjs[1]} that ${c}.`,`${x[0]} ≠ ${adjs[1]} → 뜻이 달라요`),SM_NO(`Is it ${x[0]} that ${c}?`,'평서문이 의문문(~이니?)으로 바뀌었어요')];
  return single('다음 문장과 뜻이 같은 것은?',right,W4,'m_it',{ctx:`That ${c} is ${x[0]}.`,pt:4})}
 const right=SM_OK(`That ${c} is ${x[0]}.`,'가주어 It 대신 that절을 주어 자리로 → 뜻은 같아요');
 const W4=[SM_NO(`That ${c} is not ${x[0]}.`,'not이 들어가서 뜻이 반대'),SM_NO(`That ${c} is ${adjs[0]}.`,`${x[0]} ≠ ${adjs[0]}`),SM_NO(`That ${c} is ${adjs[1]}.`,`${x[0]} ≠ ${adjs[1]}`),SM_NO(`That ${c} is ${adjs[2]}.`,`${x[0]} ≠ ${adjs[2]}`)];
 return single('다음 문장과 뜻이 같은 것은?',right,W4,'m_it',{ctx:`It is ${x[0]} that ${c}.`,pt:4})};
TYPES.push(['m_dlg','뜻 비교 · 대화: 바꿔 쓸 수 없는 것','07'],['m_cmp','뜻 비교 · 비교급: 뜻이 같은 문장','07'],['m_dat','뜻 비교 · 수여동사: 뜻이 같은 문장','08'],['m_it','뜻 비교 · 가주어 It: 뜻이 같은 문장','08']);

const h0=location.hash.slice(1);if(TABS.some(t=>t[0]===h0))st.tab=h0;
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(TABS.some(t=>t[0]===h)&&h!==st.tab){st.tab=h;renderTabs();render()}});
renderTabs();render();
window.__GEN=GEN;
}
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
