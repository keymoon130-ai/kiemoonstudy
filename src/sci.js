/* ===== 과학: 압력·기체 / 지구의 운동·별 / 달 / 일식·월식 ===== */
const ZOD=['궁수자리','염소자리','물병자리','물고기자리','양자리','황소자리','쌍둥이자리','게자리','사자자리','처녀자리','천칭자리','전갈자리'];
const zSun=m=>ZOD[(m-1)%12];           // m월 태양이 지나는 별자리
const zMid=m=>ZOD[(m-1+6)%12];         // m월 한밤중 남쪽 하늘 별자리
const KL='ㄱㄴㄷㄹㅁㅂㅅㅇ'.split('');
const PH=[[0,'삭','음력 1일','보이지 않음 (태양과 같은 방향)','태양과 함께 뜨고 져서 밤에 볼 수 없음'],
 [45,'초승달','음력 2~3일','오른쪽이 가늘게 빛남','해가 진 직후 서쪽 하늘'],
 [90,'상현달','음력 7~8일','오른쪽 반이 빛남','해가 진 직후 남쪽 하늘 (한밤중 서쪽으로 짐)'],
 [180,'보름달(망)','음력 15일','둥근 달','해가 진 직후 동쪽 하늘 → 한밤중 남쪽 → 새벽 서쪽 (밤새 보임)'],
 [270,'하현달','음력 22~23일','왼쪽 반이 빛남','한밤중 동쪽에서 떠서 해 뜰 무렵 남쪽 하늘'],
 [315,'그믐달','음력 27~28일','왼쪽이 가늘게 빛남','해 뜨기 직전 동쪽 하늘']];
const PHN=PH.map(p=>p[1]);

/* ---------- 그림 ---------- */
function moonIcon(a,size){size=size||64;const r=size/2-3,c=size/2;
 if(a%360===0)return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${c}" cy="${c}" r="${r}" fill="#2a2f38" stroke="var(--mut)" stroke-dasharray="3 3"/></svg>`;
 const wan=a>180,b=wan?360-a:a,cs=Math.cos(b*Math.PI/180),rx=Math.abs(cs)*r;
 const d=`M${c} ${c-r} A${r} ${r} 0 0 1 ${c} ${c+r} A${rx.toFixed(2)} ${r} 0 0 ${cs>0?0:1} ${c} ${c-r}Z`;
 return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${c}" cy="${c}" r="${r}" fill="#2a2f38"/><path d="${d}" fill="#F5C451" ${wan?`transform="translate(${size} 0) scale(-1 1)"`:''}/></svg>`;
}
function orbitFig(marks){ /* marks: [{ang,label,hi}] 태양은 오른쪽, 북쪽에서 본 모습, 시계 반대 방향 공전 */
 const W=340,H=320,cx=150,cy=150,R=105;
 let s=`<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:360px" role="img" aria-label="달의 공전 위치 그림">`;
 for(let i=0;i<5;i++){const y=40+i*55;s+=`<line x1="335" y1="${y}" x2="285" y2="${y}" stroke="#F5C451" stroke-width="2"/><path d="M285 ${y} l8 -5 v10z" fill="#F5C451"/>`}
 s+=`<text x="312" y="22" font-size="13" fill="var(--warn)" text-anchor="middle" font-weight="700">햇빛</text>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 5"/>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="24" fill="#1F6FEB"/><path d="M${cx} ${cy-24} A24 24 0 0 0 ${cx} ${cy+24}Z" fill="#0b2a5c"/><text x="${cx}" y="${cy+5}" font-size="12" fill="#fff" text-anchor="middle" font-weight="700">지구</text>`;
 for(const m of marks){const t=m.ang*Math.PI/180,x=cx+R*Math.cos(t),y=cy-R*Math.sin(t);
  s+=`<circle cx="${x}" cy="${y}" r="11" fill="#2a2f38" stroke="${m.hi?'var(--bad)':'none'}" stroke-width="3"/><path d="M${x} ${y-11} A11 11 0 0 1 ${x} ${y+11}Z" fill="#F5C451"/>`;
  const lx=cx+(R+26)*Math.cos(t),ly=cy-(R+26)*Math.sin(t);
  s+=`<text x="${lx}" y="${ly+6}" font-size="17" font-weight="900" text-anchor="middle" fill="${m.hi?'var(--bad)':'var(--ink)'}">${m.label}</text>`}
 s+=`<text x="${cx}" y="${H-4}" font-size="12" fill="var(--mut)" text-anchor="middle">북극 위에서 본 모습 · 달은 시계 반대 방향으로 공전</text></svg>`;return s;
}
function zodFig(earthAng,label){ /* 별자리 k는 각 90+30k(시계 반대), 지구 위치 각 earthAng */
 const W=360,H=360,c=180,Rz=150,Re=78;
 let s=`<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:380px" role="img" aria-label="황도 12궁과 지구 공전 그림">`;
 s+=`<circle cx="${c}" cy="${c}" r="${Re}" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 5"/>`;
 s+=`<circle cx="${c}" cy="${c}" r="20" fill="#F5C451"/><text x="${c}" y="${c+5}" font-size="12" text-anchor="middle" font-weight="900" fill="#5a3b00">태양</text>`;
 ZOD.forEach((z,k)=>{const t=(90+30*k)*Math.PI/180,x=c+Rz*Math.cos(t),y=c-Rz*Math.sin(t);
  s+=`<text x="${x}" y="${y+5}" font-size="13" font-weight="700" text-anchor="middle" fill="var(--priT)">${z.replace('자리','')}</text>`});
 const t=earthAng*Math.PI/180,ex=c+Re*Math.cos(t),ey=c-Re*Math.sin(t);
 s+=`<circle cx="${ex}" cy="${ey}" r="10" fill="#1F6FEB"/><text x="${c+(Re+22)*Math.cos(t)}" y="${c-(Re+22)*Math.sin(t)+6}" font-size="17" font-weight="900" text-anchor="middle" fill="var(--bad)">${label}</text>`;
 s+=`<text x="${c}" y="${H-2}" font-size="12" fill="var(--mut)" text-anchor="middle">지구는 시계 반대 방향(서→동)으로 공전</text></svg>`;return s;
}
function trailFig(deg){const W=300,H=200,cx=150,cy=110;let s=`<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:320px" role="img" aria-label="북쪽 하늘 별의 일주 운동 사진"><rect width="${W}" height="${H}" rx="12" fill="#0d1424"/>`;
 const P=(r,a)=>[(cx+r*Math.cos(a*Math.PI/180)).toFixed(1),(cy-r*Math.sin(a*Math.PI/180)).toFixed(1)];
 for(let i=1;i<=6;i++){const r=i*13+8,a0=15,a1=a0+deg;const[x0,y0]=P(r,a0),[x1,y1]=P(r,a1);
  s+=`<path d="M${x0} ${y0} A${r} ${r} 0 ${deg>180?1:0} 0 ${x1} ${y1}" fill="none" stroke="#cfe0ff" stroke-width="1.8" opacity=".9"/>`}
 const[ax,ay]=P(96,15),[bx,by]=P(96,15+deg);s+=`<path d="M${cx} ${cy} L${ax} ${ay} M${cx} ${cy} L${bx} ${by}" stroke="#F5C451" stroke-dasharray="4 4"/>`;
 const[tx,ty]=P(40,15+deg/2);s+=`<circle cx="${cx}" cy="${cy}" r="3.5" fill="#fff"/><text x="${cx+6}" y="${cy+16}" font-size="12" fill="#fff">북극성</text><text x="${tx}" y="${ty}" font-size="15" font-weight="900" fill="#F5C451" text-anchor="middle">${deg}°</text>`;
 s+=`<rect x="0" y="${H-24}" width="${W}" height="24" fill="#1b2a1b"/><text x="${cx}" y="${H-8}" font-size="12" fill="#9fb3d9" text-anchor="middle">북쪽 지평선</text></svg>`;return s}
function eclFig(kind){ /* sol: 태양-달-지구 / lun: 태양-지구-달 */
 const W=360,H=150;let s=`<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:380px" role="img" aria-label="태양 지구 달의 배치"><circle cx="20" cy="75" r="60" fill="#F5C451"/><text x="28" y="80" font-size="13" font-weight="900" fill="#5a3b00">태양</text>`;
 const E=kind==='sol'?290:200,M=kind==='sol'?200:300;
 s+=`<path d="M78 45 L${kind==='sol'?M:E} ${kind==='sol'?67:55} L${kind==='sol'?M:E} ${kind==='sol'?83:95} L78 105Z" fill="#F5C451" opacity=".15"/>`;
 if(kind==='sol')s+=`<path d="M${M} 67 L${E-4} 72 L${E-4} 78 L${M} 83Z" fill="#000" opacity=".35"/>`;else s+=`<path d="M${E} 55 L${M+20} 68 L${M+20} 82 L${E} 95Z" fill="#000" opacity=".35"/>`;
 s+=`<circle cx="${E}" cy="75" r="20" fill="#1F6FEB"/><text x="${E}" y="113" font-size="13" text-anchor="middle" font-weight="700" fill="var(--ink)">지구</text>`;
 s+=`<circle cx="${M}" cy="75" r="8" fill="#9aa3b2"/><text x="${M}" y="${kind==='sol'?60:105}" font-size="13" text-anchor="middle" font-weight="700" fill="var(--ink)">달</text></svg>`;return s}

