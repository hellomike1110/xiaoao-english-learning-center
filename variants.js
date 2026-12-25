// Wording and listening cues for each exchange. Learners can play each line independently.
const variants={};
for(const row of `order|Hello, welcome in!~进门时打招呼，可以先回 Hello。|How can I help you?~走到柜台后，店员邀请你说明来意。|What can I get started for you?~开始接单，可以直接报饮品。|What can I get for you today?~美式咖啡店最常用的开场问法。|Ready to order?~看到你在看菜单后，确认是否准备好了。|What are we having today?~轻松熟络一点的店员开场。
recommend|Our latte is a good choice.~店员在给建议。|How about a latte?~用简短问句推荐拿铁。|Do you like drinks with milk?~先问口味，再帮你挑。
milk|What kind of milk would you like?~开放式询问奶类。|Is regular milk okay?~确认默认牛奶。|Would you prefer oat milk?~提出燕麦奶作为备选。|Any milk preference?~快速确认奶类偏好。|Whole milk or plant-based?~询问全脂奶还是植物奶。
temp|Would you like that hot or iced?~完整问冷热。|Is that an iced drink?~确认刚听到的温度。|Hot for you today?~简短确认热饮。
shot|Single or double?~在浓缩机旁确认份数。|One shot or two?~用数字问份数。|Would you like another shot?~询问是否加浓缩。
sugar|Any sugar in that?~快速询问加糖。|How sweet would you like it?~询问甜度。|Is it okay without sugar?~确认不加糖。
food|Anything from the bakery?~指向点心柜，问要不要加餐。|Would you like something to eat with that?~询问是否给饮品配些吃的。|Just the drink today?~确认只要饮料，仍可提出加餐。
fresh|We baked them this morning.~说明今早烤制。|Fresh today!~简短说明是今天做的。|Yes, these are fresh.~肯定地回答新鲜度问题。
sandwich|We have a vegetarian option.~说明有素食选项。|Yes, this one is vegetarian.~指给你看具体哪款。|Would you like the vegetarian sandwich?~确认要不要点这款。
place|Is that for here?~先确认是否堂食。|Are you taking that to go?~先确认是否带走。|Staying or taking it with you?~用动作来区分堂食与打包。
pay|Cash or card?~直接报两种付款方式。|Are you paying by card?~询问是否刷卡。|How are you paying today?~开放式询问付款方式。
receipt|Do you need your receipt?~询问要不要凭证。|Receipt for you?~收银台的简短问法。|Can I get you a receipt?~主动提供收据。
cupname|What name should I put on the cup?~要写在杯子上的名字。|Name for the order?~简短询问取餐名。|Who is the order for?~确认这份订单属于谁。
size|Small, medium, or large?~直接列杯型。|Which size for you?~简短问尺寸。|Would you like a medium?~先提出中杯供确认。
pickup|Your order is ready.~通知可以取餐。|I have an order for Lee.~按名字叫号。|Here you go!~递到手里时说，可以先核对。
fix|Could I check your receipt?~想通过收据核单。|What name is on your order?~想通过名字核单。|Let me check that for you.~表示正在核查，先等片刻。
resolve|Here is your new drink.~递上重新做的饮品。|This one is yours.~指出正确的一杯。|We have the right order now.~告知已更正。
clear|Can I take your cup?~询问能否收杯。|Are you done with this?~确认你是否用完。|May I clear these?~礼貌询问能否收餐具。
bag|Would a paper bag work?~确认纸袋合不合用。|Is a paper bag okay?~询问是否接受纸袋。|How about a paper bag?~提出用纸袋打包。
task3|Where would you like to sit?~询问你想坐的位置。|Inside or outside?~简短问室内还是室外。|Would you prefer a window table?~主动询问是否要靠窗桌。
end3|Can I get you a menu?~询问是否需要拿菜单。|Do you need menus?~直接问你们要不要菜单。|Would you like to see our menu?~礼貌询问是否先看菜单。
task4|Where are we going?~司机出发前确认目的地。|What is your destination?~较正式地询问目的地。|Where would you like to go?~礼貌询问想去哪里。
end4|Need a receipt?~下车时简短问要不要收据。|Can I give you a receipt?~主动询问是否提供收据。|Receipt for the ride?~询问是否要这次乘车的凭证。
task5|Which train is yours?~确认你要搭乘哪一班车。|What train are you on?~口语化询问车次。|Are you taking the next train?~确认是不是坐下一班。
end5|Can I help with that bag?~主动提出帮你拿包。|Need a hand with your luggage?~询问行李是否需要搭把手。|Should I take your bag?~礼貌询问是否替你提包。
task6|Window or aisle for you?~快速确认靠窗还是过道。|Do you have a seat preference?~开放式询问座位偏好。|Would you prefer the window?~先确认是否想靠窗。
end6|Are you checking any luggage?~询问是否有托运行李。|Any bags for the hold?~英式常见问法，问是否进货舱。|Do you have a bag to check?~确认有没有要托运的包。
task7|How many nights?~简短询问住几晚。|Are you staying one night?~先确认是否只住一晚。|How long will you be with us?~酒店前台礼貌问入住时长。
end7|Would you like a second key?~询问是否需要第二张房卡。|Is one key enough?~确认一张房卡够不够。|How many keys would you like?~开放式询问房卡数量。
task8|Which size do you need?~询问需要的尺码。|What size are you looking for?~礼貌询问在找多大号。|Would you like a different size?~询问是否想换个尺码。
end8|Do you want to try it on?~直接问要不要试穿。|Would you like a fitting room?~询问是否需要使用试衣间。|Shall I show you where to change?~主动提出带你去更衣处。
task9|Where do you need to go?~询问你想前往的地方。|What place are you looking for?~询问你在找哪个地点。|Where are you headed?~口语化问目的地方向。
end9|Do you have a map with you?~询问你是否随身带了地图。|Can you show me your map?~请你把地图拿出来看。|Is there a map on your phone?~询问手机上有没有地图。
task10|What time works for you?~询问什么时间合适。|When can you meet?~直接问什么时候能见面。|Are you free after lunch?~先提议午饭后是否有空。
end10|Where works for you?~询问约在哪里合适。|Do you have a place in mind?~问你有没有想好的地点。|Would the office work?~提议在办公室见面。
task11|What do you do for fun?~轻松询问平时怎么娱乐。|Any hobbies?~简短问有什么爱好。|How do you spend your free time?~问空闲时间通常怎么度过。
end11|Should we meet again?~提议下次是否再见面。|Would you like to get together again?~礼貌询问是否想再聚。|When can we do this again?~直接问下次什么时候方便。
task12|Air or regular mail?~快速确认航空还是普通邮寄。|Which service would you like?~询问想选哪种寄送服务。|Do you want to send it by air?~先确认是否走航空。
end12|Receipt today?~柜台简短问要不要收据。|Can I get you a receipt?~主动询问是否开具收据。|Would you like your receipt?~礼貌确认是否需要收据。`.split('\n')){
 const [id,...lines]=row.split('|');variants[id]=lines.map(line=>{const [en,cue]=line.split('~');return {en,cue}});
}
const extraVariants={
 travel_1_1_0:[{en:'Standard, deluxe, or a suite?',cue:'高星酒店常见问法，列举基础/豪华/套房。'},{en:'Smoking or non-smoking room?',cue:'部分国家酒店会额外确认吸烟/无烟房。'},{en:'Just the one room for tonight?',cue:'核对预订房间数量。'}],
 travel_1_1_1:[{en:'How many nights will you be staying?',cue:'直接确认入住几晚。'},{en:'When is your check-out date?',cue:'确认退房日期。'}],
 travel_2_1_0:[{en:'Passport and booking confirmation, please.',cue:'值机柜台简短直白地要护照与确认单。'},{en:'Are you checking in for the Lisbon flight?',cue:'柜员先念目的地让你核对。'}],
 travel_3_1_0:[{en:'Business or pleasure?',cue:'海关非常经典的两词快问（商务还是旅游）。'},{en:'What brings you to the country?',cue:'略正式一点的问法。'}],
 travel_4_1_0:[{en:'Jump in! Where are we heading?',cue:'司机语气轻松、口语化的开场。'},{en:'Do you have the address on your phone?',cue:'司机直接请你出示手机地址。'}],
 travel_5_1_0:[{en:'Checking in today?',cue:'前台看到你走近时的简短寒暄。'},{en:'May I see your ID or passport?',cue:'登记入住时索取证件。'}],
 travel_6_4_0:[{en:'Our house special is great today.',cue:'服务员主动推荐今天的招牌菜。'},{en:'Do you prefer something light or hearty?',cue:'按清淡或厚重口味帮你挑菜。'}],
 travel_6_5_0:[{en:'Are you all set here?',cue:'美式餐厅非常地道的“用完餐、可以买单了吗？”。'},{en:'Can I get you anything else, or just the check?',cue:'确认是否还需要加点，还是直接结账。'}]
};
const extraAnswers={
 order:[['Could I have an iced latte, please?','请给我一杯冰拿铁。'],['A cappuccino to go, please.','来一杯外带的卡布奇诺。']],
 milk:[['Almond milk, please.','请用杏仁奶。'],['Soy milk works for me.','豆奶也可以。']],
 travel_1_1_0:[['A king room on a higher floor, please.','请给我高楼层的大床房。'],['Do you have a quiet room with a balcony?','有带阳台的安静房间吗？'],['A suite for two nights, please.','请给我一间套房，住两晚。']],
 travel_1_1_1:[['Checking in Friday, checking out Monday.','周五入住，周一退房。'],['We arrive this afternoon for two nights.','我们今天下午到，住两晚。']],
 travel_2_1_0:[['Here’s my passport. I’m on the morning flight to Lisbon.','这是我的护照，我坐早班飞往里斯本。'],['Just checking in for flight 204.','我来办理 204 航班的值机。']],
 travel_3_1_0:[['Just here for sightseeing for a week.','来观光旅游一周。'],['Business meetings until Thursday.','来开商务会议，待到周四。']],
 travel_4_1_0:[['Take me to the airport terminal, please.','请送我去机场航站楼。'],['Downtown, near the main square, please.','请去市中心主广场附近。']],
 travel_5_1_0:[['Hi, checking in. The name is Lee.','你好，办理入住，姓名是李。'],['I booked online for three nights.','我在网上订了三晚。']],
 travel_6_4_0:[['What’s your most popular dish?','你们最受欢迎的菜是什么？'],['Something vegetarian would be great.','来点素食菜就很好。']],
 travel_6_5_0:[['Could I get the check, please?','请给我结账单。'],['We’re ready to pay by card.','我们准备刷卡结账。']]
};
function heardOtherWays(id){
 const list=variants[id]||[];
 const fallback=typeof routes!=='undefined'&&routes[id]?.translation?routes[id].translation:'';
 const scrollClass=list.length>3?' heardList scrollable':' heardList';
 const badge=list.length>3?'<span class="heardBadge">共 '+list.length+' 种说法 · 可向下滚动</span>':'<span class="heardBadge">'+list.length+' 种说法</span>';
 return '<section class="heard"><div class="heardHead"><h3>现场也可能听到</h3>'+badge+'</div><div class="'+scrollClass.trim()+'">'+list.map(({en,cue},i)=>{
  const zh=(cue&&cue.trim())||fallback;
  return '<div class="heardItem"><p>'+tokens(en)+'</p>'+btn('▷ 朗读','speak(variants[\''+id+'\']['+i+'].en)')+(zh?'<small>'+escapeHTML(zh)+'</small>':'')+'</div>';
 }).join('')+'</div></section>';
}
for(const row of `hello həˈloʊ 感叹词·你好
welcome ˈwɛlkəm 感叹词·欢迎
in ɪn 副词·进来｜介词·在里面
started ˈstɑrtɪd 动词·开始（过去分词）
choice tʃɔɪs 名词·选择
drinks drɪŋks 名词·饮料（复数）
kind kaɪnd 名词·种类
of əv 介词·……的
okay oʊˈkeɪ 形容词·可以接受的
today təˈdeɪ 副词·今天
sweet swiːt 形容词·甜的
without wɪˈðaʊt 介词·不加；没有
from frʌm 介词·来自
bakery ˈbeɪkəri 名词·烘焙店；烘焙区
something ˈsʌmθɪŋ 代词·某物
baked beɪkt 动词·烘烤（过去式）
these ðiːz 代词·这些
option ˈɑpʃən 名词·选项
paying ˈpeɪɪŋ 动词·付款（现在分词）
put pʊt 动词·放；写上
who huː 代词·谁
small smɔl 形容词·小的｜名词·小杯
medium ˈmiːdiəm 形容词·中等的｜名词·中杯
large lɑrdʒ 形容词·大的｜名词·大杯
ready ˈrɛdi 形容词·准备好的
let lɛt 动词·让
new nuː 形容词·新的
yours jʊrz 代词·你的东西
right raɪt 形容词·正确的
done dʌn 形容词·完成的
may meɪ 情态动词·可以
work wɜrk 动词·合适；工作
sit sɪt 动词·坐
inside ɪnˈsaɪd 副词·在室内
menus ˈmɛnjuːz 名词·菜单（复数）
destination ˌdɛstəˈneɪʃən 名词·目的地
give ɡɪv 动词·给
ride raɪd 名词·乘车行程
hand hænd 名词·手；帮助
preference ˈprɛfərəns 名词·偏好
hold hoʊld 名词·货舱
many ˈmɛni 限定词·许多
will wɪl 情态动词·将要
us ʌs 代词·我们（宾格）
second ˈsɛkənd 形容词·第二的
enough ɪˈnʌf 形容词·足够的
keys kiːz 名词·钥匙；房卡（复数）
looking ˈlʊkɪŋ 动词·看；寻找（现在分词）
different ˈdɪfrənt 形容词·不同的
want wɑnt 动词·想要
fitting ˈfɪtɪŋ 名词·试穿
room ruːm 名词·房间
shall ʃæl 情态动词·用于征求意见
place pleɪs 名词·地点
headed ˈhɛdɪd 形容词·前往……的
there ðɛr 副词·那里；用于存在句
phone foʊn 名词·电话
works wɜrks 动词·合适（第三人称单数）
mind maɪnd 名词·想法
fun fʌn 名词·乐趣
hobbies ˈhɑbiz 名词·爱好（复数）
spend spɛnd 动词·度过
together təˈɡɛðər 副词·一起
service ˈsɜrvɪs 名词·服务`.split('\n')){const [word,ipa,def]=row.split(' ');lex[word]={ipa,def}}
