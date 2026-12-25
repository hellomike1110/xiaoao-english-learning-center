// Each lesson alternates between the other speaker and the learner.
const lessons = [
['日常餐饮','咖啡馆','点一杯拿铁','店员','What can I get you?|想喝点什么？|A latte, please.|请给我一杯拿铁。|Hot or iced?|热的还是冰的？|Iced, please.|冰的，谢谢。'],
['日常餐饮','咖啡馆','追加一份点心','店员','Anything else?|还需要什么吗？|A muffin, please.|请再给我一个松饼。|For here or to go?|堂食还是带走？|For here, thanks.|堂食，谢谢。'],
['日常餐饮','咖啡馆','收拾桌面','店员','Are you finished?|您用完了吗？|Yes, thank you.|是的，谢谢。|Can I take this cup?|我可以收走这个杯子吗？|Yes, please.|可以，谢谢。'],
['日常餐饮','餐厅','预订餐桌','服务员','Table for two?|两位用餐吗？|Yes, by the window, please.|是的，请安排靠窗的位置。'],
['交通出行','出租车','告诉司机目的地','司机','Where to?|要去哪里？|The airport, please.|请去机场。'],
['交通出行','高铁','确认站台','站务员','Can I help you?|有什么需要帮忙的吗？|Which platform for the train?|这班列车在哪个站台？'],
['交通出行','飞机','办理值机','地勤','Window or aisle?|靠窗还是靠过道？|An aisle seat, please.|请给我靠过道的座位。|Any luggage?|有行李吗？|One bag, thanks.|一个包，谢谢。'],
['住宿旅行','酒店','前台入住','前台','Do you have a reservation?|您有预订吗？|Yes, under Lee.|是的，以李的名字订的。'],
['购物消费','服装店','询问尺码','店员','Can I help you?|需要帮忙吗？|A smaller size, please.|请给我小一号的。'],
['城市生活','问路','寻找地铁','路人','Where are you going?|你要去哪儿？|The station. Is it near here?|去车站。离这里近吗？'],
['工作沟通','办公室','约定时间','同事','Are you free tomorrow?|你明天有空吗？|Yes, after lunch.|有，午饭后有空。'],
['休闲社交','聚会','认识朋友','朋友','What is your name?|你叫什么名字？|My name is Lee.|我姓李。'],
['生活服务','邮局','寄送包裹','柜员','Is this package fragile?|这个包裹易碎吗？|Yes, please be careful.|是的，请小心。']
].map(([cat,sub,title,role,script])=>{const parts=script.split('|');return {cat,sub,title,role,lines:parts.filter((_,i)=>!(i%2)).map((en,i)=>({en,zh:parts[i*2+1]}))}});
// word / American IPA / part of speech and senses
const lex={};
for(const row of `what wʌt 疑问代词·什么
can kæn 情态动词·能够；可以｜名词·罐
i aɪ 代词·我
get ɡɛt 动词·取得；取来
you juː 代词·你；你们
a ə 冠词·一个（辅音音素前）
latte ˈlɑteɪ 名词·拿铁咖啡
please pliːz 副词·请｜动词·使满意
hot hɑt 形容词·热的；辣的
or ɔr 连词·或者
iced aɪst 形容词·冰镇的｜动词·ice 的过去式和过去分词
anything ˈɛniθɪŋ 代词·任何事物
else ɛls 副词·其他；另外
muffin ˈmʌfɪn 名词·松饼
for fɔr 介词·为了；供……用
here hɪr 副词·在这里
to tuː 介词·到；向｜不定式标记
go ɡoʊ 动词·去；走
thanks θæŋks 感叹词·谢谢｜名词·谢意
are ɑr 动词·be 的现在时形式
finished ˈfɪnɪʃt 形容词·结束的｜动词·finish 的过去式和过去分词
yes jɛs 感叹词·是的
thank θæŋk 动词·感谢
take teɪk 动词·拿走；乘坐
this ðɪs 限定词·这个｜代词·这
cup kʌp 名词·杯子；一杯
table ˈteɪbəl 名词·餐桌；表格
two tuː 数词·二
by baɪ 介词·在……旁边；通过
the ðə 冠词·指特定的人或事物
window ˈwɪndoʊ 名词·窗户
where wɛr 疑问副词·在哪里
airport ˈɛrpɔrt 名词·机场
help hɛlp 动词·帮助｜名词·帮助
which wɪtʃ 限定词·哪一个
platform ˈplætfɔrm 名词·站台；平台
train treɪn 名词·列车｜动词·训练
aisle aɪl 名词·过道
an ən 冠词·一个（元音音素前）
seat siːt 名词·座位｜动词·使就座
any ˈɛni 限定词·任何；一些
luggage ˈlʌɡɪdʒ 名词·行李（不可数）
one wʌn 数词·一
bag bæɡ 名词·包
do duː 助动词·构成一般疑问句｜动词·做
have hæv 动词·有
reservation ˌrɛzərˈveɪʃən 名词·预订；保留意见
under ˈʌndər 介词·在……下面；以……名义
lee liː 专有名词·李（姓氏）
smaller ˈsmɔlər 形容词·更小的（small 的比较级）
size saɪz 名词·尺码；大小
going ˈɡoʊɪŋ 动词·go 的现在分词
station ˈsteɪʃən 名词·车站
is ɪz 动词·be 的第三人称单数现在时
it ɪt 代词·它
near nɪr 介词·靠近｜形容词·近的
free friː 形容词·有空的；免费的
tomorrow təˈmɑroʊ 副词·在明天｜名词·明天
after ˈæftər 介词·在……之后
lunch lʌntʃ 名词·午餐
your jʊr 限定词·你的
name neɪm 名词·姓名｜动词·命名
my maɪ 限定词·我的
package ˈpækɪdʒ 名词·包裹｜动词·包装
fragile ˈfrædʒəl 形容词·易碎的
be biː 动词·是；处于某种状态
careful ˈkɛrfəl 形容词·小心的
select səˈlɛkt 动词·选择｜形容词·精选的`.split('\n')){let [word,ipa,...defs]=row.split(' ');lex[word]={ipa,def:defs.join(' ')}}
