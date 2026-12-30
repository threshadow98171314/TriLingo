// 分類大挑戰：哪些字屬於哪個主題、哪個詞性。
//
// 以前直接拿單元名稱當分類：「高階動詞 ①」和「高階動詞 ③」分不出來，「雞」放在「食物」和「動物」都說得通，
// 放「錯」了反而學到錯的觀念。現在用中文意思整理成主題，保證一個字在同一回合只有一個正確答案：
//   zh   這個主題的字。放在兩個主題都說得通的，兩邊都寫（雞：動物、食物），兩個主題同時出現時就不考這個字。
//   near 不算這個主題，但放進來也不能說錯的字（電話算不算「電腦和網路」很難說）：這個主題在場上時不考。
//   not  另一個意思帶偏了主題的字：민망하다「難為情；不好意思」不是客套話。
//   clash 太接近、不放在同一回合的主題。
// 有（說明）的意思要連說明一起寫：「花（時間）」不是植物。tests/topics.test.ts 會檢查每個說法在課程裡真的有。
import { shuffle, type Rng } from '../core/rng';
import type { LangId, VocabItem } from '../core/types';
import { front } from './exercises';
import { senses } from './sameMeaning';

export interface Topic {
  id: string;
  icon: string;
  title: string;
  zh: string;
  near?: string;
  not?: string;
  clash?: string;
}

