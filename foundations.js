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

const minimalPairs=[
 ['/iː/ vs /ɪ/','seat','sit','长短与松紧差异：seat 嘴角略拉、舌位更高。'],
 ['/e/ vs /æ/','bed','bad','开口度差异：bad 下巴降得更低。'],
 ['/ʊ/ vs /uː/','full','fool','full 短促放松，fool 圆唇更紧更长。'],
 ['/θ/ vs /s/','think','sink','think 舌尖轻触齿间，sink 舌尖在齿龈后。'],
 ['/f/ vs /v/','leaf','leave','leave 声带振动且前面元音略长。'],
 ['/l/ vs /r/','light','right','light 舌尖抵上齿龈，right 舌尖悬空略后卷。'],
 ['/w/ vs /v/','wet','vet','wet 圆唇滑出，vet 上齿轻触下唇。'],
 ['/n/ vs /ŋ/','thin','thing','thin 舌尖抵齿龈，thing 舌后部贴软腭。']
];

const speakingTips=[
 ['连读 Linking','前一词辅音结尾 + 后一词元音开头常连在一起读。','Can I → /kəˈnaɪ/ · check in → /tʃɛˈkɪn/ · pick up → /pɪˈkʌp/'],
 ['弱读 Weak Forms','功能词（a, to, for, of, can）在句中常弱读成 /ə/，重读留给关键信息词。','a cup of tea → /ə kʌp əv ˈtiː/'],
 ['易混数字重音','“十几”和“几十”靠重音与尾音区分，订票和报价格时最关键。','fifteen (/fɪfˈtiːn/) vs fifty (/ˈfɪfti/) · thirteen vs thirty']
];

let earQuiz={index:0,target:0,correct:0,total:0};
function startEarQuiz(){
 earQuiz.index=Math.floor(Math.random()*minimalPairs.length);
 earQuiz.target=Math.floor(Math.random()*2);
 const p=minimalPairs[earQuiz.index],answer=p[1+earQuiz.target];
 dialog('<small>听音辨音练习</small><h2>听发音，选出你听到的词</h2><p class="muted">本组对比：'+p[0]+'（已答对 '+earQuiz.correct+' / '+earQuiz.total+'）</p><div class="row">'+btn('▷ 播放发音',"hearExample('"+answer+"')",'solid')+'</div><div class="pairWords" style="margin-top:16px">'+btn(p[1],"answerEarQuiz(0)")+btn(p[2],"answerEarQuiz(1)")+'</div><div id="earResult" aria-live="polite" style="margin-top:12px"></div>');
 hearExample(answer);
}
function answerEarQuiz(pick){
 const p=minimalPairs[earQuiz.index],ok=pick===earQuiz.target,word=p[1+earQuiz.target];
 earQuiz.total++;if(ok)earQuiz.correct++;
 $('earResult').innerHTML='<p>'+(ok?'✓ 听辨正确！刚才播放的是 <b>'+word+'</b>。':'再听一次：刚才播放的是 <b>'+word+'</b>。'+p[3])+'</p><div class="row">'+btn('再听一遍 '+word,"hearExample('"+word+"')")+btn('下一组对比 →','startEarQuiz()','solid')+'</div>';
}

const speakerIcon='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.2a9 9 0 0 1 0 13.6"/></svg>';
/* Sound Table FIRST, with direct inline speaker button on every phoneme tile */
function phonetics(){
 nav(1);
 app.innerHTML='<div class="directoryTitle"><small>PHONETIC ALPHABET · 44 SOUNDS</small><h1>音标总表</h1><p>传统英式 20 个元音 + 24 个辅音标准录音。点小喇叭直接听音，点音标看口型与例词。</p></div>'
  +soundGroups.map(([group,items])=>'<section class="paper"><h2>'+group+'</h2><div class="soundGrid">'+items.split(' ').map(s=>'<div class="soundTile" role="button" tabindex="0" onclick="soundCard(\''+s+'\')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();soundCard(\''+s+'\')}"><div><b>/'+s+'/</b><small>'+sounds[s].words[0]+'</small></div><button type="button" class="soundPlayBtn" aria-label="播放 /'+s+'/" title="直接播放 /'+s+'/" onclick="event.stopPropagation();hearSound(\''+s+'\')">'+speakerIcon+'</button></div>').join('')+'</div></section>').join('')
  +'<section class="paper"><div class="stageMeta"><h2>易混音对比 · Minimal Pairs</h2>'+btn('听音辨音小测 →','startEarQuiz()','solid')+'</div><p class="muted">先打好 44 个基础单音，再用对比组训练耳朵，区分旅行中最容易听混的音。</p><div class="pairGrid">'+minimalPairs.map(([label,a,b,tip])=>'<article class="pairCard"><small>'+label+'</small><div class="pairWords">'+btn('▷ '+a,"hearExample('"+a+"')")+btn('▷ '+b,"hearExample('"+b+"')")+'</div><p>'+tip+'</p></article>').join('')+'</div></section>'
  +'<section class="paper"><h2>旅行听说实用发音贴士</h2><div class="layerGrid">'+speakingTips.map(([t,desc,ex])=>'<div class="layerCard"><span class="layerStep">'+t+'</span><p>'+desc+'</p><div class="layerZh">'+ex+'</div></div>').join('')+'</div></section>'
  +'<p class="muted"><a href="phonemes/CREDITS.md">单音录音署名与许可</a></p>';
}
let soundPlayer;
function hearSound(s){window.speechSynthesis?.cancel();soundPlayer?.pause();soundPlayer=new Audio('phonemes/'+audioFiles[s]);soundPlayer.play().catch(()=>notice('单音未能播放，请检查浏览器音频权限。'))}
function hearExample(w){soundPlayer?.pause();speak(w)}
function soundCard(s){soundPlayer?.pause();const x=sounds[s];dialog('<small>'+soundGroups.find(g=>g[1].split(' ').includes(s))[0]+'</small><h2 class="english">/'+s+'/</h2>'+btn('▷ 听这个音',"hearSound('"+s+"')",'solid')+'<h3>发音与辨析</h3><p>'+x.note+'</p><h3>听例词</h3><div class="row">'+x.words.map(w=>btn('▷ '+w,"hearExample('"+w+"')")).join('')+'</div><small>例词使用朗读设置中选定的口音。</small>')}

