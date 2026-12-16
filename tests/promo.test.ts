// 段位晉級賽：段位停在晉級賽前、改版不掉段、雲端合併、抽題、交卷後的晉級與再挑戰
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Celebration } from '../src/core/celebrate';

// 升段、晉級賽開放的彈窗：記下來檢查（不用畫面）
const shown: Celebration[] = [];
vi.mock('../src/core/celebrate', () => ({ celebrate: (c: Celebration) => shown.push(c) }));

import { mergeSaves } from '../src/core/merge';
import { pickPromo, PROMO_RETRY_XP, promoNeed, promoSize, promoState } from '../src/core/promo';
import { mulberry32 } from '../src/core/rng';
import { rankIn, rankOf, TIERS, TOP_TIER } from '../src/core/ranks';
import { defaultSave, migrate, type Save } from '../src/core/save';
import { finishGame, finishPromo, getSave, importSave, resetSave, type SessionStats } from '../src/core/store';

const SILVER = TIERS.findIndex((t) => t.id === 'silver');
const GOLD = TIERS.findIndex((t) => t.id === 'gold');

describe('段位停在晉級賽前', () => {
  it('XP 夠了但還沒晉級：停在原本段位的 I 階，進度條滿的，標出要晉級到哪個段位', () => {
    const r = rankOf(TIERS[SILVER].min, SILVER - 1);
    expect(r.name).toBe('銅 I');
    expect(r.progress).toBe(1);
    expect(r.toNext).toBe(0);
    expect(r.promo).toBe(SILVER);
    // XP 再多也只差一場晉級賽，不會一次跳過好幾個段位
    expect(rankOf(TIERS[GOLD].min + 500, SILVER - 1)).toMatchObject({ name: '銅 I', promo: SILVER });
  });

  it('還沒到門檻、或已經晉級了：和原本一樣', () => {
    expect(rankOf(TIERS[SILVER].min - 1, SILVER - 1)).toMatchObject({ name: '銅 I', promo: null });
    expect(rankOf(TIERS[SILVER].min, SILVER)).toMatchObject({ name: '銀 III', promo: null });
    // 不給上限時是純看 XP 的段位
    expect(rankOf(TIERS[SILVER].min)).toMatchObject({ name: '銀 III', promo: null });
  });

  it('聖哲也要打晉級賽；晉級之後就沒有下一階', () => {
    const xp = TIERS[TOP_TIER].min + 999;
    expect(rankOf(xp, TOP_TIER - 1)).toMatchObject({ name: '菁英 I', promo: TOP_TIER });
    expect(rankOf(xp, TOP_TIER)).toMatchObject({ name: '聖哲', promo: null, next: null });
  });
});

describe('晉級賽的規則', () => {
  it('題數隨段位增加，最多 20 題；答對 80% 才過', () => {
    expect(promoSize(1)).toBe(12);
    expect(promoSize(SILVER)).toBe(14);
    expect(promoSize(5)).toBe(20);
    expect(promoSize(TOP_TIER)).toBe(20);
    expect(promoNeed(10)).toBe(8);
    expect(promoNeed(12)).toBe(10);
    expect(promoNeed(14)).toBe(12);
    expect(promoNeed(20)).toBe(16);
  });

  it('沒過之後要再拿一點 XP 才能再挑戰；別的段位的紀錄不算', () => {
    const s = defaultSave(0);
    s.xp.ja = TIERS[SILVER].min + 10;
    s.promo.ja = SILVER - 1;
    expect(promoState(s, 'ja')).toEqual({ tier: SILVER, wait: 0 });
    s.promoFail.ja = { tier: SILVER, xp: s.xp.ja };
    expect(promoState(s, 'ja')).toEqual({ tier: SILVER, wait: PROMO_RETRY_XP });
    s.xp.ja += PROMO_RETRY_XP - 5;
    expect(promoState(s, 'ja').wait).toBe(5);
    s.xp.ja += 5;
    expect(promoState(s, 'ja').wait).toBe(0);
    s.promoFail.ja = { tier: SILVER - 1, xp: s.xp.ja };
    expect(promoState(s, 'ja').wait).toBe(0);
    s.promo.ja = SILVER;
    expect(promoState(s, 'ja')).toEqual({ tier: null, wait: 0 });
  });
});

