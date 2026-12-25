/* あるある漫画ガイド */
const ALLSRC='/top/aruaru-all.js?v=89c63a07',NEWSRC='/top/aruaru-new.js';  // NEWSRC：毎日ふえた分（本番だけ）
const BLOG='https://buson.blog.jp/archives/',rnd=n=>Math.random()*n|0,one=l=>l[rnd(l.length)],DOWN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg>';
const send=(n,o)=>window.gtag?.('event',n,o);

/* 自己紹介：わくの言葉を変えると、その表紙が飛んでくる */
const SL=A.slots.map(s=>({...s,all:s.g.flatMap(([,l])=>l)})),now=[],met=$('#met'),S=new Shikibu($('#hon-shikibu'),['joy','laugh','wow','clap','guts'],'point');
$('#sent').innerHTML=SL.map((s,i)=>`<p class="ln"><button type="button" class="sl" data-s="${i}" aria-haspopup="dialog"><b></b>${DOWN}</button><span>${s.tail}</span></p>`).join('');
met.insertAdjacentHTML('afterbegin',SL.map((s,i)=>`<a class="cv c${i}"></a>`).join(''));
const lines=[...document.querySelectorAll('.ln')],cards=[...met.querySelectorAll('.cv')];let z=3;
const em=t=>[...t].reduce((n,c)=>n+(/[ -~]/.test(c)?.62:1),0);
const pre=id=>{const i=new Image();i.src=`/top/hon/c/${id}.webp`;return i.decode().catch(()=>{})};
async function put(i,w,quiet){now[i]=w;const [t,id]=w,ln=lines[i],b=ln.querySelector('b'),sl=ln.querySelector('.sl'),c=cards[i];if(!quiet)await pre(id);if(now[i]!==w)return;
 const a=sl.offsetWidth;b.textContent=t;ln.style.setProperty('--n',em(t+SL[i].tail)+1.9);sl.setAttribute('aria-label',`${t}。${SL[i].q}えらび直す`);
 c.href=`${BLOG}${id}.html`;c.innerHTML=`<img src="/top/hon/c/${id}.webp" alt="${esc(t)}あるあるの表紙"><span>${esc(t)}あるあるを読む</span>`;c.style.zIndex=++z;S.el.style.zIndex=z+1;share();
 if(quiet||calm)return;const n=sl.offsetWidth;sl.animate([{width:a+'px'},{width:n+'px'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});b.animate([{translate:'0 70%',opacity:0},{translate:'0 0',opacity:1}],{duration:240,easing:'ease-out'});
 c.animate([{translate:i===1?'60% -70%':i?'0 80%':'-60% -70%',rotate:i===1?'38deg':'-38deg',scale:'1.25',opacity:0},{translate:'0 0',scale:'1.04',opacity:1,offset:.72},{scale:'1'}],{duration:430,easing:'cubic-bezier(.2,.8,.2,1)'});S.hop(['wow','joy','clap'][i],1100)}
function share(){if(now.length<3)return;const t=`わたしは、${now.map((w,i)=>w[0]+SL[i].tail).join('')}\n#あるある`;$('#share').href=`https://x.com/intent/post?text=${encodeURIComponent(t)}&url=${encodeURIComponent('/aruaru/#w='+now.map(w=>w[1]).join('-'))}`}
const diff=i=>{let w;do w=one(SL[i].all);while(w===now[i]);return w};
let auto=!calm,turn=0,inView=true;const hand=()=>{auto=false;$('#stop').hidden=true};
{const h=location.hash.match(/^#w=(\d+)-(\d+)-(\d+)$/),f=h&&SL.map((s,i)=>s.all.find(w=>w[1]===h[i+1])),st=[['長崎'],['末っ子'],['看護師']].map(([t],i)=>SL[i].all.find(w=>w[0]===t)||SL[i].all[0]);const go=f&&f.every(Boolean)?f:st;go.forEach((w,i)=>put(i,w,true));if(go===f||calm)hand()}
new IntersectionObserver(([e])=>inView=e.isIntersecting,{threshold:.3}).observe(met);
setInterval(()=>{if(auto&&moving&&inView&&!document.hidden&&!document.querySelector('dialog[open]')&&!met.matches(':hover')){const i=turn++%3;put(i,diff(i))}},2600);
$('#any').onclick=async()=>{hand();send('aruaru_any',{});for(const i of [0,1,2]){put(i,diff(i));if(!calm)await wait(210)}};
$('#share').onclick=()=>send('aruaru_share',{});
/* えらぶ窓 */
document.body.insertAdjacentHTML('beforeend','<dialog id="pk" aria-labelledby="pkT"><button type="button" class="x" aria-label="閉じる"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button><h3 id="pkT"></h3><div id="pkB"></div></dialog>');
const pk=$('#pk');let at=0;
$('#sent').onclick=e=>{const b=e.target.closest('.sl');if(!b)return;hand();at=+b.dataset.s;const s=SL[at];$('#pkT').textContent=s.q;$('#pkB').innerHTML=s.g.map(([n,l])=>`<h4>${n}</h4><div class="wd">${l.map(w=>`<button type="button" data-i="${s.all.indexOf(w)}" aria-pressed="${w===now[at]}">${esc(w[0])}</button>`).join('')}</div>`).join('');pk.showModal();pk.scrollTop=0;if(!calm)pk.animate([{translate:'0 30px',opacity:0},{translate:'0 0',opacity:1}],{duration:200,easing:'ease-out'})};
pk.onclick=e=>{if(e.target===pk||e.target.closest('.x'))return pk.close();const b=e.target.closest('[data-i]');if(!b)return;const w=SL[at].all[b.dataset.i];pk.close();put(at,w);send('aruaru_word',{word:w[0]});if(narrow())$('.sent').scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})};
pk.onclose=()=>lines[at].querySelector('.sl').focus({preventScroll:true});
function fit(){S.size(narrow()?Math.min(150,met.clientWidth*.4):Math.min(300,met.clientHeight*.42))}fit();addEventListener('resize',fit);

/* 本棚：題と表紙の一覧は、近づいてから読みこむ */
const books=$('#books'),STEP=()=>narrow()?30:48;let list=[],shown=0,g=-1,ready;
const js=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.body.append(s)}),load=()=>ready||(ready=js(ALLSRC).then(()=>NEWSRC&&js(NEWSRC).catch(()=>{})));
const img=b=>`https://resize.blogsys.jp/${b[3]}/crop1/300x298/https://livedoor.blogimg.jp/buson2025/imgs/${b[4]}`,flat=t=>t.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/\s/g,'');
$('#genre').innerHTML=[['全部',A.n],...A.g].map(([n,k],i)=>`<button type="button" data-g="${i-1}" aria-pressed="${!i}">${n}<small>${k.toLocaleString()}</small></button>`).join('');$('#kazu').textContent=A.n.toLocaleString();
function more(first){const a=list.slice(shown,shown+=STEP());books.insertAdjacentHTML('beforeend',a.map(b=>`<a href="${BLOG}${b[0]}.html"><span><img src="${img(b)}" alt="" width="300" height="298" loading="lazy" decoding="async"></span><b>${esc(b[1])}</b></a>`).join(''));$('#motto').hidden=shown>=list.length;
 if(!calm&&first!==0)[...books.children].slice(shown-STEP(),shown-STEP()+14).forEach((e,i)=>e.animate([{translate:'0 18px',opacity:0},{translate:'0 0',opacity:1}],{duration:260,delay:i*22,fill:'backwards',easing:'ease-out'}))}
