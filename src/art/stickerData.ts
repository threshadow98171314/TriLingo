// 扭蛋貼紙的資料：名稱、稀有度、主題與介紹。存檔、商店、成就只用這些，不用下載插畫。
// 插畫在 stickers.tsx（會動的在 stickersAnim.tsx），用 id 對應：新增貼紙時兩邊都要加（tests/shop.test.ts 會檢查）。
// 已上線的 id 不要改，存檔裡收集到的貼紙是用 id 記的。

export type Rarity = 'N' | 'R' | 'SR' | 'SSR';

export interface StickerInfo {
  id: string;
  name: string;
  rarity: Rarity;
  /** 主題：日本、韓國、英語圈、學習、季節、台灣、傳說；會動的貼紙是「動態」 */
  theme: '日本' | '韓國' | '英語圈' | '學習' | '季節' | '台灣' | '傳說' | '動態';
  /** 會動的貼紙（只從動態貼紙扭蛋機抽到） */
  anim?: boolean;
  /** 一句小介紹（收集到才看得到） */
  note: string;
}

export const RARITY_NAME: Record<Rarity, string> = { N: '普通', R: '稀有', SR: '超稀有', SSR: '傳說' };

/** 全部的貼紙（照扭蛋機、貼紙簿的順序；動態貼紙在最後） */
export const STICKER_LIST: StickerInfo[] = [
  // ───── 日本 ─────
  { id: 'onigiri', name: '飯糰', rarity: 'N', theme: '日本', note: 'おにぎり：便利商店最受歡迎的早餐，鮭魚（さけ）和鮪魚美乃滋（ツナマヨ）是兩大口味。' },
  { id: 'sushi', name: '鮭魚握壽司', rarity: 'N', theme: '日本', note: 'サーモン：鮭魚握壽司是迴轉壽司（回転寿司）的人氣第一名。' },
  { id: 'dango', name: '三色糰子', rarity: 'N', theme: '日本', note: '花見団子：賞櫻時吃的三色糰子，粉紅、白、綠代表春天。' },
  { id: 'ramen', name: '拉麵', rarity: 'R', theme: '日本', note: 'ラーメン：點餐時可以說「麺かため」（麵硬一點）、「替え玉」（加麵）。' },
  { id: 'daruma', name: '達摩', rarity: 'R', theme: '日本', note: 'だるま：許願時先畫一隻眼睛，願望實現了再畫另一隻。' },
  { id: 'fuji', name: '富士山', rarity: 'R', theme: '日本', note: '富士山（ふじさん）：日本最高的山，3,776 公尺。登山季節只有七、八月。' },
  { id: 'sakura', name: '櫻花', rarity: 'N', theme: '日本', note: '桜（さくら）：三月底到四月初盛開，賞櫻叫「お花見」。' },
  { id: 'torii', name: '鳥居', rarity: 'R', theme: '日本', note: '鳥居（とりい）：神社的入口。走參道時要走兩旁，中間是神明走的路。' },
  { id: 'koinobori', name: '鯉魚旗', rarity: 'R', theme: '日本', note: 'こいのぼり：五月五日兒童節（こどもの日）掛起來，祝男孩健康長大。' },
  { id: 'matcha', name: '抹茶', rarity: 'N', theme: '日本', note: '抹茶（まっちゃ）：茶道裡喝之前要把碗轉兩次，讓正面朝外。' },
  { id: 'maneki', name: '招財貓', rarity: 'SR', theme: '日本', note: '招き猫（まねきねこ）：舉右手招財、舉左手招客，兩手都舉的最貪心。' },
  { id: 'shiba', name: '柴犬', rarity: 'SR', theme: '日本', note: '柴犬（しばいぬ）：日本最古老的犬種之一，個性獨立又忠心。' },
  // ───── 韓國 ─────
  { id: 'kimchi', name: '泡菜', rarity: 'N', theme: '韓國', note: '김치：每年冬天全家一起醃泡菜叫「김장」，已列入聯合國非物質文化遺產。' },
  { id: 'tteokbokki', name: '辣炒年糕', rarity: 'N', theme: '韓國', note: '떡볶이：學校門口最常見的小吃，配上魚板（어묵）和炸物一起吃。' },
  { id: 'kimbap', name: '紫菜飯捲', rarity: 'N', theme: '韓國', note: '김밥：校外教學、野餐必備，切成一片一片方便分著吃。' },
  { id: 'bibimbap', name: '石鍋拌飯', rarity: 'R', theme: '韓國', note: '비빔밥：「비빔」是拌、「밥」是飯。吃之前要先全部拌勻。' },
  { id: 'mugunghwa', name: '木槿花', rarity: 'R', theme: '韓國', note: '무궁화：韓國的國花，名字是「無窮花」的意思，象徵永不凋零。' },
  { id: 'hotteok', name: '糖餅', rarity: 'N', theme: '韓國', note: '호떡：冬天的路邊攤小吃，裡面包著黑糖和堅果，小心燙口！' },
  { id: 'bungeoppang', name: '鯛魚燒', rarity: 'R', theme: '韓國', note: '붕어빵（日本叫たい焼き）：你是從頭吃還是從尾巴吃？' },
  { id: 'bananamilk', name: '香蕉牛奶', rarity: 'N', theme: '韓國', note: '바나나맛 우유：胖胖的罐子是招牌，泡完汗蒸幕（찜질방）來一瓶最對味。' },
  { id: 'namsan', name: '南山塔', rarity: 'SR', theme: '韓國', note: '남산타워：首爾的地標，情侶會在欄杆上掛「愛情鎖」。' },
  // ───── 英語圈 ─────
  { id: 'teacup', name: '下午茶', rarity: 'N', theme: '英語圈', note: 'afternoon tea：英國人愛喝茶，「a cup of tea」也可以用來比喻「喜歡的東西」。' },
  { id: 'bigben', name: '大笨鐘', rarity: 'R', theme: '英語圈', note: 'Big Ben：其實是鐘樓裡那口大鐘的名字，鐘樓本身叫 Elizabeth Tower。' },
  { id: 'bus', name: '雙層巴士', rarity: 'R', theme: '英語圈', note: 'double-decker bus：倫敦的紅色雙層巴士，坐上層最前排可以看街景。' },
  { id: 'burger', name: '漢堡', rarity: 'N', theme: '英語圈', note: '點餐時說「For here or to go?」——內用還是外帶？' },
  { id: 'pizza', name: '披薩', rarity: 'N', theme: '英語圈', note: '一片披薩是「a slice of pizza」，整個是「a whole pizza」。' },
  { id: 'umbrella', name: '雨傘', rarity: 'N', theme: '英語圈', note: '「It’s raining cats and dogs.」是「下大雨」，不是天上掉下貓狗。' },
  { id: 'crown', name: '皇冠', rarity: 'SR', theme: '英語圈', note: '英國王室的王冠收藏在倫敦塔，平常就能買票參觀。' },
  // ───── 學習 ─────
  { id: 'pencil', name: '鉛筆', rarity: 'N', theme: '學習', note: '鉛筆：日文「鉛筆（えんぴつ）」、韓文「연필」，連讀音都很像！' },
  { id: 'book', name: '單字書', rarity: 'N', theme: '學習', note: '每天背十個字，一年就是三千六百五十個字。' },
  { id: 'star', name: '金色星星', rarity: 'R', theme: '學習', note: '三顆星過關！全對的感覺最棒了。' },
  { id: 'trophy', name: '獎盃', rarity: 'SR', theme: '學習', note: '多益 990、日檢 N1、TOPIK 6 級——下一座獎盃就是你的。' },
  { id: 'bulb', name: '靈光燈泡', rarity: 'N', theme: '學習', note: '「啊！原來是這個意思！」——懂了的那一刻最開心。' },
  { id: 'rainbow', name: '彩虹', rarity: 'R', theme: '學習', note: '三種語言的彩虹：英文 rainbow、日文 虹（にじ）、韓文 무지개。' },
  // ───── 季節與節慶 ─────
  { id: 'furin', name: '風鈴', rarity: 'R', theme: '季節', note: '風鈴（ふうりん）：日本夏天的聲音，叮鈴叮鈴聽起來就涼快。' },
  { id: 'suika', name: '西瓜', rarity: 'N', theme: '季節', note: '西瓜（すいか）／수박／watermelon：夏天海邊的「打西瓜」（スイカ割り）是日本的經典遊戲。' },
  { id: 'hanabi', name: '夏日花火', rarity: 'SR', theme: '季節', note: '花火大会（はなびたいかい）：穿上浴衣去看煙火，是日本夏天最浪漫的活動。' },
  { id: 'momiji', name: '紅葉', rarity: 'N', theme: '季節', note: '紅葉（もみじ）／단풍：秋天到京都、雪嶽山賞楓，日文叫「紅葉狩り（もみじがり）」。' },
  { id: 'tsukimi', name: '月見糰子', rarity: 'R', theme: '季節', note: '月見（つきみ）：中秋夜擺上糰子和芒草賞月，韓國的中秋則是秋夕（추석）。' },
  { id: 'snowman', name: '雪人', rarity: 'N', theme: '季節', note: '雪だるま（ゆきだるま）／눈사람／snowman：日本的雪人只有兩顆球，像不倒翁。' },
  { id: 'kotatsu', name: '暖桌與橘子', rarity: 'R', theme: '季節', note: 'こたつ：冬天在暖桌裡吃橘子（みかん），一坐下就再也不想起來。' },
  { id: 'xmas', name: '聖誕樹', rarity: 'N', theme: '季節', note: 'Merry Christmas！日本的聖誕節要吃炸雞和草莓蛋糕。' },
  { id: 'pumpkin', name: '南瓜燈', rarity: 'N', theme: '季節', note: 'Trick or treat! 萬聖節（ハロウィン／핼러윈）的南瓜燈叫 jack-o\'-lantern。' },
  { id: 'tanabata', name: '七夕許願', rarity: 'R', theme: '季節', note: '七夕（たなばた）：把願望寫在短冊（たんざく）上綁在竹子上，例如「日本語が上手になりますように」。' },
  { id: 'songpyeon', name: '松片', rarity: 'R', theme: '季節', note: '송편：韓國秋夕（추석）一家人一起包的半月形年糕，傳說包得漂亮會生出漂亮的女兒。' },
  { id: 'kagami', name: '鏡餅', rarity: 'SR', theme: '季節', note: '鏡餅（かがみもち）：新年擺在家裡的兩層年糕，上面放一顆橘子（だいだい），祈求家族代代相傳。' },
  // ───── 台灣 ─────
  { id: 'bubbletea', name: '珍珠奶茶', rarity: 'R', theme: '台灣', note: '珍珠奶茶：日文叫「タピオカミルクティー」，韓文叫「버블티」，全世界都愛。' },
  { id: 'xiaolongbao', name: '小籠包', rarity: 'N', theme: '台灣', note: '小籠包：日文「ショーロンポー」、韓文「샤오롱바오」，記得先戳破喝湯再吃喔。' },
  { id: 'taipei101', name: '台北 101', rarity: 'SR', theme: '台灣', note: '台北 101：跨年煙火的主角。日文「タイペイ・イチマルイチ」，英文 Taipei 101。' },
  { id: 'pineapplecake', name: '鳳梨酥', rarity: 'N', theme: '台灣', note: '鳳梨酥：台灣人送日本、韓國朋友的必備伴手禮（お土産／선물）。' },
  { id: 'chickenfillet', name: '大雞排', rarity: 'N', theme: '台灣', note: '雞排：夜市的國民美食，比臉還大！要辣嗎？' },
  { id: 'skylantern', name: '平溪天燈', rarity: 'SSR', theme: '台灣', note: '天燈：在平溪把願望寫在天燈上放飛。日文「ランタン」、韓文「풍등」。祝你考試順利！' },
  { id: 'nightmarket', name: '夜市', rarity: 'R', theme: '台灣', note: '夜市（ナイトマーケット／야시장）：士林、饒河、逢甲……邊吃邊逛最開心。' },
  { id: 'mangoice', name: '芒果冰', rarity: 'R', theme: '台灣', note: '芒果冰：夏天最幸福的甜點。日文「マンゴーかき氷」，韓文「망고빙수」。' },
  // ───── 第二彈：日本 ─────
  { id: 'bento', name: '便當', rarity: 'N', theme: '日本', note: 'お弁当：日本的便當常有章魚香腸（タコさんウインナー）和玉子燒（卵焼き）。' },
  { id: 'kokeshi', name: '小芥子木偶', rarity: 'N', theme: '日本', note: 'こけし：東北地方溫泉街的木頭娃娃，頭圓圓、身體是一根圓柱。' },
  { id: 'onsen', name: '溫泉猴', rarity: 'R', theme: '日本', note: '温泉（おんせん）：長野的地獄谷野猿公苑，冬天猴子會泡溫泉取暖。泡湯前要先洗身體喔！' },
  { id: 'shinkansen', name: '新幹線', rarity: 'R', theme: '日本', note: '新幹線（しんかんせん）：東京到大阪只要兩個半小時。車內廣播「まもなく、京都です」。' },
  { id: 'tanuki', name: '狸貓', rarity: 'SR', theme: '日本', note: '狸（たぬき）：傳說頭上放一片葉子就能變身。烏龍麵加天婦羅碎叫「たぬきうどん」。' },
  // ───── 第二彈：韓國 ─────
  { id: 'dalgona', name: '椪糖', rarity: 'N', theme: '韓國', note: '달고나：用針沿著圖案把形狀完整挖出來就贏了，因為韓劇《魷魚遊戲》紅遍全世界。' },
  { id: 'patbingsu', name: '紅豆刨冰', rarity: 'N', theme: '韓國', note: '팥빙수：紅豆刨冰加上麻糬塊（떡），夏天的咖啡廳必點。' },
  { id: 'hanbok', name: '韓服', rarity: 'R', theme: '韓國', note: '한복：上衣叫저고리、裙子叫치마，袖子的彩色條紋叫색동。過節（설날、추석）時穿。' },
  { id: 'hahoe', name: '河回面具', rarity: 'SR', theme: '韓國', note: '하회탈：安東河回村的木頭面具，笑瞇瞇的眼睛和會動的下巴是特色，是韓國的國寶。' },
  // ───── 第二彈：英語圈 ─────
  { id: 'taxi', name: '黃色計程車', rarity: 'N', theme: '英語圈', note: 'Yellow cab：紐約的黃色計程車。上車說 “Could you take me to …, please?”' },
  { id: 'donut', name: '甜甜圈', rarity: 'N', theme: '英語圈', note: 'Doughnut：美國警察最愛的甜點（刻板印象）。點餐可以說 “A glazed doughnut, please.”' },
  { id: 'kangaroo', name: '袋鼠', rarity: 'R', theme: '英語圈', note: 'Kangaroo：澳洲的國寶，媽媽的育兒袋裡有寶寶（joey）。澳洲人打招呼說 “G’day, mate!”' },
  { id: 'liberty', name: '自由女神', rarity: 'SR', theme: '英語圈', note: 'Statue of Liberty：法國送給美國的禮物，右手舉著火炬，左手拿著寫了 JULY IV MDCCLXXVI 的書板。' },
  // ───── 第二彈：台灣 ─────
  { id: 'lurou', name: '滷肉飯', rarity: 'N', theme: '台灣', note: '滷肉飯：台灣的國民美食。日文「ルーローハン」，韓文「루러우판」。' },
  { id: 'guabao', name: '刈包', rarity: 'N', theme: '台灣', note: '刈包：又叫虎咬豬，夾滷五花肉、酸菜和花生粉。英文菜單常寫 “Taiwanese pork belly bun”。' },
  { id: 'scooter', name: '機車', rarity: 'R', theme: '台灣', note: '機車：台灣街頭最常見的交通工具。日文叫「スクーター」，韓文叫「스쿠터」。' },
  { id: 'blackbear', name: '台灣黑熊', rarity: 'SR', theme: '台灣', note: '台灣黑熊：胸前有白色的 V 字。日文「タイワンツキノワグマ」，韓文「대만흑곰」。' },
  // ───── 第二彈：季節 ─────
  { id: 'teru', name: '晴天娃娃', rarity: 'N', theme: '季節', note: 'てるてる坊主：梅雨季掛在窗邊，祈求明天放晴。' },
  { id: 'ajisai', name: '紫陽花', rarity: 'N', theme: '季節', note: '紫陽花（あじさい）：六月梅雨季的代表花，鎌倉的明月院有「繡球花寺」之稱。' },
  { id: 'sunflower', name: '向日葵', rarity: 'N', theme: '季節', note: 'ひまわり／해바라기／sunflower：夏天的花，總是面向太陽。' },
  // ───── 第二彈：學習 ─────
  { id: 'eraser', name: '橡皮擦', rarity: 'N', theme: '學習', note: 'eraser（美）／rubber（英）／消しゴム／지우개：寫錯了沒關係，擦掉重來！' },
  { id: 'headphones', name: '耳機', rarity: 'N', theme: '學習', note: '聽力練習的好夥伴。多益 Part 2 的問答題，一定要聽清楚第一個字（Who、When、Where）。' },
  { id: 'blocks', name: '三語積木', rarity: 'R', theme: '學習', note: 'A、あ、가：一塊一塊疊上去，三種語言的基礎就打好了。' },
  { id: 'owl', name: '貓頭鷹博士', rarity: 'SR', theme: '學習', note: 'owl／フクロウ（不苦労＝不吃苦）／부엉이：日本人覺得貓頭鷹會帶來好運。' },
  // ───── 傳說 ─────
  { id: 'goldcat', name: '金色喵師父', rarity: 'SSR', theme: '傳說', note: '傳說摸到金色喵師父的人，考試都會過。' },
  { id: 'globe', name: '三語地球', rarity: 'SSR', theme: '傳說', note: '會三種語言，世界就大了三倍。' },
  // ───── 動態貼紙 ─────
  { id: 'a_wave', name: '揮手喵', rarity: 'R', theme: '動態', anim: true, note: '「やあ！」「안녕！」「Hi!」喵師父的弟子跟你打招呼。' },
  { id: 'a_ramen', name: '熱騰騰拉麵', rarity: 'R', theme: '動態', anim: true, note: 'いただきます！日本人吃麵會發出聲音（すする），表示很好吃。' },
  { id: 'a_shiba', name: '眨眼柴犬', rarity: 'R', theme: '動態', anim: true, note: '柴犬（しばいぬ）會歪頭看你。韓文叫「시바견」。' },
  { id: 'a_heart', name: '噗通愛心', rarity: 'R', theme: '動態', anim: true, note: 'ドキドキ／두근두근／thump-thump：心跳的聲音。' },
  { id: 'a_star', name: '搖擺星星', rarity: 'R', theme: '動態', anim: true, note: 'twinkle, twinkle, little star：英文童謠「小星星」。' },
  { id: 'a_ghost', name: '飄飄幽靈', rarity: 'R', theme: '動態', anim: true, note: 'おばけ／유령／ghost：日本的鬼故事叫「怪談（かいだん）」。' },
  { id: 'a_penguin', name: '搖擺企鵝', rarity: 'R', theme: '動態', anim: true, note: 'ペンギン／펭귄／penguin：韓國超人氣的企鵝 YouTuber「펭수」。' },
  { id: 'a_goldfish', name: '金魚', rarity: 'R', theme: '動態', anim: true, note: '金魚すくい：日本夏日祭典的撈金魚遊戲，紙網破了就結束。' },
  { id: 'a_chick', name: '啾啾小雞', rarity: 'R', theme: '動態', anim: true, note: 'ぴよぴよ／삐약삐약／cheep cheep：小雞的叫聲，三種語言都不一樣。' },
  { id: 'a_cake', name: '生日蛋糕', rarity: 'SR', theme: '動態', anim: true, note: 'お誕生日おめでとう！／생일 축하해！／Happy birthday!' },
  { id: 'a_rocket', name: '火箭發射', rarity: 'SR', theme: '動態', anim: true, note: '3、2、1，發射！日文「発射（はっしゃ）」，韓文「발사」，英文 “Lift off!”' },
  { id: 'a_ufo', name: '幽浮', rarity: 'SR', theme: '動態', anim: true, note: 'UFO（ユーフォー）：外星人也在學三種語言嗎？' },
  { id: 'a_takoyaki', name: '章魚燒', rarity: 'SR', theme: '動態', anim: true, note: 'たこ焼き：大阪的名物，上面的柴魚片（かつおぶし）遇熱會跳舞。' },
  { id: 'a_fingerheart', name: '比心', rarity: 'SR', theme: '動態', anim: true, note: '손가락 하트：韓國偶像最愛的手指愛心，拇指和食指交叉就完成了。' },
  { id: 'a_furin', name: '叮噹風鈴', rarity: 'SR', theme: '動態', anim: true, note: '風鈴（ふうりん）：風一吹就「チリンチリン」響，聽起來就涼快。' },
  { id: 'a_mochi', name: '月兔搗麻糬', rarity: 'SR', theme: '動態', anim: true, note: '日本、韓國都說月亮上的兔子在搗麻糬（餅つき／떡방아），中秋節賞月吃月見糰子、松片。' },
  { id: 'a_lantern', name: '天燈升空', rarity: 'SSR', theme: '動態', anim: true, note: '在平溪寫下願望放天燈。祝你考試合格！日文「合格祈願」，韓文「합격 기원」。' },
  { id: 'a_dragon', name: '小龍寶寶', rarity: 'SSR', theme: '動態', anim: true, note: 'ドラゴン／용／dragon：日文、韓文的「龍」也都寫作漢字「竜・龍」與「용（龍）」。' },
  { id: 'a_rainbowcat', name: '彩虹喵', rarity: 'SSR', theme: '動態', anim: true, note: '拖著彩虹在宇宙裡飛的貓，學到停不下來！' },
  { id: 'a_luckycat', name: '招財金貓', rarity: 'SSR', theme: '動態', anim: true, note: '招き猫：舉右手招財、舉左手招客。這隻金色的兩樣都招！' },
];

export const STICKER_INFO = new Map(STICKER_LIST.map((s) => [s.id, s]));
