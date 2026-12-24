const D={"pose":{"clap":[282,798,145],"doya":[346,788,177],"guts":[262,769,131],"joy":[374,800,182],"laugh":[339,705,216],"niyari":[293,788,137],"point":[300,773,168],"stand":[253,754,126],"talk":[372,808,140],"tere":[294,769,145],"wave":[310,764,184],"wow":[325,783,208]},"works":[{"img":["speak1","speak2","speak4"],"vid":"speak","url":"https://www.instagram.com/p/DbfeJK-kkfw/","who":"Speak","job":"AI英語會話App的漫畫和動畫","text":"把「早知道就學好英文」的瞬間，做成10張Instagram漫畫和一支動畫。","link":"在Instagram看（日文）"},{"img":["police","police2"],"url":"/kiji/20260407.html","who":"長崎縣警察","job":"防範犯罪共鳴大使（連續6年）","text":"式部醬從2021年起連續6年擔任。我們製作防範犯罪海報，用共鳴小事提醒大家鎖門、小心電話詐騙和社群上的犯罪。","link":"閱讀文章（日文）"},{"vid":"airbnb","url":"https://www.instagram.com/buson2025/","who":"Airbnb","job":"Airbnb控的共鳴","text":"在Instagram用漫畫和影片，介紹訂房服務Airbnb的優點。","link":"在Instagram看（日文）","img":["airbnb1"]},{"img":["sony"],"who":"SONY","job":"NURO Hikari宣傳漫畫","text":"為網路服務NURO Hikari製作宣傳漫畫。"},{"img":["nissin"],"who":"日清Cisco","job":"Coconut Sable餅乾包裝合作","text":"期間限定，在日本全國販售。我們負責6款全新包裝插圖和內包裝的16種校園共鳴，也在Instagram和YouTube介紹。"},{"img":["netflix"],"url":"https://www.instagram.com/p/C9jFhW0PaZi/","who":"Netflix","job":"「地面師」宣傳漫畫","text":"以劇情為靈感，製作「房地產詐騙的共鳴」，在Instagram介紹。","link":"在Instagram看（日文）"},{"img":["coke"],"url":"https://www.instagram.com/p/Cs3K6STp4il/","who":"可口可樂","job":"爽健美茶宣傳漫畫","text":"讓悶悶的日子多一點開朗。用「心情悶悶的共鳴」傳達的宣傳活動。","link":"在Instagram看（日文）"}],"menu":[["社群宣傳",1,7,"約1週",3,"最快3天","在Instagram、TikTok、YouTube、X、Threads和漫畫部落格介紹","SNSでPR"],["廣告插圖",3,14,"1～2週",4,"最快3天","用於廣告和社群貼文","広告イラスト"],["漫畫與故事",6,21,"2～3週",8,"最快1週","把商品用法或公司的想法畫成漫畫","漫画・ストーリー"],["包裝設計",6,21,"2～3週",8,"最快1週","把角色放上商品","パッケージデザイン"],["動畫影片",9,28,"2～4週",12,"最快10天","適合社群的短篇動畫","アニメ動画"],["角色設計",6,28,"2～4週",8,"最快1週","全新角色，也能做LINE貼圖","キャラクターデザイン"],["活動合作",0,0,"",0,"","店面活動和展覽","イベントのコラボ"],["角色授權",0,0,"",0,"","把式部醬用在商品和宣傳上","キャラクターの使用許諾"]],"fans":[["Instagram","超過60萬人",60,""],["TikTok","16.4萬人",16,""],["X","15.6萬人",16,"兩個帳號合計"],["YouTube","14.4萬人",14,"2019年突破10萬人"]],"years":[["BUSON",[[2016,2017,"持續畫、持續發，一年半沒有回應",0,"2016年5月"],[2018,2018,"成為自由工作者",0,"2017年底"],[2019,2026,"<i>2018年12月3日，<\/i>成立TAKER Inc.",0,"2018年12月3日"]]],["作品",[[2017,2017,"式部醬誕生",0],[2018,2021,"超現代版源氏物語，全853話",0]]],["Livedoor部落格獎",[[2019,2019,"首獎",0],[2020,2020,"最優秀首獎",1],[2021,2026,"連續6年進入名人堂",1]]],["長崎縣警察",[[2021,2026,"連續6年擔任「防範犯罪共鳴大使」",1]]],["政府宣傳",[[2024,2025,"日本公平交易委員會（連續2年）",0],[2025,2025,"長崎和平文化祭",0]]],["電視與雜誌",[[2021,2021,"登上電視節目「松子會議」",0],[2023,2023,"登上雜誌「Brain」",0]]]],"sns":[["X","https://x.com/BUSON2025"],["YouTube","https://www.youtube.com/channel/UCtRCF2NLRULCmf-oLAF455w"],["Instagram","https://www.instagram.com/buson2025/"],["TikTok","https://www.tiktok.com/@buson2025"],["Threads","https://www.threads.com/@buson2025"],["Shikibu World","https://shikibuworld.com/zh-tw/"]],"fl":[["BUSON STUDIO首頁（日文）","/"],["公司資訊（日文）","/company.html"],["二次創作與NFT指南（英文）","https://shikibuworld.com/en/guideline/"],["隱私權政策（日文）","/privacy.html"]]};

