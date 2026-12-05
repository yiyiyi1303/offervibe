const $ = id => document.getElementById(id);

function element(tag, cls, label) {
 const el=document.createElement(tag); el.className=cls;
 if(label!==undefined) el.textContent=label;
 return el;
}
const bank=OfferVibeQuiz.questions;
const storageKey='offer-vibe.quiz';
const legacyVersion='phase4.1/'+OfferVibeQuiz.config.version;
const schemaVersion='survey.1/'+OfferVibeQuiz.config.version;
let state=null, sessionResult=null, saved=null, needsRestart=false, storageFailed=false;
let advanceTimer=null, acceptAfter=0;
const guide=$('question-guide');
const titles={
 fund:'1000万元',goodbye:'最后的7天',settlement:'人类第一次星际移民',traffic:'一座堵车的城市',photo:'相机里的最后一张照片',
 confession:'操场上的表白',job:'四份工作邀请',parallel:'平行宇宙',team:'四个人的创业团队',setting:'未来生活的电影',
 rivalry:'友情与竞争',course:'一门不需要考试的课',pause:'时间暂停24小时',legacy:'30年后的新闻头条',abroad:'陌生国家的第一周',
 architecture:'你理想中的校园',setback:'半年的努力失败了',rewind:'人生的重启键',mentor:'一场跨越时代的晚餐',misunderstood:'被重要的人误解',
 learning:'自己设计大学教育',cinema:'重新开放的旧电影院',friday:'周五晚上的校园',ability:'人生的交换条件',farewell:'世界的最后30秒'
};
function fresh(){
 const questions=OfferVibeQuiz.newSession();
 return {schemaVersion,status:'active',nickname:'',currentQuestionIndex:0,
   questionIds:questions.map(q=>q.id),optionOrders:Object.fromEntries(questions.map(q=>[q.id,q.answers.map(a=>a.id)])),
   answers:{}};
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
   (s.nickname||(!count&&!s.currentQuestionIndex))&&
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
     try{const data=JSON.parse(raw);if(data?.schemaVersion===legacyVersion){
       data.schemaVersion=schemaVersion;delete data.draftSelection;
     }if(validate(data))saved=data}catch{}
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
function makeResult(){
 const r=OfferVibeQuiz.compute(state.answers);
 return {...r,nickname:state.nickname,top3:r.top3.map(m=>({...m,school:OfferVibePersonality.schools.find(s=>s.id===m.id)}))};
}
function firstUnanswered(){
 const index=bank.findIndex(q=>!state.answers[q.id]);
 return index===-1?bank.length:index;
}
function updateProgress(index){
 const count=Object.keys(state.answers).length,total=bank.length;
 $('stage').textContent='当前 '+(index+1)+' / '+total;
 $('completed-count').textContent='已完成 '+count+' / '+total+'  ·  '+Math.round(count/total*100)+'%';
 $('progress').max=total;$('progress').value=count;
}
function render(){
 const done=state.status==='completed';
 $('survey').hidden=done;$('report').hidden=!done;
 if(done){sessionResult=makeResult();showReport(sessionResult);window.scrollTo(0,0);return}
 $('welcome').hidden=!!state.nickname;$('survey-body').hidden=!state.nickname;
 $('storage-note').textContent=storageFailed?'当前浏览器无法保存进度，请在本页完成测试。':'';
 if(!state.nickname)return;
 const i=state.currentQuestionIndex,q=bank[i],frontier=firstUnanswered(),back=$('return-progress');
 updateProgress(i);
 $('question-number').textContent='第 '+String(i+1).padStart(2,'0')+' 题';
 $('prompt').textContent=q.prompt;
 $('previous').disabled=i===0;$('next').disabled=!state.answers[q.id];
 back.hidden=i>=frontier;back.textContent='返回第'+(frontier+1)+'题';
 $('survey-hint').textContent=i<frontier?'修改会立即保存，可继续回顾或返回答题进度。':'选择后自动进入下一题';
 const list=$('answers');list.replaceChildren();
 for(const [n,id] of state.optionOrders[q.id].entries()){
   const answer=q.answers.find(a=>a.id===id);
   const button=element('button','survey-option');
   button.type='button';button.dataset.id=id;button.setAttribute('aria-pressed',String(state.answers[q.id]===id));
   const letter=element('span','option-letter',String.fromCharCode(65+n));letter.setAttribute('aria-hidden','true');
   button.append(letter,element('span','option-label',answer.label));
   button.onclick=e=>{if(e.detail<=1)answerQuestion(i,id)};
   list.append(button);
 }
}
function go(i){
 if(advanceTimer!==null||state.status!=='active'||i<0||i>=bank.length||i>firstUnanswered())return;
 state.currentQuestionIndex=i;persist();render();
 $('prompt').focus({preventScroll:true});window.scrollTo(0,0);
}
function answerQuestion(i,id){
 if(advanceTimer!==null||performance.now()<acceptAfter||state.status!=='active'||state.currentQuestionIndex!==i)return;
 const q=bank[i],review=!!state.answers[q.id];
 state.answers[q.id]=id;
 if(review){persist();render();$('answers').children[state.optionOrders[q.id].indexOf(id)].focus();return}
 // Save the destination immediately so refreshing during feedback resumes there.
 if(i===bank.length-1)state.status='completed';
 else state.currentQuestionIndex=i+1;
 persist();updateProgress(i);
 for(const b of $('answers').children)b.setAttribute('aria-pressed',String(b.dataset.id===id));
 advanceTimer=setTimeout(()=>{
   advanceTimer=null;acceptAfter=performance.now()+220;render();
   if(state.status==='active')$('prompt').focus({preventScroll:true});
   window.scrollTo(0,0);
 },250);
}
function openGuide(){
 if(advanceTimer!==null)return;
 const frontier=firstUnanswered(),current=state.currentQuestionIndex;
 $('guide-count').textContent='已完成 '+frontier+' 题 · 剩余 '+(bank.length-frontier)+' 题';
 const list=$('guide-list');list.replaceChildren();
 bank.forEach((q,i)=>{
   const done=!!state.answers[q.id],here=i===current;
   const b=element('button','guide-item');
   b.disabled=i>frontier;b.dataset.done=String(done);
   if(here)b.setAttribute('aria-current','step');
   b.append(element('span','guide-number',String(i+1).padStart(2,'0')),element('span','guide-name',titles[q.id]),
     element('small','guide-status',(here?'当前 · ':'')+(done?'✓ 已完成':'○ 未完成')));
   b.onclick=()=>{guide.close();go(i)};
   list.append(b);
 });
 guide.showModal();
 list.children[current].scrollIntoView({block:'nearest'});
}
$('open-guide').onclick=openGuide;
$('close-guide').onclick=()=>guide.close();
$('previous').onclick=()=>go(state.currentQuestionIndex-1);
$('next').onclick=()=>{if(state.answers[bank[state.currentQuestionIndex].id])go(state.currentQuestionIndex+1)};
$('return-progress').onclick=()=>go(firstUnanswered());
$('welcome').onsubmit=e=>{
 e.preventDefault();state.nickname=$('nickname').value.trim()||'同学';persist();render();$('prompt').focus();
};
function enter(s){
 $('report').replaceChildren();$('nickname').value='';state=s;sessionResult=null;acceptAfter=0;
 $('landing').hidden=true;persist();render();window.scrollTo(0,0);
}
function restart(){
 if(!confirm('重新开始会清除这次测试的昵称、答案和结果。确定重新开始吗？'))return;
 try{localStorage.removeItem(storageKey)}catch{}
 saved=null;needsRestart=false;enter(fresh());
}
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
