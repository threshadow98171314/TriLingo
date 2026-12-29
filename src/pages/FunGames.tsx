// 遊樂場的兩個小遊戲：看圖猜字（圖片題），分類大挑戰（把字放進正確的主題／詞性）。難度的數字在 core/gameRules.ts。
import { useState, type CSSProperties } from 'react';
import { Leveled, type Locked, type Play } from '../components/Levels';
import { ResultScreen, type ResultData } from '../components/Result';
import { Session } from '../components/Session';
import { Bar, SpeakBtn, Tx } from '../components/ui';
import { courseIndex, META } from '../content';
import { LEVEL_INFO, type GameLevel } from '../core/gameLevels';
import { picsReward, SORT, sortReward } from '../core/gameRules';
import { learnedVocab, UNLOCK } from '../core/progress';
import { shuffle } from '../core/rng';
import { sfx } from '../core/sfx';
import { finishGame, getSave, recordAnswer, type SessionStats } from '../core/store';
import { useVoices } from '../core/tts';
import type { LangId, VocabItem } from '../core/types';
import { cx } from '../core/util';
import { front, isVocab, LANG_NAME, picEx, sayOf, spellEx, type Exercise } from '../engine/exercises';
import { pictureOf } from '../engine/pictures';
import { pickPos, topicSorter, type SortGroup } from '../engine/topics';
import { nav } from '../router';
import { Blocked, ctxOf, statLines } from './Practice';

// ───────── 看圖猜字 ─────────

/** 困難（看圖拼字）至少要有幾個拼得出來的字 */
const HARD_PICS = 8;

/** 學過、有插圖的字 */
const picWords = (lang: LangId) => learnedVocab(getSave(), lang).filter((i) => i.kind !== 'char' && pictureOf(i.m));

/** 看圖拼字：用字卡把圖片的單字拼出來 */
function picSpell(i: VocabItem, lang: LangId): Exercise | null {
  const ex = spellEx(i, courseIndex(lang).items.get(i.id)!.unit.items.filter(isVocab), ctxOf(lang));
  return ex && { ...ex, pic: pictureOf(i.m), label: `看圖，拼出這個${LANG_NAME[lang]}單字` };
}

function buildPics(lang: LangId, level: GameLevel): Exercise[] {
  const idx = courseIndex(lang).items;
  const out: Exercise[] = [];
  const ctx = { ...ctxOf(lang), wrong: level === 'easy' ? 2 : 3 };
  for (const i of shuffle(picWords(lang))) {
    if (out.length >= 10) break;
    const pool = idx.get(i.id)!.unit.items.filter(isVocab);
    const ex = level === 'hard' ? picSpell(i, lang) : (out.length % 2 === 1 && picEx(i, pool, ctx, 'pic2w')) || picEx(i, pool, ctx, 'w2pic');
    if (ex) out.push(ex);
  }
  return out;
}

export function PicturesPage({ lang }: { lang: LangId }) {
  useVoices();
  const [words] = useState(() => picWords(lang));
  const [spellable] = useState(() => words.filter((i) => picSpell(i, lang)).length);
  if (words.length < UNLOCK.pics) {
    return (
      <Blocked lang={lang} icon="🖼️" title="看圖猜字尚未解鎖" back={`/l/${lang}`}>
        學會 {UNLOCK.pics} 個有插圖的字（動物、食物、地點、日用品…）之後就能開始。
      </Blocked>
    );
  }
  const locked: Locked = spellable < HARD_PICS ? { hard: `再學會 ${HARD_PICS - spellable} 個有插圖的字就能挑戰` } : {};
  return (
    <Leveled
      lang={lang}
      game="pics"
      icon="🖼️"
      title="看圖猜字"
      rules={['看插圖選出單字，或看單字選出插圖；困難要把單字拼出來。', '一場 10 題（有插圖的字還不多時會少一點），答錯的會再考一次。']}
      locked={locked}
    >
      {(play) => <PicturesGame lang={lang} play={play} />}
    </Leveled>
  );
}

function PicturesGame({ lang, play }: { lang: LangId; play: Play }) {
  const { level } = play;
  const [exercises] = useState(() => buildPics(lang, level));
  const back = `/l/${lang}/arcade`;
  const onFinish = (stats: SessionStats): ResultData => {
    const outcome = finishGame({ lang, game: 'pics', level, ...picsReward(level, { correct: stats.correct, total: stats.graded }), maxCombo: stats.maxCombo });
    return {
      emoji: '🖼️',
      headline: '看圖猜字完成！',
      sub: stats.correct === stats.graded ? '每一張圖都認得，太厲害了！' : '答錯的字已經排進複習。',
      outcome,
      lines: statLines(stats),
      back,
      backLabel: '回到遊樂場',
      ...play.end(outcome, '再玩一輪'),
    };
  };
  return <Session lang={lang} title={`看圖猜字・${LEVEL_INFO[level].name}`} exercises={exercises} mode="game" exitTo={back} onFinish={onFinish} />;
}

