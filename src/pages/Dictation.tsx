// 真人聽寫：聽母語者的真人錄音（不是瀏覽器的合成語音），把聽到的句子打出來，對照原文找出聽漏的地方。
// 一輪 10 句，可以只練短句、中等或長句，也可以複習之前沒聽好的句子。錄音和句子的出處、授權見 content/dictation.ts。
import { Fragment, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { ResultScreen, type ResultData } from '../components/Result';
import { Bar, Ruby } from '../components/ui';
import { META } from '../content';
import { audioLicense, audioSrc, DICTATION, isQuiet, speakerUrl, type DictItem } from '../content/dictation';
import { loadList, saveList, SEEN_KEY, WEAK_KEY } from '../core/dictMemory';
import { DICT_CLEAR, DICT_XP, dictationReward } from '../core/gameRules';
import { shuffle } from '../core/rng';
import { sfx } from '../core/sfx';
import { finishGame } from '../core/store';
import type { LangId } from '../core/types';
import { cx } from '../core/util';
import { checkDictation, convertInput, dictHint, dictLevel, dictVerdict, type DictPiece, type DictResult } from '../engine/dictation';
import { LANG_NAME } from '../engine/exercises';
import { nav } from '../router';

const ROUND = 10;
/** 低於這個分數的句子留著複習 */
const WEAK_BELOW = 0.9;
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
/** 從頭播放一句 */
function playFromStart(lang: LangId, it: DictItem, rate = 1): Promise<void> {
  const a = load(audioSrc(lang, it));
  a.currentTime = 0;
  a.playbackRate = rate;
  return a.play();
}

// ───────── 出題 ─────────
// 聽過的句子、沒聽好的句子都記在這台裝置（不進存檔，見 core/dictMemory.ts）：
// 下一輪先出還沒聽過的，都聽過了再從最早聽的開始；沒聽好的（低於 90 分）可以另外複習，之後聽對了就拿掉。
function remember(lang: LangId, it: DictItem, score: number) {
  const key = `${lang}:${it.file}`;
  saveList(SEEN_KEY, [...loadList(SEEN_KEY).filter((x) => x !== key), key], 600);
  const weak = loadList(WEAK_KEY).filter((x) => x !== key);
  saveList(WEAK_KEY, score < WEAK_BELOW ? [...weak, key] : weak, 300);
}
/** 要複習的句子，最早記下的在前面 */
function weakItems(lang: LangId): DictItem[] {
  const byFile = new Map(DICTATION[lang].map((it) => [it.file, it]));
  const prefix = `${lang}:`;
  return loadList(WEAK_KEY)
    .filter((k) => k.startsWith(prefix))
    .map((k) => byFile.get(k.slice(prefix.length)))
    .filter((it): it is DictItem => !!it);
}
function pickRound(lang: LangId, pool: DictItem[]): DictItem[] {
  const order = new Map(loadList(SEEN_KEY).map((k, i) => [k, i]));
  const at = (it: DictItem) => order.get(`${lang}:${it.file}`);
  const fresh = shuffle(pool.filter((it) => at(it) === undefined));
  const old = pool.filter((it) => at(it) !== undefined).sort((a, b) => at(a)! - at(b)!);
  return shuffle([...fresh, ...old].slice(0, ROUND));
}

const TIP: Record<LangId, string> = {
  en: '不分大小寫、不用打標點；縮寫（I’ll、don’t）打完整的寫法也算對，數字可以打阿拉伯數字。',
  ja: '用日文輸入法打，漢字可以打漢字，也可以只打讀音。沒有日文輸入法時，直接打羅馬拼音（watashi wa…）也可以，會自動轉成假名。',
  ko: '用韓文輸入法打；沒有韓文輸入法時，照韓文鍵盤的位置打英文字母也可以（dkssud → 안녕）。空格（띄어쓰기）和標點不計分，只比對每個音節。',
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
  const [round, setRound] = useState<{ items: DictItem[]; review: boolean } | null>(null);
  const [run, setRun] = useState(0);
  const back = `/l/${lang}/arcade`;
  const poolOf = (v: Level) => (v ? all.filter((it) => levels.get(it.file) === v) : all);

  // 在按鈕的 click 裡就開始播第一句（iPhone 才不會擋）。要複習卻已經沒有句子時，改出新的一輪
  const start = (review: boolean) => {
    const weak = review ? weakItems(lang) : [];
    const items = weak.length ? shuffle(weak.slice(0, ROUND)) : pickRound(lang, poolOf(level));
    playFromStart(lang, items[0]).catch(() => {});
    setRound({ items, review: weak.length > 0 });
    setRun((n) => n + 1);
  };

  // 複習的句子有長有短，算「全部」
  if (round) return <Round key={run} lang={lang} items={round.items} level={round.review ? 0 : level} review={round.review} back={back} onAgain={() => start(round.review)} />;

  const weak = weakItems(lang).length;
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
            <li>一輪 {ROUND} 句，可以重播、按 🐢 放慢，卡住時看 💡 提示；對答案時會標出聽漏、聽錯的地方，沒聽好的句子會留下來給你複習。</li>
            <li>
              句子越長，獎勵越多：短句、中等、長句每句最多 {DICT_XP[1]}／{DICT_XP[2]}／{DICT_XP[3]} XP；平均正確率 {DICT_CLEAR * 100}% 以上還有金幣（短句除外）。
            </li>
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
          <button type="button" className="btn primary wide" autoFocus onClick={() => start(false)}>
            開始聽寫
          </button>
          {weak > 0 && (
            <button type="button" className="btn wide" onClick={() => start(true)}>
              🔁 複習沒聽好的句子（{weak} 句）
            </button>
          )}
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

function Round({ lang, items, level, review, back, onAgain }: { lang: LangId; items: DictItem[]; level: Level; review: boolean; back: string; onAgain: () => void }) {
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [checked, setChecked] = useState<DictResult | null>(null);
  const [scores, setScores] = useState<number[]>([]);
  const [plays, setPlays] = useState(0);
  const [fail, setFail] = useState<'' | 'blocked' | 'error'>('');
  const [hint, setHint] = useState(false);
  const [composing, setComposing] = useState(false);
  const [result, setResult] = useState<ResultData | null>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const it = items[idx];
  // 沒有輸入法時打的英文字母轉成假名、韓文的樣子（用輸入法選字的途中不顯示，免得閃來閃去）
  const conv = useMemo(() => (composing ? null : convertInput(lang, it.text, input)), [composing, lang, it, input]);

  const play = (rate = 1) => {
    playFromStart(lang, it, rate).then(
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
    setHint(false);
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

  // 電腦：單按一下 Ctrl 重播（按住 Ctrl 再按其他鍵的快捷鍵、Ctrl＋點擊都不算）
  const replay = useRef(play);
  replay.current = play;
  const over = !!result;
  useEffect(() => {
    if (over) return;
    let armed = false;
    const down = (e: KeyboardEvent) => {
      armed = e.key === 'Control' && (armed || !e.repeat);
    };
    const up = (e: KeyboardEvent) => {
      if (e.key === 'Control' && armed) replay.current();
      armed = false;
    };
    const reset = () => {
      armed = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('pointerdown', reset);
    window.addEventListener('blur', reset);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('pointerdown', reset);
      window.removeEventListener('blur', reset);
    };
  }, [over]);

  const check = () => {
    if (checked) return;
    const r = checkDictation(lang, it.text, input);
    setChecked(r);
    setScores((s) => [...s, r.score]);
    remember(lang, it, r.score);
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
    const weakLeft = weakItems(lang).length;
    const reward = dictationReward(level, review ? '完成聽寫複習' : '完成真人聽寫', items.map((x, i) => ({ level: dictLevel(lang, x.text), score: scores[i] ?? 0 })));
    sfx.complete();
    setResult({
      emoji: '✍️',
      headline: avg >= 0.9 ? '耳朵超靈！' : avg >= 0.6 ? '聽寫完成！' : '辛苦了！',
      sub: avg >= 0.9 ? '真人說話的速度也難不倒你。' : '多聽幾次，耳朵會越來越習慣真人說話的速度。',
      outcome: finishGame({ lang, game: 'dictation', parts: reward.parts, coins: reward.coins }),
      lines: [
        ['平均正確率', `${Math.round(avg * 100)}%`],
        ['完全正確', `${perfect} / ${scores.length} 句`],
        ...(weakLeft ? ([['待複習', `${weakLeft} 句`]] as [string, string][]) : []),
      ],
      extra: <DictReview lang={lang} items={items} scores={scores} />,
      back,
      backLabel: '回到遊樂場',
      again: { label: review && weakLeft ? '再複習一輪' : review ? '聽新的一輪' : '再聽一輪', run: onAgain },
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
            {review ? '聽寫複習' : '真人聽寫'}　第 {idx + 1} / {items.length} 句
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
          {fail === 'blocked' ? '瀏覽器擋下了自動播放，請按 🔊 播放。' : fail === 'error' ? '錄音載入失敗，請確認網路連線後再按 🔊。' : plays > 0 ? `已播放 ${plays} 次${isQuiet(it) ? '・這段原始錄音比較小聲，可以把音量調大' : ''}` : '載入錄音中…'}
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
          onCompositionStart={() => setComposing(true)}
          onCompositionEnd={() => setComposing(false)}
          onKeyDown={(e) => {
            // 輸入法選字時按的 Enter 不算；Shift＋Enter 換行
            if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing || e.keyCode === 229) return;
            e.preventDefault();
            // 按住不放的 Enter 只算一次，免得一路跳過好幾句
            if (e.repeat) return;
            if (checked) next();
            else if (input.trim()) check();
            // 還沒打字時 Enter 是重播：不會一不小心就看到答案
            else play();
          }}
        />

        {!checked || !verdict ? (
          <>
            {conv !== null && (
              <p className="dict-conv">
                <span className="muted">{lang === 'ja' ? '轉成假名' : '轉成韓文'}：</span>
                <span lang={lang}>{conv.trim() || '…'}</span>
              </p>
            )}
            <div className="dict-tools">
              {hint ? (
                <p className="dict-hint">💡 {dictHint(lang, it.text, it.zh)}</p>
              ) : (
                <button type="button" className="link-btn" onClick={() => setHint(true)}>
                  💡 看提示
                </button>
              )}
              <span className="dict-keys muted">
                <kbd>Ctrl</kbd> 重播・<kbd>Enter</kbd> 對答案
              </span>
            </div>
            <button type="button" className="btn primary wide" onClick={check}>
              {input.trim() ? '對答案' : '聽不出來，看答案'}
            </button>
          </>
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
                <p className="dict-label">你打的{conv !== null && (lang === 'ja' ? '（轉成假名）' : '（轉成韓文）')}</p>
                <Pieces lang={lang} pieces={checked.got} kind="got" />
              </>
            )}
            {!checked.perfect && checked.notes.length > 0 && (
              <ul className="dict-notes" aria-label="錯在哪裡">
                {checked.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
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
              {/* 按住 Enter 時重複送出的按鍵不算，免得一路跳過好幾句 */}
              <button type="button" className="btn primary" onClick={next} onKeyDown={(e) => e.repeat && e.preventDefault()} autoFocus>
                {idx + 1 < items.length ? '下一句 →' : '看結果'}
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

/** 原文（聽漏的地方標紅）或自己打的（打錯、多打的地方劃掉）；只差一點的地方用橘色 */
function Pieces({ lang, pieces, kind }: { lang: LangId; pieces: DictPiece[]; kind: 'ref' | 'got' }) {
  // 英文一個字一段，字和字之間補回空格（空格不畫底線）
  const gap = lang === 'en' ? ' ' : '';
  return (
    <p className={cx('dict-pieces', kind)} lang={lang}>
      {pieces.map((p, i) => (
        <Fragment key={i}>
          {i > 0 && gap}
          <span className={cx(!p.skip && (p.ok ? 'hit' : p.near ? 'miss near' : 'miss'))}>{p.r ? <Ruby s={`${p.s}[${p.r}]`} /> : p.s}</span>
        </Fragment>
      ))}
    </p>
  );
}

/** 結算畫面的逐句檢討：每一句的分數，按 🔊 可以再聽一次 */
function DictReview({ lang, items, scores }: { lang: LangId; items: DictItem[]; scores: number[] }) {
  const missed = scores.filter((s) => s < 0.999).length;
  return (
    <details className="dict-review">
      <summary>逐句檢討{missed ? `（${missed} 句沒有全對）` : '（全部正確）'}</summary>
      <ol>
        {items.map((it, i) => {
          const s = scores[i] ?? 0;
          return (
            <li key={it.file} className={s >= 0.999 ? 'ok' : s >= 0.6 ? 'near' : 'bad'}>
              <button type="button" className="speak sm" aria-label="再聽一次" onClick={() => playFromStart(lang, it).catch(() => {})}>
                🔊
              </button>
              <div>
                <p lang={lang}>
                  {/* 兩種讀法（あした/あす）用全形斜線分開 */}
                  <Ruby s={it.text.replace(/\[([^\]]*)\]/g, (_, r: string) => `[${r.split('/').join('／')}]`)} />
                </p>
                {it.zh && <small>{it.zh}</small>}
              </div>
              <b>{Math.round(s * 100)}%</b>
            </li>
          );
        })}
      </ol>
    </details>
  );
}