const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`),wait=ms=>new Promise(r=>setTimeout(r,ms));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,narrow=()=>innerWidth<=860;let moving=!calm;
const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12-7.500z"/></svg>',ARROW=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d<0?'m15 5-7 7 7 7':'m9 5 7 7-7 7'}"/></svg>`;

const pauseJobs=[],seen=new Set();

class Shikibu{
 constructor(el,poses,rest){this.el=el;this.img=el.firstElementChild;this.poses=poses;this.i=0;this.rest=rest;this.set(rest);poses.forEach(p=>new Image().src=`/top/pose/${p}.webp`);el.onclick=()=>{let p;do p=this.poses[this.i++%this.poses.length];while(p===this.now);this.hop(p,1900)}}
 size(h){this.k=h/754;this.el.style.setProperty('--k',this.k);this.set(this.now)}
 set(p){this.now=p;const [w,h,a]=D.pose[p],k=this.k||.5,s=this.img.style;this.img.src=`/top/pose/${p}.webp`;s.width=w*k+'px';s.height=h*k+'px';s.left=-a*k+'px';s.transformOrigin=a/w*100+'% 100%'}
 async hop(p,back){const id=this.id=Symbol();if(calm){this.set(p)}else{this.img.animate([{translate:'0 0',scale:'1 1'},{translate:'0 0',scale:'1.05 .92',offset:.2},{translate:'0 -6%',scale:'.98 1.03',offset:.52},{translate:'0 0',scale:'1.04 .95',offset:.8},{translate:'0 0',scale:'1 1'}],{duration:460,easing:'ease-out'});await wait(230);if(this.id!==id)return;this.set(p)}
  if(back){await wait(back);if(this.id===id)this.hop(this.rest)}}
}


