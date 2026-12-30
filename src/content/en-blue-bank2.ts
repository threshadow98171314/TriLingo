// 英文藍色證書單字庫 ②：進階動詞、形容詞、副詞與名詞。
import type { Unit } from '../core/types';
import { deck, enList } from './dsl';

const VERB = '進階動詞';
const ADJ = '進階形容詞與副詞';
const NOUN = '進階名詞';

export const BLUE_BANK_2: Unit[] = [
  deck('en.blue.bank.verbs8', '🏃', '進階動詞 ⑧', VERB, enList(`
    abandon|v.|放棄；拋棄|They abandoned the plan because of the cost.|他們因為成本放棄了計畫。
    absorb|v.|吸收|This towel absorbs water quickly.|這條毛巾很快就能吸水。
    activate|v.|啟用；啟動|Click the link to activate your account.|點擊連結啟用您的帳號。
    boost|v./n.|提高；推動|The ad campaign boosted sales.|這波廣告帶動了銷售。
    capture|v.|捕捉；吸引|The photo captures the mood of the city.|這張照片捕捉到城市的氛圍。
    cherish|v.|珍惜|I will cherish these memories.|我會珍惜這些回憶。
    cite|v.|引用；舉出|She cited three examples in her report.|她在報告裡舉了三個例子。|※和 site（地點）、sight（視力）同音
    clog|v.|堵塞|Leaves clogged the drain.|樹葉堵住了排水孔。
    collapse|v./n.|倒塌；崩潰|The roof collapsed under the snow.|屋頂被雪壓垮了。
    collide|v.|相撞|Two trucks collided on the bridge.|兩輛卡車在橋上相撞。
    conceal|v.|隱藏；隱瞞|He concealed the mistake from his boss.|他對老闆隱瞞了這個錯誤。
    condemn|v.|譴責|The mayor condemned the attack.|市長譴責了這起攻擊。|※字尾的 n 不發音
    confront|v.|面對；對質|We must confront the problem now.|我們現在必須面對問題。
    conquer|v.|征服；克服|She conquered her fear of flying.|她克服了搭飛機的恐懼。
    dedicate|v.|奉獻；獻給|He dedicated the award to his team.|他把這個獎獻給他的團隊。
    deprive|v.|剝奪|The noise deprived us of sleep.|噪音讓我們沒辦法睡覺。|※deprive A of B
    derive|v.|源自；得到|The name derives from an old river.|這個名字源自一條古老的河。
    descend|v.|下降|The plane began to descend.|飛機開始下降。
    dilute|v.|稀釋|Dilute the cleaner with water before use.|清潔劑使用前要加水稀釋。
    disguise|v./n.|偽裝|He disguised himself as a waiter.|他偽裝成服務生。
    dissolve|v.|溶解；解散|Sugar dissolves in hot water.|糖會溶在熱水裡。
    distort|v.|扭曲|The article distorted the facts.|那篇文章扭曲了事實。
    downgrade|v.|降級|He was downgraded to economy class.|他被降到經濟艙。|※反義詞是 upgrade
    drift|v.|漂流；偏離|The boat drifted away from the shore.|小船漂離了岸邊。
    embed|v.|嵌入|You can embed the video on your website.|你可以把影片嵌入自己的網站。
  `)),
  deck('en.blue.bank.verbs9', '🏃', '進階動詞 ⑨', VERB, enList(`
    emit|v.|排放；散發|The factory emits less smoke now.|那間工廠現在排放的煙變少了。
    empower|v.|授權；使有能力|The training empowers staff to solve problems.|這項訓練讓員工有能力解決問題。
    endure|v.|忍受；持續|Residents endured months of noise.|居民忍受了好幾個月的噪音。
    engrave|v.|雕刻|His name is engraved on the watch.|手錶上刻著他的名字。
    entitle|v.|使有資格|This card entitles you to a discount.|持此卡可享折扣。
    erode|v.|侵蝕；削弱|Waves are eroding the cliff.|海浪正在侵蝕懸崖。
    evacuate|v.|疏散；撤離|Everyone was evacuated from the building.|所有人都從大樓撤離了。
    evolve|v.|演變；逐步發展|The shop evolved into a large chain.|這家店逐步發展成大型連鎖店。
    exaggerate|v.|誇大|The ad exaggerates the benefits of the product.|那則廣告誇大了產品的好處。|※兩個 g、一個 r
    exhaust|v./n.|用完；使筋疲力盡；廢氣|We exhausted our budget in June.|我們六月就把預算用光了。
    extinguish|v.|熄滅|Firefighters extinguished the blaze quickly.|消防員很快就撲滅了火勢。
    fade|v.|褪色；逐漸消失|The color will fade in the sun.|曬到太陽顏色會褪掉。
    fascinate|v.|使著迷|The old maps fascinated the visitors.|那些舊地圖讓訪客看得入迷。
    flee|v.|逃離|Thousands of people had to flee their homes.|數千人必須逃離家園。|※過去式 fled
    foresee|v.|預見|Nobody could foresee the problem.|沒有人能預見這個問題。
    grasp|v./n.|理解；抓緊|It took me a while to grasp the idea.|我花了一點時間才理解這個概念。
    halt|v./n.|停止|Work halted because of the storm.|工程因暴風雨停擺。
    harm|v./n.|傷害|This cleaner won't harm your hands.|這款清潔劑不會傷手。
    illuminate|v.|照亮；闡明|Lamps illuminate the path at night.|夜裡有燈照亮小徑。
    imitate|v.|模仿|Other companies imitated the design.|其他公司模仿了那個設計。
    immerse|v.|浸入；使沉浸|Do not immerse the kettle in water.|請勿將水壺浸入水中。
    impair|v.|損害；削弱|Lack of sleep impairs judgment.|睡眠不足會影響判斷力。
    improvise|v.|即興發揮；臨時湊合|The speaker lost his notes and had to improvise.|講者弄丟了講稿，只好臨場發揮。
    indulge|v.|沉溺；放縱自己|I indulged in some chocolate after dinner.|晚餐後我放縱自己吃了點巧克力。
    infect|v.|感染|The virus infected hundreds of computers.|病毒感染了數百台電腦。
  `)),
  deck('en.blue.bank.verbs10', '🏃', '進階動詞 ⑩', VERB, enList(`
    inhabit|v.|居住於；棲息|Rare birds inhabit the island.|那座島上棲息著稀有鳥類。
    inject|v.|注射；注入|The nurse injected the medicine.|護理師注射了藥物。
    intensify|v.|加劇|Competition intensified after the new store opened.|新店開幕後競爭更激烈了。
    intimidate|v.|使膽怯；恐嚇|Don't let the long list intimidate you.|別被那張長長的清單嚇到。
    invade|v.|入侵|The ants invaded the kitchen.|螞蟻入侵了廚房。
    irritate|v.|激怒；刺激|This soap may irritate your skin.|這塊肥皂可能會刺激皮膚。
    leap|v./n.|跳躍；躍進|Profits leaped by thirty percent.|利潤躍升了三成。
    lubricate|v.|上潤滑油|Lubricate the wheels once a month.|輪子每個月要上一次潤滑油。
    mend|v.|修補|He is mending a hole in his jacket.|他正在補外套上的破洞。
    migrate|v.|遷移；遷徙|The birds migrate south every winter.|那些鳥每年冬天往南遷徙。
    nourish|v.|滋養|The cream nourishes dry skin.|這款乳霜能滋養乾燥的皮膚。
    overestimate|v.|高估|We overestimated the number of guests.|我們高估了賓客人數。
    overflow|v.|滿出來；氾濫|The bathtub overflowed onto the floor.|浴缸的水溢到地板上。
    overhear|v.|無意間聽到|I overheard them talking about the price.|我無意間聽到他們談價格。
    overtake|v.|超過；超車|Online sales may overtake store sales this year.|網路銷售今年可能會超過門市銷售。
    overturn|v.|推翻；翻覆|The court overturned the decision.|法院推翻了那項判決。
    overwhelm|v.|使應付不來；壓倒|The staff were overwhelmed with orders.|訂單多到員工應付不來。
    plead|v.|懇求；答辯|She pleaded for more time.|她懇求再多給一點時間。
    plunge|v./n.|暴跌；跳入|The share price plunged yesterday.|昨天股價暴跌。
    portray|v.|描繪；飾演|The film portrays life in a small town.|這部電影描繪小鎮的生活。
    preside|v.|主持|She presided over the ceremony.|她主持了典禮。|※preside over
    prevail|v.|盛行；勝出|Common sense prevailed in the end.|最後還是理智占了上風。
    probe|v./n.|調查；探測|Reporters probed the company's finances.|記者調查了那家公司的財務。
    rebound|v./n.|反彈；回升|Tourism rebounded in the spring.|觀光業在春天回升了。|※動詞重音在後 reBOUND，名詞重音在前 REbound
    reclaim|v.|領回；取回|You can reclaim lost items at the front desk.|失物可以到櫃檯領回。
  `)),
  deck('en.blue.bank.verbs11', '🏃', '進階動詞 ⑪', VERB, enList(`
    reconstruct|v.|重建|They reconstructed the temple after the fire.|火災後他們重建了那座廟。
    reform|v./n.|改革|The government plans to reform the tax system.|政府打算改革稅制。
    regain|v.|重新獲得；恢復|The company regained its customers' trust.|公司重新贏得顧客的信任。
    relay|v.|轉達；傳遞|I'll relay your message to the manager.|我會把您的話轉達給經理。
    repel|v.|驅除；排斥|This coating repels water.|這層塗料能防潑水。
    reproduce|v.|複製；繁殖|Do not reproduce this article without permission.|未經許可請勿轉載本文。
    retreat|v./n.|撤退；共識營|The team went on a weekend retreat.|團隊參加了週末的共識營。
    reunite|v.|重聚|The families were reunited at the airport.|那幾家人在機場團聚了。
    revive|v.|復興；使甦醒|The festival revived interest in local crafts.|這個節慶重新帶動大家對本地工藝的興趣。
    sacrifice|v./n.|犧牲|He sacrificed his weekend to finish the work.|他犧牲週末把工作完成。
    scrape|v.|刮；擦傷|Scrape the old paint off the door.|把門上的舊漆刮掉。
    seize|v.|抓住；沒收|Seize every chance to practice.|把握每一次練習的機會。|※e 在 i 前面：seize
    shed|v./n.|減掉；流（淚）；棚子|The company shed two hundred jobs.|公司裁掉了兩百個職位。
    shrink|v.|縮水；縮小|Wool may shrink in hot water.|羊毛碰到熱水可能會縮水。|※過去式 shrank
    skim|v.|瀏覽；略讀|I only had time to skim the report.|我只有時間把報告大略看過。
    skip|v.|跳過；略過|I skipped breakfast this morning.|我今天早上沒吃早餐。
    soar|v.|暴漲；高飛|Oil prices soared last month.|上個月油價飆漲。|※和 sore（痠痛的）同音
  `)),
  deck('en.blue.bank.verbs12', '🏃', '進階動詞 ⑫', VERB, enList(`
    soothe|v.|舒緩；安撫|This tea soothes a sore throat.|這款茶能舒緩喉嚨痛。
    span|v./n.|橫跨；持續時間|Her career spans three decades.|她的職業生涯橫跨三十年。
    spark|v./n.|引發；火花|The ad sparked a debate online.|那則廣告在網路上引發議論。
    spoil|v.|破壞；變質|The milk will spoil if you leave it out.|牛奶放在外面會壞掉。
    stain|v./n.|弄髒；污漬|Red wine stained the carpet.|紅酒弄髒了地毯。
    steer|v.|駕駛；引導|He steered the boat into the harbor.|他把船駛進港口。
    strive|v.|努力；力求|We strive to offer the best service.|我們力求提供最好的服務。|※strive to＋原形動詞
    suppress|v.|壓制；忍住|He suppressed a yawn during the talk.|演講時他忍住了一個呵欠。
    swap|v./n.|交換|Can we swap shifts next week?|下週我們可以換班嗎？
    swell|v.|腫脹；膨脹|His ankle began to swell.|他的腳踝開始腫起來。
    tackle|v.|處理；著手解決|Let's tackle the hardest task first.|我們先處理最難的工作。
    tempt|v.|誘惑；吸引|The smell of bread tempted me into the shop.|麵包香誘惑我走進店裡。
    testify|v.|作證|The driver testified in court.|司機在法庭上作證。
    transplant|v./n.|移植|The gardener transplanted the young trees.|園丁移植了那些小樹。|※動詞重音在後 transPLANT，名詞重音在前 TRANSplant
    unify|v.|統一|The new system unifies three databases.|新系統整合了三個資料庫。
    unite|v.|團結；聯合|The two schools united to form a college.|兩所學校聯合成立了一所學院。
    urge|v./n.|力勸；衝動|Doctors urge people to exercise more.|醫師力勸大家多運動。
    vaccinate|v.|接種疫苗|All dogs must be vaccinated.|所有的狗都必須接種疫苗。
    visualize|v.|想像；視覺化|This tool helps you visualize the data.|這個工具幫你把資料視覺化。
    weave|v.|編織|The women weave baskets by hand.|那些婦女用手編籃子。|※過去式 wove
    weld|v.|焊接|A worker is welding metal pipes.|一名工人正在焊接金屬管。
    wreck|v./n.|毀壞；殘骸|The storm wrecked several boats.|暴風雨毀了好幾艘船。
  `)),
  deck('en.blue.bank.adj7', '🎨', '進階形容詞 ⑦', ADJ, enList(`
    abstract|adj./n.|抽象的；摘要|The painting is too abstract for me.|那幅畫對我來說太抽象了。
    acceptable|adj.|可接受的|Is Friday acceptable for delivery?|星期五送貨可以嗎？
    academic|adj.|學術的|She has a strong academic record.|她的學業成績優異。
    accidental|adj.|意外的；偶然的|The policy covers accidental damage.|這份保單涵蓋意外損壞。
    active|adj.|活躍的；積極的|He is an active member of the club.|他是社團的活躍成員。
    acute|adj.|急性的；嚴重的|There is an acute shortage of nurses.|護理師嚴重短缺。
    aggressive|adj.|積極的；具攻擊性的|The company has an aggressive growth plan.|公司有積極的成長計畫。
    alert|adj./n.|警覺的；警報|Drivers must stay alert at night.|夜間駕駛必須保持警覺。
    architectural|adj.|建築的|The building won an architectural award.|這棟建築得了建築獎。
    aspiring|adj.|有抱負的；想成為…的|The course is for aspiring writers.|這門課是給想成為作家的人。
    assorted|adj.|各式各樣的|We ordered a box of assorted cookies.|我們訂了一盒綜合餅乾。
    blank|adj./n.|空白的|Leave this space blank.|此處請留空白。
    civic|adj.|市民的；城市的|Voting is a civic duty.|投票是公民的責任。|※a civic center 是「市民活動中心」
    conditional|adj.|有條件的|The job offer is conditional on a health check.|錄取以通過健康檢查為條件。
    conservative|adj.|保守的|This is a conservative estimate.|這是保守的估計。
    controversial|adj.|有爭議的|The new law is controversial.|新法律很有爭議。
    cramped|adj.|狹窄擁擠的|The old office was dark and cramped.|舊辦公室又暗又擠。
    defensive|adj.|防禦的；防備心強的|He became defensive when I asked about it.|我問起這件事，他就變得很防備。
    demanding|adj.|要求高的；吃力的|Nursing is a demanding job.|護理是吃力的工作。
    desperate|adj.|迫切的；絕望的|They are desperate for more staff.|他們急需更多人手。
    dominant|adj.|占優勢的|The firm is dominant in the local market.|這家公司在本地市場占優勢。
    doubtful|adj.|懷疑的；不確定的|It is doubtful whether the plan will work.|這個計畫能不能成功很難說。
    effortless|adj.|毫不費力的|The app makes booking effortless.|這個 App 讓預訂毫不費力。
    rigid|adj.|僵硬的；死板的|The rules are too rigid.|規定太死板了。
    stiff|adj.|僵硬的；激烈的|My neck is stiff this morning.|我今天早上脖子很僵。
    vertical|adj.|垂直的|The shirt has vertical stripes.|這件襯衫是直條紋。
    horizontal|adj.|水平的|Draw a horizontal line under the title.|在標題下面畫一條橫線。
    stale|adj.|不新鮮的|The bread went stale after two days.|麵包放兩天就不新鮮了。
  `)),
  deck('en.blue.bank.adj8', '🎨', '進階形容詞 ⑧', ADJ, enList(`
    emerging|adj.|新興的|The fund invests in emerging markets.|這檔基金投資新興市場。
    endangered|adj.|瀕臨絕種的|The zoo protects endangered animals.|這座動物園保護瀕臨絕種的動物。
    engaging|adj.|吸引人的；引人入勝的|He is an engaging speaker.|他是很能吸引聽眾的講者。
    experimental|adj.|實驗性的|The drug is still experimental.|這種藥還在實驗階段。
    exterior|adj./n.|外部的；外觀|The exterior walls need painting.|外牆需要粉刷。
    interior|adj./n.|內部的；內部|She studied interior design.|她念的是室內設計。
    extinct|adj.|絕種的|Dinosaurs are extinct.|恐龍已經絕種了。
    fatal|adj.|致命的|There were no fatal accidents this year.|今年沒有發生死亡意外。
    federal|adj.|聯邦的|The project received federal funds.|這項計畫獲得聯邦補助。
    fluent|adj.|流利的|We need a guide who is fluent in Japanese.|我們需要日文流利的導遊。
    formal|adj.|正式的|Formal dress is required.|須穿著正式服裝。
    furious|adj.|暴怒的|The customer was furious about the bill.|客人對帳單非常憤怒。
    genetic|adj.|基因的；遺傳的|The disease has a genetic cause.|這種疾病有遺傳上的原因。
    gracious|adj.|親切有禮的|Our host was kind and gracious.|招待我們的主人親切有禮。
    harsh|adj.|嚴厲的；惡劣的|The review was harsh but fair.|那則評論嚴厲但公允。
    hesitant|adj.|猶豫的|Buyers are hesitant to spend more.|買家不太願意花更多錢。
    hospitable|adj.|好客的|The villagers were very hospitable.|村民非常好客。
    identical|adj.|完全相同的|The two rooms are identical.|這兩個房間一模一樣。
    immune|adj.|免疫的；不受影響的|No business is immune to bad luck.|沒有哪個行業能完全不受壞運影響。
    inadequate|adj.|不足的；不適當的|The lighting in the garage is inadequate.|車庫的照明不足。
    inappropriate|adj.|不適當的|Jeans are inappropriate for the ceremony.|典禮上穿牛仔褲不恰當。
    inefficient|adj.|效率低的|The old heating system is inefficient.|舊的暖氣系統效率很差。
    inexperienced|adj.|經驗不足的|The team is young and inexperienced.|這個團隊年輕、經驗不足。
    inferior|adj.|較差的；劣質的|The copy is inferior to the original.|複製品不如原版。|※inferior to；superior to
    infinite|adj.|無限的|There seem to be infinite choices.|選項好像多得數不完。
    intact|adj.|完好無損的|The package arrived intact.|包裹完好無損地送達。
    intimate|adj.|親密的；氣氛溫馨的|It is an intimate restaurant with six tables.|那是只有六張桌子的溫馨小餐廳。
  `)),
  deck('en.blue.bank.adj9', '🎨', '進階形容詞 ⑨', ADJ, enList(`
    irrelevant|adj.|不相關的|Delete any irrelevant details.|請刪掉不相關的細節。
    irresponsible|adj.|不負責任的|It is irresponsible to drive so fast.|開那麼快很不負責任。
    magnificent|adj.|宏偉的；壯麗的|The hall has a magnificent ceiling.|大廳的天花板富麗堂皇。
    managerial|adj.|管理的|He has ten years of managerial experience.|他有十年的管理經驗。
    marine|adj.|海洋的|She studies marine life.|她研究海洋生物。
    mathematical|adj.|數學的|The job requires mathematical skills.|這份工作需要數學能力。
    metropolitan|adj.|大都會的|The metropolitan area is growing.|大都會區正在擴張。
    monotonous|adj.|單調的|The work is easy but monotonous.|這份工作輕鬆但單調。
    municipal|adj.|市立的；市政的|The concert is at the municipal hall.|音樂會在市立會堂舉行。
    neutral|adj.|中立的；中性的|The walls are painted in neutral colors.|牆壁漆成中性的顏色。
    nuclear|adj.|核能的|The country is closing its nuclear plants.|該國正在關閉核電廠。
    occasional|adj.|偶爾的|Expect occasional showers in the afternoon.|下午會有零星陣雨。
    operational|adj.|營運的；運作中的|The new line is now operational.|新路線已經開始營運。
    optimistic|adj.|樂觀的|We are optimistic about next year.|我們對明年感到樂觀。
    pessimistic|adj.|悲觀的|Don't be so pessimistic about the results.|別對結果這麼悲觀。
    overcrowded|adj.|過度擁擠的|The trains are overcrowded in the morning.|早上的電車擠得不得了。
    overwhelming|adj.|壓倒性的；難以招架的|The plan received overwhelming support.|這個計畫獲得壓倒性的支持。
    partial|adj.|部分的；偏袒的|You may get a partial refund.|您可能可以拿回部分退款。
    passionate|adj.|熱情的|She is passionate about cooking.|她對烹飪充滿熱情。
    passive|adj.|被動的|He plays a passive role in meetings.|他在會議上都很被動。
    persuasive|adj.|有說服力的；善於說服的|He is a persuasive salesman.|他是很會說服人的業務員。
    picturesque|adj.|風景如畫的|They live in a picturesque village.|他們住在風景如畫的村莊。
    plentiful|adj.|充足的；豐富的|Fresh fruit is plentiful in summer.|夏天新鮮水果很多。
    premature|adj.|過早的|It is premature to celebrate.|現在慶祝還太早。
    profound|adj.|深遠的；深刻的|The internet had a profound effect on business.|網路對商業有深遠的影響。
    progressive|adj.|進步的；漸進的|The company has progressive ideas about work.|那家公司對工作的觀念很先進。
    psychological|adj.|心理的|Color has a psychological effect on shoppers.|顏色對消費者有心理上的影響。
  `)),
  deck('en.blue.bank.adj10', '🎨', '進階形容詞 ⑩', ADJ, enList(`
    questionable|adj.|可疑的；有問題的|The quality of the parts is questionable.|這些零件的品質有問題。
    radical|adj.|徹底的；激進的|The firm made radical changes.|公司做了徹底的改變。
    reckless|adj.|魯莽的|He was fined for reckless driving.|他因為危險駕駛被罰款。
    recreational|adj.|休閒的|The park has many recreational facilities.|公園有許多休閒設施。
    recurring|adj.|反覆發生的|Set a reminder for recurring meetings.|定期會議請設定提醒。
    relentless|adj.|不間斷的；無情的|The heat was relentless all summer.|整個夏天熱得沒完沒了。
    resourceful|adj.|善於想辦法的|A resourceful assistant is hard to find.|能隨機應變的助理很難找。
    responsive|adj.|反應快的；積極回應的|The support team is very responsive.|客服團隊回應得很快。
    restricted|adj.|受限制的|This is a restricted area.|這裡是管制區。
    secluded|adj.|僻靜的|We found a secluded beach.|我們找到一處僻靜的海灘。
    skeptical|adj.|懷疑的|Investors are skeptical about the plan.|投資人對這個計畫存疑。
    skillful|adj.|技術純熟的|She is a skillful negotiator.|她是老練的談判者。
    straightforward|adj.|簡單明瞭的；直率的|The setup is quick and straightforward.|安裝又快又簡單。
    strategic|adj.|策略性的|Closing two stores was a strategic decision.|關掉兩家店是策略性的決定。
    structural|adj.|結構的|Engineers found structural damage.|工程師發現結構受損。
    subjective|adj.|主觀的|Taste is very subjective.|品味是很主觀的。
    successive|adj.|接連的|Profits rose for three successive years.|利潤連續三年上升。
    superficial|adj.|表面的；膚淺的|The damage was only superficial.|只是表面受損而已。
    supplemental|adj.|補充的|The teacher gave us supplemental reading.|老師給了我們補充讀物。
    sympathetic|adj.|有同情心的|My boss was sympathetic when I was ill.|我生病時老闆很體諒我。
    systematic|adj.|有系統的|She keeps a systematic record of expenses.|她有系統地記錄各項支出。
    theoretical|adj.|理論的|The course is more practical than theoretical.|這門課重實務多於理論。
    tranquil|adj.|寧靜的|The garden is a tranquil place to rest.|花園是休息的寧靜好去處。
    unconditional|adj.|無條件的|The store offers an unconditional guarantee.|這家店提供無條件保證。
    unfavorable|adj.|不利的|The flight was delayed by unfavorable weather.|班機因天候不佳延誤。
    unofficial|adj.|非官方的|These are only unofficial results.|這些只是非官方的結果。
    unpredictable|adj.|無法預測的|Mountain weather is unpredictable.|山上的天氣變化莫測。
    unqualified|adj.|不合格的；資格不符的|Most of the applicants were unqualified.|大部分應徵者資格不符。
    vibrant|adj.|充滿活力的；鮮豔的|The city has a vibrant art scene.|這座城市的藝術活動蓬勃發展。
    vigorous|adj.|激烈的；精力旺盛的|Avoid vigorous exercise after eating.|飯後避免激烈運動。
    vivid|adj.|生動的；鮮明的|He gave a vivid description of the trip.|他生動地描述了那趟旅行。
  `)),
  deck('en.blue.bank.adv3', '↪️', '進階副詞 ③', ADJ, enList(`
    aggressively|adv.|積極地|The firm markets its products aggressively.|這家公司積極行銷產品。
    altogether|adv.|總共；完全|There were ninety guests altogether.|總共有九十位賓客。|※all together 是「大家一起」
    barely|adv.|勉強；幾乎不|We barely caught the train.|我們差點沒趕上火車。
    desperately|adv.|迫切地；拚命地|The town desperately needs a new hospital.|鎮上迫切需要新醫院。
    exceedingly|adv.|非常；極度|It is exceedingly rare to see snow here.|這裡下雪極為罕見。
    financially|adv.|財務上|The company is financially healthy.|公司的財務很健全。
    immensely|adv.|極大地；非常|We enjoyed the show immensely.|我們非常喜歡這場表演。
    inadvertently|adv.|無意間；不慎|I inadvertently sent the email twice.|我不小心把信寄了兩次。
    inevitably|adv.|不可避免地|Costs will inevitably go up.|成本難免會上升。
    intentionally|adv.|故意地|The page was intentionally left blank.|本頁刻意留白。
    invariably|adv.|總是；必定|He is invariably polite to customers.|他對客人總是很有禮貌。
    markedly|adv.|明顯地|Sales improved markedly in the fall.|秋天的銷售明顯好轉。
    necessarily|adv.|必然地|A high price does not necessarily mean quality.|價格高不一定代表品質好。|※常用 not necessarily（不一定）
    particularly|adv.|特別；尤其|The soup is particularly good.|湯特別好喝。
    practically|adv.|幾乎；實際上|The hotel was practically empty.|飯店幾乎是空的。
    predominantly|adv.|主要地；絕大部分|Our customers are predominantly young people.|我們的顧客絕大部分是年輕人。
    presumably|adv.|想必；大概|Presumably, the package was lost.|包裹想必是寄丟了。
    profoundly|adv.|深深地|The trip changed him profoundly.|那趟旅行深深改變了他。
    progressively|adv.|逐漸地|The road gets progressively narrower.|路越來越窄。
    remarkably|adv.|非常；出色地|The tickets were remarkably cheap.|票價便宜得驚人。
    rigorously|adv.|嚴格地|Every toy is rigorously tested.|每個玩具都經過嚴格測試。
    scarcely|adv.|幾乎不；才剛|There was scarcely any food left.|幾乎沒剩什麼食物。
    seemingly|adv.|看似|It was a seemingly simple task.|那看似是簡單的工作。
    strategically|adv.|策略性地|The store is strategically located near the station.|那家店巧妙地設在車站附近。
    undoubtedly|adv.|無疑地|She is undoubtedly our best designer.|她無疑是我們最好的設計師。
    universally|adv.|普遍地|The idea is not universally accepted.|這個想法並未獲得普遍認同。
    urgently|adv.|緊急地|We urgently need more volunteers.|我們急需更多志工。
    virtually|adv.|幾乎；以線上方式|Virtually all the seats are sold.|座位幾乎全賣光了。
  `)),
  deck('en.blue.bank.noun7', '🧩', '進階名詞 ⑦', NOUN, enList(`
    acceptance|n.|接受；錄取|We sent her a letter of acceptance.|我們寄了錄取通知書給她。
    accomplishment|n.|成就|Finishing the bridge was a great accomplishment.|完成那座橋是了不起的成就。
    accuracy|n.|準確度|Please check the figures for accuracy.|請核對這些數字是否正確。
    acquaintance|n.|認識的人；泛泛之交|He is an acquaintance from work.|他是工作上認識的人。
    adaptation|n.|改編作品；適應|The film is an adaptation of a novel.|這部電影改編自小說。
    adoption|n.|採用；收養|The adoption of new software takes time.|採用新軟體需要時間。
    affection|n.|喜愛；情感|She has great affection for her old school.|她對母校有很深的感情。
    alteration|n.|修改|The shop offers free alterations on suits.|這家店提供西裝免費修改。
    amenity|n.|便利設施|The gym is one of the hotel's many amenities.|健身房是飯店的眾多設施之一。|※複數 amenities 較常用
    amusement|n.|樂趣；娛樂|He made faces for the children's amusement.|他扮鬼臉逗孩子們開心。
    anxiety|n.|焦慮|Many students feel anxiety before exams.|很多學生考前會焦慮。
    appreciation|n.|感謝；欣賞|This gift is a sign of our appreciation.|這份禮物代表我們的謝意。
    architecture|n.|建築風格；建築學|The city is known for its modern architecture.|這座城市以現代建築聞名。
    archive|n./v.|檔案庫；封存|Old photos are kept in the archive.|舊照片保存在檔案庫。|※ch 發 /k/ 的音
    aspect|n.|方面|We discussed every aspect of the plan.|我們討論了計畫的每個方面。
    assortment|n.|各式各樣的組合|The shop has an assortment of fine teas.|那家店有各式好茶。
    assumption|n.|假設|The budget is based on the assumption of steady sales.|預算是假設銷售穩定而訂的。
    atmosphere|n.|氣氛；大氣層|The cafe has a relaxed atmosphere.|那家咖啡廳氣氛很輕鬆。
    attraction|n.|景點；吸引力|The tower is a popular tourist attraction.|那座塔是熱門觀光景點。
    boundary|n.|邊界；界線|The river marks the boundary of the park.|這條河是公園的邊界。
    burden|n./v.|負擔|We don't want to be a burden to anyone.|我們不想造成別人的負擔。
    bureau|n.|局；處|She works at the tourism bureau.|她在觀光局工作。
    catastrophe|n.|大災難|The flood was a catastrophe for local farmers.|那場水災對當地農民是一場大災難。
    circumstance|n.|情況；環境|Under no circumstances should you open this door.|無論任何情況都不要打開這扇門。
  `)),
  deck('en.blue.bank.noun8', '🧩', '進階名詞 ⑧', NOUN, enList(`
    civilization|n.|文明|The museum covers four thousand years of civilization.|博物館展出四千年的文明。
    clarification|n.|說明；澄清|Please ask if you need clarification.|如果需要說明，請提出來。
    clarity|n.|清晰|She writes with great clarity.|她的文筆非常清楚。
    coincidence|n.|巧合|What a coincidence to see you here!|在這裡遇到你真巧！
    collision|n.|碰撞|The collision blocked two lanes.|那起碰撞事故堵住了兩個車道。
    combination|n.|組合；結合|Tea and lemon are a good combination.|茶配檸檬是很好的組合。
    competence|n.|能力；勝任|He proved his competence as a manager.|他證明了自己有當經理的能力。
    complexity|n.|複雜性|We didn't expect the complexity of the task.|我們沒想到這項工作這麼複雜。
    composition|n.|組成；作品|The composition of the committee has changed.|委員會的組成有變動。
    comprehension|n.|理解|The test measures reading comprehension.|這項測驗評量閱讀理解。
    compassion|n.|同情心|Good nurses show compassion.|好的護理師有同情心。
    concentration|n.|專注力|This work requires concentration.|這項工作需要專注力。
    concept|n.|概念|The concept is simple but clever.|這個概念簡單卻很聰明。
    confidentiality|n.|保密|We guarantee the confidentiality of your data.|我們保證為您的資料保密。
    conflict|n./v.|衝突|I have a schedule conflict on Friday.|我星期五的行程有衝突。|※名詞重音在前 CONflict，動詞重音在後 conFLICT
    confusion|n.|混亂；困惑|The new timetable caused some confusion.|新的時刻表造成了一些混亂。
    congestion|n.|壅塞|Road congestion is worst at six.|六點時道路最壅塞。
    conscience|n.|良心|My conscience is clear.|我問心無愧。|※和 conscious（有意識的）拼字容易搞混
    conservation|n.|保育；節約|The money supports forest conservation.|這筆錢用來支持森林保育。
    consideration|n.|考慮；體貼|After careful consideration, she accepted the offer.|經過審慎考慮，她接受了那份工作。|※Thank you for your consideration. 是求職信的固定結尾
    consistency|n.|一致性；濃稠度|Customers expect consistency in quality.|顧客期待品質始終一致。
    contamination|n.|污染|The food was recalled because of contamination.|那批食品因為遭到污染而召回。
    contradiction|n.|矛盾|There is a contradiction between the two reports.|這兩份報告有矛盾。
    controversy|n.|爭議|The new logo caused a controversy.|新的標誌引起爭議。
    counterpart|n.|職務相當的人；對應的人（物）|She met her counterpart from the Paris office.|她見了巴黎分公司和她職務相當的同仁。
    courtesy|n.|禮貌|As a courtesy, please turn off your phone.|基於禮貌，請關閉手機。
    craftsmanship|n.|工藝；手藝|The watch shows excellent craftsmanship.|這支錶展現了精湛的工藝。
    crisis|n.|危機|The company survived the crisis.|公司撐過了危機。|※複數 crises
    criticism|n.|批評|He accepts criticism well.|他能坦然接受批評。
  `)),
  deck('en.blue.bank.noun9', '🧩', '進階名詞 ⑨', NOUN, enList(`
    debris|n.|殘骸；碎片|Workers cleared the debris from the road.|工人清除了路上的殘骸。|※s 不發音，不可數
    dedication|n.|奉獻；專注投入|Thank you for your years of dedication.|感謝您多年來的付出。
    deficiency|n.|不足；缺陷|The inspection found several deficiencies.|檢查發現了幾項缺失。
    density|n.|密度|The city has a high population density.|這座城市的人口密度很高。
    depression|n.|憂鬱症；不景氣|Exercise can help people with depression.|運動對憂鬱症患者有幫助。
    depth|n.|深度|The pool has a depth of two meters.|泳池深兩公尺。
    destiny|n.|命運|She believes that people make their own destiny.|她相信命運掌握在自己手中。
    determination|n.|決心|His determination impressed the judges.|他的決心讓評審印象深刻。
    dignity|n.|尊嚴|Every patient should be treated with dignity.|每位病患都應該受到有尊嚴的對待。
    disability|n.|身心障礙|The bus has seats for people with disabilities.|公車上有身心障礙者的座位。
    disagreement|n.|意見不合|We had a small disagreement about the price.|我們對價格有些意見不合。
    disappointment|n.|失望|To our disappointment, the show was canceled.|讓我們失望的是，表演取消了。
    disaster|n.|災難|The city is ready for a natural disaster.|這座城市已做好因應天災的準備。
    discipline|n.|紀律|Working from home requires discipline.|在家工作需要自律。
    discomfort|n.|不適|You may feel some discomfort after the shot.|打針後可能會有些不舒服。
    discovery|n.|發現|The discovery of oil changed the town.|發現石油改變了那個小鎮。
    discrimination|n.|歧視|The law forbids discrimination at work.|法律禁止職場歧視。
    disease|n.|疾病|The disease spreads through water.|這種疾病會透過水傳染。
    disorder|n.|失調；混亂|He has a sleep disorder.|他有睡眠障礙。
    dissatisfaction|n.|不滿|Customers expressed their dissatisfaction.|顧客表達了不滿。
    distinction|n.|區別；優異|There is a clear distinction between the two jobs.|這兩份工作有明顯的區別。
    distress|n./v.|苦惱；使苦惱|The delay caused passengers great distress.|延誤讓乘客非常苦惱。
    disturbance|n.|干擾；騷動|We apologize for any disturbance during construction.|施工期間如有打擾，敬請見諒。
    durability|n.|耐用性|The boots are tested for durability.|這款靴子經過耐用性測試。
    ecology|n.|生態|The dam changed the ecology of the river.|水壩改變了河川的生態。
    elegance|n.|優雅|The hotel is famous for its elegance.|這間飯店以優雅聞名。
    encouragement|n.|鼓勵|My parents gave me a lot of encouragement.|我父母給了我很多鼓勵。
    endurance|n.|耐力|Long races test your endurance.|長距離賽跑考驗耐力。
    enthusiasm|n.|熱情|She speaks about her work with enthusiasm.|她談起工作充滿熱情。
    era|n.|時代|The invention marked the start of a new era.|這項發明開啟了新時代。
    essence|n.|本質；精華|Speed is the essence of our service.|速度是我們服務的精髓。
  `)),
  deck('en.blue.bank.noun10', '🧩', '進階名詞 ⑩', NOUN, enList(`
    excellence|n.|卓越|The school is known for academic excellence.|這所學校以學業卓越聞名。
    excitement|n.|興奮|The children couldn't hide their excitement.|孩子們藏不住興奮的心情。
    expectation|n.|期望|The results were above our expectations.|結果超出我們的期望。
    exploration|n.|探索；探勘|Space exploration costs a lot of money.|太空探索要花很多錢。
    explosion|n.|爆炸|The explosion broke every window.|爆炸震碎了每一扇窗戶。
    extent|n.|程度；範圍|We don't know the full extent of the damage.|我們還不清楚損害的全部範圍。
    familiarity|n.|熟悉|The job requires familiarity with tax law.|這份工作須熟悉稅法。
    fatigue|n.|疲勞|Fatigue is a common cause of accidents.|疲勞是事故的常見原因。|※字尾 -gue 發 /g/ 的音
    flexibility|n.|彈性；靈活度|The job offers a lot of flexibility.|這份工作很有彈性。
    fortune|n.|財富；運氣|He made a fortune in real estate.|他靠房地產發了大財。
    foundation|n.|基礎；基金會|The foundation gives money to schools.|那個基金會捐錢給學校。
    fraction|n.|一小部分；分數|The copy costs a fraction of the original.|複製品的價格只有原版的一小部分。
    fragment|n.|碎片|Fragments of glass covered the floor.|地板上滿是玻璃碎片。
    frequency|n.|頻率|The frequency of buses drops at night.|晚上公車班次會減少。
    friction|n.|摩擦|There is some friction between the two teams.|兩個團隊之間有些摩擦。
    frustration|n.|挫折感|He sighed in frustration.|他沮喪地嘆了一口氣。
    gesture|n.|手勢；表示|Sending flowers was a kind gesture.|送花是貼心的表示。
    goodwill|n.|善意；商譽|We offered a refund as a gesture of goodwill.|我們退費以示善意。
    gratitude|n.|感激|I'd like to express my gratitude to everyone.|我想向大家表達感激之情。
    guidance|n.|指導|New staff receive guidance from a senior worker.|新人會有資深員工指導。
    guilt|n.|內疚；有罪|He felt no guilt about leaving early.|他對提早離開毫不內疚。
    hardship|n.|艱苦；困境|Many families faced hardship last year.|去年許多家庭面臨困境。
    harmony|n.|和諧|The team works in perfect harmony.|這個團隊合作得非常融洽。
    heritage|n.|遺產（文化）|The old town is a world heritage site.|那座老城是世界遺產。
    hesitation|n.|猶豫|She accepted the job without hesitation.|她毫不猶豫地接受了那份工作。
    hospitality|n.|款待；餐旅業|Thank you for your warm hospitality.|感謝您的熱情款待。
    humidity|n.|濕度|High humidity makes the heat feel worse.|濕度高會讓人覺得更熱。
    hygiene|n.|衛生|The kitchen has strict hygiene rules.|廚房有嚴格的衛生規定。
  `)),
  deck('en.blue.bank.noun11', '🧩', '進階名詞 ⑪', NOUN, enList(`
    identity|n.|身分|You need a document to prove your identity.|您需要文件來證明身分。
    ignorance|n.|無知|The mistake came from ignorance of the rules.|這個錯誤是因為不懂規定。
    illness|n.|疾病；生病|She missed work because of illness.|她因病沒來上班。
    illusion|n.|錯覺；幻想|The mirror gives the illusion of space.|鏡子讓空間看起來變大。
    impression|n.|印象|First impressions matter in an interview.|面試時第一印象很重要。
    inability|n.|無法；沒有能力|His inability to listen caused problems.|他不懂得傾聽，因此造成問題。
    inauguration|n.|就職典禮；啟用|The inauguration of the new airport is in June.|新機場六月啟用。
    independence|n.|獨立|She values her independence.|她重視自己的獨立。
    indicator|n.|指標；指示燈|Job growth is an indicator of a healthy economy.|就業成長是經濟健全的指標。
    infection|n.|感染|Clean the cut to prevent infection.|把傷口清乾淨以防感染。
    influenza|n.|流行性感冒|Many workers were absent because of influenza.|很多員工因流感缺勤。|※口語縮寫成 flu
    ingredient|n.|食材；成分|The dish has only four ingredients.|這道菜只用了四種食材。
    inhabitant|n.|居民|The island has two hundred inhabitants.|那座島有兩百名居民。
    inheritance|n.|遺產（繼承的）|He bought a shop with his inheritance.|他用繼承的遺產買了一間店面。
    inspiration|n.|靈感；啟發|The designer finds inspiration in nature.|那位設計師從大自然找靈感。
    institution|n.|機構|The bank is the city's oldest financial institution.|那家銀行是市內最老的金融機構。
    institute|n.|學院；協會|She teaches at a language institute.|她在語言中心教書。
    intelligence|n.|智力；聰明|The game tests your intelligence.|這款遊戲考驗你的智力。
    intensity|n.|強度|The intensity of the rain increased.|雨勢變強了。
    intention|n.|意圖；打算|I have no intention of leaving the company.|我沒有離開公司的打算。
    interaction|n.|互動|The job involves daily interaction with customers.|這份工作每天要和顧客互動。
    interference|n.|干擾；干涉|Turn off your phone to avoid interference.|請關閉手機以免干擾。
    intuition|n.|直覺|She trusted her intuition and said no.|她相信直覺，拒絕了。
    involvement|n.|參與；牽涉|He denied any involvement in the matter.|他否認和這件事有任何牽連。
    isolation|n.|孤立；隔離|Working alone can lead to isolation.|獨自工作可能讓人感到孤立。
    justice|n.|正義；司法|The victims want justice.|受害者要求伸張正義。
    landmark|n.|地標|The clock tower is a famous landmark.|鐘塔是著名的地標。
    landscape|n.|風景；景觀|The train window shows a beautiful landscape.|火車窗外是美麗的風景。
    layer|n.|層|The cake has three layers.|這個蛋糕有三層。
    leisure|n.|閒暇|Read the brochure at your leisure.|請在有空時慢慢看這本手冊。
    literacy|n.|識字能力；素養|The program improves computer literacy.|這個計畫提升電腦素養。
    logic|n.|邏輯|I don't understand the logic of this rule.|我不懂這條規定的邏輯。
    longevity|n.|長壽；耐久|The island is known for the longevity of its people.|那座島的居民以長壽聞名。
    luxury|n.|奢侈；奢侈品|A long vacation is a luxury for me.|長假對我來說是一種奢侈。
  `)),
  deck('en.blue.bank.noun12', '🧩', '進階名詞 ⑫', NOUN, enList(`
    majority|n.|大多數|The majority of members agreed.|大多數會員都同意。
    minority|n.|少數|Only a small minority voted against the plan.|只有極少數人投票反對這個計畫。
    maturity|n.|成熟；到期|She handled the problem with maturity.|她成熟地處理了這個問題。
    mechanism|n.|機制；機械裝置|The door has a simple locking mechanism.|這扇門有簡單的上鎖裝置。
    migration|n.|遷移；遷徙|The data migration will take two days.|資料移轉需要兩天。
    misunderstanding|n.|誤會|There was a misunderstanding about the time.|時間上有些誤會。
    mobility|n.|行動能力；流動性|The scooter helps people with limited mobility.|電動代步車幫助行動不便的人。
    monument|n.|紀念碑；古蹟|The monument was built in memory of the soldiers.|這座紀念碑是為紀念那些士兵而建。
    motivation|n.|動力；動機|What is your motivation for changing jobs?|你換工作的動機是什麼？
    motive|n.|動機|The police don't know the motive for the crime.|警方還不知道犯案動機。
    necessity|n.|必需品；必要性|A car is a necessity in the countryside.|在鄉下車子是必需品。
    nightmare|n.|惡夢|The trip was a nightmare from start to finish.|那趟旅行從頭到尾都是惡夢。
    notion|n.|觀念；想法|He rejected the notion that bigger is better.|他不認同「越大越好」的觀念。
    novelty|n.|新奇的事物|The novelty of the new phone wore off quickly.|新手機的新鮮感很快就過了。
    nuisance|n.|討厭的人或事|The noise next door is a real nuisance.|隔壁的噪音真的很惱人。
    nutrition|n.|營養|She wrote a book about nutrition.|她寫了一本談營養的書。
    obstacle|n.|障礙|The biggest obstacle is the lack of time.|最大的障礙是時間不夠。
    occasion|n.|場合；時機|She wore the dress for a special occasion.|她為了特別的場合穿那件洋裝。
    occurrence|n.|發生的事|Heavy fog is a common occurrence here.|濃霧在這裡很常見。|※兩個 c、兩個 r
    odor|n.|氣味（多指臭味）|There is a strange odor in the basement.|地下室有股怪味。
    option|n.|選項|We have two options.|我們有兩個選項。
    origin|n.|起源；產地|The label shows the country of origin.|標籤上標示了原產國。
    outbreak|n.|爆發（疾病、戰爭）|The school closed after a flu outbreak.|流感爆發後學校停課了。
    outskirts|n.|郊外|The factory is on the outskirts of the city.|工廠在市郊。|※固定用複數
    panic|n./v.|恐慌|Don't panic if the alarm rings.|警報響時不要慌張。|※過去式 panicked
    passion|n.|熱情|His passion for food led him to open a cafe.|對美食的熱情讓他開了咖啡廳。
    peak|n.|高峰；山頂|Hotel prices reach their peak in August.|飯店價格在八月達到高峰。
    percentage|n.|百分比|What percentage of customers pay by card?|有多少百分比的顧客刷卡付款？
    phenomenon|n.|現象|Online shopping is no longer a new phenomenon.|網路購物已經不是新現象了。|※複數 phenomena
    possession|n.|所有物；擁有|Keep your personal possessions with you.|個人物品請隨身攜帶。
    possibility|n.|可能性|There is a possibility of rain tonight.|今晚可能會下雨。
  `)),
  deck('en.blue.bank.noun13', '🧩', '進階名詞 ⑬', NOUN, enList(`
    poverty|n.|貧窮|The charity helps families in poverty.|這個慈善機構幫助貧困家庭。
    precision|n.|精確|The parts are cut with great precision.|零件切割得非常精準。
    prediction|n.|預測|His prediction about the market was right.|他對市場的預測是對的。
    prejudice|n.|偏見|We must judge people without prejudice.|我們評斷人時不能有偏見。
    preservation|n.|保存；維護|The group works for the preservation of old houses.|這個團體致力於保存老房子。
    prevention|n.|預防|The poster is about fire prevention.|這張海報宣導防火。
    privacy|n.|隱私|We respect our guests' privacy.|我們尊重客人的隱私。
    privilege|n.|特權；榮幸|It is a privilege to work with you.|能和您共事是我的榮幸。
    probability|n.|機率|The probability of rain is sixty percent.|降雨機率是百分之六十。
    prosperity|n.|繁榮|The railway brought prosperity to the region.|鐵路為這個地區帶來繁榮。
    punctuality|n.|準時|Punctuality is important in this job.|這份工作很重視準時。
    rank|n./v.|等級；排名|The city ranks first in air quality.|這座城市的空氣品質排名第一。
    reaction|n.|反應|What was her reaction to the news?|她聽到消息有什麼反應？
    reality|n.|現實|In reality, the work took twice as long.|實際上，這項工作花了兩倍的時間。
    recreation|n.|休閒活動|The center offers sports and recreation.|中心提供運動和休閒活動。
    refusal|n.|拒絕|His refusal surprised everyone.|他的拒絕讓大家很意外。
    region|n.|地區|This region is famous for its wine.|這個地區以葡萄酒聞名。
    reliability|n.|可靠性|The car is known for its reliability.|這款車以可靠耐用聞名。
    relief|n.|鬆一口氣；救濟|It was a relief to hear the good news.|聽到好消息真是鬆了一口氣。
    reluctance|n.|不情願|He agreed with some reluctance.|他有點不情願地答應了。
    remainder|n.|剩餘部分|Please pay the remainder by the end of May.|餘款請在五月底前付清。
    repetition|n.|重複|Learning a language takes repetition.|學語言需要反覆練習。
    resistance|n.|抵抗；抗拒|The plan met strong resistance from residents.|計畫遭到居民強烈反對。
    reunion|n.|團聚；同學會|We hold a class reunion every five years.|我們每五年辦一次同學會。
    revolution|n.|革命；重大變革|Smartphones started a revolution in shopping.|智慧型手機掀起了購物革命。
    ritual|n.|儀式；例行習慣|Morning coffee is a daily ritual for him.|早上喝咖啡是他每天的例行儀式。
    rivalry|n.|競爭關係|There is a friendly rivalry between the two stores.|兩家店之間有良性競爭。
    satellite|n.|衛星|The satellite sends weather data every hour.|衛星每小時傳送氣象資料。
    scandal|n.|醜聞|The scandal hurt the company's sales.|醜聞影響了公司的業績。
    sculpture|n.|雕塑|There is a metal sculpture in the lobby.|大廳有一座金屬雕塑。
    sector|n.|部門；產業|Jobs in the service sector are growing.|服務業的工作機會正在增加。
    sequence|n.|順序；一連串|Follow the steps in sequence.|請依序完成這些步驟。
    shortcoming|n.|缺點|Every plan has its shortcomings.|每個計畫都有缺點。
  `)),
  deck('en.blue.bank.noun14', '🧩', '進階名詞 ⑭', NOUN, enList(`
    sibling|n.|兄弟姊妹|She is the oldest of four siblings.|她在四個兄弟姊妹中排行老大。
    simplicity|n.|簡單；簡約|Customers like the simplicity of the design.|顧客喜歡這個設計的簡約。
    species|n.|物種|The park is home to rare species.|這座公園有稀有物種棲息。|※單複數同形
    spouse|n.|配偶|You may bring your spouse to the dinner.|您可以攜伴（配偶）參加晚宴。
    stability|n.|穩定|Investors look for stability.|投資人追求穩定。
    stamina|n.|體力；耐力|You need stamina to work in a kitchen.|在廚房工作需要體力。
    stereotype|n.|刻板印象|The ad was criticized for using stereotypes.|那則廣告因為用了刻板印象遭到批評。
    strain|n./v.|壓力；拉傷|Looking at a screen all day puts strain on your eyes.|整天盯著螢幕會讓眼睛負擔很大。
    strength|n.|力量；優點|Teamwork is our greatest strength.|團隊合作是我們最大的優點。
    substance|n.|物質|The substance is safe for children.|這種物質對兒童無害。
    summit|n.|高峰會；山頂|Leaders met at a summit in Paris.|領袖們在巴黎的高峰會見面。
    survival|n.|生存|Water is necessary for survival.|水是生存所必需的。
    suspicion|n.|懷疑|My suspicion was correct.|我的懷疑是對的。
    tactic|n.|戰術；手段|Free samples are a common sales tactic.|免費試用是常見的銷售手法。
    temptation|n.|誘惑|I couldn't resist the temptation to buy it.|我抗拒不了誘惑，還是買了。
    tendency|n.|傾向|He has a tendency to talk too much.|他有話太多的傾向。
    tension|n.|緊張（關係）|There was tension between the two managers.|兩位經理之間氣氛緊張。
    territory|n.|領土；負責區域|Each salesperson has a different territory.|每位業務員負責不同的區域。
    texture|n.|質地；口感|The bread has a soft texture.|這麵包口感柔軟。
    theme|n.|主題|The theme of the party is summer.|派對的主題是夏天。
    therapy|n.|治療|Music therapy can reduce stress.|音樂治療可以減輕壓力。
    thesis|n.|論文|She is writing her thesis on marketing.|她正在寫行銷方面的論文。|※複數 theses
    threat|n.|威脅|The storm is a threat to coastal towns.|這場暴風雨威脅著沿海城鎮。
    trait|n.|特質|Patience is an important trait in a teacher.|耐心是老師的重要特質。
    uncertainty|n.|不確定|There is still uncertainty about the date.|日期還不確定。
    urgency|n.|急迫性|There is no urgency, so take your time.|這件事不急，請慢慢來。
    variation|n.|變化；差異|There is little variation in the weather here.|這裡的天氣變化不大。
    viewpoint|n.|觀點|Try to see it from the customer's viewpoint.|試著從顧客的觀點來看。
    vision|n.|視力；願景|The founder had a clear vision for the company.|創辦人對公司有清楚的願景。
    warmth|n.|溫暖|The fire gave light and warmth.|爐火帶來光亮和溫暖。
    weakness|n.|弱點|What is your greatest weakness?|你最大的弱點是什麼？
    wealth|n.|財富|She has a wealth of experience in sales.|她的銷售經驗非常豐富。|※a wealth of＝大量的
    welfare|n.|福利；福祉|The company cares about employee welfare.|這家公司重視員工福利。
    willingness|n.|意願|We appreciate your willingness to help.|感謝您願意幫忙。
    wisdom|n.|智慧|He shared the wisdom of thirty years in business.|他分享了三十年從商的智慧。
  `)),
];
