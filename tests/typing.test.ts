import { describe, expect, it } from 'vitest';
import { ko } from '../src/content/dsl';
import type { VocabItem } from '../src/core/types';
import { coversSenses, produce, synonymFinder, typedAnswer, typeWordEx, type Ctx } from '../src/engine/exercises';
import { altNote, checkKo, checkTyped, decompose, diagnose, firstHint, keyGuide, sameWord } from '../src/engine/typing';

describe('韓文打字的批改', () => {
  it('空格、標點不影響對錯，但空格不同不算完全吻合', () => {
    expect(checkKo('감사합니다', '감사합니다')).toEqual({ ok: true, exact: true });
    expect(checkKo('감사합니다.', '감사합니다')).toEqual({ ok: true, exact: true });
    expect(checkKo('안녕하세요', '안녕 하세요')).toEqual({ ok: true, exact: false });
    expect(checkKo('감사함니다', '감사합니다').ok).toBe(false);
    expect(checkKo('', '감사합니다').ok).toBe(false);
  });

  it('日文、韓文共用入口', () => {
    expect(checkTyped('ja', 'がっこう', '学校[がっこう]').ok).toBe(true);
    expect(checkTyped('ko', '한국', '한국').ok).toBe(true);
  });

  it('提示：第一個字＋長度', () => {
    expect(firstHint('ja', '学校[がっこう]')).toBe('が・・・');
    expect(firstHint('ko', '감사합니다')).toBe('감・・・・');
  });

  it('拆字母', () => {
    expect(decompose('한')).toEqual({ cho: 'ㅎ', jung: 'ㅏ', jong: 'ㄴ' });
    expect(decompose('과')).toEqual({ cho: 'ㄱ', jung: 'ㅘ', jong: '' });
    expect(decompose('a')).toBeNull();
  });
});

describe('答錯時說明差在哪裡', () => {
  it('日文：促音、長音、ん、濁音、拗音、助詞', () => {
    expect(diagnose('ja', 'がこう', '学校[がっこう]')).toContain('促音');
    expect(diagnose('ja', 'こひ', 'コーヒー')).toContain('ー');
    expect(diagnose('ja', 'せんせ', '先生[せんせい]')).toContain('長音');
    expect(diagnose('ja', 'こにちは', 'こんにちは')).toContain('ん');
    expect(diagnose('ja', 'かっこう', '学校[がっこう]')).toContain('濁音');
    expect(diagnose('ja', 'きよう', '今日[きょう]')).toContain('拗音');
    expect(diagnose('ja', 'わたしわ', '私[わたし]は')).toContain('ha');
    expect(diagnose('ja', 'ほんお', '本[ほん]を')).toContain('wo');
  });

  it('日文：打了漢字或差太多時不亂猜', () => {
    expect(diagnose('ja', '学生', '学校[がっこう]')).toBeNull();
    expect(diagnose('ja', 'えき', '学校[がっこう]')).toBeNull();
  });

  it('韓文：字數、子音、母音、收尾音', () => {
    expect(diagnose('ko', '감사', '감사합니다')).toContain('5 個字');
    expect(diagnose('ko', '가치', '까치')).toContain('平音');
    expect(diagnose('ko', '개', '게')).toContain('ㅐ');
    expect(diagnose('ko', '하국', '한국')).toContain('收尾音');
    expect(diagnose('ko', 'hanguk', '한국')).toContain('韓文鍵盤');
  });
});

describe('打法教學', () => {
  const keys = (lang: 'ja' | 'ko', a: string) => keyGuide(lang, a).steps.map((s) => s.keys);

  it('日文：促音併到下一拍、ん 打 nn、長音、拗音、外來語', () => {
    expect(keys('ja', '学校[がっこう]')).toEqual(['ga', 'kko', 'u']);
    expect(keys('ja', 'こんにちは')).toEqual(['ko', 'nn', 'ni', 'chi', 'ha']);
    expect(keys('ja', 'コーヒー')).toEqual(['ko', '-', 'hi', '-']);
    expect(keys('ja', '今日[きょう]')).toEqual(['kyo', 'u']);
    expect(keys('ja', '切手[きって]')).toEqual(['ki', 'tte']);
    expect(keys('ja', 'パーティー')).toEqual(['pa', '-', 'thi', '-']);
    const tips = keyGuide('ja', '学校[がっこう]').tips.join();
    expect(tips).toContain('促音');
    expect(tips).toContain('長音');
    expect(tips).toContain('漢字');
  });

  it('韓文：字母對應到鍵盤，雙子音用 Shift，複合母音拆成兩鍵', () => {
    expect(keys('ko', '한국')).toEqual(['g k s', 'r n r']);
    expect(keys('ko', '까')).toEqual(['R k']);
    expect(keyGuide('ko', '과').steps[0].jamo).toBe('ㄱㅗㅏ');
    expect(keys('ko', '읽')).toEqual(['d l f r']);
    expect(keyGuide('ko', '안녕 하세요').tips.join()).toContain('띄어쓰기');
  });
});

