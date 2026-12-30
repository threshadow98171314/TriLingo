// 英文橘色證書單字庫 ③：人稱代名詞、助動詞、at／in／on、招呼語，以及最基本的名詞、形容詞和生活用字。
import type { Unit } from '../core/types';
import { deck, enList } from './dsl';

const START = '最先學的字';
const LIFE = '生活基礎';
const TOWN = '城市與交通';
const BODY = '身體與學習';
const ACTION = '日常動作';
const PEOPLE2 = '人物與心情';
const NATURE2 = '動物、自然與興趣';

/** 代名詞、助動詞、介系詞、招呼語：排在單字庫的最前面（parts.ts） */
export const ORANGE_TOP: Unit[] = [
  deck('en.orange.bank.pron', '🙋', '人稱代名詞：you、he、she', START, enList(`
    you|pron.|你；你們|You are very kind.|你人真好。|※一個人、好幾個人都是 you，動詞一律用 are
    he|pron.|他|He is my English teacher.|他是我的英文老師。
    she|pron.|她|She is waiting at the bus stop.|她在公車站等車。
    it|pron.|它；牠|It is raining outside.|外面在下雨。|※說天氣、時間、距離時，也用 it 當主詞
    we|pron.|我們|We need two more chairs.|我們還需要兩張椅子。
    they|pron.|他們；它們|They live on the third floor.|他們住在三樓。
    me|pron.|我（受格）|My sister called me last night.|我姊姊昨晚打電話給我。|※受格放在動詞、介系詞後面：call me、with me
    him|pron.|他（受格）|Please give him this letter.|請把這封信交給他。
    us|pron.|我們（受格）|Come and have lunch with us.|來跟我們一起吃午餐吧。
    them|pron.|他們（受格）|I met them at the airport.|我在機場和他們碰面。
    my|det.|我的|My room is on the second floor.|我的房間在二樓。
    your|det.|你的；你們的|What is your phone number?|你的電話號碼是多少？
    his|det./pron.|他的|His hands are cold.|他的手很冰。
    her|det./pron.|她的；她（受格）|I forgot her birthday.|我忘了她的生日。
    its|det.|它的；牠的|The dog is eating its food.|狗正在吃牠的飼料。|※it's 是 it is 的縮寫，兩個不一樣
    our|det.|我們的|Our hotel is near the beach.|我們的飯店在海灘附近。
    their|det.|他們的|Their children go to the same school.|他們的小孩讀同一所學校。|※和 there、they're 聽起來一樣
    mine|pron.|我的（東西）|That blue umbrella is mine.|那把藍色的雨傘是我的。
    yours|pron.|你的（東西）|Is this pen yours?|這枝筆是你的嗎？
    hers|pron.|她的（東西）|The red coat is hers.|那件紅色大衣是她的。
    ours|pron.|我們的（東西）|The table by the window is ours.|靠窗的那張桌子是我們的。
    theirs|pron.|他們的（東西）|Our house is bigger than theirs.|我們家比他們家大。
  `)),
  deck('en.orange.bank.this', '👉', '這個、那個、大家、自己', START, enList(`
    this|det./pron.|這個|How much is this hat?|這頂帽子多少錢？
    that|det./pron.|那個|Who is that man over there?|那邊那個男人是誰？
    these|det./pron.|這些|These shoes are too small for me.|這些鞋子我穿太小了。
    those|det./pron.|那些|Whose are those books on the desk?|桌上那些書是誰的？
    everybody|pron.|每個人；大家|Everybody likes the new teacher.|大家都喜歡新老師。
    somebody|pron.|某人；有人|Somebody left a bag on the train.|有人把包包忘在火車上了。
    anybody|pron.|任何人|Is anybody home?|有人在家嗎？
    himself|pron.|他自己|He made this cake himself.|這個蛋糕是他自己做的。
    herself|pron.|她自己|She lives by herself.|她自己一個人住。
    ourselves|pron.|我們自己|We painted the house ourselves.|我們自己粉刷了房子。
    whom|pron.|誰（受格）|Whom did you meet at the party?|你在派對上遇見了誰？|※口語多半直接用 who
    whoever|pron.|無論是誰|Whoever comes first gets the seat.|誰先來，位子就給誰。
    whatever|pron./det.|無論什麼|Take whatever you need.|你需要什麼就拿什麼。
    whenever|conj.|無論何時；每當|Call me whenever you need help.|需要幫忙的時候，隨時打給我。
    oneself|pron.|自己|It is important to trust oneself.|相信自己很重要。
  `)),
  deck('en.orange.bank.can', '🔑', '助動詞與最基本的連接詞', START, enList(`
    be|v.|是；在|I want to be a pilot.|我想當飛行員。|※現在式 am、is、are，過去式 was、were，過去分詞 been
    can|v.|能；可以|I can speak a little Japanese.|我會說一點日文。|※後面接原形動詞；否定是 can't 或 cannot
    could|v.|（過去）能；可以（客氣）|Could you open the window?|可以請您開窗嗎？|※l 不發音
    will|v.|將會|I will call you after dinner.|我晚餐後會打電話給你。|※否定是 won't
    would|v.|會；想要（客氣）|I would love to visit Canada one day.|我很想有一天去加拿大玩。|※l 不發音；和 wood 聽起來一樣
    should|v.|應該|We should leave before it gets dark.|我們應該在天黑前離開。|※l 不發音
    must|v.|必須；一定|You must wear a seat belt.|你必須繫安全帶。
    have to|phr.|必須；得|I have to get up early tomorrow.|我明天得早起。|※must not 是「不可以」，don't have to 是「不必」，意思差很多
    might|v.|可能；也許|It might snow tonight.|今晚可能會下雪。|※may 也可以表示「可能」和「可以」
    shall|v.|要不要（提議）；將|Shall we go now?|我們現在走，好嗎？
    ought|v.|應該|You ought to call your parents.|你應該打電話給你父母。|※後面要接 to：ought to
    let|v.|讓|Let me carry your bag.|讓我幫你提包包。|※過去式也是 let
    not|adv.|不；沒有|This seat is not free.|這個位子有人坐。
    no|det./adv.|沒有；不|There are no tickets left.|已經沒有票了。
    and|conj.|和；而且|I'd like bread and butter.|我想要麵包和奶油。
    or|conj.|或者；還是|Would you like tea or coffee?|您要茶還是咖啡？
    but|conj.|但是|The room is small but comfortable.|房間小，但是很舒服。
    if|conj.|如果；是否|If it rains, we will stay home.|如果下雨，我們就待在家。
    as|prep./conj.|作為；當…時|He works as a nurse.|他的工作是護理師。
    than|conj./prep.|比|She is taller than me.|她比我高。
    though|conj./adv.|雖然；不過|Though it was late, the shop was open.|雖然很晚了，店還開著。
    nor|conj.|也不|He eats neither meat nor fish.|他不吃肉，也不吃魚。|※常和 neither 一起用
  `)),
  deck('en.orange.bank.atin', '📌', '最基本的介系詞：at、in、on', START, enList(`
    at|prep.|在（某個地點、時刻）|Let's meet at the station at six.|我們六點在車站見吧。
    in|prep.|在…裡面；在（月份、年份）|My keys are in my pocket.|我的鑰匙在口袋裡。
    on|prep.|在…上面；在（星期、日期）|There is a cat on the roof.|屋頂上有一隻貓。
    of|prep.|…的；屬於|The name of the hotel is on the card.|飯店的名字寫在卡片上。
    to|prep.|到；往|This train goes to Tainan.|這班火車開往台南。
    for|prep.|為了；給；長達（一段時間）|I made a cake for my mother.|我為媽媽做了一個蛋糕。
    from|prep.|從；來自|I am from Taiwan.|我來自台灣。
    by|prep.|搭乘；在…旁邊；在…以前|We came here by taxi.|我們搭計程車來的。
    with|prep.|和…一起；用|I live with my parents.|我和爸媽住在一起。
    up|adv./prep.|往上；向上|Please stand up.|請站起來。
    down|adv./prep.|往下；向下|Go down the stairs and turn left.|走下樓梯後左轉。
    out|adv.|出去；在外面|She went out for lunch.|她出去吃午餐了。
    off|adv./prep.|離開；脫掉；關掉|He took off his coat and sat down.|他脫下外套坐了下來。
    beside|prep.|在…旁邊|The lamp is beside the bed.|檯燈在床的旁邊。|※字尾多一個 s 的 besides 是「此外」
    unlike|prep.|不像|Unlike his brother, he is very quiet.|他不像他哥哥，他很安靜。
    till|prep./conj.|直到|The shop is open till nine.|這家店開到九點。|※和 until 意思一樣，比較口語
    apart|adv.|分開；相隔|The two towns are ten miles apart.|這兩個小鎮相距十英里。
    afterwards|adv.|後來；之後|We had dinner and took a walk afterwards.|我們吃完晚餐，之後去散步。
    anymore|adv.|（不）再|He doesn't work here anymore.|他已經不在這裡工作了。|※用在否定句
    somehow|adv.|不知怎麼地；設法|Somehow I lost my ticket.|我不知怎麼把票弄丟了。
    indoors|adv.|在室內|It's cold, so let's stay indoors.|天氣很冷，我們待在室內吧。
    outdoors|adv.|在戶外|The children are playing outdoors.|孩子們在戶外玩。
    backwards|adv.|往後；倒著|He took a step backwards.|他往後退了一步。
    aside|adv.|到旁邊；在一邊|Please move your bag aside.|請把包包移到旁邊。
    beneath|prep.|在…下方|The letter was hidden beneath the books.|信藏在書本下面。
  `)),
  deck('en.orange.bank.hello', '👋', '招呼與回應：hello、yes、please', START, enList(`
    hello|phr.|哈囉；你好|Say hello to your family for me.|替我向你的家人問好。
    hi|phr.|嗨|Hi, how are you today?|嗨，你今天好嗎？
    hey|phr.|嘿；喂|Hey, wait for me!|嘿，等等我！
    goodbye|phr./n.|再見|She waved goodbye to us.|她向我們揮手說再見。
    bye|phr.|掰掰|Bye, see you tomorrow!|掰掰，明天見！
    yes|adv.|是；對|Yes, that is correct.|是的，沒錯。
    okay|adj./adv.|好的；沒問題|Is Friday okay for you?|星期五你可以嗎？|※也寫成 OK
    please|adv.|請|Two coffees, please.|請給我兩杯咖啡。
    thanks|phr./n.|謝謝（口語）|Thanks for your help.|謝謝你的幫忙。
    thank you|phr.|謝謝你|Thank you for coming today.|謝謝你今天過來。
    sir|n.|先生（尊稱）|Can I help you, sir?|先生，需要幫忙嗎？
    madam|n.|女士（尊稱）|This way, please, madam.|女士，這邊請。
    congratulations|n.|恭喜|Congratulations on your new job!|恭喜你找到新工作！|※一定用複數，字尾有 s
    greeting|n.|問候；打招呼|He sent New Year greetings to his friends.|他向朋友傳了新年問候。
  `)),
];

