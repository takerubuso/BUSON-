{
const W=k=>D.works.find(w=>w.vid===k||w.img.includes(k));
/* 最初の画面：伝えたいこと → あるある → 作品。どれも実際のお仕事 */
const CV=[['インターネット回線<wbr>「NURO光」','乗り換え<br>あるある','sony'],['SNSを使った<wbr>犯罪に、<wbr>気をつけてほしい','SNSの闇<br>あるある','police'],['AI英会話アプリ','英語を話せたら<br>よかったと思う瞬間<br>あるある','speak1'],['警備の仕事を、<wbr>もっと<wbr>知ってほしい','警備員の<br>お仕事あるある','green'],['お菓子<wbr>「ココナッツサブレ」','学校<br>あるある','nissin2'],['お茶<wbr>「爽健美茶」','モヤモヤ<br>あるある','coke'],['ドラマ<wbr>「地面師たち」','不動産詐欺<br>あるある','netflix'],['御社の商品や<wbr>サービス','？？？<br>あるある','']];
const REST={sony:'talk',police:'point',speak1:'wow',green:'joy',nissin2:'tere',coke:'niyari',netflix:'doya','':'guts'},who=k=>k==='nissin2'?'日清シスコ 様':k?W(k).who:'つぎは、あなたのお仕事';
/* しきぶちゃんは、赤いコマの中に立つ。作品の絵や題字にはかからない */
function place(){const c=$('.cva'),sm=narrow();S.size(sm?Math.min(170,c.offsetHeight*1.02):c.offsetHeight*.52);S.el.style.left=c.offsetLeft+c.offsetWidth*(sm?.84:.72)+'px';S.el.style.top=c.offsetTop+c.offsetHeight-(sm?6:4)+'px'}
const S=new Shikibu($('#cv-shikibu'),['clap','joy','laugh','wow','guts'],'stand');let n=-1,hold=0;
$('#cvp').innerHTML=CV.map(([, ,k],i)=>`<button type="button" data-i="${i}" aria-pressed="false">${k?who(k).replace(' 様',''):'御社'}</button>`).join('');
async function show(i,user){if(i===n)return;n=i;const [a,b,k]=CV[i],my=i;[...$('#cvp').children].forEach((q,j)=>q.setAttribute('aria-pressed',j===i));
 $('#cIn').innerHTML=a;$('#cWho').textContent=who(k);const A=$('#cAru'),O=$('#cOut');
 A.innerHTML=b;A.style.setProperty('--n',Math.max(...b.split('<br>').map(s=>s.length)));place();O.innerHTML=k?`<img src="/top/img/${k}.webp" alt="">`:'<span>お仕事の<br>相談をする</span>';O.ariaLabel=k?`${who(k)}のお仕事を見る`:'お仕事の相談をする';
 O.onclick=()=>{if(!k){location.hash='order';return}hold=Date.now()+9e9;viewWork(W(k==='nissin2'?'nissin':k),O)};
 if(!calm){$('.cvm').animate([{translate:'-14px 0',opacity:0},{translate:'0 0',opacity:1}],{duration:260});A.animate([{scale:'.3',rotate:'-8deg',opacity:0},{scale:'1.12',rotate:'2deg',opacity:1,offset:.7},{scale:'1',rotate:'0deg'}],{duration:420,delay:user?120:520,fill:'backwards',easing:'ease-out'});O.firstChild.animate([{clipPath:'polygon(0 0,0 0,0 100%,0 100%)'},{clipPath:'polygon(0 0,120% 0,100% 100%,0 100%)'}],{duration:420,delay:user?360:1100,fill:'backwards',easing:'cubic-bezier(.3,.7,.2,1)'})}
 await wait(calm?0:user?300:900);if(n===my)S.hop(REST[k],2300)}
$('#cvp').onclick=e=>{const b=e.target.closest('button');if(b){hold=Date.now()+14000;show(+b.dataset.i,true)}};
addEventListener('resize',place);document.fonts?.ready.then(place);show(0);
let on=true;new IntersectionObserver(([e])=>on=e.isIntersecting,{threshold:.3}).observe($('#cvb'));setInterval(()=>{if(moving&&on&&!document.hidden&&!dlg.open&&Date.now()>hold)show((n+1)%CV.length)},4800);

/* 頼めること：漫画のコマのように並べる */
const KW=[['商品やサービスを、<wbr>もっと知ってほしい','SNSでPR','v:amz','累計100万人を超えるフォロワーに向けて、あるある漫画や動画で紹介します。Instagram・TikTok・YouTube・X・Threads・漫画ブログに出せます。',0,'c2'],['売り場で、<wbr>手に取ってほしい','パッケージデザイン','i:calbee','商品のパッケージに、キャラクターや描き下ろしのイラストをのせます。',3,''],['会社の顔になる<wbr>キャラクターが<wbr>ほしい','キャラクターデザイン','i:stamp','新しいキャラクターを作ります。LINEスタンプの制作と申請、SNSでの紹介まで、まとめて頼めるプランもあります。',5,''],['使い方や考え方が、<wbr>なかなか伝わらない','漫画・ストーリー','i:jra','商品の使い方や会社の考えを、お話の漫画にして伝えます。',2,''],['広告で、<wbr>目をとめてほしい','広告イラスト','i:jftc','広告、リーフレット、特設サイト、SNSの投稿に使うイラストを描きます。',1,'c2'],['お店や会場に、<wbr>来てほしい','イベントのコラボ','i:event','お店のイベントや展示会で、キャラクターを使ったコラボができます。',6,''],['動画で見せたい','アニメ動画','v:sleep','あるあるから始まる、SNS向けの短いアニメを作ります。お話づくりから仕上げまで担当します。',4,'c2'],['しきぶちゃんを、<wbr>広報や商品に使いたい','キャラクターの使用許諾','i:police2','ポスター、立て看板、商品、キャンペーンに、しきぶちゃんを使えます。使い方に合わせてご提案します。',7,'c2']];
$('#kw').innerHTML=KW.map(([q,s,m,,,c],i)=>{const [t,f]=m.split(':');return `<button type="button" class="${c} k${i}" data-i="${i}">${t==='v'?`<video src="/top/video/${f}.mp4" poster="/top/video/${f}.webp" muted loop playsinline preload="none" data-auto></video>`:`<img src="/top/img/${f}.webp" alt="" loading="lazy">`}<span><b>${q}</b><small>${s}</small></span></button>`}).join('');watch($('#kw'));
$('#kw').onclick=e=>{const b=e.target.closest('button');if(!b)return;const [q,s,m,t,k]=KW[b.dataset.i],[ty,f]=m.split(':'),M=D.menu[k];openView(b,ty==='v'?clipTag(f):`<img src="/top/img/${f}.webp" alt="">`,q.replace(/<wbr>/g,''),s,t+(M[2]?`納期の目安は${M[3]}、お急ぎの時は${M[5]}です。`:'納期はご相談ください。'),[['これを相談する','#order'],...(k===5?[['まとめて頼めるプランを見る','/buson-studio-business.html#plan']]:[])]);
 $('#vL a').onclick=()=>{const r=document.querySelector(`#menu [data-i="${k}"]`);if(r.getAttribute('aria-pressed')!=='true')r.click()}};

/* くわしい事例 */
const CS=[['日清シスコ 様','ココナッツサブレの​パッケージコラボ','期間限定で全国発売。内袋には、思わず誰かに話したくなる学校あるあるを入れました。',['nissin2','nissin'],[['6種','パッケージの描き下ろし'],['16種類','内袋の学校あるある'],['2つ','InstagramとYouTubeで紹介']]],
['公正取引委員会 様','フリーランス法の公式広報','2024年11月の施行に向けて、しきぶちゃんがメインビジュアルに。法律の話を、漫画のやりとりで伝えました。翌2025年も、続けて広報を担当しました。',['jftc','jftc2'],[['特設サイト','理解度の診断と、あるあるチェック'],['説明動画','発注する人・フリーランスの両方へ'],['街の画面','東京メトロの車内と、ファミリーマートの店内']]],
['スピーク 様','AI英会話アプリの漫画とアニメ','「英語を話せたらよかったと思う瞬間あるある」を、漫画とアニメの両方に。同じあるあるを、読む人にも見る人にも届けました。',['speak1','speak2','speak4','speak9'],[['10枚','Instagramの漫画'],['1本','同じお話のアニメ'],['2026年','8月に漫画、9月にアニメ']]],
['グリーン警備保障 様','会社のサイトで働くしきぶちゃん','「もし、しきぶちゃんが警備員だったら」。制服姿のしきぶちゃんが、会社の公式サイトと求人サイトに登場。漫画では、警備の仕事をあるあるで紹介しました。',['green','green3','green2','green4'],[['公式サイト','2026年5月からコラボ'],['求人サイト','働きたい人を応援'],['9枚','Instagramのあるある漫画']]]];
$('#cs').innerHTML=CS.map(([w,t,x,im,l],i)=>`<article><button type="button" data-i="${i}" aria-label="${w}の絵を大きく見る">${im.slice(0,2).map(k=>`<img src="/top/img/${k}.webp" alt="" loading="lazy">`).join('')}</button><div><p>${w}</p><h3>${t}</h3><p class="tx">${x}</p><dl>${l.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></article>`).join('');
$('#cs').onclick=e=>{const b=e.target.closest('button');if(!b)return;const [w,t,x,im]=CS[b.dataset.i];openView(b,strip(im.map(k=>`/top/img/${k}.webp`),w+' '+t),w,t,x,[['お仕事の相談をする','#order']])};

$('#fl7').innerHTML=[['ヒアリング','課題や目的、届けたい人をうかがいます'],['企画提案','表現のしかたと、広げ方を提案します'],['ラフ（文字）','あるあるとセリフの案をお見せします'],['ラフ（下書き）','下書きで、仕上がりを確かめます'],['本制作','色と細部まで仕上げます'],['納品・投稿','最終確認のあと、納品やPR投稿をします'],['ふり返り','投稿の反応をまとめてお知らせします']].map(([a,b],i)=>`<li class="${i===2||i===3?'you':''}"><b>${a}</b><span>${b}</span>${i===2||i===3?'<em>ご確認</em>':''}</li>`).join('');
$('#prices').innerHTML=[['使う場所と期間','媒体、使う期間、二次利用、著作権をお渡しするかどうか'],['同業他社の制限','同じ業種の会社のお仕事を、控える必要があるかどうか'],['納期と契約の長さ','お急ぎかどうか。続けてのご契約かどうか'],['どのキャラクターか','しきぶちゃんなど今いるキャラクターか、新しく作るか']].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
if(calm)setMoving(false);
}
