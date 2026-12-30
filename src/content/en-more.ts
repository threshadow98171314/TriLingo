// 學習路線單字的補充例句：讓每個字都有三句例句，答對時隨機挑一句顯示。
// 單字庫的字原本只有一句例句，這裡也幫它們補（金色從最需要看用法的高階動詞開始）。
// 例句裡要出現單字本身（或它的變化形），測試會檢查；片語動詞要照原樣寫（例如 cater to，不寫 caters to）。
// 一行一個「單字|例句|翻譯|例句2|翻譯2…」，「#」開頭的行是分段標題。
// 例句都用多益常見的情境；只加例句、不改單字，所以不影響學習進度。

export const EN_MORE = `
# 橘色：辦公室與職場
computer|I left my computer at the office.|我把電腦留在辦公室了。|Please turn off your computer before you leave.|離開前請關掉電腦。
printer|The printer on the second floor is broken.|二樓的印表機壞了。|Can I use your printer?|可以借用你的印表機嗎？
document|I saved the document on my desktop.|我把文件存在桌面上了。|Please bring these documents to the meeting.|請把這些文件帶到會議上。
schedule|The schedule has changed.|行程表改了。|The train left on schedule.|火車準時出發了。
copy|Please make ten copies of this report.|請把這份報告影印十份。|I need a copy of your passport.|我需要一份你的護照影本。
employee|All employees must wear an ID card.|所有員工都必須配戴識別證。|She is a new employee in the sales department.|她是業務部的新員工。
assistant|Please leave the package with my assistant.|請把包裹交給我的助理。|The store is looking for a sales assistant.|那家店在徵銷售助理。
colleague|My colleagues are very friendly.|我的同事都很友善。|I'd like you to meet my colleague, Ms. Lin.|我想介紹你認識我的同事林小姐。
supervisor|My supervisor approved my vacation.|我的主管核准了我的休假。|Report any problems to your supervisor.|有任何問題請向主管報告。
receptionist|Please check in with the receptionist.|請到接待員那裡報到。|The receptionist will give you a visitor pass.|接待員會給你訪客證。
visitor|Visitors can park in front of the building.|訪客可以把車停在大樓前面。|We had many visitors at the show today.|今天展覽有很多訪客。
deadline|Can we extend the deadline?|可以延長截止期限嗎？|I always finish my work before the deadline.|我總是在截止期限前完成工作。
early|The meeting ended early today.|今天的會議提早結束了。|Please arrive ten minutes early.|請提早十分鐘到。
late|Sorry I'm late.|抱歉我遲到了。|The store is open late on Fridays.|那家店星期五營業到很晚。
daily|The museum is open daily from nine to five.|博物館每天九點到五點開放。|Exercise is part of my daily routine.|運動是我每天的例行公事。
holiday|The office will be closed for the holiday.|辦公室在假日期間休息。|Where are you going for the holidays?|假期你要去哪裡？

# 橘色：購物與餐廳
pay|How would you like to pay?|您想怎麼付款？|I will pay for lunch.|午餐我來付。
buy|Where did you buy that bag?|你那個包包在哪裡買的？|I'm going to buy a gift for my boss.|我要買禮物給老闆。
sell|This shop sells used books.|這家店賣二手書。|Tickets are selling fast.|票賣得很快。
cheap|The food here is cheap and good.|這裡的食物便宜又好吃。|Is there a cheaper room?|有更便宜的房間嗎？
expensive|Taxis are expensive in this city.|這座城市的計程車很貴。|This is the most expensive item in the store.|這是店裡最貴的商品。
discount|Can you give me a discount?|可以給我打折嗎？|Students can buy tickets at a discount.|學生可以用折扣價買票。
menu|The lunch menu changes every week.|午餐菜單每週更換。|Do you have a menu in Chinese?|有中文菜單嗎？
waiter|The waiter took our order.|服務生幫我們點了餐。|Excuse me, waiter, could we have some more water?|不好意思，服務生，可以再給我們一些水嗎？
bill|Let me pay the bill.|帳單我來付。|The bill comes to fifty dollars.|帳單總共五十美元。
meal|The price includes three meals a day.|價格包含一天三餐。|Enjoy your meal.|請慢用。
dessert|We had ice cream for dessert.|我們的甜點是冰淇淋。|The dessert menu is on the back.|甜點菜單在背面。
table|I'd like to book a table for four.|我想訂一張四人桌。|Please put the boxes on the table.|請把箱子放在桌上。
delicious|Thank you for the delicious dinner.|謝謝你美味的晚餐。|The cake looks delicious.|蛋糕看起來很好吃。
tip|Is the tip included in the price?|價格有含小費嗎？|In Japan, people usually don't leave a tip.|在日本，人們通常不給小費。

# 橘色：常用動詞與形容詞
finish|What time do you finish work?|你幾點下班？|Please finish the report by Friday.|請在星期五前完成報告。
help|Thank you for your help.|謝謝你的幫忙。|Can I help you find something?|需要我幫你找東西嗎？
easy|The new software is easy to use.|新軟體很容易使用。|It's not easy to find a parking space here.|在這裡要找到停車位不容易。
difficult|It is difficult to get a taxi in the rain.|下雨天很難叫到計程車。|The first week at a new job can be difficult.|新工作的第一週可能會很辛苦。
important|It's important to arrive on time.|準時到很重要。|I have an important call at three.|我三點有一通重要的電話。
available|Is Mr. Lee available this afternoon?|李先生今天下午有空嗎？|The new model is now available in stores.|新機型現在已在店面上市。
quick|Can I ask you a quick question?|可以問你一個簡單的問題嗎？|We had a quick lunch at the station.|我們在車站很快地吃了午餐。
quiet|I need a quiet place to work.|我需要一個安靜的地方工作。|The hotel is in a quiet area.|飯店位在安靜的地區。

# 棕色：會議與電話
agenda|The first item on the agenda is the budget.|議程的第一項是預算。|Please send me the agenda before the meeting.|請在會議前把議程寄給我。
presentation|I have to give a presentation tomorrow.|我明天要做簡報。|The presentation will start at two o'clock.|簡報兩點開始。
participant|The workshop has twenty participants.|工作坊有二十位參加者。|Participants should register at the front desk.|參加者請到櫃台報到。
confirm|I'm calling to confirm your reservation.|我打電話來確認您的預約。|Your order has been confirmed.|您的訂單已確認。
postpone|The game was postponed because of rain.|比賽因雨延期。|Can we postpone the launch until next month?|我們可以把上市延到下個月嗎？
reschedule|The interview has been rescheduled for Thursday.|面試改到星期四。|I need to reschedule my flight.|我需要更改航班時間。
cancel|I'd like to cancel my order.|我想取消訂單。|The flight was canceled due to the storm.|班機因暴風雨取消了。
extension|My extension number is 312.|我的分機號碼是 312。|Dial the extension after the beep.|請在嗶聲後撥分機號碼。
connect|Please hold while I connect you.|請稍候，我幫您轉接。|How do I connect to the Wi-Fi?|要怎麼連上無線網路？
unavailable|I'm sorry, the manager is unavailable today.|抱歉，經理今天沒空。|This item is currently unavailable.|這項商品目前缺貨。
message|I got your message this morning.|我今天早上收到你的留言了。|Can I leave a message for Ms. Park?|我可以留言給朴小姐嗎？
voicemail|Please check your voicemail.|請查看你的語音信箱。|His phone went straight to voicemail.|他的電話直接轉進語音信箱。
reach|I tried to call you but couldn't reach you.|我試著打給你，但聯絡不上。|What's the best way to reach you?|怎麼聯絡你最方便？

# 棕色：電子郵件
regarding|I have a question regarding my bill.|我對我的帳單有個問題。|Please contact us regarding any changes.|如有任何變更請與我們聯絡。
inquiry|We received many inquiries about the new product.|我們收到很多關於新產品的詢問。|For inquiries, please call our customer center.|如有詢問，請撥打客服中心。
attach|Please attach a photo to your application.|請在申請表附上照片。|The price list is attached to this email.|價目表附在這封郵件裡。
attachment|I can't open the attachment.|我打不開附件。|The attachment is too large to send.|附件太大寄不出去。
forward|Could you forward me his phone number?|你可以把他的電話號碼轉給我嗎？|Your mail will be forwarded to your new address.|你的郵件會轉寄到新地址。
reply|Please reply by Friday.|請在星期五前回覆。|I haven't received a reply yet.|我還沒收到回覆。
recipient|The recipient must sign for the package.|收件人必須簽收包裹。|Add more recipients to the email.|在郵件中加入更多收件人。
urgent|I have an urgent message for Mr. Kim.|我有緊急訊息要給金先生。|Please call me back. It's urgent.|請回電給我，事情很緊急。
sincerely|I sincerely hope you can join us.|我衷心希望你能加入我們。|We sincerely thank you for your support.|我們由衷感謝您的支持。

# 棕色：公司與人事
accounting|She works in the accounting department.|她在會計部門工作。|Accounting will process your payment next week.|會計部門下週會處理你的款項。
personnel|All personnel must attend the safety training.|全體人員都必須參加安全訓練。|Please send your questions to the personnel department.|請把問題寄給人事部。
headquarters|The headquarters will move to Tokyo next year.|總部明年將搬到東京。|I visited our company's headquarters last week.|上週我去了公司總部。
branch|She manages the Taichung branch.|她管理台中分公司。|The restaurant has branches in five cities.|那家餐廳在五個城市有分店。
director|The director will join the meeting at three.|主任三點會加入會議。|She is the director of marketing.|她是行銷總監。
intern|The intern helped me prepare the documents.|實習生幫我準備了文件。|He worked as an intern at a bank.|他在銀行當過實習生。
hire|We hired a new designer last month.|我們上個月僱用了一位新的設計師。|The hotel is hiring part-time staff.|飯店正在徵兼職人員。
promote|He hopes to be promoted next year.|他希望明年能升職。|We will promote the new drink on social media.|我們會在社群媒體上宣傳這款新飲料。
retire|My father retired at sixty-five.|我父親六十五歲退休。|She plans to retire and move to the countryside.|她打算退休後搬到鄉下。

# 棕色：產品與客服
quality|The quality of the food has improved.|食物的品質變好了。|We only use high-quality materials.|我們只使用高品質的材料。
feature|This car's best feature is its low price.|這台車最大的特色是價格低。|The new version features a larger screen.|新版本的特色是螢幕更大。
warranty|Is the repair covered by the warranty?|這次維修在保固範圍內嗎？|The warranty expires next month.|保固下個月到期。
refund|I'd like a refund for this jacket.|這件外套我想退款。|Refunds will be made within five business days.|退款將在五個工作天內完成。
replace|I need to replace the battery in my phone.|我需要換手機電池。|The old machines will be replaced next year.|舊機器明年會汰換。
complaint|If you have a complaint, please call this number.|如有客訴，請撥這支電話。|The manager handled the complaint quickly.|經理很快處理了這件客訴。

# 棕色：交通與通勤
commute|My commute takes about thirty minutes.|我通勤大約要三十分鐘。|Many people commute to the city by train.|很多人搭火車通勤到市區。
traffic|Sorry, I was stuck in traffic.|抱歉，我塞在車陣裡。|Traffic is light on Sunday mornings.|星期天早上車流量很少。
fare|How much is the taxi fare to the airport?|搭計程車到機場的車資是多少？|Children under six ride for half fare.|六歲以下兒童搭乘半價。
transfer|I transferred to the Tokyo office last year.|我去年調到東京辦公室。|Transfer to the blue line at Central Station.|在中央車站轉乘藍線。
shuttle|The shuttle leaves every fifteen minutes.|接駁車每十五分鐘發一班。|Take the shuttle bus to the convention center.|搭接駁車到會展中心。
pedestrian|Drivers must stop for pedestrians.|駕駛必須停車禮讓行人。|The bridge has a pedestrian walkway.|這座橋有行人步道。
route|The bus route has changed.|公車路線改了。|We took the scenic route along the coast.|我們走了沿海的風景路線。
crowded|The restaurant is always crowded at lunchtime.|那家餐廳午餐時間總是很擠。|Let's avoid the crowded areas.|我們避開人多的地方吧。

# 綠色：商業書信
enclose|I have enclosed my resume with this letter.|我隨信附上了履歷。|A check for one hundred dollars is enclosed.|隨信附上一張一百美元的支票。
acknowledge|Please acknowledge receipt of this email.|收到這封郵件請回覆確認。|He acknowledged that he made a mistake.|他承認自己犯了錯。
prompt|We received a prompt response from the supplier.|我們很快就收到供應商的回覆。|Prompt payment is appreciated.|感謝您準時付款。
notify|Please notify us of any change of address.|地址如有變更請通知我們。|Passengers will be notified of any delays.|如有延誤會通知乘客。
verify|We need to verify your identity.|我們需要核對您的身分。|Please verify the numbers before you submit the report.|提交報告前請核對數字。
correspondence|All correspondence should be sent to the main office.|所有信件都請寄到總公司。|She handles the manager's correspondence.|她負責處理經理的往來信件。
apologize|I apologize for the mistake.|我為這個錯誤道歉。|The airline apologized to the passengers.|航空公司向乘客道歉。
inconvenience|We apologize for the inconvenience.|造成不便，敬請見諒。|The road work caused some inconvenience to drivers.|道路施工給駕駛帶來了一些不便。
appreciate|I really appreciate your help.|非常感謝你的幫忙。|We would appreciate it if you could reply soon.|如果您能盡快回覆，我們將不勝感激。
assistance|If you need assistance, please ask our staff.|如需協助，請洽詢工作人員。|We are happy to provide assistance.|我們很樂意提供協助。
reference|Please keep this receipt for future reference.|請保留收據，以備日後參考。|My former boss wrote a reference for me.|我的前老闆幫我寫了推薦信。

# 綠色：求職與人事
applicant|We interviewed ten applicants for the job.|我們面試了十位應徵者。|Applicants must have a driver's license.|應徵者必須有駕照。
candidate|We have three candidates for the position.|這個職位有三位候選人。|The candidate has a lot of sales experience.|這位候選人有很多業務經驗。
qualified|She is highly qualified for this job.|她非常適任這份工作。|Only qualified staff can use this machine.|只有合格的人員可以使用這台機器。
resume|Please attach your resume to the email.|請把履歷附在郵件裡。|Keep your resume short and clear.|履歷要簡短清楚。
interview|I have a job interview tomorrow morning.|我明天早上有面試。|How did your interview go?|你的面試怎麼樣？
position|She applied for the position of sales manager.|她應徵了業務經理的職位。|The position has been filled.|這個職位已經找到人了。
recruit|We recruit new graduates every spring.|我們每年春天招募應屆畢業生。|The team is recruiting volunteers for the event.|團隊正在為活動招募志工。
benefits|Full-time employees receive benefits.|全職員工享有福利。|What benefits does the company offer?|公司提供什麼福利？
salary|She asked for a higher salary.|她要求加薪。|The salary is paid on the 25th of each month.|薪水在每個月 25 日發放。
apply|She applied for a loan at the bank.|她向銀行申請了貸款。|Please read the instructions before you apply.|申請前請先閱讀說明。
career|She wants a career in finance.|她想在金融業發展。|This job is a good chance to start your career.|這份工作是開始職涯的好機會。

# 綠色：行銷
advertise|The company advertises on TV.|這家公司在電視上打廣告。|The job was advertised in the newspaper.|這個職缺登在報紙上。
campaign|The campaign was a big success.|這次宣傳活動非常成功。|We are planning a campaign for the summer sale.|我們正在規劃夏季特賣的宣傳活動。
promotion|Congratulations on your promotion!|恭喜你升遷！|The promotion ends this Sunday.|促銷活動這個星期天結束。
launch|The launch has been delayed until July.|上市延到七月。|We launched our website last week.|我們上週推出了網站。
target|We reached our sales target this month.|我們這個月達成了業績目標。|The ad targets college students.|這則廣告以大學生為對象。
survey|Please take a few minutes to complete the survey.|請花幾分鐘填寫問卷。|The survey shows that customers want faster delivery.|調查顯示顧客希望更快到貨。
consumer|Consumer spending rose last month.|上個月消費支出增加了。|The new law protects consumers.|新法保護消費者。
brand|We are launching a new brand of coffee.|我們要推出新的咖啡品牌。|Customers trust well-known brands.|顧客信任知名品牌。
demand|The factory cannot keep up with demand.|工廠趕不上需求。|There is a high demand for nurses.|護理師的需求很高。
competitor|Our prices are lower than our competitors'.|我們的價格比競爭對手低。|The company was bought by a competitor.|公司被競爭對手收購了。
strategy|The new strategy helped increase sales.|新策略幫助提升了業績。|Let's discuss our strategy for next year.|來討論明年的策略吧。

# 綠色：財務
budget|The project was finished on time and under budget.|專案準時完成，而且沒超出預算。|What is the budget for the event?|這次活動的預算是多少？
expense|Please keep your receipts for all business expenses.|所有出差費用請保留收據。|Rent is our biggest expense.|房租是我們最大的開支。
invoice|The invoice is due in thirty days.|請款單三十天內到期。|I haven't received the invoice yet.|我還沒收到請款單。
revenue|Online sales now make up half of our revenue.|線上銷售現在占我們營收的一半。|The company's revenue fell last quarter.|公司上一季營收下滑。
profit|Profits rose by five percent.|利潤成長了百分之五。|The shop is not making a profit yet.|這家店還沒賺錢。
estimate|The repair will cost an estimated two hundred dollars.|維修費估計要兩百美元。|Please send us a cost estimate by Monday.|請在星期一前寄給我們費用估價。
reimburse|You will be reimbursed for travel costs.|你的差旅費會給你報銷。|Keep your receipts so we can reimburse you.|請保留收據，我們才能幫你報銷。
deposit|I deposited the check at the bank.|我把支票存進銀行了。|The deposit will be returned when you check out.|退房時會退還押金。
quarter|Profits were higher than expected this quarter.|這一季的利潤比預期高。|The report covers the first quarter of the year.|這份報告涵蓋今年第一季。
afford|I can't afford to buy a car right now.|我現在買不起車。|Can we afford to hire another person?|我們負擔得起再請一個人嗎？
loan|He took out a loan to start his business.|他貸款創業。|The loan must be paid back within five years.|這筆貸款必須在五年內還清。
figure|These figures are from last year.|這些數字是去年的。|Please check the figures in the table.|請核對表格裡的數字。

# 藍色：合約與談判
negotiate|We are still negotiating the price.|我們還在談價格。|She is good at negotiating with clients.|她很擅長和客戶談判。
terms|We agreed on the terms of payment.|我們談妥了付款條件。|The terms of the contract are clear.|合約的條款很清楚。
agreement|We reached an agreement after long talks.|經過長時間協商，我們達成了協議。|The agreement will last for three years.|這份協議為期三年。
clause|Please read the cancellation clause carefully.|請仔細閱讀取消條款。|We added a new clause to the contract.|我們在合約中加了一條新條文。
renew|I need to renew my passport.|我需要換新護照。|The lease will be renewed automatically.|租約會自動續約。
expire|My credit card expires next month.|我的信用卡下個月到期。|The offer expires on Friday.|這個優惠星期五截止。
obligation|You are under no obligation to buy anything.|您沒有購買任何東西的義務。|Employers have an obligation to keep workers safe.|雇主有義務保障員工安全。
proposal|Please submit your proposal by the end of the month.|請在月底前提交提案。|The client rejected our first proposal.|客戶拒絕了我們的第一個提案。
compromise|We need to find a compromise.|我們需要找到折衷辦法。|Neither side was willing to compromise.|雙方都不願意妥協。
binding|The contract is not binding until both sides sign it.|合約要雙方都簽了才有約束力。|The decision of the judges is final and binding.|評審的決定是最終決定，具有約束力。
signature|Please put your signature here.|請在這裡簽名。|The document is not valid without a signature.|這份文件沒有簽名就無效。

# 藍色：製造與物流
manufacture|These shoes are manufactured in Vietnam.|這些鞋子是在越南製造的。|The company manufactures parts for airplanes.|這家公司製造飛機零件。
assemble|The desk is easy to assemble.|這張書桌很容易組裝。|The cars are assembled in Mexico.|這些汽車在墨西哥組裝。
facility|The hotel has excellent sports facilities.|飯店有很棒的運動設施。|The company opened a new research facility.|公司啟用了新的研究設施。
warehouse|The warehouse is full.|倉庫已經滿了。|Orders are shipped from our warehouse in Kaohsiung.|訂單從我們在高雄的倉庫出貨。
inventory|We are running low on inventory.|我們的庫存快不夠了。|The store is closed today for inventory.|店裡今天盤點休息。
shipment|The shipment arrived this morning.|貨物今天早上到了。|We will send you a tracking number for your shipment.|我們會寄給您貨件的追蹤號碼。
distribute|Please distribute these handouts to everyone.|請把這些講義發給大家。|The food was distributed to families in need.|食物分發給了有需要的家庭。
capacity|The hall has a capacity of five hundred people.|這個大廳可容納五百人。|We plan to increase our production capacity.|我們打算提高產能。
defect|The product was returned because of a defect.|產品因為瑕疵被退回。|All defects must be reported to the manager.|所有瑕疵都必須回報給經理。
inspect|The building is inspected once a year.|這棟大樓每年檢查一次。|Please inspect the goods when they arrive.|貨到時請檢查。
output|We need to increase output by ten percent.|我們必須把產量提高百分之十。|The new machine doubled our output.|新機器讓產量翻倍。

# 藍色：出差與展會
itinerary|I'll email you the itinerary tonight.|我今晚把行程表寄給你。|There is a change in your travel itinerary.|你的旅遊行程有變動。
accommodation|The price includes accommodation and meals.|價格包含住宿和餐點。|We are looking for cheap accommodation near the station.|我們在找車站附近便宜的住宿。
venue|The wedding venue is beautiful.|婚禮場地很漂亮。|We need a bigger venue for the concert.|演唱會需要更大的場地。
exhibition|The art exhibition runs until May.|美術展覽展到五月。|More than ten thousand people visited the exhibition.|超過一萬人參觀了這次展覽。
booth|Our booth is number 25.|我們的攤位是 25 號。|We set up the booth the day before the fair.|我們在展覽前一天布置好攤位。
registration|Registration starts at eight thirty.|報到從八點半開始。|The registration fee is fifty dollars.|報名費是五十美元。
keynote|The keynote speaker is a famous scientist.|主講人是一位知名科學家。|The keynote address will begin at nine.|主題演講九點開始。
delegate|Each country sent three delegates.|每個國家派了三名代表。|The delegates will stay at the Grand Hotel.|代表們將下榻格蘭飯店。
convention|The convention attracts thousands of visitors every year.|這場大會每年吸引數千名訪客。|She is speaking at a medical convention in Osaka.|她將在大阪的醫學大會上演講。

# 金色單字庫：高階動詞 ①～③
abide by|Visitors must abide by the museum's photo policy.|參觀者必須遵守博物館的拍照規定。
adjourn|The judge adjourned the hearing until Monday.|法官將聽證會延到星期一。
amass|The museum has amassed a huge collection of rare coins.|博物館收藏了大量稀有錢幣。
append|A list of references is appended to the report.|報告後面附上了參考資料清單。
articulate|He found it hard to articulate his feelings.|他很難清楚說出自己的感受。
ascertain|The police are trying to ascertain what happened.|警方正在查明事情的經過。
attest|Thousands of happy customers can attest to the product's quality.|數千名滿意的顧客可以證明這項產品的品質。
augment|The company hired temporary staff to augment its workforce.|公司聘請臨時員工來擴充人力。
avert|The pilot managed to avert a collision.|機長成功避免了一場碰撞。
bestow|The university bestowed an honorary degree on her.|大學授予她榮譽學位。
capitalize on|Small shops can capitalize on online sales.|小商店可以趁著網路銷售的機會獲利。
cater to|The new café aims to cater to young families.|這家新咖啡廳的目標是滿足年輕家庭的需求。
coincide|My birthday coincides with the national holiday this year.|今年我的生日剛好碰上國定假日。
commemorate|A ceremony was held to commemorate the victims.|舉行了紀念罹難者的儀式。
commend|The mayor commended the firefighters for their bravery.|市長表揚了消防員的英勇。
compel|Rising costs compelled the factory to raise prices.|成本上升迫使工廠漲價。
concede|The candidate conceded defeat late last night.|那位候選人昨晚深夜承認敗選。
concur|Most experts concur that the economy will recover.|大多數專家都同意經濟會復甦。
condense|The editor condensed the article to fit the page.|編輯把文章濃縮到放得進版面。
confer|The committee conferred for an hour before voting.|委員會在投票前商議了一個小時。
conform|The building does not conform to local fire codes.|那棟建築不符合當地的消防法規。
corroborate|Two witnesses corroborated his story.|兩名證人證實了他的說法。
culminate|Years of research culminated in a major discovery.|多年的研究最後促成了重大發現。
defer|The board decided to defer the decision until next quarter.|董事會決定把決議延到下一季。
delineate|The map clearly delineates the park's boundaries.|地圖清楚劃出了公園的邊界。
deplete|Overfishing has depleted fish stocks in the area.|過度捕撈讓這一帶的魚群數量枯竭。
deter|Security cameras help deter theft.|監視器有助於嚇阻竊盜。
devise|Engineers devised a way to recycle the waste.|工程師想出了回收廢料的方法。
disburse|The grant will be disbursed in three installments.|補助款將分三期撥付。
discern|She could discern a note of anger in his voice.|她聽得出他語氣中帶著怒意。
disseminate|Social media helps disseminate information quickly.|社群媒體能讓資訊快速傳播。
dissuade|Nothing could dissuade her from traveling alone.|沒有什麼能勸阻她獨自旅行。
embark on|After graduation, he will embark on a career in law.|畢業後，他將展開法律方面的職涯。
encompass|The new district will encompass three villages.|新的行政區將涵蓋三個村莊。
endeavor|The hotel endeavors to make every guest feel welcome.|飯店努力讓每位客人都感到賓至如歸。
entail|Moving abroad entails a lot of planning.|搬到國外需要做很多規劃。
envision|The architect envisioned a building full of natural light.|建築師構想了一棟充滿自然光的建築。
exacerbate|Stress can exacerbate health problems.|壓力可能使健康問題惡化。
forfeit|The team forfeited the game because two players were missing.|球隊因為少了兩名球員而棄權輸掉比賽。
fortify|The city fortified its sea walls before the typhoon.|城市在颱風來襲前加固了海堤。
gauge|It's difficult to gauge how the market will react.|很難評估市場會有什麼反應。
hamper|A lack of funding has hampered the project.|資金不足阻礙了這項計畫。
harness|Farmers harness wind power to pump water.|農民利用風力抽水。
heed|Had they heeded the advice, they would have avoided the loss.|要是他們當初聽從建議，就能避免損失。
impede|Poor communication can impede teamwork.|溝通不良會妨礙團隊合作。
induce|The ad campaign induced many people to try the product.|廣告活動吸引了很多人試用這項產品。
inhibit|Fear of failure can inhibit creativity.|害怕失敗會抑制創造力。
intervene|The central bank intervened to stabilize the currency.|中央銀行介入以穩定匯率。
jeopardize|Don't let one mistake jeopardize your career.|別讓一次失誤危及你的職涯。
mandate|The new rules mandate that all drivers carry insurance.|新規定要求所有駕駛人都必須投保。
merit|Her work merits special recognition.|她的工作表現值得特別表揚。
mobilize|The city mobilized emergency teams after the flood.|洪水過後，市政府動員了緊急救援隊。
necessitate|The growth in orders necessitated a second factory.|訂單成長使得第二座工廠勢在必行。
offset|The company planted trees to offset its carbon emissions.|公司種樹來抵銷碳排放。
outweigh|For many people, the convenience outweighs the cost.|對很多人來說，方便比費用更重要。
overrule|The judge overruled the lawyer's objection.|法官駁回了律師的異議。
preclude|His injury precluded him from playing in the final.|他的傷讓他無法參加決賽。
prescribe|The law prescribes strict penalties for fraud.|法律對詐欺訂有嚴格的罰則。
prolong|Proper care can prolong the life of your shoes.|妥善保養可以延長鞋子的壽命。
quantify|The survey tried to quantify customer satisfaction.|這份調查試圖把顧客滿意度量化。
ratify|The union members voted to ratify the new contract.|工會成員投票批准了新合約。
rectify|The airline promised to rectify the booking error.|航空公司承諾更正訂位錯誤。
refurbish|They plan to refurbish the old theater and reopen it.|他們打算翻新老戲院並重新開幕。
reiterate|The CEO reiterated that no jobs would be cut.|執行長重申不會裁員。
relinquish|She refused to relinquish her seat on the board.|她拒絕讓出董事會的席位。
remedy|The new software should remedy the problem.|新軟體應該能解決這個問題。
replenish|The store replenishes its shelves every morning.|那家店每天早上補貨上架。
rescind|The city council voted to rescind the new parking fee.|市議會投票撤銷了新的停車費。
revamp|The airline revamped its loyalty program.|航空公司全面改造了會員計畫。
revitalize|The festival helped revitalize the town's economy.|這個節慶幫助小鎮的經濟重新活絡。
stipulate|The rules stipulate that bags must be checked at the entrance.|規定載明包包必須在入口處檢查。
subside|The pain should subside within a few hours.|疼痛應該幾小時內就會減輕。
supersede|The new law will supersede the old regulations.|新法將取代舊的規定。
suspend|The player was suspended for three games.|那名球員被禁賽三場。
underscore|The accident underscores the importance of safety checks.|這起事故凸顯了安全檢查的重要性。

# 金色單字庫：高階形容詞 ①～③
abundant|Fresh seafood is abundant in this coastal town.|這座海邊小鎮盛產新鮮海鮮。
adverse|Adverse weather forced the airline to cancel several flights.|惡劣的天候迫使航空公司取消了好幾個航班。
affluent|The new store targets affluent customers who value quality.|這家新店鎖定重視品質的富裕顧客。
ambiguous|The contract contains an ambiguous clause about overtime pay.|這份合約裡有一條關於加班費、語意不清的條款。
arbitrary|The deadline was set on an arbitrary date without asking the team.|截止日期是沒問過團隊就隨便訂的。
auxiliary|Several auxiliary staff were hired to help during the busy season.|旺季期間聘了幾位輔助人員來幫忙。
candid|To be candid, I don't think the proposal will be approved.|坦白說，我不認為這個提案會通過。
coherent|The company needs a coherent strategy for overseas expansion.|公司需要一套有條理的海外擴展策略。
collective|The event succeeded thanks to the collective effort of all the volunteers.|這場活動能成功，要歸功於全體志工的共同努力。
commensurate|The reward should be commensurate with the risk involved.|報酬應該和承擔的風險相稱。
compelling|The documentary tells a compelling story about life in the Arctic.|這部紀錄片講述了一個關於北極生活、引人入勝的故事。
complacent|Drivers can become complacent on roads they know well.|駕駛在熟悉的路上容易自以為是、鬆懈大意。
concise|The manual gives concise instructions for setting up the printer.|說明書提供了簡潔的印表機安裝步驟。
conducive|An open office layout is conducive to teamwork.|開放式的辦公室格局有助於團隊合作。
conscientious|Conscientious employees check their work carefully before submitting it.|認真負責的員工交件前會仔細檢查。
contemporary|The novel paints a vivid picture of contemporary life in Tokyo.|這本小說生動描繪了東京的當代生活。
contingent|Your job offer is contingent upon a successful background check.|你的錄取要等背景調查通過才算確定。
cordial|Relations between the two companies have remained cordial despite the dispute.|儘管有過糾紛，兩家公司的關係依然融洽。
cumulative|Your final grade is based on the cumulative scores of all assignments.|你的最終成績是根據所有作業的累計分數計算的。
detrimental|Constant interruptions can be detrimental to productivity.|一再被打斷可能會損害工作效率。
diligent|Thanks to diligent research, the team found the cause of the error.|多虧了勤奮的研究，團隊找出了錯誤的原因。
discreet|The hotel staff are known for their discreet and professional service.|這家飯店的員工以低調又專業的服務著稱。
eloquent|He is an eloquent speaker who can make any topic interesting.|他口才很好，什麼話題都能講得生動有趣。
exemplary|The nurse received an award for her exemplary care of patients.|那位護理師照顧病人堪稱模範，因而獲獎。
explicit|The manager was explicit about what she expected from the team.|經理把她對團隊的期望說得很明確。
exquisite|The restaurant is famous for its exquisite desserts.|這家餐廳以精緻的甜點聞名。
fiscal|Our fiscal year begins on April 1.|我們的會計年度從四月一日開始。
formidable|Building the bridge in a single year was a formidable task.|要在一年內蓋好那座橋，是一項艱鉅的任務。
impartial|An impartial committee will review all complaints.|一個公正的委員會將審查所有申訴。
imminent|Employees were told that layoffs were imminent.|員工們被告知裁員即將展開。
incidental|The hotel asks for a deposit to cover incidental charges such as room service.|飯店會收取押金，用來支付客房服務等雜項費用。
indispensable|A good dictionary is indispensable for translators.|一本好辭典對譯者來說不可或缺。
inherent|The plan has an inherent flaw that no one noticed.|這個計畫有一個沒人注意到的先天缺陷。
intricate|The tax system is too intricate for most people to understand.|稅制太複雜了，多數人都看不懂。
lenient|Some teachers are lenient about late homework.|有些老師對遲交作業比較寬容。
marginal|The new software made only a marginal difference to our speed.|新軟體對我們的速度只有些微的改善。
negligent|The hospital was sued for negligent care.|那家醫院因照護疏失被告。
nominal|He is the nominal head of the company, but his son makes the decisions.|他名義上是公司的負責人，實際上做決定的是他兒子。
obligatory|Safety helmets are obligatory on the construction site.|在工地一定要戴安全帽。
optimal|We are looking for the optimal location for the new branch.|我們正在為新分店尋找最佳地點。
paramount|Customer privacy is paramount in everything we do.|在我們所做的一切中，顧客隱私是最重要的。
pivotal|The meeting was a pivotal moment in the negotiations.|那場會議是談判中的關鍵時刻。
plausible|The detective considered every plausible explanation.|偵探考慮了每一種說得通的解釋。
pragmatic|She is a pragmatic manager who focuses on what works.|她是個務實的主管，重視實際有效的做法。
precarious|The ladder looked precarious, so I held it for him.|梯子看起來搖搖晃晃的，所以我幫他扶著。
predominant|Price is the predominant factor when customers choose a phone plan.|價格是顧客選擇手機方案時的主要考量。
proactive|Be proactive and raise concerns before problems arise.|要主動積極，在問題發生前就提出疑慮。
proficient|Applicants must be proficient in spreadsheet software.|應徵者必須熟練使用試算表軟體。
prolific|The studio has been prolific, releasing four games this year.|這家工作室產量驚人，今年推出了四款遊戲。
prudent|A prudent investor spreads money across different assets.|精明的投資人會把資金分散到不同的資產上。
reciprocal|The two libraries have a reciprocal arrangement for borrowing books.|這兩間圖書館有互相借書的協議。
reputable|She graduated from a reputable university in Boston.|她畢業於波士頓一所頗有名望的大學。
resilient|Children are often more resilient than adults think.|孩子往往比大人想的更有韌性。
sporadic|We have had sporadic problems with the internet connection all week.|這一整週網路連線斷斷續續出問題。
stagnant|Mosquitoes breed in stagnant water.|蚊子會在積水中孳生。
stationary|Riding a stationary bike is a good way to exercise indoors.|騎健身腳踏車是在室內運動的好方法。
stellar|The sales team delivered a stellar performance this quarter.|業務團隊這一季的表現非常出色。
strenuous|Despite strenuous efforts, they could not finish on time.|儘管拚命努力，他們還是沒能準時完成。
succinct|Her reply was polite and succinct.|她的回覆有禮貌又簡明扼要。
superfluous|The extra meeting felt superfluous since we had already made a decision.|既然已經做好決定了，多開那場會就顯得多餘。
susceptible|This type of plant is highly susceptible to frost.|這種植物非常容易受到霜害。
tangible|Land and buildings are tangible assets.|土地和建築物屬於有形資產。
tedious|The meeting was long and tedious.|那場會議冗長又乏味。
transparent|The bottles are made of transparent plastic.|這些瓶子是用透明塑膠做的。
unforeseen|Set aside some money for unforeseen expenses.|預留一些錢應付意料之外的開銷。
unparalleled|The company has enjoyed unparalleled success in Asia.|這家公司在亞洲取得了空前的成功。
unwavering|She showed unwavering dedication to her patients.|她對病人始終盡心盡力。
vigilant|Parents should be vigilant about what their children do online.|家長應該留意孩子在網路上做些什麼。
volatile|Fuel prices have been highly volatile this year.|今年燃料價格波動很大。
worthwhile|It is worthwhile to compare prices before you buy.|買東西前先比價是值得的。
alternate|She visits her parents on alternate weekends.|她每隔一個週末去看父母。
collaborative|The two universities launched a collaborative research project.|兩所大學展開了一項合作研究計畫。
conclusive|The test results were not conclusive, so the doctor ordered more tests.|檢查結果無法確診，所以醫生安排了更多檢查。
dormant|The volcano has been dormant for centuries.|這座火山已經休眠了好幾百年。
decent|Everyone deserves a decent wage.|每個人都應該拿到像樣的薪水。

# 同一個拼法還有別的意思的字：自己寫足三句，才不會從其他句子找到別的意思
deliver|The store will deliver your sofa on Monday.|店家星期一會把沙發送到府上。
party|The other party has not signed yet.|另一方還沒有簽名。
attendee|Attendees must wear their name badges.|與會者必須配戴名牌。|We expect about two hundred attendees.|我們預計有兩百位與會者。
hearing|The doctor tested my hearing.|醫生檢查了我的聽力。|Loud music can damage your hearing.|太大聲的音樂會損害聽力。
shape|The cookies are in the shape of a star.|這些餅乾是星星的形狀。|Draw three different shapes.|畫出三個不同的形狀。
wire|The wire is thin but strong.|這條金屬線很細，但是很牢固。|He cut the red wire.|他剪斷了紅色的電線。
minutes|Please send the minutes to everyone.|請把會議紀錄寄給大家。|The minutes are attached to the email.|會議紀錄附在電子郵件裡。
line|All our lines are busy now.|我們目前所有線路都在忙線中。|Please stay on the line.|請不要掛斷電話，稍等一下。
lead|Who will lead the discussion?|誰要主持討論？|He leads a team of twelve engineers.|他帶領一個十二位工程師的團隊。
gate|Boarding begins at gate five.|五號登機門開始登機。|Where is gate twenty?|二十號登機門在哪裡？
level|This course is for beginner level students.|這門課適合初級程度的學生。|The two players are at the same level.|這兩位選手的水平差不多。
advance|The soldiers advanced slowly.|士兵們緩緩前進。|The company gave her an advance on her salary.|公司預付了一部分薪水給她。
determined|We are determined to finish on time.|我們下定決心要準時完成。|He had a determined look on his face.|他臉上露出堅決的神情。
`;
