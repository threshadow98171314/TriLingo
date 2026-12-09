// 英文實戰模擬考：仿多益（TOEIC Listening & Reading）的題型，題目全部是原創。
// 第一份對應橘色、棕色證書，第二份對應綠色、藍色證書，第三份是金色證書的全真模擬。每次從題庫隨機抽題，所以每次考的都不太一樣。
import type { MockExam } from '../core/types';
import { mockExam, mq, one, photo, set } from './mockDsl';

const brown = mockExam({
  id: 'en.mock.brown',
  title: '多益模擬考：橘色・棕色',
  subtitle: '聽力 Part 2、3＋閱讀 Part 5、6、7',
  about:
    '正式的多益是聽力 100 題（45 分鐘）＋閱讀 100 題（75 分鐘），滿分 990 分。這份模擬考把題型縮小成約 28 題、20 分鐘，難度對應橘色到棕色證書（約 10–465 分），用來確認實力、熟悉題型。',
  after: 'en.brown',
  minutes: 20,
  pass: 0.6,
  levels: [
    { min: 0.85, label: '棕色證書很穩', desc: '這個程度的題目幾乎難不倒你，可以往綠色證書（470 分以上）前進了。' },
    { min: 0.6, label: '棕色證書程度', desc: '大約落在棕色證書的範圍。把答錯的題目整理起來，再多練幾次就會更穩。' },
    { min: 0.35, label: '橘色證書程度', desc: '基礎已經有了。建議把棕色證書的單元上完，特別是會議、電話和電子郵件用語。' },
    { min: 0, label: '先打穩基礎', desc: '建議先把橘色證書的單元和複習做完，再回來挑戰。' },
  ],
  sections: [
    {
      id: 'p2',
      title: 'Part 2 應答問題',
      intro: '聽一個問題或一句話，選出最適當的回應。實際考試的選項也是用聽的，這裡印出來方便練習。',
      listening: true,
      pick: 6,
      groups: [
        set({ script: ['F: Where should I put these boxes?'], zh: '這些箱子要放在哪裡？' }, mq(undefined, ['In the storage room, please.', 'Yes, I put them on.', 'About ten boxes.'], 'Where 問地點，要回答位置；疑問詞問句不會用 Yes 回答。')),
        set({ script: ['M: When does the next train to Taipei leave?'], zh: '下一班往台北的火車什麼時候開？' }, mq(undefined, ['In about twenty minutes.', 'From platform three.', 'A round-trip ticket.'], 'When 問時間。From platform three 回答的是地點。')),
        set({ script: ['F: Who is in charge of the new project?'], zh: '新專案由誰負責？' }, mq(undefined, ['Ms. Chen from marketing.', 'It starts next week.', 'Yes, it is a new one.'], 'Who 問人，回答人名或職稱。')),
        set({ script: ['M: How long will the meeting last?'], zh: '會議會開多久？' }, mq(undefined, ['About an hour.', 'In room 302.', 'Last Monday.'], 'How long 問時間長度。Last Monday 是用 last 這個字設下的陷阱。')),
        set({ script: ['F: Why did you call the client this morning?'], zh: '你今天早上為什麼打電話給客戶？' }, mq(undefined, ['To confirm the delivery date.', "At nine o'clock.", "No, I didn't."], 'Why 問原因，常見的回答是 To ＋ 動詞（為了…）或 Because…。')),
        set({ script: ['M: Could you send me the sales report by Friday?'], zh: '你可以在星期五前把銷售報告寄給我嗎？' }, mq(undefined, ["Sure, I'll email it to you.", 'It was a good report.', 'I reported it to him.'], 'Could you…? 是請求，回答答應或婉拒。另外兩個選項重複了 report 這個字，是典型陷阱。')),
        set({ script: ['F: Would you like to join us for lunch?'], zh: '要不要跟我們一起吃午餐？' }, mq(undefined, ["I'd love to, thanks.", 'Lunch is in the cafeteria.', 'I joined last year.'], 'Would you like to…? 是邀請，回答接受或婉拒。')),
        set({ script: ['M: Is this seat taken?'], zh: '這個位子有人坐嗎？' }, mq(undefined, ['No, go ahead.', "I'll take it.", "It's a comfortable seat."], '回答「沒有，請坐」。take 和 seat 重複出現的選項是陷阱。')),
        set({ script: ['F: Do you know where the printer is?'], zh: '你知道印表機在哪裡嗎？' }, mq(undefined, ["It's next to the copy machine.", 'Yes, I printed it.', 'Twenty pages.'], '間接問句 Do you know where… 還是在問地點，直接回答位置最自然。')),
        set({ script: ["M: Haven't you finished the budget yet?"], zh: '你還沒做完預算嗎？' }, mq(undefined, ["I'm almost done.", 'The budget is very large.', 'Yes, I will start it.'], '否定疑問句照事實回答：「快好了」最自然。Yes, I will start it 前後矛盾。')),
        set({ script: ['F: Should we meet in the morning or in the afternoon?'], zh: '我們該約早上還是下午？' }, mq(undefined, ['The afternoon works better for me.', 'Yes, we should.', 'In the meeting room.'], '選擇問句（A or B）通常不用 Yes／No 回答，直接選一個。')),
        set({ script: ['M: The elevator is out of order.'], zh: '電梯故障了。' }, mq(undefined, ["Let's take the stairs, then.", "I'll order it now.", "It's on the fifth floor."], '直述句：選最合理的反應。order 是用發音相同的字設的陷阱。')),
      ],
    },
    {
      id: 'p3',
      title: 'Part 3 簡短對話',
      intro: '聽一段兩人的對話，回答三個問題。可以先看題目，再按播放。',
      listening: true,
      pick: 2,
      groups: [
        set(
          {
            script: [
              'F: Hi, Tom. Did you order the paper for the printer?',
              "M: Not yet. The supplier's website was down this morning.",
              "F: Could you call them instead? We'll run out by Thursday.",
              "M: Sure, I'll call them right after lunch.",
            ],
            zh: '女：嗨，Tom，你訂印表機的紙了嗎？／男：還沒，供應商的網站今天早上掛了。／女：那你可以改打電話給他們嗎？我們星期四前就會用完了。／男：好，我吃完午餐馬上打。',
          },
          mq('What problem does the man mention?', ['A website was not working.', 'The printer was broken.', 'The paper was too expensive.', 'The supplier closed early.'], 'The website was down＝網站掛了。'),
          mq('When will they run out of paper?', ['By Thursday', 'This morning', 'After lunch', 'Next week'], "女生說 We'll run out by Thursday。"),
          mq('What will the man probably do after lunch?', ['Call a supplier', 'Fix the printer', 'Visit a website', 'Buy lunch for the woman'], "I'll call them right after lunch，them 指供應商。"),
        ),
        set(
          {
            script: [
              "M: Hello, I'd like to book a table for four this Friday at seven.",
              "F: I'm sorry, we're fully booked at seven. We have a table at eight thirty.",
              'M: That is a little late. Our guests from Japan have an early flight the next morning.',
              'F: Then how about six o’clock? A table by the window just became available.',
              "M: Perfect. We'll take it.",
            ],
            zh: '男：你好，我想訂這星期五晚上七點、四個人的位子。／女：抱歉，七點已經訂滿了，八點半有位子。／男：有點晚，我們的日本客人隔天一早要搭飛機。／女：那六點呢？剛好空出一張靠窗的桌子。／男：太好了，就訂這個。',
          },
          mq('Where does the woman most likely work?', ['At a restaurant', 'At an airport', 'At a hotel front desk', 'At a travel agency'], 'book a table（訂位）、fully booked 都是餐廳的用語。'),
          mq('Why is eight thirty a problem for the man?', ['His guests have an early flight.', 'The restaurant closes at eight.', 'He has another meeting.', 'His guests do not like the window seats.'], 'Our guests … have an early flight the next morning。'),
          mq('What time is the reservation?', ["At six o'clock", "At seven o'clock", 'At eight thirty', "At four o'clock"], '女生提議六點，男生說 Perfect. We’ll take it。'),
        ),
        set(
          {
            script: [
              'F: Good morning. Are you Kevin, the new sales assistant?',
              "M: Yes, that's me. Today is my first day.",
              "F: Welcome! I'm Lisa from personnel. First I'll show you to your desk, and then we have a short training session at ten.",
              'M: Great. Should I bring anything to the training?',
              "F: Just your ID card. We'll give you a laptop there.",
            ],
            zh: '女：早安，你是新來的業務助理 Kevin 嗎？／男：是的，今天是我第一天上班。／女：歡迎！我是人事部的 Lisa。我先帶你到座位，十點有一場簡短的訓練。／男：好的，訓練需要帶什麼嗎？／女：帶員工證就好，筆電會在那裡發給你。',
          },
          mq('Who is the man?', ['A new employee', 'A personnel manager', 'A sales client', 'A computer technician'], 'Today is my first day＝新進員工。'),
          mq("What will happen at ten o'clock?", ['A training session', 'A sales meeting', 'A job interview', 'A lunch break'], 'we have a short training session at ten。'),
          mq('What should the man bring?', ['His ID card', 'A laptop', 'A sales report', 'His resume'], "Just your ID card。筆電是 We'll give you a laptop，會發給他。"),
        ),
      ],
    },
    {
      id: 'p5',
      title: 'Part 5 句子填空',
      intro: '選出最適合填入空格的答案。先看空格前後的詞性，很多題不用看完整句就能選。',
      pick: 8,
      groups: [
        one('Please ___ the attached file before the meeting.', ['review', 'reviewing', 'reviewed', 'reviewer'], 'Please 後面接原形動詞。', '開會前請先看過附件。'),
        one('Our store is open ___ 9 a.m. to 6 p.m. on weekdays.', ['from', 'at', 'on', 'since'], 'from A to B：從 A 到 B。', '本店平日從早上九點營業到晚上六點。'),
        one('Ms. Park has worked at this company ___ 2018.', ['since', 'for', 'ago', 'during'], 'since ＋ 時間點，搭配現在完成式。', '朴小姐從 2018 年起就在這家公司工作。'),
        one('The conference room is ___ for the whole afternoon.', ['available', 'availability', 'avail', 'availably'], 'be 動詞後面接形容詞。', '會議室整個下午都可以使用。'),
        one('Mr. Lee asked his assistant to ___ the meeting to Thursday.', ['postpone', 'cancel', 'attend', 'reply'], 'postpone A to B：把 A 延到 B。cancel 是取消，不會接 to Thursday。', '李先生請助理把會議延到星期四。'),
        one('We received many ___ about the new product.', ['complaints', 'complain', 'complained', 'complaining'], 'many 後面接複數名詞。', '我們收到很多關於新產品的客訴。'),
        one('The shipment will arrive ___ two or three days.', ['within', 'among', 'between', 'during'], 'within ＋ 一段時間：在…之內。', '貨物會在兩三天內送達。'),
        one('Could you ___ me the sales figures by email?', ['send', 'sent', 'sending', 'to send'], 'Could you 後面接原形動詞。', '可以用電子郵件把銷售數字寄給我嗎？'),
        one('The printer on the second floor is not working ___.', ['properly', 'proper', 'property', 'propriety'], '修飾動詞 working 要用副詞。', '二樓的印表機運作不正常。'),
        one('If you have any questions, please ___ hesitate to contact us.', ['do not', 'not', 'are not', 'no'], '祈使句的否定：please do not ＋ 原形動詞。', '如果有任何問題，請不要猶豫，隨時與我們聯絡。'),
        one('Each participant ___ a name tag at the front desk.', ['receives', 'receive', 'receiving', 'to receive'], 'each ＋ 單數名詞，動詞用第三人稱單數。', '每位參加者都在櫃台領取名牌。'),
        one('The hotel offers free breakfast to ___ guests.', ['all', 'every', 'each', 'much'], 'guests 是複數，只能用 all；every、each 接單數，much 接不可數名詞。', '飯店提供所有房客免費早餐。'),
        one('I am writing ___ your order from last week.', ['regarding', 'regard', 'regarded', 'regards'], 'regarding 是介系詞，意思是「關於」。', '我寫信是關於您上週的訂單。'),
        one('The new model is much ___ than the old one.', ['lighter', 'light', 'lightest', 'more light'], 'than 前面用比較級；much 可以加強比較級。', '新型號比舊型號輕很多。'),
        one('Please make sure to ___ your reservation by phone.', ['confirm', 'confirmation', 'confirmed', 'confirming'], 'make sure to ＋ 原形動詞。', '請務必打電話確認您的預約。'),
        one('Our headquarters ___ in Taipei, but we have branches in Japan and Korea.', ['is located', 'locates', 'location', 'locating'], '公司「位於」某地用被動 be located in。', '我們的總部在台北，但在日本和韓國都有分公司。'),
      ],
    },
    {
      id: 'p6',
      title: 'Part 6 段落填空',
      intro: '閱讀一篇短文，選出最適合填入每個空格的答案。要看前後文才能判斷。',
      pick: 1,
      groups: [
        set(
          {
            passage:
              'To: All Staff\nFrom: Office Manager\nSubject: Printer maintenance\n\nThe printers on the third floor will be __(1)__ for maintenance this Friday from 1 p.m. to 3 p.m. If you need to print documents during this time, please use the printers on the second floor. __(2)__, the copy machine in the lobby will be available as usual. We __(3)__ for any inconvenience.',
            zh: '致全體員工：三樓的印表機本週五下午一點到三點進行維修，無法使用。這段時間如果需要列印，請使用二樓的印表機。此外，大廳的影印機照常可以使用。造成不便，敬請見諒。',
          },
          mq('空格 (1)', ['unavailable', 'available', 'availability', 'unavailably'], '維修期間「無法使用」；be 動詞後面接形容詞。'),
          mq('空格 (2)', ['In addition', 'Because', 'Although', 'Unless'], '空格後面是完整的句子並用逗號隔開，要用轉折副詞 In addition（此外）。Because、Although、Unless 是連接詞，不能這樣單獨開頭。'),
          mq('空格 (3)', ['apologize', 'apology', 'apologizing', 'apologetic'], '主詞 We 後面需要動詞：We apologize for any inconvenience 是道歉的固定說法。'),
        ),
        set(
          {
            passage:
              'Notice to Customers\n\nStarting next Monday, our store will open one hour __(1)__, at 9 a.m. instead of 10 a.m. We hope this change will make shopping more __(2)__ for customers who work during the day. Members can also __(3)__ a 10% discount on all items during the first week.',
            zh: '顧客公告：從下週一起，本店提早一小時營業，改為早上九點開門（原本十點）。希望讓白天上班的顧客購物更方便。第一週會員全品項還能享九折優惠。',
          },
          mq('空格 (1)', ['earlier', 'early', 'earliest', 'more early'], '九點比十點早，用比較級 earlier。'),
          mq('空格 (2)', ['convenient', 'convenience', 'conveniently', 'convene'], 'make ＋ 受詞 ＋ 形容詞：讓…變得方便。'),
          mq('空格 (3)', ['receive', 'received', 'receiving', 'receipt'], '助動詞 can 後面接原形動詞。'),
        ),
      ],
    },
    {
      id: 'p7',
      title: 'Part 7 閱讀理解',
      intro: '閱讀廣告、電子郵件、公告等短文，回答問題。先看題目再找答案會比較快。',
      pick: 2,
      groups: [
        set(
          {
            passage:
              'City Fitness Center — Summer Special\n\nJoin before July 31 and get your first month free! We are open from 6 a.m. to 11 p.m., seven days a week. Members can use the swimming pool, the gym, and all group classes at no extra cost. Personal training is available for an additional fee. Visit our front desk or call 555-0142 for details.',
            zh: '城市健身中心夏季優惠：七月三十一日前加入，第一個月免費！每天早上六點營業到晚上十一點，全年無休。會員可以免費使用游泳池、健身房與所有團體課程。個人教練課需另外付費。詳情請洽櫃台或撥打 555-0142。',
          },
          mq('What is being offered?', ['A free first month for new members', 'Free personal training', 'A discount on swimming lessons', 'A free gym bag'], 'Join before July 31 and get your first month free。'),
          mq('What costs extra?', ['Personal training', 'The swimming pool', 'Group classes', 'The gym'], 'Personal training is available for an additional fee（需額外付費）。'),
          mq('When is the center open?', ['Every day from 6 a.m. to 11 p.m.', 'Only on weekdays', 'From 6 p.m. to 11 p.m.', 'Only until July 31'], 'seven days a week＝每天。'),
        ),
        set(
          {
            passage:
              'Dear Mr. Wang,\n\nThank you for your order of 20 office chairs. Unfortunately, the black chairs you ordered are currently out of stock. We expect to receive more on May 15. If you prefer, we can send gray chairs of the same model today at no extra charge. Please let us know which option you would like by replying to this email.\n\nSincerely,\nAmy Lin, Customer Service',
            zh: '王先生您好：感謝您訂購 20 張辦公椅。很抱歉，您訂的黑色椅子目前缺貨，預計五月十五日到貨。如果您願意，我們今天就可以免費改寄同款的灰色椅子。請直接回覆這封信，告訴我們您想選哪一種。客服部 Amy Lin 敬上',
          },
          mq('Why did Ms. Lin write the email?', ['To report a problem with an order', 'To ask for a payment', 'To offer a job', 'To cancel a meeting'], '黑色椅子缺貨（out of stock），是訂單出了問題。'),
          mq('What does Ms. Lin offer to do?', ['Send chairs in a different color', 'Give a full refund', 'Deliver the chairs on May 1', 'Lower the price of the black chairs'], 'we can send gray chairs of the same model today。'),
          mq('What should Mr. Wang do next?', ['Reply to the email', 'Call the store', 'Visit the warehouse', 'Order 20 more chairs'], 'let us know … by replying to this email。'),
        ),
        set(
          {
            passage:
              'MEMO\nTo: Sales Team\n\nThe monthly sales meeting has been moved from Tuesday to Wednesday at 2 p.m. because the meeting room is being painted. We will meet in Conference Room B on the fifth floor. Please bring your sales report for May. Lunch will not be provided this time.',
            zh: '備忘錄（致業務團隊）：每月業務會議因為會議室在油漆，從星期二改到星期三下午兩點，地點在五樓的 B 會議室。請帶五月的業務報告。這次不提供午餐。',
          },
          mq('Why was the meeting moved?', ['The meeting room is being painted.', 'The manager is on a business trip.', 'The sales reports are not ready.', 'Tuesday is a holiday.'], 'because the meeting room is being painted。'),
          mq('What should team members bring?', ['Their May sales report', 'Their lunch', 'A laptop', 'Paint samples'], 'Please bring your sales report for May。午餐只說不提供，沒有要大家帶。'),
        ),
      ],
    },
  ],
});

