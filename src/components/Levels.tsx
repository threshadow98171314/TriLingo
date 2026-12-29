// 遊樂場的難度：選難度的清單、開始前的畫面，以及「開始 → 遊戲 → 再玩一次／換難度」的流程。
// 規則與獎勵的數字在 core/gameRules.ts。
import { Fragment, useState, type CSSProperties, type ReactNode } from 'react';
import { META } from '../content';
import { GAME_LEVELS, lastLevel, LEVEL_INFO, levelKey, rememberLevel, type GameLevel } from '../core/gameLevels';
import { clearRule, levelNote, maxReward, sumParts, type LevelGame } from '../core/gameRules';
import { sfx } from '../core/sfx';
import { useSave, type Outcome } from '../core/store';
import type { LangId } from '../core/types';
import { cx } from '../core/util';
import { nav } from '../router';
import type { ResultData } from './Result';
import { Coin } from './ui';

/** 還不能選的難度 → 原因（例如學過的字不夠） */
export type Locked = Partial<Record<GameLevel, string>>;

const nextLevel = (l: GameLevel): GameLevel | undefined => GAME_LEVELS[GAME_LEVELS.indexOf(l) + 1];

/** 上次選的難度；不能選的話換成比它簡單的 */
export function startLevel(id: string, lang: LangId, locked: Locked = {}): GameLevel {
  let at = GAME_LEVELS.indexOf(lastLevel(id, lang));
  while (at > 0 && locked[GAME_LEVELS[at]]) at--;
  return GAME_LEVELS[at];
}

/** 三個難度：各自的規則、最多拿多少、過關幾次 */
function LevelPick({
  game,
  id = game,
  lang,
  value,
  note,
  locked = {},
  onChange,
}: {
  game: LevelGame;
  /** 過關紀錄的名字（專屬特訓是特訓的 id） */
  id?: string;
  lang: LangId;
  value: GameLevel;
  note: (l: GameLevel) => string;
  locked?: Locked;
  onChange: (l: GameLevel) => void;
}) {
  const { clears } = useSave().best;
  return (
    <div className="levels" role="radiogroup" aria-label="難度">
      {GAME_LEVELS.map((l) => {
        const max = maxReward(game, l, lang);
        const cleared = clears[levelKey(id, l, lang)] ?? 0;
        return (
          <button key={l} type="button" role="radio" aria-checked={value === l} disabled={!!locked[l]} className={cx('game-level', value === l && 'on')} onClick={() => onChange(l)}>
            <span className="game-level-icon" aria-hidden>
              {locked[l] ? '🔒' : LEVEL_INFO[l].icon}
            </span>
            <span className="game-level-main">
              <b>
                {LEVEL_INFO[l].name}
                {cleared > 0 && <small className="game-level-done">✓ 過關 {cleared} 次</small>}
              </b>
              <small>{locked[l] ?? note(l)}</small>
            </span>
            <span className="game-level-gain">
              <small>最多</small>
              <b>{sumParts(max.parts)} XP</b>
              {max.coins > 0 && <Coin n={`+${max.coins}`} />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** 遊戲拿到的東西：這一場的難度，和結算畫面的「再玩一次」「換難度」 */
export interface Play {
  level: GameLevel;
  end: (o: Outcome, again: string) => Pick<ResultData, 'again' | 'menu' | 'goal'>;
}

/** 自己畫開始畫面的遊戲（對戰、牌桌）拿到的東西 */
export interface StartUi {
  /** 選難度的清單和過關條件 */
  pick: ReactNode;
  /** 開始；可以指定難度（卡牌對決接著玩上次的冒險） */
  begin: (level?: GameLevel) => void;
}

/**
 * 有難度的遊戲共用的流程：開始畫面（規則、選難度）→ 遊戲 → 結算。
 * 「再玩一次」直接用同樣的難度再開一場；「換難度」回到開始畫面，過關的話先幫忙選好下一個難度。
 * 開始畫面給 icon、title、rules 就有共用的樣子；想自己畫就給 screen。
 */
export function Leveled({
  lang,
  game,
  id = game,
  icon,
  title,
  rules = [],
  note = (l) => levelNote(game, l, lang),
  locked = {},
  intro,
  screen,
  children,
}: {
  lang: LangId;
  game: LevelGame;
  id?: string;
  icon?: ReactNode;
  title?: string;
  rules?: ReactNode[];
  /** 每個難度的說明（預設用 levelNote） */
  note?: (l: GameLevel) => string;
  locked?: Locked;
  /** 規則和難度中間的其他選項（專屬特訓的出題範圍） */
  intro?: ReactNode;
  screen?: (ui: StartUi) => ReactNode;
  children: (play: Play) => ReactNode;
}) {
  const [level, setLevel] = useState(() => startLevel(id, lang, locked));
  /** 第幾場；0＝還在開始畫面 */
  const [run, setRun] = useState(0);
  const [count, setCount] = useState(0);

  const start = (l: GameLevel = level) => {
    sfx.pop();
    rememberLevel(id, lang, l);
    setLevel(l);
    setCount(count + 1);
    setRun(count + 1);
  };

  if (run) {
    const play: Play = {
      level,
      end: (o, again) => {
        const up = nextLevel(level);
        const harder = !!o.clear && !!up && !locked[up];
        return {
          again: { label: again, run: () => start() },
          menu: {
            label: harder ? `挑戰「${LEVEL_INFO[up].name}」${LEVEL_INFO[up].icon}` : '換難度',
            run: () => {
              if (harder) setLevel(up);
              setRun(0);
            },
          },
          goal: clearRule(game, level),
        };
      },
    };
    return <Fragment key={run}>{children(play)}</Fragment>;
  }

  const pick = (
    <>
      <LevelPick game={game} id={id} lang={lang} value={level} note={note} locked={locked} onChange={setLevel} />
      <p className="levels-goal">過關條件：{clearRule(game, level)}</p>
    </>
  );
  if (screen) return screen({ pick, begin: start });

  return (
    <div className="game-page" style={{ '--lang': META[lang].color } as CSSProperties}>
      <header className="session-top">
        <button type="button" className="icon-btn" aria-label="離開" onClick={() => nav(`/l/${lang}/arcade`)}>
          ✕
        </button>
        <div className="session-progress">
          <small>{title}</small>
        </div>
      </header>
      <main className="session-body">
        <div className="blitz-ready card">
          <div className="empty-icon" aria-hidden>
            {icon}
          </div>
          <h1>{title}</h1>
          <ul>
            {rules.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
          {intro}
          {pick}
          <button type="button" className="btn primary wide" autoFocus onClick={() => start()}>
            開始！
          </button>
        </div>
      </main>
    </div>
  );
}
