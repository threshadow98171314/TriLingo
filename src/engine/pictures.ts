// 圖片題：哪些中文意思有對應的插畫（插畫本身在 art/pictures.tsx）。
// 單字的意思裡，用「；、，／」分開的任一個詞和這裡的詞完全相同，那個單字就可以出圖片題。
// 有括號說明的不算：「花（時間）」「下（車）」配上花、汽車的圖就教錯了。

export const PICTURE_ZH: Record<string, string[]> = {
  apple: ['蘋果'],
  banana: ['香蕉'],
  grape: ['葡萄'],
  strawberry: ['草莓'],
  watermelon: ['西瓜'],
  orange: ['橘子', '柳橙'],
  peach: ['桃子'],
  water: ['水'],
  coffee: ['咖啡'],
  milk: ['牛奶'],
  juice: ['果汁'],
  bread: ['麵包'],
  egg: ['蛋', '雞蛋'],
  rice: ['飯', '米飯', '白飯'],
  cake: ['蛋糕'],
  icecream: ['冰淇淋'],
  car: ['車', '汽車', '車子'],
  train: ['電車', '火車', '列車'],
  plane: ['飛機'],
  bicycle: ['腳踏車', '自行車', '單車'],
  ship: ['船'],
  taxi: ['計程車'],
  sun: ['太陽'],
  cloud: ['雲', '雲朵'],
  rain: ['雨'],
  snowman: ['雪人'],
  snow: ['雪'],
  moon: ['月亮'],
  tree: ['樹', '樹木'],
  flower: ['花'],
  sea: ['海', '大海'],
  bag: ['包包', '書包'],
  phone: ['手機', '電話'],
  key: ['鑰匙'],
  clock: ['時鐘'],
  shoes: ['鞋子', '鞋'],
  hat: ['帽子'],
  glasses: ['眼鏡'],
  camera: ['相機', '照相機'],
  tv: ['電視'],
  computer: ['電腦'],
  letter: ['信', '信封'],
  chair: ['椅子'],
  desk: ['桌子'],
  'avatar:🐱': ['貓', '貓咪'],
  'avatar:🐶': ['狗', '小狗'],
  'avatar:🦊': ['狐狸'],
  'avatar:🐣': ['小雞'],
  'avatar:🐼': ['熊貓'],
  'avatar:🐯': ['老虎'],
  'avatar:🦁': ['獅子'],
  'avatar:🐸': ['青蛙'],
  'avatar:🐧': ['企鵝'],
  'avatar:🦉': ['貓頭鷹'],
  'avatar:🐰': ['兔子'],
  'avatar:🐻': ['熊'],
  'avatar:🐹': ['倉鼠'],
  'avatar:🐨': ['無尾熊'],
  'avatar:🐷': ['豬'],
  'avatar:🐮': ['牛', '乳牛'],
  'avatar:🐵': ['猴子'],
  'avatar:🐳': ['鯨魚'],
  'avatar:🐙': ['章魚'],
  'avatar:🦖': ['恐龍'],
  'avatar:🤖': ['機器人'],
  'avatar:👻': ['鬼', '幽靈'],
  'sticker:onigiri': ['飯糰'],
  'sticker:sushi': ['壽司'],
  'sticker:dango': ['糰子'],
  'sticker:ramen': ['拉麵'],
  'sticker:kimchi': ['泡菜'],
  'sticker:tteokbokki': ['辣炒年糕'],
  'sticker:kimbap': ['紫菜飯捲'],
  'sticker:bibimbap': ['拌飯'],
  'sticker:teacup': ['茶', '紅茶'],
  'sticker:burger': ['漢堡'],
  'sticker:pizza': ['披薩'],
  'sticker:umbrella': ['雨傘', '傘'],
  'sticker:crown': ['皇冠'],
  'sticker:pencil': ['鉛筆'],
  'sticker:book': ['書', '書本'],
  'sticker:star': ['星星', '星'],
  'sticker:bulb': ['電燈', '燈泡'],
  'sticker:rainbow': ['彩虹'],
  'sticker:fuji': ['山', '富士山'],
  'sticker:sakura': ['櫻花'],
  'sticker:matcha': ['抹茶'],
  'sticker:bus': ['公車', '巴士'],
  'building:station': ['車站', '火車站'],
  'building:konbini': ['便利商店'],
  'building:cafe': ['咖啡廳'],
  'building:hotel': ['飯店'],
  'building:post': ['郵局'],
  'building:bank': ['銀行'],
  'building:restaurant': ['餐廳'],
  'building:office': ['公司', '辦公室'],
  'building:hospital': ['醫院'],
  'building:pharmacy': ['藥局'],
  'building:supermarket': ['超市'],
  'building:library': ['圖書館'],
  'building:police': ['派出所', '警察局'],
  'building:school': ['學校'],
  'building:park': ['公園'],
  'building:shrine': ['神社'],
  'building:airport': ['機場'],
};

export const PICTURE_IDS = Object.keys(PICTURE_ZH);

const BY_ZH = new Map<string, string>();
for (const [id, zh] of Object.entries(PICTURE_ZH)) for (const z of zh) if (!BY_ZH.has(z)) BY_ZH.set(z, id);

const partsOf = (meaning: string): string[] => meaning.split(/[；;、，,/／](?![^（]*）)/).map((s) => s.trim()); // 括號裡的不拆：「推薦（人、書、東西）」不是「書」

