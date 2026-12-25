function parseUnits(text, prefix){
 const units={};let id;
 for(const line of text.split('\n')){
  if(/^#?\d+\.\d+$/.test(line)){id=line.replace(prefix,'');units[id]=[]}
  else units[id].push(line.split('|'))
 }
 return units;
}
const travelText=parseUnits(travelScripts,'#'),travelNotes=parseUnits(travelAids,'#');
const travelImages=[[39761922,17087507,14883357],[32234064,37847918,20795745,35434464,30167819],[37847918,20795745],[11854767,17087507,17994718,24589219,35434464,36729874,3783091],[39761922,14883357,4700383,8606292],[1833769,30151719,36445005,18756798,7803649],[12081286,5239067,36877065],[39007932,17087507,3783091],[30167819,8667956,6348097]];
const travelRoles=['预订专员','机场工作人员','入境工作人员','交通工作人员','酒店工作人员','服务员','店员','景区工作人员','服务人员'];
const specificRoles={'2.2':'机场工作人员','3.1':'入境官员','3.2':'海关工作人员','4.1':'出租车司机','4.2':'网约车司机','4.3':'公交司机','4.7':'路人','6.1':'咖啡店员','8.3':'导游','9.2':'药师','9.3':'失物招领人员'};
const byTravelId={},byLesson={};
function patternTip(s,intent){
 const startsWith=[['Could I','用 Could I …? 礼貌询问自己能否做某事。'],['Could you','用 Could you …? 请对方采取一个具体行动。'],['May I','用 May I …? 请求允许。'],['Is there','用 Is there …? 询问是否有需要的选项。'],['Do I need','用 Do I need to …? 核实当地流程。'],['What time','用 What time …? 确认具体钟点。'],['How long','用 How long …? 问时长。'],['Where','用 Where …? 问清地点。'],['Can I','用 Can I …? 确认能否这样做。']];
 return startsWith.find(([p])=>s.startsWith(p))?.[1]||'表达意图：'+intent+'。换成自己的实际信息，再说一次。'
}
travelDirectory.forEach((g,gi)=>g.tasks.forEach((t,j)=>{
 Object.assign(t,{gi,j,photo:travelImages[gi][j],role:specificRoles[t.id]||travelRoles[gi]});byTravelId[t.id]=t;
 if(t.id==='6.1'){t.stops=cafeStops;t.k=0;return}
 t.k=lessons.length;byLesson[t.k]=t;
 const ai=arrivals.length,rows=travelText[t.id],notes=travelNotes[t.id];
 t.stops=rows.map((r,n)=>['travel_'+t.id.replace('.','_')+'_'+n,r[0]]);
 const lines=[];
 rows.forEach(([title,en,alt,a,az,b,bz],n)=>{
 const [zh,alt2,alt3,words]=notes[n],id=t.stops[n][0],next=t.stops[n+1]?.[0]||null;
 exchange(id,title,en,zh,[[a,az,next],[b,bz,next]]);
 if(typeof extraAnswers!=='undefined'&&extraAnswers[id]){
  for(const [aen,azh] of extraAnswers[id])routes[id].answers.push({en:aen,zh:azh,next,price:0});
 }
 const extra=typeof extraVariants!=='undefined'&&extraVariants[id]?extraVariants[id]:[];
 variants[id]=[...[alt,alt2,alt3].map(en=>({en,cue:zh})),...extra];
 nodeWords[id]=words.toLowerCase().split(' ');
 coaching[id]=['对方正和你'+title+'。可以选择“'+az+'”，也可以“'+bz+'”。',patternTip(a,az),patternTip(b,bz)];
 const examples=[{en,zh},{en:a,zh:az},{en:b,zh:bz}];lines.push(...examples.slice(0,2));
 for(const s of examples)routeSamples.push({...s,title:t.name+' · '+title});
 for(const s of variants[id])listeningSamples.push({...s,zh:'听辨重点：'+title,title:t.name})
 });
 lessons.push({arrival:ai,cat:g.name,sub:t.name,title:t.name,role:t.role,lines});
 arrivals.push([t.role,t.goal,[],t.photo,[]]);arrivalStops.push(t.stops);starts[t.k]=t.stops[0][0];
}));
// Keep old node IDs so earlier sessions can still be replayed.
const expandedTurns=parseUnits(travelExpansion,'#');
for(const t of Object.values(byTravelId)){
 const added=expandedTurns[t.id].map(([title,goal,q1,a1,zh1,q2,a2,zh2,words],i)=>{
  const id='ask_'+t.id.replace('.','_')+'_'+i;
  exchange(id,title,a1,zh1,[[q1,goal,null],[q2,'换一种问法',null]]);
  const n=routes[id];
  n.learnerFirst=true;
  n.answers[0].response={en:a1,zh:zh1};
  n.answers[1].response={en:a2,zh:zh2};
  variants[id]=[{en:a1,cue:zh1},{en:a2,cue:zh2}];
  nodeWords[id]=words.toLowerCase().split(' ');
  coaching[id]=[goal,patternTip(q1,goal),patternTip(q2,'换一种问法')];
  for(const turn of n.answers){
   routeSamples.push({en:turn.en,zh:goal,title:t.name+' · '+title},{...turn.response,title:t.name+' · '+title});
  }
  return [id,title];
 });
 t.added=added;
 if(t.id==='6.1'){
  const [menu,milk,custom,ingredients,pickup,correction]=added;
  t.stops=[menu,...cafeStops.slice(0,4),milk,...cafeStops.slice(4,7),custom,cafeStops[7],ingredients,...cafeStops.slice(8,13),pickup,...cafeStops.slice(13,15),correction,cafeStops[15]];
  routes[menu[0]].answers.forEach(a=>a.next='order');
  routes.cupname.answers.forEach(a=>a.next=pickup[0]);
  routes[pickup[0]].answers.forEach(a=>a.next='pickup');
  continue;
 }
 const original=t.stops;
 t.stops=[...extendedTravelOrder[t.id]].map(key=>/[1-3]/.test(key)?original[Number(key)-1]:added[key.charCodeAt(0)-97]);
 arrivalStops[lessons[t.k].arrival]=t.stops;
 t.stops.forEach(([id],i)=>routes[id].answers.forEach(a=>a.next=t.stops[i+1]?.[0]||null));
 starts[t.k]=t.stops[0][0];
}
function sectionsForTravel(t){
 if(t.id==='6.1')return [['点单与口味',t.stops.slice(0,9)],['加餐与用餐',t.stops.slice(9,13)],['结账与取餐',t.stops.slice(13)]];
 if(t.id==='4.6')return [['找到柜台与办理取车',t.stops.slice(0,6)],['用车与费用',t.stops.slice(6,10)],['还车与结算',t.stops.slice(10)]];
 return [['开始沟通',t.stops.slice(0,3)],['追问与确认',t.stops.slice(3,-2)],['收尾与处理变化',t.stops.slice(-2)]];
}
catalog=function(){nav(3);app.innerHTML=crumbs([rootTrail[0],['场景']])+'<div class="directoryTitle"><small>OVERSEAS TRAVEL ENGLISH　/　V1.2</small><h1>海外旅行英语</h1><p>9 个主题 · 35 个旅行任务</p></div><div class="topicGrid travelGrid">'+travelDirectory.map((g,i)=>photoTile(travelImages[i][0],'<small>'+String(i+1).padStart(2,'0')+'</small><h2>'+g.name+'</h2><p>'+g.tasks.length+' 个场景　→</p>','travelChapter('+i+')')).join('')+'</div>'};
function travelChapter(i){nav(3);up(catalog);const g=travelDirectory[i];app.innerHTML=crumbs([...rootTrail,[g.name]])+'<div class="directoryTitle"><small>'+g.en+'</small><h1>'+g.name+'</h1></div><div class="tiles">'+g.tasks.map(t=>photoTile(t.photo,'<small>'+t.id+'</small><h2>'+t.name+'</h2><p>'+t.stops.length+' 项专项练习</p>',"travelHome('"+t.id+"')")).join('')+'</div>'}
function travelTrail(t,lesson=false){return crumbs([...rootTrail,[travelDirectory[t.gi].name,'travelChapter('+t.gi+')'],lesson?[t.name,"travelHome('"+t.id+"')"]:[t.name],...(lesson?[['对话练习']]:[])])}
function travelHome(id){const t=byTravelId[id];nav(3);up(()=>travelChapter(t.gi));const groups=sectionsForTravel(t);
 app.innerHTML=travelTrail(t)+coverBlock('photos/'+t.photo+'.jpg','<small>'+travelDirectory[t.gi].en+'　/　'+id+'</small><h1>'+t.name+'</h1><p>'+t.goal+'</p>'+btn('从头开始练习 →',"fullTravel('"+id+"')",'lightCTA'))+sectionHead('专项练习','Focused Practice')+groups.map(([g,stops])=>'<section class="practiceGroup"><h3>'+g+'</h3><div class="pills">'+stops.map(([node,title])=>btn(title+(routes[node].learnerFirst?' <small class="turnBadge">你先问</small>':''),"startSpecial('"+node+"',"+(id==='6.1'?(node==='clear'?2:node==='food'?1:0):t.k)+")")).join('')+'</div></section>').join('')+'<section class="paper drillPanel"><h2>独立练习</h2><div class="row">'+btn('听力辨意',"travelDrill('"+id+"',0)")+btn('变化练习',"travelVariation('"+id+"')")+btn('实战角色扮演',"travelDrill('"+id+"',1)")+'</div></section>';
}
function travelVariation(id){
 const t=byTravelId[id],v=travelVariations[id];nav(3);up(()=>travelHome(id));
 app.innerHTML=travelTrail(t,true)+'<article class="paper"><small>条件变化 · '+t.name+'</small><h1>换一种情况，你会怎么说？</h1><p>'+v.cue+'</p><details><summary>对照参考表达</summary><p class="english">'+v.en+'</p>'+btn('▷ 听参考回答',"speak(travelVariations['"+id+"'].en)")+'</details><hr>'+btn('进入实战角色扮演 →',"travelDrill('"+id+"',1)")+'</article>';
}
function fullTravel(id){const t=byTravelId[id];const first=t.stops[0][0];delete state.runs[t.k+'-'+first];launch(t.k,first)}
const priorUpVenue=upVenue;upVenue=function(r){const t=byLesson[r.k]||(r.k<3?byTravelId['6.1']:null);if(t)up(()=>travelHome(t.id));else priorUpVenue(r)};
const priorVenueTrail=venueTrail;venueTrail=function(l){const t=byLesson[lessons.indexOf(l)]||(l.sub==='咖啡馆'?byTravelId['6.1']:null);return t?travelTrail(t,true):priorVenueTrail(l)};
const oldNextSpecial=afterSpecial;afterSpecial=function(r){const t=byLesson[r.k]||(r.k<3?byTravelId['6.1']:null);if(!t)return oldNextSpecial(r);const n=t.stops.findIndex(s=>s[0]===r.start),next=t.stops[n+1];if(r.special&&next)return btn('下一个专项 · '+next[1],"startSpecial('"+next[0]+"',"+(t.id==='6.1'?(next[0]==='food'?1:next[0]==='clear'?2:0):t.k)+")",'solid');return btn('返回本课专项菜单',"travelHome('"+t.id+"')")};
const oldSkipTravel=skipArrival;skipArrival=function(r){const t=byLesson[r.k]||(r.k<3?byTravelId['6.1']:null);if(!t)return oldSkipTravel(r);const n=t.stops.findIndex(s=>s[0]===r.node),next=t.stops[n+1];return next?btn('下一场景 · '+next[1],"startSpecial('"+next[0]+"',"+(t.id==='6.1'?(next[0]==='food'?1:next[0]==='clear'?2:0):t.k)+")"):btn('返回专项菜单',"travelHome('"+t.id+"')")};
let drill;
function travelDrill(id,role){const t=byTravelId[id];drill={t,role,at:0,records:[],nodes:t.stops.map(s=>s[0])};showDrill()}
function showDrill(){
 const d=drill,t=d.t;nav(3);up(()=>travelHome(t.id));
 if(d.at===d.nodes.length){state.travelPractice??={};state.travelPractice[t.id+'-'+d.role]=d.records;save();app.innerHTML=travelTrail(t,true)+'<article class="paper"><h1>'+t.name+' · 练习完成</h1>'+d.records.map(x=>'<div class="line"><b>'+x.en+'</b><p>'+escapeHTML(x.answer)+'</p><small>'+x.reference+'</small></div>').join('')+btn('返回本课',"travelHome('"+t.id+"')")+'</article>';return}
 const id=d.nodes[d.at],n=routes[id],alternatives=variants[id];
 const asks=d.role&&n.learnerFirst;
 d.heard=alternatives[Math.floor(Math.random()*alternatives.length)].en;
 app.innerHTML=travelTrail(t,true)+'<section class="paper"><small>'+t.name+' · '+(d.at+1)+' / '+d.nodes.length+'</small><h1>'+(d.role?'实战角色扮演':'听力辨意')+'</h1>'+(asks?'<p class="contextNote">你先开口。'+coaching[id][0]+'</p>':btn('▷ 听对方说','speak(drill.heard)')+'<details><summary>查看听力原文</summary><p>'+tokens(d.heard)+'</p></details>')+(d.role?'<p>'+(asks?'用自己的话提出问题。':'请按自己的实际需求回答。')+'</p><form id="travelReply"><input id="travelText" required placeholder="输入你会说的英文"><button>提交回答</button></form>':'<p>对方正在和你确认哪件事？</p><div class="choices">'+shuffle([id,...shuffle(d.nodes.filter(x=>x!==id)).slice(0,2)]).map(x=>btn(routes[x].title,"hearTravelAnswer('"+x+"')")).join('')+'</div>')+'<div id="travelFeedback" aria-live="polite"></div></section>';
 if(d.role){$('travelText').focus();$('travelReply').onsubmit=e=>{e.preventDefault();const a=$('travelText').value.trim();if(a)finishTurn(a)}}
}
function hearTravelAnswer(id){if(id===drill.nodes[drill.at])finishTurn('✓ '+routes[id].title);else $('travelFeedback').textContent='再听一次，注意对方想确认的信息。'}
function finishTurn(answer){
 const d=drill,id=d.nodes[d.at],n=routes[id],example=n.answers[0],asked=d.role&&n.learnerFirst;
 if(d.records.length>d.at)return;
 const reference=(asked?'参考问法：':'参考表达：')+example.en;
 d.records.push({en:asked?coaching[id][0]:d.heard,answer,reference});
 $('travelFeedback').innerHTML='<p>'+escapeHTML(answer)+'</p><p>'+escapeHTML(reference)+'</p>'
  +(asked?'<div class="line"><small>对应此参考问法的一种回应</small><p>'+tokens(example.response.en)+'</p><small>'+example.response.zh+'</small>'+btn('▷ 听对方回应',"speak(routes['"+id+"'].answers[0].response.en)")+'</div>':'')
  +btn('继续 →','drill.at++;showDrill()','solid');
 $('travelFeedback').querySelector('button').focus();
}
home();
