// 遊樂場的規則和獎勵：越難獎勵越多。時間、牌數、機會、XP、金幣的數字都集中在這裡；
// tests/levels.test.ts 會檢查每個遊戲都是越難拿越多。難度的名稱、過關紀錄在 gameLevels.ts。
//
// 獎勵的算法，每個遊戲都一樣：
// - 簡單：XP 打 7 折。
// - 普通：基本的 XP；過關（各遊戲的條件不同，見 clearRule）送金幣。
// - 困難：題目比較多、比較難；過關時整場的 XP ×1.5，金幣也比較多。沒過關就照基本的算，不會吃虧。
// 算分數的遊戲（限時快答、真假快判、專屬特訓）把難度直接算進每題的分數：7／10／15 分。
import type { GameLevel } from './gameLevels';
import type { Part } from './store';
import type { LangId } from './types';
import { clamp } from './util';

type PerLevel<T> = Record<GameLevel, T>;

/** 有難度可以選的遊戲（過關紀錄用這個名字；專屬特訓用特訓的 id） */
export type LevelGame =
  | 'blitz'
  | 'truefalse'
  | 'match'
  | 'memory'
  | 'kana'
  | 'pics'
  | 'sort'
  | 'listen'
  | 'typing'
  | 'drill'
  | 'wordle'
  | 'crossword'
  | 'chain'
  | 'sevens'
  | 'bigtwo'
  | 'duel';

export interface GameReward {
  parts: Part[];
  /** 過關送的金幣（沒過關是 0） */
  coins: number;
  /** 過關了沒：金幣、困難加成、過關紀錄都看這個 */
  clear: boolean;
}

export const sumParts = (parts: Part[]) => parts.reduce((a, p) => a + p[1], 0);

const XP_MULT: PerLevel<number> = { easy: 0.7, normal: 1, hard: 1.5 };

/** 照難度調整 XP；bonus＝有沒有困難加成（預設：過關才有） */
function settle(level: GameLevel, parts: Part[], clear: boolean, coins: PerLevel<number>, bonus = clear): GameReward {
  const c = clear ? coins[level] : 0;
  const real = parts.filter((p) => p[1] > 0);
  if (!real.length) return { parts: [['參加獎', 2]], coins: 0, clear: false };
  if (level === 'easy') return { parts: real.map(([l, x]) => [l, Math.max(1, Math.round(x * XP_MULT.easy))]), coins: c, clear };
  if (level === 'hard' && bonus) return { parts: [...real, ['困難加成 ×1.5', Math.round(sumParts(real) * (XP_MULT.hard - 1))]], coins: c, clear };
  return { parts: real, coins: c, clear };
}

// ───────── 算分數的遊戲 ─────────

/** 每答對一題的基本分數 */
export const POINTS: PerLevel<number> = { easy: 7, normal: 10, hard: 15 };
/** 連擊倍率：每 3 連擊加 0.5 倍，最高 3 倍 */
export const comboMult = (combo: number) => 1 + Math.min(4, Math.floor(combo / 3)) * 0.5;

const QUICK_COINS: PerLevel<number> = { easy: 0, normal: 3, hard: 8 };

/** 限時快答：選項幾個錯的、要不要挑長得像的、答錯扣幾秒 */
export const BLITZ: PerLevel<{ wrong: number; near: boolean; penalty: number; cap: number }> = {
  easy: { wrong: 2, near: false, penalty: 2, cap: 28 },
  normal: { wrong: 3, near: false, penalty: 3, cap: 40 },
  hard: { wrong: 3, near: true, penalty: 5, cap: 60 },
};
export const BLITZ_SECONDS = 60;
/** 一分鐘的報酬和一堂短課差不多：普通難度 300 分約 20 XP */
export function blitzReward(level: GameLevel, r: { score: number; right: number; total: number }): GameReward {
  const clear = r.right >= 10 && r.right / Math.max(1, r.total) >= 0.8;
  return { parts: [['限時快答', clamp(Math.round(r.score / 15), 5, BLITZ[level].cap)]], coins: clear ? QUICK_COINS[level] : 0, clear };
}