describe('韓文打字題', () => {
  const words: VocabItem[] = [ko('사과', 'sagwa', '蘋果'), ko('학교', 'hakgyo', '學校'), ko('감사합니다', 'gamsahamnida', '謝謝'), ko('물', 'mul', '水')].map((w, k) => ({
    ...w,
    id: `ko.test:${k}`,
  }));
  const ctx = (o: Partial<Ctx> = {}): Ctx => ({ lang: 'ko', rng: () => 0, canListen: true, typing: true, ...o });

  it('看中文用韓文打，題目說明是韓文', () => {
    const e = typeWordEx(words[0], words, ctx())!;
    expect(e.t).toBe('typeword');
    expect(e.lang).toBe('ko');
    expect(e.answer).toBe('사과');
    expect(e.label).toContain('韓文');
    expect(e.label).not.toContain('日文');
  });

  it('開啟打字題時韓文產出題會出打字題，關掉就不會', () => {
    expect(produce(words[1], words, ctx()).t).toBe('typeword');
    expect(produce(words[1], words, ctx({ typing: false })).t).not.toBe('typeword');
  });
});

describe('打字題：意思相同的其他說法也算對', () => {
  const word = (id: string, w: string, m: string, furi?: string): VocabItem => ({ id, kind: 'word', w, m, furi });
  const gomen = word('t:1', 'ごめんなさい', '對不起');
  const sumi = word('t:2', 'すみません', '不好意思；對不起');
  const nekoKana = word('t:3', 'ねこ', '貓');
  const nekoKanji = word('t:4', '猫', '貓', '猫[ねこ]');
  const yama = word('t:5', '山', '山', '山[やま]');
  const yamaKana = word('t:6', 'やま', '山');
  const ja = synonymFinder([gomen, sumi, nekoKana, nekoKanji, yama, yamaKana], 'ja');

  it('要涵蓋題目的每一個意思：「對不起」可以打すみません，「不好意思；對不起」不能打ごめんなさい', () => {
    expect(ja(gomen)).toEqual([{ w: 'すみません', m: '不好意思；對不起' }]);
    expect(ja(sumi)).toEqual([]);
    expect(coversSenses('對不起', '不好意思；對不起')).toBe(true);
    expect(coversSenses('不好意思；對不起', '對不起')).toBe(false);
  });

  it('同一個字的其他寫法：ねこ 可以打「猫」；本來就算對的寫法不列（山[やま] 打やま）', () => {
    expect(ja(nekoKana)).toEqual([{ w: '猫[ねこ]', m: '貓' }]);
    expect(ja(yama)).toEqual([]);
    expect(checkTyped('ja', '猫', ja(nekoKana)[0].w).ok).toBe(true);
  });

  it('韓文：多義的中文不會亂接受（외우다「背；記」不能打등「背」），只差空格的不列', () => {
    const deung = word('k:1', '등', '背');
    const oeuda = word('k:2', '외우다', '背；記');
    const exam1 = word('k:3', '건강 검진', '健康檢查');
    const exam2 = word('k:4', '건강검진', '健康檢查');
    const ko = synonymFinder([deung, oeuda, exam1, exam2], 'ko');
    expect(ko(oeuda)).toEqual([]);
    expect(ko(deung)).toEqual([{ w: '외우다', m: '背；記' }]);
    expect(ko(exam1)).toEqual([]);
    expect(typedAnswer(word('k:5', 'KTX', '高鐵'), 'ko')).toBeNull();
  });

  it('語體、自他動詞也要一樣：「來」不能打いらっしゃる（尊敬語），減る、減らす 不互通', () => {
    // 寫在最後面的（尊敬語）（謙讓語）（自動詞）（他動詞）說的是單字本身，每一個意思都適用
    expect(coversSenses('來', '在；來；去（尊敬語）')).toBe(false);
    expect(coversSenses('吃', '吃；喝（尊敬語）')).toBe(false);
    expect(coversSenses('來（尊敬語）', '在；來；去（尊敬語）')).toBe(true);
    expect(coversSenses('來；去（尊敬語）', '在；來；去（尊敬語）')).toBe(true);
    expect(coversSenses('減少（自動詞）', '減少（他動詞）')).toBe(false);
    expect(coversSenses('剩下；留下（自動詞）', '留下；剩下（他動詞）')).toBe(false);
    expect(coversSenses('剩下；留下（自動詞）', '留下；剩下（自動詞）')).toBe(true);
    // 寫在中間的標記只屬於那一個意思
    expect(coversSenses('延長', '增加（他動詞）；延長')).toBe(true);
    // 其他括號是意思的一部分
    expect(coversSenses('那邊（離聽話者近，禮貌）', '那邊（離雙方都遠，禮貌）')).toBe(false);
  });

  it('打字題帶著其他說法；回饋說明這題要練的字', () => {
    const ctx: Ctx = { lang: 'ja', rng: () => 0, canListen: true, typing: true };
    const e = typeWordEx({ ...gomen, syn: ja(gomen) }, [gomen, sumi], ctx)!;
    expect(e.also).toEqual([{ w: 'すみません', m: '不好意思；對不起' }]);
    expect(typeWordEx(sumi, [gomen, sumi], ctx)!.also).toBeUndefined();
    const note = altNote('ja', 'すみません', e.also![0], e.answer);
    expect(note).toContain('すみません');
    expect(note).toContain('不好意思；對不起');
    expect(note).toContain('ごめんなさい');
    expect(sameWord('ja', '猫[ねこ]', 'ねこ')).toBe(true);
    expect(sameWord('ja', 'すみません', 'ごめんなさい')).toBe(false);
    expect(altNote('ja', '猫', { w: '猫[ねこ]', m: '貓' }, 'ねこ')).toContain('同一個字');
  });
});