/* ---------- 개념 ---------- */
const tbl=(h,rows)=>`<table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const NOTE=[
{l:'gas',t:'압력',sum:['압력 = 힘 ÷ 힘을 받는 넓이 (단위 N/m², Pa)','같은 힘이면 넓이가 좁을수록 압력이 커요','기체 압력(기압) = 기체(공기) 입자가 충돌해서 생기는 압력, 모든 방향으로 같은 크기'],
 body:`<h3>압력</h3><p><b>압력 = 힘(N) ÷ 넓이(m²)</b> · 단위 N/m² = Pa(파스칼)</p>
 ${tbl(['상황','넓이','압력'],[['칼날, 바늘, 못 끝, 스파이크','좁게','크게 → 잘 들어감'],['눈썰매·스키, 넓은 가방끈, 트럭 바퀴 여러 개, 갯벌 널빤지','넓게','작게 → 덜 빠짐·덜 아픔']])}
 <p><b>압력이 커지는 조건</b>: 누르는 힘이 클수록, 힘을 받는 넓이가 좁을수록</p>
 <h3>기체의 압력과 기압</h3><p>기체 입자는 끊임없이 움직이며 용기 벽에 <b>충돌</b> → 벽이 받는 힘 → 기체 압력.</p><p><b>기압(대기압)</b>: 공기도 기체! 공기 입자가 물체 표면에 충돌해서 생기는 압력이에요.</p>
 <p>• <b>모든 방향으로 같은 크기</b>로 작용 (풍선이 둥글게 부푸는 이유)<br>• 충돌 횟수가 많을수록(입자 수↑, 부피↓, 온도↑) 압력이 커요</p>
 <p>예) 풍선 부풀리기, 축구공·타이어에 공기 넣기, 에어백, 부풀어 오른 과자 봉지, 공기 침대</p>`},
{l:'gas',t:'보일 법칙',sum:['온도가 일정할 때 압력↑ → 부피↓ (반비례)','압력 × 부피 = 일정','입자 수·크기·질량은 그대로, 입자 사이 거리↓·충돌 횟수↑'],
 body:`<h3>보일 법칙</h3><p><b>온도 일정</b> → 기체의 부피는 압력에 <b>반비례</b> · <b>P₁ × V₁ = P₂ × V₂</b></p>
 ${tbl(['압력을 높이면','변하는 것','안 변하는 것'],[['부피 감소','입자 사이 거리↓, 충돌 횟수↑','입자 수, 입자 크기, 질량, 입자 운동 속도(온도 일정)']])}
 <p><b>그래프</b> 압력(가로)–부피(세로)는 오른쪽 아래로 휘는 곡선(반비례) · 압력×부피는 가로선(일정)</p>
 <h3>보일 법칙 사례</h3><p>• 높은 산에 올라가면 과자 봉지가 부풀어요 (기압↓→부피↑)<br>• 잠수부가 내뱉은 공기 방울이 위로 올라갈수록 커져요 (수압↓)<br>• 하늘로 날아간 헬륨 풍선이 점점 커지다 터져요<br>• 비행기가 이륙하면 귀가 먹먹해져요<br>• 주사기 입구를 막고 피스톤을 누르면 부피가 줄어요<br>• 에어 운동화·에어백·공기 침대가 충격을 줄여요 (눌리면 부피↓·압력↑)</p>`},
{l:'gas',t:'샤를 법칙',sum:['압력이 일정할 때 온도↑ → 부피↑ (일정하게 증가)','온도가 낮아지면 부피도 일정하게 줄어요','입자 운동이 빨라지고 입자 사이 거리↑, 입자 수·크기·질량은 그대로'],
 body:`<h3>샤를 법칙</h3><p><b>압력 일정</b> → 온도가 높아지면 기체 부피가 <b>일정하게 증가</b>하고, 온도가 낮아지면 일정하게 감소해요.</p>
 ${tbl(['온도를 높이면','변하는 것','안 변하는 것'],[['부피 증가','입자 운동 속도↑, 입자 사이 거리↑','입자 수, 입자 크기, 질량']])}
 <p><b>그래프</b> 온도(°C, 가로)–부피(세로)는 오른쪽 위로 올라가는 직선</p>
 <h3>샤를 법칙 사례</h3><p>• 찌그러진 탁구공을 뜨거운 물에 넣으면 펴져요<br>• 열기구 속 공기를 가열하면 부피가 커져 떠올라요<br>• 여름에 자전거 타이어가 팽팽해져요 / 겨울에 풍선이 쭈그러들어요<br>• 빈 페트병을 냉장고에 넣으면 찌그러져요<br>• 뜨거운 음식을 랩으로 싸 두면 랩이 부풀어 올라요<br>• 빈 병 입구에 동전을 올리고 병을 손으로 감싸면 동전이 들썩여요<br>• 오븐에서 빵이 부풀어요</p>
 ${TIPS.top('보일은 <b>압력</b>이 바뀜(높이·깊이·누르기), 샤를은 <b>온도</b>가 바뀜(뜨겁다·차갑다·계절)')}`},
{l:'earth',t:'지구의 자전과 별·태양의 일주 운동',sum:['지구 자전: 서→동, 하루 1바퀴, 1시간에 15°','그래서 별·태양·달은 동→서로 하루 한 바퀴 도는 것처럼 보여요 (일주 운동)','북쪽 하늘: 북극성 중심 시계 반대 방향으로 1시간에 15°'],
 body:`<h3>지구의 자전</h3><p>자전축을 중심으로 <b>서 → 동</b>, 하루에 한 바퀴(360°) → <b>1시간에 15°</b><br>현상: 낮과 밤, 별·태양·달의 일주 운동</p>
 <h3>일주 운동 (겉보기 운동)</h3><p>천체가 <b>동 → 서</b>로 하루에 한 바퀴 도는 것처럼 보이는 운동 (자전 방향과 반대)</p>
 ${tbl(['하늘','별이 움직이는 모습'],[['동쪽','왼쪽 아래 → 오른쪽 위로 비스듬히 떠오름'],['남쪽','동(왼쪽) → 서(오른쪽)로 둥글게 지나감'],['서쪽','왼쪽 위 → 오른쪽 아래로 비스듬히 짐'],['북쪽','북극성을 중심으로 시계 반대 방향 원 운동']])}
 <p><b>계산</b> 북쪽 하늘 사진에서 호의 중심각 ÷ 15 = 찍은 시간. 30° → 2시간, 45° → 3시간</p>
 <p>북극성은 자전축의 연장선 근처에 있어서 거의 움직이지 않아요.</p>`},
{l:'earth',t:'지구의 공전과 연주 운동',sum:['지구 공전: 서→동, 1년 1바퀴, 하루 약 1°, 한 달 약 30°','태양은 별자리 사이를 서→동으로 이동 (태양의 연주 운동, 지나는 길 = 황도)','같은 시각에 보이는 별자리는 매일 약 1°씩 동→서로 이동 (한 달 30° = 2시간 일찍 뜸)'],
 body:`<h3>지구의 공전</h3><p>태양 둘레를 <b>서 → 동</b>, 1년에 한 바퀴 → <b>하루 약 1°, 한 달 약 30°</b><br>현상: 태양의 연주 운동, 계절별 별자리 변화</p>
 <h3>태양의 연주 운동</h3><p>지구가 공전하면 태양이 별자리 사이를 <b>서 → 동</b>으로 하루 약 1°씩 이동하는 것처럼 보여요. 태양이 지나가는 길 = <b>황도</b>, 황도 위 12개 별자리 = <b>황도 12궁</b></p>
 <h3>별의 연주 운동</h3><p>매일 <b>같은 시각</b>에 관측하면 별자리가 <b>동 → 서</b>로 하루 약 1°씩 이동. 별은 매일 약 4분씩 일찍 뜨고, 한 달이면 약 2시간 일찍 떠요.</p>
 ${tbl(['','일주 운동','연주 운동'],[['원인','지구의 <b>자전</b>','지구의 <b>공전</b>'],['별의 방향','동 → 서','동 → 서 (같은 시각 관측)'],['태양의 방향','동 → 서','별자리 사이를 <b>서 → 동</b>'],['속도','1시간 15°','하루 1°, 한 달 30°']])}
 ${TIPS.top('태양의 연주 운동만 <b>서→동</b>! 나머지 겉보기 운동은 동→서')}`},
{l:'earth',t:'황도 12궁 (별자리)',sum:['태양이 지나는 별자리 (1월부터) 궁수 → 염소 → 물병 → 물고기 → 양 → 황소 → 쌍둥이 → 게 → 사자 → 처녀 → 천칭 → 전갈','한밤중 남쪽 하늘 별자리 = 태양 반대편 = 6칸 건너편','태양이 있는 별자리는 낮에 떠 있어서 그 달에는 볼 수 없어요'],
 body:`<h3>달별 별자리</h3>${tbl(['월','태양이 지나는 별자리','한밤중 남쪽 하늘'],Array.from({length:12},(_,i)=>[`${i+1}월`,zSun(i+1),zMid(i+1)]))}
 <div class="fig">${zodFig(90+30*0+180,'1월')}</div>
 <p>그림처럼 지구가 1월 위치에 있으면 지구에서 태양 쪽을 보면 <b>궁수자리</b>, 반대쪽(한밤중 남쪽)을 보면 <b>쌍둥이자리</b>가 보여요.</p>
 ${TIPS.top('외우는 순서 “궁·염·물병·물고기 / 양·황·쌍·게 / 사·처·천·전”')}`},
{l:'moon',t:'달의 위상 변화',sum:['달은 스스로 빛을 내지 않고 햇빛을 반사 → 위치에 따라 보이는 모양이 달라져요','삭 → 초승달 → 상현달 → 보름달 → 하현달 → 그믐달 → 삭 (약 한 달, 음력 기준)','달은 서→동으로 공전해서 같은 시각에 보면 매일 약 13°씩 서→동으로 이동'],
 body:`<h3>위상 변화</h3>
 <div class="fig">${orbitFig([{ang:0,label:'삭'},{ang:45,label:'초승'},{ang:90,label:'상현'},{ang:180,label:'망'},{ang:270,label:'하현'},{ang:315,label:'그믐'}])}</div>
 ${tbl(['모양','이름','음력','언제·어디서'],PH.map(p=>[moonIcon(p[0],40),p[1],p[2],p[4]]))}
 <p><b>원리</b> 달은 늘 태양을 향한 반쪽이 밝아요. 지구에서 그 밝은 쪽이 얼마나 보이느냐에 따라 모양이 바뀌어요.</p>
 <p>• 상현달 = <b>오른쪽</b> 반, 하현달 = <b>왼쪽</b> 반 (우리나라 기준)<br>• 해 진 직후 같은 시각에 보면 달은 서쪽(초승) → 남쪽(상현) → 동쪽(보름)으로 매일 서→동 이동<br>• 달은 늘 같은 면만 지구를 향해요 (자전 주기 = 공전 주기)</p>
 ${TIPS.top('오른쪽부터 차고(초승→상현→보름), 오른쪽부터 이지러져요(보름→하현→그믐)')}`},
{l:'ecl',t:'일식과 월식',sum:['일식: 태양-달-지구 일직선, 삭일 때, 달이 태양을 가림 → 태양의 오른쪽(서쪽)부터 가려짐','월식: 태양-지구-달 일직선, 망일 때, 달이 지구 그림자 속 → 달의 왼쪽(동쪽)부터 가려짐','일식은 일부 지역에서만, 월식은 밤인 모든 지역에서 볼 수 있어요'],
 body:`<h3>일식</h3><div class="fig">${eclFig('sol')}</div>
 ${tbl(['','일식','월식'],[['배치','태양 – <b>달</b> – 지구','태양 – <b>지구</b> – 달'],['달의 위상','<b>삭</b>','<b>망 (보름달)</b>'],['가려지는 것','태양 (달이 가림)','달 (지구 그림자에 들어감)'],['가려지는 방향','태양의 <b>오른쪽(서쪽)</b>부터','달의 <b>왼쪽(동쪽)</b>부터'],['볼 수 있는 곳','달 그림자가 생긴 <b>일부 지역</b>, 낮','<b>밤인 모든 지역</b>'],['개기 때','코로나·홍염 관측','달이 <b>붉게</b> 보임']])}
 <h3>월식</h3><div class="fig">${eclFig('lun')}</div>
 <p><b>왜 매달 안 일어날까?</b> 달의 공전 궤도면이 지구 공전 궤도면에 약 5° 기울어져 있어서, 삭·망이어도 셋이 정확히 일직선이 되는 때가 드물어요.</p>
 <p><b>방향 이유</b> 달은 서→동으로 움직이므로 일식 때 태양의 서쪽(오른쪽)부터 덮고, 월식 때 달의 동쪽(왼쪽)부터 그림자에 들어가요.</p>`}
];

/* ---------- 빠른 게임 ---------- */
const CASE_B=['높은 산에 올라가면 과자 봉지가 부풀어요','잠수부가 내뱉은 공기 방울이 올라갈수록 커져요','하늘로 날아간 헬륨 풍선이 점점 커지다 터져요','비행기가 이륙하면 귀가 먹먹해져요','주사기 입구를 막고 피스톤을 누르면 부피가 줄어요','에어 운동화가 발의 충격을 줄여줘요','깊은 바닷속에서 가져온 물고기의 부레가 부풀어요','공기 침대에 누우면 공기 부피가 줄면서 압력이 커져요','감압 용기의 공기를 빼면 안에 넣은 풍선이 커져요'];
const CASE_C=['찌그러진 탁구공을 뜨거운 물에 넣으면 펴져요','열기구 속 공기를 가열하면 떠올라요','여름에 자전거 타이어가 팽팽해져요','겨울에 바깥에 둔 풍선이 쭈그러들어요','빈 페트병을 냉장고에 넣으면 찌그러져요','뜨거운 음식을 랩으로 싸 두면 랩이 부풀어요','빈 병 입구에 동전을 올리고 병을 손으로 감싸면 동전이 들썩여요','오븐에서 빵이 부풀어 올라요','냉동실에 넣은 풍선이 작아져요'];
const CASE_P=['칼날을 날카롭게 갈면 잘 썰려요','눈 위에서 스키를 신으면 덜 빠져요','갯벌에서 널빤지를 깔고 걸어요','무거운 짐을 실은 트럭은 바퀴가 많아요','가방 끈이 넓으면 어깨가 덜 아파요','못의 끝이 뾰족해요','축구화 바닥에 스파이크가 있어요'];
const DIRS=[['별의 일주 운동','e2w','지구가 서→동으로 자전 → 별은 반대인 동→서'],['태양의 일주 운동','e2w','자전 때문 → 동쪽에서 떠서 서쪽으로 짐'],['달의 일주 운동','e2w','달도 하루 동안은 자전 때문에 동→서로 움직여 보여요'],['지구의 자전','w2e','자전 방향은 서→동'],['지구의 공전','w2e','공전 방향도 서→동'],['달의 공전','w2e','달은 지구 둘레를 서→동으로 공전'],['태양의 연주 운동 (별자리 사이에서)','w2e','지구 공전 방향과 같은 서→동, 유일하게 서→동인 겉보기 운동'],['같은 시각에 본 별자리의 위치 변화 (연주 운동)','e2w','매일 약 1°씩 동→서로 이동 (매일 4분씩 일찍 뜸)'],['같은 시각에 본 달의 위치 변화 (매일)','w2e','달이 서→동으로 공전 → 매일 약 13°씩 서→동'],['북쪽 하늘 별이 도는 방향','ccw','북극성 중심 시계 반대 방향'],['북쪽 하늘 별의 일주 운동 (시계 기준)','ccw','시계 반대 방향, 1시간에 15°']];
const CAUSE=[['낮과 밤이 반복돼요','rot'],['별이 동쪽에서 떠서 서쪽으로 져요','rot'],['태양이 매일 동쪽에서 떠요','rot'],['북쪽 하늘 별이 북극성 중심으로 돌아요','rot'],['계절에 따라 밤하늘의 별자리가 달라져요','rev'],['태양이 별자리 사이를 서→동으로 이동해요','rev'],['같은 시각에 보이는 별자리가 한 달에 30°씩 서쪽으로 이동해요','rev'],['별이 매일 약 4분씩 일찍 떠요','rev'],['달의 모양이 약 한 달 주기로 바뀌어요','moon'],['일식과 월식이 일어나요','moon'],['해 진 직후 달의 위치가 매일 동쪽으로 이동해요','moon']];
const ECLF=[['태양 – 달 – 지구 순서로 일직선','sol'],['태양 – 지구 – 달 순서로 일직선','lun'],['달의 위상이 삭일 때','sol'],['달의 위상이 망(보름달)일 때','lun'],['태양의 오른쪽(서쪽)부터 가려져요','sol'],['달의 왼쪽(동쪽)부터 가려져요','lun'],['밤인 모든 지역에서 관측할 수 있어요','lun'],['달의 그림자가 생긴 일부 지역에서만 관측돼요','sol'],['개기 때 코로나와 홍염을 볼 수 있어요','sol'],['개기 때 달이 붉게 보여요','lun'],['낮에 일어나요','sol'],['밤에 일어나요','lun'],['달이 지구의 그림자 속으로 들어가요','lun'],['달이 태양을 가려요','sol']];
const GAMES=[
 {id:'law',label:'보일? 샤를? 압력?',desc:'생활 속 사례를 보고 어떤 법칙인지 빠르게 골라요.',
  intro:`<p>• <b>보일 법칙</b>: 온도는 그대로, <b>압력</b>이 변해서 부피가 변함 (높은 곳·깊은 곳·누르기)</p><p>• <b>샤를 법칙</b>: 압력은 그대로, <b>온도</b>가 변해서 부피가 변함 (뜨겁다·차갑다·계절)</p><p>• <b>압력(넓이)</b>: 힘을 받는 넓이를 바꿔서 압력을 조절 (뾰족·넓적)</p>`,
  opts:[['b','보일 법칙'],['c','샤를 법칙'],['p','압력 (넓이)']],
  pool:()=>[...CASE_B.map(p=>({p,a:'b',why:'압력이 바뀌어 부피가 변해요 → 보일 법칙'})),...CASE_C.map(p=>({p,a:'c',why:'온도가 바뀌어 부피가 변해요 → 샤를 법칙'})),...CASE_P.map(p=>({p,a:'p',why:'넓이를 바꿔 압력을 조절해요 (넓이↓ 압력↑, 넓이↑ 압력↓)'}))]},
 {id:'dir',label:'운동 방향',desc:'운동마다 방향이 어느 쪽인지 골라요.',
  intro:`<p>• 지구의 <b>자전·공전</b>, 달의 공전 = <b>서 → 동</b></p><p>• 겉보기 운동(일주 운동, 별의 연주 운동) = 반대로 <b>동 → 서</b></p><p>• 예외 하나: <b>태양의 연주 운동</b>은 별자리 사이를 <b>서 → 동</b></p><p>• 북쪽 하늘은 북극성 중심 <b>시계 반대 방향</b></p>`,
  opts:[['e2w','동 → 서'],['w2e','서 → 동'],['ccw','시계 반대 방향']],
  pool:()=>DIRS.map(([p,a,why])=>({p,a,why}))},
 {id:'cause',label:'원인 찾기',desc:'현상을 보고 원인을 골라요.',
  intro:`<p>• 하루 주기 현상 → 지구의 <b>자전</b></p><p>• 1년 주기, 계절 따라 바뀌는 현상 → 지구의 <b>공전</b></p><p>• 한 달 주기, 달 모양·일식·월식 → <b>달의 공전</b></p>`,
  opts:[['rot','지구의 자전'],['rev','지구의 공전'],['moon','달의 공전']],
  pool:()=>CAUSE.map(([p,a])=>({p,a,why:{rot:'하루 주기 → 지구의 자전',rev:'1년 주기·계절 → 지구의 공전',moon:'한 달 주기 → 달의 공전'}[a]}))},
 {id:'ecl',label:'일식? 월식?',desc:'특징을 보고 일식인지 월식인지 골라요.',
  intro:`<p>• <b>일식</b> = 태양이 가려짐 → 태양-<b>달</b>-지구, 삭, 오른쪽부터, 일부 지역</p><p>• <b>월식</b> = 달이 가려짐 → 태양-<b>지구</b>-달, 망, 왼쪽부터, 밤인 모든 지역</p>`,
  opts:[['sol','일식'],['lun','월식']],
  pool:()=>ECLF.map(([p,a])=>({p,a,why:a==='sol'?'일식: 태양-달-지구, 삭, 태양 오른쪽부터, 일부 지역, 코로나':'월식: 태양-지구-달, 망, 달 왼쪽부터, 밤인 모든 지역, 붉은 달'}))},
 {id:'phase',label:'달 모양 이름',desc:'달 모양을 보고 이름을 골라요.',
  intro:`<p>오른쪽이 밝으면 차오르는 중(초승→상현), 왼쪽이 밝으면 이지러지는 중(하현→그믐)이에요.</p>`,
  opts:PH.slice(1).map(p=>[p[1],p[1]]),
  pool:()=>PH.slice(1).flatMap(p=>[{p:'이 달의 이름은?',fig:moonIcon(p[0],120),a:p[1],why:`${p[1]}: ${p[3]}, ${p[2]}`},{p:`${p[4]}에 보이는 달은?`,a:p[1],why:`${p[1]} (${p[2]})`}])}
];

/* ---------- 별자리 매칭 탭 ---------- */
const ZG={mode:'sun',run:false,left:[],right:[],selL:null,done:new Set(),miss:0,t0:0,t:0,flash:null,ord:[],step:0,best:store.get('sci_zbest',{})};
function zStart(){ZG.run=true;ZG.miss=0;ZG.t0=Date.now();ZG.t=0;ZG.selL=null;ZG.done=new Set();ZG.flash=null;
 if(ZG.mode==='order'){ZG.ord=shuf(ZOD);ZG.step=0;return}
 const ms=shuf([1,2,3,4,5,6,7,8,9,10,11,12]).slice(0,6);ZG.left=ms;ZG.right=shuf(ms.map(m=>ZG.mode==='sun'?zSun(m):zMid(m)))}
function zFinish(){const t=((Date.now()-ZG.t0)/1000).toFixed(1);ZG.t=t;ZG.run=false;ZG.fin=true;const b=ZG.best[ZG.mode];if(!b||+t<+b){ZG.best[ZG.mode]=t;store.set('sci_zbest',ZG.best)}}
function rZod(){
 const head=`<div class="card"><h2>별자리 매칭</h2><div class="mut">짝을 빠르게 맞혀 보세요. 틀리면 실수가 올라가요.</div>
 <div class="chips" style="margin-top:10px">${[['sun','월 ↔ 태양이 지나는 별자리'],['mid','월 ↔ 한밤중 남쪽 별자리'],['order','순서대로 누르기']].map(([id,l])=>`<button class="chip${ZG.mode===id?' on':''}" data-zm="${id}">${l}</button>`).join('')}</div>
 <button class="acc" data-zsheet="1" style="margin-top:12px"><span>외울 표 보기</span><span class="cnt">${ZG.sheet?'▲':'▼'}</span></button>${ZG.sheet?`<div class="accb">${tbl(['월','태양이 지나는 별자리','한밤중 남쪽 하늘'],Array.from({length:12},(_,i)=>[`${i+1}월`,zSun(i+1),zMid(i+1)]))}</div>`:''}</div>`;
 if(!ZG.run){const b=ZG.best[ZG.mode];
  return head+`<div class="card" style="text-align:center">${ZG.fin?`<div class="big">${ZG.t}초</div><div style="font-weight:700;margin:6px 0 12px">실수 ${ZG.miss}번${b===ZG.t?' · 최고 기록!':''}</div>`:`<div class="mut" style="margin-bottom:12px">${ZG.mode==='order'?'궁수자리부터 태양이 지나는 순서(1월→12월)대로 눌러요.':ZG.mode==='sun'?'왼쪽 달을 누르고, 그 달에 태양이 지나는 별자리를 오른쪽에서 눌러요.':'왼쪽 달을 누르고, 그 달 한밤중 남쪽 하늘에 보이는 별자리를 눌러요. (태양 별자리의 6칸 건너편)'}</div>`}
  ${b?`<div class="mut" style="margin-bottom:10px">최고 기록 ${b}초</div>`:''}<button class="btn" data-zstart="1" style="width:100%">${ZG.fin?'다시 하기':'시작'}</button></div>`}
 if(ZG.mode==='order'){
  return head+`<div class="card pop"><div class="stat"><span>${ZG.step} / 12</span><span>실수 <b>${ZG.miss}</b></span><button class="chip" style="margin-left:auto" data-zquit="1">그만하기</button></div>
  <div class="mut" style="margin:10px 0">다음: <b>${ZG.step+1}월</b>의 별자리</div>
  <div class="zg" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">${ZG.ord.map(z=>{const k=ZOD.indexOf(z),dn=k<ZG.step;return `<button class="opt${dn?' ok':ZG.flash===z?' bad':''}" data-zo="${z}"${dn?' disabled':''} style="justify-content:center;min-height:56px">${dn?`${k+1}월 `:''}${z}</button>`}).join('')}</div></div>`}
 const name=m=>ZG.mode==='sun'?zSun(m):zMid(m);
 return head+`<div class="card pop"><div class="stat"><span>${ZG.done.size} / 6</span><span>실수 <b>${ZG.miss}</b></span><button class="chip" style="margin-left:auto" data-zquit="1">그만하기</button></div>
 <div style="display:grid;grid-template-columns:1fr 1.6fr;gap:10px;margin-top:12px"><div style="display:grid;gap:8px">${ZG.left.map(m=>{const dn=ZG.done.has(m);return `<button class="opt${dn?' ok':ZG.selL===m?' sel':''}" data-zl="${m}"${dn?' disabled':''} style="justify-content:center;min-height:52px;font-size:18px">${m}월</button>`}).join('')}</div>
 <div style="display:grid;gap:8px">${ZG.right.map(z=>{const dn=[...ZG.done].some(m=>name(m)===z);return `<button class="opt${dn?' ok':ZG.flash===z?' bad':''}" data-zr="${z}"${dn?' disabled':''} style="justify-content:center;min-height:52px">${z}</button>`}).join('')}</div></div></div>`;
}

