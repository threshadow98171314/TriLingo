// 「今天」頁：連勝與每日目標、一鍵開始今天的學習（先複習、再上新課）、三種語言的進度、每日任務。
// 只看存檔和大綱，不用下載題目。小知識、諺語、一週紀錄在「我的」頁。學習目標的每週計畫也在今天的卡片上。
import { lazy, Suspense, useRef, useState, type CSSProperties } from 'react';
import { GuideTip } from '../components/Guide';
import { Mascot } from '../components/Mascot';
import { RankEmblem } from '../components/RankEmblem';
import { Bar, Coin, flameTier, flyCoins, LangBadge, Modal } from '../components/ui';
import { META, META_LIST, OUTLINE } from '../content';
import { APP_MINOR, NEWS, newsSeenKey } from '../content/news';
import { useCloud } from '../core/cloud';
import { setCurrentLang, useCurrentLang } from '../core/currentLang';
import { fx } from '../core/fx';
import { nowMs, slashDate, today } from '../core/date';
import { iosBrowser, isIOS, isStandalone } from '../core/device';
import { goalPlan, type GoalPlan } from '../core/goals';
import { quickStats, stageState } from '../core/progress';
import { questsFor } from '../core/quests';
import { promoNeed, promoSize, promoState } from '../core/promo';
import { rankIn, TIERS } from '../core/ranks';
import { emptyDay, type Save } from '../core/save';
import { sfx } from '../core/sfx';
import { claimChest, claimQuest, useSave } from '../core/store';
import { todayPlan } from '../core/today';
import { cx, sum, zhJoin } from '../core/util';
import { href, lessonPath, promoPath } from '../router';

// 設定學習目標的視窗：點開才下載
const GoalModal = lazy(() => import('../components/GoalModal').then((m) => ({ default: m.GoalModal })));

function GoalRing({ value, goal }: { value: number; goal: number }) {
  const R = 52;
  const C = 2 * Math.PI * R;
  const pct = Math.min(1, value / goal);
  const done = value >= goal;
  return (
    <div className={cx('goal-ring', done && 'done')}>
      <svg viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={R} className="ring-bg" />
        <circle cx="60" cy="60" r={R} className="ring-fg" strokeDasharray={C} strokeDashoffset={C * (1 - pct)} transform="rotate(-90 60 60)" />
      </svg>
      <div className="goal-text">
        <b>{value}</b>
        <small>/ {goal} XP</small>
        <span>{done ? '目標達成 ✓' : '今日目標'}</span>
      </div>
    </div>
  );
}

/** 學習目標：這週要上幾課、上了幾課；點一下調整目標 */
function GoalRow({ plan, onOpen }: { plan: GoalPlan; onOpen: () => void }) {
  const { stage, goal } = plan;
  const weekDone = plan.thisWeek >= plan.weekly;
  return (
    <button type="button" className={cx('today-goal', plan.status)} onClick={onOpen}>
      <span className="today-goal-icon" aria-hidden>
        {plan.status === 'done' ? '🏆' : '🎯'}
      </span>
      <span className="grow">
        <b>
          {plan.status === 'done'
            ? zhJoin('目標達成：', stage.short, '完成了！')
            : plan.status === 'late'
              ? zhJoin('目標', stage.short, `的日期（${slashDate(goal.by)}）過了`)
              : zhJoin(slashDate(goal.by), '前完成', stage.short)}
        </b>
        {plan.status === 'active' ? (
          <>
            <small>
              這週 {plan.thisWeek} / {plan.weekly} 課{weekDone ? '・這週的份量完成了 ✓' : ''}・還剩 {plan.remaining} 課
            </small>
            <Bar v={plan.weekly ? Math.min(1, plan.thisWeek / plan.weekly) : 1} color={weekDone ? 'var(--ok)' : undefined} />
          </>
        ) : (
          <small>{plan.status === 'done' ? '點這裡設定下一個目標' : `還剩 ${plan.remaining} 課，點這裡調整目標日期`}</small>
        )}
      </span>
      <span className="today-goal-go" aria-hidden>
        ›
      </span>
    </button>
  );
}

