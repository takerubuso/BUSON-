/* キャラクターをまるごと作るプラン（日本語のページだけ）：漫画を大きく見る */
$('#pm').onclick=e=>{const b=e.target.closest('button');if(!b)return;const l=[...document.querySelectorAll('#pm img')].map(i=>i.getAttribute('src'));viewPages({pages:l,title:'漫画でわかる、プランの使い方',url:'#plan'},'キャラクターデザイン',b);$('#vL').innerHTML='<a class="btn" href="#plan">プランを見る</a>'};
dlg.addEventListener('click',e=>{if(e.target.closest('a')?.hash==='#plan'){backTo=null;dlg.close()}});