/* ---------- 문제은행 생성기 ---------- */
const GEN={};
const hh=h=>h<12?`오후 ${h}시`:h===12?'밤 12시':`새벽 ${h-12}시`;
GEN.pcalc=()=>{const A=pick([0.01,0.02,0.04,0.05,0.1,0.2,0.25,0.5,2]);const P=pick([50,100,150,200,250,300,400,500,600,1000]);const F=+(P*A).toFixed(4);
 if(F<1||F!==Math.round(F))return GEN.pcalc();
 return numQ(`무게가 ${F}N인 물체를 바닥 넓이 ${A}m²인 면이 바닥에 닿게 놓았어요. 바닥이 받는 압력은?`,P,[F*A,A/F*1000,F+A,P*2,P/2,P*10],' N/m²','pcalc',{steps:['압력 = 힘 ÷ 넓이',`${F} ÷ ${A} = ${P}`],rules:['압력(N/m²) = 힘(N) ÷ 힘을 받는 넓이(m²)']});
};
GEN.pcomp=()=>{const d=shuf([pick([10,20]),pick([5,40]),pick([30,50,60])]);
 const faces=[['가',d[0],d[1]],['나',d[1],d[2]],['다',d[0],d[2]]].map(([n,x,y])=>({n,A:x*y}));
 const big=rint(0,1);const s=faces.slice().sort((p,q)=>p.A-q.A);const ans=big?s[0]:s[2];
 return single(`가로 ${d[0]}cm, 세로 ${d[1]}cm, 높이 ${d[2]}cm인 벽돌을 세 가지 면 (가) ${d[0]}×${d[1]}, (나) ${d[1]}×${d[2]}, (다) ${d[0]}×${d[2]} 이 바닥에 닿게 각각 놓았어요. 바닥이 받는 압력이 가장 ${big?'큰':'작은'} 경우는?`,
  R(`(${ans.n})`,`닿는 넓이 ${ans.A}cm²로 가장 ${big?'좁아서':'넓어서'} 압력이 가장 ${big?'커요':'작아요'}`),
  faces.filter(f=>f!==ans).map(f=>W(`(${f.n})`,`닿는 넓이 ${f.A}cm²`))
  .concat([W('모두 같아요','무게(힘)는 같지만 닿는 넓이가 달라서 압력이 달라요')]),'pcomp',{rules:['같은 벽돌이면 무게(힘)가 같아요 → 닿는 넓이가 좁을수록 압력이 커요']});
};
const PC_T=[['같은 힘이 작용할 때 힘을 받는 넓이가 좁을수록','압력이 커요'],['같은 넓이에 작용하는 힘이 클수록','압력이 커요'],['같은 힘이 작용할 때 힘을 받는 넓이가 넓을수록','압력이 작아요'],['같은 넓이에 작용하는 힘이 작을수록','압력이 작아요']];
const PC_BIG=['칼날을 날카롭게 갈아요','못의 끝을 뾰족하게 만들어요','축구화 바닥에 스파이크를 달아요','등산화 바닥에 뾰족한 징을 박아요','압정의 끝이 뾰족해요','하이힐 굽에 밟히면 운동화보다 더 아파요'];
const PC_SMALL=['눈 위에서 스키나 설피를 신어요','갯벌에서 널빤지를 깔고 걸어요','무거운 짐을 싣는 트럭은 바퀴가 많아요','가방 끈을 넓게 만들어요','탱크(전차)에 넓은 무한궤도를 달아요','침대 매트리스에 누우면 서 있을 때보다 덜 눌려요'];
GEN.pcond=()=>{const m=rint(0,2);
 if(m===0){const [c,r]=pick(PC_T);const opp=r==='압력이 커요'?'압력이 작아요':'압력이 커요';return single(`${c} 압력은 어떻게 될까요?`,R(r,'압력 = 힘 ÷ 넓이'),[W(opp,'반대예요'),W('압력은 변하지 않아요','힘이나 넓이가 바뀌면 압력도 바뀌어요'),W('무게가 줄어들어요','무게(힘)와 압력은 달라요')],'pcond',{rules:['압력이 커지는 조건: 힘이 클수록, 넓이가 좁을수록']})}
 const big=m===1;const pool=big?PC_BIG:PC_SMALL,oth=big?PC_SMALL:PC_BIG;
 return single(`다음 중 ${big?'넓이를 좁게 하여 압력을 크게':'넓이를 넓게 하여 압력을 작게'} 만든 예는?`,R(pick(pool),big?'넓이↓ → 압력↑':'넓이↑ → 압력↓'),shuf(oth).slice(0,4).map(s=>W(s,big?'넓이를 넓혀 압력을 줄인 예':'넓이를 좁혀 압력을 키운 예')),'pcond')};