export const TOPICS: readonly Topic[] = [
  {
    id: 'greet',
    icon: '👋',
    title: '招呼和客套話',
    zh: `你好 早安 午安 晚安（晚上見面時） 晚安（睡前） 謝謝 謝謝（正式） 謝謝（半語） 對不起 對不起（正式） 對不起（半語） 不好意思 再見
      再見（對要離開的人說） 再見（對留下來的人說） 初次見面 請多指教 辛苦了 打擾了 打擾了（進別人家） 告辭了 我先走了 我出門了 慢走 路上小心
      我回來了 歡迎回來 不客氣 歡迎光臨 恭喜 你好嗎 託您的福 明天見 拜拜（朋友之間） 喂（電話） 讓您久等了 承蒙關照 好久不見
      有人在嗎（拜訪時） 很高興見到你 很高興認識你（道別時） 謝謝招待 謝謝招待（吃完飯） 我開動了 抱歉 我吃飽了 我吃飽了（謝謝招待） 請小心
      不好意思，那個…（開口叫人時）`,
    near: `請多保重 請稍等 沒關係 感謝 道歉 打招呼 寒暄 是 不是 好的
      祝福
      請給我 請～ 來吧 對了 歡迎 沒辦法 可以 好（正式） 啊 喔（明白、想起來時） 是喔（覺得意外、佩服時） 嗯 是啊（比「はい」隨和） 知道（尊敬語） 如何 怎麼樣（禮貌） 好了（催人行動時） 沒有（對朋友、家人） 好（對朋友、家人）`,
    not: '難為情',
  },
  {
    id: 'number',
    icon: '🔢',
    title: '數字和數量',
    zh: `1 2 3 4 5 6 7 8 9 10 100 1000 0（零） 10000（一萬） 1（漢字音） 2（漢字音） 3（漢字音） 4（漢字音） 5（漢字音） 6（漢字音） 7（漢字音） 8（漢字音）
      9（漢字音） 10（漢字音） 100（百） 1000（千） 10000（萬） 1（固有數字） 2（固有數字） 3（固有數字） 4（固有數字） 5（固有數字） 6（固有數字） 7（固有數字）
      8（固有數字） 9（固有數字） 10（固有數字） 二十（固有數字） 三十 四十 五十 一個 兩個 三個 四個 五個 六個 七個 八個 九個 一個人 兩個人
      幾個人 幾張 幾個 幾台 幾本（書） 幾杯 幾隻 個（東西） 名（人） 隻（動物） 本（書） 張（紙、票） 偶數 奇數 二十（後面接量詞） 六十（固有數字） 七十（固有數字） 八十（固有數字） 九十（固有數字）
      零 一 二 三 四 五 六 七 八 九 十 十一 十二 十三 十四 十五 十六 十七 十八 十九 二十 六十 七十 八十 九十 百 千 百萬 十億 第三的 第四的 第五的 第九的 第十二的 第二十的 第二的 第一的
      億 第一個 第二個 第二`,
    near: `數學 算術（小學數學） 加法 減法 乘法 除法 計算 合計 總計 金額 半 一半 一天 兩天 三天 四天 五天 六天 七天 八天 九天 十天 二十天 二十歲 歲 次 號 杯 幾天 幾月 幾點
      幾分 幾號 幾歲 幾樓 幾次 一號 二號 三號 四號 五號 六號 七號 八號 九號 十號 二十號 一月 二月 三月 四月 五月 六月 七月 八月 九月 十月 十一月 十二月
      一小時 一分鐘 一週 一年 一個月 半年 號碼 數字 數量 一晚（住宿） 一樓 百分比 比例 統計 數據
      （地鐵）～號線 年級 十五天 半個月
      一打（十二個） 一雙 一對 兩次 兩倍 雙倍的 加倍 一半的 百分之… 加 減 零下 加上 減去 乘 許多（可數） 許多（不可數） 很少（可數） 足夠的 大部分的 較少的 更多的 全部的 多個的 單一的 一次 平均 平均的 大量的 數學的 碼（長度） 一塊 一張 分數 長度 高度 英吋 公里 公尺
      十年 大多數 少數 頻率 數量超過 人口 計算機
      一點（時間） 四點 七點 九點 三分鐘 四分鐘 ～分 公克 公斤 公分 度（溫度、角度） 好幾次 一百日圓 一千日圓 一萬日圓 十圓硬幣 兩個星期 三個月 滿分 歲數 電話號碼 比較～（兩者相比時） 僅僅 只有 次子 第二個兒子 兩層樓（的房子） 下一次 上一次 這一次`,
    not: '獨自',
  },
  {
    id: 'family',
    icon: '👪',
    title: '家人和親戚',
    zh: `家人 父母 父母（其中一方） 雙親 父親 母親 父親（稱自己的） 母親（稱自己的） 爸爸 媽媽 兒子 女兒 （別人的）女兒 兄弟 姊妹 兄弟姊妹 哥哥 姊姊 弟弟 妹妹
      哥哥（稱自己的） 姊姊（稱自己的） 哥哥（女生稱呼） 哥哥（男生稱呼） 姊姊（女生稱呼） 姊姊（男生稱呼） 丈夫 妻子 丈夫（自己的） 妻子（自己的） （別人的）太太
      （我的）太太（謙稱） （別人的）先生 夫婦 夫妻 老婆（夫妻互稱） 祖父 祖母 外公 外婆 爺爺 奶奶 叔叔 舅舅 阿姨 阿姨（媽媽的姊妹） 姑姑 伯伯 伯母 姪子 外甥 姪女 外甥女
      孫子 親戚 長子 長女 老么 獨生子女 媳婦
      孫女 女婿 婆婆 岳母 姪子、姪女 外甥、外甥女 公公（先生的爸爸）
      配偶 雙胞胎
      舅舅（自己的） 姑姑（自己的） 堂（表）兄弟姊妹 次子 第二個兒子 父母（書面語） （別人的）兒子 （別人的）小孩 （我的）老公（口語）`,
    near: `家庭 小孩 嬰兒 幼兒 兒童 主人 新娘 男朋友 女朋友 戀人 結婚 離婚 育兒 養育小孩 家庭主婦（夫） 老家 娘家 小家庭 大人 朋友 老爺爺 老奶奶 房東 婚禮 家
      婚姻 男人 女人 男孩 女孩 童年 繼承人 遺產（繼承的） 年長者 兩個人 懷孕的 出生 國王 女王 王子 公主 王后
      我家 家裡 孩子 少年 少女 青年 老人家 家庭主婦 寄宿家庭 住當地人家 （那）位 人（禮貌說法） 同班同學 迷路（的小孩）`,
  },
  {
    id: 'job',
    icon: '👷',
    title: '職業',
    zh: `醫生 護理師 牙醫 藥劑師 老師 教師 教授 主廚 廚師 司機 農夫 漁夫 技工 電工 木匠 消防員 警察 警察（親切的稱呼） 警察（正式說法） 軍人 藝術家 畫家 歌手 演員 導演 作家 記者 攝影師
      設計師 建築師 科學家 音樂家 飛行員 機長 空服員 導遊 店員 收銀員 服務生 女服務生 接待員 律師 法官 會計師 工程師 程式設計師 銀行員 銀行櫃員 美髮師 站務員 公務員 播報員 口譯員 譯者
      水電工 藝人
      電影演員
      秘書 詩人 水手 偵探 警探 圖書館員 銀行家 銀行從業人員 顧問 分析師 經濟學家 房務人員 管家 清潔工 講師（大學） 講師 製作人 心理學家 房仲 發言人 造型師 外科醫師 醫師（內科） 專科醫師 治療師 打字員 獸醫 專欄作家 小說家 珠寶商 花藝師 油漆工 船長 隊長 出納 財務長 政治人物
      工友 自由工作者
      銀行行員 家庭主婦 女演員 配音員 裁判`,
    near: `職業 工作 員工 職員 經理 助理 主管 老闆 店長 社長 部長 課長 校長 導師 級任老師 上班族 實習生 選手 教練 研究人員 研究者 乘客 駕駛 醫療團隊 議員 國會議員 首相 總統 大臣 專家 博士 偶像
      粉絲 學生 家庭主婦（夫） 投資者 投資人 經營者 房東 房屋仲介 管理員 稽核員 面試官 技術人員 主持人 演講者 志工 保全 國王 刑警 作者 帶位員 禮賓服務員 行李員 快遞員
      退休 上班 面試 模特兒 經紀人 仲介 農家 工匠 匠人 上司 同事 編輯 首席的
      小學生 國中生 高中生 大學生 男學生 女學生
      名人 運動員 表演者 農場 王子 公主 女王 英雄 小偷 夥伴 合夥人 專業的 專業 主席 行政人員 專員 協調人 開發人員 建商 經銷商 生產者 主考官 審查員 評論者 審稿人 投稿人 買家 採購人員 花店老闆 訓練員 家教 隊友 選民 冠軍 跑者 職業（專業） 職業（填表用語） 退伍軍人 老手
      觀察者 贊助者 捐贈者 學徒 出版社 管理的 職務 職場 失業的
      工作人員 師傅 社團成員 沒有工作 無業 日本人 台灣人 中國人 韓國人 美國人 落語（日本單口相聲） 二手書店 壽司店 拉麵店 藥房 牧場 教師辦公室 警車`,
    clash: 'office',
  },
  {
    id: 'body',
    icon: '💪',
    title: '身體部位',
    zh: `頭 臉 眼睛 耳朵 鼻子 嘴巴 牙齒 手 手臂 腿 腳 背 胃 肚子 心臟 頭髮 頭髮（一根根的） 喉嚨 肩膀 腰 胸部 胸口 脖子 手指 腳趾 指甲 膝蓋 皮膚 肌膚 骨頭 血 眉毛 眼皮 嘴唇 舌頭 臉頰 額頭 肌肉 鬍子
      下巴 屁股 手肘 肚臍
      大拇指 手腕 腳踝 腳跟 鬍子（下巴） 大腦 肺
      額頭（口語） 睫毛 臉頰（口語） 眼珠 食指 中指 無名指 小指 手腳 大腿 腳尖 腸 白頭髮`,
    near: `身體 身高 體重 汗 眼淚 聲音 嗓音 心 力氣 體溫 體力 體型 體質 呼吸 氣息 毛 毛髮 尾巴 翅膀 羽毛 細胞 健康 血壓 蛀牙 骨折 表情 笑容 脂肪 皮
      鼻血 瘀青 疤痕
      骨架 骨骼 身體的 實體的 禿頭的 鞋跟 角 手勢 視力 流汗 妝 尺寸 拉傷 拳頭
      血液 皺紋 皺褶 假牙 隱形眼鏡 血型 指甲剪 剃刀 刮鬍刀 指甲油 OK繃 呵欠 頭暈 牙膏 牙籤`,
    clash: 'health',
  },
  {
    id: 'health',
    icon: '🏥',
    title: '生病和看醫生',
    zh: `生病 生病的 藥 藥丸 藥片 止痛藥 感冒藥 眼藥水 消化藥 藥膏 抗生素 處方 處方箋 感冒 流感 發燒 咳嗽 頭痛 胃痛 肚子痛 喉嚨痛 鬧肚子 鼻塞 流鼻水 鼻水 噴嚏 花粉症 過敏 骨折 燙傷 傷口 受傷 頭暈的 噁心 想吐
      病人 病患 診所 病房 急診室 醫院 掛號處 住院 出院 打針 手術 治療 看診 就診 診斷 診察 健康檢查 健檢 健保卡 繃帶 OK 繃 副作用 症狀 康復 痊癒 內科 外科 牙科 眼科 皮膚科 小兒科 預防接種 打疫苗 疫苗
      疾病 疾患 高血壓 糖尿病 失眠症 憂鬱症 傳染病 救護車 醫生 護理師 牙醫 藥劑師 藥局
      暈車 暈船 鼻血 瘀青 疤痕 探病
      流行性感冒 打噴嚏 治癒 療法 接種疫苗 流行病 移植 症候群 治療師 醫師（內科） 外科醫師 拉傷 牙科的 傳染性的 注射
      頭暈 拉肚子 便秘 OK繃 痠痛貼布 點滴 耳鼻喉科 婦產科 藥粉 體溫計`,
    near: `身體 健康 健康的 痛 痛的 疼痛 好 休息 口罩 體溫 體重 血壓 維他命 營養 運動 頭 胃 肚子 牙齒 喉嚨 拐杖 中暑 食物中毒 保險 健康保險 睡眠 壓力 疲勞 病毒 藥妝店 洗手 救助 事故 肥胖 變瘦 減肥 戒菸 禁菸 消毒 感染 出血
      血 看護 照護 復健 疲累的 累 恢復 免疫力 醫療 醫療團隊 過敏的 對…過敏 檢查
      疲倦的 不適 不舒服的 疼痛的 使受傷 受苦 懷孕的 失明的 失聰的 輪椅 醫療的 創傷 獸醫 專科醫師 長壽 免疫的 衛生 無菌的 看不見的 聽不見的 打呵欠 打呼 吞 流汗 失去意識的 有營養的 戒掉 照顧 清潔的 傷害 焦慮 壓力大的 抽菸 懷孕 體力 耐力 心理學家 心理的
      體重計 血型 睡眠不足 呵欠 血液 腸 醫學 藥房 保健室 防曬乳 假牙 隱形眼鏡 牙膏 白頭髮 皺紋 沒辦法`,
    clash: 'body disaster',
    not: '令人發毛',
  },
  {
    id: 'food',
    icon: '🍚',
    title: '食物',
    zh: `麵包 米飯 飯 米 蛋 雞蛋 肉 雞肉 牛肉 豬肉 五花肉 魚 魚（食用） 蔬菜 水果 蘋果 香蕉 橘子 柳橙 葡萄 草莓 西瓜 哈密瓜 鳳梨 檸檬 馬鈴薯 番茄 洋蔥 紅蘿蔔 高麗菜 萵苣 生菜 玉米 蘑菇 豆子 青椒 沙拉 湯 三明治 吐司 麵 麵條
      起司 奶油 糖 砂糖 鹽 胡椒 蛋糕 餅乾 甜點 糕點 點心 零食 糖果 巧克力 冰淇淋 布丁 果凍 甜甜圈 果醬 口香糖 牛排 漢堡 漢堡排 薯條 披薩 義大利麵 義大利直麵 焗烤 香腸 火腿 番茄醬 美乃滋 壽司 生魚片 天婦羅 拉麵 烏龍麵 蕎麥麵 咖哩 咖哩飯
      蛋包飯 豬排丼 便當 飯糰 三角飯糰 杯麵 泡麵 豆腐 味噌 醬油 醋 海苔 麵粉 泡菜 韓式烤肉 拌飯 辣炒年糕 炸雞 粥 鍋（燉湯） 年糕 餃子 紫菜飯捲 冷麵 辣炒雞排 辣椒醬 食物 食品 主菜 主菜（美式） 配菜 前菜 小菜 熟食 剩菜 蝦子 螃蟹 雞 優格
      桃子 蔥 大蒜 大白菜 白蘿蔔 小黃瓜 地瓜 花生 辣椒 香瓜（韓國黃香瓜） 魷魚 鮪魚 排骨 韓式烤排骨 炸物 麻油 菇類 （餐後）甜點 韓式大醬 大醬湯（鍋） 泡菜鍋 人參雞湯 排骨湯 雪濃湯（牛骨湯） 海帶湯 炒碼麵（辣海鮮麵） 糖醋肉 柿子 人參
      梨子 木瓜 芒果 櫻桃 椰子 萊姆 派 鬆餅 爆米花 蜂蜜 糖漿 早餐穀片 培根 火雞肉 羊肉 海鮮 鮭魚 牡蠣 龍蝦 菠菜 薑 南瓜 芹菜 青花菜 茄子 豌豆 堅果 芥末醬 章魚
      蓋飯 牛丼 牛肉蓋飯 親子丼 雞肉蛋蓋飯 天婦羅蓋飯 鰻魚飯（盒裝） 炸豬排 烤雞肉串 燒肉 壽喜燒 涮涮鍋 關東煮 大阪燒 章魚燒 炒麵 烤魚 馬鈴薯燉肉 茶碗蒸 日式煎蛋捲 荷包蛋 水煮蛋 納豆 日式酸梅 醬菜 醃菜 日式麵線 迴轉壽司 煎餃 炒飯 麻婆豆腐 春捲 肉包 燒賣 日式炸雞
      燉菜（奶油燉菜等） 可樂餅 炸蝦 吐司（整條或切片） 菠蘿麵包 馬鈴薯沙拉 洋芋片 泡芙 蜂蜜蛋糕 仙貝 米果 麻糬 糯米丸子 大福 日式豆沙包子 銅鑼燒 鯛魚燒 紅豆餡 羊羹 剉冰 稀飯 罐頭 鯖魚 沙丁魚 秋刀魚 鯛魚 鰻魚 花枝 海帶芽 竹筍 香菇類 菇 香菇 毛豆 豆芽菜 奇異果 栗子 沙拉醬
      山葵 哇沙米 黃芥末 食鹽 紅豆飯`,
    near: `早餐 午餐 晚餐 晚飯 餐 餐點 一餐 用餐 外食 食譜 菜單 廚房 餐廳 食堂 超市 蔬果店 麵包店 魚店 肉店 主廚 廚師 烹飪 做菜 料理 餐具 食材 調味料 香料 醬汁 油 貝類 果實 作物 農作物 好吃 好吃的 難吃 甜 甜的 辣 辣的 酸 鹹 口味 味道 外送 外帶
      自助餐 食慾 大餐 宴會 營養午餐 日本料理 西餐 中華料理 種子 竹子 牛 豬 鴨子 飯碗 牛奶 冰 冰塊 冰箱 請客 菜餚
      （韓國的）中式餐館 小吃店（辣炒年糕、飯捲等） 小吃店 酒館
      香草 藥草 小麥 穀物 烤肉 烤肉會 酥脆的 成分 口感 不新鮮的 有營養的 營養 食品雜貨 吃 咀嚼 咬 吞 一口 火雞 小羊 挨餓 餵 饑荒 剩餘 濃稠度 即溶的 塗抹 飲食 葡萄藤 殼 農場 收成 檸檬水 炸 鵝 母雞
      味噌湯 （下午的）點心 大碗 高湯 抹茶 可可 梅子 豆漿 （學校的）營養午餐 壽司店 拉麵店 保鮮膜 鋁箔紙 牧場 開罐器 免洗筷`,
  },
  {
    id: 'drink',
    icon: '🥤',
    title: '飲料',
    zh: `水 冰開水 茶 紅茶 綠茶 烏龍茶 牛奶 果汁 咖啡 美式咖啡 可樂 酒 啤酒 葡萄酒 日本酒 燒酒 威士忌 馬格利（米酒） 飲料 飲料（正式） 甜米露
      汽水（雪碧類） 冷水
      檸檬水
      抹茶 麥茶 焙茶 豆漿 可可 汽水 清酒 燒酎 梅酒 生啤酒 雞尾酒`,
    near: `湯 冰 冰塊 優格 喝 口渴 口渴的 杯子 杯子（有把手） 玻璃杯 茶杯（日式） 瓶子 咖啡廳 咖啡廳（日式） 居酒屋 酒行 吸管 續杯 乾杯 低咖啡因的 自動販賣機 水壺 敬酒 喝到飽 冰淇淋 熱水
      酒館 咖啡店
      即溶的 馬克杯 水壺（燒水用） 水壺（倒水用） 提神的 糖漿 椰子 清爽的 吞 玻璃罐
      味噌湯 高湯 稀飯 （日式）茶壺 紙杯 開瓶器 剉冰 梅子`,
  },
  {
    id: 'kitchen',
    icon: '🍳',
    title: '餐具和廚房用品',
    zh: `盤子 碗 碗（裝湯） 飯碗 湯匙 叉子 刀子 筷子 杯子 杯子（有把手） 玻璃杯 茶杯（日式） 水壺 瓶子 鍋子 鍋子（深） 平底鍋 爐子 烤箱 微波爐 電鍋 電子鍋 冰箱 冷凍庫 洗碗機 流理台 菜刀 砧板 餐具 器皿 托盤 吸管 餐巾
      湯匙和筷子 瓦斯爐 圍裙
      馬克杯 玻璃罐 水壺（燒水用） 水壺（倒水用） 器具
      烤麵包機 （日式）茶壺 免洗筷 紙杯 開瓶器 開罐器 保鮮膜 鋁箔紙 碗櫃 餐具櫃 大碗`,
    near: `廚房 烤架 抽風機 蓋子 剪刀 桌子 餐桌 洗碗 食譜 煮 做菜 烹飪 料理 主廚 廚師 玻璃 垃圾桶 水龍頭 冰塊 油 醬汁 調味料 鹽 糖 砂糖 胡椒 清潔劑 抹布 濕紙巾 衛生紙 洗碗工 電器行
      櫥櫃 海綿 洗潔劑 瓦斯 烘焙 火 盒子 紙盒 清潔工 磨 刮 容器 開關 冰
      牙籤 濕毛巾 抹布（擦碗盤、桌子的） 水桶 罐頭 食鹽 切 剪 花瓶`,
    clash: 'home',
  },
  {
    id: 'clothes',
    icon: '👕',
    title: '衣服和配件',
    zh: `衣服 衣服（西服） 襯衫 （白）襯衫 T恤 毛衣 外套 大衣 夾克 外衣 內衣 內褲 睡衣 褲子 長褲 牛仔褲 裙子 洋裝 連身洋裝 西裝 禮服 制服 校服 和服 韓服 浴衣（夏季和服） 泳衣 球衣 （和服的）腰帶 皮帶 領帶 圍巾 手套 帽子 襪子 鞋子 皮鞋 靴子 長靴 雨鞋
      涼鞋 運動鞋 球鞋 木屐 眼鏡 戒指 項鍊 耳環 耳環（穿孔式） 手提包 包包 口袋 鈕扣 長袖 短袖 飾品
      手鍊 手環 女用襯衫 短褲 運動服 （搭西裝的）襯衫 套裝 正式服裝
      棒球帽 拖鞋 太陽眼鏡 首飾 背心 內衣褲 雨衣 衣領 袖子 服裝 戲服 衣物（正式） 長袍
      開襟毛衣 連帽上衣 迷你裙 絲襪 （厚的）褲襪 高跟鞋 鞋帶 絲巾 領巾 領子 （夾式）耳環 安全帽`,
    near: `穿 穿戴 脫 戴 布 棉 絲線 線 縫 尺寸 洗衣服 洗衣機 衣櫃 雨傘 手帕 錢包 背包 手錶 口罩 下襬 褲腳 花紋 素色 流行 時尚 款式 設計 緞帶 服飾店 鞋店 眼鏡行 試衣間 試穿 熨斗 袋子 羽毛 護目鏡 化妝品 香水
      圍裙
      皮革 絲 羊毛 珠寶 面具 妝 口紅 拉鍊 別針 針 布料 時髦的 流行的 條紋 圖案 鞋跟 衣架 全部衣服 項圈 防水的 樣式 造型師 縮水 編織 名牌 奢侈品 烘衣機 大頭針 風格
      帶子 隱形眼鏡 後背包 指甲油 防曬乳 絲綢 羊毛（布料） 毛線 打毛線 打扮 換洗衣物 換衣服 五斗櫃 （嵌在牆裡的）衣櫥 皺褶 （日本小學生的）書包`,
  },
  {
    id: 'color',
    icon: '🎨',
    title: '顏色',
    zh: `紅色 藍色 綠色 黃色 白色 黑色 棕色 咖啡色 灰色 紫色 粉紅色 橘色 金色 銀色 天藍色 紅色的 藍色的 黃色的 白色的 黑色的 褐色的
      紅 藍 黃 黑 白
      水藍色 深藍色`,
    near: `顏色 彩色 通紅 蔚藍 雪白 漆黑 黝黑 透明 亮 暗 明亮 黃金 銀 彩虹 畫 繪畫 油漆 花紋 臉色發青 紅葉 楓紅 圓形 正方形 三角形 長方形 四方形的 形狀
      條紋 圖案 深色的 色彩鮮豔的 鮮豔的 明亮的 閃亮的 光 褪色 弄髒 污漬 不亮的 生動的 鮮明的 燦爛的 看得見的 中性的 粉筆
      色鉛筆 圓圈 四方形 白頭髮 色紙 抹茶`,
  },
  {
    id: 'animal',
    icon: '🐾',
    title: '動物',
    zh: `狗 小狗 貓 鳥 小鳥 馬 牛 乳牛 母牛 豬 綿羊 山羊 雞 鴨子 兔子 老鼠 熊 老虎 獅子 大象 猴子 蛇 青蛙 烏龜 鯨魚 海豚 鯊魚 魚 魚（活的） 金魚 昆蟲 蜜蜂 蝴蝶 螞蟻 蜘蛛 蚊子 蝙蝠 螃蟹 蝦子 候鳥 害蟲
      魷魚 鮪魚 蟲子
      小貓 狼 狐狸 鹿 松鼠 斑馬 駱駝 袋鼠 長頸鹿 母雞 鵝 天鵝 老鷹 貓頭鷹 鸚鵡 鴿子 企鵝 章魚 鱷魚 蟲（蚯蚓類） 火雞 小羊 鮭魚 龍蝦 牡蠣
      倉鼠 狸貓 貉 貓熊 無尾熊 大猩猩 水母 恐龍 烏鴉 麻雀 燕子 鶴 海鷗 蜻蜓 蟬 蜂 蒼蠅 蟑螂 螢火蟲 獨角仙 鯖魚 沙丁魚 秋刀魚 鯛魚 鰻魚 花枝`,
    near: `動物 寵物 家畜 生物 蟲 動物園 水族館 魚（食用） 雞肉 牛肉 豬肉 貝類 尾巴 翅膀 羽毛 飼養 遛狗 釣魚 滑鼠 野生 群 巢 生態系 外來種 繁殖 冬眠 娃娃 隻（動物） 幾隻
      鳥巢 貝殼 殼 籠子 項圈 獸醫 餵 物種 瀕臨絕種的 絕種的 怪物 角 海鮮 打獵 螫 皮革 羊毛 農場 羽球 馬戲團 棲息 遷徙 凶猛的 咬 火雞肉 羊肉
      絨毛玩偶 牧場 烤魚 烤雞肉串`,
  },
  {
    id: 'weather',
    icon: '⛅',
    title: '天氣和季節',
    zh: `天氣 天氣預報 晴天 陰天 晴朗 晴朗的 多雲的 雨 大雨 小雨 毛毛雨 陣雨 雷雨 午後雷陣雨 豪雨 下雨 下雨的 雪 初雪 暴風雪 下雪 下雪的 風 微風 颳風的 雲 霧 起霧的 霜 露水 雷 閃電 落雷 颱風 龍捲風 暴風雨 彩虹 氣溫 溫度 濕度 濕氣 潮濕 潮濕的 乾燥 悶熱
      熱的（天氣） 冷的（天氣） 熱（天氣） 冷（天氣） 涼爽 涼爽的 溫暖的 涼颼颼 涼颼颼的 放晴 變陰 梅雨季 寒流 酷暑 熱浪 隆冬 盛夏 春天 夏天 秋天 冬天 氣壓 鋒面 降雨量
      四季 炎熱 寒冷
      颶風 雷聲 傾盆大雨`,
    near: `太陽 天空 陽光 月亮 星星 星空 日出 日落 夕陽 溫暖 變冷 季節 冷的 熱的 熱 冰 結冰 雨傘 雨鞋 冷氣 暖氣 氣候 氣象 異常氣候 雪崩 乾旱 洪水 水災 沙塵暴（黃沙） 懸浮微粒 中暑 換季（衣物） 紅葉 楓葉 楓紅 賞花 滑雪 熱度 體溫 暑假 寒假 空氣 晴朗無雲 （風）悶熱 （有點）涼意
      落葉 晚霞
      零下 旱災 濕的 乾的 熱帶的 滑的 雨衣 溫度計 大氣層 （日、月）蝕 山崩 土石滑落 氾濫 吹 影子 融化 太陽眼鏡 燦爛的
      度（溫度、角度） 剉冰 防曬乳 電視節目`,
    clash: 'disaster',
    not: '暖意',
  },
  {
    id: 'nature',
    icon: '🌳',
    title: '山、海和植物',
    zh: `山 小山 山丘 山谷 山脈 火山 河 河川 湖 池塘 瀑布 海 海洋 海灘 沙灘 海岸 海灣 島 半島 沙漠 平原 盆地 原野 森林 樹林 岩石 石頭 沙 波浪 樹 松樹 竹子 花 櫻花 草 草地 葉子 樹枝 樹幹 根 莖 芽 幼苗 種子 果實 植物 紅葉 楓葉 楓紅 花粉
      樹葉 落葉 玫瑰 山坡 小山丘 沙子 海邊 晚霞
      懸崖 洞穴 灌木叢 花瓣 楓樹 百合 向日葵 雜草 叢林 藤蔓 花（樹上開的） 岸邊
      鬱金香 菊花 梅花 蒲公英 仙人掌 葉子（口語） 富士山`,
    near: `自然 公園 庭院 花園 庭院裡種的樹 植栽 草坪 花店 植物園 園藝 賞花 水 太陽 天空 雲 彩虹 月亮 星星 星空 大陸 土地 土壤 稻田 旱田 田野 農作物 作物 蘑菇 水果 蔬菜 木頭 露營 健行 爬山 登山 釣魚 海嘯 洪水 噴發 砍伐 植樹造林 港口 溫泉 地球 地形 水源 赤道 北極 南極 風景 景色 洞窟 流域 山林 雪 冰 後院 院子 水族館 動物園 花紋
      花粉症 人參
      大自然 泥土 泥巴 木材 貝殼 鳥巢 小麥 穀物 行星 陽光 日出 日落 沿海的 海洋的 景觀 熱帶的 鄉村的 自然的 天然的 影子 金屬 煙 農業的 灌溉 農場 椰子 櫻桃 南瓜 香草 藥草 葡萄藤 衛星 生態 花藝師 火 角 狼 鹿 老鷹 氣候 沉沒 霧 顆粒 風景優美的
      竹筍 菇 香菇 香菇類 梅子 花束 花瓶 （日式）插花 沖繩 北海道 牧場 絲綢 栗子 海帶芽 水母 螢火蟲 露天浴池`,
    clash: 'disaster',
  },
  {
    id: 'transport',
    icon: '🚌',
    title: '交通',
    zh: `汽車 車子 公車 長途巴士 接駁車 計程車 地鐵 電車 火車 新幹線 腳踏車 機車 卡車 船 飛機 救護車 消防車 紅綠燈 斑馬線 十字路口 平交道 高速公路 人行道 塞車 月台 車站 火車站 地鐵站 公車站 公車站（正式） 轉運站 計程車招呼站 停車場 加油站 剪票口 驗票口 車票 月票 交通卡 車資
      末班車 末班電車 首班車 快車 特快車 快速列車 轉乘 轉乘（交通工具） 司機 乘客 鐵路 鐵軌 車廂 車輛
      列車 高速巴士 客運 三岔路口 天橋 （地鐵）～號線
      船（小船） 速克達 廂型車 直升機 渡輪 遊艇 路面電車 輪胎 煞車 引擎 隧道
      警車 火箭 帆船`,
    near: `交通 交通（車流量） 交通工具 交通方式 道路 街道 路 馬路 大街 橋 港口 機場 航班 班機 票 售票處 對號座 自由座 博愛座 座位 安全帶 通勤 旅行 地圖 開車 騎 騎自行車 兜風 搭乘 搭車 下車 登機門 登機 登機證 飛行員 機長 汽油 車庫 路線 方向 左轉 轉彎 直直地 時刻表 事故 交通事故 車禍 超速 酒駕 轉機航班 直飛航班 尖峰時段 停駛 運行 航空公司 小路 繞道 通行費 街區 坡道 運輸 小船 入口 出口 跑道 運送 運費 運輸
      暈車 暈船
      滑板車 汽油（美式） 燃料 速度 距離 車道 大道 巷子 方向盤 輪子 後車廂 拖車 超車 倒車 航空業 汽車的 輪椅 交通運輸 旅客 水手 船長 瓦斯 喇叭 裝載 海關 旅程 天空 岸邊 燈塔 運動 汽車旅館 車道（通往車庫）
      搭車處 路線圖 駕照 爆胎 捷徑 近路 出入口 騎腳踏車（兜風） 機票 安全帽 回程 投幣式置物櫃`,
    clash: 'travel',
  },
  {
    id: 'place',
    icon: '🏙️',
    title: '店家和場所',
    zh: `店 商店 便利商店 超市 百貨公司 購物中心 市場 商店街 百元商店 書店 文具店 花店 蔬果店 麵包店 肉店 魚店 鞋店 服飾店 鐘錶店 眼鏡行 電器行 家具店 酒行 藥局 藥妝店 洗衣店 美容院 理髮店 美髮院 餐廳 食堂 咖啡廳 咖啡廳（日式） 居酒屋 網咖 KTV 電影院 劇院 劇場 美術館 博物館 圖書館 體育館 體育場 健身房 游泳池 遊樂園 動物園 水族館 植物園
      公園 學校 大學 醫院 診所 銀行 郵局 警察局 派出所 消防局 區公所 市公所 大使館 車站 機場 飯店 日式旅館 民宿 青年旅館 教堂 教會 寺廟 神社 停車場 加油站 汗蒸幕 澡堂 補習班 幼稚園 托兒所
      咖啡店 足球場 棒球場 滑雪場 電視台 廣播電台 市政府 幼兒園 （兒童）遊樂場 （韓國的）中式餐館 小吃店（辣炒年糕、飯捲等） 照相館
      墓園 遊樂場
      藥房 牧場 二手書店 壽司店 拉麵店 （日本的）澡堂 免稅店 住宅區`,
    near: `地點 場所 城市 城鎮 村莊 村子 都市 鄉下 農村 街道 道路 橋 市中心 建築物 大樓 公司 辦公室 工廠 倉庫 廁所 洗手間 房子 公寓 家 教室 圖書室 會場 城堡 宮殿 海灘 沙灘 港口 地鐵站 火車站 公車站 公車站（正式） 轉運站 休息站 櫃台 服務處 服務台 售票處 收銀台 病房 急診室 候車室 候診室 大廳 路邊攤 社區 分店 法院 監獄 國小 國中 高中 研究所 法庭 餐桌 花園 庭院 院子 賣場 專櫃 溫泉 觀光景點 名勝 旅行社 房屋仲介 報社 事務所 會議室 宿舍 自助餐廳 員工餐廳 精品店 農夫市集 住宅 月台 路 地標 社區活動中心 小賣店 體育 分公司 總公司 首都 飲食
      海邊 天橋 國家 外國
      農場 燈塔 塔 汽車旅館 操場 校園 隧道 家鄉 郊區 縣 郡 食品雜貨 車庫 工作場所 都市的 大都會的 洞穴 國會 門口 地區 展覽 避難所 花店老闆 圖書館員 古蹟 紀念碑 馬戲團 小巷 巷子 大道 經銷商（店面） 岸邊 廢墟 學院
      搭車處 出入口 後門 地下室 兩層樓（的房子） 露天浴池 教師辦公室 保健室 專門學校 職業學校 短期大學 校門 東京 大阪 京都 北海道 沖繩 富士山 香港 處 （不確定是哪裡）某個地方 迴轉壽司 耳鼻喉科 婦產科 溜滑梯 盥洗室`,
    clash: 'travel',
  },
  {
    id: 'home',
    icon: '🛋️',
    title: '房子和家具',
    zh: `房子 公寓 公寓（小型） 公寓大樓 獨棟房子 房間 客廳 臥室 浴室 廚房 廁所 玄關 起居室 和室（榻榻米房間） 陽台 後院 庭院 院子 車庫 門 門（日式拉門等） 大門 窗戶 牆壁 圍牆 地板 天花板 屋頂 樓梯 柱子 沙發 長沙發 扶手椅 椅子 凳子 桌子 床 床單 棉被 被褥 枕頭 毯子 毛毯 衣櫃 壁櫥 櫃子 書架 架子 抽屜
      家具 燈 檯燈 電燈 燈泡 鏡子 窗簾 地毯 榻榻米 儲藏室 冷氣 冷氣機 暖氣
      書櫃
      浴缸 壁爐 閣樓 櫥櫃 小地毯
      盥洗室 五斗櫃 （嵌在牆裡的）衣櫥 暖桌 日光燈 （日式）紙拉門 （日式）紙窗 紙門 （防風雨的）窗板 對講機 花瓶 地下室`,
    not: `專欄 倉庫`,
    near: `家 住宅 住處 宿舍 餐桌 書桌 辦公桌 洗手間 鎖 鑰匙 房租 房東 租屋 搬家 冰箱 冷凍庫 烤箱 爐子 微波爐 洗碗機 流理台 水龍頭 洗衣機 吸塵器 電風扇 （電）風扇 電視 時鐘 花園 圍籬 走廊 電梯 樓層 垃圾桶 毛巾 家事 打掃 客房 單人房 雙人房 雙床房 建築物 大樓 插座 暖氣（系統） 暖氣機 茶水間 休息室 曬衣架 坐墊 玻璃 水管系統 檔案櫃 管子 日用品 房屋格局 置物櫃 入口 房間鑰匙 房卡 電器行 家具店 寄宿 建築 淋浴 隔壁
      圍裙
      門鈴 門口 壁紙 開關 蠟燭 烘衣機 吹風機 衣架 手電筒 鐵鎚 螺絲 釘子 掛鉤 面紙 海綿 繩子（粗） 隔間 置物格 固定裝置 燈具 家具擺設 車道（通往車庫） 通風口 房務人員 管家 回家 房仲 收音機 馬桶 室內的 房客 清潔工 水管（軟管） 布置家具 布置 裝飾 木製的 籠子 帳篷 瓦斯
      計時器
      菸灰缸 膠帶 鬧鐘 備用鑰匙 門牌（寫姓氏的） 信箱（收信的） 水桶 畚箕 拖把 衛生紙（廁所用） 牙膏 指甲剪 剃刀 刮鬍刀 碗櫃 餐具櫃 烤麵包機 抹布（擦碗盤、桌子的） 大掃除 我家 家裡 住宅區 兩層樓（的房子） 後門 出入口 開瓶器 開罐器 保鮮膜 鋁箔紙 體重計 體溫計 牙籤 濕毛巾`,
    clash: 'kitchen travel',
  },
  {
    id: 'school',
    icon: '🎒',
    title: '學校和上課',
    zh: `學生 （國高中）學生 同學 老師 教師 級任老師 校長 教授 班級 教室 黑板 課本 教材 課 課程 課表 作業 考試 測驗 成績 學分 學期 科目 數學 科學 歷史 地理 化學 物理 國語（日本學校的國文課） 算術（小學數學） 體育 自然科 講課 上課 下課時間 放學後 複習 預習 國小 國中 高中 大學 研究所 學校 校舍 禮堂 圖書室 補習班 入學 入學典禮 入學考試 畢業 畢業典禮 留學
      留學生 獎學金 學費 社團活動 運動會 遠足 校外教學 校服 營養午餐 鉛筆盒 橡皮擦 考上 落榜 選課
      小學生 國中生 高中生 大學生 年級 學生證 男學生 女學生
      粉筆 尺 小考 文憑 大一新生 校園 生物學 物理學 講師（大學） 講師
      鋼筆 短期大學 專門學校 職業學校 校門 教師辦公室 保健室 練習題 自動鉛筆 色鉛筆 訂書機`,
    near: `書 書桌 鉛筆 筆 原子筆 筆記本 筆記 字典 辭典 練習 讀書 學習 學會 教 教練 及格 合格 出席 缺席 遲到 報告 圖書館 博士 學位 論文 漢字 單字 平假名 片假名 文法 英語 日語 英語會話 發音 題目 問題 答案 錯誤 報名 註冊 體育館 社團 俱樂部 （大學）社團 （大學）研討課 導師 暑假 寒假 （學校）放假 學長姐 學弟妹 前輩 晚輩 宿舍 制服 文具 文具店 膠水 剪刀 白板 計算 偶數 奇數 加法 減法 乘法 除法 文學 哲學 心理學 語言 家教 語學堂 專業 學問 教育 義務教育 學歷 頁 講座 訓練 演講 知識 實驗 幼稚園 托兒所 音樂 出題 評分 專門 學院 系 實驗室 書架 一張（紙） 椅子 桌子 檢查 借出（書） 平均 本金
      幼兒園 書櫃 閱讀 韓文 英文 日文 中文 外文 外語 韓文字
      畢業證書 字彙 句子 段落 拼字 字母表 作文 短文 學術的 教育的 圖書館員 乘 除 減去 數學的 定義 計算機 背起來 熟記 識字能力 作業單 工作表 幼兒 智力 聰明的 學會門道 翻譯 操場 紀律 理論的 缺席的 不及格 （文法）時態 儀器 念 詩 主修 自然的 錄取 作弊 作品 寫作 科學的
      科學家 訓練員
      字 同班同學 墨水 私立 國立 （學校的）營養午餐 校慶園遊會 文化祭 畢業旅行 校外教學旅行 轉學 滿分 沒考上 用法 寫法 重音 音調 外來語 動詞 形容詞 休息時間 （日本小學生的）書包 膠帶 醫學 春假 看書 法文 跳繩 溜滑梯 社團成員`,
    not: '掉落 考試落第',
  },
  {
    id: 'office',
    icon: '💼',
    title: '公司和上班',
    zh: `公司 總公司 總部 分公司 辦公室 會議室 部門 會計（部門） 人事 會議 名片 報告書 出差 加班 加班（晚上） （晚上）加班 上班 下班 薪水 月薪 工資 加薪 獎金 升職 晉升 升遷 降職 減薪 調職 離職 辭職 換工作 跳槽 退休 僱用 錄用 求職信 履歷 履歷表 工作經歷 面試 試用期 員工 職員 正職員工 新進員工 經理 主管 上司 部下 下屬 同事 部長 課長 社長 組長 主任
      上班族 影印機 印表機 公司聚餐 請假 有薪假 病假 客戶 辦公桌`,
    near: `工作 職業 職位 職場 打工 兼職 兼職（計時） 全職 企業 工廠 事務所 老闆 助理 實習生 接待員 律師 商品 產品 顧客 合約 電子郵件 文件 影本 影印 報告 行程表 時間表 截止期限 電腦 筆記型電腦 投影機 白板 文具 迴紋針 釘書機 資料夾 檔案 通勤 計畫 預算 生意 客人 電話 傳真 印章 簽名 尾牙 休假 遲到 請款單 發票 簡報 專案 團隊 休息室 茶水間 書桌 桌子 市場 合作 談判 協商 準備 電梯 接待 訪客 招募 徵才 就業 失業 店長 證照 能力 技能 業績 業務 業務（銷售） 營業 行銷 宣傳 企劃 代理 代理（職級） 列印 印刷 研討會 職稱 董事 股東 銀行員 店員 公務員 工程師 職業生涯 聚餐 聚餐（喝酒） 前輩 晚輩 退休金 年金 工會 制服 膠水 一張（紙） 抽屜 櫃子 書架 檔案櫃 任務 課題 附件 職缺 椅子 沙發 訓練
      市政府
      營運 委員會 秘書 工作場所 職務 職業（專業） 職業（填表用語） 書面作業 檔案庫 文書的 公司的 企業的 行政 行政的 主席 隊友 作業單 工作表 收購 接管 顧問 自由工作者 失業的 紀律 打字員 專員 行政人員 分析師 商業 財務長 出納 發言人 管理的 管理 目標 協會 期限 附件（信函）
      筆 組織 規劃 任用 期刊 停機時間 就職典禮 解僱 休閒 人力
      工作人員 銀行行員 訂書機 電話號碼 電子郵件地址 沒有工作 無業 （要辦的）事 鋼筆 會 典禮`,
    clash: 'job economy',
  },
  {
    id: 'time',
    icon: '⏰',
    title: '時間和日期',
    zh: `今天 明天 後天 昨天 前天 每天 平日 週末 早上 上午 中午 下午 傍晚 晚上 夜晚 半夜 午夜 凌晨 今天早上 今晚 昨晚 每天早上 每天晚上 小時 分鐘 秒 一小時 一分鐘 星期 週 一週 這週 下週 上週 每週 星期一 星期二 星期三 星期四 星期五 星期六 星期日 月 一個月 這個月 下個月 上個月 每個月 年 一年 半年 今年 明年 去年 每年
      一月 二月 三月 四月 五月 六月 七月 八月 九月 十月 十一月 十二月 一號 二號 三號 四號 五號 六號 七號 八號 九號 十號 二十號 日期 年底 月底 上旬 下旬 世紀 星期幾 幾點 幾月 幾號
      半個月
      十年
      上午（整段時間） 午後 快中午的時候 過中午 下下週 下下個月 後年 前年 上上週 元旦（一月一日） 除夕（十二月三十一日） 兩個星期 三個月 一整天 一整年`,
    near: `時間 時刻 時候 時代 年代 時期 期間 現在 目前 以前 從前 以後 將來 未來 過去 最近 剛才 白天 日出 日落 夕陽 黎明 生日 假日 國定假日 連假 休假 （學校）放假 暑假 寒假 新年 農曆新年 中秋節 節日 春天 夏天 秋天 冬天 季節 明天見 早餐 午餐 晚餐 晚飯 時鐘 手錶 月曆 行事曆 行程表 時間表 時刻表 截止期限 一天 兩天 三天 四天 五天 六天 七天 八天 九天 十天 二十天 幾天 幾分 二十歲 歲 年紀 一晚（住宿） 早 早的 晚 晚的 遲到 次 前一天 隔天 當天 天數 早安 午安 晚安（晚上見面時） 晚安（睡前） 休息 尖峰時段 營業時間 年度 每次 下次 上次 這次 太陽 月亮 午休 末班車 首班車
      四季
      聖誕節 萬聖節 感恩節 過去的 未來的 片刻 現今 第二的 計時器 日常的 時機 頻率 童年 長度 準時 那時 永遠 不久 馬上 定期的 週期 每月的 每日的
      一點（時間） 四點 七點 九點 三分鐘 四分鐘 ～分 之後 春假 這一次 下一次 上一次 什麼時候 日子 鬧鐘 情人節（二月十四日） 休息時間 隔了好久 過一陣子 總有一天 一直 歲數 同時 突然 好幾次 回程`,
  },
  {
    id: 'money',
    icon: '💰',
    title: '買東西和錢',
    zh: `錢 現金 零錢 找的零錢 找零 硬幣 紙鈔 信用卡 錢包 價格 價錢 定價 半價 金額 折扣 打折 降價 漲價 特價 特價中 便宜貨 大拍賣 優惠券 折價券 收據 發票 帳單 結帳 結帳處 收銀機 收銀台 購物 網購 網路購物 購物車 購物籃 購物袋 環保購物袋 付款 分期付款 運費 消費稅 退貨 售完 零用錢 便宜 便宜的 昂貴的 買 買菜 賣 收銀員 店員 顧客
      一百日圓 一千日圓 一萬日圓 十圓硬幣 鈔票`,
    near: `免費 免費的 貴 貴的 商品 商店 店 超市 便利商店 百貨公司 購物中心 市場 商店街 百元商店 賣場 專櫃 銀行 提款機 存款 銀行存款 提款 匯款 匯率 換錢 日圓 稅 稅金 退稅 薪水 月薪 獎金 工資 收入 支出 費用 手續費 學費 房租 小費 小費（正式） 車資 門票錢 交換 換貨 禮物 名產 紀念品 試穿 試吃 客人 點數 存錢 儲蓄 節省 浪費 記帳本 貸款 借款 欠債 訂單 訂購 購買 購物者 付（錢） 花（時間、錢） 多少（錢） 花費 成本 銷售 特賣 缺貨 陳列 籃子 禮物卡 促銷 計算 合計 總計 財產 奢侈品 禮品包裝 會員資格 宅配 預算 投資 買一送一 全額退款 有錢人 贈品 尺寸 櫃台 貨架 走道 黃金 銀 信用 利息 密碼 本金 會計（部門） 資金 債務
      有錢的 富有的 財富 貧窮的 貧窮 賺（錢） 拍賣 欠 食品雜貨 女用手提包 珠寶 財務上 出納 賄賂 值…的 值得的 花 分享 遺產（繼承的） 買家 消費量 商業 未付的 無薪的 保險 計算機 獎 捐贈者 銀行家 奢侈 贊助 獲利能力 獎學金 關稅 捐贈 資產 搶劫 數量
      買東西 免稅店 需要 私立 二手書店 投幣式置物櫃 億`,
    clash: 'economy',
  },
  {
    id: 'feeling',
    icon: '😊',
    title: '心情',
    zh: `開心 開心的 高興 高興的 高興（見到） 愉快 難過 難過的 傷心 悲傷 悲傷的 生氣 生氣的 憤怒 害怕 害怕的 緊張 緊張的 興奮 興奮的 擔心 擔心的 驚訝 驚訝的 吃驚 嚇到 寂寞 寂寞的 孤單 嫉妒 嫉妒的 羨慕 失望 後悔 安心 放心 滿足 不滿 不安 煩躁 沮喪 失落 感動 心情 情感 喜悅 不高興的 心煩的 無聊的（人覺得） （沒事做）無聊 閒得發慌 自豪 自豪的 悸動 心動 委屈
      非常高興的 興奮極了的 充滿喜悅的 震驚的 困惑的 尷尬的 失望的 受驚的 焦慮的 不安的 惱怒的 難受的 想家的 恐懼 焦慮 暴怒的 內疚 挫折感 不滿意的 狂怒 盛怒 憤慨 怨恨 悲痛 絕望 恐慌 熱情 感激 震驚 不快樂的 不滿的 滿意的`,
    near: `好笑的 有趣 無聊 無聊的 抱歉 抱歉的 遺憾 遺憾的 可惜 感謝 愛 喜歡 不喜歡 討厭 笑 笑容 哭 眼淚 幸福 痛苦 難受 辛苦 舒服 舒適 不舒服 煩惱 壓力 心 心意 期待 好奇心 感想 情緒 感情 氣氛 害羞 害羞的 驕傲的 冷靜 冷靜的 溫柔 自信 勇氣 可怕 想念 思念 累 疲累的 想睡 想睡的 睏 餓 餓的 難為情 丟臉 同情 共鳴 真心話 身體感覺 罵 焦急 慌張 不好意思 對不起 謝謝
      感謝的 抱著希望的 放鬆的 好奇的 驚奇的 不解的 悲慘的 筋疲力盡的 疲倦的 鬆一口氣 令人興奮的 令人驚訝的 令人失望的 令人不快的 使失望 使興奮 使震驚 使驚恐 使尷尬 使困惑 使嚇一跳 可笑的 有趣的 好玩的 樂趣 娛樂 渴望 哀悼 熱愛 享受 想像力 可怕的 糟糕的 美好的 令人愉快的
      情緒的 激動的 開朗的 冷漠 熱情的 悲慘 惡夢 笑話 失去 使滿意 憤恨 心事重重的 使沮喪 激怒 使受挫 苦惱 溫暖 流（淚） 同情心 仁慈 憐憫 迫切的 絕望的 悲觀的 陰沉的 善意 壓力大的 感覺
      在意 掛心 介意 放在心上 喜歡上 中意 合得來 嚇一跳 覺得好像～ 總覺得 疼痛 沒辦法 欺負 果然`,
    clash: 'character',
    not: '精神 申訴 裝滿 緊迫',
  },
  {
    id: 'character',
    icon: '🧑',
    title: '個性',
    zh: `個性 友善的 親切的 沒禮貌的 誠實 誠實的 懶惰 懶惰的 勤勞 勤奮 勇敢 勇敢的 害羞的 害羞 內向 內向的 外向的 開朗 快活 活潑 文靜 乖 坦率 直率 坦白 善良 謙虛 謙遜 傲慢 自大 狂妄 任性 頑固 固執 膽小 急躁 沒耐性 性急 一絲不苟 粗心 馬虎 冒失 樂觀的 自私 自私的 沉著 大方 爽快 怕生 善於社交的 正直 愛說話 沉默寡言 健談 多話 人品 品格 性情 脾氣
      善於交際的 健談的 話多的 幽默的 謙虛的 謙遜的 忠實的 大膽的 固執的 貪心的 粗心的 幼稚的 頑皮的 好客的 傲慢的 膽怯的 魯莽的 直言不諱的 開朗的 寬容的 不負責任的 有創意的 悲觀的 溫和的`,
    near: `親切 認真 認真的 冷靜 冷靜的 聰明 聰明的 嚴肅的 嚴格 溫柔 體貼 有禮貌 不禮貌 失禮 禮貌 無禮 自信 自信心 勇氣 責任感 積極的 消極的 正面的 負面的 小心的 仔細 熱心 驕傲的 自豪的 安靜 安靜的 吵 吵鬧的 好奇心 態度 性質 特色 習慣 癖好 可愛 帥 漂亮 英俊 年輕 有趣 好笑的 能力 溫和 平靜 體質 有同情心 寬容
      有智慧的 明智的 精力充沛的 殘忍的 嚴格的 愚蠢的（不明智） 笨的 傻的 可笑的 有才華的 體貼的 深思的 成熟的 熱情的 無情的 保守的 有抱負的 自誇 真誠 天真的 無辜的 有同情心的 活躍的 值得信賴的 可靠的 不可靠的 不耐煩的 好奇的 誠信 美德 智慧 善意 充滿活力的 精力旺盛的
      親切有禮的 優雅的 優雅 風格 懷疑的 情緒的 激動的 冷酷 暴怒的 獨立的 貪污 善於想辦法的 具攻擊性的 防備心強的 被動的 猶豫的 耐心 愛慕虛榮的 惡意的 難相處 卑微的 嚴厲的 光鮮亮麗的 有禮貌的 強壯的 樸素的 特質 個人
      青年 少年 少女 合得來 打扮`,
    clash: 'feeling',
    not: '愉快 痛快 努力 疏忽 匆匆忙忙',
  },
  {
    id: 'hobby',
    icon: '⚽',
    title: '運動和興趣',
    zh: `運動 足球 棒球 籃球 網球 排球 桌球 高爾夫 保齡球 柔道 滑雪 溜冰 游泳 慢跑 跑步 騎自行車 瑜伽 馬拉松 健身 健行 爬山 登山 露營 釣魚 球拍 球棒 獎盃 獎牌 選手 教練 比賽 興趣 嗜好 音樂 音樂會 演唱會 現場演出 樂器 鋼琴 吉他 歌 舞蹈 跳舞 卡拉 OK 電影 戲劇 連續劇 漫畫 動畫 小說 閱讀 攝影 園藝 烹飪 繪畫 電玩 遊戲 遊戲機 將棋 圍棋 兜風 散步 旅行
      小提琴 跆拳道 流行歌 奧運 歌唱比賽
      羽球 西洋棋 拼圖 樂團 管弦樂團 小號 鼓 歌曲 運動員 魔術
      羽毛球 單板滑雪 滑雪板 劍道 空手道 相撲 拳擊 衝浪 看書 （爵士）鼓 太鼓 笛子 長笛 風琴 日本箏 三味線（日本三弦） 合唱 （日式）插花 摺紙 打毛線 撲克牌 麻將 俳句`,
    near: `隊伍 冠軍 優勝 體操 體育 體育館 體育場 健身房 游泳池 球 球門 運動場 運動會 運動鞋 球鞋 泳衣 球衣 電影院 劇院 劇場 美術館 博物館 畫廊 遊樂園 水族館 動物園 公園 書 雜誌 照片 相機 拍照 畫 畫作 廣播 電視 影片 觀眾 粉絲 表演 藝術 藝術節 歌手 演員 音樂家 藝人 偶像 應援 為～加油 觀賞 休閒活動 娛樂 派對 祭典 節慶 贏 輸 得分 分數 旅遊 觀光 遊覽 遠足 野餐 KTV 訓練 伸展操 做菜 逛 購物 社團 社團活動 學習 腳踏車 舞台 音樂劇 樂趣 紅葉 賞花 放鬆 門票錢 娃娃 人偶 茶道 書法 陶藝
      足球場 棒球場 滑雪場 電視台 廣播電台 （兒童）遊樂場 電影演員 運動服 出國旅行 海外旅行
      收音機 詩 旋律 玩具 洋娃娃 木偶 布偶 氣球 馬戲團 帳篷 烤肉 烤肉會 鞦韆 跑者 觀眾（比賽） 隊友 隊長 對手 雕塑 收藏 故事 獲勝者 得獎者 喇叭 防守 遊樂場 操場 表演者 魔法 打獵 射擊 休閒 滑板車 觀光業 名人 謎題 弦 詩人 小說家 出版 訓練員 演奏 練習 跳 角色 圖片
      流行 棒球帽 遊艇 對決 講師 聚會 勝利 畫家 手工的
      騎腳踏車（兜風） 帆船 決賽 平手 裁判 跳繩 鬼抓人 捉迷藏 溜滑梯 哨子 色紙 落語（日本單口相聲） 猜拳 猜謎 益智問答 謎語 （日文）文字接龍 益智遊戲 絨毛玩偶 盂蘭盆舞 玩耍 電視節目 女演員 配音員 社團成員 露天浴池 話 會 買東西 校慶園遊會 文化祭 （日本的）澡堂 毛線 花束`,
    not: '關心 飛舞',
  },
  {
    id: 'travel',
    icon: '🧳',
    title: '旅行和住宿',
    zh: `旅行 旅遊 觀光 觀光客 護照 簽證 行李 行李箱 隨身行李 行李提領處 旅行社 旅行團 導遊 導覽 旅遊指南 觀光景點 名勝 紀念品 名產 退稅 換錢 出國 海關 入境 入境審查 登機 登機證 登機門 航廈 航班 班機 來回 單程 當天來回 機場 飯店 日式旅館 民宿 青年旅館 入住 辦理入住 退房 單人房 雙人房 雙床房 空房 客滿 房卡 客房服務 溫泉 大使館 出國旅行 海外旅行 旅行地點
      汽車旅館 景點 旅客
      蜜月旅行 機票 免稅店 寄宿家庭 露天浴池`,
    near: `票 車票 訂位 預訂 預約 房間 客房 住宿 停留 逗留 國外 在國外 海外 國內 外國 外國人 地圖 拍照 照片 相機 車站 火車站 飛機 船 火車 新幹線 飛行員 機長 空服員 公車 計程車 海灘 山 島 城堡 神社 寺廟 博物館 休假 假日 暑假 寒假 連假 露營 健行 爬山 登山 兜風 遠足 校外教學 出差 風景 景色 遊樂園 動物園 水族館 行李員 大廳 電梯 早餐 鑰匙 房間鑰匙 迷路 目的地 出發 抵達 離開 餐廳 旅程 遊覽 參觀 名片 背包 紀念 購物 小費 禮賓服務員 售票處 出口 入口
      海邊 滑雪場 暈車 暈船 咖啡店 電視台 照相館
      宮殿 塔 燈塔 地標 觀光業 帳篷 古蹟 紀念碑 異國風情的 餐旅業 打開行李 直升機 遊艇 渡輪 拍攝 地球 世界 房務人員 風景優美的 文化的 洞穴 瀑布 懸崖 冒險 航空業 探索
      住當地人家 畢業旅行 校外教學旅行 東京 大阪 京都 北海道 沖繩 富士山 香港 路線圖 投幣式置物櫃 迷路（的小孩） 回程 搭車處 （日本的）澡堂 春假 換洗衣物 後背包 歡迎 亞洲 歐洲 非洲`,
    clash: 'transport place home',
  },
  {
    id: 'tech',
    icon: '💻',
    title: '電腦和網路',
    zh: `電腦 筆記型電腦 平板 智慧型手機 鍵盤 觸控螢幕 網路攝影機 軟體 硬體 應用程式 網路 網際網路 無線網路 網站 網站首頁 部落格 瀏覽器 帳號 密碼 使用者名稱 登入 下載 上傳 備份 資料庫 防火牆 加密 雲端儲存 程式錯誤 惡意軟體 駭客入侵 藍牙 檔案 人工智慧 演算法 線上的 線上 搜尋 電子郵件 頻寬 附件`,
    near: `手機 電話 螢幕 畫面 監視器 滑鼠 更新 升級 連線 連結 連接 點擊 無線的 使用者 病毒 資料 數位 數位的 訊息 簡訊 影片 相機 電視 印表機 掃描器 影印機 投影機 電池 充電 充電器 網購 網路購物 網咖 程式 程式設計師 工程師 科技 技術 機器人 機器 裝置 設定 儲存 保存 存檔 刪除 傳送 接收 附加 輸入 列印 訂閱 按讚 留言 分享 廣告 資訊 檔案櫃 系統 按鈕 線材 電線 插頭 插座 視訊通話 遊戲機 電玩 假新聞 個人資料 文件 開發 版本 當機 小故障 故障 自動駕駛 半導體 虛擬實境 通訊 終端裝置 容量 功能 分類 通知 電 伺服器 播放器 科學 安裝
      電視台 廣播電台
      電子的 電動的 電氣的 自動的 自動化 感應器 工作表 桌布（螢幕） 重新整理（網頁） 開關 工程 視覺的 可充電的 互動式的 儀器 衛星 編輯 複製 打字員 開發人員 頻率 訊號 信號 計算機 模式 科學的 發明 以線上方式 攝影 貼上 影像 機械的 自動駕駛的 檔案庫 虛擬的 廣播 收音機 字幕
      導航
      電子郵件地址 電話號碼 電視節目 火箭 對講機`,
    not: '放上去',
  },
  {
    id: 'position',
    icon: '🧭',
    title: '位置和方向',
    zh: `上面 下面 前面 後面 左邊 右邊 裡面 外面 旁邊 對面 正中間 東 西 南 北 這裡 哪裡 那裡（離聽話者近） 那裡（離雙方都遠） 那邊 這邊（禮貌） 那邊（離聽話者近，禮貌） 那邊（離雙方都遠，禮貌） 哪邊（禮貌） 附近 隔壁
      東邊 西邊 南邊 北邊 底下 正中央 中央 那裡（對方那邊或提過的地方） 那裡（離兩人都遠的地方）
      北方 南方 東方 西方 那裡 在…上方 在…下方 在…下面 在…後面 在…裡面 在…外面 在（兩者）之間 在…對面 在…底下 在前面
      前方 正面 背面`,
    near: `方向 方位 中心 之間 周圍 靠近自己這邊 遠 近 遠處 左轉 直直地 筆直 轉彎 轉角 橫 地下 頂樓 入口 出口 北極 南極 路 地圖 地點 場所 背 表面 頂端 角落 斜的 相反 身邊 哪個 郊外 市中心 鄰居 首都 地方 盡頭
      在樓上 在樓下 往樓上 往樓下 離開 在遠處 到處 某處 任何地方 沒有任何地方 沿著 朝向 進入…裡 到…上面 在…之上 越過 超過 在…周圍 橫越 穿過 遍及 中間 北部的 南部的 東部的 西部的 中心的 中央的 距離 郊區 在（三者以上）之中 …的地方 邊緣 上面的 內側的 內部的 外部的
      垂直的 水平的 低於 在…的另一邊 透過 北方的 南方的 東方的 西方的 負責區域 地區 洞 高度 深度 街 接近 手邊的 室內的 邊界 界線 來 去
      這邊（口語） 那邊（離兩個人都遠，口語） 你那邊（口語） 處 （不確定是哪裡）某個地方 在（東西、植物、事情） 在（人、動物） 不在 捷徑 近路 出入口 後門 西洋 東方（亞洲） 地下室 以外 之後`,
  },
  {
    id: 'disaster',
    icon: '🌍',
    title: '災害和環保',
    zh: `地震 火災 洪水 水災 海嘯 雪崩 乾旱 酸雨 災害 災區 避難 避難所 疏散 防災 防災演練 污染 環境污染 暖化 全球暖化 氣候變遷 回收 回收再利用 資源回收 垃圾分類 再利用 垃圾掩埋場 節能 節約能源 再生能源 二氧化碳 碳排放 溫室氣體 碳中和 廢氣 廢棄物 一次性用品 沙漠化 環保 環保的 友善環境 自然保育
      山崩 土石滑落 旱災 饑荒 災難 大災難`,
    near: `颱風 龍捲風 豪雨 大雨 暴風雪 熱浪 酷暑 噴發 火山 地球 環境 環境的 自然 能源 資源 太陽能（光電） 太陽光 風力 核能 電力 省電 空氣 氣候 天氣 異常氣候 垃圾 垃圾桶 垃圾袋 可燃垃圾 消防員 消防車 救護車 救助 救援 營救 事故 車禍 交通事故 滅絕 砍伐 植樹造林 保護區 土壤 水質 沙塵暴（黃沙） 懸浮微粒 公害 噪音 塑膠 環保購物袋 震源 餘震 復興 重建 受災 損害 永續的 永續 可再生的 緊急情況 火 生態系 野生 落雷 雷 電
      颶風 爆炸 滅火器 瀕臨絕種的 絕種的 生態 救濟 氾濫 燃料 自然的 受害者 傾盆大雨 用完 倒塌 失蹤的 致命的 流行病 傳染病 意外 危機 戰爭 煙 排放 保育 燃燒 危險 倖存 撐過 雷聲 埋 使受傷 緊急的
      迷路（的小孩） 平安地 爆胎 緊急 安全帽`,
    clash: 'weather nature health',
  },
  {
    id: 'law',
    icon: '⚖️',
    title: '法律和政治',
    zh: `法律 憲法 法院 法庭 法官 律師 檢方 判決 審判 訴訟 原告 被告 被告（刑事） 被告（民事） 證人 犯罪 犯人 嫌疑人 被害人 加害人 有罪 無罪 監獄 詐騙 綁架 政府 國會 議會 國會議員 議員 選舉 投票 當選 政黨 執政黨 在野黨 首相 總理大臣 法案 立法 政策 起訴 上訴 羈押 辯護 緩刑 判例 刑期
      受害者 嫌犯 作證 證詞 控告 走私 賄賂 選民 政治人物`,
    near: `警察 警察局 派出所 刑警 國家 國民 市民 制度 規定 規則 權利 義務 自由 平等 人權 外交 條約 和平 戰爭 社會 稅 稅金 罰款 處罰 違法 違法的 合法 合法的 合約 證據 案件 事件 搜查 偵辦 調查 許可證 政治 行政 民意 輿論 民意調查 國王 王朝 總統 主席 總裁 大臣 （政府的）部長 協商 談判 協議 被偷的 小偷 失竊 殺人 目擊者 違反 批准 改革 地方政府 公務員 市公所 區公所 政權 任期 報案 通報 酒駕 超速 專利 公聽會 財政 稅收 貪污 宣判
      市政府
      囚犯 偷 搶劫 殺死 偵探 警探 公民 君主 領土 指控 判…有罪 司法 政治的 聯邦的 執行（法規） 認罪 革命 女王 王子 正義 搶奪 民事的 公民的 人質 投降 反抗 反叛者 特權 自由的 規範 未經授權的 內疚 禁止 作弊 欺騙 抓住 沒收 逃脫 醜聞 組織 申報 誓言 宣誓 無辜的 聲明
      豁免 推翻（政府） 委員會 市政的 首都 執照
      警車 駕照 私立 國立`,
    clash: 'economy office',
  },
  {
    id: 'economy',
    icon: '📈',
    title: '經濟和金融',
    zh: `經濟 經濟成長 經濟衰退 景氣 不景氣 景氣好 景氣低迷 景氣衰退 通貨膨脹 通貨緊縮 物價 利率 利息 匯率 外匯 貨幣 股票 股市 股價 股東 債券 投資 投資者 投資人 投資組合 投機 貸款 融資 債務 負債 赤字 黑字 盈餘 虧損 資產 資本 資金 財政 日圓升值 日圓貶值 國內生產毛額（GDP） 量化寬鬆 貿易收支 關稅 供需 供給 需求 併購 破產`,
    near: `銀行 存款 提款 匯款 帳戶 錢 價格 成本 收入 支出 收益 利潤 營收 稅 稅金 薪水 預算 財務 金融 財產 市場 貿易 進口 出口（貿易） 公司 企業 倒閉 （企業）倒閉 產業 工業 農業 生意 消費 消費者 失業 失業率 成長 成長率 年金 保險 購物 信用 交易 漲價 降價 物價高漲 物價上漲 暴漲 暴跌 行情 家庭負債 合約 政策 政府 會計師 會計 經紀人 折扣 裁員 收購 獨占 壟斷 競爭 本金 黃金 銀 換錢
      財富 商業 消費量 贊助 銀行家 經濟學家 有錢的 貧窮 憂鬱症 富有的 接管 獲利能力 繁榮 工業的 財務上 賺（錢） 農業的 企業的 停滯 基金 基金會 建商 買家 關閉 歇業 分析師 出納 財務長 反彈 回升 稀少 缺乏 發展
      億 免稅店`,
    clash: 'money office law',
    not: `推測
      慾望`,
  },
  {
    id: 'world',
    icon: '🌏',
    title: '國家和語言',
    zh: `韓國 台灣 日本 中國 美國 英國 法國 德國 加拿大 澳洲 泰國 越南 韓文 英文 日文 中文 國籍
      香港 義大利 西班牙 俄羅斯 印度 新加坡 菲律賓 巴西 亞洲 歐洲 非洲 日本人 台灣人 中國人 韓國人 美國人 法文`,
    near: `國家 國家的 世界 語言 外國 外國人 外語 國內 國外 海外 首都 地球 雙語的 母語的 本地的 國民 國際 民族 移民 旗子 大陸 全世界的 全國性的 說（語言） 翻譯 漢字 大使館 文化 領土 發音 語學堂 韓文字 平假名 片假名 日圓 日語 英語 英語會話 火雞
      東京 大阪 京都 北海道 沖繩 富士山 西洋 東方（亞洲） 外來語 日本酒 免稅店 寄宿家庭`,
    clash: 'travel',
  },
];

