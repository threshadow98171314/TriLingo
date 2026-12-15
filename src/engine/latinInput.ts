// 沒有日文、韓文輸入法時的替代打法（真人聽寫用）：
// - 日文：羅馬拼音轉成平假名。輸入法的打法（ん 打 nn、を 打 wo、小字打 x／l、長音打 -）和
//   一般的羅馬拼音（konnichiwa、shimbun、kon'ya、Tōkyō）都接受；兩種寫法只在「nn＋母音」時不同，由呼叫的人挑比較合理的一種。
// - 韓文：照兩組式（두벌식）鍵盤的位置打英文字母，組成韓文字（dkssud → 안녕），規則和韓文輸入法一樣。
import { CHO, compose, JUNG } from './hangul';
import { KO_KEYS } from './typing';

/** 有沒有英文字母（要不要轉換） */
export const hasLatin = (s: string): boolean => /[a-z]/i.test(s);

// ───────── 羅馬拼音 → 平假名 ─────────

const T: Record<string, string> = {};
const VOWELS = 'aiueo';
const row = (c: string, kana: string[]) => kana.forEach((k, i) => (T[c + VOWELS[i]] = k));
row('', ['あ', 'い', 'う', 'え', 'お']);
row('k', ['か', 'き', 'く', 'け', 'こ']);
row('s', ['さ', 'し', 'す', 'せ', 'そ']);
row('t', ['た', 'ち', 'つ', 'て', 'と']);
row('n', ['な', 'に', 'ぬ', 'ね', 'の']);
row('h', ['は', 'ひ', 'ふ', 'へ', 'ほ']);
row('m', ['ま', 'み', 'む', 'め', 'も']);
row('y', ['や', 'い', 'ゆ', 'いぇ', 'よ']);
row('r', ['ら', 'り', 'る', 'れ', 'ろ']);
row('w', ['わ', 'うぃ', 'う', 'うぇ', 'を']);
row('g', ['が', 'ぎ', 'ぐ', 'げ', 'ご']);
row('z', ['ざ', 'じ', 'ず', 'ぜ', 'ぞ']);
row('d', ['だ', 'ぢ', 'づ', 'で', 'ど']);
row('b', ['ば', 'び', 'ぶ', 'べ', 'ぼ']);
row('p', ['ぱ', 'ぴ', 'ぷ', 'ぺ', 'ぽ']);
row('f', ['ふぁ', 'ふぃ', 'ふ', 'ふぇ', 'ふぉ']);
row('v', ['ゔぁ', 'ゔぃ', 'ゔ', 'ゔぇ', 'ゔぉ']);
row('j', ['じゃ', 'じ', 'じゅ', 'じぇ', 'じょ']);
row('c', ['か', 'し', 'く', 'せ', 'こ']);
row('q', ['くぁ', 'くぃ', 'く', 'くぇ', 'くぉ']);
row('x', ['ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ']);
row('l', ['ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ']);
// 拗音：子音＋y＋母音（kya、sya、jya…）
for (const [c, k] of Object.entries({ k: 'き', s: 'し', t: 'ち', c: 'ち', n: 'に', h: 'ひ', m: 'み', r: 'り', g: 'ぎ', z: 'じ', j: 'じ', d: 'ぢ', b: 'び', p: 'ぴ', f: 'ふ', v: 'ゔ' })) {
  Object.assign(T, { [`${c}ya`]: `${k}ゃ`, [`${c}yi`]: `${k}ぃ`, [`${c}yu`]: `${k}ゅ`, [`${c}ye`]: `${k}ぇ`, [`${c}yo`]: `${k}ょ` });
}
Object.assign(T, {
  shi: 'し', sha: 'しゃ', shu: 'しゅ', she: 'しぇ', sho: 'しょ',
  chi: 'ち', cha: 'ちゃ', chu: 'ちゅ', che: 'ちぇ', cho: 'ちょ',
  tsu: 'つ', tsa: 'つぁ', tsi: 'つぃ', tse: 'つぇ', tso: 'つぉ',
  thi: 'てぃ', thu: 'てゅ', dhi: 'でぃ', dhu: 'でゅ', twu: 'とぅ', dwu: 'どぅ', whi: 'うぃ', whe: 'うぇ', who: 'うぉ',
  xtu: 'っ', ltu: 'っ', xtsu: 'っ', ltsu: 'っ', xya: 'ゃ', lya: 'ゃ', xyu: 'ゅ', lyu: 'ゅ', xyo: 'ょ', lyo: 'ょ', xwa: 'ゎ', lwa: 'ゎ', xn: 'ん',
});

/** 長音符號：ō＝おう（とうきょう）、ā＝ああ… */
const MACRON: Record<string, string> = { ā: 'aa', â: 'aa', ī: 'ii', î: 'ii', ū: 'uu', û: 'uu', ē: 'ee', ê: 'ee', ō: 'ou', ô: 'ou' };