const GASP_T=['기압(대기압)은 공기 입자가 물체의 표면에 충돌하여 생겨요','공기도 기체라서 입자가 끊임없이 움직이며 충돌해요','기체 압력은 기체 입자가 용기 벽에 충돌해서 생겨요','기체 압력은 모든 방향으로 같은 크기로 작용해요','입자 수가 많아지면 충돌 횟수가 늘어 기체 압력이 커져요','같은 온도에서 부피가 줄면 기체 압력이 커져요','풍선이 둥글게 부푸는 것은 기체 압력이 모든 방향으로 작용하기 때문이에요','압력의 단위로 N/m²(Pa)를 써요','같은 힘이 작용할 때 넓이가 좁을수록 압력이 커요'];
const GASP_F=[['기압은 공기가 위에서 아래로만 누르는 힘이에요','공기 입자는 모든 방향으로 충돌해서 기압도 모든 방향으로 작용해요'],['공기는 입자가 없어서 압력이 생기지 않아요','공기 입자가 충돌해서 기압이 생겨요'],['기체 압력은 아래쪽으로만 작용해요','모든 방향으로 같은 크기로 작용해요'],['기체 입자 수가 늘면 기체 압력이 작아져요','입자 수↑ → 충돌↑ → 압력 커져요'],['같은 힘이면 넓이가 넓을수록 압력이 커요','넓이가 넓을수록 압력은 작아요'],['기체 압력은 입자의 크기가 커져서 생겨요','입자 크기는 변하지 않아요. 입자의 충돌 때문이에요'],['온도가 일정할 때 부피를 줄이면 충돌 횟수가 줄어요','부피↓ → 충돌 횟수↑'],['압력은 힘과 넓이를 곱한 값이에요','압력 = 힘 ÷ 넓이']];
GEN.gasp=()=>{const pos=rint(0,1);if(pos){const f=pick(GASP_F);return single('압력과 기체의 압력에 대한 설명으로 옳지 않은 것은?',W(f[0],f[1],f[1]).ok?null:{s:f[0],ok:false,why:'틀린 설명 → '+f[1],tag:'❌'},shuf(GASP_T).slice(0,4).map(t=>({s:t,ok:true,why:'옳은 설명이에요',tag:'⭕ 옳음'})),'gasp')}
 const t=pick(GASP_T);return single('압력과 기체의 압력에 대한 설명으로 옳은 것은?',R(t,'옳은 설명이에요'),shuf(GASP_F).slice(0,4).map(f=>W(f[0],f[1])),'gasp')};
