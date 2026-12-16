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
