// 出題引擎：把課程資料（單字、句子、克漏字…）轉成一題一題的練習。
// 這裡只產生資料，不碰畫面與存檔，所以可以直接做單元測試。

import type { ClozeItem, GrammarNote, Item, LangId, Lesson, QaItem, SentenceItem, Syn, Unit, VocabItem } from '../core/types';
import { sample, shuffle, type Rng } from '../core/rng';
import { chunkEven } from '../core/util';
import { confusableReadings, furiPlain, hasKanji } from './furigana';
import { fitsPicture, PICTURE_IDS, pictureName, pictureOf, picturesAlike } from './pictures';
import { cellsOf, cleanTokens, clozeSentence, front, hasSoundTwin, isVocab, LANG_NAME, optionLines, sayOf, soundKey, transcriptOf } from './item';
import { readingOf } from './jaInput';
import { senses, sharesSense, taggedSenses } from './sameMeaning';
import { checkTyped } from './typing';

export * from './item';
export { sharesSense };

export interface Txt {
  s: string;
  lang: LangId | 'zh';
  /** 圖片選項：顯示這張圖（s 是圖的中文名稱，作答後才顯示） */
  pic?: string;
}
export interface Speak {
  text: string;
  lang: LangId;
  /** 語速（預設 1） */
  rate?: number;
  /** 作答前還可以重播幾次（沒有設就不限；聽力特訓的困難難度會限制） */
  replays?: number;
}
/** 作答後顯示的解說 */
export interface Reveal {
  item: Item;
  explain?: string;
  speak?: Speak;
}

export interface ChoiceEx {
  t: 'choice';
  itemId: string;
  mode: 'w2m' | 'm2w' | 'w2r' | 'listen' | 's2m' | 'cloze' | 'qa' | 'pic2w' | 'w2pic';
  label: string;
  /** 看圖選字：題目的圖 */
  pic?: string;
  prompt?: Txt;
  /** 單字、字母用大字顯示 */
  big?: boolean;
  audio?: Speak;
  /** 聽力題：作答前不顯示文字 */
  hidePrompt?: boolean;
  /** 照片題（多益 Part 1）：真實照片的 id */
  photo?: string;
  /** 選項本身是聽力內容：播放 (A)～(D) 四句，作答前選項只顯示代號 */
  sayOpts?: boolean;
  options: Txt[];
  answer: number;
  reveal: Reveal;
}
export interface TilesEx {
  t: 'tiles';
  itemId: string;
  mode: 'spell' | 'build';
  label: string;
  /** 看圖拼字：題目的圖 */
  pic?: string;
  prompt: Txt;
  answer: string[];
  bank: string[];
  lang: LangId;
  reveal: Reveal;
}
export interface TypeEx {
  t: 'type';
  itemId: string;
  label: string;
  prompt: Txt;
  accept: string[];
  reveal: Reveal;
}
/**
 * 打字題：看中文（或聽發音）用鍵盤打出答案。
 * 日文用日文輸入法，假名、漢字都算對；韓文用韓文鍵盤。
 */
export interface TypeWordEx {
  t: 'typeword';
  lang: 'ja' | 'ko';
  itemId: string;
  mode: 'm2w' | 'listen';
  label: string;
  prompt?: Txt;
  audio?: Speak;
  /** 答案：日文含「漢字[よみ]」標註，韓文是原文 */
  answer: string;
  /** 看中文打的時候，打這些意思相同的其他說法也算對（聽打不算：要打出聽到的字） */
  also?: Syn[];
  /** 沒有提示、只能打一次（打字特訓的困難難度） */
  strict?: boolean;
  /** 現在不方便打字時，改出這題選擇題 */
  fallback: ChoiceEx;
  reveal: Reveal;
}
export interface MatchEx {
  t: 'match';
  label: string;
  pairs: { itemId: string; a: Txt; b: Txt }[];
}
export interface TeachEx {
  t: 'teach';
  item: VocabItem | SentenceItem;
}
export interface NoteEx {
  t: 'note';
  note: GrammarNote;
  /** 卡片上方的標籤，預設「文法重點」（情境課是「情境說明」） */
  tag?: string;
}
export type Exercise = ChoiceEx | TilesEx | TypeEx | TypeWordEx | MatchEx | TeachEx | NoteEx;

export interface Ctx {
  lang: LangId;
  rng: Rng;
  /** 這個語言有沒有可用的語音；沒有就不出聽力題 */
  canListen: boolean;
  /** 出打字題（日文、韓文；設定可關閉，需要該語言的輸入法） */
  typing?: boolean;
  /** 單字選擇題有幾個錯的選項（預設 3） */
  wrong?: number;
  /** 備用的字：給的字裡湊不滿錯的選項時（意思太接近的不能用），依序從這幾批裡找 */
  spare?: () => VocabItem[][];
}

const zh = (s: string): Txt => ({ s, lang: 'zh' });

function speakOfItem(i: Item, lang: LangId): Speak | undefined {
  if (isVocab(i)) return { text: sayOf(i), lang };
  if (i.kind === 'sentence') return { text: i.furi ?? i.s, lang };
  if (i.kind === 'cloze') return { text: clozeSentence(i), lang };
  return undefined;
}

