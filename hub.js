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
 const chapterNotes=['在句子里理解语法','从例词听辨发音',state.words.length+' 个收藏词 · 随机练习','9 类旅行主题'];
 app.innerHTML='<section class="welcome"><div><small>ENGLISH LEARNING CENTER</small><h1>小奥英语学习中心</h1><p>从生活场景出发，练听说，积累自己的词汇。</p>'+btn('浏览生活场景　→','catalog()','lightCTA')+' '+btn('随机单词学习','wander()')+'</div></section><h2>学习章节</h2><div class="chapters">'+modules.map((m,i)=>tile(m,chapterNotes[i],'openModule('+i+')')).join('')+'</div>';
}
function crumbs(items){
 return '<div class="trail" aria-label="当前位置">'+items.map(([label,action])=>action?btn(label,action):'<b>'+label+'</b>').join('<span>／</span>')+'</div>';
}
const rootTrail=[['学习首页','home()'],['场景','catalog()']];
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
 app.innerHTML=trail+'<div class="cover"><div><small>CAFÉ CONVERSATIONS</small><h1>At the café<span>街角咖啡馆</span></h1><p>从看菜单、选饮品，到付款与取餐。</p>'+btn('从头开始练习 →','startCafe()')+'</div></div><h2>专项练习</h2>'+[[0,7,'点单与口味'],[7,9,'加餐与点心'],[9,13,'用餐、付款与留名'],[13,16,'取餐与收尾']].map(([a,b,title])=>'<section class="practiceGroup"><h3>'+title+'</h3><div class="pills">'+cafeStops.slice(a,b).map(([id,label])=>btn(label,"startSpecial('"+id+"')")).join('')+'</div></section>').join('');
 return;
 }
 const exercises=lessons.flatMap((l,k)=>l.cat===cats[i]&&l.sub===p?[tile(l.title,state.done.includes(k)?'再次练习 →':'进入练习 →','launch('+k+')')]:[]);
 app.innerHTML=trail+'<div class="directoryTitle"><small>'+cats[i]+'</small><h1>'+p+'</h1></div>'+(exercises.length?'<div class="tiles">'+exercises.join('')+'</div>':'<section class="paper"><h2>课程筹备中</h2>'+btn('返回'+cats[i],'category('+i+')')+'</section>');
}