/* =========================================================
   DEEP PROGRESSIVE GRAMMAR CURRICULUM
   4 Stages · 12 Core Units · Interactive Layer Deep-Dive Modal
   ========================================================= */
const grammarStages=[
 {id:'L1',name:'LEVEL 01 · 造句骨架',desc:'先掌握英语句子最底层的“主干”，做到能开口造出完整、不出错的短句。'},
 {id:'L2',name:'LEVEL 02 · 时间与动作',desc:'用时态精确表达“事实 / 正在发生 / 已完成 / 将来打算”，告别中式时间错乱。'},
 {id:'L3',name:'LEVEL 03 · 提问与礼貌请求',desc:'海外交流最高频的武器：准确发问、得体拒绝、把命令句升级为地道礼貌表达。'},
 {id:'L4',name:'LEVEL 04 · 表达升级',desc:'用介词、比较级和条件句把简单短句串成灵活、自然的旅行与商务表达。'}
];

const grammarUnits=[
 {stage:'L1',title:'主语与 Be 动词',summary:'身份、位置、状态的句型根基',
  formula:'主语 + am / is / are + 名词 / 形容词 / 地点',
  intro:'本节解决一个最基础的问题：用英语说“某人/某物是什么、在哪里、怎么样”。中文可以直接说“我累了”“房间准备好了”，不需要“是”；但英语规定每个完整句子都必须有动词，没有动作时就要派 Be 动词（am / is / are）上场当“连接桥梁”。',
  layers:[
   ['用法 1','肯定陈述：选对 am/is/are','按主语单复数配对 Be 动词，表达身份、状态与位置。','My room is ready.','我的房间准备好了。',
    '主语决定 Be 动词的形态，这是英语主谓一致的第一条规则：I 永远配 am；he / she / it / 单数名词 / 不可数名词配 is；you / we / they / 复数名词配 are。',
    [['I am on the arrivals level.','我在到达层。','I 搭配 am；地点前用 on。'],['This suitcase is very heavy.','这个箱子很重。','suitcase 是单数，形容词 heavy 前必须有 is。'],['The keys are on the desk.','钥匙在桌上。','keys 是复数，所以用 are。']]],
   ['用法 2','否定句与口语缩写','在 am/is/are 后直接加 not，表示“不是/不在/没有”。','The flight isn’t delayed.','这班航班没有延误。',
    'Be 动词是“自带否定能力”的词，否定时不需要借用 don’t 或 didn’t，直接在它后面加 not 即可。日常口语中几乎总是缩写：is not → isn’t，are not → aren’t，I am not → I’m not。',
    [['I’m not ready to check out yet.','我还没准备好退房。','口语中 am 和 not 不缩成 amn’t，只缩 I’m not。'],['We aren’t staying here tonight.','我们今晚不住这里。','复数主语 we 配 aren’t。'],['It isn’t far from the station.','离车站不远。','表达距离状态同样用 is/isn’t。']]],
   ['用法 3','一般疑问句倒装','把 Be 动词挪到句首，不用加 do。','Are you free tomorrow?','你明天有空吗？',
    '构成问句的逻辑非常简单：只要把句子里的 am / is / are 提到主语前面，句尾加问号。回答时保持同一个 Be 动词：Yes, I am. / No, it isn’t。',
    [['Is this seat taken?','这个座位有人吗？','seat 为单数，is 提前到句首。'],['Are these tickets for today?','这些票是今天的吗？','复数主语 these tickets，句首用 Are。'],['Am I in the right line?','我排对队了吗？','第一人称确认自己所处状态，用 Am I…?']]]
  ],
  wrong:['My bag very heavy.','漏掉了系动词 is，受中文“我的包很重”影响。'],
  right:['My bag is very heavy.','英语描述状态必须有动词，单数主语配 is。'],
  quizzes:[
   ['My hotel room ___ near the station.','is','are','room 为单数主语，用 is。'],
   ['___ these seats taken?','Are','Is','seats 是复数，疑问句句首用 Are。'],
   ['I ___ looking for Gate B12.','am','is','第一人称 I 搭配 am。']
  ]},
 {stage:'L1',title:'冠词与可数/不可数',summary:'a / an / the 与行李、信息等高频陷阱',
  formula:'a/an + 首次提到的单数可数名词 ｜ the + 双方已知事物',
  intro:'中文没有冠词，所以最容易漏掉 a/an/the。底层逻辑其实很直观：英语习惯在每次提到名词时先“贴个标签”——是“任意一个”（a/an），还是“你我都懂的那一个”（the）？此外，luggage、information、water 等不可数名词没有复数概念。',
  layers:[
   ['用法 1','a 和 an 看发音不看字母','紧跟单词的第一个读音是元音就用 an，辅音就用 a。','Could I have an aisle seat?','能给我一个过道座位吗？',
    '很多人误以为“a/e/i/o/u 开头就用 an”，其实真正判断标准是音标首音：aisle 读 /aɪl/（元音）用 an；hour 的 h 不发音读 /ˈaʊər/ 也用 an；而 university 读 /ˌjuː.../（辅音 /j/）反而要用 a。',
    [['I need an extra hour.','我需要多一小时。','hour 的 h 不发音，extra 也以元音音素 /ɛ/ 开头。'],['Do you have an adapter?','你们有转换插头吗？','首次泛指“任意一个”，用 an。'],['It’s a one-way ticket.','这是单程票。','one 读 /wʌn/，首音为辅音 /w/，所以用 a。']]],
   ['用法 2','首次 a/an，再提改用 the','新信息用 a/an 引出；第二次提到、或独一无二的事物用 the。','I booked a room. The room has a balcony.','我订了一间房，那间房带阳台。',
    '当你说“请关一下门”“我们在机场见”时，双方心里都清楚是指哪扇门、哪个机场，哪怕第一次说也要用 the（the door / the airport）。',
    [['Where is the nearest exit?','最近的出口在哪？','“最近的”是唯一确定的对象，必用 the。'],['I left a bag at the counter.','我把一个包忘在柜台了。','bag 首次出现用 a；counter 双方都知道指那个柜台，用 the。'],['The breakfast room is on floor two.','早餐厅在二楼。','特指这家酒店的早餐厅。']]],
   ['用法 3','不可数名词如何计数','luggage / information / water 不能加 a 或 -s，用容器/量词计数。','We have two pieces of luggage.','我们有两件行李。',
    '英语里把“概念上是一个整体、不能直接掰成一二三”的东西归为不可数名词（如 luggage 行李、advice 建议、information 信息、cash 现金）。想数件数时用 a piece of / two pieces of，或者换用可数同义词（two bags）。',
    [['Could I have some information?','能提供一些信息吗？','不可数名词可用 some，绝不能说 informations。'],['Here is a bottle of water.','这是一瓶水。','用 a bottle of 来计数水。'],['We have three bags to check.','我们有三件包要托运。','bag 是可数名词，直接加 -s 即可。']]]
  ],
  wrong:['I have two luggages.','luggage 是不可数名词，不能加 -s。'],
  right:['I have two pieces of luggage.','用 pieces of 表达件数，或直接说 two bags。'],
  quizzes:[
   ['I need ___ extra hour for checkout.','an','a','extra 以元音音素 /ɛ/ 开头，用 an。'],
   ['Could you give me some ___ about the bus?','information','informations','information 为不可数名词，无复数形式。'],
   ['We missed ___ train we booked yesterday.','the','a','双方都知道是“昨天订的那班”，用特指 the。']
  ]},
 {stage:'L1',title:'代词与所有格',summary:'分清 my/mine、主格/宾格，指代清晰',
  formula:'动作发出者(主格) + 动词 + 动作接受者(宾格) ｜ my + 名词 = mine',
  intro:'英语代词像“角色牌”：谁在发出动作、谁在承受动作、东西归谁，形状各不相同。只要记住三个位置（动词前、动词/介词后、名词前/单独指代），就不会再把 I/me 或 your/yours 用反。',
  layers:[
   ['用法 1','主格 vs 宾格','动词前面用主格（I/he/she/we/they），动词或介词后面用宾格（me/him/her/us/them）。','Could you show me the map?','能给我看一下地图吗？',
    '最常见的口语错误是动词/介词后面顺口说出 I 或 we（比如 call we / send I）。只要记住“承受动作或跟在 to/for/with 后，一律换成宾格”。',
    [['Please call me when it arrives.','到了请打电话给我。','call 是动作，承受者用宾格 me。'],['Can you help us find the gate?','能帮我们找登机口吗？','help 后接宾格 us。'],['Come with them after dinner.','晚饭后和他们一起来。','介词 with 后接宾格 them。']]],
   ['用法 2','my + 名词 vs mine 单独用','后面紧跟物品名用 my/your/his/her；不想重复物品名就用 mine/yours/his/hers。','That bag is mine, not yours.','那个包是我的，不是你的。',
    '这两套词的区别只看后面“有没有名词”：有 → your ticket；没有 → yours。记一句口诀就能秒分：有名用短（my/your），无名用长（mine/yours）。',
    [['Is this your suitcase?','这是你的箱子吗？','后面有名词 suitcase，用 your。'],['Yes, it’s mine.','是的，是我的。','不再重复 suitcase，用 mine。'],['Her room is next to ours.','她的房间在我们隔壁。','ours = our room。']]],
   ['用法 3','名词所有格 ’s','表示某人的物品、住处或关系，在词尾加 ’s。','I’m staying at my sister’s apartment.','我住在我姐姐的公寓。',
    '以 s 结尾的复数名词只加撇号（my parents’ house）；无生命的事物通常用 of（the name of the hotel）。',
    [['Could you check the driver’s name?','能核对一下司机名字吗？','driver + ’s 表示“司机的”。'],['This is the manager’s number.','这是经理的电话。','单数名词后加 ’s。'],['What’s the price of the ticket?','票价是多少？','无生命事物常用 of 结构。']]]
  ],
  wrong:['Is this yours ticket?','ticket 前面不能用名词性代词 yours。'],
  right:['Is this your ticket?','名词前要用限定词 your；单独说才用 Is this yours?'],
  quizzes:[
   ['Could you send ___ the confirmation by email?','me','I','send 后面接宾格 me。'],
   ['My suitcase is blue; ___ is black.','hers','her','后面没有名词，用名词性代词 hers。'],
   ['Please call ___ when the room is ready.','us','we','call 后用宾格 us。']
  ]},
 {stage:'L2',title:'一般现在时',summary:'习惯、事实、时刻表与客观规律（深度讲义）',
  formula:'主语 + 动词原形（第三人称单数 + s/es） ｜ 否定/疑问：do / does',
  intro:'本节讲的是英语里最常用、也最容易被中文名字“骗到”的时态。很多人看到“一般现在时”，以为它只表示“现在正在做”。其实完全不是——它表达的是【长期不变的事实、习惯性重复的动作、以及固定时刻表】。比如“我住在北京”“咖啡馆每天八点开”“火车明天九点发车”，全部用一般现在时！',
  layers:[
   ['用法 1','习惯、事实与第三人称加 -s','只要主语是“他/她/它/单个事物”，动词尾巴必须加 -s 或 -es。','The café opens at eight every day.','这家咖啡馆每天八点营业。',
    '这是初学者丢分最多的地方。除了 I 和 you 以外，只要主语是“一个第三人称”（he, she, it, my friend, the train, breakfast），动词都要变成三单形式：\n• 普通动词直接加 -s：open → opens, live → lives, leave → leaves\n• 以 s/x/sh/ch/o 结尾加 -es：go → goes, pass → passes, watch → watches\n• 辅音+y 结尾改 y 为 i 加 -es：fly → flies, study → studies\n• 特殊记忆：have → has。',
    [['I usually take the metro to work.','我通常坐地铁上班。','主语是 I，动词保持原形 take。'],['My sister lives near the airport.','我姐姐住在机场附近。','my sister = she（三单），live 变 lives。'],['Does the hotel have a gym?','酒店有健身房吗？','虽然问句里有 does，但注意一般陈述句要说 The hotel has a gym.']]],
   ['用法 2','固定时刻表（用现在表示未来）','飞机、火车、公交、商店开门/关门等官方排期，哪怕讲明天的事也用一般现在时。','The train leaves at nine fifteen.','这班火车九点一刻发车。',
    '为什么“明天九点发的车”不用 will？因为英语母语者把时刻表看成“每天规律运行、写在板子上的客观事实”。在机场和车站听广播、看说明时，这个用法高频出现。',
    [['Boarding closes at six fifteen.','登机口六点十五关闭。','closing time 是航班既定时刻表，用 closes。'],['Our flight arrives on Friday morning.','我们的航班周五早上到达。','用 arrives 表达排定的抵达时间。'],['The museum doesn’t open on Mondays.','博物馆周一不开放。','每周一的固定规律，用一般现在时否定。']]],
   ['用法 3','否定句与疑问句（借用 do / does）','实义动词不能直接加 not 或提前，必须请助动词 do / does 来顶包；一旦出现 do/does，实义动词立刻打回原形！','Does this bus stop at the museum?','这辆公交车在博物馆停吗？',
    '这是最容易出错的“双三单陷阱”：\n• 肯定句：This bus stops here.（stops 带 s）\n• 否定句：This bus doesn’t stop here.（s 被 doesn’t 抢走了，stop 变原形！）\n• 疑问句：Does this bus stop here?（s 被 Does 抢走了，stop 变原形！）\n简答时同样保持一致：Yes, it does. / No, it doesn’t。',
    [['This shop doesn’t accept cash.','这家店不收现金。','doesn’t 承担了三单变化，accept 必须是原形。'],['Do you need a receipt?','您需要收据吗？','主语是 you，借用 Do 放在句首。'],['Does the rate include breakfast?','这个房价包含早餐吗？','rate 是单数，用 Does，include 保持原形。']]]
  ],
  wrong:['This shop doesn’t accepts cash.','前面已经用了 doesn’t，后面的动词不能再加 -s。'],
  right:['This shop doesn’t accept cash.','助动词承担时态变化，实义动词回到原形。'],
  quizzes:[
   ['Boarding ___ at six thirty.','closes','close','boarding 为单数概念，加 -s。'],
   ['Does the rate ___ breakfast?','include','includes','does 后面动词必须用原形。'],
   ['My sister ___ near the airport.','lives','live','she/my sister 为第三人称单数。']
  ]},
 {stage:'L2',title:'现在进行时',summary:'此刻正在发生 & 已安排好的近期计划',
  formula:'am / is / are + 动词 -ing',
  intro:'一般现在时讲“常态”，而现在进行时（be + -ing）像一把“镜头放大镜”，专门拍【此刻正在发生、还没有结束】的画面。注意两个零件缺一不可：Be 动词 + 动词 -ing，少了任何一半都是错句。',
  layers:[
   ['用法 1','此时此刻正在发生','表达说话这一秒正在进行的动作（如正在等车、正在找门）。','We are waiting for a taxi outside.','我们正在外面等出租车。',
    '口语里经常和 now / right now / Look! 连用。动词加 -ing 的拼写规律：直接加（waiting）；去哑 e 加（coming / leaving）；重读闭音节双写尾字母（getting / sitting / stopping）。',
    [['I’m walking toward Door Four now.','我现在正朝四号门走。','跟网约车司机报实时位置必用。'],['Look! Your bag is coming out.','看！你的包正在出来。','眼前正在发生的画面。'],['They are checking my passport.','他们正在核查我的护照。','描述当前正在进行的状态。']]],
   ['用法 2','近期已敲定的行程安排','用来讲“已经买票订好、马上就要发生”的个人安排。','I am flying to Lisbon today.','我今天飞往里斯本。',
    '与“一般现在时讲官方时刻表”不同，进行时强调的是“我个人已经安排妥当的近期出行”。',
    [['We’re staying at the Central Hotel.','我们这趟住中央酒店。','已经订好的住宿安排。'],['I’m checking out tomorrow morning.','我明天早上退房。','已计划好的退房时间。'],['Are you connecting to Rome today?','您今天要转机去罗马吗？','机场地勤高频确认句。']]],
   ['用法 3','与一般现在时的核心对比','“平时习惯”用原形/三单，“此刻临时”用 be + -ing。','I usually take tea, but I’m having a latte now.','我平时喝茶，但现在正在喝拿铁。',
    '有些表示状态或感受的动词（know, want, need, like, understand）通常不用于进行时，不要说 I’m knowing 或 I’m needing。',
    [['It usually rains here, and it’s raining right now.','这里平时常下雨，而且现在正下着。','前半句常态，后半句此刻。'],['I need a quieter room.','我需要一间更安静的房。','need 为状态动词，用一般现在时。'],['We’re looking for the transfer desk.','我们正在找中转柜台。','look for 为动作，可用进行时。']]]
  ],
  wrong:['Look! Your bag coming down the belt.','缺少 be 动词，直接用 -ing 无法作谓语。'],
  right:['Look! Your bag is coming down the belt.','完整结构是 is + coming。'],
  quizzes:[
   ['I ___ walking toward Door Four right now.','am','do','此刻正在走，用 am walking。'],
   ['She is ___ at a hotel downtown this week.','staying','stay','is 后面必须接 -ing 形式。'],
   ['Where ___ you connecting to?','are','do','句尾是 connecting（-ing），前面配 are。']
  ]},
 {stage:'L2',title:'一般过去时',summary:'讲清已经发生、已经结束的事情',
  formula:'主语 + 动词过去式 ｜ 否定/疑问：did(n’t) + 动词原形',
  intro:'只要事情发生在“刚才、昨晚、昨天、上趟航班”等已经过去的时间里，英文都要切换成过去时态。核心只有两件事：记住高频不规则过去式，以及只要出现 did / didn’t，后面动词就必须变回原形。',
  layers:[
   ['用法 1','规则变化与高频不规则动词','规则动词加 -ed；旅行高频不规则动词需直接记对。','I left my wallet on the bus.','我把钱包落在公交车上了。',
    '旅行最常用不规则变化：leave → left（落下/离开）、fly → flew（乘机）、buy → bought（买）、lose → lost（丢失）、take → took（乘坐/拿）、come → came（来）、see → saw（看见）、say → said（说）。',
    [['We flew in from Seattle.','我们是从西雅图飞来的。','fly 的过去式是 flew。'],['I booked this room last week.','我上周订的这间房。','book 是规则变化，直接加 -ed。'],['I forgot my password.','我忘了密码。','forget 的过去式是 forgot。']]],
   ['用法 2','过去时疑问句用 Did','所有过去时的实义动词提问都由 Did 放在句首。','Did you keep the receipt?','你留着收据了吗？',
    '与 does 同理：Did 已经把“过去”这件事标出来了，后面的主动词必须还原为原形，千万不要说 Did you kept 或 Did you saw。',
    [['Did the flight arrive on time?','航班准点到达了吗？','Did + 主语 + 原形 arrive。'],['When did the symptoms start?','症状是什么时候开始的？','特殊疑问词 + did + 主语 + 原形。'],['What time did you leave?','你几点出发的？','询问过去时间点。']]],
   ['用法 3','过去时否定句用 didn’t','表达过去某件事“没有发生”。','My suitcase didn’t arrive.','我的行李箱没有到。',
    '只要在主语后加 didn’t，再跟动词原形即可；不需要区分单复数（I / he / they 全都用 didn’t）。',
    [['I didn’t open the package.','我没拆这个包装。','didn’t + 原形 open。'],['We didn’t see any signs.','我们没看到任何指示牌。','didn’t + 原形 see。'],['The card didn’t work at the gate.','卡在闸机刷不开。','描述刚才发生的故障。']]]
  ],
  wrong:['Did you saw the sign?','did 已经表达过去时，saw 应还原为原形 see。'],
  right:['Did you see the sign?','did + 主语 + 动词原形。'],
  quizzes:[
   ['We ___ in from Seattle this morning.','flew','fly','表示今天早上已发生的航班，用过去式 flew。'],
   ['I didn’t ___ the package on the plane.','open','opened','didn’t 后面动词用原形。'],
   ['When ___ the symptoms start?','did','do','询问过去开始的症状，用 did。']
  ]},
 {stage:'L2',title:'将来表达（going to vs will）',summary:'区分“早有计划”与“临时决定”',
  formula:'be going to + 原形（打算） ｜ will + 原形（临时决定/承诺）',
  intro:'中文一律用“会/要/打算”，但英语根据“这个决定是什么时候做的”分成两种：提前计划好用 be going to；说话这一刻才临时决定、或者顺口答应对方时用 will。',
  layers:[
   ['用法 1','早有计划用 be going to','提前订好的旅行安排、心里的既定打算。','We are going to visit the museum tomorrow.','我们打算明天去参观博物馆。',
    '结构是 am/is/are + going to + 动词原形。记住 going to 后面接的是“动词原形”，不是 -ing。',
    [['I’m going to stay for five days.','我打算停留五天。','行程已定，用 going to。'],['We’re going to take the early train.','我们打算坐早班火车。','提前规划好的交通方式。'],['Are you going to check any bags?','你打算托运行李吗？','询问对方既有打算。']]],
   ['用法 2','当场决定用 will','点餐、购物、听完推荐立刻拍板时，母语者本能用 I’ll。','I’ll take the blue one.','我就买蓝色的这件。',
    'will 后永远直接接动词原形，口语里常缩为 ’ll（I’ll / we’ll / it’ll），否定是 won’t。',
    [['Sounds good! I’ll have a latte.','听起来不错，我要一杯拿铁。','当场做决定，用 I’ll。'],['We’ll wait outside.','我们在外面等吧。','临时商量好的行动。'],['I’ll email you the address now.','我现在就把地址发你邮箱。','顺口作出承诺。']]],
   ['用法 3','提问与承诺场景','询问未来情况或请对方确认后续安排。','Will my bag travel with me?','我的行李会跟我同机吗？',
    '改签航班、延误处理时非常高频。用 Will + 主语 + 原形提问，直接确认未来结果。',
    [['Will the total price change?','总价会变吗？','询问条件下的未来结果。'],['I’ll check that for you right away.','我马上帮您查一下。','服务人员常用承诺句。'],['It won’t take long.','不会花太长时间。','否定缩写 won’t。']]]
  ],
  wrong:['I will visiting Rome next week.','will 后面只能接动词原形，不能接 -ing。'],
  right:['I am going to visit Rome next week.','也可以说 I will visit Rome next week.'],
  quizzes:[
   ['We have tickets. We are going to ___ early.','leave','leaving','be going to 后接动词原形。'],
   ['That sounds great! I ___ have the iced latte.','will','am going','听完推荐后当场决定，用 will。'],
   ['___ it be open on Monday?','Will','Does','询问下周一（未来）是否营业，用 Will。']
  ]},
 {stage:'L2',title:'现在完成时',summary:'谈“至今的经历”与“对现在的结果”',
  formula:'have / has + 过去分词（done / been / paid）',
  intro:'中文没有这个时态，但记住它的本质很简单：现在完成时是“一只脚踩在过去，一只脚踩在现在”——动作虽然发生在过去，但它关心的是【对现在产生的影响】或【到目前为止的累计状态】。',
  layers:[
   ['用法 1','过去动作影响现在的结果','不说具体过去时间，强调“这件事现在已经搞定/发生了”。','I have already paid for my order.','我的订单已经付过款了。',
    '第三人称单数用 has，其余用 have；后面跟动词的过去分词（第三形态）。高频搭档词：already（已经）、just（刚刚）、yet（还/已经，用于疑问与否定）。',
    [['My flight has just landed.','我的航班刚降落。','强调“现在人刚到”。'],['I have lost my key card.','我的房卡丢了。','言外之意：现在进不去门了。'],['We haven’t received the email yet.','我们还没收到邮件。','yet 放在否定句句尾。']]],
   ['用法 2','机场广播与服务常见状态','用 has/have been + 过去分词表示“刚刚发生的变更”。','Your flight has been delayed.','您的航班已延误。',
    '注意区分一般过去时和现在完成时：如果句中出现 yesterday / last week / two hours ago 等明确过去时间，必须用一般过去时，不能用完成时。',
    [['Has the gate changed?','登机口换了吗？','关心“现在登机口是不是变了”。'],['The order has been confirmed.','订单已确认。','被动完成时，强调当前状态。'],['The train has already left.','火车已经开走了。','结果是现在赶不上了。']]],
   ['用法 3','询问至今的经历','常与 ever（曾经）/ never（从未）连用。','Has your bag come out yet?','你的行李出来了吗？',
    '去过某地用 have been to；千万别和 have gone to（人还在那儿没回来）弄混。',
    [['Have you ever visited Lisbon?','你以前去过里斯本吗？','ever 放主语和过去分词之间。'],['She has never stayed here before.','她以前从没住过这里。','never 表达否定经历。'],['I’ve already checked in online.','我已经在线值完机了。','I’ve 是 I have 的口语缩写。']]]
  ],
  wrong:['She has never went there before.','has 后面需要过去分词，不能用过去式 went。'],
  right:['She has never been there before.','去过某地用 been to / been here。'],
  quizzes:[
   ['Has the gate for flight 310 ___?','changed','change','has 后接过去分词 changed。'],
   ['I have ___ my boarding pass ready.','got','get','have got 表示“已经准备好”。'],
   ['___ your luggage arrived yet?','Has','Did','句尾有 yet 表示至今，搭配现在完成时 Has。']
  ]},
 {stage:'L3',title:'疑问句与特殊疑问词',summary:'问时间、地点、时长、原因的核心语序',
  formula:'特殊疑问词 + 助动词(do/does/did/is/can) + 主语 + 谓语',
  intro:'中文提问语序完全不动（“你去哪儿？”），但英语必须遵守“两步走”：① 疑问词抢占句首；② 把助动词或 be 动词拉到主语前面。养成这个肌肉记忆，开口问路、查信息就再也不会卡壳。',
  layers:[
   ['用法 1','一般疑问句（Yes/No）','把 be/can/do/does/did 放句首，回答是或否。','Does this train go to Oxford?','这班火车去牛津吗？',
    '没有 be 动词也没有 can 时，一定要请出 do/does（现在）或 did（过去）来领头。',
    [['Can I tap my card here?','我能在这里刷卡吗？','can 放句首请求确认。'],['Is this the right platform?','这是对的站台吗？','is 提前确认状态。'],['Did you find your suitcase?','你找到箱子了吗？','did 提前问过去的事。']]],
   ['用法 2','特殊疑问词 + 倒装','在一般疑问句前面拼上 Where / When / What time / Why。','What time does boarding start?','几点开始登机？',
    '高频疑问词速查：Where（地点）、When（时间）、What time（几点）、Which（哪一个）、Why（为什么）、Who（谁）。',
    [['Where do I change for line 2?','我在哪换二号线？','Where + do + I + 原形。'],['Which gate do we need?','我们去哪个登机口？','Which 后常跟名词选择。'],['Why was the flight canceled?','航班为什么取消了？','Why + was + 主语。']]],
   ['用法 3','How 疑问家族','问方式、数量、价格、时长、距离全靠 How。','How long does the trip take?','这趟行程需要多久？',
    '最实用四个组合：How much（多少钱/不可数多少）、How many（可数几个）、How long（多久）、How far（多远）。',
    [['How much is the deposit?','押金是多少？','问价格用 How much。'],['How many nights are you staying?','您住几晚？','nights 可数复数用 How many。'],['How far is it on foot?','步行有多远？','问距离用 How far。']]]
  ],
  wrong:['Where you are going?','缺少倒装，英语疑问句必须把 are 放到 you 前面。'],
  right:['Where are you going?','疑问词 + be/助动词 + 主语。'],
  quizzes:[
   ['___ does the museum close? At six.','When','Where','回答是时间点，用 When 或 What time。'],
   ['How ___ bags are you checking?','many','much','bags 是可数名词复数，用 many。'],
   ['Where ___ I find the lockers?','can','I can','疑问语序要把 can 提前到主语 I 前面。']
  ]},
 {stage:'L3',title:'礼貌请求与情态动词',summary:'把生硬表达升级成母语者常用的礼貌句',
  formula:'Could I + 原形…?（我能…吗）｜ Could you + 原形…?（您能…吗）',
  intro:'情态动词（can / could / would / may / should）是表达“能力、许可、礼貌请求”的万能工具。铁律只有一条：它们后面永远直接接动词原形，绝不加 to、绝不加 -s。',
  layers:[
   ['用法 1','Could I / May I（请求允许）','想为自己争取座位、收据、升级、延迟退房时用。','Could I have a window seat?','能给我靠窗座位吗？',
    '礼貌程度从低到高：Can I…?（朋友/快餐店）→ Could I…?（通用最推荐）→ May I…?（正式场合）。',
    [['Could I have a receipt, please?','可以给我一张收据吗？','万能请求句式。'],['May I file a damage report?','我可以登记损坏报告吗？','正式场合用 May I 更得体。'],['Can I pay by card?','可以刷卡吗？','简单直接的高频问法。']]],
   ['用法 2','Could you（请对方帮忙）','希望店员、司机、路人帮你做某个动作。','Could you repeat that more slowly?','能请您说慢一点吗？',
    '直接说 Repeat that! 会像命令，前面加上 Could you + 句尾 please，语气立刻礼貌自然。',
    [['Could you write the address down?','能帮我把地址写下来吗？','解决听不清地址的神句。'],['Could you check my booking?','能帮我查一下预订吗？','请对方执行具体操作。'],['Could you point out my stop?','能提醒我哪站下吗？','乘公交必备。']]],
   ['用法 3','I’d like 替代 I want','表达“我想要……”时，永远优先用 I would like (I’d like)。','I’d like to check in, please.','我想办理入住。',
    'I’d like 后面可以直接接名词（I’d like a latte.），也可以接 to + 动词原形（I’d like to change my room.）。',
    [['I’d like a twin room, please.','我想要一间双床房。','直接接名词。'],['I’d like to cancel this booking.','我想取消这个预订。','接 to + 动词原形。'],['Would you like a receipt?','您需要收据吗？','对方询问你的需求也用 Would you like…?']]]
  ],
  wrong:['I want a receipt. / Could I to have a receipt?','I want 偏生硬；情态动词 could 后不能加 to。'],
  right:['Could I have a receipt, please?','自然、礼貌且结构准确。'],
  quizzes:[
   ['Could I ___ the label, please?','see','to see','情态动词后直接接原形 see。'],
   ['___ you write the address down for me?','Could','Should','请对方帮忙做一件事用 Could you…?'],
   ['I’d ___ an iced latte with oat milk.','like','liking','would like 后直接接名词或 to do。']
  ]},
 {stage:'L4',title:'高频介词（时间与空间）',summary:'一套画面感记忆法搞定 at / on / in / by',
  formula:'at(点) · on(面/具体某天) · in(空间内部/月年)',
  intro:'介词不要死背中文翻译（“在”能翻出十种），而是用“画面大小”来记：at 是一个精确的点（钟点、门牌、车站）；on 是一个面或具体的某一天；in 是一个包裹你的空间或较大的时间段。',
  layers:[
   ['用法 1','时间三兄弟：at / on / in','小点用 at，具体某天用 on，月份年份早午晚用 in。','Our flight is on Friday at nine.','我们的航班在周五九点。',
    '特别注意：如果早午晚前面加了星期或日期（比如周五早上），要跟着日期升级为 on（on Friday morning），而不是 in Friday morning。',
    [['The tour starts at ten o’clock.','导览十点开始。','具体钟点用 at。'],['We check out on June tenth.','我们六月十号退房。','具体日期用 on。'],['It’s very quiet in the morning.','早上很安静。','泛指早晨/月份/季节用 in。']]],
   ['用法 2','地点定位：at / on / in / by','大范围城市国家用 in，楼层街道用 on，精准点用 at，旁边用 by。','I am at Terminal Two, by Door Four.','我在二号航站楼四号门旁。',
    '网约车接送、约人见面时把范围从大到小报清楚，配合这四个介词非常地道。',
    [['We’re staying in Boston.','我们住在波士顿。','城市用 in。'],['The hotel is on Park Road.','酒店在公园路上。','街道名用 on。'],['Meet me by the window.','在窗边见我。','by 表示紧挨着、在旁边。']]],
   ['用法 3','方式与付款固定搭配','by + 交通工具/刷卡；in + 现金；on + 步行。','May I pay by card?','我可以刷卡付款吗？',
    '高频固定搭配记下来直接用：by card / by credit card（刷卡）、in cash（现金）、by bus / by train / by taxi（乘车）、on foot（步行）。',
    [['I’ll pay in cash, please.','我付现金。','现金固定搭配 in cash。'],['How long does it take on foot?','步行要多久？','步行固定用 on foot。'],['Can I send this by air?','可以航空寄送吗？','by air 表示航空方式。']]]
  ],
  wrong:['I arrive in Monday at the morning.','具体某天用 on Monday；早晨用 in the morning。'],
  right:['I arrive on Monday in the morning.','也可以直接说 on Monday morning。'],
  quizzes:[
   ['We check out ___ June tenth.','on','in','具体日期前用 on。'],
   ['Meet me ___ the main entrance at noon.','at','in','具体集合点前用 at。'],
   ['I’ll pay ___ cash, please.','in','by','现金固定用 in cash；刷卡用 by card。']
  ]},
 {stage:'L4',title:'比较级与真实条件句',summary:'挑房间、作比较、谈备选方案的进阶句式',
  formula:'比较级 + than ｜ If + 一般现在时, 主句 will + 原形',
  intro:'当你要从两个选项中作对比（更安静、小一号、更快路线）时用比较级；当你要讨论“如果出现某种情况，我就……”时用真实条件句。学会这两招，表达立刻上台阶。',
  layers:[
   ['用法 1','比较两个选项','短词加 -er（quieter/smaller/faster）；较长形容词前加 more。','This room is quieter than the other one.','这间房比另一间更安静。',
    '不规则比较级需单记：good → better，bad → worse，far → farther/further。在比较级前还可以加 a little / much 表示程度（a little cheaper 便宜一点）。',
    [['Do you have a smaller size?','有小一号的码吗？','small → smaller。'],['Is there a faster route?','有更快的路线吗？','fast → faster。'],['This model is more comfortable.','这款更舒服。','多音节词用 more + 原词。']]],
   ['用法 2','真实条件句（主将从现）','if 从句里用一般现在时代表未来，主句用 will / can。','If it rains, we will take a taxi.','如果下雨，我们就打车。',
    '中文说“如果明天会下雨，我就……”，但英语规定 if 条件句内部不用 will，统一降格用一般现在时。',
    [['If my flight is delayed, I’ll call you.','如果我航班延误，我就打给你。','is 为一般现在时，主句用 ’ll call。'],['If it closes early, we’ll go tomorrow.','如果关得早，我们明天再去。','closes 注意三单加 -s。'],['If you need help, ask the staff.','如果需要帮忙，就问工作人员。','主句也可以是祈使句。']]],
   ['用法 3','把条件句与礼貌请求结合','海外协商改签、退换、备选方案的高级句式。','If there is no seat tonight, could I check tomorrow?','如果今晚没位子，能帮我查明天吗？',
    '先用 If… 给出前提条件，再接 Could I / Could we…? 提出备选诉求，语气既冷静专业又非常有礼貌。',
    [['If it can’t be fixed today, could I change rooms?','如果今天修不好，能给我换房吗？','酒店维修高频协商句。'],['If we miss the slot, can we enter later?','如果错过了时段，能晚点进吗？','门票/景点改期必备。'],['If I return it early, will the price change?','如果提前还车，价格会变吗？','租车确认费用。']]]
  ],
  wrong:['If the café will close early, we’ll go tomorrow.','if 条件从句中不能用 will，必须用一般现在时。'],
  right:['If the café closes early, we’ll go tomorrow.','记住口诀：主将从现。'],
  quizzes:[
   ['Do you have this jacket in a ___ size?','smaller','smallest','和手上这件两者比较，用比较级 smaller。'],
   ['If my flight ___ delayed, I’ll call you.','is','will be','if 从句用一般现在时 is。'],
   ['Which route is ___?','faster','more fast','fast 为单音节词，比较级直接加 -er。']
  ]}
];