/** 今天的學習：目前的語言先複習到期的字、再上下一堂新課，一個按鈕開始 */
function TodayCard({ s }: { s: Save }) {
  const lang = useCurrentLang();
  const meta = META[lang];
  const plan = todayPlan(s, lang);
  const goal = goalPlan(s, OUTLINE[lang]);
  const [goalOpen, setGoalOpen] = useState(false);
  // 還沒設目標：用第一個還沒完成的主路線關卡當例子
  const suggest = OUTLINE[lang].stages.find((st) => st.group === 'main' && st.units.length && !stageState(s, st).complete)?.short;
  const start = plan.review > 0 ? `/l/${lang}/today` : plan.lesson ? `${lessonPath(lang, plan.lesson.id)}?today=1` : `/l/${lang}/arcade`;
  // 今天的目標已經達成：還想多學就再來一輪
  const goalMet = sum(s.days[today()]?.xp ?? {}) >= s.settings.dailyGoal;
  const label = plan.fresh ? '▶ 開始第一課' : plan.review > 0 || plan.lesson ? (goalMet ? '▶ 再來一輪' : '▶ 開始今天的學習') : '🎮 去練功';
  return (
    <section className="card today-card" style={{ '--lang': meta.color } as CSSProperties}>
      <header className="today-head">
        <h2>今天的{meta.name}</h2>
        <div className="today-langs" role="radiogroup" aria-label="選擇語言">
          {META_LIST.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={m.id === lang}
              aria-label={m.name}
              title={m.name}
              className={cx('today-lang', m.id === lang && 'on')}
              style={{ '--lang': m.color } as CSSProperties}
              onClick={() => setCurrentLang(m.id)}
            >
              <span lang={m.id}>{m.glyph}</span>
            </button>
          ))}
        </div>
      </header>
      <ol className="today-steps">
        {plan.review > 0 && (
          <li>
            <span className="today-step-icon" aria-hidden>
              🧠
            </span>
            <span className="grow">
              <b>複習 {plan.review} 個字</b>
              <small>{plan.due > plan.review ? `到期 ${plan.due} 個，先複習最該複習的 ${plan.review} 個` : '在快要忘記的時候複習，記得最牢'}</small>
            </span>
          </li>
        )}
        {plan.lesson ? (
          <li>
            <span className="today-step-icon" aria-hidden>
              📘
            </span>
            <span className="grow">
              <b>{plan.fresh ? '第一課' : '新課'}</b>
              <small>{plan.lesson.label}</small>
            </span>
          </li>
        ) : (
          <li>
            <span className="today-step-icon" aria-hidden>
              🏁
            </span>
            <span className="grow">
              <b>學習路線全部完成了</b>
              <small>到練功玩遊戲、考模擬考，維持手感</small>
            </span>
          </li>
        )}
      </ol>
      {goal ? (
        <GoalRow plan={goal} onOpen={() => setGoalOpen(true)} />
      ) : (
        <button type="button" className="link-btn today-goal-set" onClick={() => setGoalOpen(true)}>
          🎯 設定學習目標{suggest ? `（例如${zhJoin('三個月內完成', suggest)}）` : ''}
        </button>
      )}
      <a className="btn primary wide today-go" href={href(start)}>
        {label}
      </a>
      {goalOpen && (
        <Suspense fallback={null}>
          <GoalModal lang={lang} onClose={() => setGoalOpen(false)} />
        </Suspense>
      )}
    </section>
  );
}

/** XP 夠升上新段位、還沒通過的晉級賽：一語言一行，點一下去挑戰 */
function PromoCard({ s }: { s: Save }) {
  const list = META_LIST.map((c) => ({ c, p: promoState(s, c.id) })).filter((x) => x.p.tier !== null);
  if (!list.length) return null;
  return (
    <section className="card promo-card" aria-label="晉級賽">
      {list.map(({ c, p }) => {
        const tier = p.tier!;
        const n = promoSize(tier);
        return (
          <a key={c.id} className="promo-row" href={href(promoPath(c.id, tier))} style={{ '--lang': c.color, '--promo': TIERS[tier].c[0] } as CSSProperties}>
            <RankEmblem step={tier * 3} size={44} />
            <span className="grow">
              <b>
                {c.name}晉級賽：升上「{TIERS[tier].name}」
              </b>
              <small>{p.wait > 0 ? `上次差一點，再拿 ${p.wait} XP 就能再挑戰` : `${n} 題，答對 ${promoNeed(n)} 題就晉級`}</small>
            </span>
            <span className={cx('promo-go', p.wait > 0 && 'wait')} aria-hidden>
              {p.wait > 0 ? '›' : '⚔️ 挑戰'}
            </span>
          </a>
        );
      })}
    </section>
  );
}

