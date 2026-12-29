import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { topClear } from '../src/core/gameLevels';
import { mergeSaves } from '../src/core/merge';
import { defaultSave, emptyDay, migrate, type Save } from '../src/core/save';

const base = (patch: Partial<Save> = {}): Save => ({ ...defaultSave(1000), ...patch });
const item = (s: number, t: number, ok = 1, ng = 0) => ({ s, due: 100, ok, ng, t });

describe('存檔合併', () => {
  it('新裝置連上雲端：拿到雲端的全部進度、設定與金幣', () => {
    const cloud = base({
      name: '小明',
      xp: { en: 500, ja: 1200, ko: 30 },
      coins: 220,
      coinsAt: 50,
      prefsAt: 40,
      settings: { ...defaultSave(0).settings, theme: 'light', dailyGoal: 100 },
      streak: { count: 9, best: 12, last: '2026-10-13', freezes: 1 },
      items: { 'ja.n5.place:学校': item(3, 900) },
      lessons: { 'ja.n5.place#1': { stars: 3, plays: 2 } },
      ach: { lesson_1: 777 },
    });
    const fresh = base();
    const m = mergeSaves(fresh, cloud);
    expect(m.name).toBe('小明');
    expect(m.xp).toEqual({ en: 500, ja: 1200, ko: 30 });
    expect(m.coins).toBe(220);
    expect(m.settings.theme).toBe('light');
    expect(m.streak).toEqual(cloud.streak);
    expect(m.items).toEqual(cloud.items);
    expect(m.lessons).toEqual(cloud.lessons);
    expect(m.ach).toEqual({ lesson_1: 777 });
  });

  it('兩邊學了不同的東西：課程、單字、成就都保留，星等與 XP 取較大值', () => {
    const laptop = base({
      xp: { en: 300, ja: 50, ko: 0 },
      items: { a: item(2, 10), shared: item(1, 10) },
      lessons: { L1: { stars: 2, plays: 1 }, L2: { stars: 1, plays: 1 } },
      ach: { first: 5, laptopOnly: 8 },
    });
    const phone = base({
      xp: { en: 120, ja: 400, ko: 10 },
      items: { b: item(1, 20), shared: item(4, 30) },
      lessons: { L1: { stars: 3, plays: 4 }, L3: { stars: 2, plays: 1 } },
      ach: { first: 3, phoneOnly: 9 },
    });
    const m = mergeSaves(laptop, phone);
    expect(m.xp).toEqual({ en: 300, ja: 400, ko: 10 });
    expect(Object.keys(m.items).sort()).toEqual(['a', 'b', 'shared']);
    // 同一個字：取最後作答（t 較大）的那一份
    expect(m.items.shared.s).toBe(4);
    expect(m.lessons).toEqual({ L1: { stars: 3, plays: 4 }, L2: { stars: 1, plays: 1 }, L3: { stars: 2, plays: 1 } });
    // 成就取最早解鎖的時間
    expect(m.ach).toEqual({ first: 3, laptopOnly: 8, phoneOnly: 9 });
  });

  it('設定看誰最後改；金幣看誰最後變動', () => {
    const a = base({ prefsAt: 100, coinsAt: 5, coins: 10, settings: { ...defaultSave(0).settings, sfx: false } });
    const b = base({ prefsAt: 50, coinsAt: 9, coins: 70 });
    const m = mergeSaves(a, b);
    expect(m.settings.sfx).toBe(false);
    expect(m.coins).toBe(70);
    expect(mergeSaves(b, a)).toEqual(m);
  });

  it('連勝：最後學習日較晚的為準；同一天則取較長的連勝', () => {
    const older = base({ streak: { count: 20, best: 20, last: '2026-10-01', freezes: 0 } });
    const newer = base({ streak: { count: 2, best: 5, last: '2026-10-14', freezes: 1 } });
    expect(mergeSaves(older, newer).streak).toEqual({ count: 2, best: 20, last: '2026-10-14', freezes: 1 });
    const sameDayA = base({ streak: { count: 7, best: 7, last: '2026-10-14', freezes: 0 } });
    const sameDayB = base({ streak: { count: 6, best: 9, last: '2026-10-14', freezes: 0 } });
    expect(mergeSaves(sameDayA, sameDayB).streak).toEqual({ count: 7, best: 9, last: '2026-10-14', freezes: 0 });
  });

  it('同一天的紀錄合併：XP 取大、領過的任務與每日填字都保留', () => {
    const d1 = { ...emptyDay(), xp: { en: 40, ja: 0, ko: 0 }, lessons: 2, claimed: ['xp'], dailyCw: { en: true } };
    const d2 = { ...emptyDay(), xp: { en: 10, ja: 30, ko: 0 }, lessons: 1, claimed: ['lessons'], goal: true };
    const m = mergeSaves(base({ days: { '2026-10-14': d1 } }), base({ days: { '2026-10-14': d2 } })).days['2026-10-14'];
    expect(m.xp).toEqual({ en: 40, ja: 30, ko: 0 });
    expect(m.lessons).toBe(2);
    expect(m.claimed?.sort()).toEqual(['lessons', 'xp']);
    expect(m.dailyCw).toEqual({ en: true });
    expect(m.goal).toBe(true);
  });

  it('挑戰型遊戲：卡牌對決層數、接龍最高分取較大值，每日猜詞兩邊都保留', () => {
    const a = base();
    a.best.duel = { en: 3, ja: 10, ko: 0 };
    a.best.chain = { en: 0, ja: 120, ko: 0 };
    a.stats.duels = 4;
    a.days = { '2026-10-17': { ...emptyDay(), dailyWordle: { ja: true } } };
    const b = base();
    b.best.duel = { en: 7, ja: 2, ko: 1 };
    b.best.chain = { en: 50, ja: 80, ko: 0 };
    b.stats.duels = 2;
    b.days = { '2026-10-17': { ...emptyDay(), dailyWordle: { en: true } } };
    const m = mergeSaves(a, b);
    expect(m.best.duel).toEqual({ en: 7, ja: 10, ko: 1 });
    expect(m.best.chain).toEqual({ en: 50, ja: 120, ko: 0 });
    expect(m.stats.duels).toBe(4);
    expect(m.days['2026-10-17'].dailyWordle).toEqual({ ja: true, en: true });
  });

  it('遊樂場的難度：過關次數取大的，最短時間取快的；舊存檔讀進來是空的', () => {
    const a = base();
    a.best.clears = { 'match.hard.ja': 3, 'blitz.easy.en': 1 };
    a.best.times = { 'match.hard.ja': 52, 'kana.normal.ja': 30 };
    const b = base();
    b.best.clears = { 'match.hard.ja': 1, 'duel.normal.ko': 2 };
    b.best.times = { 'match.hard.ja': 47, 'memory.easy.en': 12 };
    const m = mergeSaves(a, b);
    expect(m.best.clears).toEqual({ 'match.hard.ja': 3, 'blitz.easy.en': 1, 'duel.normal.ko': 2 });
    expect(m.best.times).toEqual({ 'match.hard.ja': 47, 'kana.normal.ja': 30, 'memory.easy.en': 12 });
    expect(mergeSaves(b, a).best).toEqual(m.best);
    expect(mergeSaves(m, a)).toEqual(m);

    const old = JSON.parse(JSON.stringify(defaultSave(1000)));
    delete old.best.clears;
    delete old.best.times;
    const s = migrate(old, 2000);
    expect(s.best.clears).toEqual({});
    expect(s.best.times).toEqual({});
    // 雲端是舊版的存檔時，也不會把這台的紀錄洗掉
    expect(mergeSaves(a, s).best.clears).toEqual(a.best.clears);
  });

  it('加入難度以前就打倒過大魔王的，補記一次普通過關；有過關紀錄的存檔不會再補', () => {
    const old = JSON.parse(JSON.stringify(defaultSave(1000)));
    delete old.best.clears;
    old.best.duel = { en: 10, ja: 7, ko: 0 };
    // 倒在第 10 層也會記成 10：從來沒有通關過就不補
    expect(migrate(old, 2000).best.clears).toEqual({});
    old.stats.duelWins = 2;
    const s = migrate(old, 2000);
    expect(s.best.clears).toEqual({ 'duel.normal.en': 1 });
    expect(topClear(s.best.clears, 'duel', 'en')).toBe('normal');
    expect(topClear(s.best.clears, 'duel', 'ja')).toBeUndefined();
    s.best.duel.ja = 10;
    s.best.clears['duel.hard.en'] = 1;
    const again = migrate(JSON.parse(JSON.stringify(s)), 3000);
    expect(again.best.clears).toEqual({ 'duel.normal.en': 1, 'duel.hard.en': 1 });
    expect(topClear(again.best.clears, 'duel', 'en')).toBe('hard');
  });

  it('舊存檔沒有新遊戲的紀錄：讀進來時補上預設值', () => {
    const old = JSON.parse(JSON.stringify(defaultSave(1000)));
    delete old.best.duel;
    delete old.best.chain;
    delete old.stats.duels;
    const s = migrate(old, 2000);
    expect(s.best.duel).toEqual({ en: 0, ja: 0, ko: 0 });
    expect(s.best.chain).toEqual({ en: 0, ja: 0, ko: 0 });
    expect(s.stats.duels).toBe(0);
  });

  it('舊版的「季節特效」開關拿掉了：讀進來後設定裡沒有這個欄位，也不會自動飄', () => {
    const old = JSON.parse(JSON.stringify(defaultSave(1000)));
    old.settings.seasonal = true;
    const s = migrate(old, 2000);
    expect('seasonal' in s.settings).toBe(false);
    expect(s.equip.ambient).toBeUndefined();
    expect('seasonal' in defaultSave(0).settings).toBe(false);
  });

  it('自己貼的歌詞：每首歌取最後修改的那份；自己加的歌兩邊都保留', () => {
    const line = (ja: string, t?: number) => ({ ja, t });
    const a = base({
      songs: { goodday: { lines: [line('一行目', 3)], at: 100 }, irisout: { lines: [line('A')], at: 500 } },
      customSongs: [{ id: 'my-aaaaaaaaaaa', title: '歌A', artist: '', yt: 'aaaaaaaaaaa', at: 10 }],
    });
    const b = base({
      songs: { goodday: { lines: [line('一行目', 3), line('二行目', 6)], at: 200 }, irisout: { lines: [line('B')], at: 400 } },
      customSongs: [{ id: 'my-bbbbbbbbbbb', title: '歌B', artist: '', yt: 'bbbbbbbbbbb', at: 20 }],
    });
    const m = mergeSaves(a, b);
    expect(m.songs.goodday.lines).toHaveLength(2);
    expect(m.songs.irisout.lines[0].ja).toBe('A');
    expect(m.customSongs.map((x) => x.id)).toEqual(['my-aaaaaaaaaaa', 'my-bbbbbbbbbbb']);
  });

  it('貼紙板：整份取最後修改的那份；舊存檔沒有貼紙板時補上空的，壞掉的資料會被丟掉', () => {
    const it = (k: number, id: string) => ({ k, id, x: 0.5, y: 0.5, s: 0.2, r: 0 });
    const phone = base({ board: { items: [it(1, 'onigiri')], bg: 'sky', at: 300 } });
    const laptop = base({ board: { items: [it(1, 'sushi'), it(2, 'dango')], bg: 'cork', at: 200 } });
    expect(mergeSaves(phone, laptop).board).toEqual(phone.board);
    expect(mergeSaves(laptop, phone).board).toEqual(phone.board);
    const old = JSON.parse(JSON.stringify(defaultSave(1000)));
    delete old.board;
    expect(migrate(old, 2000).board).toEqual({ items: [], bg: 'cork', at: 0 });
    const broken = { ...defaultSave(1000), board: { items: [it(1, 'onigiri'), { k: 2, id: 'x' }, null, { ...it(3, 'sushi'), x: 9 }], bg: 5, at: 10 } };
    expect(migrate(broken, 2000).board).toEqual({ items: [it(1, 'onigiri'), { ...it(3, 'sushi'), x: 1 }], bg: 'cork', at: 10 });
  });

  it('合併是穩定的：同一份合併兩次不變（同步才不會一直來回上傳）', () => {
    const a = base({ xp: { en: 1, ja: 2, ko: 3 }, items: { x: item(2, 5) }, days: { d: { ...emptyDay(), lessons: 1 } }, coinsAt: 3, coins: 4 });
    const b = base({ xp: { en: 9, ja: 0, ko: 1 }, items: { y: item(1, 7) }, days: { d: { ...emptyDay(), perfect: 1 } }, prefsAt: 2, name: 'B' });
    const m = mergeSaves(a, b);
    expect(mergeSaves(m, m)).toEqual(m);
    expect(mergeSaves(m, a)).toEqual(m);
    expect(mergeSaves(m, b)).toEqual(m);
  });
});

