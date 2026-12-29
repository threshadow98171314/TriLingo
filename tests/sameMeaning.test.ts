// 意思一樣的字不能放在同一題：說法的表（engine/sameMeaning.ts）和挑選項的規則
import { describe, expect, it } from 'vitest';
import { COURSES } from '../src/content/all';
import { mulberry32 } from '../src/core/rng';
import type { LangId, VocabItem } from '../src/core/types';
import { buildLesson, buildListening, front, isVocab, matchEx, pairable, wrongMeaning, type Ctx, type Exercise } from '../src/engine/exercises';
import { letterGap, lookAlikes, pickBoard, pickKana, swapped } from '../src/engine/likeness';
import { coresOf, GROUPED, sharesSense } from '../src/engine/sameMeaning';

const LANGS: LangId[] = ['en', 'ja', 'ko'];
const unitsOf = (lang: LangId) => COURSES[lang].stages.flatMap((s) => s.units);
const vocabOf = (lang: LangId): VocabItem[] => unitsOf(lang).flatMap((u) => u.items).filter(isVocab);
/** 要跑幾萬次：用 expect 會慢很多 */
const ok = (cond: boolean, msg: string) => {
  if (!cond) throw new Error(msg);
};

describe('意思一樣的說法', () => {
  it('表裡的每個說法在課程裡真的有（打錯字、翻譯改過都會抓到）', () => {
    const cores = new Set(LANGS.flatMap((l) => vocabOf(l).flatMap((i) => coresOf(i.m))));
    expect(GROUPED.filter((w) => !cores.has(w))).toEqual([]);
    expect(GROUPED.length).toBeGreaterThan(1000);
  });

  it('意思一樣：同一組的說法、多出來的說明、字尾的「的」都算', () => {
    const same: [string, string][] = [
      ['商品', '商品（貨物）'],
      ['父母', '雙親'],
      ['不好意思；對不起', '抱歉'],
      ['員工', '職員'],
      ['快速地', '迅速的'],
      ['漂亮的', '漂亮'],
      ['一石二鳥：一舉兩得', '一舉兩得'],
    ];
    for (const [a, b] of same) {
      expect(sharesSense(a, b), `${a}／${b}`).toBe(true);
      expect(sharesSense(b, a), `${b}／${a}`).toBe(true);
    }
  });

  it('意思不一樣：真正的對比要能放在同一題，說明不同的也是', () => {
    const differ: [string, string][] = [
      ['紅色', '藍色'],
      ['早餐', '午餐'],
      ['去', '來'],
      ['我（謙稱）', '我（對平輩、晚輩）'],
      ['打開（自動詞）', '打開（他動詞）'],
      ['目的', '目'],
      ['土地', '土'],
      ['左邊', '右邊'],
    ];
    for (const [a, b] of differ) expect(sharesSense(a, b), `${a}／${b}`).toBe(false);
  });
});

const ctxOf = (lang: LangId, seed: number, vocab: VocabItem[]): Ctx => ({ lang, rng: mulberry32(seed), canListen: true, spare: () => [vocab] });

/** 題目和選項：單字選擇題的錯選項不能和正解同義 */
function assertChoice(ex: Exercise, items: Map<string, VocabItem>, lang: LangId, at: string) {
  if (ex.t !== 'choice') return;
  const item = items.get(ex.itemId);
  if (!item) return;
  ok(ex.options.length === 4, `${at}：${item.w} 只有 ${ex.options.length} 個選項`);
  if (ex.mode !== 'w2m') return;
  if (item.kind === 'char') return;
  ex.options.forEach((o, k) => ok(k === ex.answer || !sharesSense(o.s, item.m), `${at}：${front(item, lang)}「${item.m}」的錯選項「${o.s}」也說得通`));
}

