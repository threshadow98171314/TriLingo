// 英文橘色證書單字庫 ②：最基本的動詞、形容詞、數字、月份、代名詞、介系詞，以及食物、身體、動植物、心情、個性與日常動作。
import type { Unit } from '../core/types';
import { deck, enList } from './dsl';

const START = '最先學的字';
const LIFE = '生活基礎';
const TOWN = '城市與交通';
const BODY = '身體與學習';
const ACTION = '日常動作';
const PEOPLE2 = '人物與心情';
const NATURE2 = '動物、自然與興趣';

/** 最基本的字：排在單字庫的最前面（parts.ts） */
export const ORANGE_FIRST: Unit[] = [
  deck('en.orange.bank.go', '🚶', '最基本的動詞 ①：有、去、做', START, enList(`
    have|v.|有；擁有|I have two tickets for the show.|我有兩張表演的票。|※過去式 had，第三人稱單數 has
    do|v.|做|What do you do after work?|你下班後都做什麼？|※過去式 did，過去分詞 done
    go|v.|去|Let's go by train.|我們搭火車去吧。|※過去式 went，過去分詞 gone
    come|v.|來|Please come to the front desk.|請到櫃檯來。|※過去式 came，過去分詞 come
    get|v.|得到；拿到|Where did you get this map?|這張地圖你是在哪裡拿到的？|※過去式 got
    make|v.|製作；做出|I'll make a list of guests.|我來列賓客名單。|※過去式 made
    say|v.|說（說了什麼話）|What did he say?|他說了什麼？|※過去式 said，唸起來和 bed 押韻
    tell|v.|告訴|Can you tell me the way?|你可以告訴我怎麼走嗎？|※過去式 told。後面直接接人：tell me，不說 tell to me
    talk|v.|談話；聊天|We talked about the new plan.|我們聊了新計畫。
    speak|v.|說（語言）；講話|Do you speak English?|你會說英文嗎？|※過去式 spoke，過去分詞 spoken
    know|v.|知道；認識|I don't know his phone number.|我不知道他的電話號碼。|※過去式 knew，過去分詞 known；k 不發音
    think|v.|想；認為|I think it will rain.|我想會下雨。|※過去式 thought
    want|v.|想要|What do you want for lunch?|你午餐想吃什麼？
    like|v.|喜歡|I like this song very much.|我很喜歡這首歌。
    love|v.|愛；熱愛|My kids love swimming.|我的孩子很愛游泳。
    use|v.|使用|You can use this room until five.|這個房間你們可以用到五點。|※動詞的字尾唸 z，名詞（用途）的字尾唸 s
    eat|v.|吃|They eat out every Friday.|他們每週五都在外面吃。|※過去式 ate，過去分詞 eaten
    find|v.|找到|Did you find your passport?|你找到護照了嗎？|※過去式 found
    feel|v.|感覺；覺得|I feel much better today.|我今天覺得好多了。|※過去式 felt
    try|v.|嘗試|Try turning the key to the left.|試著把鑰匙往左轉。
    live|v.|住；生活|They live near the station.|他們住在車站附近。|※當形容詞「現場的」時唸法不同，和 five 押韻
    work|v./n.|工作|She works at a hotel.|她在飯店工作。|※當名詞時不可數，不說 a work
    show|v.|給…看；指出|Please show me your ticket.|請讓我看您的票。
    keep|v.|保留；保持|You can keep the change.|零錢不用找了。|※過去式 kept
  `)),
  deck('en.orange.bank.sit', '🪑', '最基本的動詞 ②：坐、站、開始', START, enList(`
    sit|v.|坐|Please sit here and wait.|請坐在這裡等。|※過去式 sat
    stand|v.|站|Please stand behind the line.|請站在線後面。|※過去式 stood
    lie|v.|躺|Don't lie on the wet grass.|別躺在濕草地上。|※過去式 lay，過去分詞 lain；和 lay（放置）容易搞混
    begin|v.|開始|The show will begin in ten minutes.|表演十分鐘後開始。|※過去式 began，過去分詞 begun
    move|v.|移動；搬家|Can you help me move this desk?|你可以幫我搬這張桌子嗎？
    grow|v.|成長；種植|Children grow so fast.|小孩長得真快。|※過去式 grew，過去分詞 grown
    mean|v.|意思是|What does this sign mean?|這個標誌是什麼意思？|※過去式 meant
    hope|v.|希望|I hope you have a good trip.|希望你旅途愉快。
    wish|v.|但願；祝福|We wish you a happy new year.|祝您新年快樂。
    believe|v.|相信|I don't believe that story.|我不相信那個說法。
    remember|v.|記得|I can't remember his name.|我想不起他的名字。
    forget|v.|忘記|Don't forget your umbrella.|別忘了你的雨傘。|※過去式 forgot，過去分詞 forgotten
    happen|v.|發生|What happened to your car?|你的車怎麼了？
    follow|v.|跟隨；遵照|Please follow me.|請跟我來。
    choose|v.|選擇|Choose a seat by the window.|選一個靠窗的位子。|※過去式 chose，過去分詞 chosen
    guess|v.|猜|Can you guess her age?|你猜得出她幾歲嗎？
    enjoy|v.|享受；喜愛|We enjoyed the concert a lot.|我們聽音樂會聽得很開心。|※後面的動詞加 -ing：enjoy cooking
    hate|v.|討厭|I hate getting up early.|我討厭早起。
    miss|v.|錯過；想念|Hurry, or we'll miss the bus.|快點，不然會趕不上公車。
    hide|v.|躲藏；隱藏|The cat is hiding under the bed.|貓躲在床底下。|※過去式 hid，過去分詞 hidden
    fight|v.|打架；對抗|The children are fighting over a toy.|孩子們為了玩具打架。|※過去式 fought
    steal|v.|偷|Someone tried to steal my bike.|有人想偷我的腳踏車。|※過去式 stole，過去分詞 stolen
    fail|v.|失敗；不及格|He failed his driving test.|他沒考過駕照。
    mix|v.|混合|Mix the eggs with the sugar.|把蛋和糖拌在一起。
    repeat|v.|重複|Could you repeat that, please?|可以請您再說一次嗎？
    excuse|v.|原諒|Excuse me, where is the exit?|不好意思，請問出口在哪裡？|※動詞的字尾唸 z，名詞（藉口）的字尾唸 s
  `)),
  deck('en.orange.bank.big', '🐘', '最基本的形容詞 ①：大小、新舊、好壞', START, enList(`
    big|adj.|大的|They live in a big house.|他們住在一間大房子裡。
    small|adj.|小的|This size is too small for me.|這個尺寸對我來說太小了。
    large|adj.|大的；大量的|We need a large room for the party.|辦派對需要一間大房間。
    little|adj.|小的；年紀小的|A little girl waved at us.|一個小女孩向我們揮手。
    new|adj.|新的|This is our new office.|這是我們的新辦公室。
    old|adj.|舊的；年老的|This is an old photo of my family.|這是我們家的舊照片。
    young|adj.|年輕的|The manager looks very young.|那位經理看起來很年輕。
    good|adj.|好的|That's a good idea.|那是個好主意。|※比較級 better，最高級 best
    bad|adj.|壞的；不好的|I have some bad news.|我有個壞消息。|※比較級 worse，最高級 worst
    long|adj.|長的|It was a long flight.|那是一趟很久的飛行。
    short|adj.|短的；矮的|We took a short break.|我們休息了一下。
    tall|adj.|高的（人、建築物）|He is taller than his father.|他比他父親高。
    high|adj.|高的（高度、價格）|The price is too high.|價格太高了。
    low|adj.|低的|Our prices are low all year.|我們的價格全年都很低。
    same|adj.|相同的|We work on the same floor.|我們在同一層樓工作。|※前面通常要加 the
    different|adj.|不同的|Can I try a different color?|我可以試別的顏色嗎？
    real|adj.|真正的|These flowers look real.|這些花看起來像真的。
    true|adj.|真實的；正確的|The movie is based on a true story.|這部電影是根據真實故事改編的。
    sure|adj.|確定的|Are you sure about the time?|你確定時間沒錯嗎？
    strong|adj.|強壯的；堅固的|You need a strong box for the books.|裝這些書需要堅固的箱子。
    weak|adj.|虛弱的；弱的|The signal is weak here.|這裡的訊號很弱。
    fast|adj./adv.|快的；快速地|This train is very fast.|這班火車很快。
    slow|adj.|慢的|The bus is slow but cheap.|公車雖然慢，但是很便宜。
    rich|adj.|有錢的；豐富的|She became rich from her business.|她靠做生意變有錢了。
    poor|adj.|貧窮的；不佳的|The hotel has poor service.|那家飯店的服務很差。
  `)),
  deck('en.orange.bank.hard', '🪨', '最基本的形容詞 ②：軟硬、明暗、乾濕', START, enList(`
    hard|adj./adv.|硬的；困難的；努力地|The bread is old and hard.|這個麵包放太久，變硬了。|※hardly 是「幾乎不」，不是「努力地」
    soft|adj.|柔軟的|I like a soft bed.|我喜歡柔軟的床。
    heavy|adj.|重的|This box is too heavy to lift.|這個箱子太重，抬不起來。
    light|adj./n.|輕的；燈|Please turn off the light.|請關燈。
    bright|adj.|明亮的|The room is bright and clean.|房間又明亮又乾淨。
    dark|adj.|黑暗的；深色的|It gets dark early in winter.|冬天天黑得早。
    thick|adj.|厚的；濃的|She is wearing a thick coat.|她穿著很厚的大衣。
    thin|adj.|薄的；瘦的|Cut the meat into thin pieces.|把肉切成薄片。
    wide|adj.|寬的|The street is very wide.|那條街很寬。
    narrow|adj.|狹窄的|The road is too narrow for trucks.|這條路太窄，卡車過不去。
    deep|adj.|深的|The water is deep here.|這裡的水很深。
    shallow|adj.|淺的|Children can play in the shallow pool.|小朋友可以在淺水池玩。
    sharp|adj.|銳利的|Be careful. The knife is sharp.|小心，刀子很利。
    flat|adj.|平坦的|The land around here is flat.|這一帶的地很平坦。
    dirty|adj.|髒的|Put the dirty dishes in the sink.|把髒盤子放進水槽。
    wet|adj.|濕的|The floor is wet.|地板是濕的。
    dry|adj./v.|乾的；弄乾|These towels are clean and dry.|這些毛巾又乾淨又乾爽。
    loud|adj.|大聲的|The music is too loud.|音樂太大聲了。
    simple|adj.|簡單的|The rules are simple.|規則很簡單。
    pretty|adj./adv.|漂亮的；相當|What a pretty dress!|好漂亮的洋裝！
    ugly|adj.|醜的|The old building is ugly but useful.|那棟舊大樓很醜，但是很實用。
    cute|adj.|可愛的|Your puppy is so cute.|你的小狗好可愛。
    handsome|adj.|英俊的|The actor is tall and handsome.|那位演員又高又帥。
    dead|adj.|死的；沒電的|My phone battery is dead.|我的手機沒電了。
    alive|adj.|活著的|The fish is still alive.|那條魚還活著。|※不放在名詞前面，「活魚」要說 a live fish
    tight|adj.|緊的|These shoes are too tight.|這雙鞋太緊了。
    perfect|adj.|完美的|The weather is perfect for hiking.|這天氣最適合健行。
  `)),
  deck('en.orange.bank.people2', '🧑', '最基本的名詞：人、名字、生活', START, enList(`
    people|n.|人們|Many people take the bus to work.|很多人搭公車上班。|※本身就是複數，動詞用 are
    person|n.|人（一個）|Only one person can enter at a time.|一次只能一個人進去。
    man|n.|男人|The man is holding a ladder.|男子扶著梯子。|※複數 men
    woman|n.|女人|A woman is looking at a menu.|一名女子在看菜單。|※複數 women，唸作 wimin
    boy|n.|男孩|The boy is riding a bike.|男孩在騎腳踏車。
    girl|n.|女孩|The girl is feeding the birds.|女孩在餵鳥。
    name|n.|名字|Please write your name here.|請在這裡寫上名字。
    age|n.|年齡|Children under the age of six get in free.|六歲以下的兒童免費入場。
    birthday|n.|生日|When is your birthday?|你的生日是什麼時候？
    life|n.|生活；生命|She enjoys city life.|她喜歡城市生活。|※複數 lives
    home|n./adv.|家；回家|I left my phone at home.|我把手機忘在家裡了。|※「回家」是 go home，不加 to
    world|n.|世界|He has traveled around the world.|他去過世界各地。
    country|n.|國家；鄉下|Which country are you from?|你是哪一國人？
    money|n.|錢|How much money do you need?|你需要多少錢？|※不可數，用 much 不用 many
    job|n.|工作；職務|She found a job at a bank.|她在銀行找到工作。|※job 可數，work 不可數
    thing|n.|東西；事情|I have many things to do.|我有很多事要做。
    way|n.|路；方法|Is this the way to the station?|這是往車站的路嗎？
    word|n.|字；單字|How do you spell this word?|這個字怎麼拼？
    number|n.|數字；號碼|What's your room number?|你的房號是幾號？
    news|n.|新聞；消息|I heard the news on the radio.|我從廣播聽到這個消息。|※字尾有 s，但動詞用 is
    story|n.|故事|She told the children a story.|她講了一個故事給孩子們聽。
    song|n.|歌曲|He sang a song at the party.|他在派對上唱了一首歌。
    picture|n.|圖片；照片|Let's take a picture here.|我們在這裡拍張照吧。
    paper|n.|紙|Write it down on a piece of paper.|把它寫在一張紙上。|※指「紙」時不可數：a piece of paper
    page|n.|頁|Please turn to the next page.|請翻到下一頁。
  `)),
  deck('en.orange.bank.num1', '🔢', '數字 ①：零到十二', START, enList(`
    zero|num.|零|The score is three to zero.|比數是三比零。
    one|num.|一|One ticket, please.|一張票，麻煩您。
    two|num.|二|I need two copies of this.|這個我需要兩份。
    three|num.|三|I have three meetings today.|我今天有三場會議。
    four|num.|四|There are four people in my family.|我們家有四個人。
    five|num.|五|The next bus comes in five minutes.|下一班公車五分鐘後來。
    six|num.|六|Dinner starts at six.|晚餐六點開始。
    seven|num.|七|There are seven days in a week.|一週有七天。
    eight|num.|八|The office opens at eight.|辦公室八點開門。
    nine|num.|九|There are nine people on our team.|我們團隊有九個人。
    ten|num.|十|The gate closes in ten minutes.|登機門十分鐘後關閉。
    eleven|num.|十一|He went to bed at eleven.|他十一點上床睡覺。
    twelve|num.|十二|There are twelve months in a year.|一年有十二個月。
  `)),
  deck('en.orange.bank.num2', '💯', '數字 ②：十三到十億', START, enList(`
    thirteen|num.|十三|My daughter is thirteen years old.|我女兒十三歲。|※重音在後面的 -teen；和 thirty（三十）容易聽錯
    fourteen|num.|十四|The tour lasts fourteen days.|這趟行程一共十四天。
    fifteen|num.|十五|The meeting starts in fifteen minutes.|會議十五分鐘後開始。|※和 fifty（五十）容易聽錯：-teen 音比較長、重音在後
    sixteen|num.|十六|There are sixteen chairs in the room.|房間裡有十六張椅子。
    seventeen|num.|十七|Room seventeen is upstairs.|十七號房在樓上。
    eighteen|num.|十八|You must be eighteen to vote here.|在這裡要滿十八歲才能投票。
    nineteen|num.|十九|Nineteen people signed up for the class.|有十九個人報名這堂課。
    twenty|num.|二十|It costs twenty dollars.|這個要二十美元。
    thirty|num.|三十|The train leaves in thirty minutes.|火車三十分鐘後開。
    forty|num.|四十|He worked here for forty years.|他在這裡工作了四十年。|※拼字沒有 u：four → forty
    fifty|num.|五十|The hotel has fifty rooms.|那間飯店有五十間客房。
    sixty|num.|六十|The speed limit is sixty kilometers an hour.|速限是時速六十公里。
    seventy|num.|七十|My grandmother turned seventy this year.|我奶奶今年滿七十歲。
    eighty|num.|八十|Eighty percent of our customers are local.|我們八成的客人是本地人。
    ninety|num.|九十|The movie is ninety minutes long.|這部電影片長九十分鐘。
    hundred|num.|百|More than a hundred people came.|來了一百多人。
    thousand|num.|千|The ticket costs two thousand yen.|票價是兩千日圓。|※前面有數字時不加 s：two thousand
    million|num.|百萬|The city has two million people.|這座城市有兩百萬人。
    billion|num.|十億|The company is worth five billion dollars.|那家公司價值五十億美元。
  `)),
  deck('en.orange.bank.order', '🥇', '順序與次數', START, enList(`
    first|adj./adv.|第一的；首先|This is my first visit to Taiwan.|這是我第一次來台灣。
    second|adj./n.|第二的；秒|Our office is on the second floor.|我們辦公室在二樓。
    third|adj.|第三的|This is the third time I've called.|這是我第三次打電話來了。
    fourth|adj.|第四的|The gym is on the fourth floor.|健身房在四樓。
    fifth|adj.|第五的|This is our fifth meeting this month.|這是我們這個月第五次開會。|※ve 變成 f：five → fifth
    ninth|adj.|第九的|He finished ninth in the race.|他比賽得到第九名。|※拼字沒有 e：nine → ninth
    twelfth|adj.|第十二的|My seat is in the twelfth row.|我的座位在第十二排。|※ve 變成 f：twelve → twelfth
    twentieth|adj.|第二十的|They celebrated their twentieth anniversary.|他們慶祝了二十週年紀念日。|※ty 變成 tie：twenty → twentieth
    next|adj.|下一個的|What time is the next bus?|下一班公車是幾點？
    once|adv./conj.|一次；一旦|I have been there once.|我去過那裡一次。
    twice|adv.|兩次；兩倍|Take this medicine twice a day.|這個藥一天吃兩次。
    half|n./adj.|一半；一半的|Half of the seats are empty.|有一半的座位是空的。
    double|adj./v.|雙倍的；加倍|I'd like a double cheeseburger.|我要一個雙層起司漢堡。
    single|adj.|單一的；單身的|Not a single seat was left.|一個座位都不剩。
    pair|n.|一雙；一對|I bought a pair of shoes.|我買了一雙鞋。
    dozen|n.|一打（十二個）|We need a dozen eggs.|我們需要一打蛋。
    piece|n.|一塊；一張|Would you like a piece of cake?|要不要吃塊蛋糕？
    group|n.|團體；一群|A group of tourists is waiting outside.|一群觀光客在外面等。
    middle|n.|中間|He is standing in the middle of the room.|他站在房間中央。
    beginning|n.|開頭；起初|I missed the beginning of the movie.|我沒看到電影的開頭。
    whole|adj.|整個的|He ate the whole pizza.|他吃了整個披薩。
    percent|n.|百分之…|Prices went up by ten percent.|價格上漲了百分之十。|※前面有數字也不加 s：ten percent
    amount|n.|數量；金額|Please check the amount on the bill.|請確認帳單上的金額。
    plus|prep.|加；加上|Two plus three is five.|二加三等於五。
    minus|prep.|減；零下|It was minus ten degrees last night.|昨晚零下十度。
  `)),
  deck('en.orange.bank.many', '🧮', '數量詞：many、few、some', START, enList(`
    all|det./pron.|全部的；全部|All the rooms are full.|所有房間都滿了。
    both|det./pron.|兩者都|Both answers are correct.|兩個答案都對。
    each|det./pron.|每一個（個別看）|Each guest gets a free drink.|每位客人都有一杯免費飲料。
    every|det.|每一個（全體）|Every seat was taken.|每個座位都有人了。|※後面接單數名詞：every student
    some|det./pron.|一些|I need some help.|我需要幫忙。
    any|det./pron.|任何；（疑問、否定）一些|Is there any milk in the fridge?|冰箱裡還有牛奶嗎？
    many|det./pron.|許多（可數）|How many people are coming?|有多少人要來？
    much|det./adv.|許多（不可數）；非常|We don't have much time.|我們時間不多。
    few|det./pron.|很少（可數）|Few people know about this place.|很少人知道這個地方。|※a few 是「有幾個」，few 是「幾乎沒有」
    several|det./pron.|幾個；好幾個|I called him several times.|我打了好幾次電話給他。
    enough|det./adv.|足夠的；足夠地|We have enough chairs for everyone.|我們的椅子夠大家坐。
    more|det./adv.|更多的；更|We need more time to decide.|我們需要更多時間決定。
    most|det./adv.|大部分的；最|Most shops here close at nine.|這裡大部分商店九點打烊。
    less|det./adv.|較少的；較不|Try to eat less sugar.|盡量少吃糖。
    another|det./pron.|另一個；再一個|May I have another cup of coffee?|我可以再來一杯咖啡嗎？|※後面接單數名詞
    other|adj./pron.|其他的；另外的|Do you have any other colors?|還有其他顏色嗎？
    none|pron.|一個也沒有|None of the stores are open.|沒有一家店開著。
    such|det.|這樣的；如此的|I've never seen such a tall building.|我從沒看過這麼高的建築物。
    own|adj./v.|自己的；擁有|She has her own room.|她有自己的房間。
    plenty|pron.|很多；充足|There are plenty of seats in the back.|後面還有很多位子。|※plenty of 後面可數、不可數都可以
  `)),
  deck('en.orange.bank.week', '🗓️', '星期、月份與節日', START, enList(`
    Monday|n.|星期一|I start my new job on Monday.|我星期一開始新工作。|※星期、月份、節日的第一個字母都要大寫
    Tuesday|n.|星期二|Can you come in on Tuesday?|你星期二可以過來嗎？
    Wednesday|n.|星期三|We have a meeting every Wednesday.|我們每週三都要開會。|※第一個 d 不發音
    Thursday|n.|星期四|Let's have dinner on Thursday.|我們星期四一起吃晚餐吧。
    Friday|n.|星期五|Casual clothes are fine on Friday.|星期五可以穿便服。
    Saturday|n.|星期六|I sleep late on Saturdays.|我星期六都睡到比較晚才起床。
    Sunday|n.|星期日|They go hiking every Sunday.|他們每個星期日都去健行。
    January|n.|一月|The new rule starts in January.|新規定一月開始實施。
    February|n.|二月|February has only twenty-eight days.|二月只有二十八天。|※很多人不唸第一個 r
    March|n.|三月|The cherry blossoms open in late March.|櫻花三月底開。
    April|n.|四月|Our store turns ten in April.|我們的店四月滿十週年。
    May|n.|五月|The wedding is in May.|婚禮在五月。
    June|n.|六月|School ends in June.|學校六月放假。
    July|n.|七月|July is the hottest month here.|七月是這裡最熱的月份。
    August|n.|八月|We are closed for a week in August.|我們八月會公休一週。
    September|n.|九月|Classes begin again in September.|九月又開學了。
    October|n.|十月|The leaves change color in October.|十月樹葉會變色。
    November|n.|十一月|Flights are cheaper in November.|十一月的機票比較便宜。
    December|n.|十二月|December is our busiest month.|十二月是我們最忙的月份。
    Christmas|n.|聖誕節|We sent Christmas cards to our clients.|我們寄了聖誕卡給客戶。|※t 不發音
    Halloween|n.|萬聖節|Kids wear costumes on Halloween.|小朋友在萬聖節會變裝。
    Thanksgiving|n.|感恩節|Many Americans eat turkey on Thanksgiving.|很多美國人在感恩節吃火雞。
  `)),
  deck('en.orange.bank.who', '❓', '疑問詞與代名詞', START, enList(`
    who|pron.|誰|Who is calling, please?|請問是哪一位？
    what|pron.|什麼|What time is it?|現在幾點？
    when|adv./conj.|什麼時候；當…時|When does the bank open?|銀行什麼時候開門？
    where|adv./conj.|哪裡；…的地方|Where is the restroom?|洗手間在哪裡？
    which|pron./det.|哪一個|Which bus goes downtown?|哪一班公車到市中心？
    why|adv.|為什麼|Why is the store closed today?|那家店今天為什麼沒開？
    how|adv.|如何；多麼|How do you open this window?|這扇窗戶要怎麼開？
    whose|pron./det.|誰的|Whose umbrella is this?|這是誰的雨傘？
    everyone|pron.|每個人|Everyone is here.|大家都到了。|※當單數用，動詞用 is
    someone|pron.|某人|Someone left a bag here.|有人把包包忘在這裡。
    anyone|pron.|任何人|Does anyone have a charger?|有人有充電器嗎？
    nobody|pron.|沒有人|Nobody answered the phone.|沒有人接電話。
    everything|pron.|每件事；一切|Everything is ready.|一切都準備好了。
    something|pron.|某事；某物|I want something cold to drink.|我想喝點冰的。|※形容詞放在後面：something cold
    anything|pron.|任何事；任何東西|You can order anything you like.|你可以點任何你喜歡的東西。
    nothing|pron.|沒有東西；沒有事|There is nothing in the box.|箱子裡什麼都沒有。
    everywhere|adv.|到處|I looked everywhere for my glasses.|我到處找我的眼鏡。
    somewhere|adv.|某處|I put the receipt somewhere.|我把收據放在某個地方了。
    anywhere|adv.|任何地方|You can sit anywhere.|坐哪裡都可以。
    nowhere|adv.|沒有任何地方|There was nowhere to park.|沒有地方可以停車。
    myself|pron.|我自己|I made this cake myself.|這個蛋糕是我自己做的。
    yourself|pron.|你自己|Please help yourself to the snacks.|點心請自行取用。
    itself|pron.|它自己|The door closes by itself.|門會自己關上。
    themselves|pron.|他們自己|They painted the house themselves.|房子是他們自己油漆的。
  `)),
  deck('en.orange.bank.here', '📍', '最常用的副詞', START, enList(`
    here|adv.|這裡|Is anyone sitting here?|這裡有人坐嗎？
    there|adv.|那裡|I'll be there at six.|我六點會到那裡。
    now|adv.|現在|I'm busy now.|我現在很忙。
    then|adv.|然後；那時|Turn left, and then go straight.|左轉，然後直走。
    again|adv.|再一次|Please try again later.|請稍後再試一次。
    ever|adv.|曾經；從來|Have you ever been to Japan?|你去過日本嗎？
    just|adv.|剛剛；只是|The train just left.|火車剛剛開走。
    only|adv./adj.|只；唯一的|We only take cash.|我們只收現金。
    even|adv.|甚至；連…都|Even children can use this phone.|連小孩都會用這支手機。
    very|adv.|非常|Thank you very much.|非常謝謝你。
    too|adv.|太；也|The coffee is too hot.|咖啡太燙了。
    so|adv./conj.|這麼；所以|It was raining, so we stayed home.|因為下雨，我們就待在家裡。
    really|adv.|真的；非常|This cake is really good.|這個蛋糕真的很好吃。
    quite|adv.|相當|The restaurant is quite far from here.|那家餐廳離這裡相當遠。|※和 quiet（安靜的）拼字容易搞混
    rather|adv.|相當；有點|It's rather cold today.|今天有點冷。
    well|adv.|好；很好地|She cooks very well.|她很會做菜。|※good 是形容詞，well 是副詞
    maybe|adv.|也許|Maybe we should take a taxi.|也許我們該搭計程車。
    perhaps|adv.|或許（較正式）|Perhaps we can meet next week.|或許我們可以下週見面。
    away|adv.|離開；在遠處|My office is ten minutes away.|我的辦公室離這裡十分鐘。
    else|adv.|其他；另外|Would you like anything else?|還需要別的嗎？
    alone|adv./adj.|獨自；單獨的|She lives alone.|她自己一個人住。
    forever|adv.|永遠|The old shop will close forever.|那家老店要永遠關門了。
    upstairs|adv.|在樓上；往樓上|The bedrooms are upstairs.|臥室在樓上。
    downstairs|adv.|在樓下；往樓下|I'll wait for you downstairs.|我在樓下等你。
    ahead|adv.|在前面；事先|There is a gas station ahead.|前面有加油站。
  `)),
  deck('en.orange.bank.prep', '🧭', '位置與方向的介系詞', START, enList(`
    above|prep.|在…上方|The clock is above the door.|時鐘在門的上方。
    below|prep.|在…下方；低於|The temperature fell below zero.|氣溫降到零度以下。
    under|prep.|在…下面|The dog is sleeping under the table.|狗在桌子底下睡覺。
    over|prep.|越過；超過|A bridge goes over the river.|有一座橋橫跨這條河。
    between|prep.|在（兩者）之間|The bank is between the school and the park.|銀行在學校和公園之間。
    among|prep.|在（三者以上）之中|She found her ticket among the papers.|她在一堆紙張裡找到了票。
    behind|prep.|在…後面|There is a parking lot behind the store.|商店後面有停車場。
    across|prep.|橫越；在…對面|The pharmacy is across the street.|藥局在對街。
    through|prep.|穿過；透過|The train went through a tunnel.|火車穿過了隧道。
    around|prep.|在…周圍；大約|They sat around the table.|他們圍著桌子坐。
    against|prep.|靠著；反對|Don't put the bed against the window.|床不要靠著窗戶放。
    along|prep.|沿著|We walked along the river.|我們沿著河邊走。
    toward|prep.|朝向|She walked toward the exit.|她朝出口走去。
    into|prep.|進入…裡|He put the letter into the box.|他把信放進箱子裡。
    onto|prep.|到…上面|They loaded the boxes onto the truck.|他們把箱子搬上卡車。
    inside|prep./adv.|在…裡面|Please wait inside the building.|請在大樓裡面等。
    outside|prep./adv.|在…外面|Some people are waiting outside.|有些人在外面等。
    beyond|prep.|超出；在…的另一邊|The repair cost is beyond our budget.|修理費超出我們的預算。
    without|prep.|沒有；不|Don't go out without your umbrella.|出門別忘了帶傘。
    before|prep./conj.|在…之前|Call me before you leave.|你出發前打電話給我。
    after|prep./conj.|在…之後|Let's meet after work.|我們下班後見吧。
    about|prep./adv.|關於；大約|This book is about cooking.|這本書是談烹飪的。
    upon|prep.|在…之上；一…就|Please pay upon arrival.|請在抵達時付款。|※比 on 正式
    opposite|prep./adj.|在…對面；相反的|The post office is opposite the park.|郵局在公園對面。
  `)),
];

