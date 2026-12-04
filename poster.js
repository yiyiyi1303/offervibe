// One drawing function is shared by the browser exporter and offline PNG validation.
function paintPoster(canvas,r,image){
 const winner=r.top3[0],s=winner.school,p=personas[r.dominant],ctx=canvas.getContext('2d');
 canvas.width=1200;canvas.height=1600;
 function block(text,x,y,w,h,size,serif=false,color='#403a36'){
   let lines=[];
   for(;size>=8;size--){
     ctx.font=size+'px '+(serif?'Georgia, "Songti SC", serif':'"PingFang SC", "Microsoft YaHei", sans-serif');
     lines=[''];
     for(const char of String(text).replace(/\s+/g,' ')){
       const last=lines.length-1;
       if(ctx.measureText(lines[last]+char).width>w&&lines[last])lines.push(char);
       else lines[last]+=char;
     }
     if(lines.length*size*1.25<=h)break;
   }
   ctx.fillStyle=color;ctx.textBaseline='top';lines.forEach((line,i)=>ctx.fillText(line,x,y+i*size*1.25,w));
 }
 ctx.fillStyle='#faf7f0';ctx.fillRect(0,0,1200,1600);
 ctx.strokeStyle=p.color;ctx.lineWidth=3;ctx.strokeRect(28,28,1144,1544);
 block('Offer Vibe',68,56,480,64,48,true);
 block('CAMPUS MATCH RESULT',680,72,450,45,30,true);
 block('致 '+r.nickname+'  ·  '+p.archetype,70,137,1060,66,40);
 block(s.name,68,212,1064,100,73,true);
 block(s.englishName,70,322,1060,80,44,true);
 const scale=Math.max(1060/image.width,455/image.height),sw=1060/scale,sh=455/scale;
 ctx.drawImage(image,(image.width-sw)/2,(image.height-sh)/2,sw,sh,70,416,1060,455);
 block(percent(winner)+' 适配度',70,900,515,82,64,true);
 block(p.meaning+'。你和这所学校最接近的细分偏好是「'+traitNames[winner.closestAttributes[0].field]+'」。',588,908,540,90,30);
 ctx.fillStyle=p.color;ctx.fillRect(70,1010,1060,3);
 Object.entries(personas).forEach(([k,c],i)=>{
   const x=70+i*265;
   block(c.name,x,1043,255,45,28);block(r.dimensions[k].toFixed(1),x,1088,245,76,54,true);
 });
 r.top3.slice(1).forEach((m,i)=>block('0'+(i+2)+'   '+m.school.name+'   ·   '+percent(m),70,1190+i*64,1060,54,37));
 block('校园气质趣味匹配 · 非官方录取通知或录取预测',70,1343,1060,53,28);
 const credit=s.photo.credit.includes('Peter Potrowl')?'© Peter Potrowl':s.photo.credit;
 block('校园照片（裁切） · '+s.photo.title+' / '+credit+' / '+s.photo.license,70,1404,1060,94,22);
 block('Designed & Created by Chiyi Zhu',70,1510,1060,45,28,true);
 return canvas;
}
let offlinePhotoLoader;
async function posterImage(photo){
 let url=photo.image;
 if(location.protocol==='file:'){
   if(!offlinePhotoLoader)offlinePhotoLoader=new Promise((resolve,reject)=>{
     const script=document.createElement('script');script.src='offline-photos.js';
     script.onload=resolve;script.onerror=()=>{offlinePhotoLoader=null;reject(Error('无法读取本地校园照片'))};
     document.head.append(script);
   });
   await offlinePhotoLoader;url=offlineCampusPhotos[url];
 }
 const img=new Image();
 await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=url});
 return img;
}
function posterActions(parent,r){
 const tools=element('div','poster-tools'),preview=element('div','poster-preview'),note=element('p','share-status');
 note.setAttribute('role','status');parent.append(tools,preview,note);
 let blob,file;
 const generate=action(tools,'生成我的 Offer 海报',async()=>{
   generate.disabled=true;
   try{
     const img=await posterImage(r.top3[0].school.photo);
     const canvas=paintPoster(document.createElement('canvas'),r,img);
     blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error()),'image/png'));
     const url=canvas.toDataURL('image/png'),png=element('img','');
     png.src=url;png.alt='可长按保存的校园匹配海报';
     const save=element('a','save-poster','保存 PNG 图片');save.href=url;save.download='Offer-Vibe.png';
     preview.replaceChildren(png,save);
     if(typeof File==='function')file=new File([blob],'Offer-Vibe.png',{type:'image/png'});
     note.textContent='海报已生成。手机浏览器也可以长按图片保存。';
   }catch{note.textContent='海报生成失败，请重新加载校园照片后重试。'}
   generate.disabled=false;
 });
 function website(){return /^https?:$/.test(location.protocol)?location.origin+location.pathname:null}
 async function copy(url){
   if(!url){note.textContent='本地预览没有公开网址；发布网站后即可复制链接。';return}
   try{await navigator.clipboard.writeText(url);note.textContent='网站链接已复制。'}
   catch{note.textContent='请长按或选中复制网站链接：'+url}
 }
 action(tools,'分享匹配结果',async()=>{
   const url=website(),data={title:'Offer Vibe · Campus Match Result',text:'我的专属校园是'+r.top3[0].id+'。'};
   if(url)data.url=url;
   if(file&&navigator.canShare?.({files:[file]}))data.files=[file];
   if(!navigator.share){if(file)note.textContent='长按海报保存，再通过你喜欢的应用分享。';else await copy(url);return}
   try{await navigator.share(data)}catch(e){if(e.name!=='AbortError')note.textContent='可以保存海报，或复制网站链接后分享。'}
 });
 action(tools,'复制网站链接',()=>copy(website()));
}
