// 真人聽寫的批改：比對打出來的句子和錄音的原文，算出聽對幾成，標出聽漏、聽錯的地方。
// - 英文以「字」為單位：不分大小寫、忽略標點；縮寫展開後再比（don't＝do not、I'd＝I would），數字寫成阿拉伯數字也算對。
// - 韓文以「音節」為單位：忽略空格（띄어쓰기）和標點。
// - 日文以「假名」為單位：漢字可以打漢字或讀音，片假名打成平假名也可以；全部打平假名一定比得對。
// - 沒有輸入法時：日文可以打羅馬拼音、韓文可以照韓文鍵盤的位置打英文字母，先轉成假名、韓文再比（latinInput.ts）。
// 分數是 F1：打對的部分要同時涵蓋原文（沒聽漏）又不能多打（沒亂猜）。只處理資料，不碰畫面。
import type { LangId } from '../core/types';
import { furiPlain, furiSegs, toHiragana } from './furigana';
import { addNote, bareWord, enNear, enNote, jaKind, jaNote, koKind, koNote, koSurface, WEAK_WORDS, type DictNote } from './dictNotes';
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
  /** 沒對上，但只差一點（字尾、促音、收尾音…）：畫面上用不同的顏色標出來 */
  near?: boolean;
}

export interface DictResult {
  /** 0–1 */
  score: number;
  perfect: boolean;
  /** 原文，標出聽漏的地方 */
  ref: DictPiece[];
  /** 自己打的，標出打錯或多打的地方 */
  got: DictPiece[];
  /** 錯在哪裡：常見的聽寫錯誤（同一種只說一次，最多三則） */
  notes: string[];
}

// ───────── 共用：最長共同子序列，回傳兩邊各自哪些位置有對上、對上的是哪幾對 ─────────

function lcsMarks<T>(a: T[], b: T[], eq: (x: T, y: T) => boolean = (x, y) => x === y): { a: boolean[]; b: boolean[]; n: number; pairs: [number, number][] } {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) dp[i][j] = eq(a[i], b[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ma = new Array<boolean>(m).fill(false);
  const mb = new Array<boolean>(n).fill(false);
  const pairs: [number, number][] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (eq(a[i], b[j]) && dp[i][j] === dp[i + 1][j + 1] + 1) {
      ma[i] = mb[j] = true;
      pairs.push([i, j]);
      i++;
      j++;
    } else if (dp[i + 1][j] > dp[i][j + 1] || (dp[i + 1][j] === dp[i][j + 1] && m - i >= n - j)) i++;
    // 兩條路一樣好時，跳過剩下比較多的那一邊：聽錯的字會和原文同一個位置對齊（같이→가치 對成 같↔가、이↔치）
    else j++;
  }
  return { a: ma, b: mb, n: dp[0][0], pairs };
}

const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from) }, (_, k) => from + k);

/** 對上的位置之間，兩邊沒對上的部分一段一段配起來：同一段裡的錯通常是同一個地方聽錯 */
function gapsOf(pairs: [number, number][], m: number, n: number): { a: number[]; b: number[] }[] {
  const out: { a: number[]; b: number[] }[] = [];
  let pi = -1;
  let pj = -1;
  for (const [i, j] of [...pairs, [m, n] as [number, number]]) {
    const a = range(pi + 1, i);
    const b = range(pj + 1, j);
    if (a.length || b.length) out.push({ a, b });
    pi = i;
    pj = j;
  }
  return out;
}

