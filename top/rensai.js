/* 連載の話数一覧：50話ずつの札、番号で開く、しおり */
const K=document.body.dataset.k,el=$('#el'),links=[...el.querySelectorAll('a')];let mark={};try{mark=JSON.parse(localStorage.getItem('buson_shiori_v1'))||{}}catch{}
const vols=[...el.querySelectorAll('.vo')],kan=$('#kan');
function open(n,go){vols.forEach((v,i)=>v.hidden=i+1!==n);if(kan){kan.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===n));const b=kan.querySelector('[aria-pressed=true]');kan.scrollTo({left:b.offsetLeft-kan.clientWidth/2+b.offsetWidth/2,behavior:go&&!calm?'smooth':'auto'})}
 if(go&&!calm)[...vols[n-1].querySelectorAll('.sho,li')].slice(0,18).forEach((e,i)=>e.animate([{translate:'0 16px',opacity:0},{translate:'0 0',opacity:1}],{duration:240,delay:i*16,fill:'backwards',easing:'ease-out'}))}
if(kan)kan.onclick=e=>{const b=e.target.closest('button');if(b)open(+b.dataset.v,true)};
function shiori(){el.querySelector('.now')?.classList.remove('now');const i=links.findIndex(a=>a.dataset.n===mark[K]);if(i<0)return;const a=links[i],n=links[i+1];a.classList.add('now');open(vols.indexOf(a.closest('.vo'))+1);
 const b=$('#next');b.hidden=false;b.href=(n||a).href;b.dataset.n=(n||a).dataset.n;b.textContent=n?`つづき ${n.dataset.n}`:'もう一度 '+(el.dataset.last||'最終話')}
const keep=n=>{mark[K]=n;try{localStorage.setItem('buson_shiori_v1',JSON.stringify(mark))}catch{}window.gtag?.('event','rensai_open',{series:K,ep:n})};
document.addEventListener('click',e=>{const a=e.target.closest('#el a,#first,#next');if(a)keep(a.dataset.n||'1話')});
addEventListener('pageshow',shiori);shiori();
if($('#tobu'))$('#tobu').onsubmit=e=>{e.preventDefault();const f=$('#nan'),n=+f.value,a=links.find(a=>a.dataset.n===n+'話')||(n===+f.max?links.at(-1):null);if(!a){f.focus();return}keep(a.dataset.n);location.href=a.href};
$('#works').innerHTML=A.works.filter(w=>w.k!==K).map(w=>`<a class="wk" href="${w.url}"><span class="pc"><img src="${w.im}" alt="" loading="lazy"></span><span class="tx"><b>${w.t}</b><em>${w.n}</em>${mark[w.k]?`<i>しおり：${esc(mark[w.k])}</i>`:''}</span></a>`).join('');