// ───────── 分類大挑戰 ─────────

interface Chip {
  item: VocabItem;
  bucket: string;
}

interface Round {
  buckets: SortGroup[];
  chips: Chip[];
  /** 這一回合在分什麼 */
  kind: 'topic' | 'pos';
}

/** 主題和詞性從哪裡挑字：見 engine/topics.ts（每個字在同一回合只有一個正確答案） */
function sorterOf(lang: LangId) {
  const learned = learnedVocab(getSave(), lang).filter((i) => i.kind !== 'char');
  const known = [...courseIndex(lang).items.values()].map((x) => x.item).filter(isVocab);
  return { learned, topics: topicSorter(lang, learned, known) };
}

function makeRounds(lang: LangId, level: GameLevel): Round[] {
  const { learned, topics } = sorterOf(lang);
  const rounds: Round[] = [];
  const used = new Set<string>();
  for (const [r, want] of SORT[level].groups.entries()) {
    // 英文第二回合改分詞性（多益 Part 5 最常考的就是詞性）
    const byPos = lang === 'en' && r === 1;
    // 學過的主題還不夠多時，少分一類
    let picked: SortGroup[] | null = null;
    let kind: Round['kind'] = 'topic';
    for (let n = want; n >= 2 && !picked; n--) {
      const pos = byPos ? pickPos(learned, n) : null;
      picked = pos ?? topics.pick(n, undefined, used);
      kind = pos ? 'pos' : 'topic';
    }
    if (!picked) return [];
    for (const g of picked) used.add(g.id);
    rounds.push({ buckets: picked, chips: shuffle(picked.flatMap((g) => g.items.map((item) => ({ item, bucket: g.id })))), kind });
  }
  return rounds;
}

/** 困難最後一回合要分成 4 類 */
const HARD_TOPICS = 4;

export function SortPage({ lang }: { lang: LangId }) {
  useVoices();
  const [hard] = useState(() => !!sorterOf(lang).topics.pick(HARD_TOPICS));
  const [playable] = useState(() => makeRounds(lang, 'easy').length > 0);
  if (!playable) {
    return (
      <Blocked lang={lang} icon="🗂️" title="分類大挑戰尚未解鎖" back={`/l/${lang}`}>
        至少要有兩個主題各學會 3 個字，才分得出類別，例如數字、家人、食物、交通。
      </Blocked>
    );
  }
  const locked: Locked = hard ? {} : { hard: `有 ${HARD_TOPICS} 個不同的主題（食物、交通、動物…）各學會 3 個字，就能挑戰` };
  return (
    <Leveled
      lang={lang}
      game="sort"
      icon="🗂️"
      title="分類大挑戰"
      rules={[
        '一共 3 回合：先點一個字，再點它的分類，全部放好後按「檢查」。',
        lang === 'en' ? '第二回合分的是詞性：名詞、動詞、形容詞、副詞。' : '每個字都是你學過的字，想想它的意思和哪個主題有關。',
      ]}
      locked={locked}
    >
      {(play) => <SortGame lang={lang} play={play} />}
    </Leveled>
  );
}

