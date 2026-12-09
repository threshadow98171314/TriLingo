// 真人聽寫：批改（英文以字、韓文以音節、日文漢字或讀音都算）
import { describe, expect, it } from 'vitest';
import { checkDictation, dictVerdict, enTokens } from '../src/engine/dictation';

const ok = (lang: 'en' | 'ja' | 'ko', ref: string, input: string) => checkDictation(lang, ref, input);
const missed = (r: ReturnType<typeof checkDictation>) => r.ref.filter((p) => !p.ok).map((p) => p.s);
const wrong = (r: ReturnType<typeof checkDictation>) => r.got.filter((p) => !p.ok).map((p) => p.s);

describe('英文聽寫', () => {
  it('不分大小寫、忽略標點，縮寫展開後比較', () => {
    expect(enTokens("I'll")).toEqual(['i', 'will']);
    expect(enTokens("won't")).toEqual(['will', 'not']);
    expect(enTokens('cannot')).toEqual(['can', 'not']);
    expect(enTokens("morning's")).toEqual(["morning's"]);
    expect(ok('en', "I'll check my schedule.", 'i will check my schedule').perfect).toBe(true);
    expect(ok('en', "What's the next station?", 'What is the next station?').perfect).toBe(true);
    expect(ok('en', "I can't go.", 'I cannot go').perfect).toBe(true);
    expect(ok('en', 'Did you receive my email?', 'did you receive my e-mail').perfect).toBe(true);
  });

  it('數字寫成阿拉伯數字也算對；連字號和空格一樣', () => {
    expect(ok('en', 'This shop closes at nine.', 'This shop closes at 9.').perfect).toBe(true);
    expect(ok('en', 'How much is a one-way ticket?', 'How much is a one way ticket').perfect).toBe(true);
  });

  it('聽漏、聽錯的字會標出來，分數介於 0 和 1', () => {
    const r = ok('en', 'The train was late because of an accident.', 'The train was late because an accident');
    expect(r.perfect).toBe(false);
    expect(missed(r)).toEqual(['of']);
    expect(r.score).toBeGreaterThan(0.8);
    expect(r.score).toBeLessThan(1);
    const w = ok('en', 'I missed the deadline.', 'I mist the deadline');
    expect(missed(w)).toEqual(['missed']);
    expect(wrong(w)).toEqual(['mist']);
  });

  it('沒打字是 0 分', () => {
    const r = ok('en', 'The train is late.', '   ');
    expect(r.score).toBe(0);
    expect(r.got).toEqual([]);
    expect(dictVerdict(r).icon).toBe('👂');
  });
});

describe('韓文聽寫', () => {
  it('忽略空格和標點', () => {
    expect(ok('ko', '안녕하세요 반갑습니다', '안녕하세요반갑습니다.').perfect).toBe(true);
    expect(ok('ko', '결혼도 굉장히 어렵습니다', '결혼도  굉장히 어렵습니다').perfect).toBe(true);
  });

  it('打錯的音節會標出來', () => {
    const r = ok('ko', '제 이름은 구삼옥입니다', '제 이름은 구사목입니다');
    expect(r.perfect).toBe(false);
    expect(missed(r)).toEqual(['삼', '옥']);
    expect(wrong(r)).toEqual(['사', '목']);
    expect(r.score).toBeGreaterThan(0.7);
  });
});

describe('日文聽寫', () => {
  const ref = '今日[きょう]は暑[あつ]いですね。';

  it('漢字、平假名、片假名、混著打都算對', () => {
    for (const s of ['今日は暑いですね。', 'きょうはあついですね', 'キョウハアツイデスネ', '今日はあついですね', 'きょうは暑いですね！']) {
      expect(ok('ja', ref, s).perfect, s).toBe(true);
    }
  });

  it('漏掉的假名、打錯的漢字會標出來', () => {
    const a = ok('ja', ref, 'きょうあついですね');
    expect(a.perfect).toBe(false);
    expect(missed(a)).toEqual(['は']);
    const b = ok('ja', ref, '京は暑いですね');
    expect(missed(b)).toEqual(['今日']);
    expect(wrong(b)).toEqual(['京']);
    expect(b.score).toBeGreaterThan(0.5);
  });

  it('漢字的讀音打錯一個假名，只扣那一段', () => {
    const r = ok('ja', '電話番号[でんわばんごう]を教[おし]えてください。', 'でんわばんこうをおしえてください');
    expect(missed(r)).toEqual(['電話番号']);
    expect(r.score).toBeGreaterThan(0.9);
  });

  it('有兩種讀法的字（明日[あした/あす]）兩種都算對', () => {
    const ref2 = '明日[あした/あす]は晴[は]れです。';
    expect(ok('ja', ref2, 'あしたははれです').perfect).toBe(true);
    expect(ok('ja', ref2, 'あすははれです').perfect).toBe(true);
    expect(ok('ja', ref2, '明日は晴れです').perfect).toBe(true);
  });
});
