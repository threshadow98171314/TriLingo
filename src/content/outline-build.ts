// 由全部題目產生 src/content/gen/ 裡的檔案：
// - outline-*.json：大綱（每關有哪些單元、幾課、幾個字，以及觀念文章的標題），隨主程式載入
// - more/<關卡>.<第幾包>.json：補充例句表（*-more.ts）依「包」拆開，載入那一包題目時才下載
// - syn/<關卡>.<第幾包>.json：打字題也算對的「意思相同的其他說法」（從整個課程找），一樣依「包」拆開
// - wordle-*.json：猜詞的每日候選字
// - search-*.json：查詢的搜尋索引（原文、讀音、意思、在第幾課），打開搜尋才下載
// 只給工具（scripts/outline.mjs）和測試用，App 不會引用。
import type { SearchEntry } from '../core/search';
import { LANGS, type LangId } from '../core/types';
import { isVocab, synonymFinder } from '../engine/exercises';
import { wordlePool } from '../engine/wordle';
import { COURSES, PART_UNITS } from './all';
import { moreTable } from './dsl';
import { CONCEPTS as EN_CONCEPTS } from './en-concepts';
import { CONCEPTS as JA_CONCEPTS } from './ja-concepts';
import { CONCEPTS as KO_CONCEPTS } from './ko-concepts';
import { EN_MORE } from './en-more';
import { JA_MORE } from './ja-more';
import { KO_MORE } from './ko-more';
import { encodeOutline, formatOutline } from './outline';

const MORE_TEXT: Record<LangId, string> = { en: EN_MORE, ja: JA_MORE, ko: KO_MORE };
const CONCEPTS = { en: EN_CONCEPTS, ja: JA_CONCEPTS, ko: KO_CONCEPTS };

/** 每日猜詞每個人的題目都一樣，只從比較常用的關卡出（英文到綠色證書、日文到 N3、韓文到中級），不會考到 N1 的字 */
export const DAILY_STAGES: Record<LangId, readonly string[]> = {
  en: ['en.orange', 'en.brown', 'en.green', 'en.town'],
  ja: ['ja.kana', 'ja.n5', 'ja.n4', 'ja.n3', 'ja.town'],
  ko: ['ko.hangul', 'ko.k1', 'ko.k2', 'ko.k3', 'ko.k4', 'ko.town'],
};

/** 猜詞的每日題目候選字：上面那些關卡裡長度剛好的字，依課程順序（每日題目用日期挑其中一個） */
export function wordleIds(lang: LangId): string[] {
  const items = COURSES[lang].stages.filter((st) => DAILY_STAGES[lang].includes(st.id)).flatMap((st) => st.units.flatMap((u) => u.items)).filter(isVocab);
  return wordlePool(items, lang).map((i) => i.id);
}

/**
 * 補充例句表依「包」拆開：每一包只放那一包的單字、短句用得到的（同一個字出現在好幾包就每一包都放）。
 * 回傳「關卡 id.第幾包」→ 表。
 */
export function moreByPart(lang: LangId): Record<string, Record<string, string[]>> {
  const table = moreTable(MORE_TEXT[lang]);
  const out: Record<string, Record<string, string[]>> = {};
  for (const st of COURSES[lang].stages) {
    (PART_UNITS[st.id] ?? []).forEach((units, part) => {
      const hit: Record<string, string[]> = {};
      for (const u of units)
        for (const it of u.items) {
          if (it.kind !== 'word' && it.kind !== 'phrase') continue;
          const key = lang === 'ja' ? (it.furi ?? it.w) : it.w;
          const ex = table.get(key);
          if (ex) hit[key] = ex;
        }
      if (Object.keys(hit).length) out[`${st.id}.${part}`] = hit;
    });
  }
  return out;
}

/**
 * 打字題的「意思相同的其他說法」依「包」拆開：每一包放那一包的單字、短句在整個課程裡找得到的其他說法。
 * 回傳「關卡 id.第幾包」→（項目 id → [寫法, 意思][]）。
 */
export function synByPart(lang: LangId): Record<string, Record<string, [string, string][]>> {
  if (lang !== 'ja' && lang !== 'ko') return {};
  const find = synonymFinder(COURSES[lang].stages.flatMap((st) => st.units.flatMap((u) => u.items)).filter(isVocab), lang);
  const out: Record<string, Record<string, [string, string][]>> = {};
  for (const st of COURSES[lang].stages) {
    (PART_UNITS[st.id] ?? []).forEach((units, part) => {
      const hit: Record<string, [string, string][]> = {};
      for (const u of units)
        for (const it of u.items) {
          if (!isVocab(it) || hit[it.id]) continue;
          const syn = find(it);
          if (syn.length) hit[it.id] = syn.map((x) => [x.w, x.m]);
        }
      if (Object.keys(hit).length) out[`${st.id}.${part}`] = hit;
    });
  }
  return out;
}

/** 搜尋索引：單字、片語（不含字母），依課程順序；記下在單元的第幾課，搜尋結果可以直接連過去 */
export function searchEntries(lang: LangId): SearchEntry[] {
  const out: SearchEntry[] = [];
  for (const st of COURSES[lang].stages)
    for (const u of st.units) {
      const lessonOf = new Map<string, number>();
      u.lessons.forEach((l, i) => {
        if (!l.boss) for (const id of l.itemIds) if (!lessonOf.has(id)) lessonOf.set(id, i + 1);
      });
      for (const it of u.items) {
        if (!isVocab(it) || it.kind === 'char') continue;
        out.push([it.id, lang === 'ja' && it.r && it.r !== it.w ? it.r : '', it.m, lessonOf.get(it.id) ?? 1]);
      }
    }
  return out;
}

/** 一個項目一行，改了哪裡在 git 上一眼看得出來 */
const jsonLines = (entries: string[], open: string, close: string) => `${open}\n${entries.join(',\n')}\n${close}\n`;

/** 檔名（相對於 src/content/gen/）→ 內容 */
export function outlineFiles(): Record<string, string> {
  const files: Record<string, string> = {};
  for (const lang of LANGS) {
    files[`outline-${lang}.json`] = formatOutline(encodeOutline(COURSES[lang], PART_UNITS, CONCEPTS[lang]));
    files[`wordle-${lang}.json`] = jsonLines(
      wordleIds(lang).map((id) => JSON.stringify(id)),
      '[',
      ']',
    );
    files[`search-${lang}.json`] = jsonLines(
      searchEntries(lang).map((e) => JSON.stringify(e)),
      '[',
      ']',
    );
    for (const [key, table] of Object.entries(moreByPart(lang))) {
      files[`more/${key}.json`] = jsonLines(
        Object.entries(table).map(([k, v]) => `${JSON.stringify(k)}:${JSON.stringify(v)}`),
        '{',
        '}',
      );
    }
    for (const [key, table] of Object.entries(synByPart(lang))) {
      files[`syn/${key}.json`] = jsonLines(
        Object.entries(table).map(([k, v]) => `${JSON.stringify(k)}:${JSON.stringify(v)}`),
        '{',
        '}',
      );
    }
  }
  return files;
}
