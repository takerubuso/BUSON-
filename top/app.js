{
/* 最初の画面のコマ割り（％）。広い画面と、縦長の画面 */
const LAY={wide:{t:[[73.6,0],[100,0],[100,100],[70.6,100]],m:[[41,0],[72.6,0],[70.8,60],[41,60]],v:[[0,0],[40,0],[40,46],[0,62]],c:[[0,64.6],[40,48.600],[40,100],[0,100]],w:[[41,62],[70.75,62],[69.6,100],[41,100]]},
 tall:{t:[[53.6,0],[100,0],[100,60],[50.6,60]],m:[[0,0],[51.6,0],[50.1,29.500],[0,29.500]],v:[[0,31.2],[50,31.2],[48.4,62],[0,66]],c:[[0,67.8],[48.3,63.8],[46.400,100],[0,100]],w:[[50.4,61.8],[100,61.8],[100,100],[48.4,100]]}};
const page=$('#page'),hero=new Shikibu($('#hero-shikibu'),['clap','joy','laugh','point','doya','wow'],'wave');
function lay(){const H=page.clientHeight,W=page.clientWidth,L=structuredClone(LAY[narrow()?'tall':'wide']),order='tmvwc';let g='';
 if(narrow()){const y=51.6*W/H;L.m[2][1]=L.m[3][1]=y;L.v[0][1]=L.v[1][1]=y+1200/H}
 else{const x=Math.min(46,Math.max(30,72.6-.6*H/W*100)),g=1300/W;L.m[0][0]=L.m[3][0]=L.w[0][0]=L.w[3][0]=x;for(const [k,i] of [['v',1],['v',2],['c',1],['c',2]])L[k][i][0]=x-g}
 for(const e of page.querySelectorAll('.koma')){const p=L[e.dataset.k],X=p.map(q=>q[0]),Y=p.map(q=>q[1]),l=Math.min(...X),t=Math.min(...Y),w=Math.max(...X)-l,h=Math.max(...Y)-t,s=e.style;
  s.left=l+'%';s.top=t+'%';s.width=w+'%';s.height=h+'%';s.clipPath=`polygon(${p.map(q=>`${(q[0]-l)/w*100}% ${(q[1]-t)/h*100}%`)})`;s.setProperty('--d',order.indexOf(e.dataset.k)*.11+'s');g+=`<polygon points="${p.map(q=>q.join()).join(' ')}"/>`}
 $('#lines').innerHTML=g;const s=hero.el.style,who=$('.who').style;
 const w=$('.who'),h1=$('h1');h1.style.fontSize='';who.left=narrow()?'9%':'15%';who.top=narrow()?'14px':'clamp(18px,3.4vh,38px)';
 const room=H*L.t[2][1]/100-h1.offsetTop-14;if(h1.offsetHeight>room)h1.style.fontSize=parseFloat(getComputedStyle(h1).fontSize)*room/h1.offsetHeight+'px'; // 題字はコマの高さに収める
 const foot=narrow()?.624:.975,free=(H*foot-w.offsetTop-w.offsetHeight-12)*.96;s.left=narrow()?'60.5%':'77.500%';s.top=foot*100+'%';hero.size(narrow()?Math.min(H*.325,W*.62,free):Math.min(H*.62,W*.36,free))}
lay();

/* コマの中で動く物 */
const clips=D.clips,by=(t,src)=>({...clips.find(c=>c.title.startsWith(t)),src:'/top/video/'+src}),heroOn=()=>page.getBoundingClientRect().bottom>80&&!document.hidden;
function reel(box,list,tag,on){ // 動画を2枚重ねて、次の1本を先に読んでおく
 box.innerHTML=`<span class="in">${'<video class="f" muted playsinline preload="none"></video>'.repeat(Math.min(2,list.length))}</span><span class="tagc ${tag}"></span>`;const V=[...box.querySelectorAll('video')],lab=box.querySelector('.tagc');let n=0,a=0;
 const show=async first=>{const c=list[n],v=V[a];if(v.dataset.s!==c.src){v.dataset.s=c.src;v.src=c.src+'.mp4';v.poster=c.src+'.webp'}v.muted=true;v.loop=list.length<2;if(!first)v.currentTime=0;if(moving)await v.play().catch(()=>{});V.forEach(x=>x.classList.toggle('on',x===v));lab.textContent=narrow()?c.title.replace('の1日あるある',''):c.title;box.ariaLabel=`動画「${c.title}」を大きく見る`;box.onclick=()=>viewVideo(c,box);on?.(c);
  const nx=V[(a+1)%V.length],q=list[(n+1)%list.length];if(V.length>1){V.forEach(x=>x!==v&&x.pause());setTimeout(()=>{if(nx.dataset.s!==q.src){nx.dataset.s=q.src;nx.preload='auto';nx.src=q.src+'.mp4'}},900)}};
 V.forEach(v=>v.onended=()=>{n=(n+1)%list.length;a=(a+1)%V.length;show()});show(true);
 box.go=()=>{const v=V[a];moving&&heroOn()?v.play().catch(()=>{}):v.pause()}}
const REACT={h_toast:'wow',h_kota:'laugh',h_fuji:'talk'};
reel($('#kVideo'),[by('せっかち','h_toast'),by('寒がり','h_kota'),by('心配性','h_fuji')],'mid',c=>setTimeout(()=>moving&&heroOn()&&hero.hop(REACT[c.src.split('/').pop()],2400),2600));
reel($('#kNeko'),[by('目が悪い','h_mask'),by('せっかち','h_lift')],'bot');
function flip(box,list,ms,cap,click){ // 絵を順にめくる
 let n=0;box.innerHTML=`<span class="in">${list.map((x,i)=>`<img class="f" ${i>1?'loading="lazy"':''} src="${x.src}" alt="" style="object-position:${x.pos||'50% 50%'}">`).join('')}</span>${cap?'<span class="tagc bot"></span>':''}`;const I=[...box.querySelectorAll('img')];
 let go=0;const show=async(i,first)=>{const e=I[i],my=++go;if(!first){e.loading='eager';await e.decode().catch(()=>{});if(my!==go)return}const o=I[n],lab=cap&&box.lastChild;n=i; // 絵が読めてからめくる。会社の札は、めくり終わってから新しい名前で出す
  const name=()=>{if(lab&&my===go){lab.textContent=list[i].label;lab.style.opacity=1}};if(lab&&!first&&!calm)lab.style.opacity=0;else name();I.forEach(x=>{x.classList.toggle('on',x===e||x===o);x.style.zIndex=x===e?1:0});if(!first&&!calm)e.animate([{clipPath:'polygon(100% 0,100% 0,100% 100%,100% 100%)'},{clipPath:'polygon(-20% 0,100% 0,100% 100%,0 100%)'}],{duration:420,easing:'cubic-bezier(.3,.7,.2,1)'}).finished.then(()=>{e===I[n]&&o!==e&&o.classList.remove('on');name()}).catch(name);
  box.ariaLabel=list[i].aria;box.onclick=()=>click(list[i],box)};show(0,true);
 return setInterval(()=>{if(moving&&heroOn()&&!$('#view').open)show((n+1)%I.length)},ms)}
const M=D.days.find(d=>d.manga).manga;flip($('#kManga'),(M.hero||M.pages).map(src=>({src,aria:`漫画「${M.title}」を読む`})),2700,false,(x,b)=>viewPages(M,'あるある漫画',b));
let wt;const HW={wide:[['calbee','50% 62%'],['speak1','50% 0'],['sony','50% 0'],['police2','50% 20%'],['green','50% 0'],['lkk','50% 0'],['jra','50% 100%']],tall:[['calbee'],['speak1','50% 0'],['police','50% 0'],['nissin'],['peace','50% 0']]};
function heroWork(){clearInterval(wt);wt=flip($('#kWork'),HW[narrow()?'tall':'wide'].map(([k,pos])=>{const w=D.works.find(q=>q.img.includes(k));return {src:`/top/img/${k}.webp`,pos,w,label:w.who,aria:`${w.who}のお仕事を見る`}}),2300,true,(x,b)=>viewWork(x.w,b))}heroWork();

/* 実績：絵を切らずに、段の幅がそろうように並べる */
const phone=()=>innerWidth<560,wall=$('#wall'),KIND=[['','代表作'],['y26','2026年'],['pr','SNSのPR漫画'],['mov','PRの動画'],['pack','商品のパッケージ'],['gov','国・県の広報']],isK=(w,k)=>!k||w.k===k||(k==='y26'&&w.y===2026);let kind='';
$('#pick').innerHTML=KIND.map(([k,n])=>`<button type="button" data-k="${k}" aria-pressed="${!k}">${n}</button>`).join('');
wall.innerHTML=D.works.map((w,i)=>`<button type="button" data-i="${i}" aria-label="${esc(w.who)} ${esc(w.job)}。大きく見る"><span>${w.vid?`<video src="/top/video/${w.vid}.mp4" poster="/top/video/${w.vid}.webp" muted loop playsinline preload="none" data-auto></video>`:`<img src="/top/img/${w.img[0]}.webp" alt="" ${i>3?'loading="lazy"':''}>`}</span><b>${esc(w.who)}</b><small>${cut(w.job)}</small></button>`).join('');
const tiles=[...wall.children];wall.insertAdjacentHTML('beforeend','<a class="next" href="#order"><span><em>つぎは、<br>あなたのお仕事</em><img src="/top/pose/point.webp" alt=""></span><b>お仕事の相談をする</b><small>お見積りは無料です</small></a>');const next=wall.lastChild;
function brick(){const W=wall.clientWidth,gap=narrow()?12:22,rowH=narrow()?Math.min(210,W*.5):Math.min(330,W*.27),on=tiles.filter((t,i)=>isK(D.works[i],kind)),asp=t=>{if(t===next)return phone()?2.1:1.32;const q=D.works[t.dataset.i],[w,h]=D.size[q.vid||q.img[0]];return w/h},rows=[];let r=[],s=0;
 for(const t of [...on,next]){if(t===next&&phone()&&r.length){rows.push([r,s]);r=[];s=0}r.push(t);s+=asp(t);if(s*rowH+gap*(r.length-1)>=W*.92||(phone()&&r.length>1)){rows.push([r,s]);r=[];s=0}}
 if(r.length){const l=rows.at(-1);if(l&&r.length<2&&!phone()&&l[0].length<4){l[0].push(...r);l[1]+=s}else rows.push([r,s])}
 let y=0;tiles.forEach(t=>{t.classList.toggle('off',!on.includes(t));t.tabIndex=on.includes(t)?0:-1});
 for(const [q,a] of rows){const h=Math.min((W-gap*(q.length-1))/a,phone()&&q.length<2?W*(a<.9?.8:1.15):rowH*(narrow()?1.5:1.32));let x=0,cap=0;for(const t of q){const w=t===next?W-x:h*asp(t);t.style.width=w+'px';t.firstChild.style.height=h+'px';t.style.transform=`translate(${x}px,${y}px)`;x+=w+gap}for(const t of q){const i=t.children;const c=document.createRange();c.setStartBefore(i[1]);c.setEndAfter(i[2]);const saved=t.style.transition;t.style.transition='none';cap=Math.max(cap,c.getBoundingClientRect().height);t.style.transition=saved}y+=h+cap+(narrow()?30:44)}
 wall.style.height=y+'px'}
const settle=()=>{wall.classList.add('fix');brick();wall.offsetWidth;wall.classList.remove('fix')};settle();
$('#pick').onclick=e=>{const b=e.target.closest('button');if(!b)return;kind=b.dataset.k;[...$('#pick').children].forEach(q=>q.setAttribute('aria-pressed',q===b));
 const all=[...tiles,next],from=new Map(all.map(t=>[t,t.classList.contains('off')?null:t.style.cssText]));settle();if(calm)return;const to=new Map(all.map(t=>[t,[t.style.transform,t.style.width]]));
 wall.classList.add('fix');for(const [t,c] of from)if(c){const m=c.match(/transform:\s*([^;]+)/),w=c.match(/width:\s*([^;]+)/);t.style.transform=m[1];t.style.width=w[1]}wall.offsetWidth;wall.classList.remove('fix');for(const [t,[m,w]] of to){t.style.transform=m;t.style.width=w}};
wall.onclick=e=>{const b=e.target.closest('button');if(b)viewWork(D.works[b.dataset.i],b)};watch(wall);

/* しきぶちゃんの形 */
const forms=$('#forms'),frame=$('#frame'),ipS=new Shikibu($('#ip-shikibu'),['tere','guts','niyari','clap'],'stand');let fi=-1,ft=0;
const RATIO={'/top/manga/1_0.webp':1,'/top/video/hashiru.mp4':.5625,'/top/video/dash.mp4':360/572};
forms.innerHTML=D.forms.map((f,i)=>`<button type="button" data-i="${i}" aria-pressed="false">${f[0]}</button>`).join('');
function fsize(f,fig){const k=f[1].match(/img\/(\w+)/),r=k?D.size[k[1]][0]/D.size[k[1]][1]:RATIO[f[1]],W=frame.clientWidth,H=frame.clientHeight-58,[pw,,pa]=D.pose[f[3]],A=Math.max(126*ipS.k,pa*ipS.k-(narrow()?12:0)),cw=A+Math.max(127,Math.min(150,pw-pa))*ipS.k,ov=narrow()?8:14,w=Math.min(H*r,W-cw+ov),x=(W-w-cw+ov)/2,s=fig.style;s.setProperty('--w',w+'px');s.setProperty('--h',w/r+'px');s.setProperty('--l',x+cw-ov+'px');return x+A}
function form(i,user){if(i===fi)return user&&ipS.hop(D.forms[i][3],1600);fi=i;const f=D.forms[i],fig=document.createElement('figure'),old=[...frame.children];[...forms.children].forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
 fig.innerHTML=(/mp4$/.test(f[1])?`<video src="${f[1]}" muted loop playsinline ${moving?'autoplay':''}></video>`:`<img src="${f[1]}" alt="${esc(f[0])}のしきぶちゃん">`)+`<figcaption>${esc(f[2])}</figcaption>`;frame.append(fig);const go=fsize(f,fig),e=ipS.el.style;
 if(calm)old.forEach(o=>o.remove());else{fig.animate([{clipPath:'polygon(100% 0,130% 0,130% 135%,100% 135%)'},{clipPath:'polygon(-30% -5%,110% -5%,110% 135%,-10% 135%)'}],{duration:460,easing:'cubic-bezier(.3,.7,.2,1)'});old.forEach(o=>o.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}).finished.then(()=>o.remove()))
  ipS.el.animate([{left:getComputedStyle(ipS.el).left},{left:go+'px'}],{duration:420,easing:'cubic-bezier(.3,.7,.2,1)'})}e.left=go+'px';ipS.hop(D.forms[i][3],user?2600:1700)}
