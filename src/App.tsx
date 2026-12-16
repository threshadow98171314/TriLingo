import { lazy, Suspense, useEffect, type ComponentType, type ReactNode } from 'react';
import { CelebrationHost } from './components/Celebrations';
import { CourseGate, PageLoading, type GateNeed } from './components/CourseGate';
import { NAV_INTRO, NavIntro, WelcomeTour } from './components/Guide';
import { BottomNav, TopBar } from './components/Layout';
import { ToTop } from './components/ToTop';
import { Empty } from './components/ui';
import { WallLayer } from './components/Wall';
import { META } from './content';
import { setCurrentLang } from './core/currentLang';
import { nowMs } from './core/date';
import { setEggKeysEnabled } from './core/eggs';
import { fx, seasonOf, type AmbientKind } from './core/fx';
import { sectionOf, SECTIONS } from './core/nav';
import { SKINS } from './core/shop';
import { useSave } from './core/store';
import { LANGS, type LangId } from './core/types';
import { DRILL_LANG, type DrillId } from './engine/drills/types';
import { Home } from './pages/Home';
import { LangPage } from './pages/LangPage';
import { href, useRoute, type Route } from './router';

/** 用到才下載的頁面：load 載入頁面所在的檔案，name 是匯出的元件名稱 */
function page<M, K extends keyof M>(load: () => Promise<M>, name: K) {
  return lazy(async () => ({ default: (await load())[name] as ComponentType<M[K] extends ComponentType<infer Props> ? Props : never> }));
}

// 「今天」頁和語言頁隨主程式載入；其他頁面點進去才下載（同一個檔案裡的頁面一起下載）
const P = {
  ArtGallery: page(() => import('./pages/ArtGallery'), 'ArtGallery'),
  BigTwo: page(() => import('./pages/BigTwo'), 'BigTwoPage'),
  Blitz: page(() => import('./pages/Blitz'), 'BlitzPage'),
  CardDuel: page(() => import('./pages/CardDuel'), 'CardDuelPage'),
  Concept: page(() => import('./pages/Concepts'), 'ConceptPage'),
  ConceptQuiz: page(() => import('./pages/Concepts'), 'ConceptQuizPage'),
  Crossword: page(() => import('./pages/Crossword'), 'CrosswordPage'),
  Dictation: page(() => import('./pages/Dictation'), 'DictationPage'),
  Drill: page(() => import('./pages/Drill'), 'DrillPage'),
  Help: page(() => import('./pages/Help'), 'HelpPage'),
  Lesson: page(() => import('./pages/Practice'), 'LessonPage'),
  Listen: page(() => import('./pages/Practice'), 'ListenPage'),
  Match: page(() => import('./pages/MatchGame'), 'MatchPage'),
  Me: page(() => import('./pages/Me'), 'MePage'),
  Memory: page(() => import('./pages/Memory'), 'MemoryPage'),
  Mock: page(() => import('./pages/Mock'), 'MockPage'),
  Pictures: page(() => import('./pages/FunGames'), 'PicturesPage'),
  Profile: page(() => import('./pages/Profile'), 'ProfilePage'),
  Promo: page(() => import('./pages/Practice'), 'PromoPage'),
  Review: page(() => import('./pages/Practice'), 'ReviewPage'),
  Settings: page(() => import('./pages/Settings'), 'SettingsPage'),
  Sevens: page(() => import('./pages/Sevens'), 'SevensPage'),
  Shop: page(() => import('./pages/Shop'), 'ShopPage'),
  Song: page(() => import('./pages/Songs'), 'SongPage'),
  Sort: page(() => import('./pages/FunGames'), 'SortPage'),
  Today: page(() => import('./pages/Practice'), 'TodayPage'),
  TrueFalse: page(() => import('./pages/TrueFalse'), 'TrueFalsePage'),
  Typing: page(() => import('./pages/Practice'), 'TypingPage'),
  Weak: page(() => import('./pages/Practice'), 'WeakPage'),
  TypingGuide: page(() => import('./pages/TypingGuide'), 'TypingGuidePage'),
  WordChain: page(() => import('./pages/WordChain'), 'WordChainPage'),
  Wordle: page(() => import('./pages/Wordle'), 'WordlePage'),
};

const SITE = 'TriLingo 三語道場';
/** 「我的」區的各頁 */
const ME_TITLE: Record<string, string> = { me: '我的', profile: '成就', shop: '商店', settings: '設定', help: '使用說明', art: '插畫' };

