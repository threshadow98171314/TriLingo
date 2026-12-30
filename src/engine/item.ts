// 單字、題目本身的小工具：顯示哪一面、怎麼唸、拆成幾格。
// 首頁和共用元件也會用到，所以和出題引擎（exercises.ts，要答題時才下載）分開放。
import type { ClozeItem, Item, LangId, VocabItem } from '../core/types';
import { isKanaStr } from './furigana';
import { isHangulStr } from './hangul';

export const LANG_NAME: Record<LangId, string> = { en: '英文', ja: '日文', ko: '韓文' };

/** 選項代號 (A)、(B)…（多益 Part 1 照片題用聽的選項） */
export const optLetter = (i: number) => `(${String.fromCharCode(65 + i)})`;

/** 照片題要唸的稿：一行一個選項，前面加上代號，用同一個聲音依序唸（格式和模擬考的聽力稿一樣） */
export const optionLines = (opts: string[]): string[] => opts.map((o, i) => `F: ${optLetter(i)} ${o}`);

// ───────── 項目的各種「面」 ─────────

export const isVocab = (i: Item): i is VocabItem => i.kind === 'char' || i.kind === 'word' || i.kind === 'phrase';

/**
 * 題目與選項上顯示的原文。
 * 日文單字只顯示假名：漢字會把意思直接洩漏給中文母語者，真正要練的是「聲音 ↔ 意思」。
 * 日文短句則顯示漢字＋振假名，整串假名反而難讀。
 */
export function front(i: VocabItem, lang: LangId): string {
  if (lang !== 'ja') return i.w;
  return i.kind === 'word' ? (i.r ?? i.w) : (i.furi ?? i.w);
}

/** 解說卡上顯示的完整寫法（日文含振假名標註） */
export const headOf = (i: VocabItem): string => i.furi ?? i.w;

/** 語音朗讀的文字。日文給標了讀音的寫法，哪些字要換成假名由 core/jaSpeech.ts 決定 */
export const sayOf = (i: VocabItem): string => i.say ?? i.furi ?? i.w;

/** 拼法不同、聽起來一樣的字，一行一組（日文看讀音就知道，不用列；只差空格的也不用列） */
const SAME_SOUND = `son sun|aunt ant|meat meet|sweet suite|weather whether|right write|see sea|wait weight|sail sale|bored board|fare fair
ensure insure|stationary stationery|complement compliment|principal principle|air heir|sight site cite|close clothes|dear deer|heal heel|hear here
hole whole|medal metal|pair pear|peace piece|pedal petal|plain plane|poor pour|role roll|root route|sew so|steal steel|to too two|toe tow
vary very|waist waste|waive wave|wear where|way weigh|weak week|accept except|affect effect|latter ladder|formally formerly
buy by bye|sell cell|their there|be bee|would wood|no know|in inn|for four|hi high|do due|some sum|break brake|add ad|marry merry|flower flour
tail tale|seed cede|sore soar|soul sole|mail male|hour our
낮다 낫다|입 잎|어떻게 어떡해|재고하다 제고하다
삶 삼|매일 메일|읽다 익다|덥다 덮다|모레 모래|앉다 안다|곧 곳|빗 빛 빚|잠옷 자못|일기 읽기|붙이다 부치다|짓다 짙다|있다 잊다 잇다|없다 업다|시키다 식히다|때 떼|꽤 꾀|세다 새다|맑다 막다|목 몫
다치다 닫히다|붓다 붙다|묵다 묶다 묽다|버리다 벌이다|젓다 젖다|매다 메다|집다 짚다|살림 산림|드리다 들이다|같다 갖다|담다 닮다
같이 가치|것 겉|넓다 널다|맡다 맞다|무늬 문의|밑 및|새로 세로|세우다 새우다`;
const soundGroup = new Map(SAME_SOUND.split(/[|\n]/).flatMap((g, _, all) => g.split(' ').map((w) => [w, `${all.indexOf(g)}`] as const)));

/** 有沒有拼法不同、聽起來一樣的字（낮다、낫다）：光聽聲音分不出是哪一個 */
export const hasSoundTwin = (i: VocabItem): boolean => soundGroup.has(i.w);

/** 聽起來一不一樣（橋和箸、sail 和 sale 聽起來一樣，不能放在同一題） */
export const soundKey = (i: VocabItem): string => i.sound ?? i.r ?? soundGroup.get(i.w) ?? (i.say ?? i.w).replace(/[\s-]/g, '');

/** 拼字題／填字遊戲的格子：英文是字母、日文是假名、韓文是音節 */
export function cellsOf(i: VocabItem, lang: LangId): string[] | null {
  if (i.kind === 'char') return null;
  if (lang === 'en') return /^[A-Za-z]+$/.test(i.w) ? Array.from(i.w.toLowerCase()) : null;
  if (lang === 'ja') {
    const r = i.r ?? i.w;
    return isKanaStr(r) ? Array.from(r) : null;
  }
  return isHangulStr(i.w) ? Array.from(i.w) : null;
}

const stripPunct = (s: string): string => s.replace(/[。．.?？!！、,，]+$/u, '');

/** 句子重組題的字卡：去掉標點 */
export function cleanTokens(tokens: string[]): string[] {
  return tokens.map(stripPunct).filter(Boolean);
}

/** 克漏字填入答案後的完整句子 */
export function clozeFilled(i: ClozeItem): string {
  return i.q.replace('___', i.opts[i.a]);
}

/** 填好答案、去掉（中文提示）的句子：拿來朗讀、排句子重組。例如多益 Part 1 的（照片：…） */
export function clozeSentence(i: ClozeItem): string {
  return clozeFilled(i)
    .replace(/（[^）]*）/g, '')
    .trim();
}

/** 對話稿給人看的版本：「M: 」「F: 」換成「男：」「女：」 */
export function transcriptOf(q: string): string {
  return q.replace(/^M: /gm, '男：').replace(/^F: /gm, '女：');
}