function ipSize(){const H=frame.clientHeight;ipS.size(narrow()?H*.93:H*.95);ipS.el.style.top='98%';if(fi>=0)ipS.el.style.left=fsize(D.forms[fi],frame.lastChild)+'px'}
ipSize();form(0);ipSize();forms.onclick=e=>{const b=e.target.closest('button');if(b){ft=Date.now()+12000;form(+b.dataset.i,true)}};let ipOn=false;
new IntersectionObserver(([e])=>ipOn=e.isIntersecting,{threshold:.35}).observe($('.stage'));
setInterval(()=>{if(moving&&ipOn&&!document.hidden&&!$('#view').open&&Date.now()>ft)form((fi+1)%D.forms.length)},3400);

/* 新作 */
const days=$('#days');
const MARK={manga:['a','漫画','漫画'],niti:['n','日常','漫画'],video:['v','動画','動画']},cell=(d,i,t)=>{const x=d[t];if(!x)return '';const [c,,w]=MARK[t];return `<button type="button" class="${c}" data-d="${i}" data-t="${t}" aria-label="${w}「${esc(x.title)}」を大きく見る">${x.src?`<video src="${x.src}.mp4" poster="${x.src}.webp" muted loop playsinline preload="none" data-auto></video>${PLAY}`:`<img src="${x.thumb||x.pages[0]}" alt="" loading="lazy">${t==='video'?PLAY:''}`}</button>`};
$('#days').tabIndex=0;$('#days').innerHTML=D.days.map((d,i)=>{const q=day(d.date),T=['manga','video','niti'].filter(t=>d[t]);return `<article class="day"><h3>${q.md}<small>${q.w}曜日</small></h3><div class="leaf n${T.length} ${d.video?'':'nov'}">${T.map(t=>cell(d,i,t)).join('')}</div><ul>${['manga','niti','video'].filter(t=>d[t]).map(t=>`<li><span>${MARK[t][1]}</span>${esc(d[t].title)}${d[t].views>=1e4?`（${views(d[t].views)}）`:''}</li>`).join('')}</ul></article>`}).join('');watch(days);
$('#days').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=D.days[b.dataset.d];b.dataset.t==='video'?viewVideo(d.video,b):viewPages(d[b.dataset.t],b.dataset.t==='manga'?'あるある漫画':'しきぶちゃんちの日常',b)};
const nav=$('#nav');nav.innerHTML=`<button type="button" class="sq" aria-label="前の日へ">${ARROW(-1)}</button><button type="button" class="sq" aria-label="次の日へ">${ARROW(1)}</button>`;
const slide=d=>days.scrollBy({left:d*days.firstChild.offsetWidth,behavior:calm?'auto':'smooth'}),ends=()=>{nav.firstChild.disabled=days.scrollLeft<4;nav.lastChild.disabled=days.scrollLeft+days.clientWidth>=days.scrollWidth-4;nav.hidden=days.scrollWidth<=days.clientWidth+4};nav.firstChild.onclick=()=>slide(-1);nav.lastChild.onclick=()=>slide(1);days.onscroll=ends;days.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();slide(d)}};ends();