/** 三種語言的段位與今天的進度，點一下到那個語言的學習路線 */
function LangRows({ s }: { s: Save }) {
  const t = today();
  return (
    <section className="card lang-rows">
      {META_LIST.map((c) => {
        const xp = s.xp[c.id];
        const r = rankIn(s, c.id);
        const q = quickStats(s, c.id);
        const todayXp = s.days[t]?.xp[c.id] ?? 0;
        return (
          <a key={c.id} className="lang-row" href={href(`/l/${c.id}`)} style={{ '--lang': c.color } as CSSProperties}>
            <LangBadge course={c} />
            <span className="lang-row-main">
              <span className="lang-row-name">
                <b>{c.name}</b>
                <small lang={c.id}>{c.native}</small>
              </span>
              <span className="lang-row-rank">
                <RankEmblem step={r.step} size={22} />
                {r.name}・{xp.toLocaleString()} XP
              </span>
              <Bar v={r.progress} color={TIERS[r.tier].c[0]} />
            </span>
            <span className="lang-row-side">
              {r.promo !== null && <span className="chip gold">⚔️ 晉級賽</span>}
              {todayXp > 0 && <span className="chip ok">今日 +{todayXp}</span>}
              {q.due > 0 ? <span className="chip warn">🧠 {q.due}</span> : q.learned === 0 && <span className="chip">還沒開始</span>}
            </span>
            <span className="lang-row-go" aria-hidden>
              ›
            </span>
          </a>
        );
      })}
    </section>
  );
}

