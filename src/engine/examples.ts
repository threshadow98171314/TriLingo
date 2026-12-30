// 單字的例句：除了單字本身的例句，也從課程裡其他句子找出「有用到這個字」的句子，
// 答對時隨機挑一句顯示，讓同一個字在不同情境裡出現。

import type { Course, Example, Item, LangId, VocabItem } from '../core/types';
import { furiPlain } from './furigana';

export interface CorpusEntry {
  ex: Example;
  /** 比對用的文字：日文是含振假名標註的原句（讀音一起比，同字不同音不會配錯），英文是小寫 */
  key: string;
  /** 日文：去掉振假名的原句（比對只有假名的字） */
  plain?: string;
  /** 韓文：句子裡的每個詞，和它開頭是課程裡的哪個字 */
  words?: KoWord[];
}

interface KoWord {
  s: string;
  /** 開頭最長的名詞、副詞：이모부가 是 이모부（姨丈），不是 이모（阿姨） */
  noun: string;
  /** 開頭最長的動詞、形容詞語幹：마치고 是 마치다（結束），不是 마치（好像） */
  verb: string;
}

/** 例句太長在回饋區塊裡不好讀：超過就不拿來當補充例句 */
const MAX_LEN: Record<LangId, number> = { ja: 48, ko: 48, en: 110 };

function entryOf(ex: Example, lang: LangId): CorpusEntry | null {
  if (!ex.t || ex.s.length > MAX_LEN[lang]) return null;
  const key = lang === 'ja' ? (ex.furi ?? ex.s) : lang === 'en' ? ` ${ex.s.toLowerCase().replace(/[^a-z' ]+/g, ' ')} ` : ex.s;
  return lang === 'ja' ? { ex, key, plain: furiPlain(key) } : { ex, key };
}

/** 韓文的詞和助詞、語尾連在一起寫：用課程裡最長的字來認這個詞到底是哪個字 */
function koReader(items: Item[]): (s: string) => KoWord[] {
  const nouns = new Set<string>();
  const stems = new Set<string>();
  let max = 2;
  for (const it of items) {
    if (!('w' in it) || !/^[가-힣]{2,}$/.test(it.w)) continue;
    max = Math.max(max, it.w.length);
    // 감사합니다、고맙습니다 是整句的說法，不是動詞原形
    if (it.w.length > 2 && it.w.endsWith('다') && !(it.w.endsWith('니다') && syl(it.w[it.w.length - 3]) % 28 === 17)) stems.add(it.w.slice(0, -1));
    else nouns.add(it.w);
  }
  const longest = (s: string, set: Set<string>, ok = (_n: number) => true) => {
    for (let n = Math.min(max, s.length); n > 1; n--) if (set.has(s.slice(0, n)) && ok(n)) return s.slice(0, n);
    return '';
  };
  return (text) => (text.match(/[가-힣]+/g) ?? []).map((s) => ({ s, noun: longest(s, nouns), verb: longest(s, stems, (n) => KO_ENDS.includes(s[n])) }));
}

/** 一個語言所有可以拿來當例句的句子：單字的例句、課文句子、文法說明的例句 */
export function buildCorpus(lang: LangId, items: Item[], extra: Example[] = []): CorpusEntry[] {
  const seen = new Set<string>();
  const out: CorpusEntry[] = [];
  const read = lang === 'ko' ? koReader(items) : null;
  const add = (ex: Example | undefined) => {
    if (!ex || seen.has(ex.s)) return;
    seen.add(ex.s);
    const e = entryOf(ex, lang);
    if (e) out.push(read ? { ...e, words: read(ex.s) } : e);
  };
  for (const it of items) {
    if (it.kind === 'sentence') add({ s: it.s, furi: it.furi, t: it.t });
    else if (it.kind === 'char' || it.kind === 'word' || it.kind === 'phrase') {
      add(it.ex);
      for (const m of it.more ?? []) add(m);
    }
  }
  for (const e of extra) add(e);
  return out;
}

