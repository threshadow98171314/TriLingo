// 接龍對戰：日文しりとり、韓文끝말잇기、英文 Word Chain，和電腦輪流接字（規則在 engine/chain.ts，難度的數字在 core/gameRules.ts）。
import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { CourseGate } from '../components/CourseGate';
import { Leveled, type Play, type StartUi } from '../components/Levels';
import { ResultScreen, type ResultData } from '../components/Result';
import { SpeakBtn, Tx } from '../components/ui';
import { courseIndex, META, prefetch } from '../content';
import { LEVEL_INFO } from '../core/gameLevels';
import { CHAIN, CHAIN_LIVES, chainReward } from '../core/gameRules';
import { learnedVocab, UNLOCK } from '../core/progress';
import { pick } from '../core/rng';
import { sfx } from '../core/sfx';
import { finishGame, getSave, recordAnswer, useSave } from '../core/store';
import type { LangId } from '../core/types';
import { cx } from '../core/util';
import * as C from '../engine/chain';
import { headOf, isVocab, sayOf } from '../engine/exercises';
import { hasKanji } from '../engine/furigana';
import { nav } from '../router';
import { Blocked } from './Practice';

const GAME_NAME: Record<LangId, string> = { en: 'Word Chain 英文接龍', ja: 'しりとり 日文接龍', ko: '끝말잇기 韓文接龍' };

export function WordChainPage({ lang }: { lang: LangId }) {
  const n = learnedVocab(getSave(), lang).filter((i) => i.kind !== 'char').length;
  if (n < UNLOCK.chain) {
    return (
      <Blocked lang={lang} icon="🔗" title="接龍對戰尚未解鎖" back={`/l/${lang}/arcade`}>
        學會 {UNLOCK.chain} 個單字之後就能開始（目前 {n} 個）。
      </Blocked>
    );
  }
  // 字庫是整個課程的單字（玩家可以接任何課程裡學得到的字），所以要下載這個語言全部的題目
  return (
    <Leveled lang={lang} game="chain" screen={(ui) => <Start lang={lang} {...ui} />}>
      {(play) => (
        <CourseGate lang={lang} need="all">
          <Game lang={lang} play={play} />
        </CourseGate>
      )}
    </Leveled>
  );
}

function Start({ lang, pick, begin }: { lang: LangId } & StartUi) {
  const s = useSave();
  const best = s.best.chain?.[lang] ?? 0;
  // 看規則的時候先在背景下載字庫
  useEffect(() => prefetch(lang, 'all'), [lang]);
  return (
    <div className="page narrow" style={{ '--lang': META[lang].color } as CSSProperties}>
      <button type="button" className="back-link link-btn" onClick={() => nav(`/l/${lang}/arcade`)}>
        ← 遊樂場
      </button>
      <section className="card chain-hero">
        <div className="chain-hero-icon">🔗</div>
        <h1>{GAME_NAME[lang]}</h1>
        <p className="muted">和電腦輪流接字：用對方最後一個{lang === 'en' ? '字母' : lang === 'ja' ? '假名' : '字'}當開頭，說出一個新的單字。</p>
        <ul className="duel-rules">
          {lang === 'ja' && (
            <>
              <li>用讀音接：りんご → ごみ → みず …；不能用「ん」結尾的字（ごはん ✗），說了就扣一條命。</li>
              <li>結尾是長音「ー」就看前一個假名（タクシー→し）；小字換成大字（でんしゃ→や）。</li>
              <li>可以打假名，也可以打漢字（例如「学校」或「がっこう」）。</li>
            </>
          )}
          {lang === 'ko' && (
            <>
              <li>接最後一個字：사과 → 과일 → 일요일 …</li>
              <li>可以套用頭音法則：最後一個字是「력」也可以用「역」開頭、「로」可以用「노」。</li>
            </>
          )}
          {lang === 'en' && <li>接最後一個字母：apple → egg → garden → …（單字至少 3 個字母）</li>}
          <li>字庫是整個課程的單字；用過的字不能再用。每回合有時間限制，想不出來可以按提示。</li>
          <li>你有 {CHAIN_LIVES} 條命：時間到、想不出來就扣一條。電腦想不出字也會扣命，把它的命扣光就贏了！</li>
        </ul>
        {pick}
        <button type="button" className="btn primary wide" onClick={() => begin()}>
          開始接龍
        </button>
        <p className="muted small">最高分：{best > 0 ? best : '還沒挑戰過'}</p>
      </section>
    </div>
  );
}

