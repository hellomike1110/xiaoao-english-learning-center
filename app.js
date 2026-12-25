const $=id=>document.getElementById(id), app=$('app'), panel=$('panel');
const modules=['语法','音标','单词','场景'],cats=[...new Set(lessons.map(l=>l.cat))];
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function read(key){try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
const legacy=read('xiaoao-demo-v1'),state={words:(legacy.words||[]).map(i=>['aisle','select','luggage','window'][i]).filter(Boolean),positions:{},done:[],last:0,voice:'',rate:1,results:{},...read('xiaoao-studio-v2')};
function save(){localStorage.setItem('xiaoao-studio-v2',JSON.stringify(state))}
const btn=(label,action,cls='')=>'<button class="'+cls+'" onclick="'+action+'">'+label+'</button>';
const tile=(name,note,action)=>btn('<b>'+name+'</b><small>'+note+'</small>',action,'tile');
const bword=w=>btn(w,"wordCard('"+w+"')",'token');
const tokens=s=>s.replace(/Wi-Fi|[A-Za-z]+(?:'[A-Za-z]+)?/g,m=>{
 if(/^wi-fi$/i.test(m))return btn(m,"wordCard('wifi')",'token');
 const apo=m.indexOf("'");
 if(apo>0){
  const base=m.slice(0,apo),tail=m.slice(apo);
  if(tail.toLowerCase()==="'s")return btn(base,"wordCard('"+base.toLowerCase()+"')",'token')+tail;
  return btn(m,"wordCard('"+base.toLowerCase()+"')",'token');
 }
 return btn(m,"wordCard('"+m.toLowerCase()+"')",'token');
});
const unique=a=>[...new Set(a)];
const originalSamples=w=>lessons.flatMap(l=>l.lines.filter(line=>line.en.toLowerCase().includes(w)).map(line=>({...line,title:l.title}))).concat(w==='select'?[{en:'Please select a seat.',zh:'请选择一个座位。',title:'办理值机'}]:[]);
function up(action){const b=$('upButton');b.disabled=!action;b.onclick=action||null}
function nav(n){up(n===-1?null:home);if(n===4)n=2;document.querySelector('nav').innerHTML=btn('首页','home()',n===-1?'active':'')+modules.map((m,i)=>btn(m,'openModule('+i+')',i===n?'active':'')).join('')}
function openModule(n){if(n===0)return grammarHome();if(n===1)return phonetics();if(n===3)return catalog();return review()}
function study(k){nav(3);state.last=k;save();const l=lessons[k],i=state.positions[k]||0;app.innerHTML=btn('← '+l.cat,'category('+cats.indexOf(l.cat)+')')+'<div class="paper"><small>'+l.sub+'　/　逐句学习</small><h1>'+l.title+'</h1><progress class="progress" value="'+(i+1)+'" max="'+l.lines.length+'"></progress><small>第 '+(i+1)+' / '+l.lines.length+' 句　·　点词查看释义</small>'+l.lines.slice(0,i+1).map((s,j)=>'<div class="line '+(j%2?'mine':'')+'"><small>'+(j%2?'你':l.role)+'</small><div class="english">'+tokens(s.en)+'</div><p>'+s.zh+'　'+btn('▷ 朗读','speak(lessons['+k+'].lines['+j+'].en)')+'</p></div>').join('')+'<div class="row">'+(i?btn('上一句','advance(-1)'):'')+btn(i===l.lines.length-1?'完成场景 ✓':'下一句 →','advance(1)','solid')+'</div></div>'}
function advance(d){let k=state.last,i=(state.positions[k]||0)+d;if(i<lessons[k].lines.length){state.positions[k]=i;return study(k)}state.done=unique([...state.done,k]);state.positions[k]=0;save();app.innerHTML='<div class="paper"><h1>已完成 · '+lessons[k].title+'</h1><p>这段对话已加入场景复习。</p><div class="row">'+btn('练习对话应答','sceneQuiz('+k+')','solid')+(lessons[k+1]?.sub===lessons[k].sub?btn('学习下一个任务','study('+(k+1)+')'):'')+btn('返回目录','catalog()')+'</div></div>'}
function dialog(html){panel.innerHTML=btn('关闭','panel.close()','close')+html;if(!panel.open)panel.showModal()}
panel.addEventListener('click',e=>{if(e.target===panel)panel.close()});
// Smart inflection / derivation detector + curated Word Family & Synonym Comparisons.
const irregularForms={
 flew:['fly','fly 的过去式'],bought:['buy','buy 的过去式 / 过去分词'],left:['leave','leave 的过去式 / 过去分词'],
 took:['take','take 的过去式'],taken:['take','take 的过去分词'],paid:['pay','pay 的过去式 / 过去分词'],
 kept:['keep','keep 的过去式 / 过去分词'],felt:['feel','feel 的过去式 / 过去分词'],lost:['lose','lose 的过去式 / 过去分词'],
 gave:['give','give 的过去式'],given:['give','give 的过去分词'],saw:['see','see 的过去式'],
 seen:['see','see 的过去分词'],went:['go','go 的过去式'],gone:['go','go 的过去分词'],
 been:['be','be 的过去分词'],was:['be','be 的过去式（单数）'],were:['be','be 的过去式（复数）'],
 made:['make','make 的过去式 / 过去分词'],done:['do','do 的过去分词'],did:['do','do 的过去式'],
 brought:['bring','bring 的过去式 / 过去分词'],found:['find','find 的过去式 / 过去分词'],
 got:['get','get 的过去式 / 过去分词'],had:['have','have 的过去式 / 过去分词'],
 said:['say','say 的过去式 / 过去分词'],told:['tell','tell 的过去式 / 过去分词'],
 sent:['send','send 的过去式 / 过去分词'],spent:['spend','spend 的过去式 / 过去分词'],
 held:['hold','hold 的过去式 / 过去分词'],heard:['hear','hear 的过去式 / 过去分词'],
 lit:['light','light 的过去式 / 过去分词'],put:['put','put 的原形 / 过去式同形'],
 invitation:['invite','invite 的衍生名词'],reservation:['reserve','reserve 的衍生名词'],
 confirmation:['confirm','confirm 的衍生名词'],cancellation:['cancel','cancel 的衍生名词'],
 recommendation:['recommend','recommend 的衍生名词'],selection:['select','select 的衍生名词'],
 description:['describe','describe 的衍生名词'],inspection:['inspect','inspect 的衍生名词'],
 connection:['connect','connect 的衍生名词'],arrival:['arrive','arrive 的衍生名词'],
 departure:['depart','depart 的衍生名词'],accommodation:['accommodate','accommodate 的衍生名词'],
 direction:['direct','direct 的衍生名词'],directions:['direct','direct 的衍生名词复数'],
 booking:['book','book 的动名词 / 名词'],rebooking:['rebook','rebook 的动名词 / 名词'],
 refund:['refund','动词/名词同形'],requirements:['require','require 的衍生名词复数'],
 instructions:['instruct','instruct 的衍生名词复数'],availability:['available','available 的衍生名词'],
 freedom:['free','free 的衍生名词'],freely:['free','free 的副词形式'],
 quieter:['quiet','quiet 的比较级'],quietly:['quiet','quiet 的副词形式'],
 smaller:['small','small 的比较级'],larger:['large','large 的比较级'],
 faster:['fast','fast 的比较级'],lighter:['light','light 的比较级'],
 fresher:['fresh','fresh 的比较级'],freshest:['fresh','fresh 的最高级'],
 simpler:['simple','simple 的比较级'],earliest:['early','early 的最高级'],
 quickest:['quick','quick 的最高级'],shorter:['short','short 的比较级'],
 freshly:['fresh','fresh 的副词形式'],clearly:['clear','clear 的副词形式'],
 slowly:['slow','slow 的副词形式'],usually:['usual','usual 的副词形式'],
 equally:['equal','equal 的副词形式'],separately:['separate','separate 的副词形式'],
 medication:['medicate','与 medicine 同源的名词'],allergies:['allergy','allergy 的复数形式'],
 damaged:['damage','damage 的过去式 / 过去分词 / 形容词']
};
function detectBaseForm(w){
 if(irregularForms[w])return irregularForms[w];
 if(w.length>4&&w.endsWith('ied')){const b=w.slice(0,-3)+'y';if(lex[b]||wordDeep[b])return [b,b+' 的过去式 / 过去分词'];}
 if(w.length>4&&w.endsWith('ed')){
  for(const cand of [w.slice(0,-2),w.slice(0,-1),w.slice(0,-3)]){
   if(cand.length>1&&(lex[cand]||wordDeep[cand]))return [cand,cand+' 的过去式 / 过去分词（或形容词）'];
  }
 }
 if(w.length>5&&w.endsWith('ing')){
  for(const cand of [w.slice(0,-3),w.slice(0,-3)+'e',w.slice(0,-4)]){
   if(cand.length>1&&(lex[cand]||wordDeep[cand]))return [cand,cand+' 的现在分词 / 动名词'];
  }
 }
 if(w.length>4&&w.endsWith('ies')){const b=w.slice(0,-3)+'y';if(lex[b]||wordDeep[b])return [b,b+' 的复数 / 三单'];}
 if(w.length>3&&w.endsWith('es')){const b=w.slice(0,-2);if(lex[b]||wordDeep[b])return [b,b+' 的复数 / 三单'];}
 if(w.length>3&&w.endsWith('s')&&!w.endsWith('ss')){const b=w.slice(0,-1);if(lex[b]||wordDeep[b])return [b,b+' 的复数 / 第三人称单数'];}
 return null;
}

const wordDeep={
 request:{
  family:[
   ['动词','request','要求、请求','I requested twin beds.','我要求了双床房。'],
   ['名词','request','请求、申请','Thank you for your request.','感谢您的申请。'],
   ['过去/被动','requested','已请求；被要求','A quiet room was requested.','已申请安静房间。']
  ],
  similar:[['ask','ask 更口语日常（ask for help）；request 更正式书面，常见于酒店、商务邮件。','Could I ask for water? / Guests may request late checkout.']]
 },
 invite:{
  family:[
   ['动词','invite','邀请','She invited us for dinner.','她邀请我们去吃晚饭。'],
   ['名词','invitation','邀请函、邀请','Thanks for the invitation.','谢谢你的邀请。'],
   ['形容词','inviting','诱人的、令人向往的','The café looks inviting.','这家咖啡馆看起来很吸引人。']
  ],
  similar:[['ask','口语里 ask someone over 也有“邀请某人来”的意思，比 invite 更随意。','We asked them over for tea.']]
 },
 rest:{
  family:[
   ['动词/名词','rest','休息','You should rest for a while.','你应该休息一会儿。'],
   ['形容词','restful','令人放松的、安宁的','We had a restful night.','我们睡了个安稳觉。'],
   ['形容词','restless','焦躁不安的','I felt restless on the flight.','我在飞机上觉得坐立不安。']
  ],
  similar:[['break','rest 侧重“停止劳累、休养恢复体力”（have a rest）；break 侧重“在工作/学习中短暂打断歇口气”（take a break）。','Let’s take a ten-minute break. / Get some rest after the flight.']]
 },
 book:{
  family:[
   ['动词','book','预订','I’d like to book a table.','我想订一张桌。'],
   ['名词','booking','一笔预订','Here is my booking number.','这是我的预订号。'],
   ['形容词','booked','已订满的','The hotel is fully booked.','酒店已经订满了。']
  ],
  similar:[['reserve','book 偏口语常用（订房、订票、订位）；reserve 更正式，常用于高档餐厅、会议室或保留座位。','Is this seat reserved? / I booked a flight online.']]
 },
 reserve:{
  family:[
   ['动词','reserve','预订、保留','We reserved a window table.','我们订了窗边桌。'],
   ['名词','reservation','预订、预约','I have a reservation under Lee.','我用李这个姓订了位。'],
   ['形容词','reserved','已预订的；含蓄内敛的','These seats are reserved.','这些座位已有人预订。']
  ],
  similar:[['book','两者在“订房/订位”时常可互换；book 语气更轻松，reservation 则是前台核单时最常用的名词。','Do you have a reservation?']]
 },
 confirm:{
  family:[
   ['动词','confirm','确认、证实','Please confirm the time.','请确认一下时间。'],
   ['名词','confirmation','确认函、确认号','Here is my confirmation email.','这是我的确认邮件。'],
   ['形容词','confirmed','已确认的','Your booking is confirmed.','您的预订已确认。']
  ],
  similar:[['check','check 是“核对、检查看对不对”；confirm 是“正式敲定并告知确实如此”。','Let me check the schedule and confirm with you.']]
 },
 cancel:{
  family:[
   ['动词','cancel','取消','I need to cancel my flight.','我需要取消航班。'],
   ['名词','cancellation','取消、作废','Is there a cancellation fee?','有取消费用吗？'],
   ['形容词','canceled','已取消的','The morning train was canceled.','早班火车取消了。']
  ],
  similar:[['refund','cancel 指“取消行程或订单”；refund 指“退钱/退款”。两者常一起出现。','Can I cancel and get a full refund?']]
 },
 delay:{
  family:[
   ['动词/名词','delay','延误、延迟','There is a short delay.','有一小会儿延误。'],
   ['形容词','delayed','延误的','Our flight has been delayed.','我们的航班延误了。']
  ],
  similar:[['postpone','delay 多指客观原因导致的“晚点/耽搁”（如航班延误）；postpone 指人主动“把计划推迟到以后”。','The flight is delayed. / We postponed the meeting to Friday.']]
 },
 arrive:{
  family:[
   ['动词','arrive','到达','We arrive at noon.','我们中午到达。'],
   ['名词','arrival','抵达；到达区','Exit through arrivals.','从到达区出去。']
  ],
  similar:[['reach','arrive 是不及物动词，后面要加 at（小地点）/ in（城市国家）；reach 可直接加地点。','We arrived at the airport. = We reached the airport.']]
 },
 travel:{
  family:[
   ['动词/名词','travel','旅行（总称）','I travel for work often.','我经常因工作出差旅行。'],
   ['名词','traveler','旅行者','Many travelers use eSIMs.','很多旅客使用 eSIM。']
  ],
  similar:[['trip / journey','travel 泛指“旅行行为”（不可数）；trip 指一次具体的“往返行程”（a business trip）；journey 侧重“单程路途/长途跋涉”。','Have a nice trip! / The train journey takes two hours.']]
 },
 check:{
  family:[
   ['动词','check','核对、检查；托运','Could you check my bag?','能帮我查/托运这个包吗？'],
   ['名词','check','账单（美式）；支票','Can we have the check?','能给我账单吗？'],
   ['动词短语','check in / out','办理入住 / 退房','What time is checkout?','几点退房？']
  ],
  similar:[['bill','美式英语餐厅账单多用 check；英式和酒店总账单多用 bill。','Check, please! (US) / Can I have the bill? (UK)']]
 },
 change:{
  family:[
   ['动词/名词','change','改变、更换；零钱','Can I change my seat?','我能换座位吗？'],
   ['形容词','changed','已更改的','My plans have changed.','我的计划有变。']
  ],
  similar:[['exchange','change 泛指改变或找零钱；exchange 强调“用 A 换 B（对等交换/换外币/换货）”。','I’d like to exchange euros for dollars.']]
 },
 recommend:{
  family:[
   ['动词','recommend','推荐','What dish do you recommend?','你推荐哪道菜？'],
   ['名词','recommendation','推荐、建议','Thanks for the recommendation.','谢谢你的推荐。']
  ],
  similar:[['suggest','recommend 强调“因为我觉得好，所以推荐给你”；suggest 偏“提出一个主意或方案供考虑”。','I recommend the latte. / I suggest we leave early.']]
 },
 quiet:{
  family:[
   ['形容词','quiet','安静的','Could we have a quiet room?','能给我们安静的房间吗？'],
   ['比较级','quieter','更安静的','This street is quieter.','这条街更安静。'],
   ['副词','quietly','轻声地、安静地','Please close the door quietly.','请轻轻关门。']
  ],
  similar:[['quite','拼写极易混淆！quiet = 安静的（/ˈkwaɪət/）；quite = 相当、非常（/kwaɪt/）。','The hotel is quite quiet. 这家酒店相当安静。']]
 },
 damage:{
  family:[
   ['名词/动词','damage','损坏、损伤','There is damage to the wheel.','轮子有损坏。'],
   ['形容词','damaged','受损的','My suitcase was damaged.','我的箱子受损了。']
  ],
  similar:[['break','damage 指“受损/刮花/仍可能修好”；break 指“摔断、彻底坏掉不能用了”。','The handle is broken. / The side is slightly damaged.']]
 },
 luggage:{
  family:[
   ['不可数名词','luggage','行李（总称）','We have two pieces of luggage.','我们有两件行李。']
  ],
  similar:[['bag / suitcase','luggage（英式）和 baggage（美式）都是不可数总称；具体数“几个包/箱子”用 bag 或 suitcase。','I checked two suitcases.']]
 },
 available:{
  family:[
   ['形容词','available','可用的、有空位的','Is this seat available?','这个座位空着吗？'],
   ['名词','availability','可用性、空房/余票情况','Let me check availability.','我查一下有没有空位。']
  ],
  similar:[['free','free 也可表示“有空/空着”，但还常指“免费”；正式查房/票时用 available 更准确。','Are you free tomorrow? / Do you have a room available?']]
 },
 stay:{
  family:[
   ['动词/名词','stay','停留、入住','How long are you staying?','您停留多久？'],
   ['名词短语','a two-night stay','两晚住宿','Enjoy your stay!','祝您入住愉快！']
  ],
  similar:[['live','stay 指“暂时停留、住酒店”；live 指“长期定居生活”。','I live in Shanghai, and I’m staying in Boston this week.']]
 },
 need:{
  family:[
   ['动词/名词','need','需要','I need a charger.','我需要一个充电器。']
  ],
  similar:[['want','need 是“客观必需”；want 是“主观想要”。礼貌点单时优先用 I’d like 替代 I want。','I need my passport. / I’d like a coffee.']]
 },
 fare:{
  family:[
   ['名词','fare','车费、票价','How much is the taxi fare?','打车费是多少？']
  ],
  similar:[['fee / price','price = 商品价格；fare = 交通车票/船票/打车费；fee = 服务费/手续费/门票。','taxi fare · cancellation fee · total price']]
 },
 bring:{
  family:[
   ['动词','bring','带来（朝说话人方向）','Bring your passport here.','把护照带到这里来。'],
   ['过去/分词','brought','bring 的过去式','I brought some tea.','我带了点茶来。']
  ],
  similar:[['take','bring = “带过来”；take = “带走/拿过去”。方向恰好相反。','Bring me the menu. / Take this bag with you.']]
 },
 lost:{
  family:[
   ['形容词','lost','遗失的；迷路的','I think I’m lost.','我好像迷路了。'],
   ['动词原形','lose','丢失、错过','Don’t lose your claim tag.','别弄丢行李凭条。']
  ],
  similar:[['missing','lost 强调“确认丢了”；missing 强调“眼下找不到、缺了某件”（如 missing bag 行李未到）。','My suitcase is missing. / I lost my wallet.']]
 },
 select:{
  family:[
   ['动词','select','选择','Please select a seat.','请选择座位。'],
   ['名词','selection','选择；可选范围','A good selection of teas.','丰富的茶品选择。'],
   ['形容词','selected','精选的；选中的','Selected items are on sale.','部分精选商品打折。']
  ],
  similar:[['choose','choose 是最通用的“选择”；select 略正式，常见于界面按钮、菜单和机场值机屏幕。','Choose a seat. / Select your language.']]
 }
};

function highlightMark(sentence,word){
 const baseInfo=detectBaseForm(word);
 const forms=unique([word,...(typeof learnedForms!=='undefined'&&learnedForms[word]?learnedForms[word]:[]),...(baseInfo&&baseInfo[0]?[baseInfo[0]]:[])]).map(x=>x.toLowerCase());
 const matches=forms.flatMap(form=>Array.from(sentence.matchAll(wordPattern(form))));
 let html='',offset=0;
 for(const m of matches.sort((a,b)=>a.index-b.index||b[0].length-a[0].length)){
  if(m.index<offset)continue;
  html+=escapeHTML(sentence.slice(offset,m.index))+'<mark class="kw">'+escapeHTML(m[0])+'</mark>';
  offset=m.index+m[0].length;
 }
 return html+escapeHTML(sentence.slice(offset));
}
function wordCard(w){
 const key=String(w||'').toLowerCase(),e=lex[key]||{ipa:'',def:'释义·暂无该词条，可结合例句理解'},ss=samples(key),saved=state.words.includes(key);
 const baseInfo=detectBaseForm(key);
 const baseKey=baseInfo&&baseInfo[0]!==key?baseInfo[0]:null;
 const deep=wordDeep[key]||(baseKey?wordDeep[baseKey]:null);
 const ipaHtml=e.ipa?'/'+escapeHTML(e.ipa)+'/　':'';
 const defHtml=e.def.split('｜').map(escapeHTML).join('<br>');
 const originHtml=baseInfo?'<div class="wordOrigin"><small>词形溯源</small><div>当前为 <b>'+escapeHTML(baseInfo[1])+'</b>'+(baseKey&&(lex[baseKey]||wordDeep[baseKey])?'　'+btn('查看原形 '+baseKey+' →',"wordCard('"+baseKey+"')",'tinyLink'):'')+'</div></div>':'';
 const familyHtml=deep?.family?.length?'<h3>词形家族与例句</h3><div class="wordFamily">'+deep.family.map(([pos,form,zh,en,enzh])=>'<div class="wfRow"><div class="wfHead"><span class="wfPos">'+escapeHTML(pos)+'</span><b>'+escapeHTML(form)+'</b><small>'+escapeHTML(zh)+'</small>'+btn('▷',"speak('"+en.replace(/'/g,"\\'")+"')",'tinySpeak')+'</div><p class="wfEn">'+highlightMark(en,form)+'</p><small class="wfZh">'+escapeHTML(enzh)+'</small></div>').join('')+'</div>':'';
 const simHtml=deep?.similar?.length?'<h3>近义词与易混辨析</h3><div class="wordCompare">'+deep.similar.map(([sw,diff,ex])=>'<div class="wcRow"><b>vs '+escapeHTML(sw)+'</b><p>'+escapeHTML(diff)+'</p><small>'+escapeHTML(ex)+'</small></div>').join('')+'</div>':'';
 const samplesHtml=ss.length?'<h3>场景例句</h3>'+ss.slice(0,3).map(s=>'<div class="line"><small>'+escapeHTML(s.title)+'</small><p>'+highlightMark(s.en,key)+'</p>'+escapeHTML(s.zh)+'</div>').join(''):'';
 dialog('<small>学习词汇</small><h2 class="english" style="margin-bottom:4px">'+escapeHTML(wordQuestionLabel(key))+'</h2><p>'+ipaHtml+btn('▷ 听发音',"speak('"+key.replace(/'/g,"\\'")+"')")+'</p>'
  +originHtml
  +'<p class="wordDef">'+defHtml+'</p>'+importedDetails(key)
  +familyHtml
  +simHtml
  +samplesHtml
  +'<div class="row" style="margin-top:20px">'+(saved?btn('✓ 已加入单词本 · 移出',"removeWord('"+key.replace(/'/g,"\\'")+"')"):btn('＋ 加入单词本',"addWord('"+key.replace(/'/g,"\\'")+"')",'solid'))+'</div>');
}
function addWord(w){
 const key=String(w||'').toLowerCase();
 state.words=unique([...state.words,key]);
 if(typeof runKey!=='undefined'&&runKey&&state.runs?.[runKey]){
  const nid=state.runs[runKey].node;
  state.nodeAddedWords??={};
  state.nodeAddedWords[nid]=unique([...(state.nodeAddedWords[nid]||[]),key]);
 }
 saveWordBank();
 wordCard(key);
 if(typeof refreshSidePanel==='function')refreshSidePanel();
}
function removeWord(w){
 const key=String(w||'').toLowerCase();
 state.words=state.words.filter(x=>x!==key);
 if(state.nodeAddedWords){
  for(const nid of Object.keys(state.nodeAddedWords)){
   state.nodeAddedWords[nid]=state.nodeAddedWords[nid].filter(x=>x!==key);
  }
 }
 saveWordBank();
 if(panel.open)wordCard(key);
 if($('list'))loadWordList();
 if(typeof refreshSidePanel==='function')refreshSidePanel();
}
const trashIcon='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 7h16m-10 0V4h4v3M6 7l1 13h10l1-13M10 10v7m4-7v7"/></svg>';
let removedShelfWord;
const shelfPageSize=25;
let shelfPage=1;
function turnShelfPage(page){
 shelfPage=page;loadWordList();
}
function loadWordList(){
 const search=$('filter'),list=$('list');
 $('wordCount').textContent=state.words.length;
 list.className='wordShelf';
 const query=wordKey(search.value);
 const matches=state.words.filter(w=>w.includes(query)||(lex[w]?.def||'').includes(query));
 const pages=Math.max(1,Math.ceil(matches.length/shelfPageSize));
 shelfPage=Math.min(pages,Math.max(1,shelfPage));
 const first=(shelfPage-1)*shelfPageSize;
 list.innerHTML=matches.slice(first,first+shelfPageSize).map(w=>{
  const [pos,meaning]=(lex[w]?.def||'释义·暂无').split('｜')[0].split('·');
  const name=escapeHTML(wordQuestionLabel(w)),ipa=escapeHTML(lex[w]?.ipa||'');
  return '<div class="shelfCard"><button class="shelfWord" data-word="'+escapeHTML(w)+'"><b>'+name+'</b>'
   +(ipa?'<em>/'+ipa+'/</em>':'')+'<span>'+escapeHTML(meaning||pos)+'</span></button>'
   +'<button class="shelfDelete" data-remove="'+escapeHTML(w)+'" aria-label="从词库删除 '+name+'" title="从词库删除">'
   +trashIcon+'</button></div>';
 }).join('')||(state.words.length?'没有匹配词条。':'此浏览器的词库为空。可以导入历史词库或备份。');
 search.oninput=()=>turnShelfPage(1);
 const pager=$('shelfPager');
 pager.hidden=matches.length===0;
 const prev=shelfPage===1?'<button disabled>上一页</button>':btn('上一页','turnShelfPage('+(shelfPage-1)+')');
 const next=shelfPage===pages?'<button disabled>下一页</button>':btn('下一页','turnShelfPage('+(shelfPage+1)+')');
 const options=Array.from({length:pages},(_,i)=>'<option value="'+(i+1)+'"'+(shelfPage===i+1?' selected':'')+'>第 '+(i+1)+' 页</option>').join('');
 pager.innerHTML='<span>第 '+shelfPage+' / '+pages+' 页 · 共 '+matches.length+' 条</span><div class="row">'+prev
  +'<select aria-label="跳转到页码" id="shelfPageSelect">'+options+'</select>'+next+'</div>';
 $('shelfPageSelect').onchange=e=>turnShelfPage(Number(e.target.value));
 list.onclick=e=>{
  const button=e.target.closest('button');
  if(!button)return;
  if(button.dataset.remove!==undefined)deleteShelfWord(button.dataset.remove);
  else wordCard(button.dataset.word);
 };
}
function deleteShelfWord(w){
 const index=state.words.indexOf(w);
 if(index<0)return;
 const nodes=Object.keys(state.nodeAddedWords||{}).filter(id=>state.nodeAddedWords[id].includes(w));
 removedShelfWord={w,index,nodes};
 removeWord(w);
 $('shelfNotice').innerHTML='已移出 '+escapeHTML(wordQuestionLabel(w))+' '+btn('撤销','undoShelfDelete()','tinyLink');
}
function undoShelfDelete(){
 if(!removedShelfWord)return;
 const {w,index,nodes}=removedShelfWord;
 removedShelfWord=undefined;
 if(!state.words.includes(w))state.words.splice(index,0,w);
 for(const id of nodes)state.nodeAddedWords[id]=unique([...state.nodeAddedWords[id],w]);
 saveWordBank();loadWordList();
 $('shelfNotice').textContent='已恢复 '+wordQuestionLabel(w);
}
function voices(){return (window.speechSynthesis?.getVoices()||[]).filter(v=>/^en/i.test(v.lang)&&!/whisper|zarvox|trinoids|bad news|bells|boing|bubbles|cellos|jester|organ|wobble/i.test(v.name)).sort((a,b)=>rank(b)-rank(a))}
function rank(v){return (/premium|enhanced|natural|neural/i.test(v.name)?8:0)+(/samantha|google us english|ava|aria/i.test(v.name)?4:0)+(v.lang==='en-US'?1:0)}
function speak(t){let vs=voices(),v=vs.find(v=>v.voiceURI===state.voice)||vs[0];if(!v){notice('没有可用英文声音，请在系统中启用英语语音。');return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.rate=Number(state.rate);u.pitch=1;u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))notice('朗读失败，请切换英文声音。')};speechSynthesis.speak(u)}
function notice(t){$('status').textContent=t;setTimeout(()=>$('status').textContent='',4500)}
function settings(){const vs=voices();dialog('<h2>朗读设置</h2><p>英文声音</p><select id="voice">'+vs.map((v,i)=>'<option value="'+i+'" '+(v.voiceURI===state.voice?'selected':'')+'>'+escapeHTML(v.name)+' · '+escapeHTML(v.lang)+'</option>').join('')+'</select><p>语速　<select id="rate">'+[.85,1,1.1].map(v=>'<option '+(v===state.rate?'selected':'')+'>'+v+'</option>').join('')+'</select></p>'+btn('▷ 试听咖啡馆对话',"speak('What can I get you?')"));$('voice').onchange=e=>{state.voice=vs[e.target.value].voiceURI;save()};$('rate').onchange=e=>{state.rate=Number(e.target.value);save()}}
window.speechSynthesis?.getVoices();if(window.speechSynthesis)speechSynthesis.onvoiceschanged=()=>{if(panel.open&&$('voice'))settings()};
function openVocabularyTest(){
 nav(2);
 up(review);
 const privateFile=usesPrivateQuizFiles();
 if(!privateFile&&!state.words.length){
  app.innerHTML='<section class="paper"><h1>分支单词测验</h1><p>先在此浏览器导入历史词库，或收藏要测验的单词。</p>'+btn('返回我的词库','review()','solid')+'</section>';
  return;
 }
 const source=privateFile?'个人词库/单词测验-V5.2.1.html':'branch-quiz.html';
 app.innerHTML='<div class="quizFrameHeader"><h1>分支单词测验</h1>'+btn('返回词库','review()')
  +'</div><iframe class="vocabularyQuizFrame" title="V5.2.1 单词测验" src="'+source+'"></iframe>';
}
function review(){
 nav(4);
 shelfPage=1;
 app.innerHTML='<div class="directoryTitle"><h1>单词学习与测验</h1></div>'
  +'<section class="paper"><h2>单词学习</h2><div class="row">'
  +btn('随机单词学习','wander()','solid')+btn('词库单词学习','wanderSaved()')+'</div></section>'
  +'<section class="paper"><h2>单词测验</h2><p>拼写和语境选择每轮从词库抽取最多 10 条。</p><div class="row">'
  +btn('单词拼写测试','wordQuiz(1)')+btn('语境选择测试','wordQuiz(0)')
  +btn('分支单词测验','openVocabularyTest()')+btn('错题本','wordMistakes()')+'</div></section>'
  +'<section class="paper"><h2>我的词库</h2><p>已收藏 <span id="wordCount">'+state.words.length+'</span> 个词</p><div class="row">'
  +btn('导入历史词库','chooseImportFile()')+btn('导出词库备份','exportWordBank()')
  +'<input id="filter" aria-label="搜索单词" placeholder="搜索英文或中文释义"></div>'
  +'<div id="shelfNotice" role="status"></div><div id="list"></div>'
  +'<div id="shelfPager" class="shelfPager" aria-label="词库分页"></div></section>';
 loadWordList();
}
function wordMistakes(){
 nav(4);
 up(review);
 const entries=Object.entries(state.wordMistakeCounts||{}).sort(([a,x],[b,y])=>y-x||a.localeCompare(b));
 const rows=entries.map(([key,count])=>{
  const word=escapeHTML(wordQuestionLabel(key)),entry=lex[key];
  const ipa=entry?.ipa?'/'+escapeHTML(entry.ipa)+'/':'—';
  const meaning=(entry?.def||'释义待补充').split('｜').map(item=>item.includes('·')?item.slice(item.indexOf('·')+1):item).join('；');
  return '<tr><th scope="row">'+word+'</th><td>'+ipa+'</td><td>'+escapeHTML(meaning)+'</td>'
   +'<td><div class="mistakeCount"><progress max="20" value="'+Math.min(count,20)+'" aria-label="'+word+' 答错次数"></progress><span>'+count+'</span></div></td>'
   +'<td><button class="shelfDelete" data-mistake="'+escapeHTML(key)+'" aria-label="删除 '+word+' 的错题记录" title="删除错题记录">'+trashIcon+'</button></td></tr>';
 }).join('');
 app.innerHTML='<div class="directoryTitle"><h1>错题本</h1>'+btn('返回单词学习与测验','review()')+'</div>'
  +'<section class="paper" id="mistakeList">'+(rows?'<div class="mistakeTableWrap"><table class="mistakeTable"><thead><tr><th scope="col">单词</th><th scope="col">音标</th><th scope="col">中文释义</th><th scope="col">答错次数</th><th scope="col"><span aria-label="操作"></span></th></tr></thead><tbody>'+rows+'</tbody></table></div>':'<p>暂无错题。词库复习答错的词会出现在这里。</p>')+'</section>';
 $('mistakeList').onclick=e=>{
  const button=e.target.closest('button[data-mistake]');
  if(!button)return;
  delete state.wordMistakeCounts[button.dataset.mistake];
  save();
  wordMistakes();
  notice('已删除错题记录');
 };
}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let queue=[],qi=0,score=0;
function wordQuiz(mode){
 if(!state.words.length){notice('先收藏或导入词条，再开始随机练习。');return}
 queue=shuffle(state.words).slice(0,10).map(w=>savedWordQuestion(w,mode));
 begin();
}
function sceneQuiz(k){const l=lessons[k];queue=l.lines.flatMap((s,i)=>i%2?[{title:l.title,hint:'你的表达意图 · '+s.zh,prompt:l.lines[i-1].en,answer:s.en,options:shuffle([s.en,...shuffle(unique(lessons.flatMap(l=>l.lines.filter((_,i)=>i%2).map(x=>x.en))).filter(x=>x!==s.en)).slice(0,2)])}]:[]);begin()}
function begin(){nav(4);qi=0;score=0;question()}
function question(){up(review);if(qi===queue.length){app.innerHTML='<div class="paper"><h1>本轮复习完成</h1><p>答对 '+score+' / '+qi+' 题</p>'+btn('回到复习中心','review()')+'</div>';return}const q=queue[qi];app.innerHTML=btn('← 复习中心','review()')+'<div class="paper"><small>'+q.title+' · '+(qi+1)+' / '+queue.length+'</small><p class="english" id="quizPrompt">'+q.prompt+'</p><p>'+q.hint+'</p><div id="answers">'+(q.write?'<form id="response"><input required autocomplete="off" id="typed" placeholder="输入英文单词或词组"><button type="submit" class="solid">确认</button></form>':'<div class="choices">'+q.options.map((s,i)=>btn('ABC'[i]+'.　'+s,'gradeOption('+i+')')).join('')+'</div>')+'</div><div role="status" id="feedback"></div></div>';if(q.write){$('typed').focus();$('response').onsubmit=e=>{e.preventDefault();grade($('typed').value)}}}
function gradeOption(i){const q=queue[qi];if(q.wordQuestion)grade(q.options[i],q.options[i]===escapeHTML(q.answer));else grade(q.options[i])}
function grade(a,correct){
 const q=queue[qi],answers=$('answers');
 if(answers.hidden)return;
 const ok=correct??(q.wordQuestion?wordKey(a)===wordKey(q.answer):a.trim().toLowerCase()===q.answer.toLowerCase());
 score+=Number(ok);
 state.results[q.answer]={correct:ok,date:Date.now()};
 if(q.wordQuestion&&!ok){
  const counts=state.wordMistakeCounts||{};
  const key=wordKey(q.answer);
  const count=Object.hasOwn(counts,key)?counts[key]:0;
  state.wordMistakeCounts={...counts,[key]:count+1};
 }
 save();
 answers.hidden=true;
 let feedback=ok?'✓ 回答正确':'参考答案：'+escapeHTML(q.answer);
 if(q.write&&q.wordQuestion){
  const answer=wordQuestionLabel(q.answer);
  for(const blank of $('quizPrompt').querySelectorAll('.wordBlank')){
   const filled=document.createElement('strong');
   filled.className='quizFilledAnswer';
   filled.textContent=answer;
   blank.replaceWith(filled);
  }
  if(!ok)feedback='✕ 回答错误';
 }
 const comparison=q.write&&q.wordQuestion&&!ok
  ?'<p>你的输入：<strong>'+escapeHTML(a.trim())+'</strong>　正确答案：<strong>'+escapeHTML(wordQuestionLabel(q.answer))+'</strong></p>'
  :'';
 $('feedback').innerHTML='<p>'+feedback+'</p>'+comparison+btn('继续 →','qi++;question()','solid');
 $('feedback').querySelector('button').focus();
}
