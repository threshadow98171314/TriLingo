import { describe, expect, it } from 'vitest';
import { COURSES } from '../src/content/all';
import { mulberry32, sample } from '../src/core/rng';
import { LANGS, type LangId, type VocabItem } from '../src/core/types';
import { front, isVocab } from '../src/engine/exercises';
import { senses } from '../src/engine/sameMeaning';
import { checkOther, PER_GROUP, pickPos, TOPIC_WORDS, TOPICS, topicSorter, topicsOf } from '../src/engine/topics';

const vocab = (l: LangId): VocabItem[] => COURSES[l].stages.flatMap((s) => s.units.flatMap((u) => u.items.filter(isVocab))).filter((i) => i.kind !== 'char');
const ALL = Object.fromEntries(LANGS.map((l) => [l, vocab(l)])) as Record<LangId, VocabItem[]>;
const word = (l: LangId, w: string, m?: string) => ALL[l].find((i) => i.w === w && (!m || i.m.includes(m)))!;

describe('分類大挑戰的主題表', () => {
  it('每個說法課程裡都有（抓打錯字），一個主題裡不會又列又排除', () => {
    const have = new Set(LANGS.flatMap((l) => ALL[l].flatMap((i) => senses(i.m))));
    for (const t of TOPIC_WORDS) {
      expect([...t.zh, ...t.near, ...t.not].filter((w) => !have.has(w)), t.id).toEqual([]);
      expect(t.zh.filter((w) => t.near.includes(w) || t.not.includes(w)), t.id).toEqual([]);
      expect(new Set(t.zh).size, t.id).toBe(t.zh.length);
      expect(t.clash.every((c) => TOPICS.some((x) => x.id === c)), t.id).toBe(true);
    }
    expect(new Set(TOPICS.map((t) => t.id)).size).toBe(TOPICS.length);
    expect(TOPICS.length).toBeLessThanOrEqual(31); // 每個主題一個位元
  });

  it('意思帶（說明）的不會認錯主題', () => {
    expect(topicsOf('花')).toEqual(['nature']);
    expect(topicsOf('花（時間）')).toEqual([]);
    expect(topicsOf(word('en', 'chicken').m)).toEqual(['food', 'animal']);
    expect(topicsOf(word('ko', '민망하다').m)).toEqual([]);
    // 搬進新家的「入住」不是飯店的「入住」
    expect(topicsOf(word('ja', '入居').m)).toEqual([]);
  });

  it('每個字在同一回合只屬於一個主題：不管學過哪些字', () => {
    const near = new Map(TOPIC_WORDS.map((t) => [t.id, new Set([...t.zh, ...t.near])]));
    const clash = new Map(TOPIC_WORDS.map((t) => [t.id, new Set(t.clash)]));
    let rounds = 0;
    for (const l of LANGS)
      for (let seed = 0; seed < 60; seed++) {
        const rng = mulberry32(seed);
        const learned = sample(ALL[l], 60 + seed * 12, rng);
        const sorter = topicSorter(l, learned, ALL[l]);
        for (const n of [2, 3, 4]) {
          const groups = sorter.pick(n, rng);
          if (!groups) continue;
          rounds++;
          expect(groups).toHaveLength(n);
          const fronts = groups.flatMap((g) => g.items.map((i) => front(i, l)));
          expect(new Set(fronts).size).toBe(n * PER_GROUP);
          for (const g of groups) {
            expect(groups.some((h) => clash.get(g.id)!.has(h.id))).toBe(false);
            for (const i of g.items) {
              expect(topicsOf(i.m), i.w).toContain(g.id);
              // 同音、同拼法的字也算進去
              const all = ALL[l].filter((x) => front(x, l) === front(i, l)).flatMap((x) => senses(x.m));
              for (const h of groups) if (h !== g) expect(all.filter((s) => near.get(h.id)!.has(s)), `${i.w} 放在 ${h.title} 也說得通`).toEqual([]);
            }
          }
        }
      }
    expect(rounds).toBeGreaterThan(300);
  });

  it('同音、同形字：はな 是花也是鼻子，배 是肚子也是船', () => {
    const ja = topicSorter('ja', [word('ja', '花'), ...['山', '海', '島', '耳', '目', '口', '手'].map((w) => word('ja', w))], []);
    for (let s = 0; s < 40; s++) for (const g of ja.pick(2, mulberry32(s)) ?? []) expect(g.items.map((i) => i.w)).not.toContain('花');
    const ko = topicSorter('ko', ['배', '얼굴', '코', '입', '버스', '택시', '지하철'].map((w) => word('ko', w)), []);
    for (let s = 0; s < 40; s++) for (const g of ko.pick(2, mulberry32(s))!) expect(g.items.map((i) => i.w)).not.toContain('배');
  });

  it('課程裡同音、同形的字，另一個意思的主題都登記在 OTHER（還沒下載到那個字時也不會考錯）', () => {
    for (const l of LANGS) expect(checkOther(l, ALL[l]), `${l}：把 missing 補進 topics.ts 的 OTHER，unknown 是打錯字或已經不在課程裡的字`).toEqual({ missing: [], unknown: [] });
    // 真的抓得到漏掉的
    const w = (m: string): VocabItem => ({ ...word('ja', '花'), w: 'てすと', r: undefined, furi: undefined, m });
    expect(checkOther('ja', [w('樹'), w('鼻子')]).missing).toEqual(['てすと=body,nature']);
  });

  it('湊不出來就回傳 null；出過的主題還有別的可以換就不重複', () => {
    expect(topicSorter('ja', [], ALL.ja).pick(2)).toBeNull();
    const s = topicSorter('en', ALL.en, ALL.en);
    for (let k = 0; k < 30; k++) {
      const rng = mulberry32(k);
      const a = s.pick(3, rng)!;
      const b = s.pick(3, rng, new Set(a.map((g) => g.id)))!;
      expect(b.filter((g) => a.some((x) => x.id === g.id))).toEqual([]);
    }
  });

  it('剛學完前幾個單元就玩得到，學到一定程度就有四個主題可以挑戰困難', () => {
    for (const l of LANGS) {
      const units = COURSES[l].stages.flatMap((s) => s.units).filter((u) => u.items.some((i) => isVocab(i) && i.kind !== 'char'));
      const upto = (n: number) => units.slice(0, n).flatMap((u) => u.items.filter(isVocab));
      expect(topicSorter(l, upto(5), ALL[l]).pick(2), `${l} 5 個單元`).not.toBeNull();
      expect(topicSorter(l, upto(14), ALL[l]).pick(4), `${l} 14 個單元`).not.toBeNull();
    }
  });
});

describe('分類大挑戰的英文詞性', () => {
  it('只出詞性不會有第二種答案的字', () => {
    for (let k = 0; k < 40; k++) {
      const groups = pickPos(ALL.en, 3, mulberry32(k))!;
      expect(groups).toHaveLength(3);
      for (const g of groups) for (const i of g.items) expect(i.pos).toBe(g.id);
      const words = groups.flatMap((g) => g.items.map((i) => i.w));
      expect(new Set(words).size).toBe(3 * PER_GROUP);
      for (const w of ['report', 'book', 'fishing', 'excited', 'open', 'water']) expect(words).not.toContain(w);
    }
    expect(pickPos([word('en', 'office')], 2)).toBeNull();
  });
});