const reveal = (i: Item, lang: LangId, explain?: string): Reveal => ({ item: i, explain, speak: speakOfItem(i, lang) });

// ───────── 選擇題 ─────────

/** other 有沒有 prompt 的每一個意思（other 可以再多其他意思）；語體、自他動詞也要一樣：「來」不接受 いらっしゃる（尊敬語） */
export const coversSenses = (prompt: string, other: string): boolean => {
  const so = taggedSenses(other);
  const need = taggedSenses(prompt);
  return need.length > 0 && need.every((x) => so.includes(x));
};

/**
 * 挑干擾選項。label 是選項上顯示的文字；
 * key 是「題目那一面」的值：和正解 key 相同的項目會讓題目有兩個正確答案，必須排除。
 * 只要有一個意思相同就算相同（意思一樣的說法列在 sameMeaning.ts）：
 * すみません「不好意思；對不起」和ごめんなさい「對不起」、「商品」和「產品」都不會放在同一題。
 */
function others(
  pool: VocabItem[],
  ans: VocabItem,
  n: number,
  ctx: Ctx,
  label: (i: VocabItem) => string,
  key: (i: VocabItem) => string,
): VocabItem[] {
  const used = [label(ans)];
  const k = key(ans);
  const out: VocabItem[] = [];
  const take = (from: VocabItem[]) => {
    const cands = shuffle(
      from.filter((c) => c.id !== ans.id),
      ctx.rng,
    );
    // 同類型（字母／單字／短句）優先，才不會一眼看出答案
    cands.sort((a, b) => Number(b.kind === ans.kind) - Number(a.kind === ans.kind));
    for (const c of cands) {
      if (out.length >= n) return;
      const l = label(c);
      if (used.some((u) => sharesSense(u, l)) || sharesSense(key(c), k)) continue;
      used.push(l);
      out.push(c);
    }
  };
  take(pool);
  if (out.length < n) {
    // 備用的字範圍很大：字母只配字母、單字只配單字
    const alike = (c: VocabItem) => (c.kind === 'char') === (ans.kind === 'char');
    for (const list of ctx.spare?.() ?? []) {
      take(list.filter(alike));
      if (out.length >= n) break;
    }
  }
  return out;
}

const wrongs = (ctx: Ctx): number => ctx.wrong ?? 3;

/**
 * 真假快判：從 lists 裡挑一個「不是這個字」的意思（先找第一批，找不到再找下一批）。
 * 同音字（はし：筷子、橋）、意思相同的字都不能用，不然按「不對」反而是錯的。
 */
export function wrongMeaning(i: VocabItem, lists: VocabItem[][], ctx: Ctx): string | null {
  return others(lists[0] ?? [], i, 1, { ...ctx, spare: () => lists.slice(1) }, (x) => x.m, (x) => front(x, ctx.lang))[0]?.m ?? null;
}

function choice(base: Omit<ChoiceEx, 't' | 'options' | 'answer'>, correct: Txt, wrong: Txt[], rng: Rng): ChoiceEx {
  const options = shuffle([correct, ...wrong], rng);
  return { t: 'choice', ...base, options, answer: options.indexOf(correct) };
}

/** 選項本身是聽力內容（照片題）：照目前的選項順序產生要唸的稿 */
function withOptionAudio(ex: ChoiceEx): ChoiceEx {
  const lang = ex.options[0].lang;
  if (lang === 'zh') return ex;
  return { ...ex, audio: { text: optionLines(ex.options.map((o) => o.s)).join('\n'), lang } };
}

const rm = (i: VocabItem): Txt => ({ s: i.rm ?? i.m, lang: 'en' });

/** 辨認：看原文選意思（字母：看字選拼音） */
export function recog(i: VocabItem, pool: VocabItem[], ctx: Ctx): ChoiceEx {
  const { lang, rng } = ctx;
  if (i.kind === 'char') {
    const ws = others(pool, i, wrongs(ctx), ctx, (x) => x.rm ?? x.m, (x) => x.w);
    return choice(
      { itemId: i.id, mode: 'w2m', label: '這個字怎麼唸？', prompt: { s: i.w, lang }, big: true, reveal: reveal(i, lang) },
      rm(i),
      ws.map(rm),
      rng,
    );
  }
  const ws = others(pool, i, wrongs(ctx), ctx, (x) => x.m, (x) => front(x, lang));
  return choice(
    { itemId: i.id, mode: 'w2m', label: '這是什麼意思？', prompt: { s: front(i, lang), lang }, big: i.kind === 'word', reveal: reveal(i, lang) },
    zh(i.m),
    ws.map((x) => zh(x.m)),
    rng,
  );
}

