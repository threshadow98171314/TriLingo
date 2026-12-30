// 朗讀：交給語音的文字要唸得對。有沒有真的唸對要靠 `npm run check:speech`（用 Windows 的語音把每一句唸過一遍）。
import { describe, expect, it } from 'vitest';
import { COURSES } from '../src/content/all';
import { spokenJa } from '../scripts/spoken-ja';
import { enSpoken, isBasicEnVoice } from '../src/core/enSpeech';
import { ALWAYS, exactKana, isBasicJaVoice, jaSpoken, WINDOWS } from '../src/core/jaSpeech';
import { mulberry32 } from '../src/core/rng';
import { dropLabels } from '../src/core/tts';
import type { VocabItem } from '../src/core/types';
import { isVocab, listenEx, soundKey, typeWordEx, type Ctx } from '../src/engine/exercises';
import { furiFrom, furiPlain } from '../src/engine/furigana';

describe('日文朗讀', () => {
  it('平常照漢字唸（重音才會對），有好幾種唸法的字換成標註的讀音', () => {
    expect(jaSpoken('学校[がっこう]へ行[い]きます。')).toBe('学校へ行きます。');
    expect(jaSpoken('明日[あした]は休[やす]みです。')).toBe('あしたは休みです。');
    expect(jaSpoken('魚[さかな]市場[いちば]')).toBe('魚いちば');
    expect(jaSpoken('株式[かぶしき]市場[しじょう]')).toBe('株式しじょう');
    // 一天、每月一日
    expect(jaSpoken('一日[いちにち]')).toBe('いちにち');
    expect(jaSpoken('一日[ついたち]')).toBe('ついたち');
  });

  it('後面有指定原文的，接得上才換', () => {
    expect(jaSpoken('運動会[うんどうかい]を行[おこな]った。')).toBe('運動会をおこなった。');
    expect(jaSpoken('東京[とうきょう]へ行[い]った。')).toBe('東京へ行った。');
  });

  it('數字後面的單位不換：要和數字一起唸', () => {
    expect(jaSpoken('10分[ぷん]')).toBe('10分');
    expect(jaSpoken('5時[じ]')).toBe('5時');
  });

  it('只給假名時，「は」「へ」改成片假名，才不會唸成助詞', () => {
    expect(exactKana('はし')).toBe('ハシ');
    expect(exactKana('へや')).toBe('ヘヤ');
    expect(exactKana('ねこ')).toBe('ねこ');
  });

  it('Windows 內建的語音才用另一張清單；Edge、Chrome 的線上語音不用', () => {
    expect(isBasicJaVoice('Microsoft Haruka Desktop - Japanese')).toBe(true);
    expect(isBasicJaVoice('Microsoft Ayumi - Japanese (Japan)')).toBe(true);
    expect(isBasicJaVoice('Microsoft Nanami Online (Natural) - Japanese (Japan)')).toBe(false);
    expect(isBasicJaVoice('Google 日本語')).toBe(false);
    expect(jaSpoken('町[まち]は静[しず]かです。')).toBe('町は静かです。');
    expect(jaSpoken('町[まち]は静[しず]かです。', true)).toBe('まち は 静かです。');
  });

  it('清單的寫法：漢字[假名]，沒有重複', () => {
    for (const list of [ALWAYS, WINDOWS]) {
      const words = list.trim().split(/\s+/);
      expect(words.filter((w) => !/^[㐀-鿿々]+\[[ぁ-ゖー]+\][^\s[\]]*$/.test(w))).toEqual([]);
      expect(words.filter((w, i) => words.indexOf(w) !== i)).toEqual([]);
    }
  });

  it('換完以後不會留下中括號，原來的字也沒有少', () => {
    for (const s of spokenJa()) {
      for (const basic of [false, true]) {
        const out = jaSpoken(s, basic);
        // 上萬句，用一般的判斷比較快
        if (/[[\]]/.test(out) || !out.trim()) throw new Error(`${s} → ${out}`);
      }
    }
  });

  it('由寫法和讀音拼回標註', () => {
    expect(furiFrom('食べる', 'たべる')).toBe('食[た]べる');
    expect(furiFrom('お金持ち', 'おかねもち')).toBe('お金持[かねも]ち');
    expect(furiFrom('ねこ', 'ねこ')).toBe('ねこ');
    expect(furiPlain(furiFrom('引き出す', 'ひきだす'))).toBe('引き出す');
    // 對不起來就只給讀音
    expect(furiFrom('今日', '')).toBe('今日');
    expect(furiFrom('食べる', 'のむ')).toBe('のむ');
  });
});