/** 瀏覽器分頁的標題：在哪一區（語言的頁面加上語言名稱），分頁列、上一頁的清單比較好認 */
function pageTitle(parts: string[]): string {
  const sec = sectionOf(parts);
  if (!sec) return `找不到這個頁面｜${SITE}`;
  if (sec === 'me') return `${ME_TITLE[parts[0]] ?? '我的'}｜${SITE}`;
  if (parts[0] !== 'l') return SITE;
  const area = sec === 'today' ? '今天的學習' : SECTIONS.find((x) => x.id === sec)!.label;
  return `${META[parts[1] as LangId].name}・${area}｜${SITE}`;
}

/** 網址 → 頁面。focus 為 true 的頁面（上課、玩遊戲）不顯示導覽列。 */
function resolve(route: Route): { page: ReactNode; focus: boolean } {
  const p = route.parts;
  // 等頁面的程式下載
  const view = (node: ReactNode) => ({ page: <Suspense fallback={<PageLoading />}>{node}</Suspense>, focus: false });
  // 以網址當 key：換到另一堂課時整個重來
  const play = (node: ReactNode) => ({ page: <div key={route.raw}>{node}</div>, focus: true });

  if (p.length === 0) return view(<Home />);
  if (p[0] === 'profile') return view(<P.Profile />);
  if (p[0] === 'me') return view(<P.Me />);
  if (p[0] === 'shop') return view(<P.Shop />);
  if (p[0] === 'settings') return view(<P.Settings />);
  if (p[0] === 'help') return view(<P.Help />);
  if (p[0] === 'art') return view(<P.ArtGallery />);

  if (p[0] === 'l' && (LANGS as string[]).includes(p[1])) {
    const lang = p[1] as LangId;
    // 上課、玩遊戲：等需要的題目和頁面的程式下載完成（預設是學過的字所在的那幾包，見 CourseGate）
    const gated = (node: ReactNode, need: GateNeed = 'active') =>
      play(
        <CourseGate lang={lang} need={need}>
          {node}
        </CourseGate>,
      );
    // 有導覽列的語言頁面
    const langView = (node: ReactNode, need: GateNeed = []) =>
      view(
        <CourseGate lang={lang} need={need}>
          {node}
        </CourseGate>,
      );
    switch (p[2]) {
      case undefined:
        return view(<LangPage lang={lang} tab="path" />);
      // ?u=單元 id：打開那個單元（搜尋結果連過來）；?cert=1：打開結業證書
      case 's':
        return view(<LangPage lang={lang} tab="path" stageId={p[3]} focus={route.query.get('u') ?? undefined} cert={route.query.get('cert') === '1'} />);
      case 'bank':
        return view(<LangPage lang={lang} tab="bank" stageId={p[3]} focus={route.query.get('u') ?? undefined} />);
      case 'today':
        // 今天的學習：先複習到期的字，再上下一堂新課（兩部分的題目都先下載好）
        return gated(<P.Today lang={lang} />, ['active', 'next']);
      case 'arcade':
      case 'mistakes':
      case 'search':
      case 'dex':
      case 'concepts':
        return view(<LangPage lang={lang} tab={p[2]} />);
      case 'weak':
        return gated(<P.Weak lang={lang} />);
      case 'songs':
        return view(<LangPage lang={lang} tab={lang === 'ja' ? 'songs' : 'dex'} />);
      case 'song':
        return view(<P.Song id={p[3] ?? ''} />);
      case 'concept':
        if (p[4] === 'quiz') return gated(<P.ConceptQuiz lang={lang} id={p[3] ?? ''} />, 'concepts');
        return langView(<P.Concept lang={lang} id={p[3] ?? ''} />, 'concepts');
      case 'mock':
        if (p[3]) return gated(<P.Mock lang={lang} examId={p[3]} />, 'mocks');
        return view(<LangPage lang={lang} tab="mock" />);
      case 'chart':
        return view(<LangPage lang={lang} tab={lang === 'en' ? 'dex' : 'chart'} />);
      case 'lesson':
        // 上課只需要這一課所在的那一包
        return gated(<P.Lesson lang={lang} lessonId={p[3] ?? ''} today={route.query.get('today') === '1'} />, { units: [p[3] ?? ''] });
      case 'typing-guide':
        return langView(<P.TypingGuide lang={lang} />);
      case 'review':
        return gated(<P.Review lang={lang} />);
      // 段位晉級賽：題目從學過的字出
      case 'promo':
        return gated(<P.Promo lang={lang} />);
      case 'play':
        if (DRILL_LANG[p[3] as DrillId] === lang) return gated(<P.Drill lang={lang} id={p[3]} />);
        if (p[3] === 'crossword') return gated(<P.Crossword lang={lang} daily={route.query.get('daily') === '1'} />);
        if (p[3] === 'match') return gated(<P.Match lang={lang} />);
        if (p[3] === 'duel') return gated(<P.CardDuel lang={lang} />);
        if (p[3] === 'sevens') return gated(<P.Sevens lang={lang} />);
        if (p[3] === 'bigtwo') return gated(<P.BigTwo lang={lang} />);
        if (p[3] === 'chain') return gated(<P.WordChain lang={lang} />);
        if (p[3] === 'wordle') return gated(<P.Wordle lang={lang} daily={route.query.get('daily') === '1'} />, ['active', 'wordle']);
        if (p[3] === 'blitz') return gated(<P.Blitz lang={lang} />);
        if (p[3] === 'listen') return gated(<P.Listen lang={lang} />);
        // 真人聽寫用的是錄音和自己的句子，不需要下載題目
        if (p[3] === 'dictation') return gated(<P.Dictation lang={lang} />, []);
        if (p[3] === 'typing' && lang !== 'en') return gated(<P.Typing lang={lang} />);
        if (p[3] === 'truefalse') return gated(<P.TrueFalse lang={lang} />);
        if (p[3] === 'pics') return gated(<P.Pictures lang={lang} />);
        if (p[3] === 'sort') return gated(<P.Sort lang={lang} />);
        if (p[3] === 'memory') return gated(<P.Memory lang={lang} kana={lang === 'ja' && route.query.get('kana') === '1'} />);
    }
  }

  return view(
    <div className="page narrow">
      <Empty icon="🧭" title="找不到這個頁面">
        <a className="btn primary" href={href('/')}>
          回到今天
        </a>
      </Empty>
    </div>,
  );
}