let gQuizState={};
function grammarHome(){
 nav(0);
 const doneCount=Object.values(state.grammar||{}).filter(Boolean).length;
 app.innerHTML='<div class="directoryTitle"><small>STRUCTURED GRAMMAR STUDIO</small><h1>语法练习室</h1><p>按 4 个进阶阶段编排，每课含「底层逻辑 → 可点击深度详解卡片 → 易错对比 → 3 题自测」。已掌握 '+doneCount+' / '+grammarUnits.length+' 课。</p></div>'
  +grammarStages.map(st=>{const [lv,nm]=st.name.split(' · ');return '<section class="stageBlock"><header class="stageHead"><span class="levelBadge">'+lv+'</span><h2>'+(nm||st.name)+'</h2></header><div class="grammarCardGrid">'
   +grammarUnits.map((u,i)=>u.stage===st.id?btn('<span class="gcTop"><i>'+String(i+1).padStart(2,'0')+'</i>'+(state.grammar?.[i]?'<em class="gcDone">✓ 已掌握</em>':'<em class="gcArrow">→</em>')+'</span><b>'+u.title+'</b><small>'+u.summary.replace(/（深度讲义）/g,'')+'</small>','grammarLesson('+i+')','grammarCard'+(state.grammar?.[i]?' mastered':'')):'').join('')
   +'</div></section>'}).join('');
}