describe('晉級賽抽題', () => {
  const items = (unit: string, n: number, kind = 'word') => Array.from({ length: n }, (_, i) => ({ id: `${unit}${i}`, kind }));

  it('每個單元輪流抽：先每個單元各一個，再抽第二輪；不重複', () => {
    const groups = [items('a', 5), items('b', 1), items('c', 3)];
    const got = pickPromo(groups, 6, mulberry32(1));
    expect(got).toHaveLength(6);
    expect(new Set(got.map((x) => x.id)).size).toBe(6);
    const per = (u: string) => got.filter((x) => x.id.startsWith(u)).length;
    expect([per('a'), per('b'), per('c')]).toEqual([3, 1, 2]);
  });

  it('學過的不夠多時全部都考，不會卡住', () => {
    expect(pickPromo([items('a', 2), items('b', 1)], 20, mulberry32(2))).toHaveLength(3);
    expect(pickPromo([], 12)).toEqual([]);
  });

  it('字詞夠多時不考單一字母；不夠時字母也算進來', () => {
    const groups = [items('k', 10, 'char'), items('w', 3), items('v', 4)];
    expect(pickPromo(groups, 6, mulberry32(3)).every((x) => x.kind !== 'char')).toBe(true);
    expect(pickPromo(groups, 12, mulberry32(4)).some((x) => x.kind === 'char')).toBe(true);
  });
});

describe('改版與雲端合併', () => {
  it('舊存檔沒有晉級紀錄：用目前的 XP 換算，原本的段位不會掉', () => {
    const old = JSON.parse(JSON.stringify(defaultSave(1000)));
    delete old.promo;
    delete old.promoFail;
    old.xp = { en: TIERS[SILVER].min + 200, ja: 0, ko: TIERS[GOLD].min };
    const s = migrate(old, 2000);
    expect(s.promo).toEqual({ en: SILVER, ja: 0, ko: GOLD });
    expect(s.promoFail).toEqual({});
    expect(rankIn(s, 'en').name).toBe('銀 III');
    expect(rankIn(s, 'ko').promo).toBeNull();
  });

  it('新存檔從鐵開始；存過的晉級紀錄照舊，壞掉的欄位用 XP 補', () => {
    expect(defaultSave(0).promo).toEqual({ en: 0, ja: 0, ko: 0 });
    const saved = { ...defaultSave(1000), xp: { en: TIERS[SILVER].min, ja: TIERS[SILVER].min, ko: 0 }, promo: { en: SILVER - 1, ja: 'x' } };
    const s = migrate(JSON.parse(JSON.stringify(saved)), 2000);
    expect(s.promo).toEqual({ en: SILVER - 1, ja: SILVER, ko: 0 });
    expect(rankIn(s, 'en').promo).toBe(SILVER);
  });

  it('晉級：哪一台通過了就算；沒過的紀錄取比較晚的那次；合併兩次不變', () => {
    const a: Save = { ...defaultSave(1000), promo: { en: 2, ja: 1, ko: 0 }, promoFail: { ja: { tier: 2, xp: 1010 }, ko: { tier: 1, xp: 300 } } };
    const b: Save = { ...defaultSave(1000), promo: { en: 1, ja: 1, ko: 1 }, promoFail: { ja: { tier: 2, xp: 1040 }, en: { tier: 2, xp: 1200 } } };
    const m = mergeSaves(a, b);
    expect(m.promo).toEqual({ en: 2, ja: 1, ko: 1 });
    expect(m.promoFail).toEqual({ ja: { tier: 2, xp: 1040 }, ko: { tier: 1, xp: 300 }, en: { tier: 2, xp: 1200 } });
    expect(mergeSaves(m, m)).toEqual(m);
    expect(mergeSaves(m, a)).toEqual(m);
  });
});