/** 回想：看意思選原文（字母：看拼音選字） */
export function recall(i: VocabItem, pool: VocabItem[], ctx: Ctx): ChoiceEx {
  const { lang, rng } = ctx;
  if (i.kind === 'char') {
    const ws = others(pool, i, wrongs(ctx), ctx, (x) => x.w, (x) => x.rm ?? x.m);
    return choice(
      { itemId: i.id, mode: 'm2w', label: '選出對應的字', prompt: rm(i), big: true, reveal: reveal(i, lang) },
      { s: i.w, lang },
      ws.map((x) => ({ s: x.w, lang })),
      rng,
    );
  }
  const ws = others(pool, i, wrongs(ctx), ctx, (x) => front(x, lang), (x) => x.m);
  return choice(
    { itemId: i.id, mode: 'm2w', label: `選出對應的${LANG_NAME[lang]}`, prompt: zh(i.m), reveal: reveal(i, lang) },
    { s: front(i, lang), lang },
    ws.map((x) => ({ s: front(x, lang), lang })),
    rng,
  );
}

/** 聽力：聽發音選意思（字母：聽發音選字） */
export function listenEx(i: VocabItem, pool: VocabItem[], ctx: Ctx): ChoiceEx {
  const { lang, rng } = ctx;
  const audio: Speak = { text: sayOf(i), lang };
  const key = soundKey;
  if (i.kind === 'char') {
    const ws = others(pool, i, wrongs(ctx), ctx, (x) => x.w, key);
    return choice(
      { itemId: i.id, mode: 'listen', label: '聽發音，選出對應的字', audio, reveal: reveal(i, lang) },
      { s: i.w, lang },
      ws.map((x) => ({ s: x.w, lang })),
      rng,
    );
  }
  const ws = others(pool, i, wrongs(ctx), ctx, (x) => x.m, key);
  return choice(
    {
      itemId: i.id,
      mode: 'listen',
      label: '聽發音，選出意思',
      audio,
      prompt: { s: front(i, lang), lang },
      hidePrompt: true,
      big: i.kind === 'word',
      reveal: reveal(i, lang),
    },
    zh(i.m),
    ws.map((x) => zh(x.m)),
    rng,
  );
}

/**
 * 圖片題（單字的意思有對應的插畫才出得了）：
 * pic2w 看圖選出原文；w2pic 看字（聽發音）選出對應的圖。
 */
export function picEx(i: VocabItem, pool: VocabItem[], ctx: Ctx, mode: 'pic2w' | 'w2pic'): ChoiceEx | null {
  if (i.kind === 'char') return null;
  const pic = pictureOf(i.m);
  if (!pic) return null;
  const { lang, rng } = ctx;
  if (mode === 'w2pic') {
    // 干擾圖：意思不同、不會分不清楚的其他圖
    const wrong: string[] = [];
    for (const id of shuffle(PICTURE_IDS, rng)) {
      if (wrong.length >= wrongs(ctx)) break;
      if (![pic, ...wrong].some((p) => picturesAlike(p, id))) wrong.push(id);
    }
    return choice(
      {
        itemId: i.id,
        mode: 'w2pic',
        label: '這個字是哪一張圖？',
        prompt: { s: front(i, lang), lang },
        audio: ctx.canListen ? { text: sayOf(i), lang } : undefined,
        big: i.kind === 'word',
        reveal: reveal(i, lang),
      },
      { s: pictureName(pic), lang: 'zh', pic },
      wrong.map((id) => ({ s: pictureName(id), lang: 'zh' as const, pic: id })),
      rng,
    );
  }
  const fits = (x: VocabItem) => fitsPicture(x.m, pic);
  const spare = () => (ctx.spare?.() ?? []).map((list) => list.filter((x) => !fits(x)));
  const ws = others(
    pool.filter((x) => !fits(x)),
    i,
    wrongs(ctx),
    { ...ctx, spare },
    (x) => front(x, lang),
    (x) => x.m,
  );
  if (ws.length < 2) return null;
  return choice(
    { itemId: i.id, mode: 'pic2w', label: `這是什麼？選出對應的${LANG_NAME[lang]}`, pic, reveal: reveal(i, lang) },
    { s: front(i, lang), lang },
    ws.map((x) => ({ s: front(x, lang), lang })),
    rng,
  );
}

/** 日文漢字讀音題：干擾選項是促音、長音、清濁音差一點的讀音（日檢「漢字読み」題型） */
export function readingEx(i: VocabItem, pool: VocabItem[], ctx: Ctx): ChoiceEx | null {
  if (ctx.lang !== 'ja' || i.kind !== 'word' || !i.r || !hasKanji(i.w)) return null;
  const answer = i.r;
  const near = shuffle(confusableReadings(answer), ctx.rng).slice(0, 2);
  const used = new Set([answer, ...near]);
  const rest = others(
    pool.filter((x) => x.kind === 'word' && !!x.r),
    i,
    3,
    ctx,
    (x) => x.r!,
    (x) => x.w,
  )
    .map((x) => x.r!)
    .filter((r) => !used.has(r));
  const wrong = [...near, ...rest].slice(0, wrongs(ctx));
  if (wrong.length < 2) return null;
  return choice(
    { itemId: i.id, mode: 'w2r', label: '這個字怎麼唸？', prompt: { s: i.w, lang: 'ja' }, big: true, reveal: reveal(i, 'ja') },
    { s: answer, lang: 'ja' },
    wrong.map((s) => ({ s, lang: 'ja' as const })),
    ctx.rng,
  );
}

