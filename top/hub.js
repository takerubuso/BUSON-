{
/* 判定のもとは、公開中の「著作権ガイドライン v2.1」「CBA 二次創作ガイド v1.0（ドラフト）」「よくある質問」。ここは早わかりで、条文が優先 */
const G='https://shikibuworld.com/guideline/',C='https://shikibuworld.com/cba/license/',g=n=>[`ガイドライン 第${n}項を読む`,G+'#g'+n],c=n=>[`CBAガイド 第${n}項を読む`,C+'#l'+n],MAIL=['お問い合わせ','/buson-studio-business.html#contact'];
const HOLD=[['a','Shikibu World<wbr> 1〜49点'],['b','Shikibu World<wbr> 50点以上'],['c','Crypto Baby Animals<wbr> 1点以上'],['d','持っていない'],['e','会社の仕事で使いたい<wbr>（年商2億円以上）']];
const DO=[['fan','ファンアート'],['stamp','LINEスタンプ'],['goods','グッズ'],['sns','SNSやサイトの素材'],['vt','Vチューバー'],['av','3Dアバター'],['shop','お店のメニューや飾り'],['manga','漫画・アニメ'],['game','アプリ・ゲーム'],['car','キッチンカー'],['ad','有料のWeb広告'],['nft','新しいNFTを出す'],['ai','AIでたくさん作る']];
const KEEP=['「（非公式）」と書く','fanficロゴと認定証明書をのせる','ガイドラインの確認登録をする（約2分）'],OK=['fan','stamp','goods','sns','vt','av','shop'];
const NO={car:['新しいキッチンカーは、始められません。今ある東京・愛知・大阪の3か所だけが続けられます。',14],ad:['お金を払って出すWeb広告やSNS広告には、使えません。',5],nft:['しきぶちゃんの新しいNFTを作って、出したり売ったりすることはできません。持っているNFTを売り買いするのは大丈夫です。',12],ai:['AIでたくさん作ることは、できません。自分で描いた絵の色ぬりや翻訳を、AIに手伝ってもらうのは大丈夫です。',9]};
function judge(h,d){
 if(h==='e')return {k:'talk',big:'企業向けの<br>窓口へどうぞ',t:'年商2億円以上の会社は、この決まりの対象外です。キャラクターの使用許諾として、ご提案します。',l:[['企業向けサービスを見る','/buson-studio-business.html'],g(11)]};
 if(h==='d')return {k:'talk',big:'先に、<br>ご相談ください',t:'この決まりは、NFTを持っている方のためのものです。持っていない方の使い方は、書かれていません。',l:[MAIL,['しきぶワールドを見る','https://shikibuworld.com/']]};
 if(h==='c'){
  if(d==='nft')return {k:'no',big:'できません',t:'キャラクターの新しいNFTを作って、出したり売ったりすることはできません。持っているNFTを売り買いするのは大丈夫です。',l:[c(7)]};
  if(d==='ai')return {k:'no',big:'できません',t:NO.ai[0],l:[c(5)]};
  if(['fan','stamp','goods','sns','shop'].includes(d))return {k:'ok',big:'できます！',t:'999体のどの絵柄でも使えます。今のお仕事や活動に、そえて使う形です。',keep:1,l:[c(3),c(8)]};
  return {k:'talk',big:'先に、<br>ご相談ください',t:'CBAのガイドには、この使い方がはっきり書かれていません。大きく広げる使い方は、別のご相談になります。',l:[MAIL,c(4)]}}
 if(NO[d])return {k:'no',big:'できません',t:NO[d][0],l:[g(NO[d][1])]};
 if(OK.includes(d))return {k:'ok',big:'できます！',t:'使えるのは、持っているNFTに描かれたしきぶちゃんです。'+(d==='shop'?'今あるお店に、そえて使う形なら大丈夫です。':d==='vt'?'AIのVチューバーは、できません。':h==='b'&&!['vt','av'].includes(d)?'契約すると、スタンダードしきぶちゃんも使えます。':''),keep:1,l:[g(1),...(h==='b'?[g(3)]:[g(13)])]};
 return h==='b'?{k:'cond',big:'契約すれば、<br>できます',t:(d==='game'?'アプリやゲーム1つにつき、':'漫画やアニメで、')+'ジャンル枠を1つ使います。先に、スタンダードしきぶちゃんの契約を結びます。',keep:1,l:[g(3),MAIL]}:{k:'cond',big:'50点以上で、<br>できます',t:'漫画・アニメ・アプリ・ゲームは、50点以上を持って、契約を結んだ方が作れます。',l:[g(3)]}}
let h='a',d='stamp';const pic={ok:['joy','clap','laugh'],cond:['point','talk'],no:['tere','niyari'],talk:['talk','wave']};let k=0;
const chip=(id,l,cur)=>$(id).innerHTML=l.map(([v,n])=>`<button type="button" data-v="${v}" aria-pressed="${v===cur}">${n}</button>`).join('');chip('#hold',HOLD,h);chip('#want',DO,d);
const S=new Shikibu($('#hub-shikibu'),['clap','joy','laugh','wow','point'],'stand');
function show(first){const r=judge(h,d),A=$('#ans');A.dataset.k=r.k;$('#aBig').innerHTML=r.big;$('#aBig').style.setProperty('--n',Math.max(...r.big.split('<br>').map(s=>s.length)));$('#aText').textContent=r.t;$('#aList').innerHTML=r.keep?'<li class="t">商売に使う時の約束</li>'+(h==='c'?['「Crypto Baby Animals 二次創作プロジェクト（非公式）」と書く','fanficロゴと認定証明書をのせる']:KEEP).map(x=>`<li>${x}</li>`).join(''):'';$('#aLinks').innerHTML=r.l.map(([n,u])=>`<a href="${u}">${n}</a>`).join('');const p=pic[r.k][k++%pic[r.k].length];S.rest=p;first?S.set(p):S.hop(p);
 if(!first&&!calm)$('#aBig').animate([{scale:'.2',rotate:'-7deg'},{scale:'1.14',rotate:'2deg',offset:.65},{scale:'1',rotate:'0deg'}],{duration:380,easing:'ease-out'});size()}
const size=()=>{S.size(Math.min(390,$('.abox').offsetTop*.9));S.el.style.left=narrow()?'81%':'79%';S.el.style.top=$('.abox').offsetTop+4+'px';$('#ans').style.setProperty('--h',$('#ans').offsetHeight+'px')};
$('#hold').onclick=$('#want').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.parentNode.id==='hold'?h=b.dataset.v:d=b.dataset.v;[...b.parentNode.children].forEach(q=>q.setAttribute('aria-pressed',q===b));show()};show(true);addEventListener('resize',size);document.fonts?.ready.then(size);