/** 最基本的字：接在 ORANGE_FIRST 後面（parts.ts） */
export const ORANGE_FIRST_2: Unit[] = [
  deck('en.orange.bank.time2', '⏳', '最基本的名詞 ②：時間、食物、地方', START, enList(`
    time|n.|時間；次|I don't have time to cook tonight.|我今晚沒有時間煮飯。|※表示「次數」時可數：three times（三次）
    o'clock|adv.|…點鐘|Let's have lunch at twelve o'clock.|我們十二點吃午餐吧。|※只用在整點，三點半不說 half past three o'clock
    day|n.|天；日子；白天|I work five days a week.|我一週工作五天。
    end|n./v.|盡頭；結束|There is a small park at the end of the street.|街道盡頭有一座小公園。
    food|n.|食物|We need food and water for two days.|我們需要兩天份的食物和水。
    side|n.|邊；側面|The bank is on the other side of the street.|銀行在馬路的另一邊。
    front|n./adj.|前面|There is a garden in front of the house.|房子前面有一座花園。
    top|n./adj.|頂端；最上面|The cat is on top of the car.|貓在車頂上。
    bottom|n.|底部；最下面|My keys are at the bottom of the bag.|我的鑰匙在包包最底下。
    area|n.|地區；區域|This is a quiet area at night.|這一帶晚上很安靜。
    space|n.|空間；太空|There is no space for a desk here.|這裡沒有放書桌的空間。
    ground|n.|地面|The ground is still wet.|地面還是濕的。
    center|n.|中心；中央|The library is in the center of town.|圖書館在市中心。|※英式拼法是 centre
    train|n./v.|火車；訓練|The train leaves at seven.|火車七點開。
    trip|n.|旅行；行程|How was your trip to Seoul?|你的首爾之旅怎麼樣？
    list|n./v.|清單；列出|What is next on the list?|清單上的下一項是什麼？
    card|n.|卡片|I wrote her a birthday card.|我寫了一張生日卡片給她。
    note|n./v.|便條；筆記|He left a note on the door.|他在門上留了一張便條。
    step|n./v.|步驟；腳步；台階|The first step is the hardest.|第一步最困難。
    bit|n.|一點點；小塊|I'm a bit tired.|我有一點累。
    course|n.|課程|I'm taking a cooking course.|我正在上烹飪課。
    health|n.|健康|Fresh air is good for your health.|新鮮空氣對健康有益。
    care|n./v.|照顧；在乎|Take good care of yourself.|好好照顧自己。
    break|n./v.|休息時間；打破|Let's take a short break.|我們休息一下吧。|※過去式 broke，過去分詞 broken
    case|n.|盒子；情況|Put your glasses in the case.|把眼鏡放進盒子裡。
    cover|v./n.|蓋住；封面|Cover the pot and wait ten minutes.|蓋上鍋蓋，等十分鐘。
    level|n.|程度；水平|What is your English level?|你的英文程度如何？
    power|n.|電力；力量|The storm cut the power to the whole town.|暴風雨讓整個小鎮停電。
    matter|n./v.|事情；要緊|What's the matter?|怎麼了？
    stuff|n.|東西（統稱）|Whose stuff is this?|這些是誰的東西？|※不可數，沒有複數
    stop|v./n.|停止；停下；站牌|Stop at the red light.|紅燈要停。
  `)),
  deck('en.orange.bank.nice', '👍', '最基本的形容詞 ③：beautiful、clean、better', START, enList(`
    beautiful|adj.|美麗的；漂亮的|What a beautiful view!|好美的景色！
    clean|adj./v.|乾淨的；打掃|Are these glasses clean?|這些杯子是乾淨的嗎？
    nice|adj.|好的；親切的|The people here are very nice.|這裡的人都很親切。
    better|adj./adv.|更好的；比較好|This one looks better.|這個看起來比較好。|※good、well 的比較級
    best|adj./adv.|最好的；最|This is the best pizza in town.|這是城裡最好吃的披薩。|※good、well 的最高級
    worse|adj./adv.|更糟的|The traffic is worse than yesterday.|交通比昨天更糟。|※bad 的比較級
    worst|adj./adv.|最糟的|That was the worst movie ever.|那是我看過最爛的電影。|※bad 的最高級
    born|adj.|出生的|I was born in Kaohsiung.|我在高雄出生。|※說「出生」用 was born，不說 I born
    married|adj.|已婚的|They have been married for ten years.|他們結婚十年了。
    closed|adj.|關閉的；沒營業的|The post office is already closed.|郵局已經關門了。
    lost|adj.|迷路的；遺失的|Excuse me, I'm lost.|不好意思，我迷路了。
    able|adj.|能夠的|I wasn't able to sleep last night.|我昨晚睡不著。|※be able to 等於 can
    interested|adj.|感興趣的|Many students are interested in this job.|很多學生對這份工作有興趣。|※人感興趣用 interested，事物有趣用 interesting
    familiar|adj.|熟悉的|Your face looks familiar.|你看起來很面熟。
    round|adj.|圓的|They sat at a round table.|他們坐在一張圓桌旁。
    fat|adj.|胖的；肥的|My cat is getting fat.|我的貓越來越胖了。|※直接說人 fat 不禮貌
    slim|adj.|苗條的|She is tall and slim.|她又高又苗條。
    used|adj.|二手的；用過的|He bought a used car.|他買了一輛二手車。
    wild|adj.|野生的|We saw wild monkeys in the mountains.|我們在山上看到野生的猴子。
    official|adj./n.|官方的；正式的|Check the official website first.|先看一下官方網站。
    social|adj.|社會的；社交的|Humans are social animals.|人是社會性的動物。
    well-known|adj.|有名的；眾所皆知的|This is a well-known restaurant.|這是一家有名的餐廳。
    super|adj./adv.|超棒的；超級|My little sister is super smart.|我妹妹超級聰明。
    tough|adj.|困難的；堅韌的|It was a tough question.|那是個很難的問題。|※字尾 gh 唸 f
    mad|adj.|生氣的；瘋狂的|Are you mad at me?|你在生我的氣嗎？
    useless|adj.|沒有用的|This old map is useless.|這張舊地圖沒有用了。
    unlucky|adj.|倒楣的|I was so unlucky today.|我今天真倒楣。
    awful|adj.|糟透的|The weather was awful all week.|整個星期天氣都糟透了。
    drunk|adj.|喝醉的|Never drive when you are drunk.|喝醉了絕對不要開車。
    yummy|adj.|好吃的（口語）|These cookies are yummy.|這些餅乾真好吃。
  `)),
];

