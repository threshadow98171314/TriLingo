// 遊樂場的難度：越難獎勵越多、過關紀錄、結算時記到存檔的哪裡
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { OUTLINE } from '../src/content/index';
import { DRILLS } from '../src/engine/drills';
import { GAME_LEVELS, hardClears, hardGames, lastLevel, levelKey, LEVEL_INFO, rememberLevel, type GameLevel } from '../src/core/gameLevels';
import * as R from '../src/core/gameRules';
import { finishGame, getSave, resetSave } from '../src/core/store';
import type { LangId } from '../src/core/types';
import * as D from '../src/engine/duel';

const LANGS: LangId[] = ['en', 'ja', 'ko'];
const GAMES: R.LevelGame[] = ['blitz', 'truefalse', 'match', 'memory', 'kana', 'pics', 'sort', 'listen', 'typing', 'drill', 'wordle', 'crossword', 'chain', 'sevens', 'bigtwo', 'duel'];
const xp = (r: R.GameReward) => R.sumParts(r.parts);

/** 差不多的表現（q＝0～1，1 是最好）在每個難度拿到的獎勵 */
function play(game: R.LevelGame, level: GameLevel, lang: LangId, q: number): R.GameReward {
  const n = (total: number) => Math.ceil(total * q);
  // 算分數的遊戲：每題的分數看難度，連擊倍率先不算
  const quick = (total: number) => ({ score: n(total) * R.POINTS[level], right: n(total), total });
  switch (game) {
    case 'blitz':
      return R.blitzReward(level, quick(24));
    case 'truefalse':
      return R.truefalseReward(level, quick(22));
    case 'drill':
      return R.drillReward(level, '特訓', quick(12));
    case 'match': {
      const pairs = R.MATCH[level].pairs * R.MATCH_ROUNDS;
      return R.matchReward(level, { pairs, mistakes: Math.round((1 - q) * 10), seconds: pairs * (2 + (1 - q) * 5) });
    }
    case 'memory':
    case 'kana': {
      const { pairs } = R.MEMORY[level];
      return R.memoryReward(level, '翻牌', { pairs, moves: Math.round(pairs * (3 - 2 * q)) });
    }
    case 'sort': {
      const total = R.SORT[level].groups.reduce((a, b) => a + b, 0) * 3;
      return R.sortReward(level, { right: n(total), total });
    }
    case 'pics':
      return R.picsReward(level, { correct: n(10), total: 10 });
    case 'listen':
      return R.listenReward(level, { correct: n(10), total: 10 });
    case 'typing':
      return R.typingReward(level, { correct: n(10), total: 10 });
    case 'wordle':
      return R.wordleReward(level, { guesses: Math.round(5 - 3 * q), solved: q > 0.4, hinted: false });
    case 'crossword': {
      const { target } = R.CROSSWORD[level].size[lang];
      return R.crosswordReward(level, { clean: n(target), helped: target - n(target), done: true });
    }
    case 'chain':
      return R.chainReward(level, { words: n(20), win: q > 0.7 });
    case 'sevens':
      return R.sevensReward(level, { rank: q > 0.7 ? 0 : 2, correct: n(13) });
    case 'bigtwo':
      return R.bigtwoReward(level, { rank: q > 0.7 ? 0 : 2, correct: n(13) });
    case 'duel':
      return R.duelReward(level, { floors: n(10), correct: n(100), elites: n(2), win: q > 0.8 });
  }
}