/** 同一段裡照順序找出「差一點」的配對，盡量多配幾對（near 回傳錯誤的種類，配不起來回傳 null） */
function nearPairs<K>(a: number[], b: number[], near: (x: number, y: number) => K | null): { x: number; y: number; kind: K }[] {
  const kinds = a.map((x) => b.map((y) => near(x, y)));
  const dp: number[][] = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1], kinds[i][j] !== null ? dp[i + 1][j + 1] + 1 : 0);
  const out: { x: number; y: number; kind: K }[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    const k = kinds[i][j];
    if (k !== null && dp[i][j] === dp[i + 1][j + 1] + 1) {
      out.push({ x: a[i], y: b[j], kind: k });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  return out;
}

const noteTexts = (notes: DictNote[]) => notes.slice(0, 3).map((n) => n.text);

/** 一段裡「差一點」的配對至少要佔一半，才算說得通；整句聽錯時碰巧像的字不算 */
const explains = (pairs: number, a: unknown[], b: unknown[]) => pairs > 0 && pairs * 2 >= Math.max(a.length, b.length);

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
  // 每個字從第幾個比對單位開始、每個單位屬於哪個字
  const starts = (toks: string[][]) => toks.map((_, i) => toks.slice(0, i).reduce((n, t) => n + t.length, 0));
  const owners = (toks: string[][]) => toks.flatMap((t, i) => t.map(() => i));
  const rStart = starts(rt);
  const gStart = starts(gt);
  const rOwner = owners(rt);
  const gOwner = owners(gt);
  // 一個字展開成好幾個單位時（don't → do not），全部對上才算這個字對
  const rOk = rt.map((t, i) => t.every((_, k) => m.a[rStart[i] + k]));
  const gOk = gt.map((t, i) => t.every((_, k) => m.b[gStart[i] + k]));
  const score = f1(m.n, ra.length, ga.length);

  // 錯在哪裡：兩邊都整個對上的字當錨點，錨點之間沒對上的字照順序配對
  const anchors: [number, number][] = [];
  for (const [i, j] of m.pairs) {
    const x = rOwner[i];
    const y = gOwner[j];
    const last = anchors[anchors.length - 1];
    if (rOk[x] && gOk[y] && !(last && last[0] === x && last[1] === y)) anchors.push([x, y]);
  }
  const rNear = new Set<number>();
  const gNear = new Set<number>();
  const notes: DictNote[] = [];
  const weak: string[] = [];
  if (ga.length) {
    for (const gap of gapsOf(anchors, rw.length, gw.length)) {
      const a = gap.a.filter((x) => !rOk[x] && rt[x].length);
      const b = gap.b.filter((y) => !gOk[y] && gt[y].length);
      const found = nearPairs(a, b, (x, y) => enNear(rw[x], gw[y]));
      const pairs = explains(found.length, a, b) ? found : [];
      for (const p of pairs) {
        rNear.add(p.x);
        gNear.add(p.y);
        addNote(notes, p.kind, enNote(p.kind, bareWord(rw[p.x]), bareWord(gw[p.y])));
      }
      for (const x of a) {
        if (pairs.some((p) => p.x === x)) continue;
        const hit = rt[x].map((_, k) => m.a[rStart[x] + k]);
        // I'll 只打了 I
        if (rt[x].length > 1 && rw[x].includes("'") && hit[0] && !hit.every(Boolean)) {
          const j = m.pairs.find(([i]) => i === rStart[x])?.[1];
          addNote(notes, 'contraction', enNote('contraction', bareWord(rw[x]), j === undefined ? '' : bareWord(gw[gOwner[j]])));
        } else if (!hit.some(Boolean) && rt[x].every((t) => WEAK_WORDS.has(t))) weak.push(`「${bareWord(rw[x])}」`);
      }
    }
    // 大半沒聽懂時，漏掉小字不是重點
    if (weak.length && score >= 0.5) addNote(notes, 'weak', enNote('weak', [...new Set(weak)].slice(0, 3).join('、')));
  }

  const pieces = (words: string[], toks: string[][], ok: boolean[], near: Set<number>): DictPiece[] =>
    words.map((s, i) => (toks[i].length === 0 ? { s, ok: true, skip: true } : { s, ok: ok[i], ...(!ok[i] && near.has(i) ? { near: true } : {}) }));
  return {
    score,
    perfect: m.n === ra.length && m.n === ga.length && ra.length > 0,
    ref: pieces(rw, rt, rOk, rNear),
    got: pieces(gw, gt, gOk, gNear),
    notes: noteTexts(notes),
  };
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

  // 錯在哪裡：沒對上的音節如果是照發音寫的（먹어요 → 머거요），或只差收尾音、母音、子音，就標成「差一點」
  const notes: DictNote[] = [];
  if (g.units.length) {
    const surface = koSurface(r.units);
    /** 原文的一個詞（空格分開），照你打的換掉幾個音節，兩個對照著看 */
    const wordOf = (x: number, swap: Map<number, string>) => {
      const isGap = (k: number) => /\s/.test(r.pieces[k].s);
      let from = r.at[x];
      let to = from;
      while (from > 0 && !isGap(from - 1)) from--;
      while (to < r.pieces.length - 1 && !isGap(to + 1)) to++;
      const byPiece = new Map([...swap].map(([u, t]) => [r.at[u], t]));
      const slice = r.pieces.slice(from, to + 1);
      return [slice.map((p) => p.s).join(''), slice.map((p, k) => byPiece.get(from + k) ?? p.s).join('')];
    };
    for (const gap of gapsOf(m.pairs, r.units.length, g.units.length)) {
      const pairs = nearPairs(gap.a, gap.b, (x, y) => {
        const form = surface[x].find((f) => f.s === g.units[y]);
        if (form) return form.kinds;
        const k = koKind(r.units[x], g.units[y]);
        return k ? [k] : null;
      });
      if (!explains(pairs.length, gap.a, gap.b)) continue;
      const swap = new Map(pairs.map((p) => [p.x, g.units[p.y]]));
      for (const p of pairs) {
        r.pieces[r.at[p.x]].near = true;
        g.pieces[g.at[p.y]].near = true;
        const [rs, gs] = wordOf(p.x, swap);
        for (const kind of p.kind) addNote(notes, kind, koNote(kind, rs, gs, r.units[p.x], g.units[p.y]));
      }
    }
  }
  return {
    score: f1(m.n, r.units.length, g.units.length),
    perfect: m.n === r.units.length && m.n === g.units.length && m.n > 0,
    ref: r.pieces,
    got: g.pieces,
    notes: noteTexts(notes),
  };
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
  /** 整段漢字的邊：讀音（第一種讀法），找錯在哪裡時用 */
  kana?: string;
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
      edges.push({ from: start, to: end, label: fold(seg.t), w: W, piece, whole: true, kana: alts[0] });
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
  // 回溯：哪些邊對上、輸入的哪些字用掉了；整條路記下來，找錯在哪裡時用
  type Step = { edge?: JaEdge; hit: boolean; j: number; to: number };
  const steps: Step[] = [];
  const pieceHit = new Array<number>(g.pieces.length).fill(0);
  const gotOk = new Array<boolean>(M).fill(false);
  let node = g.end;
  let j = M;
  while (node > 0 || j > 0) {
    const p = prev[node][j];
    if (!p) break;
    steps.push({ edge: p.edge, hit: !!p.hit, j: p.j, to: j });
    if (p.edge && p.hit) {
      pieceHit[p.edge.piece] += p.edge.w;
      for (let k = p.j; k < j; k++) gotOk[k] = true;
    }
    node = p.node;
    j = p.j;
  }
  steps.reverse();

  // 錯在哪裡：兩個對上的地方之間，原文沒對上的假名和多打的字比一比（促音、長音、濁音…）
  const refNear = new Set<number>();
  const gotNear = new Set<number>();
  const notes: DictNote[] = [];
  const kanaOf = (e: JaEdge) => e.kana ?? e.label;
  const refText = (list: Step[]) => list.map((st) => (st.edge ? kanaOf(st.edge) : '')).join('');
  const gotText = (list: Step[]) => list.map((st) => (!st.edge || st.hit ? inp.slice(st.j, st.to) : '')).join('');
  /** 舉例用：錯的地方所在的整個漢字詞，太短就前後各多帶兩個字；原文照原本的寫法（漢字附讀音、片假名照寫），你打的照你打的 */
  const example = (k: number, e: number): [string, string] => {
    const touched = new Set(steps.slice(k, e).flatMap((st) => (st.edge ? [st.edge.piece] : [])));
    const inWord = (st: Step) => !!st.edge && touched.has(st.edge.piece) && !!g.pieces[st.edge.piece].r;
    let lo = k;
    let hi = e;
    while (lo > 0 && inWord(steps[lo - 1])) lo--;
    while (hi < steps.length && inWord(steps[hi])) hi++;
    // 錯在假名（っ、ー…）或很短的漢字：前後各多帶兩個字，看得出是哪個詞
    if (![...touched].some((i) => g.pieces[i].r) || refText(steps.slice(lo, hi)).length < 2) {
      for (let n = 0; n < 2 && lo > 0; n++) do lo--; while (lo > 0 && !steps[lo].edge);
      for (let n = 0; n < 2 && hi < steps.length; n++) do hi++; while (hi < steps.length && !steps[hi - 1].edge);
      // 前後文切在漢字讀音中間（話す 的「な」）時補齊整個讀音
      const kanjiOf = (st: Step | undefined) => (st?.edge && g.pieces[st.edge.piece].r ? st.edge.piece : -1);
      while (lo > 0 && kanjiOf(steps[lo]) >= 0 && kanjiOf(steps[lo - 1]) === kanjiOf(steps[lo])) lo--;
      while (hi < steps.length && kanjiOf(steps[hi - 1]) >= 0 && kanjiOf(steps[hi]) === kanjiOf(steps[hi - 1])) hi++;
    }
    const win = steps.slice(lo, hi);
    const ref = win
      .map((st) => {
        if (!st.edge) return '';
        const piece = g.pieces[st.edge.piece];
        return st.edge.whole ? piece.s : piece.r ? st.edge.label : piece.s;
      })
      .join('');
    const kanji = [...new Set(win.flatMap((st) => (st.edge && !st.edge.whole && touched.has(st.edge.piece) && g.pieces[st.edge.piece].r ? [st.edge.piece] : [])))];
    const got = win.map((st) => (!st.edge || st.hit ? shown.slice(st.j, st.to) : '')).join('');
    return [kanji.length ? `${ref}（${kanji.map((i) => g.pieces[i].s).join('、')}）` : ref, got];
  };
  for (let k = 0; M && k < steps.length; ) {
    if (steps[k].hit) {
      k++;
      continue;
    }
    let e = k;
    while (e < steps.length && !steps[e].hit) e++;
    const [before, run, after] = [steps.slice(0, k), steps.slice(k, e), steps.slice(e)];
    const refRun = refText(run);
    const gotRun = gotText(run);
    const kind = jaKind(refText(before).slice(-1), refRun, gotRun, refText(after).slice(0, 1));
    if (kind) {
      for (const st of run) {
        if (st.edge) refNear.add(st.edge.piece);
        else gotNear.add(st.j);
      }
      const [R, G] = kind === 'particle' ? [refRun, gotRun] : example(k, e);
      addNote(notes, kind, jaNote(kind, R, G));
    }
    k = e;
  }

  const hit = Math.max(0, best[g.end][M]);
  const ref = g.pieces.map((x, i) => {
    if (x.skip) return x;
    const ok = pieceHit[i] >= g.reading[i] - EPS;
    return { ...x, ok, ...(!ok && refNear.has(i) ? { near: true } : {}) };
  });
  const got: DictPiece[] = [];
  let at = 0;
  for (const s of shown) {
    got.push({ s, ok: gotOk[at], ...(!gotOk[at] && gotNear.has(at) ? { near: true } : {}) });
    at += s.length;
  }
  const matchedInput = gotOk.filter(Boolean).length;
  // 精確度看輸入有幾成用上了（打漢字時字數比讀音少，所以分開算）
  const p = M ? matchedInput / M : 0;
  const r = g.total ? hit / g.total : 0;
  const score = p && r ? (2 * p * r) / (p + r) : 0;
  return { score, perfect: hit >= g.total - EPS && matchedInput === M && M > 0, ref, got, notes: noteTexts(notes) };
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
