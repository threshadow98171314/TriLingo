// 限時快答：60 秒內盡量答對，連擊越高每題分數越多，答錯扣時間。難度的數字在 core/gameRules.ts。
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ChoiceView } from '../components/ExerciseViews';
import { Leveled, type Locked, type Play } from '../components/Levels';
import { ResultScreen, type ResultData } from '../components/Result';
import { courseIndex, META } from '../content';
import { LEVEL_INFO } from '../core/gameLevels';
import { BLITZ, BLITZ_SECONDS, blitzReward, comboMult, POINTS } from '../core/gameRules';
import { learnedVocab, UNLOCK } from '../core/progress';
import { pick } from '../core/rng';
import { sfx } from '../core/sfx';
import { finishGame, getSave, recordAnswer, spendHourglass, useSave } from '../core/store';
import type { LangId, VocabItem } from '../core/types';
import { cx } from '../core/util';
import { isVocab, recall, recog, type ChoiceEx } from '../engine/exercises';
import { lookAlikes } from '../engine/likeness';
import { nav } from '../router';
import { Blocked, ctxOf } from './Practice';

/** 困難要挑長得像的字當選項：學過的字夠多才挑得出來 */
const HARD_WORDS = 40;

function Game({ lang, vocab, play }: { lang: LangId; vocab: VocabItem[]; play: Play }) {
  const { level } = play;
  const rule = BLITZ[level];
  const save = useSave();
  const best = save.best.blitz[lang];
  const back = `/l/${lang}/arcade`;
  const idx = courseIndex(lang).items;
  const last = useRef('');
  const [ctx] = useState(() => ({ ...ctxOf(lang), canListen: false, wrong: rule.wrong }));

  const nextQuestion = (): ChoiceEx => {
    let item = pick(vocab);
    for (let i = 0; i < 5 && item.id === last.current; i++) item = pick(vocab);
    last.current = item.id;
    // 選項先從長得像的字（困難）或同一個單元挑，湊不滿再用其他學過的字
    const pool = rule.near ? lookAlikes(item, vocab, lang, 6) : idx.get(item.id)!.unit.items.filter(isVocab);
    return Math.random() < 0.5 ? recog(item, pool, ctx) : recall(item, pool, ctx);
  };

  const [q, setQ] = useState<ChoiceEx>(nextQuestion);
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [result, setResult] = useState<ResultData | null>(null);
  /** 時光沙漏：開場自動用掉一個，多 15 秒 */
  const [bonus, setBonus] = useState(0);
  const [left, setLeft] = useState(BLITZ_SECONDS * 1000);
  const clock = useRef({ endAt: 0, total: BLITZ_SECONDS * 1000 });
  const st = useRef({ score: 0, right: 0, total: 0, maxCombo: 0, done: false });

  useEffect(() => {
    const extra = spendHourglass();
    const total = BLITZ_SECONDS * 1000 + extra;
    clock.current = { endAt: Date.now() + total, total };
    setBonus(extra);
    setLeft(total);
  }, []);

  const finish = () => {
    if (st.current.done) return;
    st.current.done = true;
    const { score, right, total, maxCombo } = st.current;
    const outcome = finishGame({ lang, game: 'blitz', level, ...blitzReward(level, { score, right, total }), score, maxCombo });
    setResult({
      emoji: '⏱️',
      headline: `${score} 分！`,
      sub: score > best && best > 0 ? `超越了之前的 ${best} 分。` : best > score ? `個人最高紀錄是 ${best} 分，再試一次？` : undefined,
      outcome,
      lines: [
        ['答對', `${right} / ${total}`],
        ['最高連擊', String(maxCombo)],
      ],
      back,
      backLabel: '回到遊樂場',
      ...play.end(outcome, '再挑戰一次'),
    });
  };

  const live = useRef(finish);
  live.current = finish;
  useEffect(() => {
    if (result) return;
    const t = setInterval(() => {
      const ms = clock.current.endAt - Date.now();
      setLeft(Math.max(0, ms));
      if (ms <= 0) live.current();
    }, 100);
    return () => clearInterval(t);
  }, [result]);

  const answer = (i: number) => {
    if (picked !== null || st.current.done) return;
    const ok = i === q.answer;
    setPicked(i);
    recordAnswer(q.itemId, ok, 'game');
    st.current.total++;
    if (ok) {
      const c = combo + 1;
      st.current.score += Math.round(POINTS[level] * comboMult(c));
      st.current.right++;
      st.current.maxCombo = Math.max(st.current.maxCombo, c);
      setCombo(c);
      setScore(st.current.score);
      sfx.correct(c - 1);
    } else {
      clock.current.endAt -= rule.penalty * 1000;
      setCombo(0);
      sfx.wrong();
    }
    // 答對馬上換題保持節奏；答錯多停一下，看清楚正確答案
    setTimeout(
      () => {
        setQ(nextQuestion());
        setN((x) => x + 1);
        setPicked(null);
      },
      ok ? 220 : 900,
    );
  };

  if (result) return <ResultScreen data={result} lang={lang} />;

  const mult = comboMult(combo);
  return (
    <div className="game-page" style={{ '--lang': META[lang].color } as CSSProperties}>
      <header className="session-top">
        <button type="button" className="icon-btn" aria-label="離開" onClick={() => nav(back)}>
          ✕
        </button>
        <div className="session-progress">
          <small>
            限時快答・{LEVEL_INFO[level].name}
            {best > 0 && `・個人最高 ${best} 分`}
          </small>
          <div className={cx('bar', left < 10_000 && 'danger')}>
            <i style={{ width: `${Math.min(1, left / clock.current.total) * 100}%`, background: left < 10_000 ? 'var(--bad)' : 'var(--lang)', transition: 'width .1s linear' }} />
          </div>
        </div>
        <div className={cx('combo on', combo >= 3 && 'hot')}>{Math.ceil(left / 1000)} 秒</div>
      </header>
      <main className="session-body">
        {bonus > 0 && <p className="blitz-bonus">⏳ 時光沙漏：多 {bonus / 1000} 秒！</p>}
        <div className="blitz-hud">
          <div>
            <small>分數</small>
            <b key={score} className="bump">
              {score}
            </b>
          </div>
          <div>
            <small>連擊</small>
            <b>🔥 {combo}</b>
          </div>
          <div>
            <small>倍率</small>
            <b className={cx(mult > 1 && 'hot')}>×{mult}</b>
          </div>
        </div>
        <div key={n} className="blitz-q">
          <ChoiceView ex={q} done={picked !== null} picked={picked} onPick={answer} />
        </div>
      </main>
    </div>
  );
}

