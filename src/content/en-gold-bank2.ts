// 英文金色證書單字庫 ②：高階動詞、形容詞與名詞。
import type { Unit } from '../core/types';
import { deck, enList } from './dsl';

const VERB = '高階動詞';
const ADJ = '高階形容詞';
const NOUN = '高階名詞';

export const GOLD_BANK_2: Unit[] = [
  deck('en.gold.bank.verbs10', '🏃', '高階動詞 ⑩', VERB, enList(`
    accuse|v.|指控|He was accused of stealing company secrets.|他被指控竊取公司機密。|※accuse＋人＋of
    betray|v.|背叛；洩漏|She would never betray a friend.|她絕不會背叛朋友。
    boast|v.|自誇；以擁有…自豪|The hotel boasts a rooftop pool.|這間飯店以擁有頂樓泳池自豪。
    bribe|v./n.|賄賂|The company tried to bribe an official.|那家公司試圖賄賂官員。
    burst|v./n.|爆裂；突然…起來|The box was so full that it burst open.|箱子塞得太滿，爆開了。|※過去式也是 burst
    cling|v.|緊抓；緊貼|Wet clothes cling to your skin.|濕衣服會黏在皮膚上。|※過去式 clung
    confess|v.|坦承；認罪|He confessed that he had lost the file.|他坦承弄丟了檔案。
    convict|v./n.|判…有罪；囚犯|She was convicted of tax fraud.|她被判逃漏稅有罪。|※動詞重音在後 conVICT，名詞（囚犯）重音在前 CONvict
    crumble|v.|碎裂；崩壞|The old wall is starting to crumble.|那面舊牆開始剝落了。
    deceive|v.|欺騙|The ad deceived many customers.|那則廣告欺騙了許多顧客。|※e 在 i 前面：deceive
    decay|v./n.|腐爛；衰敗|Sugar can cause teeth to decay.|糖會讓牙齒蛀掉。
    despair|n./v.|絕望|Don't despair. There is still time.|別絕望，還有時間。
    displace|v.|迫使遷離；取代|The dam displaced thousands of villagers.|水壩使數千名村民被迫搬離。
    erupt|v.|爆發；噴發|The volcano erupted last spring.|那座火山去年春天噴發了。
    evaporate|v.|蒸發；消失|The water evaporated in the sun.|水在太陽下蒸發了。
    grind|v.|磨；碾碎|The shop grinds the beans for you.|店家會幫你磨豆子。|※過去式 ground
    grip|v./n.|緊握；抓地力|These tires grip the road well.|這款輪胎抓地力很好。
    haunt|v.|縈繞於心；（鬼）出沒|That mistake still haunts him.|那個錯誤至今仍讓他耿耿於懷。
    humiliate|v.|羞辱|The manager humiliated him in front of the team.|經理在團隊面前羞辱他。
    inflate|v.|充氣；抬高（價格）|Inflate the tires before a long trip.|長途旅行前要先幫輪胎打氣。
    inflict|v.|使遭受（痛苦、損失）|The storm inflicted heavy damage on crops.|暴風雨使農作物損失慘重。
    intrude|v.|打擾；闖入|I don't want to intrude on your privacy.|我不想侵犯你的隱私。
    irrigate|v.|灌溉|Farmers irrigate the fields with river water.|農民用河水灌溉田地。
    lure|v./n.|引誘；誘惑力|Low prices lured shoppers into the store.|低價把消費者吸引進店裡。
    mimic|v.|模仿（動作、聲音）|The parrot can mimic a phone.|那隻鸚鵡會模仿電話的聲音。|※進行式 mimicking，要加 k
    mingle|v.|與人交際；混合|Guests mingled in the lobby before dinner.|晚餐前賓客在大廳互相交流。
    mourn|v.|哀悼|The town mourned the loss of its mayor.|全鎮哀悼市長過世。
  `)),
  deck('en.gold.bank.verbs11', '🏃', '高階動詞 ⑪', VERB, enList(`
    murmur|v./n.|低語|She murmured something and left.|她低聲說了些什麼就離開了。
    obsess|v.|使著迷；使過度在意|He is obsessed with punctuality.|他對準時有種執著。|※be obsessed with
    outnumber|v.|數量超過|Women outnumber men in this department.|這個部門女性比男性多。
    overshadow|v.|使失色；蓋過|The scandal overshadowed the launch.|醜聞蓋過了新品上市的光芒。
    overthrow|v.|推翻（政府）|The army tried to overthrow the government.|軍隊企圖推翻政府。
    paralyze|v.|使癱瘓|Heavy snow paralyzed the city.|大雪讓城市陷入癱瘓。
    perish|v.|喪生；（食物）腐壞|Many animals perished in the drought.|許多動物在旱災中喪生。
    pierce|v.|刺穿|The nail pierced the tire.|釘子刺穿了輪胎。
    rebel|v./n.|反抗；反叛者|Some members rebelled against the new rules.|有些成員反抗新規定。|※動詞重音在後 reBEL，名詞（反叛者）重音在前 REBel
    reinstate|v.|使復職；恢復|The airline reinstated the route.|航空公司恢復了那條航線。
    resent|v.|憤恨；不滿|He resents being treated like a beginner.|他很不滿被當成新手對待。|※後面的動詞加 -ing
    revolve|v.|旋轉；以…為中心|Her life revolves around her work.|她的生活以工作為中心。|※revolve around
    savor|v.|細細品味|Savor every bite of this cake.|這個蛋糕請細細品嚐每一口。
    shatter|v.|粉碎；破滅|The mirror fell and shattered.|鏡子掉下來摔得粉碎。
    smuggle|v.|走私|They tried to smuggle gold across the border.|他們企圖走私黃金過境。
    snatch|v.|搶奪；一把抓走|A thief snatched her purse.|小偷搶走了她的手提包。
    stagger|v.|蹣跚；錯開（時間）|The company staggers lunch breaks.|公司把午休時間錯開。
    startle|v.|使嚇一跳|The loud noise startled the guests.|巨響嚇了客人一跳。
    starve|v.|挨餓|Many birds starve in cold winters.|寒冬時很多鳥會餓死。
    sting|v./n.|刺；螫；刺痛|A bee stung me, and the sting still hurts.|有隻蜜蜂螫了我，到現在還在痛。|※過去式 stung
    stumble|v.|絆倒；結巴|She stumbled on the last step.|她在最後一階絆了一下。
    stun|v.|使震驚|The news stunned the whole office.|這個消息震驚了整個辦公室。
    subdue|v.|制伏；抑制|Guards subdued the man at the gate.|警衛在門口制伏了那名男子。
    sue|v.|控告|The customer sued the airline.|那位乘客控告了航空公司。
    suffocate|v.|窒息；悶死|The room was so hot I felt I would suffocate.|房間熱到我覺得快要窒息。
    terrify|v.|使驚恐|The thunder terrified the dog.|雷聲把狗嚇壞了。
    thrill|v./n.|使興奮；刺激感|The show thrilled the audience.|那場表演讓觀眾大呼過癮。
    tremble|v.|顫抖|His hands trembled as he spoke.|他說話時雙手顫抖。
    vow|v./n.|誓言；發誓|She vowed never to be late again.|她發誓再也不遲到。
    yearn|v.|渴望|He yearns for a quieter life.|他渴望更平靜的生活。
  `)),
  deck('en.gold.bank.adj7', '🎨', '高階形容詞 ⑦', ADJ, enList(`
    arrogant|adj.|傲慢的|His arrogant tone upset the client.|他傲慢的語氣惹客戶不高興。
    autonomous|adj.|自主的；自動駕駛的|The company is testing autonomous trucks.|那家公司正在測試自駕卡車。
    breathtaking|adj.|令人屏息的|The view from the bridge is breathtaking.|橋上的景色美得令人屏息。
    chaotic|adj.|混亂的|The first day of the sale was chaotic.|特賣第一天一片混亂。|※ch 發 /k/ 的音
    glamorous|adj.|光鮮亮麗的|Her job is less glamorous than it looks.|她的工作沒有看起來那麼光鮮亮麗。
    gloomy|adj.|陰沉的；悲觀的|The report paints a gloomy picture.|那份報告描繪出悲觀的景象。
    gigantic|adj.|極巨大的|A gigantic sign hangs over the entrance.|入口上方掛著一個巨大的招牌。
    hilarious|adj.|極為好笑的|The host told a hilarious story.|主持人講了一個超好笑的故事。
    hollow|adj.|中空的；空洞的|The walls are thin and hollow.|牆壁又薄又空心。
    infectious|adj.|傳染性的；有感染力的|She has an infectious laugh.|她的笑聲很有感染力。
    inflexible|adj.|缺乏彈性的|The schedule is inflexible.|行程表沒有彈性。
    invaluable|adj.|極寶貴的|Your advice has been invaluable.|你的建議非常寶貴。|※不是「沒有價值」，而是「珍貴到無法估價」
    invisible|adj.|看不見的|The repair is almost invisible.|修補的痕跡幾乎看不出來。
    ironic|adj.|諷刺的|It is ironic that the safety office caught fire.|安全辦公室失火，真是諷刺。
    irresistible|adj.|難以抗拒的|The smell of coffee was irresistible.|咖啡香讓人難以抗拒。
    legendary|adj.|傳奇的|The chef is legendary in this city.|那位主廚在這座城市是傳奇人物。
    majestic|adj.|雄偉的|Majestic mountains surround the lake.|雄偉的群山環繞著湖泊。
    miscellaneous|adj.|各種雜項的|Put it under miscellaneous expenses.|把它列在雜項支出。
    misleading|adj.|誤導的|The label is misleading.|這個標籤會誤導人。
    notorious|adj.|惡名昭彰的|The road is notorious for accidents.|那條路以事故多出名。|※famous 是好的出名，notorious 是壞的
    obscure|adj./v.|鮮為人知的；遮蔽|She reads obscure old novels.|她讀鮮為人知的舊小說。
    outrageous|adj.|離譜的|The prices at the airport are outrageous.|機場的價格貴得離譜。
    outspoken|adj.|直言不諱的|He is an outspoken critic of the plan.|他公開直率地批評這個計畫。
    peculiar|adj.|奇特的；特有的|The cheese has a peculiar smell.|這種起司有股奇特的味道。
    perilous|adj.|危險重重的|They made a perilous journey across the desert.|他們踏上橫越沙漠的危險旅程。
    perpetual|adj.|永久的；不斷的|The city lives with perpetual traffic.|這座城市永遠都在塞車。
  `)),
  deck('en.gold.bank.adj8', '🎨', '高階形容詞 ⑧', ADJ, enList(`
    preoccupied|adj.|心事重重的|You seem preoccupied today.|你今天好像心事重重。|※preoccupied with
    priceless|adj.|無價的|The museum guards priceless paintings.|那座博物館守護著無價的畫作。
    provocative|adj.|挑釁的；發人深省的|The article asks provocative questions.|那篇文章提出發人深省的問題。
    radiant|adj.|容光煥發的；燦爛的|The bride looked radiant.|新娘看起來容光煥發。
    rugged|adj.|崎嶇的；耐用的|The truck is built for rugged roads.|這款卡車是為崎嶇道路設計的。
    ruthless|adj.|無情的|Competition in this industry is ruthless.|這個產業的競爭很無情。
    sacred|adj.|神聖的|This mountain is sacred to local people.|這座山對當地人來說很神聖。
    serene|adj.|寧靜安詳的|The spa has a serene atmosphere.|那家水療中心氣氛寧靜安詳。
    shabby|adj.|破舊的|The hotel is cheap but shabby.|那家旅館便宜但破舊。
    solemn|adj.|莊嚴的；嚴肅的|It was a solemn ceremony.|那是莊嚴的典禮。|※n 不發音
    spiritual|adj.|精神上的；心靈的|He went on a spiritual journey.|他踏上心靈之旅。
    splendid|adj.|極好的；華麗的|We had splendid weather all week.|我們整個星期天氣都好極了。
    spotless|adj.|一塵不染的|The kitchen was spotless.|廚房一塵不染。
    sterile|adj.|無菌的；貧瘠的|Use only sterile bandages.|只能使用無菌繃帶。
    synthetic|adj.|合成的|The jacket is made of synthetic fibers.|這件外套用合成纖維製成。
    tense|adj./n.|緊張的；（文法）時態|The talks were long and tense.|協商又長又緊張。
    timid|adj.|膽怯的|She was timid at first but soon made friends.|她起初很怕生，但很快就交到朋友。
    tolerant|adj.|寬容的|The city is open and tolerant.|這座城市開放又包容。
    tragic|adj.|悲劇的；悲慘的|It was a tragic accident.|那是一場悲慘的意外。
    unbearable|adj.|無法忍受的|The heat was unbearable.|熱得讓人受不了。
    unconscious|adj.|失去意識的|He was unconscious for ten minutes.|他昏迷了十分鐘。
    uneven|adj.|不平坦的；不均的|Watch your step. The path is uneven.|小心腳步，路面不平。
    uninterrupted|adj.|不間斷的|The battery gives ten hours of uninterrupted use.|這顆電池可連續使用十小時。
    vain|adj.|徒勞的；愛慕虛榮的|He made a vain attempt to stop the leak.|他想堵住漏水，但白費力氣。|※in vain＝白費力氣
    vicious|adj.|惡意的；凶猛的|It is a vicious circle of debt.|那是債務的惡性循環。
    wary|adj.|小心提防的|Be wary of emails from strangers.|要小心陌生人寄來的信。|※wary of
    weary|adj.|疲倦的|The weary travelers sat down to rest.|疲倦的旅人坐下來休息。
  `)),
  deck('en.gold.bank.noun5', '🧩', '高階名詞 ⑤', NOUN, enList(`
    census|n.|人口普查|The census is taken every ten years.|人口普查每十年進行一次。
    chaos|n.|混亂|The strike caused chaos at the station.|罷工讓車站一片混亂。|※ch 發 /k/ 的音
    downpour|n.|傾盆大雨|We got caught in a sudden downpour.|我們遇上突如其來的傾盆大雨。
    eclipse|n.|（日、月）蝕|People gathered to watch the eclipse.|人們聚在一起觀看日蝕。
    epidemic|n./adj.|流行病；流行的|The country is fighting a flu epidemic.|該國正在對抗流感疫情。
    famine|n.|饑荒|The drought led to a famine.|旱災導致饑荒。
    feat|n.|壯舉|The tunnel is a feat of engineering.|那座隧道是工程上的壯舉。|※和 feet（腳）同音
    fury|n.|狂怒|The decision caused public fury.|那項決定激起民眾的怒火。
    grief|n.|悲痛|She took time off to deal with her grief.|她請假平復悲痛。
    heir|n.|繼承人|He is the only heir to the family business.|他是家族事業唯一的繼承人。|※h 不發音，和 air 同音
    hostage|n.|人質|The hostages were released unharmed.|人質平安獲釋。
    immunity|n.|免疫力；豁免|The shot gives immunity against the flu.|打這一針能對流感免疫。
    irony|n.|諷刺|The irony is that he sells umbrellas but hates rain.|諷刺的是，他賣雨傘卻討厭下雨。
    juvenile|adj./n.|青少年的；少年|The center helps juvenile patients.|這個中心幫助青少年病患。
    menace|n./v.|威脅；討厭鬼|Drunk drivers are a menace on the road.|酒駕是道路上的一大威脅。
    mercy|n.|仁慈；憐憫|The judge showed no mercy.|法官毫不留情。
    metaphor|n.|隱喻|The poem uses the sea as a metaphor for life.|這首詩用大海隱喻人生。
    mischief|n.|惡作劇|The boys are always getting into mischief.|那些男孩老是調皮搗蛋。
    misery|n.|悲慘；痛苦|The war brought misery to millions.|戰爭為數百萬人帶來痛苦。
    monarch|n.|君主|The monarch opened the parliament.|君主主持了國會開議。|※ch 發 /k/ 的音
    myth|n.|神話；迷思|It is a myth that cold weather causes colds.|「天氣冷會感冒」是一種迷思。
    oath|n.|誓言；宣誓|Witnesses must take an oath in court.|證人在法庭上必須宣誓。
    obesity|n.|肥胖|Obesity is a growing health problem.|肥胖是日益嚴重的健康問題。
    ordeal|n.|煎熬；磨難|Getting a visa was quite an ordeal.|辦簽證真是一番折騰。
  `)),
  deck('en.gold.bank.noun6', '🧩', '高階名詞 ⑥', NOUN, enList(`
    outrage|n./v.|憤慨；激怒|The price increase caused outrage.|漲價引發眾怒。
    peril|n.|危險（書面語）|The ship was in great peril.|那艘船陷入極大的危險。
    quest|n.|追尋；探索|The team is on a quest for new ideas.|團隊正在尋找新點子。
    rage|n.|盛怒|He shouted in a fit of rage.|他一時盛怒而大吼。
    refuge|n.|避難；避難所|They took refuge in a school gym.|他們在學校體育館避難。
    remnant|n.|殘餘；零頭布|The shop sells carpet remnants cheaply.|那家店便宜賣地毯零頭。
    resentment|n.|怨恨|The pay gap caused resentment among the staff.|薪資差距引起員工不滿。
    residue|n.|殘留物|Rinse well to remove any soap residue.|請沖洗乾淨，去除肥皂殘留。
    revenge|n.|報復|The movie is a story of revenge.|這部電影講的是復仇的故事。
    satire|n.|諷刺作品|The play is a satire of office life.|這齣戲是諷刺辦公室生活的作品。
    scarcity|n.|稀少；缺乏|The scarcity of water limits farming.|缺水限制了農業發展。
    sensation|n.|感覺；轟動|The young singer became an overnight sensation.|那位年輕歌手一夜爆紅。
    sincerity|n.|真誠|Customers can feel your sincerity.|顧客感受得到你的真誠。
    skeleton|n.|骨架；骨骼|The museum displays a dinosaur skeleton.|博物館展出恐龍骨架。
    solidarity|n.|團結一致|Workers marched in solidarity.|工人遊行以示團結。
    solitude|n.|獨處|She enjoys the solitude of the mountains.|她享受山中的獨處時光。
    spectacle|n.|奇觀；壯觀場面|The parade was quite a spectacle.|那場遊行場面非常壯觀。
    spectrum|n.|範圍；光譜|The class covers a wide spectrum of topics.|這門課涵蓋的主題範圍很廣。|※複數 spectra
    superstition|n.|迷信|Fear of the number four is a common superstition in Taiwan.|害怕數字四是台灣常見的迷信。
    symmetry|n.|對稱|The garden is designed with perfect symmetry.|這座花園設計得完美對稱。
    syndrome|n.|症候群|Long hours can lead to burnout syndrome.|長時間工作可能導致過勞症候群。
    temperament|n.|性情|The dog has a calm temperament.|這隻狗性情溫和。
    testimony|n.|證詞|Her testimony helped solve the case.|她的證詞幫助破案。
    trauma|n.|創傷|The therapist treats children with trauma.|那位治療師治療有創傷的兒童。
    triumph|n./v.|勝利；成功|The product launch was a triumph.|產品上市大獲成功。
    uproar|n.|騷動；譁然|The decision caused an uproar.|那項決定引起一片譁然。
    veteran|n./adj.|老手；退伍軍人|She is a veteran of the hotel industry.|她是飯店業的老手。
    virtue|n.|美德；優點|Patience is a virtue.|耐心是一種美德。
  `)),
];
