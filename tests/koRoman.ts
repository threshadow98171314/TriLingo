// 依韓文的發音規則，從韓文字產生羅馬拼音（連音、鼻音化、流音化、ㅎ 送氣、ㅌ→ㅊ）。
// 測試用：拿來核對課程裡手寫的羅馬拼音（quality.test.ts）。
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
const JONG = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
const VOWEL = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'];
const ONSET: Record<string, string> = { ㄱ: 'g', ㄲ: 'kk', ㄴ: 'n', ㄷ: 'd', ㄸ: 'tt', ㄹ: 'r', ㅁ: 'm', ㅂ: 'b', ㅃ: 'pp', ㅅ: 's', ㅆ: 'ss', ㅇ: '', ㅈ: 'j', ㅉ: 'jj', ㅊ: 'ch', ㅋ: 'k', ㅌ: 't', ㅍ: 'p', ㅎ: 'h' };
/** 雙收尾音拆成兩個 */
const SPLIT: Record<string, [string, string]> = { ㄳ: ['ㄱ', 'ㅅ'], ㄵ: ['ㄴ', 'ㅈ'], ㄶ: ['ㄴ', 'ㅎ'], ㄺ: ['ㄹ', 'ㄱ'], ㄻ: ['ㄹ', 'ㅁ'], ㄼ: ['ㄹ', 'ㅂ'], ㄽ: ['ㄹ', 'ㅅ'], ㄾ: ['ㄹ', 'ㅌ'], ㄿ: ['ㄹ', 'ㅍ'], ㅀ: ['ㄹ', 'ㅎ'], ㅄ: ['ㅂ', 'ㅅ'] };
/** 收尾音的代表音 */
const CODA: Record<string, string> = {
  '': '', ㄱ: 'k', ㄲ: 'k', ㅋ: 'k', ㄳ: 'k', ㄺ: 'k', ㄴ: 'n', ㄵ: 'n', ㄶ: 'n', ㄷ: 't', ㅅ: 't', ㅆ: 't', ㅈ: 't', ㅊ: 't', ㅌ: 't', ㅎ: 't',
  ㄹ: 'l', ㄼ: 'l', ㄽ: 'l', ㄾ: 'l', ㅀ: 'l', ㅁ: 'm', ㄻ: 'm', ㅂ: 'p', ㅍ: 'p', ㅄ: 'p', ㄿ: 'p', ㅇ: 'ng',
};

export interface RomanOpt {
  /** ㄴ＋ㄹ 唸成 ㄴㄴ（생산량、의견란 這類漢字詞），不是一般的 ㄹㄹ */
  nn?: boolean;
  /** 名詞的 ㄺ＋ㄱ 唸 ㄱㄱ（닭과），不是動詞、形容詞的 ㄹㄱ（맑게） */
  noun?: boolean;
}

function wordRm(w: string, o: RomanOpt): string {
  const s = [...w]
    .filter((c) => c >= '가' && c <= '힣')
    .map((ch) => {
      const c = ch.charCodeAt(0) - 0xac00;
      return { cho: CHO[Math.floor(c / 588)], v: Math.floor((c % 588) / 28), jong: JONG[c % 28] };
    });
  let out = '';
  // 上一個音節的收尾音讓這個音節的開頭變了（連音、送氣、流音化…）
  let carry: string | null = null;
  s.forEach((a, i) => {
    const b = s[i + 1];
    const on = carry ?? ONSET[a.cho];
    carry = null;
    const j = a.jong;
    const sp = SPLIT[j];
    let coda = '';
    if (!b) coda = CODA[j];
    else if (b.cho === 'ㅇ') {
      const front = 'ㅣ' === JUNG[b.v];
      if (j === 'ㅇ') coda = 'ng';
      else if (j === 'ㄶ') carry = 'n';
      else if (j === 'ㅀ') carry = 'r';
      else if (sp) {
        coda = CODA[sp[0]];
        carry = sp[1] === 'ㅌ' && front ? 'ch' : ONSET[sp[1]];
      } else if (j && j !== 'ㅎ') carry = j === 'ㄷ' && front ? 'j' : j === 'ㅌ' && front ? 'ch' : ONSET[j];
    } else if (b.cho === 'ㅎ') {
      const last = sp ? sp[1] : j;
      const first = sp ? CODA[sp[0]] : '';
      if (last && 'ㄱㄲㅋ'.includes(last)) [coda, carry] = [first, 'k'];
      else if (last === 'ㅂ' || last === 'ㅍ') [coda, carry] = [first, 'p'];
      else if (last === 'ㄷ' || last === 'ㅌ') [coda, carry] = [first, 'ㅣㅕ'.includes(JUNG[b.v]) ? 'ch' : 't'];
      else if (last === 'ㅈ') [coda, carry] = [first, 'ch'];
      else if (j === 'ㅄ') carry = 'p';
      else if (last && 'ㅅㅆㅊ'.includes(last)) [coda, carry] = [first, 't'];
      else coda = CODA[j];
    } else {
      const c = b.cho;
      const h = j === 'ㅎ' || j === 'ㄶ' || j === 'ㅀ';
      const rest = j === 'ㄶ' ? 'n' : j === 'ㅀ' ? 'l' : '';
      if (h && 'ㄱㄷㅈ'.includes(c)) [coda, carry] = [rest, ({ ㄱ: 'k', ㄷ: 't', ㅈ: 'ch' } as Record<string, string>)[c]];
      else if (h && c === 'ㅅ') [coda, carry] = [rest, 's'];
      else if (h && c === 'ㄴ') [coda, carry] = j === 'ㅀ' ? ['l', 'l'] : ['n', 'n'];
      else {
        let r = CODA[j];
        // 밟- 唸 [밥]
        if (j === 'ㄼ' && a.cho === 'ㅂ' && JUNG[a.v] === 'ㅏ') r = 'p';
        if (j === 'ㄺ' && c === 'ㄱ' && !o.noun) r = 'l';
        if (c === 'ㄴ' || c === 'ㅁ') {
          if (r === 'k') r = 'ng';
          else if (r === 't') r = 'n';
          else if (r === 'p') r = 'm';
          else if (r === 'l' && c === 'ㄴ') carry = 'l';
        } else if (c === 'ㄹ') {
          if (r === 'k') [r, carry] = ['ng', 'n'];
          else if (r === 't') [r, carry] = ['n', 'n'];
          else if (r === 'p') [r, carry] = ['m', 'n'];
          else if (r === 'm' || r === 'ng') carry = 'n';
          else if (r === 'n') [r, carry] = o.nn ? ['n', 'n'] : ['l', 'l'];
          else if (r === 'l') carry = 'l';
        }
        coda = r;
      }
    }
    out += on + VOWEL[a.v] + coda;
  });
  return out;
}

/** 一個詞一個詞轉換（中間的空格保留） */
export const koRoman = (text: string, o: RomanOpt = {}): string =>
  text
    .split(/\s+/)
    .map((w) => wordRm(w, o))
    .filter(Boolean)
    .join(' ');

/** 手寫的羅馬拼音是不是符合發音規則（兩種以上的唸法都合理時，符合其中一種就算對） */
export function koRomanOk(text: string, rm: string): boolean {
  const got = rm.replace(/'/g, '');
  if (([{}, { nn: true }, { noun: true }] as RomanOpt[]).some((o) => koRoman(text, o) === got)) return true;
  // 跨詞連音（옷이 없다）：全部連在一起再比一次
  return koRoman(text.replace(/[^가-힣]/g, '')) === got.replace(/ /g, '');
}
