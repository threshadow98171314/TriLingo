// 真人聽寫：聽母語者的真人錄音（不是瀏覽器的合成語音），把聽到的句子打出來，對照原文找出聽漏的地方。
// 一輪 10 句，可以只練短句、中等或長句。錄音和句子的出處、授權見 content/dictation.ts。
import { Fragment, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { ResultScreen, type ResultData } from '../components/Result';
import { Bar, Ruby } from '../components/ui';
import { META } from '../content';
import { audioLicense, audioSrc, DICTATION, speakerUrl, type DictItem } from '../content/dictation';
import { shuffle } from '../core/rng';
import { sfx } from '../core/sfx';
import { finishGame } from '../core/store';
import type { LangId } from '../core/types';
import { cx } from '../core/util';
import { checkDictation, dictLevel, dictVerdict, type DictPiece, type DictResult } from '../engine/dictation';
import { LANG_NAME } from '../engine/exercises';
import { nav } from '../router';

const ROUND = 10;
type Level = 0 | 1 | 2 | 3;
const LEVELS: [Level, string][] = [
  [0, '全部'],
  [1, '短句'],
  [2, '中等'],
  [3, '長句'],
];

// ───────── 播放器 ─────────
// 整頁共用一個 <audio>：iPhone 只讓「按按鈕的當下」開始播放，同一個播放器播過一次之後，換句子才能自動播放。
let player: HTMLAudioElement | null = null;
let loaded = '';
function load(src: string): HTMLAudioElement {
  player ??= new Audio();
  if (loaded !== src) {
    player.src = src;
    loaded = src;
  }
  return player;
}

// ───────── 出題 ─────────
// 聽過的句子記在這台裝置（不進存檔）：下一輪先出還沒聽過的，都聽過了再從最早聽的開始
const SEEN_KEY = 'trilingo.dictSeen';
function loadSeen(): string[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(SEEN_KEY) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}
function markSeen(lang: LangId, file: string) {
  const key = `${lang}:${file}`;
  const list = loadSeen().filter((x) => x !== key);
  list.push(key);
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify(list.slice(-600)));
  } catch {
    // 存不了（例如無痕模式）就算了，只是出題順序不同
  }
}
function pickRound(lang: LangId, pool: DictItem[]): DictItem[] {
  const order = new Map(loadSeen().map((k, i) => [k, i]));
  const at = (it: DictItem) => order.get(`${lang}:${it.file}`);
  const fresh = shuffle(pool.filter((it) => at(it) === undefined));
  const old = pool.filter((it) => at(it) !== undefined).sort((a, b) => at(a)! - at(b)!);
  return shuffle([...fresh, ...old].slice(0, ROUND));
}

const TIP: Record<LangId, string> = {
  en: '不分大小寫、不用打標點；縮寫（I’ll、don’t）打完整的寫法也算對，數字可以打阿拉伯數字。',
  ja: '用日文輸入法打。漢字可以打漢字，也可以只打讀音：全部打平假名一定比得對。',
  ko: '用韓文輸入法打。空格（띄어쓰기）和標點不計分，只比對每個音節。',
};

const SOURCE: Record<LangId, string> = {
  en: '錄音：Tatoeba 的 CK（CC BY-NC-ND 3.0）；句子：Tatoeba（CC BY 2.0 FR）。',
  ja: '錄音：Tatoeba 的 Mizu、huizi99、yomi（CC BY-NC 4.0）；句子：Tatoeba（CC BY 2.0 FR）。',
  ko: '錄音：Pansori-TEDxKR 語料庫裡 TEDx 演講的片段（CC BY-NC-ND 4.0）。授權不允許改作，所以句子照語料庫的逐字稿（沒有標點），也不附翻譯。',
};

