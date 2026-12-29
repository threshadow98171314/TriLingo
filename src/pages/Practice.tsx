// 用 Session 流程跑的練習：課程（含單元測驗）、今天的學習、複習、弱點特訓、聽力特訓、打字特訓、段位晉級賽
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { Leveled, type Locked, type Play } from '../components/Levels';
import { RankEmblem } from '../components/RankEmblem';
import type { ResultData } from '../components/Result';
import { Session } from '../components/Session';
import { Empty } from '../components/ui';
import { courseIndex, META, stageOutline } from '../content';
import { LEVEL_INFO, type GameLevel } from '../core/gameLevels';
import { LISTEN, listenReward, TYPING, typingReward } from '../core/gameRules';
import { mistakesOf, WEAK_BATCH } from '../core/mistakes';
import { dueItems, learnedItems, learnedVocab, nextBankLesson, stageState, UNLOCK, weakestItems } from '../core/progress';
import { pickPromo, PROMO_RETRY_XP, promoNeed, promoSize, promoState } from '../core/promo';
import { rankIn, TIERS, TOP_TIER } from '../core/ranks';
import { shuffle } from '../core/rng';
import { BOSS_PASS, finishGame, finishLesson, finishPromo, getSave, markCert, useSave, type SessionStats } from '../core/store';
import { TODAY_REVIEW, todayLesson } from '../core/today';
import { canSpeak, listenMuted, unmuteListening, useVoices } from '../core/tts';
import type { Item, LangId, VocabItem } from '../core/types';
import { fmtTime } from '../core/util';
import { buildLesson, buildListening, buildReview, isVocab, LANG_NAME, typedAnswer, typeWordEx, type Ctx, type Exercise } from '../engine/exercises';
import { lookAlikes } from '../engine/likeness';
import { href, lessonPath, nav, stagePath } from '../router';

// 「現在不方便聽」期間不出聽力題
/** 這個語言要不要出打字題（設定頁可以分別關掉日文、韓文） */
function typingOn(lang: LangId): boolean {
  const s = getSave().settings;
  return lang === 'ja' ? s.jaTyping : lang === 'ko' ? s.koTyping : false;
}

export function ctxOf(lang: LangId): Ctx {
  let spare: VocabItem[][] | undefined;
  return {
    lang,
    rng: Math.random,
    canListen: canSpeak(lang) && !listenMuted(),
    typing: typingOn(lang),
    // 同一個單元湊不滿錯的選項時：先用學過的字，再用已經下載的其他字
    spare: () => (spare ??= [learnedVocab(getSave(), lang), [...courseIndex(lang).items.values()].map((r) => r.item).filter(isVocab)]),
  };
}

export const statLines = (st: SessionStats): [string, string][] => [
  ['答對率', `${st.graded ? Math.round((st.correct / st.graded) * 100) : 100}%`],
  ['最高連擊', String(st.maxCombo)],
  ['用時', fmtTime(st.seconds)],
];

/** 還不能玩的時候顯示的說明頁 */
export function Blocked({ lang, icon, title, back, children }: { lang: LangId; icon: string; title: string; back: string; children: ReactNode }) {
  return (
    <div className="page narrow" style={{ '--lang': META[lang].color } as CSSProperties}>
      <Empty icon={icon} title={title}>
        <p className="muted">{children}</p>
        <a className="btn primary" href={href(back)}>
          回去看看
        </a>
      </Empty>
    </div>
  );
}

// ───────── 課程／單元測驗 ─────────