function grammarLayerCard(i,li){
 const u=grammarUnits[i],layer=u.layers[li];
 const [step,title,shortDesc,,,detailRule,examples]=layer;
 dialog('<small>'+u.title+' · '+step+'</small>'
  +'<h2 style="margin:6px 0 12px;font-family:var(--font-serif);font-size:26px;font-weight:500">'+escapeHTML(title)+'</h2>'
  +'<p class="detailRule">'+escapeHTML(detailRule).replace(/\n/g,'<br>')+'</p>'
  +'<h3>典型例句与语法拆解</h3>'
  +examples.map(([en,zh,note],ei)=>'<div class="detailExample"><p>'+tokens(en)+'</p><div class="dzh">'+escapeHTML(zh)+'</div><div class="dnote">💡 '+escapeHTML(note)+'</div><div style="margin-top:8px">'+btn('▷ 朗读例句',"speak(grammarUnits["+i+"].layers["+li+"][6]["+ei+"][0])")+'</div></div>').join('')
  +'<div class="row" style="margin-top:18px">'
   +(li>0?btn('← 上一项详解','grammarLayerCard('+i+','+(li-1)+')'):'')
   +(li<u.layers.length-1?btn('下一项详解 →','grammarLayerCard('+i+','+(li+1)+')','solid'):btn('返回课程继续自测','panel.close()','solid'))
  +'</div>');
}

