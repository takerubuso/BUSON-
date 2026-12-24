// なんでその顔？診断の中身。顔は n=ニッコリ s=しょんぼり m=ムッ g=真顔。
// wari は、10人いたら各顔が何人かの見積もり（n,s,m,g の順。tools/aruaru_cards/candidates_v2.json の split）。
// mina は6人の答えと、その理由のひとこと。文の中の | は、折り返してよい所。
const DATA = {
  kao: { n: ['smile', 'ニッコリ'], s: ['sad', 'しょんぼり'], m: ['angry', 'ムッ'], g: ['neutral', '真顔'] },
  hito: {
    shikibu: { name: 'しきぶちゃん', kao: 'n', type: 'なんでも楽しむ人', text: '予定が|なくなっても|「じゃあ寝よう」と|笑える。|まわりの人も|気が楽になる。' },
    nagon: { name: 'ナーゴン', kao: 'n', type: '相手を先に考える人', text: '自分のことより、|相手の気持ちが|気になる。|だから、|みんなが|頼りにしている。' },
    hanako: { name: '花子さん', kao: 'm', type: 'はっきり言う人', text: 'いやなことは、|いや。|うそがないから、|信用できる。' },
    taishi: { name: '太子', kao: 'g', type: '何があっても動じない人', text: 'まわりが|さわいでも、|ひとりだけ平気。|話を|聞いていないだけ、|かもしれない。' },
    goro: { name: '五郎', kao: 's', type: 'だまって気にする人', text: '口には|出さずに、|夜まで|考えている。|とてもやさしい。' },
    satoshi: { name: 'サトシ', kao: 'n', type: '楽しいほうへ行く人', text: '迷ったら、|おもしろそうなほう。|ただし、|見られたら|こまる物が多い。' },
  },
  dai: [
    { id: 'D01', text: '休みの日なのに、|いつもと|同じ時間に|目が覚めた。', wari: [2, 4, 1, 3], mina: {
      shikibu: ['n', '二度寝が|できる！'], nagon: ['n', '漫画が読める'], hanako: ['m', '平日は|眠いのに'],
      taishi: ['g', 'いつものこと'], goro: ['s', 'もっと|寝たかった'], satoshi: ['s', 'さっき|寝たばかり'] } },
    { id: 'D05', text: '夕ごはんが、|昨日と同じ|メニューだった。', wari: [1, 3, 1, 5], mina: {
      shikibu: ['n', '2日目の|カレー！'], nagon: ['g', '節約に|なるね'], hanako: ['m', '昨日も|食べた'],
      taishi: ['g', '言われて|気づいた'], goro: ['s', '「また？」って|言えない…'], satoshi: ['s', 'もうあきた'] } },
    { id: 'D03', text: '自分がいない間に、|家族が|自分の部屋を|片づけていた。', wari: [3, 1, 5, 1], mina: {
      shikibu: ['n', 'きれいに|なってる！'], nagon: ['n', '助かる、|ありがとう'], hanako: ['m', '勝手に|さわらないで'],
      taishi: ['g', '前と何が|ちがう？'], goro: ['s', 'くつ下、|くさかったかな'], satoshi: ['m', 'あれ、|見てないよね？'] } },
    { id: 'F01', text: '今日会う予定だった|友だちから|「行けなくなった」と|連絡がきた。', wari: [3, 3, 2, 2], mina: {
      shikibu: ['n', 'じゃあ寝よう'], nagon: ['s', '何か|あったのかな'], hanako: ['m', 'もっと早く|言って'],
      taishi: ['g', '今日だっけ？'], goro: ['s', 'ぼく、|何かした？'], satoshi: ['n', 'ほかの人を|さそおう'] } },
    { id: 'F04', text: '待ち合わせた|友だちと、|服がかぶった。', wari: [5, 3, 0, 2], mina: {
      shikibu: ['n', '仲よしっぽい'], nagon: ['s', 'なんか、|ごめんね'], hanako: ['m', 'まね|しないで'],
      taishi: ['g', 'え、同じ？'], goro: ['s', '着がえて|こようか'], satoshi: ['n', '写真|とろう！'] } },
    { id: 'D06', text: '買い物中、|遠くに|知り合いを|見つけた。', wari: [4, 2, 0, 4], mina: {
      shikibu: ['n', '声をかけよう'], nagon: ['s', 'じゃましたら|悪いかな'], hanako: ['g', '見なかった|ことにする'],
      taishi: ['g', 'だれだっけ'], goro: ['s', '迷ってたら、|もういない'], satoshi: ['n', 'おーい！'] } },
    { id: 'SN21', text: 'パートナーに、|スマホの|位置情報を|共有しようと|言われた。', wari: [3, 1, 4, 2], mina: {
      shikibu: ['n', '迎えに来て|もらえる！'], nagon: ['n', '安心できる'], hanako: ['m', '絶対いや'],
      taishi: ['g', 'いいよ。|で、何の話？'], goro: ['g', 'いやって|言いにくいな'], satoshi: ['m', 'それだけは|むり'] } },
    { id: 'WK07', text: '同僚に、|シフトを|代わってほしいと|頼まれた。', wari: [2, 2, 3, 3], mina: {
      shikibu: ['m', 'その日は焼肉'], nagon: ['n', 'いいよ、|代わるよ'], hanako: ['m', '自分で出て'],
      taishi: ['g', 'たぶん、|いいよ'], goro: ['s', 'ことわれない'], satoshi: ['g', '遊ぶ予定が|なければね'] } },
  ],
};

// 同じ顔の数がいちばん多い人を選ぶ。並んだ時は、ほかの人があまり出していない顔で合った人を上に、
// それでも並んだら、自分がよく出した顔がその人らしい顔と同じ人を上にする。
function shindan(kotae) {
  const rows = Object.keys(DATA.hito).map((k) => {
    let same = 0, rare = 0;
    DATA.dai.forEach((d, i) => {
      if (d.mina[k][0] !== kotae[i]) return;
      same += 1;
      rare += 1 / Object.values(d.mina).filter((m) => m[0] === kotae[i]).length;
    });
    const kuse = kotae.filter((x) => x === DATA.hito[k].kao).length;
    return { k, same, rare: Math.round(rare * 1000), kuse };
  });
  return rows.sort((a, b) => b.same - a.same || b.rare - a.rare || b.kuse - a.kuse);
}
if (typeof module !== 'undefined') module.exports = { DATA, shindan };
