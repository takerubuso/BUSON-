/* 上のメニュー：せまい画面で開く・閉じる */
{const b=document.getElementById('mnb'),n=document.getElementById('mn'),L=document.querySelector('.bar .lang'),set=o=>{n.classList.toggle('op',o);b.setAttribute('aria-expanded',o);if(o&&L)L.open=false};
b.onclick=()=>set(!n.classList.contains('op'));n.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
addEventListener('pointerdown',e=>{if(!n.contains(e.target)&&!b.contains(e.target))set(false);if(L&&!L.contains(e.target))L.open=false});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(n.classList.contains('op')){set(false);b.focus()}if(L&&L.open){L.open=false;L.firstElementChild.focus()}})}