/** 整個課程的句子（課程頁、回饋區塊共用） */
export function corpusOfCourse(course: Course): CorpusEntry[] {
  const items: Item[] = [];
  const notes: Example[] = [];
  for (const st of course.stages)
    for (const u of st.units) {
      items.push(...u.items);
      for (const l of u.lessons) for (const n of l.notes ?? []) notes.push(...(n.examples ?? []));
    }
  return buildCorpus(course.id, items, notes);
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

type Matcher = (e: CorpusEntry) => boolean;

// ───────── 句子裡的是不是這個字 ─────────

/** 太常見、看不出是什麼意思的字：意思裡還有別的字時不拿來比 */
const COMMON = new Set('的地得了著過不很太在是有沒無一二兩三這那個些人上下中內外前後大小多少來去到出入起開回會能可要想就都也再又什麼怎使讓把被給對和與或為從以於用做作行成時分間日年月家事物部方向心手自己其他子性者員化點'.split(''));

/**
 * 句子的翻譯有沒有提到這個字的意思（至少有一個意思的字出現在翻譯裡）。
 * 同一個拼法可能是別的字（사과 蘋果／道歉、last 最後的／持續），翻譯對不上的句子就不拿來當例句。
 */
export function meaningIn(m: string, t: string): boolean {
  const plain = m.replace(/（[^）]*）/g, '');
  if (!/[㐀-鿿]/.test(plain)) return true; // 意思是數字、英文：沒有字可以比
  return plain.split(/[；;、／]/).some((sense) => {
    const cs = Array.from(sense).filter((c) => /[㐀-鿿]/.test(c));
    const key = cs.filter((c) => !COMMON.has(c));
    return key.length ? key.some((c) => t.includes(c)) : cs.length > 0 && cs.every((c) => t.includes(c));
  });
}

/** 英文單字在句子裡會出現的樣子：複數、第三人稱單數、過去式、進行式、比較級（只列規則變化） */
export function enForms(w: string, pos = ''): string[] {
  const verb = !pos || /(^|\W)v\./.test(pos);
  const noun = !pos || /(^|\W)n\./.test(pos);
  const adj = !pos || /ad[jv]\./.test(pos);
  const y = /[^aeiou]y$/.test(w) ? w.slice(0, -1) : null;
  const e = w.endsWith('e') ? w.slice(0, -1) : null;
  // stop → stopped、big → bigger
  const x = /(^|[^aeiou])[aeiou][bdgklmnprt]$/.test(w) ? w + w.slice(-1) : null;
  const add = (...ends: string[]) => ends.flatMap((end) => [y && !end.startsWith('i') ? `${y}i${end}` : e !== null ? e + end : w + end, ...(x ? [x + end] : [])]);
  return [
    w,
    ...(noun || verb ? [y ? `${y}ies` : /(s|x|z|ch|sh|o)$/.test(w) ? `${w}es` : `${w}s`, ...(w.endsWith('o') ? [`${w}s`] : [])] : []),
    ...(verb ? [...add('ed', 'ing'), ...(w.endsWith('ie') ? [`${w.slice(0, -2)}ying`] : [])] : []),
    ...(adj ? add('er', 'est') : []),
  ];
}

const syl = (c: string) => c.charCodeAt(0) - 0xac00;
const chr = (n: number) => String.fromCharCode(0xac00 + n);

/** 韓文動詞、形容詞的語幹後面可以接的字：바라고、바라는，不會配到 바라보다 */
const KO_ENDS = '고다는지게기자던네니나거겠면며려러도세시셨십신실더든듯길서요야으은을음읍습어아었았';
const KO_END = `(?=[${KO_ENDS}])`;

/**
 * 韓文單字在句子裡開頭會出現的樣子（正規表示式）。名詞就是它自己；動詞、形容詞是語幹，加上最後一個字和語尾
 * 合在一起的樣子（마시다 → 마신、마셔、마셨；어렵다 → 어려운、어려워；만들다 → 만드는）。
 */
export function koHeads(w: string): string[] {
  if (!/^[가-힣]{3,}$/.test(w) || !w.endsWith('다')) return [w];
  // 하다 動詞也比對前面的名詞（공부하다 → 공부）
  const stem = w.endsWith('하다') && w.length >= 4 ? w.slice(0, -2) : w.slice(0, -1);
  if (stem.length < 2 || w.endsWith('하다')) return [stem];
  const head = stem.slice(0, -1);
  const n = syl(stem.slice(-1));
  const jong = n % 28;
  const jung = Math.floor((n % 588) / 28);
  const base = n - jong;
  const out = [stem + KO_END];
  if (jong === 0) {
    // 語尾 ㄴ、ㄹ、ㅁ、ㅂ（ㅂ니다、ㅂ시다）接在沒有收尾音的語幹下面
    out.push(...[chr(base + 4), chr(base + 8), chr(base + 16), `${chr(base + 17)}(?=[니시])`].map((c) => head + c));
    // ㅣ → ㅕ、ㅜ → ㅝ、ㅗ → ㅘ、ㅡ → ㅓ／ㅏ，其他母音直接加過去式的 ㅆ。르 大多不規則（나르다 → 날라），只有幾個是 따라、들러
    const irregular = stem.endsWith('르') && !/(따|들|치)르$/.test(stem);
    for (const v of irregular ? [] : ({ 20: [6], 13: [14], 8: [9], 18: [4, 0] }[jung] ?? [jung])) {
      const c = base + (v - jung) * 28;
      out.push(head + chr(c + 20));
      // 다녀오다、내려가다、올려보다 是別的動詞，不是 다니다、내리다、올리다
      if (v !== jung) out.push(`${head}${chr(c)}(?![오가온올와왔간갈갔보봐봤본볼봅])`);
    }
  } else if (jong === 17) out.push(...['우', '워', '웠', '운', '울', '와', '왔'].map((c) => head + chr(base) + c));
  else if (jong === 8) out.push(...[chr(base) + '는', chr(base) + '시', chr(base) + '세', chr(base + 4), chr(base + 17)].map((c) => head + c));
  return out;
}

/** ます形後面接的東西：消します、消しながら 是動詞，消しゴム、流し台 不是 */
const MASU = '(?=ます|まし|ませ|なが|なさ|た[いかくが]|そう|すぎ|やす|にく|つつ|に[行来]|、)';
/** あ 段後面接這些才是同一個動詞：減らない、行かれる；減らす、動かす、散らばる、羨ましい 是別的字 */
const NAI = '(?=[なれずぬざ])';
/**
 * 日文動詞、形容詞去掉最後一個假名後，後面可以接的東西：写る 是 写ら・写り・写っ，不會配到 写す。
 * え 段只收「～ば」、お 段只收「～う」：開け 多半是另一個動詞 開ける，不是 開く；積もる 不是 積む。
 */
const JA_NEXT: Record<string, string> = {
  う: `わ${NAI}|う|おう|い${MASU}|っ[たて]|えば`,
  // 向こう（對面）不是 向く
  く: `か${NAI}|く|こう(?![のにがをはへで側])|き${MASU}|[いっ][たて]|けば`,
  ぐ: `が${NAI}|ぐ|ごう|ぎ${MASU}|い[だで]|げば`,
  す: `[さす]|そう|し[たて]|し${MASU}|せば`,
  つ: `た${NAI}|つ|とう|ち${MASU}|っ[たて]|てば`,
  ぬ: `な${NAI}|ぬ|のう|に${MASU}|ん[だで]|ねば`,
  ぶ: `ば${NAI}|ぶ|ぼう|び${MASU}|ん[だで]|べば`,
  む: `ま${NAI}|む|もう|み${MASU}|ん[だで]|めば`,
  // 見る（二類）和 切る（一類）只看寫法分不出來，兩種都收
  る: `ら${NAI}|[るろたてなまよさずそ]|り${MASU}|っ[たて]|れば`,
  // 形容詞；也可能是名詞（違い、思い），後面不會接 ます、っきり
  い: 'い(?!ま[すしせ]|[たて]|っ(?!て)|くださ|下\\[くだ\\]さ)|[くかけさそすみ]',
};
/** 終わる、太る：る 前面不是 い 段、え 段，一定是一類動詞 */
const JA_RU = `ら${NAI}|る|ろう|り${MASU}|っ[たて]|れば`;
/** 読み、答え 這種從動詞來的名詞，後面接這些就是動詞（読みます、答えた、お集まりください）；接漢字是複合動詞（読み込む），一緒に、少し 不算 */
const JA_NOT_NOUN = 'ま[すしせ]|[たてる]|な[いかくけがさ]|そう|すぎ|やす|にく|つつ|っ(?!て)|くださ|下\\[くだ\\]さ';
/** 青い、丸い 是形容詞，不是名詞 青、丸 */
const JA_COLOR = /^(青|赤|白|黒|黄色|茶色|丸|四角)\[/;
/** 前面緊接另一個動詞：受け付ける 不是 付ける、抱き締める 不是 締める（少し動く 不算） */
const joined = (key: string, at: number) => /\][いきぎしちびみりえけげせぜねべめれ]$/.test(key.slice(0, at)) && !key.endsWith('少[すこ]し', at);

/** 只有平假名的字前面可以接的假名（助詞、常見的句中停頓）：すいかが 裡的 いかが 就不是這個字 */
const JA_BEFORE = 'はがをにでともやかのへねよてたばりくい';

/**
 * 判斷一個句子有沒有用到這個字。
 * 日文：用含讀音的標註比對（会議[かいぎ]），動詞、形容詞去掉活用語尾（戸惑[とまど]う → 戸惑[とまど]った）；
 * 英文：整個單字，容許複數、過去式等變化；韓文：只看每個詞的開頭（기침 不會配到 경기침체）。
 * 最後都要看翻譯有沒有提到這個字的意思（meaningIn）。太短、容易配錯的字不找。
 */
export function matcherOf(i: VocabItem, lang: LangId): Matcher | null {
  const m = shapeOf(i, lang);
  return m && ((e) => m(e) && meaningIn(i.m, e.ex.t));
}

function shapeOf(i: VocabItem, lang: LangId): Matcher | null {
  if (i.kind === 'char') return null;
  if (lang === 'ja') {
    if (i.kind !== 'word') return null;
    const f = i.furi ?? i.w;
    if (!f.includes('[')) {
      // 只有假名的字：至少三個字才比對（太短會配到別的字裡面），片假名要是完整的一個詞（リスト 不配 ジャーナリスト）
      if (Array.from(i.w).length < 3) return null;
      const re = /^[ァ-ヺー]+$/.test(i.w) ? new RegExp(`(^|[^ァ-ヺー])${i.w}(?![ァ-ヺー])`) : new RegExp(`(^|[^ぁ-ゖ]|[${JA_BEFORE}])${esc(i.w)}`);
      return (e) => {
        const p = e.plain ?? furiPlain(e.key);
        return p.includes(i.w) && re.test(p);
      };
    }
    // 勉強する 也比對 勉強；耳にする 的「耳に」、面する 的「面」後面要真的是 する
    if (/\]する$/.test(f) && !/^[㐀-鿿]\[[^\]]+\]する$/.test(f)) return (e) => e.key.includes(f.slice(0, -2));
    const end = f.endsWith('する') ? 'する' : /\][ぁ-ゖ]*([うくぐすつぬぶむるい])$/.exec(f)?.[1];
    if (!end) {
      if (!/[ぁ-ゖ]$/.test(f)) {
        // 「登山」は漢語だ 是在談這個字，不是在用它
        const plain = new RegExp(`${esc(f)}(?!」は${JA_COLOR.test(f) ? '|[いくさみ]|かっ' : ''})`);
        return (e) => e.key.includes(f) && plain.test(e.key);
      }
      const noun = new RegExp(`${esc(f)}(?!${JA_NOT_NOUN}${/[いきぎちみびりえけげせれめべ]$/.test(f) ? '|[㐀-鿿]' : ''})`);
      return (e) => e.key.includes(f) && noun.test(e.key);
    }
    const stem = f.slice(0, -end.length);
    const godan = end === 'る' && !/[いきぎしじちぢにひびぴみりえけげせぜてでねへべぺめれ]\]?$/.test(stem);
    const re = new RegExp(`${esc(stem)}(${end === 'する' ? '[すしせさ]' : godan ? JA_RU : JA_NEXT[end]})`, 'g');
    const verb = end !== 'い' && end !== 'する';
    return (e) => e.key.includes(stem) && [...e.key.matchAll(re)].some((m) => !verb || !joined(e.key, m.index));
  }
  if (lang === 'en') {
    const w = i.w.toLowerCase();
    if (w.length < 2) return null;
    const forms = (w.includes(' ') ? [w] : enForms(w, i.pos)).map((x) => ` ${x} `);
    // 大部分的句子連字首都沒有：先用快的方法擋掉
    const head = ` ${w.slice(0, Math.max(2, w.length - 1))}`;
    return (e) => e.key.includes(head) && forms.some((x) => e.key.includes(x));
  }
  if (i.w.includes(' ')) return null;
  if (i.w.replace(/(하|)다$/, '').length < 2) return null;
  const re = new RegExp(`^(${koHeads(i.w).join('|')})`);
  const stem = i.w.length > 2 && i.w.endsWith('다') ? i.w.slice(0, -1) : '';
  const base = stem.endsWith('하') && stem.length > 2 ? stem.slice(0, -1) : stem || i.w;
  // 同一個字的活用、加助詞不算另一個字：사랑해、맛있어요、덕분에、절대로、부모님
  const same = !stem ? /^(에|에서|님|로|야|[하해했합].*)$/ : base === stem ? null : /^[하해했할한함합]/;
  const longer = (n: string) => n.length > base.length && !(same ? same.test(n.slice(base.length)) : re.test(n));
  // 這個詞是課程裡另一個更長的字就不算（이모부 不是 이모、살아남다 不是 살아나다）
  // 여기서、여기는 後面是助詞，不是動詞 여기다
  const other = (k: KoWord) => longer(k.noun) || (stem ? k.verb !== stem && k.verb.length >= stem.length : k.verb === i.w && !/^[는도서요은을음]/.test(k.s.slice(i.w.length)));
  // 大部分的句子連第一個字都沒有：先用快的方法擋掉
  return (e) => e.key.includes(i.w[0]) && !!e.words?.some((k) => re.test(k.s) && !other(k));
}

/**
 * 一個字的例句清單（最多 max 句）：先放自己的例句與更多例句，
 * 不夠的話從課程其他句子裡挑有用到這個字、意思也對得上的（短的優先）。
 */
export function examplesOf(i: VocabItem, lang: LangId, corpus: CorpusEntry[], max = 3): Example[] {
  const own = [i.ex, ...(i.more ?? [])].filter((x): x is Example => !!x);
  const out = own.slice(0, max);
  if (out.length >= max) return out;
  const match = matcherOf(i, lang);
  if (!match) return out;
  const have = new Set(out.map((x) => x.s));
  const found = corpus.filter((e) => match(e) && !have.has(e.ex.s)).sort((a, b) => a.ex.s.length - b.ex.s.length);
  for (const e of found) {
    if (out.length >= max) break;
    if (have.has(e.ex.s)) continue;
    have.add(e.ex.s);
    out.push(e.ex);
  }
  return out;
}