/** 真假快判：錯的意思從哪裡挑、判斷錯扣幾秒 */
export const TRUEFALSE: PerLevel<{ from: 'any' | 'unit' | 'near'; penalty: number; cap: number }> = {
  easy: { from: 'any', penalty: 2, cap: 25 },
  normal: { from: 'unit', penalty: 3, cap: 35 },
  hard: { from: 'near', penalty: 5, cap: 52 },
};
export const TRUEFALSE_SECONDS = 45;
export function truefalseReward(level: GameLevel, r: { score: number; right: number; total: number }): GameReward {
  const clear = r.right >= 12 && r.right / Math.max(1, r.total) >= 0.85;
  return { parts: [['真假快判', clamp(Math.round(r.score / 15), 5, TRUEFALSE[level].cap)]], coins: clear ? QUICK_COINS[level] : 0, clear };
}

/**
 * 專屬特訓：選項幾個錯的、每題幾秒（0＝不限時）。
 * 拼字蜜蜂是打字題：看單字的長度（letters）、打錯能不能再試一次（tries）、每題幾秒（typeSeconds）。
 */
export const DRILL: PerLevel<{ wrong: number; seconds: number; letters: [min: number, max: number]; tries: 1 | 2; typeSeconds: number; cap: number; perfect: number }> = {
  easy: { wrong: 2, seconds: 0, letters: [4, 5], tries: 2, typeSeconds: 0, cap: 18, perfect: 3 },
  normal: { wrong: 3, seconds: 0, letters: [4, 12], tries: 2, typeSeconds: 0, cap: 25, perfect: 5 },
  hard: { wrong: 3, seconds: 8, letters: [7, 12], tries: 1, typeSeconds: 25, cap: 38, perfect: 8 },
};
export function drillReward(level: GameLevel, title: string, r: { score: number; right: number; total: number }): GameReward {
  const clear = r.total > 0 && r.right / r.total >= 0.8;
  const parts: Part[] = [[title, clamp(Math.round(r.score / 10), 3, DRILL[level].cap)]];
  if (r.total > 0 && r.right === r.total) parts.push(['全對獎勵', DRILL[level].perfect]);
  return { parts, coins: clear ? QUICK_COINS[level] : 0, clear };
}

// ───────── 牌面遊戲 ─────────

/** 配對消消樂：三回合，每回合幾組；困難會混進長得像的字 */
export const MATCH: PerLevel<{ pairs: number; near: boolean }> = {
  easy: { pairs: 4, near: false },
  normal: { pairs: 6, near: false },
  hard: { pairs: 8, near: true },
};
export const MATCH_ROUNDS = 3;
/** pairs：三回合一共幾組。18 組（普通）10 XP，平均一組 2.5 秒以內是最快的一級 */
export function matchReward(level: GameLevel, r: { pairs: number; mistakes: number; seconds: number }): GameReward {
  const per = r.seconds / Math.max(1, r.pairs);
  const parts: Part[] = [
    ['完成配對', Math.round((r.pairs * 10) / 18)],
    ['零失誤', r.mistakes === 0 ? 5 : 0],
    ['速度獎勵', per <= 2.5 ? 5 : per <= 4.2 ? 3 : 0],
  ];
  return settle(level, parts, r.mistakes <= 3, QUICK_COINS);
}

/** 記憶翻牌、假名對對碰：幾組牌；peek：開始前先看幾秒 */
export const MEMORY: PerLevel<{ pairs: number; peek: number; near: boolean }> = {
  easy: { pairs: 4, peek: 3, near: false },
  normal: { pairs: 6, peek: 0, near: false },
  hard: { pairs: 10, peek: 0, near: true },
};
/** 翻幾次以內算過關 */
export const memoryPar = (pairs: number) => Math.ceil(pairs * 2.5);
export function memoryReward(level: GameLevel, title: string, r: { pairs: number; moves: number }): GameReward {
  const parts: Part[] = [
    [title, Math.round((r.pairs * 10) / 6)],
    ['步數獎勵', clamp(r.pairs * 2 + 4 - r.moves, 0, r.pairs + 4)],
  ];
  return settle(level, parts, r.moves <= memoryPar(r.pairs), { easy: 0, normal: 3, hard: 10 });
}

/** 分類大挑戰：三回合各分成幾類（每類 3 個字） */
export const SORT: PerLevel<{ groups: [number, number, number] }> = {
  easy: { groups: [2, 2, 2] },
  normal: { groups: [2, 2, 3] },
  hard: { groups: [3, 3, 4] },
};
export function sortReward(level: GameLevel, r: { right: number; total: number }): GameReward {
  const clear = r.total > 0 && r.right / r.total >= 0.9;
  return settle(level, [['完成分類大挑戰', 5], ['分對的字', r.right]], clear, { easy: 0, normal: 4, hard: 10 });
}

