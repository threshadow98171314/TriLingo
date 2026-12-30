import { describe, expect, it } from 'vitest';
import { COURSE_LIST, COURSES } from '../src/content/all';
import { mulberry32 } from '../src/core/rng';
import type { LangId, VocabItem } from '../src/core/types';
import { cellsOfWord, generateCrossword, type Crossword, type CwEntry } from '../src/engine/crossword';
import {
  buildLesson,
  buildListening,
  buildReview,
  cellsOf,
  coversSenses,
  isVocab,
  listenEx,
  readingEx,
  recall,
  recog,
  reshuffle,
  sharesSense,
  spellEx,
  typedAnswer,
  typeWordEx,
  type Ctx,
  type Exercise,
} from '../src/engine/exercises';
import { confusableReadings, furiKana, furiPlain, furiSegs, hasKanji, toKatakana } from '../src/engine/furigana';
import { basicTable } from '../src/engine/hangul';
import { readingOf } from '../src/engine/jaInput';
import { kanaToRomaji } from '../src/engine/romaji';
import { checkTyped } from '../src/engine/typing';

const ctxOf = (lang: LangId, seed = 1, canListen = true): Ctx => ({ lang, rng: mulberry32(seed), canListen });
const vocabOf = (lang: LangId): VocabItem[] =>
  COURSES[lang].stages.flatMap((s) => s.units).flatMap((u) => u.items).filter(isVocab);

describe('振假名', () => {
  const s = '学校[がっこう]へ行[い]きます。';
  it('可以導出純文字、假名與分段', () => {
    expect(furiPlain(s)).toBe('学校へ行きます。');
    expect(furiKana(s)).toBe('がっこうへいきます。');
    expect(furiSegs(s)).toEqual([{ t: '学校', r: 'がっこう' }, { t: 'へ' }, { t: '行', r: 'い' }, { t: 'きます。' }]);
  });
  it('疊字符號「々」算在漢字裡', () => {
    expect(furiKana('別々[べつべつ]で')).toBe('べつべつで');
  });
  it('沒有標註的文字原樣保留', () => {
    expect(furiSegs('ありがとう')).toEqual([{ t: 'ありがとう' }]);
    expect(hasKanji('ありがとう')).toBe(false);
  });
  it('平假名轉片假名', () => {
    expect(toKatakana('きゃ行')).toBe('キャ行');
  });
});

describe('易混淆讀音', () => {
  it('產生促音、長音、清濁音的近似讀音', () => {
    expect(confusableReadings('がっこう')).toEqual(expect.arrayContaining(['がこう', 'がっこ', 'かっこう']));
    expect(confusableReadings('びょういん')).toContain('びょいん');
  });
  it('不會包含原本的讀音，也不會重複', () => {
    for (const r of ['ひと', 'いち', 'ともだち', 'せんせい', 'じゅう', 'に']) {
      const c = confusableReadings(r);
      expect(c).not.toContain(r);
      expect(new Set(c).size).toBe(c.length);
    }
  });
});

describe('羅馬拼音', () => {
  it('處理促音、拗音、長音與撥音', () => {
    expect(kanaToRomaji('がっこう')).toBe('gakkou');
    expect(kanaToRomaji('きょう')).toBe('kyou');
    expect(kanaToRomaji('まっちゃ')).toBe('matcha');
    expect(kanaToRomaji('コーヒー')).toBe('koohii');
    expect(kanaToRomaji('ほんや')).toBe("hon'ya");
    expect(kanaToRomaji('せんせい')).toBe('sensei');
  });
});

describe('韓文音節表', () => {
  it('14 個子音 × 10 個母音', () => {
    const t = basicTable();
    expect(t.rows).toHaveLength(14);
    expect(t.vowels).toHaveLength(10);
    expect(t.rows[0].cells[0]).toEqual({ syl: '가', rm: 'ga' });
    expect(t.rows[13].cells[9]).toEqual({ syl: '히', rm: 'hi' });
    expect(t.rows[7].cells[0]).toEqual({ syl: '아', rm: 'a' });
  });
});

