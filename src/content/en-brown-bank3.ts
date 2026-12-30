// 英文棕色證書單字庫 ③：多益基礎動詞、形容詞、副詞，以及想法、社會、文化與科學。
import type { Unit } from '../core/types';
import { deck, enList } from './dsl';

const CORE = '多益基礎字';
const LIFE = '旅行與生活';

export const BROWN_BANK_3: Unit[] = [
  deck('en.brown.bank.verbs6', '🧗', '多益基礎動詞 ⑤：目標、控制與代表', CORE, enList(`
    aim|v./n.|目標是；瞄準；目標|The program aims to help young people.|這項計畫的目標是幫助年輕人。
    arise|v.|出現；產生|Please call us if any problems arise.|如有任何問題，請來電。|※過去式 arose，過去分詞 arisen
    arrest|v./n.|逮捕|The police arrested two men.|警方逮捕了兩名男子。
    ban|v./n.|禁止|The city banned plastic bags.|這座城市禁用塑膠袋。
    claim|v./n.|聲稱；索賠；認領|He claimed that he never got the letter.|他聲稱從來沒收到那封信。
    command|n./v.|命令；指揮|The dog follows simple commands.|這隻狗會聽從簡單的指令。
    concern|n./v.|關心的事；擔心|Safety is our main concern.|安全是我們最關心的事。
    contrast|n./v.|對比|There is a big contrast between the two cities.|這兩座城市的對比很大。|※名詞重音在前，動詞重音在後
    control|v./n.|控制|You can control the lights with your phone.|你可以用手機控制燈光。
    defeat|v./n.|擊敗|Our team was defeated in the final.|我們隊在決賽中落敗。
    desire|n./v.|渴望|She has a strong desire to learn.|她有強烈的學習慾望。
    engage|v.|吸引；參與|The speaker engaged the audience.|講者吸引了聽眾。
    excite|v.|使興奮|The news excited the fans.|這個消息讓粉絲很興奮。
    explode|v.|爆炸|The gas tank exploded.|瓦斯桶爆炸了。
    gain|v./n.|獲得；增加|He gained a lot of experience.|他獲得了許多經驗。
    insist|v.|堅持|She insisted on paying the bill.|她堅持要付帳。
    investigate|v.|調查|The police are investigating the accident.|警方正在調查這起意外。
    object|n./v.|物體；反對|He saw a strange object in the sky.|他在天空看到奇怪的物體。|※名詞重音在前，動詞重音在後
    occur|v.|發生|The accident occurred at midnight.|意外發生在午夜。|※過去式 occurred，r 要重複
    omit|v.|省略；遺漏|Please don't omit any details.|請不要遺漏任何細節。
    praise|v./n.|稱讚|The manager praised her work.|經理稱讚了她的工作表現。
    protest|v./n.|抗議|Workers protested against the new rule.|工人們抗議新規定。|※名詞重音在前，動詞重音在後
    regard|v.|視為；看待|He is regarded as an expert.|他被視為專家。
    regret|v./n.|後悔；遺憾|I regret saying that.|我後悔說了那句話。
    relate|v.|有關聯；講述|List any experience that relates to this job.|請列出和這份工作相關的經歷。
    release|v./n.|發行；釋放|They will release a new song in May.|他們五月會發行新歌。
    represent|v.|代表|She represents our company in Europe.|她在歐洲代表我們公司。
    research|n./v.|研究|More research is needed.|還需要更多研究。
    seal|v./n.|密封；海豹|Write the address and seal the envelope.|寫上地址，然後把信封封好。
    transport|v./n.|運輸；運送|The goods are transported by truck.|貨物用卡車運送。|※動詞重音在後，名詞重音在前
  `)),
  deck('en.brown.bank.idea3', '🧠', '想法、關係與特點', CORE, enList(`
    ambition|n.|抱負；野心|His ambition is to open a restaurant.|他的抱負是開一家餐廳。
    attention|n.|注意|May I have your attention, please?|請大家注意。
    background|n.|背景|What is your educational background?|您的教育背景是什麼？
    base|n./v.|底部；基地；以…為基礎|The base of the statue is marble.|雕像的底座是大理石。
    basis|n.|基礎；根據|We meet on a weekly basis.|我們每週固定開會。
    characteristic|n.|特徵；特色|Honesty is his best characteristic.|誠實是他最大的特色。
    charm|n.|魅力|The old town has its own charm.|這座老城有它獨特的魅力。
    comfort|n.|舒適；安慰|These shoes are made for comfort.|這雙鞋講求舒適。
    communication|n.|溝通；通訊|Good communication is the key.|良好的溝通是關鍵。
    content|n.|內容|The content of the course is useful.|這門課的內容很實用。|※重音在前；重音在後的 content 是「滿足的」
    context|n.|上下文；背景|You can guess the word from the context.|你可以從上下文猜出這個字。
    convenience|n.|方便；便利|The hotel offers a bus for your convenience.|為了您的方便，飯店提供巴士。
    creation|n.|創造；創作|The park led to the creation of many jobs.|這座公園創造了許多工作機會。
    cycle|n.|循環；週期|The wash cycle takes forty minutes.|洗衣一個週期要四十分鐘。
    delight|n.|欣喜|The children screamed with delight.|孩子們開心得尖叫。
    description|n.|描述；說明|Read the description before you buy.|購買前請先看說明。
    ease|n./v.|容易；減輕|He passed the test with ease.|他輕鬆通過了測驗。
    element|n.|要素；元素|Trust is a key element of teamwork.|信任是團隊合作的關鍵要素。
    existence|n.|存在|Few people know of its existence.|很少人知道它的存在。
    expression|n.|表情；說法|She had a sad expression on her face.|她臉上帶著悲傷的表情。
    factor|n.|因素|Price is an important factor.|價格是重要的因素。
    faith|n.|信心；信仰|I have faith in you.|我對你有信心。
    fame|n.|名聲|The singer gained fame overnight.|這位歌手一夜成名。
    fate|n.|命運|It was fate that we met.|我們相遇是命中注定。
    favor|n.|幫忙；恩惠|Could you do me a favor?|可以幫我一個忙嗎？
    function|n.|功能|This watch has many functions.|這支手錶有很多功能。
    gap|n.|差距；縫隙|There is a big gap between the two teams.|兩隊的差距很大。
    generation|n.|世代；一代|Young people of my generation love to travel.|我們這一代的年輕人喜愛旅行。
    honor|n.|榮幸；榮譽|It is an honor to be here.|很榮幸來到這裡。|※h 不發音
    impact|n.|影響；衝擊|The storm had a big impact on the farm.|暴風雨對農場造成很大的影響。
    incident|n.|事件|The incident happened late at night.|事件發生在深夜。
    instance|n.|例子；情況|In this instance, you are right.|就這個情況來說，你是對的。
    judgment|n.|判斷|I trust your judgment.|我相信你的判斷。
    manner|n.|方式；態度|He spoke in a friendly manner.|他用友善的態度說話。
    means|n.|方法；手段|The bus is the cheapest means of travel.|公車是最便宜的交通方式。|※單數、複數同形
    miracle|n.|奇蹟|It's a miracle that nobody was hurt.|沒有人受傷，真是奇蹟。
  `)),
  deck('en.brown.bank.adj7', '🧱', '多益基礎形容詞 ⑥：風格與感受', CORE, enList(`
    absolute|adj.|完全的；絕對的|The trip was an absolute success.|這趟旅行非常成功。
    actual|adj.|實際的；真正的|The actual cost was higher.|實際費用更高。
    artistic|adj.|藝術的；有藝術天分的|Her room has an artistic style.|她的房間很有藝術風格。
    casual|adj.|休閒的；隨興的|You can wear casual clothes on Fridays.|星期五可以穿休閒服。
    classical|adj.|古典的|He listens to classical music.|他聽古典音樂。
    damp|adj.|潮濕的|My clothes are still damp.|我的衣服還有點濕。
    detailed|adj.|詳細的|Please send me a detailed plan.|請寄一份詳細的計畫給我。
    determined|adj.|下定決心的|She is determined to win.|她下定決心要贏。
    direct|adj./v.|直接的；指揮|Is there a direct train to the airport?|有直達機場的火車嗎？
    distant|adj.|遙遠的|We could see the distant mountains.|我們看得到遠方的山。
    divorced|adj.|離婚的|His parents are divorced.|他的父母離婚了。
    dressed|adj.|穿好衣服的|Get dressed, we're late.|快穿好衣服，我們遲到了。
    due|adj.|到期的；預定的|The rent is due today.|房租今天到期。
    embarrassing|adj.|令人尷尬的|It was an embarrassing mistake.|那是個令人尷尬的錯誤。
    evil|adj.|邪惡的|The evil king was defeated.|邪惡的國王被打敗了。
    fashionable|adj.|時髦的|She always wears fashionable clothes.|她總是穿得很時髦。
    fixed|adj.|固定的|The shop sells everything at a fixed price.|這家店的東西都是固定價格。
    following|adj.|接下來的；以下的|Answer the following questions.|請回答下列問題。
    frank|adj.|坦白的|To be frank, I don't like it.|坦白說，我不喜歡。
    frightening|adj.|可怕的|It was a frightening experience.|那是一次可怕的經驗。
    fundamental|adj.|根本的；基本的|There is a fundamental problem with the plan.|這個計畫有根本的問題。
    gifted|adj.|有天賦的|He is a gifted musician.|他是個有天賦的音樂家。
    golden|adj.|金色的|The fields turned golden.|田野變成一片金黃。
    grand|adj.|宏偉的；盛大的|The hotel has a grand entrance.|飯店有氣派的入口。
    grateful|adj.|感激的|I'm really grateful for your help.|我真的很感激你的幫忙。
    historical|adj.|歷史的|This is a historical novel.|這是一本歷史小說。|※historic 是「有歷史意義的」，兩個不一樣
    hopeless|adj.|沒有希望的|The situation seemed hopeless.|情況看來毫無希望。
    imaginary|adj.|想像的；虛構的|The boy has an imaginary friend.|小男孩有個想像出來的朋友。
    impressed|adj.|印象深刻的；佩服的|We were impressed by her speech.|她的演講讓我們印象深刻。
    indirect|adj.|間接的|He gave an indirect answer.|他沒有正面回答。
    organized|adj.|有條理的|She is very organized.|她做事很有條理。
    outdoor|adj.|戶外的|They sell tents and other outdoor gear.|他們賣帳篷和其他戶外用品。
    alcoholic|adj./n.|含酒精的；酒癮者|We don't serve alcoholic drinks.|我們不供應含酒精的飲料。
    depressing|adj.|令人沮喪的|The news was depressing.|那則新聞令人沮喪。
    keen|adj.|熱衷的；敏銳的|He is a keen photographer.|他熱愛攝影。
  `)),
  deck('en.brown.bank.adj8', '🧷', '多益基礎形容詞 ⑦：性質與狀態', CORE, enList(`
    female|adj./n.|女性的；雌性的|The team has five female players.|隊上有五名女球員。
    male|adj./n.|男性的；雄性的|The male bird is blue.|雄鳥是藍色的。
    immediate|adj.|立即的|We need an immediate answer.|我們需要立刻得到答覆。
    involved|adj.|參與的；牽涉在內的|Everyone involved was interviewed.|所有相關的人都接受了訪談。
    leading|adj.|主要的；領先的|She plays the leading role.|她飾演女主角。
    located|adj.|位於…的|The museum is located in the old town.|博物館位於舊城區。
    logical|adj.|合邏輯的|That's a logical answer.|那是個合邏輯的答案。
    marvelous|adj.|非常棒的|The view from the top was marvelous.|山頂的景色非常棒。
    merry|adj.|愉快的|We wish you a merry Christmas.|祝您聖誕快樂。
    mobile|adj.|可移動的；行動的|The mobile library visits our village.|行動圖書館會來我們村子。
    moral|adj.|道德的|It was a difficult moral question.|那是個困難的道德問題。
    mysterious|adj.|神秘的|We heard a mysterious sound.|我們聽到神秘的聲音。
    odd|adj.|奇怪的；奇數的|There's an odd smell in here.|這裡有股奇怪的味道。
    oral|adj.|口頭的；口腔的|There is an oral test next week.|下週有口試。
    outer|adj.|外面的；外層的|Peel off the outer leaves.|把外層的葉子剝掉。
    parallel|adj.|平行的|The two streets are parallel.|這兩條街是平行的。
    particular|adj.|特定的；特別的|Are you looking for a particular book?|您在找特定的書嗎？
    poisonous|adj.|有毒的|Some mushrooms are poisonous.|有些蘑菇有毒。
    precious|adj.|珍貴的|Water is precious in the desert.|在沙漠裡，水很珍貴。
    prepared|adj.|準備好的|Be prepared for heavy rain.|要做好下大雨的準備。
    proper|adj.|適當的；正確的|Wear proper shoes for the hike.|健行要穿合適的鞋子。
    relaxing|adj.|令人放鬆的|We had a relaxing weekend.|我們度過了放鬆的週末。
    remote|adj.|偏遠的；遠端的|He lives in a remote village.|他住在偏遠的村莊。
    repeated|adj.|反覆的|She missed work after repeated warnings.|她多次被警告之後還是曠職。
    retired|adj.|退休的|My father is retired now.|我爸爸現在退休了。
    skilled|adj.|熟練的|The factory needs skilled workers.|工廠需要熟練的工人。
    spare|adj.|備用的；多餘的|Do you have a spare key?|你有備用鑰匙嗎？
    sticky|adj.|黏的|My hands are sticky.|我的手黏黏的。
    stinky|adj.|臭的|He loves stinky tofu.|他很愛臭豆腐。
    tiring|adj.|累人的|It was a long, tiring day.|那是漫長又累人的一天。
    uncertain|adj.|不確定的|The future is uncertain.|未來是不確定的。
    underground|adj./adv.|地下的；在地下|There is an underground parking lot.|這裡有地下停車場。
    unfortunate|adj.|不幸的|It was an unfortunate accident.|那是一場不幸的意外。
    unknown|adj.|未知的；不出名的|The cause is still unknown.|原因還不清楚。
    secondary|adj.|次要的；中等的|Cost is a secondary concern.|成本是次要的考量。
    surrounding|adj.|周圍的|The surrounding area is very quiet.|周圍地區很安靜。
    ultimate|adj.|最終的；極致的|Our ultimate goal is zero waste.|我們的最終目標是零廢棄。
    universal|adj.|共通的；普遍的|Music is a universal language.|音樂是世界共通的語言。
  `)),
  deck('en.brown.bank.adv4', '🪶', '多益基礎副詞 ③：方式', CORE, enList(`
    apparently|adv.|看來；顯然|Apparently, the meeting was canceled.|看來會議取消了。
    badly|adv.|嚴重地；糟糕地|The car was badly damaged.|車子損壞得很嚴重。
    correctly|adv.|正確地|Did I say your name correctly?|您的名字我唸對了嗎？
    deliberately|adv.|故意地|He deliberately ignored my question.|他故意不理會我的問題。
    effectively|adv.|有效地|We need to use our time effectively.|我們需要有效運用時間。
    elsewhere|adv.|在別處|You can find it cheaper elsewhere.|在別的地方可以買到更便宜的。
    firmly|adv.|牢牢地；堅定地|Close the lid firmly.|把蓋子蓋緊。
    fully|adv.|完全地|I fully understand your situation.|我完全了解您的情況。
    happily|adv.|快樂地|The children played happily.|孩子們快樂地玩耍。
    incredibly|adv.|非常；難以置信地|The test was incredibly hard.|那個考試難得不得了。
    least|adv./det.|最不；最少的|This is the least expensive one.|這是最便宜的一個。
    loudly|adv.|大聲地|He laughed loudly.|他大聲笑了。
    meanwhile|adv.|同時；在這期間|Cook the rice. Meanwhile, cut the vegetables.|先煮飯，同時切菜。
    physically|adv.|身體上|The work is physically hard.|這份工作很耗體力。
    politely|adv.|有禮貌地|She politely refused the offer.|她有禮貌地拒絕了提議。
    quietly|adv.|安靜地|They talked quietly in the library.|他們在圖書館裡輕聲交談。
    sadly|adv.|遺憾地；悲傷地|Sadly, the old cinema closed down.|遺憾的是，那家老戲院關門了。
    safely|adv.|安全地|We arrived home safely.|我們平安到家了。
    separately|adv.|分開地|Please wash dark clothes separately.|深色衣服請分開洗。
    sharply|adv.|急遽地；嚴厲地|Prices rose sharply last year.|去年物價急遽上漲。
    terribly|adv.|非常；糟糕地|I'm terribly sorry.|非常抱歉。
  `)),
  deck('en.brown.bank.news3', '🗞️', '社會、新聞與歷史', LIFE, enList(`
    mayor|n.|市長|The mayor opened the new library.|市長為新圖書館揭幕。
    minister|n.|部長；牧師|The minister answered questions from reporters.|部長回答了記者的提問。
    governor|n.|州長|The governor visited the flood area.|州長視察了淹水地區。
    diplomat|n.|外交官|She worked as a diplomat in Paris.|她曾在巴黎擔任外交官。
    election|n.|選舉|The election is next month.|選舉在下個月。
    debate|n./v.|辯論；爭論|The two sides had a heated debate.|雙方進行了激烈的辯論。
    army|n.|軍隊；陸軍|He joined the army at eighteen.|他十八歲從軍。
    battle|n.|戰役；戰鬥|Many soldiers died in the battle.|許多士兵在那場戰役中喪生。
    weapon|n.|武器|Weapons are not allowed on the plane.|飛機上禁止攜帶武器。
    victory|n.|勝利|The fans celebrated the victory.|球迷慶祝勝利。
    violence|n.|暴力|The film contains scenes of violence.|這部片含有暴力場面。
    violent|adj.|暴力的；猛烈的|A violent storm hit the coast.|猛烈的暴風雨襲擊海岸。
    murder|n./v.|謀殺|The story begins with a murder.|故事從一起謀殺案開始。
    robbery|n.|搶劫|There was a robbery at the bank.|那家銀行發生了搶案。
    robber|n.|搶匪|The robbers ran out of the store.|搶匪跑出了商店。
    theft|n.|竊盜|Please report any theft to the police.|若有失竊，請向警方報案。
    criminal|n./adj.|罪犯；犯罪的|The criminal is still in prison.|那名罪犯還在服刑。
    prisoner|n.|囚犯|The prisoners work in the garden.|囚犯在菜園裡工作。
    jail|n.|監獄；看守所|He spent three years in jail.|他坐了三年牢。
    punishment|n.|懲罰|The punishment was too heavy.|懲罰太重了。
    survivor|n.|生還者|There were only two survivors.|只有兩名生還者。
    immigrant|n.|（移入的）移民|Her parents were immigrants from Italy.|她的父母是來自義大利的移民。
    homeless|adj.|無家可歸的|The church gives meals to homeless people.|教會提供餐點給無家可歸的人。
    mystery|n.|謎；神秘的事|The cause of the fire is still a mystery.|火災的原因仍然是個謎。
    tragedy|n.|悲劇|The accident was a terrible tragedy.|那場意外是一場可怕的悲劇。
    empire|n.|帝國|The empire lasted three hundred years.|那個帝國維持了三百年。
    kingdom|n.|王國|The story takes place in a small kingdom.|故事發生在一個小王國。
    royal|adj.|皇家的；王室的|The royal family lives in the palace.|王室住在宮殿裡。
    tribe|n.|部落|The tribe has its own language.|這個部落有自己的語言。
    priest|n.|神父；祭司|The priest talked to the young couple.|神父和這對年輕情侶談話。
    prayer|n.|祈禱；禱告|She said a short prayer.|她做了簡短的禱告。
    slave|n.|奴隸|Slaves built many of these roads.|這些道路有許多是奴隸建造的。
    servant|n.|僕人|The old house had rooms for servants.|那棟老屋有給僕人住的房間。
    god|n.|神|Ancient people believed in many gods.|古人信仰許多神。
    heaven|n.|天堂|The beach was like heaven.|那片海灘就像天堂。
    abuse|n./v.|虐待；濫用|The law protects children from abuse.|法律保護兒童免受虐待。|※名詞的字尾唸 s，動詞的字尾唸 z
    affair|n.|事務；事件|He is an expert on foreign affairs.|他是外交事務專家。
    province|n.|省|Each province has its own government.|每個省都有自己的政府。
    armed|adj.|武裝的|Two armed men entered the bank.|兩名武裝男子進入銀行。
  `)),
  deck('en.brown.bank.who3', '🧑‍🎓', '各種人物與生活方式', LIFE, enList(`
    chemist|n.|化學家；藥師（英式）|The chemist discovered a new drug.|這位化學家發現了一種新藥。|※ch 唸 k
    collector|n.|收藏家|He is a stamp collector.|他是集郵愛好者。
    cowboy|n.|牛仔|The cowboy rode a black horse.|牛仔騎著一匹黑馬。
    cyclist|n.|騎自行車的人|The cyclist stopped at the light.|那名自行車騎士在紅燈前停了下來。
    fighter|n.|鬥士；戰士|The boxer is a great fighter.|這位拳擊手是出色的鬥士。
    fellow|adj./n.|同伴的；傢伙|He gets along with his fellow workers.|他和同事處得很好。
    fool|n.|傻瓜|I felt like a fool.|我覺得自己像個傻瓜。
    genius|n.|天才|She is a genius at math.|她是數學天才。
    killer|n.|殺手；凶手|The police found the killer.|警方找到了凶手。
    master|n./v.|大師；精通|He is a master of Chinese cooking.|他是中華料理大師。
    merchant|n.|商人|The merchants sold silk and tea.|商人們販賣絲綢和茶葉。
    reader|n.|讀者|The magazine has many young readers.|這本雜誌有許多年輕讀者。
    scholar|n.|學者|Scholars still study his poems.|學者們仍在研究他的詩。
    shopkeeper|n.|店主|The shopkeeper knows all his customers.|店主認識他所有的客人。
    supporter|n.|支持者|Thousands of supporters came to the game.|數千名支持者來看比賽。
    translator|n.|譯者；翻譯人員|She works as a translator.|她從事翻譯工作。
    representative|n./adj.|代表；業務代表|Our representative will call you tomorrow.|我們的代表明天會打電話給您。
    crew|n.|全體工作人員；機組員|The crew worked all night.|工作人員忙了整夜。
    gang|n.|幫派；一群人|The gang met in an old building.|那個幫派在舊大樓裡聚會。
    household|n.|家庭；一戶|Each household pays for its own water.|每戶人家自行支付水費。
    housing|n.|住房；住宅|Housing is expensive in big cities.|大城市的住房很貴。
    lifestyle|n.|生活方式|He has a healthy lifestyle.|他的生活方式很健康。
    relation|n.|關係|The two countries have good relations.|兩國關係良好。
    divorce|n./v.|離婚|They got a divorce last year.|他們去年離婚了。
    hunger|n.|飢餓|Many children still die of hunger.|仍有許多孩子死於飢餓。
    shelter|n.|避難處；遮蔽處|They found shelter from the rain.|他們找到避雨的地方。
  `)),
  deck('en.brown.bank.culture3', '🎬', '電影、故事與情緒', LIFE, enList(`
    cast|n./v.|演員陣容；投、擲|The film has a strong cast.|這部片的演員陣容很強。
    craft|n.|手工藝|The shop sells local crafts.|這家店賣在地手工藝品。
    documentary|n.|紀錄片|We watched a documentary about whales.|我們看了一部關於鯨魚的紀錄片。
    ending|n.|結局|The movie has a happy ending.|這部電影有個快樂的結局。
    expedition|n.|遠征；探險|The expedition to the South Pole took months.|那次南極探險花了好幾個月。
    fiction|n.|小說；虛構作品|She writes science fiction.|她寫科幻小說。
    horror|n.|恐怖|I can't watch horror movies.|我不敢看恐怖片。
    plot|n.|情節|The plot is easy to follow.|劇情很容易懂。
    poetry|n.|詩（總稱）|He reads poetry before bed.|他睡前讀詩。|※不可數；一首詩是 a poem
    portrait|n.|肖像；肖像畫|The portrait hangs in the hall.|那幅肖像畫掛在大廳裡。
    recording|n.|錄音；錄影|The recording is not clear.|這段錄音不清楚。
    series|n.|系列；影集|I'm watching a new TV series.|我正在看一部新影集。|※單數、複數同形
    setting|n.|場景；設定|The setting of the novel is London.|這部小說的場景在倫敦。
    tale|n.|故事；傳說|It's an old tale about a fox.|那是個關於狐狸的古老故事。
    cottage|n.|小屋；農舍|They rented a cottage by the sea.|他們在海邊租了一間小屋。
    popularity|n.|人氣；受歡迎|The game is growing in popularity.|這款遊戲的人氣越來越高。
    presence|n.|在場；存在|Her presence made us feel safe.|有她在場，我們感到安心。
    pride|n.|自豪；驕傲|He showed us the medal with pride.|他自豪地給我們看獎牌。
    remark|n./v.|評論；說|His remark made everyone laugh.|他的一句話逗笑了大家。
    sympathy|n.|同情|I have a lot of sympathy for her.|我很同情她。
    terror|n.|恐懼；恐怖|She ran away in terror.|她嚇得逃跑。
    tone|n.|語氣；音調|I didn't like his tone.|我不喜歡他的語氣。
    understanding|n.|理解；諒解|We need a better understanding of the problem.|我們需要更了解這個問題。
    warning|n.|警告|The radio gave a storm warning.|廣播發布了暴風雨警報。
    mess|n.|混亂；髒亂|My room is a mess.|我的房間一團亂。
    motion|n.|動作；移動|The motion of the boat made him sick.|船的晃動讓他想吐。
  `)),
  deck('en.brown.bank.science3', '🧪', '科學、數量與範圍', LIFE, enList(`
    acid|n./adj.|酸；酸性的|Lemon juice contains acid.|檸檬汁含有酸。
    bacteria|n.|細菌|Wash your hands to remove bacteria.|洗手可以去除細菌。|※這是複數形，單數是 bacterium
    crack|n.|裂縫|There's a crack in the window.|窗戶上有一道裂縫。
    curve|n.|曲線；彎道|Slow down before the curve.|過彎前先減速。
    economics|n.|經濟學|He has a degree in economics.|他有經濟學學位。|※當單數用
    farming|n.|務農；農業|Farming is hard work.|務農很辛苦。
    mass|n./adj.|一大團；大量的|A mass of snow blocked the road.|大量積雪擋住了道路。
    maximum|n./adj.|最大值；最多的|The maximum is ten people per table.|每桌最多十個人。
    minimum|n./adj.|最小值；最低的|You need a minimum of five years' experience.|您至少需要五年經驗。
    mineral|n.|礦物質；礦物|This water is rich in minerals.|這種水富含礦物質。
    mixture|n.|混合物|Pour the mixture into a pan.|把混合好的材料倒進鍋裡。
    orbit|n./v.|軌道；繞行|The satellite is in orbit around the earth.|衛星在軌道上繞行地球。
    organ|n.|器官；風琴|The heart is an important organ.|心臟是重要的器官。
    pace|n.|步調；速度|She walks at a fast pace.|她走路的步調很快。
    progress|n.|進步；進展|You have made a lot of progress.|你進步了很多。|※不可數
    proof|n.|證據|There is no proof that he took the money.|沒有證據證明錢是他拿的。
    proportion|n.|比例|A large proportion of the staff are women.|員工有很大的比例是女性。
    psychology|n.|心理學|She studies psychology at college.|她在大學念心理學。|※p 不發音，ch 唸 k
    range|n.|範圍；系列|The shop sells a wide range of shoes.|這家店販售各式各樣的鞋子。
    restriction|n.|限制|There are no age restrictions.|沒有年齡限制。
    slope|n.|斜坡|The house is on a steep slope.|房子在陡坡上。
    technique|n.|技巧；技術|She learned a new cooking technique.|她學了新的烹飪技巧。|※重音在後面的 nique
    tobacco|n.|菸草|The farm grows tobacco.|這座農場種植菸草。
  `)),
];
