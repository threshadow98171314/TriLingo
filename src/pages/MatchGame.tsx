// 配對消消樂：三回合，把單字和意思配成一對消掉，比速度。難度的數字在 core/gameRules.ts。
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Leveled, type Locked, type Play } from '../components/Levels';
import { ResultScreen, type ResultData } from '../components/Result';
import { Tx } from '../components/ui';
import { META } from '../content';
import { LEVEL_INFO, levelKey, type GameLevel } from '../core/gameLevels';
import { MATCH, matchReward, MATCH_ROUNDS } from '../core/gameRules';
import { learnedVocab, UNLOCK } from '../core/progress';
import { shuffle } from '../core/rng';
import { sfx } from '../core/sfx';
import { finishGame, getSave, recordAnswer, useSave } from '../core/store';
import type { LangId } from '../core/types';
import { cx, fmtTime } from '../core/util';
import { matchEx, type MatchEx, type Txt } from '../engine/exercises';
import { pickBoard } from '../engine/likeness';
import { nav } from '../router';
import { Blocked, ctxOf } from './Practice';

/** 困難一回合 8 組、還要混進長得像的字：學過的字要夠多 */
const HARD_WORDS = 24;

interface Card {
  pair: number;
  txt: Txt;
}

function makeRounds(lang: LangId, level: GameLevel): MatchEx['pairs'][] {
  const vocab = learnedVocab(getSave(), lang);
  const { pairs, near } = MATCH[level];
  const used = new Set<string>();
  const rounds: MatchEx['pairs'][] = [];
  for (let r = 0; r < MATCH_ROUNDS; r++) {
    // 先用這一場還沒出現過的字；不夠分三回合時，才從全部的字重新抽
    let board = pickBoard(vocab.filter((i) => !used.has(i.id)), pairs, lang, Math.random, near);
    if (board.length < pairs) board = pickBoard(vocab, pairs, lang, Math.random, near);
    for (const i of board) used.add(i.id);
    const m = matchEx(board, ctxOf(lang));
    if (m) rounds.push(m.pairs);
  }
  return rounds;
}

function Game({ lang, play }: { lang: LangId; play: Play }) {
  const { level } = play;
  // 題目是隨機抽的，要放在 state 裡：重新渲染時才不會換一批
  const [rounds] = useState(() => makeRounds(lang, level));
  const { best } = useSave();
  const fastest = level === 'normal' ? best.match[lang] : best.times[levelKey('match', level, lang)];
  const [round, setRound] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [bad, setBad] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [result, setResult] = useState<ResultData | null>(null);
  const start = useRef(Date.now());
  const wrongIds = useRef(new Set<string>());
  const back = `/l/${lang}/arcade`;

  const pairs = rounds[round];
  const cards = useMemo<Card[]>(
    () => shuffle(pairs.flatMap((p, i) => [{ pair: i, txt: p.a }, { pair: i, txt: p.b }])),
    [pairs],
  );

  useEffect(() => {
    if (result) return;
    const t = setInterval(() => setElapsed((Date.now() - start.current) / 1000), 200);
    return () => clearInterval(t);
  }, [result]);

  const finish = (totalMistakes: number) => {
    const seconds = Math.round((Date.now() - start.current) / 1000);
    const total = rounds.reduce((a, r) => a + r.length, 0);
    const outcome = finishGame({ lang, game: 'match', level, ...matchReward(level, { pairs: total, mistakes: totalMistakes, seconds }), seconds });
    setResult({
      emoji: '🃏',
      headline: totalMistakes === 0 ? '完美配對！' : '配對完成！',
      sub: fastest !== undefined && seconds < fastest ? `比之前最快的 ${fmtTime(fastest)} 還快。` : undefined,
      outcome,
      lines: [
        ['用時', fmtTime(seconds)],
        ['配錯', `${totalMistakes} 次`],
      ],
      back,
      backLabel: '回到遊樂場',
      ...play.end(outcome, '再玩一次'),
    });
  };

  const pick = (i: number) => {
    if (bad.length || matched.includes(i) || result) return;
    if (sel === null || sel === i) {
      sfx.tap();
      setSel(sel === i ? null : i);
      return;
    }
    const a = cards[sel];
    const b = cards[i];
    setSel(null);
    if (a.pair === b.pair) {
      sfx.pop();
      const m = [...matched, sel, i];
      setMatched(m);
      if (m.length < cards.length) return;
      // 這一回合清空了：記錄每個字的對錯，進下一回合或結算
      for (const p of pairs) recordAnswer(p.itemId, !wrongIds.current.has(p.itemId), 'game');
      setTimeout(() => {
        if (round + 1 < rounds.length) {
          setRound(round + 1);
          setMatched([]);
        } else {
          finish(mistakes);
        }
      }, 450);
    } else {
      sfx.wrong();
      wrongIds.current.add(pairs[a.pair].itemId);
      wrongIds.current.add(pairs[b.pair].itemId);
      setMistakes(mistakes + 1);
      setBad([sel, i]);
      setTimeout(() => setBad([]), 450);
    }
  };

  if (result) return <ResultScreen data={result} lang={lang} />;

  return (
    <div className="game-page" style={{ '--lang': META[lang].color } as CSSProperties}>
      <header className="session-top">
        <button type="button" className="icon-btn" aria-label="離開" onClick={() => nav(back)}>
          ✕
        </button>
        <div className="session-progress">
          <small>
            配對消消樂・{LEVEL_INFO[level].name}・第 {round + 1} / {rounds.length} 回合
          </small>
          <div className="bar">
            <i style={{ width: `${((round + matched.length / cards.length) / rounds.length) * 100}%`, background: 'var(--lang)' }} />
          </div>
        </div>
        <div className="combo on">⏱ {fmtTime(elapsed)}</div>
      </header>
      <main className="session-body">
        <p className="ex-label">把單字和意思配成一對{mistakes > 0 && `　配錯 ${mistakes} 次`}</p>
        <div className="match-board" key={round}>
          {cards.map((c, i) => (
            <button
              key={i}
              type="button"
              className={cx('match-card', matched.includes(i) && 'matched', sel === i && 'sel', bad.includes(i) && 'bad')}
              disabled={matched.includes(i)}
              onClick={() => pick(i)}
            >
              <Tx s={c.txt.s} lang={c.txt.lang} />
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}

export function MatchPage({ lang }: { lang: LangId }) {
  const have = learnedVocab(getSave(), lang).length;
  if (have < UNLOCK.match) {
    return (
      <Blocked lang={lang} icon="🃏" title="配對消消樂尚未解鎖" back={`/l/${lang}`}>
        學會 {UNLOCK.match} 個字詞之後就能開始。
      </Blocked>
    );
  }
  const locked: Locked = have < HARD_WORDS ? { hard: `再學會 ${HARD_WORDS - have} 個字詞就能挑戰` } : {};
  return (
    <Leveled
      lang={lang}
      game="match"
      icon="🃏"
      title="配對消消樂"
      rules={[`一共 ${MATCH_ROUNDS} 回合：先點一個字，再點它的意思，配對了就消掉。`, '按下開始就計時：越快、配錯越少，獎勵越多。']}
      locked={locked}
    >
      {(play) => <Game lang={lang} play={play} />}
    </Leveled>
  );
}
