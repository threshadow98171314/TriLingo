// 沒有日文、韓文輸入法時的替代打法：羅馬拼音 → 假名、韓文鍵盤位置的英文字母 → 韓文
import { describe, expect, it } from 'vitest';
import { DICTATION } from '../src/content/dictation';
import { checkDictation, convertInput, dictHint } from '../src/engine/dictation';
import { furiSegs } from '../src/engine/furigana';
import { hasLatin, qwertyToHangul, romajiToKana } from '../src/engine/latinInput';
import { kanaToRomaji } from '../src/engine/romaji';
import { decompose, KO_KEYS } from '../src/engine/typing';

/** 韓文 → 兩組式鍵盤上要按的鍵（複合母音、複合收尾音拆成兩個鍵） */
const SPLIT: Record<string, string> = {
  ㅘ: 'ㅗㅏ', ㅙ: 'ㅗㅐ', ㅚ: 'ㅗㅣ', ㅝ: 'ㅜㅓ', ㅞ: 'ㅜㅔ', ㅟ: 'ㅜㅣ', ㅢ: 'ㅡㅣ',
  ㄳ: 'ㄱㅅ', ㄵ: 'ㄴㅈ', ㄶ: 'ㄴㅎ', ㄺ: 'ㄹㄱ', ㄻ: 'ㄹㅁ', ㄼ: 'ㄹㅂ', ㄽ: 'ㄹㅅ', ㄾ: 'ㄹㅌ', ㄿ: 'ㄹㅍ', ㅀ: 'ㄹㅎ', ㅄ: 'ㅂㅅ',
};
const keysOf = (text: string) =>
  [...text]
    .map((ch) => {
      const j = decompose(ch);
      if (!j) return ch;
      return [j.cho, j.jung, j.jong]
        .flatMap((x) => [...(SPLIT[x] ?? x)])
        .map((x) => KO_KEYS[x])
        .join('');
    })
    .join('');

/** 日文原文的讀音（有兩種讀法時取第一種） */
const readingOf = (furi: string) => furiSegs(furi).map((s) => (s.r ? s.r.split('/')[0] : s.t)).join('');

describe('羅馬拼音 → 平假名', () => {
  it('輸入法的打法和一般的羅馬拼音都會轉', () => {
    expect(romajiToKana('watashi')).toBe('わたし');
    expect(romajiToKana('gakkou')).toBe('がっこう');
    expect(romajiToKana('matcha')).toBe('まっちゃ');
    expect(romajiToKana('chotto')).toBe('ちょっと');
    expect(romajiToKana('tsukue')).toBe('つくえ');
    expect(romajiToKana('jisho')).toBe('じしょ');
    expect(romajiToKana('shimbun')).toBe('しんぶん');
    expect(romajiToKana("kon'ya")).toBe('こんや');
    expect(romajiToKana('Tōkyō')).toBe('とうきょう');
    expect(romajiToKana('ko-hi-')).toBe('こーひー');
    expect(romajiToKana('wo')).toBe('を');
    expect(romajiToKana('ltsu')).toBe('っ');
    expect(romajiToKana('xyo')).toBe('ょ');
  });

  it('「nn＋母音」：一般拼音是 ん＋な行，輸入法是 ん＋母音；nnn 兩種都是 ん＋な行', () => {
    expect(romajiToKana('konnichiwa', 'plain')).toBe('こんにちわ');
    expect(romajiToKana('konnichiwa', 'ime')).toBe('こんいちわ');
    expect(romajiToKana('kinnenn', 'ime')).toBe('きんえん');
    expect(romajiToKana('konnnichiha', 'plain')).toBe('こんにちは');
    expect(romajiToKana('konnnichiha', 'ime')).toBe('こんにちは');
  });

  it('英文字母以外的字照原樣留著', () => {
    expect(romajiToKana('明日wa hare!')).toBe('明日わ はれ!');
    expect(hasLatin('あした')).toBe(false);
    expect(hasLatin('ashita')).toBe(true);
  });
});

