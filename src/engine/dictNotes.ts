// 真人聽寫的「錯在哪裡」：對齊之後，沒對上的地方如果只差一點，分類並給針對聽力的提示。
// 只挑常見、說得出道理的錯誤：英文的字尾、縮寫、同音字、弱讀；日文的促音、撥音、長音、濁音、拗音；
// 韓文照發音寫（連音、鼻音化、激音化…）和收尾音、母音、子音。其他的錯誤畫面上照樣標紅，不另外說明。
// 只處理資料，不碰畫面。
import { CHO, compose, JUNG } from './hangul';
import { kanaToRomaji } from './romaji';
import { decompose, JONG, type Jamo } from './typing';

export interface DictNote {
  kind: string;
  text: string;
}

/** 同一種錯誤只說一次（第一個例子） */
export function addNote(notes: DictNote[], kind: string, text: string) {
  if (!notes.some((n) => n.kind === kind)) notes.push({ kind, text });
}

/** 「原文是 …，你打成 …。」 */
const eg = (ref: string, got: string) => `原文是 ${ref}，你打成 ${got || '（沒打）'}。`;

// ───────── 英文 ─────────

export type EnKind = 'apostrophe-miss' | 'apostrophe-extra' | 'sound' | 'ending' | 'spell';

const enNorm = (w: string) =>
  w
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[^a-z0-9']/g, '');

/** 拿掉前後的標點（顯示用） */
export const bareWord = (w: string) => w.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, '');

/** 發音一樣或很像、常常寫錯的字（撇號拿掉後比） */
const SOUND_ALIKE = [
  'there their theyre',
  'to too two',
  'your youre',
  'whose whos',
  'hear here',
  'know no',
  'knew new',
  'write right',
  'buy by bye',
  'for four',
  'one won',
  'son sun',
  'week weak',
  'meet meat',
  'see sea',
  'hour our',
  'eight ate',
  'wear where',
  'weather whether',
  'piece peace',
  'whole hole',
  'wait weight',
  'past passed',
  'than then',
  'accept except',
  'quite quiet',
].map((g) => g.split(' '));

/** 兩個字的編輯距離（相鄰兩個字母互換也算一步） */
function editDistance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

/** short 加上字尾變成 long：-s、-es、-d、-ed（study → studied、stop → stopped 也算） */
function addsEnding(long: string, short: string): boolean {
  if (short.length < 2 || long.length <= short.length) return false;
  if (long.startsWith(short) && ['s', 'es', 'd', 'ed'].includes(long.slice(short.length))) return true;
  if (short.endsWith('y') && long.startsWith(short.slice(0, -1)) && ['ies', 'ied'].includes(long.slice(short.length - 1))) return true;
  return long === `${short}${short.slice(-1)}ed`;
}