// ───────── 一題一題作答的遊戲（答對八成過關） ─────────

const mostly = (r: { correct: number; total: number }) => r.total > 0 && r.correct / r.total >= 0.8;

/** 看圖猜字。困難是看圖拼出單字，比選答案花時間，所以每題多一點 */
export function picsReward(level: GameLevel, r: { correct: number; total: number }): GameReward {
  const parts: Part[] = [['完成看圖猜字', 5], [level === 'hard' ? '答對的題數 ×2' : '答對題數', r.correct * (level === 'hard' ? 2 : 1)]];
  return settle(level, parts, mostly(r), { easy: 0, normal: 3, hard: 10 });
}

/** 聽力特訓：考句子的比例、語速、可以重播幾次（-1＝不限）、選項幾個錯的、要不要挑聽起來像的 */
export const LISTEN: PerLevel<{ sentences: number; rate: number; replays: number; wrong: number; near: boolean }> = {
  easy: { sentences: 0, rate: 0.8, replays: -1, wrong: 2, near: false },
  normal: { sentences: 0.45, rate: 1, replays: -1, wrong: 3, near: false },
  hard: { sentences: 0.8, rate: 1.15, replays: 1, wrong: 3, near: true },
};
export function listenReward(level: GameLevel, r: { correct: number; total: number }): GameReward {
  return settle(level, [['完成聽力特訓', 5], ['聽懂的題數 ×2', r.correct * 2]], mostly(r), QUICK_COINS);
}

/** 打字特訓：聽打的比例、答案的長度（日文算假名、韓文算字）、是不是沒有提示也沒有第二次機會 */
export const TYPING: PerLevel<{ listen: number; len: Record<'ja' | 'ko', [min: number, max: number]>; strict: boolean }> = {
  easy: { listen: 0, len: { ja: [1, 3], ko: [1, 2] }, strict: false },
  normal: { listen: 0.5, len: { ja: [1, 99], ko: [1, 99] }, strict: false },
  hard: { listen: 1, len: { ja: [4, 12], ko: [3, 10] }, strict: true },
};
export function typingReward(level: GameLevel, r: { correct: number; total: number }): GameReward {
  const n = level === 'hard' ? 3 : 2;
  return settle(level, [['完成打字特訓', 5], [`打對的題數 ×${n}`, r.correct * n]], mostly(r), { easy: 0, normal: 3, hard: 10 });
}

/** 真人聽寫沒有另外的難度：句子越長，每句的 XP 越多（1 短句、2 中等、3 長句；0 是全部混著聽） */
export const DICT_XP: Record<1 | 2 | 3, number> = { 1: 2, 2: 3, 3: 5 };
/** 平均正確率要到多少才有金幣 */
export const DICT_CLEAR = 0.9;
const DICT_COINS: Record<0 | 1 | 2 | 3, number> = { 0: 3, 1: 0, 2: 3, 3: 10 };
export function dictationReward(level: 0 | 1 | 2 | 3, title: string, items: { level: 1 | 2 | 3; score: number }[]): GameReward {
  const avg = items.reduce((a, x) => a + x.score, 0) / Math.max(1, items.length);
  const clear = items.length >= 5 && avg >= DICT_CLEAR;
  const xp = items.reduce((a, x) => a + Math.round(x.score * DICT_XP[x.level]), 0);
  return { parts: ([[title, 5], ['聽對的句子', xp]] as Part[]).filter((p) => p[1] > 0), coins: clear ? DICT_COINS[level] : 0, clear };
}

// ───────── 猜詞、填字 ─────────

/** 猜詞：幾次機會；meaning：一開始就給中文意思；hint：猜到一半可以看意思 */
export const WORDLE: PerLevel<{ tries: number; meaning: boolean; hint: boolean }> = {
  easy: { tries: 8, meaning: true, hint: false },
  normal: { tries: 6, meaning: false, hint: true },
  hard: { tries: 5, meaning: false, hint: false },
};
/** 越早猜中越多；看過提示少一點 */
export function wordleReward(level: GameLevel, r: { guesses: number; solved: boolean; hinted: boolean }): GameReward {
  if (!r.solved) return settle(level, [['挑戰猜詞', 3]], false, QUICK_COINS);
  const xp = 8 + Math.max(0, 6 - r.guesses) * 3 - (r.hinted ? 4 : 0);
  return settle(level, [['猜中', xp]], true, { easy: 0, normal: 3, hard: 10 });
}

