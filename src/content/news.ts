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
  version: '0.15',
  items: [
    { lang: 'en', text: '多益金色證書的全真模擬測驗上線：聽力 Part 1–4、閱讀 Part 5–7 全部題型，含看圖表作答、說話者意圖題、句子插入與三篇閱讀，每次抽約 50 題、45 分鐘，題目全部原創', to: '/l/en/mock', cta: '去考考看' },
    { lang: 'ja', text: '日檢 N1 模擬試験上線：文字・語彙、文法（含段落填空）、讀解（A／B 統合理解、資訊檢索）與聽解，每次抽約 39 題、50 分鐘，題目全部原創', to: '/l/ja/mock', cta: '去考考看' },
    { icon: '📝', text: '進階例句第二批：日文 N1 人物、政經與科學醫療，英文金色高階形容詞，韓文高級 1、2 的動詞、形容詞與副詞，共 239 個字各多一句新例句' },
    { lang: 'ja', text: 'N1 單字庫再加 4 組 100 字：書面語動詞 ②、書面語副詞 ②、文化與藝術、人際與禮俗（N1 單字庫共 407 字）', to: '/l/ja/bank/ja.n1', cta: '去看看' },
    { icon: '🧩', text: '日文 N2 新增「文法⑥：更多機能語」（〜からには、〜どころか、〜あげく、〜だけあって…）；韓文中級 1 新增「寫作：短文與作文」（TOPIK 51、52 題與作文用的 한다체）' },
    { lang: 'ja', text: '日文讀解、聽解補齊：N3「讀解：中篇文章」、N2「讀解：論說文」「聽解：綜合理解」各 12 題，文章與對話都是原創', to: '/l/ja/s/ja.n2', cta: '去看看' },
    { icon: '📰', text: '新的閱讀與聽力單元：韓文中級 2「閱讀：報導」「聽力：討論」、日文 N4「讀解：短文」、N3「聽解：重點理解」，文章與對話都是原創，答完附翻譯與解說' },
    { icon: '📺', text: '動漫、韓劇路線新增 5 個單元：校園與社團用語、敬語與職場劇用語、韓劇職場用語，以及兩條路線的「常見台詞聽力」（聽一句台詞，選最自然的回應）' },
    { icon: '📝', text: '進階例句：日文 N1、英文金色、韓文中級 2 的動詞、副詞與形容詞共 239 個字，各多一句新例句，答對時會隨機換一句顯示' },
    { lang: 'ko', text: '高級 1、高級 2 單字庫新增 7 組 175 字：社會與福利、醫療、高級副詞，以及四字成語、經濟與金融、文學與修辭、公文用語', to: '/l/ko/bank/ko.k6', cta: '去看看' },
    { lang: 'ja', text: 'N1 單字庫新增 3 組 75 字：時事與報導、心情與態度、商務與交涉', to: '/l/ja/bank/ja.n1', cta: '去看看' },
    { lang: 'ko', text: '中級 2 單字庫新增「漢字詞擴充」3 組 75 字，每個字都附上漢字，認得漢字就猜得出意思', to: '/l/ko/bank/ko.k4', cta: '去看看' },
    { lang: 'en', text: '金色單字庫新增 3 組 75 字：商務慣用語、正式書信與公告用語、學術與報告字彙', to: '/l/en/bank/en.gold', cta: '去看看' },
    { icon: '📱', text: 'iPhone、iPad：「今天」頁教你把網站加到主畫面（Chrome、Safari 各有步驟），設定頁會提示下載比較自然的語音' },
    { icon: '🎯', text: '上一版：學習目標與每週計畫、結業證書、模擬考挑戰朋友' },
  ],
};

/** 「今天」頁卡片「知道了」記的 id：同一版又加了新項目時，卡片會再出現一次 */
export const newsSeenKey = () => `news-${NEWS.version}-${NEWS.items.length}`;

/** 關卡在這個版本新增了內容，而且還沒打開過：顯示 NEW */
export function stageIsNew(stage: { id: string; fresh?: string }, guide: Record<string, number>): boolean {
  return stage.fresh === APP_MINOR && !guide[stageSeenKey(stage)];
}

export const stageSeenKey = (stage: { id: string; fresh?: string }) => `new:${stage.id}@${stage.fresh}`;