// ───────── 兩台裝置透過（假的）GitHub Gist 同步 ─────────

class MemoryStorage {
  private m = new Map<string, string>();
  getItem(k: string) {
    return this.m.get(k) ?? null;
  }
  setItem(k: string, v: string) {
    this.m.set(k, String(v));
  }
  removeItem(k: string) {
    this.m.delete(k);
  }
}

/** 模擬 GitHub API：一個帳號、可以有多個 Gist */
function fakeGitHub(token: string) {
  const gists = new Map<string, Record<string, { content: string }>>();
  let seq = 0;
  const calls: string[] = [];
  const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
  const fetchFn = async (input: string | URL | Request, init: RequestInit = {}) => {
    const url = new URL(String(input));
    const method = init.method ?? 'GET';
    calls.push(`${method} ${url.pathname}`);
    const auth = new Headers(init.headers).get('Authorization');
    if (auth !== `Bearer ${token}`) return json(401, { message: 'Bad credentials' });
    if (url.pathname === '/user') return json(200, { login: 'tester' });
    if (url.pathname === '/gists' && method === 'GET') return json(200, [...gists].map(([id, files]) => ({ id, files })));
    if (url.pathname === '/gists' && method === 'POST') {
      const id = `g${++seq}`;
      gists.set(id, JSON.parse(String(init.body)).files);
      return json(201, { id, files: gists.get(id) });
    }
    const m = url.pathname.match(/^\/gists\/(\w+)$/);
    if (m && gists.has(m[1])) {
      if (method === 'PATCH') gists.set(m[1], { ...gists.get(m[1]), ...JSON.parse(String(init.body)).files });
      return json(200, { id: m[1], files: gists.get(m[1]) });
    }
    return json(404, { message: 'Not Found' });
  };
  return { fetchFn, gists, calls };
}

