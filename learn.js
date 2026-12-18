const stages=['发音入门','A1 · 日常起步','A2 · 生活交流','B1 · 独立表达','B2 · 校园德语','C1 · 学术表达','TestDaF · 四项训练']
const wordsFor=n=>(n<24?baseWords[n]:advanced[n-24][1]).split(' ').map(t=>t.replaceAll('_',' ').split(':'))
const nameAt=n=>n<24?lessons[n].name:advanced[n-24][0]
const levels=[0,24,32,40,48,56]
const dictionary=w=>'<a class="link" target="_blank" rel="noopener noreferrer" href="https://www.godic.net/dicts/de/'+encodeURIComponent(w.replace(/^(der|die|das|sich) /,'').replace(/[!?]/g,''))+'">德语助手 ↗</a>'
db.learn??={phone:[],passed:[],book:[],drafts:{},checks:{},known:[],index:0,stage:0}
const L=db.learn
L.schedule??={}
let repeatKeys=[]
const dueWords=()=>keys(L.schedule).filter(k=>L.schedule[k].date<=today())
let section=0,pi=0,wi=L.index,taskIndex=0,sample=0,verdict='',testIndex=0,part=0,clockEnd=0,studio,studioUrl,studioStream,studioToken=0
const passed=n=>n<24?db.done[n]:L.passed.includes(n)
function banner(a,label,title,sub,count,max){
 return '<section class="hero"><div class="post"><b>'+label+'</b><h2>'+title+'</h2><span>'+sub+'</span></div><div class="foot"><div class="flex"><small>'+icon('book-open')+' 已完成</small><b>'+count+' / '+max+'</b></div><progress value="'+count+'" max="'+max+'"></progress>'+button(a,count>=max?'再练一次':count?'继续学习':'开始学习'+icon('arrow-right'),'primary')+'</div></section>'
}
function dashboard(){
 let p=L.phone.length,done=Array.from({length:56},(_,n)=>passed(n)).filter(Boolean).length
 let n=L.index,focus=L.stage===0&&p<25,exam=L.stage===6
 let next=Array.from({length:25},(_,i)=>i).find(i=>!L.phone.includes(i))
 return '<header><strong><em></em>Guten Tag</strong>'+button('settings',icon('settings'),'plain','设置')+'</header><div class="flex intro"><h1>'+(focus?'从发音开始':exam?'德福专项训练':'今天学什么？')+'</h1>'+button('route','全部课程 '+icon('chevron-right'),'link')+'</div>'+
 (focus?banner(next?'phone:'+(next-1):'abc','基础篇　/　发音入门',next?phon[next-1][0]:'认识德语字母',next?'Aussprache':'Das Alphabet',p,25):exam?banner('prep','TestDaF　/　专项练习','学术德语','Testtraining',keys(L.checks).length,16):banner('words:'+n,stages[levels.findIndex(k=>k>n)],nameAt(n),'Wortschatz',done,56))+
 '<div class="flex title"><h3>学习工具</h3>'+button('prep','德福备考 '+icon('chevron-right'),'link')+'</div><article>'+
 row('stage:0','volume-2','发音课堂','字母 · 口型 · 听辨与跟读')+row('vocab','languages','单词本',L.known.length+' 个练过 · '+L.book.length+' 个收藏')+row('listen:2','audio-lines','影子训练','逐句跟读 · 录音回听')+'</article>'+(due().length?row('review','rotate-ccw',due().length+' 道错题待复习'):'')
}
function route(){
 return '<h1>全部课程</h1><p>先拼读，再学词。每个阶段都可以直接进入。</p><article>'+stages.map((t,i)=>{
 let total=i===0?25:i===6?16:levels[i]-levels[i-1]
 let d=i===0?L.phone.length:i===6?keys(L.checks).length:Array.from({length:total},(_,j)=>passed(j+levels[i-1])).filter(Boolean).length
 return row(i===6?'prep':'stage:'+i,['volume-2','messages-square','house','languages','book-open','pencil-line','clock'][i],t,d+' / '+total+(i===6?' 项训练':' 课'))
 }).join('')+'</article>'
}
function stage(){
 return heading(stages[section],'route')+(section?'<a href="https://www.goethe.de/prj/dfd/de/home.cfm" class="link" target="_blank" rel="noopener">歌德学院 · 补充练习 ↗</a>':'')+'<article>'+(!section?row('abc',L.phone.includes(0)?'circle-check':'volume-2','01　字母表','26 个字母和 Ä Ö Ü ß')+phon.map((r,i)=>row('phone:'+i,L.phone.includes(i+1)?'circle-check':'volume-2',pad(i+2)+'　'+r[0],r[1])).join(''):
 Array.from({length:levels[section]-levels[section-1]},(_,i)=>{
 let n=i+levels[section-1]
 return row('words:'+n,passed(n)?'circle-check':'book-open',pad(i+1)+'　'+nameAt(n),n<24?units[Math.floor(n/4)]:advanced[n-24][4])
 }).join(''))+'</article>'
}
function alphabet(){
 return heading('认识德语字母','stage:0')+'<h2>A bis Z</h2><p>点字母听名称，跟着读两遍。方括号是音标，ː 表示拉长。字母名和它在单词里的读法可能不同。</p><div class="letters">'+letters.map((x,i)=>button('say:a'+i,x+'<small>['+names[i]+']</small>')).join('')+'</div><p>Ä、Ö、Ü 是变音字母。ß 叫 Eszett，在词里读清音 [s]。</p>'+button('finishPhone:0','学完字母，练习长短音','primary')
}
const feedback=()=>verdict?'<article class="feedback">'+verdict+'</article>':''
function phone(){
 let [title,ipa,tip,...pairs]=phon[pi]
 return heading('发音 '+(pi+1)+' / 24','stage:0')+'<h1>'+title+'　<small class="ipa">[ '+ipa+' ]</small></h1><p>'+tip+'</p><article>'+pairs.map((t,i)=>{
 let [w,m]=t.split(':')
 return row('say:p'+pi+'-'+i,'volume-2',w,m,'<small>0.8×</small>')
 }).join('')+'</article>'+studioBox('跟读录音')+'<h3>听辨一下</h3>'+button('say:p'+pi+'-'+sample,icon('ear')+'听一听，选出刚才的词','wide')+pairs.map((t,i)=>button('earCheck:'+i,t.split(':')[0],'option')).join('')+feedback()+(verdict.startsWith('✓')?button('finishPhone:'+(pi+1),pi===23?'进入 A1 单词':'下一节','primary'):'')
}

