/* 会社・決まり・質問・お知らせ */
if($('#ksk')){const b=$('#ksk'),S=new Shikibu(b,['wave','clap','laugh','wow','doya','tere'],b.dataset.p),fit=()=>S.size(narrow()?158:innerWidth<1100?210:258);fit();addEventListener('resize',fit);if(!calm)setTimeout(()=>S.hop(b.dataset.p==='wave'?'joy':'wave',1700),900)}
watch(document);
/* 目次：いま読んでいる所に色をつける。スマホでは閉じておく */
const MO=$('.mo');if(MO){const d=$('.mo details'),as=[...MO.querySelectorAll('a')],ss=as.map(a=>$(a.getAttribute('href')));if(narrow())d.open=false;addEventListener('resize',()=>{if(!narrow())d.open=true});as.forEach(a=>a.addEventListener('click',()=>{if(narrow())d.open=false}));
 const mark=()=>{const end=innerHeight+scrollY>document.documentElement.scrollHeight-$('footer').offsetHeight-60;let k=0;ss.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.32)k=i});if(end&&ss.at(-1).getBoundingClientRect().top<innerHeight*.75)k=ss.length-1;as.forEach((a,i)=>i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};addEventListener('scroll',mark,{passive:true});mark()}
/* 質問：ことばと種類でしぼる */
if($('#fa')){const D2=[...document.querySelectorAll('#fa details')],nk=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));let c='all';
 const run=()=>{const w=nk($('#fqq').value).split(/\s+/).filter(Boolean);let n=0;D2.forEach(d=>{const ok=(c==='all'||d.closest('section').dataset.c===c)&&w.every(x=>nk(d.textContent).includes(x));d.hidden=!ok;n+=ok;d.open=ok&&w.length>0&&!!nk(d.lastElementChild.textContent).includes(w[0])});document.querySelectorAll('#fa section').forEach(s=>s.hidden=!s.querySelector('details:not([hidden])'));$('#fqn').hidden=n>0};
 $('#fqq').oninput=run;$('#fqc').onclick=e=>{const b=e.target.closest('button');if(!b)return;c=b.dataset.c;$('#fqc').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));run()}}
/* お知らせ：絵を大きく見る、ほかのお知らせ */
if($('#dai'))$('#dai').onclick=e=>{const b=e.currentTarget,i=b.querySelector('img');openView(b,`<img src="${i.getAttribute('src')}" alt="">`,'お知らせ',$('h1').innerText.replace(/\n/g,' '),'',[])};
if($('#hoka')){const me=document.body.dataset.u||location.pathname.split('/').pop().replace('kiji-','');$('#hoka').innerHTML=D.news.filter(n=>!n.url.replace('kiji-','').endsWith(me)).sort((a,b)=>a.date<b.date?1:-1).slice(0,4).map(n=>`<li><a href="${n.url}"><span><img src="/top/img/${n.img}.webp" alt="" loading="lazy"></span><time>${day(n.date).full}</time><b>${esc(n.title)}</b></a></li>`).join('')}