/** 一台「裝置」：自己的 localStorage 與一份獨立載入的 store／cloud 模組 */
async function device(storage: MemoryStorage) {
  vi.stubGlobal('localStorage', storage);
  vi.resetModules();
  const store = await import('../src/core/store');
  const cloud = await import('../src/core/cloud');
  return { store, cloud, use: () => vi.stubGlobal('localStorage', storage) };
}

describe('讀不了的存檔', () => {
  const KEY = 'trilingo.save.v1';
  const KEPT = 'trilingo.save.unreadable';
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.doUnmock('../src/core/save');
  });

  it('程式讀檔出錯時不會蓋掉進度：修好的版本會把舊進度和後來的進度合併', async () => {
    const disk = new MemoryStorage();
    const first = await device(disk);
    first.store.finishGame({ lang: 'ja', game: 'listen', parts: [['test', 40]] });
    first.store.recordAnswer('ja.n5.place:学校', true, 'learn');
    first.store.importSave(first.store.exportSave()); // 馬上寫進裝置
    const good = disk.getItem(KEY)!;
    expect(good).toContain('学校');

    // 有錯的版本：migrate 一定會丟出錯誤
    vi.doMock('../src/core/save', async (real) => ({
      ...(await real<typeof import('../src/core/save')>()),
      migrate: () => {
        throw new Error('這一版寫錯了');
      },
    }));
    const broken = await device(disk);
    expect(broken.store.getSave().xp.ja).toBe(0);
    expect(disk.getItem(KEPT)).toBe(good);
    // 這段期間又學了一點，寫進裝置
    broken.store.finishGame({ lang: 'ko', game: 'listen', parts: [['test', 25]] });
    disk.setItem(KEY, broken.store.exportSave());

    vi.doUnmock('../src/core/save');
    const fixed = await device(disk);
    expect(fixed.store.getSave().xp).toMatchObject({ ja: 40, ko: 25 });
    expect(fixed.store.getSave().items['ja.n5.place:学校']).toBeTruthy();
    expect(disk.getItem(KEPT)).toBeNull();
    expect(disk.getItem(KEY)).toContain('学校');
  });

  it('內容真的壞掉：從頭開始，原文留著，之後照常存檔', async () => {
    const disk = new MemoryStorage();
    disk.setItem(KEY, '{"v":1,"xp":{"ja":4');
    for (let again = 0; again < 2; again++) {
      const { store } = await device(disk);
      expect(store.getSave().xp).toEqual({ en: 0, ja: 0, ko: 0 });
      expect(disk.getItem(KEPT)).toBe('{"v":1,"xp":{"ja":4');
      disk.setItem(KEY, store.exportSave());
    }
  });
});