describe('打晉級賽', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 16, 10));
    resetSave();
    shown.length = 0;
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  /** 日文停在銅、XP 是 xp 的存檔 */
  const start = (xp: number, promo = SILVER - 1) => {
    importSave(JSON.stringify({ ...defaultSave(Date.now()), xp: { en: 0, ja: xp, ko: 0 }, promo: { en: 0, ja: promo, ko: 0 } }));
    vi.advanceTimersByTime(2000);
    shown.length = 0;
  };
  const stats = (correct: number, graded: number): SessionStats => ({ correct, graded, maxCombo: correct, seconds: 90 });
  const modals = () => {
    vi.advanceTimersByTime(2000);
    return shown.filter((c) => c.type !== 'toast');
  };
  const gain = (xp: number) => finishGame({ lang: 'ja', game: 'review', parts: [['練習', xp]] });

  it('XP 跨過門檻：段位不變，跳出「晉級賽開放」；已經開放的不再重複提醒', () => {
    start(TIERS[SILVER].min - 10);
    const o = gain(20);
    expect(o.reward.rankUp).toBe(false);
    expect(rankIn(getSave(), 'ja').name).toBe('銅 I');
    expect(modals()).toEqual([{ type: 'promo', lang: 'ja', tier: SILVER }]);
    shown.length = 0;
    gain(20);
    expect(modals()).toEqual([]);
  });

  it('沒過：段位不變，記下這次的 XP，要再拿一點 XP 才能再挑戰', () => {
    start(TIERS[SILVER].min + 30);
    const o = finishPromo({ lang: 'ja', tier: SILVER, stats: stats(11, 14) });
    expect(o.passed).toBe(false);
    expect(o.parts.map(([k]) => k)).toEqual(['參加獎']);
    const s = getSave();
    expect(s.promo.ja).toBe(SILVER - 1);
    expect(s.promoFail.ja).toEqual({ tier: SILVER, xp: s.xp.ja });
    expect(promoState(s, 'ja').wait).toBe(PROMO_RETRY_XP);
    expect(modals()).toEqual([]);
    gain(PROMO_RETRY_XP);
    expect(promoState(getSave(), 'ja').wait).toBe(0);
  });

  it('通過：升上新段位，升段動畫從原本的段位開始，給升段獎勵；沒過的紀錄清掉', () => {
    start(TIERS[SILVER].min + 30);
    finishPromo({ lang: 'ja', tier: SILVER, stats: stats(10, 14) });
    gain(PROMO_RETRY_XP);
    const coins = getSave().coins;
    const o = finishPromo({ lang: 'ja', tier: SILVER, stats: stats(14, 14) });
    expect(o.passed).toBe(true);
    expect(o.perfect).toBe(true);
    expect(o.reward).toMatchObject({ cap0: SILVER - 1, cap1: SILVER, rankUp: true });
    const s = getSave();
    expect(s.promo.ja).toBe(SILVER);
    expect(s.promoFail.ja).toBeUndefined();
    expect(s.stats.promos).toBe(1);
    expect(s.stats.promoPerfect).toBe(1);
    expect(rankIn(s, 'ja').name).toBe('銀 III');
    expect(modals()).toEqual([{ type: 'rank', lang: 'ja', from: (SILVER - 1) * 3 + 2, to: SILVER * 3, coins: 50 }]);
    expect(s.coins).toBeGreaterThanOrEqual(coins + 50);
    // 晉級的成就
    expect(s.ach.promo_1).toBeDefined();
    expect(s.ach.promo_perfect).toBeDefined();
  });

  it('XP 已經夠再上一個段位：通過後停在新段位的 I 階，下一場晉級賽接著開放', () => {
    start(TIERS[GOLD].min + 100);
    finishPromo({ lang: 'ja', tier: SILVER, stats: stats(12, 14) });
    expect(rankIn(getSave(), 'ja')).toMatchObject({ name: '銀 I', promo: GOLD });
    expect(modals().map((m) => m.type)).toEqual(['rank', 'promo']);
  });

  it('同一場已經在別的分頁通過了：照一般練習算，不會再晉級一次', () => {
    start(TIERS[GOLD].min + 100, SILVER);
    const o = finishPromo({ lang: 'ja', tier: SILVER, stats: stats(14, 14) });
    expect(o.first).toBe(false);
    expect(getSave().promo.ja).toBe(SILVER);
    expect(getSave().stats.promos).toBe(0);
  });
});
