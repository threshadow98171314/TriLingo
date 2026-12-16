// 極簡的 hash 路由：網址長得像 #/l/ja/lesson/xxx，純靜態主機也能直接部署。
import { useSyncExternalStore } from 'react';

export interface Route {
  raw: string;
  parts: string[];
  query: URLSearchParams;
}

function parse(hash: string): Route {
  const raw = hash.replace(/^#/, '') || '/';
  const [path, q = ''] = raw.split('?');
  const parts = path
    .split('/')
    .filter(Boolean)
    .map((p) => {
      try {
        return decodeURIComponent(p);
      } catch {
        return p;
      }
    });
  return { raw, parts, query: new URLSearchParams(q) };
}

let current = parse(typeof location === 'undefined' ? '' : location.hash);
const subs = new Set<() => void>();

if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', () => {
    current = parse(location.hash);
    // 換頁直接回到頂端（全域的平滑捲動只用在頁內跳轉）
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    subs.forEach((f) => f());
  });
}

export function useRoute(): Route {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => current,
  );
}

/** 換頁；replace 為 true 時取代目前這一頁（按「上一頁」不會回到這裡，用在自動轉頁） */
export function nav(to: string, replace = false) {
  if (replace) location.replace(`#${to}`);
  else location.hash = to;
}

/** 只改網址、不換頁也不捲動（例如搜尋框的字記在網址上，從結果按「上一頁」回來時還在） */
export function replaceUrl(to: string) {
  history.replaceState(history.state, '', `#${to}`);
}

/** 產生連結用的 href */
export const href = (to: string) => `#${to}`;

export const lessonPath = (lang: string, lessonId: string) => `/l/${lang}/lesson/${encodeURIComponent(lessonId)}`;
export const stagePath = (lang: string, stageId: string) => `/l/${lang}/s/${stageId}`;
/** 晉級賽：網址帶著要晉級到的段位，剛打完一場、下一場接著開放時，點進去才會是新的一場（同一個網址不會重新開始） */
export const promoPath = (lang: string, tier: number) => `/l/${lang}/promo?t=${tier}`;