describe('雲端同步（兩台裝置）', () => {
  let gh: ReturnType<typeof fakeGitHub>;
  beforeEach(() => {
    gh = fakeGitHub('tok');
    vi.stubGlobal('fetch', gh.fetchFn);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('筆電上傳 → 手機連結後拿到進度 → 手機學的再同步回筆電', async () => {
    const laptopDisk = new MemoryStorage();
    const phoneDisk = new MemoryStorage();

    const laptop = await device(laptopDisk);
    laptop.store.finishGame({ lang: 'ja', game: 'listen', parts: [['test', 40]] });
    laptop.store.recordAnswer('ja.n5.place:学校', true, 'learn');
    expect((await laptop.cloud.connect('tok')).ok).toBe(true);
    expect(gh.gists.size).toBe(1);

    const phone = await device(phoneDisk);
    expect(phone.store.getSave().xp.ja).toBe(0);
    const res = await phone.cloud.connect('tok');
    expect(res.ok).toBe(true);
    expect(res.message).toContain('合併');
    expect(gh.gists.size).toBe(1); // 沿用同一個 Gist，不會再建一個
    expect(phone.store.getSave().xp.ja).toBe(40);
    expect(phone.store.getSave().items['ja.n5.place:学校']).toBeTruthy();

    // 手機學韓文，然後同步
    phone.store.finishGame({ lang: 'ko', game: 'listen', parts: [['test', 25]] });
    await phone.cloud.syncNow();

    // 回到筆電：同步後兩邊的進度都在
    laptop.use();
    await laptop.cloud.syncNow();
    expect(laptop.store.getSave().xp).toMatchObject({ ja: 40, ko: 25 });
    expect(laptopDisk.getItem('trilingo.save.v1')).toContain('"ko":25');

    // 沒有新進度時再同步：只讀不寫
    const before = gh.calls.length;
    await laptop.cloud.syncNow();
    expect(gh.calls.slice(before)).toEqual(['GET /gists/g1']);
  });

  it('權杖錯誤時不會連結，也不會動到本機進度', async () => {
    const d = await device(new MemoryStorage());
    d.store.finishGame({ lang: 'en', game: 'listen', parts: [['test', 10]] });
    const res = await d.cloud.connect('wrong');
    expect(res.ok).toBe(false);
    expect(res.message).toContain('權杖');
    expect(d.store.getSave().xp.en).toBe(10);
    expect(gh.gists.size).toBe(0);
  });

  it('雲端的 Gist 被刪掉時，下次同步會重新建立', async () => {
    const d = await device(new MemoryStorage());
    await d.cloud.connect('tok');
    gh.gists.clear();
    await d.cloud.syncNow();
    expect(gh.gists.size).toBe(1);
  });
});
