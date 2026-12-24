/* どのページでも使う物。index・business・hub・map の4枚がこれを先に読む */
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`),wait=ms=>new Promise(r=>setTimeout(r,ms));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,narrow=()=>innerWidth<=860;let moving=!calm;
const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12-7.500z"/></svg>',ARROW=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d<0?'m15 5-7 7 7 7':'m9 5 7 7-7 7'}"/></svg>`;
const day=d=>{const [y,m,n]=d.split('-').map(Number);return {md:`${m}/${n}`,w:'日月火水木金土'[new Date(y,m-1,n).getDay()],full:`${y}.${m}.${n}`}};
const cut=s=>esc(s).replace(/([のをに])(?=.{3})/g,'$1\u200b'); // 長い名前は、助詞の後ろで折り返す
const views=n=>n>=1e4?`${Math.floor(n/1e4)}万回再生`:`${n.toLocaleString()}回再生`;

const pauseJobs=[],seen=new Set();
/* しきぶちゃん：足もとを基準に置く。ポーズは、跳ねた一番上で替える */
class Shikibu{
 constructor(el,poses,rest){this.el=el;this.img=el.firstElementChild;this.poses=poses;this.i=0;this.rest=rest;this.set(rest);poses.forEach(p=>new Image().src=`/top/pose/${p}.webp`);el.onclick=()=>{let p;do p=this.poses[this.i++%this.poses.length];while(p===this.now);this.hop(p,1900)}}
 size(h){this.k=h/754;this.el.style.setProperty('--k',this.k);this.set(this.now)}
 set(p){this.now=p;const [w,h,a]=D.pose[p],k=this.k||.5,s=this.img.style;this.img.src=`/top/pose/${p}.webp`;s.width=w*k+'px';s.height=h*k+'px';s.left=-a*k+'px';s.transformOrigin=a/w*100+'% 100%'}
 async hop(p,back){const id=this.id=Symbol();if(calm){this.set(p)}else{this.img.animate([{translate:'0 0',scale:'1 1'},{translate:'0 0',scale:'1.05 .92',offset:.2},{translate:'0 -6%',scale:'.98 1.03',offset:.52},{translate:'0 0',scale:'1.04 .95',offset:.8},{translate:'0 0',scale:'1 1'}],{duration:460,easing:'ease-out'});await wait(230);if(this.id!==id)return;this.set(p)}
  if(back){await wait(back);if(this.id===id)this.hop(this.rest)}}
}

/* 大きく見る */
document.body.insertAdjacentHTML('beforeend','<dialog id="view" aria-labelledby="vT"><button type="button" class="x" id="vX" aria-label="閉じる"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button><div class="vb"><div class="vm" id="vM"></div><div class="vt"><p id="vK"></p><h3 id="vT"></h3><p id="vD"></p><div class="vl" id="vL"></div></div></div></dialog>');
const dlg=$('#view'),vm=$('#vM');let backTo;
function openView(from,media,kind_,title,textV,links){backTo=from;vm.innerHTML=media;$('#vK').textContent=kind_;$('#vT').textContent=title;$('#vD').textContent=textV;$('#vL').innerHTML=links.map(([n,u],i)=>`<a class="btn ${i?'sub':''}" href="${esc(u)}">${esc(n)}</a>`).join('');const r=from.getBoundingClientRect();dlg.showModal();dlg.scrollTop=0;
 if(!calm){const q=dlg.getBoundingClientRect();dlg.animate([{transform:`translate(${r.left+r.width/2-q.left-q.width/2}px,${r.top+r.height/2-q.top-q.height/2}px) scale(${Math.max(.1,r.width/q.width)},${Math.max(.1,r.height/q.height)})`,opacity:.2},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'})}
 const st=vm.querySelector('.st');if(!st)return;const [p,n]=vm.querySelectorAll('.sq'),c=vm.querySelector('output'),N=st.children.length,at=()=>Math.round(st.scrollLeft/st.clientWidth),upd=()=>{const i=at();c.textContent=`${i+1} / ${N}`;p.disabled=!i;n.disabled=i>=N-1},go=d=>st.scrollTo({left:(at()+d)*st.clientWidth,behavior:calm?'auto':'smooth'});p.onclick=()=>go(-1);n.onclick=()=>go(1);st.onscroll=upd;st.onclick=()=>at()<N-1?go(1):go(1-N);dlg.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(d)}};upd()}
const strip=(l,alt)=>l.length<2?`<img src="${l[0]}" alt="${esc(alt)}">`:`<div class="st">${l.map((s,i)=>`<div><img src="${s}" alt="${esc(alt)} ${i+1}枚目" ${i>1?'loading="lazy"':''}></div>`).join('')}</div><div class="ct"><button type="button" class="sq" aria-label="前へ">${ARROW(-1)}</button><output></output><button type="button" class="sq" aria-label="次へ">${ARROW(1)}</button></div>`;
const clipTag=v=>`<video src="/top/video/${v}.mp4" poster="/top/video/${v}.webp" muted loop playsinline controls ${calm?'':'autoplay'}></video>`;
function viewWork(w,b){openView(b,w.vid?clipTag(w.vid):strip(w.img.map(i=>`/top/img/${i}.webp`),w.who+' '+w.job),w.who,w.job,w.text+(w.vid?'ここでは一部だけを、音なしで流しています。':''),[['お仕事の相談をする','#order'],...(w.url?[[w.link,w.url]]:[]),...(w.more?[w.more]:[])])}
function viewPages(m,k,b){openView(b,strip(m.pages,m.title),k,m.title,'横に送って、最後まで読めます。',[['ブログで読む',m.url]])}
function viewVideo(v,b){openView(b,!v.src?`<img src="${v.thumb}" alt="${esc(v.title)}">`:`<video src="${v.src}.mp4" poster="${v.src}.webp" muted loop playsinline controls ${calm?'':'autoplay'}></video>`,'動画',v.title,(v.views?views(v.views)+'。':'')+(v.src?'ここでは一部だけを、音なしで流しています。':''),[['YouTubeで全部見る','https://www.youtube.com/shorts/'+v.id]])}
$('#vX').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close();const a=e.target.closest('a[href="#order"]');if(a){backTo=null;dlg.close()}};dlg.onclose=()=>{vm.innerHTML='';dlg.onkeydown=null;backTo?.focus({preventScroll:true})};

