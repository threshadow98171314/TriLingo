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
  version: '0.17',
  items: [
    { icon: '⚔️', text: '段位晉級賽：XP 夠升上新的段位（例如銅 → 銀）時，要通過一場晉級賽才升段。題目從你學過的字詞和句子出，學過的單元輪流抽，答對 80% 就晉級；沒過也不會掉段，XP 照樣累積。改版前已經升上的段位不用補打', to: '/l/{lang}/promo', cta: '看看晉級賽' },
    { icon: '⌨️', text: '打字題：看中文打的題目，打出意思相同的其他說法也算對（例如「對不起」打すみません），回饋會告訴你這題要練的是哪個字；韓文打字題答錯時也可以按「我的答案也對」' },
    { icon: '📖', text: '中文翻譯更清楚：中文相同、意思不同的字分開寫了（例如 수출「出口（貿易）」和출구「出口」、机「書桌」和テーブル「餐桌」），成對的自動詞、他動詞也標出來了，打字題不會再把它們當成同一個字' },
    { icon: '🧩', text: '修正：字卡題的字卡恢復成一排放好幾張（之前被排成一直排）；選擇題不會再同時出現兩個意思一樣的選項（例如「對不起」的ごめんなさい和すみません）' },
    { icon: '💡', text: '上一版：真人聽寫會說明錯在哪裡、沒有輸入法也能打，還有提示與複習；多益 Part 1 換成真實照片' },
  ],
};

/** 「今天」頁卡片「知道了」記的 id：同一版又加了新項目時，卡片會再出現一次 */
export const newsSeenKey = () => `news-${NEWS.version}-${NEWS.items.length}`;

/** 關卡在這個版本新增了內容，而且還沒打開過：顯示 NEW */
export function stageIsNew(stage: { id: string; fresh?: string }, guide: Record<string, number>): boolean {
  return stage.fresh === APP_MINOR && !guide[stageSeenKey(stage)];
}

export const stageSeenKey = (stage: { id: string; fresh?: string }) => `new:${stage.id}@${stage.fresh}`;
