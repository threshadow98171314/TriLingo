// 記憶翻牌：蓋著的牌一次翻兩張，把「字」和「意思」配成一對。難度的數字在 core/gameRules.ts。
// 日文另有「假名對對碰」：把平假名和對應的片假名配成一對。
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Leveled, type Locked, type Play } from '../components/Levels';
import { ResultScreen, type ResultData } from '../components/Result';
import { Tx } from '../components/ui';
import { META } from '../content';
import { fx } from '../core/fx';
import { LEVEL_INFO, levelKey, type GameLevel } from '../core/gameLevels';
import { MEMORY, memoryPar, memoryReward } from '../core/gameRules';
import { learnedItems, learnedVocab, UNLOCK } from '../core/progress';
import { shuffle } from '../core/rng';
import { sfx } from '../core/sfx';
import { finishGame, getSave, recordAnswer, useSave } from '../core/store';
import type { LangId } from '../core/types';
import { cx, fmtTime } from '../core/util';
import { backOf, front, isVocab } from '../engine/exercises';
import { kanaPairs, toKatakana } from '../engine/furigana';
import { pickBoard, pickKana } from '../engine/likeness';
import { nav } from '../router';
import { Blocked } from './Practice';

/** 困難 10 組、還要混進長得像的字（假名）：學過的要夠多 */
const HARD_WORDS = 20;
const HARD_KANA = 15;

interface Card {
  key: number;
  pair: number;
  text: string;
  lang: LangId | 'zh';
  /** 單字模式：配對成功時記進熟練度 */
  itemId?: string;
}

/** 學過的假名（平假名） */
const kanaOf = (lang: LangId) => kanaPairs(learnedItems(getSave(), lang).filter(isVocab));

function makeCards(lang: LangId, kana: boolean, level: GameLevel): Card[] {
  const { pairs, near } = MEMORY[level];
  if (kana) {
    return shuffle(
      pickKana(kanaOf(lang), pairs, Math.random, near).flatMap((h, i) => [
        { key: i * 2, pair: i, text: h, lang: 'ja' as const },
        { key: i * 2 + 1, pair: i, text: toKatakana(h), lang: 'ja' as const },
      ]),
    );
  }
  return shuffle(
    pickBoard(learnedVocab(getSave(), lang), pairs, lang, Math.random, near).flatMap((v, i) => [
      { key: i * 2, pair: i, text: front(v, lang), lang, itemId: v.id },
      { key: i * 2 + 1, pair: i, text: backOf(v), lang: 'zh' as const, itemId: v.id },
    ]),
  );
}