/**
 * 同一個字（日文看讀音）還有別的意思，課程裡沒有列出來、或是還沒學到的：那個意思的主題在場上時不考。
 * はな 是花也是鼻子，배 是肚子也是船和梨子，glasses 是眼鏡也是玻璃杯。
 */
const OTHER: Record<LangId, string> = {
  en: `tablet=tech patient=character glasses=kitchen branch=nature division=number,school probation=law transfer=money court=hobby board=office,home,school,hobby
    ticket=transport,travel,hobby bill=law spring=nature,home park=transport platform=tech terminal=tech gate=home,transport ship=money class=number station=office
    root=tech bulb=nature order=food,drink check=money,school change=money bank=nature pitch=hobby light=color,weather screen=hobby speaker=job,tech star=job,nature
    model=job chicken=character seal=animal tie=hobby trunk=nature,animal crane=animal nail=body trip=travel second=time,number
    depot=place,transport peach=color lime=color salmon=color cherry=color,nature rose=color turkey=world chocolate=color honey=family,color nut=home,nature mustard=color,nature rock=hobby chest=home,kitchen
    pupil=body ruler=law fire=office,nature depression=feeling,weather coconut=nature pumpkin=nature band=clothes jam=transport operation=office,number,tech temple=body bone=animal,food skin=animal,food
    peel=food horn=animal,hobby tongue=school,world,food lamb=food captain=hobby,transport stone=body,home cap=kitchen`,
  ja: `はな=body,nature あめ=food,weather め=body,nature は=body,nature かぜ=health,weather き=nature,feeling した=body,position がっき=school,hobby かもく=school,character やとう=office,law
    さばく=nature,law はし=kitchen,transport,place くも=weather,animal いし=nature,job オレンジ=color,food ホーム=home,transport せき=health,transport,school こうえん=place,hobby かじ=disaster,home
    いま=time,home す=food,animal かう=money,animal せん=number,transport かわ=nature,body,food,clothes かみ=body,school,office さけ=drink,food,animal とり=animal,food はれ=weather,health
    しお=food,nature わん=nature,kitchen ね=nature,money み=nature,body じしん=disaster,character りょうしん=family,character きしょう=character,weather あき=weather,travel かき=food,nature
    しんごう=transport,time ひ=time,weather,disaster つき=time,nature,weather くび=body,office かいだん=home,office,law ちち=family,body はは=family きょうかい=place,office
    もも=body しろ=place,travel やかん=time せんとう=position,law こうもん=body ひしょ=travel,weather てんてき=animal こうし=animal はち=kitchen ちょう=number おぼん=time,hobby ようかん=place つる=nature たこ=hobby たい=world`,
  ko: `배=body,transport,food 차=drink,transport 다리=body,transport,place 밤=time,food 병=kitchen,health 시장=place,law,job 사과=food,greet 은행=place,nature 경기=hobby,economy 주식=economy,food
    지점=office,place,position 통화=economy,tech,office 부채=economy,clothes,weather 팔=number,body 이=number,body 일=number,office,time 천=number,clothes 개=number,animal 열=number,health 등=body,home
    역=transport,hobby 해=time,nature,weather 사원=office,place 상사=office,economy 눈=body,weather 말=animal,time 풀=nature,school,office 과장=office 기사=job,transport 전기=tech,disaster,home
    배가\u3000아프다=health,body,feeling 주사=health,office 약=health,number 장=number,food,body 구=number,place 사=number 오=number 만=number 위=body,health 속=body 바닥=position 시청=hobby,tech`,
};