export const ORANGE_BANK_3: Unit[] = [
  deck('en.orange.bank.food3', '🍛', '麵粉、點心與飲料', LIFE, enList(`
    cream|n.|鮮奶油；乳霜|I'd like some cream in my coffee.|我的咖啡想加一點鮮奶油。
    ice cream|n.|冰淇淋|This shop sells mango ice cream.|這家店賣芒果冰淇淋。
    curry|n.|咖哩|This curry is too hot for me.|這個咖哩對我來說太辣了。
    flour|n.|麵粉|Mix the flour with two eggs.|把麵粉和兩顆蛋拌在一起。|※和 flower 聽起來一樣
    spaghetti|n.|義大利麵（細長的）|The children had spaghetti for dinner.|孩子們晚餐吃了義大利麵。
    dumpling|n.|餃子；水餃|We made dumplings on New Year's Eve.|除夕那天我們包了餃子。
    burger|n.|漢堡|One burger and a salad, please.|請給我一個漢堡和一份沙拉。
    bun|n.|小圓麵包；包子|She bought six buns at the bakery.|她在麵包店買了六個小圓麵包。
    biscuit|n.|餅乾（英式）；比司吉（美式）|Would you like a biscuit with your tea?|要不要配茶吃塊餅乾？|※ui 只唸短音的 i，字尾和 it 押韻
    loaf|n.|（麵包）一條|He bought a loaf of bread.|他買了一條麵包。|※複數 loaves
    slice|n./v.|一片；切片|Can I have another slice of pizza?|我可以再吃一片披薩嗎？
    pudding|n.|布丁|My favorite dessert is pudding.|我最喜歡的甜點是布丁。
    pickle|n.|醃黃瓜；醃菜|No pickles in my sandwich, please.|我的三明治請不要加酸黃瓜。
    chips|n.|洋芋片（美式）；薯條（英式）|We ate chips while watching TV.|我們邊看電視邊吃洋芋片。
    gum|n.|口香糖；牙齦|Don't throw your gum on the street.|不要把口香糖丟在街上。
    guava|n.|芭樂|Guavas are cheap in Taiwan.|芭樂在台灣很便宜。
    tangerine|n.|橘子|She peeled a tangerine for me.|她幫我剝了一顆橘子。
    soda|n.|汽水|I'll have a soda with ice.|我要一杯加冰的汽水。
    milkshake|n.|奶昔|He ordered a chocolate milkshake.|他點了一杯巧克力奶昔。
    alcohol|n.|酒精；酒|I don't drink alcohol.|我不喝酒。
    supper|n.|晚餐；宵夜|We had a light supper at home.|我們在家簡單吃了晚餐。
    teapot|n.|茶壺|The teapot is full of hot tea.|茶壺裡裝滿熱茶。
    packet|n.|小包；小袋|Add one packet of sugar.|加一小包糖。
    powder|n.|粉；粉末|Add some chili powder to the soup.|在湯裡加一點辣椒粉。
    cigarette|n.|香菸|He smoked his last cigarette in May.|他五月抽了最後一根菸。
    rotten|adj.|腐爛的；壞掉的|The eggs were rotten.|那些蛋壞掉了。
  `)),
  deck('en.orange.bank.home4', '🧺', '家裡與穿著', LIFE, enList(`
    bath|n.|洗澡；泡澡|I take a hot bath every night.|我每天晚上都泡熱水澡。
    tub|n.|浴缸|The baby is playing in the tub.|寶寶在浴缸裡玩。
    bell|n.|鈴；鐘|The school bell rings at eight.|學校的鐘八點響。
    bookcase|n.|書櫃|The bookcase is full of old books.|書櫃裡放滿舊書。
    cushion|n.|靠墊；坐墊|Put a cushion behind your back.|背後放個靠墊吧。
    mat|n.|墊子|Wipe your feet on the mat.|在墊子上把腳擦一擦。
    frame|n.|框；相框|The photo is in a wooden frame.|照片放在木製相框裡。
    handkerchief|n.|手帕|He always carries a clean handkerchief.|他總是隨身帶著乾淨的手帕。|※d 不發音
    lantern|n.|燈籠；提燈|The children carried paper lanterns.|孩子們提著紙燈籠。
    magnet|n.|磁鐵|The magnet on the fridge is from Korea.|冰箱上的磁鐵是從韓國買回來的。
    diary|n.|日記|I write in my diary every night.|我每天晚上寫日記。
    kite|n.|風箏|It's a good day to fly a kite.|今天很適合放風箏。
    kit|n.|工具組；整套用品|There is a sewing kit in the drawer.|抽屜裡有針線包。
    bin|n.|垃圾桶；箱子|The bin under the desk is full.|書桌下的垃圾桶滿了。
    tank|n.|水箱；油箱|The fish tank needs fresh water.|魚缸需要換乾淨的水。
    blouse|n.|女用襯衫|She wore a white blouse and a black skirt.|她穿了白襯衫和黑裙子。
    T-shirt|n.|T恤|He bought a black T-shirt at the concert.|他在演唱會買了一件黑色T恤。
    shorts|n.|短褲|He wears shorts all year.|他一年四季都穿短褲。
    trousers|n.|長褲（英式）|He spilled coffee on his trousers.|他把咖啡灑在長褲上。|※美式說 pants
    swimsuit|n.|泳衣|Don't forget your swimsuit.|別忘了帶泳衣。
    fur|n.|毛皮；（動物的）毛|My cat has soft gray fur.|我的貓有柔軟的灰色毛。
    clothing|n.|衣物（總稱）|Bring warm clothing for the trip.|旅行要帶保暖的衣物。|※不可數，不說 a clothing
    haircut|n.|剪髮；髮型|You need a haircut.|你該剪頭髮了。
    lotion|n.|乳液|Put some lotion on your hands.|在手上擦點乳液。
    jewel|n.|寶石|The crown is covered with jewels.|王冠上鑲滿寶石。
    crown|n.|王冠|The king wore a gold crown.|國王戴著金色的王冠。
    diamond|n.|鑽石|Diamonds are harder than any other stone.|鑽石比其他任何石頭都硬。
    telephone|n.|電話|The telephone rang during dinner.|吃晚餐時電話響了。
    camera|n.|相機|My camera is out of battery.|我的相機沒電了。
    disk|n.|磁碟；圓盤|The file is on the hard disk.|檔案在硬碟裡。
    housework|n.|家事|We share the housework.|我們一起分擔家事。|※不可數，沒有複數
  `)),
  deck('en.orange.bank.things3', '🧲', '材料與各種東西', LIFE, enList(`
    iron|n.|鐵；熨斗|The old bridge is made of iron.|那座老橋是鐵做的。|※唸起來像 I-ern，r 的位置和拼字不同
    coal|n.|煤|They used coal to heat the house.|他們以前用煤來暖房子。
    brick|n.|磚塊|The house is made of brick.|那棟房子是磚造的。
    rubber|n.|橡膠|The ball is made of rubber.|這顆球是橡膠做的。
    marble|n.|大理石；彈珠|The floor is white marble.|地板是白色大理石。
    dust|n.|灰塵|There is dust on the books.|書上有灰塵。
    bubble|n.|泡泡|The children are blowing bubbles.|孩子們在吹泡泡。
    arrow|n.|箭頭；箭|Follow the arrows to the exit.|跟著箭頭走到出口。
    pole|n.|桿子；（南、北）極|The flag is at the top of the pole.|旗子在旗桿頂端。
    wire|n.|電線；金屬線|Don't touch that wire.|不要碰那條電線。
    bunch|n.|一束；一串|She bought a bunch of flowers.|她買了一束花。
    strip|n.|長條|Cut the paper into strips.|把紙剪成長條。
    chain|n.|鏈子；連鎖店|The dog is on a chain.|狗用鏈子拴著。
    tin|n.|錫；罐頭（英式）|Keep the cookies in a tin box.|把餅乾放在鐵盒裡。
    blade|n.|刀片；刀刃|The blade of this knife is broken.|這把刀的刀刃斷了。
    gun|n.|槍|The guard carries a gun.|警衛帶著槍。
    bomb|n.|炸彈|They found an old bomb on the beach.|他們在海灘上發現一顆舊炸彈。|※字尾的 b 不發音
    bullet|n.|子彈|The bullet hit the wall.|子彈打中牆壁。
    poison|n.|毒藥；毒|Keep the poison away from children.|把毒藥放在小孩拿不到的地方。
    treasure|n.|寶藏|They looked for treasure on the island.|他們在島上尋寶。
    motor|n.|馬達|This toy car has a small motor inside.|這台玩具車裡有一個小馬達。
    scale|n.|磅秤；規模|Step on the scale, please.|請站上體重計。
    alarm|n.|鬧鐘；警報|I set my alarm for six.|我把鬧鐘設在六點。
    bar|n.|酒吧；條狀物|He ate a bar of chocolate.|他吃了一條巧克力。
    cell|n.|細胞；牢房|Our body is made of cells.|我們的身體由細胞組成。
    log|n.|原木；日誌|They sat on a log by the fire.|他們坐在營火旁的原木上。
  `)),
  deck('en.orange.bank.city3', '🎡', '城市、旅行與度量衡', TOWN, enList(`
    cafe|n.|咖啡館|Let's meet at the cafe on the corner.|我們在轉角的咖啡館見吧。|※也寫成 café
    cinema|n.|電影院（英式）|There is a new cinema near my office.|我公司附近有一家新的電影院。
    pub|n.|酒館|They watched the game at a pub.|他們在酒館看比賽。
    club|n.|社團；俱樂部|I joined the photography club.|我加入了攝影社。
    drugstore|n.|藥妝店（美式）|You can buy tissues at the drugstore.|藥妝店買得到面紙。
    camp|n./v.|營地；露營|We camped by the lake last weekend.|我們上週末在湖邊露營。
    countryside|n.|鄉下；鄉間|They moved to the countryside last year.|他們去年搬到鄉下。
    district|n.|區；行政區|This is the oldest district in the city.|這是城裡最古老的一區。
    border|n.|邊界；國界|We crossed the border by train.|我們搭火車越過邊界。
    trail|n.|步道；小徑|The trail goes around the lake.|這條步道環繞湖泊。
    railroad|n.|鐵路（美式）|The railroad runs along the coast.|鐵路沿著海岸走。
    zone|n.|地帶；區域|This is a no-parking zone.|這裡是禁止停車區。
    mile|n.|英里|The nearest gas station is five miles away.|最近的加油站在五英里外。|※一英里約 1.6 公里
    centimeter|n.|公分|The desk is ninety centimeters wide.|這張桌子寬九十公分。
    kilogram|n.|公斤|The box weighs ten kilograms.|這個箱子重十公斤。
    gram|n.|公克|Add fifty grams of sugar.|加五十公克的糖。
    pound|n.|磅；英鎊|I lost five pounds last month.|我上個月瘦了五磅。|※一磅約 0.45 公斤
    ton|n.|噸|The truck carries two tons of sand.|這輛卡車載了兩噸沙子。|※美國的一噸約 907 公斤；公噸（1,000 公斤）是 metric ton
    dollar|n.|美元；元|This magazine costs five dollars.|這本雜誌五美元。
    cent|n.|分（一元的百分之一）|The candy costs fifty cents.|這顆糖果五十分錢。
    parking|n.|停車；停車位|Parking costs two dollars an hour.|停車一小時兩美元。
    shopping|n.|購物|I do my shopping on weekends.|我都在週末買東西。
    hall|n.|大廳；走廊|The concert is in the main hall.|音樂會在大廳舉行。
    bay|n.|海灣|The boats are in the bay.|船停在海灣裡。
    poster|n.|海報|He has movie posters on his wall.|他牆上貼著電影海報。
    journey|n.|旅程|The journey takes about six hours.|這趟路程大約要六小時。
    fireworks|n.|煙火|We watched the fireworks from the bridge.|我們在橋上看煙火。
  `)),
  deck('en.orange.bank.school3', '✏️', '讀書、寫字與學習', BODY, enList(`
    English|n.|英文|She speaks English at work.|她工作時說英文。
    reading|n.|閱讀|Reading is my favorite hobby.|閱讀是我最喜歡的嗜好。
    writing|n.|寫作；字跡|His writing is easy to read.|他的字很好讀。
    learning|n.|學習|Learning to drive was not easy for me.|對我來說，學開車並不容易。
    meaning|n.|意思；意義|What is the meaning of this word?|這個字是什麼意思？
    mark|n./v.|記號；分數；標記|Put a mark next to your name.|在你的名字旁邊做個記號。
    underline|v.|畫底線|Underline the words you don't know.|把不認識的字畫底線。
    chapter|n.|章；章節|Please read chapter three tonight.|請在今晚讀完第三章。
    dialogue|n.|對話|Listen to the dialogue twice.|把對話聽兩遍。
    pronunciation|n.|發音|Her pronunciation is very clear.|她的發音很清楚。|※中間拼 nun；動詞 pronounce 拼 noun
    accent|n.|口音|He speaks with a British accent.|他說話帶著英國口音。
    phrase|n.|片語；詞組|I learn five new phrases a day.|我每天學五個新片語。
    crayon|n.|蠟筆|The boy drew a house with crayons.|小男孩用蠟筆畫了一棟房子。
    drawing|n.|圖畫；素描|Her drawing won first prize.|她的畫得了第一名。
    sticker|n.|貼紙|The teacher gave him a star sticker.|老師給了他一張星星貼紙。
    title|n.|標題；頭銜|What is the title of the book?|這本書的書名是什麼？
    graduation|n.|畢業|We took photos at our graduation.|我們在畢業典禮上拍照。
    sixth|num.|第六的|Our room is on the sixth floor.|我們的房間在六樓。
    seventh|num.|第七的|July is the seventh month.|七月是第七個月。
    eighth|num.|第八的|My office is on the eighth floor.|我的辦公室在八樓。|※只有一個 t，字尾拼 hth
    tenth|num.|第十的|Today is their tenth anniversary.|今天是他們結婚十週年。
    code|n.|密碼；代碼；程式碼|What is the door code?|門的密碼是多少？
    junior|adj.|年紀較輕的；資淺的|He goes to junior high school.|他念國中。
    sum|n.|總和；金額|The sum of two and three is five.|二加三的總和是五。
    width|n.|寬度|Measure the width of the door.|量一下門的寬度。
    angle|n.|角度|Take the photo from another angle.|換個角度拍照。
    index|n.|索引；指數|Look up the word in the index.|在索引裡查這個字。
    passage|n.|（文章）段落；通道|Read the passage and answer the questions.|閱讀文章後回答問題。
  `)),
  deck('en.orange.bank.body3', '🩹', '外表、身體不舒服', BODY, enList(`
    beauty|n.|美；美麗|The island is famous for its beauty.|這座島以美景聞名。
    appearance|n.|外表；出現|Don't judge people by their appearance.|不要以貌取人。
    blonde|adj.|金髮的|The blonde girl is my classmate.|那個金髮女孩是我同學。
    curly|adj.|捲的|My son has curly brown hair.|我兒子有一頭棕色捲髮。
    skinny|adj.|很瘦的；皮包骨的|He was a skinny boy.|他以前是個瘦巴巴的男孩。
    slender|adj.|纖細的|She has long, slender fingers.|她的手指又細又長。
    overweight|adj.|過重的|The doctor says I'm overweight.|醫生說我過重。
    pale|adj.|蒼白的；淡色的|You look pale. Are you okay?|你臉色蒼白，還好嗎？
    sore|adj.|痠痛的|My legs are sore after the hike.|健行之後，我的腿很痠。
    injured|adj.|受傷的|Two players were injured in the game.|比賽中有兩名球員受傷。
    wound|n.|傷口|Clean the wound with water.|用水清洗傷口。|※拼法和 wind（纏繞）的過去式一樣，但唸法不同
    toothache|n.|牙痛|I couldn't sleep because of a toothache.|我因為牙痛睡不著。
    sickness|n.|生病；噁心|He missed school because of sickness.|他因為生病沒去上學。
    cancer|n.|癌症|My grandfather died of cancer.|我爺爺死於癌症。
    drug|n.|藥物；毒品|This drug may make you sleepy.|這種藥可能會讓你想睡。
    smoking|n.|抽菸|There is no smoking in this building.|本大樓禁止抽菸。
    X-ray|n.|X光|The doctor looked at my X-ray.|醫生看了我的X光片。
    hip|n.|臀部；髖部|She stood with her hands on her hips.|她雙手叉腰站著。
    liver|n.|肝臟|Too much alcohol hurts the liver.|喝太多酒會傷肝。
    nerve|n.|神經；膽量|The dentist checked the nerve.|牙醫檢查了神經。
    pulse|n.|脈搏|Put two fingers here to feel your pulse.|把兩根手指放在這裡，就能摸到脈搏。
    sight|n.|視力；景象|He lost his sight in an accident.|他在意外中失去了視力。
    hearing|n.|聽力|My grandmother's hearing is poor.|我奶奶的聽力不好。
    sense|n.|感覺；道理|That doesn't make sense.|那沒有道理。
    deeply|adv.|深深地|She was deeply touched.|她深受感動。
    stroke|n.|中風；（划水、筆畫的）一劃|My uncle had a stroke last year.|我叔叔去年中風了。
  `)),
  deck('en.orange.bank.verbs4', '🤹', '生活常用動詞 ②', ACTION, enList(`
    act|v.|行動；演出|We must act quickly.|我們必須趕快行動。
    fill|v.|裝滿；填|Please fill this bottle with hot water.|請把這個瓶子裝滿熱水。
    fit|v.|合身；適合|This jacket doesn't fit me.|這件外套我穿不合身。
    pass|v.|遞；經過；及格|Could you pass me the salt?|可以把鹽遞給我嗎？
    press|v.|按；壓|Press the green button.|按綠色的按鈕。
    serve|v.|端上；服務|Dinner is served at seven.|晚餐七點供應。
    search|v./n.|搜尋；尋找|I searched everywhere for my ring.|我到處找我的戒指。
    shut|v.|關上|Please shut the window.|請把窗戶關上。|※過去式也是 shut
    support|v./n.|支持；支撐|My family always supports me.|我的家人總是支持我。
    trust|v./n.|信任|You can trust him.|你可以信任他。
    prefer|v.|比較喜歡|I prefer tea to coffee.|比起咖啡，我比較喜歡茶。|※prefer A to B，用 to 不用 than
    behave|v.|表現；守規矩|The children behaved well.|孩子們表現很乖。
    admit|v.|承認|He admitted that he was wrong.|他承認自己錯了。
    wonder|v.|想知道；納悶|I wonder where she is.|我想知道她在哪裡。
    chat|v./n.|聊天|We chatted over coffee.|我們邊喝咖啡邊聊天。
    pack|v.|打包；收拾|Have you packed your bags?|你行李收拾好了嗎？
    bathe|v.|洗澡；給…洗澡|She bathes her dog every week.|她每週幫狗洗澡。|※名詞是 bath
    beg|v.|乞求；懇求|He begged his mother for a bike.|他求媽媽買腳踏車給他。
    bet|v.|打賭；敢說|I bet she will be late.|我敢說她會遲到。
    dare|v.|敢|I don't dare to tell him.|我不敢告訴他。
    dislike|v.|不喜歡|My father dislikes loud music.|我爸爸不喜歡吵鬧的音樂。
    drown|v.|溺水|He almost drowned in the river.|他差點在河裡溺水。
    fetch|v.|去拿來|Fetch me a towel, please.|請去幫我拿條毛巾。
    annoy|v.|惹惱；使煩躁|His questions annoyed me.|他的問題讓我很煩。
    amaze|v.|使驚奇|Her voice amazed everyone.|她的歌聲讓大家驚嘆。
    spin|v.|旋轉|The wheel spins very fast.|輪子轉得很快。|※過去式 spun
    dip|v.|沾；浸一下|Dip the bread in the soup.|把麵包沾湯吃。
    swear|v.|發誓；罵髒話|I swear I didn't do it.|我發誓不是我做的。|※過去式 swore
    punch|v.|用拳頭打；打孔|He punched the bag again and again.|他一次又一次地打沙包。
    pollute|v.|污染|Factories polluted the river.|工廠污染了河流。
    flash|v./n.|閃爍；閃光|The light flashed twice.|燈閃了兩下。
    get rid of|phr.|丟掉；擺脫|It's time to get rid of these old shoes.|該丟掉這些舊鞋了。
  `)),
  deck('en.orange.bank.family3', '👨‍👩‍👧', '家人、朋友與身邊的人', PEOPLE2, enList(`
    mom|n.|媽媽|I call my mom every weekend.|我每個週末都打電話給媽媽。
    dad|n.|爸爸|My dad cooks on Sundays.|我爸爸星期天會做菜。
    grandparents|n.|祖父母；外祖父母|My grandparents live in the mountains.|我的祖父母住在山上。
    grandson|n.|孫子；外孫|He took his grandson to the zoo.|他帶孫子去動物園。
    granddaughter|n.|孫女；外孫女|Her granddaughter is six years old.|她的孫女六歲。
    boyfriend|n.|男朋友|She introduced her boyfriend to us.|她向我們介紹她的男朋友。
    girlfriend|n.|女朋友|He bought flowers for his girlfriend.|他買花送給女朋友。
    bride|n.|新娘|The bride wore a long white dress.|新娘穿著白色長禮服。
    housewife|n.|家庭主婦|My aunt is a housewife.|我阿姨是家庭主婦。
    foreigner|n.|外國人|Many foreigners visit this night market.|很多外國人來逛這個夜市。
    lover|n.|愛好者；情人|He is a coffee lover.|他是咖啡愛好者。
    actress|n.|女演員|The actress smiled for the camera.|女演員對著鏡頭微笑。
    dancer|n.|舞者|She wants to be a dancer.|她想當舞者。
    swimmer|n.|游泳的人；游泳選手|My brother is a good swimmer.|我哥哥很會游泳。
    cleaner|n.|清潔人員|The cleaner comes every Monday.|清潔人員每週一會來。
    baker|n.|麵包師傅|The baker gets up at four.|麵包師傅四點起床。
    barber|n.|（男士）理髮師|The barber cut my hair too short.|理髮師把我的頭髮剪得太短了。
    hairdresser|n.|美髮師|My hairdresser is very friendly.|我的美髮師很親切。
    gardener|n.|園丁|The gardener is watering the flowers.|園丁正在澆花。
    fisherman|n.|漁夫|The fisherman went out to sea early.|漁夫一大早就出海了。
    businessman|n.|商人；生意人|His father is a businessman.|他父親是商人。
    villager|n.|村民|The villagers grow rice and tea.|村民們種稻米和茶。
    leader|n.|領導者；領隊|She is the leader of our team.|她是我們隊的領隊。
    officer|n.|官員；軍官；警員|The officer checked my passport.|官員檢查了我的護照。
    police|n.|警察；警方|Call the police!|快報警！|※當複數用：The police are here.
    magician|n.|魔術師|The magician pulled a rabbit from his hat.|魔術師從帽子裡變出一隻兔子。
    hunter|n.|獵人|The hunter followed the tracks in the snow.|獵人跟著雪地上的足跡走。
    vet|n.|獸醫|I took my dog to the vet.|我帶狗去看獸醫。
  `)),
  deck('en.orange.bank.mood3', '💗', '心情與想法', PEOPLE2, enList(`
    anger|n.|憤怒|Her face was red with anger.|她氣得滿臉通紅。
    happiness|n.|幸福；快樂|Money can't buy happiness.|錢買不到幸福。
    sadness|n.|悲傷|There was sadness in his eyes.|他的眼裡帶著悲傷。
    pleasure|n.|愉快；榮幸|It was a pleasure to meet you.|很榮幸認識您。
    surprise|n./v.|驚喜；使驚訝|What a nice surprise!|真是個驚喜！|※拼字別漏了第一個 r
    shock|n./v.|震驚；使震驚|The news was a shock to everyone.|這個消息讓大家都很震驚。
    shame|n.|可惜的事；羞恥|What a shame!|真可惜！
    ashamed|adj.|感到羞愧的|He was ashamed of his mistake.|他為自己的錯誤感到羞愧。
    awkward|adj.|尷尬的；笨拙的|There was an awkward silence.|現場一陣尷尬的沉默。
    annoying|adj.|煩人的|That noise is really annoying.|那個噪音真的很煩。
    depressed|adj.|沮喪的；憂鬱的|She felt depressed after the exam.|考完試，她覺得很沮喪。
    guilty|adj.|內疚的；有罪的|I feel guilty about being late.|我為遲到感到內疚。|※u 不發音
    scare|v.|嚇；使害怕|You scared me!|你嚇到我了！
    frighten|v.|使害怕；嚇壞|The loud noise frightened the baby.|巨大的聲響嚇到了寶寶。|※gh 不發音
    scream|v.|尖叫|She screamed when she saw the snake.|她看到蛇就尖叫起來。
    cheer|v.|歡呼；加油|The fans cheered for their team.|球迷為自己的隊伍歡呼。
    laughter|n.|笑聲|I heard laughter from the next room.|我聽見隔壁房間傳來笑聲。|※gh 唸 f
    tears|n.|眼淚|Tears ran down her face.|眼淚從她臉上流下來。|※和動詞 tear（撕）的唸法不同
    breath|n.|呼吸；一口氣|Take a deep breath.|深呼吸一下。|※動詞是 breathe
    humor|n.|幽默|He has a good sense of humor.|他很有幽默感。
    honesty|n.|誠實|His honesty surprised everyone.|他的誠實讓大家很意外。|※h 不發音
    mind|n./v.|頭腦；介意|Do you mind if I sit here?|你介意我坐在這裡嗎？
    soul|n.|靈魂|Music is good for the soul.|音樂對心靈有益。|※和 sole 聽起來一樣
    spirit|n.|精神；心靈|The team has a great fighting spirit.|這支隊伍很有鬥志。
    silence|n.|沉默；安靜|They walked home in silence.|他們默默地走回家。
    romantic|adj.|浪漫的|It was a romantic dinner.|那是一頓浪漫的晚餐。
    lively|adj.|熱鬧的；活潑的|The market is lively in the morning.|早上的市場很熱鬧。|※字尾雖然是 ly，但是形容詞
    sincere|adj.|真誠的|Please accept my sincere thanks.|請接受我誠摯的謝意。
    dishonest|adj.|不誠實的|It's dishonest to hide the truth.|隱瞞真相是不誠實的。
    hard-working|adj.|勤奮的|Our new cook is honest and hard-working.|我們的新廚師誠實又勤奮。
    unfriendly|adj.|不友善的|The clerk was a little unfriendly.|店員有點不友善。
    envy|v./n.|羨慕；嫉妒|I envy your long vacation.|真羨慕你放長假。
  `)),
  deck('en.orange.bank.sport2', '🏈', '比賽、音樂與玩樂', NATURE2, enList(`
    sport|n.|運動|What sport do you play?|你做什麼運動？
    football|n.|美式足球（美式）；足球（英式）|They play football after school.|他們放學後踢足球。
    bowling|n.|保齡球|We went bowling last Friday.|我們上週五去打保齡球。
    surf|v.|衝浪；上網|He learned to surf in Hawaii.|他在夏威夷學會衝浪。
    surfing|n.|衝浪運動|Surfing is popular here in summer.|夏天這裡很流行衝浪。
    ski|v./n.|滑雪|Can you ski?|你會滑雪嗎？
    skate|v.|溜冰|The children are skating on the ice.|孩子們在冰上溜冰。
    hike|v./n.|健行|We hiked for three hours.|我們健行了三小時。
    dancing|n.|跳舞|She is good at dancing.|她很會跳舞。
    race|n.|賽跑；種族|Who won the race?|誰贏了賽跑？
    beat|v.|打敗；打|Our team beat them by two points.|我們隊以兩分擊敗他們。|※過去式也是 beat，過去分詞 beaten
    loser|n.|輸家|The loser buys lunch.|輸的人請吃午餐。|※和 lose 一樣只有一個 o
    league|n.|聯盟|He plays in a local league.|他在地方聯盟打球。
    championship|n.|錦標賽；冠軍|Our school won the championship.|我們學校贏得了冠軍。
    flute|n.|長笛|She plays the flute in a band.|她在樂團裡吹長笛。
    jazz|n.|爵士樂|This place plays soft jazz at night.|這家店晚上播放輕柔的爵士樂。
    pop|n.|流行音樂|She listens to Korean pop every day.|她每天聽韓國流行音樂。
    opera|n.|歌劇|They have two tickets for the opera.|他們有兩張歌劇的票。
    musical|n./adj.|音樂劇；音樂的|The musical lasted three hours.|那齣音樂劇演了三小時。
    rhythm|n.|節奏|Clap your hands to the rhythm.|跟著節奏拍手。
    pianist|n.|鋼琴家|The pianist played for two hours.|鋼琴家彈了兩個小時。
    whistle|n./v.|哨子；吹口哨|The coach blew his whistle.|教練吹了哨子。|※t 不發音
    album|n.|專輯；相簿|Their new album comes out in June.|他們的新專輯六月發行。
    comedy|n.|喜劇|I like comedies more than sad movies.|比起悲傷的電影，我更喜歡喜劇。
    riddle|n.|謎語|Can you solve this riddle?|你能解開這個謎語嗎？
    trick|n.|戲法；詭計|He showed us a card trick.|他表演了一個紙牌戲法給我們看。
    adventure|n.|冒險|The book is about a boy's adventures.|這本書講的是一個男孩的冒險。
  `)),
  deck('en.orange.bank.animals3', '🐼', '動物 ③', NATURE2, enList(`
    animal|n.|動物|You can't touch the animals here.|這裡的動物不可以摸。
    panda|n.|貓熊|The panda is eating bamboo.|貓熊正在吃竹子。
    koala|n.|無尾熊|Koalas sleep about twenty hours a day.|無尾熊一天大約睡二十個小時。
    hippo|n.|河馬|The hippo stayed in the water all day.|河馬整天都待在水裡。
    donkey|n.|驢子|The donkey carried our bags up the hill.|驢子把我們的行李馱上山。
    rooster|n.|公雞|The rooster wakes us up every morning.|公雞每天早上把我們叫醒。
    rat|n.|（大隻的）老鼠|A rat ran under the house.|一隻大老鼠跑到房子底下。
    snail|n.|蝸牛|Snails come out after the rain.|下雨後蝸牛就會跑出來。
    cockroach|n.|蟑螂|There was a cockroach in the kitchen.|廚房裡有一隻蟑螂。
    dragon|n.|龍|Dragons appear in many old stories.|龍出現在許多古老的故事裡。
    dinosaur|n.|恐龍|My son loves dinosaurs.|我兒子很愛恐龍。
    wildlife|n.|野生動物|The park protects local wildlife.|公園保護當地的野生動物。|※不可數
    creature|n.|生物|Strange creatures live in the deep sea.|深海裡住著奇怪的生物。
    bark|v.|吠叫|The dog barks at strangers.|那隻狗會對陌生人叫。
    roar|v.|吼叫|We heard a lion roar.|我們聽到獅子吼叫。
    hunting|n.|打獵|Hunting is not allowed here.|這裡禁止打獵。
  `)),
  deck('en.orange.bank.nature4', '🌊', '季節、森林與宇宙', NATURE2, enList(`
    autumn|n.|秋天（英式）|Autumn is the best time to visit.|秋天是最適合來玩的季節。|※美式多說 fall；字尾的 n 不發音
    dawn|n.|黎明|We left at dawn.|我們天一亮就出發了。
    heat|n./v.|熱；加熱|I can't sleep in this heat.|這麼熱，我睡不著。
    icy|adj.|結冰的；冰冷的|Drive slowly on icy roads.|在結冰的路上要開慢一點。
    stormy|adj.|暴風雨的|It was a dark and stormy night.|那是個漆黑又風雨交加的夜晚。
    steam|n.|蒸氣|Steam rose from the hot soup.|熱湯冒出蒸氣。
    shade|n.|陰涼處；樹蔭|Let's sit in the shade.|我們坐在陰涼的地方吧。
    smog|n.|霧霾|The smog is bad today.|今天霧霾很嚴重。
    flame|n.|火焰|The flame went out in the wind.|火焰被風吹熄了。
    tide|n.|潮水|The tide is coming in.|開始漲潮了。
    stream|n.|小溪|The boys are playing in the stream.|男孩們在小溪裡玩。
    woods|n.|樹林|They took a walk in the woods.|他們在樹林裡散步。
    snowman|n.|雪人|We made a big snowman.|我們堆了一個大雪人。
    oxygen|n.|氧氣|Plants give us oxygen.|植物給我們氧氣。
    continent|n.|洲；大陸|Asia is the largest continent.|亞洲是最大的洲。
    universe|n.|宇宙|The universe is full of stars.|宇宙充滿星星。
    rocket|n.|火箭|The rocket went into space.|火箭飛上了太空。
  `)),
];
