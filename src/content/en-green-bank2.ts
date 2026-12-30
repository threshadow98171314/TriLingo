// 英文綠色證書單字庫 ②：介系詞與轉折詞、商務動詞、形容詞、副詞、職稱、公司、文件與設備。
import type { Unit } from '../core/types';
import { deck, enList } from './dsl';

const CORE = '商務必背字';
const PEOPLE = '人事與行銷';
const BIZ = '科技、公司與市場';
const DOCS = '法務、文件與活動';
const OPS = '財務與營運';

export const GREEN_BANK_2: Unit[] = [
  deck('en.green.bank.link2', '🔗', '介系詞與轉折詞（Part 5 常考）', CORE, enList(`
    except|prep./conj.|除了…之外|We are open every day except Sunday.|我們除了星期日每天都營業。|※和 accept（接受）聽起來很像
    despite|prep.|儘管|The picnic went ahead despite the rain.|儘管下雨，野餐還是照常舉行。|※後面接名詞；接句子要用 although
    per|prep.|每|The room costs ninety dollars per night.|房價每晚九十美元。
    via|prep.|經由；透過|You will receive the tickets via email.|您會透過電子郵件收到票券。
    throughout|prep.|遍及；從頭到尾|Free water is available throughout the event.|活動期間全程提供免費飲水。
    including|prep.|包括|The price is fifty dollars, including tax.|價格含稅五十美元。
    excluding|prep.|不包括|The tour takes three hours, excluding lunch.|行程三個小時，不含午餐時間。
    concerning|prep.|關於（正式）|We received a letter concerning the parking rules.|我們收到一封關於停車規定的信。
    considering|prep./conj.|就…而言；考慮到|Considering the price, the quality is good.|以這個價格來說，品質不錯。
    underneath|prep.|在…底下|The power switch is underneath the desk.|電源開關在桌子底下。
    wherever|conj./adv.|無論哪裡|You can work wherever you like.|你想在哪裡工作都可以。
    whichever|pron./det.|無論哪一個|Take whichever seat you prefer.|喜歡哪個座位就坐哪個。
    moreover|adv.|此外；而且|The plan is cheap. Moreover, it saves time.|這個方案便宜，而且省時間。
    furthermore|adv.|再者（正式）|The office is old. Furthermore, it is too small.|辦公室很舊，再者，空間也太小。
    nevertheless|adv.|儘管如此|It was raining. Nevertheless, many people came.|雖然下雨，還是來了很多人。
    nonetheless|adv.|儘管如此（正式）|The task was hard. Nonetheless, they finished it.|任務很難，但他們還是完成了。
    consequently|adv.|因此；結果|The road was closed. Consequently, I was late.|道路封閉，所以我遲到了。
    hence|adv.|因此（書面語）|Demand is low, hence the discount.|需求很低，所以才打折。
    thus|adv.|因此；如此（書面語）|The new machine is faster, thus saving time.|新機器比較快，因此省下時間。
    indeed|adv.|的確|The view is indeed beautiful.|景色的確很美。
    similarly|adv.|同樣地|Similarly, hotel prices went up last month.|同樣地，上個月飯店價格也漲了。
    importantly|adv.|重要的是|More importantly, the product is safe.|更重要的是，這項產品很安全。
  `)),
  deck('en.green.bank.verbs3', '🏃', '商務動詞 ③', CORE, enList(`
    affect|v.|影響|The storm will affect all flights.|暴風雨會影響所有航班。|※動詞是 affect，名詞是 effect
    approach|v./n.|接近；方法|A salesperson approached the customer.|一名店員走近那位客人。|※後面直接接受詞，不加 to
    assume|v.|假設；以為|I assume the meeting is still on.|我想會議應該照常舉行。
    attempt|v./n.|嘗試；企圖|He attempted to fix the machine himself.|他試著自己修機器。
    associate|v./n.|聯想；同事|Many people associate red with luck.|很多人把紅色和好運聯想在一起。|※associate A with B；動詞的 -ate 唸成 eight 的音，名詞（同事）的 -ate 輕輕唸過
    alter|v.|修改；改變|The tailor can alter these pants.|裁縫師可以修改這條褲子。
    classify|v.|分類|The files are classified by year.|檔案依年份分類。
    commit|v.|承諾；犯（錯、罪）|We are committed to good service.|我們致力於提供優質服務。|※be committed to 後面接名詞或 -ing
    concentrate|v.|專心；集中|I can't concentrate with this noise.|這麼吵我沒辦法專心。|※concentrate on
    confuse|v.|使困惑；搞混|The new signs confused drivers.|新的標誌讓駕駛搞混了。
    congratulate|v.|恭喜（某人）|We congratulated her on her promotion.|我們恭喜她升遷。|※congratulate＋人＋on＋事
    construct|v.|建造|The city plans to construct a new bridge.|市政府計畫蓋一座新橋。
    consume|v.|消耗；食用|The new model consumes less power.|新款比較省電。
    correspond|v.|相符；通信|The numbers correspond to the seats on the map.|這些號碼對應圖上的座位。
    customize|v.|客製化|You can customize the color of the case.|您可以自訂保護殼的顏色。
    declare|v.|申報；宣布|Do you have anything to declare?|您有東西要申報嗎？|※過海關時常聽到的問句
    define|v.|下定義；界定|The contract defines each person's duties.|合約界定了每個人的職責。
    deny|v.|否認；拒絕|The company denied the rumor.|公司否認了那個傳聞。
    depart|v.|出發；離開|The ferry departs from Pier Three.|渡輪從三號碼頭出發。
    deserve|v.|值得；應得|The team deserves a break.|這個團隊應該休息一下。
    design|v./n.|設計|She designs packages for food companies.|她為食品公司設計包裝。
    detect|v.|偵測；察覺|The sensor detects smoke.|感應器會偵測煙霧。
    diagnose|v.|診斷|The doctor diagnosed the problem quickly.|醫生很快就診斷出問題。
    disappoint|v.|使失望|We don't want to disappoint our customers.|我們不想讓客人失望。
    discard|v.|丟棄|Discard the milk after the expiration date.|牛奶過了有效期限請丟掉。
  `)),
  deck('en.green.bank.verbs4', '🏃', '商務動詞 ④', CORE, enList(`
    discourage|v.|勸阻；使氣餒|High fees discourage people from driving downtown.|高額費用讓人不想開車進市區。
    distinguish|v.|區分；辨別|It is hard to distinguish the two brands.|這兩個牌子很難區分。
    distract|v.|使分心|Please don't distract the driver.|請勿讓司機分心。
    disturb|v.|打擾|Do not disturb the guests in room six.|請勿打擾六號房的客人。
    drain|v./n.|排水；排水管|Drain the pasta and add the sauce.|把麵瀝乾再加醬汁。
    edit|v.|編輯；修改|She edits articles for a travel website.|她替旅遊網站編輯文章。
    educate|v.|教育|The posters educate visitors about safety.|這些海報教導訪客注意安全。
    elect|v.|選舉；推選|They elected her as chairperson.|他們推選她當主席。
    embarrass|v.|使尷尬|The question embarrassed him.|那個問題讓他很尷尬。
    emerge|v.|浮現；出現|A new problem emerged during testing.|測試時出現了新的問題。
    enable|v.|使能夠|The app enables users to pay by phone.|這個 App 讓使用者可以用手機付款。|※enable＋人＋to
    encounter|v./n.|遇到（困難）；相遇|We encountered a problem with the software.|我們遇到軟體上的問題。
    enlarge|v.|放大；擴大|Can you enlarge this photo?|你可以把這張照片放大嗎？
    entertain|v.|娛樂；招待|He often entertains clients at this restaurant.|他常在這家餐廳招待客戶。
    equip|v.|配備|The gym is equipped with new machines.|健身房配有新器材。|※be equipped with
    erase|v.|擦掉；刪除|Please erase the whiteboard after the meeting.|開完會請把白板擦乾淨。
    exclude|v.|排除；不包括|The price excludes delivery.|價格不包含運費。
    execute|v.|執行|The team executed the plan perfectly.|團隊完美執行了計畫。
    explore|v.|探索；探討|We are exploring new markets in Asia.|我們正在探索亞洲的新市場。
    expose|v.|暴露；使接觸|Don't expose the battery to heat.|不要讓電池受熱。
    familiarize|v.|使熟悉|Please familiarize yourself with the rules.|請先熟悉這些規定。
    fasten|v.|繫緊；扣牢|Fasten the rope to the hook.|把繩子繫在掛鉤上。|※t 不發音
    forbid|v.|禁止|Smoking is forbidden in the building.|大樓內禁止吸菸。|※過去分詞 forbidden
    forgive|v.|原諒|Please forgive the late reply.|請原諒我這麼晚回覆。
    frustrate|v.|使沮喪；使受挫|Slow internet frustrates our staff.|網路太慢讓員工很沮喪。
    furnish|v.|布置家具；提供|The apartment is furnished with a bed and a desk.|這間公寓附床和書桌。
  `)),
  deck('en.green.bank.verbs5', '🏃', '商務動詞 ⑤', CORE, enList(`
    guard|v./n.|看守；警衛|A man guards the entrance at night.|晚上有一名男子看守入口。
    hesitate|v.|猶豫|Please do not hesitate to contact us.|有問題請隨時和我們聯絡。|※商業書信的固定用語
    highlight|v./n.|強調；重點|The report highlights three problems.|報告強調了三個問題。
    ignore|v.|忽略；不理會|Please ignore the last email.|請忽略上一封電子郵件。
    inherit|v.|繼承|She inherited the shop from her father.|她從父親那裡繼承了這家店。
    interfere|v.|妨礙；干涉|Phones may interfere with the equipment.|手機可能會干擾設備。|※interfere with
    interpret|v.|口譯；解讀|He interpreted for the visitors from Korea.|他為韓國來的訪客口譯。
    isolate|v.|隔離；使孤立|The snow isolated the village for a week.|大雪讓村子與外界隔絕了一週。
    lengthen|v.|加長；延長|They decided to lengthen the training period.|他們決定延長訓練期間。
    memorize|v.|背起來；熟記|I memorized my speech.|我把演講稿背起來了。
    misplace|v.|忘了放哪裡|I misplaced my employee badge.|我忘了把員工證放在哪裡。
    misunderstand|v.|誤解|Some customers misunderstand the return policy.|有些客人會誤解退貨規定。|※過去式 misunderstood
    modernize|v.|使現代化|The hotel modernized all its rooms.|飯店把所有客房都改建得更現代化。
    multiply|v.|乘；大幅增加|Multiply the price by the number of guests.|把價格乘上賓客人數。
    neglect|v.|疏忽；忽視|Don't neglect regular maintenance.|不要疏忽定期保養。
    oppose|v.|反對|Local residents oppose the new airport.|當地居民反對蓋新機場。
    originate|v.|起源於|The dish originated in Italy.|這道菜起源於義大利。
    overcome|v.|克服|The team worked hard to overcome the problem.|團隊努力克服了問題。|※過去式 overcame
    owe|v.|欠|You still owe forty dollars.|您還欠四十美元。
    pronounce|v.|發音；念|I can't pronounce the name of this street.|這條街的名字我不會念。
    quit|v.|辭職；戒掉|He quit his job to start a business.|他辭職去創業。
    refresh|v.|使提神；重新整理（網頁）|Refresh the page to see the new price.|重新整理頁面就能看到新價格。
    regulate|v.|規範；調節|The system regulates the room temperature.|這個系統會調節室溫。
  `)),
  deck('en.green.bank.verbs6', '🏃', '商務動詞 ⑥', CORE, enList(`
    rehearse|v.|排練|The team rehearsed the presentation twice.|團隊把簡報排練了兩次。
    reopen|v.|重新開幕|The store will reopen after the repairs.|店面整修後會重新開幕。
    resemble|v.|長得像；類似|The new logo resembles the old one.|新標誌和舊的很像。|※後面直接接受詞，不加 to
    reside|v.|居住（正式）|She currently resides in Tokyo.|她目前居住在東京。
    resist|v.|抗拒；抵抗|This material resists heat.|這種材料耐熱。
    restrict|v.|限制|Parking is restricted to residents.|停車位僅限住戶使用。
    reverse|v./adj./n.|倒車；反轉；相反的|He reversed the car into the garage.|他把車倒進車庫。
    rotate|v.|輪流；旋轉|Staff rotate between the two branches.|員工在兩家分店之間輪調。
    ruin|v./n.|毀掉；廢墟|The rain ruined our plans.|雨毀了我們的計畫。
    scatter|v.|散落；撒|Papers were scattered on the floor.|紙張散落一地。
    shorten|v.|縮短|We shortened the meeting to thirty minutes.|我們把會議縮短成三十分鐘。
    soften|v.|使變軟；緩和|This cream softens dry hands.|這款乳霜能讓乾燥的雙手變柔軟。|※t 不發音
    struggle|v./n.|掙扎；努力克服|Small shops are struggling to survive.|小店家正努力求生存。
    subtract|v.|減去|Subtract the discount from the total.|從總金額扣掉折扣。
    suppose|v.|猜想；認為|I suppose we could leave earlier.|我想我們可以早點出發。|※be supposed to＝應該要
    surrender|v.|投降；交出|You must surrender your badge when you leave.|離職時必須繳回識別證。
    threaten|v.|威脅|The strike threatens to delay shipments.|罷工恐怕會延誤出貨。
    tolerate|v.|容忍|We do not tolerate rude behavior.|我們不容忍無禮的行為。
    trace|v./n.|追查；痕跡|The police traced the call to a hotel.|警方追查到那通電話來自一家飯店。
    transmit|v.|傳送；傳染|The device transmits data every hour.|這個裝置每小時傳送一次資料。
    trigger|v./n.|引發；觸發|Smoke will trigger the alarm.|煙霧會觸發警報。
    undo|v.|復原；解開|Press this key to undo the last change.|按這個鍵可以復原上一個動作。
    unfold|v.|展開；攤開|She unfolded the map on the table.|她在桌上攤開地圖。
    unpack|v.|打開行李；拆箱|I haven't unpacked my suitcase yet.|我的行李箱還沒整理。
    vanish|v.|消失（突然）|The file vanished from my computer.|那個檔案從我電腦裡消失了。
    weaken|v.|變弱；使變弱|The storm weakened overnight.|暴風雨一夜之間減弱了。
    widen|v.|拓寬|The city will widen this road.|市政府要拓寬這條路。
    worsen|v.|惡化|Traffic worsens every winter.|每年冬天交通都會惡化。
  `)),
  deck('en.green.bank.adj2', '🎨', '商務形容詞 ②', CORE, enList(`
    additional|adj.|額外的|There is no additional charge for breakfast.|早餐不另外收費。
    adjustable|adj.|可調整的|The chair has an adjustable back.|這張椅子的椅背可以調整。
    administrative|adj.|行政的|She does administrative work.|她做行政工作。
    agricultural|adj.|農業的|The region exports agricultural products.|這個地區出口農產品。
    bilingual|adj.|雙語的|We need a bilingual receptionist.|我們需要一位雙語接待員。
    brief|adj.|簡短的|He gave a brief summary.|他做了簡短的總結。
    brilliant|adj.|傑出的；燦爛的|That's a brilliant idea.|那真是個絕妙的點子。
    bulky|adj.|體積大的|Bulky items cost more to ship.|大型物品的運費比較高。
    certified|adj.|合格的；有認證的|He is a certified accountant.|他是有執照的會計師。
    challenging|adj.|有挑戰性的|The new job is challenging but fun.|新工作有挑戰性，但很有趣。
    charitable|adj.|慈善的|The money goes to a charitable organization.|這筆錢會捐給慈善機構。
    civil|adj.|公民的；民事的|It is a civil case, not a criminal one.|這是民事案件，不是刑事案件。|※civil engineer 是「土木工程師」
    classic|adj./n.|經典的；經典作品|It is a classic Italian dish.|這是經典的義大利菜。
    clerical|adj.|文書的|The job includes clerical duties.|這份工作包含文書作業。
    coastal|adj.|沿海的|The train passes several coastal towns.|火車會經過幾個沿海小鎮。
    colorful|adj.|色彩鮮豔的|The market is colorful and lively.|市場色彩繽紛又熱鬧。
    compact|adj.|小巧的|A compact car is easy to park.|小型車很好停。
    complicated|adj.|複雜的|The form is too complicated.|這張表格太複雜了。
    confusing|adj.|令人困惑的|The map is confusing.|這張地圖看得人一頭霧水。
    conscious|adj.|有意識的；清醒的|Shoppers are more conscious of prices now.|現在消費者更在意價格。
    convincing|adj.|有說服力的|Her presentation was convincing.|她的簡報很有說服力。
    cozy|adj.|舒適溫馨的|The cafe is small but cozy.|那家咖啡廳雖小但很溫馨。
    crispy|adj.|酥脆的|The fried chicken is hot and crispy.|炸雞又熱又酥脆。
  `)),
  deck('en.green.bank.adj3', '🎨', '商務形容詞 ③', CORE, enList(`
    decorative|adj.|裝飾性的|The box is purely decorative.|那個盒子純粹是裝飾用的。
    delicate|adj.|易碎的；細緻的|Delicate items are packed by hand.|易碎物品由人工包裝。
    dense|adj.|濃密的；密集的|Dense fog closed the bridge.|濃霧讓大橋封閉。
    dental|adj.|牙科的|The plan covers dental care.|這個方案包含牙科診療。
    dependent|adj.|依賴的|The town is dependent on tourism.|這個小鎮依賴觀光業。|※dependent on；independent of
    disappointing|adj.|令人失望的|Sales were disappointing last quarter.|上一季的銷售令人失望。
    disposable|adj.|拋棄式的|We no longer use disposable cups.|我們不再使用免洗杯。
    dissatisfied|adj.|不滿意的|Dissatisfied customers can get a refund.|不滿意的顧客可以退費。
    dramatic|adj.|劇烈的；戲劇性的|There was a dramatic drop in prices.|價格大幅下跌。
    educational|adj.|教育的；有教育意義的|The museum offers educational programs.|博物館提供教育課程。
    elegant|adj.|優雅的|The lobby is simple and elegant.|大廳簡約又優雅。
    electrical|adj.|電氣的|The fire was caused by an electrical problem.|火災是電線問題引起的。
    elementary|adj.|基本的；初級的|She teaches at an elementary school.|她在小學教書。
    emotional|adj.|情緒的；激動的|He gave an emotional farewell speech.|他發表了感人的告別演說。
    entertaining|adj.|有娛樂性的|The host was very entertaining.|主持人非常逗趣。
    everyday|adj.|日常的|These shoes are for everyday use.|這雙鞋適合日常穿著。|※形容詞寫成一個字；「每天」是 every day 兩個字
    exotic|adj.|異國風情的|The shop sells exotic plants.|那家店賣來自異國的植物。
    external|adj.|外部的|We hired an external consultant.|我們聘請了外部顧問。
    internal|adj.|內部的|This memo is for internal use only.|這份備忘錄僅供內部使用。
    extraordinary|adj.|非凡的|She has an extraordinary memory.|她有非凡的記憶力。
    faulty|adj.|有瑕疵的；故障的|Return faulty items within seven days.|瑕疵品請於七天內退回。
    fascinating|adj.|迷人的；引人入勝的|The lecture on robots was fascinating.|那場機器人講座引人入勝。
    flammable|adj.|易燃的|Keep flammable liquids away from heat.|易燃液體要遠離熱源。|※inflammable 也是「易燃的」，不是相反詞
    handy|adj.|便利的；手邊的|Keep a pen handy during the call.|講電話時手邊放一支筆。
  `)),
  deck('en.green.bank.adj4', '🎨', '商務形容詞 ④', CORE, enList(`
    impatient|adj.|不耐煩的|Customers became impatient with the long wait.|客人等太久，開始不耐煩。
    impressive|adj.|令人印象深刻的|Your sales record is impressive.|你的銷售紀錄令人佩服。
    inaccurate|adj.|不正確的|The report contains inaccurate figures.|報告裡有不正確的數字。
    incomplete|adj.|不完整的|Incomplete forms will not be accepted.|未填完的表格不予受理。
    incorrect|adj.|錯誤的；不正確的|The address on the invoice is incorrect.|請款單上的地址不對。
    inconvenient|adj.|不方便的|Is this an inconvenient time to talk?|現在不方便說話嗎？
    incredible|adj.|難以置信的|The response to the ad was incredible.|那則廣告的迴響令人難以置信。
    individual|adj./n.|個別的；個人|Each room has an individual heater.|每個房間都有獨立的暖氣。
    industrial|adj.|工業的|The factory is in an industrial area.|工廠位於工業區。
    informal|adj.|非正式的|It was an informal meeting over coffee.|那是喝咖啡時的非正式會面。
    inner|adj.|內部的；內側的|Put the ticket in the inner pocket.|把票放在內側口袋。
    innocent|adj.|無辜的；天真的|The court found him innocent.|法院判他無罪。
    insufficient|adj.|不足的|The payment failed because of insufficient funds.|因為餘額不足，付款失敗。
    intense|adj.|激烈的；強烈的|Competition for the job was intense.|這份工作競爭激烈。
    interactive|adj.|互動式的|Children love the interactive displays.|孩子們很喜歡互動展示。
    intermediate|adj.|中級的|This is an intermediate English class.|這是中級英文班。
    irregular|adj.|不規則的；不固定的|Nurses often work irregular hours.|護理師的上班時間常常不固定。
    lengthy|adj.|冗長的|There was a lengthy delay at the airport.|機場延誤了很久。
    limited|adj.|有限的|Seating is limited, so arrive early.|座位有限，請早點到。
    luxurious|adj.|豪華的|They stayed in a luxurious suite.|他們住在豪華套房。
    massive|adj.|龐大的；大量的|The company made a massive investment in robots.|公司在機器人上投資了巨額資金。
    mechanical|adj.|機械的|The flight was delayed by a mechanical problem.|班機因機械問題延誤。
    memorable|adj.|難忘的|Thank you for a memorable evening.|謝謝你們帶來難忘的夜晚。
    multiple|adj.|多個的|We received multiple orders this morning.|我們今天早上收到多筆訂單。
    nationwide|adj./adv.|全國性的；在全國|The chain has fifty stores nationwide.|這家連鎖店在全國有五十家分店。
    nonprofit|adj.|非營利的|The shelter is run by a nonprofit group.|收容所由非營利團體經營。
    nutritious|adj.|有營養的|The cafeteria serves nutritious meals.|員工餐廳供應營養的餐點。
    ongoing|adj.|進行中的|Repairs on the bridge are ongoing.|橋梁的修繕仍在進行中。
    outgoing|adj.|外向的；即將離任的|Salespeople should be friendly and outgoing.|業務員應該親切外向。
  `)),
  deck('en.green.bank.adj5', '🎨', '商務形容詞 ⑤', CORE, enList(`
    realistic|adj.|實際的；逼真的|Set a realistic sales goal.|請訂出實際可行的銷售目標。
    rechargeable|adj.|可充電的|The lamp uses a rechargeable battery.|這盞燈使用充電電池。
    regional|adj.|地區的|She is the regional manager for Asia.|她是亞洲區經理。
    risky|adj.|有風險的|Investing all your money is risky.|把錢全部拿去投資很冒險。
    satisfactory|adj.|令人滿意的（合格的）|The results of the test were satisfactory.|測試結果令人滿意。
    scenic|adj.|風景優美的|We took the scenic route home.|我們走風景優美的路線回家。
    secondhand|adj.|二手的|He buys secondhand furniture.|他買二手家具。
    slippery|adj.|滑的|Caution: slippery when wet.|小心地滑。
    spectacular|adj.|壯觀的|The fireworks were spectacular.|煙火非常壯觀。
    stressful|adj.|壓力大的|Moving is always stressful.|搬家總是讓人壓力很大。
    sturdy|adj.|堅固耐用的|The shelves are sturdy enough for books.|這些架子夠堅固，可以放書。
    supportive|adj.|給予支持的|My coworkers are very supportive.|我的同事都很支持我。
    suspicious|adj.|可疑的；懷疑的|Report any suspicious emails.|收到可疑郵件請回報。
    terrific|adj.|極好的|You did a terrific job on the display.|你把展示布置得棒極了。|※和 terrible（糟糕的）意思相反
    trendy|adj.|流行的|A trendy cafe opened near the office.|辦公室附近開了一家很潮的咖啡廳。
    tricky|adj.|棘手的|This is a tricky question.|這是個棘手的問題。
    trustworthy|adj.|值得信賴的|We need a trustworthy partner.|我們需要值得信賴的夥伴。
    unattended|adj.|無人看管的|Do not leave your bags unattended.|請勿讓行李無人看管。|※機場廣播常出現
    unauthorized|adj.|未經授權的|Unauthorized entry is not allowed.|未經許可禁止進入。
    unaware|adj.|沒察覺的|I was unaware of the change.|我不知道有這個變動。|※unaware of
    unclear|adj.|不清楚的|The instructions are unclear.|說明寫得不清楚。
    unemployed|adj.|失業的|The program helps unemployed people.|這個計畫幫助失業的人。
    unforgettable|adj.|難忘的；令人忘不了的|It was an unforgettable trip.|那是一趟難忘的旅行。
    unnecessary|adj.|不必要的|We should cut unnecessary costs.|我們應該刪減不必要的費用。
    unpaid|adj.|未付的；無薪的|You have two unpaid bills.|您有兩張未繳的帳單。
    unreliable|adj.|不可靠的|The old printer is unreliable.|那台舊印表機很不可靠。
    unsafe|adj.|不安全的|The bridge is unsafe for heavy trucks.|這座橋讓重型卡車通行不安全。
    upper|adj.|上面的；較高的|The upper floors are offices.|上面幾層樓是辦公室。
    virtual|adj.|虛擬的；線上的|We held a virtual meeting.|我們開了線上會議。
    visual|adj.|視覺的|Add some visual aids to your slides.|在投影片上加些圖像輔助。
    wealthy|adj.|富有的|Many wealthy people live in this area.|這一帶住著很多有錢人。
    worldwide|adj./adv.|全世界的；在世界各地|The brand has stores worldwide.|這個品牌在世界各地都有門市。
    written|adj.|書面的|We need written permission.|我們需要書面許可。
  `)),
  deck('en.green.bank.adv', '↪️', '商務副詞', CORE, enList(`
    accidentally|adv.|不小心；意外地|He accidentally locked himself out.|他不小心把自己鎖在門外。
    basically|adv.|基本上|The two models are basically the same.|這兩款基本上一樣。
    commonly|adv.|通常；普遍地|This problem is commonly found in older cars.|這個問題在舊車上很常見。
    dramatically|adv.|大幅地|Online sales have grown dramatically.|網路銷售大幅成長。
    evenly|adv.|平均地|Spread the butter evenly on the bread.|把奶油均勻塗在麵包上。
    formally|adv.|正式地|The new hotel was formally opened today.|新飯店今天正式開幕。
    incorrectly|adv.|錯誤地|The name was spelled incorrectly.|名字拼錯了。
    independently|adv.|獨立地|You must be able to work independently.|你必須能獨立作業。
    indefinitely|adv.|無限期地|The event was postponed indefinitely.|活動無限期延後。
    individually|adv.|個別地|Each cookie is individually wrapped.|每塊餅乾都是單獨包裝。
    officially|adv.|正式地；官方地|The museum officially opens tomorrow.|博物館明天正式開放。
    overly|adv.|過度地|I'm not overly worried about it.|我沒有太擔心這件事。
    publicly|adv.|公開地|The company publicly apologized.|公司公開道歉。
    randomly|adv.|隨機地|Winners are chosen randomly.|得獎者是隨機抽出的。
    reasonably|adv.|合理地；相當地|The rooms are reasonably priced.|房價很合理。
    repeatedly|adv.|再三地|He repeatedly asked for a receipt.|他一再要求開收據。
    reportedly|adv.|據報導|The company is reportedly for sale.|據報導，那家公司正要出售。
    securely|adv.|牢固地；安全地|Make sure the box is securely closed.|請確認箱子有關緊。
    successfully|adv.|成功地|The software was successfully updated.|軟體已成功更新。
    surprisingly|adv.|令人驚訝地|The hotel was surprisingly cheap.|那家飯店出奇地便宜。
    swiftly|adv.|迅速地|The staff responded swiftly to the complaint.|員工迅速回應了客訴。
    tightly|adv.|緊緊地|Close the lid tightly.|把蓋子蓋緊。
    typically|adv.|通常；典型地|Orders typically arrive in three days.|訂單通常三天內送達。
    unexpectedly|adv.|出乎意料地|The meeting ended unexpectedly early.|會議意外地提早結束。
    voluntarily|adv.|自願地|She voluntarily stayed late to help.|她自願留下來幫忙。
  `)),
  deck('en.green.bank.people', '👔', '人物與職稱 ①', PEOPLE, enList(`
    administrator|n.|行政人員；管理員|Ask the system administrator for a password.|請向系統管理員索取密碼。
    analyst|n.|分析師|Analysts expect strong sales this year.|分析師預期今年銷售強勁。
    banker|n.|銀行家；銀行從業人員|He works as a banker in London.|他在倫敦的銀行工作。
    beginner|n.|初學者|The class is designed for beginners.|這堂課是為初學者設計的。
    buyer|n.|買家；採購人員|We found a buyer for the house.|我們找到買家買那棟房子了。
    chairperson|n.|主席|The chairperson opened the meeting.|主席宣布會議開始。
    consultant|n.|顧問|A consultant reviewed our budget.|顧問檢視了我們的預算。
    coordinator|n.|協調人；專員|Contact the event coordinator for details.|詳情請洽活動專員。
    craftsman|n.|工匠|Each chair is made by a skilled craftsman.|每張椅子都由熟練的工匠製作。
    custodian|n.|管理員；工友|The custodian locks the building at ten.|管理員十點鎖門。
    dealer|n.|經銷商|He bought the car from a local dealer.|他向當地經銷商買車。
    developer|n.|開發人員；建商|The developer plans to build two hundred homes.|建商計畫蓋兩百戶住宅。
    donor|n.|捐贈者|The donors' names are listed on the wall.|牆上列著捐贈者的名字。
    economist|n.|經濟學家|Economists say prices will fall.|經濟學家說物價會下降。
    entertainer|n.|藝人；表演者|They hired an entertainer for the party.|他們為派對請了表演者。
    examiner|n.|主考官；審查員|The examiner checked my ID.|主考官查看了我的證件。
    freelancer|n.|自由工作者|We often work with freelancers.|我們常和自由工作者合作。
    housekeeper|n.|房務人員；管家|The housekeeper changed the sheets.|房務人員換了床單。
    instructor|n.|講師；教練|The yoga instructor is very patient.|瑜伽老師很有耐心。
    interpreter|n.|口譯員|We need an interpreter for the meeting.|開會需要一位口譯員。
    janitor|n.|清潔工；工友|The janitor is emptying the trash cans.|清潔工正在倒垃圾桶。
    lecturer|n.|講師（大學）|The lecturer showed us some slides.|講師給我們看了幾張投影片。
    physician|n.|醫師（內科）|Ask your physician about this medicine.|這個藥請詢問您的醫師。|※physicist 是「物理學家」
    producer|n.|製作人；生產者|She is the producer of a popular show.|她是一個熱門節目的製作人。
    programmer|n.|程式設計師|The programmer fixed the bug.|程式設計師修好了那個錯誤。
    psychologist|n.|心理學家|A psychologist spoke about stress.|心理學家談到壓力。|※p 不發音
  `)),
  deck('en.green.bank.people3', '🎩', '人物與職稱 ②', PEOPLE, enList(`
    realtor|n.|房仲|Our realtor found a house near the school.|我們的房仲找到一間學校附近的房子。
    registrant|n.|報名者|Each registrant gets a name tag.|每位報名者都會拿到名牌。
    reviewer|n.|評論者；審稿人|Reviewers praised the new camera.|評論者稱讚那台新相機。
    specialist|n.|專家；專科醫師|He is a specialist in heart disease.|他是心臟病專科醫師。
    spectator|n.|觀眾（比賽）|Thousands of spectators watched the race.|數千名觀眾觀看比賽。
    spokesperson|n.|發言人|A spokesperson announced the news.|發言人宣布了這個消息。
    stylist|n.|造型師|My stylist cut my hair short.|我的造型師把我的頭髮剪短了。
    surgeon|n.|外科醫師|The surgeon explained the operation.|外科醫師說明了手術內容。
    teammate|n.|隊友|Her teammates call her every weekend.|她的隊友每個週末都打電話給她。
    therapist|n.|治療師|A therapist helped him walk again.|治療師幫助他重新走路。
    trainer|n.|訓練員；教練|The trainer showed us how to use the machine.|訓練員教我們怎麼操作機器。
    traveler|n.|旅客|Business travelers like this hotel.|商務旅客喜歡這間飯店。
    treasurer|n.|財務長；出納|The treasurer reported on the club's money.|財務報告了社團的經費狀況。
    typist|n.|打字員|She started her career as a typist.|她一開始是打字員。
    veterinarian|n.|獸醫|Take your dog to a veterinarian once a year.|每年帶狗去看一次獸醫。|※口語常說 vet
    voter|n.|選民|Most voters support the plan.|大部分選民支持這個計畫。
    newcomer|n.|新來的人；新手|Newcomers get a tour of the office.|新人會有人帶著參觀辦公室。
    opponent|n.|對手|She beat her opponent in two games.|她兩局就打敗對手。
    performer|n.|表演者|The performers are waiting backstage.|表演者在後台等候。
    observer|n.|觀察者|He joined the meeting as an observer.|他以觀察員身分列席會議。
    outsider|n.|局外人|It is hard for outsiders to understand the rules.|外人很難了解那些規則。
    contributor|n.|投稿人；貢獻者|She is a regular contributor to the magazine.|她是那本雜誌的固定撰稿人。
    columnist|n.|專欄作家|The columnist writes about food.|這位專欄作家寫美食文章。
    novelist|n.|小說家|The novelist will sign books at noon.|小說家中午會在現場簽書。
    jeweler|n.|珠寶商|The jeweler repaired my ring.|珠寶店老闆修好了我的戒指。
    florist|n.|花店老闆；花藝師|The florist sent fresh flowers to the lobby.|花店把鮮花送到大廳。
  `)),
  deck('en.green.bank.company2', '🏢', '公司與市場', BIZ, enList(`
    administration|n.|行政；管理|She works in business administration.|她從事企業管理。
    association|n.|協會|He joined the local trade association.|他加入了當地的同業公會。
    committee|n.|委員會|The committee will vote on Friday.|委員會星期五會投票。|※兩個 m、兩個 t、兩個 e
    council|n.|議會；委員會|The city council approved the plan.|市議會通過了計畫。
    commerce|n.|商業|The city is a center of commerce.|這座城市是商業中心。
    cooperation|n.|合作|We appreciate your cooperation during the repairs.|維修期間感謝您的配合。
    dealership|n.|經銷商（店面）|The dealership sells used cars.|那家車行賣中古車。
    development|n.|發展；開發|The new drug is still in development.|新藥仍在開發中。
    leadership|n.|領導能力|She showed strong leadership.|她展現了很強的領導能力。
    marketplace|n.|市場；市集|The company is new to the marketplace.|那家公司剛進入市場。
    ownership|n.|所有權|The restaurant is under new ownership.|這家餐廳換老闆了。
    sponsorship|n.|贊助|The event needs more sponsorship.|活動需要更多贊助。
    takeover|n.|收購；接管|Workers are worried about the takeover.|員工對公司被收購感到擔心。
    workplace|n.|職場；工作場所|We want a safe workplace.|我們希望有安全的工作環境。
    profession|n.|職業（專業）|Teaching is a rewarding profession.|教書是很有意義的職業。
    occupation|n.|職業（填表用語）|The form asks for your age and occupation.|表格要填年齡和職業。
    operation|n.|營運；手術|The factory is back in operation.|工廠恢復運作了。
    corporate|adj.|公司的；企業的|We offer discounts to corporate clients.|我們提供企業客戶折扣。
    automotive|adj.|汽車的|He works in the automotive industry.|他在汽車業工作。
    aviation|n.|航空業|He has worked in aviation for twenty years.|他在航空業工作二十年了。
    auction|n./v.|拍賣|The painting was sold at auction.|那幅畫在拍賣會上賣出。
    barrier|n.|障礙；柵欄|Language can be a barrier in trade.|語言可能是貿易上的障礙。
    profitability|n.|獲利能力|The report looks at the company's profitability.|這份報告檢視公司的獲利能力。
  `)),
  deck('en.green.bank.docs2', '🗒️', '文件與資訊', DOCS, enList(`
    booklet|n.|小冊子|The booklet explains the safety rules.|這本小冊子說明安全規定。
    leaflet|n.|傳單|A woman is handing out leaflets.|一名女子正在發傳單。
    pamphlet|n.|宣傳小冊|Take a pamphlet from the front desk.|請到櫃檯拿一本宣傳冊。
    guidebook|n.|旅遊指南|The guidebook lists cheap hotels.|旅遊指南列出便宜的旅館。
    journal|n.|期刊；日誌|Her article appeared in a medical journal.|她的文章登在醫學期刊上。
    edition|n.|版本|The new edition has more photos.|新版有更多照片。
    category|n.|類別|The products are divided into five categories.|產品分成五大類。
    certification|n.|認證|This job requires certification.|這份工作需要認證。
    checklist|n.|檢查清單|Follow the checklist before you close the store.|關店前請照檢查清單做。
    column|n.|專欄；欄；柱子|The total is in the last column.|總計在最後一欄。|※n 不發音
    contents|n.|內容物；目錄|Check the contents of the box.|請檢查箱子裡的東西。
    correction|n.|更正|Please make these corrections by noon.|中午前請把這些地方改好。
    definition|n.|定義|The dictionary gives a simple definition.|字典給了簡單的定義。
    diagram|n.|圖解|The diagram shows how to connect the cables.|這張圖說明怎麼接線。
    editorial|n./adj.|社論；編輯的|The editorial criticized the new tax.|那篇社論批評新的稅制。
    enclosure|n.|附件（信函）|See the enclosure for the price list.|價目表請見附件。|※紙本信件用 enclosure，電子郵件用 attachment
    entry|n.|參賽作品；輸入；進入|All entries must be received by May first.|所有參賽作品須在五月一日前送達。
    illustration|n.|插圖|The book has beautiful illustrations.|這本書有漂亮的插圖。
    paperwork|n.|書面作業；文件|There is a lot of paperwork to finish.|有很多文件要處理。|※不可數
    section|n.|部分；區|Please complete section two of the form.|請填寫表格的第二部分。
    subtitle|n.|字幕；副標題|The movie has English subtitles.|這部電影有英文字幕。
    translation|n.|翻譯|Please check the translation of the menu.|請檢查菜單的翻譯。
    worksheet|n.|作業單；工作表|Fill in the worksheet during the training.|訓練時請填寫作業單。
    calculation|n.|計算|There is a mistake in the calculation.|計算有錯。
    clue|n.|線索|The second paragraph gives a clue.|第二段給了線索。
  `)),
  deck('en.green.bank.gear2', '🧰', '設施與設備', OPS, enList(`
    calculator|n.|計算機|You can use a calculator for the test.|考試可以用計算機。
    carton|n.|紙盒；紙箱|Buy a carton of milk on your way home.|回家路上買一盒牛奶。
    crate|n.|板條箱|The fruit is shipped in wooden crates.|水果裝在木箱裡運送。
    compartment|n.|隔間；置物格|The suitcase has a secret compartment.|這個行李箱有秘密夾層。
    cylinder|n.|圓筒；氣瓶|The gas cylinder is almost empty.|瓦斯桶快空了。
    depot|n.|倉庫；車庫|The buses return to the depot at night.|公車晚上會回到車庫。|※字尾的 t 不發音
    detergent|n.|洗潔劑|Use a mild detergent for wool.|洗羊毛要用溫和的洗劑。
    dispenser|n.|自動取用器（如給皂機）|The soap dispenser is empty.|給皂機空了。
    driveway|n.|車道（通往車庫）|A car is parked in the driveway.|車道上停著一輛車。
    drainage|n.|排水（系統）|The garden has poor drainage.|花園的排水不好。
    extinguisher|n.|滅火器|There is a fire extinguisher on each floor.|每層樓都有滅火器。
    fabric|n.|布料|This fabric is easy to wash.|這種布料很好洗。
    fixture|n.|固定裝置；燈具|We replaced the bathroom fixtures.|我們更換了浴室的設備。
    furnishings|n.|家具擺設|The price includes all furnishings.|價格包含所有家具擺設。
    garment|n.|衣物（正式）|Hang the garment to dry.|衣物請掛著晾乾。
    gasoline|n.|汽油（美式）|Gasoline prices fell this week.|這週汽油價格下跌。
    lens|n.|鏡片；鏡頭|The camera comes with two lenses.|這台相機附兩個鏡頭。
    locker|n.|置物櫃|Leave your bag in a locker.|請把包包放在置物櫃。
    loudspeaker|n.|擴音器|The announcement was made over a loudspeaker.|廣播是用擴音器播放的。
    pump|n./v.|幫浦；抽（水）|The water pump needs repair.|抽水機需要修理。
    rack|n.|架子|A bicycle rack is next to the door.|腳踏車架在門旁邊。
    ramp|n.|斜坡|Use the ramp for wheelchairs.|輪椅請走斜坡。
    sensor|n.|感應器|The lights are turned on by a sensor.|燈是由感應器打開的。
    timer|n.|計時器|Set the timer for ten minutes.|把計時器設成十分鐘。
    trailer|n.|拖車；預告片|The boat is on a trailer.|船放在拖車上。
    tube|n.|管子；軟管|I bought a tube of toothpaste.|我買了一條牙膏。
    utensil|n.|餐具；器具|Cooking utensils are in this drawer.|烹飪器具在這個抽屜裡。
    vent|n.|通風口|Keep the air vents clear.|請保持通風口暢通。
    wardrobe|n.|衣櫃；全部衣服|There is an iron in the wardrobe.|衣櫃裡有熨斗。
    wheelchair|n.|輪椅|The entrance is wide enough for wheelchairs.|這個入口夠寬，輪椅可以通過。
  `)),
  deck('en.green.bank.work2', '⚙️', '事務與流程', OPS, enList(`
    announcement|n.|公告；宣布|There will be an announcement at noon.|中午會有公告。
    breakage|n.|破損|Pack the glasses well to avoid breakage.|玻璃杯要包好以免破損。
    closure|n.|關閉；歇業|The road closure will last two days.|道路封閉會持續兩天。
    completion|n.|完成|The bridge is close to completion.|那座橋快完工了。
    consumption|n.|消耗；消費量|We need to reduce our power consumption.|我們需要減少用電量。
    demolition|n.|拆除|The demolition of the old hotel starts today.|舊飯店今天開始拆除。
    destruction|n.|破壞|The storm caused great destruction.|暴風雨造成嚴重破壞。
    downtime|n.|停機時間；空檔|The update requires an hour of downtime.|這次更新需要停機一小時。
    enforcement|n.|執行（法規）|The city is strict about the enforcement of parking rules.|市政府嚴格執行停車規定。
    evacuation|n.|疏散|The staff practiced an evacuation.|員工做了疏散演練。
    expiration|n.|到期|Check the expiration date on your card.|請確認您卡片的到期日。
    improvement|n.|改善|Customers noticed the improvement.|顧客注意到有所改善。
    introduction|n.|介紹；引進|The book begins with a short introduction.|這本書開頭有簡短的介紹。
    movement|n.|移動；動作|The camera records any movement.|攝影機會錄下任何動靜。
    participation|n.|參與|Thank you for your participation in the survey.|謝謝您參與問卷調查。
    planning|n.|規劃|Good planning saves time and money.|好的規劃能省時又省錢。
    preparation|n.|準備|Preparations for the event are complete.|活動的準備工作已經完成。
    recommendation|n.|推薦；建議|I tried the soup on your recommendation.|我照你的推薦點了湯。
    reduction|n.|減少|There was a small reduction in costs.|成本稍微減少了。
    relocation|n.|搬遷|The relocation will take place in July.|搬遷會在七月進行。
    renewal|n.|更新；續約|Your membership is due for renewal.|您的會員資格該續約了。
    restoration|n.|修復|The restoration of the temple took ten years.|那座廟花了十年修復。
    selection|n.|選擇；精選品項|The store has a good selection of shoes.|這家店的鞋款很多。
    separation|n.|分開；分離|Separation of waste is required here.|這裡規定垃圾要分類。
    supervision|n.|監督|New staff work under supervision.|新進員工在監督下工作。
    transportation|n.|交通運輸|Public transportation is cheap here.|這裡的大眾運輸很便宜。|※英式常說 transport
    usage|n.|用量；用法|Water usage goes up in summer.|夏天的用水量會增加。
    workout|n.|健身；鍛鍊|He finished his morning workout.|他做完了晨間健身。
    gathering|n.|聚會|It was a small family gathering.|那是小型的家庭聚會。
    farewell|n./adj.|告別；歡送的|We are planning a farewell party for Tom.|我們正在籌備 Tom 的歡送會。
  `)),
];
