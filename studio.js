const routeSamples=Object.values(routes).flatMap(n=>[{en:n.prompt,zh:n.translation,title:n.title},...n.answers.map(a=>({...a,title:n.title}))]);
const listeningSamples=Object.entries(variants).flatMap(([id,lines])=>lines.map(s=>({en:s.en,zh:s.cue||routes[id].translation,title:routes[id].title})));
function samples(w){return [...(typeof archiveSamples==='function'?archiveSamples(w):[]),...originalSamples(w),...(wanderCards[w]?.examples||[]).filter(s=>s.en.toLowerCase().includes(w)),...listeningSamples.filter(s=>s.en.toLowerCase().includes(w)),...routeSamples.filter(s=>s.en.toLowerCase().includes(w))]}
const cafeStops=[['order','看菜单点单'],['recommend','听店员推荐'],['size','选择杯型'],['milk','换燕麦奶'],['temp','选择冷热与冰量'],['shot','调整浓缩份数'],['sugar','调整甜度'],['food','追加点心'],['fresh','询问新鲜度'],['place','堂食或打包'],['pay','选择付款方式'],['receipt','索要收据'],['cupname','留下取餐名字'],['pickup','核对饮品与餐食'],['fix','处理错单'],['clear','收拾桌面']];
state.runs??={};state.sessions??=[];let runKey;
study=k=>launch(k);
function resumeRun(){runKey=state.activeRun;renderRun()}
function launch(k,start=starts[k]){runKey=k+'-'+start;state.runs[runKey]??={k,start,node:start,history:[],price:0};state.activeRun=runKey;state.last=k;save();renderRun()}
const visualStations={
 size:['🥤','杯型','小杯　/　中杯'],cupname:['✍️','取餐名字','杯身姓名　/　订单姓名'],milk:['🥛','奶类选择','普通牛奶　/　燕麦奶'],temp:['🧊','冷热与冰量','热饮　/　冰饮　/　少冰'],shot:['☕','浓缩份数','单份　/　双份'],sugar:['🥄','调糖台','无糖　/　少糖'],
 place:['🛍️','用餐方式','堂食　/　外带'],pay:['💳','收银台','银行卡　/　现金'],receipt:['🧾','收据','付款凭证'],pickup:['🥤','取餐台','核对杯身和订单'],fix:['🧾','核对订单','出示凭证或核对姓名'],resolve:['🥤','更换餐品','核对新的餐品'],clear:['🍽️','用餐区','收走餐具或打包'],bag:['🛍️','打包区','纸袋']
};
function startCafe(){delete state.runs['0-order'];launch(0,'order')}
function startSpecial(id,k=id==='clear'?2:id==='food'?1:0){runKey='special-'+id;state.runs[runKey]={k,start:id,node:id,history:[],price:0,special:true};state.activeRun=runKey;save();renderRun()}
function upVenue(r){if(lessons[r.k].arrival!==undefined){up(()=>arrivalHome(lessons[r.k].arrival));return}const l=lessons[r.k],i=cats.indexOf(l.cat);up(()=>venue(i,places(i).indexOf(l.sub)))}
function afterSpecial(r){if(!r.special)return '';if(lessons[r.k].arrival!==undefined)return nextArrivalStop(r);const next=cafeStops[cafeStops.findIndex(x=>x[0]===r.start)+1];return next?btn('下一个专项 · '+next[1]+' →',"startSpecial('"+next[0]+"')",'solid'):btn('回到咖啡馆专项','venue(0,0)','solid')}
const unitWords={
 order:['latte','espresso','americano','recommend'],
 recommend:['smooth','milk','latte','espresso'],
 size:['size','small','medium','large'],
 milk:['regular','oat','milk','fine'],
 temp:['hot','iced','less','ice'],
 shot:['double','single','shot'],
 sugar:['sugar','sweet','little'],
 food:['muffin','vegetarian','sandwich','eat'],
 fresh:['fresh','bake','muffin'],
 sandwich:['vegetarian','sandwich','drink'],
 place:['for','here','go'],
 pay:['pay','card','cash'],
 receipt:['receipt','order'],
 cupname:['name','cup','order'],
 pickup:['order','ready','check'],
 fix:['sorry','receipt','check','name'],
 resolve:['correct','checking','thank'],
 clear:['clear','finished','bag'],
 bag:['paper','bag','perfect'],
 task3:['table','window','outside'],
 end3:['menu','water','now'],
 task4:['drop','airport','station'],
 end4:['receipt','ride'],
 task5:['train','early','next'],
 end5:['bag','help','manage'],
 task6:['seat','aisle','window'],
 end6:['bags','check','luggage'],
 task7:['staying','night','nights'],
 end7:['key','another','more'],
 task8:['size','smaller','larger'],
 end8:['try','fitting','change'],
 task9:['station','airport','headed'],
 end9:['map','show'],
 task10:['free','lunch','tomorrow'],
 end10:['meet','office','cafe'],
 task11:['cook','travel','hobbies'],
 end11:['again','week','tomorrow'],
 task12:['send','air','mail'],
 end12:['receipt','service']
};
function nodeVocab(id){
 const base=(typeof nodeWords!=='undefined'&&nodeWords[id]?.length)?nodeWords[id]:(unitWords[id]?.length?unitWords[id]:unique((routes[id]?.prompt||'').toLowerCase().match(/[a-z]{3,}/g)||[]).slice(0,4));
 const added=state.nodeAddedWords?.[id]||[];
 return unique([...base,...added]);
}
function refreshSidePanel(){
 if(!runKey||!state.runs?.[runKey])return;
 const el=document.querySelector('aside.counter');
 if(el)el.outerHTML=sidePanel(state.runs[runKey]);
}
function sideImage(r,l){
 if(l.arrival!==undefined&&typeof arrivals!=='undefined'&&arrivals[l.arrival]?.[3])return 'photos/'+arrivals[l.arrival][3]+'.jpg';
 if(r.k<3)return ['food','fresh','sandwich'].includes(r.node)?'bakery.png':'cafe-photo.png';
 if(typeof placePhoto!=='undefined'&&placePhoto[l.sub])return 'photos/'+placePhoto[l.sub]+'.jpg';
 return 'cafe-photo.png';
}
function sidePanel(r){
 const l=lessons[r.k],n=routes[r.node],words=nodeVocab(r.node);
 const img=sideImage(r,l);
 return '<aside class="counter"><img class="counterphoto" alt="'+escapeHTML(l.sub)+'" src="'+img+'"><small>'+escapeHTML(l.role)+'　/　现场提示</small><h2>'+escapeHTML(n.title)+'</h2><p>'+escapeHTML(coaching[r.node][0])+'</p><div class="vocabBlock"><small>本节生词 · 点击查看释义</small><div class="row">'+words.map(w=>btn(w,"wordCard('"+w.replace(/'/g,"\\'")+"')")).join('')+'</div></div></aside>';
}
function renderMenu(r){return sidePanel(r)}
function undo(){const r=state.runs[runKey];if(r.pendingQuestion!==undefined){delete r.pendingQuestion;save();renderRun();return}const last=r.history.pop();if(!last)return;r.node=last.id;r.price=Math.max(0,Number((r.price-(routes[last.id].answers[last.i].price||0)).toFixed(2)));save();renderRun()}
function capScrollLists(){
 for(const [sel,itemSel] of [['.heardList.scrollable','.heardItem'],['.replyList.scrollable','.reply']]){
  const box=document.querySelector(sel);
  if(!box)continue;
  const items=[...box.querySelectorAll(itemSel)];
  if(items.length<=3){box.style.maxHeight='';continue;}
  let h=0;
  for(let idx=0;idx<3;idx++)h+=items[idx].getBoundingClientRect().height;
  box.style.maxHeight=Math.ceil(h+2)+'px';
 }
}
function learnerTurn(r,n,l){
 const picked=r.pendingQuestion;
 if(picked===undefined){
  return '<section class="line promptLine"><small>你先开口</small><h2>'+n.title+'</h2><p>'+coaching[r.node][0]+'</p></section>'
   +'<section class="replySection"><h3>你会怎么问？</h3>'+n.answers.map((a,i)=>'<div class="reply"><div><div class="replyEn">'+tokens(a.en)+'</div><small class="replyZh">'+coaching[r.node][i+1]+'</small></div><div>'+btn('▷ 朗读','listenChoice('+i+')')+' '+btn('这样问 →','askChoice('+i+')')+'</div></div>').join('')+'</section>';
 }
 const a=n.answers[picked];
 return '<section class="line"><small>你</small><div class="english">'+tokens(a.en)+'</div>'+btn('▷ 朗读','listenChoice('+picked+')')+'</section>'
  +'<section class="line promptLine"><small>'+l.role+'</small><div class="english">'+tokens(a.response.en)+'</div>'+btn('▷ 朗读','listenStaffReply()')+'<p class="promptZh">'+a.response.zh+'</p></section>'
  +btn(r.special||!a.next?'完成这一轮 ✓':'继续对话 →','commitQuestion()','solid');
}
function askChoice(i){const r=state.runs[runKey];r.pendingQuestion=i;save();renderRun()}
function listenStaffReply(){const r=state.runs[runKey];speak(routes[r.node].answers[r.pendingQuestion].response.en)}
function commitQuestion(){const r=state.runs[runKey],i=r.pendingQuestion;delete r.pendingQuestion;choose(i)}
function renderRun(){
 nav(3);const r=state.runs[runKey],l=lessons[r.k],n=routes[r.node];upVenue(r);
 const extraAns=(typeof extraAnswers!=='undefined'&&extraAnswers[r.node]&&r.k<3)?extraAnswers[r.node].filter(([en])=>!n.answers.some(x=>x.en===en)).map(([en,zh])=>({en,zh,next:n.answers[0]?.next||null,price:0})):[];
 const allAnswers=[...n.answers,...extraAns];
 const canUndo=r.history.length||r.pendingQuestion!==undefined;
 if(extraAns.length)n.answers=allAnswers;
 const replyScroll=allAnswers.length>3?' replyList scrollable':' replyList';
 const replyBadge=allAnswers.length>3?'<span class="heardBadge replyBadge">共 '+allAnswers.length+' 种表达 · 可向下滚动</span>':'<span class="heardBadge replyBadge">'+allAnswers.length+' 种表达</span>';
 app.innerHTML=venueTrail(l)+'<div class="stageTitle"><small>'+l.cat+'　/　'+l.sub+'</small><h1>'+routes[r.start].title+'</h1></div><div class="workbench"><article class="paper"><small>第 '+(r.history.length+1)+' 轮　·　'+n.title+'</small>'+(canUndo?btn('← 返回上一步','undo()','backTurn'):'')
  +(n.learnerFirst?learnerTurn(r,n,l):'<div class="line promptLine"><small>'+l.role+'</small><div class="promptRow"><div class="english">'+tokens(n.prompt)+'</div>'+btn('▷ 朗读','speak(routes[state.runs[runKey].node].prompt)','speakInline')+'</div><p class="promptZh">'+escapeHTML(n.translation)+'</p><p class="contextNote">'+escapeHTML(coaching[r.node][0])+'</p></div>'
  +heardOtherWays(r.node)
  +'<section class="replySection"><div class="heardHead"><h3>你可以怎么回答？</h3>'+replyBadge+'</div><div class="'+replyScroll.trim()+'">'
  +allAnswers.map((a,i)=>'<div class="reply"><div><div class="replyEn">'+tokens(a.en)+'</div><small class="replyZh">'+escapeHTML(a.zh)+'</small></div><div>'+btn('▷ 朗读','listenChoice('+i+')')+' '+btn('这样回答 →','choose('+i+')')+'</div></div>').join('')
  +'</div></section>')
  +(r.history.length?'<section class="log"><div class="row"><h3>已说过的对话</h3>'+btn('← 返回上一步','undo()')+'</div>'+transcript(r.history)+'</section>':'')+'</article>'+sidePanel(r)+'</div><footer class="sceneNav">'+(canUndo?btn('← 返回上一步','undo()'):'<button disabled>返回上一步</button>')+(l.arrival!==undefined||r.k<3?skipArrival(r):'')+btn('返回场景主菜单','catalog()')+'</footer>';
 requestAnimationFrame(capScrollLists);
}
function listenChoice(i){speak(routes[state.runs[runKey].node].answers[i].en)}
function transcript(h){return h.map(({id,i})=>{
 const n=routes[id],a=n.answers[i];
 return n.learnerFirst?'<div class="line"><small>你</small><b>'+tokens(a.en)+'</b><small>对方</small>'+tokens(a.response.en)+'</div>':'<div class="line">'+tokens(n.prompt)+'<br><b>'+tokens(a.en)+'</b></div>';
 }).join('')}
function choose(i){const r=state.runs[runKey],n=routes[r.node],a=n.answers[i];r.history.push({id:r.node,i});r.price+=a.price;if(a.next&&!r.special){r.node=a.next;save();renderRun();return}
state.sessions.push({special:r.special,alreadyDone:state.done.includes(r.k),k:r.k,start:r.start,history:r.history,date:Date.now()});state.done=unique([...state.done,r.k]);delete state.runs[runKey];state.activeRun=Object.keys(state.runs).at(-1);save();app.innerHTML='<div class="paper"><small>SESSION COMPLETE</small><h1>'+routes[r.start].title+' · 已完成</h1><p>你完成了 '+r.history.length+' 轮对话。按刚才的选择，再试一次隐藏回答的练习。</p>'+afterSpecial(r)+' '+btn('复习刚才的对话','replay('+(state.sessions.length-1)+')','solid')+' '+btn('返回上一步','undoFinished()')+' '+btn('换一条路线','catalog()')+transcript(r.history)+'</div>'}
function replay(index){const s=state.sessions[index];queue=s.history.map(({id,i})=>{let n=routes[id],a=n.answers[i];const pool=unique([...n.answers.filter(x=>!n.learnerFirst).map(x=>x.en),...routeSamples.map(x=>x.en)]).filter(x=>x!==a.en);return {title:n.title,hint:'你的意图 · '+(n.learnerFirst?'你当时听到的回应：'+a.response.zh:a.zh),prompt:n.learnerFirst?'你先开口 · '+n.title:n.prompt,answer:a.en,options:shuffle([a.en,...pool.slice(0,2)])}});begin()}
const originalReview=review;review=()=>{originalReview();if(state.sessions.length)app.insertAdjacentHTML('beforeend','<div class="paper"><h2>按实际路线回练</h2><div class="tiles">'+state.sessions.map((s,i)=>tile(routes[s.start].title,s.history.length+' 轮 · '+new Date(s.date).toLocaleDateString(),'replay('+i+')')).reverse().join('')+'</div></div>')};
function toggleRecall(){state.recallFirst=!state.recallFirst;save();renderRun()}

function undoFinished(){
 const s=state.sessions.pop();
 if(!s.alreadyDone)state.done=state.done.filter(k=>k!==s.k);
 runKey=s.special?'special-'+s.start:s.k+'-'+s.start;state.activeRun=runKey;
 state.runs[runKey]={special:s.special,k:s.k,start:s.start,history:s.history,price:s.history.reduce((total,t)=>total+routes[t.id].answers[t.i].price,0)};
 undo();
}
