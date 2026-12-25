const topicNames=['Food & drink','Getting around','Where to stay','Shopping','Around town','At work','Meeting people','Everyday services'];
const plannedPlaces=[
 ['面包店','快餐店'],[],['民宿'],['超市'],['游客中心'],['会议室'],['运动俱乐部'],['洗衣店']
];
const placePhoto={'咖啡馆':1833769,'餐厅':18756798,'面包店':36445005,'快餐店':30151719,'出租车':11854767,'高铁':35434464,'飞机':32234064,'酒店':39761922,'民宿':14883357,'服装店':5239067,'超市':12081286,'问路':3783091,'游客中心':30167819,'办公室':8606292,'会议室':32800582,'聚会':7803649,'运动俱乐部':36877065,'邮局':6348097,'洗衣店':4700383};
const themePhoto=[18756798,35434464,39761922,5239067,3783091,8606292,7803649,6348097];
function photoTile(id,content,action){
 return '<button class="scenePhoto" onclick="'+action+'"><img alt="" loading="lazy" src="photos/'+id+'.jpg"><span>'+content+'</span></button>';
}
function places(i){
 return unique([...lessons.filter(l=>l.cat===cats[i]).map(l=>l.sub),...plannedPlaces[i]]);
}
function home(){
 nav(-1);
 const totalTravel=typeof travelDirectory!=='undefined'?travelDirectory.reduce((n,g)=>n+g.tasks.length,0):35;
 const doneTravel=Object.keys(state.travelPractice||{}).length||state.done.length;
 const grammarDone=typeof grammarUnits!=='undefined'?Object.values(state.grammar||{}).filter(Boolean).length:0;
 const grammarTotal=typeof grammarUnits!=='undefined'?grammarUnits.length:12;
 const chapterMeta=[
  ['01','语法学习','4 大进阶阶段 · 深度详解底层逻辑'],
  ['02','音标学习','44 个基础音标 · 一键直读与听音辨音'],
  ['03','单词学习',state.words.length+' 个已收藏词汇 · 语境复习与随机漫游'],
  ['04','场景学习','9 大高频主题 · 实战对话与地道表达']
 ];
 const secondaryBtn=state.activeRun&&state.runs?.[state.activeRun]?btn('继续上次练习','resumeRun()','ghostBtn'):btn('随机单词学习','wander()','ghostBtn');
 const modulePhoto=[8667956,7803649,1833769,39007932];
 app.innerHTML='<section class="homeHero"><div class="heroText">'
  +'<div class="eyebrow">Private English Studio</div>'
  +'<h1>Speak with <em>Clarity.</em></h1>'
  +'<p class="heroSub">小奥英语 · 为真实海外交流而生</p>'
  +'<p class="lede">摒弃零散碎片化记忆。从底层语法逻辑、标准发音辨析，到 35 个高频旅行实战场景，建立真正带得出门的英语表达体系。</p>'
  +'<div class="heroActions">'+btn('进入旅行场景<span aria-hidden="true">→</span>','catalog()','lightCTA')+secondaryBtn+'</div>'
  +'</div><figure class="heroFigure"><img alt="" src="photos/3783091.jpg"><figcaption><span>Field Notes</span><span>35 Scenes · 9 Themes</span></figcaption></figure></section>'
  +'<section class="metricsStrip" aria-label="学习进度概览">'
  +'<div class="metric"><b>'+Math.min(doneTravel,totalTravel)+'<em>/ '+totalTravel+'</em></b><span>旅行实战任务</span></div>'
  +'<div class="metric"><b>'+grammarDone+'<em>/ '+grammarTotal+'</em></b><span>深度语法专章</span></div>'
  +'<div class="metric"><b>44</b><span>国际音标单音录音</span></div>'
  +'<div class="metric"><b>'+state.words.length+'</b><span>我的收藏词汇</span></div>'
  +'</section>'
  +sectionHead('核心学习模块','Curriculum · 04')
  +'<div class="moduleGrid">'+chapterMeta.map(([num,title,desc],i)=>btn('<span class="modFig"><img alt="" loading="lazy" src="photos/'+modulePhoto[i]+'.jpg"></span><span class="modBody"><span class="modNum">'+num+'</span><b>'+title+'</b><small>'+desc+'</small><span class="modArrow" aria-hidden="true">→</span></span>','openModule('+i+')','moduleCard')).join('')+'</div>';
}
function coverBlock(img,inner){
 return '<section class="cover"><div class="coverText">'+inner+'</div><figure class="coverFig"><img alt="" src="'+img+'"></figure></section>';
}
function sectionHead(title,en){
 return '<div class="sectionHeading"><h2>'+title+'</h2><small>'+en+'</small></div>';
}
function crumbs(items){
 return '<div class="trail" aria-label="当前位置">'+items.map(([label,action])=>action?btn(label,action):'<b>'+label+'</b>').join('<span>／</span>')+'</div>';
}
 const rootTrail=[['首页','home()'],['场景','catalog()']];
