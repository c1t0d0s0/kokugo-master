import type { Question } from '../../core/types';
import { withMore, type Draft } from './helpers';

const base: Question[] = [
  {
    id: "romaji-001",
    g: 3,
    kind: "choice",
    prompt: "ローマ字を 読もう。ひらがなで 書くと どれ？",
    text: "yama",
    options: ["やま", "やも", "よま"],
    explain: "ya は 「や」、ma は 「ま」です。",
  },
  {
    id: "romaji-002",
    g: 3,
    kind: "choice",
    prompt: "ローマ字を 読もう。ひらがなで 書くと どれ？",
    text: "kuruma",
    options: ["くるま", "くろま", "かるま"],
    explain: "ku は 「く」、ru は 「る」、ma は 「ま」です。",
  },
  {
    id: "romaji-003",
    g: 3,
    kind: "choice",
    prompt: "ローマ字を 読もう。ひらがなで 書くと どれ？",
    text: "kame",
    options: ["かめ", "かま", "こめ"],
    explain: "ka は 「か」、me は 「め」です。",
  },
  {
    id: "romaji-004",
    g: 3,
    kind: "choice",
    prompt: "ローマ字を 読もう。ひらがなで 書くと どれ？",
    text: "kippu",
    options: ["きっぷ", "きぷ", "きいぷ"],
    explain: "pp のように 同じ 字が 二つ つづくと、小さい 「っ」に なります。",
  },
  {
    id: "romaji-005",
    g: 3,
    kind: "choice",
    prompt: "ローマ字を 読もう。ひらがなで 書くと どれ？",
    text: "kin'en",
    options: ["きんえん", "きねん", "きんねん"],
    explain: "n の あとの ' は、「ん」で 区切る しるしです。kinen なら 「きねん」に なります。",
  },
  {
    id: "romaji-006",
    g: 3,
    kind: "choice",
    prompt: "ローマ字を 読もう。ひらがなで 書くと どれ？ のばす 音は ＾で あらわします。",
    text: "okâsan",
    options: ["おかあさん", "おかさん", "おかんさん"],
    explain: "â は 「あ」を のばす 音です。okâsan は 「おかあさん」です。",
  },
  {
    id: "romaji-007",
    g: 3,
    kind: "choice",
    prompt: "ローマ字を 読もう。ひらがなで 書くと どれ？",
    text: "kyaku",
    options: ["きゃく", "きやく", "きゃっく"],
    explain: "kya は 小さい 「ゃ」の つく 「きゃ」です。",
  },
  {
    id: "romaji-008",
    g: 3,
    kind: "choice",
    prompt: "ひらがなを ローマ字で 書くと どれ？",
    text: "はな",
    options: ["hana", "hane", "hono"],
    explain: "「は」は ha、「な」は na です。",
  },
  {
    id: "romaji-009",
    g: 3,
    kind: "choice",
    prompt: "ひらがなを ローマ字で 書くと どれ？",
    text: "みかん",
    options: ["mikan", "mikon", "mekan"],
    explain: "「み」は mi、「か」は ka、「ん」は n です。",
  },
  {
    id: "romaji-010",
    g: 3,
    kind: "choice",
    prompt: "ひらがなを ローマ字で 書くと どれ？",
    text: "ほんや",
    options: ["hon'ya", "honya", "honnia"],
    explain: "「ん」の あとに y が くる ときは、n' と 書いて 区切ります。honya だと 「ほにゃ」に なります。",
  },
  {
    id: "romaji-011",
    g: 3,
    kind: "choice",
    prompt: "ひらがなを ローマ字で 書くと どれ？",
    text: "きょねん",
    options: ["kyonen", "kionen", "kyonnen"],
    explain: "「きょ」は kyo と 書きます。kio だと 「きお」に なります。",
  },
  {
    id: "romaji-012",
    g: 3,
    kind: "choice",
    prompt: "地名を ローマ字で 書くと どれ？",
    text: "なごや",
    options: ["Nagoya", "nagoya", "Nagoia"],
    explain: "地名や 人の 名前は、はじめの 字を 大文字で 書きます。",
  },
  {
    id: "romaji-013",
    g: 3,
    kind: "choice",
    prompt: "ひらがなを ローマ字で 書くと どれ？",
    text: "ねっこ",
    options: ["nekko", "neko", "nekku"],
    explain: "小さい 「っ」は、つぎの 字を 二つ 重ねて kk と 書きます。",
  },
  {
    id: "romaji-014",
    g: 3,
    kind: "choice",
    prompt: "ひらがなを ローマ字で 書くと どれ？",
    text: "せんせい",
    options: ["sensei", "sense", "sesei"],
    explain: "「せい」の 「い」も i と 書きます。",
  },
  {
    id: "romaji-015",
    g: 3,
    kind: "order",
    prompt: "ローマ字で 書こう。タイルを ならべてね。",
    text: "さくら",
    tiles: ["sa", "ku", "ra"],
    joiner: "",
    explain: "sakura と 書きます。",
    extra: ["so"],
  },
  {
    id: "romaji-016",
    g: 3,
    kind: "order",
    prompt: "ローマ字で 書こう。タイルを ならべてね。",
    text: "ねこ",
    tiles: ["ne", "ko"],
    joiner: "",
    explain: "neko と 書きます。",
    extra: ["no"],
  },
  {
    id: "romaji-017",
    g: 3,
    kind: "order",
    prompt: "ローマ字で 書こう。タイルを ならべてね。",
    text: "いぬ",
    tiles: ["i", "nu"],
    joiner: "",
    explain: "inu と 書きます。",
    extra: ["ne"],
  },
  {
    id: "romaji-018",
    g: 3,
    kind: "order",
    prompt: "ローマ字で 書こう。タイルを ならべてね。",
    text: "たまご",
    tiles: ["ta", "ma", "go"],
    joiner: "",
    explain: "tamago と 書きます。「ご」は go です。",
    extra: ["ko"],
  },
  {
    id: "romaji-019",
    g: 3,
    kind: "order",
    prompt: "ローマ字で 書こう。タイルを ならべてね。",
    text: "めがね",
    tiles: ["me", "ga", "ne"],
    joiner: "",
    explain: "megane と 書きます。",
    extra: ["ka", "mi"],
  },
  {
    id: "romaji-020",
    g: 3,
    kind: "order",
    prompt: "ローマ字で 書こう。タイルを ならべてね。",
    text: "うさぎ",
    tiles: ["u", "sa", "gi"],
    joiner: "",
    explain: "usagi と 書きます。「ぎ」は gi です。",
    extra: ["ki"],
  },
  {
    id: "romaji-021",
    g: 3,
    kind: "order",
    prompt: "ローマ字で 書こう。タイルを ならべてね。",
    text: "かばん",
    tiles: ["ka", "ba", "n"],
    joiner: "",
    explain: "kaban と 書きます。「ん」は n です。",
    extra: ["ma"],
  },
  {
    id: "romaji-022",
    g: 3,
    kind: "order",
    prompt: "ローマ字で 書こう。タイルを ならべてね。",
    text: "きって",
    tiles: ["ki", "t", "te"],
    joiner: "",
    explain: "小さい 「っ」は つぎの 字を 重ねて、kitte と 書きます。",
    extra: ["tu"],
  },
  {
    id: "romaji-023",
    g: 3,
    kind: "order",
    prompt: "ローマ字で 書こう。タイルを ならべてね。",
    text: "らっぱ",
    tiles: ["ra", "p", "pa"],
    joiner: "",
    explain: "小さい 「っ」は つぎの 字を 重ねて、rappa と 書きます。",
    extra: ["tu"],
  },
  {
    id: "romaji-024",
    g: 3,
    kind: "order",
    prompt: "ローマ字で 書こう。タイルを ならべてね。",
    text: "ほんや",
    tiles: ["ho", "n'", "ya"],
    joiner: "",
    explain: "「ん」の あとに y が くるので、n' と 書いて hon'ya です。",
    extra: ["nya"],
  },
  {
    id: "romaji-025",
    g: 3,
    kind: "order",
    prompt: "ローマ字で 書こう。タイルを ならべてね。",
    text: "きゃく",
    tiles: ["kya", "ku"],
    joiner: "",
    explain: "「きゃ」は kya です。kiya だと 「きや」に なります。",
    extra: ["ki", "ya"],
  },
  {
    id: "romaji-026",
    g: 3,
    kind: "order",
    prompt: "ローマ字で 書こう。タイルを ならべてね。",
    text: "でんわ",
    tiles: ["de", "n", "wa"],
    joiner: "",
    explain: "denwa と 書きます。",
    extra: ["da"],
  },
  {
    id: "romaji-027",
    g: 3,
    kind: "order",
    prompt: "ローマ字で 書こう。のばす 音には ＾を つけてね。",
    text: "がっこう",
    tiles: ["ga", "k", "kô"],
    joiner: "",
    explain: "のばす 音は ＾を つけて、gakkô と 書きます。",
    extra: ["ko"],
  },
  {
    id: "romaji-028",
    g: 3,
    kind: "order",
    prompt: "地名を ローマ字で 書こう。タイルを ならべてね。",
    text: "なら",
    tiles: ["Na", "ra"],
    joiner: "",
    explain: "地名は はじめの 字を 大文字に して Nara と 書きます。",
    extra: ["na"],
  },
  {
    id: "romaji-029",
    g: 4,
    kind: "choice",
    prompt: "ヘボン式で 書くと どれ？",
    text: "すし",
    options: ["sushi", "susshi", "suchi"],
    explain: "ヘボン式では 「し」を shi と 書きます。",
  },
  {
    id: "romaji-030",
    g: 4,
    kind: "choice",
    prompt: "ヘボン式で 書くと どれ？",
    text: "ちず",
    options: ["chizu", "chisu", "tsizu"],
    explain: "ヘボン式では 「ち」を chi と 書きます。",
  },
  {
    id: "romaji-031",
    g: 4,
    kind: "choice",
    prompt: "ヘボン式で 書くと どれ？",
    text: "つくえ",
    options: ["tsukue", "tsukui", "chukue"],
    explain: "ヘボン式では 「つ」を tsu と 書きます。",
  },
  {
    id: "romaji-032",
    g: 4,
    kind: "choice",
    prompt: "ヘボン式で 書くと どれ？",
    text: "ふね",
    options: ["fune", "fyune", "pune"],
    explain: "ヘボン式では 「ふ」を fu と 書きます。",
  },
  {
    id: "romaji-033",
    g: 4,
    kind: "choice",
    prompt: "ヘボン式で 書くと どれ？",
    text: "じしょ",
    options: ["jisho", "jishio", "jisshyo"],
    explain: "ヘボン式では 「じ」を ji、「しょ」を sho と 書きます。",
  },
  {
    id: "romaji-034",
    g: 4,
    kind: "choice",
    prompt: "ヘボン式の ローマ字を 読もう。ひらがなで 書くと どれ？",
    text: "shashin",
    options: ["しゃしん", "さしん", "しゃしいん"],
    explain: "ヘボン式の sha は 「しゃ」、shi は 「し」です。",
  },
  {
    id: "romaji-035",
    g: 4,
    kind: "choice",
    prompt: "地名を ローマ字で 書くと どれ？ のばす 音には ＾を つけます。",
    text: "とうきょう",
    options: ["Tôkyô", "tôkyô", "Tokkyo"],
    explain: "地名は はじめの 字を 大文字に し、のばす 音には ＾を つけて Tôkyô と 書きます。",
  },
  {
    id: "romaji-036",
    g: 4,
    kind: "choice",
    prompt: "ローマ字で 書くと どれ？ のばす 音には ＾を つけます。",
    text: "おばあさん",
    options: ["obâsan", "obasan", "obâssan"],
    explain: "「ばあ」は のばす 音なので bâ と 書きます。obasan だと 「おばさん」に なります。",
  },
  {
    id: "romaji-037",
    g: 4,
    kind: "order",
    prompt: "ヘボン式で 書こう。タイルを ならべてね。",
    text: "しんぶん",
    tiles: ["shi", "n", "bu", "n"],
    joiner: "",
    explain: "ヘボン式では 「し」を shi と 書いて shinbun です。",
    extra: ["si"],
  },
  {
    id: "romaji-038",
    g: 4,
    kind: "order",
    prompt: "ヘボン式で 書こう。タイルを ならべてね。",
    text: "ちから",
    tiles: ["chi", "ka", "ra"],
    joiner: "",
    explain: "ヘボン式では 「ち」を chi と 書いて chikara です。",
    extra: ["ti"],
  },
  {
    id: "romaji-039",
    g: 4,
    kind: "order",
    prompt: "ヘボン式で 書こう。タイルを ならべてね。",
    text: "つみき",
    tiles: ["tsu", "mi", "ki"],
    joiner: "",
    explain: "ヘボン式では 「つ」を tsu と 書いて tsumiki です。",
    extra: ["tu"],
  },
  {
    id: "romaji-040",
    g: 4,
    kind: "order",
    prompt: "ヘボン式で 書こう。タイルを ならべてね。",
    text: "ふとん",
    tiles: ["fu", "to", "n"],
    joiner: "",
    explain: "ヘボン式では 「ふ」を fu と 書いて futon です。",
    extra: ["hu"],
  },
  {
    id: "romaji-041",
    g: 4,
    kind: "order",
    prompt: "ヘボン式で 書こう。タイルを ならべてね。",
    text: "じかん",
    tiles: ["ji", "ka", "n"],
    joiner: "",
    explain: "ヘボン式では 「じ」を ji と 書いて jikan です。",
    extra: ["zi"],
  },
  {
    id: "romaji-042",
    g: 4,
    kind: "order",
    prompt: "訓令式で 書こう。タイルを ならべてね。",
    text: "しゃしん",
    tiles: ["sya", "si", "n"],
    joiner: "",
    explain: "訓令式では 「しゃ」を sya、「し」を si と 書いて syasin です。",
    extra: ["sha", "shi"],
  },
  {
    id: "romaji-043",
    g: 4,
    kind: "order",
    prompt: "ローマ字で 書こう。のばす 音には ＾を つけてね。",
    text: "きんようび",
    tiles: ["ki", "n'", "yô", "bi"],
    joiner: "",
    explain: "「ん」の あとに y が くるので n' と 区切り、のばす 音に ＾を つけて kin'yôbi です。",
    extra: ["nyo"],
  },
];