/**
 * 羅馬拼音 → 平假名。英文字母以外的字（假名、漢字、標點）照原樣留著。
 * style：'ime' 照輸入法的規則（nn 一律是「ん」：kinnenn → きんえん）；
 *        'plain' 照一般的羅馬拼音（nn 後面接母音時，第二個 n 屬於下一個音：konna → こんな、konnichiwa → こんにちわ）。
 */
export function romajiToKana(input: string, style: 'ime' | 'plain' = 'plain'): string {
  const s = input
    .normalize('NFC')
    .toLowerCase()
    .replace(/[āâīîūûēêōô]/g, (c) => MACRON[c]);
  let out = '';
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    const next = s[i + 1] ?? '';
    if (c === '-') {
      out += 'ー';
      i++;
      continue;
    }
    if (!/[a-z]/.test(c)) {
      // 分隔用的撇號（kon'ya）不算字
      if (c !== "'") out += c;
      i++;
      continue;
    }
    if (c === 'n') {
      if (next === "'") {
        out += 'ん';
        i += 2;
        continue;
      }
      if (next === 'n') {
        out += 'ん';
        i += style === 'plain' && /[aiueoy]/.test(s[i + 2] ?? '') ? 1 : 2;
        continue;
      }
      if (!/[aiueoy]/.test(next)) {
        out += 'ん';
        i++;
        continue;
      }
    }
    // 黑本式：b、m、p 前面的 n 寫成 m（shimbun → しんぶん）
    if (c === 'm' && /[bmp]/.test(next)) {
      out += 'ん';
      i++;
      continue;
    }
    // 促音：同一個子音連打兩次（kitte → きって），tch 也是（matcha → まっちゃ）
    if ((c === next && /[bcdfghjkpqrstvwxyz]/.test(c)) || (c === 't' && s.startsWith('ch', i + 1))) {
      out += 'っ';
      i++;
      continue;
    }
    let hit = '';
    for (let len = 4; len >= 1 && !hit; len--) {
      const k = T[s.slice(i, i + len)];
      if (k) {
        hit = k;
        i += len;
      }
    }
    if (hit) out += hit;
    else {
      out += c;
      i++;
    }
  }
  return out;
}

// ───────── 英文鍵盤（兩組式位置）→ 韓文 ─────────

const JONG = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
/** 按鍵 → 字母（大寫的 Q W E R T O P 是按住 Shift 的雙子音、ㅒ、ㅖ） */
const KEY_JAMO: Record<string, string> = Object.fromEntries(Object.entries(KO_KEYS).map(([jamo, key]) => [key, jamo]));
/** 兩個鍵合成的母音、收尾音 */
const VOWEL_PAIR: Record<string, string> = { ㅗㅏ: 'ㅘ', ㅗㅐ: 'ㅙ', ㅗㅣ: 'ㅚ', ㅜㅓ: 'ㅝ', ㅜㅔ: 'ㅞ', ㅜㅣ: 'ㅟ', ㅡㅣ: 'ㅢ' };
const FINAL_PAIR: Record<string, string> = { ㄱㅅ: 'ㄳ', ㄴㅈ: 'ㄵ', ㄴㅎ: 'ㄶ', ㄹㄱ: 'ㄺ', ㄹㅁ: 'ㄻ', ㄹㅂ: 'ㄼ', ㄹㅅ: 'ㄽ', ㄹㅌ: 'ㄾ', ㄹㅍ: 'ㄿ', ㄹㅎ: 'ㅀ', ㅂㅅ: 'ㅄ' };
const FINAL_SPLIT: Record<string, [string, string]> = Object.fromEntries(Object.entries(FINAL_PAIR).map(([pair, j]) => [j, [pair[0], pair[1]] as [string, string]]));

/** 照兩組式鍵盤的位置打的英文字母 → 韓文（dkssudgktpdy → 안녕하세요）。英文字母以外的字照原樣留著 */
export function qwertyToHangul(input: string): string {
  let out = '';
  let cho = '';
  let jung = '';
  let jong = '';
  const flush = () => {
    out += cho && jung ? compose(CHO.indexOf(cho), JUNG.indexOf(jung), JONG.indexOf(jong)) : cho + jung;
    cho = jung = jong = '';
  };
  for (const ch of input) {
    const j = KEY_JAMO[ch] ?? KEY_JAMO[ch.toLowerCase()];
    if (!j) {
      flush();
      out += ch;
      continue;
    }
    if (JUNG.includes(j)) {
      if (jong) {
        // 收尾音（合成的取後面那個）移到下一個字當初聲：각사、앉아
        const split = FINAL_SPLIT[jong];
        const moved = split ? split[1] : jong;
        jong = split ? split[0] : '';
        flush();
        cho = moved;
        jung = j;
      } else if (jung) {
        const pair = VOWEL_PAIR[jung + j];
        if (pair) jung = pair;
        else {
          flush();
          jung = j;
        }
      } else jung = j;
      continue;
    }
    // 子音
    if (cho && jung && !jong && JONG.includes(j)) jong = j;
    else if (jong && FINAL_PAIR[jong + j]) jong = FINAL_PAIR[jong + j];
    else {
      flush();
      cho = j;
    }
  }
  flush();
  return out;
}