export function DictationPage({ lang }: { lang: LangId }) {
  const all = DICTATION[lang];
  const levels = useMemo(() => new Map(all.map((it) => [it.file, dictLevel(lang, it.text)])), [all, lang]);
  const [level, setLevel] = useState<Level>(0);
  const [round, setRound] = useState<DictItem[] | null>(null);
  const [run, setRun] = useState(0);
  const back = `/l/${lang}/arcade`;
  const poolOf = (v: Level) => (v ? all.filter((it) => levels.get(it.file) === v) : all);

  // 在按鈕的 click 裡就開始播第一句（iPhone 才不會擋）
  const start = () => {
    const r = pickRound(lang, poolOf(level));
    load(audioSrc(lang, r[0]))
      .play()
      .catch(() => {});
    setRound(r);
    setRun((n) => n + 1);
  };

  if (round) return <Round key={run} lang={lang} items={round} back={back} onAgain={start} />;

  return (
    <div className="game-page" style={{ '--lang': META[lang].color } as CSSProperties}>
      <header className="session-top">
        <button type="button" className="icon-btn" aria-label="離開" onClick={() => nav(back)}>
          ✕
        </button>
        <div className="session-progress">
          <small>真人聽寫・{LANG_NAME[lang]}</small>
          <Bar v={0} color="var(--lang)" />
        </div>
      </header>
      <main className="session-body">
        <div className="blitz-ready card dict-ready">
          <div className="empty-icon">✍️</div>
          <h1>真人聽寫</h1>
          <ul>
            <li>聽{LANG_NAME[lang]}母語者的真人錄音（不是電腦語音），把聽到的句子打出來。</li>
            <li>一輪 {ROUND} 句，可以重播，也可以按 🐢 放慢；對答案時會標出聽漏、聽錯的地方。</li>
            <li>{TIP[lang]}</li>
          </ul>
          <div className="seg dict-levels" role="radiogroup" aria-label="句子長度">
            {LEVELS.map(([v, name]) => {
              const n = poolOf(v).length;
              return (
                <button key={v} type="button" role="radio" aria-checked={level === v} className={cx(level === v && 'on')} disabled={!n} onClick={() => setLevel(v)}>
                  {name}
                  <small>{n} 句</small>
                </button>
              );
            })}
          </div>
          <button type="button" className="btn primary wide" autoFocus onClick={start}>
            開始聽寫
          </button>
          <p className="dict-source muted">
            🎙️ {SOURCE[lang]}這些錄音只能用在非商業用途。完整的出處見{' '}
            <a href="https://github.com/threshadow98171314/TriLingo#素材來源" target="_blank" rel="noreferrer">
              README 的「素材來源」
            </a>
            。
          </p>
        </div>
      </main>
    </div>
  );
}