// ---- 追加の問題 ----
// 言葉の 一覧から、ローマ字の 問題を 作る (訓令式と ヘボン式の 書き方は 下の 表で 決める)
type G = Question['g'];
type Sys = 'kunrei' | 'hepburn';

const ROWS: Record<string, string[]> = {
  '': ['あ', 'い', 'う', 'え', 'お'],
  k: ['か', 'き', 'く', 'け', 'こ'],
  s: ['さ', 'し', 'す', 'せ', 'そ'],
  t: ['た', 'ち', 'つ', 'て', 'と'],
  n: ['な', 'に', 'ぬ', 'ね', 'の'],
  h: ['は', 'ひ', 'ふ', 'へ', 'ほ'],
  m: ['ま', 'み', 'む', 'め', 'も'],
  y: ['や', '', 'ゆ', '', 'よ'],
  r: ['ら', 'り', 'る', 'れ', 'ろ'],
  w: ['わ', '', '', '', ''],
  g: ['が', 'ぎ', 'ぐ', 'げ', 'ご'],
  z: ['ざ', 'じ', 'ず', 'ぜ', 'ぞ'],
  d: ['だ', 'ぢ', 'づ', 'で', 'ど'],
  b: ['ば', 'び', 'ぶ', 'べ', 'ぼ'],
  p: ['ぱ', 'ぴ', 'ぷ', 'ぺ', 'ぽ'],
};
const VOWELS = ['a', 'i', 'u', 'e', 'o'];
const KANA = new Map<string, [string, number]>();
for (const [c, row] of Object.entries(ROWS)) row.forEach((k, v) => k && KANA.set(k, [c, v]));
const HEPBURN: Record<string, string> = { し: 'shi', ち: 'chi', つ: 'tsu', ふ: 'fu', じ: 'ji', ぢ: 'ji' };
const KUNREI_D: Record<string, string> = { ぢ: 'zi', づ: 'zu' };
const SMALL: Record<string, string> = { ゃ: 'a', ゅ: 'u', ょ: 'o' };

