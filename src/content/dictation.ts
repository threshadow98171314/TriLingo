// 真人聽寫的句子和錄音。錄音放在 public/audio/dict/<語言>/，用到才下載。
// 這個檔案由整理素材時的腳本產生，之後可以直接手改（例如加句子），但錄音檔和授權要一起處理：
//
// - 英文、日文：Tatoeba（https://tatoeba.org）的句子和錄音。句子是 CC BY 2.0 FR（少數是 CC0），註明句子的提供者；
//   日文錄音（Mizu、huizi99、yomi）是 CC BY-NC 4.0，英文錄音（CK）是 CC BY-NC-ND 3.0，註明錄音者。
// - 韓文：Pansori-TEDxKR 語料庫（https://openslr.org/58/ ，Choi & Lee 2018）裡 TEDx 演講的片段，CC BY-NC-ND 4.0，
//   註明語料庫和演講者。ND（禁止改作）：錄音只轉成 MP3、不剪接，原文照語料庫的逐字稿（沒有標點），也不附翻譯。
//
// 這些授權都是「非商業」：網站一旦收費或放廣告，就必須把這些錄音拿掉。
// 日文原文用「漢字[よみ]」標讀音；有兩種讀法的字寫成「明日[あした/あす]」，兩種都算對。
import type { LangId } from '../core/types';

export interface DictItem {
  /** 錄音檔名（不含副檔名），也是這一句的 id */
  file: string;
  /** 原文（日文標讀音） */
  text: string;
  /** 翻譯（韓文的授權不允許翻譯，沒有） */
  zh?: string;
  src: 'tatoeba' | 'pansori';
  /** 錄音者（Tatoeba 的帳號）或演講者 */
  by: string;
  /** Tatoeba：句子的提供者 */
  owner?: string;
  /** Tatoeba 的句子編號 */
  sid?: number;
  /** Pansori：演講的 YouTube 影片 id */
  vid?: string;
}

const t = (sid: number, text: string, zh: string, by: string, owner: string): DictItem => ({ file: String(sid), sid, text, zh, by, owner, src: 'tatoeba' });
const p = (vid: string, seg: string, text: string, by: string): DictItem => ({ file: `${vid}-${seg}`, vid, text, by, src: 'pansori' });

/** 原始錄音就比較小聲的句子（平均音量低於 -34 dB）。授權不允許改作，不能把聲音調大，所以在畫面上提醒使用者調音量 */
const QUIET = new Set(['RMUVo-AZfQM-0248', 'RMUVo-AZfQM-0284', 'jUe7EdiQP1c-0001', 'jUe7EdiQP1c-0004', 'jUe7EdiQP1c-0005']);
export const isQuiet = (it: DictItem): boolean => QUIET.has(it.file);