/** 一個意思對應的圖片 id（沒有就是 undefined） */
export function pictureOf(meaning: string): string | undefined {
  for (const part of partsOf(meaning)) {
    const id = BY_ZH.get(part);
    if (id) return id;
  }
  return undefined;
}

/** 放在同一題會分不清楚的圖：計程車、公車也是「車」，櫻花也是「花」，車站和學校畫起來都有時鐘 */
const ALIKE: string[][] = [
  ['car', 'taxi', 'sticker:bus'],
  ['train', 'sticker:bus'],
  ['train', 'building:station'],
  ['plane', 'building:airport'],
  ['ship', 'sea'],
  ['flower', 'sticker:sakura'],
  ['tree', 'building:park'],
  ['snow', 'snowman'],
  ['cloud', 'rain'],
  ['rain', 'sticker:umbrella'],
  ['water', 'rain'],
  ['coffee', 'sticker:teacup', 'sticker:matcha', 'building:cafe'],
  ['rice', 'sticker:onigiri', 'sticker:bibimbap', 'sticker:kimbap', 'sticker:sushi'],
  ['sticker:ramen', 'sticker:bibimbap'],
  ['avatar:🐻', 'avatar:🐼', 'avatar:🐨', 'avatar:🐹'],
  ['avatar:🐱', 'avatar:🐯'],
  ['letter', 'building:post'],
  ['building:station', 'building:school'],
  ['building:hospital', 'building:pharmacy'],
  ['building:cafe', 'building:restaurant'],
  ['building:konbini', 'building:supermarket'],
  ['building:hotel', 'building:office'],
];
const alike = new Map<string, Set<string>>();
for (const g of ALIKE) for (const id of g) alike.set(id, new Set([...(alike.get(id) ?? []), ...g]));

/** 兩張圖能不能放在同一題（同一張、容易混淆的都不行） */
export const picturesAlike = (a: string, b: string): boolean => a === b || !!alike.get(a)?.has(b);

const FRUIT = ['apple', 'banana', 'grape', 'strawberry', 'watermelon', 'orange', 'peach'];
const SWEETS = ['cake', 'icecream', 'sticker:dango'];
const MEALS = ['bread', 'egg', 'rice', 'sticker:onigiri', 'sticker:sushi', 'sticker:ramen', 'sticker:kimchi', 'sticker:tteokbokki', 'sticker:kimbap', 'sticker:bibimbap', 'sticker:burger', 'sticker:pizza'];
const DRINKS = ['water', 'coffee', 'milk', 'juice', 'sticker:teacup', 'sticker:matcha'];
const ANIMALS = PICTURE_IDS.filter((id) => id.startsWith('avatar:') && !id.endsWith('🤖') && !id.endsWith('👻'));
const BUILDINGS = PICTURE_IDS.filter((id) => id.startsWith('building:'));
const SHOPS = ['konbini', 'supermarket', 'cafe', 'restaurant', 'pharmacy'].map((id) => `building:${id}`);
/** 說得比較籠統、但也沒錯的說法：蘋果的圖旁邊不能出現「水果」 */
const BROADER: [ids: string[], zh: string][] = [
  [PICTURE_IDS, '東西 物品'],
  [FRUIT, '水果 食物 食品 植物'],
  [[...MEALS, ...SWEETS], '食物 食品 料理 菜餚 餐點 餐 早餐 午餐 晚餐 晚飯 主食'],
  [SWEETS, '甜點 點心 零食'],
  [['bread'], '點心'],
  [['sticker:ramen'], '麵 麵條'],
  [DRINKS, '飲料 飲品'],
  [ANIMALS, '動物 寵物 家畜 生物'],
  [['avatar:🐣', 'avatar:🐧', 'avatar:🦉'], '鳥'],
  [['car', 'train', 'plane', 'bicycle', 'ship', 'taxi', 'sticker:bus'], '交通工具 車輛 車 車子 汽車'],
  [['sun', 'cloud', 'rain', 'snow', 'sticker:rainbow'], '天氣 天空 自然'],
  [['moon', 'sticker:star'], '天空 夜晚 自然'],
  [['tree', 'flower', 'sticker:sakura'], '植物 自然'],
  [['sea', 'sticker:fuji'], '自然 風景 景色'],
  [['chair', 'desk'], '家具'],
  [['phone', 'camera', 'tv', 'computer', 'clock'], '機器 家電 電器'],
  [['sticker:pencil', 'sticker:book'], '文具 用品'],
  [['bag'], '行李'],
  [BUILDINGS, '建築物 建築 大樓 設施 地方'],
  [SHOPS, '商店 店'],
];
const broader = new Map<string, Set<string>>();
for (const [ids, zh] of BROADER) for (const id of ids) broader.set(id, new Set([...(broader.get(id) ?? []), ...zh.split(' ')]));

/** 拿這個意思來形容這張圖說不說得通（看圖選字的錯選項不能說得通） */
export function fitsPicture(meaning: string, id: string): boolean {
  const own = pictureOf(meaning);
  if (own && picturesAlike(own, id)) return true;
  const words = broader.get(id);
  return !!words && partsOf(meaning.replace(/（[^）]*）/g, '')).some((s) => words.has(s));
}

/** 圖片的中文名稱（選項答錯時顯示） */
export const pictureName = (id: string): string => PICTURE_ZH[id]?.[0] ?? '';