/** ひらがなを 1 音ずつに 分ける (「きゃ」のような 音は 1 つ) */
const units = (w: string): string[] => {
  const out: string[] = [];
  for (const ch of w) {
    if (SMALL[ch] && out.length > 0) out[out.length - 1] += ch;
    else out.push(ch);
  }
  return out;
};

function one(k: string, sys: Sys): string {
  if (k.length === 2) {
    const r = one(k[0], sys);
    const v = SMALL[k[1]];
    return sys === 'hepburn' && ['shi', 'chi', 'ji'].includes(r) ? r.slice(0, -1) + v : r.slice(0, -1) + 'y' + v;
  }
  if (sys === 'hepburn' && HEPBURN[k]) return HEPBURN[k];
  if (KUNREI_D[k]) return KUNREI_D[k];
  const [c, v] = KANA.get(k)!;
  return c + VOWELS[v];
}

/** 1 音ずつの ローマ字 (タイル) */
function tiles(w: string, sys: Sys): string[] {
  const us = units(w);
  const out: string[] = [];
  for (let i = us.length - 1; i >= 0; i--) {
    const next = out[0] ?? '';
    if (us[i] === 'っ') out.unshift(sys === 'hepburn' && next.startsWith('ch') ? 't' : next[0]);
    else if (us[i] === 'ん') out.unshift(/^[aiueoy]/.test(next) ? "n'" : 'n');
    else out.unshift(one(us[i], sys));
  }
  return out;
}
const roma = (w: string, sys: Sys) => tiles(w, sys).join('');