function openWords(n){
 wi=L.index=n;L.stage=section=levels.findIndex(x=>x>wi);save();go('words')
}
function wordCard(k){
 let [n,j]=k.split('-').map(Number),[w,m]=wordsFor(n)[j]
 return '<article class="word"><div class="flex">'+button('say:w'+k,icon('volume-2')+'<span lang="de">'+w+'</span>','pron')+(w==='ich'?button('slow:w'+k,'[ɪç] · 慢放','link'):'')+button('star:'+k,icon(L.book.includes(k)?'circle-check':'bookmark'),'plain',L.book.includes(k)?'移出收藏':'收藏')+'</div><div class="flex"><span>'+m+'</span>'+dictionary(w)+'</div></article>'
}
function wordView(){
 return heading(nameAt(wi),'stage:'+levels.findIndex(k=>k>wi))+'<h2>先学 5 个词</h2><p>点单词听读音。名词连冠词一起记，点书签加入单词本。</p>'+wordsFor(wi).map((_,j)=>wordCard(wi+'-'+j)).join('')+button('drill','练一练 · 5 题','primary')+button('text','直接进入课文','wide')
}
function vocab(){
 return '<h1>单词本</h1><p>已练过 '+L.known.length+' / 280 个课内词条</p>'+(dueWords().length?button('repeatWords','今天复习 '+dueWords().length+' 个词','primary'):'')+button('words:'+L.index,'学本课单词 · '+nameAt(L.index),'primary')+button('route','按级别选课','wide')+
 '<p>答对后隔 1、3、7、14、30 天复习。答错次日再练。</p><input id="search" placeholder="搜索德语或中文" type="search" aria-label="查词"><div id="results"></div><div class="flex title"><h3>收藏 · '+L.book.length+'</h3>'+button('export','导出 TXT','link')+'</div>'+(L.book.map(wordCard).join('')||'<p>在课程中点书签，随时回到这里复习。</p>')
}
let choices=[]
function newWord(){
 choices=[taskIndex,(taskIndex+1)%5,(taskIndex+3)%5].sort(()=>Math.random()-.5)
 verdict='';go('drill')
}
function drill(){
 let ws=wordsFor(wi)
 return (repeatKeys.length?heading('复习 · 剩余 '+repeatKeys.length+' 词','vocab'):heading('单词练习 '+(taskIndex+1)+' / 5','words'))+'<h2>'+ws[taskIndex][0]+'</h2>'+button('say:w'+wi+'-'+taskIndex,icon('volume-2')+'听发音','wide')+choices.map(j=>button('pickWord:'+j,ws[j][1],'option')).join('')+feedback()+(verdict.startsWith('✓')?button('nextWord',repeatKeys.length?'继续复习':taskIndex===4?'进入课文':'下一个','primary'):'')
}
function draft(k,prompt){
 return '<h3>动笔写一写</h3><p>'+prompt+'</p><textarea data-save="'+k+'" lang="de" placeholder="用德语作答，自动保存在本机">'+esc(L.drafts[k]||'')+'</textarea><small class="wc">'+wc(L.drafts[k]||'')+' 词 · 本机保存</small>'
}
const wc=s=>s.trim()?s.trim().split(/\s+/).length:0
function reading(){
 let [title,,de,zh,rule,claim,truth,prompt]=advanced[wi-24]
 return heading(title,'words')+'<h3>阅读与听记</h3>'+button('say:r'+(wi-24),icon('volume-2')+'听课文','wide')+'<article class="reading" lang="de">'+de+'</article><details><summary>译文与语法</summary><p>'+zh+'</p><b>'+rule+'</b></details><h3>根据原文判断</h3>'+claim+'<div class="segments">'+button('judge:1','符合')+button('judge:0','不符合')+'</div>'+feedback()+draft('r'+wi,prompt)+'<h3>脱稿复述</h3>'+studioBox('录一遍')+button('finishRead','标记学完 · 继续','primary')
}
function prep(){
 return heading('德福备考','route')+'<div class="segments">'+button('format:0','数字化机考',!L.paper?'active':'')+button('format:1','纸笔考试',L.paper?'active':'')+'</div><p>官方考试参考时长（分钟）</p><article class="reading">阅读 '+(L.paper?60:55)+'　听力 40　写作 60　口语 35</article><h3>四组原创专项训练</h3><p>先做短题熟悉任务，建议时间仅供练习。听读可核对答案，写说需自行或请老师评阅。</p><article>'+cases.map((c,i)=>row('exam:'+i,'pencil-line',c[0],c[1]+' · '+[0,1,2,3].filter(j=>L.checks[i+'-'+j]).length+'/4')).join('')+'</article><h3>考前自测</h3><p>在电脑上按正式时限完成官方样题。记录各科表现，写作与口语按目标院校要求找老师评估。本站完成率不能换算德福等级。</p><a class="wide" target="_blank" rel="noopener" href="https://www.testdaf.de/de/teilnehmende/'+(L.paper?'der-papierbasierte-testdaf/vorbereitung-auf-den-papierbasierten-testdaf/':'der-digitale-testdaf/vorbereitung-auf-den-digitalen-testdaf/beispielaufgaben-zum-digitalen-testdaf/')+'">打开官方'+(L.paper?'纸笔模考':'机考样题')+' ↗</a>'
}
function exam(){
 let c=cases[testIndex],k=testIndex+'-'+part
 let graph=c[11].split(',').map(x=>{let [l,v]=x.split(':');return '<small>'+l+'　'+v+'%</small><progress max="100" value="'+v+'"></progress>'}).join('')
 return heading(c[0],'prep')+'<div class="segments">'+['阅读','听力','写作','口语'].map((t,i)=>button('part:'+i,t,i===part?'active':'')).join('')+'</div><div class="flex"><b>'+c[1]+'</b>'+button('time','开始计时','link')+'</div>'+
 [()=>'<article class="reading">'+c[2]+'</article><h3>'+c[3]+'</h3>'+button('judge:1','符合','option')+button('judge:0','不符合','option'),
 ()=>button('say:e'+testIndex,icon('headphones')+'播放录音','wide')+'<h3>'+c[7]+'</h3>'+c.slice(8,11).map((x,i)=>button('judge:'+i,x,'option')).join('')+(verdict?'<details><summary>查看听力原文</summary>'+c[6]+'</details>':''),
 ()=>'<p>'+c[2]+'</p><article class="chart">'+c[12]+graph+'</article>'+draft('e'+k+(L.paper?'p':'d'),c[13]+(L.paper?' 请手写一篇包含图表描述和论证的完整文章，可在此记录提纲。':' 写一篇至少 200 词的议论文。'))+(L.paper?'':draft('s'+k,'另写约 100–150 词，客观概括短文与图表信息。'))+'<details><summary>自查与示例句</summary>有没有标明数据来源、准确比较数值、区分事实与观点？<p>'+c[15]+'</p></details>',
 ()=>'<h3>'+c[14]+'</h3><p>先说明观点，再给理由和实例。练习限时 90 秒，回听检查是否覆盖每个要求。</p>'+studioBox('开始录音')+'<details><summary>展开表达提示</summary>'+c[15]+'</details>'][part]()+feedback()+button('examNext',part===3?'完成自评':'完成并继续','primary')
}
function studioBox(label){
 return '<div id="studio">'+button('capture',icon('mic')+(studio?'停止录音':label),'wide')+(studioUrl?'<audio controls src="'+studioUrl+'"></audio>'+button('forget','清除录音','link'):'')+'<small>仅在本页回听，离开后清除</small></div>'
}
function clearStudio(){
 studioToken++;if(studio?.state==='recording')studio.stop()
 studioStream?.getTracks().forEach(t=>t.stop());studio=null
 if(studioUrl)URL.revokeObjectURL(studioUrl);studioUrl=null
}
async function capture(){
 if(studio){studio.stop();studioStream.getTracks().forEach(t=>t.stop());studio=null;return}
 sound.pause();clearStudio();const token=studioToken
 try{
 const s=await navigator.mediaDevices.getUserMedia({audio:true})
 if(token!==studioToken){s.getTracks().forEach(t=>t.stop());return}
 studioStream=s
 const r=studio=new MediaRecorder(s),parts=[]
 r.ondataavailable=e=>parts.push(e.data)
 r.onstop=()=>{
 if(token!==studioToken)return
 studioUrl=URL.createObjectURL(new Blob(parts,{type:r.mimeType}));$('#studio').outerHTML=studioBox('重新录制')
 }
 r.start();$('#studio').outerHTML=studioBox('')
 }catch{clearStudio();toast('麦克风不可用，仍可开口练习')}
}
const learnViews={home:dashboard,route,stage,abc:alphabet,phone,words:wordView,vocab,drill,reading,prep,exam}
function handleLearning(a,v,n){
 if(a==='capture'){capture();return true}
 if(studio){toast('请先停止录音');return true}
 if(a==='say'||a==='slow'){
 $('#studio audio')?.pause()
 // The synthesized isolated ich drops the final fricative in both lessons.
 const clip=(v==='w0-1'||v==='p11-0')?'ich-natural':v
 play('../voice/'+clip)
 sound.playbackRate=a==='slow'?0.75:page==='phone'?0.8:1
 return true
 }
 if(a==='forget'){clearStudio();$('#studio').outerHTML=studioBox('开始录音');return true}
 if(!['judge','time','earCheck','star','export'].includes(a)){
 clearStudio();clockEnd=0;verdict=''
 }
 switch(a){
 case 'route':case 'vocab':case 'abc':case 'prep':go(a);break
 case 'stage':section=n;go('stage');break
 case 'phone':L.stage=0;save();pi=n;sample=Math.floor(Math.random()*2);go('phone');break
 case 'finishPhone':L.stage=0;
 if(!L.phone.includes(n))L.phone.push(n)
 save();if(n===24)openWords(0);else{pi=n;sample=Math.floor(Math.random()*2);go('phone')}break
 case 'earCheck':verdict=sample===n?'✓ 听对了！再模仿一次。':'再听一遍，注意两者的区别。';render();break
 case 'words':openWords(v===undefined?wi:n);break
 case 'star':L.book=L.book.includes(v)?L.book.filter(k=>k!==v):[v,...L.book];save()
 {let query=$('#search')?.value;render();if(query){$('#search').value=query;$('#search').dispatchEvent(new Event('input',{bubbles:true}))}}break
 case 'export':{
 if(!L.book.length){toast('先收藏几个词');break}
 let url=URL.createObjectURL(new Blob([L.book.map(k=>{let [i,j]=k.split('-');return wordsFor(+i)[j][0].replace(/^(der|die|das) /,'')}).join('\n')],{type:'text/plain;charset=utf-8'}))
 let link=document.createElement('a');link.href=url;link.download='Guten-Tag.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),5000);break}
 case 'repeatWords':repeatKeys=dueWords();[wi,taskIndex]=repeatKeys[0].split('-').map(Number);newWord();break
 case 'drill':repeatKeys=[];taskIndex=0;newWord();break
 case 'pickWord':{
 let k=wi+'-'+taskIndex
 let old=L.schedule[k]
 if(!old||old.date<=today()||n!==taskIndex){
 let rank=n!==taskIndex?-1:Math.min(4,(old?.rank??-1)+1)
 L.schedule[k]={rank,date:today()+[1,3,7,14,30][Math.max(0,rank)]}
 }
 if(n===taskIndex){if(!L.known.includes(k))L.known.push(k);verdict='✓ 正确 · '+wordsFor(wi)[taskIndex].join('　')}
 else{verdict='这个选项对应 '+wordsFor(wi)[n][0]+'，再试试。';L.known=L.known.filter(x=>x!==k)}
 save();render();break}
 case 'nextWord':if(repeatKeys.length){
 repeatKeys.shift()
 if(repeatKeys.length){[wi,taskIndex]=repeatKeys[0].split('-').map(Number);newWord()}
 else go('vocab')
 break}
 if(++taskIndex<5){newWord();break}
 case 'text':if(wi<24)start(wi);else go('reading');break
 case 'judge':{
 let c=cases[testIndex],r=advanced[wi-24],expected=page==='reading'?+r[6]:part===0?+c[4]:[0,1,2,1][testIndex]
 verdict=(expected===n?'✓ 正确。':'再想想。')+(page==='reading'?r[3]:part===0?c[5]:'对照原文找出关键词。')
 render();break}
 case 'finishRead':if(!L.passed.includes(wi))L.passed.push(wi);save();if(wi===55){L.stage=6;save();go('prep')}else openWords(wi+1);break
 case 'format':L.paper=n===1;save();render();break
 case 'exam':testIndex=n;part=0;L.stage=6;save();go('exam');break
 case 'part':part=n;go('exam');break
 case 'time':clockEnd=clockEnd?0:Date.now()+[180,120,3600,90][part]*1000;tick();break
 case 'examNext':
 if(part<2&&!$('.feedback')){toast('请先作答');break}
 L.checks[testIndex+'-'+part]=true;save()
 if(part===3)go('prep');else{part++;go('exam')}break
 default:return false
 }
 return true
}
function tick(){
 if(page!=='exam')return
 let t=Math.ceil((clockEnd-Date.now())/1000)
 if(clockEnd&&t<=0){toast('练习时间到');clockEnd=0}
 $('[data-do=time]').textContent=clockEnd?pad(Math.floor(t/60))+':'+pad(t%60)+' · 停止':'开始计时'
}
setInterval(tick,500)
main.addEventListener('input',e=>{
 let t=e.target,k=t.dataset.save
 if(k){L.drafts[k]=t.value;save();t.nextElementSibling.textContent=wc(t.value)+' 词 · 本机保存'}
 if(t.id==='search'){
 let s=t.value.trim().toLowerCase(),matches=[]
 if(s)for(let i=0;i<56;i++)wordsFor(i).forEach((w,j)=>{if(w.join(' ').toLowerCase().includes(s))matches.push(i+'-'+j)})
 $('#results').innerHTML=s?matches.map(wordCard).join('')||dictionary(t.value.trim()):''
 }
})
window.addEventListener('pagehide',clearStudio)
render()