function SortGame({ lang, play }: { lang: LangId; play: Play }) {
  const { level } = play;
  const back = `/l/${lang}/arcade`;
  const [rounds] = useState(() => makeRounds(lang, level));
  const [ri, setRi] = useState(0);
  /** 每個字目前放在哪一個分類（還沒放是 undefined） */
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [sel, setSel] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState({ right: 0, total: 0, start: Date.now() });
  const [result, setResult] = useState<ResultData | null>(null);
  const round = rounds[ri];
  const allPlaced = round.chips.every((c) => placed[c.item.id]);

  const put = (bucket: string) => {
    if (!sel || checked) return;
    sfx.tap();
    setPlaced((p) => ({ ...p, [sel]: bucket }));
    setSel(null);
  };
  const check = () => {
    if (!allPlaced || checked) return;
    let right = 0;
    for (const c of round.chips) {
      const ok = placed[c.item.id] === c.bucket;
      if (ok) right++;
      recordAnswer(c.item.id, ok, 'game');
    }
    if (right === round.chips.length) sfx.correct(3);
    else sfx.wrong();
    setScore((s) => ({ ...s, right: s.right + right, total: s.total + round.chips.length }));
    setChecked(true);
  };
  const next = () => {
    if (ri + 1 < rounds.length) {
      setRi(ri + 1);
      setPlaced({});
      setSel(null);
      setChecked(false);
      return;
    }
    const stats: SessionStats = { graded: score.total, correct: score.right, maxCombo: 0, seconds: Math.round((Date.now() - score.start) / 1000) };
    const outcome = finishGame({ lang, game: 'sort', level, ...sortReward(level, { right: score.right, total: score.total }) });
    setResult({
      emoji: '🗂️',
      headline: score.right === score.total ? '全部分對了！' : '分類大挑戰完成！',
      sub: '分錯的字已經排進複習。分類記憶法：把字和情境綁在一起，記得更牢。',
      outcome,
      // 分類沒有連擊
      lines: statLines(stats).filter(([label]) => label !== '最高連擊'),
      back,
      backLabel: '回到遊樂場',
      ...play.end(outcome, '再玩一次'),
    });
  };

  if (result) return <ResultScreen data={result} lang={lang} />;

  const loose = round.chips.filter((c) => !placed[c.item.id]);
  return (
    <div className="game-page sort-game" style={{ '--lang': META[lang].color } as CSSProperties}>
      <header className="session-top">
        <button type="button" className="icon-btn" aria-label="離開" onClick={() => nav(back)}>
          ✕
        </button>
        <div className="session-progress">
          <small>
            分類大挑戰・{LEVEL_INFO[level].name}・第 {ri + 1} / {rounds.length} 回合
          </small>
          <Bar v={(ri + (checked ? 1 : 0)) / rounds.length} color="var(--lang)" />
        </div>
        <div className="combo on">
          {score.right} / {score.total}
        </div>
      </header>
      <main className="session-body">
        <p className="ex-label">{round.kind === 'pos' ? '這些英文字是什麼詞性？先點一個字，再點它的詞性' : '這些字屬於哪個主題？先點一個字，再點它的分類'}</p>
        <div className="sort-pool">
          {loose.map((c) => (
            <button key={c.item.id} type="button" className={cx('sort-chip', sel === c.item.id && 'sel')} onClick={() => setSel(sel === c.item.id ? null : c.item.id)}>
              <Tx s={front(c.item, lang)} lang={lang} />
            </button>
          ))}
          {!loose.length && !checked && <span className="muted">全部放好了，按「檢查」看看對不對！</span>}
        </div>
        <div className={cx('sort-buckets', round.buckets.length === 3 && 'three')}>
          {round.buckets.map((b) => (
            <div
              key={b.id}
              className={cx('sort-bucket card', sel && !checked && 'ready')}
              onClick={() => put(b.id)}
              onKeyDown={(e) => {
                if (e.target !== e.currentTarget || (e.key !== 'Enter' && e.key !== ' ')) return;
                e.preventDefault();
                put(b.id);
              }}
              role="button"
              tabIndex={0}
            >
              <header>
                <span className="sort-icon">{b.icon}</span>
                <b>{b.title}</b>
              </header>
              <div className="sort-in">
                {round.chips
                  .filter((c) => placed[c.item.id] === b.id)
                  .map((c) => {
                    const ok = c.bucket === b.id;
                    const word = <Tx s={front(c.item, lang)} lang={lang} />;
                    // 對過答案的字卡裡有喇叭按鈕，所以字卡本身不能再是按鈕
                    if (checked) {
                      return (
                        <span key={c.item.id} className={cx('sort-chip in', ok ? 'right' : 'wrong')}>
                          {word}
                          <small>
                            {c.item.m}
                            {!ok && `（→ ${round.buckets.find((x) => x.id === c.bucket)?.title}）`}
                          </small>
                          <SpeakBtn text={sayOf(c.item)} lang={lang} size="sm" />
                        </span>
                      );
                    }
                    return (
                      <button
                        key={c.item.id}
                        type="button"
                        className="sort-chip in"
                        title="放回去"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPlaced((p) => {
                            const { [c.item.id]: _, ...rest } = p;
                            return rest;
                          });
                        }}
                      >
                        {word}
                      </button>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </main>
      <footer className="session-foot">
        {checked ? (
          <button type="button" className="btn primary wide" onClick={next} autoFocus>
            {ri + 1 < rounds.length ? '下一回合' : '看結果'}
          </button>
        ) : (
          <button type="button" className="btn primary wide" disabled={!allPlaced} onClick={check}>
            檢查
          </button>
        )}
      </footer>
    </div>
  );
}
