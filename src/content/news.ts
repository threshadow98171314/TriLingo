// 「今天」頁「這次更新了什麼」卡片與關卡的 NEW 標籤。每次發布新版本時更新這裡（版本只看前兩段，例如 0.10）。
// 看過的會記在存檔的 guide（news-版本、new:關卡@版本），跟著雲端同步。
import type { LangId } from '../core/types';

/** 目前版本的前兩段，例如 0.10.0 → 0.10 */
export const APP_MINOR = __APP_VERSION__.split('.').slice(0, 2).join('.');

export interface NewsItem {
  /** 有語言的用語言徽章，沒有的用 icon */
  lang?: LangId;
  icon?: string;
  text: string;
  /** 「去看看」連到哪裡（路由路徑；{lang} 會換成目前的語言） */
  to?: string;
  cta?: string;
}

export const NEWS: { version: string; items: NewsItem[] } = {
  version: '0.16',
  items: [
    { icon: '💡', text: '真人聽寫對答案時會說明錯在哪裡：只差一點的地方改用橘色標示，並告訴你是哪一種錯——英文的字尾 -s、-ed、縮寫、同音字，日文的促音「っ」、長音、濁音，韓文照發音寫的連音（밥을→바블）、鼻音化（합니다→함니다）…', to: '/l/{lang}/play/dictation', cta: '去聽聽看' },
    { icon: '⌨️', text: '真人聽寫沒有日文、韓文輸入法也能打（日文打羅馬拼音、韓文照鍵盤位置打英文字母），還多了 💡 提示、複習沒聽好的句子和結算畫面的逐句檢討；多益 Part 1 的照片可以點開放大', to: '/l/{lang}/play/dictation', cta: '去聽聽看' },
    { icon: '✍️', text: '遊樂場新增「真人聽寫」：聽英、日、韓母語者的真人錄音（不是電腦語音），把句子打出來，對答案時標出聽漏、聽錯的地方；日文的漢字打漢字或讀音都算對，可以重播、放慢', to: '/l/{lang}/play/dictation', cta: '去聽聽看' },
    { lang: 'en', text: '多益 Part 1 換成真實照片：藍色、金色模擬考和正式考試一樣，看照片、聽 (A)～(D) 四個句子作答；多益題庫也新增 13 題照片描述練習', to: '/l/en/s/en.drill', cta: '去練習' },
    { icon: '🎯', text: '上一版：多益金色全真模擬測驗、日檢 N1 模擬試験、N1 單字庫擴充與進階例句' },
  ],
};

/** 「今天」頁卡片「知道了」記的 id：同一版又加了新項目時，卡片會再出現一次 */
export const newsSeenKey = () => `news-${NEWS.version}-${NEWS.items.length}`;

/** 關卡在這個版本新增了內容，而且還沒打開過：顯示 NEW */
export function stageIsNew(stage: { id: string; fresh?: string }, guide: Record<string, number>): boolean {
  return stage.fresh === APP_MINOR && !guide[stageSeenKey(stage)];
}

export const stageSeenKey = (stage: { id: string; fresh?: string }) => `new:${stage.id}@${stage.fresh}`;
