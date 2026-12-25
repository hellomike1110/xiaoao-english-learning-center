// Prompt, three alternative prompts, situation, two possible replies with Chinese intentions.
const arrivals=[
['空乘','说明机上需求，确认替代选项，并听懂降落前的提醒。','blanket|毯子;overhead bin|头顶行李架;upright|直立的','32234064',[
'Can I get you anything?|What can I bring you?|Need anything at all?|How can I help?|空乘推车经过。用 Could I have …? 提出需求。|Could I have some water?|想喝水|Could I have a blanket?|觉得冷，想要毯子',
'Anything else I can help with?|Do you need a hand?|Is there anything else you need?|Can I help with your bag?|随身物品还没放好，可以请求协助。|Could you help me with the overhead bin?|请帮忙用行李架|Where can I put this bag?|询问放包位置',
'Could you put your seat upright?|Can you raise your seat back?|Could you bring your seat back up?|Is your seat back upright?|即将降落，听清 seat back 与 upright。|Of course. Is this upright enough?|调好并确认|Could you show me how?|不知道怎么调，请人示范']],
['入境官员','按自己的实际行程说明来意、停留时间和住址。下列身份与日期均为练习设定。','purpose|目的;stay|停留;address|地址','32234064',[
'What brings you here today?|What is the purpose of your trip?|Why are you visiting?|What are you here for?|说明来访目的。用 I am here to 加动词。|I am here to visit my sister.|看望姐姐|I am here on vacation.|来度假',
'How long are you staying?|How long is your visit?|When do you plan to leave?|How much time will you spend here?|用 for 表示时长，也可以给出离境日期。|For two weeks. I leave on May tenth.|两周，五月十日走|For ten days. My flight home is on Friday.|十天，周五返程',
'Where will you be staying?|What is your address here?|Where are you staying during your visit?|Do you have the address handy?|给出住宿地点或出示完整地址。|At a hotel in Boston. Here is the address.|住酒店，出示地址|At my sister’s apartment. I have the address here.|住姐姐家，出示地址']],
['海关工作人员','描述实际携带的物品，说明放在哪里，并配合检查。','declare|申报;sealed|密封的;inspect|检查','32234064',[
'Do you have anything to declare?|Are you bringing in any food?|What food are you carrying?|Do you have any food items with you?|练习如实描述包内食品。拿不准时直接询问。|I have some packaged tea. Do I need to declare it?|说明带茶并询问|I have some dried fruit in my bag.|说明带了果干',
'Is it in its original packaging?|Is the package still sealed?|Have you opened the package?|How is it packed?|区分 sealed 与 opened。按实际包装回答。|It is still sealed in the original package.|原包装密封|I opened the package on the plane.|飞机上拆过',
'Could you open your bag for inspection?|May I look inside your bag?|Can you show me the item?|Could you take it out, please?|配合检查，不清楚要开哪个包时先确认。|Of course. It is right here.|取出给对方看|Do you mean my carry-on or my suitcase?|确认要检查哪个包']],
['行李服务人员','找到行李转盘，报告未到的箱子并留下查询信息。','carousel|行李转盘;claim tag|行李凭条;missing|遗失的','35434464',[
'Which flight were you on?|What was your flight number?|Which flight did you arrive on?|Where did you fly in from?|在行李提取区，用航班或出发地帮工作人员定位。|Flight 218 from Seattle. Which carousel is it?|报航班并问转盘|I flew in from Denver on flight 305.|报出发地和航班',
'Has your bag come out yet?|Are you still waiting for your bag?|Did you find your suitcase?|Is your bag missing?|最后一批行李已取走，你的箱子还没出现。|No. The carousel has stopped.|说明转盘已停|I am still missing one suitcase.|两件中少了一件',
'Can you describe the missing bag?|What does the suitcase look like?|What color and size is it?|Does it have any identifying marks?|描述颜色、尺寸或特别标记，并出示凭条。|It is a large blue suitcase. Here is my claim tag.|蓝色大箱|It is black with a red ribbon on the handle.|黑箱，提手上有红丝带',
'How can we reach you?|What number can we call?|Where should we send updates?|What is the best way to contact you?|留下联系方式，并索取后续查询所需编号。|Here is my number. Could I have a reference number?|留电话并索取编号|Email works best. How can I track the report?|留邮箱并问如何查询']],
['航空公司柜员','核对转机登机口；遇到延误，确认改签方案和新登机信息。','connection|转机衔接;delay|延误;boarding pass|登机牌','32234064',[
'Where are you connecting to?|What is your final destination?|Which flight are you trying to catch?|Where are you headed next?|先说明下一程目的地，再询问登机口。|I am connecting to Chicago. Which gate do I need?|转芝加哥|I need the flight to Dallas. Has the gate changed?|转达拉斯，确认登机口',
'Your incoming flight was delayed. Do you need a new connection?|Did the delay make you miss your flight?|Do you need help rebooking?|Are you going to miss your connection?|向柜员说明时间冲突，请对方查下一班。|Yes. Is there another flight tonight?|优先今晚出发|Could you check the earliest flight tomorrow?|能接受次日早班',
'I can book you on the next available flight. Does that work?|Would you like that flight?|Should I confirm the new booking?|Is that departure time okay?|接受前核实登机时间或托运行李去向。|Yes, please. Where can I get my new boarding pass?|确认改签并问登机牌|Before you book it, will my bag travel with me?|先确认行李衔接']],
['接送司机','找到指定上车点，核对车辆和乘客信息，再确认目的地。','pickup|接人上车;level|楼层;license plate|车牌','11854767',[
'Which terminal are you at?|Where should I pick you up?|Can you see a terminal number?|Where are you waiting?|电话里说清航站楼与出口。用 by 表达醒目标志。|I am at Terminal Two, by Door Four.|报航站楼与门号|I am outside arrivals. Which level are you on?|在到达层，核实楼层',
'Can you see the rideshare pickup sign?|Do you see the pickup zone?|Are you at the app pickup point?|Can you find the rideshare area?|司机指向指定上车区。若没听清，要求再说一次。|Yes, I am walking toward it now.|看见标识，正走过去|Could you repeat the zone number?|没听清区域编号',
'What name is the ride under?|Can we confirm the name on the booking?|Is this the ride you booked?|Can we verify the booking?|见面时核对订单与车牌，再确认目的地。|The booking is under Lee. Can I check the plate?|核对车牌|It is under Lee. Are we going to the Central Hotel?|核对目的地']],
['通信门店店员','说明上网需求，选择 SIM 或 eSIM，并现场确认移动数据能用。','prepaid|预付费的;data|移动数据;activate|激活','8606292',[
'What kind of plan are you looking for?|How long do you need service?|Do you need calls as well as data?|How much data will you need?|说明停留时间以及要不要通话服务。|I need a prepaid plan for a month.|一个月预付费|I mainly need data for maps and messages.|主要上网用地图和消息',
'Does your phone support eSIM?|Can your phone use an eSIM?|Do you need a physical SIM card?|Which type of SIM works with your phone?|区分实体卡和 eSIM，不确定时请店员帮忙查看。|It supports eSIM. How do I activate it?|支持 eSIM，问如何激活|I am not sure. Could you check my phone?|请店员帮忙确认',
'Can you try using mobile data now?|Can you load a page with Wi-Fi off?|Is your data connection working?|Does the internet work on your phone now?|关闭 Wi-Fi 做一次测试，确认真的连上移动网络。|Yes, the page loaded. How do I check my balance?|已连通，再问余额|It still says no service. Could you check the activation?|仍无服务，请检查激活状态']]
];
const arrivalIPA=['ˈblæŋkɪt|ˌoʊvərˈhɛd bɪn|ˈʌpraɪt','ˈpɜrpəs|steɪ|əˈdrɛs','dɪˈklɛr|siːld|ɪnˈspɛkt','ˌkærəˈsɛl|kleɪm tæɡ|ˈmɪsɪŋ','kəˈnɛkʃən|dɪˈleɪ|ˈbɔrdɪŋ pæs','ˈpɪkʌp|ˈlɛvəl|ˈlaɪsəns pleɪt','ˌpriːˈpeɪd|ˈdeɪtə|ˈæktəveɪt'];
const pos=['名词 名词 形容词','名词 动词 名词','动词 形容词 动词','名词 名词 形容词','名词 名词 名词','名词 名词 名词','形容词 名词 动词'];
const keyExamples=['Could I have a blanket?|Is there room in the overhead bin?|Please put your seat upright.','What is the purpose of your visit?|I plan to stay for two weeks.|Here is the address.','I have some food to declare.|The package is sealed.|You may inspect this bag.','Which carousel is it?|Here is my claim tag.|My blue bag is missing.','I missed my connection.|How long is the delay?|Here is my boarding pass.','Where is the pickup area?|Which level are you on?|Can I check the license plate?','I need a prepaid plan.|My mobile data is working.|How do I activate the card?'];
const exampleZh=['能给我一条毯子吗？|头顶行李架还有位置吗？|请把座椅靠背调直。','来访目的是？|我计划停留两周。|这是地址。','我有食品要申报。|包装密封着。|您可以检查这个包。','是哪个行李转盘？|这是行李凭条。|我的蓝色包不见了。','我错过了转机。|延误多久？|这是我的登机牌。','接人区在哪？|你在哪一层？|可以核对车牌吗？','我需要预付费套餐。|移动数据可以用了。|这张卡如何激活？'];
const arrivalWords={};
arrivals.forEach((c,i)=>{c[4]=c[4].map(row=>row.split('|'));c[2]=c[2].split(';').map((pair,j)=>{const [w,m]=pair.split('|');lex[w]??={ipa:arrivalIPA[i].split('|')[j],def:pos[i].split(' ')[j]+'·'+m};arrivalWords[w]={en:keyExamples[i].split('|')[j],zh:exampleZh[i].split('|')[j],title:usDirectory[0].tasks[i]};return w})});
const previousSamples=samples;samples=w=>[...(arrivalWords[w]?[arrivalWords[w]]:[]),...previousSamples(w)];
const taskLabels=[['机上服务','空乘沟通、餐饮与客舱需求'],['入境问询','来访目的、停留时间与住址'],['海关申报','携带物品与行李检查'],['行李提取','寻找转盘、报失与追踪'],['转机与延误','登机口、改签与行程确认'],['机场接送','上车位置、车牌与目的地'],['手机与网络','套餐、SIM 卡与网络开通']];
const chapterPhotos=[32234064,14883357,18756798,12081286,35434464,32800582,8606292,6348097,7803649,8606292,30167819,3783091];
catalog=function(){nav(3);app.innerHTML=crumbs([rootTrail[0],['场景']])+'<div class="directoryTitle"><small>AMERICAN LIFE ENGLISH</small><h1>生活英语场景</h1><p>12 个主题 · 97 个生活任务</p></div><div class="topicGrid directoryGrid">'+usDirectory.map((g,i)=>photoTile(chapterPhotos[i],'<small>'+String(i+1).padStart(2,'0')+'</small><h2>'+g.name+'</h2><p>'+g.tasks.length+' 个任务</p>','usChapter('+i+')')).join('')+'</div>'};
function usChapter(i){nav(3);up(catalog);const g=usDirectory[i];app.innerHTML=crumbs([...rootTrail,[g.name]])+'<div class="directoryTitle"><small>'+g.en+'</small><h1>'+g.name+'</h1></div><div class="tiles">'+g.tasks.map((name,j)=>{const id=(i+1)+'.'+(j+1);if(i===0)return photoTile(arrivals[j][3],'<small>'+id+'</small><h2>'+taskLabels[j][0]+'</h2><p>'+taskLabels[j][1]+'</p>','arrivalHome('+j+')');if(i===2&&j===0)return photoTile(1833769,'<small>3.1</small><h2>'+name+'</h2><p>进入咖啡馆</p>','venue(0,0)');return '<article class="topic"><small>'+id+' · 待开发</small><h3>'+name+'</h3></article>'}).join('')+'</div>'}
const oldVenue=venue;venue=function(i,j){oldVenue(i,j);if(i===0&&j===0){up(()=>usChapter(2));const trail=app.querySelector('.trail');if(trail)trail.outerHTML=crumbs([...rootTrail,['餐饮与点餐','usChapter(2)'],['咖啡店点咖啡']])}};
const legacyTrail=venueTrail;venueTrail=function(l){if(l.sub==='咖啡馆')return crumbs([...rootTrail,['餐饮与点餐','usChapter(2)'],['咖啡店点咖啡','venue(0,0)'],['练习']]);return legacyTrail(l)};
const arrivalTitles=[
 ['提出机上需求','收纳随身行李','确认座椅位置'],
 ['说明入境目的','确认停留时间','提供住宿地址'],
 ['说明携带物品','描述食品包装','配合开包检查'],
 ['寻找行李转盘','报告行李未到','描述箱子特征','留下联系方式'],
 ['确认转机目的地','说明延误影响','确认改签安排'],
 ['报出航站楼','找到指定上车区','核对乘车订单'],
 ['选择手机套餐','确认手机兼容性','测试移动网络']
];
const arrivalTranslations=[
 ['想要点什么吗？','还有什么需要帮忙的吗？','可以调直座椅靠背吗？'],
 ['您这次来访的目的是什么？','打算停留多久？','准备住在哪里？'],
 ['有什么物品需要申报？','是原包装吗？','能打开包接受检查吗？'],
 ['您乘的是哪一班飞机？','行李已经出来了吗？','能描述一下丢失的箱子吗？','我们怎么联系您？'],
 ['您要转机去哪里？','前序航班晚点了，需要换一个转机航班吗？','可以帮您订下一班有位的航班，合适吗？'],
 ['您在哪个航站楼？','能看到网约车上车点的标志吗？','这趟车是以谁的名字预订的？'],
 ['您在找什么样的套餐？','您的手机支持 eSIM 吗？','现在能试一下移动数据吗？']
];
const branchRows=[
 ['确认饮水偏好','Would you like ice?', '水里要加冰吗？','Ice or no ice?|With ice?|Do you want ice in your water?','空乘拿起冰桶，在倒水前确认。','No ice, please.|不要冰','With ice, thanks.|要冰'],
 ['介绍探亲对象','Who are you visiting?', '您来看谁？','Who will you visit?|Are you visiting family?|Which family member are you visiting?','已经提到探亲，现在要说清和对方的关系。','My sister lives here.|姐姐住在这里','I am visiting my sister and her family.|来看姐姐一家'],
 ['说明食品种类','What kind of fruit is it?', '是什么水果？','Which fruit did you bring?|What is inside the package?|Can you tell me what fruit you have?','工作人员在核对果干种类，可以说出品名或出示标签。','It is dried mango.|是芒果干','Here is the label.|出示标签'],
 ['补充行李数量','How many bags are missing?', '有几件行李没到？','Is it just one suitcase?|Are you missing both bags?|How many did you check?','报失柜台要区分托运总数和未到件数。','Just one suitcase.|仅缺一件','I checked two bags. One is missing.|托运两件，少一件'],
 ['比较当天班次','Would a later flight tonight work?', '今晚晚一点的航班可以吗？','Can you travel later tonight?|Is an evening flight okay?|Would tonight still work for you?','柜员在试探你能接受的最晚时间。','Yes, if I arrive tonight.|可以，只要今晚到','What time would I arrive?|先问抵达时间'],
 ['重新确认区域','Can you see zone four?', '能看到四号区吗？','Are you near zone four?|Is zone four in front of you?|Do you see a four on the sign?','通话中容易听错数字，可以重复确认。','Yes, zone four. I see it.|确认看到四号区','Not yet. Please wait for me.|没看到，请稍等'],
 ['请店员协助检查','Can you open your phone settings?', '能打开手机设置吗？','Could you open settings?|Can we look at your phone settings?|Do you see the settings on your phone?','你还不确定手机是否支持 eSIM，请店员带你检查。','Yes. What should I look for?|打开后询问下一步','Could you show me where to look?|请对方示范']
];
const responseTips=[
 ['Could I have …? 后面换成你想要的饮品。','同一个请求句式也能用来索取物品；单件可数物品前加 a。','用 help me with … 指出需要协助的物件。','用 Where can I put …? 询问放置位置。','先用 Of course 接受提醒，再用 enough 确认程度。','用 show me how 请对方示范操作。'],
 ['用 I am here to + 动词说明目的。','用 on vacation 表示度假，不需要另加动词。','用 for + 时长，再给出离境日期。','先回答天数，再用 My flight home is … 补充返程安排。','用 at + 住宿地点，再递上地址。','用所有格说明住在谁家。'],
 ['用 I have … 告知物品，再问是否需要申报。','用 in my bag 补充物品所在位置。','用 still sealed 强调包装仍密封。','用过去式 opened 说明何时拆封。','用 right here 一边说明一边出示物品。','用 Do you mean A or B? 确认对方指哪一件。'],
 ['用 Flight + 航班号，再问 Which carousel …?','用 flew in from + 城市补充航班来源。','用 has stopped 描述已经发生、影响当前的情况。','用 still missing 强调还有一件没拿到。','按大小、颜色、物品顺序描述，再出示凭条。','用 with + 特征让对方更容易认出箱子。','用 Could I have …? 索取后续查询编号。','用 … works best 指定最方便的联系方式。'],
 ['用 connecting to + 城市，再询问登机口。','用 Has … changed? 确认信息是否有更新。','用 Is there another …? 寻找替代航班。','用 the earliest 限定想要的出发时间。','先接受，再用 Where can I get …? 问领取地点。','用 Before you … 先厘清行李安排。'],
 ['用 at + 航站楼、by + 门号逐步缩小位置。','先报所在区域，再用 Which level …? 确认楼层。','用 walking toward … 表示正朝标识走。','用 Could you repeat …? 请对方重说数字。','用 under + 姓名报出预订人，再核对车牌。','用 Are we going to …? 在上车前核对地址。'],
 ['用 for + 时长描述预付费需求。','用 mainly need … 说明最重要的用途。','用 How do I …? 询问具体操作。','先说 I am not sure，再请对方检查。','用过去式报告测试结果，再询问余额。','用 It still says … 复述屏幕提示，便于排查。']
];
const courseOffset=lessons.length;
const arrivalStops=[];
function registerExchange(i,id,title,row,zh,next){
 exchange(id,title,row[0],zh,[[row[5],row[6],next],[row[7],row[8],next]]);
 variants[id]=row.slice(1,4).map(en=>({en}));
 coaching[id]=[row[4],row[6]+'。留意表达：'+row[5].split(/[.?!]/)[0]+'。',row[8]+'。可以复用：'+row[7].split(/[.?!]/)[0]+'。'];
 for(const s of [{en:row[0],zh},...routes[id].answers])routeSamples.push({...s,title});
 variants[id].forEach(s=>listeningSamples.push({...s,zh,title}));
}
arrivals.forEach((c,i)=>{
 const k=courseOffset+i,ids=c[4].map((_,j)=>'arrival'+i+'_'+j);
 const stops=ids.map((id,j)=>[id,arrivalTitles[i][j]]);
 c[4].forEach((row,j)=>registerExchange(i,ids[j],arrivalTitles[i][j],row,arrivalTranslations[i][j],ids[j+1]||null));
 const [title,en,zh,alts,note,a,b]=branchRows[i],id='arrival'+i+'_extra';
 const j=[0,0,0,1,1,1,1][i],choice=[0,0,1,1,0,1,1][i];
 registerExchange(i,id,title,[en,...alts.split('|'),note,...a.split('|'),...b.split('|')],zh,ids[j+1]);
 ids.forEach((node,t)=>{coaching[node][1]=responseTips[i][2*t];coaching[node][2]=responseTips[i][2*t+1]});
 routes[ids[j]].answers[choice].next=id;stops.splice(j+1,0,[id,title]);arrivalStops.push(stops);
 starts[k]=ids[0];lessons.push({arrival:i,role:c[0],cat:usDirectory[0].name,sub:usDirectory[0].tasks[i],title:usDirectory[0].tasks[i],lines:c[4].flatMap((r,j)=>[{en:r[0],zh:arrivalTranslations[i][j]},{en:r[5],zh:r[6]}])});
});
const arrivalEnglish=['In the cabin','At passport control','At customs','At baggage claim','Making a connection','At rideshare pickup','Getting connected'];
function arrivalHome(i){
 nav(3);up(()=>usChapter(0));const c=arrivals[i],k=courseOffset+i,stops=arrivalStops[i];
 const trail=crumbs([...rootTrail,[usDirectory[0].name,'usChapter(0)'],['1.'+(i+1)]]);
 const groups=i===0?cabinGroups():[['开始沟通',stops.slice(0,1)],['确认与应变',stops.slice(1,-1)],['确认与收尾',stops.slice(-1)]];
 app.innerHTML=trail+'<div class="cover" style="background-image:linear-gradient(90deg,#131510ed,#13151044),url(photos/'+c[3]+'.jpg)"><div><small>ARRIVAL CONVERSATIONS　/　1.'+(i+1)+'</small><h1>'+arrivalEnglish[i]+'<span>'+usDirectory[0].tasks[i]+'</span></h1><p>'+c[1]+'</p>'+btn('从头开始练习 →','startArrival('+i+')')+'</div></div><h2>专项练习</h2>'+groups.map(([label,items])=>'<section class="practiceGroup"><h3>'+label+'</h3><div class="pills">'+items.map(([id,name])=>btn(name,"startSpecial('"+id+"',"+k+")")).join('')+'</div></section>').join('');
}
function startArrival(i){const k=courseOffset+i;delete state.runs[k+'-'+starts[k]];launch(k)}
function nextArrivalStop(r){const i=lessons[r.k].arrival,stops=arrivalStops[i],next=stops[stops.findIndex(x=>x[0]===r.start)+1];return next?btn('下一个专项 · '+next[1]+' →',"startSpecial('"+next[0]+"',"+r.k+")",'solid'):btn('返回专项菜单','arrivalHome('+i+')','solid')}
function arrivalPanel(r){const i=lessons[r.k].arrival,c=arrivals[i];return '<aside class="counter"><img class="counterphoto" alt="" src="photos/'+c[3]+'.jpg"><small>'+c[0]+'　/　现场提示</small><h2>'+routes[r.node].title+'</h2><p>'+coaching[r.node][0]+'</p><div class="row">'+nodeWords[r.node].map(w=>btn(w,"wordCard('"+w+"')")).join('')+'</div></aside>'}
const otherTrail=venueTrail;venueTrail=function(l){if(l.arrival===undefined)return otherTrail(l);return crumbs([...rootTrail,[l.cat,'usChapter(0)'],[l.sub,'arrivalHome('+l.arrival+')'],['对话练习']])};
const nodeWords={};
const reviewTerms=[
 ['blanket water help','overhead bin|bag|help','upright seat raise','ice water drink'],
 ['purpose visit vacation','stay weeks flight','address hotel apartment','sister family visit'],
 ['declare food fruit','packaging sealed opened','inspection carry suitcase','fruit mango label'],
 ['flight number carousel','missing carousel waiting','handle ribbon claim','reference track contact','missing checked both'],
 ['connection gate destination','delay rebooking earliest','booking boarding pass','tonight later arrive'],
 ['terminal door level','pickup zone sign','plate booking name','four zone repeat'],
 ['prepaid data month','physical esim activate','mobile balance activation','settings phone open']
];
reviewTerms.forEach((items,i)=>items.forEach((terms,j)=>{nodeWords['arrival'+i+'_'+(j===items.length-1?'extra':j)]=terms.includes('|')?terms.split('|'):terms.split(' ')}));
nodeWords.arrival4_2=['booking','boarding pass','departure'];
const cabinLessons=[
 ['findseat','寻找座位','Can I see your boarding pass?','可以看一下登机牌吗？','Which row are you in?|What is your seat number?|Do you need help finding your seat?','登机后先看排号，再找座位字母。','I am in row ten. Is this my seat?|报排号，请对方确认','Could you show me where to sit?|请空乘带路','row|seat|boarding pass'],
 ['swap','询问换座','Would you like me to check for another seat?','要我看看是否有其他座位吗？','Do you prefer the aisle?|Are you hoping for a window seat?|Should I check for an available seat?','说明偏好，让空乘先确认有没有空位。','An aisle seat would be great.|希望坐过道','Could I sit by the window?|希望靠窗','aisle|window|available'],
 ['meal','选择机上餐食','Chicken or pasta?','要鸡肉还是意面？','Which meal would you like?|Would you prefer chicken or pasta?|Can I offer you the pasta?','餐车到你这排时，空乘通常直接报主菜。','The chicken, please.|明确选择鸡肉','Is there a vegetarian meal?|询问素食餐','chicken|pasta|meal'],
 ['diet','确认餐食配料','Would you like to check the ingredients?','您想确认一下配料吗？','Can I show you the label?|Do you have a food allergy?|Would you like the ingredient list?','有饮食限制时，请空乘出示标签，再自行决定。','Could I see the label, please?|先看食品标签','I have a nut allergy. Does this contain nuts?|说明过敏并询问配料','ingredients|allergy|label'],
 ['snack','加点零食','Would you like a snack?','要来点零食吗？','Anything else to eat?|Would you like some crackers?|Can I offer you a snack?','正餐之外想加点小食，也可以问是否收费。','Some crackers, please.|想要饼干','Is the snack included?|确认是否包含','snack|crackers|included'],
 ['comfort','毛毯与枕头','Would you like a pillow?','要一个枕头吗？','Are you cold?|Can I bring you a blanket?|Do you need anything to get comfortable?','长途飞行时，可以描述冷暖或直接提出需求。','A blanket would be great.|想要毛毯','Just a pillow, thanks.|只需要枕头','pillow|blanket|cold'],
 ['screen','耳机与屏幕','Is your screen working?','您的屏幕能用吗？','Do you need headphones?|Can you hear the movie?|Is there a problem with the sound?','说明是没有声音还是屏幕无法使用。','There is no sound in my headphones.|耳机没有声音','Could you reset the screen?|请求重启屏幕','screen|headphones|sound'],
 ['lav','询问洗手间','Are you looking for the restroom?','您在找洗手间吗？','Do you need the lavatory?|Are you waiting for the restroom?|Would you like directions to the restroom?','机上标识常用 lavatory；交流时也可以说 restroom。','Yes, where is the nearest one?|询问最近的位置','Is this restroom occupied?|确认是否有人','restroom|lavatory|occupied'],
 ['tray','收走餐盘','May I take your tray?','我可以收走您的餐盘吗？','Are you finished with your meal?|Can I clear this away?|Any trash for me?','空乘经过收餐具时，可以交出餐盘或请求稍等。','Yes, I am finished. Thank you.|已经用完','Could I keep the water, please?|请留下饮用水','tray|finished|trash'],
 ['landing','确认抵达时间','Do you need the local arrival time?','您想知道当地抵达时间吗？','Would you like the local time?|Are you checking your connection?|Do you need help with your next flight?','准备落地时，可询问当地时间或下一程航班信息。','What time do we land?|问预计落地时间','Where can I check my connecting gate?|问转机登机口','local|land|connection']
];
for(const [id,title,prompt,zh,alts,note,a,b,words] of cabinLessons){
 registerExchange(0,id,title,[prompt,...alts.split('|'),note,...a.split('|'),...b.split('|')],zh,null);
 nodeWords[id]=words.split('|');
}
const cabinSections=[['登机与就座',['findseat','swap','arrival0_1']],['饮水与机上餐饮',['arrival0_0','arrival0_extra','meal','diet','snack','tray']],['客舱服务',['comfort','screen','lav']],['下降与抵达',['arrival0_2','landing']]];
function cabinGroups(){return cabinSections.map(([label,ids])=>[label,ids.map(id=>[id,routes[id].title])])}
arrivalStops[0]=cabinGroups().flatMap(g=>g[1]);
starts[courseOffset]='findseat';
for(const [id,next] of Object.entries({findseat:'swap',swap:'arrival0_1',arrival0_1:'arrival0_0',arrival0_extra:'meal',meal:'snack',diet:'snack',snack:'tray',tray:'screen',comfort:'meal',screen:'lav',lav:'arrival0_2',arrival0_2:'landing'}))routes[id].answers.forEach(a=>a.next=next);
routes.arrival0_0.answers[1].next='comfort';
routes.meal.answers[1].next='diet';
function skipArrival(r){const i=lessons[r.k].arrival,stops=arrivalStops[i],next=stops[stops.findIndex(s=>s[0]===r.node)+1];return next?btn('下一场景 · '+next[1]+' →',"startSpecial('"+next[0]+"',"+r.k+")"):btn('返回专项菜单','arrivalHome('+i+')')}
