// 真人聽寫記在這台裝置的清單（不進存檔、不同步）：聽過的句子、沒聽好要複習的句子。
// 每一筆是「語言:錄音檔名」，例如 ja:3740659。
import type { LangId } from './types';

export const SEEN_KEY = 'trilingo.dictSeen';
export const WEAK_KEY = 'trilingo.dictWeak';

export function loadList(key: string): string[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

/** 只留最後 max 筆 */
export function saveList(key: string, list: string[], max: number) {
  try {
    localStorage.setItem(key, JSON.stringify(list.slice(-max)));
  } catch {
    // 存不了（例如無痕模式）就算了，只是出題順序不同、沒有複習清單
  }
}

/** 這個語言有幾句待複習（練功頁的卡片用，不用載入句子） */
export function weakCount(lang: LangId): number {
  const prefix = `${lang}:`;
  return loadList(WEAK_KEY).filter((k) => k.startsWith(prefix)).length;
}
