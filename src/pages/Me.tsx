// 「我的」頁：名片（頭像、暱稱、稱號、夥伴、背景）、成就／商店／設定／說明的入口，
// 以及外觀切換（商店買的東西都在這裡換）、貼紙板、學習紀錄、充電站（小知識、諺語）四個分頁
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { AVATAR_NAME } from '../art/avatars';
import { STICKER_LIST } from '../art/stickerData';
import { Avatar, Pet } from '../components/Avatar';
import { RankEmblem, RankLine } from '../components/RankEmblem';
import { ProverbCard, TipCard } from '../components/Recharge';
import { StickerBoard } from '../components/StickerBoard';
import { WeekChart } from '../components/WeekChart';
import { CardScene } from '../art/scenes';
import { Coin, LangBadge } from '../components/ui';
import { META_LIST } from '../content';
import { ACHIEVEMENTS } from '../core/achievements';
import { lastDays, today } from '../core/date';
import { fx } from '../core/fx';
import { rankOf, TIERS } from '../core/ranks';
import type { Save } from '../core/save';
import { BURSTS, COSMETICS, cosmeticKey, KIND_NAME, TITLE_TIER_NAME, TITLES, type Cosmetic, type CosmeticKind } from '../core/shop';
import { sfx } from '../core/sfx';
import { equipCosmetic, setProfile, useSave } from '../core/store';
import { cx, sum } from '../core/util';
import { href, useRoute } from '../router';
import { CosmeticPreview, isLookKind, KindPicker, TitleBadge, type LookKind } from '../components/LookPreview';

type Tab = 'looks' | 'board' | 'stats' | 'recharge';
const TABS: [Tab, string, string][] = [
  ['looks', '👕', '外觀'],
  ['board', '🖼️', '貼紙板'],
  ['stats', '📊', '紀錄'],
  ['recharge', '💡', '充電站'],
];

/** 成就、商店、設定、說明的入口（導覽列的「我的」把這些放在一起） */
function MeHub() {
  const s = useSave();
  const achGot = ACHIEVEMENTS.filter((a) => s.ach[a.id]).length;
  const tiles: { to: string; icon: string; label: string; sub: ReactNode }[] = [
    { to: '/profile', icon: '🏆', label: '成就', sub: `${achGot} / ${ACHIEVEMENTS.length}` },
    { to: '/shop', icon: '🛒', label: '商店', sub: <Coin n={s.coins} /> },
    { to: '/settings', icon: '⚙️', label: '設定', sub: '目標、語音、雲端同步' },
    { to: '/help', icon: '❓', label: '使用說明', sub: '所有功能的說明' },
  ];
  return (
    <nav className="me-hub" aria-label="我的">
      {tiles.map((t) => (
        <a key={t.to} className="me-hub-tile card" href={href(t.to)}>
          <span className="me-hub-icon" aria-hidden>
            {t.icon}
          </span>
          <b>{t.label}</b>
          <small className="muted">{t.sub}</small>
        </a>
      ))}
    </nav>
  );
}

export function MePage() {
  const route = useRoute();
  const tab = (route.query.get('tab') as Tab) || 'looks';
  return (
    <div className="page me-page">
      <ProfileCard />
      <MeHub />
      <div className="seg shop-tabs me-tabs" role="tablist">
        {TABS.map(([id, icon, label]) => (
          <a key={id} role="tab" aria-selected={tab === id} className={cx(tab === id && 'on')} href={href(`/me?tab=${id}`)}>
            <span aria-hidden>{icon}</span>
            {label}
          </a>
        ))}
      </div>
      {tab === 'looks' && <Wardrobe />}
      {tab === 'board' && <StickerBoard />}
      {tab === 'stats' && <StatsTab />}
      {tab === 'recharge' && (
        <>
          <TipCard />
          <ProverbCard />
        </>
      )}
    </div>
  );
}

// ───────── 名片 ─────────