/** 每個主題一個位元 */
const member = new Map<string, number>();
const blocked = new Map<string, number>();
const denied = new Map<string, number>();
const clashes: number[] = TOPICS.map(() => 0);
/** 「OK 繃」「卡拉 OK」中間有空格，先併起來再切 */
const list = (s = '') =>
  s
    .replace(/OK 繃/g, 'OK_繃')
    .replace(/卡拉 OK/g, '卡拉_OK')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.replace(/_/g, ' '));
const bitOf = (id: string): number => {
  const k = TOPICS.findIndex((t) => t.id === id);
  if (k < 0) throw new Error(`沒有這個主題：${id}`);
  return 1 << k;
};
const mark = (map: Map<string, number>, w: string, bit: number) => map.set(w, (map.get(w) ?? 0) | bit);

TOPICS.forEach((t, k) => {
  const bit = 1 << k;
  for (const w of list(t.zh)) mark(member, w, bit);
  for (const w of list(t.near)) mark(blocked, w, bit);
  for (const w of list(t.not)) mark(denied, w, bit);
  for (const id of list(t.clash)) {
    const other = bitOf(id);
    clashes[k] |= other;
    clashes[TOPICS.findIndex((x) => x.id === id)] |= bit;
  }
});

const others = Object.fromEntries(
  Object.entries(OTHER).map(([lang, s]) => [
    lang,
    new Map(
      s
        .split(/[ \n]+/)
        .filter(Boolean)
        .map((x) => {
          const [w, ids] = x.split('=');
          return [w.replace(/\u3000/g, ' '), ids.split(',').reduce((a, id) => a | bitOf(id), 0)] as const;
        }),
    ),
  ]),
) as Record<LangId, Map<string, number>>;