/* 点数と枠：50=1 / 65=2 / 80=3 / 90=4 / 100=5 / そのあと10点ごとに1つ（上限10） */
const need=[50,65,80,90,100,110,120,130,140,150],R=$('#sR');$('#ticks').innerHTML=[50,100,150].map(x=>`<i style="left:${(x-1)/159*100}%">${x}点</i>`).join('');
$('#ten').innerHTML=need.map(x=>`<div><b>${x}点</b></div>`).join('');
let last=-1;function slot(){const v=+R.value,n=need.filter(x=>v>=x).length;R.style.setProperty('--p',(v-1)/159*100+'%');$('#sN').textContent=v;$('#cImg').src=`/top/hub/cert${n?50:1}.webp`;$('#cName').textContent=n?'50点用の認定証明書':'1点用の認定証明書';[...$('#ten').children].forEach((e,i)=>{const on=i<n;if(on!==e.classList.contains('on')){e.classList.toggle('on',on);if(on&&!calm&&last>=0)e.animate([{scale:'.6'},{scale:'1.15',offset:.6},{scale:'1'}],{duration:300})}});
 const nx=need.find(x=>x>v);$('#sT').innerHTML=n?`<b>ジャンル枠 ${n}つ</b>契約を結ぶと、スタンダードしきぶちゃんで${n===1?'1つのジャンル':n+'つのジャンル'}に取り組めます。グッズは1枠で同時に3商品まで。${nx?`あと${nx-v}点で、もう1枠。`:'枠は10までです。'}`:`<b>持っているNFTの絵で使えます</b>ファンアート、LINEスタンプ、グッズ、Vチューバー、3Dアバター、SNSの素材に。あと${50-v}点で、漫画やゲームにも広がります。`;last=n}
R.oninput=slot;slot();

/* 表示の見本（第13項） */
const PLACE=[['SNSの画像','右下に、fanficロゴをのせます。大きさは、画像の長い辺の5%以上。すべての画像に必要です。','img'],['SNSのプロフィール','「Shikibu World 二次創作プロジェクト（非公式）」と書きます。固定の投稿か、最近の投稿でもわかるようにします。','pro'],['SNSの動画','始めの3秒以上か、動画のあいだずっと、fanficロゴを出します。','mov'],['商品・グッズ','箱、下げ札、販売ページのどれかに、fanficロゴをのせます。','goods'],['サイト','開いてすぐ見える所か、いつも見える上の帯に、認定証明書をのせます。下の端だけでは足りません。','web'],['お店','入口、車、商品を並べる場所のどれかに、認定証明書を出します。','shop']];
const LOGO='<img class="lg" src="/top/hub/fanfic.webp" alt="fanficロゴ">',FAKE='<i></i><i></i><i></i>',CERT='<img class="ce" src="/top/hub/cert1.webp" alt="認定証明書">';
const M={img:`<div class="m-img"><img src="/top/hub/skb.webp" alt="">${LOGO}</div>`,pro:`<div class="m-pro"><img src="/top/hub/skb.webp" alt=""><div><b>あなたの屋号</b><mark>Shikibu World <wbr>二次創作プロジェクト<wbr>（非公式）</mark>${FAKE}</div></div>`,mov:`<div class="m-mov"><img src="/top/hub/skb.webp" alt="">${LOGO}<span><em></em></span><small>始めの3秒</small></div>`,goods:`<div class="m-tag"><div><img src="/top/hub/skb.webp" alt=""></div><div class="tg">${LOGO}<small>（非公式）</small></div></div>`,web:`<div class="m-web"><header><b>あなたのお店</b>${CERT}</header><div>${FAKE}</div></div>`,shop:`<div class="m-shop"><div class="door"></div>${CERT}</div>`};
chip('#place',PLACE.map((p,i)=>[i,p[0]]),0);function place(i){const [n,t,m]=PLACE[i];$('#mock').innerHTML=M[m];$('#rule').innerHTML=`<h3>${n}</h3><p>${t}</p>`;[...$('#place').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));if(!calm)$('#mock').firstChild.querySelectorAll('.lg,.ce,mark').forEach(e=>e.animate([{scale:'0'},{scale:'1.3',offset:.6},{scale:'1'}],{duration:480,delay:180,fill:'backwards',easing:'ease-out'}))}
$('#place').onclick=e=>{const b=e.target.closest('button');if(b)place(+b.dataset.v)};place(0);

