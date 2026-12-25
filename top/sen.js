/* 千年桜の約束：令和と平安が入れかわる絵、散る花びら、立ち読み、新しい話の追加 */
const KA=$('#kae'),KR=$('#kr'),setX=v=>{KR.value=v;KA.style.setProperty('--x',v+'%')};let kh=0;
function sweep(to,ms=1500){const from=+KR.value,t0=performance.now(),id=++kh;(function f(t){if(id!==kh)return;const p=Math.min(1,(t-t0)/ms),q=p<.5?4*p*p*p:1-(-2*p+2)**3/2;setX(from+(to-from)*q);if(p<1)requestAnimationFrame(f)})(t0)}
KR.oninput=()=>{kh=-1e9;auto=false;KA.style.setProperty('--x',KR.value+'%')};
let auto=!calm,onK=true;new IntersectionObserver(([e])=>onK=e.isIntersecting,{threshold:.4}).observe(KA);
if(calm)setX(50);else{const seq=[0,100];let i=0;setTimeout(function go(){if(auto&&moving&&onK&&!document.hidden)sweep(seq[i++%2]);setTimeout(go,4600)},1100)}
if(!calm)$('#hana').innerHTML=Array.from({length:narrow()?9:16},(_,i)=>`<i style="left:${(i*37+11)%104}%;--w:${14+i*7%18}px;--t:${9+i*5%8}s;--d:-${i*1.7}s"></i>`).join('');
{const s=document.createElement('button');s.type='button';s.className='stop';s.setAttribute('aria-pressed','false');s.setAttribute('aria-label','動きを止める');s.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="p" d="M8 5v14M16 5v14"/><path class="g" d="M7 4.500v15l12-7.500z"/></svg><span>動きを止める</span>';if(!calm){$('.sh').append(s);s.onclick=()=>{moving=!moving;kh=-1e9;s.setAttribute('aria-pressed',!moving);const t=moving?'動きを止める':'動かす';s.setAttribute('aria-label',t);s.lastElementChild.textContent=t;document.body.classList.toggle('tomaru',!moving)}}}
/* 立ち読み：右から左 */
const YO=$('#yo'),LI=[...YO.children],YN=$('#yn'),YM=$('#ym');
const step=d=>{const w=LI[1].getBoundingClientRect().left-LI[0].getBoundingClientRect().left;YO.scrollBy({left:d*w*Math.max(1,Math.floor(YO.clientWidth/-w*.8)),behavior:calm?'auto':'smooth'})},yst=()=>{const m=YO.scrollWidth-YO.clientWidth,x=Math.abs(YO.scrollLeft);YM.disabled=x<8;YN.disabled=x>m-8};
YN.onclick=()=>step(1);YM.onclick=()=>step(-1);YO.addEventListener('scroll',yst,{passive:true});YO.onkeydown=e=>{if(e.key==='ArrowLeft'){step(1);e.preventDefault()}if(e.key==='ArrowRight'){step(-1);e.preventDefault()}};addEventListener('resize',yst);yst();
$('#ni').addEventListener('click',()=>keep('2話'));
/* 新しい話が公開されたら、自動の一覧から足す（本番だけ） */
if(document.body.dataset.json)fetch(document.body.dataset.json,{cache:'no-store'}).then(r=>r.json()).then(d=>{const have=links.length,L=d.episodes.filter(x=>x.published&&x.url),N=L.filter(x=>x.ep>have);$('#kazu').textContent=L.length;
 for(let i=0;i<N.length;i+=3){const o=document.createElement('ol');o.className='r3';o.innerHTML=N.slice(i,i+3).map(x=>`<li><a href="${esc(x.url)}" data-n="${+x.ep}話"><span class="ji">${+x.ep}</span><b><i>第${+x.ep}話</i>${esc(x.title.replace(/^第\d+話「?|」$/g,''))}</b></a></li>`).join('');$('#kom').append(o);links.push(...o.querySelectorAll('a'))}if(N.length)shiori()}).catch(()=>{});