/** 表裡所有的說法（給測試檢查有沒有打錯字） */
export const TOPIC_WORDS: readonly { id: string; zh: string[]; near: string[]; not: string[]; clash: string[] }[] = TOPICS.map((t) => ({
  id: t.id,
  zh: list(t.zh),
  near: list(t.near),
  not: list(t.not),
  clash: list(t.clash),
}));

/** 一個意思屬於哪些主題（own）、哪些主題放了也說得通（any，包含 own），都是位元 */
function bitsOf(meaning: string): { own: number; any: number } {
  let own = 0;
  let any = 0;
  let no = 0;
  for (const s of senses(meaning)) {
    own |= member.get(s) ?? 0;
    any |= blocked.get(s) ?? 0;
    no |= denied.get(s) ?? 0;
  }
  return { own: own & ~no, any: any | own };
}

/** 這個字屬於哪些主題 */
export const topicsOf = (meaning: string): string[] => TOPICS.filter((_, k) => bitsOf(meaning).own & (1 << k)).map((t) => t.id);

export interface SortGroup {
  id: string;
  icon: string;
  title: string;
  items: VocabItem[];
}

/** 每一類放幾個字 */
export const PER_GROUP = 3;

/**
 * 從學過的字挑主題。known 是目前下載的所有字：同一個讀音、同一個拼法的字，每一個意思都要算進去，
 * 這樣不管想到哪一個意思，答案都只有一個。
 */