GEN.bcalc=()=>{const P1=pick([1,2,3,4]),V1=pick([12,24,30,36,48,60,72,120]);const fs=[2,3,4,1/2,1/3,2/3,3/2];const f=pick(fs);const P2=+(P1*f).toFixed(3);const V2=P1*V1/P2;
 if(V2!==Math.round(V2)||P2!==Math.round(P2*2)/2)return GEN.bcalc();const mode=rint(0,1);
 if(mode)return numQ(`온도가 일정할 때 ${P1}기압에서 부피가 ${V1}mL인 기체가 있어요. 압력을 ${P2}기압으로 바꾸면 부피는?`,V2,[V1*P2/P1,V1+P2-P1,V1*2,V1/2,V2*2,V2/2].map(x=>Math.round(x)),'mL','bcalc',{steps:['보일 법칙: P₁V₁ = P₂V₂',`${P1} × ${V1} = ${P2} × V₂`,`V₂ = ${P1*V1} ÷ ${P2} = ${V2}`],rules:['온도 일정 → 압력 × 부피 = 일정 (반비례)']});
 return numQ(`온도가 일정할 때 ${P1}기압에서 ${V1}mL인 기체의 부피를 ${V2}mL로 만들려면 압력을 몇 기압으로 해야 할까요?`,P2,[P1*V2/V1,P1*2,P1/2,P2*2,P2+1,P2-1].filter(x=>x>0).map(x=>+x.toFixed(2)),'기압','bcalc',{steps:['P₁V₁ = P₂V₂',`${P1} × ${V1} = P₂ × ${V2}`,`P₂ = ${P1*V1} ÷ ${V2} = ${P2}`],rules:['부피를 줄이려면 압력을 높여야 해요 (반비례)']});
};
GEN.ccalc=()=>{const m=pick([1,2]);const V0=273*m;const t=pick([27,54,91,100,-91,-73,127,-27,182]);const V=m*(273+t);const mode=rint(0,2);
 if(mode===0)return numQ(`압력이 일정할 때 0°C에서 부피가 ${V0}mL인 기체를 ${t}°C로 ${t>0?'가열':'냉각'}하면 부피는?`,V,[V0+t,V0*(273+t)/273+m,V0,V0-t,V+273].map(Math.round),'mL','ccalc',{steps:['샤를 법칙: 1°C마다 0°C 부피의 1/273씩 변해요',`변화량 = ${V0} × ${t} ÷ 273 = ${m*t}`,`부피 = ${V0} ${m*t>=0?'+':'−'} ${Math.abs(m*t)} = ${V}`],rules:['t°C의 부피 = 0°C 부피 × (273 + t) ÷ 273']});
 if(mode===1){return numQ(`압력이 일정할 때 0°C에서 ${V0}mL인 기체의 온도를 1°C 높일 때마다 부피는 몇 mL씩 늘어날까요?`,m,[273,1,m*2,0.5*m,273*m].filter(x=>x!==m),'mL','ccalc',{steps:['1°C마다 0°C 부피의 1/273',`${V0} ÷ 273 = ${m}`]})}
 const t2=pick([27,54,91,100]);const V2=m*(273+t2);return numQ(`압력이 일정할 때 ${t2}°C에서 부피가 ${V2}mL인 기체가 있어요. 이 기체의 0°C에서의 부피는?`,V0,[V2-t2*m-m,V2-t2,V2,V0+m*2,V0-m*3].map(Math.round),'mL','ccalc',{steps:[`0°C 부피를 V라 하면 V × (273+${t2}) ÷ 273 = ${V2}`,`V = ${V2} × 273 ÷ ${273+t2} = ${V0}`],rules:['0°C 부피 기준으로 1°C마다 1/273씩']});
};
GEN.case=()=>{const k=pick(['b','c','p']);const arr={b:CASE_B,c:CASE_C,p:CASE_P};const nm={b:'보일 법칙',c:'샤를 법칙',p:'압력과 넓이'};
 const others=Object.keys(arr).filter(x=>x!==k);const mode=rint(0,1);
 if(mode)return single(`다음 중 ${nm[k]}${k==='p'?'의 관계로':'으로'} 설명할 수 있는 현상은?`,R(pick(arr[k]),k==='p'?'넓이를 바꿔 압력을 조절해요':k==='b'?'압력이 변해 부피가 변해요':'온도가 변해 부피가 변해요'),
  others.flatMap(o=>shuf(arr[o]).slice(0,2)).map(s=>{const o=others.find(x=>arr[x].includes(s));return W(s,`${nm[o]}로 설명해요`)}),'case');
 const p=pick(arr[k]);return single(`“${p}” 이 현상과 관계 깊은 것은?`,R(nm[k],{b:'온도 일정, 압력 변화 → 부피 변화',c:'압력 일정, 온도 변화 → 부피 변화',p:'넓이로 압력 조절'}[k]),others.map(o=>W(nm[o],''))
  .concat([W('지구의 자전','기체·압력과 상관없어요')]),'case');
};
GEN.part=()=>{const law=pick(['b','c']);const items=law==='b'?{T:['입자 수','입자의 크기','입자의 질량','입자의 운동 속도'],C:[['입자 사이의 거리','줄어들어요'],['입자의 충돌 횟수','늘어나요'],['기체의 부피','줄어들어요']]}:{T:['입자 수','입자의 크기','입자의 질량'],C:[['입자의 운동 속도','빨라져요'],['입자 사이의 거리','멀어져요'],['기체의 부피','커져요']]};
 const ask=rint(0,1);const sit=law==='b'?'온도가 일정할 때 주사기 입구를 막고 피스톤을 눌렀어요':'압력이 일정할 때 기체의 온도를 높였어요';
 if(ask)return single(`${sit}. 이때 변하지 <b>않는</b> 것은?`.replace(/<\/?b>/g,'__'),R(pick(items.T),'입자 자체는 변하지 않아요 (수·크기·질량 그대로)'),shuf(items.C).slice(0,3).map(([s,w])=>W(s,w)).concat(law==='b'?[]:[W('입자의 충돌 세기','운동이 빨라져 세게 부딪쳐요')]),'part',{rules:[law==='b'?'보일: 거리↓ 충돌↑ 부피↓, 입자 수·크기·질량·속도 그대로':'샤를: 속도↑ 거리↑ 부피↑, 입자 수·크기·질량 그대로']});
 const c=pick(items.C);const wrongs=[['입자의 크기가 '+(law==='b'?'작아져요':'커져요'),'입자 크기는 변하지 않아요'],['입자 수가 '+(law==='b'?'줄어들어요':'늘어나요'),'입자 수는 그대로예요'],['입자의 질량이 '+(law==='b'?'줄어요':'늘어요'),'질량은 그대로예요']];if(law==='b')wrongs.push(['입자의 운동 속도가 빨라져요','온도가 일정해서 속도는 그대로예요']);else wrongs.push(['입자의 충돌 횟수가 줄어들어 압력이 작아져요','압력은 일정한 조건이에요']);
 return single(`${sit}. 이때 입자의 변화로 옳은 것은?`,R(`${c[0]}가 ${c[1]}`.replace('리가','리가').replace('수가','수가'),law==='b'?'눌러서 공간이 좁아졌어요':'온도↑ → 입자 운동 활발'),shuf(wrongs).slice(0,4).map(([s,w])=>W(s,w)),'part');
};
function graphFig(kind){const W=240,H=170,o=[40,140];let s=`<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:260px" role="img" aria-label="그래프"><path d="M${o[0]} 15 V${o[1]} H${W-10}" stroke="var(--ink)" fill="none" stroke-width="1.5"/>`;
 const lab={pv:['압력','부피'],pvp:['압력','압력×부피'],tv:['온도(°C)','부피'],inv:['압력','부피']}[kind];
 s+=`<text x="${W-12}" y="${o[1]+18}" font-size="12" text-anchor="end" fill="var(--mut)">${lab[0]}</text><text x="${o[0]-4}" y="12" font-size="12" text-anchor="start" fill="var(--mut)">${lab[1]}</text>`;
 let d='';if(kind==='pv'){for(let x=1;x<=10;x+=0.25){const px=o[0]+x*18,py=o[1]-100/x*1.1;d+=(d?'L':'M')+px.toFixed(1)+' '+Math.max(15,py).toFixed(1)}}
 if(kind==='pvp')d=`M${o[0]+10} ${o[1]-60} H${W-20}`;if(kind==='tv')d=`M${o[0]} ${o[1]-50} L${W-20} ${o[1]-110}`;if(kind==='inv')d=`M${o[0]+10} ${o[1]-10} L${W-20} ${o[1]-110}`;
 s+=`<path d="${d}" stroke="var(--pri)" stroke-width="3" fill="none"/>`;if(kind==='tv')s+=`<text x="${o[0]+2}" y="${o[1]+14}" font-size="11" fill="var(--mut)">0</text>`;return s+'</svg>'}