/** 1 音だけ 母音を かえた、まちがいの 言葉 (n 番目の 音を かえる) */
const SWAP = [4, 3, 4, 1, 2]; // a→o, i→e, u→o, e→i, o→u
function mutate(w: string, n: number): string {
  const us = units(w);
  /** 母音を かえた 音 (かえられない 音なら null) */
  const swap = (u: string): string | null => {
    if (u.length === 2 && SMALL[u[1]]) return u[0] + ({ ゃ: 'ょ', ゅ: 'ょ', ょ: 'ゅ' } as Record<string, string>)[u[1]];
    const hit = u.length === 1 ? KANA.get(u) : undefined;
    if (!hit) return null;
    const [c, v] = hit;
    const nv = ROWS[c][SWAP[v]] ? SWAP[v] : [0, 2, 4].find((x) => x !== v && ROWS[c][x]);
    return nv === undefined ? null : ROWS[c][nv];
  };
  const idx = us.map((u, i) => (swap(u) ? i : -1)).filter((i) => i >= 0);
  const i = idx[n % idx.length];
  us[i] = swap(us[i])!;
  return us.join('');
}

function notes(w: string, sys: Sys): string {
  const out: string[] = [];
  if (w.includes('っ')) out.push('小さい「っ」は、つぎの 字を 重ねて 書きます。');
  if (tiles(w, sys).includes("n'")) out.push('「ん」の あとに a・i・u・e・o や y が くる ときは、n\' と 書いて 区切ります。');
  if (roma(w, 'kunrei') !== roma(w, 'hepburn')) out.push(sys === 'hepburn' ? `訓令式では ${roma(w, 'kunrei')} と 書きます。` : `ヘボン式では ${roma(w, 'hepburn')} と 書きます。`);
  return out.join('');
}
const SYS_NAME: Record<Sys, string> = { kunrei: '訓令式', hepburn: 'ヘボン式' };

