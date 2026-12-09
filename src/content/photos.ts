// 多益 Part 1 照片題用的真實照片。全部是 CC0（公眾領域），來自 StockSnap 和 WordPress Photo Directory，
// 縮成 960 像素寬放在 public/photos/part1/<id>.jpg。CC0 不要求標示作者，這裡還是記下來，畫面上會小字註明。
// 照片會被題目引用（模擬考的題組、題庫的照片題），id 就是檔名，不要改。

export interface PhotoInfo {
  w: number;
  h: number;
  /** 給螢幕閱讀器的說明（照片載入失敗時也會顯示） */
  alt: string;
  /** 攝影者 */
  by: string;
  site: 'StockSnap' | 'WordPress Photo Directory';
  /** 原始照片的頁面 */
  url: string;
}

const ss = (slug: string) => `https://stocksnap.io/photo/${slug}`;
const wp = (id: string) => `https://wordpress.org/photos/photo/${id}/`;

export const PHOTOS: Record<string, PhotoInfo> = {
  // ── 模擬考：綠色・藍色 ──
  whiteboard: { w: 960, h: 640, alt: '一名女子背對鏡頭，拿著白板筆在白板上寫字', by: 'Kristin Hardwick', site: 'StockSnap', url: ss('office-graph-NUDFONEW1W') },
  handshake: { w: 960, h: 640, alt: '兩名女子隔著辦公桌握手，桌上有杯子和盆栽', by: 'Kristin Hardwick', site: 'StockSnap', url: ss('shaking-hands-GEKK2UOHCY') },
  newspaper: { w: 960, h: 642, alt: '一個人坐在木頭長椅上，把攤開的報紙舉在面前，後面是塗鴉牆', by: 'Roman Kraft', site: 'StockSnap', url: ss('people-man-RDHCSMZPFF') },
  'phone-desk': { w: 960, h: 640, alt: '一名男子靠著椅背、腳翹在桌上講電話，一邊看手錶；桌上有筆電和小盆栽', by: 'Direct Media', site: 'StockSnap', url: ss('business-man-BOBKRBMPVF') },
  crosswalk: { w: 960, h: 640, alt: '兩名女子背對鏡頭走過斑馬線', by: 'Peter Miranda', site: 'StockSnap', url: ss('crosswalk-intersection-FRIV8HI9GP') },
  // ── 模擬考：金色 ──
  'classroom-chairs': { w: 960, h: 720, alt: '沒有人的教室，椅子倒放在桌上，牆上畫著巴黎鐵塔等圖案', by: 'gabrielloayza', site: 'WordPress Photo Directory', url: wp('5446a6a596') },
  marina: { w: 960, h: 640, alt: '許多帆船和遊艇停靠在木棧碼頭的兩側', by: 'Nilo Velez', site: 'WordPress Photo Directory', url: wp('257678ba4f') },
  'fruit-stand': { w: 960, h: 720, alt: '市場的水果攤，各種水果之間插著手寫的價格牌', by: 'Jonathan Desrosiers', site: 'WordPress Photo Directory', url: wp('89565c51da') },
  platform: { w: 960, h: 640, alt: '火車停在月台邊，幾名旅客帶著行李沿著月台往前走，月台邊放著三角錐', by: 'Nilo Velez', site: 'WordPress Photo Directory', url: wp('205678ab0e') },
  'truck-ladder': { w: 960, h: 640, alt: '一名戴安全帽的工人站在卡車旁，卡車側邊掛著梯子，路上放著三角錐', by: 'Tim Gouw', site: 'StockSnap', url: ss('guy-man-NONOYKFFMV') },
  // ── 題庫：Part 1 照片描述 ──
  'laptop-bench': { w: 960, h: 640, alt: '一名女子坐在磚牆邊的木頭長椅上，用筆電打字', by: 'Startup Stock Photos', site: 'StockSnap', url: ss('typing-working-T1NUHZ0SU7') },
  'meeting-laptop': { w: 960, h: 640, alt: '三個人圍著一台筆電看螢幕討論', by: 'Direct Media', site: 'StockSnap', url: ss('business-people-DUXISHKTT3') },
  'meeting-glass': { w: 960, h: 640, alt: '三個人在會議桌前看筆電，右邊的男子拿著水杯', by: 'Direct Media', site: 'StockSnap', url: ss('business-people-H6PSN9BPGZ') },
  hardhats: { w: 960, h: 640, alt: '兩名戴白色安全帽的工人背對鏡頭，其中一人指著前方，後面有一輛高空作業車', by: 'vatoyiit', site: 'WordPress Photo Directory', url: wp('12664ef761') },
  kitchen: { w: 960, h: 640, alt: '餐廳廚房，天花板垂吊著幾盞燈，一名廚師背對鏡頭站在工作台前', by: 'Michael Browning', site: 'StockSnap', url: ss('restaurant-kitchen-0HCMIT272C') },
  painter: { w: 960, h: 622, alt: '一名穿吊帶工作褲的男子拿著油漆滾筒，面對黃白條紋的牆', by: 'Michal Jarmoluk', site: 'StockSnap', url: ss('guy-man-Q67DPDQSC1') },
  'red-bench': { w: 960, h: 632, alt: '一名女子坐在公園的紅色長椅上，周圍是樹', by: 'Alex Blăjan', site: 'StockSnap', url: ss('woman-girl-ICRIA1E6DE') },
  cyclist: { w: 960, h: 540, alt: '一名男子在市區街道上騎腳踏車，旁邊有車子經過', by: 'Kaique Rocha', site: 'StockSnap', url: ss('guy-man-GE3J6830RP') },
  kayak: { w: 960, h: 640, alt: '一名女子在湖上划白色獨木舟，遠方是雪山', by: 'Kalen Emsley', site: 'StockSnap', url: ss('woman-girl-OE8IQJSCCN') },
  walkway: { w: 960, h: 640, alt: '兩名背著背包的男子走在機場的通道上，其中一人拉著行李箱', by: 'Matt Moloney', site: 'StockSnap', url: ss('airport-terminal-4LNIPV0W8H') },
  latte: { w: 768, h: 960, alt: '咖啡師把奶泡從拉花杯倒進咖啡杯裡', by: 'Burst', site: 'StockSnap', url: ss('barista-latte-DTKOOFPC06') },
  watering: { w: 640, h: 960, alt: '一名穿藍色洋裝的女子在菜園裡用綠色澆水壺澆水', by: 'Bruce Mars', site: 'StockSnap', url: ss('woman-blue-CXXONEIULG') },
  'bike-share': { w: 720, h: 960, alt: '夜裡，一排綠色的公共腳踏車停在租借站', by: 'Raju Alam', site: 'WordPress Photo Directory', url: wp('9746400b12') },
};

export const photoSrc = (id: string) => `${import.meta.env.BASE_URL}photos/part1/${id}.jpg`;
