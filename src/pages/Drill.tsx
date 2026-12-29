// 語言專屬特訓（活用道場、助數詞、數字大考驗、-아요／어요 活用、不規則動詞、拼字蜜蜂）。
// 出題在 engine/drills；這裡負責流程：選範圍和難度 → 一題一題作答（選擇題或打字題）→ 結算。難度的數字在 core/gameRules.ts。
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Leveled, type Locked, type Play } from '../components/Levels';
import { ResultScreen, type ResultData } from '../components/Result';
import { Runner } from '../components/Runner';
import { SpeakBtn, Tx } from '../components/ui';
import { META } from '../content';
import { fx } from '../core/fx';
import { LEVEL_INFO } from '../core/gameLevels';
import { comboMult, DRILL, drillReward, levelNote, POINTS } from '../core/gameRules';
import { learnedVocab } from '../core/progress';
import { sample, shuffle } from '../core/rng';
import { sfx } from '../core/sfx';
import { finishGame, getSave, recordAnswer, useSave } from '../core/store';
import { canSpeak, speak, useVoices } from '../core/tts';
import type { LangId } from '../core/types';
import { cx } from '../core/util';
import { drillOf, type DrillDef, type DrillQ } from '../engine/drills';
import { furiPlain } from '../engine/furigana';
import { nav } from '../router';
import { Blocked } from './Practice';

const PRAISE = ['答對了！', '漂亮！', '完全正確！', '太強了！', '就是這樣！'];

interface Fb {
  ok: boolean;
  /** 選擇題選了第幾個（洗牌後的位置） */
  picked?: number;
  /** 打字題第一次打錯：給提示再試一次 */
  retry?: boolean;
  /** 時間到了還沒作答（困難） */
  late?: boolean;
}

/** 出題用得到的字；拼字蜜蜂照難度挑長短 */
function wordsFor(def: DrillDef, lang: LangId, letters: [number, number]) {
  const words = learnedVocab(getSave(), lang).filter((i) => i.kind !== 'char');
  const fit = def.id === 'spell' ? words.filter((i) => i.w.length >= letters[0] && i.w.length <= letters[1]) : words;
  // 這個長度的字太少時，不挑長短
  return (fit.length >= def.count || def.id !== 'spell' ? fit : words).map((i) => ({ id: i.id, w: i.w, m: i.m, pos: i.pos }));
}

