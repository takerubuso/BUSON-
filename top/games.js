/* ゲーム一覧：見えている画面だけ流す */
{const S=new Shikibu($('#gsk'),['joy','wow','guts','laugh','clap'],'joy'),fit=()=>S.size(narrow()?148:190);fit();addEventListener('resize',fit);
const V=[...document.querySelectorAll('.gl video')],on=new Set(),run=v=>on.has(v)&&moving&&!document.hidden?v.play().catch(()=>{}):v.pause();
const io=new IntersectionObserver(l=>l.forEach(e=>{e.isIntersecting?on.add(e.target):on.delete(e.target);run(e.target)}),{threshold:.35});V.forEach(v=>io.observe(v));document.addEventListener('visibilitychange',()=>V.forEach(run));
const st=$('#stop');if(calm)st.hidden=true;st.onclick=()=>{moving=!moving;st.setAttribute('aria-pressed',!moving);st.lastElementChild.textContent=moving?'動きを止める':'動かす';V.forEach(run)};
$('#gl').addEventListener('pointerover',e=>{if(e.target.closest('a')&&S.now!=='guts'&&moving&&!narrow())S.hop('guts',1600)})}