export function topicSorter(lang: LangId, learned: readonly VocabItem[], known: readonly VocabItem[]) {
  const any = new Map<string, number>();
  for (const i of [...known, ...learned]) if (i.kind !== 'char') mark(any, front(i, lang), bitsOf(i.m).any);
  // 屬於的主題、說得通的主題都一樣的字放在一起算，組合再多也很快
  const packs = new Map<string, { own: number; any: number; items: Map<string, VocabItem> }>();
  for (const i of learned) {
    const own = i.kind === 'char' ? 0 : bitsOf(i.m).own;
    if (!own) continue;
    const f = front(i, lang);
    const all = any.get(f)! | (others[lang].get(f) ?? 0);
    const key = `${own}.${all}`;
    if (!packs.has(key)) packs.set(key, { own, any: all, items: new Map() });
    packs.get(key)!.items.set(f, i);
  }
  /** 場上是 mask 這些主題時，只能放進 bit 這一類的字 */
  const fits = (bit: number, mask: number): VocabItem[] => {
    const out = new Map<string, VocabItem>();
    for (const p of packs.values()) if (p.own & bit && (p.any & mask) === bit) for (const [f, i] of p.items) out.set(f, i);
    return [...out.values()];
  };
  const enough = (picked: number[]): boolean => {
    const mask = picked.reduce((a, k) => a | (1 << k), 0);
    return picked.every((k) => fits(1 << k, mask).length >= PER_GROUP);
  };
  const usable = TOPICS.map((_, k) => k).filter((k) => enough([k]));

  /** 挑 n 個主題，每個主題 3 個字；湊不出來是 null。used 是這一場出過的主題，還有別的就先不出 */
  const pick = (n: number, rng?: Rng, used: ReadonlySet<string> = new Set()): SortGroup[] | null => {
    const order = shuffle(usable, rng);
    order.sort((a, b) => Number(used.has(TOPICS[a].id)) - Number(used.has(TOPICS[b].id)));
    const grow = (picked: number[], from: number): number[] | null => {
      if (picked.length === n) return picked;
      for (let x = from; x < order.length; x++) {
        const k = order[x];
        if (picked.some((p) => clashes[p] & (1 << k))) continue;
        const next = [...picked, k];
        const done = enough(next) && grow(next, x + 1);
        if (done) return done;
      }
      return null;
    };
    const picked = grow([], 0);
    if (!picked) return null;
    const mask = picked.reduce((a, k) => a | (1 << k), 0);
    return shuffle(picked, rng).map((k) => ({
      id: TOPICS[k].id,
      icon: TOPICS[k].icon,
      title: TOPICS[k].title,
      items: shuffle(fits(1 << k, mask), rng).slice(0, PER_GROUP),
    }));
  };
  return { pick };
}

