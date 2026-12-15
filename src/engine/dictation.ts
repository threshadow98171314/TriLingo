// 真人聽寫的批改：比對打出來的句子和錄音的原文，算出聽對幾成，標出聽漏、聽錯的地方。
// - 英文以「字」為單位：不分大小寫、忽略標點；縮寫展開後再比（don't＝do not、I'd＝I would），數字寫成阿拉伯數字也算對。
// - 韓文以「音節」為單位：忽略空格（띄어쓰기）和標點。
// - 日文以「假名」為單位：漢字可以打漢字或讀音，片假名打成平假名也可以；全部打平假名一定比得對。
// - 沒有輸入法時：日文可以打羅馬拼音、韓文可以照韓文鍵盤的位置打英文字母，先轉成假名、韓文再比（latinInput.ts）。
// 分數是 F1：打對的部分要同時涵蓋原文（沒聽漏）又不能多打（沒亂猜）。只處理資料，不碰畫面。
import type { LangId } from '../core/types';
import { furiPlain, furiSegs, toHiragana } from './furigana';
import { normJa } from './jaInput';
import { hasLatin, qwertyToHangul, romajiToKana } from './latinInput';

/** 畫面上的一小段：英文是一個字，韓文、日文是一個字元（日文漢字是一整段，附讀音） */
export interface DictPiece {
  s: string;
  /** 原文：有沒有聽到；自己打的：是不是對的。標點、空白不計分，一律算 true */
  ok: boolean;
  /** 日文漢字的讀音 */
  r?: string;
  /** 標點、空白（不計分） */
  skip?: boolean;
}

export interface DictResult {
  /** 0–1 */
  score: number;
  perfect: boolean;
  /** 原文，標出聽漏的地方 */
  ref: DictPiece[];
  /** 自己打的，標出打錯或多打的地方 */
  got: DictPiece[];
}

// ───────── 共用：最長共同子序列，回傳兩邊各自哪些位置有對上 ─────────