/** today：從「今天的學習」來的，上完課回到「今天」頁 */
export function LessonPage({ lang, lessonId, today = false }: { lang: LangId; lessonId: string; today?: boolean }) {
  const ref = courseIndex(lang).lessons.get(lessonId);
  const build = () => (ref ? buildLesson(ref.unit, ref.lesson, ctxOf(lang), (id) => !!getSave().items[id]) : []);
  // 題目是隨機產生的，放在 state 裡才不會在重新渲染時換掉
  const [{ run, exercises }, setGame] = useState(() => ({ run: 0, exercises: build() }));

  if (!ref || !exercises.length) {
    return (
      <Blocked lang={lang} icon="🧭" title="找不到這堂課" back={`/l/${lang}`}>
        這個連結對應的課程不存在，可能是內容更新後改了位置。
      </Blocked>
    );
  }

  const { unit, lesson, stage } = ref;
  const back = stagePath(lang, stage.id);
  const again = (label: string) => ({ label, run: () => setGame((g) => ({ run: g.run + 1, exercises: build() })) });

  const onFinish = (stats: SessionStats): ResultData => {
    const res = lessonResult(stats);
    // 今天的學習：複習和新課都做完了，主要按鈕回到「今天」頁（剛完成整條學習路線的話，先看證書）
    return today && res.outcome.passed && !res.next?.to.endsWith('?cert=1') ? { ...res, emoji: '☀️', next: { label: '完成！回到今天', to: '/' } } : res;
  };

  const lessonResult = (stats: SessionStats): ResultData => {
    const outcome = finishLesson({ lang, unit, lesson, stats });
    const lines = statLines(stats);
    const base = { outcome, lines, back, backLabel: '回到路線' };

    if (lesson.boss) {
      if (!outcome.passed) {
        return {
          ...base,
          emoji: '💪',
          headline: '差一點點！',
          sub: `答對率要達到 ${BOSS_PASS * 100}% 才算通過。把這個單元的課上完，再回來挑戰吧。`,
          again: again('再挑戰一次'),
        };
      }
      if (unit.bank) {
        // 單字庫：直接接下一組還沒學完的字（看大綱找，下一組的題目可能在還沒下載的另一包）
        const all = stageOutline(stage.id);
        const nb = all ? (nextBankLesson(getSave(), all, unit.id) ?? nextBankLesson(getSave(), all)) : null;
        return {
          ...base,
          emoji: '👑',
          headline: '這組單字完成！',
          sub: `「${unit.title}」的 ${unit.items.length} 個字都學會了，之後會自動排進複習。`,
          next: nb ? { label: `下一組：${nb.unit.title}`, to: lessonPath(lang, nb.lesson.id) } : undefined,
        };
      }
      // 這個測驗讓整條學習路線完成了：記下結業證書，主要按鈕去看證書
      const so = stageOutline(stage.id);
      if (outcome.first && so && stageState(getSave(), so).complete) {
        markCert(stage.id);
        return {
          ...base,
          emoji: '🎓',
          headline: `${so.title} 完成！`,
          sub: `「${unit.title}」通過，整條學習路線都完成了。你的結業證書已經準備好了。`,
          next: { label: '🎓 看結業證書', to: `${stagePath(lang, stage.id)}?cert=1` },
        };
      }
      return {
        ...base,
        emoji: '👑',
        headline: '單元測驗通過！',
        sub: outcome.first ? `「${unit.title}」完成，下一個單元已解鎖。` : `「${unit.title}」再次通過。`,
      };
    }

    const nextLesson = unit.lessons[ref.index + 1];
    return {
      ...base,
      emoji: outcome.stars === 3 ? '🌟' : '🎉',
      headline: outcome.stars === 3 ? '完美過關！' : '課程完成！',
      sub: outcome.stars === 3 ? undefined : '答錯的題目已經排進複習。想拿三顆星可以再練一次。',
      next: nextLesson ? { label: nextLesson.boss ? '挑戰單元測驗' : '下一課', to: lessonPath(lang, nextLesson.id) } : undefined,
      again: outcome.stars < 3 ? again('再練一次') : undefined,
    };
  };

  return (
    <Session
      key={run}
      lang={lang}
      title={`${unit.title}・${lesson.boss ? '單元測驗' : lesson.title}`}
      exercises={exercises}
      mode="learn"
      exitTo={back}
      // 測驗不重考：答錯就是答錯，才測得出真實程度
      retry={!lesson.boss}
      onFinish={onFinish}
    />
  );
}

// ───────── 今天的學習：先複習、再上新課 ─────────