// ───────── 填字遊戲 ─────────

function entriesOf(lang: LangId, limit?: number): CwEntry[] {
  return vocabOf(lang)
    .filter((i) => {
      const c = cellsOf(i, lang);
      return !!c && c.length >= 2 && c.length <= 9;
    })
    .slice(0, limit)
    .map((i) => ({ id: i.id, cells: cellsOf(i, lang)!, clue: i.m, solved: i.w }));
}

/** 檢查盤面合法：交叉格同字、沒有多拼出來的字、全部連在一起、編號正確 */
function assertValid(cw: Crossword) {
  const grid = new Map<string, string>();
  for (const w of cw.words) {
    cellsOfWord(w).forEach((p, k) => {
      expect(p.r).toBeGreaterThanOrEqual(0);
      expect(p.c).toBeGreaterThanOrEqual(0);
      expect(p.r).toBeLessThan(cw.rows);
      expect(p.c).toBeLessThan(cw.cols);
      const key = `${p.r},${p.c}`;
      if (grid.has(key)) expect(grid.get(key)).toBe(w.cells[k]);
      grid.set(key, w.cells[k]);
    });
  }
  const has = (r: number, c: number) => grid.has(`${r},${c}`);

  // 盤面上每一段連續兩格以上的字，都必須剛好是一個放進去的字
  const placed = new Set(cw.words.map((w) => `${w.dir}:${w.row},${w.col}:${w.cells.join('')}`));
  let runs = 0;
  for (let r = 0; r < cw.rows; r++) {
    for (let c = 0; c < cw.cols; c++) {
      if (!has(r, c)) continue;
      for (const [dir, dr, dc] of [[0, 0, 1], [1, 1, 0]] as const) {
        if (has(r - dr, c - dc) || !has(r + dr, c + dc)) continue;
        let run = '';
        for (let k = 0; has(r + dr * k, c + dc * k); k++) run += grid.get(`${r + dr * k},${c + dc * k}`);
        expect(placed.has(`${dir}:${r},${c}:${run}`), `多出來的字：${run}`).toBe(true);
        runs++;
      }
    }
  }
  expect(runs).toBe(cw.words.length);

  // 數一數有幾個互不相連的區塊；每個區塊至少要有兩個交叉的字
  const seen = new Set<string>();
  let islands = 0;
  for (const start of grid.keys()) {
    if (seen.has(start)) continue;
    islands++;
    const part = new Set([start]);
    const queue = [start];
    while (queue.length) {
      const [r, c] = queue.pop()!.split(',').map(Number);
      for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
        const k = `${r + dr},${c + dc}`;
        if (grid.has(k) && !part.has(k)) {
          part.add(k);
          queue.push(k);
        }
      }
    }
    for (const k of part) seen.add(k);
    const inPart = cw.words.filter((w) => part.has(`${w.row},${w.col}`));
    expect(inPart.length, '落單的字').toBeGreaterThanOrEqual(2);
  }

  // 編號依閱讀順序遞增，同一格起始的橫、直共用號碼
  const starts = new Map<string, number>();
  for (const w of cw.words) {
    const k = `${w.row},${w.col}`;
    if (starts.has(k)) expect(starts.get(k)).toBe(w.num);
    starts.set(k, w.num);
  }
  const order = [...starts.entries()].sort((a, b) => a[1] - b[1]).map(([k]) => k.split(',').map(Number));
  for (let i = 1; i < order.length; i++) {
    expect(order[i][0] * 1000 + order[i][1]).toBeGreaterThan(order[i - 1][0] * 1000 + order[i - 1][1]);
  }
  expect(new Set(cw.words.map((w) => w.cells.join(''))).size).toBe(cw.words.length);
  return islands;
}