function ProfileCard() {
  const s = useSave();
  const [name, setName] = useState(s.name);
  const [editing, setEditing] = useState(false);
  const title = TITLES.find((t) => t.id === s.equip.title);
  const stickerCount = STICKER_LIST.filter((x) => s.stickers[x.id]).length;
  return (
    <section className={cx('card profile-head', s.equip.bg && 'has-scene')}>
      {s.equip.bg && <CardScene id={s.equip.bg} />}
      <Avatar id={s.avatar} frame={s.equip.frame} size={84} className="profile-avatar" />
      <div className="grow">
        {s.equip.name && !editing ? (
          <button type="button" className={cx('name-show', `name-fx-${s.equip.name}`)} onClick={() => setEditing(true)} title="點一下修改暱稱">
            {name || '學習者'}
          </button>
        ) : (
          <input
            className="name-input"
            value={name}
            maxLength={16}
            aria-label="暱稱"
            autoFocus={editing}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => {
              setProfile({ name });
              setEditing(false);
            }}
            onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
          />
        )}
        {title && (
          <p className="profile-title">
            <TitleBadge t={title} />
          </p>
        )}
        {s.equip.pet && (
          <p className="profile-pet">
            <Pet id={s.equip.pet} size={30} /> <small className="muted">學習夥伴陪你一起上課</small>
          </p>
        )}
        {/* 成就、金幣在下方的入口；這裡只放貼紙收集進度 */}
        <div className="me-chips">
          <a className="chip" href={href('/me?tab=board')}>
            🎴 貼紙 {stickerCount} / {STICKER_LIST.length}
          </a>
        </div>
      </div>
    </section>
  );
}

// ───────── 外觀切換 ─────────

/** 每一類「不裝備」時的樣子 */
const NONE_LABEL: Record<CosmeticKind, string> = {
  frame: '不用框',
  pet: '不帶夥伴',
  name: '一般名牌',
  bg: '預設背景',
  title: '不顯示',
  ambient: '不飄',
  wall: '預設背景',
  totop: '預設星光',
  burst: '預設特效',
  sound: '預設音效',
  skin: '預設紫色',
  outfit: '不穿',
  tap: '點了沒特效',
  runner: '不帶跑者',
  perfect: '預設煙火',
};

const KIND_HINT: Record<CosmeticKind, string> = {
  frame: '名片和上方導覽列的頭像外框',
  pet: '上課時陪在進度條旁邊',
  name: '名片上的名字特效',
  bg: '名片的背景',
  title: '名字下面的稱號',
  ambient: '網站背景一直飄落的東西',
  wall: '整個網站最底層的背景',
  totop: '按「回到頂端」時的特效',
  burst: '答對時爆出來的特效',
  sound: '答對時的聲音',
  skin: '整個網站的強調色',
  outfit: '「今天」頁喵師父的裝扮',
  tap: '在「今天」、商店、「我的」頁點一下時的特效',
  runner: '上課時沿著進度條往前跑',
  perfect: '一堂課全對時的慶祝特效',
};

function Tile({ on, onClick, label, children, className }: { on: boolean; onClick: (el: HTMLElement) => void; label: string; children: ReactNode; className?: string }) {
  return (
    <button type="button" className={cx('ward-tile', on && 'on', className)} aria-pressed={on} onClick={(e) => onClick(e.currentTarget)} title={label}>
      <span className="ward-art">{children}</span>
      <small>{label}</small>
      {on && (
        <i className="ward-check" aria-hidden>
          ✓
        </i>
      )}
    </button>
  );
}