export function App() {
  const route = useRoute();
  const s = useSave();
  const { theme, furigana, fx: fxSetting } = s.settings;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'auto' && mq.matches);
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0d1020' : '#f2f4fb');
    };
    apply();
    // 記下主題設定：下次打開時 index.html 在畫面出來之前就先套用，淺色主題才不會先閃一下深色
    try {
      localStorage.setItem('trilingo.theme', theme);
    } catch {
      // 無痕模式等不能存的情況：只是開站時可能閃一下
    }
    if (theme !== 'auto') return;
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [theme]);

  useEffect(() => {
    document.documentElement.classList.toggle('no-furi', !furigana);
  }, [furigana]);

  // 商店買的主題色：換掉整個網站的強調色
  const skin = SKINS.find((k) => k.id === s.equip.skin);
  useEffect(() => {
    const st = document.documentElement.style;
    if (skin) {
      st.setProperty('--accent', skin.a);
      st.setProperty('--accent-2', skin.b);
    } else {
      st.removeProperty('--accent');
      st.removeProperty('--accent-2');
    }
  }, [skin]);

  const { page, focus } = resolve(route);

  useEffect(() => {
    document.title = pageTitle(route.parts);
  }, [route.parts]);

  // 進到哪個語言的頁面，導覽列的「學習、練功、查詢」就跟著換成那個語言
  const routeLang = route.parts[0] === 'l' && (LANGS as string[]).includes(route.parts[1]) ? (route.parts[1] as LangId) : null;
  useEffect(() => {
    if (routeLang) setCurrentLang(routeLang);
  }, [routeLang]);

  // 背景飄落特效：預設不飄，裝備了商店買的才飄（「四季更迭」跟著季節換）
  // 上課、玩遊戲時：不飄背景粒子，也暫停鍵盤秘技偵測（避免和作答按鍵衝突）
  const ambient = s.equip.ambient;
  useEffect(() => {
    setEggKeysEnabled(!focus);
    const kind = ambient === 'season' ? seasonOf(new Date(nowMs())) : ((ambient as AmbientKind | undefined) ?? null);
    fx.setAmbient(!focus && fxSetting ? kind : null);
  }, [focus, fxSetting, ambient]);

  // 點擊特效：今天、商店、我的這些頁面點一下，點的地方冒出小特效（上課、玩遊戲時不放，免得干擾作答）
  const tap = s.equip.tap;
  useEffect(() => {
    if (!tap || focus) return;
    const h = (e: PointerEvent) => {
      if (e.button !== 0) return;
      fx.tap(e.clientX, e.clientY, tap);
    };
    window.addEventListener('pointerdown', h, { passive: true });
    return () => window.removeEventListener('pointerdown', h);
  }, [tap, focus]);
  return (
    <>
      <WallLayer />
      {!focus && <TopBar route={route} />}
      {page}
      {!focus && <BottomNav route={route} />}
      {!focus && <ToTop />}
      {/* 第一次打開：新手導覽；看過舊版導覽的人：介紹新的導覽列（上課、玩遊戲中不打擾） */}
      {!focus && !s.guide.welcome && <WelcomeTour />}
      {!focus && s.guide.welcome && !s.guide[NAV_INTRO] && <NavIntro />}
      <CelebrationHost />
    </>
  );
}