export function TodayPage({ lang }: { lang: LangId }) {
  // 進來時排好：到期的字（最多 TODAY_REVIEW 個）和下一堂新課（外層的 CourseGate 已經下載好這兩部分）
  const [plan] = useState(() => {
    const s = getSave();
    const idx = courseIndex(lang).items;
    const entries = dueItems(s, lang)
      .slice(0, TODAY_REVIEW)
      .map((item) => ({ item, strength: s.items[item.id].s, pool: idx.get(item.id)!.unit.items }));
    const up = todayLesson(s, lang);
    return { exercises: shuffle(buildReview(entries, ctxOf(lang))), up };
  });
  const lessonTo = plan.up ? `${lessonPath(lang, plan.up.lesson.id)}?today=1` : null;

  // 沒有要複習的字：直接去上新課（取代這一頁，按「上一頁」不會再回到這裡）
  useEffect(() => {
    if (!plan.exercises.length) nav(lessonTo ?? `/l/${lang}/arcade`, true);
  }, [plan, lessonTo, lang]);
  if (!plan.exercises.length) return null;

  const onFinish = (stats: SessionStats): ResultData => ({
    emoji: '🧠',
    headline: '複習完成！',
    sub: plan.up ? '接著上今天的新課，一鼓作氣完成今天的學習。' : '學習路線都完成了，今天到期的字也複習好了。',
    outcome: finishGame({
      lang,
      game: 'review',
      parts: [
        ['完成複習', 5],
        ['答對題數', stats.correct],
      ],
      count: stats.graded,
      maxCombo: stats.maxCombo,
    }),
    lines: statLines(stats),
    back: '/',
    backLabel: '回到今天',
    next: lessonTo ? { label: `下一步：新課「${plan.up!.unit.title}」`, to: lessonTo } : undefined,
  });

  return <Session lang={lang} title="今天的學習・① 複習" exercises={plan.exercises} mode="review" exitTo="/" onFinish={onFinish} />;
}

// ───────── 複習 ─────────

const REVIEW_BATCH = 20;

export function ReviewPage({ lang }: { lang: LangId }) {
  const build = () => {
    const s = getSave();
    const idx = courseIndex(lang).items;
    const due = dueItems(s, lang);
    const isDue = due.length > 0;
    // 沒有到期的字：從最不熟的 20 個裡抽 10 個做加強練習
    const items = isDue ? due.slice(0, REVIEW_BATCH) : shuffle(weakestItems(s, lang, 20)).slice(0, 10);
    const entries = items.map((item) => ({ item, strength: s.items[item.id].s, pool: idx.get(item.id)!.unit.items }));
    return { isDue, learned: learnedItems(s, lang).length, exercises: shuffle(buildReview(entries, ctxOf(lang))) };
  };
  const [{ run, plan }, setGame] = useState(() => ({ run: 0, plan: build() }));

  const back = `/l/${lang}/arcade`;
  if (plan.learned < 4 || !plan.exercises.length) {
    return (
      <Blocked lang={lang} icon="🧠" title="還沒有可以複習的字" back={`/l/${lang}`}>
        先上幾堂課吧。學過的字會在隔天、三天後、一週後…自動排進複習，越熟間隔越長。
      </Blocked>
    );
  }

  const onFinish = (stats: SessionStats): ResultData => {
    const outcome = finishGame({
      lang,
      game: 'review',
      parts: [
        [plan.isDue ? '完成複習' : '完成加強練習', 5],
        ['答對題數', stats.correct],
      ],
      count: stats.graded,
      maxCombo: stats.maxCombo,
    });
    const left = dueItems(getSave(), lang).length;
    return {
      emoji: '🧠',
      headline: plan.isDue ? '複習完成！' : '加強練習完成！',
      sub: left > 0 ? `還有 ${left} 個字等著複習。` : '今天到期的字都複習完了，記憶又更牢了一點。',
      outcome,
      lines: statLines(stats),
      back,
      backLabel: '回到遊樂場',
      again: { label: left > 0 ? '繼續複習' : '再練一輪', run: () => setGame((g) => ({ run: g.run + 1, plan: build() })) },
    };
  };

  return (
    <Session
      key={run}
      lang={lang}
      title={plan.isDue ? '今日複習' : '加強練習'}
      exercises={plan.exercises}
      // 只有到期的複習才會拉長記憶間隔
      mode={plan.isDue ? 'review' : 'game'}
      exitTo={back}
      onFinish={onFinish}
    />
  );
}

// ───────── 弱點特訓 ─────────