function Round({ def, mode, lang, play }: { def: DrillDef; mode: string; lang: LangId; play: Play }) {
  const { level } = play;
  const rule = DRILL[level];
  const save = useSave();
  const best = save.best.drill?.[`${def.id}.${lang}`] ?? 0;
  const back = `/l/${lang}/arcade`;
  const [qs] = useState<DrillQ[]>(() => def.make({ rng: Math.random, learned: wordsFor(def, lang, rule.letters) }, mode));
  const [idx, setIdx] = useState(0);
  const [fb, setFb] = useState<Fb | null>(null);
  const [typed, setTyped] = useState('');
  const [combo, setCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState<ResultData | null>(null);
  const st = useRef({ right: 0, maxCombo: 0, score: 0, tries: 0 });
  const q = qs[idx];
  const typing = !q.opts;
  // 選項每題洗牌一次；正確答案是原本的第一個，錯的選項照難度留幾個
  const order = useMemo(() => (q.opts ? shuffle([0, ...sample(q.opts.map((_, i) => i).slice(1), rule.wrong)]) : []), [q, rule.wrong]);
  const inputRef = useRef<HTMLInputElement>(null);
  const contRef = useRef<HTMLButtonElement>(null);

  // 打字題（拼字蜜蜂）一出題就唸
  useEffect(() => {
    if (typing && q.say) speak(q.say, lang);
    inputRef.current?.focus({ preventScroll: true });
  }, [q, typing, lang]);

  useEffect(() => {
    if (fb && !fb.retry) contRef.current?.focus({ preventScroll: true });
  }, [fb]);

  const finish = () => {
    const { right, maxCombo, score } = st.current;
    const perfect = right === qs.length;
    const outcome = finishGame({ lang, game: def.id, level, ...drillReward(level, def.title, { score, right, total: qs.length }), score, maxCombo });
    setResult({
      emoji: def.icon,
      headline: perfect ? '全對！' : `答對 ${right} / ${qs.length}`,
      sub: score > best && best > 0 ? `刷新紀錄：${score} 分（之前 ${best} 分）` : `這一場 ${score} 分${best > score ? `・最高紀錄 ${best} 分` : ''}`,
      outcome,
      lines: [
        ['答對', `${right} / ${qs.length}`],
        ['最高連擊', String(maxCombo)],
      ],
      back,
      backLabel: '回到遊樂場',
      ...play.end(outcome, '再來一場'),
    });
  };

  const grade = (ok: boolean, picked?: number, late = false) => {
    if (ok) {
      const c = combo + 1;
      // 打字題第二次才打對：分數一半
      st.current.score += Math.round(POINTS[level] * (typing && st.current.tries > 0 ? 0.5 : 1) * comboMult(c));
      st.current.right++;
      st.current.maxCombo = Math.max(st.current.maxCombo, c);
      setCombo(c);
      setScore(st.current.score);
      sfx.correct(c - 1);
    } else {
      setCombo(0);
      sfx.wrong();
      fx.shake(1);
    }
    if (q.itemId) recordAnswer(q.itemId, ok, 'game');
    setFb({ ok, picked, late });
    // 選擇題作答後唸出正確答案（設定裡的「自動朗讀」）
    if (!typing && q.say && save.settings.autoSpeak) speak(q.say, lang);
  };

  const pick = (k: number) => {
    if (fb) return;
    grade(order[k] === 0, k);
  };

  const submit = () => {
    if (fb && !fb.retry) return;
    const v = typed.trim().toLowerCase();
    if (!v) return;
    const ok = (q.answers ?? []).some((a) => a.toLowerCase() === v);
    if (!ok && rule.tries > 1 && st.current.tries === 0) {
      // 第一次打錯：提示第一個字母，再給一次機會
      st.current.tries = 1;
      sfx.wrong();
      setFb({ ok: false, retry: true });
      setTyped('');
      inputRef.current?.focus();
      return;
    }
    grade(ok);
  };

  const next = () => {
    st.current.tries = 0;
    if (idx + 1 >= qs.length) {
      finish();
      return;
    }
    setIdx(idx + 1);
    setFb(null);
    setTyped('');
  };

  // 困難每題有時間限制：時間到就算答錯
  const limit = typing ? rule.typeSeconds : rule.seconds;
  const answered = !!fb && !fb.retry;
  const [left, setLeft] = useState(1);
  useEffect(() => {
    if (!limit || answered || result) return;
    const end = Date.now() + limit * 1000;
    setLeft(1);
    const t = setInterval(() => {
      const ms = end - Date.now();
      setLeft(Math.max(0, ms / (limit * 1000)));
      if (ms > 0) return;
      clearInterval(t);
      live.current.grade(false, undefined, true);
    }, 100);
    return () => clearInterval(t);
  }, [idx, limit, answered, result]);

  // 鍵盤：1～4 選答案，Enter 繼續
  const live = useRef({ pick, next, grade, fb, typing });
  live.current = { pick, next, grade, fb, typing };
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const c = live.current;
      if (c.fb && !c.fb.retry && e.key === 'Enter' && !(e.target as HTMLElement | null)?.closest?.('button')) {
        e.preventDefault();
        c.next();
        return;
      }
      const n = Number(e.key);
      if (!c.typing && !c.fb && n >= 1 && n <= order.length) {
        e.preventDefault();
        c.pick(n - 1);
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [order]);

  if (result) return <ResultScreen data={result} lang={lang} />;
  const done = answered;
  const answer = q.opts ? q.opts[0] : (q.answers?.[0] ?? '');

  return (
    <div className="game-page drill" style={{ '--lang': META[lang].color } as CSSProperties}>
      <header className="session-top">
        <button type="button" className="icon-btn" aria-label="離開" onClick={() => nav(back)}>
          ✕
        </button>
        <div className="session-progress">
          <small>
            {def.title}・{LEVEL_INFO[level].name}・第 {idx + 1} / {qs.length} 題
          </small>
          <div className="runner-track">
            <div className="bar">
              <i style={{ width: `${((idx + (done ? 1 : 0)) / qs.length) * 100}%`, background: 'var(--lang)' }} />
            </div>
            {save.equip.runner && <Runner id={save.equip.runner} at={(idx + (done ? 1 : 0)) / qs.length} mood={done ? (fb!.ok ? 'ok' : 'bad') : null} />}
          </div>
        </div>
        <div className={cx('combo on', combo >= 3 && 'hot')}>
          🔥 {combo}・{score} 分
        </div>
      </header>

      <main className="session-body" key={idx}>
        <div className="ex drill-q">
          {limit > 0 && (
            <div className="dquiz-time" aria-label="這一題剩下的時間">
              <i style={{ width: `${(done ? 0 : left) * 100}%` }} className={cx(left * limit < 3 && 'low')} />
            </div>
          )}
          <p className="ex-label">{q.hint}</p>
          <div className="drill-prompt">
            {q.icon && (
              <span className="drill-icon" aria-hidden>
                {q.icon}
              </span>
            )}
            {typing ? (
              <span className="drill-listen">
                <SpeakBtn text={q.say ?? ''} lang={lang} size="lg" />
                <SpeakBtn text={q.say ?? ''} lang={lang} slow />
              </span>
            ) : (
              <Tx className="prompt-text big" s={q.prompt} lang={lang} />
            )}
          </div>
          {typing && <p className="muted drill-sub">{q.prompt}</p>}
          {q.opts ? (
            <div className={cx('options', q.opts.some((o) => furiPlain(o).length > 10) && 'list')}>
              {order.map((oi, k) => (
                <button
                  key={k}
                  type="button"
                  className={cx('opt', done && oi === 0 && 'right', done && fb?.picked === k && oi !== 0 && 'wrong')}
                  disabled={done}
                  onClick={() => pick(k)}
                >
                  <kbd>{k + 1}</kbd>
                  <Tx s={q.opts![oi]} lang={lang} />
                </button>
              ))}
            </div>
          ) : (
            <form
              className="drill-type"
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
            >
              <input
                ref={inputRef}
                className={cx('type-input', done && (fb!.ok ? 'right' : 'wrong'))}
                value={typed}
                disabled={done}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                lang={lang}
                aria-label="拼出這個字"
                placeholder={fb?.retry ? `第一個字母是 ${answer[0]}…` : '在這裡拼字'}
                onChange={(e) => setTyped(e.target.value)}
              />
              {!done && (
                <button type="submit" className="btn primary" disabled={!typed.trim()}>
                  檢查
                </button>
              )}
              {fb?.retry && <p className="drill-retry">差一點！再聽一次，第一個字母是「{answer[0]}」。</p>}
            </form>
          )}
        </div>
      </main>

      <footer className={cx('session-foot', done && (fb!.ok ? 'ok' : 'bad'))}>
        {done && (
          <div className="fb">
            <div className="fb-main">
              <div className="fb-head">
                {fb!.ok ? `✔ ${PRAISE[idx % PRAISE.length]}` : fb!.late ? '⏰ 時間到！正確答案' : '✘ 正確答案'}
                {fb!.ok && combo >= 3 && <span className="fb-combo">{combo} 連擊</span>}
              </div>
              <div className="drill-answer">
                <Tx className="ic-word" s={answer} lang={lang} />
                {q.say && canSpeak(lang) && <SpeakBtn text={q.say} lang={lang} />}
              </div>
              {q.explain && <p className="fb-explain">💡 {q.explain}</p>}
            </div>
            <button ref={contRef} type="button" className={cx('btn wide', fb!.ok ? 'ok' : 'bad')} onClick={next}>
              {idx + 1 >= qs.length ? '看結果' : '繼續'}
            </button>
          </div>
        )}
      </footer>
    </div>
  );
}

/** 出題範圍（例如活用道場的「基本」「進階」） */
function ModePick({ def, mode, onChange }: { def: DrillDef; mode: string; onChange: (mode: string) => void }) {
  return (
    <div className="drill-modes" role="radiogroup" aria-label="出題範圍">
      {def.modes?.map((m) => (
        <button key={m.id} type="button" role="radio" aria-checked={mode === m.id} className={cx('drill-mode', mode === m.id && 'on')} onClick={() => onChange(m.id)}>
          <b>{m.label}</b>
          <small>{m.desc}</small>
        </button>
      ))}
    </div>
  );
}

export function DrillPage({ lang, id }: { lang: LangId; id: string }) {
  useVoices();
  const save = useSave();
  const def = drillOf(lang, id);
  const [mode, setMode] = useState(def?.modes?.[0].id ?? 'all');
  if (!def) return <Blocked lang={lang} icon="🧭" title="找不到這個特訓" back={`/l/${lang}/arcade`} children="回遊樂場看看其他遊戲吧。" />;
  const learned = learnedVocab(save, lang).filter((i) => i.kind !== 'char');
  const words = learned.length;
  if (words < def.need) {
    return (
      <Blocked lang={lang} icon={def.icon} title={`${def.title}尚未解鎖`} back={`/l/${lang}/arcade`}>
        再學會 {def.need - words} 個字詞就能開始（{words} / {def.need}）。
      </Blocked>
    );
  }
  if (def.needsVoice && !canSpeak(lang)) {
    return (
      <Blocked lang={lang} icon={def.icon} title="這個瀏覽器沒有語音" back={`/l/${lang}/arcade`}>
        {def.title}要聽發音，請改用 Chrome 或 Edge。
      </Blocked>
    );
  }
  // 拼字蜜蜂的困難只考長的字，學過的要夠多
  const [min, max] = DRILL.hard.letters;
  const long = learned.filter((i) => /^[a-z]+$/.test(i.w) && i.w.length >= min && i.w.length <= max).length;
  const locked: Locked = def.id === 'spell' && long < def.count ? { hard: `再學會 ${def.count - long} 個 ${min} 個字母以上的字就能挑戰` } : {};
  return (
    <Leveled
      lang={lang}
      game="drill"
      id={def.id}
      icon={def.icon}
      title={def.title}
      rules={def.rules}
      note={def.id === 'spell' ? (l) => levelNote('spell', l, lang) : undefined}
      locked={locked}
      intro={def.modes && <ModePick def={def} mode={mode} onChange={setMode} />}
    >
      {(play) => <Round def={def} mode={mode} lang={lang} play={play} />}
    </Leveled>
  );
}