function read(g: G, w: string, sys: Sys, i: number): Draft {
  const r = roma(w, sys);
  const pairs = units(w)
    .filter((u) => u !== 'っ')
    .map((u) => (u === 'ん' ? 'n は「ん」' : `${one(u, sys)} は「${u}」`))
    .filter((x, k, all) => all.indexOf(x) === k);
  return {
    g,
    kind: 'choice',
    prompt: g === 3 ? 'ローマ字を 読もう。ひらがなで 書くと どれ？' : `${SYS_NAME[sys]}の ローマ字を 読もう。ひらがなで 書くと どれ？`,
    text: r,
    options: [...new Set([w, mutate(w, i), mutate(w, i + 1), mutate(w, i + 2)])].slice(0, 3),
    explain: `${pairs.join('、')}です。${w.includes('っ') ? '同じ 字が 二つ つづくと、小さい「っ」に なります。' : ''}`,
  };
}

function write(g: G, w: string, sys: Sys, i: number): Draft {
  const r = roma(w, sys);
  const other = sys === 'hepburn' ? roma(w, 'kunrei') : roma(w, 'hepburn');
  const wrong = [other, roma(mutate(w, i), sys), roma(mutate(w, i + 1), sys)];
  return {
    g,
    kind: 'choice',
    prompt: g === 3 ? 'ひらがなを ローマ字で 書くと どれ？' : `${SYS_NAME[sys]}で 書くと どれ？`,
    text: w,
    options: [...new Set([r, ...wrong.filter((x) => x !== r)])].slice(0, 3),
    explain: `${r} と 書きます。${notes(w, sys)}`,
  };
}

