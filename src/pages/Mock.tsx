// 實戰模擬考：考前說明 → 計時作答（可跳題、標記、重播聽力）→ 交卷看成績與逐題檢討。
// 交卷後可以把「同一份考卷」的挑戰連結傳給朋友（網址帶抽題種子、分數和暱稱），朋友考完會比較分數。
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Bar, Coin, Empty, Modal, Tx } from '../components/ui';
import { CourseGate } from '../components/CourseGate';
import { Photo } from '../components/Photo';
import { loadedCourse, META, OUTLINE, requireExtra, stageOutline } from '../content';
import { fx } from '../core/fx';
import { mistakesOf } from '../core/mistakes';
import { stageState } from '../core/progress';
import type { Save } from '../core/save';
import { sfx } from '../core/sfx';
import { finishMock, useSave, type Outcome } from '../core/store';
import { canSpeak, speakScript, stopSpeaking, useVoices } from '../core/tts';
import type { LangId, MockExam, MockSection } from '../core/types';
import { mulberry32 } from '../core/rng';
import { cx, fmtTime } from '../core/util';
import { LANG_NAME, optionLines, optLetter } from '../engine/exercises';
import {
  buildPaper,
  challengeQuery,
  newSeed,
  paperSections,
  parseChallenge,
  parseLine,
  scorePaper,
  weakSkills,
  type Challenge,
  type MockScore,
  type MockSkill,
  type Paper,
  type PaperQ,
} from '../engine/mock';
import { href, nav, useRoute } from '../router';

const mockPath = (lang: LangId, id?: string) => (id ? `/l/${lang}/mock/${encodeURIComponent(id)}` : `/l/${lang}/mock`);

/** 大概會出幾題（有抽題的大題用平均值估） */
export function expectedCount(exam: MockExam): number {
  let n = 0;
  for (const s of exam.sections) {
    if (s.gen) n += s.gen.count;
    if (!s.groups.length) continue;
    const per = s.groups.reduce((a, g) => a + g.qs.length, 0) / s.groups.length;
    n += Math.round(per * (s.pick && s.pick < s.groups.length ? s.pick : s.groups.length));
  }
  return n;
}

// ───────── 題目文字：底線 { }、空格 ___、Part 6 的編號空格 __(1)__、換行 ─────────

export function MockText({ s, lang }: { s: string; lang: LangId }) {
  return (
    <>
      {s.split('\n').map((line, i) => (
        <span key={i} className={cx('mock-line', !line && 'gap')}>
          {line.split(/(\{[^}]*\}|___|__\(\d\)__)/).map((part, k) => {
            if (part.startsWith('{') && part.endsWith('}'))
              return (
                <u key={k} className="mock-u" lang={lang}>
                  {part.slice(1, -1)}
                </u>
              );
            if (part === '___') return <span key={k} className="blank" aria-label="空格" />;
            if (/^__\(\d\)__$/.test(part))
              return (
                <span key={k} className="blank num">
                  {part.slice(2, -2)}
                </span>
              );
            return part ? <Tx key={k} s={part} lang={lang} /> : null;
          })}
        </span>
      ))}
    </>
  );
}

/** 這一題要播放的內容：照片題唸 (A)～(D) 四個選項（照這份考卷洗牌後的順序），其他聽力題唸聽力稿 */
function audioLines(x: PaperQ): string[] {
  if (x.group.photo) return optionLines(x.options);
  return x.group.script ?? [];
}

/** 聽力稿（交卷後或沒有語音時顯示） */
function Transcript({ lines, lang }: { lines: string[]; lang: LangId }) {
  return (
    <div className="mock-script">
      {lines.map((l, i) => {
        const { who, text } = parseLine(l);
        return (
          <p key={i}>
            {who && <b>{who === 'M' ? '男' : '女'}</b>}
            <Tx s={text} lang={lang} />
          </p>
        );
      })}
    </div>
  );
}

// ───────── 模擬考列表（語言頁的分頁） ─────────