function grammarLesson(i,qIdx=0){
 nav(0);up(grammarHome);
 const u=grammarUnits[i];
 gQuizState[i]??={answers:{}};
 const done=Object.keys(gQuizState[i].answers).length;
 const allOk=u.quizzes.every((_,idx)=>gQuizState[i].answers[idx]===true);
 const st=grammarStages.find(s=>s.id===u.stage);
 const q=u.quizzes[qIdx];
 const picked=gQuizState[i].answers[qIdx];
 app.innerHTML='<div class="trail">'+btn('学习首页','home()')+'<span>／</span>'+btn('语法练习室','grammarHome()')+'<span>／</span><b>'+u.title+'</b></div>'
  +'<div class="directoryTitle"><small>'+st.name+' · '+st.id+'</small><h1>'+u.title+'</h1><p>'+u.summary+'</p></div>'
  +'<article class="paper">'
   +'<h2>① 这个语法到底在解决什么问题？</h2>'
   +'<div class="formulaBox"><small>核心公式</small><b>'+escapeHTML(u.formula)+'</b></div>'
   +'<p class="coreIntro">'+escapeHTML(u.intro)+'</p>'
   +'<hr><h2>② 核心用法拆解（点任意卡片查看深度详解）</h2>'
   +'<div class="layerGrid">'+u.layers.map(([step,title,desc,en,zh],li)=>'<button class="layerCard interactive" onclick="grammarLayerCard('+i+','+li+')"><span class="layerStep">'+step+'</span><h4>'+escapeHTML(title)+'</h4><p>'+escapeHTML(desc)+'</p><div class="layerEn">'+escapeHTML(en)+'</div><div class="layerZh">'+escapeHTML(zh)+'</div><div class="layerFoot"><small>含规则拆解与 3 组例句</small><span>查看深度详解 →</span></div></button>').join('')+'</div>'
   +'<hr><h2>③ 常见误区对比</h2>'
   +'<div class="compareGrid"><div class="compareBox wrong"><small>✕ 常见误区</small><p>'+escapeHTML(u.wrong[0])+'</p><span>'+escapeHTML(u.wrong[1])+'</span></div><div class="compareBox right"><small>✓ 地道表达</small><p>'+escapeHTML(u.right[0])+'</p><span>'+escapeHTML(u.right[1])+'</span></div></div>'
   +'<hr><div class="stageMeta"><h2>④ 渐进式自测（第 '+(qIdx+1)+' / '+u.quizzes.length+' 题）</h2><span class="levelBadge">已完成 '+done+' / '+u.quizzes.length+'</span></div>'
   +'<p class="english" style="font-size:22px">'+escapeHTML(q[0])+'</p>'
   +'<div class="row">'+shuffle([q[1],q[2]]).map(opt=>btn(opt,'grammarAnswer('+i+','+qIdx+','+(opt===q[1])+')')).join('')+'</div>'
   +'<div id="grammarResult" aria-live="polite">'+(picked===undefined?'':'<p>'+(picked?'✓ 答对了！':'再想想：正确答案是 '+q[1]+'。')+' '+escapeHTML(q[3])+'</p>')+'</div>'
   +'<div class="row" style="margin-top:16px">'
    +u.quizzes.map((_,idx)=>btn('第 '+(idx+1)+' 题'+(gQuizState[i].answers[idx]===true?' ✓':''),'grammarLesson('+i+','+idx+')',idx===qIdx?'solid':'')).join('')
    +(allOk?(i<grammarUnits.length-1?btn('掌握！下一课 →','grammarLesson('+(i+1)+',0)','solid'):btn('全部完成 · 返回目录','grammarHome()','solid')):'')
   +'</div>'
  +'</article>';
}

function grammarAnswer(i,qIdx,ok){
 gQuizState[i]??={answers:{}};
 gQuizState[i].answers[qIdx]=ok;
 const u=grammarUnits[i];
 const allOk=u.quizzes.every((_,idx)=>gQuizState[i].answers[idx]===true);
 if(allOk){state.grammar??={};state.grammar[i]=true;save();}
 grammarLesson(i,qIdx);
}