function QuestPanel({ s }: { s: Save }) {
  const t = today();
  const log = s.days[t] ?? emptyDay();
  const quests = questsFor(t);
  const claimed = (id: string) => !!log.claimed?.includes(id);
  const allClaimed = quests.every((q) => claimed(q.id));

  const [chestOpen, setChestOpen] = useState(false);

  return (
    <section className="card panel">
      <header className="panel-head">
        <h2>每日任務</h2>
        <small className="muted">每天換新・全部領完開寶箱</small>
      </header>
      <ul className="quests">
        {quests.map((q) => {
          const v = Math.min(q.target, q.value(log));
          const done = v >= q.target;
          return (
            <li key={q.id} className={cx('quest', done && 'done', claimed(q.id) && 'claimed')}>
              <span className="quest-icon">{q.icon}</span>
              <div className="grow">
                <div className="quest-text">
                  <span>{q.text}</span>
                  <small>
                    {v} / {q.target}
                  </small>
                </div>
                <Bar v={v / q.target} />
              </div>
              {claimed(q.id) ? (
                <span className="chip ok">已領取</span>
              ) : (
                <button
                  type="button"
                  className="btn small gold"
                  disabled={!done}
                  onClick={(e) => {
                    const from = e.currentTarget.getBoundingClientRect();
                    const got = claimQuest(q.id);
                    if (!got) return;
                    sfx.coin();
                    flyCoins({ x: from.left + from.width / 2, y: from.top + from.height / 2 }, got);
                  }}
                >
                  <Coin n={`+${q.coins}`} />
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        className={cx('chest', allClaimed && !log.chest && 'ready', log.chest && 'opened')}
        disabled={!allClaimed || !!log.chest}
        onClick={() => setChestOpen(true)}
      >
        <span className="chest-icon">{log.chest ? '📭' : '🎁'}</span>
        <span>{log.chest ? '今天的寶箱已打開，明天再來！' : allClaimed ? '點我打開每日寶箱！' : '完成並領取 3 個任務，就能打開每日寶箱'}</span>
      </button>
      {chestOpen && <ChestModal onClose={() => setChestOpen(false)} />}
    </section>
  );
}

const GOLD = ['#ffe066', '#fbbf24', '#fff3b0', '#ffffff'];

/** 開每日寶箱：點擊 → 搖晃 → 打開噴出金幣 */
function ChestModal({ onClose }: { onClose: () => void }) {
  const [stage, setStage] = useState<'idle' | 'shake' | 'open'>('idle');
  const [res, setRes] = useState<{ coins: number; freeze: boolean } | null>(null);
  const box = useRef<HTMLButtonElement>(null);

  const open = () => {
    if (stage !== 'idle') return;
    setStage('shake');
    sfx.tap();
    setTimeout(() => {
      setRes(claimChest());
      setStage('open');
      sfx.chest();
      fx.flash('rgba(255,230,140,0.35)');
      fx.burstAt(box.current, { count: 44, colors: GOLD, shapes: ['star', 'circle', 'glow'], speed: 0.5 });
    }, 950);
  };

  const close = () => {
    const r = box.current?.getBoundingClientRect();
    if (res && r) flyCoins({ x: r.left + r.width / 2, y: r.top + r.height / 2 }, res.coins);
    onClose();
  };

  return (
    <Modal className="chest-modal" onClose={stage === 'shake' ? undefined : close}>
      <p className="eyebrow">每日寶箱</p>
      <button ref={box} type="button" className={cx('chest-big', stage)} onClick={open} aria-label="打開寶箱">
        {stage === 'open' ? '💰' : '🎁'}
      </button>
      {stage === 'idle' && <p className="muted">三個任務都完成了，點寶箱打開！</p>}
      {stage === 'shake' && <p className="muted">喀啦喀啦……</p>}
      {stage === 'open' && res && (
        <>
          <h2 className="chest-reward">
            <Coin n={`+${res.coins}`} />
          </h2>
          {res.freeze && <p className="chip">❄️ 還開出了 1 個連勝保護！</p>}
          <button type="button" className="btn primary wide" autoFocus onClick={close}>
            收下
          </button>
        </>
      )}
    </Modal>
  );
}

/** 「這次更新了什麼」最多先列幾則，其他的按「看全部」 */
const NEWS_SHOWN = 3;

/** 這次更新了什麼：已經在用的人才顯示，按「知道了」就收起來（跟著雲端同步） */
function NewsCard({ s }: { s: Save }) {
  const lang = useCurrentLang();
  const [all, setAll] = useState(false);
  if (NEWS.version !== APP_MINOR || !s.stats.answers) return null;
  const items = all ? NEWS.items : NEWS.items.slice(0, NEWS_SHOWN);
  return (
    <GuideTip id={newsSeenKey()} icon="🆕" title={`這次更新了什麼（v${__APP_VERSION__}）`}>
      <ul className="news-list">
        {items.map((n) => {
          // 有連結的整列都可以點（手機上只留 ›，說明文字才不會被擠成好幾行）
          const row = (
            <>
              {n.lang ? <LangBadge course={META[n.lang]} size="sm" /> : <span className="news-icon">{n.icon}</span>}
              <span>{n.text}</span>
              {n.to && (
                <span className="news-go">
                  <span>{n.cta}</span> ›
                </span>
              )}
            </>
          );
          return <li key={n.text}>{n.to ? <a href={href(n.to.replaceAll('{lang}', lang))}>{row}</a> : <div>{row}</div>}</li>;
        })}
      </ul>
      {!all && NEWS.items.length > NEWS_SHOWN && (
        <button type="button" className="link-btn news-more" onClick={() => setAll(true)}>
          看全部 {NEWS.items.length} 則
        </button>
      )}
    </GuideTip>
  );
}

/** 各瀏覽器加到主畫面的步驟（iPhone、iPad 的 Chrome 和 Safari「分享」按鈕的位置不同） */
const ADD_STEPS = {
  chrome: '點網址列右邊的「分享」圖示（方框加向上的箭頭），在跳出來的選單往下滑，選「加入主畫面」：',
  safari: '點 Safari 的「分享」按鈕（方框加向上的箭頭，有的版本在「⋯」選單裡），選「加入主畫面」：',
  inapp: '在 LINE、Facebook 這類 App 裡打開的網頁不能加到主畫面：先用 Chrome 或 Safari 打開這個網址，再按「分享」→「加入主畫面」。',
  other: '點瀏覽器的「分享」按鈕，選「加入主畫面」：',
};

/**
 * iPhone、iPad：在瀏覽器裡打開時，教怎麼加到主畫面；從主畫面打開、還沒開雲端同步時，提醒開啟。
 * 主畫面的 App 和瀏覽器的存檔是分開的，刪掉圖示也會刪掉裡面的存檔。
 */
function IosTips() {
  const cloud = useCloud();
  if (!isIOS()) return null;
  const synced = cloud.login !== null;
  const settings = (
    <a className="tip-link" href={href('/settings')}>
      設定 → 雲端同步
    </a>
  );
  if (!isStandalone()) {
    const browser = iosBrowser();
    const name = { chrome: ' Chrome ', safari: ' Safari ', inapp: '這個瀏覽器', other: '這個瀏覽器' }[browser];
    return (
      <GuideTip id="ios-home" icon="📱" title="把 TriLingo 加到主畫面">
        <ul>
          <li>{ADD_STEPS[browser]}以後一點圖示就能開，全螢幕，不用再找分頁。</li>
          <li>
            主畫面的 App 和{name}裡的存檔是分開的，刪掉圖示也會刪掉裡面的存檔。
            {synced ? (
              '加好之後，到 App 的「設定 → 雲端同步」用同一個權杖再連結一次，進度就會接上。'
            ) : (
              <>先到「{settings}」連結 GitHub，加好之後在 App 裡用同一個權杖再連結一次，進度就會接上。</>
            )}
          </li>
        </ul>
      </GuideTip>
    );
  }
  if (synced) return null;
  return (
    <GuideTip id="ios-cloud" icon="☁️" title="開啟雲端同步，存檔才不會不見">
      <p>從主畫面打開的 App 有自己的存檔，刪掉圖示就會跟著刪掉。到「{settings}」連結 GitHub，進度會備份到你的 GitHub；在 Chrome、Safari 或電腦上學過的進度也會合併進來。</p>
    </GuideTip>
  );
}

export function Home() {
  const s = useSave();
  const t = today();
  const log = s.days[t] ?? emptyDay();
  const todayXp = sum(log.xp);
  const hour = new Date(nowMs()).getHours();
  const hello = hour < 5 ? '夜深了' : hour < 11 ? '早安' : hour < 18 ? '午安' : '晚安';
  const lit = s.streak.count > 0 && s.streak.last === t;
  const title = lit
    ? `已連續學習 ${s.streak.count} 天`
    : s.streak.count > 0
      ? `今天還沒學習，${s.streak.count} 天連勝等你延續`
      : '今天就開始你的連勝';

  return (
    <div className="page today-page">
      <section className="hero card">
        <div className="grow">
          <p className="eyebrow">
            {hello}，{s.name}
          </p>
          <h1>
            <span className={cx('flame', lit && 'lit', flameTier(s.streak.count))}>🔥</span> {title}
          </h1>
          <div className="hero-chips">
            <span className="chip">最佳紀錄 {s.streak.best} 天</span>
            <span className="chip">❄️ 連勝保護 ×{s.streak.freezes}</span>
            <span className="chip">
              <Coin n={s.coins} />
            </span>
          </div>
        </div>
        <GoalRing value={todayXp} goal={s.settings.dailyGoal} />
      </section>

      <TodayCard s={s} />

      <PromoCard s={s} />

      <IosTips />

      <NewsCard s={s} />

      <GuideTip id="today" title="「今天」頁怎麼用？">
        <ul>
          <li>「▶ 開始今天的學習」會先複習到期的字，再上下一堂新課；上方三個字可以換語言。</li>
          <li>右上的圓圈是今天的目標 XP，達成就能延續連勝 🔥。</li>
          <li>下方導覽列：學習（路線、單字庫）、練功（遊戲、錯題本、模擬考）、查詢（搜尋、圖鑑、觀念）、我的（外觀、成就、商店、設定）。</li>
        </ul>
      </GuideTip>

      <h2 className="section-title">
        三種語言 <small>點一下看學習路線</small>
      </h2>
      <LangRows s={s} />

      <QuestPanel s={s} />

      <Mascot />
    </div>
  );
}