/** 錯題本最前面的字（最常錯、最不熟的）抽 WEAK_BATCH 個來練 */
export function WeakPage({ lang }: { lang: LangId }) {
  const build = () => {
    const s = getSave();
    const idx = courseIndex(lang).items;
    // 題目下架的舊字找不到，跳過
    const ids = mistakesOf(s, lang).ids.filter((id) => idx.has(id));
    // 從前 2 倍裡抽，每一輪練的字不完全一樣
    const entries = shuffle(ids.slice(0, WEAK_BATCH * 2))
      .slice(0, WEAK_BATCH)
      .map((id) => {
        const ref = idx.get(id)!;
        return { item: ref.item, strength: s.items[id].s, pool: ref.unit.items };
      });
    return { total: ids.length, exercises: shuffle(buildReview(entries, ctxOf(lang))) };
  };
  const [{ run, plan }, setGame] = useState(() => ({ run: 0, plan: build() }));

  const back = `/l/${lang}/mistakes`;
  if (!plan.exercises.length) {
    return (
      <Blocked lang={lang} icon="🎯" title="錯題本是空的" back={`/l/${lang}/arcade`}>
        還沒有答錯過、需要加強的字。答錯的字會自動收進錯題本，之後就能在這裡專心練。
      </Blocked>
    );
  }

  const onFinish = (stats: SessionStats): ResultData => {
    const outcome = finishGame({
      lang,
      game: 'review',
      parts: [
        ['完成弱點特訓', 5],
        ['答對題數', stats.correct],
      ],
      count: stats.graded,
      maxCombo: stats.maxCombo,
    });
    const left = mistakesOf(getSave(), lang).ids.length;
    return {
      emoji: '🎯',
      headline: '弱點特訓完成！',
      sub: left > 0 ? `錯題本還有 ${left} 個字。在每天的複習答對、熟練度升到「精通」就會畢業。` : '錯題本清空了，常錯的字都克服了！',
      outcome,
      lines: statLines(stats),
      back,
      backLabel: '回到錯題本',
      again: left > 0 ? { label: '再練一輪', run: () => setGame((g) => ({ run: g.run + 1, plan: build() })) } : undefined,
    };
  };

  return (
    <Session
      key={run}
      lang={lang}
      title="弱點特訓"
      exercises={plan.exercises}
      // 和加強練習一樣：答對不拉長複習間隔，答錯會排進今天的複習
      mode="game"
      exitTo={back}
      onFinish={onFinish}
    />
  );
}

// ───────── 聽力特訓 ─────────

/** 困難多半考句子：要有這麼多個有例句的字 */
const HARD_LISTEN = 30;

/** 聽力特訓用的字：單字、短句夠多之後就不再考單一字母，專心練聽懂「話」 */
function listenWords(lang: LangId): VocabItem[] {
  const vocab = learnedVocab(getSave(), lang);
  const words = vocab.filter((i) => i.kind !== 'char');
  return words.length >= UNLOCK.listen ? words : vocab;
}

function ListenGame({ lang, play }: { lang: LangId; play: Play }) {
  const { level } = play;
  const back = `/l/${lang}/arcade`;
  const [exercises] = useState(() => {
    // 主動打開聽力特訓，代表現在可以聽：解除「現在不方便聽」
    unmuteListening();
    const { sentences, rate, replays, wrong, near } = LISTEN[level];
    const words = listenWords(lang);
    const idx = courseIndex(lang).items;
    const pool = (i: VocabItem) => (near ? lookAlikes(i, words, lang, 6) : idx.get(i.id)!.unit.items.filter(isVocab));
    return buildListening(words, pool, { ...ctxOf(lang), wrong }, 10, { sentences, rate, replays: replays < 0 ? undefined : replays });
  });

  const onFinish = (stats: SessionStats): ResultData => {
    const outcome = finishGame({ lang, game: 'listen', level, ...listenReward(level, { correct: stats.correct, total: stats.graded }), maxCombo: stats.maxCombo });
    return {
      emoji: '🎧',
      headline: '聽力特訓完成！',
      sub: stats.correct === stats.graded ? '全部聽懂了，耳朵越來越靈。' : '聽不出來的字已經排進複習。',
      outcome,
      lines: statLines(stats),
      back,
      backLabel: '回到遊樂場',
      ...play.end(outcome, '再聽一輪'),
    };
  };

  return (
    <Session
      lang={lang}
      title={`聽力特訓・${LEVEL_INFO[level].name}`}
      exercises={exercises}
      mode="game"
      exitTo={back}
      retry={false}
      // 困難的獎勵比較多：不能改成看文字作答
      canMute={level !== 'hard'}
      onFinish={onFinish}
    />
  );
}

