// 長得像、聽起來像的字：遊樂場的困難難度用來挑錯的選項、湊盤面。
// 英文比字母、日文比假名、韓文比拆開的字母；單一字母（五十音、韓文字母）看字形。
import { shuffle, type Rng } from '../core/rng';
import type { LangId, VocabItem } from '../core/types';
import { pairable } from './exercises';
import { toHiragana, toKatakana } from './furigana';
import { decompose } from './typing';

const jamo = (s: string): string =>
  Array.from(s)
    .map((ch) => {
      const j = decompose(ch);
      return j ? j.cho + j.jung + j.jong : ch;
    })
    .join('');

const shapes = new Map<string, string>();

/** 比較用的寫法 */
function shapeOf(i: VocabItem, lang: LangId): string {
  let s = shapes.get(i.id);
  if (s === undefined) {
    s = lang === 'en' ? i.w.toLowerCase() : lang === 'ja' ? toHiragana(i.r ?? i.w) : jamo(i.w);
    shapes.set(i.id, s);
  }
  return s;
}

const row = new Uint16Array(512);

/** 差幾個字母（新增、刪除、換掉各算一個）；超過 max 就不用算完，直接回傳 max + 1 */
export function letterGap(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max || b.length >= row.length) return max + 1;
  for (let j = 0; j <= b.length; j++) row[j] = j;
  for (let i = 1; i <= a.length; i++) {
    let diag = row[0];
    row[0] = i;
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const up = row[j];
      row[j] = Math.min(up + 1, row[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
      diag = up;
      if (row[j] < best) best = row[j];
    }
    if (best > max) return max + 1;
  }
  return row[b.length];
}

/** 只有相鄰的兩個字對調：かわる／わかる、사회／회사、sign／sing（最容易搞混，算差一個字） */
export function swapped(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let k = 0;
  while (k < a.length && a[k] === b[k]) k++;
  return k + 1 < a.length && a[k] === b[k + 1] && a[k + 1] === b[k] && a.slice(k + 2) === b.slice(k + 2);
}

/** 字形容易看錯的字母，一組一組列 */
const LOOKS = `あお いりこ うらちろる ぬめね ねれわ はほけ きさ くへ つし たになこ まほよ もし すむ せや そて ゆわ んえ ふみ ひび
シツ ソンノリ クケタワ ウワフラヲ コユヨロ アマム スヌ チテ ナメ セヤ ルレ ヒモ カヤ オホネ エユ サセ キモ トイ ミシ ニコ
ㅏㅓㅑㅕ ㅗㅜㅛㅠ ㅐㅔㅒㅖ ㅘㅝㅙㅞㅚㅟ ㅡㅣㅢ ㄱㅋㄲ ㄴㄹㄷ ㄷㅌㄸ ㅁㅂㅍㅃ ㅅㅈㅊㅆㅉ ㅇㅎ`
  .split(/\s+/)
  .map((g) => new Set(g));
const sameLook = (a: string, b: string): boolean => a === b || LOOKS.some((g) => g.has(a) && g.has(b));

/** 濁音、半濁音拿掉點點：が → か */
const bare = (s: string): string => s.normalize('NFD').replace(/[゙゚]/g, '');

/** 兩個字母有多像（0～1）：五十音看字形，韓文把一個字拆成子音、母音來比 */
function letterLikeness(a: string, b: string, lang: LangId): number {
  const [x, y] = lang === 'ko' ? [jamo(a), jamo(b)] : [bare(a), bare(b)];
  if (x.length !== y.length) return 0;
  let sum = 0;
  for (let k = 0; k < x.length; k++) sum += x[k] === y[k] ? 1 : sameLook(x[k], y[k]) ? 0.8 : 0;
  return sum / x.length;
}

/** 至少要有多像才算「長得像」（6 個字母的字差 3 個以內） */
const MIN = 0.5;

/** pool 裡和 i 長得最像的 n 個字（同類型、寫法不同），像的排前面；沒有夠像的就比較少個 */
export function lookAlikes(i: VocabItem, pool: readonly VocabItem[], lang: LangId, n: number): VocabItem[] {
  const a = shapeOf(i, lang);
  /** 對調要看整個字：韓文看音節，不看拆開的字母 */
  const whole = (x: VocabItem, shape: string) => (lang === 'ko' ? x.w : shape);
  const top: { x: VocabItem; like: number }[] = [];
  const seen = new Set([a]);
  for (const x of pool) {
    if (x.id === i.id || x.kind !== i.kind) continue;
    const b = shapeOf(x, lang);
    if (seen.has(b)) continue;
    const size = Math.max(a.length, b.length);
    const floor = Math.max(MIN, top.length >= n ? top[top.length - 1].like : 0);
    const like =
      i.kind === 'char'
        ? letterLikeness(i.w, x.w, lang)
        : 1 - (swapped(whole(i, a), whole(x, b)) ? 1 : letterGap(a, b, Math.floor(size * (1 - floor)))) / size;
    if (like < floor || (top.length >= n && like <= floor)) continue;
    seen.add(b);
    const at = top.findIndex((t) => t.like < like);
    top.splice(at < 0 ? top.length : at, 0, { x, like });
    if (top.length > n) top.pop();
  }
  return top.map((t) => t.x);
}

/**
 * 假名對對碰用的 n 個平假名。near：每抽一個就再放一個長得像的，
 * 平假名像（あ、お）、片假名像（シ、ツ）、只差點點（か、が）都算。
 */
export function pickKana(hira: readonly string[], n: number, rng: Rng, near = false): string[] {
  const like = (a: string, b: string) =>
    Math.max(letterLikeness(a, b, 'ja'), letterLikeness(toKatakana(a), toKatakana(b), 'ja')) >= 0.8;
  const out = new Set<string>();
  for (const h of shuffle(hira, rng)) {
    if (out.size >= n) break;
    if (out.has(h)) continue;
    out.add(h);
    if (!near || out.size >= n) continue;
    const twin = shuffle(hira, rng).find((x) => !out.has(x) && like(h, x));
    if (twin) out.add(twin);
  }
  return [...out];
}

/**
 * 配對盤面（配對消消樂、記憶翻牌）用的 n 個字：寫法、意思都分得出來。
 * near：每抽一個字就再放一個長得像的，要看清楚才配得對。湊不滿就有幾個算幾個。
 */
export function pickBoard(vocab: readonly VocabItem[], n: number, lang: LangId, rng: Rng, near = false): VocabItem[] {
  const out: VocabItem[] = [];
  const add = (i: VocabItem): boolean => {
    if (out.length >= n || !out.every((o) => pairable(o, i, lang))) return false;
    out.push(i);
    return true;
  };
  for (const i of shuffle(vocab, rng)) {
    if (out.length >= n) break;
    if (add(i) && near) shuffle(lookAlikes(i, vocab, lang, 4), rng).some(add);
  }
  return out;
}