describe('選項湊得滿，而且只有一個答案', () => {
  it('每一堂課的單字選擇題都有 4 個選項，錯的選項不會和答案同義（全部課程）', () => {
    let n = 0;
    for (const lang of LANGS) {
      const vocab = vocabOf(lang);
      const items = new Map(vocab.map((i) => [i.id, i]));
      for (const u of unitsOf(lang)) {
        for (const l of u.lessons) {
          for (const ex of buildLesson(u, l, ctxOf(lang, 7, vocab), () => false)) {
            assertChoice(ex, items, lang, `${lang} ${l.id}`);
            n++;
          }
        }
      }
    }
    expect(n).toBeGreaterThan(20_000);
  });

  it('配對：同一個盤面上的字，寫法、意思都分得出來', () => {
    for (const lang of LANGS) {
      const vocab = vocabOf(lang).filter((i) => i.kind !== 'char');
      for (let seed = 1; seed <= 40; seed++) {
        for (const near of [false, true]) {
          const board = pickBoard(vocab, 8, lang, mulberry32(seed), near);
          expect(board).toHaveLength(8);
          for (const a of board) for (const b of board) ok(a === b || pairable(a, b, lang), `${lang}：${a.w}「${a.m}」和 ${b.w}「${b.m}」放在同一個盤面`);
          expect(matchEx(board, ctxOf(lang, seed, vocab))?.pairs).toHaveLength(8);
        }
      }
    }
  });

  it('真假快判：「錯的意思」一定不是這個字的意思；同音字也不能用', () => {
    for (const lang of LANGS) {
      const vocab = vocabOf(lang).filter((i) => i.kind !== 'char');
      const bySound = new Map<string, VocabItem[]>();
      for (const i of vocab) bySound.set(front(i, lang), [...(bySound.get(front(i, lang)) ?? []), i]);
      const rng = mulberry32(5);
      for (let k = 0; k < 400; k++) {
        const i = vocab[Math.floor(rng() * vocab.length)];
        const m = wrongMeaning(i, [lookAlikes(i, vocab, lang, 4), vocab], { lang, rng, canListen: false });
        ok(!!m && !sharesSense(m, i.m), `${i.w}「${i.m}」→「${m}」`);
        ok(!bySound.get(front(i, lang))!.some((x) => x.m === m), `${i.w} 的同音字「${m}」`);
      }
    }
  });

  it('聽力特訓：困難多半是句子、有語速和重播次數；簡單只考單字', () => {
    const vocab = vocabOf('en').slice(0, 400);
    const build = (sentences: number, extra = {}) => buildListening(vocab, () => vocab, ctxOf('en', 3, vocab), 20, { sentences, ...extra });
    // 題目唸的不是單字本身就是句子
    const words = new Set(vocab.map((i) => i.w));
    const long = (xs: ReturnType<typeof build>) => xs.filter((e) => !words.has(e.audio!.text)).length;
    expect(long(build(0))).toBe(0);
    expect(long(build(0.8))).toBeGreaterThan(long(build(0.45)));
    for (const e of build(0.8, { rate: 1.15, replays: 1 })) expect(e.audio).toMatchObject({ rate: 1.15, replays: 1 });
  });
});

describe('長得像的字（困難難度的選項和盤面）', () => {
  it('差幾個字母：新增、刪除、換掉各算一個，超過上限就不細算', () => {
    expect(letterGap('desert', 'dessert', 5)).toBe(1);
    expect(letterGap('quiet', 'quite', 5)).toBe(2);
    expect(letterGap('cat', 'cat', 5)).toBe(0);
    expect(letterGap('elephant', 'cat', 3)).toBe(4);
    for (const [a, b] of [['sign', 'sing'], ['わかる', 'かわる'], ['사회', '회사']]) expect(swapped(a, b), a).toBe(true);
    for (const [a, b] of [['sign', 'sign'], ['sign', 'sings'], ['abcd', 'badc'], ['cat', 'car']]) expect(swapped(a, b), `${a} ${b}`).toBe(false);
  });

  it('找得到容易看錯的字，像的排前面，不會找到自己', () => {
    const near = (lang: LangId, w: string, n = 8) => {
      const vocab = vocabOf(lang);
      return lookAlikes(vocab.find((i) => i.w === w)!, vocab, lang, n).map((i) => i.w);
    };
    expect(near('en', 'sign')[0]).toBe('sing');
    expect(near('en', 'sign')).not.toContain('sign');
    expect(near('ja', '分かる', 4)).toContain('変わる');
    expect(near('ko', '회사', 4)).toContain('사회');
    expect(near('ja', 'シ').some((w) => 'ツンソミ'.includes(w))).toBe(true);
    expect(near('ko', '사과').length).toBeGreaterThan(0);
  });

  it('假名對對碰：抽到的假名不重複；困難會成對放進容易看錯的', () => {
    const hira = vocabOf('ja').filter((i) => i.kind === 'char' && /^[ぁ-ゖ]$/.test(i.w)).map((i) => i.w);
    const twins = (ks: string[]) => ks.filter((k) => ['しつ', 'そん', 'さき', 'ぬめ', 'はほ', 'われ', 'ねれ', 'るろ', 'あお'].some((g) => g.includes(k) && [...g].every((x) => ks.includes(x)))).length;
    let easy = 0;
    let hard = 0;
    for (let seed = 1; seed <= 60; seed++) {
      for (const near of [false, true]) {
        const ks = pickKana(hira, 10, mulberry32(seed), near);
        expect(ks).toHaveLength(10);
        expect(new Set(ks).size).toBe(10);
        if (near) hard += twins(ks);
        else easy += twins(ks);
      }
    }
    expect(hard).toBeGreaterThan(easy * 2);
  });
});