function Round({ lang, items, back, onAgain }: { lang: LangId; items: DictItem[]; back: string; onAgain: () => void }) {
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [checked, setChecked] = useState<DictResult | null>(null);
  const [scores, setScores] = useState<number[]>([]);
  const [plays, setPlays] = useState(0);
  const [fail, setFail] = useState<'' | 'blocked' | 'error'>('');
  const [result, setResult] = useState<ResultData | null>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const it = items[idx];

  const play = (rate = 1) => {
    const a = load(audioSrc(lang, it));
    a.currentTime = 0;
    a.playbackRate = rate;
    a.play().then(
      () => {
        setFail('');
        setPlays((n) => n + 1);
      },
      (e: unknown) => {
        // 被下一個播放打斷（AbortError）不算失敗
        const name = e instanceof DOMException ? e.name : '';
        if (name === 'NotAllowedError') setFail('blocked');
        else if (name === 'NotSupportedError') setFail('error');
      },
    );
  };

  // 換句子：播放這一句，預先下載下一句
  useEffect(() => {
    setPlays(0);
    setFail('');
    play();
    const next = items[idx + 1];
    if (next) {
      const pre = new Audio();
      pre.preload = 'auto';
      pre.src = audioSrc(lang, next);
    }
    box.current?.focus();
    return () => player?.pause();
    // play 每次渲染都是新的函式，只在換句子時執行
  }, [idx]);

  const check = () => {
    if (checked) return;
    const r = checkDictation(lang, it.text, input);
    setChecked(r);
    setScores((s) => [...s, r.score]);
    markSeen(lang, it.file);
    if (r.score >= 0.9) sfx.correct(0);
    else if (r.score >= 0.6) sfx.pop();
    else sfx.wrong();
  };

  const next = () => {
    if (idx + 1 < items.length) {
      setIdx(idx + 1);
      setInput('');
      setChecked(null);
      return;
    }
    player?.pause();
    const perfect = scores.filter((x) => x >= 0.999).length;
    const avg = scores.reduce((a, b) => a + b, 0) / Math.max(1, scores.length);
    sfx.complete();
    setResult({
      emoji: '✍️',
      headline: avg >= 0.9 ? '耳朵超靈！' : avg >= 0.6 ? '聽寫完成！' : '辛苦了！',
      sub: avg >= 0.9 ? '真人說話的速度也難不倒你。' : '多聽幾次，耳朵會越來越習慣真人說話的速度。',
      outcome: finishGame({
        lang,
        game: 'dictation',
        parts: [
          ['完成真人聽寫', 5],
          ['每句得分（滿分 3）', scores.reduce((a, b) => a + Math.round(b * 3), 0)],
        ],
      }),
      lines: [
        ['平均正確率', `${Math.round(avg * 100)}%`],
        ['完全正確', `${perfect} / ${scores.length} 句`],
      ],
      back,
      backLabel: '回到遊樂場',
      again: { label: '再聽一輪', run: onAgain },
    });
  };

  if (result) return <ResultScreen data={result} lang={lang} />;

  const lic = audioLicense(it);
  const verdict = checked && dictVerdict(checked);
  return (
    <div className="game-page" style={{ '--lang': META[lang].color } as CSSProperties}>
      <header className="session-top">
        <button type="button" className="icon-btn" aria-label="離開" onClick={() => nav(back)}>
          ✕
        </button>
        <div className="session-progress">
          <small>
            真人聽寫　第 {idx + 1} / {items.length} 句
          </small>
          <Bar v={(idx + (checked ? 1 : 0)) / items.length} color="var(--lang)" />
        </div>
      </header>

      <main key={idx} className="session-body dict-body">
        <div className="dict-audio">
          <button type="button" className="speak lg" onClick={() => play()} aria-label="播放錄音">
            🔊
          </button>
          <button type="button" className="speak slow" onClick={() => play(0.75)} aria-label="慢速播放">
            🐢
          </button>
        </div>
        <p className={cx('dict-status', fail && 'warn')} role="status">
          {fail === 'blocked' ? '瀏覽器擋下了自動播放，請按 🔊 播放。' : fail === 'error' ? '錄音載入失敗，請確認網路連線後再按 🔊。' : plays > 0 ? `已播放 ${plays} 次` : '載入錄音中…'}
        </p>

        <textarea
          ref={box}
          className="dict-input"
          lang={lang}
          rows={2}
          value={input}
          readOnly={!!checked}
          placeholder="把聽到的句子打出來…"
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          aria-label="聽寫"
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            // 輸入法選字時按的 Enter 不算；Shift＋Enter 換行
            if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing || e.keyCode === 229) return;
            e.preventDefault();
            if (checked) next();
            else check();
          }}
        />

        {!checked || !verdict ? (
          <button type="button" className="btn primary wide" onClick={check}>
            {input.trim() ? '對答案' : '聽不出來，看答案'}
          </button>
        ) : (
          <section className={cx('dict-check card', checked.perfect ? 'ok' : checked.score >= 0.6 ? 'near' : 'bad')}>
            <header>
              <b>
                {verdict.icon} {verdict.text}
              </b>
              <span className="dict-score">{Math.round(checked.score * 100)}%</span>
            </header>
            <p className="dict-label">原文</p>
            <Pieces lang={lang} pieces={checked.ref} kind="ref" />
            {checked.got.length > 0 && !checked.perfect && (
              <>
                <p className="dict-label">你打的</p>
                <Pieces lang={lang} pieces={checked.got} kind="got" />
              </>
            )}
            {it.zh && <p className="dict-zh">{it.zh}</p>}
            <p className="dict-credit muted">
              🎙️{' '}
              <a href={speakerUrl(it)} target="_blank" rel="noreferrer">
                {it.src === 'pansori' ? `${it.by}（TEDx 演講）` : it.by}
              </a>
              ・
              <a href={lic.url} target="_blank" rel="noreferrer">
                {lic.name}
              </a>
              ・
              {it.src === 'tatoeba' ? (
                <>
                  句子：
                  <a href={`https://tatoeba.org/sentences/show/${it.sid}`} target="_blank" rel="noreferrer">
                    {it.owner}（Tatoeba #{it.sid}）
                  </a>
                </>
              ) : (
                <a href="https://openslr.org/58/" target="_blank" rel="noreferrer">
                  Pansori-TEDxKR 語料庫
                </a>
              )}
            </p>
            <div className="dict-actions">
              <button type="button" className="btn" onClick={() => play()}>
                🔊 再聽一次
              </button>
              <button type="button" className="btn primary" onClick={next} autoFocus>
                {idx + 1 < items.length ? '下一句 →' : '看結果'}
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

/** 原文（聽漏的地方標紅）或自己打的（打錯、多打的地方劃掉） */
function Pieces({ lang, pieces, kind }: { lang: LangId; pieces: DictPiece[]; kind: 'ref' | 'got' }) {
  // 英文一個字一段，字和字之間補回空格（空格不畫底線）
  const gap = lang === 'en' ? ' ' : '';
  return (
    <p className={cx('dict-pieces', kind)} lang={lang}>
      {pieces.map((p, i) => (
        <Fragment key={i}>
          {i > 0 && gap}
          <span className={cx(!p.skip && (p.ok ? 'hit' : 'miss'))}>{p.r ? <Ruby s={`${p.s}[${p.r}]`} /> : p.s}</span>
        </Fragment>
      ))}
    </p>
  );
}
