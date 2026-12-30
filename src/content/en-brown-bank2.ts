// 英文棕色證書單字庫 ②：多益基礎動詞、形容詞、副詞，以及人物、想法、社會與事物。
import type { Unit } from '../core/types';
import { deck, enList } from './dsl';

const CORE = '多益基礎字';
const PHOTO = 'Part 1 照片描述';
const LIFE = '旅行與生活';

export const BROWN_BANK_2: Unit[] = [
  deck('en.brown.bank.verbs2', '🏃', '多益基礎動詞 ①：發生與變化', CORE, enList(`
    avoid|v.|避免；避開|Leave early to avoid the traffic.|早點出發，避開塞車。|※後面的動詞加 -ing：avoid driving
    appear|v.|出現；似乎|A message appeared on the screen.|螢幕上出現一則訊息。
    disappear|v.|消失|The stain disappeared after one wash.|洗一次污漬就不見了。|※一個 s、兩個 p
    belong|v.|屬於|Does this coat belong to you?|這件外套是你的嗎？|※belong to＋人，不用進行式
    contain|v.|含有；包含|This snack contains nuts.|這款零食含有堅果。
    continue|v.|繼續|Sales continued to rise in May.|五月的銷售持續上升。
    exist|v.|存在|That company no longer exists.|那家公司已經不存在了。
    cause|v./n.|造成；原因|Heavy rain caused the delay.|大雨造成了延誤。
    damage|v./n.|損壞；損害|Water damaged the wooden floor.|水把木地板泡壞了。|※當「損害」時不可數
    destroy|v.|摧毀|The fire destroyed the old factory.|大火燒毀了舊工廠。
    melt|v.|融化|The snow will melt by noon.|雪中午前就會融化。
    remain|v.|保持；仍然是|Please remain seated until the bus stops.|車子停妥前請留在座位上。
    vary|v.|不同；變化|Prices vary from store to store.|每家店的價格不一樣。
    spread|v.|散布；塗抹|News of the sale spread quickly.|特賣的消息很快傳開。|※過去式也是 spread
    flow|v./n.|流動|The river flows into the sea.|這條河流入大海。
    float|v.|漂浮|Leaves are floating on the water.|樹葉漂在水面上。
    shine|v.|發光；照耀|The sun is shining today.|今天陽光普照。|※過去式 shone
    lower|v.|降低|We lowered our prices last week.|我們上週調降了價格。
    force|v./n.|強迫；力量|The storm forced the airport to close.|暴風雨迫使機場關閉。
    suffer|v.|受苦；遭受|Many shops suffered from the road work.|很多店家受到道路施工的影響。|※suffer from＋原因
    survive|v.|存活；撐過|Only a few plants survived the winter.|只有幾株植物撐過冬天。
    heal|v.|痊癒|The cut will heal in a few days.|傷口幾天就會好。
    tend|v.|傾向；往往會|Customers tend to shop on weekends.|客人往往在週末購物。|※tend to＋原形動詞
    differ|v.|不同；有差異|The two models differ in size.|這兩款的尺寸不同。
  `)),
  deck('en.brown.bank.verbs3', '💭', '多益基礎動詞 ②：想法與溝通', CORE, enList(`
    communicate|v.|溝通|We communicate mostly by email.|我們大多用電子郵件溝通。
    compare|v.|比較|Compare the prices before you buy.|買之前先比較價格。
    convince|v.|說服；使相信|She convinced her boss to try the plan.|她說服老闆試試這個計畫。
    criticize|v.|批評|He never criticizes his staff in public.|他從不在大家面前批評員工。
    blame|v.|怪罪|Don't blame yourself for the mistake.|別為了這個錯誤怪自己。
    admire|v.|欣賞；欽佩|Guests stopped to admire the garden.|客人停下來欣賞花園。
    respect|v./n.|尊敬；尊重|The staff respect their manager.|員工很尊敬他們的經理。
    doubt|v./n.|懷疑|I doubt the shop is still open.|我想那家店應該已經關了。|※b 不發音
    imagine|v.|想像|Imagine working in an office by the sea.|想像一下在海邊的辦公室上班。
    intend|v.|打算|We intend to open a second store.|我們打算開第二家店。
    realize|v.|意識到；發覺|I didn't realize it was so late.|我沒發覺已經這麼晚了。
    recognize|v.|認出；認可|I didn't recognize you with short hair.|你剪短髮我認不出來。
    suspect|v./n.|懷疑（可能是）；嫌犯|We suspect the battery is the problem.|我們懷疑是電池的問題。|※doubt 是「不相信」，suspect 是「覺得很可能是」；動詞重音在後 susPECT，名詞（嫌犯）重音在前 SUSpect
    pretend|v.|假裝|He pretended to be busy.|他假裝很忙。
    worry|v./n.|擔心|Don't worry about the cost.|別擔心費用。
    react|v.|反應|How did the client react to the news?|客戶聽到消息有什麼反應？
    impress|v.|使印象深刻|Her speech impressed everyone.|她的演講讓大家印象深刻。
    inspire|v.|激勵；啟發|His story inspired many young people.|他的故事激勵了許多年輕人。
    influence|v./n.|影響|Reviews influence what people buy.|評論會影響大家買什麼。
    satisfy|v.|使滿意；滿足|We work hard to satisfy our customers.|我們努力讓客人滿意。
    offend|v.|冒犯|I hope I didn't offend you.|希望我沒有冒犯到你。
    reveal|v.|透露；揭曉|The company will reveal the design tomorrow.|公司明天會揭曉新設計。
    translate|v.|翻譯|Can you translate this letter into English?|你可以把這封信翻成英文嗎？
    prove|v.|證明|The test proved that the device is safe.|測試證明這個裝置是安全的。
    yell|v.|大叫|You don't have to yell. I can hear you.|不用大叫，我聽得到。
  `)),
  deck('en.brown.bank.verbs4', '🛠️', '多益基礎動詞 ③：做事與行動', CORE, enList(`
    collect|v.|收集；領取|You can collect your badge at the desk.|你可以在櫃檯領取識別證。
    combine|v.|結合|The app combines maps and reviews.|這個 App 結合了地圖和評論。
    cooperate|v.|合作；配合|Thank you for cooperating with the inspectors.|感謝您配合檢查人員。
    gather|v.|聚集；收集|Staff gathered in the lobby.|員工聚集在大廳。
    divide|v.|分開；除|Let's divide the work into three parts.|我們把工作分成三部分吧。
    decorate|v.|裝飾；布置|They decorated the hall with flowers.|他們用花布置大廳。
    discover|v.|發現|I discovered a great noodle shop nearby.|我發現附近有一家很棒的麵店。
    invent|v.|發明|Who invented the telephone?|電話是誰發明的？
    observe|v.|觀察；遵守|New staff observe the team for a week.|新人會先觀察團隊工作一週。
    publish|v.|出版；刊登|Her first book was published last year.|她的第一本書去年出版。
    prevent|v.|防止；阻止|Gloves prevent injuries at work.|手套可以防止工作時受傷。|※prevent A from＋-ing
    protect|v.|保護|This case protects your phone.|這個保護殼會保護你的手機。
    rescue|v./n.|救援|Firefighters rescued a cat from the roof.|消防員從屋頂上救下一隻貓。
    defend|v.|防守；辯護|The lawyer defended the company in court.|律師在法庭上為那家公司辯護。
    attack|v./n.|攻擊|A dog attacked the mail carrier.|一隻狗攻擊了郵差。
    seek|v.|尋求|We are seeking a part-time driver.|我們正在徵求兼職司機。|※過去式 sought
    obey|v.|遵守；服從|All drivers must obey the speed limit.|所有駕駛都必須遵守速限。
    pause|v./n.|暫停|She paused to drink some water.|她停下來喝了點水。
    injure|v.|使受傷|Two workers were injured in the accident.|兩名工人在意外中受傷。
    kill|v.|殺死|This spray kills insects.|這款噴霧可以殺蟲。
    cheat|v.|作弊；欺騙|One student cheated on the test.|有一個學生考試作弊。
    surround|v.|環繞；包圍|The hotel is surrounded by trees.|飯店四周都是樹。
    shoot|v.|射擊；拍攝|They will shoot the ad on the beach.|他們會在海灘上拍廣告。|※過去式 shot
    wander|v.|閒逛；漫步|We wandered around the old town.|我們在老城區閒逛。|※和 wonder（想知道）發音不同
  `)),
  deck('en.brown.bank.adj2', '🎨', '多益基礎形容詞 ①：常見與清楚', CORE, enList(`
    main|adj.|主要的|The main entrance is on Pine Street.|主要入口在松樹街。
    common|adj.|常見的；共同的|This is a common mistake.|這是常見的錯誤。
    normal|adj.|正常的；一般的|The store will return to normal hours on Monday.|本店星期一恢復正常營業時間。
    regular|adj.|定期的；固定的|He is a regular customer here.|他是這裡的常客。
    usual|adj.|平常的|We met at the usual place.|我們在老地方碰面。
    ordinary|adj.|普通的|It looks like an ordinary house.|它看起來像普通的房子。
    general|adj.|一般的；整體的|This class is for the general public.|這堂課開放給一般大眾。
    basic|adj.|基本的|She has basic computer skills.|她有基本的電腦能力。
    average|adj./n.|平均的；平均|The average price is thirty dollars.|平均價格是三十美元。
    similar|adj.|相似的|Your bag is similar to mine.|你的包包和我的很像。|※similar to
    related|adj.|相關的|Send me any files related to the project.|把和專案相關的檔案寄給我。
    typical|adj.|典型的|A typical day starts with a short meeting.|平常的一天從短短的會議開始。
    rare|adj.|稀有的；罕見的|Snow is rare in this city.|這座城市很少下雪。
    unusual|adj.|不尋常的|The restaurant has an unusual menu.|那家餐廳的菜單很特別。
    unique|adj.|獨特的|Each cup has a unique design.|每個杯子的設計都是獨一無二的。
    clear|adj./v.|清楚的；清除|Her instructions were clear.|她的指示很清楚。
    certain|adj.|確定的；某些|Are you certain about the date?|你確定日期嗎？
    obvious|adj.|明顯的|The answer is obvious.|答案很明顯。
    exact|adj.|確切的|Do you know the exact address?|你知道確切的地址嗎？
    specific|adj.|具體的；特定的|Could you be more specific?|可以說得更具體一點嗎？
    final|adj.|最後的；最終的|This is our final offer.|這是我們最後的報價。
    latest|adj.|最新的|Have you read the latest report?|你看過最新的報告了嗎？|※「最晚的」也用 latest
    major|adj./n.|重大的；主修|There is a major change in the schedule.|行程有重大變動。
    minor|adj.|較小的；次要的|We found a few minor problems.|我們發現幾個小問題。
  `)),
  deck('en.brown.bank.adj3', '🏞️', '多益基礎形容詞 ②：樣子與狀態', CORE, enList(`
    huge|adj.|巨大的|The sale was a huge success.|這次特賣大獲成功。
    giant|adj./n.|巨大的；巨人|A giant screen was set up in the park.|公園裡架設了巨大的螢幕。
    enormous|adj.|龐大的|The warehouse is enormous.|那座倉庫非常大。
    vast|adj.|遼闊的；大量的|They own a vast area of land.|他們擁有遼闊的土地。
    tiny|adj.|極小的|The text on the label is tiny.|標籤上的字非常小。
    medium|adj.|中等的|I'd like a medium drink, please.|我要中杯飲料，麻煩您。
    broad|adj.|寬廣的；廣泛的|The shop sells a broad range of toys.|這家店賣的玩具種類很廣。
    steep|adj.|陡峭的|Be careful on the steep stairs.|樓梯很陡，請小心。
    smooth|adj.|光滑的；順利的|The table has a smooth surface.|這張桌子表面很光滑。
    rough|adj.|粗糙的；大略的|Can you give me a rough idea of the cost?|你可以告訴我大概要花多少錢嗎？
    solid|adj.|堅固的；固體的|The desk is made of solid wood.|這張桌子是實木做的。
    empty|adj./v.|空的；清空|The parking lot was almost empty.|停車場幾乎是空的。
    messy|adj.|凌亂的|His desk is always messy.|他的桌子總是很亂。
    neat|adj.|整齊的|She keeps her files neat.|她把檔案整理得很整齊。
    dusty|adj.|布滿灰塵的|The old books were dusty.|那些舊書布滿灰塵。
    shiny|adj.|閃亮的|He bought a shiny new car.|他買了一輛閃亮的新車。
    dull|adj.|乏味的；不亮的|The meeting was long and dull.|會議又長又乏味。
    plain|adj.|樸素的；清楚的|She wore a plain black dress.|她穿著素面的黑色洋裝。
    fancy|adj.|高級的；花俏的|We had dinner at a fancy restaurant.|我們在高級餐廳吃晚餐。
    stylish|adj.|時髦的|The hotel has stylish furniture.|這間飯店的家具很時髦。
    wooden|adj.|木製的|They sat on a wooden bench.|他們坐在木製長椅上。
    electric|adj.|電動的；用電的|More people are buying electric cars.|越來越多人買電動車。
    electronic|adj.|電子的|We sell electronic parts.|我們販售電子零件。
    portable|adj.|攜帶式的|She brought a portable speaker.|她帶了攜帶式喇叭。
    waterproof|adj.|防水的|Is this watch waterproof?|這支手錶防水嗎？
  `)),
  deck('en.brown.bank.adj4', '⚖️', '多益基礎形容詞 ③：好壞與感受', CORE, enList(`
    great|adj.|很棒的；重大的|You did a great job.|你做得很棒。
    fantastic|adj.|極好的|The food at the party was fantastic.|派對上的食物好極了。
    lovely|adj.|迷人的；美好的|Thank you for the lovely dinner.|謝謝你招待這頓美好的晚餐。|※字尾是 -ly，但它是形容詞
    pleasant|adj.|令人愉快的|The staff were polite and pleasant.|員工有禮又親切。
    enjoyable|adj.|令人愉快的；有樂趣的|We had an enjoyable evening.|我們度過了愉快的夜晚。
    attractive|adj.|吸引人的|The store has an attractive window display.|那家店的櫥窗擺設很吸引人。
    tasty|adj.|好吃的|The soup here is cheap and tasty.|這裡的湯又便宜又好喝。
    refreshing|adj.|清爽的；提神的|Iced tea is refreshing on a hot day.|大熱天喝冰茶很清爽。
    peaceful|adj.|寧靜的；和平的|It is peaceful here in the morning.|這裡早上很寧靜。
    ideal|adj.|理想的|This room is ideal for small groups.|這個房間很適合小團體。
    fortunate|adj.|幸運的（較正式）|We were fortunate to get tickets.|我們很幸運買到了票。
    positive|adj.|正面的；積極的|Most of the reviews were positive.|大部分的評論都是正面的。
    negative|adj.|負面的；否定的|We received some negative comments.|我們收到一些負面意見。
    practical|adj.|實用的；實際的|The book gives practical advice.|這本書提供實用的建議。
    powerful|adj.|強大的|This is a small but powerful engine.|這是一具小而有力的引擎。
    harmful|adj.|有害的|Too much sun is harmful to your skin.|曬太多太陽對皮膚有害。
    painful|adj.|疼痛的；痛苦的|My back is still painful.|我的背還是很痛。
    scary|adj.|可怕的|The movie was too scary for the kids.|那部電影對小孩來說太可怕了。
    unfair|adj.|不公平的|The rule is unfair to new members.|這條規定對新會員不公平。
    unpleasant|adj.|令人不快的|The paint has an unpleasant smell.|這油漆有股難聞的味道。
    uncomfortable|adj.|不舒服的|These seats are uncomfortable.|這些座位坐起來不舒服。
    weird|adj.|怪異的|My computer is making a weird noise.|我的電腦發出怪聲音。|※e 在 i 前面：weird
    fake|adj.|假的；仿冒的|The police found fake money.|警方發現了假鈔。
    false|adj.|錯誤的；不實的|The ad gave false information.|那則廣告的資訊不實。
    pure|adj.|純的|This sweater is pure wool.|這件毛衣是純羊毛的。
  `)),
  deck('en.brown.bank.adj5', '🌐', '多益基礎形容詞 ④：類別與範圍', CORE, enList(`
    national|adj.|國家的；全國的|Monday is a national holiday.|星期一是國定假日。
    native|adj.|本地的；母語的|English is her native language.|英文是她的母語。
    cultural|adj.|文化的|The city holds many cultural events.|這座城市舉辦許多文化活動。
    historic|adj.|歷史悠久的；具歷史意義的|We walked through the historic district.|我們走過歷史街區。
    ancient|adj.|古老的；古代的|The museum shows ancient coins.|博物館展出古代錢幣。
    political|adj.|政治的|He never talks about political issues at work.|他上班時從不談政治議題。
    religious|adj.|宗教的；虔誠的|The temple holds a religious festival.|那座廟會舉辦宗教節慶。
    medical|adj.|醫療的|She works for a medical company.|她在醫療公司工作。
    scientific|adj.|科學的|The paper has no scientific proof.|那篇文章沒有科學證據。
    mental|adj.|心理的；精神的|Exercise is good for mental health.|運動有益心理健康。
    physical|adj.|身體的；實體的|The job requires physical strength.|這份工作需要體力。
    human|adj./n.|人的；人類|The accident was caused by human error.|這起意外是人為疏失造成的。
    central|adj.|中央的；中心的|Our office is in a central location.|我們的辦公室位於市中心。
    rural|adj.|鄉村的|He grew up in a rural area.|他在鄉下長大。
    urban|adj.|都市的|Rent is higher in urban areas.|都市地區的房租比較高。
    northern|adj.|北部的|It snows in northern Japan.|日本北部會下雪。
    southern|adj.|南部的|The food in southern Taiwan is sweeter.|南台灣的食物比較甜。
    eastern|adj.|東部的|The storm will hit the eastern coast.|暴風雨會侵襲東部海岸。
    western|adj.|西部的；西方的|They run a farm in the western part of the country.|他們在該國西部經營農場。
    tropical|adj.|熱帶的|The shop sells tropical fruit.|那家店賣熱帶水果。
    indoor|adj.|室內的|The hotel has an indoor pool.|這間飯店有室內泳池。
    handmade|adj.|手工的|She sells handmade candles online.|她在網路上賣手工蠟燭。
    natural|adj.|自然的；天然的|The soap is made with natural oils.|這塊肥皂用天然油脂製成。
    artificial|adj.|人造的；人工的|These drinks have no artificial colors.|這些飲料不含人工色素。
    automatic|adj.|自動的|Stand back from the automatic doors.|請離自動門遠一點。
  `)),
  deck('en.brown.bank.adj6', '🧩', '多益基礎形容詞 ⑤：變化與能力', CORE, enList(`
    entire|adj.|整個的；全部的|The entire team worked late.|整個團隊都加班。
    equal|adj.|相等的；平等的|Cut the cake into equal pieces.|把蛋糕切成一樣大塊。
    former|adj.|以前的；前任的|He is a former bank manager.|他以前是銀行經理。
    past|adj./n.|過去的；過去|Sales have grown in the past year.|過去一年銷售有成長。
    sudden|adj.|突然的|There was a sudden change in the weather.|天氣突然變了。
    unexpected|adj.|意外的|We had an unexpected visitor.|我們有位不速之客。
    constant|adj.|持續不斷的|The machine needs constant care.|這台機器需要經常維護。
    endless|adj.|無止盡的|The line seemed endless.|隊伍長得好像沒有盡頭。
    instant|adj.|立即的；即溶的|I only have instant coffee.|我只有即溶咖啡。
    slight|adj.|輕微的|There will be a slight delay.|會有些微延誤。
    severe|adj.|嚴重的；劇烈的|Severe weather is expected tonight.|預計今晚天氣惡劣。
    extreme|adj.|極端的|He enjoys extreme sports.|他喜歡極限運動。
    visible|adj.|看得見的|The sign is visible from the highway.|從公路上就看得到那個招牌。
    silent|adj.|安靜無聲的|Please keep your phone on silent.|請把手機轉為靜音。
    missing|adj.|遺失的；失蹤的|Two pages are missing from the report.|報告缺了兩頁。
    absent|adj.|缺席的|Three students were absent today.|今天有三位學生缺席。
    unable|adj.|無法…的|I am unable to attend the party.|我無法參加派對。|※unable to＋原形動詞
    likely|adj.|很可能的|It is likely to rain this afternoon.|今天下午很可能會下雨。
    unlikely|adj.|不太可能的|It is unlikely that he will come.|他不太可能會來。
    suitable|adj.|適合的|This game is suitable for all ages.|這款遊戲老少咸宜。|※suitable for
    worth|adj.|值得的；值…的|The museum is worth a visit.|那座博物館值得一去。|※後面的動詞加 -ing：worth reading
    independent|adj.|獨立的|She runs an independent bookstore.|她經營一家獨立書店。
    intelligent|adj.|聰明的|Dogs are intelligent animals.|狗是聰明的動物。
    talented|adj.|有才華的|We are looking for talented designers.|我們在找有才華的設計師。
    thoughtful|adj.|體貼的；深思的|What a thoughtful gift!|好貼心的禮物！
    senior|adj./n.|資深的；年長者|She is a senior manager at the firm.|她是那家公司的資深經理。
    mature|adj.|成熟的|He is mature for his age.|以他的年紀來說，他很成熟。
  `)),
  deck('en.brown.bank.adv2', '↪️', '多益基礎副詞 ①：程度', CORE, enList(`
    completely|adv.|完全地|The room is completely full.|房間完全客滿了。
    totally|adv.|完全；徹底|I totally forgot about the call.|我完全忘了要打那通電話。
    absolutely|adv.|絕對；完全|You are absolutely right.|你說得完全正確。
    extremely|adv.|極度地|The roads are extremely busy today.|今天路上車非常多。
    highly|adv.|高度地；非常|I highly recommend this hotel.|我大力推薦這間飯店。|※high（高）和 highly（非常）意思不同
    greatly|adv.|大大地|Your help was greatly appreciated.|非常感謝您的幫忙。
    fairly|adv.|相當地；公平地|The test was fairly long.|考試相當長。
    somewhat|adv.|有幾分；稍微|The price is somewhat higher this year.|今年的價格稍微高了一些。
    mostly|adv.|大多|Our guests are mostly families.|我們的客人大多是家庭。
    mainly|adv.|主要地|The company mainly sells tea.|這家公司主要賣茶。
    partly|adv.|部分地|It will be partly cloudy tomorrow.|明天局部多雲。
    simply|adv.|只是；簡單地|Simply press the red button.|只要按下紅色按鈕就好。
    exactly|adv.|正好；確切地|The bus left at exactly noon.|公車在中午十二點整開走。
    perfectly|adv.|完美地|The jacket fits you perfectly.|這件外套你穿起來非常合身。
    truly|adv.|真正地|We are truly sorry for the delay.|我們對延誤深感抱歉。|※拼字沒有 e：true → truly
    equally|adv.|同樣地；平均地|Both plans are equally good.|兩個方案一樣好。
    widely|adv.|廣泛地|This app is widely used in schools.|這個 App 在學校被廣泛使用。
    strongly|adv.|強烈地|I strongly suggest booking early.|我強烈建議提早預訂。
    properly|adv.|妥當地；正確地|The door doesn't close properly.|門關不好。
    gently|adv.|輕輕地；溫和地|Close the lid gently.|輕輕蓋上蓋子。
    smoothly|adv.|順利地；平滑地|The move went smoothly.|搬家很順利。
  `)),
  deck('en.brown.bank.adv3', '⏩', '多益基礎副詞 ②：語氣與頻率', CORE, enList(`
    actually|adv.|其實；實際上|Actually, I've changed my mind.|其實我改變主意了。
    certainly|adv.|當然；一定|Certainly. I'll bring the menu.|當然，我去拿菜單來。
    definitely|adv.|肯定；絕對|I will definitely come again.|我一定會再來。|※中間是 -finite-，不是 -finate-
    surely|adv.|想必；一定|Surely there is a faster way.|一定有更快的方法吧。
    clearly|adv.|清楚地；顯然|Please write your address clearly.|請把地址寫清楚。
    obviously|adv.|顯然|Obviously, we need more staff.|很明顯，我們需要更多人手。
    naturally|adv.|自然地；當然|She speaks English naturally.|她英文說得很自然。
    generally|adv.|一般來說；通常|We generally close at eight.|我們通常八點打烊。
    normally|adv.|平常；正常地|It normally takes an hour.|平常要花一個小時。
    rarely|adv.|很少|He rarely takes a day off.|他很少請假。
    seldom|adv.|很少；難得|It seldom snows here.|這裡很少下雪。|※句子不再加 not
    regularly|adv.|定期地|We check the machines regularly.|我們定期檢查機器。
    constantly|adv.|不斷地|The phone rang constantly all day.|電話整天響個不停。
    suddenly|adv.|突然|The lights suddenly went out.|燈突然熄了。
    instantly|adv.|立刻|The page loads instantly.|頁面一下子就載入了。
    shortly|adv.|不久；馬上|The manager will be here shortly.|經理馬上就到。|※不是「短短地」
    lately|adv.|最近|I've been busy lately.|我最近很忙。|※late（晚）和 lately（最近）意思不同
    nowadays|adv.|現今|Nowadays, most people pay by phone.|現在大部分人都用手機付款。
    originally|adv.|原本|The meeting was originally on Monday.|會議原本在星期一。
    unfortunately|adv.|可惜；不幸地|Unfortunately, the item is sold out.|可惜，這項商品賣完了。
    fortunately|adv.|幸好|Fortunately, nobody was hurt.|幸好沒有人受傷。
    luckily|adv.|幸運地|Luckily, I had an extra key.|幸好我有備用鑰匙。
    hopefully|adv.|但願；希望|Hopefully, the rain will stop soon.|但願雨快點停。
    honestly|adv.|老實說；誠實地|Honestly, I prefer the old design.|老實說，我比較喜歡舊的設計。|※h 不發音
    personally|adv.|就個人而言；親自|Personally, I like the blue one.|我個人喜歡藍色那個。
    possibly|adv.|可能|Could you possibly come earlier?|您有可能早點過來嗎？
    easily|adv.|輕易地|You can easily find it online.|你在網路上很容易找到。
    slowly|adv.|慢慢地|Please speak more slowly.|請說慢一點。
    seriously|adv.|認真地；嚴重地|We take every complaint seriously.|我們認真看待每一則客訴。
  `)),
  deck('en.brown.bank.idea2', '💡', '想法、能力與態度', CORE, enList(`
    ability|n.|能力|He has the ability to learn fast.|他有快速學習的能力。
    talent|n.|才華|She has a talent for music.|她有音樂才華。
    effort|n.|努力|Thank you for your effort on this project.|謝謝你為這個專案付出的努力。
    attitude|n.|態度|A good attitude is important at work.|好的態度在職場上很重要。
    behavior|n.|行為|The dog's behavior changed after the move.|搬家後那隻狗的行為變了。
    habit|n.|習慣|Drinking tea is a daily habit for me.|喝茶是我每天的習慣。
    character|n.|個性；角色|Who is the main character in the book?|書裡的主角是誰？
    personality|n.|個性；人格|She has a warm personality.|她個性親切。
    confidence|n.|信心|Practice gives you confidence.|練習會帶給你信心。
    courage|n.|勇氣|It takes courage to speak in public.|當眾說話需要勇氣。
    curiosity|n.|好奇心|The box caught my curiosity.|那個箱子引起我的好奇。
    imagination|n.|想像力|Children have a lot of imagination.|孩子們有豐富的想像力。
    knowledge|n.|知識|He has a good knowledge of wine.|他對葡萄酒很有研究。|※不可數
    memory|n.|記憶；回憶|I have good memories of that trip.|那趟旅行留給我美好的回憶。
    thought|n.|想法|Please share your thoughts with us.|請和我們分享你的想法。
    feeling|n.|感覺；心情|I have a feeling it will be fine.|我有預感會沒事的。
    emotion|n.|情緒|He doesn't show his emotions at work.|他上班時不會流露情緒。
    mood|n.|心情；氣氛|Music puts me in a good mood.|音樂讓我心情好。
    belief|n.|信念；相信|It is a common belief, but it is not true.|很多人這麼相信，但那不是真的。
    comment|n./v.|意見；評論|Do you have any comments on the design?|你對設計有什麼意見嗎？
    argument|n.|爭論；論點|They had an argument about money.|他們為了錢起爭執。
    conclusion|n.|結論|We came to the same conclusion.|我們得到相同的結論。
    comparison|n.|比較|The chart shows a price comparison.|這張圖表是價格比較。
    purpose|n.|目的|What is the purpose of this meeting?|這場會議的目的是什麼？
    advantage|n.|優點；優勢|One advantage of the job is free lunch.|這份工作的優點之一是免費午餐。|※take advantage of＝利用
    disadvantage|n.|缺點；不利|The only disadvantage is the price.|唯一的缺點是價格。
    difference|n.|差異|What is the difference between these two?|這兩個有什麼差別？
    difficulty|n.|困難|He had difficulty finding a job.|他找工作遇到困難。
    challenge|n./v.|挑戰|The new project is a big challenge.|新專案是一大挑戰。
    responsibility|n.|責任|Closing the store is my responsibility.|關店是我的責任。
  `)),
  deck('en.brown.bank.fact', '📌', '事情與狀況', CORE, enList(`
    fact|n.|事實|The fact is that we need more time.|事實是我們需要更多時間。
    example|n.|例子|Can you give me an example?|可以舉個例子嗎？
    explanation|n.|解釋|He left without any explanation.|他沒有任何解釋就走了。|※動詞是 explain，拼字不同
    error|n.|錯誤|There is an error on the invoice.|請款單上有錯誤。
    fault|n.|過錯；缺陷|It wasn't your fault.|那不是你的錯。
    failure|n.|失敗；故障|A power failure stopped the machines.|停電讓機器停擺。
    success|n.|成功|Her new book was a great success.|她的新書非常成功。
    opportunity|n.|機會|This job is a great opportunity.|這份工作是很好的機會。
    situation|n.|情況|We need to explain the situation to the client.|我們得向客戶說明情況。
    action|n.|行動|The city took action after the flood.|水災後市政府採取了行動。
    activity|n.|活動|The hotel offers activities for children.|飯店有為兒童安排活動。
    process|n./v.|過程；處理|The hiring process takes two weeks.|徵才流程要兩個星期。
    method|n.|方法|What is your preferred payment method?|您想用哪一種付款方式？
    system|n.|系統；制度|The new system will start in April.|新系統四月啟用。
    project|n.|專案|The project will end in June.|專案六月結束。|※名詞重音在前 PROject，動詞（預估、投影）重音在後 proJECT
    task|n.|任務；工作|My first task is to answer emails.|我的第一項工作是回覆電子郵件。
    duty|n.|職責；稅|His duties include opening the store.|他的職責包括開店。|※on duty＝值班中；duty-free＝免稅
    role|n.|角色；作用|What is your role on the team?|你在團隊裡負責什麼角色？
    request|n./v.|要求；請求|We received your request for a refund.|我們收到您的退款申請了。
    permission|n.|許可|You need permission to park here.|在這裡停車需要許可。
    result|n.|結果|The test results will be ready on Friday.|檢查結果星期五會出來。
    importance|n.|重要性|He spoke about the importance of safety.|他談到安全的重要性。
    lack|n./v.|缺乏|The class was canceled for lack of interest.|那堂課因為沒人報名而取消。
    limit|n./v.|限制|There is a limit of two bags per person.|每人限帶兩件行李。
    pressure|n.|壓力|She works well under pressure.|她在壓力下仍能好好工作。
    protection|n.|保護|This cream offers protection from the sun.|這款乳霜可以防曬。
    rumor|n.|謠言；傳聞|There is a rumor that the shop will close.|有傳聞說那家店要關了。
    moment|n.|片刻；時刻|I'll be with you in a moment.|我馬上就來為您服務。
    speech|n.|演講；說話|The mayor gave a short speech.|市長發表了簡短的演講。
    conversation|n.|對話；交談|We had a nice conversation over lunch.|我們午餐時聊得很愉快。
  `)),
  deck('en.brown.bank.verbs5', '🤲', '多益基礎動詞 ④：手的動作', PHOTO, enList(`
    roll|v./n.|滾動；捲；一捲|He is rolling up the carpet.|他正在把地毯捲起來。
    rub|v.|摩擦；揉|Don't rub your eyes.|別揉眼睛。
    squeeze|v.|擠；榨|She squeezed a lemon over the fish.|她把檸檬汁擠在魚上。
    twist|v.|扭；轉開|Twist the lid to open the jar.|轉開蓋子打開罐子。
    tap|v./n.|輕拍；水龍頭|He tapped me on the shoulder.|他輕拍我的肩膀。
    swing|v./n.|搖擺；鞦韆|The door can swing both ways.|這扇門可以往兩邊開。|※過去式 swung
    grab|v.|抓住；隨手拿|Let's grab some coffee before the meeting.|開會前我們去買杯咖啡吧。
    toss|v.|拋；丟|He tossed the ball to his son.|他把球拋給兒子。
    wave|v./n.|揮手；波浪|A man is waving to the passengers.|一名男子正向乘客揮手。
    scratch|v./n.|抓；刮傷；刮痕|The cat scratched the sofa.|貓把沙發抓壞了。
    snap|v.|折斷；啪一聲扣上|The handle snapped off in my hand.|把手在我手中斷掉了。
    trim|v.|修剪|He trims his beard every morning.|他每天早上修鬍子。
    scrub|v.|用力刷洗|She is scrubbing the kitchen floor.|她正在刷廚房地板。
    soak|v.|浸泡|Soak the beans in water overnight.|把豆子泡水一個晚上。
    sew|v.|縫|She is sewing a button on a shirt.|她正在把鈕扣縫到襯衫上。|※唸起來和 so 一樣
    stick|v./n.|黏；棍子|Stick the label on the box.|把標籤貼在箱子上。|※過去式 stuck
    tighten|v.|鎖緊；拉緊|A mechanic is tightening a screw.|技師正在鎖緊螺絲。
    loosen|v.|鬆開|He loosened his tie after work.|他下班後鬆開領帶。
    sharpen|v.|削尖；磨利|She sharpened all the pencils.|她把所有鉛筆都削尖了。
    insert|v.|插入|Insert your card into the machine.|把卡片插入機器。
    spray|v./n.|噴灑；噴霧|A worker is spraying water on the plants.|工人正在替植物噴水。
    splash|v.|濺；潑水|The bus splashed water on us.|公車把水濺到我們身上。
    drag|v.|拖；拉|He dragged the heavy box across the floor.|他把沉重的箱子從地板上拖過去。
  `)),
  deck('en.brown.bank.who2', '🧑‍🔬', '人物與身分', LIFE, enList(`
    lady|n.|女士|The lady at the desk helped me.|櫃檯的那位女士幫了我。
    gentleman|n.|先生；紳士|A gentleman is waiting to see you.|有位先生在等著見您。
    guy|n.|傢伙；男生（口語）|The guy next to me was asleep.|我旁邊那個男生睡著了。|※you guys 指「你們大家」，不分男女
    couple|n.|一對；夫妻|A couple is walking a dog.|一對情侶正在遛狗。
    crowd|n.|人群|A crowd gathered in front of the stage.|人群聚集在舞台前。
    relative|n./adj.|親戚；相對的|We visited relatives in Canada.|我們去加拿大拜訪親戚。
    twin|n./adj.|雙胞胎；成對的|The twins look exactly the same.|那對雙胞胎長得一模一樣。
    partner|n.|夥伴；合夥人|She and her partner own two cafes.|她和合夥人有兩家咖啡店。
    owner|n.|擁有者；老闆|The owner of the shop is very kind.|那家店的老闆人很好。
    secretary|n.|秘書|Leave a message with my secretary.|請留言給我的秘書。
    professor|n.|教授|The professor will speak at noon.|教授中午會演講。
    author|n.|作者|The author signed copies of her book.|作者為她的書簽名。
    poet|n.|詩人|The poet was born in this village.|那位詩人出生在這個村子。
    painter|n.|畫家；油漆工|The painters will finish the wall today.|油漆工今天會把牆漆完。
    athlete|n.|運動員|The athletes are staying at our hotel.|選手們住在我們飯店。
    champion|n.|冠軍|She is a former tennis champion.|她是前網球冠軍。
    runner|n.|跑者|Over two thousand runners joined the race.|超過兩千名跑者參加比賽。
    winner|n.|獲勝者；得獎者|The winner will receive a free trip.|得獎者可以獲得免費旅遊。
    fan|n.|粉絲；風扇|He is a big fan of baseball.|他是超級棒球迷。
    celebrity|n.|名人|A celebrity opened the new store.|一位名人為新店揭幕。
    captain|n.|隊長；船長；機長|This is your captain speaking.|我是本班機的機長。
    sailor|n.|水手|The sailor waved from the ship.|水手在船上揮手。
    detective|n.|偵探；警探|The detective asked a lot of questions.|警探問了很多問題。
    librarian|n.|圖書館員|Ask the librarian for help.|請圖書館員幫忙。
    politician|n.|政治人物|The politician shook hands with voters.|那位政治人物和選民握手。
    citizen|n.|公民；市民|The park is free for all citizens.|公園免費開放給所有市民。
    expert|n./adj.|專家；專業的|We asked an expert for advice.|我們向專家請教。
    enemy|n.|敵人|He has no enemies at work.|他在職場上沒有敵人。
    victim|n.|受害者|The money will help flood victims.|這筆錢會幫助水災災民。
    youth|n.|年輕人；青春|The center offers classes for local youth.|中心為當地青少年開課。
  `)),
  deck('en.brown.bank.culture2', '🎎', '社會與文化', LIFE, enList(`
    company|n.|公司|She started her own company.|她創立了自己的公司。
    business|n.|生意；企業|Business is good this month.|這個月生意不錯。
    government|n.|政府|The government will build a new road.|政府要蓋一條新道路。
    nation|n.|國家|The whole nation watched the game.|全國都在看那場比賽。
    society|n.|社會|Volunteers do important work for society.|志工為社會做了重要的工作。
    culture|n.|文化|I want to learn about Japanese culture.|我想了解日本文化。
    custom|n.|習俗|It is a local custom to take off your shoes.|脫鞋是當地的習俗。|※customs（加 s）是「海關」
    tradition|n.|傳統|Eating noodles is a birthday tradition.|吃麵是過生日的傳統。
    religion|n.|宗教|People of every religion are welcome.|歡迎任何宗教的人。
    education|n.|教育|She works in education.|她在教育界工作。
    population|n.|人口|The population of the town is growing.|鎮上的人口在成長。
    century|n.|世紀|The bridge was built in the last century.|那座橋是上個世紀蓋的。|※複數 centuries
    decade|n.|十年|He has worked here for a decade.|他在這裡工作十年了。
    future|n./adj.|未來；未來的|We hope to work with you in the future.|希望未來能和您合作。
    freedom|n.|自由|My job gives me a lot of freedom.|我的工作給我很大的自由。
    politics|n.|政治|We don't discuss politics at dinner.|我們吃晚餐時不談政治。
    flag|n.|旗子|A flag is flying above the building.|大樓上方飄著一面旗子。
    symbol|n.|象徵；符號|The tower is a symbol of the city.|那座塔是這座城市的象徵。
    fashion|n.|時尚；流行|She writes about fashion.|她寫時尚文章。
    art|n.|藝術|The hotel has art on every floor.|飯店每層樓都有藝術品。
    entertainment|n.|娛樂|There will be food and live entertainment.|現場會有食物和現場表演。
    tourism|n.|觀光業|Tourism is important to the island.|觀光業對這座島很重要。
    wedding|n.|婚禮|We are invited to a wedding in May.|我們受邀參加五月的婚禮。
    marriage|n.|婚姻|They celebrated thirty years of marriage.|他們慶祝結婚三十年。
    birth|n.|出生|Please write your date of birth.|請填寫出生日期。
    death|n.|死亡|The store closed after the owner's death.|老闆過世後店就關了。
    childhood|n.|童年|I spent my childhood in Japan.|我在日本度過童年。
    friendship|n.|友誼|Their friendship began in college.|他們的友誼從大學開始。
    relationship|n.|關係|We have a good relationship with our clients.|我們和客戶關係良好。
    newspaper|n.|報紙|A man is reading a newspaper on a bench.|一名男子坐在長椅上看報紙。
  `)),
  deck('en.brown.bank.stuff2', '📦', '事物與性質', LIFE, enList(`
    machine|n.|機器|The coffee machine is out of order.|咖啡機故障了。
    vehicle|n.|車輛|All vehicles must stop here.|所有車輛都必須在此停下。|※h 不發音
    material|n.|材料；素材|The bag is made of strong material.|這個包包用堅固的材質製成。
    metal|n./adj.|金屬；金屬的|The gate is made of metal.|大門是金屬做的。
    steel|n.|鋼鐵|Steel is stronger than wood.|鋼鐵比木頭堅固。|※和 steal（偷）同音
    liquid|n./adj.|液體；液體的|You can't take liquids through security.|液體不能帶過安檢。
    instrument|n.|樂器；儀器|Can you play an instrument?|你會演奏樂器嗎？
    collection|n.|收藏；系列|He has a large collection of stamps.|他收藏了很多郵票。
    decoration|n.|裝飾品；布置|The holiday decorations are still up.|節慶的裝飾還掛著。
    invention|n.|發明|This invention changed our lives.|這項發明改變了我們的生活。
    image|n.|影像；形象|The company wants a fresh image.|公司想要全新的形象。
    scene|n.|場景；現場|The last scene was very sad.|最後一幕很感傷。
    scenery|n.|風景|The scenery along the coast is beautiful.|沿岸的風景很美。|※不可數
    surface|n.|表面|Wipe the surface with a dry cloth.|用乾布擦拭表面。
    edge|n.|邊緣|He sat on the edge of the bed.|他坐在床邊。
    hole|n.|洞|There is a hole in my sock.|我的襪子有個洞。
    stripe|n.|條紋|He is wearing a shirt with blue stripes.|他穿著藍色條紋襯衫。
    pattern|n.|圖案；模式|I like the pattern on this carpet.|我喜歡這塊地毯的圖案。
    style|n.|風格；樣式|The house is built in a modern style.|這棟房子是現代風格。
    sound|n./v.|聲音；聽起來|What was that sound?|那是什麼聲音？
    voice|n.|嗓音；聲音|She has a beautiful voice.|她的嗓音很美。
    noise|n.|噪音|The noise from the street kept me awake.|街上的噪音讓我睡不著。
    signal|n.|信號；訊號|There is no phone signal in the tunnel.|隧道裡沒有手機訊號。
    length|n.|長度|What is the length of the table?|這張桌子多長？
    height|n.|高度；身高|The height of the ceiling is three meters.|天花板高三公尺。
    inch|n.|英吋|The screen is fifteen inches wide.|螢幕寬十五吋。
    kilometer|n.|公里|The beach is two kilometers from here.|海灘離這裡兩公里。
    meter|n.|公尺|The pool is fifty meters long.|泳池長五十公尺。
    quantity|n.|數量|Please check the quantity on the order form.|請確認訂購單上的數量。
    variety|n.|種類；多樣性|The shop sells a wide variety of tea.|那家店賣的茶種類很多。
    value|n./v.|價值；重視|The value of the house has gone up.|那棟房子的價值上漲了。
    cloth|n.|布|Clean the lens with a soft cloth.|用軟布擦拭鏡片。
  `)),
];