const blue = mockExam({
  id: 'en.mock.blue',
  title: '多益模擬考：綠色・藍色',
  subtitle: '聽力 Part 1–4＋閱讀 Part 5–7（含多篇閱讀）',
  about:
    '正式的多益是聽力 100 題（45 分鐘）＋閱讀 100 題（75 分鐘），滿分 990 分。這份模擬考涵蓋全部七個大題，約 37 題、30 分鐘，難度對應綠色到藍色證書（約 470–855 分）。Part 1 用真實照片，和正式考試一樣聽四個句子作答。',
  after: 'en.green',
  minutes: 30,
  pass: 0.6,
  levels: [
    { min: 0.85, label: '藍色證書程度', desc: '這個程度的題目幾乎難不倒你，可以往金色證書（860 分以上）衝刺了。' },
    { min: 0.6, label: '綠色證書程度', desc: '大約落在綠色證書（470–725 分）的範圍。把答錯的題型整理起來，特別是 Part 3、4 的長聽力。' },
    { min: 0.4, label: '棕色證書程度', desc: '基礎已經穩了。建議把綠色證書的單元上完，多練被動語態、關係子句和商務單字。' },
    { min: 0, label: '先打穩基礎', desc: '建議先完成棕色證書的單元，再回來挑戰。' },
  ],
  sections: [
    {
      id: 'p1',
      title: 'Part 1 照片描述',
      intro: '看一張照片，聽 (A)～(D) 四個句子，選出最符合照片的描述。句子不會印出來，交卷後才看得到。注意動作和狀態的差別，照片裡出現的東西常被拿來當陷阱。',
      listening: true,
      pick: 3,
      groups: [
        photo('whiteboard', ['A woman is writing on a whiteboard.', 'A woman is erasing a whiteboard.', 'A woman is hanging a picture on the wall.', 'A woman is facing an audience.'], 'write on a whiteboard＝在白板上寫字。她手上拿的是白板筆，不是在擦（erase）；她背對鏡頭、面向白板，前面也沒有觀眾。', '一名女子正在白板上寫字。'),
        photo('handshake', ['The women are shaking hands.', 'The women are exchanging business cards.', 'One of the women is pouring coffee.', 'A plant is being watered.'], 'shake hands＝握手。桌上有杯子和盆栽，但沒有人在倒咖啡或澆水；being watered（正在被澆水）要有人正在做這個動作。', '兩名女子正在握手。'),
        photo('newspaper', ['A person is holding up a newspaper.', 'A person is folding up a newspaper.', 'A person is lying on a bench.', 'A person is painting a wall.'], 'hold up＝舉起來。報紙攤開舉在臉前，不是在摺（fold up）；這個人是坐著，不是躺著（lie）。後面牆上的塗鴉也不是他正在畫的。', '一個人把報紙舉在面前。'),
        photo('phone-desk', ['A man is talking on the phone.', 'A man is typing on a laptop.', 'A man is tying his shoes.', 'A man is watering a plant.'], 'talk on the phone＝講電話。桌上有筆電和小盆栽，但他沒有在打字或澆水；腳翹在桌上，不是在綁鞋帶。', '一名男子正在講電話。'),
        photo('crosswalk', ['Two women are walking across the street.', 'Two women are waiting for a bus.', 'Two women are getting into a car.', 'Lines are being painted on the road.'], 'walk across the street＝走過馬路。斑馬線是已經畫好的，沒有人正在畫（being painted）；遠處有車，但她們沒有要上車。', '兩名女子正走過馬路。'),
      ],
    },
    {
      id: 'p2',
      title: 'Part 2 應答問題',
      intro: '聽一個問題或一句話，選出最適當的回應。這一級常出「間接回答」，不一定會直接說 Yes 或 No。',
      listening: true,
      pick: 5,
      groups: [
        set({ script: ['M: Who is going to lead the training session next week?'], zh: '下週的培訓課程由誰帶？' }, mq(undefined, ["I think it's someone from headquarters.", 'In the training room.', 'Yes, it was very useful.'], 'Who 問人；「我想是總部的人」是間接但合理的回答。')),
        set({ script: ["F: Why don't we order lunch from the new sandwich shop?"], zh: '我們何不從那家新的三明治店訂午餐？' }, mq(undefined, ["Sure, I've heard it's good.", 'Because I was hungry.', 'At twelve thirty.'], "Why don't we…? 是提議，不是問原因；Because 開頭的選項是陷阱。")),
        set({ script: ['M: Has the budget for next year been approved?'], zh: '明年的預算核准了嗎？' }, mq(undefined, ['The board will decide on Friday.', 'About two million dollars.', 'I approve of your plan.'], '間接回答：還沒，要等董事會星期五決定。重複 approve 的選項是陷阱。')),
        set({ script: ['F: Where can I find the latest sales figures?'], zh: '最新的銷售數字在哪裡可以找到？' }, mq(undefined, ["They're on the shared drive.", 'Sales went up last month.', 'I found it yesterday.'], 'Where 問地點；shared drive＝共用雲端硬碟。')),
        set({ script: ["M: You went to the trade show in Berlin, didn't you?"], zh: '你去了柏林的商展，對吧？' }, mq(undefined, ['Yes, and I met several new clients.', 'The show starts at nine.', 'No, I prefer trains.'], '附加問句：照事實回答，再補充資訊。')),
        set({ script: ["F: I'm afraid the shipment won't arrive until Thursday."], zh: '恐怕貨要到星期四才會到。' }, mq(undefined, ["Then we'll have to tell the customer.", "I'm not afraid of it.", 'It arrived on Monday.'], '直述句：回應接下來怎麼處理；重複 afraid 的選項是陷阱。')),
        set({ script: ['M: Would you rather meet in person or talk over the phone?'], zh: '你比較想當面談還是講電話？' }, mq(undefined, ['A video call would be easiest for me.', 'Yes, I would.', 'The phone is on the desk.'], '選擇問句也可以提出第三個方案（視訊），一樣是自然的回答。')),
        set({ script: ['F: How did the client like our proposal?'], zh: '客戶覺得我們的提案怎麼樣？' }, mq(undefined, ['She asked for a few changes.', 'By express mail.', 'I like it too.'], 'How did … like…? 問感想；「她要求修改幾個地方」是合理的回答。')),
      ],
    },
    {
      id: 'p3',
      title: 'Part 3 簡短對話',
      intro: '聽一段兩人的對話，回答三個問題。先看題目再按播放，邊聽邊找答案。',
      listening: true,
      pick: 2,
      groups: [
        set(
          {
            script: [
              'F: Hi, Mark. Do you have a minute? I wanted to talk about the new product launch.',
              'M: Sure. Is there a problem?',
              "F: The factory just told me the packaging won't be ready until the end of the month. That's two weeks later than planned.",
              "M: Then we should move the launch event to the first week of next month. I'll call the hotel to change our reservation.",
            ],
            zh: '女：嗨，Mark，有空嗎？我想談新產品上市的事。／男：好，有什麼問題嗎？／女：工廠剛通知我，包裝要到月底才會好，比計畫晚了兩週。／男：那我們應該把上市活動延到下個月第一週。我來打給飯店改預約。',
          },
          mq('What are the speakers mainly discussing?', ['A product launch', 'A hiring plan', 'A factory tour', 'A hotel renovation'], '開頭就說 talk about the new product launch。'),
          mq('What problem does the woman mention?', ['Some packaging will be late.', 'A factory has closed.', 'A hotel is fully booked.', 'A product is too expensive.'], "the packaging won't be ready until the end of the month＝包裝會延遲。"),
          mq('What will the man most likely do next?', ['Contact a hotel', 'Visit the factory', 'Design new packaging', 'Cancel the product'], "I'll call the hotel to change our reservation。"),
        ),
        set(
          {
            script: [
              "M: Good morning. I'd like to open a business account for my company.",
              'F: Certainly. Do you have your business registration certificate with you?',
              'M: I have a copy, but not the original.',
              "F: I'm sorry, but we need the original. You can bring it in any time this week, and the process only takes about thirty minutes.",
            ],
            zh: '男：早安，我想幫公司開一個企業帳戶。／女：好的，您有帶公司登記證明嗎？／男：我有影本，但沒有正本。／女：抱歉，我們需要正本。這週任何時候帶來都可以，手續大約只要三十分鐘。',
          },
          mq('Where does the conversation most likely take place?', ['At a bank', 'At a post office', 'At a law firm', 'At a printing shop'], 'open a business account＝在銀行開戶。'),
          mq('What does the woman need from the man?', ['An original document', 'A copy of his passport', 'A payment', 'His business card'], 'we need the original＝需要正本文件。'),
          mq('How long will the process take?', ['About thirty minutes', 'About one week', 'About three days', 'About an hour'], 'the process only takes about thirty minutes。this week 是指這週什麼時候來都可以。'),
        ),
        set(
          {
            script: [
              "F: Mr. Ito, thanks for coming in. We're interested in your company's delivery service.",
              'M: Thank you. We deliver to over two hundred cities in Asia, usually within forty-eight hours.',
              "F: That's impressive. We ship about five hundred packages a month. Could you send us a price list?",
              'M: Of course. And since you ship so many packages, I can offer you a ten percent discount.',
            ],
            zh: '女：伊藤先生，謝謝您過來。我們對貴公司的配送服務有興趣。／男：謝謝。我們配送到亞洲兩百多個城市，通常四十八小時內送達。／女：真厲害。我們每個月寄大約五百件包裹，可以給我們一份價目表嗎？／男：當然。而且因為您寄的量很大，我可以提供九折優惠。',
          },
          mq("What does the man's company provide?", ['Delivery services', 'Office supplies', 'Travel tours', 'Packaging design'], 'delivery service＝配送服務。'),
          mq('What does the woman ask for?', ['A price list', 'A free sample', 'A contract', 'Faster delivery'], 'Could you send us a price list?'),
          mq('Why does the man offer a discount?', ["The woman's company ships a large volume.", 'It is a holiday sale.', 'A delivery was late.', 'The woman is a new customer.'], 'since you ship so many packages＝因為量大。'),
        ),
      ],
    },
    {
      id: 'p4',
      title: 'Part 4 簡短獨白',
      intro: '聽一個人說的公告、留言或廣告，回答三個問題。開頭通常會說出場合，結尾常是請聽眾做的事。',
      listening: true,
      pick: 2,
      groups: [
        set(
          {
            script: [
              'M: Good morning, and welcome to the third annual Green Energy Conference. Before we begin, a few announcements.',
              "M: Lunch will be served in the main hall at noon. This afternoon's workshop on solar power has been moved from Room 201 to Room 305.",
              'M: Finally, please complete the online survey at the end of the day. Everyone who completes it will receive a free conference T-shirt.',
            ],
            zh: '早安，歡迎來到第三屆綠色能源研討會。開始之前有幾項公告：午餐中午在主廳供應。今天下午的太陽能工作坊從 201 室改到 305 室。最後，請在今天結束時填寫線上問卷，填完的人都會拿到一件研討會 T 恤。',
          },
          mq('Where is the talk most likely taking place?', ['At a conference', 'At a restaurant', 'At a factory', 'At a clothing store'], 'welcome to the … Conference。'),
          mq('What has changed?', ['The location of a workshop', 'The time of lunch', 'The date of the conference', 'The price of a T-shirt'], 'workshop … has been moved from Room 201 to Room 305＝工作坊換地點。'),
          mq('How can listeners get a free T-shirt?', ['By completing a survey', 'By attending a workshop', 'By eating lunch in the main hall', 'By registering early'], 'Everyone who completes it (the survey) will receive a free T-shirt。'),
        ),
        set(
          {
            script: [
              "F: Hello, Mr. Brown. This is Linda from Sunrise Dental Clinic. I'm calling to remind you about your appointment tomorrow at 10 a.m.",
              "F: Unfortunately, Dr. Kim is sick and won't be in tomorrow. Dr. Lopez can see you at the same time, or you can reschedule with Dr. Kim for next week.",
              'F: Please call us back at 555-0167 to let us know which you prefer.',
            ],
            zh: '布朗先生您好，我是日出牙醫診所的 Linda，打電話提醒您明天早上十點的預約。很遺憾，金醫師生病了，明天不會來。羅培茲醫師可以在同一時間幫您看診，或者您也可以改約下週給金醫師看。請回電 555-0167 告訴我們您想選哪一個。',
          },
          mq('Why is the speaker calling?', ['To discuss an appointment', 'To ask for a payment', 'To offer a job', 'To advertise a new clinic'], "I'm calling to remind you about your appointment。"),
          mq('What problem does the speaker mention?', ['A doctor is not available.', 'The clinic is closing.', 'A bill was not paid.', 'The appointment time was wrong.'], "Dr. Kim is sick and won't be in＝醫師不在。"),
          mq('What is Mr. Brown asked to do?', ['Return a call', 'Arrive early', 'Visit another clinic', 'Fill out a form'], 'Please call us back＝回電。'),
        ),
        set(
          {
            script: [
              'M: Looking for a relaxing weekend? Come to Lakeview Resort, just one hour from the city.',
              'M: Enjoy our hot springs, fresh local food, and beautiful mountain views.',
              'M: This month only, guests who stay two nights will get a free dinner for two. Book now on our website.',
            ],
            zh: '想度過輕鬆的週末嗎？歡迎來到湖景度假村，離市區只要一小時。享受溫泉、新鮮在地美食和美麗的山景。只限本月，住兩晚的房客可以獲得雙人免費晚餐。現在就上官網預訂。',
          },
          mq('What is being advertised?', ['A resort', 'A restaurant', 'A tour company', 'A real estate agency'], 'Come to Lakeview Resort。'),
          mq('What can guests enjoy at the resort?', ['Hot springs', 'A golf course', 'A shopping mall', 'A water park'], 'Enjoy our hot springs…。'),
          mq('How can guests get a free dinner?', ['By staying two nights', 'By booking by phone', 'By visiting on a weekday', 'By bringing a friend'], 'guests who stay two nights will get a free dinner for two。'),
        ),
      ],
    },
    {
      id: 'p5',
      title: 'Part 5 句子填空',
      intro: '選出最適合填入空格的答案。這一級除了詞性，還常考被動語態、關係詞、假設語氣與分詞。',
      pick: 8,
      groups: [
        one('The annual report ___ to all shareholders next week.', ['will be sent', 'sent', 'will send', 'sending'], '報告是被寄送的，next week 用未來被動。', '年度報告將在下週寄給所有股東。'),
        one('Applicants ___ have at least three years of experience will be considered.', ['who', 'which', 'whose', 'what'], '先行詞是人（applicants），當主詞用 who。', '至少有三年經驗的應徵者才會被考慮。'),
        one('___ the heavy rain, the outdoor concert was held as planned.', ['Despite', 'Although', 'Because', 'Unless'], 'Despite ＋ 名詞＝儘管；Although 後面要接子句。', '儘管下大雨，戶外音樂會仍照計畫舉行。'),
        one('The new software allows employees to work more ___.', ['efficiently', 'efficient', 'efficiency', 'efficiencies'], '修飾動詞 work 用副詞。', '新軟體讓員工能更有效率地工作。'),
        one('If the order had been placed earlier, it ___ on time.', ['would have arrived', 'will arrive', 'arrived', 'had arrived'], '與過去事實相反的假設：would have ＋ 過去分詞。', '如果早點下訂單，貨就會準時到了。'),
        one('Please ___ the attached form and return it by Friday.', ['complete', 'completion', 'completely', 'completing'], 'Please 後面接原形動詞。', '請填寫附件的表格，並在星期五前寄回。'),
        one('Ms. Lopez has been ___ to regional sales manager.', ['promoted', 'promoting', 'promotion', 'promote'], '被升職：has been ＋ 過去分詞。', '羅培茲小姐已經升為區域業務經理。'),
        one('All visitors must ___ at the front desk.', ['register', 'registration', 'registered', 'registering'], 'must 後面接原形動詞。', '所有訪客都必須在櫃台登記。'),
        one('The board of directors will meet ___ the proposal next Monday.', ['to discuss', 'discussing', 'discussed', 'discuss'], 'to V 表示目的：為了討論。', '董事會將在下週一開會討論這項提案。'),
        one('___ you need further information, please do not hesitate to call us.', ['Should', 'Would', 'Had', 'Were'], '省略 if 的倒裝：Should you need…', '如果您需要更多資訊，請隨時來電。'),
        one("The company's profits increased ___ this year.", ['considerably', 'considerable', 'consider', 'consideration'], '修飾動詞 increased 用副詞。', '公司今年的利潤大幅增加。'),
        one('Neither the manager ___ his assistant was at the meeting.', ['nor', 'or', 'and', 'but'], 'neither A nor B＝A 和 B 都不。', '經理和他的助理都沒有出席會議。'),
        one('This contract is valid ___ December 31.', ['until', 'by', 'since', 'during'], 'until＝一直持續到某個時間點；by 是「最晚在…之前」完成。', '這份合約的有效期到 12 月 31 日。'),
        one('___ in 1985, Brown & Co. is one of the oldest law firms in the city.', ['Founded', 'Founding', 'Found', 'To found'], '公司是「被創立」的，分詞構句用過去分詞。', '創立於 1985 年的 Brown & Co. 是市內最老的律師事務所之一。'),
      ],
    },
    {
      id: 'p6',
      title: 'Part 6 段落填空',
      intro: '閱讀一篇短文，選出最適合填入每個空格的答案；其中一題要選出最適合放進空格的「句子」。',
      pick: 1,
      groups: [
        set(
          {
            passage:
              'To: All Employees\nFrom: Human Resources\nSubject: Health Check\n\nOur annual health check will take place on March 15 and 16 in the main conference room. All employees are __(1)__ to attend on one of these days. __(2)__ Please sign up for a time slot on the HR website by March 10. Those who cannot attend __(3)__ either day should contact HR directly. We hope everyone takes this __(4)__ to check on their health.',
            zh: '致全體員工（人資部）：年度健康檢查將在 3 月 15、16 日於大會議室舉行，所有員工都必須在其中一天參加。檢查大約需要三十分鐘。請在 3 月 10 日前到人資網站登記時段。這兩天都無法參加的人請直接聯絡人資部。希望大家把握這個機會關心自己的健康。',
          },
          mq('空格 (1)', ['required', 'requiring', 'requirement', 'require'], 'be required to V＝必須（被要求）做…。'),
          mq('空格 (2)：選出最適合放進這個位置的句子', ['The check takes about thirty minutes.', 'The conference room was painted last year.', 'Thank you for your recent order.', 'Our new office opened in March.'], '前一句說要在這兩天之一參加，接著補充「檢查大約三十分鐘」最自然；其他句子和健康檢查無關。'),
          mq('空格 (3)', ['on', 'in', 'at', 'for'], '某一天前面用 on：on either day。'),
          mq('空格 (4)', ['opportunity', 'opportune', 'opportunities', 'opportunely'], 'this 後面接單數名詞：this opportunity（這個機會）。'),
        ),
        set(
          {
            passage:
              'Dear Valued Customer,\n\nThank you for shopping at Home Plus. Our store on Park Road will be closed for renovation from April 1 to April 20. __(1)__, our online store will remain open as usual. When the store __(2)__ on April 21, it will feature a larger kitchen section and a new café. __(3)__ We look forward to __(4)__ you soon.\n\nSincerely,\nHome Plus Customer Service',
            zh: '親愛的顧客：感謝您在 Home Plus 購物。我們在公園路的門市將於 4 月 1 日到 20 日整修暫停營業。不過，網路商店照常營業。門市 4 月 21 日重新開幕後，將有更大的廚房用品區和新的咖啡廳。開幕第一週所有商品享 85 折。期待很快再見到您。Home Plus 客服部 敬上',
          },
          mq('空格 (1)', ['However', 'Therefore', 'For example', 'Otherwise'], '前面說門市關閉，後面說網路商店照常營業，意思轉折用 However。'),
          mq('空格 (2)', ['reopens', 'reopened', 'will have reopened', 'reopening'], '時間副詞子句（When…）用現在式表示未來。'),
          mq('空格 (3)：選出最適合放進這個位置的句子', ['All items will be 15% off during the first week.', 'Our café closed last year.', 'Please return the item within 30 days.', 'The kitchen is on the second floor of your home.'], '前面介紹重新開幕後的新設施，接著說開幕週的優惠最自然。'),
          mq('空格 (4)', ['seeing', 'see', 'seen', 'to see'], 'look forward to 的 to 是介系詞，後面接 V-ing。'),
        ),
      ],
    },
    {
      id: 'p7',
      title: 'Part 7 閱讀理解（含多篇）',
      intro: '閱讀電子郵件、廣告、訊息等，回答問題。雙篇閱讀的答案常常要把兩篇的資訊合起來看。',
      pick: 2,
      groups: [
        set(
          {
            passage:
              'From: Rachel Green, Office Manager\nTo: All Staff\nSubject: New Recycling Program\n\nStarting September 15, our office will begin a new recycling program. Blue bins for paper will be placed next to every printer, and green bins for plastic bottles will be placed in the kitchen. Please do not put food waste in either bin. A short training session will be held on September 10 at 3 p.m. in Room 402. Attendance is optional, but we encourage everyone to join. If you have questions, please contact me at extension 215.',
            zh: '寄件人：辦公室經理 Rachel Green；收件人：全體員工；主旨：新的資源回收計畫。9 月 15 日起辦公室開始新的回收計畫：每台印表機旁會放藍色的紙類回收桶，廚房會放綠色的寶特瓶回收桶。兩種桶子都請不要丟廚餘。9 月 10 日下午三點在 402 室有簡短的說明會，自由參加，但鼓勵大家都來。有問題請打分機 215 找我。',
          },
          mq('What is the purpose of the e-mail?', ['To announce a new program', 'To introduce a new manager', 'To request new printers', 'To change office hours'], 'our office will begin a new recycling program。'),
          mq('Where will the green bins be placed?', ['In the kitchen', 'Next to every printer', 'In Room 402', 'At the front desk'], 'green bins for plastic bottles will be placed in the kitchen。'),
          mq('What is indicated about the training session?', ['Employees are not required to attend it.', 'It will last all afternoon.', 'It will be held on September 15.', 'It is only for managers.'], 'Attendance is optional＝不強制參加（換句話說）。'),
        ),
        set(
          {
            passage:
              'ADVERTISEMENT\nCityLink Coworking Space\nFlexible desks: $15 per day or $250 per month\nPrivate offices: $900 per month\nAll members enjoy free coffee, high-speed Internet, and access to meeting rooms. Members who sign up for six months or longer get one month free.\n\nE-MAIL\nTo: CityLink Coworking Space\nFrom: Daniel Ho\nI am a freelance designer and would like to rent a flexible desk starting next Monday. I plan to stay for at least six months. Do you have a quiet area away from the meeting rooms? I often talk to clients on the phone.',
            zh: '（廣告）CityLink 共享辦公室：彈性座位每天 15 美元或每月 250 美元；獨立辦公室每月 900 美元。所有會員都可享免費咖啡、高速網路並使用會議室。簽約六個月以上送一個月。（電子郵件）寄件人 Daniel Ho：我是自由接案的設計師，想從下週一開始租彈性座位，至少會待六個月。你們有遠離會議室的安靜區域嗎？我常常要和客戶講電話。',
          },
          mq('How much will Mr. Ho most likely pay per month?', ['$250', '$15', '$900', '$450'], '他要租彈性座位（flexible desk），月租 250 美元。'),
          mq('What will Mr. Ho probably receive?', ['One free month', 'A private office', 'A free phone', 'A discount on coffee'], '要合起來看：廣告說簽六個月以上送一個月，他打算至少待六個月。'),
          mq('What does Mr. Ho ask about?', ['A quiet place to work', 'The price of meeting rooms', 'Parking for visitors', 'The Internet speed'], 'Do you have a quiet area away from the meeting rooms?'),
        ),
        set(
          {
            passage:
              "Jason Lee (2:10 P.M.): Hi Amy, the client from Seoul just called. Her flight was delayed, so she won't arrive until 6.\nAmy Park (2:12 P.M.): Then we can't have the meeting at 4. Should we move it to tomorrow morning?\nJason Lee (2:13 P.M.): Good idea. I'll book the conference room for 9 a.m.\nAmy Park (2:14 P.M.): Thanks. I'll let the restaurant know we won't need the dinner reservation tonight.",
            zh: 'Jason（2:10）：嗨 Amy，首爾的客戶剛打來，她的班機延誤，要六點才會到。／Amy（2:12）：那四點的會議開不成了，要改到明天早上嗎？／Jason（2:13）：好主意，我來訂明天早上九點的會議室。／Amy（2:14）：謝謝，我會通知餐廳今晚的晚餐預約不需要了。',
          },
          mq('Why will the meeting be rescheduled?', ["A client's flight was delayed.", 'The conference room is not available.', 'Mr. Lee is sick.', 'The restaurant is closed.'], 'Her flight was delayed＝客戶的班機延誤。'),
          mq('What will Ms. Park most likely do next?', ['Contact a restaurant', 'Book a conference room', 'Call the client', 'Go to the airport'], "I'll let the restaurant know…＝聯絡餐廳。訂會議室的是 Jason。"),
        ),
      ],
    },
  ],
});

