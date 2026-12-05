const $ = id => document.getElementById(id);

function element(tag, cls, label) {
 const el=document.createElement(tag); el.className=cls;
 if(label!==undefined) el.textContent=label;
 return el;
}
function avatar() {
 const icon=element('span','avatar');icon.setAttribute('aria-hidden','true');icon.append(element('i',''));return icon;
}
const bank=OfferVibeQuiz.questions;
const storageKey='offer-vibe.quiz';
const schemaVersion='phase4.1/'+OfferVibeQuiz.config.version;
let state=null, sessionResult=null, saved=null, needsRestart=false, storageFailed=false;
let lastMove=-Infinity;
const log=$('history');
function fresh(){
 const questions=OfferVibeQuiz.newSession();
 return {schemaVersion,status:'active',nickname:'',currentQuestionIndex:0,
   questionIds:questions.map(q=>q.id),optionOrders:Object.fromEntries(questions.map(q=>[q.id,q.answers.map(a=>a.id)])),
   answers:{},draftSelection:null};
}
function validate(s){
 if(!s||s.schemaVersion!==schemaVersion||!['active','completed'].includes(s.status)||
   typeof s.nickname!=='string'||s.nickname.length>64||!Array.isArray(s.questionIds)||
   !s.answers||typeof s.answers!=='object'||Array.isArray(s.answers)||!s.optionOrders||
   s.questionIds.length!==bank.length||!Number.isInteger(s.currentQuestionIndex)||
   s.currentQuestionIndex<0||s.currentQuestionIndex>=bank.length)return false;
 let gap=false;
 for(const [i,q] of bank.entries()){
   const order=s.optionOrders[q.id],answer=s.answers[q.id];
   if(s.questionIds[i]!==q.id||!Array.isArray(order)||order.length!==q.answers.length||
     !q.answers.every(a=>order.includes(a.id)))return false;
   if(answer===undefined)gap=true;
   else if(gap||!order.includes(answer))return false;
   if(i<s.currentQuestionIndex&&!answer)return false;
 }
 const count=Object.keys(s.answers).length;
 return Object.keys(s.answers).every(id=>s.questionIds.includes(id))&&
   (s.draftSelection===null||s.optionOrders[s.questionIds[s.currentQuestionIndex]].includes(s.draftSelection))&&
   (s.nickname||(!count&&!s.currentQuestionIndex&&!s.draftSelection))&&
   (s.status==='completed'?count===bank.length&&s.currentQuestionIndex===bank.length-1:count<bank.length);
}
function persist(){
 try{localStorage.setItem(storageKey,JSON.stringify(state));storageFailed=false}
 catch{storageFailed=true}
}
function load(){
 try{
   const raw=localStorage.getItem(storageKey);
   if(raw!==null){
     needsRestart=true;
     try{const data=JSON.parse(raw);if(validate(data))saved=data}catch{}
     if(!saved)$('save-note').textContent='先前的记录无法读取或版本已更新，请重新开始测试。';
   }
 }catch{storageFailed=true;$('save-note').textContent='当前浏览器无法保存进度，仍可完成本次测试。'}
 $('resume').hidden=!saved;
 if(saved?.status==='completed')$('resume').textContent='查看上次结果';
 if(needsRestart)$('start').textContent='重新开始测试';
}
function action(parent,label,fn){
 const b=element('button','',label);b.type='button';b.onclick=fn;parent.append(b);return b;
}
function incoming(content,style=''){
 const row=element('div','row'),bubble=element('div','bubble '+style);
 bubble.append(content);row.append(avatar(),bubble);log.append(row);return row;
}
function outgoing(label){log.append(element('div','bubble mine',label))}
function currentQuestion(){return bank[state.currentQuestionIndex]}
function ordered(q){return state.optionOrders[q.id].map(id=>q.answers.find(a=>a.id===id))}
function hint(message=''){
 $('hint').textContent=message||(storageFailed?'浏览器未能保存进度，请在当前页面完成测试。':'');
}
function select(id){
 if(state.status!=='active'||!state.nickname||!state.optionOrders[currentQuestion().id].includes(id))return;
 state.draftSelection=id;persist();hint();syncSelection();
}
let choices;
function syncSelection(){
 for(const b of choices.children)b.setAttribute('aria-pressed',String(b.dataset.id===state.draftSelection));
 $('next').disabled=!state.draftSelection;
}
function drawOptions(q){
 const box=element('div','question');
 choices=element('div','answer-list');choices.setAttribute('role','group');choices.setAttribute('aria-label',q.prompt);
 ordered(q).forEach((a,i)=>{
   const b=action(choices,String.fromCharCode(65+i)+' · '+a.label,()=>select(a.id));b.dataset.id=a.id;
 });
 box.append(element('p','prompt',q.prompt),choices);syncSelection();return incoming(box,'question-wrap');
}
function makeResult(){
 const r=OfferVibeQuiz.compute(state.answers);
 return {...r,nickname:state.nickname,top3:r.top3.map(m=>({...m,school:OfferVibePersonality.schools.find(s=>s.id===m.id)}))};
}
function render(animate=false){
 log.replaceChildren();hint();$('reply').value='';$('send').disabled=true;
 const done=state.status==='completed', naming=!state.nickname, index=state.currentQuestionIndex;
 const count=Object.keys(state.answers).length;
 $('stage').textContent=naming?'初次见面':String(index+1).padStart(2,'0')+' / '+bank.length;
 $('completed-count').textContent='已完成 '+count+' 题';
 $('progress').max=bank.length;$('progress').value=count;$('progress').setAttribute('aria-valuetext','已确认 '+count+' 道，共 '+bank.length+' 道');
 $('navigation').hidden=naming||done;$('previous').disabled=index===0;
 $('skip').hidden=!naming;$('bottom').hidden=done;
 $('reply').placeholder=naming?'你的昵称…':'输入选项字母、序号或关键词…';
 let current=incoming('嗨，我是 offer vibe。怎么称呼你？');
 if(!naming){
   outgoing(state.nickname);
   for(let i=0;i<(done?bank.length:index);i++){
     const q=bank[i];incoming(q.prompt);outgoing(q.answers.find(a=>a.id===state.answers[q.id]).label);
   }
   if(done){
     sessionResult=makeResult();
     $('conversation').hidden=true;
     $('report').hidden=false;
     showReport(sessionResult);
     return;
   }else{
     $('next').textContent=index===bank.length-1?'查看我的匹配结果':'确认并继续';
     current=drawOptions(currentQuestion());
   }
 }
 if(animate)current.classList.add('arriving');
 log.scrollTop+=current.getBoundingClientRect().top-log.getBoundingClientRect().top-12;
}
function enter(s){
 $('report').replaceChildren();$('report').hidden=true;
 state=s;sessionResult=null;lastMove=-Infinity;$('landing').hidden=true;$('conversation').hidden=false;
 persist();render();
}
function restart(){
 if(!confirm('重新开始会清除这次测试的昵称、答案和结果。确定重新开始吗？'))return;
 try{localStorage.removeItem(storageKey)}catch{}
 saved=null;needsRestart=false;enter(fresh());
}
function move(step){
 if(!state?.nickname||state.status!=='active')return;
 const now=performance.now(),i=state.currentQuestionIndex;
 if(now-lastMove<240||step<0&&i===0||step>0&&!state.draftSelection)return;
 lastMove=now;
 if(step>0)state.answers[currentQuestion().id]=state.draftSelection;
 if(step>0&&i===bank.length-1){
   if(!bank.every(q=>q.answers.some(a=>a.id===state.answers[q.id])))return;
   state.status='completed';state.draftSelection=null;
 }else{
   state.currentQuestionIndex+=step;state.draftSelection=state.answers[currentQuestion().id]??null;
 }
 persist();render(step>0);
}
function nameSession(value){
 state.nickname=Array.from(value).slice(0,32).join('');persist();render(true);
}
function interpret(text){
 const options=ordered(currentQuestion()),exact=options.find(a=>a.label===text);
 if(exact)return exact;
 const order=/^(?:我选|选|第)?([1-4一二三四a-d])(?:个|项|吧)?[。！!]?$/iu.exec(text);
 if(order)return options['1234一二三四abcd'.indexOf(order[1].toLowerCase())%4];
 const found=options.filter(a=>a.words.some(w=>text.includes(w)));
 if(found.length===1&&!/不选|不想|不喜欢|不是|不要/.test(text))return found[0];
}
$('composer').onsubmit=e=>{
 e.preventDefault();
 const text=$('reply').value.trim();if(!text||state?.status!=='active')return;
 if(!state.nickname){nameSession(text.replace(/^(?:你可以叫我|可以叫我|请叫我|叫我|我叫|我是)/,'').trim()||text);return}
 const a=interpret(text);
 if(a)select(a.id);
 else{state.draftSelection=null;persist();syncSelection();hint('我还没拿准你的意思。点一个选项，或输入它前面的字母吧。')}
 $('reply').value='';$('send').disabled=true;
};
$('reply').oninput=()=>{$('send').disabled=!$('reply').value.trim()};
$('previous').onclick=()=>move(-1);$('next').onclick=()=>move(1);
$('skip').onclick=()=>{if(state&&!state.nickname)nameSession('同学')};
const accessKey='offer-vibe.access';
let unlocked=false,pendingEntry=null;
try{unlocked=sessionStorage.getItem(accessKey)===offerVibeAccessCode}catch{}
const accessDialog=$('access-dialog'),accessInput=$('access-input');
function requestEntry(proceed){
 if($('landing').hidden)return;
 if(unlocked){proceed();return}
 pendingEntry=proceed;accessInput.value='';$('access-error').textContent='';
 accessDialog.showModal();accessInput.focus();
}
function dismissAccess(){pendingEntry=null;accessInput.value='';accessDialog.close()}
$('access-close').onclick=dismissAccess;
accessDialog.oncancel=()=>{pendingEntry=null;accessInput.value=''};
$('access-form').onsubmit=e=>{
 e.preventDefault();
 if(!pendingEntry||!accessDialog.open)return;
 if(accessInput.value!==offerVibeAccessCode){
   $('access-error').textContent='访问码不正确，请重新输入';accessInput.select();return;
 }
 unlocked=true;try{sessionStorage.setItem(accessKey,offerVibeAccessCode)}catch{}
 const proceed=pendingEntry;dismissAccess();proceed();
};
$('start').onclick=()=>requestEntry(()=>{if(needsRestart)restart();else enter(fresh())});
$('resume').onclick=()=>{if(saved)requestEntry(()=>enter(saved))};
$('about').onclick=()=>$('about-dialog').showModal();
load();
const background=new Audio();
background.preload='none';
background.src='music/light-rain.m4a';
background.loop=true;
background.volume=.35;
const ambient=$('ambient');
function showSoundState(){
 ambient.textContent=background.paused?'开启背景音':'关闭背景音';
 ambient.setAttribute('aria-pressed',String(!background.paused));
}
background.addEventListener('play',showSoundState);
background.addEventListener('pause',showSoundState);
ambient.onclick=async()=>{
 if(!background.paused){background.pause();return;}
 try{await background.play();}catch{showSoundState();}
};
