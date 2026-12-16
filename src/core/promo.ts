// 段位晉級賽：XP 夠升上新的段位（例如銅 → 銀）時，要先通過一場綜合測驗才升段。
// 題目從這個語言學過的字出，每個單元輪流抽，學過的範圍都考得到；答對 PROMO_PASS 以上就晉級。
// 沒過的話段位不會掉，XP 也照樣累積；再拿 PROMO_RETRY_XP（上一堂課或做一次複習）就能再挑戰。
// 段位的計算在 ranks.ts（rankIn），晉級的紀錄在存檔的 promo、promoFail。
import { shuffle, type Rng } from './rng';
import { rankIn } from './ranks';
import type { Save } from './save';
import type { LangId } from './types';

/** 及格門檻：答對率 */
export const PROMO_PASS = 0.8;
/** 沒過的話，再拿多少 XP 才能再挑戰 */
export const PROMO_RETRY_XP = 20;

/** 晉級賽的題數：段位越高題目越多（銅 12 題、銀 14 題…鑽石以上 20 題） */
export const promoSize = (tier: number): number => Math.min(20, 10 + 2 * tier);

/** n 題至少要答對幾題 */
export const promoNeed = (n: number): number => Math.ceil(n * PROMO_PASS - 1e-9);

export interface PromoState {
  /** 要晉級到的段位（TIERS 的 index）；現在沒有晉級賽為 null */
  tier: number | null;
  /** 還要再拿多少 XP 才能再挑戰（0 = 現在就能挑戰） */
  wait: number;
}

/** 某個語言現在有沒有晉級賽可以打、能不能馬上打 */
export function promoState(s: Save, lang: LangId): PromoState {
  const r = rankIn(s, lang);
  if (r.promo === null) return { tier: null, wait: 0 };
  const f = s.promoFail[lang];
  const wait = f && f.tier === r.promo ? Math.max(0, f.xp + PROMO_RETRY_XP - s.xp[lang]) : 0;
  return { tier: r.promo, wait };
}

/**
 * 抽題：groups 是依單元分好的學過的項目。每個單元輪流抽一個，抽完一輪再抽第二輪，
 * 學過的範圍都考得到，不會集中在某一個單元；單字、短句夠多時不考單一字母（五十音、韓文字母）。
 */
export function pickPromo<T extends { kind: string }>(groups: T[][], n: number, rng: Rng = Math.random): T[] {
  const words = groups.reduce((a, g) => a + g.filter((i) => i.kind !== 'char').length, 0);
  const pools = shuffle(
    groups.map((g) => shuffle(words >= n ? g.filter((i) => i.kind !== 'char') : g, rng)).filter((g) => g.length > 0),
    rng,
  );
  const out: T[] = [];
  for (let round = 0; out.length < n; round++) {
    let added = false;
    for (const g of pools) {
      if (round >= g.length) continue;
      out.push(g[round]);
      added = true;
      if (out.length >= n) break;
    }
    if (!added) break;
  }
  return out;
}