describe('填字遊戲產生器', () => {
  const sizes: Record<LangId, { target: number; maxRows: number; maxCols: number }> = {
    en: { target: 8, maxRows: 12, maxCols: 11 },
    ja: { target: 7, maxRows: 10, maxCols: 9 },
    ko: { target: 6, maxRows: 9, maxCols: 8 },
  };

  for (const c of COURSE_LIST) {
    it(`${c.name}：用全部單字能排滿目標字數，而且整個盤面連成一片`, () => {
      const entries = entriesOf(c.id);
      for (let seed = 1; seed <= 25; seed++) {
        const cw = generateCrossword(entries, { rng: mulberry32(seed), ...sizes[c.id], attempts: 60 });
        expect(cw, `seed ${seed}`).not.toBeNull();
        expect(assertValid(cw!), `seed ${seed}`).toBe(1);
        expect(cw!.words.length).toBe(sizes[c.id].target);
        expect(cw!.rows).toBeLessThanOrEqual(sizes[c.id].maxRows);
        expect(cw!.cols).toBeLessThanOrEqual(sizes[c.id].maxCols);
      }
    });

    it(`${c.name}：學的字還不多時（12、20、35 個），排得出來就一定合法`, () => {
      for (const n of [12, 20, 35]) {
        const entries = entriesOf(c.id, n);
        for (let seed = 1; seed <= 25; seed++) {
          const cw = generateCrossword(entries, { rng: mulberry32(seed), ...sizes[c.id], attempts: 60 });
          if (!cw) continue;
          assertValid(cw);
          expect(cw.rows).toBeLessThanOrEqual(sizes[c.id].maxRows);
          expect(cw.cols).toBeLessThanOrEqual(sizes[c.id].maxCols);
        }
      }
    });
  }

  it('不允許分區時，盤面一定連成一片', () => {
    const entries = entriesOf('ko', 35);
    for (let seed = 1; seed <= 25; seed++) {
      const cw = generateCrossword(entries, { rng: mulberry32(seed), ...sizes.ko, islands: false });
      if (cw) expect(assertValid(cw)).toBe(1);
    }
  });

  it('字彼此接不上時會分區，讓盤面有更多字', () => {
    // 兩組各自能交叉、但兩組之間沒有共用字的字
    const entries: CwEntry[] = [
      ['A', 'B', 'C'],
      ['A', 'X'],
      ['C', 'Y'],
      ['D', 'E', 'F'],
      ['D', 'Z'],
      ['F', 'W'],
    ].map((cells, i) => ({ id: String(i), cells, clue: '', solved: '' }));
    const joined = generateCrossword(entries, { rng: mulberry32(3), target: 6, islands: false });
    const split = generateCrossword(entries, { rng: mulberry32(3), target: 6 });
    expect(joined!.words).toHaveLength(3);
    expect(split!.words).toHaveLength(6);
    expect(assertValid(split!)).toBe(2);
  });

  it('提示和格數都一樣的兩個字不會放在同一個盤面（不知道該填哪一個）', () => {
    const clash = (a: CwEntry, b: CwEntry) => a.cells.length === b.cells.length && sharesSense(a.clue, b.clue);
    for (const lang of ['en', 'ja', 'ko'] as const) {
      const all = vocabOf(lang).flatMap((i): CwEntry[] => {
        const cells = i.kind === 'word' ? cellsOf(i, lang) : null;
        return cells ? [{ id: i.id, cells, clue: i.m, solved: i.w }] : [];
      });
      for (let seed = 1; seed <= 20; seed++) {
        const rng = mulberry32(seed);
        const start = Math.floor(rng() * 400);
        const cw = generateCrossword(all.slice(start, start + 60), { rng, target: 9, attempts: 20, clash })!;
        for (const a of cw.words) for (const b of cw.words) ok(a === b || !clash(a, b), `${lang}：${a.solved}、${b.solved} 都是「${a.clue}」`);
      }
    }
  });

  it('同一個種子產生同一個盤面（每日填字）', () => {
    const entries = entriesOf('en');
    const a = generateCrossword(entries, { rng: mulberry32(42) });
    const b = generateCrossword(entries, { rng: mulberry32(42) });
    expect(a).toEqual(b);
  });

  it('可用的字太少時回傳 null', () => {
    expect(generateCrossword(entriesOf('en', 2))).toBeNull();
    expect(
      generateCrossword([
        { id: 'a', cells: ['A', 'B'], clue: '', solved: '' },
        { id: 'b', cells: ['C', 'D'], clue: '', solved: '' },
        { id: 'c', cells: ['E', 'F'], clue: '', solved: '' },
      ]),
    ).toBeNull();
  });
});