export function clozeEx(i: ClozeItem, ctx: Ctx): ChoiceEx {
  const { lang } = ctx;
  return choice(
    { itemId: i.id, mode: 'cloze', label: '選出正確的答案填入空格', prompt: { s: i.q, lang }, reveal: reveal(i, lang, i.explain) },
    { s: i.opts[i.a], lang },
    i.opts.filter((_, k) => k !== i.a).map((s) => ({ s, lang })),
    ctx.rng,
  );
}

/** 聽問題選回應（沒有語音時改成閱讀題） */
export function qaEx(i: QaItem, ctx: Ctx): ChoiceEx {
  const { lang, canListen } = ctx;
  if (i.photo) {
    // 多益 Part 1：看照片、聽 (A)～(D) 四句描述，選出最符合的
    const ex = choice(
      {
        itemId: i.id,
        mode: 'qa',
        label: canListen ? '看照片、聽四個句子，選出最符合的描述' : '看照片，選出最符合的描述',
        photo: i.photo,
        sayOpts: canListen,
        reveal: reveal(i, lang, i.explain),
      },
      { s: i.opts[i.a], lang },
      i.opts.filter((_, k) => k !== i.a).map((s) => ({ s, lang })),
      ctx.rng,
    );
    return canListen ? withOptionAudio(ex) : ex;
  }
  if (i.ask) {
    // 多益 Part 3／4：聽一段對話或獨白，問題一直顯示在畫面上；Part 7 閱讀題直接印出文章
    const listen = canListen && !i.read;
    return choice(
      {
        itemId: i.id,
        mode: 'qa',
        label: i.read ? '閱讀短文，回答問題' : listen ? '聽一段話，回答問題' : '閱讀這段話，回答問題',
        prompt: { s: listen ? i.ask : `${transcriptOf(i.q)}\n\n${i.ask}`, lang },
        audio: listen ? { text: i.q, lang } : undefined,
        reveal: reveal(i, lang, i.explain),
      },
      { s: i.opts[i.a], lang },
      i.opts.filter((_, k) => k !== i.a).map((s) => ({ s, lang })),
      ctx.rng,
    );
  }
  return choice(
    {
      itemId: i.id,
      mode: 'qa',
      label: canListen ? '聽問題，選出最適當的回應' : '選出最適當的回應',
      prompt: { s: i.q, lang },
      audio: canListen ? { text: i.q, lang } : undefined,
      hidePrompt: canListen,
      reveal: reveal(i, lang, i.explain),
    },
    { s: i.opts[i.a], lang },
    i.opts.filter((_, k) => k !== i.a).map((s) => ({ s, lang })),
    ctx.rng,
  );
}

/** 句子 → 選出翻譯（listen 為 true 時只播聲音） */
export function sentenceChoice(i: SentenceItem, pool: Item[], ctx: Ctx, listen: boolean): ChoiceEx | null {
  const seen = new Set([i.t]);
  const wrong: Txt[] = [];
  for (const x of shuffle(pool, ctx.rng)) {
    if (x.kind !== 'sentence' || seen.has(x.t)) continue;
    seen.add(x.t);
    wrong.push(zh(x.t));
    if (wrong.length >= 3) break;
  }
  if (wrong.length < 2) return null;
  const { lang } = ctx;
  return choice(
    {
      itemId: i.id,
      mode: listen ? 'listen' : 's2m',
      label: listen ? '聽句子，選出意思' : '這句話是什麼意思？',
      prompt: { s: i.furi ?? i.s, lang },
      audio: listen ? { text: i.furi ?? i.s, lang } : undefined,
      hidePrompt: listen,
      reveal: reveal(i, lang),
    },
    zh(i.t),
    wrong,
    ctx.rng,
  );
}

// ───────── 字卡題 ─────────

/** 拼字：看意思，用字母／假名／音節字卡拼出單字 */
export function spellEx(i: VocabItem, pool: VocabItem[], ctx: Ctx, maxCells = 9): TilesEx | null {
  const cells = cellsOf(i, ctx.lang);
  if (!cells || cells.length < 2 || cells.length > maxCells) return null;
  const have = new Set(cells);
  const extra: string[] = [];
  for (const o of shuffle(pool, ctx.rng)) {
    if (o.id === i.id) continue;
    for (const c of cellsOf(o, ctx.lang) ?? []) if (!have.has(c) && !extra.includes(c)) extra.push(c);
    if (extra.length >= 8) break;
  }
  // 專有名詞（Monday、May）的第一個字母要大寫，字卡也用大寫
  if (ctx.lang === 'en' && /^[A-Z]/.test(i.w)) cells[0] = i.w[0];
  const bank = shuffle([...cells, ...shuffle(extra, ctx.rng).slice(0, cells.length >= 6 ? 2 : 3)], ctx.rng);
  return {
    t: 'tiles',
    itemId: i.id,
    mode: 'spell',
    label: ctx.lang === 'en' ? '拼出這個單字' : '用字卡拼出這個詞',
    prompt: zh(i.m),
    answer: cells,
    bank,
    lang: ctx.lang,
    reveal: reveal(i, ctx.lang),
  };
}