function Game({ lang, kana, play }: { lang: LangId; kana: boolean; play: Play }) {
  const { level } = play;
  const rule = MEMORY[level];
  const name = kana ? '假名對對碰' : '記憶翻牌';
  const { best: records } = useSave();
  const best = level === 'normal' && !kana ? records.memory[lang] : records.times[levelKey(kana ? 'kana' : 'memory', level, lang)];
  const back = `/l/${lang}/arcade`;
  const [cards] = useState(() => makeCards(lang, kana, level));
  // 意思太接近的字不會放在一起，可能湊不滿：以實際的牌數為準
  const total = cards.length / 2;
  /** 開始前先看幾秒（簡單）：還剩幾秒 */
  const [peek, setPeek] = useState(rule.peek);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<number>>(() => new Set());
  const [moves, setMoves] = useState(0);
  const [misses, setMisses] = useState(0);
  const [started, setStarted] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [result, setResult] = useState<ResultData | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    if (!peek) return;
    const t = setTimeout(() => setPeek(peek - 1), 1000);
    return () => clearTimeout(t);
  }, [peek]);

  useEffect(() => {
    if (!started || result) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [started, result]);

  const finish = (m: number, missCount: number) => {
    const seconds = Math.max(1, Math.round((Date.now() - started) / 1000));
    const outcome = finishGame({ lang, game: 'memory', variant: kana ? 'kana' : undefined, level, ...memoryReward(level, name, { pairs: total, moves: m }), seconds });
    setResult({
      emoji: kana ? 'あ' : '🃏',
      headline: missCount === 0 ? '一次都沒翻錯！' : '全部配對完成！',
      sub: best !== undefined && seconds < best ? `比之前最快的 ${fmtTime(best)} 還快。` : undefined,
      outcome,
      lines: [
        ['用時', fmtTime(seconds)],
        ['翻牌次數', String(m)],
        ['翻錯', String(missCount)],
      ],
      back,
      backLabel: '回到遊樂場',
      ...play.end(outcome, '再玩一次'),
    });
  };

  const flip = (i: number) => {
    if (peek || busy.current || open.includes(i) || matched.has(cards[i].pair) || result) return;
    if (!started) {
      const t = Date.now();
      setStarted(t);
      setNow(t);
    }
    sfx.tap();
    const next = [...open, i];
    setOpen(next);
    if (next.length < 2) return;
    const [a, b] = next.map((k) => cards[k]);
    const m = moves + 1;
    setMoves(m);
    if (a.pair === b.pair) {
      const done = new Set(matched).add(a.pair);
      setMatched(done);
      setOpen([]);
      sfx.pop();
      fx.burstAt(document.querySelector(`[data-card="${next[1]}"]`), { count: 12, speed: 0.3 });
      if (a.itemId) recordAnswer(a.itemId, true, 'game');
      if (done.size === total) setTimeout(() => finish(m, misses), 500);
    } else {
      busy.current = true;
      setMisses((x) => x + 1);
      sfx.wrong();
      setTimeout(() => {
        setOpen([]);
        busy.current = false;
      }, 800);
    }
  };

  if (result) return <ResultScreen data={result} lang={lang} />;
  const seconds = started ? Math.max(0, Math.round((now - started) / 1000)) : 0;

  return (
    <div className="game-page" style={{ '--lang': META[lang].color } as CSSProperties}>
      <header className="session-top">
        <button type="button" className="icon-btn" aria-label="離開" onClick={() => nav(back)}>
          ✕
        </button>
        <div className="session-progress">
          <small>
            {name}・{LEVEL_INFO[level].name}
            {best !== undefined && `・最快 ${fmtTime(best)}`}
          </small>
          <div className="bar">
            <i style={{ width: `${(matched.size / total) * 100}%`, background: 'var(--lang)' }} />
          </div>
        </div>
        <div className="combo on">⏱ {fmtTime(seconds)}</div>
      </header>
      <main className="session-body">
        <p className="ex-label">{peek ? `先記住位置！${peek} 秒後蓋起來` : kana ? '翻開兩張牌，把平假名和對應的片假名配成一對' : '翻開兩張牌，把字和它的意思配成一對'}</p>
        <div className={cx('mem-grid', total > 6 && 'big')}>
          {cards.map((c, i) => {
            const shown = peek > 0 || open.includes(i) || matched.has(c.pair);
            return (
              <button
                key={c.key}
                type="button"
                data-card={i}
                className={cx('mem-card', shown && 'shown', matched.has(c.pair) && 'matched')}
                onClick={() => flip(i)}
                aria-label={shown ? c.text : '蓋著的牌'}
              >
                <span className="mem-inner">
                  <span className="mem-face mem-back">?</span>
                  <span className="mem-face mem-front">
                    <Tx s={c.text} lang={c.lang} />
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="muted mem-stats">
          已配對 {matched.size} / {total}・翻牌 {moves} / {memoryPar(total)} 次・翻錯 {misses} 次
        </p>
      </main>
    </div>
  );
}

export function MemoryPage({ lang, kana }: { lang: LangId; kana: boolean }) {
  const have = kana ? kanaOf(lang).length : learnedVocab(getSave(), lang).length;
  if (have < UNLOCK.memory) {
    return (
      <Blocked lang={lang} icon={kana ? 'あ' : '🃏'} title={kana ? '假名對對碰尚未解鎖' : '記憶翻牌尚未解鎖'} back={`/l/${lang}`}>
        {kana ? `先在五十音學會 ${UNLOCK.memory} 個假名之後就能開始。` : `學會 ${UNLOCK.memory} 個字詞之後就能開始。`}
      </Blocked>
    );
  }
  const need = kana ? HARD_KANA : HARD_WORDS;
  const locked: Locked = have < need ? { hard: `再學會 ${need - have} 個${kana ? '假名' : '字詞'}就能挑戰` } : {};
  const game = kana ? 'kana' : 'memory';
  return (
    <Leveled
      lang={lang}
      game={game}
      icon={kana ? 'あ' : '🃏'}
      title={kana ? '假名對對碰' : '記憶翻牌'}
      rules={[
        `牌都蓋著，一次翻兩張：${kana ? '平假名和對應的片假名（あ↔ア）' : '字和它的意思'}配成一對就留著，配錯就蓋回去。`,
        '翻第一張牌開始計時。翻牌次數越少，獎勵越多。',
      ]}
      locked={locked}
    >
      {(play) => <Game lang={lang} kana={kana} play={play} />}
    </Leveled>
  );
}