/** 填字：放幾個字、盤面大小、幾次免費提示、填錯的格子要不要標出來 */
export const CROSSWORD: PerLevel<{ hints: number; showWrong: boolean; size: Record<LangId, { target: number; maxRows: number; maxCols: number }> }> = {
  easy: {
    hints: 5,
    showWrong: true,
    size: { en: { target: 5, maxRows: 10, maxCols: 10 }, ja: { target: 5, maxRows: 8, maxCols: 8 }, ko: { target: 4, maxRows: 7, maxCols: 7 } },
  },
  normal: {
    hints: 3,
    showWrong: true,
    size: { en: { target: 8, maxRows: 12, maxCols: 11 }, ja: { target: 7, maxRows: 10, maxCols: 9 }, ko: { target: 6, maxRows: 9, maxCols: 8 } },
  },
  hard: {
    hints: 0,
    showWrong: false,
    size: { en: { target: 12, maxRows: 15, maxCols: 11 }, ja: { target: 11, maxRows: 13, maxCols: 9 }, ko: { target: 9, maxRows: 12, maxCols: 8 } },
  },
};
/** clean：自己解開的字；helped：靠提示解開的字；done：沒有看答案、整個盤面完成 */
export function crosswordReward(level: GameLevel, r: { clean: number; helped: number; done: boolean }): GameReward {
  const parts: Part[] = [
    [`自己解開 ${r.clean} 個字`, r.clean * 4],
    [`靠提示解開 ${r.helped} 個字`, r.helped * 2],
    ['完成盤面', r.done ? 10 : 0],
  ];
  return settle(level, parts, r.done && r.clean >= r.helped, { easy: 0, normal: 5, hard: 15 });
}

// ───────── 對戰與牌桌 ─────────
// 電腦怎麼出牌、怎麼接字寫在 engine/（sevens、bigtwo、chain）；這裡只有數字。

/** 排七、大老二：出牌前的答題秒數 */
export const TABLE_SECONDS: PerLevel<number> = { easy: 20, normal: 15, hard: 10 };

/** 接龍：你有幾條命（電腦的在下面，照難度） */
export const CHAIN_LIVES = 3;
/**
 * 接龍：每回合幾秒；可以看幾次提示（-1＝不限）；電腦有幾條命（只有一條的話，說出一個罕見的結尾就贏了，太容易）。
 * 電腦認得的字：你學過的字的 know 比例，再加上前 stages 個關卡裡隨機 extra 個。extra 是固定的字數，課程再加多少單字都不會變難。
 * help：電腦優先挑「你學過的字裡至少有幾個能接」的字；hardest：只從最難接的前幾成裡挑（1＝隨便挑）。
 */
export const CHAIN: PerLevel<{ seconds: number; hints: number; lives: number; stages: number; know: number; extra: number; help: number; hardest: number }> = {
  easy: { seconds: 45, hints: -1, lives: 2, stages: 3, know: 0.5, extra: 400, help: 2, hardest: 1 },
  normal: { seconds: 30, hints: -1, lives: 2, stages: 4, know: 0.8, extra: 1200, help: 1, hardest: 1 },
  hard: { seconds: 20, hints: 3, lives: 3, stages: 99, know: 1, extra: 2500, help: 1, hardest: 0.4 },
};

/** 卡牌對決：開始的生命、答題秒數、怪物的生命倍率、怪物每次攻擊多幾點、答錯時的威力（後面是帶著御守的） */
export const DUEL: PerLevel<{ hp: number; seconds: number; foe: number; bonus: number; miss: [number, number] }> = {
  easy: { hp: 75, seconds: 16, foe: 0.85, bonus: 0, miss: [0.5, 0.75] },
  normal: { hp: 65, seconds: 12, foe: 1, bonus: 0, miss: [0.5, 0.75] },
  hard: { hp: 55, seconds: 8, foe: 1.2, bonus: 1, miss: [0, 0.5] },
};

const place = (rank: number) => `第 ${rank + 1} 名`;