// 日文助詞不拿來當干擾字卡：へ／に、は／が 互換後常常也是正確的句子
const isJaParticle = (t: string) => /^[はがをにへでともかの]$/.test(t);

/** 可以拿來當干擾字卡的詞：同單元其他句子／短句的分詞 */
export function tokenPool(pool: Item[], lang: LangId): string[] {
  const out = new Set<string>();
  for (const x of pool) {
    let tk: string[] = [];
    if (x.kind === 'sentence') tk = x.tokens;
    else if (isVocab(x) && x.tokens) tk = x.tokens;
    else if (x.kind === 'cloze' && lang === 'en') tk = clozeSentence(x).split(' ');
    for (const t of cleanTokens(tk)) if (!(lang === 'ja' && isJaParticle(t))) out.add(t);
  }
  return [...out];
}

/** 句子重組：看中文，把字卡排成句子 */
export function buildEx(item: Item, tokens: string[], prompt: string, distract: string[], ctx: Ctx): TilesEx | null {
  const answer = cleanTokens(tokens);
  if (answer.length < 3) return null;
  const have = new Set(answer);
  const extra = shuffle(
    distract.filter((t) => !have.has(t)),
    ctx.rng,
  ).slice(0, answer.length >= 6 ? 2 : 3);
  return {
    t: 'tiles',
    itemId: item.id,
    mode: 'build',
    label: '把句子排出來',
    prompt: zh(prompt),
    answer,
    bank: shuffle([...answer, ...extra], ctx.rng),
    lang: ctx.lang,
    reveal: reveal(item, ctx.lang),
  };
}

/** 字母：看字輸入羅馬拼音 */
export function typeEx(i: VocabItem, ctx: Ctx): TypeEx | null {
  if (i.kind !== 'char' || !i.rm) return null;
  return {
    t: 'type',
    itemId: i.id,
    label: ctx.lang === 'ko' ? '輸入這個韓文字的羅馬拼音' : '輸入這個字的羅馬拼音',
    prompt: { s: i.w, lang: ctx.lang },
    accept: [i.rm, ...(i.alt ?? [])],
    reveal: reveal(i, ctx.lang),
  };
}

/** 韓文打字題的答案只能有韓文字（可以有空格和句尾標點） */
const KO_TYPABLE = /^[가-힣\s?!.,]+$/;

/** 打字題的答案：日文含「漢字[よみ]」標註，韓文是原文；出不了打字題的（字母、英文、韓文夾著其他符號）回傳 null */
export function typedAnswer(i: VocabItem, lang: LangId): string | null {
  if (i.kind === 'char') return null;
  if (lang === 'ja') {
    const a = i.furi ?? i.w;
    return readingOf(a) ? a : null;
  }
  if (lang === 'ko') return KO_TYPABLE.test(i.w) && /[가-힣]/.test(i.w) ? i.w : null;
  return null;
}

/**
 * 看中文打字時也算對的其他說法：同一個語言裡，意思涵蓋題目每一個意思的其他字。
 * ごめんなさい「對不起」可以打すみません「不好意思；對不起」；反過來不行，ごめんなさい沒有「不好意思」的意思。
 * 本來就算對的寫法不列（山[やま] 打「やま」、韓文只差空格）。
 * items 是整個課程的單字、短句（npm run outline 用它產生各包的表，見 content/outline-build.ts）。
 */
export function synonymFinder(items: VocabItem[], lang: 'ja' | 'ko'): (i: VocabItem) => Syn[] {
  const bySense = new Map<string, Syn[]>();
  for (const it of items) {
    const w = typedAnswer(it, lang);
    if (!w) continue;
    for (const s of senses(it.m)) {
      const list = bySense.get(s);
      if (list) list.push({ w, m: it.m });
      else bySense.set(s, [{ w, m: it.m }]);
    }
  }
  const surface = (w: string) => (lang === 'ja' ? furiPlain(w) : w);
  return (i) => {
    const w = typedAnswer(i, lang);
    const first = senses(i.m)[0];
    if (!w || !first) return [];
    const out: Syn[] = [];
    const seen = new Set([w]);
    // 要有題目的每一個意思，當然也要有第一個
    for (const c of bySense.get(first) ?? []) {
      // 同一個字在不同單元的意思可能不一樣：符合的那一個才算
      if (seen.has(c.w) || !coversSenses(i.m, c.m) || checkTyped(lang, surface(c.w), w).ok) continue;
      seen.add(c.w);
      out.push(c);
    }
    return out;
  };
}