describe('越難獎勵越多', () => {
  it('每個遊戲：過關時 XP 和金幣都是困難 > 普通 > 簡單', () => {
    for (const game of GAMES) {
      for (const lang of LANGS) {
        for (const q of [1, 0.95, 0.9]) {
          const [easy, normal, hard] = GAME_LEVELS.map((l) => play(game, l, lang, q));
          const at = `${game}（${lang}）表現 ${q}`;
          expect([easy.clear, normal.clear, hard.clear], at).toEqual([true, true, true]);
          expect(xp(hard), `${at} XP`).toBeGreaterThan(xp(normal));
          expect(xp(normal), `${at} XP`).toBeGreaterThan(xp(easy));
          expect(hard.coins, `${at} 金幣`).toBeGreaterThan(normal.coins);
          expect(normal.coins, `${at} 金幣`).toBeGreaterThan(easy.coins);
        }
      }
    }
  });

  it('困難沒過關也不會比普通少：挑戰失敗不吃虧', () => {
    for (const game of GAMES) {
      for (const lang of LANGS) {
        for (const q of [0.3, 0.5, 0.6]) {
          const [, normal, hard] = GAME_LEVELS.map((l) => play(game, l, lang, q));
          expect(xp(hard), `${game}（${lang}）表現 ${q}`).toBeGreaterThanOrEqual(xp(normal));
        }
      }
    }
  });

  it('開始畫面寫的「最多」就是最好的表現，一樣是越難越多', () => {
    for (const game of GAMES) {
      for (const lang of LANGS) {
        const [easy, normal, hard] = GAME_LEVELS.map((l) => R.maxReward(game, l, lang));
        expect(xp(hard), game).toBeGreaterThan(xp(normal));
        expect(xp(normal), game).toBeGreaterThan(xp(easy));
        expect(hard.coins, game).toBeGreaterThan(normal.coins);
        for (const l of GAME_LEVELS) {
          const max = R.maxReward(game, l, lang);
          for (const q of [1, 0.9, 0.5]) expect(xp(play(game, l, lang, q)), `${game} ${l}`).toBeLessThanOrEqual(xp(max));
        }
      }
    }
    // 卡牌對決：10 層，最多可以選 3 次精英
    expect(D.FLOORS).toBe(10);
    expect(D.PLAN.filter((p) => p.includes('elite'))).toHaveLength(3);
  });

  it('獎勵的明細沒有 0 分的項目，都是整數；什麼都沒做也有參加獎', () => {
    for (const game of GAMES) {
      for (const lang of LANGS) {
        for (const level of GAME_LEVELS) {
          for (const q of [0, 0.5, 1]) {
            const { parts, coins } = play(game, level, lang, q);
            expect(parts.length, `${game} ${level} ${q}`).toBeGreaterThan(0);
            for (const [label, x] of parts) expect(Number.isInteger(x) && x > 0, `${game} ${level} ${q}：${label} ${x}`).toBe(true);
            expect(Number.isInteger(coins) && coins >= 0).toBe(true);
          }
        }
      }
    }
  });

  it('真人聽寫：句子越長，獎勵越多；聽不到 5 句、不到九成沒有金幣', () => {
    const round = (level: 1 | 2 | 3, score: number, n = 10) => R.dictationReward(level, '聽寫', Array.from({ length: n }, () => ({ level, score })));
    const [short, mid, long] = ([1, 2, 3] as const).map((l) => round(l, 1));
    expect(xp(mid)).toBeGreaterThan(xp(short));
    expect(xp(long)).toBeGreaterThan(xp(mid));
    expect(long.coins).toBeGreaterThan(mid.coins);
    expect(round(3, 1, 4).coins).toBe(0);
    expect(round(3, 0.8).coins).toBe(0);
  });

  it('每個難度的說明都不一樣，過關條件都寫得出來', () => {
    for (const lang of LANGS) {
      for (const game of [...GAMES, 'spell'] as const) {
        const notes = GAME_LEVELS.map((l) => R.levelNote(game, l, lang));
        expect(new Set(notes).size, `${game}：${notes.join('｜')}`).toBe(3);
        for (const t of notes) expect(t).not.toMatch(/undefined|NaN|-1|99/);
      }
    }
    for (const game of GAMES) for (const l of GAME_LEVELS) expect(R.clearRule(game, l), game).toBeTruthy();
  });
});