export function ListenPage({ lang }: { lang: LangId }) {
  useVoices();
  const back = `/l/${lang}/arcade`;
  if (!canSpeak(lang)) {
    return (
      <Blocked lang={lang} icon="🔇" title={`找不到${LANG_NAME[lang]}語音`} back={back}>
        聽力特訓需要瀏覽器內建的語音。建議改用 Chrome 或 Edge 開啟，它們內建{LANG_NAME[lang]}語音。
      </Blocked>
    );
  }
  const words = listenWords(lang);
  if (words.length < UNLOCK.listen) {
    return (
      <Blocked lang={lang} icon="🎧" title="聽力特訓尚未解鎖" back={`/l/${lang}`}>
        學會 {UNLOCK.listen} 個字詞之後就能開始。
      </Blocked>
    );
  }
  const withEx = words.filter((i) => i.ex).length;
  const locked: Locked = withEx < HARD_LISTEN ? { hard: `再學會 ${HARD_LISTEN - withEx} 個有例句的字就能挑戰` } : {};
  return (
    <Leveled
      lang={lang}
      game="listen"
      icon="🎧"
      title="聽力特訓"
      rules={['不看字，只聽聲音選意思，一場 10 題。', '可以按空白鍵重播、用鍵盤 1–4 作答。聽不出來的字會排進複習。']}
      locked={locked}
    >
      {(play) => <ListenGame lang={lang} play={play} />}
    </Leveled>
  );
}

// ───────── 打字特訓（日文、韓文） ─────────

type TypingLang = 'ja' | 'ko';

/** 困難考比較長的字：要有這麼多個夠長的字 */
const HARD_TYPING = 20;

/** 打出來有多長：日文算假名、韓文算字，標點和空格不算 */
const typedLength = (i: VocabItem, lang: TypingLang) => Array.from((lang === 'ja' ? (i.r ?? i.w) : i.w).replace(/[\s。、？！?!・…~～]/g, '')).length;

/** 打得出來的字（韓文只算韓文字的單字、短句） */
const typingWords = (lang: TypingLang) => learnedVocab(getSave(), lang).filter((i) => typedAnswer(i, lang));

function buildTyping(lang: TypingLang, level: GameLevel): Exercise[] {
  const { listen, len, strict } = TYPING[level];
  const [min, max] = len[lang];
  const idx = courseIndex(lang).items;
  const ctx = { ...ctxOf(lang), typing: true };
  const out = (i: VocabItem) => Math.max(0, min - typedLength(i, lang), typedLength(i, lang) - max);
  // 長度剛好的字優先；不夠 10 個時，用最接近的補
  const words = shuffle(typingWords(lang)).sort((a, b) => out(a) - out(b));
  return shuffle(words.slice(0, 10))
    .map((i, k) => {
      const pool = idx.get(i.id)!.unit.items.filter(isVocab);
      // 看中文打、聽發音打交錯出題（沒有語音時全部看中文）
      const ex = typeWordEx(i, pool, ctx, listen >= 1 || (listen > 0 && k % 2 === 1) ? 'listen' : 'm2w');
      return ex && strict ? { ...ex, strict } : ex;
    })
    .filter((e): e is NonNullable<typeof e> => !!e);
}

function TypingGame({ lang, play }: { lang: TypingLang; play: Play }) {
  const { level } = play;
  const back = `/l/${lang}/arcade`;
  const [exercises] = useState(() => {
    // 困難全部是聽打：解除「現在不方便聽」
    if (level === 'hard') unmuteListening();
    return buildTyping(lang, level);
  });

  const onFinish = (stats: SessionStats): ResultData => {
    const outcome = finishGame({ lang, game: 'typing', level, ...typingReward(level, { correct: stats.correct, total: stats.graded }), maxCombo: stats.maxCombo });
    return {
      emoji: '⌨️',
      headline: '打字特訓完成！',
      sub:
        stats.correct === stats.graded
          ? `全部打對了，手指也記住${LANG_NAME[lang]}了。`
          : `打錯的字已經排進複習。卡住時可以按${level === 'hard' ? '' : '「💡 提示」或'}「📖 怎麼打？」。`,
      outcome,
      lines: statLines(stats),
      back,
      backLabel: '回到遊樂場',
      ...play.end(outcome, '再打一輪'),
    };
  };

  return <Session lang={lang} title={`打字特訓・${LEVEL_INFO[level].name}`} exercises={exercises} mode="game" exitTo={back} canMute={level !== 'hard'} onFinish={onFinish} />;
}