/** 打字題：看意思（或聽發音）用日文輸入法／韓文鍵盤打出來 */
export function typeWordEx(i: VocabItem, pool: VocabItem[], ctx: Ctx, mode: 'm2w' | 'listen' = 'm2w'): TypeWordEx | null {
  const { lang } = ctx;
  if (lang !== 'ja' && lang !== 'ko') return null;
  const answer = typedAnswer(i, lang);
  if (!answer) return null;
  // 光聽聲音分不出是哪一個字的（낮다、낫다），改成看中文打
  const listen = mode === 'listen' && ctx.canListen && !hasSoundTwin(i);
  const name = LANG_NAME[lang];
  return {
    t: 'typeword',
    lang,
    itemId: i.id,
    mode: listen ? 'listen' : 'm2w',
    label: listen ? `聽發音，用${name}打出來` : `用${name}打出這個意思`,
    prompt: listen ? undefined : zh(i.m),
    audio: listen ? { text: sayOf(i), lang } : undefined,
    answer,
    // 聽打也帶著：「現在不方便聽」會改成看中文打
    also: i.syn?.length ? i.syn : undefined,
    fallback: listen ? listenEx(i, pool, ctx) : recall(i, pool, ctx),
    reveal: reveal(i, lang),
  };
}

/** 配對時「意思」那一面顯示的文字：字母是羅馬拼音 */
export const backOf = (i: VocabItem): string => (i.kind === 'char' ? (i.rm ?? i.m) : i.m);

/** 兩個字能不能放在同一個配對盤面：寫法（日文是假名）、意思只要有一邊分不出來就不行 */
export const pairable = (a: VocabItem, b: VocabItem, lang: LangId): boolean => front(a, lang) !== front(b, lang) && !sharesSense(backOf(a), backOf(b));

/** 配對題：從 items 依序挑出最多 max 組，意思太接近的只留一個 */
export function matchEx(items: VocabItem[], ctx: Ctx, max = items.length): MatchEx | null {
  const { lang } = ctx;
  const used: VocabItem[] = [];
  for (const i of items) {
    if (used.length >= max) break;
    if (used.every((u) => pairable(u, i, lang))) used.push(i);
  }
  const pairs = used.map((i) => ({ itemId: i.id, a: { s: front(i, lang), lang }, b: i.kind === 'char' ? { s: backOf(i), lang: 'en' as const } : zh(i.m) }));
  return pairs.length >= 3 ? { t: 'match', label: '把對應的配成一對', pairs } : null;
}

/** 產出：最難的一類，要自己把答案「做」出來 */
export function produce(i: VocabItem, pool: VocabItem[], ctx: Ctx): Exercise {
  if (i.kind === 'char') return typeEx(i, ctx) ?? recall(i, pool, ctx);
  // 日文、韓文：大部分改成用鍵盤打出來（比排字卡更接近真的會寫）
  if (ctx.typing && (ctx.lang === 'ja' || ctx.lang === 'ko') && ctx.rng() < (ctx.lang === 'ja' ? 0.6 : 0.5)) {
    const t = typeWordEx(i, pool, ctx);
    if (t) return t;
  }
  if (i.kind === 'phrase') {
    const b = i.tokens ? buildEx(i, i.tokens, i.m, tokenPool(pool, ctx.lang), ctx) : null;
    return b ?? spellEx(i, pool, ctx, 6) ?? (ctx.canListen ? listenEx(i, pool, ctx) : recall(i, pool, ctx));
  }
  return spellEx(i, pool, ctx) ?? readingEx(i, pool, ctx) ?? (ctx.canListen ? listenEx(i, pool, ctx) : recall(i, pool, ctx));
}

// ───────── 一堂課的流程 ─────────

/** 單字課：教 → 辨認 → 回想／聽力 → 配對 → 產出。known 是這個單元之前學過的字（配對題湊不滿五組時補進去） */
function vocabFlow(items: VocabItem[], pool: VocabItem[], ctx: Ctx, skipTeach: boolean, known: VocabItem[]): Exercise[] {
  const { rng } = ctx;
  const out: Exercise[] = [];
  for (const g of chunkEven(items, 3)) {
    if (!skipTeach) for (const i of g) out.push({ t: 'teach', item: i });
    for (const i of shuffle(g, rng)) out.push((rng() < 0.5 && picEx(i, pool, ctx, 'w2pic')) || recog(i, pool, ctx));
  }
  shuffle(items, rng).forEach((i, k) => {
    const rd = k % 3 === 2 ? readingEx(i, pool, ctx) : null;
    const pic = !rd && rng() < 0.4 ? picEx(i, pool, ctx, 'pic2w') : null;
    if (rd) out.push(rd);
    else if (pic) out.push(pic);
    else if (k % 2 === 1 && ctx.canListen) out.push(listenEx(i, pool, ctx));
    else out.push(recall(i, pool, ctx));
  });
  const m = matchEx([...shuffle(items, rng), ...shuffle(known, rng)], ctx, 5);
  if (m) out.push(m);
  for (const i of shuffle(items, rng)) out.push(produce(i, pool, ctx));
  return out;
}