export function MockTab({ lang, s }: { lang: LangId; s: Save }) {
  const mocks = requireExtra('mocks', lang);
  if (!mocks.length) {
    return <Empty icon="📝" title="模擬考準備中" />;
  }
  return (
    <div className="mock-list">
      {mocks.map((m) => {
        const rec = s.mocks[m.id];
        const after = m.after ? stageOutline(m.after) : undefined;
        const pct = after ? Math.round(stageState(s, after).pct * 100) : 100;
        const listening = m.sections.some((x) => x.listening);
        return (
          <article key={m.id} className="card mock-card">
            <header>
              <span className="mock-icon">📝</span>
              <div className="grow">
                <h3>{m.title}</h3>
                <p className="muted">{m.subtitle}</p>
              </div>
              {rec && <span className={cx('chip', rec.best >= m.pass * 100 ? 'ok' : 'warn')}>最佳 {rec.best}%</span>}
            </header>
            <div className="mock-facts">
              <span>⏱ {m.minutes} 分鐘</span>
              <span>📄 約 {expectedCount(m)} 題</span>
              <span>🎯 合格線 {Math.round(m.pass * 100)}%</span>
              {listening && <span>🎧 含聽力</span>}
            </div>
            <p className="muted mock-about">{m.about}</p>
            {after && pct < 60 && (
              <p className="mock-hint">
                💡 建議先完成「{after.title}」（目前 {pct}%），考起來會更有感覺；想先試試看也可以直接考。
              </p>
            )}
            <div className="mock-card-foot">
              <small className="muted">{rec ? `上次 ${rec.last}%・已考 ${rec.plays} 次` : '還沒考過'}</small>
              <a className="btn primary" href={href(mockPath(lang, m.id))}>
                {rec ? '再考一次' : '開始模擬考'}
              </a>
            </div>
          </article>
        );
      })}
      <p className="muted mock-note">題目是原創的練習題，題型仿照正式考試。每次都會從題庫重新抽題，所以每次考的都不太一樣。</p>
    </div>
  );
}

// ───────── 考試頁 ─────────

interface Done {
  paper: Paper;
  /** 這份考卷的抽題種子（挑戰連結用） */
  seed: number;
  picks: (number | null)[];
  score: MockScore;
  outcome: Outcome;
  seconds: number;
}

export function MockPage({ lang, examId }: { lang: LangId; examId: string }) {
  const exam = requireExtra('mocks', lang).find((m) => m.id === examId);
  if (!exam) {
    return (
      <div className="page narrow" style={{ '--lang': META[lang].color } as CSSProperties}>
        <Empty icon="🧭" title="找不到這份模擬考">
          <a className="btn primary" href={href(mockPath(lang))}>
            回到模擬考
          </a>
        </Empty>
      </div>
    );
  }
  // 「漢字讀音」這類大題是從課程單字自動出題的：先把那幾關的題目下載好
  const stages = [...new Set(exam.sections.flatMap((x) => x.gen?.stages ?? []))];
  return (
    <CourseGate lang={lang} need={{ stages }}>
      <MockExamPage lang={lang} exam={exam} />
    </CourseGate>
  );
}

function MockExamPage({ lang, exam }: { lang: LangId; exam: MockExam }) {
  // 從挑戰連結進來：用對方的種子出同一份考卷
  const query = useRoute().query;
  const [challenge] = useState(() => parseChallenge(query));
  const [run, setRun] = useState<{ paper: Paper; seed: number; key: number } | null>(null);
  const [done, setDone] = useState<Done | null>(null);

  const start = () => {
    setDone(null);
    const seed = challenge?.seed ?? newSeed();
    setRun((r) => ({ paper: buildPaper(exam, loadedCourse(lang), mulberry32(seed)), seed, key: (r?.key ?? 0) + 1 }));
  };

  if (done) return <MockResult lang={lang} data={done} challenge={challenge} onRetry={start} />;
  if (!run) return <MockIntro lang={lang} exam={exam} challenge={challenge} onStart={start} />;
  return (
    <MockRunner
      key={run.key}
      lang={lang}
      paper={run.paper}
      onSubmit={(picks, seconds) => {
        stopSpeaking();
        const score = scorePaper(run.paper, picks);
        const outcome = finishMock({ lang, examId: exam.id, correct: score.correct, total: score.total });
        setDone({ paper: run.paper, seed: run.seed, picks, score, outcome, seconds });
      }}
    />
  );
}