document.body.insertAdjacentHTML('beforeend','<dialog id="view" aria-labelledby="vT"><button type="button" class="x" id="vX" aria-label="關閉"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button><div class="vb"><div class="vm" id="vM"></div><div class="vt"><p id="vK"></p><h3 id="vT"></h3><p id="vD"></p><div class="vl" id="vL"></div></div></div></dialog>');
const dlg=$('#view'),vm=$('#vM');let backTo;
function openView(from,media,kind_,title,textV,links){backTo=from;vm.innerHTML=media;$('#vK').textContent=kind_;$('#vT').textContent=title;$('#vD').textContent=textV;$('#vL').innerHTML=links.map(([n,u],i)=>`<a class="btn ${i?'sub':''}" href="${esc(u)}">${esc(n)}</a>`).join('');const r=from.getBoundingClientRect();dlg.showModal();dlg.scrollTop=0;
 if(!calm){const q=dlg.getBoundingClientRect();dlg.animate([{transform:`translate(${r.left+r.width/2-q.left-q.width/2}px,${r.top+r.height/2-q.top-q.height/2}px) scale(${Math.max(.1,r.width/q.width)},${Math.max(.1,r.height/q.height)})`,opacity:.2},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'})}
 const st=vm.querySelector('.st');if(!st)return;const [p,n]=vm.querySelectorAll('.sq'),c=vm.querySelector('output'),N=st.children.length,at=()=>Math.round(st.scrollLeft/st.clientWidth),upd=()=>{const i=at();c.textContent=`${i+1} / ${N}`;p.disabled=!i;n.disabled=i>=N-1},go=d=>st.scrollTo({left:(at()+d)*st.clientWidth,behavior:calm?'auto':'smooth'});p.onclick=()=>go(-1);n.onclick=()=>go(1);st.onscroll=upd;st.onclick=()=>at()<N-1?go(1):go(1-N);dlg.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(d)}};upd()}
const strip=(l,alt)=>l.length<2?`<img src="${l[0]}" alt="${esc(alt)}">`:`<div class="st">${l.map((s,i)=>`<div><img src="${s}" alt="${esc(alt)}，第${i+1}張" ${i>1?'loading="lazy"':''}></div>`).join('')}</div><div class="ct"><button type="button" class="sq" aria-label="上一張">${ARROW(-1)}</button><output></output><button type="button" class="sq" aria-label="下一張">${ARROW(1)}</button></div>`;
const clipTag=v=>`<video src="/top/video/${v}.mp4" poster="/top/video/${v}.webp" muted loop playsinline controls ${calm?'':'autoplay'}></video>`;
function viewWork(w,b){openView(b,w.vid?clipTag(w.vid):strip(w.img.map(i=>`/top/img/${i}.webp`),w.who+' '+w.job),w.who,w.job,w.text+(w.vid?"這裡只播放一小段，沒有聲音。":''),[["洽詢合作",'#order'],...(w.url?[[w.link,w.url]]:[]),...(w.more?[w.more]:[])])}
$('#vX').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close();const a=e.target.closest('a[href="#order"]');if(a){backTo=null;dlg.close()}};dlg.onclose=()=>{vm.innerHTML='';dlg.onkeydown=null;backTo?.focus({preventScroll:true})};


const vo=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{on?seen.add(v):seen.delete(v);on&&moving?v.play().catch(()=>{}):v.pause()}),{threshold:.35}),watch=box=>box.querySelectorAll('[data-auto]').forEach(v=>vo.observe(v));
function setMoving(on){moving=on;const b=$('#stop');if(b){b.setAttribute('aria-pressed',!on);b.lastChild.textContent=on?"暫停":"播放"}seen.forEach(v=>on?v.play().catch(()=>{}):v.pause());pauseJobs.forEach(f=>f(on))}
if($('#stop'))$('#stop').onclick=()=>setMoving(!moving);