/** 文法／聽力課：例句 → 克漏字／應答 → 聽句子 → 句子重組 */
function grammarFlow(items: Item[], pool: Item[], ctx: Ctx, skipTeach: boolean): Exercise[] {
  const { rng, lang } = ctx;
  const S = items.filter((i): i is SentenceItem => i.kind === 'sentence');
  const C = items.filter((i): i is ClozeItem => i.kind === 'cloze');
  const Q = items.filter((i): i is QaItem => i.kind === 'qa');
  const distract = tokenPool(pool, lang);
  const out: Exercise[] = [];
  if (!skipTeach) for (const s of S) out.push({ t: 'teach', item: s });
  for (const c of shuffle(C, rng)) out.push(clozeEx(c, ctx));
  for (const q of shuffle(Q, rng)) out.push(qaEx(q, ctx));
  const chosen = new Set<string>();
  for (const s of shuffle(S, rng).slice(0, 2)) {
    const e = sentenceChoice(s, pool, ctx, ctx.canListen);
    if (e) {
      out.push(e);
      chosen.add(s.id);
    }
  }
  for (const s of shuffle(S, rng)) {
    const e = buildEx(s, s.tokens, s.t, distract, ctx) ?? (chosen.has(s.id) ? null : sentenceChoice(s, pool, ctx, false));
    if (e) out.push(e);
  }
  // 英文：剛做過的克漏字句子，再用重組練一次語序
  if (lang === 'en') {
    for (const c of shuffle(C, rng).slice(0, 2)) {
      const e = c.t ? buildEx(c, clozeSentence(c).split(' '), c.t, distract, ctx) : null;
      if (e) out.push(e);
    }
  }
  return out;
}

/** 單元測驗：不教學、不重考，混合較難的題型 */
function bossFlow(items: Item[], pool: Item[], ctx: Ctx): Exercise[] {
  const { rng, lang } = ctx;
  const V = items.filter(isVocab);
  const vpool = pool.filter(isVocab);
  const distract = tokenPool(pool, lang);
  const out: Exercise[] = [];
  sample(V, 12, rng).forEach((i, k) => {
    if (k % 3 === 0) out.push(recall(i, vpool, ctx));
    else if (k % 3 === 1) out.push(ctx.canListen ? listenEx(i, vpool, ctx) : recog(i, vpool, ctx));
    else out.push(produce(i, vpool, ctx));
  });
  for (const c of sample(items.filter((i): i is ClozeItem => i.kind === 'cloze'), 8, rng)) out.push(clozeEx(c, ctx));
  for (const q of sample(items.filter((i): i is QaItem => i.kind === 'qa'), 8, rng)) out.push(qaEx(q, ctx));
  for (const s of sample(items.filter((i): i is SentenceItem => i.kind === 'sentence'), 5, rng)) {
    const e = buildEx(s, s.tokens, s.t, distract, ctx) ?? sentenceChoice(s, pool, ctx, false);
    if (e) out.push(e);
  }
  const mixed = shuffle(out, rng);
  const m = V.length >= 4 ? matchEx(shuffle(V, rng), ctx, 5) : null;
  if (m) mixed.splice(Math.floor(mixed.length / 2), 0, m);
  return mixed;
}

export function buildLesson(unit: Unit, lesson: Lesson, base: Ctx, isSeen: (id: string) => boolean): Exercise[] {
  // 教過的字湊不滿錯的選項時，先用同單元還沒教的字，再用外面給的備用字
  const ctx: Ctx = { ...base, spare: () => [unit.items.filter(isVocab), ...(base.spare?.() ?? [])] };
  const byId = new Map(unit.items.map((i) => [i.id, i]));
  const items = lesson.itemIds.map((id) => byId.get(id)).filter((x): x is Item => !!x);
  if (lesson.boss) return bossFlow(items, unit.items, ctx);
  const tag = unit.kind === 'phrases' ? '情境說明' : undefined;
  const out: Exercise[] = (lesson.notes ?? []).map((n) => ({ t: 'note', note: n, tag }));
  // 重玩已學過的課：跳過教學卡，直接練習
  const skipTeach = items.every((i) => isSeen(i.id));
  // 干擾選項只用「到這一課為止教過的」項目：還沒教的字一眼就能刪掉，起不了干擾作用
  const order = unit.lessons.filter((l) => !l.boss);
  const taught = new Set(order.slice(0, order.findIndex((l) => l.id === lesson.id) + 1).flatMap((l) => l.itemIds));
  const narrowed = unit.items.filter((i) => taught.has(i.id));
  const pool = narrowed.length >= 4 ? narrowed : unit.items;
  const V = items.filter(isVocab);
  const G = items.filter((i) => !isVocab(i));
  const vpool = pool.filter(isVocab);
  if (V.length) out.push(...vocabFlow(V, vpool, ctx, skipTeach, vpool.filter((i) => isSeen(i.id))));
  if (G.length) out.push(...grammarFlow(G, pool, ctx, skipTeach));
  return out;
}

export interface ReviewEntry {
  item: Item;
  /** 熟練度 1..7：越熟題型越難 */
  strength: number;
  /** 干擾選項的來源（該項目所在的單元） */
  pool: Item[];
}

