// 真假快判：畫面上的字和意思配對正確嗎？45 秒內盡量判斷，連擊越高分數越多，判斷錯扣時間。難度的數字在 core/gameRules.ts。
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Leveled, type Locked, type Play } from '../components/Levels';
import { ResultScreen, type ResultData } from '../components/Result';
import { Tx } from '../components/ui';
import { courseIndex, META } from '../content';
import { LEVEL_INFO } from '../core/gameLevels';
import { comboMult, POINTS, TRUEFALSE, TRUEFALSE_SECONDS, truefalseReward } from '../core/gameRules';
import { learnedVocab, UNLOCK } from '../core/progress';
import { pick } from '../core/rng';
import { sfx } from '../core/sfx';
import { finishGame, getSave, recordAnswer, useSave } from '../core/store';
import type { LangId, VocabItem } from '../core/types';
import { cx } from '../core/util';
import { front, isVocab, wrongMeaning } from '../engine/exercises';
import { lookAlikes } from '../engine/likeness';
import { nav } from '../router';
import { Blocked, ctxOf } from './Practice';

const DURATION = TRUEFALSE_SECONDS * 1000;
/** 困難的錯誤意思來自長得像的字：學過的字夠多才挑得出來 */
const HARD_WORDS = 40;

interface Q {
  item: VocabItem;
  /** 顯示的意思（可能是別的字的意思） */
  shown: string;
  truth: boolean;
}

function Game({ lang, vocab, play }: { lang: LangId; vocab: VocabItem[]; play: Play }) {
  const { level } = play;
  const rule = TRUEFALSE[level];
  const best = useSave().best.tf?.[lang] ?? 0;
  const back = `/l/${lang}/arcade`;
  const idx = courseIndex(lang).items;
  const last = useRef('');
  const [ctx] = useState(() => ctxOf(lang));

  const nextQ = (): Q => {
    let item = pick(vocab);
    for (let i = 0; i < 5 && item.id === last.current; i++) item = pick(vocab);
    last.current = item.id;
    // 錯的意思從哪裡挑（同音字、意思相同的字不會被拿來當錯的）
    const unit = () => idx.get(item.id)!.unit.items.filter(isVocab);
    const lists = rule.from === 'any' ? [vocab] : rule.from === 'unit' ? [unit(), vocab] : [lookAlikes(item, vocab, lang, 4), unit(), vocab];
    const wrong = Math.random() < 0.5 ? wrongMeaning(item, lists, ctx) : null;
    return { item, shown: wrong ?? item.m, truth: wrong === null };
  };

  const [q, setQ] = useState<Q>(nextQ);
  const [n, setN] = useState(0);
  const [fb, setFb] = useState<null | 'ok' | 'bad'>(null);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [left, setLeft] = useState(DURATION);
  const [result, setResult] = useState<ResultData | null>(null);
  const endAt = useRef(0);
  const st = useRef({ score: 0, right: 0, total: 0, maxCombo: 0, done: false });

  const finish = () => {
    if (st.current.done) return;
    st.current.done = true;
    const { score, right, total, maxCombo } = st.current;
    const outcome = finishGame({ lang, game: 'truefalse', level, ...truefalseReward(level, { score, right, total }), score, maxCombo });
    setResult({
      emoji: '✅',
      headline: `${score} 分！`,
      sub: score > best && best > 0 ? `超越了之前的 ${best} 分。` : best > score ? `個人最高紀錄是 ${best} 分，再試一次？` : undefined,
      outcome,
      lines: [
        ['判斷正確', `${right} / ${total}`],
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
    endAt.current ||= Date.now() + DURATION;
    const t = setInterval(() => {
      const ms = endAt.current - Date.now();
      setLeft(Math.max(0, ms));
      if (ms <= 0) live.current();
    }, 100);
    return () => clearInterval(t);
  }, [result]);

  const judge = (says: boolean) => {
    if (fb || st.current.done) return;
    const ok = says === q.truth;
    st.current.total++;
    // 只有「配對正確」的題目才代表認得這個字，記進熟練度
    if (q.truth) recordAnswer(q.item.id, ok, 'game');
    if (ok) {
      const c = combo + 1;
      st.current.score += Math.round(POINTS[level] * comboMult(c));
      st.current.right++;
      st.current.maxCombo = Math.max(st.current.maxCombo, c);
      setCombo(c);
      setScore(st.current.score);
      sfx.correct(c - 1);
    } else {
      endAt.current -= rule.penalty * 1000;
      setCombo(0);
      sfx.wrong();
    }
    setFb(ok ? 'ok' : 'bad');
    setTimeout(
      () => {
        setQ(nextQ());
        setN((x) => x + 1);
        setFb(null);
      },
      ok ? 200 : 1100,
    );
  };

  const keys = useRef(judge);
  keys.current = judge;
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'f') keys.current(false);
      else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'j') keys.current(true);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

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
            真假快判・{LEVEL_INFO[level].name}
            {best > 0 && `・個人最高 ${best} 分`}
          </small>
          <div className={cx('bar', left < 10_000 && 'danger')}>
            <i style={{ width: `${(left / DURATION) * 100}%`, background: left < 10_000 ? 'var(--bad)' : 'var(--lang)', transition: 'width .1s linear' }} />
          </div>
        </div>
        <div className={cx('combo on', combo >= 3 && 'hot')}>{Math.ceil(left / 1000)} 秒</div>
      </header>
      <main className="session-body">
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
        <div key={n} className={cx('tf-card card', fb)}>
          <Tx className="tf-word" s={front(q.item, lang)} lang={lang} />
          <span className="tf-eq">＝</span>
          <span className="tf-mean">{q.shown}</span>
          {fb === 'bad' && <small className="tf-answer">正確：{q.item.m}</small>}
        </div>
        <div className="tf-buttons">
          <button type="button" className="tf-btn no" onClick={() => judge(false)} disabled={!!fb}>
            ✗ <small>不對</small>
          </button>
          <button type="button" className="tf-btn yes" onClick={() => judge(true)} disabled={!!fb}>
            ✓ <small>正確</small>
          </button>
        </div>
      </main>
    </div>
  );
}

export function TrueFalsePage({ lang }: { lang: LangId }) {
  const vocab = learnedVocab(getSave(), lang);
  if (vocab.length < UNLOCK.truefalse) {
    return (
      <Blocked lang={lang} icon="✅" title="真假快判尚未解鎖" back={`/l/${lang}`}>
        學會 {UNLOCK.truefalse} 個字詞之後就能開始。
      </Blocked>
    );
  }
  const locked: Locked = vocab.length < HARD_WORDS ? { hard: `再學會 ${HARD_WORDS - vocab.length} 個字詞就能挑戰` } : {};
  return (
    <Leveled
      lang={lang}
      game="truefalse"
      icon="✅"
      title="真假快判"
      rules={[
        '畫面會出現一個字和一個意思，判斷它們「配對正確」嗎？',
        '對就按 ✓（→ 或 J），不對就按 ✗（← 或 F）。',
        `${TRUEFALSE_SECONDS} 秒內盡量判斷：答對一題 ${POINTS.easy}／${POINTS.normal}／${POINTS.hard} 分（簡單／普通／困難），每 3 連擊倍率 +0.5。`,
      ]}
      locked={locked}
    >
      {(play) => <Game lang={lang} vocab={vocab} play={play} />}
    </Leveled>
  );
}
