// One block per travel task. Columns: listening cue, main line, alternate line,
// two possible learner replies, and the intention of each reply.
const travelScripts=`
#1.1
选择房型|What kind of room do you need?|Would you prefer a double or a twin?|A twin room with two beds, please.|双床房|A double room for two, please.|双人床房
核对日期|What dates are you booking for?|When will you arrive and leave?|From June tenth to June thirteenth.|六月十日至十三日|Three nights starting July first.|七月一日起住三晚
确认房价|The rate is ninety euros per night.|It comes to ninety euros a night.|Does that include taxes and breakfast?|确认费用包含项|Could you email me the total price?|索取总价确认
#1.2
选择体验|Which activity would you like to book?|Are you interested in the tour or the workshop?|Two tickets for the walking tour, please.|订步行导览|Is there space in the cooking workshop?|问体验课名额
选择时段|We have spaces at ten and two.|Would morning or afternoon suit you?|Ten in the morning works for us.|选上午十点|Could we join the two o'clock group?|选下午两点
确认凭证|Shall I send the booking confirmation by email?|Where should I send your tickets?|Yes, please. Where do we meet?|确认集合点|Can I show the tickets on my phone?|确认电子票
#1.3
查找订单|Do you have your booking reference?|What name is the reservation under?|Here is my confirmation number.|出示订单号|It is under Lee for Saturday.|按姓名日期查询
变更计划|Would you like to change or cancel it?|What would you like to do with the reservation?|Could I move it to next Monday?|更改日期|I need to cancel the booking.|取消预订
核对费用|Would you like me to check the cancellation terms?|Shall I check whether a fee applies?|How much would be refunded?|问退款金额|Please confirm the fee before making any changes.|先确认费用
#2.1
核对航班|Where are you flying today?|What is your destination?|I am flying to Lisbon on flight 204.|报航班和目的地|Here is my passport and booking reference.|出示预订信息
选座托运|Do you have any bags to check?|Are you checking any luggage today?|One suitcase. Could I have an aisle seat?|托运一件并选座|Just a carry-on. Is a window seat available?|仅带手提行李
领取登机牌|Would you like a printed boarding pass?|Do you need a paper copy?|Yes, please. What time does boarding start?|要纸质版并问时间|I have the mobile pass. Which gate is it?|用电子版并问登机口
#2.2
安检准备|Please place your belongings in a tray.|Could you put your things in the bin?|Should I take my laptop out here?|问笔记本是否取出|Where should I put my jacket?|问外套放哪里
寻找登机口|Which gate are you looking for?|Can I help you find your gate?|Gate B twelve. Is it on this level?|确认楼层|Has the gate for flight 310 changed?|核对登机口变化
确认登机|May I see your boarding pass?|Can you show me your boarding pass?|Here it is. Is my group boarding now?|确认登机组别|Does boarding close at six fifteen?|确认截止时间
#2.3
询问状态|Your flight has been delayed.|There is a delay to your departure.|Is there a new departure time?|问新时间|Is the flight still operating today?|确认当天是否执飞
打听替代航班|Can I help you rebook?|Would you like to look at other flights?|Is there another flight tonight?|查今晚航班|If this flight is canceled, what are my options?|询问取消后的安排
确认处理结果|I can offer you a seat tomorrow morning.|There is availability on the morning service.|Please confirm the new flight in writing.|索取书面确认|Before I decide, what happens to my checked bag?|问托运行李
#2.4
确定航站楼|Where is your connecting flight going?|What is your onward destination?|I am connecting to Rome. Which terminal do I need?|确认航站楼|Can you check this flight number for me?|按航班号查询
找中转路线|You need to follow the transfer signs.|Look for the signs for connecting flights.|Do I take the shuttle or walk?|问交通方式|Do I need to go through security again here?|确认本次中转流程
核实衔接时间|When does your next flight board?|What boarding time is on your pass?|It boards at three forty. Do I have enough time?|确认时间是否足够|Could you mark the quickest route on this map?|询问最快路线
#2.5
领取行李|Which flight did you arrive on?|What was your incoming flight number?|Flight 218. Which carousel should I use?|寻找转盘|Has the last bag from this flight arrived?|确认是否已出完
报告问题|What happened to your suitcase?|Are you reporting missing or damaged luggage?|My suitcase has not arrived. Here is my claim tag.|报告未到|The handle is broken. May I file a damage report?|报告损坏
留下信息|How can we contact you about the report?|Where are you staying tonight?|Please call this number when you find it.|留下电话|Could I have a reference number to track the case?|索取查询编号
#3.1
说明目的|What brings you here today?|What is the purpose of your trip?|I am here on vacation.|旅游|I am visiting my sister.|探亲
说明住宿|Where will you be staying?|Do you have the address of your accommodation?|At a hotel downtown. Here is the confirmation.|出示酒店订单|At my sister's apartment. Here is the address.|提供亲属地址
说明返程|How long will you be staying?|When are you planning to leave?|Ten days. My return flight is on Friday.|报天数和返程|Until June tenth. Would you like to see my ticket?|报日期并出示机票
#3.2
说明物品|Do you have anything to declare?|Are you carrying any food or medication?|I have some packaged tea. Does it need to be declared?|说明食品并询问|I have my prescription medication with me.|说明处方药
说明包装|Is it in its original packaging?|Can you show me the label?|Yes, the package is still sealed.|说明密封状态|Here is the label and my prescription.|出示标签和处方
配合检查|Could you open your suitcase, please?|May I inspect the contents of your bag?|Of course. The item is in this pocket.|指出物品位置|Do you mean my carry-on or my checked bag?|确认检查哪件
#4.1
告知目的地|Where would you like to go?|Where can I take you?|The Central Hotel on Park Road, please.|报酒店及街名|Could you take me to this address?|出示地址
确认路线|Would you like to take the toll road?|Do you have a preferred route?|How much time would the toll road save?|询问节省时间|Please take the route without tolls.|选无过路费路线
确认车费|That will be twenty-four euros.|The fare comes to twenty-four euros.|Does that include the toll?|核对过路费|May I pay by card and get a receipt?|刷卡并索取收据
#4.2
确认上车点|Where are you waiting?|Which pickup zone are you in?|I am by Door Four on the arrivals level.|报门号和楼层|The app shows Zone C. Is that right?|核对定位
核对车辆|Can you see my car?|Do you see the blue car by the sign?|Could you confirm the license plate?|核对车牌|I see two blue cars. Which one is yours?|辨认车辆
核对订单|What name is the ride under?|Can we confirm the booking?|It is under Lee. What is the destination in your app?|核对订单目的地|Could you confirm the driver's name first?|先核对司机信息
#4.3
查线路方向|Which stop are you trying to reach?|Where are you headed?|Does this bus go to the museum?|询问线路|Is this the right direction for City Hall?|问行车方向
购买车票|How would you like to pay your fare?|Do you have a bus pass?|Can I tap my card here?|询问刷卡|One adult ticket, please.|购买单程票
确认下车站|Do you know where to get off?|Would you like me to point out your stop?|Could you tell me when we reach Market Street?|请提醒下车|Do I press this button before my stop?|确认如何示意下车
#4.4
购买交通卡|Do you need a single ticket or a travel card?|Would you like a reusable card?|A travel card, please. How do I add credit?|买卡并充值|Just a single ticket to Central Station.|买单程票
确认换乘|Which line are you taking?|Where do you need to change trains?|Where do I change for the green line?|询问换线|Is this platform for trains toward Riverside?|问站台方向
通过闸机|Is your card working at the gate?|Did the reader accept your ticket?|The gate will not open. Could you check my card?|进出闸故障|Do I need to tap out as well?|问是否需要刷出
#4.5
购票|Single or return?|Would you like a one-way ticket?|A return to Oxford for tomorrow, please.|购买往返票|What time is the next direct train?|问直达车
确认站台|Which service are you looking for?|What departure time is on your ticket?|The nine fifteen. Which platform is it?|报发车时间|Has the platform changed?|确认站台变更
找座位|Can I help you find your seat?|Which coach is your seat in?|I am in coach B, seat twelve.|报车厢座号|Is this seat reserved or can I sit here?|确认是否对号入座
#4.6
取车要求|May I see your license and reservation?|Do you have the documents for pickup?|Here they are. Is another document required?|问所需证件|How much is the deposit?|问押金
核对车况|Would you like to inspect the car first?|Have you noticed any existing damage?|There is a scratch on the door. Can you record it?|登记划痕|Could we check the fuel level together?|核对油量
确认还车|When will you return the car?|Do you know the return location?|Where do I leave the keys after hours?|问非营业时间还车|Is there a fee for returning it at the airport?|问异地还车费
#4.7
询问方向|Where are you trying to get to?|What are you looking for?|How do I get to the old town?|询问去老城的路线|Could you point out the station on this map?|请指出车站
核对地标|Can you see the bridge ahead?|Do you see the traffic lights?|Do I turn left before the bridge?|确认转弯位置|Do I cross at the traffic lights?|确认过街地点
估算路程|Are you planning to walk?|Would you prefer public transport?|How long does it take on foot?|问步行时间|Which bus connects with the metro?|问公交地铁换乘
#5.1
核对入住|Do you have a reservation?|What name is your booking under?|I have a reservation under Lee for two nights.|报姓名及晚数|Here is my confirmation. Is the room ready?|出示订单
核实房型|You booked a double room, correct?|Can we confirm the room type?|I requested twin beds. Could you check?|纠正床型|Yes. Does the room face the courtyard?|确认朝向
退房核账|Are you ready to check out?|Would you like to see your final bill?|Yes. Could you explain this charge?|核对费用|May I have an itemized receipt?|索取明细收据
#5.2
早餐安排|Would you like information about breakfast?|Do you have breakfast included?|What time does breakfast start?|询问时间|Which floor is the breakfast room on?|询问地点
连接网络|Do you need the Wi-Fi details?|Can I help you connect to the network?|What is the network name and password?|问网络名称密码|The login page will not load. Could you help?|连接故障
酒店设施|Which facility are you looking for?|How can I help with the hotel facilities?|Is the gym open in the evening?|问开放时间|Is there a guest laundry I can use?|询问自助洗衣
#5.3
提出需求|What do you need for your room?|How can housekeeping help?|Could we have two clean towels?|补充毛巾|Could someone clean the room this afternoon?|预约清洁
说明故障|What seems to be the problem?|Can you describe the issue in the room?|The air conditioning is not working.|说明空调故障|There is a loud noise outside my window.|说明噪音
协商解决|Would you like us to send someone up?|Would another room work for you?|Could someone check it before six?|约维修时间|Could we move to a quieter room?|请求换房
#5.4
提前入住|What time will you be arriving?|Do you need early check-in?|We arrive at noon. Is early check-in possible?|询问提前入住|If the room is not ready, can we leave our bags?|询问替代安排
寄存行李|How many bags are you leaving?|When will you collect your luggage?|Two bags until five. May I have a claim ticket?|确认件数和取件凭证|Can we collect them after dinner?|问取件时间
延迟退房|How late would you like to stay?|Are you asking for a late checkout?|Would two o'clock be possible?|提出时间|Is there an extra charge for another hour?|询问延时费
#6.2
入座与菜单|Can I get you settled in?|Would you like to see the menu?|Could we have two menus, please?|索取菜单|Could we sit by the window?|提出座位偏好
饮料与前菜|Can I start you off with a drink?|Would you like a starter first?|Still water and a salad to share, please.|点饮料和前菜|Just water for now. We need another minute.|先要水再看菜单
用餐需求|Is there anything else you need?|Can I bring anything for the table?|Could we have another fork?|要餐具|Could you bring a plate for sharing?|要分餐盘
#6.3
餐厅预订|What day would you like to book?|When would you like to come in?|Do you have a table on Friday evening?|问周五空位|Could I book for tomorrow at seven?|给出具体时间
人数与姓名|How many people is it for?|How many will be in your party?|Four people, under Lee.|报人数和姓名|Two adults and one child, please.|说明家庭人数
现场等位|Would you like to join the waiting list?|Can I put your name down?|How long is the wait for two?|问预计时长|Could you text me when the table is ready?|约定提醒方式
#6.4
询问推荐|What sort of dish do you like?|Would you like a recommendation?|What local dish would you recommend?|请推荐当地菜|Is there something mild and not too spicy?|说明口味偏好
核实配料|Do you have any dietary requirements?|Are there any ingredients you avoid?|I have a peanut allergy. Could you check with the kitchen?|说明过敏并请确认|Does this sauce contain dairy?|询问奶制品
确定菜品|Have you decided what to order?|What would you like for your main course?|The grilled fish with rice, please.|选主菜和配餐|Could I have the sauce on the side?|酱汁另放
#6.5
索取账单|Are you ready for the bill?|Can I bring you the check?|Yes, the bill please.|要账单|Could we see an itemized bill?|要明细
分账|Together or separately?|Would you like to split the bill?|Can we split it equally between three cards?|三张卡平分|Can I pay just for my own meal?|按各自消费付款
付款与小费|How would you like to pay?|Will that be cash or card?|By card. Is service already included?|问是否已含服务费|Can I leave a tip in cash?|询问现金小费
#7.1
找商品|What are you looking for today?|Can I help you find something?|Where can I find travel adapters?|询问商品位置|Do you sell portable chargers?|询问是否有售
确认库存|Which model do you need?|What specifications are you after?|Do you have this model in stock?|查库存|Will this work with my phone?|确认兼容性
价格与功能|Would you like to compare the two?|Can I show you how it works?|What is the price difference?|比较价格|Could you show me how to use it?|请求演示
#7.2
选择尺码|What size are you looking for?|Which size would you like to try?|Could I try a medium?|试中号|Do you have these shoes in a size eight?|问鞋码
试穿|How does it fit?|Is the size comfortable?|It is too tight. Could I try a larger size?|换大一号|The fit is good. Is it available in blue?|问其他颜色
确定购买|Would you like to take this one?|Have you decided on a pair?|I will take the blue one.|确定所选颜色|Could I try the other pair once more?|再试另一双
#7.3
支付方式|Cash or card today?|How would you like to pay for these?|Can I pay by contactless card?|问非接触支付|I will pay in cash.|现金付款
购物袋与收据|Would you like a bag or a receipt?|Do you need a shopping bag?|Just the receipt, please.|只要收据|A bag as well, please. Is there a charge?|要袋并问费用
询问退税|Do you need information about tax refunds?|Would you like to ask about tax-free shopping?|Is this purchase eligible for a tax refund here?|询问本次是否符合条件|Which documents would I need?|询问所需材料
#8.1
购买门票|How many tickets would you like?|Are you buying tickets for today?|Two adult tickets, please.|购买成人票|Is there a family ticket?|问家庭票
预约时段|Which entry slot would you prefer?|What time would you like to enter?|Is the eleven thirty slot available?|选入场时间|Can we enter later if we miss our slot?|问错过时段的安排
核验订单|Can I scan your ticket?|May I see your booking confirmation?|Here is the code on my phone.|出示电子码|My code will not scan. Can you check my booking?|电子票无法识别
#8.2
开放时间|What would you like to know about the museum?|Are you planning your visit for today?|What time is the last admission?|问最迟入场|Is the gallery open on Mondays?|问特定日期
游览路线|How much time do you have?|Would you like a suggested route?|We have an hour. What should we see first?|按时间安排参观|Which route avoids the stairs?|问无台阶路线
设施位置|Which facilities do you need?|Can I help you find your way around?|Where are the lockers?|问寄存柜|Is there a restroom near the exit?|问洗手间
#8.3
报到集合|Are you here for the guided tour?|What name is your tour booked under?|Yes, two people under Lee.|报到核名|Is this the meeting point for the day trip?|确认集合点
听懂安排|We meet back here at a quarter past three.|Please be back at this spot by three fifteen.|So we need to return by three fifteen, right?|复述集合时间|Could you mark the meeting point on the map?|标出位置
向导游提问|Any questions before we set off?|Is there anything you want to check?|How long is the next stop?|问停留时长|How can we reach you if we get separated?|问走散后如何联系
#9.1
请求重复|Did you catch that?|Would you like me to say that again?|Could you repeat the last part, please?|请重复最后一段|Could you speak a little more slowly?|请放慢速度
换种表达|Which part was unclear?|Would it help if I explained it another way?|Could you say that in simpler words?|请用简单表达|Could you write the address down?|请求写下地址
核对信息|Shall we check the details together?|Would you like to confirm the time and price?|Did you say fifteen or fifty?|区分易混数字|So it is ten euros at gate four, correct?|复述金额和地点
#9.2
描述不适|How can I help you today?|What symptoms are you having?|I have a sore throat and a cough.|描述喉咙痛和咳嗽|I have a headache. May I speak to the pharmacist?|请药师协助
提供背景|How long have you felt this way?|When did the symptoms start?|Since yesterday morning.|说明开始时间|For two days. I also take this prescription medicine.|说明持续时间及用药
确认用法|What would you like to know about this medicine?|Do you have questions about the label?|What is it for and how should I take it?|询问用途与服用方法|Could you write down the instructions and warnings?|请写下用法和注意事项
#9.3
报告遗失|What have you lost?|What item are you looking for?|I think I left my wallet on the bus.|说明遗失物品和地点|Has anyone handed in a phone?|询问是否有人捡到
描述与定位|Where did you last see it?|Can you describe it for me?|It is a black wallet with a silver zip.|描述特征|I last saw it at the ticket counter.|说明最后出现的位置
寻求后续帮助|How can we reach you if it turns up?|Would you like to leave your contact details?|Here is my email. Is there a report number?|留联系方式并索取编号|My phone is missing. Could you help me call my hotel?|请求临时联络帮助
`.trim();
// Additional natural prompts, Chinese meaning, and three words to study per turn.
const travelAids=`
1.1
您需要什么房型？|How many beds will you need?|What room type would suit you?|twin double beds
您预订哪几天？|What is your check-in date?|How many nights will you be here?|dates nights arrive
每晚九十欧元。|It is ninety euros per night.|The nightly rate is ninety euros.|rate taxes total
1.2
想预订哪种活动？|Which experience interests you?|Have you picked an activity?|activity workshop tickets
上午十点和下午两点有位。|We have a morning slot at ten.|There are still places at two today.|spaces morning group
要我把预订确认发到邮箱吗？|Would you like an email confirmation?|Can I email the tickets to you?|confirmation email meet
1.3
有预订编号吗？|Can you give me the confirmation number?|Could I see your original booking?|reference confirmation reservation
您要更改还是取消？|Do you need different dates?|Are you canceling the entire booking?|change cancel move
要查一下取消条款吗？|Should I look up your refund options?|Can I check what the charge would be?|terms refunded fee
2.1
您今天飞往哪里？|Which flight are you checking in for?|What is your final destination today?|passport flight destination
有行李托运吗？|How many bags are you checking?|Just hand luggage today?|suitcase aisle carry
需要纸质登机牌吗？|Should I print your pass?|Do you already have a mobile boarding pass?|printed boarding gate
2.2
请把随身物品放进托盘。|Use a tray for your belongings, please.|Please put your items in the tray here.|belongings tray laptop
您在找哪个登机口？|Which flight is on your pass?|Do you know your gate number?|gate level changed
可以看一下登机牌吗？|Boarding pass, please.|Could you have your pass ready to scan?|boarding group pass
2.3
您的航班延误了。|The departure has been pushed back.|Your plane will be leaving later than scheduled.|delayed departure operating
需要我帮您改签吗？|Would you like a later service?|Shall I check for another departure?|rebook canceled options
可以安排明早的座位。|There is a seat available tomorrow morning.|I can move you to tomorrow's first flight.|tomorrow checked confirm
2.4
您的转机目的地是哪里？|Where are you flying next?|Which city is your next flight to?|connecting terminal onward
请跟着中转标识走。|Follow the transfer arrows, please.|Look for the connections sign up ahead.|transfer shuttle security
下一程什么时候登机？|How long do you have until boarding?|What time do you need to be at the gate?|boards quickest map
2.5
您乘哪班飞机到达？|Where did you fly in from?|Which flight were you on?|carousel incoming last
您的箱子怎么了？|Did the bag fail to arrive?|Was your suitcase damaged in transit?|damaged handle claim
怎么联系您跟进报告？|Do you have a local contact number?|Where can we deliver your suitcase?|contact reference track
3.1
这次来访的目的是什么？|Why are you visiting?|Are you here for business or leisure?|purpose vacation visiting
您住在哪里？|What address are you staying at?|Have you booked accommodation?|accommodation apartment address
您打算停留多久？|When is your return flight?|How many days are you here for?|return until staying
3.2
您有要申报的物品吗？|Have you brought any food with you?|Are you carrying anything that needs declaring?|declare medication packaged
是原包装吗？|Has the package been opened?|Is the label still on it?|original sealed prescription
请打开您的箱子。|Could you show me what is inside?|Please open the compartment with the item.|inspect pocket suitcase
4.1
您想去哪里？|What is the address?|Where shall I drop you off?|address road hotel
想走收费公路吗？|Do you want to avoid tolls?|Would you prefer the faster toll route?|toll route save
车费是二十四欧元。|Your total fare is twenty-four euros.|That comes to twenty-four altogether.|fare include receipt
4.2
您在哪里等车？|What door are you outside?|Can you describe your pickup spot?|pickup zone level
看得到我的车吗？|Can you see a blue car nearby?|Have you found my vehicle?|license plate blue
订单上是什么名字？|Who is the ride booked for?|Can you confirm the passenger name?|booking destination driver
4.3
您想在哪站下？|Which stop do you want?|What is your destination on this route?|stop direction museum
您要怎样付车费？|Do you want to buy a ticket?|Will you be paying by card?|tap fare adult
您知道在哪下车吗？|Have you found your stop on the map?|Do you need help knowing when to get off?|press button reach
4.4
要单程票还是交通卡？|Do you want a card you can top up?|Is it just one journey today?|reusable credit single
您要坐哪条线？|Do you know your transfer station?|Which line do you need next?|line platform change
卡在闸机处能用吗？|Is the gate giving you trouble?|Did the reader show an error?|gate reader tap
4.5
要单程还是往返？|Do you need a return ticket?|Are you coming back the same day?|return direct tomorrow
您要找哪趟车？|Which train are you taking?|What time is your train due to leave?|platform departure service
要帮您找座位吗？|Which carriage are you in?|What seat is printed on your ticket?|coach reserved seat
4.6
请出示驾照和预订单。|Do you have your license with you?|Can I check your rental booking?|license deposit pickup
想先检查一下车吗？|Shall we check the car together?|Can you see any scratches?|scratch fuel damage
您什么时候还车？|What time is your drop-off?|Will you return it to this branch?|keys return airport
4.7
您想去哪里？|Where do you want to go?|Which place are you trying to find?|station town map
您能看见前面的桥吗？|Do you see the bridge over there?|Can you spot the lights at the crossing?|bridge cross lights
打算步行过去吗？|Would you like walking directions?|Do you want to take a bus instead?|foot connects transport
5.1
您有预订吗？|Have you booked a room with us?|May I have the name on your reservation?|reservation nights ready
您订的是双人床房，对吗？|Do I have your room type right?|Is a double bed what you requested?|twin courtyard double
您准备退房了吗？|Are you leaving us today?|Should I print the bill for your stay?|charge itemized bill
5.2
想了解早餐吗？|Do you need the breakfast times?|Have you found the breakfast room?|breakfast floor start
需要无线网络信息吗？|Do you have the network password?|Are you trying to join the guest network?|network password login
您想用哪项设施？|Are you looking for a particular facility?|Which hotel service do you need?|gym laundry evening
5.3
房间需要什么？|Can we send anything up?|What can I bring to your room?|towels clean housekeeping
具体是什么问题？|What is wrong with the room?|Can you tell me what is not working?|conditioning noise window
要派人上去吗？|Shall I send maintenance?|Would you prefer to move rooms?|quieter move check
5.4
您几点到？|How early do you expect to arrive?|What is your arrival time?|noon early ready
要寄存几件行李？|How many pieces are you storing?|Are these all the bags you want to leave?|collect luggage ticket
您想延迟到几点？|What checkout time would you like?|How much extra time do you need?|late extra hour
6.2
我来帮您安排一下好吗？|Are you comfortable at this table?|May I bring the menus over?|menus sit window
想先喝点什么？|What can I get you to drink?|Would you like anything before your meal?|starter still share
还有什么需要吗？|Is everything okay at your table?|Can I get you anything else?|fork plate sharing
6.3
您想订哪一天？|What date do you have in mind?|Which evening would you prefer?|book Friday seven
请问几位？|A table for how many?|How big is your group?|party adults child
想加入等位名单吗？|Would you like to wait for a table?|Should I add you to the list?|waiting text ready
6.4
您喜欢哪类菜？|What flavors do you enjoy?|Do you want to try something local?|local mild spicy
有什么饮食要求吗？|Any allergies we should know about?|Are there foods you cannot eat?|peanut allergy dairy
想好点什么了吗？|Are you ready to order?|Which main dish will you have?|grilled rice sauce
6.5
现在要账单吗？|Shall I bring the bill over?|Would you like to settle up?|bill check itemized
一起付还是分开付？|Should I split this between you?|Is this all on one bill?|equally separately split
您要怎么付？|Will you be paying by card?|Are you using cash today?|service tip cash
7.1
您在找什么？|Can I point you to a product?|What can I help you find today?|adapters chargers portable
需要哪个型号？|Which version would you like?|Is there a particular size or model you need?|model stock phone
想比较这两款吗？|Would a demonstration help?|Do you want to see the difference?|compare price difference
7.2
想要什么尺码？|What size do you usually wear?|Which size shall I get for you?|medium shoes size
穿起来合适吗？|Is that a good fit?|Do you need another size?|tight larger available
想买这一件吗？|Is this the one you want?|Shall I take that to the register?|pair blue decided
7.3
用现金还是卡？|How are you paying today?|Would you like to tap your card?|contactless cash card
要袋子或收据吗？|Do you want a receipt with that?|Shall I put that in a bag?|receipt bag charge
要了解退税吗？|Are you asking about a tax refund?|Do you need a tax refund form?|refund eligible documents
8.1
您需要几张票？|How many of you are visiting?|Are these tickets for adults or children?|adult family tickets
想预约哪个时段？|Which time slot works for you?|Do you have a preferred entry time?|slot enter later
我可以扫一下票吗？|Can I see your entry code?|Do you have your ticket ready?|scan code booking
8.2
想了解博物馆的哪些信息？|Do you need our opening times?|Are you checking when you can visit?|admission gallery Mondays
您有多少参观时间？|How long are you here for?|Do you need a shorter route?|hour route stairs
您在找什么设施？|Are you looking for the lockers?|Do you need directions inside the museum?|lockers restroom exit
8.3
您是来参加导览的吗？|Are you joining our group today?|Have you booked this guided visit?|guided group meeting
三点一刻在这里集合。|Be back here at three fifteen, please.|Our meeting time is fifteen minutes past three.|quarter spot return
出发前还有问题吗？|Anything you want to ask before we go?|Do you need any details about the next stop?|reach separated stop
9.1
刚才听清了吗？|Was that clear?|Should I repeat that for you?|repeat slowly last
哪部分没听懂？|What would you like me to explain?|Can I put that another way?|simpler words address
我们再核对一下吗？|Can we go over the details once more?|Should we double-check the figures?|fifteen fifty correct
9.2
今天需要什么帮助？|What is bothering you today?|Can you tell me how you feel?|throat cough pharmacist
不舒服多久了？|Did this start today?|How many days have you had the symptoms?|since yesterday prescription
这款药您想了解什么？|Do you understand the instructions?|Would you like me to explain the directions?|label instructions warnings
9.3
您丢了什么？|What is missing?|Can you tell me which item you lost?|wallet missing phone
最后在哪看到的？|When did you last have it?|Does it have any distinctive features?|silver zip counter
找到了怎么联系您？|Can we take a number or email?|Where can we send an update?|contact report email
`.trim();
const travelVariations=Object.fromEntries(`1.1|把原计划改成两间双床房，只住周末两晚。|Could I book two twin rooms for Friday and Saturday nights?
1.2|原先上午的体验满员了，改问三个人能否参加下午场。|Do you have three places on the afternoon tour instead?
1.3|先问改到周一的费用，再决定要不要取消。|How much would it cost to move my booking to Monday instead of canceling?
2.1|这次有两件托运行李，希望靠窗坐。|I have two bags to check. Is a window seat available?
2.2|屏幕显示登机口由 B12 改为 C8，向地勤确认。|Has the gate changed from B twelve to C eight?
2.3|如果今晚没有航班，改问明早最早的一班。|If there is nothing tonight, what is the earliest flight tomorrow?
2.4|只剩三十五分钟，确认坐接驳车是否来得及。|I have thirty-five minutes. Will I make the connection if I take the shuttle?
2.5|这次箱子到了，但有一个轮子坏了。|My suitcase arrived, but one wheel is broken. Where can I report the damage?
3.1|用自己的真实旅行安排替换地点、时长和返程时间；也可采用“五天、周三返程”的设定。|I am here on vacation for five days. My return flight is on Wednesday.
3.2|这次携带的是原包装处方药，请工作人员确认需要出示什么。|I have prescription medicine in its original packaging. Would you like to see the prescription?
4.1|目的地换成中央车站，想避开收费公路。|Central Station, please. Could we take a route without tolls?
4.2|司机在出发层，你在到达层，请核对楼层和门号。|I am on the arrivals level by Door Six. Are you on a different level?
4.3|目的地换成图书馆，请司机告诉你下车站。|Which stop should I get off at for the library?
4.4|从红线换蓝线，问在哪站换、往哪边走。|Where do I change from the red line to the blue line, and which platform do I need?
4.5|站台由三号改为五号，核对是不是同一班十点的火车。|Is the ten o'clock train now leaving from platform five instead of three?
4.6|你准备提前一天还车，问费用会不会变化。|If I return the car a day early, will the total price change?
4.7|现在带着行李箱，想找不用走楼梯的步行路线。|Is there a walking route to the station without stairs? I have a suitcase.
5.1|确认单写的是双床房，但前台说是双人床房。|My confirmation says twin beds. Could you check the room type for me?
5.2|明早六点出门，提前询问能不能带走早餐。|I am leaving at six tomorrow. Is a takeaway breakfast available?
5.3|维修暂时无法安排，改问今晚可否换房。|If it cannot be fixed today, could I move to another room tonight?
5.4|寄存两件行李，晚上八点回来取。|Could we leave two bags here until eight this evening?
6.1|把热拿铁改成燕麦奶冰拿铁，少冰、外带。|Could I have an iced latte with oat milk and less ice, to go?
6.2|想和朋友分享一道前菜，再要两个小盘子。|We would like to share the starter. Could we have two small plates?
6.3|从两位改成四位，能接受比原定晚半小时入座。|Could we change our booking to four people? Half an hour later would be fine.
6.4|同桌有人不吃奶制品，请服务员和厨房核实酱汁。|Could you check with the kitchen whether the sauce contains dairy?
6.5|四个人想分成两张账单，各自刷卡。|Could you make that two separate bills? We would each like to pay by card.
7.1|展示的型号没货，问功能相同但便宜一点的型号。|Do you have a cheaper model with the same features?
7.2|鞋码合适但鞋头太紧，问有没有宽版。|The length is fine, but the toes feel tight. Do you have a wider fit?
7.3|不要购物袋，需要纸质收据，并问能否申请退税。|No bag, thanks. Could I have a printed receipt, and is this purchase eligible for a tax refund?
8.1|两名成人和一名儿童，问有没有下午两点的家庭票。|Is there a family ticket for two adults and one child for the two o'clock slot?
8.2|只剩四十五分钟，希望看主要展品后直接去出口。|I only have forty-five minutes. Which route covers the highlights and ends near the exit?
8.3|没听清集合时间，区分三点一刻和三点五十。|Did you say three fifteen or three fifty for the meeting time?
9.1|担心把十三和三十听反了，请对方写下价格。|Did you say thirteen or thirty? Could you write the price down?
9.2|你已经在服一种药，请药师确认能否与另一种药同用。|I am already taking this medicine. Could you check whether I can take these together?
9.3|把失物改成落在公交车上的蓝色背包，里面有酒店房卡。|I left a blue backpack on the bus. There is a hotel key card inside.`.split('\n').map(line=>{const [id,cue,en]=line.split('|');return [id,{cue,en}]}));