export const ORANGE_BANK_2: Unit[] = [
  deck('en.orange.bank.fruit', '🍓', '水果與點心', LIFE, enList(`
    peach|n.|桃子|She made a cake with fresh peaches.|她用新鮮桃子做了蛋糕。
    pear|n.|梨子|She cut the pear into four pieces.|她把梨子切成四塊。|※和 pair（一雙）同音
    strawberry|n.|草莓|We picked strawberries on a farm.|我們在農場採草莓。|※複數 strawberries
    watermelon|n.|西瓜|Watermelon is cheap in summer.|夏天西瓜很便宜。
    pineapple|n.|鳳梨|I like pineapple on pizza.|我喜歡披薩上放鳳梨。
    papaya|n.|木瓜|She has papaya with her breakfast.|她早餐會配木瓜。
    mango|n.|芒果|Tainan is famous for its mangoes.|台南的芒果很有名。
    melon|n.|甜瓜；哈密瓜|The hotel served melon for dessert.|飯店的甜點是哈密瓜。
    cherry|n.|櫻桃|There is a cherry on top of the cake.|蛋糕上面有一顆櫻桃。|※複數 cherries
    coconut|n.|椰子|We drank coconut water on the beach.|我們在海灘上喝椰子水。
    lime|n.|萊姆|Add some lime juice to the fish.|在魚上面加點萊姆汁。
    candy|n.|糖果|Don't eat candy before dinner.|晚餐前別吃糖果。
    chocolate|n.|巧克力|He gave her a box of chocolates.|他送她一盒巧克力。
    pie|n.|派|My aunt makes great apple pie.|我阿姨做的蘋果派很好吃。
    doughnut|n.|甜甜圈|I had coffee and a doughnut.|我喝了咖啡、吃了一個甜甜圈。|※美式也寫作 donut
    pancake|n.|鬆餅|He made pancakes for the kids.|他做鬆餅給孩子們吃。
    popcorn|n.|爆米花|We shared some popcorn at the movies.|我們看電影時一起吃爆米花。
    yogurt|n.|優格|I eat yogurt every morning.|我每天早上吃優格。
    honey|n.|蜂蜜|Would you like honey in your tea?|你的茶要加蜂蜜嗎？
    jam|n.|果醬|He put jam on his toast.|他在吐司上塗果醬。|※a traffic jam 是「塞車」
    syrup|n.|糖漿|The pancakes come with maple syrup.|鬆餅附楓糖漿。
    lemonade|n.|檸檬水|A glass of cold lemonade, please.|請給我一杯冰檸檬水。
  `)),
  deck('en.orange.bank.meals', '🍔', '餐點、肉類與海鮮', LIFE, enList(`
    hamburger|n.|漢堡|I'll have a hamburger and a salad.|我要一個漢堡和一份沙拉。
    pizza|n.|披薩|Let's order a pizza tonight.|今晚我們叫披薩吧。
    pasta|n.|義大利麵|This restaurant is known for its pasta.|這家餐廳的義大利麵很有名。
    cereal|n.|早餐穀片|The boy eats cereal with milk.|小男孩吃穀片配牛奶。
    ham|n.|火腿|I'd like a ham and cheese sandwich.|我要一個火腿起司三明治。
    bacon|n.|培根|The breakfast comes with eggs and bacon.|早餐附蛋和培根。|※不可數，「一片培根」是 a slice of bacon
    sausage|n.|香腸|They are grilling sausages in the yard.|他們在院子裡烤香腸。
    turkey|n.|火雞；火雞肉|I'd like a turkey sandwich.|我要一個火雞肉三明治。
    lamb|n.|小羊；羊肉|The lamb is cooked with herbs.|這道羊肉用香草烹調。|※b 不發音
    seafood|n.|海鮮|The port has many seafood restaurants.|那個港口有很多海鮮餐廳。
    salmon|n.|鮭魚|Grilled salmon is today's special.|今日特餐是烤鮭魚。|※l 不發音
    tuna|n.|鮪魚|I made a tuna sandwich for lunch.|我午餐做了鮪魚三明治。
    oyster|n.|牡蠣|Fresh oysters are sold at the market.|市場有賣新鮮的牡蠣。
    lobster|n.|龍蝦|Lobster is the most expensive dish here.|龍蝦是這裡最貴的一道菜。
    squid|n.|魷魚|Fried squid goes well with beer.|炸魷魚很配啤酒。
    tofu|n.|豆腐|This soup has tofu and mushrooms in it.|這湯裡有豆腐和蘑菇。
  `)),
  deck('en.orange.bank.veg', '🥒', '蔬菜、堅果與調味料', LIFE, enList(`
    lettuce|n.|萵苣；生菜|Wash the lettuce before you make the salad.|做沙拉前先把萵苣洗乾淨。
    spinach|n.|菠菜|The soup is made with spinach and cream.|這道湯是用菠菜和鮮奶油做的。
    cucumber|n.|小黃瓜|Slice the cucumber for the salad.|把小黃瓜切片放進沙拉。
    garlic|n.|大蒜|Garlic gives the dish a strong smell.|大蒜讓這道菜的味道很重。
    ginger|n.|薑|She drinks ginger tea in winter.|她冬天會喝薑茶。
    pumpkin|n.|南瓜|Pumpkin soup is popular in autumn.|南瓜湯在秋天很受歡迎。
    celery|n.|芹菜|Wash the celery and cut it up.|把芹菜洗乾淨切好。
    broccoli|n.|青花菜|My son doesn't like broccoli.|我兒子不喜歡吃青花菜。
    eggplant|n.|茄子|Fry the eggplant with garlic.|茄子和大蒜一起炒。
    pea|n.|豌豆|The rice comes with peas and carrots.|這份飯配了豌豆和紅蘿蔔。
    nut|n.|堅果|Are you allergic to nuts?|你對堅果過敏嗎？
    peanut|n.|花生|He bought a bag of peanuts.|他買了一包花生。
    vinegar|n.|醋|Mix some vinegar with the oil.|把醋和油混在一起。
    ketchup|n.|番茄醬|Can I have some ketchup, please?|可以給我一些番茄醬嗎？
    mustard|n.|芥末醬|Would you like mustard on your hot dog?|你的熱狗要加芥末醬嗎？
    spice|n.|香料|This curry uses many spices.|這道咖哩用了很多種香料。
    herb|n.|香草；藥草|She grows herbs in the kitchen.|她在廚房種香草。|※美式發音 h 不發音
  `)),
  deck('en.orange.bank.wear2', '🧢', '穿戴與隨身物品', LIFE, enList(`
    clothes|n.|衣服|She packed enough clothes for a week.|她打包了夠穿一週的衣服。|※永遠是複數；「一件衣服」是 a piece of clothing
    cap|n.|棒球帽；蓋子|He is wearing a baseball cap.|他戴著棒球帽。
    sneakers|n.|運動鞋|Wear sneakers for the walking tour.|參加徒步導覽請穿運動鞋。
    slippers|n.|拖鞋|The hotel room has slippers.|飯店房間裡有拖鞋。
    sunglasses|n.|太陽眼鏡|I left my sunglasses in the car.|我把太陽眼鏡忘在車上了。
    necklace|n.|項鍊|She is trying on a necklace.|她正在試戴項鍊。
    earring|n.|耳環|I lost one of my earrings.|我掉了一只耳環。
    bracelet|n.|手環；手鍊|He bought a silver bracelet for his wife.|他買了銀手鍊送太太。
    jewelry|n.|珠寶；首飾|The store sells handmade jewelry.|那家店賣手工首飾。|※不可數，英式拼作 jewellery
    purse|n.|女用手提包；錢包|She took her keys out of her purse.|她從手提包裡拿出鑰匙。
    vest|n.|背心|Workers must wear a safety vest.|工人必須穿安全背心。
    gown|n.|禮服；長袍|The singer wore a long blue gown.|那位歌手穿著藍色長禮服。
    underwear|n.|內衣褲|Pack three sets of underwear.|打包三套內衣褲。|※不可數
    raincoat|n.|雨衣|Bring a raincoat to the festival.|參加慶典記得帶雨衣。
    pajamas|n.|睡衣|The children are already in their pajamas.|孩子們已經換上睡衣了。|※英式拼作 pyjamas
    collar|n.|衣領；項圈|There is a stain on the collar.|衣領上有一塊污漬。
    sleeve|n.|袖子|He rolled up his sleeves.|他捲起袖子。
    zipper|n.|拉鍊|The zipper on my jacket is stuck.|我外套的拉鍊卡住了。
    ribbon|n.|緞帶|The gift is tied with a red ribbon.|禮物綁著紅色緞帶。
    thread|n.|線|I need a needle and thread.|我需要針線。
    needle|n.|針|The nurse used a new needle.|護理師用了新的針頭。
    mask|n.|口罩；面具|Please wear a mask in the clinic.|在診所裡請戴口罩。
    makeup|n.|化妝品；妝|She put on makeup before the interview.|她面試前化了妝。
    lipstick|n.|口紅|This lipstick comes in ten colors.|這款口紅有十種顏色。
    perfume|n.|香水|The perfume smells like roses.|這香水聞起來像玫瑰。
    costume|n.|戲服；服裝|The dancers changed their costumes.|舞者換了服裝。
    leather|n.|皮革|He carries a leather briefcase.|他提著皮製公事包。
    cotton|n.|棉|This shirt is made of cotton.|這件襯衫是棉做的。
    silk|n.|絲|Silk must be washed by hand.|絲質衣物要用手洗。
    wool|n.|羊毛|A wool sweater keeps you warm.|羊毛毛衣很保暖。
  `)),
  deck('en.orange.bank.home3', '🕯️', '家裡的東西', LIFE, enList(`
    toilet|n.|馬桶；廁所|The toilet on the second floor is broken.|二樓的馬桶壞了。
    bathtub|n.|浴缸|The room has a shower but no bathtub.|房間有淋浴間，但沒有浴缸。
    candle|n.|蠟燭|She blew out the candles on the cake.|她吹熄了蛋糕上的蠟燭。
    kettle|n.|水壺（燒水用）|There is an electric kettle in the room.|房間裡有電熱水壺。
    jar|n.|玻璃罐|She keeps cookies in a glass jar.|她把餅乾放在玻璃罐裡。
    mug|n.|馬克杯|My coffee mug is on the desk.|我的咖啡馬克杯在桌上。
    jug|n.|水壺（倒水用）|The waiter brought a jug of water.|服務生送來一壺水。
    switch|n./v.|開關；切換|The light switch is next to the door.|電燈開關在門旁邊。
    tissue|n.|面紙|Could you pass me a tissue?|可以遞張面紙給我嗎？
    razor|n.|刮鬍刀|He cut himself with a razor.|他被刮鬍刀割傷了。
    sponge|n.|海綿|Wash the cups with a soft sponge.|用軟海綿洗杯子。
    rug|n.|小地毯|There is a small rug by the bed.|床邊有一塊小地毯。
    bulb|n.|燈泡|We need to change the light bulb.|我們得換燈泡了。
    hose|n.|水管（軟管）|A man is washing a car with a hose.|一名男子用水管洗車。
    hammer|n.|鐵鎚|The worker is using a hammer.|工人正在用鐵鎚。
    screw|n.|螺絲|One of the screws is loose.|有一顆螺絲鬆了。
    rope|n.|繩子（粗）|The boat is tied with a rope.|船用繩子綁著。
    string|n.|細繩；弦|The package was tied with string.|包裹用細繩綁著。
    hook|n.|掛鉤|Hang your coat on the hook.|把外套掛在掛鉤上。
    pin|n.|大頭針；別針|The notice is held up with a pin.|公告用大頭針釘著。
    flashlight|n.|手電筒|Keep a flashlight near your bed.|在床邊放一支手電筒。
    cupboard|n.|櫥櫃|The plates are in the cupboard.|盤子在櫥櫃裡。|※p 不發音
    wallpaper|n.|壁紙；桌布（螢幕）|We chose blue wallpaper for the bedroom.|我們臥室選了藍色壁紙。
    fireplace|n.|壁爐|They sat by the fireplace.|他們坐在壁爐旁。
    doorbell|n.|門鈴|The doorbell rang twice.|門鈴響了兩聲。
    doorway|n.|門口|A woman is standing in the doorway.|一名女子站在門口。
    attic|n.|閣樓|Old toys are stored in the attic.|舊玩具收在閣樓。
    freezer|n.|冷凍庫|Put the ice cream in the freezer.|把冰淇淋放進冷凍庫。
    microwave|n.|微波爐|Heat the soup in the microwave.|用微波爐把湯加熱。
    dryer|n.|烘衣機；吹風機|The clothes are still in the dryer.|衣服還在烘衣機裡。
    hanger|n.|衣架|I need a hanger for my coat.|我需要衣架掛外套。
  `)),
  deck('en.orange.bank.weather3', '⛈️', '天氣與天災', LIFE, enList(`
    fog|n.|霧|Our flight was delayed by fog.|我們的班機因為大霧延誤。
    frost|n.|霜|There was frost on the car windows.|車窗上結了霜。
    ice|n.|冰|Can I have some water with no ice?|可以給我一杯去冰的水嗎？
    lightning|n.|閃電|Lightning hit the old tree.|閃電擊中了那棵老樹。
    thunder|n.|雷聲|The dog is afraid of thunder.|那隻狗怕打雷。
    flood|n.|水災；洪水|The flood closed three roads.|水災讓三條道路封閉。
    drought|n.|旱災；乾旱|The drought lasted six months.|乾旱持續了六個月。|※gh 不發音，和 out 押韻
    earthquake|n.|地震|Did you feel the earthquake last night?|昨晚的地震你有感覺到嗎？
    typhoon|n.|颱風|School is closed because of the typhoon.|學校因颱風停課。
    hurricane|n.|颶風|The hurricane is moving toward Florida.|颶風正朝佛羅里達前進。|※在大西洋、東太平洋叫 hurricane，在西太平洋叫 typhoon
    tornado|n.|龍捲風|The tornado destroyed several houses.|龍捲風毀了好幾間房子。
    landslide|n.|山崩；土石滑落|A landslide blocked the mountain road.|山崩擋住了山路。
  `)),
  deck('en.orange.bank.things2', '🎁', '生活常用名詞', LIFE, enList(`
    gift|n.|禮物；天賦|This is a gift for your daughter.|這是給你女兒的禮物。
    prize|n.|獎；獎品|First prize is a trip to Hawaii.|頭獎是夏威夷旅行。
    luck|n.|運氣|Good luck with your new job.|祝你新工作順利。
    fun|n./adj.|樂趣；好玩的|The kids had fun at the zoo.|孩子們在動物園玩得很開心。|※funny 是「好笑的」，不要混用
    joy|n.|喜悅|Her eyes were full of joy.|她的眼裡充滿喜悅。
    fear|n.|恐懼|He has a fear of flying.|他害怕搭飛機。
    joke|n.|笑話；玩笑|He told a joke to start his speech.|他用一個笑話開場演講。
    secret|n./adj.|秘密；秘密的|Can you keep a secret?|你能保密嗎？
    truth|n.|真相；事實|Please tell me the truth.|請告訴我真話。
    reason|n.|原因；理由|What is the reason for the delay?|延誤的原因是什麼？
    choice|n.|選擇|You have a choice of soup or salad.|湯和沙拉可以選一樣。
    chance|n.|機會；可能性|This is your last chance to buy a ticket.|這是你買票的最後機會。
    trouble|n.|麻煩；困難|I had trouble finding the office.|我好不容易才找到辦公室。|※have trouble 後面的動詞加 -ing
    danger|n.|危險|The sign warns of danger.|那個標誌警告有危險。
    accident|n.|意外；事故|There was a car accident on the highway.|公路上發生了車禍。
    crime|n.|犯罪|Crime is low in this area.|這一帶的犯罪率很低。
    thief|n.|小偷|The thief took her wallet.|小偷拿走了她的皮夾。|※複數 thieves
    war|n.|戰爭|The museum was damaged in the war.|那座博物館在戰爭中受損。
    peace|n.|和平；平靜|People around the world want peace.|全世界的人都想要和平。
    king|n.|國王|The king opened the new hospital.|國王為新醫院揭幕。
    queen|n.|女王；王后|The queen waved to the crowd.|女王向群眾揮手。
    prince|n.|王子|The young prince is studying abroad.|年輕的王子在國外念書。
    princess|n.|公主|The princess wore a white dress.|公主穿著白色禮服。
    hero|n.|英雄|The firefighter became a local hero.|那位消防員成了地方英雄。|※複數 heroes
    ghost|n.|鬼|Some people say there is a ghost here.|有些人說這裡有鬼。
    monster|n.|怪物|The movie is about a sea monster.|這部電影講的是海怪。
  `)),
  deck('en.orange.bank.place2', '🏰', '城市與建築', TOWN, enList(`
    farm|n.|農場|My uncle works on a farm.|我叔叔在農場工作。
    tower|n.|塔|You can see the tower from here.|從這裡看得到那座塔。
    castle|n.|城堡|The castle is open to visitors.|那座城堡開放參觀。|※t 不發音
    palace|n.|宮殿|The king lived in this palace.|國王以前住在這座宮殿。
    college|n.|大學；學院|She studied art in college.|她大學念美術。
    kindergarten|n.|幼兒園|My son will start kindergarten this fall.|我兒子今年秋天要上幼兒園。|※-garten 用 t 不是 d
    bookstore|n.|書店|The bookstore sells magazines, too.|那家書店也賣雜誌。
    grocery|n.|食品雜貨|She went to the grocery store.|她去了超市。|※複數 groceries 指買的菜和日用品
    restroom|n.|洗手間|Is there a restroom on this floor?|這層樓有洗手間嗎？
    tunnel|n.|隧道|Turn on your lights in the tunnel.|進隧道要開燈。
    motel|n.|汽車旅館|We stayed at a cheap motel.|我們住在便宜的汽車旅館。
    prison|n.|監獄|He spent two years in prison.|他坐了兩年牢。
    playground|n.|遊樂場；操場|Children are playing on the playground.|孩子們在遊樂場玩。
    embassy|n.|大使館|You can get a visa at the embassy.|你可以在大使館辦簽證。
    cemetery|n.|墓園|They visited the cemetery with flowers.|他們帶花去墓園。
    lighthouse|n.|燈塔|The lighthouse helps ships at night.|燈塔在夜裡為船隻指路。
    avenue|n.|大道|The hotel is on Park Avenue.|飯店在公園大道上。
    lane|n.|巷子；車道|Please stay in the right lane.|請走右側車道。
    alley|n.|小巷|The restaurant is down a narrow alley.|餐廳在一條窄巷裡。
    yard|n.|院子；碼（長度）|They planted a tree in the yard.|他們在院子裡種了一棵樹。
    suburb|n.|郊區|They moved to a quiet suburb.|他們搬到安靜的郊區。
    county|n.|縣；郡|The county will build a new library.|縣政府要蓋新圖書館。
    hometown|n.|家鄉|My hometown is near the sea.|我的家鄉靠近海邊。
  `)),
  deck('en.orange.bank.vehicle', '🚤', '交通工具與方向', TOWN, enList(`
    boat|n.|船（小船）|The boat is full of fish.|那艘船載滿了魚。
    bicycle|n.|腳踏車|Bicycles are not allowed on the train.|腳踏車不能帶上火車。|※口語說 bike
    motorcycle|n.|機車；摩托車|He rides a motorcycle to work.|他騎機車上班。
    scooter|n.|速克達；滑板車|You can rent a scooter by the hour.|你可以按小時租速克達。
    van|n.|廂型車|A van is parked in front of the shop.|店門口停著一輛廂型車。
    helicopter|n.|直升機|The helicopter landed on the roof.|直升機降落在屋頂上。
    airplane|n.|飛機|The airplane will land in ten minutes.|飛機十分鐘後降落。
    ferry|n.|渡輪|Take the ferry to the island.|搭渡輪去那座島。
    yacht|n.|遊艇|They spent a day on a yacht.|他們在遊艇上待了一天。|※ch 不發音
    tram|n.|路面電車|The tram stops near the museum.|路面電車會停在博物館附近。
    railway|n.|鐵路|The old railway is now a bike path.|舊鐵路現在是自行車道。|※美式也說 railroad
    wheel|n.|輪子；方向盤|One wheel of the cart is broken.|推車有一個輪子壞了。
    tire|n.|輪胎|The man is changing a tire.|男子正在換輪胎。|※英式拼作 tyre
    brake|n./v.|煞車|Check the brakes before you drive.|開車前先檢查煞車。
    horn|n.|喇叭；角|Don't use your horn at night here.|晚上這裡不要按喇叭。
    trunk|n.|後車廂；樹幹|Your bags are in the trunk.|你的行李在後車廂。
    engine|n.|引擎|The engine makes a strange noise.|引擎有奇怪的聲音。
    fuel|n.|燃料|Fuel prices went up again.|燃料價格又漲了。
    gas|n.|汽油；瓦斯|We need to stop for gas.|我們得停下來加油。|※英式的「汽油」是 petrol
    speed|n.|速度|The train reached its top speed.|火車達到最高速度。
    distance|n.|距離|The distance is about ten kilometers.|距離大約十公里。
    north|n./adj.|北方；北方的|The airport is north of the city.|機場在城市的北邊。
    south|n./adj.|南方；南方的|Birds fly south in winter.|鳥在冬天往南飛。
    east|n./adj.|東方；東方的|The wind is coming from the east.|風從東邊吹來。
    west|n./adj.|西方；西方的|Our hotel is on the west side.|我們的飯店在西側。
  `)),
  deck('en.orange.bank.body2', '🖐️', '身體部位', BODY, enList(`
    finger|n.|手指|I cut my finger while cooking.|我煮菜時切到手指。
    thumb|n.|大拇指|He held up his thumb.|他豎起大拇指。|※b 不發音
    nail|n.|指甲；釘子|She painted her nails red.|她把指甲塗成紅色。
    wrist|n.|手腕|He wears a watch on his left wrist.|他左手腕戴著手錶。|※w 不發音
    elbow|n.|手肘|She hurt her elbow playing tennis.|她打網球傷到了手肘。
    shoulder|n.|肩膀|My shoulders hurt from carrying the bags.|我提袋子提到肩膀痛。
    neck|n.|脖子|He has a towel around his neck.|他脖子上圍著毛巾。
    throat|n.|喉嚨|Hot tea is good for your throat.|熱茶對喉嚨很好。
    chest|n.|胸部；胸口|He felt a pain in his chest.|他覺得胸口痛。
    waist|n.|腰|These pants are too big in the waist.|這條褲子腰圍太大。
    knee|n.|膝蓋|The boy fell and hurt his knee.|小男孩跌倒傷到膝蓋。|※k 不發音
    ankle|n.|腳踝|She twisted her ankle on the stairs.|她在樓梯上扭到腳踝。
    heel|n.|腳跟；鞋跟|The heel of my shoe is broken.|我的鞋跟斷了。
    toe|n.|腳趾|These shoes hurt my toes.|這雙鞋讓我的腳趾很痛。
    hair|n.|頭髮|She has long black hair.|她有一頭黑色長髮。|※指整頭頭髮時不可數
    beard|n.|鬍子（下巴）|My father has a short beard.|我父親留著短短的鬍子。
    eyebrow|n.|眉毛|He has thick eyebrows.|他的眉毛很濃。
    forehead|n.|額頭|She put a cold towel on his forehead.|她把冰毛巾放在他的額頭上。
    cheek|n.|臉頰|Her cheeks turned red in the cold.|她的臉頰凍得通紅。
    chin|n.|下巴|He rested his chin on his hand.|他用手托著下巴。
    lip|n.|嘴唇|My lips get dry in winter.|我的嘴唇冬天會乾裂。
    tongue|n.|舌頭；語言|I burned my tongue on the soup.|我喝湯燙到舌頭。|※my mother tongue 是「我的母語」
    skin|n.|皮膚|This cream is good for dry skin.|這款乳霜適合乾燥的皮膚。
    bone|n.|骨頭|He broke a bone in his foot.|他腳上有一根骨頭斷了。
    muscle|n.|肌肉|Swimming uses almost every muscle.|游泳幾乎會用到每一塊肌肉。|※c 不發音
    blood|n.|血|The nurse took some blood for a test.|護理師抽了一點血做檢查。
    brain|n.|大腦|Sleep is important for the brain.|睡眠對大腦很重要。
    lung|n.|肺|Smoking is bad for your lungs.|抽菸對肺不好。
  `)),
  deck('en.orange.bank.school2', '📐', '學校與學科', BODY, enList(`
    classroom|n.|教室|There are thirty desks in the classroom.|教室裡有三十張書桌。
    blackboard|n.|黑板|The teacher wrote on the blackboard.|老師在黑板上寫字。
    chalk|n.|粉筆|I need a piece of chalk.|我需要一支粉筆。|※不可數，l 不發音
    eraser|n.|橡皮擦；板擦|May I borrow your eraser?|可以借我橡皮擦嗎？
    ruler|n.|尺|Use a ruler to draw a straight line.|用尺畫一條直線。
    quiz|n.|小考|We have a quiz every Friday.|我們每週五都有小考。
    vocabulary|n.|字彙|Reading helps you learn new vocabulary.|閱讀有助於學新字彙。
    sentence|n.|句子|Write one sentence about your job.|寫一句話描述你的工作。
    paragraph|n.|段落|Read the second paragraph again.|再讀一次第二段。
    grammar|n.|文法|Grammar questions are in Part 5.|文法題在 Part 5。|※字尾是 -ar，不是 -er
    spelling|n.|拼字|Check your spelling before you send it.|寄出前先檢查拼字。
    alphabet|n.|字母表|The English alphabet has twenty-six letters.|英文字母表有二十六個字母。
    essay|n.|作文；短文|The students wrote essays about nature.|學生寫了關於大自然的作文。
    geography|n.|地理|We looked at maps in geography class.|我們地理課看地圖。
    biology|n.|生物學|He is studying biology to become a doctor.|他念生物，將來想當醫生。
    chemistry|n.|化學|Chemistry was my favorite subject.|化學是我最喜歡的科目。|※ch 發 /k/ 的音
    physics|n.|物理學|Physics is hard for me.|物理對我來說很難。|※字尾有 s，但動詞用 is
    literature|n.|文學|He studied English literature.|他念英國文學。
    philosophy|n.|哲學；理念|She took a class in philosophy.|她修了一門哲學課。
    campus|n.|校園|The campus is easy to walk around.|校園裡走路很方便。
    pupil|n.|小學生；學生|The school has three hundred pupils.|這所學校有三百名學生。
    freshman|n.|大一新生|He is a freshman at the university.|他是那所大學的大一新生。
    tutor|n.|家教|She works as a math tutor.|她當數學家教。
    diploma|n.|文憑；畢業證書|He hung his diploma on the wall.|他把畢業證書掛在牆上。
    scholarship|n.|獎學金|She won a scholarship to study abroad.|她拿到出國念書的獎學金。
  `)),
  deck('en.orange.bank.bodyact', '🤧', '身體的動作', ACTION, enList(`
    blow|v.|吹|Blow on the soup before you eat it.|喝湯之前先吹一吹。|※過去式 blew，過去分詞 blown
    bite|v./n.|咬；一口|The dog won't bite you.|那隻狗不會咬你。|※過去式 bit，過去分詞 bitten
    chew|v.|咀嚼|Chew your food slowly.|食物要慢慢嚼。
    swallow|v.|吞|Swallow the pill with some water.|配水把藥吞下去。
    lick|v.|舔|The boy is licking an ice cream cone.|小男孩在舔冰淇淋甜筒。
    spit|v.|吐（口水、東西）|Please don't spit on the street.|請不要在街上吐口水。|※過去式 spat（美式也用 spit）
    breathe|v.|呼吸|Breathe in slowly.|慢慢吸氣。|※名詞是 breath（發音不同）
    yawn|v./n.|打呵欠|He yawned during the long meeting.|冗長的會議中他打了呵欠。
    sneeze|v.|打噴嚏|Cover your mouth when you sneeze.|打噴嚏要摀住嘴巴。
    snore|v.|打呼|My roommate snores loudly.|我室友打呼很大聲。
    sniff|v.|嗅；吸鼻子|The dog sniffed the bag.|狗嗅了嗅袋子。
    sweat|v./n.|流汗；汗|I sweat a lot in the gym.|我在健身房會流很多汗。
    kiss|v./n.|親吻|She kissed her baby good night.|她親了寶寶道晚安。
    hug|v./n.|擁抱|The two friends hugged at the airport.|兩個朋友在機場擁抱。
    nod|v.|點頭|She nodded and said yes.|她點頭說好。
    bow|v./n.|鞠躬|The actors bowed to the audience.|演員向觀眾鞠躬。|※當「弓、蝴蝶結」時唸法不同，和 go 押韻
    clap|v.|拍手|Everyone clapped after the speech.|演講結束後大家都拍手。
    shake|v.|搖；握（手）|The two men are shaking hands.|兩名男子正在握手。|※過去式 shook，過去分詞 shaken
    bend|v.|彎；彎腰|Bend your knees when you lift a box.|搬箱子時膝蓋要彎。|※過去式 bent
    lean|v.|靠；傾斜|Don't lean on the door.|請勿倚靠車門。
    stretch|v.|伸展；拉長|Stretch your legs before you run.|跑步前先伸展腿部。
    crawl|v.|爬行|The baby is learning to crawl.|寶寶正在學爬。
    hop|v.|單腳跳；跳躍|The bird hopped along the fence.|那隻鳥沿著圍籬跳來跳去。
    blink|v.|眨眼|The light made him blink.|光線讓他眨了眨眼。
    stare|v.|盯著看|It's rude to stare at people.|盯著別人看不禮貌。
    glance|v./n.|瞥一眼|She glanced at her watch.|她瞄了一眼手錶。
  `)),
  deck('en.orange.bank.verbs3', '🔥', '生活常用動詞', ACTION, enList(`
    die|v.|死；去世|My grandfather died ten years ago.|我爺爺十年前過世了。|※現在分詞 dying；形容詞是 dead
    burn|v.|燃燒；燒焦；燙傷|Be careful, or you'll burn the toast.|小心，不然吐司會烤焦。
    bury|v.|埋；埋葬|The dog buried a bone in the garden.|狗在花園裡埋了一根骨頭。|※和 berry（莓果）同音
    dig|v.|挖|They are digging a hole for the tree.|他們正在挖洞種樹。|※過去式 dug
    feed|v.|餵|Don't feed the animals.|請勿餵食動物。|※過去式 fed
    hunt|v.|打獵；尋找|Lions hunt in groups.|獅子成群獵食。
    chase|v.|追趕|The dog is chasing a ball.|狗在追球。
    escape|v.|逃脫；逃離|Everyone escaped from the fire.|所有人都逃離了火場。
    trap|v./n.|困住；陷阱|Two people were trapped in the elevator.|有兩個人被困在電梯裡。
    rob|v.|搶劫|Two men robbed the bank.|兩名男子搶了銀行。|※rob 後面接人或地點，steal 後面接東西
    punish|v.|處罰|He was punished for cheating.|他因為作弊受罰。
    scold|v.|責罵|The mother scolded her son.|那位媽媽罵了兒子。
    tease|v.|逗弄；取笑|His friends teased him about his haircut.|朋友取笑他的新髮型。
    bother|v.|打擾；使困擾|Sorry to bother you.|抱歉打擾你。
    cure|v./n.|治癒；療法|This medicine will cure your cough.|這個藥會治好你的咳嗽。
    dream|v./n.|作夢；夢想|I dreamed about flying last night.|我昨晚夢到自己在飛。
    earn|v.|賺（錢）；贏得|She earns extra money by teaching.|她靠教書賺外快。
    pray|v.|祈禱|They prayed for good weather.|他們祈禱天氣好。
    slip|v.|滑倒；滑落|He slipped on the wet floor.|他在濕地板上滑倒。
    spill|v.|灑出；打翻|I spilled coffee on my shirt.|我把咖啡灑在襯衫上了。
  `)),
  deck('en.orange.bank.mood2', '🥳', '各種心情', PEOPLE2, enList(`
    pleased|adj.|高興的；滿意的|We are pleased with the results.|我們對結果很滿意。
    delighted|adj.|非常高興的|I'm delighted to meet you.|很高興認識您。
    thrilled|adj.|興奮極了的|She was thrilled to win the prize.|她得獎興奮極了。
    joyful|adj.|充滿喜悅的|The wedding was a joyful day.|婚禮那天充滿喜悅。
    thankful|adj.|感謝的|I'm thankful for your advice.|我很感謝你的建議。
    hopeful|adj.|抱著希望的|She is hopeful about the interview.|她對面試抱著希望。
    relaxed|adj.|放鬆的|He looked relaxed after his vacation.|他度假回來後看起來很放鬆。
    curious|adj.|好奇的|Children are curious about everything.|小孩對什麼都好奇。
    amazed|adj.|驚奇的|We were amazed by the view.|我們對那片景色驚嘆不已。
    shocked|adj.|震驚的|Everyone was shocked by the news.|大家聽到消息都很震驚。
    confused|adj.|困惑的|I'm confused about the schedule.|我搞不清楚行程表。
    puzzled|adj.|不解的|He had a puzzled look on his face.|他一臉不解。
    embarrassed|adj.|尷尬的|I was embarrassed when I forgot her name.|我忘了她的名字，覺得很尷尬。|※兩個 r、兩個 s
    disappointed|adj.|失望的|The fans were disappointed with the game.|球迷對那場比賽很失望。|※一個 s、兩個 p
    frightened|adj.|受驚的|The frightened cat ran away.|受驚的貓跑走了。
    anxious|adj.|焦慮的|He is anxious about the test.|他對考試很焦慮。
    uneasy|adj.|不安的|I feel uneasy about the plan.|我對這個計畫感到不安。
    annoyed|adj.|惱怒的|She was annoyed by the noise.|她被噪音弄得很煩。
    miserable|adj.|悲慘的；難受的|The cold weather made us miserable.|寒冷的天氣讓我們很難受。
    homesick|adj.|想家的|He felt homesick during his first year abroad.|他在國外的第一年很想家。
    exhausted|adj.|筋疲力盡的|We were exhausted after the move.|搬完家我們都累壞了。
  `)),
  deck('en.orange.bank.person2', '🎭', '各種個性', PEOPLE2, enList(`
    gentle|adj.|溫和的|Be gentle with the puppy.|對小狗要溫柔一點。
    cheerful|adj.|開朗的|The staff at the hotel are cheerful.|那間飯店的員工都很開朗。
    energetic|adj.|精力充沛的|The new teacher is young and energetic.|新老師年輕又有活力。
    sociable|adj.|善於交際的|He is sociable and makes friends easily.|他善於交際，很容易交到朋友。
    talkative|adj.|健談的；話多的|Our taxi driver was very talkative.|我們的計程車司機很健談。
    humorous|adj.|幽默的|She gave a humorous speech.|她發表了一場幽默的演講。
    wise|adj.|有智慧的；明智的|Saving money is a wise choice.|存錢是明智的選擇。
    creative|adj.|有創意的|We need creative ideas for the poster.|海報需要有創意的點子。
    modest|adj.|謙虛的；適中的|He is modest about his success.|他對自己的成功很謙虛。
    humble|adj.|謙遜的；卑微的|She stayed humble after winning the award.|她得獎後依然很謙遜。
    faithful|adj.|忠實的|Dogs are faithful friends.|狗是忠實的朋友。
    bold|adj.|大膽的；粗體的|Opening a second store was a bold step.|開第二家店是大膽的一步。
    strict|adj.|嚴格的|Our teacher is strict about homework.|我們老師對作業很嚴格。
    stubborn|adj.|固執的|My grandfather is stubborn and won't see a doctor.|我爺爺很固執，不肯看醫生。
    selfish|adj.|自私的|It was selfish of him to eat everything.|他把東西全吃光，真自私。
    greedy|adj.|貪心的|The greedy king wanted more gold.|貪心的國王想要更多黃金。
    careless|adj.|粗心的|It was a careless mistake.|那是粗心的錯誤。
    childish|adj.|幼稚的|Stop being so childish.|別這麼幼稚。
    naughty|adj.|頑皮的|The naughty boy hid his sister's shoes.|頑皮的小男孩把姊姊的鞋子藏起來。
    silly|adj.|傻的；可笑的|The children laughed at his silly hat.|孩子們看到他可笑的帽子都笑了。
    foolish|adj.|愚蠢的（不明智）|It is foolish to drive when you're tired.|累的時候開車很不智。
    stupid|adj.|笨的|There are no stupid questions.|沒有笨問題。|※直接說人很不禮貌
    cruel|adj.|殘忍的|It is cruel to leave a dog in a hot car.|把狗留在很熱的車裡很殘忍。
  `)),
  deck('en.orange.bank.adj3', '⚡', '生活常用形容詞', PEOPLE2, enList(`
    useful|adj.|有用的|This app is useful for travelers.|這個 App 對旅客很有用。
    favorite|adj./n.|最喜歡的|This is my favorite restaurant.|這是我最喜歡的餐廳。|※本身就有「最」的意思，不說 most favorite
    interesting|adj.|有趣的|She told us an interesting story.|她跟我們說了一個有趣的故事。|※東西用 interesting，人「感興趣」用 interested
    boring|adj.|無聊的|The speech was long and boring.|那場演講又長又無聊。|※東西用 boring，人「覺得無聊」用 bored
    exciting|adj.|令人興奮的|It was an exciting game.|那是一場刺激的比賽。
    surprising|adj.|令人驚訝的|The test results were surprising.|測試結果令人驚訝。
    amazing|adj.|驚人的；很棒的|The view from the top is amazing.|從山頂看出去的景色太棒了。
    wonderful|adj.|美好的|We had a wonderful time.|我們玩得很開心。
    terrible|adj.|糟糕的|The traffic was terrible this morning.|今天早上塞車塞得很嚴重。
    horrible|adj.|可怕的；極差的|There was a horrible smell in the room.|房間裡有股很難聞的味道。
    strange|adj.|奇怪的|I heard a strange sound.|我聽到奇怪的聲音。
    crazy|adj.|瘋狂的|It was a crazy idea, but it worked.|那是個瘋狂的點子，但成功了。
    dangerous|adj.|危險的|It is dangerous to swim here.|在這裡游泳很危險。
    lucky|adj.|幸運的|You are lucky to have such good friends.|你有這麼好的朋友真幸運。
    unhappy|adj.|不快樂的；不滿的|Customers were unhappy with the service.|客人對服務不滿意。
    impossible|adj.|不可能的|It is impossible to finish by noon.|不可能在中午前做完。
    awake|adj.|醒著的|Coffee keeps me awake.|咖啡讓我保持清醒。
    asleep|adj.|睡著的|The baby is asleep.|寶寶睡著了。|※不放在名詞前面，「睡著的寶寶」是 a sleeping baby
    blind|adj.|看不見的；失明的|The dog helps blind people.|這隻狗幫助視障者。
    deaf|adj.|聽不見的；失聰的|She is deaf in one ear.|她有一隻耳朵聽不見。
    bald|adj.|禿頭的|My father is going bald.|我父親快禿頭了。
    pregnant|adj.|懷孕的|Please give your seat to pregnant women.|請讓座給孕婦。
    elderly|adj.|年長的|There are seats for elderly passengers.|有給年長乘客的座位。
  `)),
  deck('en.orange.bank.nature3', '🪨', '自然景物', NATURE2, enList(`
    nature|n.|大自然；本質|We went hiking to enjoy nature.|我們去健行，享受大自然。
    earth|n.|地球；泥土|The earth moves around the sun.|地球繞著太陽轉。
    planet|n.|行星|There are eight planets around the sun.|太陽周圍有八顆行星。
    air|n.|空氣|Open the window for some fresh air.|開窗讓新鮮空氣進來。
    fire|n.|火；火災|The fire started in the kitchen.|火災是從廚房開始的。
    smoke|n./v.|煙；抽菸|Black smoke came from the roof.|屋頂冒出黑煙。
    shadow|n.|影子|The tree makes a long shadow.|樹拖著長長的影子。
    rock|n.|岩石|We sat on a rock by the sea.|我們坐在海邊的岩石上。
    stone|n.|石頭|The bridge is made of stone.|這座橋是石頭造的。
    sand|n.|沙|There is sand in my shoes.|我鞋子裡有沙。
    mud|n.|泥巴|His boots were covered in mud.|他的靴子沾滿了泥巴。
    soil|n.|土壤|The soil here is good for tea.|這裡的土壤適合種茶。
    wood|n.|木頭；木材|The table is made of wood.|這張桌子是木頭做的。
    coast|n.|海岸|We drove along the coast.|我們沿著海岸開車。
    shore|n.|岸邊|The boat came back to the shore.|小船回到岸邊。
    cliff|n.|懸崖|Stay away from the edge of the cliff.|不要靠近懸崖邊。
    valley|n.|山谷|A river runs through the valley.|有條河流過山谷。
    pond|n.|池塘|There are fish in the pond.|池塘裡有魚。
    waterfall|n.|瀑布|The path leads to a waterfall.|這條小路通往瀑布。
    jungle|n.|叢林|Many animals live in the jungle.|叢林裡住著很多動物。
    cave|n.|洞穴|It is cool inside the cave.|洞穴裡很涼爽。
    volcano|n.|火山|The volcano is still active.|那座火山還會噴發。
    sunrise|n.|日出|We got up early to see the sunrise.|我們早起看日出。
    sunset|n.|日落；夕陽|The beach is beautiful at sunset.|日落時的海灘很美。
    sunlight|n.|陽光|This plant needs a lot of sunlight.|這種植物需要很多陽光。
  `)),
  deck('en.orange.bank.animals2', '🦊', '動物 ②', NATURE2, enList(`
    pet|n.|寵物|My neighbor has three pets.|我鄰居養了三隻寵物。
    puppy|n.|小狗|The puppy follows her everywhere.|那隻小狗到處跟著她。
    kitten|n.|小貓|The cat had three kittens.|那隻貓生了三隻小貓。
    wolf|n.|狼|A wolf looks like a large dog.|狼看起來像大型犬。|※複數 wolves
    fox|n.|狐狸|A fox ran across the road.|一隻狐狸跑過馬路。
    deer|n.|鹿|Watch out for deer on the road.|開車小心路上有鹿。|※單複數同形
    squirrel|n.|松鼠|A squirrel is climbing the tree.|一隻松鼠正在爬樹。
    zebra|n.|斑馬|Zebras have black and white stripes.|斑馬有黑白條紋。
    camel|n.|駱駝|Camels can live without water for days.|駱駝可以好幾天不喝水。
    kangaroo|n.|袋鼠|We saw kangaroos in Australia.|我們在澳洲看到袋鼠。
    giraffe|n.|長頸鹿|The giraffe is eating leaves.|長頸鹿正在吃樹葉。
    hen|n.|母雞|The hen lays an egg every day.|那隻母雞每天生一顆蛋。
    goose|n.|鵝|A goose is walking by the lake.|一隻鵝在湖邊走路。|※複數 geese
    swan|n.|天鵝|Two swans are swimming on the lake.|兩隻天鵝在湖上游水。
    eagle|n.|老鷹|An eagle is flying over the mountains.|老鷹在群山上空飛翔。
    owl|n.|貓頭鷹|Owls hunt at night.|貓頭鷹在夜裡獵食。
    parrot|n.|鸚鵡|My parrot can say hello.|我的鸚鵡會說哈囉。
    pigeon|n.|鴿子|Pigeons gather in the square.|鴿子聚集在廣場上。
    penguin|n.|企鵝|Penguins can't fly, but they swim well.|企鵝不會飛，但很會游泳。
    octopus|n.|章魚|An octopus has eight arms.|章魚有八隻腕足。
    crocodile|n.|鱷魚|The crocodile is resting by the river.|鱷魚在河邊休息。
    mosquito|n.|蚊子|I can't sleep because of the mosquitoes.|蚊子讓我睡不著。
    worm|n.|蟲（蚯蚓類）|The bird caught a worm.|那隻鳥抓到一條蟲。
    wing|n.|翅膀|The bird hurt its wing.|那隻鳥傷了翅膀。
    tail|n.|尾巴|My dog wags its tail when it's happy.|我的狗開心時會搖尾巴。
    feather|n.|羽毛|The pillow is filled with feathers.|這個枕頭裡面填的是羽毛。
    nest|n.|鳥巢|There is a nest in the tree.|樹上有個鳥巢。
    shell|n.|貝殼；殼|We picked up shells on the beach.|我們在海灘上撿貝殼。
    cage|n.|籠子|The bird flew out of its cage.|那隻鳥從籠子飛出去了。
  `)),
  deck('en.orange.bank.plants2', '🌻', '花草樹木', NATURE2, enList(`
    rose|n.|玫瑰|He sent her a dozen roses.|他送她一打玫瑰。
    lily|n.|百合|The room smells of lilies.|房間裡有百合的香味。
    sunflower|n.|向日葵|Sunflowers turn toward the sun.|向日葵會朝向太陽。
    blossom|n.|花（樹上開的）|The trees are covered with white blossoms.|樹上開滿了白花。
    petal|n.|花瓣|Petals fell on the grass.|花瓣落在草地上。
    seed|n.|種子|Plant the seeds in spring.|春天把種子種下去。
    root|n.|根；根源|The tree has deep roots.|這棵樹的根很深。
    bush|n.|灌木叢|The cat is hiding in the bushes.|貓躲在灌木叢裡。
    vine|n.|藤蔓；葡萄藤|Vines cover the old wall.|藤蔓爬滿了舊牆。
    pine|n.|松樹|Pine trees stay green all year.|松樹整年都是綠的。
    maple|n.|楓樹|The street is lined with maple trees.|街道兩旁種著楓樹。
    bamboo|n.|竹子|Pandas eat bamboo.|熊貓吃竹子。
    weed|n.|雜草|She is pulling weeds in the garden.|她在花園裡拔雜草。
    wheat|n.|小麥|Bread is made from wheat.|麵包是用小麥做的。
    grain|n.|穀物；顆粒|Rice and wheat are grains.|米和小麥都是穀物。
  `)),
  deck('en.orange.bank.leisure2', '🎸', '娛樂與興趣', NATURE2, enList(`
    television|n.|電視|We watched the game on television.|我們在電視上看那場比賽。
    radio|n.|收音機；廣播|I listen to the radio in the car.|我在車上聽廣播。
    video|n.|影片|She posted a short video online.|她在網路上貼了一段短片。
    film|n.|電影；底片|The film won three awards.|這部電影得了三個獎。
    cartoon|n.|卡通；漫畫|The kids are watching cartoons.|孩子們在看卡通。
    photo|n.|照片|Can you take a photo of us?|可以幫我們拍張照嗎？
    poem|n.|詩|She wrote a poem about the sea.|她寫了一首關於海的詩。
    melody|n.|旋律|I can't forget the melody of that song.|我忘不了那首歌的旋律。
    piano|n.|鋼琴|He practices the piano every day.|他每天練鋼琴。|※play the piano，樂器前要加 the
    guitar|n.|吉他|He is learning to play the guitar.|他正在學彈吉他。
    violin|n.|小提琴|She has played the violin since she was five.|她從五歲開始拉小提琴。
    trumpet|n.|小號；喇叭|My brother plays the trumpet.|我哥哥吹小號。
    drum|n.|鼓|He plays the drums on weekends.|他週末會打鼓。
    band|n.|樂團|A local band will play tonight.|今晚有本地樂團表演。
    orchestra|n.|管弦樂團|The orchestra has eighty members.|這個管弦樂團有八十位團員。
    chess|n.|西洋棋|They are playing chess under a tree.|他們在樹下下棋。
    puzzle|n.|拼圖；謎題|We finished the puzzle in two hours.|我們花兩小時完成拼圖。
    toy|n.|玩具|The box is full of toys.|箱子裡裝滿玩具。
    doll|n.|洋娃娃|The girl is holding a doll.|小女孩抱著洋娃娃。
    puppet|n.|木偶；布偶|The puppet show starts at two.|木偶戲兩點開演。
    robot|n.|機器人|A robot cleans the floor at night.|晚上有機器人清地板。
    balloon|n.|氣球|The room was decorated with balloons.|房間用氣球布置。
    magic|n.|魔術；魔法|He does magic at children's parties.|他在兒童派對上變魔術。
    circus|n.|馬戲團|The circus is coming to town.|馬戲團要來鎮上了。
    barbecue|n.|烤肉；烤肉會|We are having a barbecue this Sunday.|我們這週日要烤肉。|※也寫作 BBQ
    tent|n.|帳篷|They set up a tent by the lake.|他們在湖邊搭帳篷。
    marathon|n.|馬拉松|He is training for a marathon.|他正在為馬拉松訓練。
    volleyball|n.|排球|We played volleyball on the beach.|我們在海灘上打排球。
    badminton|n.|羽球|Badminton is popular in Taiwan.|羽球在台灣很受歡迎。
  `)),
];