function venueTrail(l){
 const i=cats.indexOf(l.cat),j=places(i).indexOf(l.sub);
 return crumbs([...rootTrail,[l.cat,'category('+i+')'],[l.sub,'venue('+i+','+j+')'],['对话练习']]);
}
function catalog(){
 nav(3);
 app.innerHTML=crumbs([rootTrail[0],['场景']])+'<div class="directoryTitle"><small>SCENE LIBRARY</small><h1>生活场景</h1></div><div class="topicGrid">'+cats.map((c,i)=>photoTile(themePhoto[i],'<small>'+topicNames[i]+'</small><h2>'+c+'</h2><p>'+places(i).join(' · ')+'</p>','category('+i+')')).join('')+'</div>';
}
function category(i){
 nav(3);up(catalog);
 app.innerHTML=crumbs([...rootTrail,[cats[i]]])+'<div class="directoryTitle"><small>'+topicNames[i]+'</small><h1>'+cats[i]+'</h1></div><div class="tiles">'+places(i).map((p,j)=>{
 const count=p==='咖啡馆'?cafeStops.length:lessons.filter(l=>l.cat===cats[i]&&l.sub===p).length;
 return photoTile(placePhoto[p],'<h2>'+p+'</h2><small>'+(count?count+' 项练习　→':'课程筹备中')+'</small>','venue('+i+','+j+')');
 }).join('')+'</div>';
}
function venue(i,j){
 nav(3);up(()=>category(i));
 const p=places(i)[j],trail=crumbs([...rootTrail,[cats[i],'category('+i+')'],[p]]);
 if(p==='咖啡馆'){
 app.innerHTML=trail+coverBlock('cafe-photo.png','<small>CAFÉ CONVERSATIONS</small><h1>At the café<span>街角咖啡馆</span></h1><p>从看菜单、选饮品，到付款与取餐。</p>'+btn('从头开始练习 →','startCafe()','lightCTA'))+sectionHead('专项练习','Focused Practice')+[[0,7,'点单与口味'],[7,9,'加餐与点心'],[9,13,'用餐、付款与留名'],[13,16,'取餐与收尾']].map(([a,b,title])=>'<section class="practiceGroup"><h3>'+title+'</h3><div class="pills">'+cafeStops.slice(a,b).map(([id,label])=>btn(label,"startSpecial('"+id+"')")).join('')+'</div></section>').join('');
 return;
 }
 const exercises=lessons.flatMap((l,k)=>l.cat===cats[i]&&l.sub===p?[tile(l.title,state.done.includes(k)?'再次练习 →':'进入练习 →','launch('+k+')')]:[]);
 app.innerHTML=trail+'<div class="directoryTitle"><small>'+cats[i]+'</small><h1>'+p+'</h1></div>'+(exercises.length?'<div class="tiles">'+exercises.join('')+'</div>':'<section class="paper"><h2>课程筹备中</h2>'+btn('返回'+cats[i],'category('+i+')')+'</section>');
}