/** 讓電腦扣一條命加幾分 */
const FOE_SCORE = 20;

function Lives({ who, name, n, max }: { who: string; name: string; n: number; max: number }) {
  return (
    <span role="img" aria-label={`${name}還有 ${n} 條命`}>
      {who} {'❤️'.repeat(Math.max(0, n))}
      {'🤍'.repeat(max - Math.max(0, n))}
    </span>
  );
}

interface Entry {
  w: C.ChainWord;
  by: 'ai' | 'me';
  /** 這個字開始新的一串（前一串斷掉了） */
  fresh?: boolean;
}

function WordView({ e, lang }: { e: Entry; lang: LangId }) {
  const it = e.w.item;
  const chars = Array.from(e.w.key);
  return (
    <li className={cx('chain-entry', e.by)}>
      {e.fresh && <small className="chain-fresh">— 新的一串 —</small>}
      <span className="chain-who">{e.by === 'ai' ? '🤖' : '🙂'}</span>
      <div className="chain-word">
        <b>
          <Tx s={headOf(it)} lang={lang} />
        </b>
        {lang === 'ja' && hasKanji(it.w) && (
          <small className="chain-kana" lang="ja">
            {chars.slice(0, -1).join('')}
            <i>{chars[chars.length - 1]}</i>
          </small>
        )}
        <small className="muted">{it.m}</small>
      </div>
      <SpeakBtn text={sayOf(it)} lang={lang} size="sm" />
    </li>
  );
}