GEN.graph=()=>{const k=pick(['pv','pvp','tv']);const nm={pv:'보일 법칙 (온도 일정): 압력↑ 부피↓ 반비례',pvp:'보일 법칙: 압력 × 부피가 일정',tv:'샤를 법칙 (압력 일정): 온도↑ 부피 일정하게↑'};
 const corr={pv:'보일 법칙',pvp:'보일 법칙',tv:'샤를 법칙'}[k];
 const descs={pv:['압력이 2배가 되면 부피는 1/2이 돼요','압력이 2배가 되면 부피도 2배가 돼요'],pvp:['압력이 변해도 압력×부피는 일정해요','압력이 커지면 압력×부피도 커져요'],tv:['온도가 높을수록 부피가 일정하게 커져요','온도가 높을수록 부피가 작아져요']}[k];
 if(rint(0,1))return single('그래프가 나타내는 법칙은?',R(corr,nm[k]),[W(corr==='보일 법칙'?'샤를 법칙':'보일 법칙',corr==='보일 법칙'?'샤를은 온도–부피 그래프예요':'보일은 압력–부피 그래프예요'),W('압력 = 힘 ÷ 넓이','기체 법칙 그래프가 아니에요'),W('질량 보존 법칙','다른 단원이에요')],'graph',{fig:graphFig(k)});
 return single('그래프에 대한 설명으로 옳은 것은?',R(descs[0],nm[k]),[W(descs[1],nm[k]),W(k==='tv'?'압력이 일정하지 않은 조건이에요':'압력이 일정한 조건이에요',k==='tv'?'샤를은 압력 일정':'보일은 온도 일정'),W(k==='tv'?'입자 수가 늘어나서 부피가 커져요':'입자 수가 줄어서 부피가 줄어요','입자 수는 그대로예요')],'graph',{fig:graphFig(k)});
};
GEN.arc=()=>{const h=pick([1,2,3,4,5,6]);const d=h*15;if(rint(0,1))return numQ('북쪽 하늘을 카메라로 오래 찍었더니 그림처럼 찍혔어요. 몇 시간 동안 찍은 걸까요?',h,[d/10,h*2,h+1,h-1,d/30].filter(x=>x>0&&x===Math.round(x)),'시간','arc',{fig:trailFig(d),steps:['별은 1시간에 15°씩 돌아요',`${d}° ÷ 15° = ${h}시간`],rules:['지구 자전: 360° ÷ 24시간 = 15°/시간']});
 return numQ(`북쪽 하늘을 ${h}시간 동안 찍으면 별이 그리는 호의 중심각은?`,d,[h*30,h*10,h*12,h*1,d+15],'°','arc',{steps:['1시간에 15°',`15° × ${h} = ${d}°`]});};
GEN.dir=()=>{const [p,a,why]=pick(DIRS);const nm={e2w:'동 → 서',w2e:'서 → 동',ccw:'시계 반대 방향'};const wr=Object.keys(nm).filter(x=>x!==a).map(x=>W(nm[x],''));wr.push(W(a==='ccw'?'시계 방향':'남 → 북',a==='ccw'?'북쪽 하늘 별은 시계 반대로 돌아요':'이런 운동은 없어요'));
 return single(`“${p}”의 방향은?`,R(nm[a],why),wr,'dir',{rules:['지구 자전·공전, 달의 공전 = 서→동','일주 운동, 별의 연주 운동 = 동→서','태양의 연주 운동만 서→동']})};
GEN.cause=()=>{const [p,a]=pick(CAUSE);const nm={rot:'지구의 자전',rev:'지구의 공전',moon:'달의 공전'};return single(`“${p}” 이 현상의 원인은?`,R(nm[a],{rot:'하루 주기 현상',rev:'1년 주기 현상',moon:'한 달 주기 현상'}[a]),Object.keys(nm).filter(x=>x!==a).map(x=>W(nm[x],{rot:'하루 주기 현상의 원인이에요',rev:'1년 주기 현상의 원인이에요',moon:'한 달 주기 현상의 원인이에요'}[x])).concat([W('태양의 자전','중1 범위에서 다루는 원인이 아니에요')]),'cause')};
GEN.yr=()=>{const mode=rint(0,3);
 if(mode===0){const n=pick([1,2,3,4,6]);return numQ(`매일 같은 시각에 별자리를 관측하면 ${n}달 뒤에는 몇 도 이동해 있을까요?`,n*30,[n*15,n,n*1,n*13,n*60],'°','yr',{steps:['연주 운동: 한 달에 약 30°',`30° × ${n} = ${n*30}°`],rules:['지구 공전 360° ÷ 12달 = 30°/달 ≈ 1°/일','같은 시각 관측 시 별자리는 동→서로 이동']})}
 if(mode===1){const n=pick([10,15,20,30,45,60,90]);return numQ(`같은 시각에 관측할 때 별자리는 ${n}일 동안 약 몇 도 이동할까요?`,n,[n*15,n*2,n/2,n*13,Math.round(n/30)].filter(x=>x>0),'°','yr',{steps:['하루에 약 1°',`1° × ${n} = ${n}°`]})}
 if(mode===2){const n=pick([1,2,3]);const t=pick([9,10,11]);const ans=t-2*n;return single(`오늘 밤 ${t}시에 남쪽 하늘 한가운데(남중)에 있던 별이 ${n}달 뒤 같은 위치에 오는 시각은?`,R(hh(ans),`한 달에 30° = 2시간 일찍 → ${n}달이면 ${2*n}시간 일찍`),[W(hh(t+2*n),'별은 늦게가 아니라 일찍 떠요'),W(hh(t),'연주 운동 때문에 시각이 바뀌어요'),W(hh(t-n),'한 달 = 30° = 2시간이에요')],'yr',{steps:['한 달 30°','자전으로 15°는 1시간 → 30°는 2시간',`${n}달 → ${2*n}시간 일찍`],rules:['별은 매일 약 4분씩 일찍 떠요 (4분 × 30일 = 2시간)']})}
 const d=pick([15,30,45,60]);return numQ(`별은 매일 약 4분씩 일찍 떠요. ${d}일 뒤 같은 별은 몇 분 일찍 뜰까요?`,d*4,[d*2,d,d*15,d*4+30],'분','yr',{steps:[`4분 × ${d} = ${d*4}분`]})};
GEN.zod=()=>{const m=rint(1,12);const mid=rint(0,1);const ans=mid?zMid(m):zSun(m);const other=mid?zSun(m):zMid(m);
 const ws=shuf(ZOD.filter(z=>z!==ans&&z!==other)).slice(0,3).map(z=>W(z,''));ws.push(W(other,mid?`태양이 지나는 별자리예요 (낮에 떠서 안 보여요)`:`${m}월 한밤중 남쪽 하늘 별자리예요`));
 return single(`${m}월에 ${mid?'한밤중 남쪽 하늘에서 보이는':'태양이 지나는'} 별자리는?`,R(ans,mid?`태양(${other}) 반대편 = 6칸 건너편`:`1월 궁수부터 순서대로 ${m}번째`),ws,'zod',{rules:['태양 별자리: 1월 궁수 → 염소 → 물병 → 물고기 → 양 → 황소 → 쌍둥이 → 게 → 사자 → 처녀 → 천칭 → 전갈','한밤중 남쪽 = 태양 별자리의 6칸 건너편']})};
GEN.zodfig=()=>{const m=rint(1,12);const k=m-1;const ea=90+30*k+180;const mid=rint(0,1);const ans=mid?zMid(m):zSun(m);const other=mid?zSun(m):zMid(m);
 return single(`그림처럼 지구가 A 위치에 있을 때, ${mid?'한밤중에 남쪽 하늘에서 보이는':'태양이 지나는(태양 쪽에 있는)'} 별자리는?`,R(ans,mid?'한밤중엔 태양 반대쪽 하늘을 봐요 → 지구 바깥쪽 별자리':'지구에서 태양을 바라본 방향 너머의 별자리'),[W(other,mid?'태양 쪽 별자리예요 (낮이라 안 보여요)':'한밤중에 보이는 쪽이에요'),...shuf(ZOD.filter(z=>z!==ans&&z!==other)).slice(0,3).map(z=>W(z,''))],'zodfig',{fig:zodFig(ea,'A'),rules:['태양 쪽 = 태양이 지나는 별자리','바깥쪽 = 한밤중 남쪽 하늘 별자리']})};