describe('英文朗讀', () => {
  it('詞性不同、唸法不同的字：換成唸得對的寫法', () => {
    expect(enSpoken('tear')).toBe('tare');
    expect(enSpoken('attribute')).toBe('a tribute');
    expect(enSpoken('use')).toBe('ewes');
    expect(enSpoken('bow')).toBe('bough');
    // 句子裡線上語音看得懂前後文，不換
    expect(enSpoken("Don't tear the receipt.")).toBe("Don't tear the receipt.");
    expect(enSpoken('present')).toBe('present');
    expect(enSpoken('present', true)).not.toBe('present');
  });

  it('Windows 內建語音唸錯的句子', () => {
    expect(enSpoken('I used to live here. I used a coupon.', true)).toBe('I used to live here. I ewesed a coupon.');
    expect(enSpoken('The use of phones is banned. Please use a basket.', true)).toBe('The use of phones is banned. Please ewes a basket.');
    expect(enSpoken('Excuse me, where is the exit?', true)).toBe('Excuze me, where is the exit?');
    expect(enSpoken('We no longer use paper cups. Use only this door. It is for internal use only.', true)).toBe('We no longer ewes paper cups. Ewes only this door. It is for internal use only.');
    expect(isBasicEnVoice('Microsoft Zira - English (United States)')).toBe(true);
    expect(isBasicEnVoice('Microsoft Aria Online (Natural) - English (United States)')).toBe(false);
  });

  it('清單上的字，課程教的詞性就是換成的那個唸法', () => {
    const verbs = 'tear attribute refuse conserve conduct present postulate graduate coordinate initiate use bow excuse combine construct suspect convict rebel associate affect'.split(' ');
    const words = COURSES.en.stages.flatMap((s) => s.units.flatMap((u) => u.items)).filter(isVocab);
    for (const w of verbs) for (const i of words.filter((x) => x.w === w)) expect(i.pos, w).toMatch(/^v\./);
    for (const i of words.filter((x) => x.w === 'invalid')) expect(i.pos).toBe('adj.');
    for (const i of words.filter((x) => x.w === 'delegate')) expect(i.pos).toBe('n.');
  });
});

it('對話題的 A、B 不唸出來', () => {
  expect(dropLabels('A: 왜 우산을 가져왔어요? B: 오후에 비가 온다고 했거든요.')).toBe('왜 우산을 가져왔어요? 오후에 비가 온다고 했거든요.');
  expect(dropLabels('Q: When does the store open? A: At nine o’clock.')).toBe('When does the store open? At nine o’clock.');
  expect(dropLabels('Plan B is ready.')).toBe('Plan B is ready.');
});

describe('聽力題', () => {
  it('韓文發音一樣、拼法不同的字，都列在同音字裡', () => {
    // ㅐ和ㅔ、ㅙ和ㅚ和ㅞ 現在的首爾話聽起來一樣
    const sound = (rm: string) => rm.replace(/[ ']/g, '').replace(/yae/g, 'ye').replace(/wae|oe/g, 'we').replace(/ae/g, 'e');
    const seen = new Map<string, VocabItem>();
    const missed: string[] = [];
    for (const i of COURSES.ko.stages.flatMap((s) => s.units.flatMap((u) => u.items)).filter(isVocab)) {
      if (i.kind === 'char' || !i.rm) continue;
      const k = sound(i.rm);
      const old = seen.get(k);
      if (old && soundKey(old) !== soundKey(i)) missed.push(`${old.w}／${i.w}`);
      seen.set(k, old ?? i);
    }
    // 천[천] 和 체온[체온]、글[글] 和 가을[가을]、끄다 和 깨우다 只是羅馬拼音寫起來一樣
    expect([...new Set(missed)].sort()).toEqual(['글／가을', '끄다／깨우다', '천／체온']);
  });

  it('聽發音打字：聽不出是哪個字的，改成看中文打', () => {
    const pool = COURSES.ko.stages.flatMap((s) => s.units.flatMap((u) => u.items)).filter(isVocab);
    const ctx: Ctx = { lang: 'ko', rng: mulberry32(3), canListen: true };
    const mode = (w: string) => typeWordEx(pool.find((i) => i.w === w)!, pool, ctx, 'listen')?.mode;
    expect(mode('낮다')).toBe('m2w');
    expect(mode('잎')).toBe('m2w');
    expect(mode('학교')).toBe('listen');
  });

  it('聽起來一樣的字，意思不會同時出現在選項裡（橋／箸、會う／合う）', () => {
    for (const lang of ['ja', 'ko', 'en'] as const) {
      const pool = COURSES[lang].stages.flatMap((s) => s.units.flatMap((u) => u.items)).filter((i): i is VocabItem => isVocab(i) && i.kind !== 'char');
      const bySound = new Map<string, VocabItem[]>();
      for (const i of pool) bySound.set(soundKey(i), [...(bySound.get(soundKey(i)) ?? []), i]);
      const rng = mulberry32(7);
      const ctx: Ctx = { lang, rng, canListen: true };
      for (const same of bySound.values()) {
        if (same.length < 2) continue;
        // 只給聲音相同的字和少數別的字，最容易抽到
        const few = [...same, ...pool.slice(0, 12)];
        for (const i of same) {
          const ex = listenEx(i, few, ctx);
          const wrong = ex.options.filter((_, n) => n !== ex.answer).map((o) => o.s);
          for (const x of same) if (x.m !== i.m) expect(wrong, `${lang} ${i.w}（${i.m}）`).not.toContain(x.m);
        }
      }
    }
  });
});