export function TypingPage({ lang }: { lang: LangId }) {
  useVoices();
  const words = lang === 'en' ? [] : typingWords(lang);
  if (lang === 'en' || words.length < UNLOCK.typing) {
    return (
      <Blocked lang={lang} icon="⌨️" title="打字特訓尚未解鎖" back={`/l/${lang}`}>
        學會 {UNLOCK.typing} 個{LANG_NAME[lang]}單字或短句（不含{lang === 'ja' ? '五十音' : '字母'}）之後就能開始。
      </Blocked>
    );
  }
  const [min, max] = TYPING.hard.len[lang];
  const long = words.filter((i) => typedLength(i, lang) >= min && typedLength(i, lang) <= max).length;
  const locked: Locked = !canSpeak(lang)
    ? { hard: `要聽發音打，這個瀏覽器沒有${LANG_NAME[lang]}語音` }
    : long < HARD_TYPING
      ? { hard: `再學會 ${HARD_TYPING - long} 個 ${min} ${lang === 'ja' ? '個假名' : '個字'}以上的字就能挑戰` }
      : {};
  return (
    <Leveled
      lang={lang}
      game="typing"
      icon="⌨️"
      title="打字特訓"
      rules={[
        `用${LANG_NAME[lang]}鍵盤把單字、短句打出來，一場 10 題。${lang === 'ja' ? '假名、漢字、混著打都可以。' : ''}`,
        '簡單、普通打錯時會告訴你差在哪裡，還能再試一次。',
      ]}
      locked={locked}
    >
      {(play) => <TypingGame lang={lang} play={play} />}
    </Leveled>
  );
}

// ───────── 段位晉級賽 ─────────

/** 晉級賽的題目：學過的項目依單元分組、每個單元輪流抽（見 core/promo.ts） */
function buildPromo(lang: LangId, tier: number): Exercise[] {
  const s = getSave();
  const idx = courseIndex(lang).items;
  const groups = new Map<string, Item[]>();
  for (const item of learnedItems(s, lang)) {
    const unit = idx.get(item.id)?.unit.id;
    if (!unit) continue;
    const g = groups.get(unit);
    if (g) g.push(item);
    else groups.set(unit, [item]);
  }
  const n = promoSize(tier);
  // 多抽幾個備用：少數項目出不了題（例如找不到足夠的干擾選項）
  const entries = pickPromo([...groups.values()], n + 6).map((item) => ({ item, strength: s.items[item.id].s, pool: idx.get(item.id)!.unit.items }));
  return shuffle(buildReview(entries, ctxOf(lang)).slice(0, n));
}

/** 晉級賽最少要有幾題才開始（學過的字太少時先去上課） */
const PROMO_MIN = 6;

/**
 * XP 夠升上新段位時的綜合測驗：先看規則再開始；答對 80% 以上就晉級。
 * 沒過的話段位不會掉，再拿一點 XP（上課或複習）才能再挑戰。
 */