if($('#orderBox')){
 $('#orderBox').innerHTML=`<div class="speed" id="speed" role="group" aria-label="進行方式"><button type="button" data-r="0" aria-pressed="true">一般時程</button><button type="button" data-r="1" aria-pressed="false">趕時間</button><p id="speedText" aria-live="polite"></p></div>
<div class="og"><div><div class="menu" id="menu" role="group" aria-label="需要的項目"></div><p class="key"><i></i>繪製時間<i class="l"></i>您確認和雙方往來的時間</p></div>
<div class="mail"><h3>洽詢信件</h3><pre id="mailText"></pre><div class="mb"><a class="btn" id="mailGo" href="mailto:buson@takerbiz.com">開啟信件</a><button type="button" class="btn sub" id="mailCopy">複製內容</button></div><p class="to">收件人 <b>buson@takerbiz.com</b><br>報價免費。<br>可以用中文或英文寫信給我們。</p></div></div>`;
 const menu=$('#menu'),DAYS=28,pick=new Set([0]);let rush=0;
 menu.innerHTML='<div class="sc" aria-hidden="true"><span>服務項目</span><i><b>1週</b><b>2週</b><b>3週</b><b>4週</b></i></div>'+D.menu.map((m,i)=>`<button type="button" data-i="${i}" aria-pressed="${!i}"><span class="n"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.500 5 5L19 7"/></svg><b>${m[0]}</b><small>${m[6]}</small></span><span class="t">${m[2]?'<em><i></i></em>':''}<strong></strong></span></button>`).join('');
 const rows=[...menu.querySelectorAll('button')],text=()=>{const p=[...pick].sort((a,b)=>a-b),J=p.map(i=>D.menu[i][7]).join('・');return `請告訴我們您的案子。\n\n○ 姓名: \n○ 公司名稱: \n○ 國家／地區: \n○ 需要的項目: \n${p.length?p.map(i=>'• '+D.menu[i][0]).join('\n'):"（請從列表選擇）"}\n○ ${rush?"趕時間：是，需要的日期":"希望時間"}: \n○ 洽詢內容: \n\n[工作人員用] 台湾の中国語のページから／${J||'選択なし'}${rush?'／お急ぎ':''}`};
 const mail=()=>{const t=text();$('#mailText').textContent=t;$('#mailGo').href=`mailto:buson@takerbiz.com?subject=${encodeURIComponent((rush?"【急件】":'')+"合作洽詢 - BUSON STUDIO")}&body=${encodeURIComponent(t.replace("（請從列表選擇）",''))}`};
 const bars=()=>{rows.forEach((b,i)=>{const [,make,long,t,fast,ft]=D.menu[i],end=rush?fast:long,s=b.querySelector('strong'),e=b.querySelector('em');s.textContent=!long?"請洽詢":rush?ft:t;if(e){e.style.width=end/DAYS*100+'%';e.firstChild.style.width=Math.min(100,make/end*100)+'%';s.style.left=end>=21?'3%':`calc(${end/DAYS*100}% + 9px)`}else s.style.left='3%'});
  $('#speedText').textContent=rush?"您越快回覆草稿，我們就能越快交件。如果日期已經確定，請先告訴我們。費用會寫在報價單裡。":"淺色部分是您確認和雙方往來的時間。這段越短，就能越早交件。"};bars();mail();
 menu.onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;pick.has(i)?pick.delete(i):pick.add(i);b.setAttribute('aria-pressed',pick.has(i));mail()};
 $('#speed').onclick=e=>{const b=e.target.closest('button');if(!b)return;rush=+b.dataset.r;$('#speed').querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q===b));bars();mail()};
 $('#mailCopy').onclick=async({currentTarget:b})=>{let ok=true;try{await navigator.clipboard.writeText(text())}catch{ok=false;const r=document.createRange();r.selectNodeContents($('#mailText'));const s=getSelection();s.removeAllRanges();s.addRange(r)}b.textContent=ok?"已複製":"已選取內容";clearTimeout(b.t);b.t=setTimeout(()=>b.textContent="複製內容",2200)};
}

if($('#faces')){
 const box=$('#faces');let n=0;box.innerHTML=D.fans.map(([name,num,k,note])=>`<div class="fg f${k}"><p><b>${name}</b><strong>${num}</strong>${note?`<small>${note}</small>`:''}</p><button type="button" aria-label="${name}追蹤人數${num}">${Array.from({length:k},()=>`<i style="--f:${(n++*5+(n/10|0)*3)%12}"></i>`).join('')}</button></div>`).join('');
 const all=[...box.querySelectorAll('i')],wave=(x,y)=>{if(calm)return;for(const f of all){const r=f.getBoundingClientRect(),d=Math.hypot(r.left+r.width/2-x,r.top+r.height/2-y);f.animate([{translate:'0 0'},{translate:'0 -46%',offset:.4,easing:'ease-in'},{translate:'0 0',offset:.75},{translate:'0 -9%',offset:.87},{translate:'0 0'}],{duration:620,delay:d*1.15,easing:'ease-out'})}};
 box.onclick=e=>{const b=e.target.closest('button');if(!b)return;const r=b.getBoundingClientRect();wave(e.clientX||r.left,e.clientY||r.top)};
 let done=false;new IntersectionObserver(([e])=>{if(e.isIntersecting&&!done&&moving){done=true;const r=box.getBoundingClientRect();wave(r.left,r.top+r.height/2)}},{threshold:.4}).observe(box);
}