export function BlitzPage({ lang }: { lang: LangId }) {
  const save = useSave();
  const vocab = learnedVocab(getSave(), lang);
  if (vocab.length < UNLOCK.blitz) {
    return (
      <Blocked lang={lang} icon="⏱️" title="限時快答尚未解鎖" back={`/l/${lang}`}>
        學會 {UNLOCK.blitz} 個字詞之後就能開始。
      </Blocked>
    );
  }
  const hourglass = save.inv.hourglass;
  const locked: Locked = vocab.length < HARD_WORDS ? { hard: `再學會 ${HARD_WORDS - vocab.length} 個字詞就能挑戰` } : {};
  return (
    <Leveled
      lang={lang}
      game="blitz"
      icon="⏱️"
      title="限時快答"
      rules={[
        `${BLITZ_SECONDS} 秒內盡量答對，題目來自你學過的字詞。`,
        `答對一題 ${POINTS.easy}／${POINTS.normal}／${POINTS.hard} 分（簡單／普通／困難）；每 3 連擊倍率 +0.5，最高 ×3。`,
        '答錯扣時間，連擊歸零。可以用鍵盤 1–4 作答。',
        ...(hourglass > 0 ? [`⏳ 你有 ${hourglass} 個時光沙漏，這一場會自動用掉一個，多 15 秒！`] : []),
      ]}
      locked={locked}
    >
      {(play) => <Game lang={lang} vocab={vocab} play={play} />}
    </Leveled>
  );
}