export function PromoPage({ lang }: { lang: LangId }) {
  useVoices();
  const s = useSave();
  const [game, setGame] = useState<{ run: number; tier: number; exercises: Exercise[] } | null>(null);
  const meta = META[lang];
  const home = `/l/${lang}`;

  if (game) {
    const { tier } = game;
    const t = TIERS[tier];
    const onFinish = (stats: SessionStats): ResultData => {
      const outcome = finishPromo({ lang, tier, stats });
      const lines = statLines(stats);
      if (outcome.passed) {
        return {
          emoji: '🏅',
          headline: `晉級成功！升上「${t.name}」`,
          sub: outcome.first ? `${meta.name}段位升上「${t.name}」了。答對 ${stats.correct} / ${stats.graded} 題，學過的東西都還記得。` : `這一場晉級賽已經在別的地方通過了，這次照一般練習計分。`,
          outcome,
          lines,
          back: home,
          backLabel: '回到學習路線',
        };
      }
      return {
        emoji: '💪',
        headline: '差一點點！',
        sub: `答對 ${stats.correct} 題，要 ${promoNeed(stats.graded)} 題才能晉級。答錯的字已經排進複習，先複習一下，再拿 ${PROMO_RETRY_XP} XP 就能再挑戰；段位不會掉，XP 也照樣累積。`,
        outcome,
        lines,
        back: home,
        backLabel: '回到學習路線',
        next: { label: '🧠 去複習答錯的字', to: `/l/${lang}/review` },
      };
    };
    return (
      <Session
        key={game.run}
        lang={lang}
        title={`晉級賽：升上「${t.name}」`}
        exercises={game.exercises}
        // 和加強練習一樣：答對不拉長複習間隔，答錯會排進今天的複習
        mode="game"
        exitTo={home}
        // 測驗不重考：答錯就是答錯，才測得出真實程度
        retry={false}
        onFinish={onFinish}
      />
    );
  }

  const r = rankIn(s, lang);
  const st = promoState(s, lang);
  if (st.tier === null) {
    const top = r.tier >= TOP_TIER;
    const next = top ? null : TIERS[r.tier + 1];
    return (
      <Blocked lang={lang} icon="⚔️" title={top ? '已經是最高段位了' : '還不能挑戰晉級賽'} back={home}>
        {next
          ? `${meta.name} XP 累積到 ${next.min.toLocaleString()} 就能挑戰「${next.name}」晉級賽（目前 ${s.xp[lang].toLocaleString()} XP，還差 ${(next.min - s.xp[lang]).toLocaleString()}）。`
          : `${meta.name}已經站上「${TIERS[TOP_TIER].name}」，沒有更高的段位了。`}
      </Blocked>
    );
  }

  const tier = st.tier;
  const t = TIERS[tier];
  const learned = learnedItems(s, lang).length;
  const n = Math.min(promoSize(tier), learned);
  if (n < PROMO_MIN) {
    return (
      <Blocked lang={lang} icon="⚔️" title="先多學幾個字" back={home}>
        晉級賽從學過的字詞和句子出題，至少要學會 {PROMO_MIN} 個才能開始。先上幾堂課吧。
      </Blocked>
    );
  }

  const start = () => {
    const exercises = buildPromo(lang, tier);
    if (exercises.length) setGame((g) => ({ run: (g?.run ?? 0) + 1, tier, exercises }));
  };

  return (
    <div className="page narrow promo-page" style={{ '--lang': meta.color, '--promo': t.c[0] } as CSSProperties}>
      <section className="card promo-intro">
        <p className="eyebrow">{meta.name}段位</p>
        <h1>⚔️ 晉級賽</h1>
        <div className="promo-vs" aria-hidden>
          <RankEmblem step={r.step} size={64} />
          <span className="promo-arrow">→</span>
          <RankEmblem step={tier * 3} size={84} />
        </div>
        <p className="promo-names">
          {r.name} → <b>{t.name}</b>
        </p>
        {st.wait > 0 ? (
          <>
            <p className="promo-wait">
              上次差一點。再拿 <b>{st.wait} XP</b> 就能再挑戰：先複習答錯的字，或上一堂新課。
            </p>
            <div className="promo-actions">
              <a className="btn" href={href(home)}>
                返回
              </a>
              <a className="btn primary" href={href(`/l/${lang}/review`)}>
                🧠 去複習
              </a>
            </div>
          </>
        ) : (
          <>
            <ul className="promo-rules">
              <li>
                <span aria-hidden>📝</span> 共 {n} 題，從你學過的字詞和句子出題，學過的單元輪流抽。
              </li>
              <li>
                <span aria-hidden>🎯</span> 答對 {promoNeed(n)} 題（80%）就晉級；答錯不會重考，看了提示答對也算對。
              </li>
              <li>
                <span aria-hidden>🛡️</span> 沒過也不會掉段，XP 照樣累積；答錯的字會排進複習，再拿 {PROMO_RETRY_XP} XP 就能再挑戰。
              </li>
            </ul>
            <div className="promo-actions">
              <a className="btn" href={href(home)}>
                等一下
              </a>
              <button type="button" className="btn primary" onClick={start}>
                ⚔️ 開始挑戰
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