function order(g: G, w: string, sys: Sys, i: number): Draft {
  const t = tiles(w, sys);
  const other = tiles(w, sys === 'hepburn' ? 'kunrei' : 'hepburn').filter((x) => !t.includes(x));
  const extra = other.length > 0 ? other : tiles(mutate(w, i), sys).filter((x) => !t.includes(x)).slice(0, 1);
  return {
    g,
    kind: 'order',
    prompt: g === 3 ? 'ローマ字で 書こう。タイルを ならべてね。' : `${SYS_NAME[sys]}で 書こう。タイルを ならべてね。`,
    text: w,
    tiles: t,
    extra,
    joiner: '',
    explain: `${t.join('')} と 書きます。${notes(w, sys)}`,
  };
}

// 3年: 訓令式と ヘボン式で 書き方が 同じ 言葉
const G3 = ['さかな', 'もぐら', 'にわとり', 'なみだ', 'たぬき', 'やね', 'はなび', 'からす', 'こども', 'ほたる', 'まくら', 'おにぎり', 'ねずみ', 'きもの', 'たけのこ', 'ひまわり', 'だんご', 'みどり', 'ゆかた', 'かえる', 'いるか', 'いっぽん', 'りんご', 'けむり', 'あさがお', 'はっぱ', 'なまえ', 'こんや', 'せんえん', 'げんき', 'おんがく', 'ぎんいろ'];
// 4年: 訓令式と ヘボン式で 書き方が ちがう 言葉
const G4 = ['しお', 'しか', 'つき', 'ふく', 'じてん', 'しゃもじ', 'つばめ', 'かじ', 'きしゃ', 'おちゃ', 'じしん', 'しっぽ', 'まっち', 'ふたつ', 'つなみ', 'ちくわ', 'じゃがいも', 'ちゃわん', 'しゅくだい', 'しょくじ', 'ちょきん', 'ひふ', 'なつ', 'くつ', 'ちかてつ', 'ふしぎ'];

const added: Draft[] = [
  ...G3.flatMap((w, i) => [read(3, w, 'kunrei', i), i % 2 === 0 ? write(3, w, 'kunrei', i) : order(3, w, 'kunrei', i)]),
  ...G4.flatMap((w, i) =>
    i % 3 === 0
      ? [write(4, w, 'hepburn', i), order(4, w, 'kunrei', i)]
      : i % 3 === 1
        ? [write(4, w, 'hepburn', i), read(4, w, 'hepburn', i)]
        : [write(4, w, 'kunrei', i), order(4, w, 'hepburn', i)],
  ),
];

export const questions: Question[] = withMore('romaji', base, added);