/* 画面に入ったら動かし、出たら止める動画 */
const vo=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{on?seen.add(v):seen.delete(v);on&&moving?v.play().catch(()=>{}):v.pause()}),{threshold:.35}),watch=box=>box.querySelectorAll('[data-auto]').forEach(v=>vo.observe(v));
function setMoving(on){moving=on;const b=$('#stop');if(b){b.setAttribute('aria-pressed',!on);b.lastChild.textContent=on?'動きを止める':'動かす'}seen.forEach(v=>on?v.play().catch(()=>{}):v.pause());pauseJobs.forEach(f=>f(on))}
if($('#stop'))$('#stop').onclick=()=>setMoving(!moving);

/* 納期の目安と相談メール（index と business で同じ物）。濃い所＝描く時間、うすい所＝ご確認とやりとりの時間 */
if($('#orderBox')){
 $('#orderBox').innerHTML=`<div class="speed" id="speed" role="group" aria-label="進め方"><button type="button" data-r="0" aria-pressed="true">ふつうの進め方</button><button type="button" data-r="1" aria-pressed="false">お急ぎの時</button><p id="speedText" aria-live="polite"></p></div>
<div class="og"><div><div class="menu" id="menu" role="group" aria-label="頼みたいもの"></div><p class="key"><i></i>描く時間<i class="l"></i>ご確認とやりとりの時間</p></div>
<div class="mail"><h3>相談メール</h3><pre id="mailText"></pre><div class="mb"><a class="btn" id="mailGo" href="mailto:buson@takerbiz.com">メールを開く</a><button type="button" class="btn sub" id="mailCopy">文をコピー</button></div><p class="to">あて先　<b>buson@takerbiz.com</b><br>お見積りは無料です。</p></div></div>`;
 const menu=$('#menu'),DAYS=28,pick=new Set([0]);let rush=0;
 menu.innerHTML='<div class="sc" aria-hidden="true"><span>できること</span><i><b>1週間</b><b>2週間</b><b>3週間</b><b>4週間</b></i></div>'+D.menu.map((m,i)=>`<button type="button" data-i="${i}" aria-pressed="${!i}"><span class="n"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.500 5 5L19 7"/></svg><b>${m[0]}</b><small>${m[6]}</small></span><span class="t">${m[2]?'<em><i></i></em>':''}<strong></strong></span></button>`).join('');
 const rows=[...menu.querySelectorAll('button')],text=()=>{const l=[...pick].sort((a,b)=>a-b).map(i=>'・'+D.menu[i][0]);return `ご依頼・ご質問内容をご記入ください。\n\n○お名前：\n○会社名：\n○ご興味のサービス：\n${l.length?l.join('\n'):'（左の一覧から選べます）'}\n${rush?'○お急ぎ：はい（　月　日までに必要）':'○ご希望の時期：'}\n○ご相談の内容：\n`};
 const mail=()=>{const t=text();$('#mailText').textContent=t;$('#mailGo').href=`mailto:buson@takerbiz.com?subject=${encodeURIComponent((rush?'【お急ぎ】':'')+'お問い合わせ - BUSON STUDIO')}&body=${encodeURIComponent(t.replace('（左の一覧から選べます）',''))}`};
 const bars=()=>{rows.forEach((b,i)=>{const [,make,long,t,fast,ft]=D.menu[i],end=rush?fast:long,s=b.querySelector('strong'),e=b.querySelector('em');s.textContent=!long?'ご相談':rush?ft:t;if(e){e.style.width=end/DAYS*100+'%';e.firstChild.style.width=Math.min(100,make/end*100)+'%';s.style.left=end>=DAYS?'3%':`calc(${end/DAYS*100}% + 9px)`}else s.style.left='3%'});
  $('#speedText').textContent=rush?'ご確認のお返事が早いほど、早くお渡しできます。日にちが決まっている時は、まず日にちをお知らせください。料金はお見積りでお伝えします。':'うすい所は、ご確認とやりとりの時間です。ここが短くなると、納品も早くなります。'};bars();mail();
 menu.onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;pick.has(i)?pick.delete(i):pick.add(i);b.setAttribute('aria-pressed',pick.has(i));mail()};
 $('#speed').onclick=e=>{const b=e.target.closest('button');if(!b)return;rush=+b.dataset.r;$('#speed').querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q===b));bars();mail()};
 $('#mailCopy').onclick=async({currentTarget:b})=>{let ok=true;try{await navigator.clipboard.writeText(text())}catch{ok=false;const r=document.createRange();r.selectNodeContents($('#mailText'));const s=getSelection();s.removeAllRanges();s.addRange(r)}b.textContent=ok?'コピーしました':'文を選びました';clearTimeout(b.t);b.t=setTimeout(()=>b.textContent='文をコピー',2200)};
}
/* フォロワー：顔1つ＝1万人。触った所から、となりへ順に跳ねる */
if($('#faces')){
 const box=$('#faces');let n=0;box.innerHTML=D.fans.map(([name,num,k,note])=>`<div class="fg f${k}"><p><b>${name}</b><strong>${num}</strong>${note?`<small>${note}</small>`:''}</p><button type="button" aria-label="${name}のフォロワー ${num}">${Array.from({length:k},()=>`<i style="--f:${(n++*5+(n/10|0)*3)%12}"></i>`).join('')}</button></div>`).join('');
 const all=[...box.querySelectorAll('i')],wave=(x,y)=>{if(calm)return;for(const f of all){const r=f.getBoundingClientRect(),d=Math.hypot(r.left+r.width/2-x,r.top+r.height/2-y);f.animate([{translate:'0 0'},{translate:'0 -46%',offset:.4,easing:'ease-in'},{translate:'0 0',offset:.75},{translate:'0 -9%',offset:.87},{translate:'0 0'}],{duration:620,delay:d*1.15,easing:'ease-out'})}};
 box.onclick=e=>{const b=e.target.closest('button');if(!b)return;const r=b.getBoundingClientRect();wave(e.clientX||r.left,e.clientY||r.top)};
 let done=false;new IntersectionObserver(([e])=>{if(e.isIntersecting&&!done&&moving){done=true;const r=box.getBoundingClientRect();wave(r.left,r.top+r.height/2)}},{threshold:.4}).observe(box);
}
/* 年表：続いている物は帯で見せる */
if($('#years'))$('#years').innerHTML=`<div class="yh" aria-hidden="true">${Array.from({length:11},(_,i)=>`<b>${2016+i}</b>`).join('')}</div>`+D.years.map(([n,l])=>`<div class="yr"><h3>${n}</h3><ul>${l.map(([a,b,t,big,when])=>`<li class="${big?'hot':''}" style="--a:${a-2015};--b:${b-2014}"><time>${when||(a===b?a:`<s>${a}–${b}</s>`)}</time><span>${t}</span></li>`).join('')}</ul></div>`).join('');

/* 下の一覧 */
$('#sns').innerHTML=D.sns.map(([n,u])=>`<a href="${u}">${n}</a>`).join('');$('#fl').innerHTML=D.fl.map(([n,u])=>`<a href="${u}">${n}</a>`).join('');
/* 目印つきのアドレス（#contact など）で来た時は、絵と字がそろってから、もう一度そこへ合わせる。自分で動かし始めた人には、何もしない */
if(location.hash.length>1){let go=true;for(const t of ['wheel','touchstart','keydown','pointerdown'])addEventListener(t,()=>go=false,{once:true,passive:true});const snap=()=>go&&document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});addEventListener('load',()=>{snap();document.fonts?.ready.then(snap);setTimeout(snap,700)})}
