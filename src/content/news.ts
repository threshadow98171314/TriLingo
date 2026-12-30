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
  /** 「去看看」連到哪裡（路由路徑；{lang} 會換成目前的語言，可以出現好幾次） */
  to?: string;
  cta?: string;
}

export const NEWS: { version: string; rev: number; items: NewsItem[] } = {
  version: '0.18',
  // 同一版又更新了內容時加一：看過的人「今天」頁會再出現一次
  rev: 14,
  items: [
    { lang: 'ja', text: '日文單字庫新增 4,796 字，總共 10,540 字：N5～N1 都補上以前漏收的常用字（これ、ある、はい、もう一度、お客様、活動、人気、火災、裁判所…），也多了職業、動物、蔬果、症狀、交通規則、選舉、法律、節慶等主題，共 178 組，容易搞混的附說明', to: '/l/ja/bank/ja.n5', cta: '去日文單字庫' },
    { lang: 'ko', text: '韓文單字庫新增 3,653 字，總共 5,686 字：補上以前漏收的基本字（있다「有」、한국「韓國」、여보세요「喂」、싶다「想」、때문에「因為」、數學、左右手…），從初級到高級的動詞、形容詞、副詞、名詞、漢字詞都多了很多組，每個字都有拼音和例句', to: '/l/ko/bank/ko.k1', cta: '去韓文單字庫' },
    { lang: 'en', text: '英文單字庫新增 3,055 字，總共 6,122 字：補上以前漏收的基本字（he、she、and、but、time、food、hello、數字、星期、月份…），從橘色到金色共 118 組，重音會隨詞性改變的字附唸法說明', to: '/l/en/bank/en.orange', cta: '去英文單字庫' },
    { icon: '📝', text: '修正：答對後顯示的例句，以前有時會拿到長得像的別的字（이모「阿姨」配到 이모부 姨丈、기침「咳嗽」配到景氣低迷、ban「禁止」配到 band 樂團、浮く「漂浮」配到 浮かぶ 浮現）。現在拼法、詞性變化、翻譯都要對得上才會顯示' },
    { icon: '🎯', text: '新題庫：日檢 409 題（助詞、N4～N1 文法、敬語、文脈規定、換句話說、聽解、讀解）和 TOPIK 408 題（文法、詞彙搭配、慣用語、聽力、閱讀），照考試題型分類，不用依序解鎖，每題都有解析', to: '/l/{lang}/s/{lang}.drill', cta: '去題庫' },
    { icon: '🎮', text: '遊樂場的遊戲都可以選 🌱 簡單、⭐ 普通、🔥 困難：越難獎勵越多，困難過關整場 XP ×1.5、金幣也更多。過關的難度會在卡片上亮起來', to: '/l/{lang}/arcade', cta: '去遊樂場' },
    { icon: '🔍', text: '題庫全面檢查：三種語言的題目、例句、翻譯和說明全部看過一遍，兩個答案都說得通的題目、寫反的規則、過時的資訊都改正了' },
    { icon: '🔊', text: '朗讀修正：日文改成看著漢字唸，讀音和重音更準；英文 present、refuse 這種重音隨詞性改變的字也唸對了。聽力題不會再出現兩個聽起來一樣的選項' },
    { icon: '🗂️', text: '修正：有些字配錯了插圖（例如「花（時間）」配成一朵花）；分類大挑戰改用重新整理的主題，每個字只有一個正確答案', to: '/l/{lang}/play/sort', cta: '玩分類大挑戰' },
    { icon: '⚔️', text: '上一版：段位晉級賽，XP 夠升上新的段位時，要通過一場晉級賽才升段；看中文打字的題目，打出意思相同的其他說法也算對', to: '/l/{lang}/promo', cta: '看看晉級賽' },
  ],
};

/** 「今天」頁卡片「知道了」記的 id */
export const newsSeenKey = () => `news-${NEWS.version}-${NEWS.rev}`;

/** 關卡在這個版本新增了內容，而且還沒打開過：顯示 NEW */
export function stageIsNew(stage: { id: string; fresh?: string }, guide: Record<string, number>): boolean {
  return stage.fresh === APP_MINOR && !guide[stageSeenKey(stage)];
}

export const stageSeenKey = (stage: { id: string; fresh?: string }) => `new:${stage.id}@${stage.fresh}`;