const gold = mockExam({
  id: 'en.mock.gold',
  title: '多益全真模擬測驗：金色',
  subtitle: '聽力 Part 1–4＋閱讀 Part 5–7（含圖表題、三篇閱讀）',
  about:
    '正式的多益是聽力 100 題（45 分鐘）＋閱讀 100 題（75 分鐘），滿分 990 分。這份全真模擬涵蓋全部七個大題，每次抽約 50 題、45 分鐘，難度對應金色證書（860–990 分）：Part 2 多半是間接回答，Part 3／4 有說話者意圖題和看圖表作答的題目，Part 7 有句子插入題和三篇閱讀。Part 1 用真實照片，和正式考試一樣聽四個句子作答。',
  after: 'en.gold',
  minutes: 45,
  pass: 0.7,
  levels: [
    { min: 0.85, label: '金色證書程度', desc: '這份考卷幾乎難不倒你，正式考試很有機會拿到 860 分以上，可以挑戰 990 滿分。' },
    { min: 0.7, label: '接近金色證書', desc: '已經跨過合格線。把答錯的題型整理起來，特別是多篇閱讀和說話者意圖題，就能衝上 860 分。' },
    { min: 0.5, label: '藍色證書程度', desc: '大約落在藍色證書（730–855 分）的範圍。建議把金色證書的單元上完，特別是同義改寫、長篇閱讀與推論題。' },
    { min: 0, label: '先打穩基礎', desc: '建議先完成藍色證書的單元，做做「綠色・藍色」模擬考，再回來挑戰。' },
  ],
  sections: [
    {
      id: 'p1',
      title: 'Part 1 照片描述',
      intro: '看一張照片，聽 (A)～(D) 四個句子，選出最符合照片的描述。句子不會印出來，交卷後才看得到。金色程度常考「正在被…」和「已經被…」的被動語態，以及換句話說的字（vessel、vehicle、travelers）。',
      listening: true,
      pick: 3,
      groups: [
        photo('classroom-chairs', ['Chairs have been placed upside down on the desks.', 'Students are seated at their desks.', 'Some desks are being moved into a hallway.', 'A mural is being painted on a wall.'], '沒有人在場，用完成被動 have been placed（已經被放好）。椅子倒放（upside down）在桌上；牆上的畫是已經畫好的，being painted 要有人正在畫。', '椅子都已經倒放在桌子上了。'),
        photo('marina', ['Several vessels are moored along a pier.', 'Some sailboats are racing on the open sea.', 'Sails are being raised on the boats.', 'Passengers are getting off a ferry.'], 'vessel（船隻）是 boat 的換句話說，moored＝停泊。船都停在碼頭邊，沒有在海上比賽；照片裡沒有人，所以「正在升帆」「乘客下船」都不對。', '好幾艘船停泊在碼頭邊。'),
        photo('fruit-stand', ['Price signs have been placed among the fruit.', 'A vendor is weighing some fruit on a scale.', 'Some fruit is being loaded onto a truck.', 'Shoppers are filling baskets with apples.'], '水果之間插著手寫的價格牌，用完成被動 have been placed 描述「已經放好」的狀態。照片裡沒有店員也沒有顧客，正在進行的動作（秤重、裝車、挑水果）都不對。', '水果之間已經放好了價格牌。'),
        photo('platform', ['Some travelers are walking along a platform.', 'Some passengers are boarding a bus.', 'A cone is being placed near the tracks.', 'Some barriers are being taken down.'], 'travelers 是 people 的換句話說，walk along＝沿著…走。月台邊的三角錐是已經放好的，being placed 要有人正在放；綠色的圍欄也沒有人在拆。', '幾名旅客正沿著月台走。'),
        photo('truck-ladder', ['A worker is standing beside a vehicle.', 'A traffic cone is being placed on the road.', 'A ladder is leaning against a building.', 'A worker is climbing into a truck.'], 'vehicle（車輛）是 truck 的換句話說，beside＝在旁邊。三角錐已經放在路上，沒有人正在放；梯子掛在卡車側邊，不是靠在建築物上。', '一名工人站在車子旁邊。'),
      ],
    },
    {
      id: 'p2',
      title: 'Part 2 應答問題',
      intro: '聽一個問題或一句話，選出最適當的回應。金色程度的正解多半是間接回答：反問、說明情況、推給別人，很少直接回答 Yes 或 No。',
      listening: true,
      pick: 7,
      groups: [
        set({ script: ['M: Who approved the changes to the budget?'], zh: '是誰核准預算變更的？' }, mq(undefined, ["They're still under review.", 'By the end of the quarter.', 'I changed my mind.'], '間接回答：其實還在審查中，還沒有人核准。重複 change 的選項是陷阱。')),
        set({ script: ["F: Shouldn't the shipment have arrived by now?"], zh: '那批貨現在不是早該到了嗎？' }, mq(undefined, ['The supplier said it was held up at customs.', 'Yes, I shipped it myself.', 'It arrives at gate twelve.'], '否定疑問句問「不是早該到了嗎」，回答延誤的原因：卡在海關。held up＝被耽擱。')),
        set({ script: ['M: Would you mind reviewing my slides before the meeting?'], zh: '你介意在會議前幫我看一下投影片嗎？' }, mq(undefined, ["I'm afraid I'm tied up until noon.", 'No, the meeting was yesterday.', 'Yes, they were reviewed.'], '委婉拒絕：「恐怕我到中午都抽不開身」。tied up＝忙得走不開。')),
        set({ script: ["F: Where should we hold this year's awards ceremony?"], zh: '今年的頒獎典禮要在哪裡辦？' }, mq(undefined, ["What did the guests think of last year's venue?", 'Every December.', 'She won the award.'], '用反問回答：先問問去年場地的評價，是高階常見的應答方式。')),
        set({ script: ['M: The quarterly figures look better than expected.'], zh: '這季的數字比預期好。' }, mq(undefined, ['The new campaign must be paying off.', "I'll figure it out later.", 'Every three months.'], '直述句：附和並推測原因（新的行銷活動奏效了）。figure 是同字陷阱，Every three months 是由 quarterly 聯想的陷阱。')),
        set({ script: ['F: Has anyone contacted the caterer about the dietary requirements?'], zh: '有人跟外燴業者聯絡過飲食需求的事了嗎？' }, mq(undefined, ["Rachel's handling all the event details.", 'Yes, the food was delicious.', 'I require a receipt.'], '間接回答：Rachel 負責活動的所有細節（去問她）。require 是同字陷阱。')),
        set({ script: ["M: Why don't we postpone the launch until the reviews come in?"], zh: '我們何不把上市延到評價出來之後？' }, mq(undefined, ['That would give us time to make adjustments.', 'Because the reviews were positive.', 'It launched last spring.'], "Why don't we…? 是提議，不是問原因；回答贊成並說明好處。Because 開頭的選項是陷阱。")),
        set({ script: ['F: Is the conference room on the fourth floor free this afternoon?'], zh: '四樓的會議室今天下午空著嗎？' }, mq(undefined, ['Maintenance is fixing the projector in there.', 'Yes, on the fourth of May.', 'The admission is free.'], '間接回答：維修人員正在裡面修投影機（＝不能用）。free 的另一個意思「免費」是陷阱。')),
        set({ script: ['M: How soon can you send over the revised contract?'], zh: '修改過的合約你多快可以寄過來？' }, mq(undefined, ['As soon as the legal team signs off on it.', 'About two pages long.', 'It was revised twice.'], 'How soon 問多快：「等法務部核可就馬上寄」。sign off on＝簽字核准。')),
        set({ script: ["F: You've worked with this vendor before, haven't you?"], zh: '你以前跟這家廠商合作過，對吧？' }, mq(undefined, ['Only on a small project a few years ago.', 'No, I work on the fifth floor.', 'The vendor is next door.'], '附加問句：照實補充「只有幾年前合作過一個小案子」。')),
        set({ script: ['M: Should I print the handouts, or will you send them electronically?'], zh: '要我把講義印出來，還是你要用電子檔寄出？' }, mq(undefined, ['Most of the attendees prefer paper copies.', 'Yes, please.', 'I handed them in yesterday.'], '選擇問句不能用 Yes 回答；用「多數與會者喜歡紙本」間接選了印出來。handed 和 handouts 是發音陷阱。')),
        set({ script: ["F: I can't seem to log in to the new expense system."], zh: '我好像登不進新的報帳系統。' }, mq(undefined, ['IT sent out instructions this morning.', 'The expenses were very high.', "Let's log the results."], '直述句（遇到問題）：回應提供解決線索，IT 今天早上寄了說明。')),
      ],
    },
    {
      id: 'p3',
      title: 'Part 3 簡短對話',
      intro: '聽一段兩人的對話，回答三個問題。有圖表的題目要把聽到的內容和圖表對照；引號裡的句子要想「說話者為什麼這樣說」。',
      listening: true,
      pick: 3,
      groups: [
        set(
          {
            passage: 'Training Room Schedule — Thursday\nRoom A　9:00–11:00　New Employee Orientation\nRoom B　10:00–12:00　Budget Review\nRoom C　1:00–3:00　Software Training\nRoom D　3:30–5:00　Client Presentation',
            script: [
              "F: Kevin, the projector in Room C stopped working this morning. Facilities says it won't be fixed until Friday.",
              "M: That's a problem. Forty people signed up for this afternoon's session in that room.",
              'F: Room D is the only other room big enough, but there is a client presentation there at three thirty.',
              "M: Our session ends at three, so the timing works. Let's move it there, and I'll e-mail everyone the new location.",
            ],
            zh: '（表）週四訓練教室時程：A 室 9:00–11:00 新進員工說明會；B 室 10:00–12:00 預算檢討；C 室 13:00–15:00 軟體訓練；D 室 15:30–17:00 客戶簡報。／女：Kevin，C 室的投影機今天早上壞了，總務說要到星期五才修得好。／男：這下麻煩了，今天下午在那間教室的課有四十個人報名。／女：唯一夠大的另一間是 D 室，但三點半那裡有客戶簡報。／男：我們的課三點就結束，時間不衝突。就移到那裡吧，我來寄信通知大家新場地。',
          },
          mq('What problem does the woman mention?', ['A piece of equipment is not working.', 'A room has been double-booked.', 'A client has canceled a meeting.', 'Some software has not been installed.'], 'the projector in Room C stopped working＝設備故障。'),
          mq('Look at the graphic. Which event will be moved?', ['Software Training', 'New Employee Orientation', 'Budget Review', 'Client Presentation'], '看時程表：下午在 C 室、三點結束的是 Software Training，要移到 D 室。'),
          mq('What will the man most likely do next?', ['Notify participants of a change', 'Repair a projector', 'Reschedule a client meeting', 'Order new equipment'], "I'll e-mail everyone the new location＝通知參加者場地變更。"),
        ),
        set(
          {
            script: [
              "M: Ms. Alvarez, thanks for meeting with me. I'd like to talk about renewing our contract for the cafeteria's coffee beans.",
              'F: Of course. I should mention that our prices are going up eight percent next quarter because of poor harvests in South America.',
              "M: I see. We've been loyal customers for five years, though. Is there any flexibility if we commit to a two-year agreement?",
              'F: For a two-year term, I could keep the increase to four percent. Let me check with my manager and send you a revised quote by Wednesday.',
            ],
            zh: '男：Alvarez 小姐，謝謝您跟我見面。我想談談員工餐廳咖啡豆合約續約的事。／女：好的。我得先說，因為南美洲收成不好，下一季我們的價格會漲 8%。／男：了解。不過我們已經是五年的老客戶了，如果簽兩年約，價格有沒有彈性？／女：簽兩年的話，我可以把漲幅壓在 4%。我跟主管確認一下，星期三前寄修改後的報價給您。',
          },
          mq('What are the speakers mainly discussing?', ['A contract renewal', 'A new cafeteria menu', 'A trip to South America', 'A customer complaint'], '開頭就說 renewing our contract＝續約。'),
          mq('According to the woman, why are prices increasing?', ['Harvests have been poor.', 'Shipping costs have risen.', 'Demand has grown.', 'A new tax has been introduced.'], 'because of poor harvests in South America＝收成不好。'),
          mq('What does the woman say she will do by Wednesday?', ['Send an updated price estimate', 'Visit the cafeteria', 'Sign a two-year agreement', "Meet with the man's manager"], 'send you a revised quote＝寄修改後的報價（quote 換句話說成 price estimate）。'),
        ),
        set(
          {
            script: [
              'F: Hi, Tom. Have you had a chance to look at the applications for the data analyst position?',
              'M: I have. Two candidates stand out, but one of them lives overseas and would need to work remotely.',
              'F: Half the analytics team works remotely already. What matters more is whether they can start before the audit in March.',
              "M: Good point. I'll ask both of them about their availability when I set up the second interviews.",
            ],
            zh: '女：嗨，Tom，你看過資料分析師職缺的應徵資料了嗎？／男：看過了。有兩位特別突出，但其中一位住在國外，需要遠端工作。／女：分析團隊已經有一半的人在遠端工作了。更重要的是他們能不能在三月的稽核之前到職。／男：說得對。我安排第二次面試時，會問問他們兩位什麼時候能開始上班。',
          },
          mq('What position are the speakers trying to fill?', ['Data analyst', 'Auditor', 'Team manager', 'Recruiter'], 'the data analyst position＝資料分析師。'),
          mq('Why does the woman say, "Half the analytics team works remotely already"?', ['To indicate that remote work is acceptable', 'To complain about a lack of office space', 'To suggest hiring more staff', 'To explain why a team is understaffed'], '說話者意圖題：男生擔心對方要遠端工作，她用「團隊已經有一半遠端」表示這不是問題。'),
          mq('What will the man ask the candidates about?', ['When they can begin working', 'Their salary expectations', 'Their experience with audits', 'Where they want to live'], "ask … about their availability＝問他們什麼時候能上工（呼應 whether they can start before the audit）。"),
        ),
        set(
          {
            passage: 'Riverside Hall — Rental Rates\nGarden Lawn (outdoor, up to 60 guests)　$900\nLake Room (indoor, up to 80 guests)　$1,500\nTerrace (outdoor, up to 120 guests)　$2,100\nGrand Ballroom (indoor, up to 200 guests)　$3,200',
            script: [
              "M: Hello, I'm calling about renting a space at Riverside Hall for our company's anniversary party on June twelfth.",
              'F: Certainly. How many guests are you expecting?',
              "M: About a hundred. We'd also like to be outdoors if the weather allows.",
              "F: Then I'd recommend the larger of our two outdoor spaces. If it rains, we can move you indoors at no extra charge. I'll e-mail you a contract today, and we'll need a deposit within a week to hold the date.",
            ],
            zh: '（表）河畔會館場地租金：花園草坪（戶外，最多 60 人）900 美元；湖景廳（室內，最多 80 人）1,500 美元；露台（戶外，最多 120 人）2,100 美元；大宴會廳（室內，最多 200 人）3,200 美元。／男：您好，我想為公司 6 月 12 日的週年派對租河畔會館的場地。／女：好的，預計有多少位賓客？／男：大約一百位。天氣許可的話，我們也想辦在戶外。／女：那我推薦我們兩個戶外場地中比較大的那個。如果下雨，可以免費改到室內。我今天會把合約寄給您，需要在一週內付訂金才能保留日期。',
          },
          mq('What event is the man planning?', ['A company anniversary party', 'A wedding reception', 'A product launch', 'A training seminar'], "our company's anniversary party＝公司週年派對。"),
          mq('Look at the graphic. How much will the man most likely pay for the rental?', ['$2,100', '$1,500', '$3,200', '$900'], '她推薦「兩個戶外場地中比較大的」：表上的戶外場地是 Garden Lawn（60 人）和 Terrace（120 人），比較大、也容得下一百人的是 Terrace，2,100 美元。'),
          mq('What does the woman say is required to reserve the date?', ['A deposit', 'A guest list', 'A menu selection', 'A weather report'], "we'll need a deposit within a week to hold the date＝要付訂金。"),
        ),
      ],
    },
    {
      id: 'p4',
      title: 'Part 4 簡短獨白',
      intro: '聽一段會議發言、新聞或留言，回答三個問題。金色程度常考說話者的意圖，以及要對照圖表的題目。',
      listening: true,
      pick: 2,
      groups: [
        set(
          {
            script: [
              'M: Before we wrap up, I want to share some numbers from our customer survey. Overall satisfaction rose to eighty-two percent this year, our highest ever.',
              "M: The one area that didn't improve was delivery time. Customers in rural areas still wait up to ten days for their orders.",
              "M: Now, I know what you're thinking. We've tried adding more trucks before. This time, we're partnering with local convenience stores so customers can pick up packages closer to home. The pilot program starts in two regions next month.",
            ],
            zh: '男：在結束之前，我想分享顧客調查的一些數字。今年整體滿意度升到 82%，是史上最高。唯一沒有改善的是配送時間，鄉下地區的顧客訂單還是要等到十天。我知道大家在想什麼：我們以前試過增加卡車。這一次，我們要和在地的便利商店合作，讓顧客可以在離家比較近的地方取貨。試辦計畫下個月在兩個地區開始。',
          },
          mq('What does the speaker say about customer satisfaction?', ['It reached a record high.', 'It fell slightly.', 'It is lower in urban areas.', 'It was not measured this year.'], 'our highest ever＝史上最高（record high）。'),
          mq('Why does the speaker say, "I know what you\'re thinking"?', ['He expects the listeners to doubt the plan.', 'He wants the listeners to share their ideas.', 'He agrees with a previous decision.', 'He is apologizing for a mistake.'], '意圖題：他料到聽眾會想「以前加卡車也沒用」，所以先說出來，再介紹這次不同的做法。'),
          mq('What will happen next month?', ['A pilot program will begin.', 'More trucks will be purchased.', 'A new survey will be conducted.', 'Some stores will close.'], 'The pilot program starts in two regions next month。'),
        ),
        set(
          {
            script: [
              'F: In business news, Halvorsen Motors announced today that it will build a new battery plant outside Riverton. The facility is expected to create about twelve hundred jobs when it opens in two years.',
              'F: City officials welcomed the decision, although some residents have raised concerns about heavier traffic on Highway 9. The company says it will fund a new access road to address the issue.',
              "F: Halvorsen's chief executive will hold a press conference tomorrow morning. Stay tuned to this station for live coverage.",
            ],
            zh: '女：商業新聞，Halvorsen 汽車今天宣布將在 Riverton 郊區興建新的電池工廠，預計兩年後啟用，可創造約一千兩百個工作機會。市府官員表示歡迎，不過有些居民擔心 9 號公路的車流會變多。公司表示會出資興建一條新的聯外道路來解決這個問題。Halvorsen 的執行長明天早上將舉行記者會，請繼續鎖定本台的現場報導。',
          },
          mq('What did Halvorsen Motors announce?', ['The construction of a new plant', 'The sale of the company', 'The launch of a new car', 'A change of leadership'], 'it will build a new battery plant＝興建新工廠。'),
          mq('What concern have some residents raised?', ['Traffic congestion', 'Air pollution', 'Rising housing prices', 'Noise at night'], 'heavier traffic on Highway 9＝車流變多（traffic congestion）。'),
          mq('What will happen tomorrow morning?', ['A press conference will be held.', 'A new road will open.', 'Job interviews will begin.', 'The plant will be inspected.'], "chief executive will hold a press conference tomorrow morning。"),
        ),
        set(
          {
            passage: 'Belmont Office Tower — Directory\n2F　Kepler Accounting\n5F　Northwind Travel\n8F　Lumen Design Studio\n11F　Harlow & Price Law Firm',
            script: [
              "F: Hello, this is Grace Chen from Lumen Design Studio. I'm calling about the delivery of our new office furniture scheduled for Friday.",
              'F: Please note that the freight elevator will be closed for inspection that morning, so your crew will need to arrive after one p.m.',
              "F: When you get to the building, check in with security in the lobby, and they'll give you a visitor pass. Call me at extension three oh four if there are any problems.",
            ],
            zh: '（表）Belmont 辦公大樓樓層介紹：2 樓 Kepler 會計師事務所；5 樓 Northwind 旅行社；8 樓 Lumen 設計工作室；11 樓 Harlow & Price 律師事務所。／女：您好，我是 Lumen 設計工作室的 Grace Chen，打來是關於星期五要送來的新辦公家具。請注意，那天早上貨梯要檢查、停止使用，所以搬運人員要下午一點以後再來。到大樓時，請先到大廳警衛處報到，他們會給你們訪客證。有任何問題請打分機 304 給我。',
          },
          mq('Look at the graphic. To which floor will the furniture be delivered?', ['The 8th floor', 'The 2nd floor', 'The 5th floor', 'The 11th floor'], '說話者是 Lumen Design Studio 的人，對照樓層表在 8 樓。'),
          mq('Why must the crew arrive after 1 p.m.?', ['An elevator will be unavailable.', 'The office will be closed in the morning.', 'A security guard will be on break.', 'The furniture is not ready yet.'], 'the freight elevator will be closed for inspection that morning＝貨梯不能用。'),
          mq('What should the crew do when they arrive?', ['Get a pass from security', 'Call the building manager', 'Park in the underground garage', 'Sign a delivery contract'], "check in with security … they'll give you a visitor pass＝到警衛處拿訪客證。"),
        ),
      ],
    },
    {
      id: 'p5',
      title: 'Part 5 句子填空',
      intro: '選出最適合填入空格的答案。金色程度常考倒裝、假設語氣、連接詞與介系詞的區分、高階字彙與搭配詞。',
      pick: 11,
      groups: [
        one('The merger is expected to be finalized ___ regulatory approval is granted.', ['once', 'despite', 'whereas', 'in case of'], 'once＝一旦（連接詞，後面接子句）。despite、in case of 後面要接名詞。', '一旦取得主管機關核准，合併預計就會完成。'),
        one('___ the success of the pilot program, the company plans to expand it nationwide.', ['Given', 'Provided', 'Even though', 'Owing'], 'Given＋名詞＝考量到、有鑑於。Owing 要寫成 owing to；Provided、Even though 後面要接子句。', '有鑑於試辦計畫的成功，公司打算推廣到全國。'),
        one("Ms. Tanaka's proposal was ___ the most detailed of all the submissions.", ['by far', 'very', 'so', 'too'], '強調最高級用 by far（顯然是、遠遠）。very 不能修飾 the most。', '田中小姐的提案顯然是所有投件中最詳盡的。'),
        one('Only after the audit was completed ___ the extent of the losses.', ['did the board realize', 'the board realized', 'the board did realize', 'realized the board'], 'Only after… 放句首要倒裝：did＋主詞＋原形動詞。', '直到稽核完成後，董事會才明白損失有多大。'),
        one('The new policy applies to all employees, ___ of their position or length of service.', ['regardless', 'despite', 'although', 'nevertheless'], 'regardless of＝不論。despite 後面直接接名詞，不加 of。', '新政策適用於所有員工，不論職位或年資。'),
        one('Had the shipment been inspected more carefully, the defect ___ before delivery.', ['would have been detected', 'would detect', 'had been detected', 'will be detected'], '倒裝的過去假設（Had＋主詞＋過去分詞），主要子句用 would have been＋過去分詞（瑕疵是「被」發現）。', '如果出貨時檢查得更仔細，瑕疵就會在交貨前被發現。'),
        one('Under the new regulations, attendance at the safety briefing is ___ for all contractors working on site.', ['mandatory', 'optional', 'voluntary', 'tentative'], '「根據新規定」→ 必須參加：mandatory。optional、voluntary 是自由參加，tentative 是暫定的。', '根據新規定，所有在現場工作的承包商都必須參加安全說明會。'),
        one("The CEO's speech was ___ received by investors, and the share price rose sharply.", ['favorably', 'favorable', 'favor', 'favorite'], '修飾過去分詞 received 用副詞 favorably（正面地）。', '執行長的演說受到投資人好評，股價大幅上漲。'),
        one('The committee, ___ members include three former ministers, will publish its findings next month.', ['whose', 'who', 'which', 'whom'], '所有格關係代名詞：whose members＝委員會的成員。', '這個委員會的成員包括三位前部長，將在下個月公布調查結果。'),
        one('Ms. Ruiz has been asked to ___ the new branch until a permanent manager is appointed.', ['oversee', 'overlook', 'overcome', 'overtake'], 'oversee＝監督、主管。overlook 是忽略，overcome 是克服，overtake 是超越。', '在正式經理到任之前，Ruiz 小姐被要求暫時主管新分店。'),
        one('Profits this quarter were ___ higher than analysts had predicted.', ['substantially', 'substantial', 'substance', 'substantiate'], '修飾比較級 higher 用副詞 substantially（大幅地）。', '本季獲利比分析師預測的高出許多。'),
        one('The warranty does not cover damage ___ from improper use.', ['resulting', 'resulted', 'results', 'to result'], '用現在分詞修飾 damage：damage resulting from…＝因…造成的損壞。result 是不及物動詞，沒有被動用法。', '保固不涵蓋使用不當造成的損壞。'),
        one('Please ensure that all expense reports are submitted ___ the end of the month.', ['no later than', 'no sooner than', 'as long as', 'not until'], 'no later than＝最遲在…之前。', '請確保所有報帳單最晚在月底前交出。'),
        one('Not only ___ the project on schedule, but it also came in under budget.', ['was', 'did', 'had', 'it was'], 'Not only 放句首要倒裝；這句的主要動詞是 be（on schedule），所以是 was＋主詞。', '這個專案不但如期完成，還低於預算。'),
        one('The two firms have agreed to share research data, ___ reducing development costs for both.', ['thereby', 'whereby', 'hereby', 'thereof'], 'thereby＝藉此、因而（後面接 V-ing）。whereby 是關係副詞，後面要接子句。', '兩家公司同意分享研究資料，藉此降低雙方的開發成本。'),
        one('Customers are advised to keep their receipts as ___ of purchase.', ['proof', 'prove', 'provable', 'proven'], 'as proof of purchase＝作為購買證明（這裡要名詞）。', '建議顧客保留收據作為購買證明。'),
        one('The marketing director insisted that the campaign ___ delayed until the product tests were complete.', ['be', 'is', 'was', 'will be'], 'insist that（堅持應該…）後面的子句用原形動詞，是省略了 should 的假設語氣。', '行銷總監堅持活動要延到產品測試完成之後。'),
        one('The board will announce its decision ___ the proposed acquisition next week.', ['regarding', 'regard', 'regarded', 'regards'], 'regarding＝關於（介系詞）。', '董事會將在下週公布對收購案的決定。'),
      ],
    },
    {
      id: 'p6',
      title: 'Part 6 段落填空',
      intro: '閱讀一篇短文，選出最適合填入每個空格的答案；其中一題要選出最適合放進空格的「句子」，要看前後文的邏輯。',
      pick: 1,
      groups: [
        set(
          {
            passage:
              'To: All Staff\nFrom: Facilities Department\nSubject: Office Relocation\n\nAs many of you know, our headquarters will move to the Harbor View building over the weekend of October 5. To ensure a smooth transition, please pack the contents of your desk into the boxes provided __(1)__ 5 p.m. on Friday, October 4. Label each box with your name and new desk number. __(2)__\n\nThe moving company will handle all furniture and computer equipment. __(3)__, personal items such as plants and artwork should be taken home in advance. We __(4)__ your cooperation during this busy period.',
            zh: '致全體員工（總務部）：如同許多人已經知道的，總公司將在 10 月 5 日那個週末搬到港景大樓。為了順利搬遷，請在 10 月 4 日星期五下午五點前，把辦公桌裡的東西裝進發給大家的箱子，並在每個箱子寫上姓名和新座位號碼。新座位號碼請看本公告附件的平面圖。搬家公司會負責所有家具和電腦設備；不過，盆栽、藝術品等私人物品請事先帶回家。感謝大家在這段忙碌期間的配合。',
          },
          mq('空格 (1)', ['by', 'until', 'within', 'since'], 'by＋時間點＝最晚在…之前完成。until 表示動作一直持續到那個時間。'),
          mq('空格 (2)：選出最適合放進這個位置的句子', ['Desk numbers can be found on the floor plan attached to this memo.', 'The Harbor View building was completed in 1998.', 'Our cafeteria will offer a new menu starting in November.', 'Sales improved significantly last quarter.'], '前一句要大家在箱子上寫新座位號碼，接著告訴大家座位號碼去哪裡查最自然。'),
          mq('空格 (3)', ['However', 'Therefore', 'Similarly', 'Otherwise'], '前面說搬家公司負責家具與電腦，後面說私人物品要自己帶回家，轉折用 However。'),
          mq('空格 (4)', ['appreciate', 'appreciation', 'appreciative', 'appreciating'], '主詞 We 後面需要動詞：We appreciate your cooperation 是固定說法。'),
        ),
        set(
          {
            passage:
              'Dear Ms. Whitfield,\n\nThank you for being a loyal subscriber to Business Monthly. We are writing to inform you of an upcoming change to your subscription. __(1)__ rising printing and paper costs, the annual rate will increase from $59 to $69 beginning with the January issue. __(2)__\n\nAs a valued subscriber, however, you can lock in the current rate for two more years by renewing before December 1. Subscribers who renew early will also receive __(3)__ access to our digital archive, which contains every issue published since 1985.\n\nWe look forward to __(4)__ you with insightful business coverage for years to come.\n\nSincerely,\nAndrew Collins\nSubscriber Services',
            zh: 'Whitfield 女士您好：感謝您長期訂閱《商業月刊》。我們寫信通知您訂閱方案即將調整。由於印刷和紙張成本上漲，從一月號開始，年費將從 59 美元調為 69 美元。這是五年多來第一次調漲。不過，身為我們重視的訂戶，只要在 12 月 1 日前續訂，就能以現在的價格再鎖定兩年。提早續訂的訂戶還能免費使用我們的電子資料庫，收錄 1985 年以來的每一期。期待在未來的日子繼續為您提供有深度的商業報導。訂戶服務部 Andrew Collins 敬上',
          },
          mq('空格 (1)', ['Due to', 'Even though', 'In spite of', 'As long as'], '後面是名詞片語（rising … costs），表示原因用 Due to。Even though、As long as 要接子句；In spite of 意思相反。'),
          mq('空格 (2)：選出最適合放進這個位置的句子', ['This is the first price increase in over five years.', 'Our offices will be closed on national holidays.', 'Thank you for your recent job application.', 'Printing technology has changed dramatically.'], '前一句宣布漲價，接著說「這是五年多來第一次漲價」，緩和語氣最自然。'),
          mq('空格 (3)', ['complimentary', 'compliment', 'complimenting', 'complimented'], 'complimentary＝免費贈送的（形容詞，修飾 access）。compliment 是讚美。'),
          mq('空格 (4)', ['providing', 'provide', 'provided', 'provision'], 'look forward to 的 to 是介系詞，後面接 V-ing：providing you with…。'),
        ),
      ],
    },
    {
      id: 'p7',
      title: 'Part 7 閱讀理解（單篇）',
      intro: '閱讀報導、訊息、公告，回答問題。注意換句話說、NOT 題，以及「這句話最適合放在 [1]–[4] 哪裡」的句子插入題。',
      pick: 2,
      groups: [
        set(
          {
            passage:
              'GREENFIELD (May 3) — Local bakery chain Morning Crust announced on Tuesday that it will open its first location outside the state next spring. [1] The company, founded twelve years ago by siblings Clara and Mateo Reyes, now operates fourteen shops across the region. [2]\n\nThe new store, in Portland, will be the chain\'s largest, with seating for sixty customers and a glass-walled kitchen where visitors can watch bread being made. [3] "We wanted customers to see the care that goes into every loaf," said Clara Reyes.\n\nMorning Crust plans to hire about forty employees for the Portland store. [4] Applications can be submitted through the company\'s Web site starting June 1.',
            zh: '綠野市（5 月 3 日）在地連鎖麵包店 Morning Crust 星期二宣布，明年春天將在州外開第一家店。這家公司由 Clara 和 Mateo Reyes 兄妹在十二年前創立，現在在本地區經營十四家店。（這些店每天合計賣出五千多條麵包。）波特蘭的新店將是連鎖店中最大的一家，有六十個座位，還有玻璃牆的廚房，讓客人可以看到麵包製作的過程。Clara Reyes 說：「我們希望顧客看到每一條麵包背後的用心。」Morning Crust 計畫為波特蘭店招募約四十名員工，6 月 1 日起可以在公司網站應徵。',
          },
          mq('What is the article mainly about?', ['A business expanding into a new market', 'A bakery that is closing several shops', 'The history of bread making', 'A change in company ownership'], 'will open its first location outside the state＝第一次到州外展店。'),
          mq('What is indicated about the Portland store?', ['Visitors will be able to watch the baking process.', 'It will open on June 1.', 'It will be managed by Mateo Reyes.', 'It will serve only take-out orders.'], 'a glass-walled kitchen where visitors can watch bread being made。6 月 1 日是開始收應徵的日期。'),
          mq('In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n"Together, these shops sell more than 5,000 loaves of bread a day."', ['[2]', '[1]', '[3]', '[4]'], 'these shops 要有前面提過的「好幾家店」可以指：[2] 前一句剛說 now operates fourteen shops，放這裡最自然。[1] 前面只提到「第一家州外分店」，指不上。'),
        ),
        set(
          {
            passage:
              "Sofia Marin (9:02 A.M.): Good morning, team. The printer delivered the conference brochures, but the cover says June 14 instead of June 16.\nKen Watanabe (9:04 A.M.): Oh no. The conference is in ten days. Can they reprint them in time?\nSofia Marin (9:05 A.M.): They said they can do it by Friday, but only if we approve the corrected file today.\nLaura Bell (9:07 A.M.): I'm on it. I'll send the revised version to Sofia by noon.\nKen Watanabe (9:08 A.M.): Great. Who's covering the extra cost?\nSofia Marin (9:10 A.M.): The printer is. The mistake was in their layout, not in our file.",
            zh: 'Sofia（9:02）：大家早，印刷廠把研討會手冊送來了，但封面寫 6 月 14 日，不是 6 月 16 日。／Ken（9:04）：糟了，研討會只剩十天，他們來得及重印嗎？／Sofia（9:05）：他們說星期五前可以印好，但前提是我們今天就確認修正後的檔案。／Laura（9:07）：交給我。我中午前把修改版寄給 Sofia。／Ken（9:08）：太好了。多出來的費用誰付？／Sofia（9:10）：印刷廠付。錯誤出在他們的排版，不是我們的檔案。',
          },
          mq('What problem does Ms. Marin report?', ['Some brochures show an incorrect date.', 'A shipment has not arrived.', 'A conference has been canceled.', 'A printer has broken down.'], 'the cover says June 14 instead of June 16＝日期印錯。'),
          mq('At 9:07 A.M., what does Ms. Bell most likely mean when she writes, "I\'m on it"?', ['She will take care of the corrected file.', 'She is attending the conference.', 'She is already at the printing company.', 'She will pay for the reprint.'], "I'm on it＝這件事交給我處理；接著她說中午前寄出修改版。"),
          mq('Who will pay for the reprinting?', ['The printing company', 'Ms. Marin', 'The conference organizers', 'Mr. Watanabe'], 'The printer is (covering the extra cost)＝印刷廠付。'),
        ),
        set(
          {
            passage:
              'Harborview Public Library — Digital Membership\nDigital members can:\n• Borrow up to ten e-books and audiobooks at a time\n• Stream films and documentaries from our online collection\n• Read over 3,000 newspapers and magazines from around the world\n• Join live online workshops on topics such as résumé writing and personal finance\n\nDigital membership is free for residents of Harborview County. Non-residents may join for an annual fee of $35. Please note that digital members cannot borrow physical books or reserve study rooms; these services require a full library card, which can be obtained at any branch with proof of address.',
            zh: '港景公共圖書館數位會員：數位會員可以一次借閱最多十本電子書和有聲書、線上觀看館藏的電影和紀錄片、閱讀全球三千多種報紙雜誌、參加履歷撰寫和個人理財等主題的線上直播講座。港景郡居民可免費成為數位會員，非郡民年費 35 美元。請注意，數位會員不能借實體書，也不能預約自習室；這些服務需要正式的借書證，可以帶住址證明到任何分館辦理。',
          },
          mq('What is NOT a benefit of digital membership?', ['Reserving study rooms', 'Borrowing audiobooks', 'Reading international newspapers', 'Attending online workshops'], 'NOT 題：最後說數位會員不能借實體書，也不能預約自習室。'),
          mq('What is suggested about people who live outside Harborview County?', ['They must pay to become digital members.', 'They cannot join online workshops.', 'They can borrow only five e-books.', 'They must visit a branch to register.'], 'Non-residents may join for an annual fee of $35＝住在郡外的人要付年費。'),
        ),
      ],
    },
    {
      id: 'p7m',
      title: 'Part 7 閱讀理解（雙篇・三篇）',
      intro: '一組兩到三篇的文件（廣告、表單、電子郵件），回答五個問題。很多題要把不同篇的資訊合起來才答得出來。',
      pick: 1,
      groups: [
        set(
          {
            passage:
              'JOB POSTING\nLinden Hotels — Events Coordinator (Full-time)\nLocation: Linden Grand Hotel, Chicago\nResponsibilities: plan and manage conferences, weddings, and corporate events; work with the catering and audiovisual teams; prepare budgets and post-event reports.\nRequirements: at least three years of experience in event planning; strong communication skills. Fluency in Spanish is a plus.\nTo apply, send a cover letter and résumé to careers@lindenhotels.com by April 30. Interviews will take place during the week of May 12.\n\nE-MAIL\nTo: careers@lindenhotels.com\nFrom: Priya Nair\nDate: April 22\nSubject: Events Coordinator application\n\nDear Hiring Manager,\nI am writing to apply for the Events Coordinator position at the Linden Grand Hotel. For the past four years, I have planned conferences for up to 500 guests at the Bayside Convention Center, where I also managed the budget for each event. I grew up in Madrid, so I am comfortable working in both English and Spanish. Please note that I will be traveling for a client event from May 13 to 15. I would be grateful if my interview could be scheduled for another day that week.\n\nSincerely,\nPriya Nair',
            zh: '（徵才）Linden 飯店　活動企劃（全職），地點：芝加哥 Linden Grand 飯店。職責：規劃與執行研討會、婚禮和企業活動；和餐飲、影音團隊合作；編列預算並撰寫活動結案報告。條件：至少三年活動企劃經驗、溝通能力佳，會說西班牙語尤佳。請在 4 月 30 日前把求職信與履歷寄到 careers@lindenhotels.com，面試在 5 月 12 日那一週。（電子郵件）Priya Nair，4 月 22 日：我想應徵 Linden Grand 飯店的活動企劃。過去四年我在海灣會展中心規劃最多 500 人的研討會，也負責每場活動的預算。我在馬德里長大，英語和西班牙語工作都沒問題。另外，我 5 月 13 日到 15 日要為客戶的活動出差，若面試能排在那週的其他日子，將不勝感激。',
          },
          mq('What is one responsibility of the events coordinator?', ['Writing reports after events', 'Hiring catering staff', 'Managing hotel reservations', 'Designing the hotel Web site'], 'prepare … post-event reports＝撰寫活動結案報告（換句話說成 writing reports after events）。'),
          mq('What is suggested about Ms. Nair?', ['She meets the experience requirement.', 'She currently works for Linden Hotels.', 'She has never managed a budget.', 'She lives in Madrid now.'], '條件是至少三年經驗，她有四年，符合資格（要把兩篇合起來看）。'),
          mq('Which qualification does Ms. Nair have that is preferred but not required?', ['Spanish language ability', 'A university degree', 'Three years of experience', 'Communication skills'], 'Fluency in Spanish is a plus＝加分條件，不是必要條件；她英語、西班牙語都能工作。'),
          mq('On what date would Ms. Nair most likely prefer to be interviewed?', ['May 12', 'May 13', 'May 14', 'April 30'], '面試在 5 月 12 日那一週，她 13 到 15 日出差，選項中只有 12 日可行。'),
          mq('In the e-mail, the word "comfortable" is closest in meaning to', ['at ease', 'wealthy', 'spacious', 'warm'], 'comfortable working in both languages＝用兩種語言工作都很自在（at ease）。wealthy 是 comfortable 的另一個意思（生活寬裕），這裡不適用。'),
        ),
        set(
          {
            passage:
              'ADVERTISEMENT\nSwiftPrint Business Services\n• Business cards: $25 per 250 cards\n• Brochures: $120 per 500 copies\n• Banners: $80 each\nOrders over $200 qualify for free delivery. First-time customers receive 10% off their entire order with the code NEW10.\n\nORDER FORM\nCustomer: Okafor Consulting\nOrder date: March 3\nItems: 500 brochures; 2 banners\nDiscount code: NEW10\nDelivery: requested\n\nE-MAIL\nTo: orders@swiftprint.com\nFrom: Ada Okafor\nDate: March 6\nSubject: Order #4471\n\nHello,\nThe brochures and banners arrived this morning, and the quality is excellent. However, one of the banners shows our old phone number, even though the file we uploaded had the new one. We need the corrected banner before our trade show on March 12. Could you let me know whether a replacement can be delivered by March 10?\n\nBest regards,\nAda Okafor',
            zh: '（廣告）SwiftPrint 商務印刷：名片 250 張 25 美元；小冊子 500 份 120 美元；布條每個 80 美元。訂單超過 200 美元免運費。第一次訂購的顧客使用優惠碼 NEW10，全部訂單打九折。（訂購單）顧客：Okafor 顧問公司；訂購日期：3 月 3 日；品項：小冊子 500 份、布條 2 個；優惠碼：NEW10；需要配送。（電子郵件）Ada Okafor，3 月 6 日，主旨：訂單 #4471：小冊子和布條今天早上送到了，品質很好。不過其中一個布條印的是我們的舊電話號碼，但我們上傳的檔案是新號碼。我們 3 月 12 日有商展，需要在那之前拿到改正的布條。可以告訴我 3 月 10 日前能不能送來替換品嗎？',
          },
          mq('What is indicated about SwiftPrint?', ['It offers a discount to new customers.', 'It delivers all orders for free.', 'It prints only business cards.', 'It is closed on weekends.'], 'First-time customers receive 10% off＝新客戶有折扣。只有超過 200 美元才免運。'),
          mq("What was the total cost of Okafor Consulting's order?", ['$252', '$280', '$200', '$228'], '小冊子 120 美元＋布條 80×2＝280 美元，用 NEW10 打九折＝252 美元；超過 200 美元免運費。'),
          mq('What is suggested about Okafor Consulting?', ['It had not ordered from SwiftPrint before.', 'It ordered business cards.', 'It picked up the order in person.', 'It paid for express delivery.'], '訂購單用了 NEW10，這是第一次訂購才能用的優惠碼。'),
          mq('Why did Ms. Okafor write the e-mail?', ['To report an error in an item', 'To cancel an order', 'To request a refund', 'To change a delivery address'], 'one of the banners shows our old phone number＝回報印錯。'),
          mq('What does Ms. Okafor need by March 10?', ['A replacement banner', 'Additional brochures', 'A new phone number', 'A booth at a trade show'], '她問 3 月 10 日前能不能送來替換的布條，因為 3 月 12 日有商展。'),
        ),
      ],
    },
  ],
});

export const EN_MOCKS: MockExam[] = [brown, blue, gold];