/* 動物 */
const NAME='アザラシ,ウサギ,カバ,タヌキ,ナマケモノ,ヒヨコ,アルパカ,アルマジロ,カエル,キツネ,キリン,コアラ,ゴリラ,サイ,ゾウ,チーター,トナカイ,ネズミ,ハイエナ,ハムスター,ハリネズミ,パンダ,ブタ,ペンギン,ミーアキャット,ユニコーン,ライオン,ワニ,イヌ,ネコ,サル,ヒツジ,トラ,ウマ'.split(',');
$('#ani').innerHTML=NAME.map((n,i)=>`<button type="button" aria-label="${n}"><img src="/top/hub/cba_${i}.webp" alt="" loading="lazy"><span>${n}</span></button>`).join('');
$('#ani').onclick=e=>{const b=e.target.closest('button');if(!b)return;const was=b.classList.contains('on');[...$('#ani').children].forEach(q=>q.classList.remove('on'));b.classList.toggle('on',!was);if(calm)return;const r=b.getBoundingClientRect();for(const q of $('#ani').children){const s=q.getBoundingClientRect(),z=Math.hypot(s.left-r.left,s.top-r.top);if(z<360)q.firstChild.animate([{translate:'0 0'},{translate:'0 -26%',offset:.4,easing:'ease-in'},{translate:'0 0',offset:.8},{translate:'0 0'}],{duration:480,delay:z*.7,easing:'ease-out'})}};

/* 始め方・全文・質問 */
$('#six').innerHTML=[['NFTを持つ','OpenSeaで手に入れます。',['https://shikibuworld.com/skb/','NFTを見る']],['ガイドラインを読む','できる事と、表示の約束を確かめます。',[G,'読む']],['確認登録をする','チェックを入れて送ります。約2分です。',[G+'#acknowledgment','登録へ']],['ロゴと証明書をもらう','公式の素材をダウンロードします。',[G+'#assets-heading','素材へ']],['使い始める','今のお仕事や活動に、そえて使います。',''],['一覧にのせる','続けて商売に使う方は、登録が必要です。無料です。',['https://forms.gle/irUCMHDCSuh7R8i97','掲載の申請へ']]].map(([a,b,l])=>`<li><b>${a}</b><span>${b}</span>${l?`<a href="${l[0]}">${l[1]}</a>`:''}</li>`).join('');
$('#dl3').innerHTML=[['Shikibu World','著作権ガイドライン v2.1','できる事、表示の約束、できない事',G],['Shikibu World','利用規約 v2.1','NFTを持つ方の、全体の約束','https://shikibuworld.com/terms/'],['Crypto Baby Animals','CBA 二次創作ガイド v1.0','今は見直し中の下書きです',C]].map(([a,b,x,u])=>`<a href="${u}"><small>${a}</small><b>${b}</b><span>${x}</span>${ARROW(1)}</a>`).join('');
$('#faq').innerHTML=[['NFTを売ったら、どうなりますか？','売った時点で、使う権利はなくなります。持っている間に作ったグッズなども、原則として売ったり公開したりできません。くわしくはご相談ください。',6],['「ジャンル枠」って何ですか？','50点以上を持つ方が、スタンダードしきぶちゃんを使うための枠です。LINEスタンプ、グッズ、漫画・アニメなど、ジャンルごとに1つ使います。',3],['お客さんに「公式のお店ですか？」と聞かれたら？','「ファンとして許可をもらって運営しています。公式のお店ではありません」と伝えてください。',13],['AIは、まったく使えませんか？','自分で描いた絵の色ぬり、文章の翻訳や校正、画像を大きくする作業などは大丈夫です。AIでの大量生成、AIの音声、AIのVチューバーはできません。',9],['年商2億円は、どう数えますか？','いちばん新しい年度の売上で見ます。グループの会社がある時は、合わせた売上です。',11],['友だちに使わせてもいいですか？','いいえ。NFTを持っていない人に、しきぶちゃんを使わせることはできません。',5]].map(([q,a,n])=>`<details><summary>${q}</summary><p>${a}</p><a href="${G}#g${n}">ガイドライン 第${n}項を読む</a></details>`).join('');
}