if($('#years'))$('#years').innerHTML=`<div class="yh" aria-hidden="true">${Array.from({length:11},(_,i)=>`<b>${2016+i}</b>`).join('')}</div>`+D.years.map(([n,l])=>`<div class="yr"><h3>${n}</h3><ul>${l.map(([a,b,t,big,when])=>`<li class="${big?'hot':''}" style="--a:${a-2015};--b:${b-2014}"><time>${when||(a===b?a:`<s>${a}–${b}</s>`)}</time><span>${t}</span></li>`).join('')}</ul></div>`).join('');


$('#sns').innerHTML=D.sns.map(([n,u])=>`<a href="${u}">${n}</a>`).join('');$('#fl').innerHTML=D.fl.map(([n,u])=>`<a href="${u}">${n}</a>`).join('');

if(location.hash.length>1){let go=true;for(const t of ['wheel','touchstart','keydown','pointerdown'])addEventListener(t,()=>go=false,{once:true,passive:true});const snap=()=>go&&document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});addEventListener('load',()=>{snap();document.fonts?.ready.then(snap);setTimeout(snap,700)})}

const emw=A=>{A.style.setProperty('--l',A.querySelectorAll('br').length+1);const r=document.createRange();r.selectNodeContents(A);const s=getComputedStyle(A),k=A.offsetWidth?A.getBoundingClientRect().width/A.offsetWidth:1;return Math.max(3,...[...r.getClientRects()].map(q=>q.width/(k||1)/parseFloat(s.fontSize)))+.1};
{
const W=k=>D.works.find(w=>w.vid===k||w.img.includes(k));

const CV=[["訂房服務「Airbnb」","Airbnb控<br>的共鳴","airbnb1"],["Netflix日劇「地面師」","房地產詐騙<br>的共鳴","netflix"],["家用網路「NURO Hikari」","換網路<br>的共鳴","sony"],["瓶裝茶「爽健美茶」","心情悶悶<br>的共鳴","coke"],["餅乾「Coconut Sable」","校園生活<br>的共鳴","nissin2"],["小心社群上的犯罪","社群黑暗面<br>的共鳴","police"],["AI英語會話App","「早知道就<br>學好英文」<br>的共鳴","speak1"],["貴公司的商品或服務","？？？<br>的共鳴",""]];
const REST={airbnb1:'joy',sony:'talk',police:'point',speak1:'wow',green:'joy',nissin2:'tere',coke:'niyari',netflix:'doya','':'guts'},who=k=>k==='nissin2'?"日清Cisco":k==='airbnb1'?"Airbnb":k?W(k).who:'';

function place(){const c=$('.cva'),sm=narrow();S.size(sm?Math.min(170,c.offsetHeight*1.02):c.offsetHeight*.52);S.el.style.left=c.offsetLeft+c.offsetWidth*(sm?.84:.72)+'px';S.el.style.top=c.offsetTop+c.offsetHeight-(sm?6:4)+'px'}
function refit(){const A=$('#cAru');A.style.setProperty('--n',emw(A));place()}
const S=new Shikibu($('#cv-shikibu'),['clap','joy','laugh','wow','guts'],'stand');let n=-1,hold=0;
$('#cvp').innerHTML=CV.map(([, ,k],i)=>`<button type="button" data-i="${i}" aria-pressed="false">${k?who(k):"貴公司"}</button>`).join('');
async function show(i,user){if(i===n)return;n=i;const [a,b,k]=CV[i],my=i;[...$('#cvp').children].forEach((q,j)=>q.setAttribute('aria-pressed',j===i));
 $('#cIn').innerHTML=a;$('#cWho').textContent=k?"客戶：{w}".replace('{w}',who(k)):"下一個，就是您的案子";const A=$('#cAru'),O=$('#cOut');
 A.innerHTML=b;A.style.setProperty('--n',emw(A));place();O.innerHTML=k?`<img src="/top/img/${k}.webp" alt="">`:"<span>跟我們聊聊<br>您的案子<\/span>";O.ariaLabel=k?"看為{w}製作的作品".replace('{w}',who(k)):"洽詢合作";
 O.onclick=()=>{if(!k){location.hash='order';return}hold=Date.now()+9e9;viewWork(W({nissin2:'nissin',airbnb1:'airbnb'}[k]||k),O)};
 if(!calm){$('.cvm').animate([{translate:'-14px 0',opacity:0},{translate:'0 0',opacity:1}],{duration:260});A.animate([{scale:'.3',rotate:'-8deg',opacity:0},{scale:'1.12',rotate:'2deg',opacity:1,offset:.7},{scale:'1',rotate:'0deg'}],{duration:420,delay:user?120:520,fill:'backwards',easing:'ease-out'});O.firstChild.animate([{clipPath:'polygon(0 0,0 0,0 100%,0 100%)'},{clipPath:'polygon(0 0,120% 0,100% 100%,0 100%)'}],{duration:420,delay:user?360:1100,fill:'backwards',easing:'cubic-bezier(.3,.7,.2,1)'})}
 await wait(calm?0:user?300:900);if(n===my)S.hop(REST[k],2300)}
$('#cvp').onclick=e=>{const b=e.target.closest('button');if(b){hold=Date.now()+14000;show(+b.dataset.i,true)}};
addEventListener('resize',place);document.fonts?.ready.then(()=>{refit();document.fonts.addEventListener('loadingdone',refit)});show(0);
let on=true;new IntersectionObserver(([e])=>on=e.isIntersecting,{threshold:.3}).observe($('#cvb'));setInterval(()=>{if(moving&&on&&!document.hidden&&!dlg.open&&Date.now()>hold)show((n+1)%CV.length)},4800);


const KW=[["想讓更多人認識我們的商品","社群宣傳","v:amz","用共鳴漫畫和影片，介紹給合計超過100萬的追蹤者。可以發布在Instagram、TikTok、YouTube、X、Threads和我們的漫畫部落格。",0,"c2"],["想讓客人在店裡拿起來看","包裝設計","i:calbee","在商品包裝上放我們的角色，或全新繪製的插圖。",3,""],["想要一個代表公司的角色","角色設計","i:stamp","為您打造全新角色。也可以一併製作LINE貼圖，並在社群上介紹。",5,""],["商品用法或理念很難說明白","漫畫與故事","i:jra","把商品用法或公司的想法，畫成有故事的漫畫來說明。",2,""],["想要讓人停下來看的廣告","廣告插圖","i:jftc","為廣告、傳單、活動網站和社群貼文繪製插圖。",1,"c2"],["想讓人來店裡或活動現場","活動合作","i:event","在店面活動或展覽，用我們的角色一起合作。",6,""],["想用影片呈現","動畫影片","v:sleep","製作以共鳴小事開場的社群短篇動畫。從故事到完成，全部由我們負責。",4,"c2"],["想把式部醬用在宣傳或商品上","角色授權","i:police2","海報、人形立牌、商品、宣傳活動，都可以使用式部醬。我們會依照用途提供建議。",7,"c2"]];
$('#kw').innerHTML=KW.map(([q,s,m,,,c],i)=>{const [t,f]=m.split(':');return `<button type="button" class="${c} k${i}" data-i="${i}">${t==='v'?`<video src="/top/video/${f}.mp4" poster="/top/video/${f}.webp" muted loop playsinline preload="none" data-auto></video>`:`<img src="/top/img/${f}.webp" alt="" loading="lazy">`}<span><b>${q}</b><small>${s}</small></span></button>`}).join('');watch($('#kw'));
$('#kw').onclick=e=>{const b=e.target.closest('button');if(!b)return;const [q,s,m,t,k]=KW[b.dataset.i],[ty,f]=m.split(':'),M=D.menu[k];openView(b,ty==='v'?clipTag(f):`<img src="/top/img/${f}.webp" alt="">`,q.replace(/<wbr>/g,''),s,t+(M[2]?"一般需要{t}，趕時間的話{f}。".replace('{t}',M[3]).replace('{f}',M[5]):"所需時間請與我們討論。"),[["詢問這個項目",'#order']]);
 $('#vL a').onclick=()=>{const r=document.querySelector(`#menu [data-i="${k}"]`);if(r.getAttribute('aria-pressed')!=='true')r.click()}};


const CS=[["日清Cisco","Coconut Sable餅乾包裝合作","期間限定，在日本全國販售。內包裝上印了讓人想馬上跟別人分享的校園共鳴小事。",["nissin2","nissin"],[["6款","全新繪製的包裝"],["16種","內包裝上的校園共鳴"],["2個","宣傳平台：Instagram和YouTube"]]],["日本公平交易委員會","自由工作者新法的官方宣傳","為了2024年11月上路的新法，式部醬擔任主視覺。我們用漫畫對話，把法律說得清楚易懂。2025年也繼續負責宣傳。",["jftc","jftc2"],[["活動網站","新法小測驗和共鳴檢查表"],["說明影片","給發案方，也給自由工作者"],["街頭螢幕","東京Metro車廂和全家便利商店"]]],["Speak","AI英語會話App的漫畫和動畫","把「早知道就學好英文」的瞬間，做成漫畫，也做成動畫。同樣的共鳴，傳給愛看漫畫的人，也傳給愛看影片的人。",["speak1","speak2","speak4","speak9"],[["10張","Instagram漫畫"],["1支","同一個故事的動畫"],["2026年","8月推出漫畫，9月推出動畫"]]],["SECURITY GREEN Co., Ltd.（保全公司）","在公司網站上班的式部醬","「如果式部醬是保全人員？」穿上制服的式部醬，出現在公司的官方網站和徵才網站。漫畫則用共鳴小事介紹保全工作。",["green","green3","green2","green4"],[["官方網站","2026年5月開始合作"],["徵才網站","為想加入的人加油"],["9張","Instagram共鳴漫畫"]]]];
$('#cs').innerHTML=CS.map(([w,t,x,im,l],i)=>`<article><button type="button" data-i="${i}" aria-label="放大看${w}的圖">${im.slice(0,2).map(k=>`<img src="/top/img/${k}.webp" alt="" loading="lazy">`).join('')}</button><div><p>${w}</p><h3>${t}</h3><p class="tx">${x}</p><dl>${l.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></article>`).join('');
$('#cs').onclick=e=>{const b=e.target.closest('button');if(!b)return;const [w,t,x,im]=CS[b.dataset.i];openView(b,strip(im.map(k=>`/top/img/${k}.webp`),w+' '+t),w,t,x,[["洽詢合作",'#order']])};

$('#fl7').innerHTML=[["了解需求","了解您的課題、目的和想傳達的對象"],["企劃提案","建議呈現方式和推廣方式"],["草稿（文字）","提供共鳴主題和台詞的方案"],["草稿（草圖）","用草圖確認完成後的樣子"],["正式繪製","完成上色和所有細節"],["交件與發布","最後確認後，交件或發布貼文"],["成效回顧","整理貼文的反應給您"]].map(([a,b],i)=>`<li class="${i===2||i===3?'you':''}"><b>${a}</b><span>${b}</span>${i===2||i===3?"<em>請您確認<\/em>":''}</li>`).join('');
$('#prices').innerHTML=[["使用地點和期間","媒體、使用期間、二次利用，以及是否轉讓著作權"],["同業限制","是否需要避開您同業的案子"],["時程和合約長短","是否趕時間，是否為長期合約"],["使用哪個角色","使用式部醬等現有角色，或打造新角色"],["語言","我們的漫畫通常是日文。如果需要其他語言，請告訴我們"]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
if(calm)setMoving(false);
}