export const DICTATION: Record<LangId, DictItem[]> = {
  en: [
    t(324713, "I'll check my schedule.", '我查一下我的行程。', 'CK', 'CK'),
    t(7829963, 'The plane arrived on schedule.', '飛機準時抵達。', 'CK', 'CK'),
    t(4494473, 'The deadline is Monday.', '截止日是星期一。', 'CK', 'CK'),
    t(2547402, 'I missed the deadline.', '我錯過了截止日期。', 'CK', 'CK'),
    t(2470191, 'The train will arrive soon.', '火車很快就會到。', 'CK', 'BoriQa'),
    t(2002504, 'The train is late.', '火車誤點了。', 'CK', 'bichodebola'),
    t(1130652, "What's the next station?", '下一站是哪裡？', 'CK', 'Brian255'),
    t(7908295, 'We have nice weather today.', '今天天氣很好。', 'CK', 'shekitten'),
    t(1504131, 'Did you have a nice weekend?', '你週末過得好嗎？', 'CK', 'argabo'),
    t(10953857, 'This shop closes at nine.', '這家店九點關門。', 'CK', 'sundown'),
    t(8910282, "The computer won't start.", '電腦開不了機。', 'CK', 'sundown'),
    t(3099936, "I haven't found a job yet.", '我還沒找到工作。', 'CK', 'Khvalovsky'),
    t(3847215, "What's the price of this umbrella?", '這把傘多少錢？', 'CK', 'CK'),
    t(10646912, 'Are you ready to order yet?', '你準備好點餐了嗎？', 'CK', 'CK'),
    t(2358691, 'I have a delivery for you.', '有您的包裹。', 'CK', 'CK'),
    t(282476, 'Do you charge for delivery?', '外送要收費嗎？', 'CK', 'CK'),
    t(9015698, 'Did you receive my email?', '你收到我的電子郵件了嗎？', 'CK', 'jaydenms'),
    t(11038802, 'How much is a one-way ticket?', '單程票多少錢？', 'CK', 'CK'),
    t(3710663, 'Do I need a reservation?', '需要預約嗎？', 'CK', 'trieuho'),
    t(324725, "I'd like to make a reservation.", '我想預約。', 'CK', 'CK'),
    t(4099328, "Don't be late for the meeting tomorrow.", '明天開會不要遲到。', 'CK', 'CK'),
    t(9507376, "Why did you miss this morning's meeting?", '你為什麼沒來今天早上的會議？', 'CK', 'Nylez'),
    t(8590830, "I'm usually the last to leave the office.", '我通常是最後一個離開辦公室的。', 'CK', 'CK'),
    t(10565608, "Why don't we discuss this in my office?", '我們何不到我辦公室談這件事？', 'CK', 'CK'),
    t(2288175, 'You have today to finish your report.', '你今天之內要把報告寫完。', 'CK', 'CK'),
    t(4501032, 'There is a page missing from this report.', '這份報告少了一頁。', 'CK', 'CK'),
    t(6934464, 'We have a busy schedule next week.', '我們下週的行程很滿。', 'CK', 'CK'),
    t(307636, 'They finished the project on schedule.', '他們如期完成了專案。', 'CK', 'CK'),
    t(11682893, "We've gotten a lot of positive feedback from customers.", '我們收到很多顧客的正面回饋。', 'CK', 'CK'),
    t(2807561, 'I want to talk to your manager.', '我要跟你們經理談。', 'CK', 'Hybrid'),
    t(2277512, 'The deadline for the reports is next Monday.', '報告的截止日是下星期一。', 'CK', 'CK'),
    t(10188432, 'The submission deadline has been extended.', '繳交期限延長了。', 'CK', 'ddnktr'),
    t(1428377, 'The train was late because of an accident.', '火車因為意外誤點了。', 'CK', 'CK'),
    t(3329766, 'Can you drive me to the airport?', '你可以開車送我去機場嗎？', 'CK', 'CK'),
    t(4015264, 'Call me as soon as you get to your hotel.', '你一到飯店就打給我。', 'CK', 'CK'),
    t(8438434, 'Most hotels provide a free shuttle bus.', '大部分的飯店都有免費接駁車。', 'CK', 'CK'),
    t(256252, 'I took a taxi from the station to the hotel.', '我從車站搭計程車到飯店。', 'CK', 'CK'),
    t(4045674, "There's a good restaurant not too far from here.", '離這裡不遠有一家不錯的餐廳。', 'CK', 'CK'),
    t(6688264, "Smoking isn't allowed in this restaurant.", '這家餐廳禁止吸菸。', 'CK', 'CK'),
    t(62099, 'How long does it take from here to the station?', '從這裡到車站要多久？', 'CK', 'CK'),
    t(6060933, 'We stayed home because of bad weather.', '因為天氣不好，我們待在家裡。', 'CK', 'colwem'),
    t(6242002, "I hope I don't have to work this weekend.", '希望我這個週末不用上班。', 'CK', 'CK'),
    t(1231178, "I'm going to the supermarket to do some shopping.", '我要去超市買點東西。', 'CK', 'CK'),
    t(11215576, 'My doctor advised me to take a vacation.', '我的醫生建議我休個假。', 'CK', 'CK'),
    t(1495730, 'I have to return this book to the library.', '我得把這本書還給圖書館。', 'CK', 'CK'),
    t(7159184, "I'm going to Australia next week for a job interview.", '我下週要去澳洲參加工作面試。', 'CK', 'CK'),
    t(4601344, 'Could you please confirm the price by email?', '可以請你用電子郵件確認價格嗎？', 'CK', 'CK'),
    t(56511, 'Is lunch included in this price?', '這個價格包含午餐嗎？', 'CK', 'CK'),
    t(3110762, "I didn't have enough time to finish my presentation.", '我沒有足夠的時間把簡報講完。', 'CK', 'CK'),
    t(10331578, 'Our project has been put on hold.', '我們的專案被暫停了。', 'CK', 'CK'),
    t(373245, "I'm sorry I'm late replying to your email.", '抱歉這麼晚才回你的信。', 'CK', 'kotobaboke'),
    t(6809003, 'I think I left my phone at your house.', '我想我把手機忘在你家了。', 'CK', 'CK'),
    t(6657531, "I'll be late for the meeting if I don't hurry.", '我再不快點，開會就要遲到了。', 'CK', 'CK'),
    t(248395, 'We have to turn in our reports by the end of this month.', '我們必須在這個月底前交報告。', 'CK', 'CK'),
    t(7958416, "I think we're going to have trouble meeting the deadline.", '我想我們恐怕很難趕上截止日期。', 'CK', 'CK'),
    t(1312954, 'I ran as fast as I could, but I missed the train.', '我已經拼命跑了，還是沒趕上火車。', 'CK', 'CK'),
    t(5903713, 'The doctor said that I should stay in bed for a week.', '醫生說我應該臥床休息一週。', 'CK', 'CK'),
    t(7762371, 'They hope their delivery truck will be repaired by the end of the week.', '他們希望貨車能在週末前修好。', 'CK', 'karloelkebekio'),
    t(8973539, "You'll need to stand in line if you want to buy a ticket.", '想買票的話得排隊。', 'CK', 'CK'),
    t(12265351, 'There are many restaurants and shops within walking distance.', '走路就能到的範圍內有很多餐廳和商店。', 'CK', 'CK'),
    t(22944, 'We abandoned the project because of a lack of funds.', '我們因為資金不足放棄了這個專案。', 'CK', 'CK'),
    t(325103, 'Would you like to come in for an interview next week?', '你下週可以來面試嗎？', 'CK', 'CK'),
    t(7813704, 'You must validate your ticket before boarding the train.', '上車前一定要先打票。', 'CK', 'Hybrid'),
    t(10138438, "I'd prefer a hotel that's close to the airport.", '我比較想要離機場近的飯店。', 'CK', 'CK'),
    t(6236988, 'The weather was good, so we ate on the porch.', '天氣很好，所以我們在門廊吃飯。', 'CK', 'CK'),
  ],
  ja: [
    t(78157, '旅行[りょこう]は楽[たの]しかったですか。', '旅行好玩嗎？', 'Mizu', 'tommy_san'),
    t(80407, '明日[あした/あす]は日曜日[にちようび]です。', '明天是星期日。', 'Mizu', 'tommy_san'),
    t(121901, '熱[ねつ]があるんです。', '我發燒了。', 'Mizu', 'tommy_san'),
    t(150079, '自転車[じてんしゃ]で通勤[つうきん]しています。', '我騎腳踏車通勤。', 'Mizu', 'tommy_san'),
    t(150488, '時計[とけい]をなくしました。', '我把手錶弄丟了。', 'Mizu', 'tommy_san'),
    t(169991, '昨日[きのう]はよく眠[ねむ]れましたか？', '昨天睡得好嗎？', 'Mizu', 'tommy_san'),
    t(147746, '出身[しゅっしん]はどちらですか。', '您是哪裡人？', 'Mizu', 'tommy_san'),
    t(173784, '好[す]きな歌手[かしゅ]は誰[だれ]ですか？', '你喜歡的歌手是誰？', 'Mizu', 'tommy_san'),
    t(187170, '夏休[なつやす]みはどこかへ行[い]きましたか。', '暑假有去哪裡玩嗎？', 'Mizu', 'tommy_san'),
    t(189306, '映画[えいが]は面白[おもしろ]かったですか？', '電影好看嗎？', 'Mizu', 'tommy_san'),
    t(194114, 'もう少[すこ]し安[やす]くなりませんか。', '可以再便宜一點嗎？', 'Mizu', 'tommy_san'),
    t(214752, 'すぐ戻[もど]ります。', '我馬上回來。', 'Mizu', 'tommy_san'),
    t(2179159, 'この単語[たんご]が分[わ]かりません。', '我不懂這個單字。', 'Mizu', 'tommy_san'),
    t(2280845, '写真[しゃしん]を撮[と]っていただけませんか？', '可以幫我拍張照嗎？', 'Mizu', 'tommy_san'),
    t(2413217, '見[み]ているだけです。', '我只是看看。', 'Mizu', 'tommy_san'),
    t(78630, '来週[らいしゅう]ヨーロッパに発[た]つ予定[よてい]です。', '我預計下週出發去歐洲。', 'Mizu', 'tommy_san'),
    t(80461, '明日[あした/あす]は一日中[いちにちじゅう]家[いえ/うち]にいるつもりです。', '明天我打算一整天待在家。', 'Mizu', 'tommy_san'),
    t(145155, '新聞[しんぶん]によれば明日[あした/あす]は雪[ゆき]だそうです。', '報紙說明天會下雪。', 'Mizu', 'tommy_san'),
    t(148142, '今週末[こんしゅうまつ]までには届[とど]くはずです。', '應該這個週末前就會送到。', 'Mizu', 'tommy_san'),
    t(203582, 'たった今[いま]仕事[しごと]が終[お]わったところです。', '我剛剛才把工作做完。', 'Mizu', 'tommy_san'),
    t(2237946, '天気予報[てんきよほう]によると明日[あした/あす]は晴[は]れです。', '天氣預報說明天是晴天。', 'Mizu', 'tommy_san'),
    t(215074, 'スーツケースが盗[ぬす]まれたようです。', '我的行李箱好像被偷了。', 'Mizu', 'tommy_san'),
    t(217213, 'ご一緒[いっしょ]できなくて残念[ざんねん]です。', '很遺憾不能和您一起去。', 'Mizu', 'tommy_san'),
    t(2298473, '人前[ひとまえ]で歌[うた]を歌[うた]ったことはありますか？', '你有在別人面前唱過歌嗎？', 'Mizu', 'tommy_san'),
    t(179954, '禁煙席[きんえんせき]はありますか。', '有禁菸座位嗎？', 'Mizu', 'tommy_san'),
    t(2255796, 'これは注文[ちゅうもん]と違[ちが]います。', '這跟我點的不一樣。', 'Mizu', 'tommy_san'),
    t(2312276, 'あまりお腹[なか]が空[す]いてないんです。', '我不太餓。', 'Mizu', 'tommy_san'),
    t(140360, '窓[まど]を開[あ]けてください。', '請打開窗戶。', 'huizi99', 'bunbuku'),
    t(124620, '電話番号[でんわばんごう]を教[おし]えてください。', '請告訴我你的電話號碼。', 'huizi99', 'bunbuku'),
    t(224924, 'コーヒーのおかわりを下[くだ]さい。', '請再給我一杯咖啡。', 'huizi99', 'bunbuku'),
    t(2063330, '小[ちい]さい声[こえ]で話[はな]してください。', '請小聲說話。', 'huizi99', 'bunbuku'),
    t(203703, 'タクシーを呼[よ]んで下[くだ]さい。', '請幫我叫計程車。', 'huizi99', 'arnab'),
    t(192333, 'レポートは今月[こんげつ]の末日[まつじつ]までに提出[ていしゅつ]してください。', '報告請在這個月的最後一天之前交。', 'huizi99', 'bunbuku'),
    t(78697, '来[こ]れない場合[ばあい]は、できるだけ早[はや]く連絡[れんらく]してください。', '如果不能來，請盡早聯絡。', 'huizi99', 'mookeee'),
    t(2117568, 'もし何[なに]か起[お]こったら、すぐに電話[でんわ]をください。', '如果發生什麼事，請馬上打電話給我。', 'huizi99', 'Blanka_Meduzo'),
    t(1879943, '借[か]りたものは返[かえ]してください。', '借的東西請歸還。', 'huizi99', 'small_snow'),
    t(2491409, '部屋[へや]を出[で]るときは必[かなら]ず電気[でんき]を消[け]してください。', '離開房間時請一定要關燈。', 'huizi99', 'tommy_san'),
    t(4897863, 'ちょっとトイレをお借[か]りしてもよろしいですか。', '可以借用一下廁所嗎？', 'huizi99', 'huizi99'),
    t(171591, '今日[きょう]は暑[あつ]いですね。', '今天好熱喔。', 'yomi', 'tommy_san'),
    t(201726, 'トイレはどこですか。', '廁所在哪裡？', 'yomi', 'bunbuku'),
    t(190532, '一緒[いっしょ]に行[い]かない？', '要不要一起去？', 'yomi', 'bunbuku'),
    t(1063562, '明日[あした/あす]は何[なに]か予定[よてい]ある？', '明天有什麼安排嗎？', 'yomi', 'bunbuku'),
    t(1721259, 'もうおなかいっぱいです。', '我已經吃飽了。', 'yomi', 'anko'),
    t(2125747, 'お手伝[てつだ]いしましょうか？', '要我幫忙嗎？', 'yomi', 'bunbuku'),
    t(2312105, '傘[かさ]忘[わす]れないでね。', '別忘了帶傘喔。', 'yomi', 'tommy_san'),
    t(2416571, '入場料[にゅうじょうりょう]はいくらですか？', '入場費多少錢？', 'yomi', 'tommy_san'),
    t(2456854, 'ゆっくり休[やす]んでね。', '好好休息喔。', 'yomi', 'tommy_san'),
    t(3125445, 'まだ雨[あめ]降[ふ]ってる？', '還在下雨嗎？', 'yomi', 'tommy_san'),
    t(2869237, '終電[しゅうでん]は何時[なんじ]ですか？', '末班電車是幾點？', 'yomi', 'tommy_san'),
    t(145543, '心配[しんぱい]しなくていいよ。', '不用擔心喔。', 'yomi', 'bunbuku'),
    t(2478124, '準備[じゅんび]できたら電話[でんわ]して。', '準備好了打電話給我。', 'yomi', 'tommy_san'),
    t(2660416, '洗濯機[せんたくき]から変[へん]な音[おと]がしてるよ。', '洗衣機發出奇怪的聲音喔。', 'yomi', 'tommy_san'),
    t(2735685, '何[なに/なん]言[い]おうとしたか忘[わす]れちゃった。', '我忘了我要說什麼了。', 'yomi', 'tommy_san'),
    t(2718656, '電話[でんわ]してくれればよかったのに。', '你打個電話給我就好了啊。', 'yomi', 'tommy_san'),
    t(2465639, '切符[きっぷ]買[か]ってくるから、ちょっと荷物[にもつ]見[み]てて。', '我去買車票，幫我看一下行李。', 'yomi', 'tommy_san'),
    t(2960834, '明日[あした/あす]は何時[なんじ]に迎[むか]えに行[い]けばいい？', '明天我幾點去接你比較好？', 'yomi', 'tommy_san'),
    t(3119000, '急[いそ]がないと終電[しゅうでん]逃[のが]すよ。', '不快一點的話會錯過末班車喔。', 'yomi', 'tommy_san'),
    t(3045271, '休[やす]み取[と]らないと倒[たお]れちゃうよ。', '不休假的話會累倒喔。', 'yomi', 'tommy_san'),
    t(3143664, '映画[えいが]観[み]る前[まえ]に原作[げんさく]読[よ]んどけばよかった。', '早知道看電影前先讀原著就好了。', 'yomi', 'tommy_san'),
    t(2835327, 'この機械[きかい]の使[つか]い方[かた]分[わ]かりますか？', '你知道這台機器怎麼用嗎？', 'yomi', 'tommy_san'),
    t(146660, '少々[しょうしょう]お待[ま]ちいただけますか。', '可以請您稍等一下嗎？', 'yomi', 'tommy_san'),
    t(3479883, 'よかったら今度[こんど]一緒[いっしょ]にご飯[はん]でも行[い]きませんか？', '方便的話，下次要不要一起去吃個飯？', 'yomi', 'tommy_san'),
    t(3423791, 'あの、ちょっとお願[ねが]いしたいことがあるんですけど。', '那個，我有點事想拜託你。', 'yomi', 'tommy_san'),
    t(3709603, '疲[つか]れてるみたいだから早[はや]く寝[ね]た方[ほう]がいいよ。', '你看起來很累，早點睡比較好喔。', 'yomi', 'tommy_san'),
    t(3740659, '久[ひさ]しぶりに話[はな]せてよかったよ。また話[はな]そうね。', '好久沒聊了，能聊聊真好。下次再聊喔。', 'yomi', 'tommy_san'),
    t(3241565, '寒[さむ]くなってきたけど風邪[かぜ]引[ひ]かないようにね。', '天氣變冷了，小心別感冒喔。', 'yomi', 'tommy_san'),
    t(3416317, 'ボストンがこんなに暑[あつ]いとは思[おも]わなかった。', '沒想到波士頓這麼熱。', 'yomi', 'tommy_san'),
    t(3652135, '簡単[かんたん]に自己紹介[じこしょうかい]してもらってもいいですか？', '可以請你簡單自我介紹一下嗎？', 'yomi', 'tommy_san'),
    t(171807, '今日[きょう]はいろいろとありがとうございました。', '今天謝謝您的種種幫忙。', 'yomi', 'tommy_san'),
  ],
  ko: [
    p('lvIVLOef9AM', '0024', '결혼도 굉장히 어렵습니다', '남기업'),
    p('lvIVLOef9AM', '0069', '토지는 사람이 만들지 않았습니다', '남기업'),
    p('lvIVLOef9AM', '0291', '그런 사회는 충분히 가능하다고 생각합니다', '남기업'),
    p('lvIVLOef9AM', '0331', '좋은 사회를 만들 수가 있습니다', '남기업'),
    p('Jihv3iSi53Q', '0088', '되게 의미심장하잖아요', '다최개'),
    p('ZBNO2Drz36c', '0063', '그 당시 저는 교사였습니다', '박임순'),
    p('ZBNO2Drz36c', '0140', '그리고 아이들과 함께 여행을 떠났습니다', '박임순'),
    p('ZBNO2Drz36c', '0143', '많은 분들이 그렇게 말씀하세요', '박임순'),
    p('ZBNO2Drz36c', '0172', '진짜 여행을 떠났습니다', '박임순'),
    p('ZBNO2Drz36c', '0174', '퇴직금을 탈탈 털어서 다녀왔습니다', '박임순'),
    p('ZBNO2Drz36c', '0201', '성격은 긍정적이고 낙천적입니다', '박임순'),
    p('ZBNO2Drz36c', '0236', '그만큼 대인관계가 뛰어납니다', '박임순'),
    p('ZBNO2Drz36c', '0248', '막내는 유럽을 담당했어요', '박임순'),
    p('ZBNO2Drz36c', '0330', '새로운 프로젝트를 하기 시작했습니다', '박임순'),
    p('ZBNO2Drz36c', '0400', '우리 가족은 어떤 존재일까요', '박임순'),
    p('ZBNO2Drz36c', '0407', '또 가족은 스펀지 같은 존재가 아닐까요', '박임순'),
    p('ZBNO2Drz36c', '0422', '이 사진은 저희가 볼리비아 사막에서 찍은 사진입니다', '박임순'),
    p('a7zuPg5if14', '0127', '많은 분들이 사진을 배우고 있고 여러분들도 배우셨을 겁니다', '박희진'),
    p('E9cVSPWR9Ck', '0065', '고등학교에 들어가서도 바이올린을 한동안 멀리하면서 지냈습니다', '김대식'),
    p('E9cVSPWR9Ck', '0087', '그 선발 방식이 특이했는데요', '김대식'),
    p('Mwo47MAsMtE', '0275', '고민하는 동물 봤습니까', '김산하'),
    p('Mwo47MAsMtE', '0302', '여러분은 왜 도시에 남아있습니까', '김산하'),
    p('ccrZhrcWPLU', '0167', '대부분 사람들이 이렇게 얘기해요', '김상욱'),
    p('ccrZhrcWPLU', '0298', '혈액형에 대한 얘기가 많이 오가는데요', '김상욱'),
    p('rgUgvxlI_fk', '0003', '혹시 이게 뭔지 아시는 분 계세요', '김재학'),
    p('zRvDWVfib2c', '0010', '머릿속에서 막 떠오르죠', '김영하'),
    p('zRvDWVfib2c', '0122', '일은 행복하지 않죠 대부분은 힘듭니다', '김영하'),
    p('zRvDWVfib2c', '0132', '아이들은 대체로 자기 즐거움을 위해서 예술을 합니다', '김영하'),
    p('zRvDWVfib2c', '0144', '더 이상 재미가 없습니다', '김영하'),
    p('zRvDWVfib2c', '0202', '나는 내가 본 것을 그리는 것이 아니라 생각한 것을 그린다', '김영하'),
    p('zRvDWVfib2c', '0251', '일어나서 뭔가를 시작하면 됩니다', '김영하'),
    p('zRvDWVfib2c', '0320', '우리가 즐겁게 살 수 있도록 만들어주는 거예요', '김영하'),
    p('zRvDWVfib2c', '0331', '제가 뉴욕에 갔는데 택시를 탔어요', '김영하'),
    p('RMUVo-AZfQM', '0248', '건강관리는 먹는 게 가장 중요합니다', '김종열'),
    p('RMUVo-AZfQM', '0284', '열심히 격려하시고 기대해주시기 바랍니다', '김종열'),
    p('grgRnDg-o94', '0001', '저는 반송이라는 마을에 살고 있는데요', '김혜정'),
    p('grgRnDg-o94', '0005', '여러분들 다들 마을에 살고 계시죠', '김혜정'),
    p('grgRnDg-o94', '0031', '살기 좋은 마을은 어떤 마을일까요', '김혜정'),
    p('grgRnDg-o94', '0059', '많은 사람들이 그런 얘기를 했습니다', '김혜정'),
    p('grgRnDg-o94', '0090', '그래서 사람들을 만나러 다녔습니다', '김혜정'),
    p('grgRnDg-o94', '0098', '하고 싶은 일이 생겼어요', '김혜정'),
    p('grgRnDg-o94', '0117', '슬리퍼 끌고 다 모입니다', '김혜정'),
    p('grgRnDg-o94', '0177', '이 행사를 같이 하고 있습니다', '김혜정'),
    p('grgRnDg-o94', '0198', '따뜻하게 안아줄 것 같은 곳이 고향입니다', '김혜정'),
    p('grgRnDg-o94', '0288', '저는 마을의 문화가 바뀌고 있다는 생각이 들었습니다', '김혜정'),
    p('grgRnDg-o94', '0353', '청년들을 모으고 있습니다', '김혜정'),
    p('grgRnDg-o94', '0356', '청년 게스트 하우스를 하겠다고 준비를 하고 있습니다', '김혜정'),
    p('grgRnDg-o94', '0362', '변화의 첫 출발이라고 생각합니다', '김혜정'),
    p('aWPB0xeM8UA', '0002', '네 일단 제 소개부터 하도록 하겠습니다', '고건혁'),
    p('aWPB0xeM8UA', '0205', '역시 또 포기하고 싶은 마음이 들었습니다', '고건혁'),
    p('aWPB0xeM8UA', '0280', '그런 구체적인 목표를 세웠습니다', '고건혁'),
    p('jUe7EdiQP1c', '0001', '안녕하세요 반갑습니다', '구삼옥'),
    p('jUe7EdiQP1c', '0004', '항공기 설계 무인기 개발 관련 일을 하고 있습니다', '구삼옥'),
    p('jUe7EdiQP1c', '0005', '제 이름은 구삼옥입니다', '구삼옥'),
    p('jUe7EdiQP1c', '0025', '혹시 질문을 좀 드리겠습니다', '구삼옥'),
    p('jUe7EdiQP1c', '0026', '여기 계신 분들이 대부분 비행기를 많이 타보셨을 것 같고요', '구삼옥'),
    p('jUe7EdiQP1c', '0086', '앞으로 어떻게 될까요 둘 중에 누가 먼저 퇴출될까요', '구삼옥'),
    p('jUe7EdiQP1c', '0091', '해외여행을 할 수 있을지도 모르겠습니다', '구삼옥'),
  ],
};

/** 錄音的授權 */
export function audioLicense(it: DictItem): { name: string; url: string } {
  if (it.src === 'pansori') return { name: 'CC BY-NC-ND 4.0', url: 'https://creativecommons.org/licenses/by-nc-nd/4.0/' };
  if (it.by === 'CK') return { name: 'CC BY-NC-ND 3.0', url: 'https://creativecommons.org/licenses/by-nc-nd/3.0/' };
  return { name: 'CC BY-NC 4.0', url: 'https://creativecommons.org/licenses/by-nc/4.0/' };
}

/** 錄音者的頁面（CK 指定的註明網址是 manythings.org） */
export function speakerUrl(it: DictItem): string {
  if (it.src === 'pansori') return `https://www.youtube.com/watch?v=${it.vid}`;
  if (it.by === 'CK') return 'http://www.manythings.org/tatoeba';
  return `https://tatoeba.org/user/profile/${encodeURIComponent(it.by)}`;
}

export const audioSrc = (lang: LangId, it: DictItem) => `${import.meta.env.BASE_URL}audio/dict/${lang}/${it.file}.mp3`;
