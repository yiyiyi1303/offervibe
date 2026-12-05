// The report reads the completed session; comparison never changes its ranking.
const traitNames = Object.fromEntries(OfferVibePersonality.fields.map((field,i)=>[field,
  '理论研究 人文思辨 传统认同 科学探索 技术实践 创业创新 商业意识 领导能力 社会影响 个人自由 跨文化开放性 艺术与生活体验'.split(' ')[i]]));
const personas=OfferVibePersonality.categories;
const percent=m=>Math.round(m.score)+'%';
function affinity(m){
 const item=m.closestAttributes[0];
 const strength=m.school.attributes[item.field];
 return '在「'+traitNames[item.field]+'」上，你与学校画像相差 '+item.gap.toFixed(1)+' 分。'+
   (strength>=70?'这一取向在该校画像中也很突出。':'这项偏好在双方画像中占据相近的位置。');
}
function external(label,url){
 const a=element('a','',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
}
function campusPrint(s){
 const f=element('figure','report-photo'),img=element('img','');
 img.src=s.photo.image;img.alt=s.name+' · '+s.photo.title;
 const cap=element('figcaption','');
 cap.append(external(s.photo.credit,s.photo.source),' · ',external(s.photo.license,s.photo.licenseUrl||s.photo.source));
 f.append(img,cap);return f;
}
function reportSection(parent,title){
 const section=element('section','report-section');section.append(element('h2','',title));parent.append(section);return section;
}
function radar(user,school){
 const axes=Object.keys(personas), ns='http://www.w3.org/2000/svg';
 function shape(tag,attrs){
   const node=document.createElementNS(ns,tag);
   for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
   return node;
 }
 const svg=shape('svg',{viewBox:'0 0 360 270',role:'img','aria-label':'你与'+school.name+'的四维画像，具体数值见下表'});
 function points(scores){
   return scores.map((v,i)=>[180+[0,1,0,-1][i]*v,135+[-1,0,1,0][i]*v].join(',')).join(' ');
 }
 for(const n of [25,50,75,100])svg.append(shape('polygon',{points:points(axes.map(()=>n)),class:'grid-ring'}));
 svg.append(shape('path',{d:'M180 35v200 M80 135h200',class:'grid-ring'}));
 function label(x,y,text){const t=shape('text',{x,y,'text-anchor':'middle'});t.textContent=text;svg.append(t)}
 const values=school.dimensions;
 svg.append(shape('polygon',{points:points(axes.map(k=>values[k])),class:'school-line'}),
   shape('polygon',{points:points(axes.map(k=>user[k])),class:'user-line'}));
 axes.forEach((key,i)=>{
   const dx=[0,1,0,-1][i],dy=[-1,0,1,0][i];
   svg.append(shape('circle',{cx:180+dx*user[key],cy:135+dy*user[key],r:3,fill:'#64458a'}),
     shape('rect',{x:177+dx*values[key],y:132+dy*values[key],width:6,height:6,fill:'#805633'}));
 });
 for(const n of [0,25,50,75,100])label(193,136-n,n);
 [[180,19],[316,140],[180,258],[43,140]].forEach(([x,y],i)=>label(x,y,personas[axes[i]].name.slice(0,4)));
 return svg;
}
function detail(m){
 const s=m.school,box=element('div','detail-body'),e=s.environment;
 box.append(element('h3','',s.name+' · '+s.matchMaterial.subject),
   element('p','',e.climate+'。'+e.landscape+'，'+e.buildings+'。'+s.matchMaterial.culture+'。'));
 for(const fact of s.evidence){if(fact.status==='校方资料'){const p=element('p','',fact.fact+'。 ');p.append(external('校方资料 ↗',fact.source));box.append(p)}}
 if(s.motto.status==='已核实'){const p=element('p','','校训 · '+s.motto.original+' — '+s.motto.meaning+'。 ');p.append(external('出处',s.motto.source));box.append(p)}
 if(['已核实','校方校友或人物资料'].includes(s.alumnus.status)&&s.alumnus.source){
   const p=element('p','','校友 · '+s.alumnus.name+'，'+s.alumnus.contribution+'。 ');p.append(external('校方介绍',s.alumnus.source));box.append(p);
 }
 box.append(element('p','',affinity(m)),external('访问学校官网 ↗',s.website));return box;
}
function showReport(r){
 const root=$('report'),[winner]=r.top3,s=winner.school,p=personas[r.dominant];
 root.replaceChildren();root.dataset.theme=r.dominant;
 const identity=element('section','report-identity');
 identity.append(element('p','eyebrow',p.english),element('h2','',r.nickname+'，你是'+p.archetype),
   element('p','',p.meaning+'。'+(r.compound.length>1?'你的画像也呈现'+r.compound.slice(1).map(k=>personas[k].archetype).join('、')+'的倾向，这些维度与最高分相差不超过 10 分。':'')));
 root.append(identity);
 const hero=element('section','report-hero'),letter=element('div','');
 letter.append(element('p','eyebrow','Your Best Match'),element('p','',r.nickname+'，谢谢你聊到最后。你的专属校园是'),
   element('h1','',s.name),element('p','english',s.englishName),element('strong','hero-score',percent(winner)+' 适配度'),
   element('p','',s.country+' · '+s.city+' ｜ QS '+s.qsYear+' #'+s.qsRank+' ｜ '+personas[s.primaryCategory].name),
   element('p','',affinity(winner)),element('small','','适配度衡量校园气质的相似程度，不代表录取概率。'));
 if(s.motto.status==='已核实'){
   const quote=element('blockquote','',s.motto.original+' · '+s.motto.meaning+' ');
   quote.append(external('校方出处',s.motto.source));letter.append(quote);
 }
 const fact=s.evidence.find(item=>item.status==='校方资料');
 if(fact){const note=element('p','',fact.fact+'。 ');note.append(external('了解这项传统',fact.source));letter.append(note)}
 letter.append(external('访问 '+s.name+' 官网 ↗',s.website));
 hero.append(letter,campusPrint(s));root.append(hero);
 const portrait=reportSection(root,'你与校园的四维画像');
 const tabs=element('div','compare-tabs'),chart=element('div','chart-panel');portrait.append(tabs,chart);
 const list=reportSection(root,'你的 Top 3 校园'),cards=element('div','school-cards');list.append(cards);
 const analysis=reportSection(root,'你的选择，怎样连成这份结果？');
 for(const [id,title] of [['fund','你愿意长期投入的事'],['parallel','在平行宇宙里，你想尝试的事'],['learning','你期待的大学教育']]){
   const answer=r.evidence.find(a=>a.questionId===id);
   analysis.append(element('h3','',title),element('p','','你选择了「'+answer.label+'」。'));
 }
 const envNames={weather:weatherNotes,setting:placeNotes,architecture:archNotes};
 const envKeys=['weather','setting','architecture'].filter(k=>r.preferences[k]);
 if(envKeys.length){
   const preference=envKeys.map(k=>envNames[k][r.preferences[k]]).join('；');
   analysis.append(element('h3','','你想住进怎样的校园'),element('p','','你选择的生活环境是：'+preference+'。'+
     s.name+'的环境匹配分为 '+winner.environment.toFixed(1)+' / 100，来自你有明确偏好的环境项。'));
 }
 const priorities=Object.keys(r.attributes).sort((a,b)=>r.attributes[b]-r.attributes[a]).slice(0,2);
 analysis.append(element('p','summary-note','综合这些选择，你最突出的两项偏好是'+priorities.map(k=>traitNames[k]+'（'+r.attributes[k].toFixed(1)+'）').join('和')+'。'));
 for(const m of r.top3){
   const school=m.school, comparison=Object.keys(r.dimensions).sort((a,b)=>
     Math.abs(r.dimensions[a]-school.dimensions[a])-Math.abs(r.dimensions[b]-school.dimensions[b]))[0];
   analysis.append(element('h3','',m.id),element('p','',personas[comparison].name+'是你们四维分数最接近的一项。'+
     '这里的'+school.matchMaterial.subject+'提供了一个具体的探索方向。'+school.matchMaterial.scene+'。'));
 }
 const info=reportSection(root,'走近这所大学'),infoBody=element('div','');info.append(infoBody);
 const music=reportSection(root,'你的专属校园 BGM'),track=element('div','soundtrack');music.append(element('i','english','Your Campus Soundtrack'),track);
 const buttons=[];
 function compare(i){
   const m=r.top3[i],school=m.school;
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   chart.replaceChildren();const graph=element('div','graph');
   graph.append(radar(r.dimensions,school),element('p','legend','实线 · 你的画像　 虚线 · '+school.name));
   const table=element('table',''),head=element('tr','');
   for(const label of ['维度','你',school.name])head.append(element('th','',label));table.append(head);
   for(const [k,c] of Object.entries(personas)){
     const row=element('tr',''),name=element('th','',c.name);name.append(element('small','',c.meaning));
     row.append(name,element('td','',r.dimensions[k].toFixed(1)),element('td','',school.dimensions[k].toFixed(1)));table.append(row);
   }
   chart.append(graph,table);infoBody.replaceChildren(detail(m));
   const song=campusSoundtracks[school.id];track.replaceChildren(element('small','',school.name),
     element('h3','',song.title),element('p','',song.artist),element('p','',song.reason),
     external(song.url.includes('/search?')?'在 Apple Music 搜索这首歌 ↗':'在 Apple Music 收听 ↗',song.url));
 }
 r.top3.forEach((m,i)=>{
   buttons.push(action(tabs,m.id,()=>compare(i)));
   const card=element('article','school-choice'),school=m.school;
   card.append(campusPrint(school),element('strong','',String(i+1).padStart(2,'0')+' / '+percent(m)),
     element('h3','',school.name),element('i','english',school.englishName),
     element('p','',school.country+' · '+school.city+' ｜ '+personas[school.primaryCategory].name),element('p','',affinity(m)));
   action(card,'对比人格',()=>{compare(i);portrait.scrollIntoView()});
   action(card,'查看学校详情',()=>{compare(i);info.scrollIntoView()});cards.append(card);
 });
 compare(0);
 const section=reportSection(root,'把校园明信片带走');posterActions(section,r);
 action(root,'重新测试',restart);
 root.scrollIntoView?.();
}