GEN.zodseq=()=>{const k=rint(0,11);const n=pick([1,2,3]);const ans=ZOD[(k+n)%12];return single(`태양이 ${ZOD[k]}를 지난 뒤 ${n}달 후에 지나는 별자리는?`,R(ans,`태양은 별자리 사이를 서→동으로 한 달에 한 별자리씩`),shuf(ZOD.filter(z=>z!==ans&&z!==ZOD[k])).slice(0,3).map(z=>W(z,'')).concat([W(ZOD[(k-n+12)%12],'거꾸로 셌어요')]).filter((x,i,a)=>a.findIndex(y=>y.s===x.s)===i).slice(0,4),'zodseq',{rules:['궁수 → 염소 → 물병 → 물고기 → 양 → 황소 → 쌍둥이 → 게 → 사자 → 처녀 → 천칭 → 전갈']})};
GEN.mpos=()=>{const pool=[0,45,90,135,180,225,270,315];const off=rint(0,7);const lab=pool.map((a,i)=>({ang:a,label:KL[(i+off)%8]}));
 const names={0:'삭',45:'초승달',90:'상현달',135:'상현과 보름 사이 달',180:'보름달(망)',225:'보름과 하현 사이 달',270:'하현달',315:'그믐달'};
 const tgtA=pick([0,45,90,180,270,315]);const L=lab.find(x=>x.ang===tgtA);
 if(rint(0,1)){const marks=lab.map(x=>({...x,hi:x.ang===tgtA}));return single(`그림의 ${L.label} 위치에 달이 있을 때, 지구에서 보이는 달은?`,R(names[tgtA],`태양 방향(오른쪽)에서 시계 반대로 ${tgtA}° 위치 → ${names[tgtA]}`),PH.filter(p=>p[0]!==tgtA).map(p=>W(p[1],`${p[1]}은 ${p[0]}° 위치예요`)).slice(0,4),'mpos',{fig:orbitFig(marks),rules:['태양 쪽 = 삭, 반대쪽 = 망','태양에서 시계 반대 90° = 상현, 270° = 하현']})}
 const nm=names[tgtA];return single(`그림에서 ${nm}이 보일 때 달의 위치는?`,R(L.label,`${nm} = 태양 쪽에서 시계 반대 방향으로 ${tgtA}°`),shuf(lab.filter(x=>x.ang!==tgtA)).slice(0,4).map(x=>W(x.label,`이 위치는 ${names[x.ang]}`)),'mpos',{fig:orbitFig(lab),rules:['달은 시계 반대 방향으로 공전: 삭 → 초승 → 상현 → 망 → 하현 → 그믐']})};
GEN.mshape=()=>{const p=pick(PH.slice(1));const mode=rint(0,2);
 if(mode===0)return single('이 달의 이름은?',R(p[1],`${p[3]}`),PH.slice(1).filter(x=>x!==p).map(x=>W(x[1],x[3])).slice(0,4),'mshape',{fig:moonIcon(p[0],120)});
 if(mode===1)return single(`${p[1]}이 보이는 날은 음력으로 언제쯤일까요?`,R(p[2],''),PH.filter(x=>x!==p).map(x=>W(x[2],`${x[1]}의 날이에요`)).slice(0,4),'mshape');
 const opts=PH.slice(1);const ws=opts.filter(x=>x!==p).map(x=>W(x[1],`${x[1]}: ${x[3]}`));
 return fromItems(`${p[1]}의 모양으로 알맞은 것은?`,[R(p[1],p[3]),...ws.slice(0,3)],(its)=>({a:p[1],oh:its.map(it=>{const q=PH.find(x=>x[1]===it.s);return moonIcon(q[0],56)+'<span class="mut" style="margin-left:6px">'+'</span>'})}),'mshape',{keep:1})};
GEN.mfact=()=>{const p=pick(PH.slice(1));const mode=rint(0,1);
 if(mode)return single(`“${p[4]}”에 볼 수 있는 달은?`,R(p[1],p[2]),PH.slice(1).filter(x=>x!==p).map(x=>W(x[1],x[4])).slice(0,4),'mfact');
 const T=['달은 스스로 빛을 내지 못하고 햇빛을 반사해요','달은 지구 둘레를 서→동으로 공전해요','해 진 직후 같은 시각에 보면 달은 매일 동쪽으로 약 13°씩 이동해요','상현달은 오른쪽 반이 밝아요','보름달은 해 질 무렵 동쪽에서 떠서 밤새 보여요','달의 위상은 약 한 달 주기로 변해요'];
 const F=[['달은 스스로 빛을 내요','햇빛을 반사해요'],['하현달은 오른쪽 반이 밝아요','하현달은 왼쪽 반'],['초승달은 새벽에 동쪽 하늘에서 보여요','초승달은 해 진 직후 서쪽 하늘'],['그믐달은 해 진 직후 서쪽 하늘에서 보여요','그믐달은 새벽 동쪽 하늘'],['보름달은 한밤중에 서쪽 하늘에서 떠요','보름달은 해 질 무렵 동쪽에서 떠요'],['달은 동→서로 공전해요','서→동으로 공전해요'],['삭일 때 달은 지구를 사이에 두고 태양 반대편에 있어요','삭은 태양과 같은 방향(태양-달-지구)']];
 if(rint(0,1)){const f=pick(F);return single('달에 대한 설명으로 옳지 않은 것은?',{s:f[0],ok:false,why:'틀린 설명 → '+f[1],tag:'❌'},shuf(T).slice(0,4).map(t=>({s:t,ok:true,why:'옳은 설명',tag:'⭕ 옳음'})),'mfact')}
 return single('달에 대한 설명으로 옳은 것은?',R(pick(T),'옳은 설명'),shuf(F).slice(0,4).map(f=>W(f[0],f[1])),'mfact')};
GEN.ecl=()=>{const k=pick(['sol','lun']);const nm={sol:'일식',lun:'월식'};const ans=nm[k],oth=nm[k==='sol'?'lun':'sol'];
 if(rint(0,1))return single('그림과 같이 배치될 때 일어날 수 있는 현상은?',R(ans,k==='sol'?'태양-달-지구 → 달이 태양을 가림':'태양-지구-달 → 달이 지구 그림자 속'),[W(oth,k==='sol'?'월식은 태양-지구-달':'일식은 태양-달-지구'),W('달의 위상이 상현달이 돼요',k==='sol'?'이때 달은 삭이에요':'이때 달은 망이에요'),W('지구의 계절이 바뀌어요','계절은 공전·자전축 기울기 때문이에요')],'ecl',{fig:eclFig(k)});
 const F=ECLF.filter(x=>x[1]===k),G=ECLF.filter(x=>x[1]!==k);return single(`그림과 같은 배치에서 일어나는 현상에 대한 설명으로 옳은 것은?`,R(pick(F)[0],`${ans}의 특징`),shuf(G).slice(0,4).map(g=>W(g[0],`${oth}의 특징이에요`)),'ecl',{fig:eclFig(k)})};
GEN.eclf=()=>{const k=pick(['sol','lun']);const nm={sol:'일식',lun:'월식'};const F=shuf(ECLF.filter(x=>x[1]===k)).slice(0,rint(2,3)),G=shuf(ECLF.filter(x=>x[1]!==k)).slice(0,5-F.length);
 const its=shuf([...F.map(f=>({s:f[0],ok:true,why:`${nm[k]}의 특징`})),...G.map(g=>({s:g[0],ok:false,why:`${nm[g[1]]}의 특징이에요`}))]);its.forEach((x,i)=>x.lab=KL[i]);
 const right=its.filter(x=>x.ok).map(x=>x.lab).join(', ');
 const all=[right];const labs=its.map(x=>x.lab);while(all.length<5){const c=shuf(labs).slice(0,rint(1,3)).sort((a,b)=>labs.indexOf(a)-labs.indexOf(b)).join(', ');if(!all.includes(c))all.push(c)}
 return {q:`${nm[k]}에 대한 설명으로 옳은 것만을 <보기>에서 있는 대로 고른 것은?`,ctx:'<보기>\n'+its.map(x=>`${x.lab}. ${x.s}`).join('\n'),o:shuf(all),a:right,ex:its,type:'eclf',rules:['일식: 태양-달-지구, 삭, 태양 오른쪽부터, 일부 지역','월식: 태양-지구-달, 망, 달 왼쪽부터, 밤인 모든 지역']}};
GEN.eclwhy=()=>single('달은 한 달에 한 번씩 삭과 망이 되는데, 일식과 월식이 매달 일어나지 않는 까닭은?',R('달의 공전 궤도면이 지구의 공전 궤도면에 약 5° 기울어져 있어서','그래서 삭·망이어도 셋이 정확히 일직선이 되기 어려워요'),[W('달이 스스로 빛을 내지 않아서','위상 변화의 원인이에요'),W('지구의 자전 속도가 빨라서','관계없어요'),W('달의 크기가 태양보다 작아서','크기와 상관없어요'),W('달이 동→서로 공전해서','달은 서→동으로 공전해요')],'eclwhy');

const TYPES=[['pcond','압력이 커지는 조건·예','gas'],['pcalc','압력 계산 (힘÷넓이)','gas'],['pcomp','벽돌 압력 비교','gas'],['gasp','압력·기체 압력 개념','gas'],['bcalc','보일 법칙 계산','gas'],['case','생활 속 사례','gas'],['part','입자 변화','gas'],['graph','그래프 해석','gas'],
 ['arc','일주 운동 각도·시간','earth'],['dir','운동 방향','earth'],['cause','현상의 원인','earth'],['yr','연주 운동 계산','earth'],['zod','월별 별자리','earth'],['zodfig','별자리 그림 문제','earth'],['zodseq','태양의 별자리 이동','earth'],
 ['mpos','달의 위치 그림','moon'],['mshape','달 모양·음력','moon'],['mfact','달 개념','moon'],
 ['ecl','배치 그림','ecl'],['eclf','보기 고르기','ecl'],['eclwhy','매달 안 일어나는 이유','ecl']];

