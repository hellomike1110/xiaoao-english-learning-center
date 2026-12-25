// Traditional British-English teaching inventory; the rest of the app also uses US IPA.
const soundGroups=[
 ['短元音','ɪ e æ ʌ ɒ ʊ ə'],['长元音','iː ɑː ɔː uː ɜː'],['双元音','eɪ aɪ ɔɪ əʊ aʊ ɪə eə ʊə'],
 ['爆破音','p b t d k ɡ'],['摩擦音','f v θ ð s z ʃ ʒ h'],['破擦音','tʃ dʒ'],['鼻音','m n ŋ'],['近音（含边音）','r j w l']
];
const sounds={};
for(const row of `ɪ|sit milk ticket|舌前部略抬，嘴唇放松。和 seat 中的 /iː/ 比，舌位更低。
e|bed desk ten|嘴微张，舌前部抬起；许多美式词典把这个音写作 /ɛ/。
æ|bag cat apple|张口比 /e/ 更大，舌头靠前。比较 bed 和 bad。
ʌ|cup lunch bus|嘴唇放松，发重读的短元音。区别于通常出现在弱读音节的 /ə/。
ɒ|hot shop clock|嘴张开，唇略圆。美式 hot 通常标作 /hɑt/。
ʊ|book good foot|双唇稍圆，舌位比 /uː/ 更低。注意 book 和 food 的 oo 不同音。
ə|about banana support|放松口舌，轻而短。听 about 的第一个音节；许多不同元音字母在弱读时都能读这个音。
iː|seat green tea|舌前部抬高，嘴角略展开。注意 seat 和 sit 的差异也在音质。
ɑː|car park father|嘴张大，舌位靠后。多数美式口音在 car 和 park 中还会发 r。
ɔː|law talk thought|舌位靠后，嘴唇收圆。部分北美口音中 thought 与 lot 的元音合流。
uː|food blue two|收圆嘴唇，保持较高舌位。不要把 food 读成 foot。
ɜː|bird nurse learn|舌放在口腔中部，持续发声。对应的美式重读卷舌元音常写作 /ɝ/。
eɪ|day late train|从 /e/ 附近滑向 /ɪ/，合成一个音节。
aɪ|my time aisle|从张口滑向 /ɪ/；aisle 中的 s 不发音。
ɔɪ|boy coin choice|圆唇起音，再向 /ɪ/ 滑动。
əʊ|go home coat|从中央位置滑向圆唇的 /ʊ/。美式词典常写 /oʊ/。
aʊ|now house town|张口开始，逐渐收圆双唇。
ɪə|near here ear|从 /ɪ/ 滑向中央；现代英音也可听到较长的单元音，美式常带 r。
eə|air chair care|从前元音滑向中央。现代英音中也常读为长单元音，美式常带 r。
ʊə|tour pure cure|传统英音中从 /ʊ/ 滑向中央。现代英音的 tour 等词也可用 /ɔː/，具体随词和口音而异。
p|pen cup park|双唇闭合再释放气流。重读音节开头常送气，spin 中送气弱。
b|bag bed cab|双唇短暂闭合再打开，与 /p/ 对比；词尾不要加额外元音。
t|tea time seat|舌尖抵上齿龈再松开。美式 water 中的 t 常成为闪音。
d|day door food|舌尖抵上齿龈再松开，与 /t/ 成对。
k|key cup ticket|舌后部抵住软腭再放开。字母 c 在 cup 中发这个音。
ɡ|go bag gate|舌后部短暂封住气流后释放，与 /k/ 成对。
f|fine coffee leaf|上齿轻触下唇，吹出气流，声带不振动。
v|van visit leave|口型接近 /f/，同时让声带振动。比较 leaf 和 leave。
θ|thin bath three|舌尖轻放在上下齿之间，气流摩擦，声带不振动。
ð|this that mother|舌尖位置接近 /θ/，同时发声。字母组合 th 有清、浊两种常见读法。
s|see bus rice|舌面接近齿龈，让细气流穿过，声带不振动。
z|zoo easy bags|位置接近 /s/，声带振动。bags 的复数词尾读 /z/。
ʃ|shop fish sugar|双唇稍向前，舌面后移。sugar 开头也发这个音。
ʒ|vision measure usual|口形接近 /ʃ/，同时振动声带。常在词中听到。
h|hat help hotel|让气流从喉部呼出，口形随下一个元音调整。hour 的 h 不发音。
tʃ|chair lunch cheap|先堵住气流，再以摩擦声释放，连成一个音。
dʒ|job bridge juice|口型接近 /tʃ/，带声释放。注意 juice 的开头。
m|map milk room|闭唇，让声音从鼻腔通过。
n|name need ten|舌尖抵上齿龈，气流从鼻腔通过。
ŋ|sing long ring|舌后部贴软腭。sing 结尾不额外加 /ɡ/，finger 中则能听到 /ŋɡ/。
r|red room right|舌尖不碰上齿龈。英语词典常写 /r/，实际常接近 [ɹ]。
j|yes you yellow|舌前部抬高并迅速滑向元音。注意符号 /j/ 与英文单词 job 的首音不同。
w|we win water|先收圆双唇，再滑向后面的元音。
l|light leaf full|舌尖抵上齿龈，两侧让气流通过。full 末尾的 l 在许多口音里比 light 开头更暗。`.split('\n')){
 const [symbol,words,note]=row.split('|');sounds[symbol]={words:words.split(' '),note};
}
function phonetics(){
 nav(1);app.innerHTML='<div class="directoryTitle"><small>PRONUNCIATION</small><h1>音标练习室</h1><p>传统英式教学音标 · 20 个元音、24 个辅音。点符号听单音，再听它在词里的位置。</p></div>'+soundGroups.map(([group,items])=>'<section class="paper"><h2>'+group+'</h2><div class="soundGrid">'+items.split(' ').map(s=>btn('<b>/'+s+'/</b><small>'+sounds[s].words[0]+'</small>',"soundCard('"+s+"')")).join('')+'</div></section>').join('')+'<p><a href="phonemes/CREDITS.md">单音录音署名与许可</a></p>';
}
let soundPlayer;
function hearSound(s){window.speechSynthesis?.cancel();soundPlayer?.pause();soundPlayer=new Audio('phonemes/'+audioFiles[s]);soundPlayer.play().catch(()=>notice('单音未能播放，请检查浏览器音频权限。'))}
function hearExample(w){soundPlayer?.pause();speak(w)}
function soundCard(s){soundPlayer?.pause();const x=sounds[s];dialog('<small>'+soundGroups.find(g=>g[1].split(' ').includes(s))[0]+'</small><h2 class="english">/'+s+'/</h2>'+btn('▷ 听这个音',"hearSound('"+s+"')",'solid')+'<h3>发音与辨析</h3><p>'+x.note+'</p><h3>听例词</h3><div class="row">'+x.words.map(w=>btn('▷ '+w,"hearExample('"+w+"')")).join('')+'</div><small>例词使用朗读设置中选定的口音。</small>')}
const grammarUnits=`句子骨架|主语与 be|介绍身份、位置或状态时，用主语加 be。I 用 am，he / she / it 用 is，you / we / they 用 are。|The keys are on the desk.|钥匙在桌上。|My room ___ ready.|is|are|room 是单数，用 is。
句子骨架|名词与冠词|第一次提到一个可数事物常用 a / an，双方都知道所指时用 the。a 和 an 按紧接着的发音选择。|I booked a room. The room has a balcony.|我订了一间房，那间房有阳台。|Could I have ___ aisle seat?|an|a|aisle 开头是元音 /aɪ/。
句子骨架|数量与不可数名词|可数名词可直接跟数字。luggage 等不可数名词可以用 a piece of 来计数。|We have two pieces of luggage.|我们有两件行李。|How ___ bags are you checking?|many|much|bags 是可数名词复数。
句子骨架|代词与所属关系|动作的发出者用主格，接受者用宾格。my 后面接名词，mine 可以单独使用。|That bag is mine. Could you give it to me?|那个包是我的，可以递给我吗？|Is this ___ ticket?|your|yours|ticket 前面需要限定词 your。
时间与动作|一般现在时|表达习惯、事实或固定时刻。第三人称单数主语后的普通动词通常加 -s。|The café opens at eight every day.|咖啡馆每天八点营业。|My train ___ at noon every Friday.|leaves|leave|train 是第三人称单数。
时间与动作|现在进行时|be + 动词 -ing 描述正在发生的事。be 的形式跟主语一致。|We are waiting for a taxi.|我们正在等出租车。|Look! Your bag ___ down the belt.|is coming|coming|此刻正在发生，用 is coming。
时间与动作|一般过去时|描述已结束时间里的动作。肯定句用过去式，did 后面的动词回到原形。|I bought a ticket yesterday.|我昨天买了一张票。|Did you ___ the receipt?|keep|kept|did 已承担过去时标记。
时间与动作|将来计划|be going to + 原形表达已经有的打算；临时决定常用 will + 原形。|We are going to visit the museum tomorrow.|我们打算明天参观博物馆。|I have a plan. I am going to ___ early.|leave|leaving|going to 后接动词原形。
时间与动作|现在完成时|have / has + 过去分词，常用来谈至今的经历或与现在有关的结果。|I have already paid for my order.|我的订单已经付过款了。|She has never ___ here before.|been|went|has 后用过去分词 been。
提问与回应|一般疑问与否定|普通动词的一般现在时问句常用 do / does；否定用 do not / does not，后接原形。|Does the bus stop here?|这辆公交车在这里停吗？|This shop does not ___ cash.|accept|accepts|does 后用原形 accept。
提问与回应|特殊疑问句|用 where 问地点，when 问时间，how long 问时长；后面接相应的疑问句语序。|How long does the trip take?|这趟行程需要多久？|___ does the train leave? At six.|When|Where|回答是时间，选 When。
提问与回应|情态与礼貌请求|can / could / would 后接动词原形。Could I …? 请求允许，Could you …? 请对方帮忙。|Could you check my order?|可以帮我核对订单吗？|Could I ___ a receipt?|have|to have|情态动词后直接接原形。
扩展表达|介词与时间地点|钟点前常用 at，某一天前用 on，月份前用 in。位置关系可用 by、under 等描述。|Meet me by the window at noon.|中午在窗边见。|Our flight is ___ Monday.|on|at|星期几前用 on。
扩展表达|比较与选择|比较两个事物常用比较级加 than。短形容词常加 -er，较长的常用 more。|This room is quieter than the other one.|这间房比另一间更安静。|This bag is ___ than mine.|lighter|lightest|两者比较用 lighter。
扩展表达|条件与结果|谈真实可能的未来情况，if 从句常用一般现在时，主句可用 will。|If it rains, we will take a taxi.|如果下雨，我们就打车。|If the café ___ early, we will go tomorrow.|closes|will close|在这个表示未来条件的 if 从句里用一般现在时。
扩展表达|被动语态|强调承受动作的人或物时，用 be + 过去分词；时态体现在 be 上。|Breakfast is included in the price.|价格包含早餐。|My bags were ___ at the airport.|checked|checking|行李接受检查，用过去分词。`.split('\n').map(row=>row.split('|'));
function grammarHome(){nav(0);app.innerHTML='<div class="directoryTitle"><small>GRAMMAR WORKSHOP</small><h1>语法练习室</h1><p>从造句到场景表达，每个主题包含规则、例句和一道自测。</p></div>'+unique(grammarUnits.map(u=>u[0])).map(g=>'<section class="paper"><h2>'+g+'</h2><div class="tiles">'+grammarUnits.map(([group,title],i)=>group===g?tile(title,state.grammar?.[i]?'上次答对 · 再练一次':'进入学习 →','grammarLesson('+i+')'):'').join('')+'</div></section>').join('')}
function grammarLesson(i){nav(0);up(grammarHome);const [group,title,rule,en,zh,q,answer,other]=grammarUnits[i];app.innerHTML='<small>'+group+'</small><h1>'+title+'</h1><article class="paper"><h2>用法</h2><p>'+rule+'</p><p class="english">'+en+'</p><p>'+zh+'　'+btn('▷ 听例句','speak(grammarUnits['+i+'][3])')+'</p><hr><h2>试一题</h2><p>'+q+'</p><div class="row">'+shuffle([answer,other]).map(v=>btn(v,'grammarAnswer('+i+','+(v===answer)+')')).join('')+'</div><div aria-live="polite" id="grammarResult"></div></article>'}
function grammarAnswer(i,ok){state.grammar??={};state.grammar[i]=ok;save();$('grammarResult').innerHTML='<p>'+(ok?'✓ 答对了。':'再试试。')+grammarUnits[i][8]+'</p>'+(ok?btn(i===grammarUnits.length-1?'回到语法目录':'下一主题 →',i===grammarUnits.length-1?'grammarHome()':'grammarLesson('+(i+1)+')'):'')}