function Wardrobe() {
  const s = useSave();
  // 從扭蛋結果按「到「我的」換上」過來：直接打開那一類
  const q = useRoute().query.get('kind');
  const [kind, setKind] = useState<LookKind>(isLookKind(q) ? q : 'avatar');
  useEffect(() => {
    if (isLookKind(q)) setKind(q);
  }, [q]);
  const pick = (k: LookKind) => {
    setKind(k);
    history.replaceState(null, '', href(`/me?tab=looks&kind=${k}`));
  };
  const count = (k: LookKind) => (k === 'avatar' ? String(s.avatars.length) : `${COSMETICS[k].filter((c) => s.owned.includes(cosmeticKey(k, c.id))).length}/${COSMETICS[k].length}`);

  /** 換上之後順便示範一下（特效、音效） */
  const demo = (c: Cosmetic, el: HTMLElement) => {
    if (c.kind === 'burst') {
      const b = BURSTS.find((x) => x.id === c.id);
      if (b) fx.burstAt(el, { count: 22, speed: 0.35, colors: b.colors, shapes: b.shapes, glyphs: b.glyphs });
    } else if (c.kind === 'sound') sfx.preview(c.id);
    else if (c.kind === 'totop') fx.toTop(el, c.id);
    else if (c.kind === 'perfect') fx.perfectShow(c.id);
    else if (c.kind === 'tap') {
      const r = el.getBoundingClientRect();
      fx.tap(r.left + r.width / 2, r.top + r.height / 2, c.id);
    }
  };

  if (kind === 'avatar') {
    return (
      <>
        <KindPicker value={kind} onPick={pick} count={count} />
        <section className="card panel">
          <header className="panel-head">
            <h2>頭像</h2>
            <small className="muted">
              擁有 {s.avatars.length} 個・<a href={href('/shop?tab=looks&kind=avatar')}>到商店買更多</a>
            </small>
          </header>
          <div className="ward-grid">
            {s.avatars.map((a) => (
              <Tile key={a} on={a === s.avatar} label={AVATAR_NAME[a] ?? a} onClick={() => setProfile({ avatar: a })}>
                <Avatar id={a} size={44} />
              </Tile>
            ))}
          </div>
        </section>
      </>
    );
  }

  const all = COSMETICS[kind];
  const mine = all.filter((c) => s.owned.includes(cosmeticKey(kind, c.id)));
  const none = NONE_LABEL[kind];
  return (
    <>
      <KindPicker value={kind} onPick={pick} count={count} />
      <section className="card panel">
        <header className="panel-head">
          <h2>{KIND_NAME[kind]}</h2>
          <small className="muted">
            {KIND_HINT[kind]}・<a href={href(`/shop?tab=looks&kind=${kind}`)}>到商店看看</a>
          </small>
        </header>
        <div className={cx('ward-grid', kind === 'title' && 'wide')}>
          <Tile on={!s.equip[kind]} label={none} className="none" onClick={() => equipCosmetic(kind, null)}>
            <span className="ward-none" aria-hidden>
              ∅
            </span>
          </Tile>
          {mine.map((c) => (
            <Tile
              key={c.id}
              on={s.equip[kind] === c.id}
              label={kind === 'title' ? `${TITLE_TIER_NAME[c.tier ?? 1]}稱號` : c.name}
              className={cx(c.anim && 'anim', c.rare && 'rare')}
              onClick={(el) => {
                const on = s.equip[kind] === c.id;
                equipCosmetic(kind, on ? null : c.id);
                if (!on) demo(c, el);
              }}
            >
              <CosmeticPreview c={c} size={48} />
            </Tile>
          ))}
          {!mine.length && (
            <a className="ward-empty muted" href={href(`/shop?tab=looks&kind=${kind}`)}>
              還沒有{KIND_NAME[kind]}，去商店逛逛 →
            </a>
          )}
        </div>
      </section>
    </>
  );
}

// ───────── 學習紀錄 ─────────

const WEEKS = 18;