/** 排七：答對出牌的題數＋名次（rank 0＝第一名）。困難拿到前兩名就有加成 */
export function sevensReward(level: GameLevel, r: { rank: number; correct: number }): GameReward {
  return settle(level, [['答對出牌', r.correct], [place(r.rank), [15, 8, 4, 2][r.rank]]], r.rank === 0, { easy: 10, normal: 15, hard: 30 }, r.rank <= 1);
}

export function bigtwoReward(level: GameLevel, r: { rank: number; correct: number }): GameReward {
  return settle(level, [['答對出牌', r.correct], [place(r.rank), [20, 10, 5, 2][r.rank]]], r.rank === 0, { easy: 15, normal: 20, hard: 40 }, r.rank <= 1);
}

export function chainReward(level: GameLevel, r: { words: number; win: boolean }): GameReward {
  return settle(level, [['接出的字', Math.min(40, r.words * 2)], ['贏了電腦', r.win ? 20 : 0]], r.win, { easy: 5, normal: 10, hard: 20 });
}

/** 單字卡牌對決：沒通關也有金幣（走得越遠越多） */
export function duelReward(level: GameLevel, r: { floors: number; correct: number; elites: number; win: boolean }): GameReward {
  const out = settle(
    level,
    [
      ['抵達的層數', r.floors * 3],
      ['答對題數', Math.min(60, Math.floor(r.correct / 2))],
      ['擊敗精英', r.elites * 5],
      ['打倒大魔王', r.win ? 30 : 0],
    ],
    r.win,
    { easy: 15, normal: 30, hard: 60 },
  );
  const per = { easy: [1, 3], normal: [2, 5], hard: [3, 8] }[level];
  return { ...out, coins: out.coins + r.floors * per[0] + r.elites * per[1] };
}

// ───────── 開始畫面上的說明 ─────────

const span = (groups: readonly number[]) => (Math.min(...groups) === Math.max(...groups) ? `${groups[0]}` : `${Math.min(...groups)}～${Math.max(...groups)}`);

/** 選難度時每一列的說明：數字都從上面的表來。拼字蜜蜂傳 'spell' */
export function levelNote(game: LevelGame | 'spell', level: GameLevel, lang: LangId): string {
  switch (game) {
    case 'blitz': {
      const b = BLITZ[level];
      return `${b.wrong + 1} 個選項${b.near ? '，專挑長得像的字' : ''}；答錯扣 ${b.penalty} 秒`;
    }
    case 'truefalse': {
      const t = TRUEFALSE[level];
      const from = { any: '錯的意思差很多', unit: '錯的意思來自同一個單元', near: '錯的意思來自長得像的字' }[t.from];
      return `${from}；判斷錯扣 ${t.penalty} 秒`;
    }
    case 'drill': {
      const d = DRILL[level];
      return `${d.wrong + 1} 個選項，${d.seconds ? `每題 ${d.seconds} 秒` : '不限時'}`;
    }
    case 'spell': {
      const d = DRILL[level];
      const len = { easy: `${d.letters[1]} 個字母以內的字`, normal: '長短都有', hard: `${d.letters[0]} 個字母以上的字` }[level];
      return `${len}，${d.tries > 1 ? '拼錯可以再試一次' : `每題 ${d.typeSeconds} 秒，只能拼一次`}`;
    }
    case 'match':
      return `每回合 ${MATCH[level].pairs} 組${MATCH[level].near ? '，混進長得像的字' : ''}`;
    case 'memory':
    case 'kana': {
      const m = MEMORY[level];
      return `${m.pairs * 2} 張牌${m.peek ? `，開始前先看 ${m.peek} 秒` : ''}${m.near ? `，混進長得像的${game === 'kana' ? '假名' : '字'}` : ''}`;
    }
    case 'sort':
      return `每回合分成 ${span(SORT[level].groups)} 類`;
    case 'pics':
      return { easy: '3 個選項', normal: '4 個選項', hard: '看圖，把單字拼出來' }[level];
    case 'listen': {
      const l = LISTEN[level];
      return { easy: `只考單字，唸慢一點，${l.wrong + 1} 個選項`, normal: '單字和句子混著考', hard: `多半是句子，唸得比較快，只能重播 ${l.replays} 次` }[level];
    }
    case 'typing': {
      const [min, max] = TYPING[level].len[lang === 'ko' ? 'ko' : 'ja'];
      const unit = lang === 'ko' ? '個字' : '個假名';
      return { easy: `看中文打，${max} ${unit}以內`, normal: '看中文打、聽發音打輪流出', hard: `聽發音打 ${min} ${unit}以上的字，沒有提示、只能打一次` }[level];
    }
    case 'wordle': {
      const w = WORDLE[level];
      return `${w.tries} 次機會，${w.meaning ? '一開始就給中文意思' : w.hint ? '卡住可以看中文意思' : '沒有提示'}`;
    }
    case 'crossword': {
      const c = CROSSWORD[level];
      return `${c.size[lang].target} 個字，${c.hints ? `${c.hints} 次免費提示` : '提示都要花金幣'}${c.showWrong ? '' : '，填錯不會標出來'}`;
    }
    case 'chain': {
      const c = CHAIN[level];
      const know = { easy: '認得的字很少，會挑你接得下去的', normal: '認得不少字', hard: '認得很多字，專挑難接的給你' }[level];
      return `電腦 ${c.lives} 條命，${know}；每回合 ${c.seconds} 秒${c.hints < 0 ? '' : `，提示 ${c.hints} 次`}`;
    }
    case 'sevens':
      return `${{ easy: '電腦隨便出牌', normal: '電腦會留牌卡人', hard: '電腦很會卡牌' }[level]}；答題 ${TABLE_SECONDS[level]} 秒`;
    case 'bigtwo':
      return `${{ easy: '電腦常常亂出、會放水', normal: '電腦會留大牌、不拆對子', hard: '電腦會先出五張，有人快出完就用大牌擋' }[level]}；答題 ${TABLE_SECONDS[level]} 秒`;
    case 'duel': {
      const d = DUEL[level];
      return `生命 ${d.hp}，答題 ${d.seconds} 秒${{ easy: '，怪物比較弱', normal: '', hard: '；怪物更強，答錯直接失手' }[level]}`;
    }
  }
}