function lcsMarks<T>(a: T[], b: T[], eq: (x: T, y: T) => boolean = (x, y) => x === y): { a: boolean[]; b: boolean[]; n: number } {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) dp[i][j] = eq(a[i], b[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ma = new Array<boolean>(m).fill(false);
  const mb = new Array<boolean>(n).fill(false);
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (eq(a[i], b[j]) && dp[i][j] === dp[i + 1][j + 1] + 1) {
      ma[i] = mb[j] = true;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  return { a: ma, b: mb, n: dp[0][0] };
}

/** 命中的數量 → F1 分數 */
function f1(hit: number, ref: number, got: number): number {
  if (!ref || !got || !hit) return 0;
  const p = hit / got;
  const r = hit / ref;
  return (2 * p * r) / (p + r);
}

// ───────── 英文 ─────────

const NUM: Record<string, string> = Object.fromEntries(
  'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'
    .split(' ')
    .map((w, i) => [w, String(i)]),
);
Object.assign(NUM, { thirty: '30', forty: '40', fifty: '50', sixty: '60', seventy: '70', eighty: '80', ninety: '90', hundred: '100' });

/** 's 是 is 的縮寫（其他的 's 是所有格，不展開） */
const S_IS = new Set(['what', 'that', 'there', 'it', 'he', 'she', 'here', 'who', 'where', 'how', 'when', 'why', 'everything', 'nothing', 'something']);

const SPECIAL: Record<string, string[]> = {
  "won't": ['will', 'not'],
  "can't": ['can', 'not'],
  cannot: ['can', 'not'],
  "shan't": ['shall', 'not'],
  okay: ['ok'],
};

function expand(w: string): string[] {
  w = w.replace(/^'+|'+$/g, '');
  if (!w) return [];
  if (SPECIAL[w]) return SPECIAL[w];
  let m: RegExpExecArray | null;
  if ((m = /^(.+)n't$/.exec(w))) return [m[1], 'not'];
  if ((m = /^(.+)'re$/.exec(w))) return [m[1], 'are'];
  if ((m = /^(.+)'m$/.exec(w))) return [m[1], 'am'];
  if ((m = /^(.+)'ll$/.exec(w))) return [m[1], 'will'];
  if ((m = /^(.+)'ve$/.exec(w))) return [m[1], 'have'];
  if ((m = /^(.+)'d$/.exec(w))) return [m[1], 'would'];
  if ((m = /^(.+)'s$/.exec(w)) && S_IS.has(m[1])) return [m[1], 'is'];
  return [NUM[w] ?? w];
}

/** 一個字（以空白分開的一段）→ 比對用的單位：小寫、去標點、縮寫展開、連字號拆開 */
export function enTokens(word: string): string[] {
  const w = word
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/\be-mail/g, 'email')
    .replace(/[^a-z0-9'\-]/g, '');
  return w
    .split('-')
    .filter(Boolean)
    .flatMap(expand);
}

function checkEn(ref: string, input: string): DictResult {
  const rw = ref.split(/\s+/).filter(Boolean);
  const gw = input.split(/\s+/).filter(Boolean);
  const rt = rw.map(enTokens);
  const gt = gw.map(enTokens);
  const ra = rt.flat();
  const ga = gt.flat();
  const m = lcsMarks(ra, ga);
  // 一個字展開成好幾個單位時（don't → do not），全部對上才算這個字對
  const pieces = (words: string[], toks: string[][], marks: boolean[]): DictPiece[] => {
    let k = 0;
    return words.map((s, i) => {
      const len = toks[i].length;
      const ok = marks.slice(k, k + len).every(Boolean);
      k += len;
      return len === 0 ? { s, ok: true, skip: true } : { s, ok };
    });
  };
  const score = f1(m.n, ra.length, ga.length);
  return { score, perfect: m.n === ra.length && m.n === ga.length && ra.length > 0, ref: pieces(rw, rt, m.a), got: pieces(gw, gt, m.b) };
}

// ───────── 韓文 ─────────

/** 計分的字元：韓文音節、字母、英數；空白和標點不計 */
const KO_UNIT = /[가-힣ㄱ-ㅎㅏ-ㅣa-z0-9]/i;

function koPieces(s: string): { pieces: DictPiece[]; units: string[]; at: number[] } {
  const pieces: DictPiece[] = [];
  const units: string[] = [];
  const at: number[] = [];
  for (const ch of s.normalize('NFC')) {
    if (KO_UNIT.test(ch)) {
      at.push(pieces.length);
      units.push(ch.toLowerCase());
      pieces.push({ s: ch, ok: false });
    } else pieces.push({ s: ch, ok: true, skip: true });
  }
  return { pieces, units, at };
}

function checkKo(ref: string, input: string): DictResult {
  const r = koPieces(ref);
  const g = koPieces(input.trim());
  const m = lcsMarks(r.units, g.units);
  r.at.forEach((p, i) => (r.pieces[p].ok = m.a[i]));
  g.at.forEach((p, i) => (g.pieces[p].ok = m.b[i]));
  return { score: f1(m.n, r.units.length, g.units.length), perfect: m.n === r.units.length && m.n === g.units.length && m.n > 0, ref: r.pieces, got: g.pieces };
}

// ───────── 日文 ─────────

const fold = (s: string) => toHiragana(normJa(s));

/**
 * 打羅馬拼音時分不出來的假名，也算對：助詞「は・へ・を」照發音寫成 wa・e・o，
 * 「ぢ・づ」和「じ・ず」同音，長音「ー」寫成母音（コーヒー＝koohii）。
 */
const LOOSE: Record<string, string> = { は: 'わ', へ: 'え', を: 'お', ぢ: 'じ', づ: 'ず', ー: 'あいうえお' };
const matchAt = (inp: string, j: number, label: string, loose: boolean): boolean =>
  inp.startsWith(label, j) || (loose && label.length === 1 && j < inp.length && (LOOSE[label] ?? '').includes(inp[j]));

interface JaEdge {
  from: number;
  to: number;
  label: string;
  w: number;
  /** 屬於原文的第幾個顯示段 */
  piece: number;
  /** 整段漢字一次比對（而不是一個讀音一個讀音） */
  whole?: boolean;
}

/**
 * 原文 → 有向圖：假名一個字一條邊；漢字段有好幾條路：整段打漢字（一條邊），或照讀音一個假名一條邊。
 * 有兩種讀法的字寫成「明日[あした/あす]」，每種讀法各一條路。
 * 漢字打對和讀音全打對得到的分數一樣（都是第一種讀法的長度）。節點編號一定往後走，方便依序計算。
 */
function jaGraph(furi: string): { edges: JaEdge[]; nodes: number; end: number; pieces: DictPiece[]; total: number; reading: number[] } {
  const edges: JaEdge[] = [];
  const pieces: DictPiece[] = [];
  /** 每個顯示段要得到的分數（漢字段是讀音長度，假名是 1，標點是 0） */
  const reading: number[] = [];
  let cur = 0;
  let next = 1;
  let total = 0;
  for (const seg of furiSegs(furi)) {
    if (seg.r) {
      const alts = seg.r.split('/').map(fold).filter(Boolean);
      const W = alts[0].length;
      const piece = pieces.length;
      pieces.push({ s: seg.t, ok: false, r: seg.r.split('/').join('／') });
      reading.push(W);
      const start = cur;
      // 先排好每種讀法的中間節點，最後才是終點，終點的編號比它們都大
      const chains = alts.map((r) => [start, ...Array.from({ length: r.length - 1 }, () => next++)]);
      const end = next++;
      alts.forEach((r, a) => [...r].forEach((c, k) => edges.push({ from: chains[a][k], to: k === r.length - 1 ? end : chains[a][k + 1], label: c, w: W / r.length, piece })));
      edges.push({ from: start, to: end, label: fold(seg.t), w: W, piece, whole: true });
      cur = end;
      total += W;
      continue;
    }
    for (const ch of seg.t) {
      const c = fold(ch);
      if (!c) {
        pieces.push({ s: ch, ok: true, skip: true });
        reading.push(0);
        continue;
      }
      const piece = pieces.length;
      pieces.push({ s: ch, ok: false });
      reading.push(c.length);
      // NFKC 可能把一個字變成好幾個（很少見）：照樣當一條邊
      edges.push({ from: cur, to: next, label: c, w: c.length, piece });
      cur = next++;
      total += c.length;
    }
  }
  return { edges, nodes: next, end: cur, pieces, total, reading };
}

function checkJa(furi: string, input: string, loose = false): DictResult {
  const g = jaGraph(furi);
  const shown = normJa(input);
  const inp = toHiragana(shown);
  const M = inp.length;
  const N = g.nodes;
  const out: JaEdge[][] = Array.from({ length: N }, () => []);
  for (const e of g.edges) out[e.from].push(e);
  // best[node][j]：原文走到 node、輸入用到 j 時最多對上的讀音長度
  const NEG = -1;
  const best: number[][] = Array.from({ length: N }, () => new Array<number>(M + 1).fill(NEG));
  type Prev = { node: number; j: number; edge?: JaEdge; hit?: boolean } | null;
  const prev: Prev[][] = Array.from({ length: N }, () => new Array<Prev>(M + 1).fill(null));
  best[0][0] = 0;
  const EPS = 1e-9;
  const relax = (node: number, j: number, v: number, p: Prev) => {
    if (v > best[node][j] + EPS) {
      best[node][j] = v;
      prev[node][j] = p;
    }
  };
  for (let node = 0; node < N; node++) {
    for (let j = 0; j <= M; j++) {
      const v = best[node][j];
      if (v < 0) continue;
      // 多打的字
      if (j < M) relax(node, j + 1, v, { node, j });
      for (const e of out[node]) {
        // 聽漏（跳過這條邊）
        relax(e.to, j, v, { node, j, edge: e, hit: false });
        if (matchAt(inp, j, e.label, loose)) relax(e.to, j + e.label.length, v + e.w, { node, j, edge: e, hit: true });
      }
    }
  }
  // 回溯：哪些邊對上、輸入的哪些字用掉了
  const pieceHit = new Array<number>(g.pieces.length).fill(0);
  const gotOk = new Array<boolean>(M).fill(false);
  let node = g.end;
  let j = M;
  while (node > 0 || j > 0) {
    const p = prev[node][j];
    if (!p) break;
    if (p.edge && p.hit) {
      pieceHit[p.edge.piece] += p.edge.w;
      for (let k = p.j; k < j; k++) gotOk[k] = true;
    }
    node = p.node;
    j = p.j;
  }
  const hit = Math.max(0, best[g.end][M]);
  const ref = g.pieces.map((x, i) => (x.skip ? x : { ...x, ok: pieceHit[i] >= g.reading[i] - EPS }));
  const got: DictPiece[] = [];
  let at = 0;
  for (const s of shown) {
    got.push({ s, ok: gotOk[at] });
    at += s.length;
  }
  const matchedInput = gotOk.filter(Boolean).length;
  // 精確度看輸入有幾成用上了（打漢字時字數比讀音少，所以分開算）
  const p = M ? matchedInput / M : 0;
  const r = g.total ? hit / g.total : 0;
  const score = p && r ? (2 * p * r) / (p + r) : 0;
  return { score, perfect: hit >= g.total - EPS && matchedInput === M && M > 0, ref, got };
}

/**
 * 日文打了羅馬拼音：轉成平假名再比。「nn＋母音」有兩種解讀（一般拼音的 konnichiwa＝こんにちわ、輸入法的 kinnenn＝きんえん），
 * 兩種都比比看，取分數高的；一樣高時用一般拼音的解讀（沒有輸入法的人多半這樣打）。沒有英文字母時回傳 null。
 */
function checkJaLatin(furi: string, input: string): { text: string; result: DictResult } | null {
  const s = input.normalize('NFKC');
  if (!hasLatin(s)) return null;
  let best: { text: string; result: DictResult } | null = null;
  for (const text of new Set([romajiToKana(s, 'plain'), romajiToKana(s, 'ime')])) {
    const result = checkJa(furi, text, true);
    if (!best || result.score > best.result.score + 1e-9) best = { text, result };
  }
  return best;
}

/**
 * 沒有輸入法時打的英文字母轉換後的樣子（日文 → 平假名、韓文 → 韓文），就是實際拿去批改的字串。
 * 沒有要轉換的字（或是英文）時回傳 null。
 */
export function convertInput(lang: LangId, ref: string, input: string): string | null {
  if (lang === 'ko') return hasLatin(input) ? qwertyToHangul(input) : null;
  if (lang === 'ja') return checkJaLatin(ref, input)?.text ?? null;
  return null;
}

/**
 * 批改一句聽寫。ref：原文（日文用「漢字[よみ]」標註讀音）；input：使用者打的字。
 */
export function checkDictation(lang: LangId, ref: string, input: string): DictResult {
  if (lang === 'en') return checkEn(ref, input);
  if (lang === 'ko') return checkKo(ref, hasLatin(input) ? qwertyToHangul(input) : input);
  return checkJaLatin(ref, input)?.result ?? checkJa(ref, input);
}

/** 💡 提示：英文、日文給中文意思（英文再加字數）；韓文沒有翻譯（授權不允許改作），改給詞數和音節數 */
export function dictHint(lang: LangId, text: string, zh?: string): string {
  const words = text.split(/\s+/).filter(Boolean).length;
  if (lang === 'ko') return `這句有 ${words} 個詞、${(text.match(/[가-힣]/g) ?? []).length} 個音節`;
  const count = lang === 'en' ? `${words} 個字` : `${normJa(furiPlain(text)).length} 個字`;
  if (!zh) return `這句有 ${count}`;
  return lang === 'en' ? `中文意思：${zh}（${count}）` : `中文意思：${zh}`;
}

/** 句子的長短：1 短句、2 中等、3 長句（英文看字數，韓文看音節數，日文看字數） */
export function dictLevel(lang: LangId, text: string): 1 | 2 | 3 {
  const n =
    lang === 'en'
      ? text.split(/\s+/).filter(Boolean).length
      : lang === 'ko'
        ? (text.match(/[가-힣]/g) ?? []).length
        : normJa(furiPlain(text)).length;
  const [a, b] = lang === 'en' ? [6, 9] : lang === 'ko' ? [12, 17] : [10, 17];
  return n <= a ? 1 : n <= b ? 2 : 3;
}

/** 分數 → 評語 */
export function dictVerdict(r: DictResult): { icon: string; text: string } {
  if (r.perfect) return { icon: '🎯', text: '完全正確！' };
  if (r.score >= 0.9) return { icon: '👍', text: '幾乎全對！' };
  if (r.score >= 0.6) return { icon: '🙂', text: '聽懂大部分了' };
  if (r.score > 0) return { icon: '💪', text: '再聽一次看看' };
  return { icon: '👂', text: '這句比較難，看看答案再聽一次' };
}