function Game({ lang, play }: { lang: LangId; play: Play }) {
  const { level } = play;
  const rule = CHAIN[level];
  /** 玩家學過的字：簡單會挑這些字接得下去的 */
  const [learned] = useState(() => new Set(learnedVocab(getSave(), lang).flatMap((i) => C.chainWordOf(i, lang)?.key ?? [])));
  const back = `/l/${lang}/arcade`;
  const dict = useMemo(() => C.buildDict([...courseIndex(lang).items.values()].map((x) => x.item).filter(isVocab), lang), [lang]);
  // 電腦認得的字：你學過的字的一部分，加上前幾個關卡裡固定字數的字
  const [known] = useState(() => {
    const idx = courseIndex(lang).items;
    const order = META[lang].stages.map((st) => st.id);
    const s = getSave();
    const own = dict.filter((w) => s.items[w.id]);
    const others = dict.filter((w) => !s.items[w.id] && order.indexOf(idx.get(w.id)?.stage.id ?? '') < rule.stages);
    return C.aiVocab(own, others, rule, Math.random);
  });
  const [entries, setEntries] = useState<Entry[]>([]);
  const [used, setUsed] = useState<Set<string>>(() => new Set());
  const [prev, setPrev] = useState<C.ChainWord | null>(null);
  const [turn, setTurn] = useState<'ai' | 'me'>('ai');
  const [fresh, setFresh] = useState(true);
  const [lives, setLives] = useState(CHAIN_LIVES);
  /** 電腦還有幾條命 */
  const [foe, setFoe] = useState(rule.lives);
  const [score, setScore] = useState(0);
  const [mine, setMine] = useState(0);
  const [hints, setHints] = useState(0);
  const [hint, setHint] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [input, setInput] = useState('');
  const [deadline, setDeadline] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [ended, setEnded] = useState<'win' | 'lose' | null>(null);
  const [result, setResult] = useState<ResultData | null>(null);
  const list = useRef<HTMLOListElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const { seconds } = rule;

  // 電腦的回合：想一下再出字
  useEffect(() => {
    if (turn !== 'ai' || ended) return;
    const t = setTimeout(() => {
      const w = C.aiMove(dict, known, used, prev, lang, rule, learned, Math.random);
      if (!w) {
        // 電腦想不出來：扣它一條命，還有命就換它重新出一個字
        setFoe(foe - 1);
        if (foe <= 1) {
          setEnded('win');
          sfx.complete();
          return;
        }
        setScore((x) => x + FOE_SCORE);
        setMsg({ ok: true, text: `電腦想不出${prev ? `「${C.headsAfter(prev, lang).join('」或「')}」開頭的` : ''}字，扣它一條命！（+${FOE_SCORE} 分）` });
        setPrev(null);
        setFresh(true);
        sfx.correct(2);
        return;
      }
      setEntries((e) => [...e, { w, by: 'ai', fresh: fresh && e.length > 0 }]);
      setUsed((u) => new Set(u).add(w.key));
      setPrev(w);
      setFresh(false);
      setTurn('me');
      setHint(null);
      setDeadline(Date.now() + seconds * 1000);
      sfx.pop();
    }, 750);
    return () => clearTimeout(t);
  }, [turn, ended, dict, known, learned, used, prev, lang, rule, foe, fresh, seconds]);

  useEffect(() => {
    list.current?.lastElementChild?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    if (turn === 'me') field.current?.focus();
  }, [entries, turn]);

  // 倒數
  useEffect(() => {
    if (turn !== 'me' || ended) return;
    const t = setInterval(() => setNow(Date.now()), 200);
    return () => clearInterval(t);
  }, [turn, ended]);

  const loseLife = (why: string) => {
    const left = lives - 1;
    setLives(left);
    setMsg({ ok: false, text: why });
    sfx.wrong();
    setInput('');
    if (left <= 0) {
      setEnded('lose');
      sfx.fail();
      return;
    }
    // 這一串斷了：電腦重新出一個字
    setPrev(null);
    setFresh(true);
    setTurn('ai');
  };

  useEffect(() => {
    if (turn === 'me' && !ended && deadline && now > deadline) loseLife('時間到！扣一條命，電腦重新出一個字。');
  }, [now]); // 只在倒數更新時檢查

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (turn !== 'me' || ended) return;
    const v = C.judge(input, dict, used, prev, lang);
    if (!v.ok) {
      if (v.lose) loseLife(v.reason);
      else {
        setMsg({ ok: false, text: v.reason });
        sfx.wrong();
      }
      return;
    }
    const w = v.word;
    setEntries((x) => [...x, { w, by: 'me' }]);
    setUsed((u) => new Set(u).add(w.key));
    setPrev(w);
    setScore((x) => x + C.wordScore(w));
    setMine((x) => x + 1);
    setInput('');
    setMsg(null);
    setHint(null);
    setTurn('ai');
    sfx.correct(mine);
    if (getSave().items[w.id]) recordAnswer(w.id, true, 'game');
  };

  const hintsLeft = rule.hints < 0 ? undefined : rule.hints - hints;
  const giveHint = () => {
    if (hintsLeft !== undefined && hintsLeft <= 0) return;
    const opts = C.options(dict, used, prev, lang);
    if (!opts.length) return;
    // 優先提示學過的字，其次是電腦也認得的（比較基礎的）字
    const s = getSave();
    const mineOpts = opts.filter((w) => s.items[w.id]);
    const easyOpts = opts.filter((w) => known.has(w.key));
    const h = pick(mineOpts.length ? mineOpts : easyOpts.length ? easyOpts : opts);
    const cs = Array.from(h.key);
    setHints((x) => x + 1);
    setScore((x) => Math.max(0, x - 15));
    setHint(`意思是「${h.item.m}」，${cs.length} 個${lang === 'en' ? '字母' : lang === 'ja' ? '假名' : '字'}，開頭是「${cs.slice(0, Math.min(2, cs.length - 1)).join('')}」`);
  };

  // 結算
  useEffect(() => {
    if (!ended || result) return;
    const win = ended === 'win';
    const final = score + (win ? 50 : 0);
    const outcome = finishGame({ lang, game: 'chain', level, ...chainReward(level, { words: mine, win }), score: final, win });
    setResult({
      emoji: win ? '🏆' : '🔗',
      headline: win ? '電腦的命扣光了，你贏了！' : `${CHAIN_LIVES} 條命都用完了`,
      sub: `接了 ${mine} 個字，總分 ${final}。`,
      outcome,
      lines: [
        ['總分', String(final)],
        ['你接的字', `${mine} 個`],
        ['用了提示', `${hints} 次`],
      ],
      back,
      backLabel: '回到遊樂場',
      ...play.end(outcome, '再玩一場'),
    });
  }, [ended, result, level, score, mine, hints, lang, back, play]);

  if (result) return <ResultScreen data={result} lang={lang} />;

  const heads = prev ? C.headsAfter(prev, lang) : [];
  // 畫面每 0.2 秒更新一次，剛開始倒數時會比規定的多出一點點
  const left = Math.min(seconds * 1000, Math.max(0, deadline - now));
  return (
    <div className="game-page chain" style={{ '--lang': META[lang].color } as CSSProperties}>
      <header className="session-top">
        <button type="button" className="icon-btn" aria-label="離開" onClick={() => nav(back)}>
          ✕
        </button>
        <div className="session-progress">
          <small>
            {GAME_NAME[lang]}・{LEVEL_INFO[level].name}
          </small>
          <div className="bar">
            <i style={{ width: turn === 'me' ? `${(left / (seconds * 1000)) * 100}%` : '100%', background: left < 6000 && turn === 'me' ? 'var(--bad)' : 'var(--lang)' }} />
          </div>
        </div>
        <div className="combo on">{score} 分</div>
      </header>
      <main className="session-body chain-body">
        <div className="chain-lives">
          <Lives who="🙂" name="你" n={lives} max={CHAIN_LIVES} />
          <b aria-hidden>VS</b>
          <Lives who="🤖" name="電腦" n={foe} max={rule.lives} />
        </div>
        <ol className="chain-list" ref={list}>
          {entries.map((e, i) => (
            <WordView key={i} e={e} lang={lang} />
          ))}
          {turn === 'ai' && !ended && <li className="chain-entry ai thinking">🤖 想想看……</li>}
        </ol>
        {turn === 'me' && !ended && (
          <form className="card chain-input" onSubmit={submit}>
            <p className="chain-need">
              {heads.length ? (
                <>
                  接一個用 <b lang={lang}>「{heads.join('」或「')}」</b> 開頭的字
                </>
              ) : (
                '說一個字開始新的一串'
              )}
              <small className="muted">　還剩 {Math.ceil(left / 1000)} 秒</small>
            </p>
            <div className="chain-row">
              <input
                ref={field}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                lang={lang}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                placeholder={lang === 'ja' ? '打假名或漢字' : lang === 'ko' ? '用韓文輸入法打字' : 'type a word'}
              />
              <button type="submit" className="btn primary">
                送出
              </button>
            </div>
            {msg && <p className={cx('chain-msg', msg.ok && 'ok')}>{msg.text}</p>}
            {hint && <p className="chain-hint">💡 {hint}</p>}
            <div className="chain-tools">
              <button type="button" className="link-btn" disabled={hintsLeft === 0} onClick={giveHint}>
                💡 提示（{hintsLeft === undefined ? '-15 分' : hintsLeft > 0 ? `-15 分，剩 ${hintsLeft} 次` : '用完了'}）
              </button>
              <button type="button" className="link-btn" onClick={() => loseLife('跳過這一串，扣一條命。')}>
                想不出來（-1 命）
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