describe('韓文鍵盤位置的英文字母 → 韓文', () => {
  it('照兩組式鍵盤組字，規則和韓文輸入法一樣', () => {
    expect(qwertyToHangul('dkssudgktpdy')).toBe('안녕하세요');
    expect(qwertyToHangul('rkatkgkqslek')).toBe('감사합니다');
    expect(qwertyToHangul('ghkrdls')).toBe('확인');
    expect(qwertyToHangul('dkswdk')).toBe('앉아');
    expect(qwertyToHangul('dkswk')).toBe('안자');
    expect(qwertyToHangul('Tkf')).toBe('쌀');
    expect(qwertyToHangul('dkssud gktpdy')).toBe('안녕 하세요');
    expect(qwertyToHangul('안녕 gktpdy')).toBe('안녕 하세요');
  });
});

describe('真人聽寫：沒有輸入法也能打', () => {
  it('日文打羅馬拼音：助詞照發音寫 wa・e・o、長音寫成母音也算對', () => {
    expect(checkDictation('ja', '旅行[りょこう]は楽[たの]しかったですか。', 'ryokou wa tanoshikatta desu ka').perfect).toBe(true);
    expect(checkDictation('ja', '夏休[なつやす]みはどこかへ行[い]きましたか。', 'natsuyasumi wa dokoka e ikimashita ka').perfect).toBe(true);
    expect(checkDictation('ja', 'コーヒーのおかわりを下[くだ]さい。', 'koohii no okawari o kudasai').perfect).toBe(true);
    expect(checkDictation('ja', 'コーヒーのおかわりを下[くだ]さい。', 'ko-hi-no okawari wo kudasai').perfect).toBe(true);
    // 用日文輸入法打的時候，助詞還是要寫對
    expect(checkDictation('ja', '旅行[りょこう]は楽[たの]しかったですか。', 'りょこうわたのしかったですか').perfect).toBe(false);
  });

  it('日文「nn＋母音」兩種寫法都會試，取分數高的', () => {
    expect(convertInput('ja', '禁煙席[きんえんせき]はありますか。', 'kinnennseki ha arimasuka')).toBe('きんえんせき は ありますか');
    expect(checkDictation('ja', '禁煙席[きんえんせき]はありますか。', "kin'enseki wa arimasu ka").perfect).toBe(true);
    expect(convertInput('ja', '今日[きょう]は暑[あつ]いですね。', 'きょうはあついですね')).toBe(null);
  });

  it('每一句日文照讀音打羅馬拼音都是滿分', () => {
    for (const it of DICTATION.ja) {
      const romaji = kanaToRomaji(readingOf(it.text));
      expect(checkDictation('ja', it.text, romaji).perfect, `${it.text} ← ${romaji}`).toBe(true);
    }
  });

  it('每一句韓文照鍵盤位置打英文字母都是滿分，也轉得回原文', () => {
    for (const it of DICTATION.ko) {
      const keys = keysOf(it.text);
      expect(qwertyToHangul(keys), keys).toBe(it.text);
      expect(checkDictation('ko', it.text, keys).perfect, keys).toBe(true);
    }
    expect(convertInput('ko', '안녕하세요', 'dkssudgktpdy')).toBe('안녕하세요');
    expect(convertInput('ko', '안녕하세요', '안녕하세요')).toBe(null);
    expect(convertInput('en', 'Hello.', 'hello')).toBe(null);
  });

  it('提示：英文、日文是中文意思，韓文是詞數和音節數', () => {
    expect(dictHint('en', 'See you tomorrow.', '明天見。')).toBe('中文意思：明天見。（3 個字）');
    expect(dictHint('ja', '今日[きょう]は暑[あつ]いですね。', '今天好熱喔。')).toBe('中文意思：今天好熱喔。');
    expect(dictHint('ko', '안녕하세요 여러분')).toBe('這句有 2 個詞、8 個音節');
    for (const lang of ['en', 'ja'] as const) for (const it of DICTATION[lang]) expect(it.zh, it.text).toBeTruthy();
  });
});