// ───────── 出題 ─────────

/**
 * 要檢查幾百萬次的地方用：條件不成立一樣會讓測試失敗，成立時不花時間
 * （expect 每次都要準備一整組比對工具，全部課程跑下來要多等半分鐘）。
 */
function ok(cond: boolean, msg: string) {
  if (!cond) throw new Error(msg);
}

function assertExercise(ex: Exercise, where: string) {
  if (ex.t === 'choice') {
    ok(ex.options.length >= 2, `${where} 選項不到兩個`);
    ok(ex.answer >= 0 && ex.answer < ex.options.length, `${where} 答案的位置不對：${ex.answer}`);
    ok(new Set(ex.options.map((o) => o.s)).size === ex.options.length, `${where} 選項重複：${ex.options.map((o) => o.s).join('／')}`);
    // 看圖選字的題目是圖、照片題（多益 Part 1）是照片，其餘沒有語音的題目一定要有文字
    ok(!!ex.audio || !!(ex.prompt ?? ex.pic ?? ex.photo), `${where} 沒有題目`);
    ok(!ex.photo || ex.options.length === 4, `${where} 照片題要有四個選項`);
    ok(!ex.hidePrompt || !!ex.audio, `${where} 藏起題目卻沒有聲音`);
  } else if (ex.t === 'tiles') {
    ok(ex.answer.length >= 2, `${where} 字卡不到兩張`);
    const bank = [...ex.bank];
    for (const t of ex.answer) {
      const i = bank.indexOf(t);
      ok(i >= 0, `${where} 字卡不足：${t}`);
      bank.splice(i, 1);
    }
  } else if (ex.t === 'type') {
    ok(ex.accept.length > 0, `${where} 沒有答案`);
    for (const a of ex.accept) ok(/^[a-z']+$/.test(a), `${where} 羅馬拼音的寫法不對：${a}`);
  } else if (ex.t === 'match') {
    ok(ex.pairs.length >= 3, `${where} 配對不到三組`);
    ok(new Set(ex.pairs.map((p) => p.a.s)).size === ex.pairs.length, `${where} 左邊重複`);
    ok(new Set(ex.pairs.map((p) => p.b.s)).size === ex.pairs.length, `${where} 右邊重複`);
  }
}

describe('出題引擎', () => {
  it('每一堂課（含單元測驗）都出得了題，而且每一題都合法', () => {
    let lessons = 0;
    for (const c of COURSE_LIST) {
      for (const u of c.stages.flatMap((s) => s.units)) {
        for (const l of u.lessons) {
          for (const canListen of [true, false]) {
            for (const seen of [false, true]) {
              const exs = buildLesson(u, l, ctxOf(c.id, 7, canListen), () => seen);
              ok(exs.length >= 4, `${l.id} 題目太少`);
              exs.forEach((ex, i) => assertExercise(ex, `${l.id} #${i}`));
              const graded = exs.filter((e) => e.t !== 'teach' && e.t !== 'note');
              ok(graded.length >= 4, `${l.id} 要作答的題目太少`);
              ok(canListen || !exs.some((e) => e.t === 'choice' && e.audio), `${l.id} 沒有語音時不該出聽力題`);
              ok(!(l.boss || seen) || !exs.some((e) => e.t === 'teach'), `${l.id} 不該有教學卡`);
            }
          }
          lessons++;
        }
      }
    }
    expect(lessons).toBeGreaterThan(150);
    // 單字庫讓課數變成上千堂，每堂要出四種組合，給比較長的時間
  }, 120_000);

  it('第一次上的單字課：每個新項目都有教學卡，而且都被考到', () => {
    for (const c of COURSE_LIST) {
      for (const u of c.stages.flatMap((s) => s.units)) {
        for (const l of u.lessons.filter((x) => !x.boss)) {
          const exs = buildLesson(u, l, ctxOf(c.id, 3), () => false);
          const vocabIds = l.itemIds.filter((id) => isVocab(u.items.find((i) => i.id === id)!));
          const taught = new Set(exs.filter((e) => e.t === 'teach').map((e) => (e.t === 'teach' ? e.item.id : '')));
          const asked = new Set(exs.flatMap((e) => (e.t === 'choice' || e.t === 'tiles' || e.t === 'type' ? [e.itemId] : [])));
          for (const id of vocabIds) {
            ok(taught.has(id), `${id} 沒有教學卡`);
            ok(asked.has(id), `${id} 沒有被考到`);
          }
        }
      }
    }
  });

  it('同一個種子出同樣的題目', () => {
    const u = COURSES.ja.stages[1].units[0];
    const a = buildLesson(u, u.lessons[0], ctxOf('ja', 99), () => false);
    const b = buildLesson(u, u.lessons[0], ctxOf('ja', 99), () => false);
    expect(a).toEqual(b);
  });

  it('英文拼字題：專有名詞第一個字母是大寫的字卡，其他字都是小寫', () => {
    const all = vocabOf('en');
    const proper = all.filter((i) => i.kind === 'word' && /^[A-Z][a-z]+$/.test(i.w)); // T-shirt、X-ray 有連字號，不出拼字題
    expect(proper.map((i) => i.w)).toEqual(expect.arrayContaining(['Monday', 'May', 'Christmas']));
    for (const i of [...proper, ...all.filter((x) => ['apple', 'march'].includes(x.w))]) {
      const ex = spellEx(i, all, ctxOf('en', 3), 20)!;
      expect(ex.answer.join(''), i.w).toBe(i.w);
      expect(ex.bank, i.w).toEqual(expect.arrayContaining(ex.answer));
      expect(ex.bank.filter((c) => /[A-Z]/.test(c)), i.w).toEqual(ex.answer.filter((c) => /[A-Z]/.test(c)));
    }
  });

  it('日文單字題只顯示假名，不讓漢字洩漏答案', () => {
    const pool = vocabOf('ja').filter((i) => i.id.startsWith('ja.n5.place'));
    const school = pool.find((i) => i.w === '学校')!;
    const ex = recog(school, pool, ctxOf('ja'));
    expect(ex.prompt?.s).toBe('がっこう');
    expect(ex.options[ex.answer].s).toBe('學校');
  });

  it('漢字讀音題：正解是假名讀音，並帶有近似讀音當干擾', () => {
    const pool = vocabOf('ja').filter((i) => i.id.startsWith('ja.n5.place'));
    const school = pool.find((i) => i.w === '学校')!;
    const ex = readingEx(school, pool, ctxOf('ja'))!;
    expect(ex.prompt?.s).toBe('学校');
    expect(ex.options[ex.answer].s).toBe('がっこう');
    const near = confusableReadings('がっこう');
    expect(ex.options.some((o) => near.includes(o.s))).toBe(true);
    // 沒有漢字的字不出讀音題
    expect(readingEx(pool.find((i) => i.w === 'トイレ')!, pool, ctxOf('ja'))).toBeNull();
  });

  it('聽力題不會把同音的字當成干擾選項（を／お、じ／ぢ、애／에）', () => {
    const cases: [LangId, string, string, string][] = [
      ['ja', 'ja.kana.h1', 'を', 'お'],
      ['ja', 'ja.kana.h1', 'お', 'を'],
      ['ja', 'ja.kana.h2', 'ぢ', 'じ'],
      ['ja', 'ja.kana.h2', 'ず', 'づ'],
      ['ja', 'ja.kana.k1', 'ヲ', 'オ'],
      ['ko', 'ko.hangul.vowel2', '애', '에'],
      ['ko', 'ko.hangul.vowel2', '왜', '외'],
      ['ko', 'ko.hangul.vowel2', '웨', '왜'],
    ];
    for (const [lang, unitId, target, twin] of cases) {
      const pool = vocabOf(lang).filter((i) => i.id.startsWith(`${unitId}:`));
      const item = pool.find((i) => i.w === target)!;
      expect(item, target).toBeTruthy();
      for (let seed = 1; seed <= 40; seed++) {
        const ex = listenEx(item, pool, ctxOf(lang, seed));
        expect(ex.options.map((o) => o.s), `${target} 的選項`).not.toContain(twin);
        expect(ex.options[ex.answer].s).toBe(target);
      }
    }
  });

  it('答案相同的項目不會同時出現（じ／ぢ 都唸 ji）', () => {
    const pool = vocabOf('ja').filter((i) => i.id.startsWith('ja.kana.h2:'));
    const ji = pool.find((i) => i.w === 'じ')!;
    for (let seed = 1; seed <= 40; seed++) {
      const ex = recog(ji, pool, ctxOf('ja', seed));
      expect(ex.options.filter((o) => o.s === 'ji')).toHaveLength(1);
    }
  });

  it('意思重疊的字不會同時當選項（すみません「不好意思；對不起」／ごめんなさい「對不起」）', () => {
    const pool = vocabOf('ja').filter((i) => i.id.startsWith('ja.n5.greet:'));
    const gomen = pool.find((i) => i.w === 'ごめんなさい')!;
    const sumi = pool.find((i) => i.w === 'すみません')!;
    expect(gomen && sumi).toBeTruthy();
    for (let seed = 1; seed <= 40; seed++) {
      // 看「對不起」選日文
      expect(recall(gomen, pool, ctxOf('ja', seed)).options.map((o) => o.s)).not.toContain('すみません');
      // 看（聽）すみません選意思
      expect(recog(sumi, pool, ctxOf('ja', seed)).options.map((o) => o.s)).not.toContain('對不起');
      expect(listenEx(sumi, pool, ctxOf('ja', seed)).options.map((o) => o.s)).not.toContain('對不起');
    }
    expect(sharesSense('不好意思；對不起', '對不起')).toBe(true);
    expect(sharesSense('你好；午安', '晚安（睡前）')).toBe(false);
  });

  it('打字題的其他說法：下載題目時接上，ごめんなさい「對不起」可以打すみません', () => {
    const greet = vocabOf('ja').filter((i) => i.id.startsWith('ja.n5.greet:'));
    const gomen = greet.find((i) => i.w === 'ごめんなさい')!;
    const sumi = greet.find((i) => i.w === 'すみません')!;
    expect(gomen.syn?.map((x) => x.w)).toContain('すみません');
    expect(sumi.syn?.map((x) => x.w) ?? []).not.toContain('ごめんなさい');
    const e = typeWordEx(gomen, greet, { ...ctxOf('ja', 1), typing: true })!;
    expect(e.also?.some((x) => checkTyped('ja', 'すみません', x.w).ok)).toBe(true);
  });

  it('打字題的其他說法：每一個都涵蓋題目的所有意思、打得出來、和答案不同（全部課程）', () => {
    let n = 0;
    for (const lang of ['ja', 'ko'] as const) {
      for (const item of vocabOf(lang)) {
        for (const s of item.syn ?? []) {
          expect(coversSenses(item.m, s.m), `${item.id}：${item.m}／${s.w}「${s.m}」`).toBe(true);
          expect(s.w).not.toBe(typedAnswer(item, lang));
          expect(lang === 'ja' ? !!readingOf(s.w) : /^[가-힣\s?!.,]+$/.test(s.w), `${item.id}：${s.w}`).toBe(true);
          n++;
        }
      }
    }
    // 日文、韓文各有一千多組、兩百多組（數字只是確認表有接上）
    expect(n).toBeGreaterThan(1000);
  });

  it('打字題的其他說法：中文翻譯撞在一起、意思其實不同的字不會互相接受（全部課程）', () => {
    const pairs: [LangId, string, string][] = [
      ['ja', '来る', 'いらっしゃる'],
      ['ja', '食べる', '召し上がる'],
      ['ja', '行く', '参る'],
      ['ja', '減る', '減らす'],
      ['ja', '燃える', '燃やす'],
      ['ja', '出口', '輸出'],
      ['ja', '机', 'テーブル'],
      ['ja', 'する', '作る'],
      ['ja', '意味', '意思'],
      ['ja', '興味', '趣味'],
      ['ja', 'それとも', 'やはり'],
      ['ja', '糸', '線'],
      ['ja', '問題', '質問'],
      ['ja', '這う', '登る'],
      ['ja', '結果', '結局'],
      ['ja', '生産', '出産'],
      ['ja', '宿題', '作業'],
      ['ja', 'そちら', 'あちら'],
      ['ja', 'はじめまして', '初対面'],
      ['ko', '수출', '출구'],
      ['ko', '하다', '만들다'],
      ['ko', '등', '외우다'],
      ['ko', '재미없다', '심심하다'],
      ['ko', '결과', '결국'],
      ['ko', '줄다', '줄이다'],
      ['ko', '모순', '갈등'],
    ];
    for (const [lang, a, b] of pairs) {
      const items = vocabOf(lang);
      const plain = (w: string) => (lang === 'ja' ? furiPlain(w) : w);
      for (const [x, y] of [
        [a, b],
        [b, a],
      ]) {
        const xs = items.filter((i) => i.w === x);
        expect(xs.length, `${lang} ${x} 要在課程裡`).toBeGreaterThan(0);
        for (const i of xs) expect((i.syn ?? []).map((s) => plain(s.w)), `${i.id}「${i.m}」`).not.toContain(y);
      }
    }
  });

  it('選意思的題目：每個選項的意思都不一樣（全部課程）', () => {
    let n = 0;
    for (const lang of ['en', 'ja', 'ko'] as const) {
      for (const st of COURSES[lang].stages) {
        for (const u of st.units) {
          const pool = u.items.filter(isVocab).filter((i) => i.kind !== 'char');
          for (const item of pool) {
            const ms = recog(item, pool, ctxOf(lang, 3)).options.map((o) => o.s);
            for (let a = 0; a < ms.length; a++) {
              for (let b = a + 1; b < ms.length; b++) ok(!sharesSense(ms[a], ms[b]), `${item.id}：${ms[a]}／${ms[b]}`);
            }
            n++;
          }
        }
      }
    }
    expect(n).toBeGreaterThan(5000);
  });

  it('重新洗牌後正確答案不變', () => {
    const u = COURSES.en.stages[0].units[0];
    const exs = buildLesson(u, u.lessons[0], ctxOf('en', 5), () => true);
    for (const ex of exs) {
      const re = reshuffle(ex, mulberry32(77));
      if (ex.t === 'choice' && re.t === 'choice') expect(re.options[re.answer]).toEqual(ex.options[ex.answer]);
      if (ex.t === 'tiles' && re.t === 'tiles') expect([...re.bank].sort()).toEqual([...ex.bank].sort());
    }
  });

  it('複習與聽力特訓：每個項目都出得了題', () => {
    for (const c of COURSE_LIST) {
      const units = c.stages.flatMap((s) => s.units);
      for (const strength of [1, 3, 6]) {
        const entries = units.flatMap((u) => u.items.map((item) => ({ item, strength, pool: u.items })));
        const exs = buildReview(entries, ctxOf(c.id, 11));
        expect(exs.length, c.id).toBe(entries.length);
        exs.forEach((ex, i) => assertExercise(ex, `${c.id} 複習 #${i}`));
      }
      const vocab = vocabOf(c.id);
      const unitOf = new Map(units.flatMap((u) => u.items.map((i) => [i.id, u.items.filter(isVocab)] as const)));
      const listening = buildListening(vocab, (i) => unitOf.get(i.id)!, ctxOf(c.id, 13), 40);
      expect(listening).toHaveLength(40);
      listening.forEach((ex, i) => {
        assertExercise(ex, `${c.id} 聽力 #${i}`);
        expect(ex.t === 'choice' && !!ex.audio).toBe(true);
      });
    }
  });
});
