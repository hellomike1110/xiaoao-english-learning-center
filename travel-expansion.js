// Each exchange starts with a learner task and two ways to ask.
// title | situation | question | staff response | translation | alternative question | staff response | translation | vocabulary
const travelExpansion=`
1.1
查房源|先问周五晚还有没有空房。|Do you have any rooms available this Friday?|We have two twin rooms left.|还剩两间双床房。|Is there a room for two on Friday night?|Yes, we have a double room available.|有一间双人床房。|available twin rooms
确认床型|网页写着 twin，确认能不能分开睡。|Does a twin room have two separate beds?|Yes, it has two single beds.|有两张单人床。|Can we have two beds rather than one double bed?|Yes. I can reserve a twin room for you.|可以给您订双床房。|twin separate beds
问押金|付款前核实现在要付多少。|Do I need to pay a deposit now?|Yes. The deposit is one night's rate.|是的，押金为一晚房费。|Can I pay when I arrive?|This rate requires payment when you book.|这个价格要求预订时付款。|deposit rate payment
问晚到|航班到得晚，确认酒店是否能留房。|Can I check in after midnight?|Yes. Reception is open all night.|可以，前台通宵开放。|Can you note that I will arrive late?|Of course. I have added it to your booking.|当然，已备注到订单。|midnight reception booking
索取确认单|订好后核对邮箱或日期。|Could you send me a written confirmation?|Yes. Please check your email in a few minutes.|可以，请几分钟后查邮箱。|Could you confirm my checkout date in the email?|Yes. It will show both dates.|可以，邮件会列出两个日期。|written confirmation checkout
1.2
询问包含项|选活动前问门票与交通是否包含。|Does the tour include the entrance ticket?|Yes. Transport and admission are included.|包含交通和入场票。|Is lunch included in the price?|Lunch is extra, but we stop at a café.|午餐另付，不过会在咖啡馆停留。|transport admission included
核对年龄票|同行有小孩，查询相应票价。|Is there a reduced price for children?|Children under twelve pay half price on this tour.|这个活动未满十二岁的儿童半价。|Do you have a family ticket for this activity?|Yes. It covers two adults and two children.|有，包含两名成人和两名儿童。|reduced children covers
确定语言|想确认能听懂讲解。|Is the tour conducted in English?|Yes. The morning tour is in English.|上午场是英语导览。|Do you have an English audio guide?|Yes. You can collect it at the entrance.|有，可以在入口领取。|conducted guide entrance
问集合细节|订好以后问在哪里、提前多久集合。|How early should we arrive at the meeting point?|Please arrive fifteen minutes before the tour.|请提前十五分钟。|Which entrance should we meet at?|Meet at the side entrance beside the café.|在咖啡馆旁的侧门集合。|meeting arrive beside
问天气变更|户外项目遇上坏天气，问如何安排。|What happens if it rains?|We will email you if the tour is canceled.|行程取消的话，我们会发邮件。|Can I move the booking if the trip is canceled?|Yes. We can offer another date or a refund.|可以，能改期或退款。|rains canceled refund
1.3
核对取消期限|先问能免费取消到什么时候。|When is the last day I can cancel for free?|You can cancel free of charge until Tuesday at noon.|周二中午之前可以免费取消。|Am I still within the free cancellation period?|Yes, if you cancel before noon tomorrow.|是的，明天中午前可以免费取消。|cancellation period charge
查替代日期|原日期不行，问可换到哪天。|Is the same room available next weekend?|Yes, but the nightly rate is higher.|有，不过每晚房价更高。|What is the earliest date I can move it to?|We have availability from Thursday.|周四起有空位。|availability nightly earliest
确认价差|改之前先问差价。|How much extra would I pay if I moved the booking?|The difference is twenty euros in total.|总共差二十欧元。|Would there be a change fee as well?|No. You would only pay the difference in price.|没有，只付差价。|difference extra fee
问退款去向|已经付款，想知道退到哪里。|Will the refund go back to the same card?|Yes. It goes back to the card you used.|是的，退回原付款卡。|How long should I allow for the refund?|Our confirmation email will show the estimated timing.|确认邮件会写预计时间。|refund card estimated
核对书面结果|操作结束后留好凭证。|Could you send me the cancellation confirmation?|Yes. I have emailed it to you.|可以，已经发到邮箱。|Can you confirm that only the first night was canceled?|Yes. The second night is still booked.|是的，第二晚仍然保留。|confirmation canceled booked
2.1
找到值机柜台|刚到航站楼，找航空公司对应柜台。|Which counter handles check-in for flight 204?|Use the counters at the end of row C.|去 C 排尽头的柜台。|Can I use this desk if I checked in online?|Yes. This is the bag drop desk.|可以，这里是行李托运柜台。|counter handles online
核对行李限重|把箱子放到秤上前，问这一票价的行李额度。|What is my checked baggage allowance?|Your booking shows one checked bag up to twenty kilos.|您的预订显示可托运一件，限二十公斤。|How much would an extra bag cost?|Let me check the fee for your ticket.|我查一下您这张票的费用。|baggage allowance kilos
请求调整座位|系统自动分座，想换靠过道或和同行人坐一起。|Could I change to an aisle seat?|Yes. There is an aisle seat in row eighteen.|可以，十八排有过道位。|Are there two seats together?|I can put you together near the back.|可以排在后舱相邻位置。|aisle row together
确认行李去向|有中转时问行李是否要重新托运。|Is my bag tagged all the way to Lisbon?|The tag shows Lisbon as the final destination.|行李牌的最终目的地是里斯本。|Do I need to collect and recheck my bag during the connection?|For this itinerary, ask at the transfer desk on arrival.|这条行程请到达后向中转柜台确认。|tagged collect recheck
核对旅客信息|登机牌到手时核对姓名或登机时间。|Could you check the spelling of my last name?|Yes. Let us compare it with your passport.|可以，我们和护照对照一下。|Is this the boarding time or the departure time?|That is the boarding time.|这是登机时间。|spelling passport departure
2.2
找到安检入口|机场有多个入口时，先问当前应走哪个。|Which security entrance should I use for this gate?|Use the entrance next to the departures board.|走出发信息牌旁边的入口。|Can I go through security here with this boarding pass?|Yes. This checkpoint serves your gates.|可以，这个检查口通往您的登机区。|security entrance checkpoint
确认电子设备|设备怎么放因机场而异，在现场核对。|Should I leave my laptop in the bag here?|At this lane, please leave it inside your bag.|这个通道请将电脑留在包里。|Does my tablet need a separate tray?|Yes, please put it in a separate tray here.|这里请单独放在一个托盘里。|lane laptop tray
确认液体处理|拿不准时让现场人员说明。|What should I do with this bottle?|Please show it to the officer at the front.|请拿给前面的安检员看。|Where can I empty my water bottle?|There is a sink just before the trays.|托盘前面有个水槽。|bottle officer sink
确认登机状态|屏幕和广播信息不一致时问清楚。|Is flight 310 boarding yet?|Preboarding has started, but your group has not been called.|已开始优先登机，但还没叫到您的组。|Has the gate changed since this morning?|Yes. It now leaves from gate B twelve.|变了，现在是 B12 登机口。|preboarding group gate
核对随身行李|登机口要求给包贴签时问在哪里取回。|Where do I collect this bag if you take it here?|Check the tag. This one goes to baggage claim.|请看标签，这件到行李提取区取。|Can I take my medication out before you tag the bag?|Yes, please take it out now.|可以，请现在取出。|claim tag medication
2.3
区分晚点与取消|先问目前状态和下次更新时间。|Is my flight delayed or has it been canceled?|It is still delayed. We expect an update at six.|目前仍是延误，预计六点有更新。|When will the next update be announced?|The next update is due in thirty minutes.|预计三十分钟后更新。|announced expected delayed
说明行程限制|告诉柜台你最晚何时要到。|Is there a way to get there before noon tomorrow?|There is an early flight with a connection.|有一班早班机，需要转机。|Can you check another airport nearby?|I can look at departures from the other airport.|可以查另一座机场的航班。|early nearby departures
比较改签方案|比较直飞与转机选项。|Is that flight direct, or does it have a connection?|It connects in Madrid with a two-hour layover.|在马德里转机，间隔两小时。|Can I keep my original flight while I consider this option?|Yes, until we confirm a change.|可以，直到改签确认。|direct layover original
询问等候安排|需要过夜或长时间等待时询问航空公司提供什么。|Is there any assistance while I wait overnight?|Let me check what this booking qualifies for.|我查一下这个订单可提供哪些协助。|Where can I wait until the next update?|The service desk can direct you to the waiting area.|服务台可以告诉您等候区在哪。|assistance overnight qualifies
核对新订单|拿到新票后确认所有航段。|Can you confirm that both legs are on the new ticket?|Yes. Both flights are shown here.|是的，两段航班都在这里。|Where will I find my new boarding pass?|It will appear in the app after you check in.|值机后会出现在应用里。|legs shown appear
2.4
判断是否换楼|同一机场转机先弄清航站楼。|Do I need to change terminals for this connection?|Yes. Your next flight leaves from terminal three.|是的，下一班从三号航站楼起飞。|Is terminal three connected to this building?|Yes, by a shuttle bus.|是的，有接驳巴士。|terminals connected shuttle
核对接驳时间|在接驳站问多久来一班。|How often does the transfer shuttle run?|It runs every ten minutes.|每十分钟一班。|How long is the ride to terminal three?|Allow about fifteen minutes once you board.|上车后大约十五分钟。|often transfer board
确认中转流程|向现场工作人员确认要走哪条通道。|Do I need another security check for this connection?|Follow the transfer signs. Staff at the next desk will check your pass.|跟中转标识走，下一个柜台会核对登机牌。|Do I stay in the transit area?|Yes. Follow the signs marked Connections.|是的，沿标有 Connections 的标识走。|transit security marked
处理登机口未出|屏幕只显示航班号，问在哪等。|Where should I wait if the gate is not listed yet?|Wait beside the departures board and check again shortly.|先在出发信息牌旁等一会再查。|When is the gate usually posted for this flight?|Check the board about an hour before departure.|大约起飞前一小时看信息牌。|listed shortly posted
请求赶转机协助|时间紧张，说明下一程登机时间。|My flight boards in twenty minutes. What is the quickest way to the gate?|Take the stairs on your left, then follow the blue signs.|走左侧楼梯，再沿蓝色标志走。|Can someone help me find my connection?|Yes. The transfer desk is just ahead.|可以，中转柜台就在前面。|quickest stairs ahead
2.5
确认转盘编号|相邻转盘都是同一区域时核对航班。|Is carousel six for flight 218?|Yes. The first bags should be out soon.|是的，首批行李快到了。|Where can I check the belt number for my flight?|The screens above the belts show the flight numbers.|转盘上方的屏幕会显示航班号。|carousel belt screens
找特殊行李|大件行李迟迟没出，询问领取位置。|Where do I pick up oversized baggage?|Use the oversize counter beyond carousel seven.|去七号转盘后面的大件行李柜台。|Does a stroller come out on this belt?|Please check the oversize area for strollers.|请去大件区找婴儿车。|oversized stroller beyond
核对报失材料|行李未到，问工作人员需要看哪些凭证。|What do you need to file a missing bag report?|I need your boarding pass and baggage tag.|需要您的登机牌和行李牌。|Can I show the baggage tag on my phone?|Yes, if the number is readable.|可以，号码清晰就行。|file tag readable
报告损坏|拿到箱子后发现轮子坏了。|Where can I report a broken suitcase wheel?|Bring the suitcase to the baggage service counter.|请把箱子带到行李服务柜台。|Should I take photos of the damage for the report?|Yes, please show the wheel and the baggage tag.|请拍轮子和行李牌。|wheel damage photos
询问送达安排|离开机场前确认送达地址和更新方式。|Can the bag be delivered to my hotel if you find it?|Yes. Please give us the hotel address and a phone number.|可以，请给我们酒店地址和电话。|Where can I check for updates using this number?|Use the tracking page listed on your report.|用报告上写的追踪页面。|delivered tracking updates
3.1
确认排队通道|走到分流标识前问应排哪一队。|Which line should I join for passport control?|Please follow the visitor sign to the left.|请沿左侧的访客标识走。|Is this the line for visitors?|Yes, please wait behind the marked line.|是的，请在标线后等待。|passport visitors marked
确认要出示的材料|到窗口后，听不清工作人员指的是哪份文件。|Would you like to see my return ticket?|Yes, please show the date of your return flight.|是的，请出示返程日期。|Do you mean the hotel confirmation or my passport?|Your passport first, please.|请先出示护照。|ticket confirmation return
澄清同行安排|你和同行人一起旅行，询问如何上前。|Should we come up together or one at a time?|Please come up one at a time.|请一个一个来。|May my travel companion come up with me?|Please have your companion wait behind the line for now.|请同行人暂时在线后等候。|companion together behind
请对方重复|听不清是问住宿还是停留天数，先确认。|Could you repeat the question about my stay?|Of course. How many nights are you staying?|当然。您要住几晚？|Are you asking where I will stay or how long I will stay?|I am asking for the address where you will stay.|我在问您住宿的地址。|repeat address nights
提供后续凭证|如实说明你手里的住宿信息，并确认是否够清楚。|I have the full address on my phone. May I show it to you?|Yes. Please open the address so I can read it.|可以，请打开地址让我看。|Would you like the booking confirmation as well?|Yes, please show the name and dates.|请出示姓名和日期。|address confirmation dates
3.2
确认申报地点|进入通道前不知道在哪里询问。|Where should I ask about an item I may need to declare?|Speak to the officer at the declaration desk.|去申报柜台询问工作人员。|Is this the right desk for a food declaration?|Yes. Tell me what food you brought.|是的，请说说您带了什么食品。|declare declaration desk
描述食品|出示标签，询问工作人员要看什么。|I have dried mango. Would you like to see the package?|Yes. Please show the ingredients on the label.|请出示标签上的配料。|I have some sealed tea. Do you need to inspect it?|Please take the package out so I can look at it.|请取出包装让我看看。|dried sealed ingredients
核对处方文件|处方药是否要核验，向工作人员确认。|Should I show you the prescription for this medication?|Yes, please show the prescription with the package.|请将处方和包装一起给我看。|Would you like the medication in its original box?|Yes, please put the box on the counter.|请把原盒放到柜台上。|prescription medication original
确认检查范围|对方指向你的包，问清是哪个隔层。|Would you like me to open the front pocket too?|Yes, please open that pocket as well.|请把那个口袋也打开。|Should I unpack everything or just take out the food?|Just take out the food for now.|现在只需要取出食品。|pocket unpack front
确认下一步|检查完成后，先等工作人员指示。|May I pack my bag again now?|Yes, you can put everything back now.|现在可以放回去了。|Is there anything else you need to check?|No, you can continue through the exit.|没有了，可以从出口离开。|pack continue exit
4.1
确认车辆能载行李|上车前说明人数和行李件数。|Can you take three people and two suitcases?|Yes, there is room in the trunk.|可以，后备箱有位置。|Could you open the trunk for my luggage?|Sure, I will open it now.|可以，我现在打开。|trunk luggage suitcases
估算价格|出发前核实计价及大概金额。|Will you use the meter for this trip?|Yes. The meter starts when we leave.|是的，出发时开始计价。|About how much is the fare to the hotel?|It depends on traffic, but usually around twenty euros.|看路况，通常二十欧元左右。|meter fare traffic
确认路线用时|想避开拥堵或收费公路。|How long will it take if we avoid the toll road?|About ten minutes longer at this time of day.|这个时段大约多十分钟。|Could we take the fastest route, please?|Yes. The motorway is moving well now.|可以，高速路目前通畅。|avoid toll motorway
提出临时停靠|途中想短暂停一下。|Could you stop at the station entrance for a moment?|Yes, if there is a safe place to pull over.|可以，只要有安全的靠边位置。|Could you drop me off on the other side of the street?|Yes. I will turn at the next junction.|可以，我会在下个路口掉头。|entrance junction stop
核对附加费用|到达后问总价、收费或收据。|Is that the total including the luggage fee?|Yes, that is the full fare.|是的，这是总车费。|Could you give me a receipt with the fare on it?|Yes, I can print one now.|可以，现在给您打印。|including receipt print
4.2
找指定上车区|应用定位模糊，电话里请司机描述标志。|What sign should I look for at the pickup point?|Look for the blue sign marked Zone C.|找写着 C 区的蓝色牌子。|Are you on the arrivals or departures level?|I am on the arrivals level.|我在到达层。|pickup marked departures
核对车牌车型|上车前请司机确认完整车牌和车辆颜色。|Could you confirm the full license plate and the car color?|I can read you the plate. It is a silver sedan.|我可以给您念车牌，是辆银色轿车。|Is your car the silver sedan near Door Four?|Yes, the one just past the crossing.|是的，就在过街处前面一点。|silver sedan crossing
说明无法定位|走错门号，告诉司机你现在的位置。|I am at Door Six. Can I meet you there?|I cannot stop there. Please walk to Door Four.|我不能在那里停车，请走到四号门。|Can you wait two minutes while I find the pickup zone?|Yes. I am near the pickup sign.|可以，我在上车点标识附近。|wait stop walk
核对结算|付款前核实是否通过 App。|Is this ride paid through the app?|Yes. The app will show the final fare.|是的，应用会显示最终费用。|Do I need to pay for the toll separately?|The app will show how the toll is charged for this ride.|应用会显示本次过路费如何收取。|app separately charged
下车点变更|酒店入口挪了，确认能否在另一个门停。|Could you drop me off at the side entrance?|Yes. I will stop by the side entrance if I can.|可以，能停车的话我会停在侧门。|Should I update the destination in the app?|Yes, please update it before we turn.|是的，请在转弯前更新。|update destination turn
4.3
找到正确站牌|同名线路的两个方向，先确认站牌。|Is this the stop for buses toward the center?|Yes. The buses on this side go downtown.|是的，这一侧的车去市中心。|Which side do I need for the museum bus?|Use the stop across the road.|去马路对面的站。|toward downtown across
询问购票方式|上车前问是否能买票或刷卡。|Can I buy a ticket from the driver?|Yes, but have the exact fare ready.|可以，请准备刚好的车费。|Can I tap a bank card on this bus?|Yes. Use the reader next to the driver.|可以，用司机旁的读卡器。|exact reader tap
确认票是否含换乘|转下一辆车前问原票是否还可用。|Can I use this ticket on the next bus?|Yes. This ticket allows one transfer.|可以，这张票允许换乘一次。|Do I need to buy a new ticket when I change buses?|Check the time limit printed on your ticket.|请看车票上的时限。|allows transfer limit
请提醒到站|担心没有听到站名，请司机指路。|Could you tell me when we reach the library?|Of course. It is the fourth stop from here.|当然，从这里数第四站。|Is Market Street the next stop?|No. It is one stop after the bridge.|不是，过桥后下一站。|reach fourth bridge
错过站点|坐过站后问如何折返。|I missed my stop. Where should I get off?|Get off at the next stop and cross the street.|下一站下，在马路对面坐车。|How do I get back to Market Street from here?|Take the same route in the opposite direction.|坐同一线路的反方向。|missed opposite direction
4.4
选择票种|先按预计乘车次数问哪种票合适。|Is a day pass better if I make four trips?|Yes. A day pass costs less than four single fares here.|是的，这里日票比四张单程便宜。|Can I use the day pass on both lines?|Yes. It is valid on both lines.|可以，两条线都能用。|valid fares pass
充值与读卡|扫码机显示余额不足，询问怎么充值。|How do I add credit to this card?|Select Top Up on the ticket machine.|在票机上选充值。|Can I check my balance before I top up?|Yes. Put the card on the reader first.|可以，先把卡放在读卡区。|credit balance machine
找到换乘线路|在地下大厅确认颜色与方向。|Where do I change from the green line to the blue line?|Change at Central and follow the blue signs.|中央站换乘，按蓝色标识走。|Which platform goes toward Riverside?|Use platform two for Riverside trains.|去河滨方向走二号站台。|platform change toward
确认临时停运|站台公告说部分区间停运，问替代路线。|Is there a replacement bus for this part of the line?|Yes. It leaves from exit B.|有，从 B 出口发车。|Can I get there by changing to another line?|Yes. Change to the red line at Central.|可以，在中央站换红线。|replacement exit leaves
寻找合适出口|出站前确认电梯或最近的出口。|Which exit is closest to the museum?|Use exit three. The museum is across the square.|走三号出口，博物馆在广场对面。|Is there an elevator to street level?|Yes. Follow the lift signs at the end of the platform.|有，沿站台尽头的电梯标识走。|elevator square closest
4.5
问直达和换乘|买票前先问哪一班最省事。|Is there a direct train to Oxford?|Yes. The ten o'clock train runs direct.|有，十点的车是直达。|Where would I change trains on the earlier service?|You would change at Reading.|您要在雷丁换车。|direct earlier service
核对指定车次|不同票种可能限制乘车时间。|Is this ticket valid on a later train?|This ticket is for the nine fifteen only.|这张票只适用于九点十五的车。|Do I need to reserve a seat separately?|For this service a seat reservation is optional.|这趟车可以另行选座，但不是必须。|valid reserve optional
确认站台变动|广播听到数字后核对变化。|Did the platform change from three to five?|Yes, the nine fifteen is now leaving from platform five.|对，九点十五的车现在从五号站台发车。|Is the departure time still the same?|Yes, only the platform changed.|是的，只换了站台。|departure platform changed
找到车厢座位|上车后确认座位号和行李放置。|Where is coach B on this train?|It is two coaches further forward.|再往前两节车厢。|Can I put my suitcase on this rack?|Yes, if it fits without blocking the aisle.|可以，只要放得下且不挡过道。|coach rack blocking
错过衔接|列车到达晚，问能否换乘后续班次。|I missed my connection. Can I use the next service?|Please show your ticket so I can check its conditions.|请给我看车票，我核对使用条件。|Who can confirm the next train for me?|Ask at the ticket office on the main concourse.|去主大厅售票处问。|conditions concourse office
4.6
核对取车地点|到机场后先找到租车公司或接驳点。|Is the rental counter in this terminal?|The counter is in the rental car center. Take the shuttle outside arrivals.|柜台在租车中心，到达层外乘接驳车。|Where should I wait for the rental shuttle?|It stops at the sign marked Rental Cars.|在写着租车的标识处等。|rental counter shuttle
确认证件与押金|出示订单前核实驾照、信用卡和预授权。|Which documents do you need to release the car?|I need your license and the card in the main driver's name. Let me check the rest of your booking.|需要驾照和主驾名下的卡，其余我查这笔订单。|How much will you hold on my card?|The deposit for your booking is three hundred euros.|您的订单预授权是三百欧元。|license deposit documents
确认车型与替代|车型与预订不符时核对变速箱和空间。|Is this an automatic like the one I booked?|Yes, it is automatic. The luggage space is smaller, though.|是自动挡，但行李空间小一些。|Do you have an automatic with room for three suitcases?|Let me check which cars are available.|我查一下有哪些空车。|automatic available luggage
核对保障与自付额|只能以门店给出的本合同为准，询问保障范围。|What is the excess if the car is damaged?|It is listed on this page of your rental agreement.|自付额写在租车合同这一页。|Does this option cover tires and glass?|Let me point out the exclusions before you decide.|您决定前我指给您看除外条款。|excess exclusions agreement
备注已有损伤|取车前绕车检查并请对方书面登记。|Could you add this scratch to the inspection report?|Yes. I will mark it as existing damage.|可以，我会标记为已有损伤。|Can we check the fuel level and mileage together?|Of course. Let us record both before you leave.|当然，出发前把两项都记下来。|scratch mileage damage
确认加油规则|还车前问需要加到多少。|Do I need to return the car with a full tank?|Yes. This booking uses a full-to-full fuel policy.|是的，这笔订单要求满油取、满油还。|Should I keep the fuel receipt?|Yes, please keep it until the rental is closed.|请保存到租赁结算完毕。|fuel tank policy
问收费道路与附加司机|准备换人开或走收费路，先核对。|How are tolls charged on this rental?|The rental agreement explains the toll charges and any service fee.|合同说明了过路费和可能产生的服务费。|Can I add another driver to the agreement?|Yes. We need to check their documents first.|可以，我们要先核对副驾的证件。|tolls charges driver
询问故障求助|出发前问遇到车辆故障时怎么联系。|Which number should I call if the car breaks down?|Use the roadside assistance number on your agreement.|拨合同上的道路救援电话。|Is there a number I can call after hours?|Yes, it is printed next to roadside assistance.|有，印在道路救援说明旁边。|roadside assistance printed
确认夜间还车|门店关门后要在哪里停车和交钥匙。|Where do I leave the keys if the office is closed?|Park in a return bay and use the key drop box.|停在还车位，把钥匙投入还钥匙箱。|Can I return the car to the airport instead?|Let me check if that location accepts the return and what it costs.|我查一下机场能否收车及费用。|return bay keys
索要最终账单|交车后确认验车、费用和押金状态。|Could you send me an itemized final receipt?|Yes, after the return inspection is complete.|可以，还车检查完成后发给您。|Has the card hold been released?|The release status will appear on your closing statement.|解除状态会显示在结算单上。|itemized inspection released
4.7
礼貌开口|在街上向路人询问地标。|Excuse me, how do I get to the old town?|Go straight until the bridge, then turn left.|直走到桥，再左转。|Could you point me toward the main station?|It is that way, past the supermarket.|往那边走，经过超市就到。|straight bridge toward
核对左右方向|怕听错转弯位置，用自己的话复述。|Do I turn left before or after the bridge?|After the bridge, at the first corner.|过桥之后，在第一个拐角左转。|Did you say the second street on the right?|Yes, the second right after the lights.|对，红绿灯之后第二个右转口。|corner lights second
确认步行距离|带着行李，想知道走路值不值得。|How far is it on foot from here?|It is about a fifteen-minute walk.|走路大约十五分钟。|Is there a route without stairs?|Yes. Follow the river path instead.|有，改走河边小路。|foot stairs path
询问替代交通|距离太远，把问题切换到公交或地铁。|Which bus should I take to the old town?|Take bus eight from the stop opposite the bank.|在银行对面的站坐八路车。|Can I get there by metro without changing?|Yes. Take the blue line to the last stop.|可以，坐蓝线到终点站。|opposite changing last
请在地图上指出|没听清一连串方向时，请对方用地图示意。|Could you mark the turn on my map?|Sure. Turn here beside the park.|可以，在公园旁这里转。|Could you show me where I am on this map?|You are here, next to the river.|您在这里，紧挨着河。|mark beside river
5.1
找到前台|到酒店先问是否在这边办理入住。|Is this the desk for hotel check-in?|Yes. May I have the name on your reservation?|是的，请告诉我预订人姓名。|Can I check in here if I booked online?|Yes. Please have your confirmation ready.|可以，请准备好确认单。|desk online reservation
确认预授权|办入住时，看到刷卡金额不同于房费。|Is this a charge or a temporary hold?|It is a temporary hold for incidentals.|这是用于杂费的临时预授权。|When will the hotel release the deposit?|We release it after checkout. Your bank may take longer to show it.|退房后酒店解除，银行显示可能更慢。|hold incidentals deposit
确认房卡与楼层|拿到房卡后问怎么去房间。|Which floor is room 406 on?|It is on the fourth floor. The lifts are around the corner.|在四楼，电梯在拐角处。|Will this key card work in the lift as well?|Yes. Tap it before selecting your floor.|可以，选楼层前先刷卡。|floor lifts selecting
纠正房型|发现房型和预订不一致。|I booked a twin room. Could you check the bed type?|Let me check. Your confirmation does show two beds.|我查一下。确认单上确实是两张床。|Is there another room with the type I booked?|I can check what is available now.|我可以查现在有哪些空房。|twin type available
确认退房账单|退房时核对一笔不认识的费用。|Could you break down these charges for me?|Yes. This line is for breakfast and this one is for parking.|可以，这项是早餐，这项是停车。|Could you email the final receipt instead of printing it?|Of course. I will send it to the address on file.|当然，我会发到登记的邮箱。|charges receipt parking
5.2
确认早餐时间|询问工作日与周末是否同一时间。|What time does breakfast end on weekends?|On weekends it ends at eleven.|周末到十一点。|Is breakfast served at the same time tomorrow?|Tomorrow it starts at seven thirty.|明天七点半开始。|weekends served breakfast
确认早餐价格|房费是否含餐，核对到同行人数。|Does our booking include breakfast for both guests?|Yes, both guests are included.|是的，两位都包含。|How much is breakfast if it is not included?|It is fifteen euros per person at this hotel.|本酒店每人十五欧元。|guests included person
询问早餐替代|出发早，询问可否拿外带餐。|Can I get breakfast to go before six?|We can prepare a breakfast bag if you order it tonight.|今晚预订的话可以准备早餐袋。|Where do I collect the breakfast bag tomorrow?|Collect it at reception before you leave.|离开前到前台取。|prepare collect reception
处理联网问题|找得到网络，但登录页打不开。|My phone connects, but the login page will not open. Could you help?|Try opening the guest login page shown on this card.|请试试这张卡上写的访客登录页。|Should I enter my room number or my last name?|Please enter both on the login page.|请在登录页填两项。|login guest connects
询问设施预约|想用健身房、泳池或自助洗衣。|Do I need to book a time for the gym?|No. Your room card opens the gym during its opening hours.|不用，开放时间内刷房卡进入。|Where is the guest laundry and how do I pay?|It is in the basement. The machines take cards.|在地下层，机器可以刷卡。|gym laundry basement
5.3
索取客房用品|电话接通后先报房号，再说需要的数量。|Could you send two extra towels to room 406?|Yes. We can bring them up in a few minutes.|可以，几分钟后送上去。|May I have another pillow in room 406?|Of course. We will send one up.|当然，我们送一个上去。|towels pillow extra
重新安排清洁|在房里休息，不想现在打扫。|Could housekeeping come back after three?|Yes. I will request a visit after three.|可以，我会安排三点后再来。|Can I skip cleaning today and get fresh towels instead?|Yes. We can leave the towels at your door.|可以，把毛巾放在门口。|housekeeping cleaning fresh
描述设施故障|说清哪样设备、具体哪里不工作。|The shower has no hot water. Could someone check it?|I will send maintenance to check the shower.|我会派维修人员检查淋浴。|The air conditioning runs, but the room is still hot. Can you help?|We can send someone to look at the controls.|可以派人检查控制器。|shower maintenance controls
说明噪音并换房|指出声音来源，询问可否换房。|Could I move to a room away from the elevator?|I can check for a room at the end of the hall.|我查一下走廊尽头是否有房。|There is street noise late at night. Is there a quieter room?|There may be a room facing the courtyard.|可能有一间朝内院的房间。|elevator quieter courtyard
确认处理时间|谈完问题，约定何时可解决。|When can someone come to fix it?|A technician should arrive before six.|维修人员预计六点前到。|Could you call me when the new room is ready?|Yes. We will call the number on your reservation.|可以，会打预订上登记的电话。|technician ready reservation
5.4
确认清早到店|还没到入住时间，寻找可用安排。|Is early check-in available if we arrive at ten?|We can check for a ready room when you arrive.|您到达时可以查有没有空净房。|Could I wait in the lobby before check-in?|Yes, you are welcome to wait in the lobby.|可以，欢迎在大堂等。|early arrive lobby
询问寄存凭条|交包前问件数登记与领取方式。|Could we leave three bags with you until six?|Yes. We will give you a claim ticket for the three bags.|可以，会给三件行李的领取凭条。|Do I need to show identification when I collect them?|Please bring the claim ticket and your room information.|请带领取凭条和房间信息。|claim identification collect
核对寄存费用|未入住或已退房时确认是否收费。|Is there a charge for storing bags after checkout?|For guests checking out today, this service is free.|今天退房的住客可免费寄存。|How much is luggage storage for the afternoon?|At this hotel it is five euros per bag.|本酒店每件五欧元。|storage checkout charge
延迟退房谈时间|提出目标时间并接受可行范围。|Could we check out at two instead of noon?|We can offer one o'clock today.|今天可以延迟到一点。|Is there a fee if we keep the room until two?|Yes. Let me check today's fee for you.|要收费，我查一下今天的价格。|noon instead fee
取回寄存行李|出示凭条并核对取回件数。|Here is my claim ticket. Could I collect my two bags?|Certainly. Please check that both bags are yours.|当然，请核对两件行李都是您的。|Can I collect one bag now and the other at five?|Yes. We will keep the second bag under the same ticket.|可以，第二件继续挂同一张凭条。|ticket both second
6.1
主动问菜单|到柜台看了饮品牌，先请店员指一下无咖啡因选项。|Which drinks are available decaf?|We can make a decaf Americano or latte.|美式或拿铁都能做低咖啡因。|Do you have anything without coffee?|Yes. We have iced tea and hot chocolate.|有冰茶和热巧克力。|decaf available chocolate
主动问奶类|选好饮品后，问植物奶和加价。|What kinds of plant milk do you have?|We have oat milk and soy milk today.|今天有燕麦奶和豆奶。|Is there an extra charge for oat milk?|Yes, it is fifty cents extra.|有，另加五十美分。|oat soy charge
确认定制|店员复述订单很快，再核对冷热和糖。|Could you confirm it is iced and unsweetened?|Yes. An iced latte with no added sugar.|对，不另加糖的冰拿铁。|Can you make it with less ice, please?|Sure. I will mark it as light ice.|可以，我备注少冰。|unsweetened added ice
询问点心配料|展示柜标签看不清，请店员查。|Could you check whether this muffin contains nuts?|Let me bring you the ingredient label to check.|我拿配料标签给您核对。|Do you have a sandwich without dairy?|I can show you the ingredient lists for the sandwiches.|我可以给您看三明治的配料表。|contains dairy label
确认取餐方式|付款后问在哪里等、怎么叫号。|Where should I wait for my drink?|Wait by the pickup counter. We will call your name.|请在取餐台旁等，会叫您的名字。|Will you call my name or the order number?|We will call the name on the cup.|我们会叫杯子上的名字。|pickup counter number
主动纠正错单|拿到了不符合定制的饮品，礼貌请重做。|Sorry, I ordered an iced latte with oat milk. Could you check this one?|Of course. Let me compare the cup with your order.|当然，我核对一下杯身和订单。|This one is hot. Could you remake it iced, please?|Yes. I will make you an iced one.|可以，我给您重做成冰的。|remake ordered compare
6.2
问座位安排|走进餐厅，主动说明人数并问有无空桌。|Could we have a table for two, please?|Yes, I can seat you by the window.|可以，能安排靠窗位。|Is there a table outside for three?|There is one outside, but it is not covered.|室外有一桌，不过没有遮挡。|seat covered window
索要菜单|坐下后需要英文菜单或想再看一会。|Do you have a menu in English?|Yes. I will bring it right over.|有，我马上拿来。|Could we have a few more minutes with the menu?|Of course. I will come back shortly.|当然，我过一会再来。|menu shortly minutes
点饮料并确认种类|服务员问水，主动区分气泡或无气。|Could we have still water rather than sparkling?|Yes. I will bring a bottle of still water.|可以，我拿一瓶无气水来。|Do you serve tap water here?|Yes. I can bring a jug for the table.|有，可以给这桌拿一壶。|sparkling still jug
问开胃菜份量|想先分享一道菜，确认够不够两个人。|Is the starter large enough to share?|Yes, most people share it between two.|可以，多数是两人分。|Could we get this starter with two small plates?|Sure. I will bring two extra plates.|可以，会再拿两个小盘。|starter share plates
中途提出需求|用餐过程中想添水、餐具或稍后上菜。|Could you refill the water, please?|Certainly. I will bring another bottle.|当然，我再拿一瓶。|Could you hold the main dishes until we finish the starters?|I will let the kitchen know.|我会告诉厨房。|refill dishes kitchen
6.3
电话询问空位|报日期与时间，给一个备选时段。|Do you have a table for four at seven on Friday?|We can seat you at seven thirty.|可以安排七点半。|Is six thirty available if seven is full?|Yes, there is a table at six thirty.|有，六点半有一桌。|seat available full
说明同行需求|有儿童车或需要无台阶座位时提前沟通。|Could we have room for a stroller next to the table?|Yes. I will note that on the booking.|可以，我会备注在预订上。|Is there a table we can reach without steps?|Yes. We can reserve one on the ground floor.|有，可以订一楼的座位。|stroller steps ground
核对预订细节|订位结束前核实时间、姓名与人数。|Could you repeat the time and party size back to me?|Four people at seven thirty, under Lee.|李先生预订的四人桌，七点半。|Do you need a phone number to hold the booking?|Yes, please leave a number we can text.|是的，请留可收短信的号码。|party text booking
问现场等位|到店没有预订，先问时间再决定。|How long is the wait for a table for two?|About twenty minutes at the moment.|目前约二十分钟。|Can we wait outside and get a text?|Yes. I will text you when the table is ready.|可以，桌子好后会发短信。|wait moment outside
迟到或改人数|临时迟到，打电话确认保留时限。|We are running ten minutes late. Can you hold the table?|Yes, please check in when you arrive.|可以，到后请报到。|Can we change our booking from two people to three?|I can check whether a larger table is free.|我查一下有没有大一点的空桌。|late hold larger
6.4
请推荐当地菜|看不懂菜单名字，请服务员介绍。|Which dish is a local specialty?|The grilled fish is our local specialty today.|今天本店的地方特色是烤鱼。|What would you recommend if I want something light?|I would suggest the vegetable soup.|我建议试试蔬菜汤。|specialty grilled suggest
问食材和做法|在选菜前了解配料或烹饪方式。|Is the fish grilled or fried?|It is grilled and served with rice.|是烤的，配米饭。|What comes with this main course?|It comes with vegetables and potatoes.|配蔬菜和土豆。|fried served potatoes
确认辣度与调整|有口味偏好，直接问能否调整。|How spicy is this sauce?|It is quite spicy. We can serve it on the side.|挺辣的，可以另放。|Can you make this dish less spicy?|Yes. The kitchen can leave out the chili.|可以，厨房可以不放辣椒。|spicy chili sauce
核实过敏风险|明确过敏原，并请对方和厨房核实。|I have a peanut allergy. Could you ask the kitchen about cross-contact?|I will check with the kitchen before you order.|您点单前我会和厨房核对。|Can you show me the allergen information for this dish?|Yes. Let me bring the allergen list.|可以，我去拿过敏原清单。|allergy allergen peanut
核对替换配菜|决定点单后确认换配菜及费用。|Could I have salad instead of fries?|Yes. You can swap it at no extra charge.|可以，换成沙拉不加价。|Is there an extra charge for a different side?|The extra charge depends on which side you choose.|加价取决于您换哪种配菜。|swap fries charge
6.5
主动要账单|准备离店，先把账单叫过来。|Could we have the bill, please?|Certainly. I will bring it right over.|当然，马上拿来。|Can I pay at the table?|Yes. I can bring the card reader over.|可以，我把刷卡机拿过来。|bill reader table
核对疑问费用|账单和菜单价格有出入，先请解释。|Could you explain this extra charge on the bill?|That is for the side dish added to the order.|那项是加点的配菜。|I think we were charged twice for one drink. Could you check?|Yes, let me check the order against the bill.|可以，我核对一下订单和账单。|extra twice charged
请求分账|有多人用餐，明确按人头或按品项分。|Could we split the total evenly between two cards?|Yes. I can charge half to each card.|可以，每张卡刷一半。|Can we pay for our own items separately?|Yes. Tell me which items go on each bill.|可以，请告诉我每张账单包含哪些菜。|evenly separately items
核对服务费|根据账单了解是否已含服务费。|Is service already included on this bill?|Yes. The service charge is listed near the total.|已包含，服务费在总额附近列出来了。|Is this tip line optional?|Yes. It is optional here.|是的，这里可以自愿填写。|service listed optional
完成付款|刷卡后问收据，或核对扣款。|Could I have the card receipt as well?|Yes. Here is your copy.|可以，这是您的那联。|Could you confirm the amount before I tap?|Of course. The total is forty-two euros.|当然，总额是四十二欧元。|receipt amount total
7.1
找商品区域|一进店就询问哪个货架。|Where can I find travel adapters?|They are in aisle five next to the chargers.|在五号通道，充电器旁。|Could you show me where the portable chargers are?|Sure. They are on the back wall.|可以，在后面那面墙上。|aisle chargers portable
描述所需规格|说明你的设备和需要的功能。|Will this adapter fit a British plug?|Yes. The package lists the plug types it accepts.|可以，包装列了支持的插头类型。|Does this charger have a USB-C port?|Yes. There are two USB-C ports on this model.|这个型号有两个 USB-C 接口。|adapter plug port
查库存及替代品|货架没看到时问店员查库存。|Could you check if there is another one in stock?|I can look in the stockroom for you.|我可以去库房找。|Do you have a cheaper model with the same function?|Yes, this one has the same ports but a shorter cable.|有，这款接口一样，但线短一点。|stock stockroom cable
核对标价|摆放位置的标签和商品不一致。|Is this the price for the adapter or the cable?|That label is for the cable. The adapter is twelve euros.|那个标签是电线的，转换头十二欧元。|Does the price include this case?|Yes, the case is included in the price.|是的，价格包含保护盒。|label case included
请求演示|买之前请店员说明怎么用。|Could you show me how to switch it on?|Press and hold this button for two seconds.|按住这个按钮两秒。|Can I see how the stand folds?|Yes. Release this clip, then fold it flat.|可以，松开这个卡扣再折平。|press clip fold
7.2
找相应尺码|报已有尺码，并问是否有本地等效尺码。|What size here is closest to a US eight?|Let us check the size chart for this brand.|我们查一下这个牌子的尺码表。|Do you have this shirt in a medium?|Yes. There is a medium on this rack.|有，这个架子上有中号。|closest chart rack
询问颜色和库存|喜欢当前款式，但想找不同颜色。|Does this come in navy blue?|Yes. I will see if we have your size in navy.|有，我查一下深蓝色有没有您的尺码。|Could you check if the black pair is in stock?|We have one black pair left in your size.|您的码数还剩一双黑色。|navy pair stock
询问试衣间|拿了几件衣服，先问在哪里试。|Where can I try these on?|The fitting rooms are at the back of the store.|试衣间在店铺后面。|Can I take three items into the fitting room?|Yes. Please take this number card with you.|可以，请带上这张件数牌。|fitting items back
描述不合身|试完说清楚是哪里紧、松或过长。|The sleeves are too long. Is there a shorter fit?|Yes. Try this version with shorter sleeves.|有，请试试这个袖子短一点的版本。|The shoes feel tight at the toes. Do you have a wider fit?|Yes. I will bring the wide version.|有，我拿宽版给您。|sleeves toes wider
确认购买与退换|选定颜色前先核实退换条件。|Can I exchange this if the size is wrong?|Yes, under the conditions on your receipt.|可以，具体条件看收据。|Is this sale item returnable?|Let me check the return policy for this item.|我查一下这件特价商品的退货规则。|exchange returnable policy
7.3
核对总价|扫描后看到价格不同，先问清楚。|Could you check the price of this item?|Yes. I will scan it again for you.|可以，我再扫一次。|Has the discount been applied to the total?|Yes. You can see it on this line.|是的，这一行可以看到。|discount applied total
选择支付方式|刷卡前问是否接受自己的支付方式。|Can I pay by tapping my phone?|Yes. Tap your phone when the amount appears.|可以，金额出现后贴近刷卡机。|Do you take cash for this purchase?|Yes. Cash is fine here.|收现金，可以。|tapping appears cash
处理支付失败|刷卡没成功，核对是否已扣款后重试。|Did the first payment go through?|The screen says declined, so it did not complete.|屏幕显示拒付，没有完成。|Can I try another card instead?|Yes. Wait until the reader shows the new amount.|可以，等读卡器显示新金额。|declined payment reader
索要袋子或收据|按实际需求问费用和凭证形式。|Could I have a paper receipt, please?|Of course. It is printing now.|当然，正在打印。|Is there a charge for a bag?|Yes. A paper bag costs ten cents here.|有，这里纸袋十美分。|receipt printing cents
询问退税流程|问这笔消费是否适用，以当地柜台答复为准。|Is this purchase eligible for a tax refund?|Let me check the amount and the store's rules.|我核对金额和店里的规则。|Where should I take the tax refund form?|The form lists the validation point for your departure airport.|表格上列有出发机场的核验点。|eligible validation form
8.1
问票种和优惠|排队买票时先确认成人、儿童或联票。|Do you have a family ticket for two adults and a child?|Yes. That combination qualifies for a family ticket.|有，这样的人数组合可以买家庭票。|Does this ticket include the temporary exhibition?|No. The temporary exhibition needs a separate ticket.|不含，临展要另买票。|combination exhibition separate
确认入场时间|电子票带时段，需要核对迟到安排。|What time can we enter with this ticket?|It is valid for entry from eleven thirty.|十一点半起可以入场。|Can we still enter if we arrive fifteen minutes late?|Ask at the welcome desk when you arrive.|到达后请问咨询台。|valid entry welcome
找正确队列|已在网上买票，不确定是否还要排售票队。|Is this the line for people with prepaid tickets?|Yes. Have your code ready for the scanner.|是的，请准备好扫码入场。|Where do I go if I already have a reservation?|Use the entrance marked Online Tickets.|走标有 Online Tickets 的入口。|prepaid scanner entrance
处理扫码失败|手机票无法识别，提供其他核对方式。|The code will not scan. Can you look up my booking?|Yes. Please show the reservation number.|可以，请出示预订号。|Can I show the ticket from my confirmation email instead?|Yes. Open the full email so I can see the details.|可以，请打开完整邮件让我核对。|scan confirmation details
确认重复入场|想中途离开再回来，先问规则。|Can I leave and come back with the same ticket?|This ticket is for one entry only.|这张票只允许入场一次。|Do I need a stamp if I want to come back later?|Yes. Ask at the exit before you leave.|需要，离开前请在出口问。|stamp exit entry
8.2
核对最迟入场|到景点前先问是否赶得上。|What time is the last admission today?|Last admission is at four thirty.|今天最迟四点半入场。|Does the gallery close earlier on Sundays?|Yes. It closes at five on Sundays.|是的，周日五点关门。|admission earlier closes
规划短时路线|只剩一小时，问怎么看主要展品。|Which route covers the highlights in an hour?|Take the main gallery route and skip the upper floor.|走主展厅路线，可以跳过楼上。|What should I see first if I have forty minutes?|Start with the exhibition on the ground floor.|先看一楼的展览。|highlights upper gallery
查无台阶路线|推婴儿车或有行走需求时确认通道。|Is there a step-free route to the second floor?|Yes. Use the elevator near the entrance.|有，坐入口附近的电梯。|Can I reach the gallery without taking stairs?|Yes. Go round the left side of the hall.|可以，从大厅左侧绕过去。|elevator stairs entrance
查设施位置|需要寄存、卫生间或休息区时具体问。|Where can I leave my backpack?|There are lockers beside the ticket desk.|售票处旁有寄存柜。|Is there a restroom near the exit?|Yes, next to the café.|有，在咖啡馆旁边。|lockers backpack restroom
确认拍摄和参观限制|游览前问能否拍照或进入特别展厅。|Are photos allowed in this gallery?|Yes, without flash.|可以，但不能开闪光灯。|Is this room open to all visitors?|This room is open only to guided groups today.|今天这个展厅只对导览团开放。|flash visitors guided
8.3
核对集合位置|准时到附近，先问是不是自己的团。|Is this the meeting point for the afternoon tour?|Yes. Please check in with your booking name.|是的，请用预订姓名报到。|Which sign should I look for at the meeting point?|Look for the guide holding a yellow sign.|找举黄色牌子的导游。|guide holding booking
询问游览安排|出发前问当天顺序及步行强度。|How much walking is there on this tour?|About an hour altogether, with breaks between stops.|总计约一小时，每站之间有休息。|Do we visit the museum before or after lunch?|We visit it after lunch.|午饭后参观博物馆。|walking altogether breaks
确认自由活动时间|导游给出钟点后，复述时分和地点。|Did you say three fifteen or three fifty?|Three fifteen. Please be back at this spot by then.|三点一刻，到时请回到这里。|Are we meeting at this entrance or at the bus?|At the entrance where we are standing now.|在我们现在所在的入口。|fifteen fifty spot
询问走散联络|自由活动之前记好联络方式。|What should I do if I get separated from the group?|Call the number on your tour confirmation.|拨导览确认单上的电话。|Could you write down the meeting point for me?|Yes. I will mark it on your map too.|可以，我也会在地图上标出。|separated confirmation mark
确认结束与返程|活动临近结束时确认下车点。|Where will the bus drop us off at the end?|It will return to the original meeting point.|会回到原集合点。|What time do we expect to get back?|We expect to be back around six.|预计六点左右回来。|original expect return
9.1
请重复关键信息|只漏听一个部分，直接点明。|Could you repeat just the last part, please?|Sure. The meeting time is five forty.|当然，集合时间是五点四十。|Could you repeat the room number?|It is room 406.|是 406 房间。|repeat meeting room
请降低语速|跟不上整句时礼貌要求慢一点。|Could you say that a little more slowly?|Of course. Turn left at the end of this street.|当然，在这条街尽头左转。|Could you break that into smaller steps?|Yes. First, go to the ticket office.|可以，先去售票处。|slowly steps first
要求换说法|遇到陌生词，请对方用更简单的表达。|Could you explain what that means in simpler words?|It means you need to book a time before you come.|意思是来之前要预约时间。|Could you show me what you mean on the map?|Sure. The entrance is here.|可以，入口就在这里。|simpler means entrance
区分易混数字|听清价格或钟点之前复述两个候选。|Did you say thirteen or thirty euros?|Thirty. Three zero.|三十，数字三零。|Was the gate B fifteen or B fifty?|B fifteen. One five.|B15，数字一五。|thirteen thirty fifteen
请求书面确认|地址或姓氏听不清时请写下来。|Could you write down the address and the time?|Yes. I will write both on this card.|可以，我会把两项写在卡上。|Could you spell the street name for me?|Yes. It is P-A-R-K, Park Road.|可以，P-A-R-K，Park Road。|spell address street
9.2
寻找药师|进药房先问能否和药师说几句。|Is there a pharmacist I can speak to?|Yes. The pharmacist is at the counter on the left.|有，药师在左边柜台。|Could I speak to the pharmacist in private?|Yes. We can talk over here.|可以，我们可以到这边谈。|pharmacist counter private
明确信息要带什么|描述症状持续时间，并主动说明手头有用药信息。|I have had a cough since yesterday. What information do you need from me?|Please tell me what you are already taking and whether you have allergies.|请告诉我您目前在用什么药、有没有过敏。|Could you check the list of medicines I already take?|Yes. Please show me the names and labels.|可以，请给我看名称和标签。|cough medicines allergies
确认用途及包装说明|对药品有疑问，请药师解释包装上的用法。|What is this medicine for, and where are the instructions?|Let me show you the directions and explain the label.|我指给您看用法，并解释标签。|Could you write down how I should take it?|Yes. I will write the instructions for this product.|可以，我写下这款药的用法。|medicine directions instructions
询问相互作用|同时在用药或有过敏史，先请药师核查。|Can you check whether I can take this with my current medication?|I need to see the names of both products before I can check.|我需要先看两种产品的名称。|Does this contain an ingredient I am allergic to?|Please tell me the ingredient you react to, and I will check the label.|请告诉我您对什么配料有反应，我核查标签。|current medication ingredient
询问下一步求助|超出药店能处理的范围，询问可联系的地点。|Where can I get further medical advice nearby?|I can point you to the local clinic.|我可以告诉您附近诊所的位置。|Could you write down the address of the clinic?|Of course. Here is the address and phone number.|当然，这是地址和电话号码。|medical clinic nearby
9.3
找到失物招领|刚发现物品不见，先找窗口或负责人。|Where is the lost and found desk?|It is beside the information counter.|在咨询台旁。|Who should I speak to about a bag left on the bus?|Contact the bus company's lost property office.|联系公交公司的失物招领处。|property information contact
主动核对拾获记录|说明物品、时间与位置后问有没有登记。|Has anyone handed in a black wallet today?|Let me check the items logged this morning.|我查一下今早登记的物品。|Could you check for a phone left near the ticket machine?|I will check the report for that area.|我查一下那个区域的报告。|logged handed machine
提供识别特征|用外观或内容描述来帮助核实。|Would it help if I describe what is inside the bag?|Yes. A distinctive item would help us identify it.|会的，里面特别的物品有助于识别。|Do you need the bus route and the time I got off?|Yes, both details would help.|需要，两项都很有帮助。|distinctive identify route
询问领取手续|接到通知后确认需要带什么。|What do I need to bring to collect it?|Bring identification and the report number.|请带身份证明和报告编号。|Can someone else collect it for me?|Please check with the office before you send them.|请先和办公室确认再让对方来。|identification collect report
请求临时联络|手机或钱包丢失后，先联系同行人或酒店。|Could you help me call my hotel?|Yes. Do you have the hotel's phone number?|可以，您有酒店电话号码吗？|Is there somewhere I can make a phone call?|You can use the phone at the information desk.|可以用咨询台的电话。|phone number desk
`.trim();