const YOMI={ねこ:'猫',いぬ:'犬',こども:'子供',かれし:'彼氏',かのじょ:'彼女',いもうと:'妹',おとうと:'弟',あね:'姉',あに:'兄',しゅふ:'主婦',かんごし:'看護師',せんせい:'先生',ほいくし:'保育士',けっこん:'結婚',りこん:'離婚',しごと:'仕事',がっこう:'学校',ともだち:'友達',さけ:'酒',くるま:'車',でんしゃ:'電車',そうじ:'掃除',りょうり:'料理'},same=t=>flat(t).replace(/子ども/g,'子供').replace(/友だち/g,'友達');
async function shelf(){await load();const q=same($('#q').value),q2=YOMI[q]||q;list=ALL.filter(b=>(g<0||b[2]===g)&&(!q||same(b[1]).includes(q)||same(b[1]).includes(q2)));shown=0;books.innerHTML='';$('#kazu').textContent=list.length.toLocaleString();$('#nai').hidden=!!list.length;$('#chizu').hidden=g!==5;more()}
books.addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&!i.dataset.x){i.dataset.x=1;i.src=i.src.replace(/^.*?(https:\/\/livedoor)/,'$1')}},true);
$('#genre').onclick=e=>{const b=e.target.closest('button');if(!b)return;g=+b.dataset.g;$('#genre').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));shelf();send('aruaru_genre',{genre:b.firstChild.data})};
let tm;$('#q').oninput=()=>{clearTimeout(tm);tm=setTimeout(shelf,160)};$('#motto').onclick=()=>{const n=books.children.length;more();books.children[n]?.focus({preventScroll:true})};
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();shelf()}},{rootMargin:'900px'}).observe($('#shelf'));

/* おまかせで1本 */
async function draw(from){await load();const b=one(ALL);openView(from,`<img src="${img(b)}" alt="${esc(b[1])}あるあるの表紙" class="omk">`,A.g[b[2]][0],b[1]+'あるある','',[['ブログで読む',`${BLOG}${b[0]}.html`],['もう1本','#more1']]);send('aruaru_one',{})}
$('#one').onclick=e=>draw(e.currentTarget);dlg.addEventListener('click',e=>{if(e.target.closest('a[href="#more1"]')){e.preventDefault();const f=backTo;dlg.close();setTimeout(()=>draw(f))}});

/* 連載 */
let mark={};try{mark=JSON.parse(localStorage.getItem('buson_shiori_v1'))||{}}catch{}
{const card=w=>{const m=mark[w.k];return `<a class="wk ${w.big||''}" href="${w.url}"><span class="pc"><img src="${w.im}" alt="" loading="lazy"></span><span class="tx"><b>${w.t}</b><small>${w.d}</small><em>${w.n}</em>${m?`<i>しおり：${esc(m)}</i>`:''}</span></a>`};$('#works').innerHTML=A.works.map(card).join('')}
