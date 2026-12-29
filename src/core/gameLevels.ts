// 遊樂場的難度：每個遊戲都有簡單、普通、困難三種。
// 這個檔案只放主程式也用得到的部分（名稱、過關紀錄、上次選的難度）；
// 規則和獎勵的數字在 gameRules.ts，玩遊戲時才下載。
import type { LangId } from './types';

export type GameLevel = 'easy' | 'normal' | 'hard';
export const GAME_LEVELS: readonly GameLevel[] = ['easy', 'normal', 'hard'];
export const LEVEL_INFO: Record<GameLevel, { name: string; icon: string }> = {
  easy: { name: '簡單', icon: '🌱' },
  normal: { name: '普通', icon: '⭐' },
  hard: { name: '困難', icon: '🔥' },
};

// ───────── 過關紀錄（存檔的 best.clears、best.times） ─────────

/** 過關次數、最短時間的 key；專屬特訓傳特訓的 id（例如 conj.hard.ja） */
export const levelKey = (game: string, level: GameLevel, lang: LangId) => `${game}.${level}.${lang}`;

type Clears = Record<string, number>;
const isHard = (key: string) => key.split('.')[1] === 'hard';

/** 過關過的最高難度（一次都還沒過關是 undefined） */
export const topClear = (c: Clears, game: string, lang: LangId): GameLevel | undefined => [...GAME_LEVELS].reverse().find((l) => c[levelKey(game, l, lang)] > 0);

/** 困難難度一共過關幾次（三種語言合計） */
export const hardClears = (c: Clears): number => Object.entries(c).reduce((a, [k, n]) => a + (isHard(k) ? n : 0), 0);
/** 在困難難度過關過的遊戲有幾種 */
export const hardGames = (c: Clears): number => new Set(Object.keys(c).filter((k) => c[k] > 0 && isHard(k)).map((k) => k.split('.')[0])).size;

// ───────── 上次選的難度 ─────────
// 只記在這台裝置，分遊戲、分語言記（英文玩困難、韓文玩簡單很正常）。

const KEY = 'trilingo.levels.v1';

function readAll(): Record<string, GameLevel> {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return v && typeof v === 'object' ? (v as Record<string, GameLevel>) : {};
  } catch {
    return {};
  }
}

export function lastLevel(game: string, lang: LangId): GameLevel {
  const v = readAll()[`${game}.${lang}`];
  return GAME_LEVELS.includes(v) ? v : 'normal';
}

export function rememberLevel(game: string, lang: LangId, level: GameLevel) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...readAll(), [`${game}.${lang}`]: level }));
  } catch {
    /* 無痕模式：下次從普通開始 */
  }
}