/* お知らせ。本番では /data/news.json に足した物が、そのまま上に出る */
/* 書いた物（大使・お仕事など）に、自動の物（動画の節目・ゲーム。koushin.py が作る。3つまで）を日にちの順にまぜる */
/* 見えるのは新しい6件。のこりは「もっと見る」で、その場に開く */
const NL=6,nl=$('#nl'),nm=$('#nlMore');let nlOpen=false;
const nlShow=()=>{[...nl.children].forEach((a,i)=>a.hidden=!nlOpen&&i>=NL);nm.hidden=nl.children.length<=NL;nm.setAttribute('aria-expanded',nlOpen);nm.innerHTML=(nlOpen?'とじる':'もっと見る')+ARROW(1)};
nm.onclick=e=>{nlOpen=!nlOpen;nlShow();if(nlOpen){if(!e.detail)nl.children[NL].focus()}else nl.children[NL-1].scrollIntoView({block:'center',behavior:calm?'auto':'smooth'})};
const newsList=l=>{nl.innerHTML=[...(D.auto||[]).slice(0,3),...l].sort((a,b)=>a.date<b.date?1:-1).map(n=>`<a href="${esc(n.url)}"><img src="${n.img?`/top/img/${n.img}.webp`:esc(n.pic)}" alt="" loading="lazy"><time datetime="${n.date}">${day(n.date).full}</time><span><i>${esc(n.kind||'お知らせ')}</i>${esc(n.title)}</span>${ARROW(1)}</a>`).join('');nlShow()};newsList(D.news);
if(D.newsUrl)fetch(D.newsUrl).then(r=>r.json()).then(l=>newsList(l.map(n=>({date:n.date,kind:n.kind||D.news.find(o=>o.url.endsWith(n.url))?.kind,title:n.title.replace('【お知らせ】',''),url:new URL(n.url,location.origin).href,img:D.news.find(o=>o.url.endsWith(n.url))?.img,pic:new URL(n.thumbnail,location.origin).href})))).catch(()=>{});
$('#asof').textContent=`再生回数は${day(D.asof).full.replace('.','年').replace('.','月')}日の時点です。`;

/* スタジオ・下の一覧 */
$('#reads').innerHTML=D.reads.map(([n,t,u,i])=>`<a href="${u}"><div><img src="${i}" alt="" loading="lazy"></div><b>${cut(n)}</b><span>${esc(t)}</span></a>`).join('');

/* 止める・大きさが変わった時 */
pauseJobs.push(on=>{document.querySelectorAll('.koma').forEach(b=>b.go?.());const v=frame.querySelector('video');if(v)on?v.play().catch(()=>{}):v.pause()});if(calm)setMoving(false);
const heroTick=()=>document.querySelectorAll('.koma').forEach(b=>b.go?.());new IntersectionObserver(heroTick,{threshold:[0,.2]}).observe(page);document.addEventListener('visibilitychange',heroTick);
let was=innerWidth,mode=narrow();addEventListener('resize',()=>{lay();if(innerWidth===was)return;was=innerWidth;if(mode!==narrow()){mode=narrow();heroWork()}settle();ipSize();ends()});
const fit=()=>{lay();settle()};document.fonts?.ready.then(fit);document.fonts?.addEventListener('loadingdone',fit);
}