describe('過關紀錄', () => {
  beforeEach(() => resetSave());

  it('過關才記次數，三種難度、三種語言分開；沒有難度的（每日題目）不記', () => {
    finishGame({ lang: 'ja', game: 'match', level: 'hard', ...R.matchReward('hard', { pairs: 24, mistakes: 0, seconds: 60 }), seconds: 60 });
    finishGame({ lang: 'ja', game: 'match', level: 'hard', ...R.matchReward('hard', { pairs: 24, mistakes: 9, seconds: 90 }), seconds: 90 });
    finishGame({ lang: 'ja', game: 'match', level: 'easy', ...R.matchReward('easy', { pairs: 12, mistakes: 0, seconds: 30 }), seconds: 30 });
    finishGame({ lang: 'en', game: 'wordle', ...R.wordleReward('normal', { guesses: 3, solved: true, hinted: false }), daily: true, win: true });
    const { best } = getSave();
    expect(best.clears).toEqual({ [levelKey('match', 'hard', 'ja')]: 1, [levelKey('match', 'easy', 'ja')]: 1 });
    expect(hardClears(best.clears)).toBe(1);
    expect(hardGames(best.clears)).toBe(1);
  });

  it('最短時間：普通記在原本的欄位，其他難度、假名對對碰分開記，不會互相蓋掉', () => {
    const run = (level: GameLevel, seconds: number, variant?: 'kana') => finishGame({ lang: 'ja', game: 'memory', level, variant, parts: [['翻牌', 5]], coins: 0, clear: true, seconds });
    expect(run('normal', 40).record).toBe(false);
    expect(run('easy', 15).record).toBe(false);
    expect(run('normal', 20, 'kana').record).toBe(false);
    expect(run('normal', 38).record).toBe(true);
    expect(run('easy', 20).record).toBe(false);
    const { best } = getSave();
    expect(best.memory.ja).toBe(38);
    expect(best.times).toEqual({ [levelKey('memory', 'easy', 'ja')]: 15, [levelKey('kana', 'normal', 'ja')]: 20 });
    expect(best.clears[levelKey('kana', 'normal', 'ja')]).toBe(1);
  });

  it('過關的金幣真的有加進去', () => {
    const before = getSave().coins;
    const r = R.sevensReward('hard', { rank: 0, correct: 13 });
    const o = finishGame({ lang: 'en', game: 'sevens', level: 'hard', ...r, win: true });
    expect(o.clear).toBe(true);
    expect(getSave().coins - before).toBeGreaterThanOrEqual(r.coins);
    expect(getSave().stats.sevensWins).toBe(1);
  });

  it('困難過關的成就：次數、玩過幾種遊戲', () => {
    const c = { 'match.hard.ja': 2, 'match.hard.en': 1, 'conj.hard.ja': 1, 'blitz.normal.en': 7, 'pics.hard.ko': 0 };
    expect(hardClears(c)).toBe(4);
    expect(hardGames(c)).toBe(2);
  });

  it('專屬特訓的 id 不會和遊戲的名字撞在一起（過關紀錄共用一張表）', () => {
    for (const { id } of DRILLS) {
      expect(GAMES as string[], id).not.toContain(id);
      expect(id).not.toContain('.');
    }
  });
});

describe('上次選的難度', () => {
  it('分遊戲、分語言記；沒玩過、存的東西壞掉都從普通開始', () => {
    const m = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) });
    expect(lastLevel('match', 'ja')).toBe('normal');
    rememberLevel('match', 'ja', 'hard');
    expect(lastLevel('match', 'ja')).toBe('hard');
    expect(lastLevel('match', 'en')).toBe('normal');
    for (const k of m.keys()) m.set(k, '{"match.ja":"insane"}');
    expect(lastLevel('match', 'ja')).toBe('normal');
    for (const k of m.keys()) m.set(k, '壞掉的資料');
    expect(lastLevel('match', 'ja')).toBe('normal');
    vi.unstubAllGlobals();
    for (const l of GAME_LEVELS) expect(LEVEL_INFO[l].name).toBeTruthy();
    expect(OUTLINE.ja.stages.length).toBeGreaterThan(R.CHAIN.normal.stages);
  });
});