export function buildReview(entries: ReviewEntry[], ctx: Ctx): Exercise[] {
  const out: Exercise[] = [];
  for (const { item, strength, pool } of entries) {
    let e: Exercise | null;
    if (isVocab(item)) {
      const vp = pool.filter(isVocab);
      if (strength <= 1) e = (ctx.rng() < 0.4 && picEx(item, vp, ctx, 'w2pic')) || recog(item, vp, ctx);
      else if (strength <= 3) e = (ctx.rng() < 0.3 && picEx(item, vp, ctx, 'pic2w')) || (ctx.canListen && ctx.rng() < 0.5 ? listenEx(item, vp, ctx) : recall(item, vp, ctx));
      else e = produce(item, vp, ctx);
    } else if (item.kind === 'sentence') {
      e = buildEx(item, item.tokens, item.t, tokenPool(pool, ctx.lang), ctx) ?? sentenceChoice(item, pool, ctx, false);
    } else if (item.kind === 'cloze') {
      e = clozeEx(item, ctx);
    } else {
      e = qaEx(item, ctx);
    }
    if (e) out.push(e);
  }
  return out;
}

export interface ListenOpts {
  /** 考句子的比例 */
  sentences: number;
  rate?: number;
  replays?: number;
}

/** 聽力特訓：單字和例句混著聽 */
export function buildListening(items: VocabItem[], poolOf: (i: VocabItem) => VocabItem[], ctx: Ctx, n = 10, opts: ListenOpts = { sentences: 0.45 }): ChoiceEx[] {
  const { rng, lang } = ctx;
  const { rate, replays } = opts;
  const withEx = items.filter((i) => i.ex);
  const out: ChoiceEx[] = [];
  for (const i of sample(items, n, rng)) {
    if (i.ex && rng() < opts.sentences) {
      const seen = new Set([i.ex.t]);
      const wrong: Txt[] = [];
      for (const x of shuffle(withEx, rng)) {
        if (seen.has(x.ex!.t)) continue;
        seen.add(x.ex!.t);
        wrong.push(zh(x.ex!.t));
        if (wrong.length >= wrongs(ctx)) break;
      }
      if (wrong.length >= 2) {
        out.push(
          choice(
            {
              itemId: i.id,
              mode: 'listen',
              label: '聽句子，選出意思',
              prompt: { s: i.ex.furi ?? i.ex.s, lang },
              audio: { text: i.ex.furi ?? i.ex.s, lang, rate, replays },
              hidePrompt: true,
              reveal: reveal(i, lang),
            },
            zh(i.ex.t),
            wrong,
            rng,
          ),
        );
        continue;
      }
    }
    const ex = listenEx(i, poolOf(i), ctx);
    out.push({ ...ex, audio: { ...ex.audio!, rate, replays } });
  }
  return out;
}

/** 現在不方便聽：把聽力題改成看文字作答（只改得了本來就有文字可以顯示的題目） */
export function unlisten(ex: Exercise): Exercise {
  // 照片題 → 直接看四個句子
  if (ex.t === 'choice' && ex.sayOpts) return { ...ex, audio: undefined, sayOpts: false, label: '看照片，選出最符合的描述' };
  // 聽對話回答問題 → 把對話稿印在問題上面
  if (ex.t === 'choice' && ex.audio && ex.reveal.item.kind === 'qa' && ex.reveal.item.ask) {
    const { q, ask } = ex.reveal.item;
    return { ...ex, audio: undefined, prompt: { s: `${transcriptOf(q)}\n\n${ask}`, lang: ex.audio.lang }, label: '閱讀這段話，回答問題' };
  }
  if (ex.t === 'choice' && ex.audio && ex.hidePrompt) {
    const item = ex.reveal.item;
    // 字母的聽力題沒有文字題目：改成看羅馬拼音選字
    const prompt = ex.prompt ?? (isVocab(item) && item.kind === 'char' ? { s: item.rm ?? item.m, lang: 'en' as const } : undefined);
    if (!prompt) return ex;
    return { ...ex, audio: undefined, hidePrompt: false, prompt, label: ex.label.replace(/^聽(發音|句子|問題)，/, '') };
  }
  if (ex.t === 'typeword' && ex.mode === 'listen' && isVocab(ex.reveal.item)) {
    return { ...ex, mode: 'm2w', audio: undefined, prompt: zh(ex.reveal.item.m), label: `用${LANG_NAME[ex.lang]}打出這個意思` };
  }
  return ex;
}

/** 答錯重考時重新洗牌，避免靠位置記答案 */
export function reshuffle(ex: Exercise, rng: Rng): Exercise {
  if (ex.t === 'choice') {
    const correct = ex.options[ex.answer];
    const options = shuffle(ex.options, rng);
    const next = { ...ex, options, answer: options.indexOf(correct) };
    // 照片題唸的是 (A)～(D)，順序換了稿也要跟著換
    return ex.sayOpts ? withOptionAudio(next) : next;
  }
  if (ex.t === 'tiles') return { ...ex, bank: shuffle(ex.bank, rng) };
  return ex;
}