function MockIntro({ lang, exam, challenge, onStart }: { lang: LangId; exam: MockExam; challenge: Challenge | null; onStart: () => void }) {
  useVoices();
  const s = useSave();
  const rec = s.mocks[exam.id];
  const listening = exam.sections.some((x) => x.listening);
  return (
    <div className="page narrow mock-intro" style={{ '--lang': META[lang].color } as CSSProperties}>
      <section className="card">
        <p className="eyebrow">{META[lang].name}實戰模擬考</p>
        <h1>{exam.title}</h1>
        {challenge && (
          <p className="mock-challenge">
            ⚔️ <b>{challenge.by}</b> 用這份考卷考了 <b>{challenge.vs}%</b>。題目和對方的一模一樣，考看看能不能超越！
          </p>
        )}
        <p className="muted">{exam.about}</p>
        <div className="mock-facts big">
          <span>⏱ 限時 {exam.minutes} 分鐘</span>
          <span>📄 約 {expectedCount(exam)} 題</span>
          <span>🎯 合格線 {Math.round(exam.pass * 100)}%</span>
        </div>
        <ol className="mock-sections">
          {exam.sections.map((x) => (
            <li key={x.id}>
              {x.listening ? '🎧' : '📖'} {x.title}
            </li>
          ))}
        </ol>
        <ul className="mock-rules muted">
          <li>可以跳題，也可以按 🚩 標記想回頭檢查的題目，最後再交卷。</li>
          <li>時間到會自動交卷。答錯不扣分，沒把握也先選一個。</li>
          {listening && <li>聽力會在第一次看到題目時自動播放，之後可以重播（正式考試只播一次）。</li>}
          <li>電腦可以用鍵盤：1–4 選答案、← → 換題、空白鍵重播聽力。</li>
        </ul>
        {listening && !canSpeak(lang) && (
          <p className="warn-text">這個瀏覽器沒有{LANG_NAME[lang]}語音，聽力題會直接顯示文字。建議改用 Chrome 或 Edge。</p>
        )}
        {rec && (
          <p className="muted">
            最佳成績 {rec.best}%・上次 {rec.last}%・已考 {rec.plays} 次
          </p>
        )}
        <div className="modal-actions">
          <a className="btn" href={href(mockPath(lang))}>
            返回
          </a>
          <button type="button" className="btn primary" onClick={onStart} autoFocus>
            {challenge ? '接受挑戰' : '開始作答'}
          </button>
        </div>
      </section>
    </div>
  );
}

