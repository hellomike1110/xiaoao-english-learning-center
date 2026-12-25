const importedWords=new Map();
function wordKey(s){return s.normalize('NFKC').toLowerCase().replace(/[‘’]/g,"'").replace(/[‐‑–]/g,'-').replace(/\s+/g,' ').trim()}
function installWordEntry(entry){
 const key=wordKey(entry.word),existing=lex[key]||{};
 const [rawPos,rawMeaning]=[entry.pos,entry.detailMeaning||entry.meaning];
 const meaning=rawMeaning||existing.def?.split('·').at(-1)||'见课堂例句';
 importedWords.set(key,entry);
 lex[key]={...existing,ipa:entry.ipa?.replace(/^\/|\/$/g,'')||existing.ipa||'',def:(rawPos||(/\s/.test(key)?'词组':'历史词汇'))+'·'+meaning};
 return key;
}
let isAutoSeeding=false;
function importWordBank(payload,show=!isAutoSeeding){
 if(payload?.format!=='xiaoao-word-bank-v1'||!Array.isArray(payload.entries)||payload.entries.length>10000)throw new Error('不能识别这个词库文件。');
 if(!show&&(state.importedBatches||[]).includes(payload.batch))return;
 const stringFields=['word','ipa','meaning','detailMeaning','mnemonic','category','pos','collocations','notes','status','archiveStatus','lessonNote','lessonRef'];
 const clean=payload.entries.map(raw=>{
  if(typeof raw?.word!=='string'||!raw.word.trim()||raw.word.length>160||!/^[\p{L}\p{N} .&/'’‐‑–-]+$/u.test(raw.word))throw new Error('词库文件里有无效词条。');
  const entry=Object.fromEntries(stringFields.filter(k=>typeof raw[k]==='string').map(k=>[k,raw[k]]));
  entry.examples=Array.isArray(raw.examples)?raw.examples.filter(x=>typeof x?.sentence==='string'&&typeof x?.translation==='string'): [];
  entry.contexts=Array.isArray(raw.contexts)?raw.contexts.filter(x=>typeof x?.cloze==='string'&&typeof x?.surface==='string'&&typeof x?.question==='string'): [];
  entry.forms=Array.isArray(raw.forms)?raw.forms.filter(x=>typeof x==='string'): [];
  return entry;
 });
 const keys=clean.map(installWordEntry),before=state.words.length;
 state.words=unique([...state.words.map(wordKey),...keys]);
 state.importedWords=Array.from(importedWords.values());
 if(typeof payload.batch==='string')state.importedBatches=unique([...(state.importedBatches||[]),payload.batch]);
 const persisted=saveWordBank();
 if(show){review();if(!persisted)return;notice('导入 '+keys.length+' 条，新增 '+(state.words.length-before)+' 条，其余已合并。')}
}
function restoreWordBank(){for(const entry of state.importedWords||[])installWordEntry(entry)}
function chooseImportFile(){
 const picker=document.createElement('input');picker.type='file';picker.accept='.json,application/json';
 picker.onchange=async()=>{
  const file=picker.files[0];if(!file)return;
  try{importWordBank(JSON.parse(await file.text()))}
  catch(e){notice('导入未完成。请选择小奥词库 JSON 文件，并检查浏览器存储空间。')}
 };
 picker.click();
}
function importedDetails(w){
 const e=importedWords.get(w);if(!e)return '';
 const fields=[['词形',e.forms.join(' / ')],['记忆提示',e.mnemonic],['常用搭配',e.collocations],['用法',e.lessonNote||e.notes]];
 return '<section class="line"><small>'+escapeHTML(e.category||'历史学习档案')+'</small>'+fields.filter(([,v])=>v).map(([k,v])=>'<p><b>'+k+'</b>　'+escapeHTML(v)+'</p>').join('')+((e.archiveStatus||e.status)?'<details><summary>历史学习记录</summary><small>'+escapeHTML(e.archiveStatus||e.status)+'</small></details>':'')+'</section>';
}
function archiveSamples(w){
 const e=importedWords.get(w);if(!e)return [];
 const title=e.lessonRef||e.category||'历史学习档案';
 return [...e.examples.map(x=>({en:x.sentence,zh:x.translation,title})),...e.contexts.filter(x=>/_{2,}/.test(x.cloze)).map(x=>({en:x.cloze.replace(/_{2,}/,()=>x.surface),zh:x.question,title}))];
}
function wordPattern(w){
 const literal=w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/ +/g,'\\s+');
 return new RegExp('(?<![\\p{L}\\p{N}])'+literal+'(?![\\p{L}\\p{N}])','giu');
}
function blankWord(sentence,w){
 let matched=false,offset=0;
 const re=wordPattern(w);
 if(!sentence)return '';
 let result='';
 for(const m of sentence.matchAll(re)){
  matched=true;result+=escapeHTML(sentence.slice(offset,m.index))+'<span class="wordBlank" aria-label="缺词"></span>';offset=m.index+m[0].length;
 }
 return matched?result+escapeHTML(sentence.slice(offset)):'';
}
function wordQuestionLabel(w){return importedWords.get(w)?.word||w}
function savedWordQuestion(w,mode){
 const example=samples(w).map(s=>({...s,masked:blankWord(s.en,w)})).find(s=>s.masked);
 const entry=lex[w],definition=entry?.def?.split('·').at(-1)||'回忆这个词条';
 const wrong=shuffle(state.words.filter(x=>x!==w&&(/\s/.test(x)===/\s/.test(w))&&lex[x]?.def?.split('·').at(-1)!==definition));
 const extras=Object.keys(lex).filter(x=>x!==w&&!wrong.includes(x));
 return {title:mode?'单词拼写测试':example?'语境选择测试':'释义选择',hint:escapeHTML(example?.zh||definition),prompt:example?.masked||'<span class="wordBlank" aria-label="缺词"></span>',answer:w,wordQuestion:true,write:mode,options:shuffle([w,...wrong.concat(extras).slice(0,2)]).map(escapeHTML)};
}
// Keep a second, local copy so a missing primary record can be recovered.
const wordStateKey='xiaoao-word-bank-recovery-v1';
function wordSnapshot(){
 return {savedAt:state.wordBankSavedAt||0,words:state.words,importedWords:state.importedWords||[],importedBatches:state.importedBatches||[]};
}
function saveWordBank(){
 state.wordBankSavedAt=Date.now();
 let primary=false,mirror=false;
 try{save();primary=true}catch{}
 try{localStorage.setItem(wordStateKey,JSON.stringify(wordSnapshot()));mirror=true}catch{}
 if(!primary&&!mirror)notice('浏览器没有保存这次词库变更。请先导出词库备份。');
 return primary||mirror;
}
function recoverWordBank(){
 const primary=read('xiaoao-studio-v2'),mirror=read(wordStateKey);
 if(Array.isArray(mirror.words)&&(!Array.isArray(primary.words)||
     (mirror.savedAt||0)>(primary.wordBankSavedAt||0))){
  Object.assign(state,{words:mirror.words,importedWords:mirror.importedWords||[],importedBatches:mirror.importedBatches||[],wordBankSavedAt:mirror.savedAt||0});
 }
 restoreWordBank();
}
function exportWordBank(){
 const entries=state.words.map(w=>{
  if(importedWords.has(w))return importedWords.get(w);
  const definition=lex[w]?.def||'';
  const [pos,...meaning]=definition.split('·');
  return {word:wordQuestionLabel(w),ipa:lex[w]?.ipa||'',pos:meaning.length?pos:'',meaning:meaning.length?meaning.join('·'):definition};
 });
 const content=JSON.stringify({format:'xiaoao-word-bank-v1',entries});
 const url=URL.createObjectURL(new Blob([content],{type:'application/json'}));
 const link=document.createElement('a');link.href=url;link.download='小奥英语_我的词库备份.json';link.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
recoverWordBank();
if(state.words.length&&!Array.isArray(read(wordStateKey).words))saveWordBank();
window.addEventListener('storage',e=>{
 if(e.key!==wordStateKey)return;
 const snapshot=read(wordStateKey);
 if(!Array.isArray(snapshot.words))return;
 Object.assign(state,{words:snapshot.words,importedWords:snapshot.importedWords||[],importedBatches:snapshot.importedBatches||[],wordBankSavedAt:snapshot.savedAt||0});
 restoreWordBank();
 if($('filter'))loadWordList();
});
function usesPrivateQuizFiles(){
 return location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname);
}
function branchQuizWords(){
 return state.words.map(key=>{
  const archived=importedWords.get(key);
  const info=lex[key];
  const [kind,...meaning]=(info?.def||'').split('·');
  return {
   id:'bank-'+Array.from(key,c=>c.codePointAt(0).toString(16)).join('-'),
   word:wordQuestionLabel(key),
   ipa:info?.ipa?'/'+info.ipa+'/':'',
   pos:archived?.pos||(meaning.length?kind:''),
   meaning:archived?.detailMeaning||archived?.meaning||meaning.join('·')||kind,
   collocations:archived?.collocations||'',
   notes:archived?.lessonNote||archived?.notes||'',
   examples:archived?.examples||[],
   contexts:archived?.contexts||[]
  };
 });
}
const defaultImportBatch='legacy-course-v1.9-lesson06.01-2026-12-26';
if(usesPrivateQuizFiles()&&!(state.importedBatches||[]).includes(defaultImportBatch)){
 isAutoSeeding=true;
 const seed=document.createElement('script');
 seed.src='个人词库/local-import.js';
 seed.onload=()=>{
  isAutoSeeding=false;
  if($('filter'))loadWordList();
  else if(document.querySelector('.metricsStrip'))home();
 };
 seed.onerror=()=>{isAutoSeeding=false;};
 document.head.append(seed);
}