function Heatmap({ s }: { s: Save }) {
  const t = today();
  const [y, m, d] = t.split('-').map(Number);
  const weekday = new Date(y, m - 1, d).getDay();
  // 最後一欄是本週，今天之後的格子留白
  const days = lastDays((WEEKS - 1) * 7 + weekday + 1, t);
  const cols: string[][] = [];
  for (let i = 0; i < days.length; i += 7) cols.push(days.slice(i, i + 7));
  const level = (xp: number) => (xp === 0 ? 0 : xp < 30 ? 1 : xp < 80 ? 2 : xp < 150 ? 3 : 4);
  const active = days.filter((x) => s.days[x] && sum(s.days[x].xp) > 0).length;

  return (
    <section className="card panel">
      <header className="panel-head">
        <h2>學習熱力圖</h2>
        <small className="muted">
          最近 {WEEKS} 週有 {active} 天學習
        </small>
      </header>
      <div className="heat-scroll">
        <div className="heat">
          {cols.map((col, ci) => (
            <div key={ci} className="heat-col">
              {col.map((day) => {
                const log = s.days[day];
                const xp = log ? sum(log.xp) : 0;
                return (
                  <i
                    key={day}
                    className={cx(`h${level(xp)}`, log?.frozen && xp === 0 && 'frozen', day === t && 'today')}
                    title={`${day}：${xp} XP${log?.frozen && xp === 0 ? '（連勝保護）' : ''}`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="heat-legend muted">
        少
        {[0, 1, 2, 3, 4].map((l) => (
          <i key={l} className={`h${l}`} />
        ))}
        多<i className="frozen" /> 連勝保護
      </div>
    </section>
  );
}

function Ladder({ s }: { s: Save }) {
  const at = META_LIST.map((c) => ({ c, tier: rankOf(s.xp[c.id]).tier }));
  return (
    <section className="card panel">
      <header className="panel-head">
        <h2>段位階梯</h2>
        <small className="muted">三種語言各自累積 XP、各自升段；聖哲以外每段再分 III → II → I</small>
      </header>
      <ol className="ladder">
        {TIERS.map((t, i) => {
          const here = at.filter((x) => x.tier === i);
          const reached = at.some((x) => x.tier >= i);
          return (
            <li key={t.id} className={cx(reached && 'reached')} style={{ '--rank': t.c[0] } as CSSProperties}>
              <RankEmblem step={Math.min(i * 3 + 2, 27)} size={54} />
              <b>{t.name}</b>
              <small>{t.min.toLocaleString()} XP</small>
              <span className="ladder-langs">
                {here.map((x) => (
                  <LangBadge key={x.c.id} course={x.c} size="sm" />
                ))}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function StatsTab() {
  const s = useSave();
  const totalXp = sum(s.xp);
  const acc = s.stats.answers ? Math.round((s.stats.correct / s.stats.answers) * 100) : 0;
  const bestMock = Math.max(0, ...Object.values(s.mocks).map((m) => m.best));
  const stats: [string, string][] = [
    ['總 XP', totalXp.toLocaleString()],
    ['學會的字詞', String(Object.keys(s.items).length)],
    ['完成課程', String(s.stats.lessons)],
    ['答對率', `${acc}%`],
    ['最長連勝', `${s.streak.best} 天`],
    ['最高連擊', String(s.stats.maxCombo)],
    ['模擬考最佳', bestMock ? `${bestMock}%` : '—'],
    ['累計金幣', s.coinsEarned.toLocaleString()],
  ];
  return (
    <>
      <WeekChart s={s} />
      <section className="rank-trio">
        {META_LIST.map((c) => (
          <div key={c.id} className="card rank-card" style={{ '--lang': c.color } as CSSProperties}>
            <header>
              <LangBadge course={c} size="sm" />
              <b>{c.name}</b>
            </header>
            <RankLine xp={s.xp[c.id]} size={56} />
          </div>
        ))}
      </section>
      <section className="stat-grid">
        {stats.map(([k, v]) => (
          <div key={k} className="card stat-tile">
            <b>{v}</b>
            <small className="muted">{k}</small>
          </div>
        ))}
      </section>
      <Heatmap s={s} />
      <Ladder s={s} />
    </>
  );
}
