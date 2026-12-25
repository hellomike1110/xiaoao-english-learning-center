// Each entry has three bilingual examples and a note on word forms.
const wanderCards={};
for(const row of `order|order 可作名词和动词。ordered 是动词过去式和过去分词，ordering 是现在分词。|Can I place an order?|我可以下单吗？|We usually order lunch online.|我们通常在网上订午餐。|My sister ordered a sandwich.|我妹妹点了一个三明治。
select|动词 select 表示选择。selected 可表示“选中的”，selection 是名词，指选择或可选品种。|Please select your seat.|请选择座位。|I selected a window seat.|我选了一个靠窗座位。|The store has a good selection of teas.|这家店的茶品种很丰富。
free|形容词可指有空、免费或自由。作动词时表示释放。freely 是副词，freedom 是名词。|Are you free after lunch?|午饭后你有空吗？|Delivery is free today.|今天免配送费。|The guide freed the trapped bird.|向导放走了被困的小鸟。
book|作名词指书，作动词指预订。booked 可以表示“已订满的”，booking 指一笔预订。|I keep a book in my bag.|我的包里放着一本书。|Can I book a table for two?|我可以订一张两人桌吗？|The hotel is fully booked.|酒店已经订满了。
light|名词指光或灯，形容词可指轻的、清淡的，动词表示点燃。light 作动词时过去式可用 lit。|Could you turn on the light?|能开一下灯吗？|I would like a light lunch.|我想吃一顿清淡的午餐。|She lit a candle.|她点燃了一支蜡烛。
change|作动词表示改变、更换；作名词可指变化或零钱。changed 是过去式和过去分词。|Can I change my seat?|我能换个座位吗？|Do you have change for a ten?|你能把一张十元钞票找开吗？|There has been a change of plan.|计划有变。
check|动词表示核对或检查；美式英语中，名词 the check 也可以指餐费账单。checking 是现在分词。|Could you check the address?|你能核对一下地址吗？|Can we have the check, please?|请给我们账单好吗？|I am checking the train times.|我在查火车时刻。
seat|名词指座位，动词表示安排就座。seated 常见于 Please remain seated（请保持就座）。|Is this seat taken?|这个座位有人吗？|Could you seat us by the window?|能安排我们坐窗边吗？|Please remain seated for a moment.|请先坐一会儿。
fresh|形容词，比较级 fresher，最高级 freshest。freshly 是副词，常见搭配 freshly baked。|Is this bread fresh?|这面包新鲜吗？|I need some fresh air.|我想呼吸点新鲜空气。|These rolls are freshly baked.|这些小面包刚烤好。
reservation|名词，指预订，也可指保留意见。相关动词是 reserve；注意拼写变化。|I have a reservation under Lee.|我用李这个姓订了位。|Could I change my reservation?|可以改一下我的预订吗？|We reserved a table for six.|我们订了一张六人桌。
receipt|可数名词，复数 receipts。词中的 p 不发音。常用 keep the receipt，表示留好收据。|Could I have a receipt?|可以给我一张收据吗？|Keep your receipt for the return.|退货时请保留收据。|I saved both receipts.|两张收据我都留着了。
oat|名词，oats 常指燕麦这种谷物；修饰其他名词时常用单数，如 oat milk。|Can I have oat milk instead?|可以给我换成燕麦奶吗？|I add oats to my yogurt.|我在酸奶里加燕麦。|These oat cookies are homemade.|这些燕麦饼干是自制的。
clear|形容词可指清晰的、晴朗的；作动词可指清理。clearly 是副词。|Is the address clear?|地址写得清楚吗？|May I clear the table?|我可以收拾桌子了吗？|I can hear you clearly now.|我现在能听清你了。
train|名词指列车；动词指训练、培训。training 是常用名词，表示培训或训练。|What time is the next train?|下一班火车几点？|We train new staff every month.|我们每月培训新员工。|She is training for a race.|她正在为比赛训练。
package|名词指包裹、套餐。作动词表示包装，packaged 是过去式和过去分词。|This package is fragile.|这个包裹易碎。|Breakfast is included in the package.|套餐包含早餐。|They package the cups separately.|他们把杯子分开包装。
quiet|形容词表示安静的。比较级 quieter，副词 quietly。注意与 quite（相当）区分。|Could we have a quiet room?|能给我们安排一间安静的房间吗？|This street is quieter at night.|这条街晚上更安静。|Please close the door quietly.|请轻轻关门。`.split('\n')){
 const [word,note,...pairs]=row.split('|');
 wanderCards[word]={note,examples:[0,2,4].map(i=>({en:pairs[i],zh:pairs[i+1],title:'单词漫游'}))};
}
Object.assign(lex,{book:{ipa:'bʊk',def:'名词·书｜动词·预订'},light:{ipa:'laɪt',def:'名词·光；灯｜形容词·轻的；清淡的｜动词·点燃'},quiet:{ipa:'ˈkwaɪət',def:'形容词·安静的'},check:{ipa:'tʃɛk',def:'动词·核对；检查｜名词·账单（美式）'}});
let deck=[],savedDeck=[],currentWord='',wanderMode='random';
function allLexPool(){
 return unique([...Object.keys(wanderCards),...Object.keys(lex).filter(w=>/^[a-z]{2,}$/i.test(w)&&!['wi','const'].includes(w))]);
}
function wander(){
 wanderMode='random';
 if(!deck.length){deck=shuffle(allLexPool());if(deck.length>1&&deck.at(-1)===currentWord)deck.unshift(deck.pop())}
 currentWord=deck.pop();drawWord();window.scrollTo(0,0);
}
function wanderSaved(){
 if(!state.words.length){notice('单词本还是空的，先去场景里收藏几个单词吧。');return;}
 wanderMode='saved';
 if(!savedDeck.length||savedDeck.every(w=>!state.words.includes(w))){savedDeck=shuffle([...state.words]);if(savedDeck.length>1&&savedDeck.at(-1)===currentWord)savedDeck.unshift(savedDeck.pop())}
 currentWord=savedDeck.pop();
 if(!state.words.includes(currentWord))return wanderSaved();
 drawWord();window.scrollTo(0,0);
}
const learnedForms={order:['ordered'],select:['selected','selection'],free:['freed'],book:['booked'],light:['lit'],change:[],check:['checking'],seat:['seated'],fresh:['freshly'],reservation:['reserved'],receipt:['receipts'],oat:['oats'],clear:['clearly'],train:['training'],package:[],quiet:['quieter','quietly']};
function highlightWord(sentence,word){
 const baseInfo=typeof detectBaseForm==='function'?detectBaseForm(word):null;
 const forms=unique([word,...(learnedForms[word]||[]),...(baseInfo&&baseInfo[0]?[baseInfo[0]]:[])]).map(x=>x.toLowerCase());
 return escapeHTML(sentence).replace(/\b[A-Za-z]+\b/g,t=>forms.includes(t.toLowerCase())?'<mark class="kw">'+t+'</mark>':t);
}
function drawWord(){
 nav(2);up(review);
 const w=currentWord,e=lex[w]||{ipa:'',def:'释义·暂无'},c=wanderCards[w];
 const baseInfo=typeof detectBaseForm==='function'?detectBaseForm(w):null;
 const baseKey=baseInfo&&baseInfo[0]!==w?baseInfo[0]:null;
 const deep=typeof wordDeep!=='undefined'?(wordDeep[w]||(baseKey?wordDeep[baseKey]:null)):null;
 const poolSize=wanderMode==='saved'?state.words.length:allLexPool().length;
 const nextFn=wanderMode==='saved'?'wanderSaved()':'wander()';
 const modeTitle=wanderMode==='saved'?'词库单词学习':'随机单词学习';
 const originHtml=baseInfo?'<div class="wordOrigin"><small>词形溯源</small><div>当前为 <b>'+escapeHTML(baseInfo[1])+'</b>'+(baseKey&&(lex[baseKey]||wordDeep?.[baseKey])?'　'+btn('查看原形 '+baseKey+' →',"currentWord='"+baseKey+"';drawWord()",'tinyLink'):'')+'</div></div>':'';
 const familyHtml=deep?.family?.length?'<h3>词形家族与例句</h3><div class="wordFamily">'+deep.family.map(([pos,form,zh,en,enzh])=>'<div class="wfRow"><div class="wfHead"><span class="wfPos">'+escapeHTML(pos)+'</span><b>'+escapeHTML(form)+'</b><small>'+escapeHTML(zh)+'</small>'+btn('▷',"speak('"+en.replace(/'/g,"\\'")+"')",'tinySpeak')+'</div><p class="wfEn">'+highlightWord(en,form)+'</p><small class="wfZh">'+escapeHTML(enzh)+'</small></div>').join('')+'</div>':'';
 const simHtml=deep?.similar?.length?'<h3>近义词与易混辨析</h3><div class="wordCompare">'+deep.similar.map(([sw,diff,ex])=>'<div class="wcRow"><b>vs '+escapeHTML(sw)+'</b><p>'+escapeHTML(diff)+'</p><small>'+escapeHTML(ex)+'</small></div>').join('')+'</div>':'';
 const exList=c?.examples||(typeof samples==='function'?samples(w).slice(0,3):[]);
 const exHtml=exList.length?'<h3>场景例句</h3>'+exList.map((s,i)=>'<div class="usage"><div><b>'+highlightWord(s.en,w)+'</b><small>'+escapeHTML(s.zh)+'</small></div>'+btn('▷',"speak('"+s.en.replace(/'/g,"\\'")+"')")+'</div>').join(''):'';
 const noteHtml=c?.note?'<h3>词性与词形</h3><p>'+escapeHTML(c.note)+'</p>':'';
 app.innerHTML='<div class="directoryTitle"><small>'+(wanderMode==='saved'?'MY WORD BOOK':'WORD EXPLORER')+' · 词池 '+poolSize+' 词</small><h1>'+modeTitle+'</h1></div>'
  +'<article class="wanderCard"><div class="row"><small>'+modeTitle+'</small>'+btn('换一个词 →',nextFn)+'</div>'
  +'<h2>'+escapeHTML(w)+'</h2>'
  +'<div class="row">'+(e.ipa?'/'+escapeHTML(e.ipa)+'/ ':'')+btn('▷ 听发音',"speak('"+w.replace(/'/g,"\\'")+"')")+'</div>'
  +originHtml
  +'<p class="wordDef">'+e.def.split('｜').map(escapeHTML).join('　·　')+'</p>'
  +familyHtml
  +simHtml
  +exHtml
  +noteHtml
  +'<div class="row" style="margin-top:22px">'+(state.words.includes(w)?btn('✓ 已收藏 · 移出',"removeWord('"+w.replace(/'/g,"\\'")+"');drawWord()"):btn('＋ 加入我的词库','saveExplorer()'))+btn('下一个 →',nextFn,'solid')+'</div></article>';
}
function saveExplorer(){state.words=unique([...state.words,currentWord]);saveWordBank();drawWord()}