// The numbers refer to existing staff-led turns, and the letters to new learner-led turns.
const extendedTravelOrder={
 '1.1':'a1b2cd3e','1.2':'1abc2d3e','1.3':'1ab2c3de',
 '2.1':'a1bc2d3e','2.2':'a1bc2d3e','2.3':'a1b2cd3e','2.4':'1a2bc3de','2.5':'1ab2cd3e',
 '3.1':'ac1b2d3e','3.2':'a1bc2d3e',
 '4.1':'a1bc2d3e','4.2':'a1c2b3ed','4.3':'a1b2cd3e','4.4':'1ab2c3de','4.5':'a1b2cd3e',
 '4.6':'a1bcd2efgh3ij','4.7':'a1b2cd3e',
 '5.1':'a1b2cd3e','5.2':'1abc2d3e','5.3':'1ab2cd3e','5.4':'1a2bc3de',
 '6.2':'a1bc2de3','6.3':'a12bc3de','6.4':'1abc2d3e','6.5':'a1b2c3de',
 '7.1':'a1b2cd3e','7.2':'1abc2d3e','7.3':'ab1cd2e3',
 '8.1':'1a2bc3de','8.2':'a1b2cd3e','8.3':'a1b2cd3e',
 '9.1':'a1b2c3de','9.2':'a1b2cd3e','9.3':'a1bc2e3d'
};