// ───────── 英文詞性 ─────────

const POS: Record<string, [icon: string, title: string]> = { 'n.': ['📦', '名詞'], 'v.': ['🏃', '動詞'], 'adj.': ['🎨', '形容詞'], 'adv.': ['⚡', '副詞'] };

/** 課程只標了一種詞性，但也常當成別的詞性用的字（report 是名詞也是動詞，fishing 是名詞也是動詞 -ing，excited 是形容詞也是過去式）：不考詞性 */
const MANY_POS = new Set(
  `golf sponge yacht abandon absent academic accept account accounting accuse address adult advanced advertising age air alternate amazed amount ancient annoyed annual
    anywhere approximate assist attribute author automatic auxiliary awake away back backlash backpack backup balance balloon band bandage bank
    barbecue bargain basic bat batch bear beginning benchmark bend besides bias biased bicycle bike bilingual bill binding blame blanket blend blind
    blink block blossom blow board boarding boast boil bond bone book booking bookkeeping boom bored boss bother bottle bowl box branch brand bridge
    brief broken broker budget bug build bulk burn butter button buy cable cage calendar call calm campaign camping cancel cap capital captain capture
    cash catalog catch catering cave certain certified chair chairman chalk challenging champion chance change channel chart chase cheat check chew
    choice chop circle clap climb clock clog close cloud coach coast coat coin cold collect collective color comfortable comic commission common
    compact complete complex complicated condition conditional conduct confused confusing consecutive conservative constant construct contemporary
    contingent contract convincing cook cooking cool cooperative coordinate corner correct cotton couch count counter couple courier court crab
    cramped crane crate crawl credit critic crop cross crowd crowded crumble cry culture cumulative current custom cut cycling damaged dark date dead
    deal dear dedicated deep defensive delegate delighted demand demanding dependent desert deserted detail detour diagram dial die diet dig direct
    dirty disappointed disappointing discipline discomfort discount dispatch disposable dispute dissatisfied distance distinguished divide dock doctor
    document dominant dose dot downgrade download downstairs drag draw drawer dress drift drive drum dryer duck dull dynamic earmark eccentric eclipse
    edge edit effect elbow elderly else email embarrassed embrace emerging enclosed endangered engaging engineer entertaining equal escape essential
    esteemed even everyday everywhere evidence exact excited exclusive excuse exhausted exit exotic expedient experience experienced exploit express
    external extra extreme eye face fade fail fake fall false fan fancy fare farm fashion father fault fear feature feed feel feeling fence ferry
    fever field fifth fight figure film final finance find finger finish fire firm fish fishing fix flag flat float flood floor flourish flower fly
    fog fold foot forecast fork form formal format forward foster found fourth fox fragment franchise free freeze freezing freight frequent fresh
    frightened frost frozen frustrated fry fuel full funding fundraising furnished garden gardening gas gate gathering general gentle gesture ghost
    gift give glass go good grab grade graduate grant grape graph great grind gross group guess guide guy hammer hand handle hang harbor harness hate
    haunt hazard head headline heating here hide high hiking hire hit hold hollow hook hop hope horizontal hose house housekeeping how however humble
    hunt hurry hurt ice ideal idle ill imperative implement impromptu inch inconvenience independent inferior initial innocent insert instant
    institute instrumental integral interest interim intermediate intimate invalid invoice irregular issue jam jar jog jogging joke journal jump keep
    key kick kid kill knee knock label labor ladder lamp land landscape last later latest laugh laundry lavish lay layer lead leaf lean lease leather
    leave lecture leverage license lick lid lie lift lighting like likely limited line little live load loan lobby local long look loom loose lot loud
    love low lower lunch luxury machine magic make manufacture many map marine market marketing mask match material mature meal mean medal medical
    medium meet melt mentor merchandise message meter microwave middle milk mimic minor minute mirror misleading miss missing mistake mix moderate
    monitor monthly mop mortgage mother motive mouse mouth move mug multiple muscle mushroom nail name narrow national native natural need negative
    nest net network neutral next ninth nod nonprofit noodle nose novel now nowhere number nurse nurture objective obligatory occasion occupied offset
    oil onboarding open ordinary otherwise outdated outline output overcrowded overdue overflow overhead overlooking overthrow overtime overwhelming
    package packaging page pain painting pair pan panel paper parade parent park parrot part partner party passive paste patent patient pattern pay
    peak pedal pedestrian peel pen pencil pepper perfect pet phase phone photograph physical pick picnic picture piece pig pilot pin pine pipe plain
    planning plant plate platform play pleased plumbing pocket point pool poor port portable position positioning positive pot practical preferred
    prejudice preliminary preoccupied present pressure price pricing print private privilege prize probation proceeds produce professional profit
    program progressive project prompt provision prune public pull purchasing purse push puzzle puzzled qualified quality quarter quest question quick
    quiet quit quiz rack radical radio rage railing ramp rate rating ratio reach read ready real reason recruit recurring recycling reference refill
    refresh refuse register regular reject related relaxed relay religious remit renewable repeat report reserve restricted result resume return
    revamp revenge rich ride ring risk rock roof room root rope rose rough route rub rule run running rush sail salt same sample sand sandwich
    satisfied save say scaffolding scan scared scatter schedule scope scrape screen screw scrub season seat secluded secondhand section secure seed
    segment select sell sentence sequence service serving set shaded shadow shake shampoo shape share sharp shave shelf shell shift shine ship
    shipping shocked shoot shop shore short shoulder shout show shower shred shuttle sightseeing sign signal silk simple single sink site sixth size
    skating skiing skim skin skip skirt slide slight slip slow smooth snack snake snap snatch sneeze sniff snore soak soap soft soil sole solid
    somewhere son sort soup sour special specialist specific speed spell spelling spending spice spill spiritual spit splash split spoil spoon spot
    spread spring squeeze stable stacked staff staffing stage stamp stand star stare start station steady steal steel steep stiff still stir stock
    stolen stomach stone storage store storm straight stress stretch string stroll structure study stumble style subject suit summer superior
    supplementary sure surface surprised surrender survey swallow sweep sweet swell swim swimming symptom synthetic table tackle tail tailor take talk
    tape task tax team tear tease terminal test thank theater then there thick thin third thought thread thrilled throw thumb thunder ticket tie tight
    tip tire tired toast toll tool toss total tow towel tower toy track training transfer transition trash tray tremble trend trim trophy trouble
    truck trumpet try tube tunnel turn tutor twelfth twentieth twist type unconscious unemployed uniform upload upper upscale upset upstairs use usual
    vacation valuable variable vent venture vertical very video view visit visual vital voice wage wait wake wall wallpaper want war warm wash watch
    water waterproof wear weary weather weave wedding weed weekly weight weld well western wet wheel whisper whole why wide win wind wing winter wipe
    wireless wiring wish witness wolf wool worried worth wrap written wrong yell yet young`
    .split(/\s+/)
    .filter(Boolean),
);

/** 英文的詞性回合：挑 n 種詞性，每種 3 個字（只用詞性不會有第二種答案的字） */
export function pickPos(learned: readonly VocabItem[], n: number, rng?: Rng): SortGroup[] | null {
  const groups = Object.entries(POS)
    .map(([id, [icon, title]]) => ({
      id,
      icon,
      title,
      items: [...new Map(learned.filter((i) => i.kind === 'word' && i.pos === id && !MANY_POS.has(i.w)).map((i) => [i.w, i])).values()],
    }))
    .filter((g) => g.items.length >= PER_GROUP);
  if (groups.length < n) return null;
  return shuffle(groups, rng)
    .slice(0, n)
    .map((g) => ({ ...g, items: shuffle(g.items, rng).slice(0, PER_GROUP) }));
}