/** 原文的字和打的字「差一點」是哪一種（差很多就回傳 null） */
export function enNear(refWord: string, gotWord: string): EnKind | null {
  const r = enNorm(refWord);
  const g = enNorm(gotWord);
  if (!r || !g || r === g) return null;
  const a = r.replace(/'/g, '');
  const b = g.replace(/'/g, '');
  // don't → dont；its → it's
  if (a === b) return r.includes("'") ? 'apostrophe-miss' : 'apostrophe-extra';
  if (/\d/.test(a + b)) return null;
  if (SOUND_ALIKE.some((grp) => grp.includes(a) && grp.includes(b))) return 'sound';
  if (addsEnding(a, b) || addsEnding(b, a)) return 'ending';
  const n = Math.min(a.length, b.length);
  const d = editDistance(a, b);
  return (n >= 4 && d <= 1) || (n >= 7 && d <= 2) ? 'spell' : null;
}

/** 句子裡唸得又輕又快的小字（弱讀），最容易聽漏 */
export const WEAK_WORDS = new Set(
  'a an the to of in on at for from with as and or but than that is are was were am be been it he him his her them you your some can do does have has had will would'.split(' '),
);

export function enNote(kind: EnKind | 'contraction' | 'weak', ref: string, got = ''): string {
  switch (kind) {
    case 'apostrophe-miss':
      return `縮寫要打撇號：${eg(ref, got)}`;
    case 'apostrophe-extra':
      return `這裡不是縮寫，不用撇號：${eg(ref, got)}`;
    case 'sound':
      return `同音字：${eg(ref, got)}發音一樣（或很像），要看前後文判斷是哪一個字。`;
    case 'ending':
      return `注意字尾：${eg(ref, got)}字尾的 -s、-ed 唸得很輕，聽不清楚時也想想文法上需不需要。`;
    case 'spell':
      return `拼字差一點：${eg(ref, got)}`;
    case 'contraction':
      return `漏掉了縮寫：${eg(ref, got)}'ll、'd、'm、're、's、've 唸得很輕，聽起來像前一個字的尾巴。`;
    case 'weak':
      return `漏掉了${ref}：a、the、to、of 這類小字在句子裡唸得又輕又快，常常和前後的字連在一起。`;
  }
}

// ───────── 日文 ─────────

export type JaKind = 'particle' | 'sokuon-miss' | 'sokuon-extra' | 'n-miss' | 'n-extra' | 'long-miss' | 'long-extra' | 'dash' | 'daku' | 'youon';

const SMALL_TO_BIG: Record<string, string> = { ぁ: 'あ', ぃ: 'い', ぅ: 'う', ぇ: 'え', ぉ: 'お', ゃ: 'や', ゅ: 'ゆ', ょ: 'よ', ゎ: 'わ' };
const stripDaku = (s: string) => s.normalize('NFD').replace(/[゙゚]/g, '').normalize('NFC');
const bigKana = (s: string) => s.replace(/[ぁぃぅぇぉゃゅょゎ]/g, (c) => SMALL_TO_BIG[c]);
const isKana = (s: string) => /^[ぁ-ゖー]*$/.test(s);
/** 把長音拿掉再比：ー、お段後的う、え段後的い、同一個母音連續 */
const shortVowels = (s: string) =>
  kanaToRomaji(s)
    .replace(/ou/g, 'o')
    .replace(/ei/g, 'e')
    .replace(/([aiueo])\1+/g, '$1');
const drop = (s: string, c: string) => s.split(c).join('');
const count = (s: string, c: string) => s.split(c).length - 1;
const PARTICLE: Record<string, string> = { は: 'わ', へ: 'え', を: 'お' };

/**
 * 原文的假名 ref 打成了 got（兩邊都是平假名）是哪一種錯誤。prev、next 是原文前後的字，判斷長音用。
 */
export function jaKind(prev: string, ref: string, got: string, next: string): JaKind | null {
  if (ref === got || !isKana(ref) || !isKana(got)) return null;
  // 句首的「は」不是助詞（はい、はじめまして）
  if (PARTICLE[ref] === got && prev) return 'particle';
  if (drop(ref, 'っ') === drop(got, 'っ')) return count(ref, 'っ') > count(got, 'っ') ? 'sokuon-miss' : 'sokuon-extra';
  if (drop(ref, 'ん') === drop(got, 'ん')) return count(ref, 'ん') > count(got, 'ん') ? 'n-miss' : 'n-extra';
  if (shortVowels(prev + ref + next) === shortVowels(prev + got + next)) {
    if (ref.length > got.length) return 'long-miss';
    if (ref.length < got.length) return 'long-extra';
    return ref.includes('ー') ? 'dash' : null;
  }
  if (ref.length === got.length && stripDaku(ref) === stripDaku(got)) return 'daku';
  if (bigKana(ref) === bigKana(got)) return 'youon';
  return null;
}

export function jaNote(kind: JaKind, ref: string, got: string): string {
  switch (kind) {
    case 'particle':
      return `助詞「${ref}」唸起來像「${got}」，但要寫成「${ref}」。`;
    case 'sokuon-miss':
      return `少了促音「っ」：${eg(ref, got)}「っ」要停頓一拍，聽起來像一小段空白。`;
    case 'sokuon-extra':
      return `多了促音「っ」：${eg(ref, got)}這裡沒有停頓。`;
    case 'n-miss':
      return `少了「ん」：${eg(ref, got)}「ん」也佔一拍，很容易聽漏。`;
    case 'n-extra':
      return `多了「ん」：${eg(ref, got)}`;
    case 'long-miss':
      return `少了長音：${eg(ref, got)}長音要拉長一拍，おばさん（阿姨）和おばあさん（奶奶）意思不一樣。`;
    case 'long-extra':
      return `多了長音：${eg(ref, got)}這裡的母音是短的。`;
    case 'dash':
      return `片假名的長音寫成「ー」：${eg(ref, got)}`;
    case 'daku':
      return `清音、濁音：${eg(ref, got)}注意「゛」「゜」，例如 か／が、は／ば／ぱ。`;
    case 'youon':
      return `大字、小字：${eg(ref, got)}ゃ、ゅ、ょ 寫小字，和前一個字合成一拍（びょういん 是醫院，びよういん 是美容院）。`;
  }
}

// ───────── 韓文 ─────────

/** 照發音寫的音變，和單一音節的差異 */
export type KoKind = 'liaison' | 'h' | 'nasal' | 'lateral' | 'aspir' | 'tense' | 'palatal' | 'final' | 'final-same' | 'vowel' | 'consonant';

/** 複合收尾音碰到母音：留下的、移到下一個音節的（ㄶ、ㅀ 的 ㅎ 不發音） */
const LINK: Record<string, [string, string]> = {
  ㄳ: ['ㄱ', 'ㅅ'], ㄵ: ['ㄴ', 'ㅈ'], ㄺ: ['ㄹ', 'ㄱ'], ㄻ: ['ㄹ', 'ㅁ'], ㄼ: ['ㄹ', 'ㅂ'], ㄽ: ['ㄹ', 'ㅅ'], ㄾ: ['ㄹ', 'ㅌ'], ㄿ: ['ㄹ', 'ㅍ'], ㅄ: ['ㅂ', 'ㅅ'],
  ㄶ: ['', 'ㄴ'], ㅀ: ['', 'ㄹ'],
};
/** 收尾音碰到 ㅎ 變成激音：留下的、下一個音節的子音 */
const ASPIRATE: Record<string, [string, string]> = {
  ㄱ: ['', 'ㅋ'], ㄲ: ['', 'ㅋ'], ㄷ: ['', 'ㅌ'], ㅅ: ['', 'ㅌ'], ㅈ: ['', 'ㅊ'], ㅊ: ['', 'ㅌ'], ㅂ: ['', 'ㅍ'], ㄺ: ['ㄹ', 'ㅋ'], ㄼ: ['ㄹ', 'ㅍ'], ㄵ: ['ㄴ', 'ㅊ'],
};
/** 收尾音碰到 ㄴ、ㅁ 唸成的鼻音 */
const NASAL: Record<string, string> = {
  ㄱ: 'ㅇ', ㄲ: 'ㅇ', ㅋ: 'ㅇ', ㄳ: 'ㅇ', ㄺ: 'ㅇ', ㄷ: 'ㄴ', ㅅ: 'ㄴ', ㅆ: 'ㄴ', ㅈ: 'ㄴ', ㅊ: 'ㄴ', ㅌ: 'ㄴ', ㅎ: 'ㄴ', ㅂ: 'ㅁ', ㅍ: 'ㅁ', ㄼ: 'ㅁ', ㄿ: 'ㅁ', ㅄ: 'ㅁ',
};
const TENSE: Record<string, string> = { ㄱ: 'ㄲ', ㄷ: 'ㄸ', ㅂ: 'ㅃ', ㅅ: 'ㅆ', ㅈ: 'ㅉ' };
/** 收尾唸 [ㄱ ㄷ ㅂ] 的字母：後面的 ㄱㄷㅂㅅㅈ 會變硬音 */
const STOP_FINAL = new Set(['ㄱ', 'ㄲ', 'ㅋ', 'ㄳ', 'ㄺ', 'ㄷ', 'ㅅ', 'ㅆ', 'ㅈ', 'ㅊ', 'ㅌ', 'ㅂ', 'ㅍ', 'ㄼ', 'ㄿ', 'ㅄ']);
/** 收尾的 ㄹ 後面常變硬音的語尾：할게요 → 할께요、할 수 → 할 쑤 */
const L_TENSE = new Set(['게', '거', '걸', '수', '지']);
/** 收尾音實際唸出來的七個音 */
const FINAL_SOUND: Record<string, string> = Object.fromEntries(
  ['ㄱㄲㅋㄳㄺ', 'ㄴㄵㄶ', 'ㄷㅅㅆㅈㅊㅌㅎ', 'ㄹㄼㄽㄾㅀ', 'ㅁㄻ', 'ㅂㅍㅄㄿ', 'ㅇ'].flatMap((g) => [...g].map((c) => [c, g[0]])),
);
const KO_FAMILY = ['ㄱㅋㄲ', 'ㄷㅌㄸ', 'ㅂㅍㅃ', 'ㅅㅆ', 'ㅈㅊㅉ'];
const KO_VOWEL_PAIRS = ['ㅐㅔ', 'ㅔㅖ', 'ㅒㅖ', 'ㅓㅗ', 'ㅡㅜ', 'ㅕㅛ', 'ㅙㅚㅞ', 'ㅝㅘ', 'ㅢㅣ'];

const composeJamo = (j: Jamo) => compose(CHO.indexOf(j.cho), JUNG.indexOf(j.jung), JONG.indexOf(j.jong));

/**
 * 照發音寫會是什麼樣子：相鄰兩個音節套用常見的音變（連音、ㅎ 脫落、口蓋音化、激音化、流音化、鼻音化、硬音化）。
 * 每個音節回傳幾種可能的寫法和原因：前後都照發音（있었어요 的 었 → 써），或只有一邊（→ 썼、어）。
 * 只拿來和打的字比較，不影響計分。
 */
export function koSurface(units: string[]): { s: string; kinds: KoKind[] }[][] {
  const orig = units.map(decompose);
  /** 前一個音節造成的子音變化、後一個音節造成的收尾音變化 */
  const cho: ({ to: string; kind: KoKind } | null)[] = units.map(() => null);
  const jong: ({ to: string; kind: KoKind } | null)[] = units.map(() => null);
  for (let i = 0; i + 1 < units.length; i++) {
    const a = orig[i];
    const b = orig[i + 1];
    if (!a || !b || !a.jong) continue;
    const f = a.jong;
    const change = (kind: KoKind, to: string, next: string) => {
      if (to !== f) jong[i] = { to, kind };
      if (next !== b.cho) cho[i + 1] = { to: next, kind };
    };
    /** ㄶ、ㅀ 的 ㅎ 不發音，留下的音 */
    const rest = f === 'ㄶ' ? 'ㄴ' : f === 'ㅀ' ? 'ㄹ' : '';
    if (b.cho === 'ㅇ') {
      // 먹어요 → 머거요、좋아요 → 조아요、같이 → 가치
      if (f === 'ㅇ') continue;
      if (f === 'ㅎ') change('h', '', 'ㅇ');
      else if ((f === 'ㄷ' || f === 'ㅌ') && b.jung === 'ㅣ') change('palatal', '', f === 'ㄷ' ? 'ㅈ' : 'ㅊ');
      else {
        const [stay, move] = LINK[f] ?? ['', f];
        change('liaison', stay, move);
      }
    } else if (b.cho === 'ㅎ') {
      // 축하 → 추카、닫히다 → 다치다、전화 → 저놔
      if (f === 'ㄷ' && b.jung === 'ㅣ') change('palatal', '', 'ㅊ');
      else if (ASPIRATE[f]) change('aspir', ...ASPIRATE[f]);
      else if ('ㄴㄹㅁ'.includes(f)) change('h', '', f);
      else if (f === 'ㅇ') change('h', f, 'ㅇ');
    } else if ((f === 'ㅎ' || rest) && 'ㄱㄷㅈ'.includes(b.cho)) {
      // 좋다 → 조타、많고 → 만코
      change('aspir', rest, { ㄱ: 'ㅋ', ㄷ: 'ㅌ', ㅈ: 'ㅊ' }[b.cho] ?? b.cho);
    } else if ((f === 'ㅎ' || rest) && b.cho === 'ㅅ') {
      // 좋습니다 → 조씀니다
      change('h', rest, 'ㅆ');
    } else if (b.cho === 'ㄴ' && (f === 'ㄹ' || f === 'ㄾ' || f === 'ㅀ')) {
      // 설날 → 설랄
      change('lateral', 'ㄹ', 'ㄹ');
    } else if (b.cho === 'ㄹ') {
      // 연락 → 열락；심리 → 심니、독립 → 동닙
      if (f === 'ㄴ') change('lateral', 'ㄹ', 'ㄹ');
      else if (f === 'ㅁ' || f === 'ㅇ') change('nasal', f, 'ㄴ');
      else if (NASAL[f]) change('nasal', NASAL[f], 'ㄴ');
    } else if ((b.cho === 'ㄴ' || b.cho === 'ㅁ') && NASAL[f]) {
      // 합니다 → 함니다、먹는 → 멍는
      change('nasal', NASAL[f], b.cho);
    } else if (TENSE[b.cho] && (STOP_FINAL.has(f) || (f === 'ㄹ' && L_TENSE.has(units[i + 1])))) {
      // 학교 → 학꾜、할게요 → 할께요
      change('tense', f, TENSE[b.cho]);
    }
  }
  return orig.map((o, i) => {
    const c = cho[i];
    const j = jong[i];
    if (!o) return [];
    const forms: { s: string; kinds: KoKind[] }[] = [];
    if (c && j) forms.push({ s: composeJamo({ cho: c.to, jung: o.jung, jong: j.to }), kinds: c.kind === j.kind ? [c.kind] : [c.kind, j.kind] });
    if (c) forms.push({ s: composeJamo({ ...o, cho: c.to }), kinds: [c.kind] });
    if (j) forms.push({ s: composeJamo({ ...o, jong: j.to }), kinds: [j.kind] });
    return forms;
  });
}

/** 一個音節差一點：收尾音、母音、子音 */
export function koKind(ref: string, got: string): KoKind | null {
  const a = decompose(ref);
  const b = decompose(got);
  if (!a || !b || ref === got) return null;
  if (a.cho === b.cho && a.jung === b.jung) return a.jong && b.jong && FINAL_SOUND[a.jong] === FINAL_SOUND[b.jong] ? 'final-same' : 'final';
  if (a.cho === b.cho && a.jong === b.jong) return 'vowel';
  if (a.jung === b.jung && a.jong === b.jong) return 'consonant';
  return null;
}

/** refSyl、gotSyl：差在哪一個音節（說明母音、子音、收尾音用） */
export function koNote(kind: KoKind, ref: string, got: string, refSyl = '', gotSyl = ''): string {
  const e = eg(ref, got);
  const a = decompose(refSyl);
  const b = decompose(gotSyl);
  switch (kind) {
    case 'liaison':
      return `連音：${e}收尾音碰到 ㅇ 開頭的音節會移過去唸，寫的時候還是寫在原來的字。`;
    case 'h':
      return `ㅎ 不發音：${e}ㅎ 在母音前、ㄴㄹㅁ 後常常聽不到（좋아요 聽起來像 조아요），寫的時候還是要寫。`;
    case 'palatal':
      return `口蓋音化：${e}收尾的 ㄷ、ㅌ 碰到 이 會唸成 지、치（같이 聽起來像 가치），寫的時候照原來的字。`;
    case 'aspir':
      return `激音化：${e}ㄱ、ㄷ、ㅂ、ㅈ 和 ㅎ 碰在一起會唸成 ㅋ、ㅌ、ㅍ、ㅊ（축하 聽起來像 추카），寫的時候照原來的字。`;
    case 'lateral':
      return `流音化：${e}ㄴ 和 ㄹ 碰在一起會唸成兩個 ㄹ（연락 聽起來像 열락），寫的時候照原來的字。`;
    case 'nasal':
      return `鼻音化：${e}收尾的 ㅂ、ㄷ、ㄱ 碰到 ㄴ、ㅁ 會唸成 ㅁ、ㄴ、ㅇ（합니다 聽起來像 함니다），寫的時候照原來的字。`;
    case 'tense':
      return `硬音化：${e}收尾的 ㄱ、ㄷ、ㅂ 後面（還有 -ㄹ게요、-ㄹ 수 這類語尾），ㄱ、ㄷ、ㅂ、ㅅ、ㅈ 會唸成硬音（학교 聽起來像 학꾜），寫的時候照原來的字。`;
    case 'final-same':
      return a && b ? `收尾音：${e}收尾的 ${a.jong} 和 ${b.jong} 都唸成 [${FINAL_SOUND[a.jong]}]，聽不出差別，要記住單字的寫法。` : `收尾音：${e}`;
    case 'final':
      return `收尾音（받침）：${e}收尾的子音很短，聽不清楚時要靠前後文判斷。`;
    case 'vowel':
      return a && b && KO_VOWEL_PAIRS.some((p) => p.includes(a.jung) && p.includes(b.jung)) ? `母音：${e}${a.jung} 和 ${b.jung} 聽起來很像，多聽幾次。` : `母音：${e}`;
    case 'consonant':
      return a && b && KO_FAMILY.some((f) => f.includes(a.cho) && f.includes(b.cho)) ? `子音：${e}注意平音、激音（送氣）、硬音的差別（${a.cho}／${b.cho}）。` : `子音：${e}`;
  }
}
