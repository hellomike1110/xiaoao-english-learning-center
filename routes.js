// Each exchange offers different intentions, with the next turn selected by the learner.
const routes={};
function exchange(id,title,prompt,translation,answers){
 routes[id]={title,prompt,translation,answers:answers.map(([en,zh,next,price=0])=>({en,zh,next,price}))};
}
exchange('order','看菜单点单','What would you like to drink?','今天想喝什么？',[
 ['A latte, please.','来一杯拿铁。','milk',4.5],['An espresso, please.','来一杯浓缩。','shot',3],['An iced tea, please.','来一杯冰茶。','sugar',3.5],['What do you recommend?','有什么推荐？','recommend']]);
exchange('recommend','询问推荐','Our latte is smooth. Do you like milk?','我们的拿铁口感顺滑。你喜欢加奶吗？',[['Yes, a latte sounds good.','好，来一杯拿铁。','milk',4.5],['Just an espresso, thanks.','来一杯浓缩就好。','shot',3]]);
exchange('milk','选择奶类','Regular milk or oat milk?','普通牛奶还是燕麦奶？',[['Oat milk, please.','请用燕麦奶。','temp',.5],['Regular milk is fine.','普通牛奶就好。','temp']]);
exchange('temp','冷热与冰量','Hot or iced?','热的还是冰的？',[['Hot, please.','要热的。','food'],['Iced, with less ice.','冰的，少冰。','food']]);
exchange('shot','调整浓度','Would you like a double shot?','想要双份浓缩吗？',[['Yes, a double shot.','要双份。','food',1],['A single shot is fine.','单份就好。','food']]);
exchange('sugar','调整甜度','Would you like sugar?','要加糖吗？',[['No sugar, thanks.','不加糖，谢谢。','food'],['Just a little sugar.','只加一点糖。','food']]);
exchange('food','追加点心','Anything to eat?','要点吃的吗？',[['A muffin, please.','加一个松饼。','place',2.5],['Is the muffin fresh?','松饼是新鲜的吗？','fresh'],['Just the drink, thanks.','只要饮料。','place']]);
exchange('fresh','询问点心','Yes, we bake them here.','是的，我们在店里烘焙。',[['Great, one muffin.','好，要一个松饼。','place',2.5],['Maybe next time.','下次吧。','place']]);
exchange('place','堂食或打包','For here or to go?','堂食还是带走？',[['For here, please.','堂食。','pay'],['To go, please.','打包。','pay']]);
exchange('pay','结账与收据','How would you like to pay?','想怎么付款？',[['By card, please.','刷卡。','receipt'],['Cash, please.','付现金。','receipt']]);
exchange('receipt','索取收据','Would you like a receipt?','需要收据吗？',[['Yes, a receipt, please.','请给我收据。','pickup'],['No receipt, thanks.','不用收据。','pickup']]);
exchange('pickup','取餐与核对','Here is your order.','这是您的订单。',[['Perfect, thank you.','正好，谢谢。',null],['Sorry, this is not my order.','不好意思，这不是我点的。','fix']]);
exchange('fix','处理错单','Sorry about that. Can I see your order?','抱歉。可以看一下您的订单吗？',[['Yes, here it is.','可以，在这里。','resolve'],['Could you check the name?','能核对一下名字吗？','resolve']]);
exchange('resolve','确认更换','Here is the correct order.','这是更换后的订单。',[['Thank you for checking.','谢谢你帮我核对。',null]]);
exchange('clear','收拾与外带','Can I clear your table?','我可以收拾桌面吗？',[['Yes, I am finished.','可以，我用完了。',null],['Could I have a bag for this?','可以给我一个袋子打包吗？','bag']]);
exchange('bag','索要打包袋','A paper bag?','纸袋可以吗？',[['Yes, that is perfect.','可以，正合适。',null]]);
const more=[
[3,'Which table would you like?','想坐哪桌？','By the window.|靠窗。','Outside, please.|请安排室外。','Would you like a menu?','需要菜单吗？','Yes, please.|需要。','Just water for now.|暂时只要水。'],
[4,'Where should I drop you off?','在哪里下车？','At the airport.|在机场。','At the station.|在车站。','Would you like a receipt?','要收据吗？','Yes, please.|请给我。','No, thanks.|不用了。'],
[5,'Which train are you taking?','您乘哪班列车？','The early train.|早班车。','The next train.|下一班。','Do you need help with your bag?','需要帮忙拿包吗？','Yes, thank you.|好的，谢谢。','No, I can manage.|不用，我拿得动。'],
[6,'Which seat would you prefer?','更喜欢哪个座位？','An aisle seat.|过道座位。','A window seat.|靠窗座位。','Any bags to check?','有行李要托运吗？','Just one bag.|只托运一个包。','No bags to check.|没有托运行李。'],
[7,'How long are you staying?','您住多久？','One night.|一晚。','Two nights.|两晚。','Do you need another key?','还需要一张房卡吗？','Yes, one more.|需要，再来一张。','One is fine.|一张就行。'],
[8,'What size would you like?','想要什么尺码？','A smaller size.|小一号。','A larger size.|大一号。','Would you like to try it on?','想试穿吗？','Yes, where can I change?|想，在哪换衣服？','No, thanks.|不用了。'],
[9,'Where are you going?','你要去哪？','The train station.|火车站。','The airport.|机场。','Do you have a map?','有地图吗？','Yes, here it is.|有，在这。','No, could you show me?|没有，你能指给我看吗？'],
[10,'When are you free?','什么时候有空？','After lunch.|午饭后。','Tomorrow morning.|明天早晨。','Where should we meet?','在哪见面？','At the office.|在办公室。','At the cafe.|在咖啡馆。'],
[11,'What do you like to do?','你喜欢做什么？','I like to cook.|我喜欢做饭。','I like to travel.|我喜欢旅行。','Would you like to meet again?','想再聚聚吗？','Yes, tomorrow?|好，明天吗？','Maybe next week.|或许下周。'],
[12,'How would you like to send it?','打算如何邮寄？','By air, please.|请用航空。','Regular mail, please.|普通邮寄。','Do you need a receipt?','需要收据吗？','Yes, please.|需要。','No, thanks.|不用了。']
];
for(const [k,p,z,a,b,p2,z2,c,d] of more){
 const option=(s,next)=>[...s.split('|'),next];
 exchange('task'+k,lessons[k].title,p,z,[option(a,'end'+k),option(b,'end'+k)]);
 exchange('end'+k,'进一步沟通',p2,z2,[option(c,null),option(d,null)]);
}
const starts=['order','food','clear',...more.map(x=>'task'+x[0])];
for(const row of `would wʊd 情态动词·愿意；用于礼貌请求
like laɪk 动词·喜欢｜介词·像
drink drɪŋk 名词·饮料｜动词·喝
espresso ɛˈsprɛsoʊ 名词·浓缩咖啡
tea tiː 名词·茶
recommend ˌrɛkəˈmɛnd 动词·推荐
our aʊr 限定词·我们的
smooth smuːð 形容词·顺滑的
milk mɪlk 名词·奶
sounds saʊndz 动词·听起来
good ɡʊd 形容词·好的
just dʒʌst 副词·仅仅；刚好
regular ˈrɛɡjələr 形容词·普通的
oat oʊt 名词·燕麦
fine faɪn 形容词·可以接受的
with wɪð 介词·带有
less lɛs 限定词·更少
ice aɪs 名词·冰
double ˈdʌbəl 形容词·双份的
shot ʃɑt 名词·一份浓缩咖啡
single ˈsɪŋɡəl 形容词·单份的
sugar ˈʃʊɡər 名词·糖
no noʊ 限定词·没有｜感叹词·不
little ˈlɪtəl 形容词·少量的
eat iːt 动词·吃
fresh frɛʃ 形容词·新鲜的
we wiː 代词·我们
bake beɪk 动词·烘焙
them ðɛm 代词·它们
great ɡreɪt 形容词·很好的
maybe ˈmeɪbi 副词·也许
next nɛkst 形容词·下一个
time taɪm 名词·时间；次
how haʊ 副词·怎样
pay peɪ 动词·付款
card kɑrd 名词·卡
cash kæʃ 名词·现金
receipt rɪˈsiːt 名词·收据
order ˈɔrdər 名词·订单｜动词·点单
perfect ˈpɜrfɪkt 形容词·正合适的
sorry ˈsɑri 形容词·抱歉的
not nɑt 副词·不
about əˈbaʊt 介词·关于
that ðæt 代词·那个
see siː 动词·看
could kʊd 情态动词·可以
check tʃɛk 动词·核对；托运
correct kəˈrɛkt 形容词·正确的
checking ˈtʃɛkɪŋ 动词·核对（现在分词）
clear klɪr 动词·清理
am æm 动词·be 的第一人称单数现在时
paper ˈpeɪpər 名词·纸
outside ˌaʊtˈsaɪd 副词·在外面
menu ˈmɛnjuː 名词·菜单
water ˈwɔtər 名词·水
now naʊ 副词·现在
should ʃʊd 情态动词·应该
drop drɑp 动词·放下
off ɔf 副词·离开（drop off 让人下车）
at æt 介词·在
taking ˈteɪkɪŋ 动词·乘坐（现在分词）
early ˈɜrli 形容词·早的
need niːd 动词·需要
manage ˈmænɪdʒ 动词·应付
prefer prɪˈfɜr 动词·更喜欢
bags bæɡz 名词·包（复数）
long lɔŋ 副词·长久
staying ˈsteɪɪŋ 动词·停留（现在分词）
night naɪt 名词·夜晚
nights naɪts 名词·夜晚（复数）
another əˈnʌðər 限定词·另外一个
key kiː 名词·钥匙；房卡
more mɔr 限定词·更多的
larger ˈlɑrdʒər 形容词·更大的
try traɪ 动词·尝试
on ɑn 副词·穿上
change tʃeɪndʒ 动词·换衣服；改变
map mæp 名词·地图
show ʃoʊ 动词·展示
me miː 代词·我（宾格）
when wɛn 副词·何时
morning ˈmɔrnɪŋ 名词·早晨
meet miːt 动词·见面
office ˈɔfɪs 名词·办公室
cafe kæˈfeɪ 名词·咖啡馆
cook kʊk 动词·烹饪
travel ˈtrævəl 动词·旅行
again əˈɡɛn 副词·再一次
week wiːk 名词·星期
send sɛnd 动词·寄送
air ɛr 名词·航空；空气
mail meɪl 名词·邮件
`.trim().split('\n')){const [word,ipa,...meaning]=row.split(' ');lex[word]={ipa,def:meaning.join(' ')}}
// New answers are appended to preserve saved dialogue indices.
routes.order.answers.push({en:'An Americano, please.',zh:'请给我一杯美式。',next:'temp',price:3.5});
routes.food.answers.push({en:'Do you have a vegetarian sandwich?',zh:'有素食三明治吗？',next:'sandwich',price:0});
exchange('sandwich','挑选三明治','Yes, we have a vegetarian sandwich.','有，我们有素食三明治。',[['One sandwich, please.','请给我一个三明治。','place',5],['Just the drink, thanks.','只要饮料，谢谢。','place']]);
Object.assign(lex,{americano:{ipa:'əˌmɛrɪˈkɑnoʊ',def:'名词·美式咖啡'},vegetarian:{ipa:'ˌvɛdʒəˈtɛriən',def:'形容词·素食的｜名词·素食者'},sandwich:{ipa:'ˈsænwɪtʃ',def:'名词·三明治'}});
exchange('size','选择杯型','What size would you like?','想要多大的杯型？',[['Small, please.','请给我小杯。','temp'],['A medium, please.','请给我中杯。','temp']]);
routes.order.answers.at(-1).next='size';
exchange('cupname','留下取餐名字','Can I get a name for the order?','可以留个取餐名字吗？',[['Lee, please.','写李就行。','pickup'],['My name is Lee.','我姓李。','pickup']]);
routes.receipt.answers.forEach(a=>a.next='cupname');
