// Wording and listening cues for each exchange. Learners can play each line independently.
const variants={};
for(const row of `order|Hello, welcome in!~进门时打招呼，可以先回 Hello。|How can I help you?~走到柜台后，店员邀请你说明来意。|What can I get started for you?~开始接单，可以直接报饮品。
recommend|Our latte is a good choice.~店员在给建议。|How about a latte?~用简短问句推荐拿铁。|Do you like drinks with milk?~先问口味，再帮你挑。
milk|What kind of milk would you like?~开放式询问奶类。|Is regular milk okay?~确认默认牛奶。|Would you prefer oat milk?~提出燕麦奶作为备选。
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
task3|Where would you like to sit?|Inside or outside?|Would you prefer a window table?
end3|Can I get you a menu?|Do you need menus?|Would you like to see our menu?
task4|Where are we going?|What is your destination?|Where would you like to go?
end4|Need a receipt?|Can I give you a receipt?|Receipt for the ride?
task5|Which train is yours?|What train are you on?|Are you taking the next train?
end5|Can I help with that bag?|Need a hand with your luggage?|Should I take your bag?
task6|Window or aisle for you?|Do you have a seat preference?|Would you prefer the window?
end6|Are you checking any luggage?|Any bags for the hold?|Do you have a bag to check?
task7|How many nights?|Are you staying one night?|How long will you be with us?
end7|Would you like a second key?|Is one key enough?|How many keys would you like?
task8|Which size do you need?|What size are you looking for?|Would you like a different size?
end8|Do you want to try it on?|Would you like a fitting room?|Shall I show you where to change?
task9|Where do you need to go?|What place are you looking for?|Where are you headed?
end9|Do you have a map with you?|Can you show me your map?|Is there a map on your phone?
task10|What time works for you?|When can you meet?|Are you free after lunch?
end10|Where works for you?|Do you have a place in mind?|Would the office work?
task11|What do you do for fun?|Any hobbies?|How do you spend your free time?
end11|Should we meet again?|Would you like to get together again?|When can we do this again?
task12|Air or regular mail?|Which service would you like?|Do you want to send it by air?
end12|Receipt today?|Can I get you a receipt?|Would you like your receipt?`.split('\n')){
 const [id,...lines]=row.split('|');variants[id]=lines.map(line=>{const [en,cue]=line.split('~');return {en,cue}});
}
function heardOtherWays(id){
 return '<section class="heard"><h3>现场也可能听到</h3>'+variants[id].map(({en,cue},i)=>'<div><p>'+tokens(en)+'</p>'+btn('▷ 朗读','speak(variants[\''+id+'\']['+i+'].en)')+(cue?'<small>'+cue+'</small>':'')+'</div>').join('')+'</section>';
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
