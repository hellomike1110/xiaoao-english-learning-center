const routeSamples=Object.values(routes).flatMap(n=>[{en:n.prompt,zh:n.translation,title:n.title},...n.answers.map(a=>({...a,title:n.title}))]);
const listeningSamples=Object.entries(variants).flatMap(([id,lines])=>lines.map(s=>({en:s.en,zh:s.cue||routes[id].translation,title:routes[id].title})));
function samples(w){return [...originalSamples(w),...(wanderCards[w]?.examples||[]).filter(s=>s.en.toLowerCase().match(/[a-z]+/g)?.includes(w)),...listeningSamples.filter(s=>s.en.toLowerCase().match(/[a-z]+/g)?.includes(w)),...routeSamples.filter(s=>s.en.toLowerCase().match(/[a-z]+/g)?.includes(w))]}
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
function renderMenu(r){
 const food=['food','fresh','sandwich'].includes(r.node),station=visualStations[r.node];
 const items=food?[['Muffin','松饼','2.50'],['Vegetarian sandwich','素食三明治','5.00']]:[['Latte','拿铁','4.50'],['Espresso','浓缩','3.00'],['Americano','美式','3.50'],['Iced tea','冰茶','3.50']];
 const visual=station?'<div class="station"><span>'+station[0]+'</span><h2>'+station[1]+'</h2>'+station[2]+'</div>':'<img class="counterphoto" src="'+(food?'bakery.png':'cafe-photo.png')+'" alt="'+(food?'展示柜里的三明治与松饼':'咖啡馆吧台')+'"><h2>'+(food?'点心展示柜':'饮品牌')+'</h2>'+items.map(([en,zh,price])=>'<div class="product"><div><b>'+tokens(en)+'</b><small>'+zh+'</small></div><strong>$'+price+'</strong></div>').join('');
 return '<aside class="counter">'+visual+(r.node==='milk'?'<small>燕麦奶 +$0.50</small>':r.node==='shot'?'<small>双份 +$1.00</small>':'')+'</aside>'
}
function undo(){const r=state.runs[runKey],last=r.history.pop();if(!last)return;r.node=last.id;r.price-=routes[last.id].answers[last.i].price;save();renderRun()}
function renderRun(){nav(3);const r=state.runs[runKey],l=lessons[r.k],n=routes[r.node];upVenue(r);app.innerHTML=venueTrail(l)+'<div class="stageTitle"><small>'+l.cat+'　/　'+l.sub+'</small><h1>'+routes[r.start].title+'</h1></div><div class="workbench"><article class="paper"><small>第 '+(r.history.length+1)+' 轮　·　'+n.title+'</small>'+ (r.history.length?btn('← 返回上一步','undo()','backTurn'):'')+'<div class="line"><small>'+l.role+'</small><div class="english">'+tokens(n.prompt)+'</div>'+btn('▷ 听这一句','speak(routes[state.runs[runKey].node].prompt)')+' <details><summary>看中文提示</summary>'+n.translation+'</details><p class="contextNote">'+coaching[r.node][0]+'</p></div>'+heardOtherWays(r.node)+'<h3>你会怎么回答？</h3>'+btn(state.recallFirst?'切换为双语跟练':'切换为先说后看','toggleRecall()','mode')+'<br><small>'+(state.recallFirst?'先按中文意图自己说，再展开参考表达。':'点词查义，点「这样回答」继续。')+'</small>'+n.answers.map((a,i)=>'<div class="reply"><div>'+(state.recallFirst?a.zh+'<details><summary>查看英文表达</summary>'+tokens(a.en)+'</details>':tokens(a.en)+'<small>'+a.zh+'</small>')+'<p class="pattern">'+coaching[r.node][i+1]+'</p></div><div>'+btn('▷','listenChoice('+i+')')+' '+btn('这样回答 →','choose('+i+')')+'</div></div>').join('')+(r.history.length?'<section class="log"><div class="row"><h3>已说过的对话</h3>'+btn('← 返回上一步','undo()')+'</div>'+transcript(r.history)+'</section>':'')+'</article>'+(l.arrival!==undefined?arrivalPanel(r):r.k<3?renderMenu(r):'<aside class="counter"><small>ROLE PLAY</small><h2>'+l.sub+'</h2><p>'+l.title+'</p><hr><small>对话双方</small><p>'+l.role+'　⇄　你</p></aside>')+'</div><footer class="sceneNav">'+(r.history.length?btn('← 返回上一步','undo()'):'<button disabled>返回上一步</button>')+(l.arrival!==undefined?skipArrival(r):'')+btn('返回场景主菜单','catalog()')+'</footer>'}
function listenChoice(i){speak(routes[state.runs[runKey].node].answers[i].en)}
function transcript(h){return h.map(({id,i})=>'<div class="line">'+tokens(routes[id].prompt)+'<br><b>'+tokens(routes[id].answers[i].en)+'</b></div>').join('')}
function choose(i){const r=state.runs[runKey],n=routes[r.node],a=n.answers[i];r.history.push({id:r.node,i});r.price+=a.price;if(a.next&&!r.special){r.node=a.next;save();renderRun();return}
state.sessions.push({special:r.special,alreadyDone:state.done.includes(r.k),k:r.k,start:r.start,history:r.history,date:Date.now()});state.done=unique([...state.done,r.k]);delete state.runs[runKey];state.activeRun=Object.keys(state.runs).at(-1);save();app.innerHTML='<div class="paper"><small>SESSION COMPLETE</small><h1>'+routes[r.start].title+' · 已完成</h1><p>你完成了 '+r.history.length+' 轮对话。按刚才的选择，再试一次隐藏回答的练习。</p>'+afterSpecial(r)+' '+btn('复习刚才的对话','replay('+(state.sessions.length-1)+')','solid')+' '+btn('返回上一步','undoFinished()')+' '+btn('换一条路线','catalog()')+transcript(r.history)+'</div>'}
function replay(index){const s=state.sessions[index];queue=s.history.map(({id,i})=>{let n=routes[id],a=n.answers[i];const pool=unique([...n.answers.map(x=>x.en),...routeSamples.map(x=>x.en)]).filter(x=>x!==a.en);return {title:n.title,hint:'你的意图 · '+a.zh,prompt:n.prompt,answer:a.en,options:shuffle([a.en,...pool.slice(0,2)])}});begin()}
const originalReview=review;review=()=>{originalReview();if(state.sessions.length)app.insertAdjacentHTML('beforeend','<div class="paper"><h2>按实际路线回练</h2><div class="tiles">'+state.sessions.map((s,i)=>tile(routes[s.start].title,s.history.length+' 轮 · '+new Date(s.date).toLocaleDateString(),'replay('+i+')')).reverse().join('')+'</div></div>')};
function toggleRecall(){state.recallFirst=!state.recallFirst;save();renderRun()}

function undoFinished(){
 const s=state.sessions.pop();
 if(!s.alreadyDone)state.done=state.done.filter(k=>k!==s.k);
 runKey=s.special?'special-'+s.start:s.k+'-'+s.start;state.activeRun=runKey;
 state.runs[runKey]={special:s.special,k:s.k,start:s.start,history:s.history,price:s.history.reduce((total,t)=>total+routes[t.id].answers[t.i].price,0)};
 undo();
}