/* ===== 과학 추가 유형 ===== */
GEN.sexp=()=>{const m=rint(0,1);
 if(m){const V0=pick([60,120,240,360]);const Ps=[1,2,3,4,6].filter(p=>V0%p===0);const k=rint(0,Ps.length-1);const rows=Ps.map(p=>[p,V0/p]);
  return numIn(`온도가 일정할 때 기체의 압력과 부피를 측정한 표예요. (가)에 알맞은 값은?`,rows[k][1],[V0,rows[k][1]*2,V0-rows[k][1],rows[k][1]+10],' mL','sexp',{ctx:'압력(기압) | '+rows.map(r=>r[0]).join(' | ')+'\n부피(mL) | '+rows.map((r,i)=>i===k?'(가)':r[1]).join(' | '),steps:['온도 일정 → 보일 법칙: 압력 × 부피 = 일정',`${rows[0][0]} × ${rows[0][1]} = ${V0}`,`(가) = ${V0} ÷ ${rows[k][0]} = ${rows[k][1]}`],rules:['압력이 2배 → 부피 ½']})}
 const V=rint(5,10)*10,d=rint(1,4)*2;const T=[0,10,20,30,40];const rows=T.map((t,i)=>[t,V+d*i]);const k=rint(1,4);
 return numIn(`압력이 일정할 때 온도에 따른 기체의 부피를 측정한 표예요. (가)에 알맞은 값은?`,rows[k][1],[rows[k][1]+d,rows[k][1]-d,V*(k+1),V],' mL','sexp',{ctx:'온도(°C) | '+rows.map(r=>r[0]).join(' | ')+'\n부피(mL) | '+rows.map((r,i)=>i===k?'(가)':r[1]).join(' | '),steps:['압력 일정 → 샤를 법칙: 온도가 높아지면 부피가 일정하게 증가',`10°C마다 ${d} mL씩 늘어나요`,`(가) = ${rows[k][1]}`]})};
GEN.mobs=()=>{const ord=PH.slice(1);const pick4=shuf([0,1,2,3,4]).slice(0,4).sort((a,b)=>a-b);const its=pick4.map(i=>ord[i]);const lab=shuf(['A','B','C','D']);
 const shown=its.map((p,i)=>({p,l:lab[i]})).sort((a,b)=>a.l.localeCompare(b.l));const right=its.map((p,i)=>lab[i]).join(' → ');const all=new Set([right]);while(all.size<5)all.add(shuf(lab).join(' → '));
 const fig=`<div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap">${shown.map(s=>`<div style="text-align:center">${moonIcon(s.p[0],60)}<div style="font-weight:900">${s.l}</div></div>`).join('')}</div>`;
 return single('한 달 동안 해가 진 뒤나 새벽에 같은 장소에서 달을 관측해 그린 거예요. 관측한 순서대로 나열한 것은?',R(right,its.map(p=>p[1]).join(' → ')),[...all].filter(x=>x!==right).slice(0,4).map(x=>W(x,'')),'mobs',{fig,rules:['초승달 → 상현달 → 보름달 → 하현달 → 그믐달','오른쪽부터 차고, 오른쪽부터 이지러져요']})};
GEN.starmove=()=>{const m=rint(0,2);const h=rint(1,3);const hl=v=>v<12?`오후 ${v}시`:v===12?'밤 12시':`새벽 ${v-12}시`;
 const fig=`<svg viewBox="0 0 260 150" width="100%" style="max-width:280px" role="img" aria-label="남쪽 하늘"><path d="M20 130 A110 110 0 0 1 240 130" fill="none" stroke="var(--line)" stroke-dasharray="4 4"/><line x1="10" y1="130" x2="250" y2="130" stroke="var(--ink)" stroke-width="2"/><text x="20" y="146" font-size="12">동</text><text x="130" y="146" font-size="12" text-anchor="middle">남</text><text x="240" y="146" font-size="12" text-anchor="end">서</text><circle cx="130" cy="20" r="6" fill="#F5C451" stroke="var(--ink)"/><text x="140" y="24" font-size="12" font-weight="700">별 S</text></svg>`;
 if(m===0)return single(`오후 9시에 남쪽 하늘 한가운데에서 별 S를 보았어요. 같은 날 ${h}시간 뒤 별 S는 어디에 있을까요?`,R(`서쪽으로 ${15*h}° 이동한 곳`,'일주 운동: 동→서, 1시간에 15°'),[W(`동쪽으로 ${15*h}° 이동한 곳`,'일주 운동은 동→서'),W(`서쪽으로 ${30*h}° 이동한 곳`,'1시간에 15°'),W(`서쪽으로 ${h}° 이동한 곳`,'하루 1°는 연주 운동'),W('그대로 남쪽 하늘 한가운데','지구가 자전하니 움직여요')],'starmove',{fig,rules:['일주 운동: 1시간에 15°, 동→서']});
 if(m===1)return single(`오후 9시에 남쪽 하늘 한가운데에서 별 S를 보았어요. ${h}달 뒤 같은 시각(오후 9시)에 별 S는 어디에 있을까요?`,R(`서쪽으로 ${30*h}° 이동한 곳`,'연주 운동: 같은 시각엔 한 달에 30°씩 동→서'),[W(`동쪽으로 ${30*h}° 이동한 곳`,'같은 시각 관측 시 별은 서쪽으로'),W(`서쪽으로 ${15*h}° 이동한 곳`,'한 달에 30°'),W('그대로 남쪽 하늘 한가운데','지구가 공전하니 위치가 달라져요'),W(`서쪽으로 ${h}° 이동한 곳`,'하루 1°, 한 달 30°')],'starmove',{fig});
 return single(`오늘 오후 9시에 남쪽 하늘 한가운데 있던 별 S가 ${h}달 뒤 같은 자리에 오는 시각은?`,R(hl(9-2*h),'한 달에 2시간씩 일찍'),[W(hl(9+2*h),'늦어지는 게 아니라 일찍 와요'),W(hl(9-h),'한 달에 2시간'),W('오후 9시','연주 운동 때문에 시각이 바뀌어요')],'starmove',{fig})};
function eclIcon(kind,pos){/* pos: -1 왼쪽 일부, 0 전체, 1 오른쪽 일부 */const s=70,c=35,r=26;const off=pos*28;
 if(kind==='sol')return `<svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}"><circle cx="${c}" cy="${c}" r="${r}" fill="#F5C451"/><circle cx="${c+off}" cy="${c}" r="${r}" fill="#2a2f38"/></svg>`;
 return `<svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}"><circle cx="${c}" cy="${c}" r="${r}" fill="#e8e3c8"/><clipPath id="m${pos}${kind}"><circle cx="${c}" cy="${c}" r="${r}"/></clipPath><circle cx="${c+off}" cy="${c}" r="${r+6}" fill="#8b2c1d" opacity=".85" clip-path="url(#m${pos}${kind})"/></svg>`}
GEN.eclseq=()=>{const kind=pick(['sol','lun']);const seq=kind==='sol'?[1,0,-1]:[-1,0,1];const lab=shuf(['A','B','C']);const items=seq.map((p,i)=>({p,l:lab[i]}));const shown=items.slice().sort((a,b)=>a.l.localeCompare(b.l));
 const right=items.map(x=>x.l).join(' → ');const all=new Set([right]);while(all.size<5)all.add(shuf(['A','B','C']).join(' → '));if(all.size<5){}
 const fig=`<div style="display:flex;gap:16px;justify-content:center">${shown.map(s=>`<div style="text-align:center">${eclIcon(kind,s.p)}<div style="font-weight:900">${s.l}</div></div>`).join('')}</div>`;
 return single(`그림은 ${kind==='sol'?'일식':'월식'}이 일어나는 동안 ${kind==='sol'?'태양':'달'}의 모습을 순서 없이 나타낸 거예요. 일어난 순서대로 나열한 것은? (우리나라에서 남쪽 하늘을 볼 때)`,R(right,kind==='sol'?'달이 서→동으로 움직여 태양의 오른쪽(서쪽)부터 가려져요':'달이 서→동으로 움직여 지구 그림자에 왼쪽(동쪽)부터 들어가요'),[...all].filter(x=>x!==right).slice(0,4).map(x=>W(x,'')),'eclseq',{fig,rules:['일식: 태양의 오른쪽부터 / 월식: 달의 왼쪽부터']})};
TYPES.push(['sexp','실험 결과 표 해석 (보일·샤를)','gas'],['starmove','남쪽 하늘 별의 위치 변화','earth'],['mobs','달 관측 순서 배열','moon'],['eclseq','일식·월식 진행 순서','ecl']);
{const ord=['gas','earth','moon','ecl'];const ix=new Map(TYPES.map((y,i)=>[y,i]));TYPES.sort((p,q)=>ord.indexOf(p[2])-ord.indexOf(q[2])||ix.get(p)-ix.get(q))}

const SUBJ={key:'sci',tabs:[['note','개념 정리'],['game','빠른 게임'],['zod','별자리 매칭'],['bank','문제은행']],
 topics:[['gas','압력·기체'],['earth','지구의 운동·별'],['moon','달'],['ecl','일식·월식']],NOTE,GAMES,GEN,TYPES,
 extraTabs:{zod:rZod},figs:{moonIcon,orbitFig,zodFig,trailFig,eclFig,graphFig},
 onClick(d){if(d.zm){ZG.mode=d.zm;ZG.run=false;ZG.fin=false;render();return true}
  if(d.zsheet){ZG.sheet=!ZG.sheet;render();return true}
  if(d.zstart){zStart();render();return true}
  if(d.zquit){ZG.run=false;ZG.fin=false;render();return true}
  if(d.zl){ZG.selL=+d.zl;ZG.flash=null;render();return true}
  if(d.zr){if(ZG.selL===null)return true;const m=ZG.selL;const want=ZG.mode==='sun'?zSun(m):zMid(m);if(want===d.zr){ZG.done.add(m);ZG.selL=null;ZG.flash=null;if(ZG.done.size===6)zFinish()}else{ZG.miss++;ZG.flash=d.zr}render();return true}
  if(d.zo){if(ZOD.indexOf(d.zo)===ZG.step){ZG.step++;ZG.flash=null;if(ZG.step===12)zFinish()}else{ZG.miss++;ZG.flash=d.zo}render();return true}
  return false}};