function MockRunner({ lang, paper, onSubmit }: { lang: LangId; paper: Paper; onSubmit: (picks: (number | null)[], seconds: number) => void }) {
  useVoices();
  const voice = canSpeak(lang);
  const total = paper.qs.length;
  const [idx, setIdx] = useState(0);
  const [picks, setPicks] = useState<(number | null)[]>(() => paper.qs.map(() => null));
  const [flags, setFlags] = useState<Set<number>>(() => new Set());
  const [asking, setAsking] = useState<'submit' | 'exit' | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const started = useRef(Date.now());
  const deadline = started.current + paper.exam.minutes * 60_000;
  const played = useRef(new Set<string>());
  const sections = useMemo(() => paperSections(paper), [paper]);

  const q = paper.qs[idx];
  const sec = paper.exam.sections[q.section];
  const left = Math.max(0, Math.ceil((deadline - now) / 1000));
  const answered = picks.filter((p) => p !== null).length;

  const submit = () => onSubmit(picks, Math.round((Date.now() - started.current) / 1000));
  const live = useRef({ submit });
  live.current = { submit };

  // 計時：時間到自動交卷
  useEffect(() => {
    const t = setInterval(() => {
      setNow(Date.now());
      if (Date.now() >= deadline) {
        clearInterval(t);
        live.current.submit();
      }
    }, 1000);
    return () => clearInterval(t);
  }, [deadline]);

  const play = (x: PaperQ) => {
    const lines = audioLines(x);
    if (lines.length) speakScript(lines.map(parseLine), lang);
  };

  // 聽力：第一次看到這個題組時自動播放
  useEffect(() => {
    if (!audioLines(q).length || !voice || played.current.has(q.group.id)) return;
    played.current.add(q.group.id);
    const t = setTimeout(() => play(q), 350);
    return () => clearTimeout(t);
    // play 每次畫面更新都是新的函式，但只用到作答中不會變的語言，所以只看題組和語音
  }, [q.group, voice]);

  const go = (i: number) => {
    const next = Math.max(0, Math.min(total - 1, i));
    if (paper.qs[next].group !== q.group) stopSpeaking();
    setIdx(next);
  };
  const choose = (i: number) => {
    sfx.tap();
    setPicks((p) => p.map((v, k) => (k === idx ? i : v)));
  };

  const keys = useRef({ go, choose, idx, q });
  keys.current = { go, choose, idx, q };
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const k = keys.current;
      const n = Number(e.key);
      if (n >= 1 && n <= k.q.options.length) k.choose(n - 1);
      else if (e.key === 'ArrowRight') k.go(k.idx + 1);
      else if (e.key === 'ArrowLeft') k.go(k.idx - 1);
      else if (e.key === ' ' && audioLines(k.q).length) {
        e.preventDefault();
        play(k.q);
      } else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
    // 按鍵透過 keys 這個 ref 讀最新的狀態，只要註冊一次
  }, []);

  useEffect(() => () => stopSpeaking(), []);

  // 手機上題號排成一列左右滑動：換題時把目前的題號捲到中間（電腦版不會捲動，什麼都不做）
  const gridRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = gridRef.current;
    const cell = row?.querySelector<HTMLElement>('.cell.now');
    if (!row || !cell || row.scrollWidth <= row.clientWidth) return;
    const w = row.getBoundingClientRect();
    const c = cell.getBoundingClientRect();
    if (c.left < w.left || c.right > w.right) row.scrollLeft += c.left - w.left - (w.width - c.width) / 2;
  }, [idx]);

  const groupQs = paper.qs.filter((x) => x.group === q.group);
  const inGroup = groupQs.length > 1 ? `（第 ${groupQs.indexOf(q) + 1} / ${groupQs.length} 題）` : '';
  const photo = q.group.photo;
  // 照片題：有語音時選項用聽的，交卷前只顯示 (A)～(D)；沒有語音就直接印出句子
  const hideOpts = !!photo && voice;

  return (
    <div className="mock-run" style={{ '--lang': META[lang].color } as CSSProperties}>
      <header className="session-top mock-top">
        <button type="button" className="icon-btn" aria-label="離開" onClick={() => setAsking('exit')}>
          ✕
        </button>
        <div className="session-progress">
          <small>
            {sec.title}　已作答 {answered} / {total}
          </small>
          <Bar v={answered / total} color="var(--lang)" />
        </div>
        <span className={cx('mock-timer', left <= 300 && 'warn', left <= 60 && 'danger')} title="剩餘時間">
          ⏱ {fmtTime(left)}
        </span>
      </header>

      <main className="mock-body" key={idx}>
        <p className="mock-sec-intro">{sec.intro}</p>

        {photo && <Photo id={photo} />}

        {(q.group.script || photo) &&
          (voice ? (
            <div className="mock-audio">
              <button type="button" className="btn small" onClick={() => play(q)}>
                🔊 播放
              </button>
              <small className="muted">
                {photo ? '聽 (A)～(D) 四個句子' : sec.listening && groupQs.length > 1 ? '同一段對話回答好幾題' : '聽完再作答'}
                {inGroup}
              </small>
            </div>
          ) : photo ? (
            <p className="warn-text">沒有{LANG_NAME[lang]}語音，四個句子直接印在選項上。</p>
          ) : (
            <>
              <p className="warn-text">沒有{LANG_NAME[lang]}語音，改成閱讀聽力稿：</p>
              <Transcript lines={q.group.script!} lang={lang} />
            </>
          ))}

        {q.group.passage && (
          <div className="mock-passage" lang={lang}>
            <MockText s={q.group.passage} lang={lang} />
          </div>
        )}

        <div className="mock-q">
          <b className="mock-no">{q.no + 1}.</b>
          {q.q.q ? <MockText s={q.q.q} lang={lang} /> : <span className="muted">{photo ? '選出最符合照片的描述' : `選出正確的答案${inGroup}`}</span>}
        </div>

        <div className={cx('options mock-options', hideOpts ? 'letters' : 'list')}>
          {q.options.map((o, i) => (
            <button
              key={i}
              type="button"
              className={cx('opt', picks[idx] === i && 'picked')}
              onClick={() => choose(i)}
              aria-pressed={picks[idx] === i}
              aria-label={hideOpts ? `${optLetter(i)} 第 ${i + 1} 句` : undefined}
            >
              <kbd>{i + 1}</kbd>
              {hideOpts ? (
                <span className="opt-letter">{optLetter(i)}</span>
              ) : photo ? (
                <span className="opt-lettered">
                  <span className="opt-letter">{optLetter(i)}</span>
                  <Tx s={o} lang={lang} />
                </span>
              ) : (
                <Tx s={o} lang={lang} />
              )}
            </button>
          ))}
        </div>

        <div className="mock-nav">
          <button type="button" className="btn" disabled={idx === 0} onClick={() => go(idx - 1)}>
            ← 上一題
          </button>
          <button
            type="button"
            className={cx('btn flag', flags.has(idx) && 'on')}
            onClick={() =>
              setFlags((f) => {
                const n = new Set(f);
                if (n.has(idx)) n.delete(idx);
                else n.add(idx);
                return n;
              })
            }
            aria-pressed={flags.has(idx)}
          >
            🚩 {flags.has(idx) ? '已標記' : '標記'}
          </button>
          {idx < total - 1 ? (
            <button type="button" className="btn primary" onClick={() => go(idx + 1)}>
              下一題 →
            </button>
          ) : (
            <button type="button" className="btn primary" onClick={() => setAsking('submit')}>
              交卷
            </button>
          )}
        </div>
      </main>

      <footer className="mock-grid-wrap">
        <div className="mock-grid-scroll" ref={gridRef}>
          {sections.map(({ section, from, to }) => (
            <div key={section.id} className="mock-grid-sec">
              <small>{section.listening ? '🎧' : '📖'}</small>
              <div className="mock-grid">
                {paper.qs.slice(from, to + 1).map((x) => (
                  <button
                    key={x.no}
                    type="button"
                    className={cx('cell', picks[x.no] !== null && 'done', flags.has(x.no) && 'flag', x.no === idx && 'now')}
                    onClick={() => go(x.no)}
                    aria-label={`第 ${x.no + 1} 題${picks[x.no] !== null ? '（已作答）' : ''}`}
                  >
                    {x.no + 1}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button type="button" className="btn small primary mock-submit" onClick={() => setAsking('submit')}>
          交卷
        </button>
      </footer>

      {asking === 'submit' && (
        <Modal onClose={() => setAsking(null)}>
          <h2>確定要交卷嗎？</h2>
          <p className="muted">
            {answered < total ? `還有 ${total - answered} 題沒有作答，答錯不扣分，建議先選一個。` : '所有題目都作答了。'}
            {flags.size > 0 && ` 標記待確認的有 ${flags.size} 題。`}
          </p>
          <div className="modal-actions">
            <button type="button" className="btn" onClick={() => setAsking(null)}>
              再檢查一下
            </button>
            <button type="button" className="btn primary" onClick={submit}>
              交卷
            </button>
          </div>
        </Modal>
      )}
      {asking === 'exit' && (
        <Modal onClose={() => setAsking(null)}>
          <h2>要離開嗎？</h2>
          <p className="muted">現在離開的話，這次的作答不會計分。</p>
          <div className="modal-actions">
            <button type="button" className="btn" onClick={() => nav(mockPath(lang))}>
              離開
            </button>
            <button type="button" className="btn primary" onClick={() => setAsking(null)}>
              繼續作答
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ───────── 成績與檢討 ─────────

/** 把同一份考卷的挑戰傳給朋友：手機用系統的分享，電腦複製連結 */
function ChallengeShare({ lang, exam, seed, pct }: { lang: LangId; exam: MockExam; seed: number; pct: number }) {
  const name = useSave().name;
  const [msg, setMsg] = useState('');
  const url = `${location.origin}${location.pathname}#${mockPath(lang, exam.id)}?${challengeQuery({ seed, vs: pct, by: name })}`;
  const text = `我在 TriLingo 的「${exam.title}」考了 ${pct}%，用同一份考卷挑戰看看！`;
  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: exam.title, text, url });
        return;
      } catch (e) {
        if ((e as Error).name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setMsg('已經複製挑戰連結，貼給朋友吧！');
    } catch {
      setMsg(url);
    }
  };
  return (
    <section className="card mock-share">
      <div className="grow">
        <b>⚔️ 挑戰朋友</b>
        <small className="muted">朋友打開連結會考同一份考卷，考完比分數。連結裡有你的暱稱和這次的分數。</small>
        {msg && <small className="mock-share-msg">{msg}</small>}
      </div>
      <button type="button" className="btn" onClick={share}>
        分享挑戰
      </button>
    </section>
  );
}

function MockResult({ lang, data, challenge, onRetry }: { lang: LangId; data: Done; challenge: Challenge | null; onRetry: () => void }) {
  const { paper, picks, score, outcome, seconds } = data;
  const exam = paper.exam;
  const [onlyWrong, setOnlyWrong] = useState(score.correct < score.total);
  const pct = Math.round(score.pct * 100);

  useEffect(() => {
    if (score.passed) {
      sfx.complete();
      fx.fireworks(score.pct >= 0.85 ? 4 : 2);
    } else {
      sfx.fail();
    }
  }, [score]);

  const sections = paperSections(paper);
  const list = paper.qs.filter((q) => !onlyWrong || picks[q.no] !== q.answer);

  return (
    <div className="page narrow mock-result" style={{ '--lang': META[lang].color } as CSSProperties}>
      <section className="card mock-score">
        <div className="result-emoji">{score.passed ? '🎉' : '💪'}</div>
        <p className="eyebrow">{exam.title}</p>
        <h1>{score.passed ? '合格！' : '再接再厲！'}</h1>
        <div className={cx('mock-pct', score.passed ? 'ok' : 'bad')}>
          {pct}
          <small>%</small>
        </div>
        {challenge && (
          <p className={cx('mock-versus', pct > challenge.vs ? 'win' : pct === challenge.vs ? 'tie' : 'lose')}>
            你 {pct}% vs {challenge.by} {challenge.vs}%：{pct > challenge.vs ? '你贏了！🎉' : pct === challenge.vs ? '平手！' : '差一點，再挑戰一次！'}
          </p>
        )}
        <p className="muted">
          答對 {score.correct} / {score.total} 題・用時 {fmtTime(seconds)}・合格線 {Math.round(exam.pass * 100)}%
        </p>
        <div className="mock-level">
          <b>{score.level.label}</b>
          <span>{score.level.desc}</span>
        </div>
        <div className="result-extras">
          <span className="chip">+{outcome.reward.xp} XP</span>
          {outcome.record && <span className="chip gold">🏅 刷新最佳成績</span>}
          {outcome.reward.coins > 0 && (
            <span className="chip gold">
              獎勵 <Coin n={`+${outcome.reward.coins}`} />
            </span>
          )}
        </div>
      </section>

      <section className="card panel">
        <header className="panel-head">
          <h2>各大題成績</h2>
        </header>
        <ul className="mock-breakdown">
          {score.sections.map((x) => (
            <li key={x.title}>
              <div className="grow">
                <span>{x.title}</span>
                <Bar v={x.total ? x.correct / x.total : 0} color={x.correct / x.total >= exam.pass ? 'var(--ok)' : 'var(--warn, #f59e0b)'} />
              </div>
              <b>
                {x.correct} / {x.total}
              </b>
            </li>
          ))}
        </ul>
      </section>

      <NextSteps lang={lang} exam={exam} score={score} />

      <ChallengeShare lang={lang} exam={exam} seed={data.seed} pct={pct} />

      <div className="result-actions">
        <button type="button" className="btn" onClick={() => nav(mockPath(lang))}>
          回到模擬考
        </button>
        <button type="button" className="btn primary" onClick={onRetry}>
          {challenge ? '再挑戰一次（同一份考卷）' : '再考一次（重新抽題）'}
        </button>
      </div>

      <section className="card panel mock-review">
        <header className="panel-head">
          <h2>檢討答案</h2>
          <div className="seg small">
            <button type="button" className={cx(onlyWrong && 'on')} onClick={() => setOnlyWrong(true)}>
              只看答錯（{score.total - score.correct}）
            </button>
            <button type="button" className={cx(!onlyWrong && 'on')} onClick={() => setOnlyWrong(false)}>
              全部
            </button>
          </div>
        </header>
        {list.length === 0 && <p className="muted">全部答對了，太厲害了！</p>}
        {list.map((q, k) => {
          const prev = list[k - 1];
          const newSec = !prev || prev.section !== q.section;
          const newGroup = !prev || prev.group !== q.group;
          return (
            <ReviewItem key={q.no} lang={lang} q={q} pick={picks[q.no]} header={newSec ? sections.find((x) => x.index === q.section)?.section.title : undefined} showGroup={newGroup} />
          );
        })}
      </section>
    </div>
  );
}

const SKILL: Record<MockSkill, { icon: string; label: string }> = {
  vocab: { icon: '📒', label: '單字' },
  grammar: { icon: '🧩', label: '文法' },
  reading: { icon: '📖', label: '閱讀' },
  listening: { icon: '🎧', label: '聽力' },
};

/** 觀念文章的短標題（「：」前面那段） */
const shortTitle = (t: string) => t.split('：')[0];

/** 多益模擬考的大題 → 那個 Part 的解題技巧文章 */
const PART_CONCEPT: Record<string, string> = { p1: 'en.c.part1', p2: 'en.c.part2', p3: 'en.c.part34', p4: 'en.c.part34', p5: 'en.c.part5', p6: 'en.c.part6', p7: 'en.c.part7' };

interface StepLink {
  icon: string;
  label: string;
  to: string;
}

/** 依這次比較弱的大題，建議接下來去哪裡練（建議關卡的單字庫、學習路線、相關觀念、聽力特訓…） */
function NextSteps({ lang, exam, score }: { lang: LangId; exam: MockExam; score: MockScore }) {
  const s = useSave();
  const weak = weakSkills(score, exam.pass);
  if (!weak.length) return null;
  const course = OUTLINE[lang];
  const stage = exam.after ? stageOutline(exam.after) : undefined;
  const hasMistakes = mistakesOf(s, lang).ids.length > 0;

  const linksOf = (skill: MockSkill, secs: MockSection[]): StepLink[] => {
    const out: StepLink[] = [];
    if (skill === 'vocab') {
      if (stage?.units.some((u) => u.bank)) out.push({ icon: '📒', label: `${stage.short} 單字庫`, to: `/l/${lang}/bank/${stage.id}` });
      if (hasMistakes) out.push({ icon: '🎯', label: '弱點特訓', to: `/l/${lang}/weak` });
      out.push({ icon: '🧠', label: '今日複習', to: `/l/${lang}/review` });
    } else if (skill === 'listening') {
      out.push({ icon: '🎧', label: '聽力特訓', to: `/l/${lang}/play/listen` });
    } else if (stage) {
      out.push({ icon: '📚', label: `${stage.short} 學習路線`, to: `/l/${lang}/s/${stage.id}` });
    }
    // 相關的觀念文章：多益看是哪個 Part，其他語言的文法看建議關卡
    const ids = new Set(secs.map((x) => PART_CONCEPT[x.id]));
    const related = course.concepts.filter((c) => (lang === 'en' ? ids.has(c.id) : skill === 'grammar' && c.level === stage?.short));
    return [...out, ...related.slice(0, 3).map((c) => ({ icon: c.icon, label: shortTitle(c.title), to: `/l/${lang}/concept/${c.id}` }))];
  };

  return (
    <section className="card panel mock-next">
      <header className="panel-head">
        <h2>接下來這樣練</h2>
        <small className="muted">依這次沒到合格線的大題建議</small>
      </header>
      <ul className="mock-next-list">
        {weak.map(([skill, secs]) => (
          <li key={skill}>
            <span className="mock-next-icon" aria-hidden>
              {SKILL[skill].icon}
            </span>
            <div className="grow">
              <b>{SKILL[skill].label}要加強</b>
              <small className="muted">{secs.map((x) => x.title).join('、')}</small>
              <div className="mock-next-links">
                {linksOf(skill, secs).map((l) => (
                  <a key={l.to} className="chip" href={href(l.to)}>
                    <span aria-hidden>{l.icon}</span> {l.label}
                  </a>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ReviewItem({ lang, q, pick, header, showGroup }: { lang: LangId; q: PaperQ; pick: number | null; header?: string; showGroup: boolean }) {
  const ok = pick === q.answer;
  const photo = q.group.photo;
  let groupInfo: ReactNode = null;
  if (showGroup && (q.group.passage || q.group.script || photo)) {
    groupInfo = (
      <div className="mock-review-group">
        {photo && <Photo id={photo} small link />}
        {q.group.passage && (
          <div className="mock-passage small" lang={lang}>
            <MockText s={q.group.passage} lang={lang} />
          </div>
        )}
        {q.group.script && <Transcript lines={q.group.script} lang={lang} />}
        {q.group.zh && <p className="muted mock-zh">翻譯：{q.group.zh}</p>}
      </div>
    );
  }
  return (
    <>
      {header && <h3 className="group-label">{header}</h3>}
      {groupInfo}
      <article className={cx('mock-review-q', ok ? 'ok' : 'bad')}>
        <div className="mock-q">
          <b className="mock-no">{q.no + 1}.</b>
          {q.q.q ? <MockText s={q.q.q} lang={lang} /> : <span className="muted">{photo ? '（照片描述）' : '（聽力題）'}</span>}
        </div>
        <ul className="mock-review-opts">
          {q.options.map((o, i) => (
            <li key={i} className={cx(i === q.answer && 'right', i === pick && i !== q.answer && 'wrong')}>
              <span className="mark">{i === q.answer ? '✔' : i === pick ? '✘' : ''}</span>
              {photo && <span className="opt-letter">{optLetter(i)}</span>}
              <Tx s={o} lang={lang} />
            </li>
          ))}
        </ul>
        {pick === null && <p className="warn-text">沒有作答</p>}
        {q.q.t && <p className="muted mock-zh">翻譯：{q.q.t}</p>}
        {q.q.explain && <p className="fb-explain">💡 {q.q.explain}</p>}
      </article>
    </>
  );
}