/** 過關條件 */
export function clearRule(game: LevelGame, level: GameLevel): string {
  switch (game) {
    case 'blitz':
      return '答對 10 題以上，而且答對率八成以上';
    case 'truefalse':
      return '判斷對 12 題以上，而且正確率 85% 以上';
    case 'match':
      return '三回合合計配錯 3 次以內';
    case 'memory':
    case 'kana':
      return `翻牌 ${memoryPar(MEMORY[level].pairs)} 次以內全部配完`;
    case 'sort':
      return '分對九成以上';
    case 'wordle':
      return '在次數內猜中';
    case 'crossword':
      return '完成盤面，而且至少一半的字沒用提示';
    case 'chain':
      return '贏過電腦';
    case 'sevens':
    case 'bigtwo':
      return '拿到第一名';
    case 'duel':
      return '打倒第 10 層的大魔王';
    default:
      return '答對八成以上';
  }
}

/** 每個遊戲全部答對、表現最好時的獎勵 */
export function maxReward(game: LevelGame, level: GameLevel, lang: LangId): GameReward {
  const ten = { correct: 10, total: 10 };
  const lots = { score: 1e6, right: 99, total: 99 };
  switch (game) {
    case 'blitz':
      return blitzReward(level, lots);
    case 'truefalse':
      return truefalseReward(level, lots);
    case 'drill':
      return drillReward(level, '特訓', lots);
    case 'match':
      return matchReward(level, { pairs: MATCH[level].pairs * MATCH_ROUNDS, mistakes: 0, seconds: 1 });
    case 'memory':
    case 'kana':
      return memoryReward(level, '翻牌', { pairs: MEMORY[level].pairs, moves: MEMORY[level].pairs });
    case 'sort': {
      const n = SORT[level].groups.reduce((a, b) => a + b, 0) * 3;
      return sortReward(level, { right: n, total: n });
    }
    case 'pics':
      return picsReward(level, ten);
    case 'listen':
      return listenReward(level, ten);
    case 'typing':
      return typingReward(level, ten);
    case 'wordle':
      return wordleReward(level, { guesses: 1, solved: true, hinted: false });
    case 'crossword':
      return crosswordReward(level, { clean: CROSSWORD[level].size[lang].target, helped: 0, done: true });
    case 'chain':
      return chainReward(level, { words: 20, win: true });
    case 'sevens':
      return sevensReward(level, { rank: 0, correct: 13 });
    case 'bigtwo':
      return bigtwoReward(level, { rank: 0, correct: 13 });
    case 'duel':
      return duelReward(level, { floors: 10, correct: 120, elites: 3, win: true });
  }
}
