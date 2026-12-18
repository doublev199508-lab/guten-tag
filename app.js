const main=document.querySelector('main'),sound=document.querySelector('audio'),dialog=document.querySelector('dialog')
const $=s=>document.querySelector(s), icon=n=>icons[n]||'', pad=n=>String(n).padStart(2,'0')
const button=(action,label,cls='',title='')=>'<button class="'+cls+'" data-do="'+action+'" '+(title?'aria-label="'+title+'"':'')+'>'+label+'</button>'
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const row=(action,i,title,sub='',end=icon('chevron-right'))=>button(action,'<span class="tile">'+icon(i)+'</span><span class="grow">'+title+'<small>'+sub+'</small></span>'+end,'row')
const keys=o=>Object.keys(o), unitIcons=['messages-square','clock','coffee','house','map-pin','calendar-days']
let db={theme:'auto',lesson:0,done:{},wrong:{},saved:[],progress:{},rates:[1,1,0.85],queue:[],position:{},...JSON.parse(localStorage.getItem('guten-v1')||'{}')}
function save(){try{localStorage.setItem('guten-v1',JSON.stringify(db))}catch{toast('存储空间不足，进度仅本次有效')}}
function theme(){document.documentElement.dataset.theme=db.theme;save()}
function toast(msg){$('.toast')?.remove();let t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.append(t);setTimeout(()=>t.remove(),2600)}
theme()
let page='home',id=db.lesson,mode=0,line=0,shown=false,translated=false,loop=1,round=0,waiting=false,timer,sleepTimer,until,from='home',review=false,q,answer='',checked=false,words=[],recording,recordUrl,stream,request=0,hold,queueReturn
const lesson=()=>lessons[id], code=()=>id+'-'+line, track=()=>id>=24?'s'+(id-24):id
const heading=(title,back='home',right='')=>'<header>'+button(back,icon('chevron-left'),'plain','返回')+'<b>'+title+'</b>'+(right||'<i></i>')+'</header>'
const today=()=>{let d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
const due=()=>keys(db.wrong).filter(k=>db.wrong[k].day<=today())
function nav(){
 return '<nav>'+[['home','house','今天'],['route','book-open','课程'],['vocab','languages','单词'],['listen','headphones','听力'],['review','rotate-ccw','复习']].map(([a,i,t])=>button(a,icon(i)+t,page===a?'active':'')).join('')+'</nav>'
}
function home(){
 let n=db.lesson,p=db.progress[n]||0,l=lessons[n],count=keys(db.done).length
 return '<header><strong><em></em>Guten Tag</strong>'+button('settings',icon('settings'),'plain','设置')+'</header>'+
 '<div class="flex intro"><h1>今天学什么？</h1><span class="tag">A1 · 入门</span></div>'+
 '<section class="hero"><div class="post"><b>第 '+pad(n+1)+' 课　/　'+units[Math.floor(n/4)]+'</b><h2>'+l.name+'</h2><span lang="de">'+['Wie heißt du?','Woher kommst du?','Wo wohnst du?','Hallo, Leo!','Deine Nummer','Was kostet das?','Wie spät ist es?','Um drei Uhr','Einen Kaffee, bitte.','Apfelkuchen','Zum Mitnehmen?','Zahlen, bitte.','Meine Familie','Meine Wohnung','Guten Morgen!','Feierabend','Der Bahnhof','Wo ist das?','Nach Köln','Umsteigen','Ins Kino?','Das Wetter','Leider nicht!','Ein Picknick'][n]+'</span></div><div class="foot">'+
 '<div class="flex"><small>'+icon('clock')+'约 10 分钟　·　6 道练习</small><b>'+p+' / 6</b></div><progress value="'+p+'" max="6"></progress>'+
 button('start:'+n,(p?'继续学习':db.done[n]?'再学一遍':'开始学习')+icon('arrow-right'),'primary')+'</div></section>'+
 '<div class="flex title"><h3>专项训练</h3>'+button('catalog','全部课程 '+count+'/24 '+icon('chevron-right'),'link')+'</div>'+
 '<article>'+row('listen:0','ear','逐句精听','反复听，听懂每一句')+row('listen:1','headphones','日常泛听','连续播放，培养语感')+row('listen:2','audio-lines','影子训练','紧跟原声，录音对比')+'</article>'+
 (due().length?row('review','rotate-ccw',due().length+' 道错题待复习'):'')
}
function catalog(pick=false){
 return heading(pick?'选择听力材料':'全部课程',pick?'listen':'home')+units.map((u,j)=>'<h3>'+pad(j+1)+'　'+u+'</h3><article>'+lessons.slice(j*4,j*4+4).map((l,i)=>{
 let n=j*4+i
 return row((pick?'pick:':'start:')+n,db.done[n]?'circle-check':unitIcons[j],l.name,l.de[0])
 }).join('')+(pick&&mode===1?row('pick:'+(24+j),'headphones','单元泛听 · '+stories[j][1],stories[j][0]):'')+'</article>').join('')
}
function settings(){
 return heading('设置')+'<h3>外观</h3><article>'+['跟随系统','浅色','深色'].map((t,i)=>row('theme:'+i,['monitor','sun','moon'][i],t,'',db.theme===['auto','light','dark'][i]?icon('check'):' ')).join('')+'</article><h3>学习记录</h3><p>仅保存在当前浏览器。清除浏览器数据会丢失进度。录音仅在本页回听，离开训练后清除。</p>'+button('reset','重置学习记录','danger')+'<h3>音频</h3><p>单词 ich 的真人录音来自 <a href="https://commons.wikimedia.org/wiki/File:De-ich.ogg" target="_blank" rel="noopener">joni · Wikimedia Commons</a>，已增强词尾、添加留白并转为 MP3，沿用 <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a> 许可。</p><p>其余德语合成示范 · Piper / Thorsten（CC0）。建议佩戴耳机练习。</p>'
}
function lessonView(){
 return heading('第 '+pad(id+1)+' 课','words')+'<h1>'+lesson().name+'</h1><p>先读对话，再点句子听发音。</p>'+button('demo',icon('volume-2')+'播放整段','wide')+'<article>'+lesson().de.map((s,i)=>row('clip:'+i,'volume-2',s,lesson().zh[i])).join('')+'</article><h3>语法一点通</h3><p>'+grammar[id]+'</p>'+button('train','用这段做精听','wide')+button('quiz','开始 6 道练习 '+icon('arrow-right'),'primary')
}
function render(reset=false){
 main.innerHTML=(learnViews[page]||({home,settings,catalog,materials:()=>catalog(true),lesson:lessonView,quiz:quizView,listen:listenView,review:reviewView,summary,queue:queueView}[page]))()+(['home','listen','review','route','vocab'].includes(page)?nav():'')
 if(reset)window.scrollTo(0,0)
 if(page==='listen')sync()
}
function go(p){stop();page=p;render(true)}
function start(n){
 id=db.lesson=n;save();review=false
 if(db.progress[n])begin();else go('lesson')
}
const clean=s=>s.replace(/[.,!?]/g,'').trim().toLowerCase()
function questions(n){
 let {de,zh}=lessons[n]
 if(!n)return [
 [0,'第一个人叫什么？','Mia',['Ben','Lea'],'听 heiße 后面的名字。'],
 [1,'她想知道什么？','姓名',['年龄','住址'],'Wie heißt du? 是在问名字。'],
 [1,'哪句话能直接回答？',de[2],['Hallo!','Und du?'],'Ich heiße … 用来介绍自己的名字。'],
 [1,'拼出问名字的句子',de[1],null,'疑问词 Wie 后面是动词 heißt。'],
 [0,'Ich ___ Mia.','heiße',['heißt','heißen'],'ich 搭配 heiße，du 搭配 heißt。'],
 [3,'听写缺词 · ___ mich, Ben!','Freut',null,'Freut mich! 是初次见面的常用回应。']]
 let ans=de[2].split(' ').sort((a,b)=>b.length-a.length)[0].replace(/[.,!?]/g,'')
 return [[0,'听原声，选出中文意思',zh[0],zh.slice(1,3)],[1,'听原声，选出对应句子',de[1],[de[0],de[3]]],[2,'听原声，选出中文意思',zh[2],[zh[0],zh[3]]],[3,'拼句 · '+zh[3],de[3],null],[1,'选出对应德语 · '+zh[1],de[1],[de[2],de[3]]],[2,'听写缺词 · '+de[2].replace(ans,'___'),ans,null]]
}
let task,options
function begin(k){
 stop();review=!!k
 if(k)[id,q]=k.split('-').map(Number);else q=db.progress[id]||0
 task=questions(id)[q];answer='';words=[];checked=false
 options=q===3?task[2].replace(/[.!?]$/,'').split(' '):[task[2],...(task[3]||[])]
 for(let i=options.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]]}
 if(q===3&&clean(options.join(' '))===clean(task[2]))options.reverse()
 page='quiz';render(true)
}
const correct=()=>clean(answer)===clean(task[2])
function quizView(){
 let [i,title,ans,choices,note]=task
 return heading(review?'错题复习':lesson().name,review?'review':'home','<b>'+(q+1)+' / 6</b>')+'<progress value="'+(q+1)+'" max="6"></progress><h2>'+title+'</h2>'+button('clip:'+i,icon('volume-2')+'播放原声','wide')+
 (q===5?'<input autocomplete="off" autocapitalize="off" placeholder="输入德语单词" value="'+esc(answer)+'" '+(checked?'disabled':'')+'><div class="segments">'+[...'äöüß'].map((s,i)=>button('letter:'+i,s)).join('')+'</div>':
 q===3?'<div class="sentence">'+(esc(answer)||'依次点选下方单词')+'</div>'+options.map((s,j)=>words.includes(j)?'':button('word:'+j,s,'chip')).join('')+button('undo','撤回','link'):
 options.map((s,j)=>button('answer:'+j,s,'option '+(answer===s?'selected':''))).join(''))+
 (checked?'<article class="feedback"><b class="'+(correct()?'':'bad')+'">'+(correct()?'回答正确':'正确答案 · '+ans)+'</b><p>'+lesson().de[i]+'<br>'+lesson().zh[i]+'</p>'+(note||'')+'</article>'+button('next',review?'返回复习':q===5?'查看小结':'下一题','primary'):
 '<button class="primary" data-do="check" '+(!answer.trim()||q===3&&words.length<options.length?'disabled':'')+'>检查</button>')
}
function grade(){
 if(checked||!answer.trim())return
 checked=true
 let k=id+'-'+q,w=db.wrong[k]
 if(!correct())db.wrong[k]={day:today()+1,level:0}
 else if(review&&w){
 if(w.day<=today())w.level++
 if(w.level>=3)delete db.wrong[k];else w.day=today()+[1,3,7][w.level]
 }
 if(!review){
 db.score??={};db.score[id]??={}
 db.score[id][q]??=correct()
 }
 save();render();$('.feedback').scrollIntoView({block:'nearest'})
}
function summary(){
 let score=Object.values(db.score[id]).filter(Boolean).length
 return heading('本课小结')+'<h1>Gut gemacht!</h1><h3>'+lesson().name+' · 首答正确 '+score+' / 6</h3><p>试着关掉字幕，紧跟着原声说一遍。</p>'+button('shadow','开始影子训练','primary')+button('review','查看错题','wide')+button('home','回到今天','wide')
}
function reviewView(){
 return '<h1>复习</h1><h3>错题 · '+keys(db.wrong).length+'</h3><article>'+(keys(db.wrong).sort((a,b)=>db.wrong[a].day-db.wrong[b].day).map(k=>{
 let [n,i]=k.split('-').map(Number)
 return row('redo:'+k,'pencil-line',lessons[n].name+' · 第 '+(i+1)+' 题',due().includes(k)?'今天复习':(db.wrong[k].day-today())+' 天后复习')
 }).join('')||row('home','circle-check','还没有错题','去今天的课程练一练'))+'</article><h3>收藏的难句 · '+db.saved.length+'</h3><article>'+(db.saved.map(k=>{let [n,i]=k.split('-');return row('saved:'+k,'bookmark',lessons[n].de[i],lessons[n].zh[i])}).join('')||row('listen:0','ear','去精听收藏难句'))+'</article>'
}
const titleOf=n=>n<24?lessons[n].name:stories[n-24][1]
const list=()=>db.queue.length?db.queue:[...Array(24).keys()]
function queueView(){
 return heading('播放队列','listen')+'<p>默认按课程顺序连播。添加材料后只播放自选队列。</p>'+button('clear','恢复默认顺序','wide')+
 db.queue.map((n,i)=>'<div class="flex">'+titleOf(n)+button('up:'+i,'上移','link')+button('remove:'+i,'移除','link')+'</div>').join('')+'<h3>添加材料</h3>'+Array.from({length:30},(_,i)=>db.queue.includes(i)?'':row('add:'+i,'list-music',titleOf(i),i>=24?'单元泛听':'第 '+(i+1)+' 课','＋')).join('')
}
const single=()=>!mode||mode===2&&waiting
function listenView(){
 let long=id>=24,s=long?stories[id-24]:null
 return '<header><h1>听力</h1>'+button('materials','选材料 '+icon('chevron-right'),'link')+'</header>'+
 '<div class="segments">'+['精听','泛听','影子训练'].map((s,i)=>button('mode:'+i,s,mode===i?'active':'')).join('')+'</div>'+
 '<div class="flex title"><h3>'+titleOf(id)+'</h3><small>合成示范 · '+(long?'单元长听':'第 '+pad(id+1)+' 课')+'</small></div>'+
 (mode===2?button('wait',waiting?'停顿跟读 · 切换为连续跟说':'连续跟说 · 切换为停顿跟读','link'):'')+
 '<article class="player"><div class="script">'+(long?(shown?s[2]:'先听一遍，试着抓住关键词。')+(translated?'<p>'+s[3]+'</p>':''):'<small id="num"></small><h2 lang="de" id="de"></h2><p id="zh"></p>')+'</div>'+
 '<div class="flex">'+button('show',shown?'隐藏原文':'看原文','link')+button('translate',translated?'隐藏中文':'看中文','link')+(!long?button('mark',icon('bookmark')+'<span id="mark"></span>','link'):'')+'</div>'+
 '<input aria-label="播放进度" type="range" min="0" max="1000" value="0"><div class="flex"><small id="elapsed"></small>'+button('rate',db.rates[mode]+'×','link')+'</div>'+
 '<div class="transport">'+button('prev',icon('chevron-left'),'plain','上一句或上一段')+button('play',icon('play'),'round','播放')+button('forward',icon('chevron-right'),'plain','下一句或下一段')+'</div></article>'+
 (!mode?'<div class="flex">'+button('loop','循环 '+(loop===Infinity?'无限':loop)+' 次','link')+button(queueReturn?'return':'mode:2',queueReturn?'返回泛听':'去跟说','link')+'</div>':
 mode===1?'<div class="flex">'+button('queue',icon('list-music')+'队列','link')+button('rewind','退 10 秒','link')+button('sleep',until?'取消定时':'定时','link')+button('repeat',db.repeat?'单段':'连播','link')+'</div>'+(!long?button('detail','精听当前句','wide'):''):
 '<p>'+(waiting?'每句后留出时间，听完再说。':'晚一两个词开口，紧跟原声。建议戴耳机。')+'</p>'+button('record',icon('mic')+(recording?'停止并回听':'录音练习'),recording?'primary':'wide')+
 (recordUrl?'<div class="flex">'+button('mine','听自己','link')+button('original','听原声','link')+button('delete','删除录音','link')+'</div>':''))
}
let source='',myVoice=new Audio(),lastSave=0
function stop(){
 clearTimeout(timer);timer=null;clearTimeout(hold);request++;sound.pause();myVoice.pause()
 if(recording)finish()
 source='';sound.removeAttribute('src');sound.load()
}
function discard(){myVoice.pause();if(recordUrl)URL.revokeObjectURL(recordUrl);recordUrl=null}
function file(){return single()?code():String(track())}
function play(name=file(),at=0){
 clearTimeout(timer);myVoice.pause();source=String(name)
 sound.src='audio/'+source+'.mp3'
 sound.playbackRate=page==='listen'?db.rates[mode]:1
 sound.currentTime=at
 sound.play().catch(e=>{if(e.name!=='AbortError'){toast('未能播放，请检查网络后重试');if(recording)finish()}})
}
function sync(){
 if(page!=='listen'||!$('#elapsed'))return
 let active=source===file(),t=active?sound.currentTime:mode===1?db.position[id]||0:0
 let dur=active&&sound.duration||(!single()&&id<24?times[id][4]:single()?times[id][line+1]-times[id][line]:0)
 if(!single()&&id<24)line=Math.max(0,Math.min(3,times[id].filter(x=>x<=t).length-1))
 if(id<24){
 $('#num').textContent='句子 '+pad(line+1)+' / 04'
 $('#de').textContent=shown?lesson().de[line]:'先听，再看原文'
 $('#zh').textContent=translated?lesson().zh[line]:''
 $('#mark').textContent=db.saved.includes(code())?'已收藏':'收藏'
 }
 const fmt=x=>Math.floor(x/60)+':'+pad(Math.floor(x%60))
 $('#elapsed').textContent=fmt(t)+' / '+(dur?fmt(dur):'--:--')
 $('input[type=range]').value=dur?t/dur*1000:0
 let b=$('.round'),state=sound.paused&&!timer?'play':'pause'
 if(b.dataset.state!==state){b.innerHTML=icon(state);b.dataset.state=state;b.setAttribute('aria-label',state==='play'?'播放':'暂停')}
}
sound.ontimeupdate=()=>{
 if(page==='listen'&&source===file()&&source){
 if(mode===1){db.position[id]=sound.currentTime;if(Date.now()-lastSave>4000){lastSave=Date.now();save()}}
 sync()
 }
}
sound.onplay=sound.onpause=sound.onloadedmetadata=()=>{if(page==='listen')sync()}
function step(d,auto=false){
 clearTimeout(timer);timer=null
 if(single()){line=(line+d+4)%4;if(!mode){shown=translated=false}}
 else{
 let arr=mode===1?list():lessons.map((_,i)=>i),j=arr.indexOf(id)+d
 if(auto&&j>=arr.length){toast('队列已播完');sync();return}
 id=arr[(j+arr.length)%arr.length];line=0
 if(mode===1){db.last=id;db.position[id]=0;save()}
 }
 round=0;play();render()
}
sound.onended=()=>{
 if(page!=='listen')return
 if(!mode&&++round<loop){timer=setTimeout(()=>{timer=null;play()},450);return}
 if(mode===1){db.position[id]=0;save();if(db.repeat)play();else step(1,true);return}
 if(mode===2&&waiting&&line<3){timer=setTimeout(()=>step(1),Math.max(2000,sound.duration*1000/db.rates[2]));sync();return}
 if(recording)hold=setTimeout(finish,2000)
 sync()
}
async function record(){
 if(recording){finish();return}
 stop();let token=request
 try{
 let s=await navigator.mediaDevices.getUserMedia({audio:true})
 if(token!==request){s.getTracks().forEach(t=>t.stop());return}
 stream=s;let r=new MediaRecorder(s),chunks=[]
 discard();recording=r;line=0
 r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 r.onstop=()=>{
 if(page!=='listen'||token!==request||!chunks.length)return
 recordUrl=URL.createObjectURL(new Blob(chunks,{type:r.mimeType}));myVoice.src=recordUrl;render()
 }
 render()
 for(let n=3;n;n--){if(!recording||token!==request)return;toast('准备录音 · '+n);await new Promise(res=>setTimeout(res,1000))}
 if(recording&&token===request){r.start();play();toast('录音中')}
 }catch{stream?.getTracks().forEach(t=>t.stop());recording=null;render();toast('麦克风不可用，仍可播放并跟说')}
}
function finish(){
 clearTimeout(timer);timer=null;clearTimeout(hold);sound.pause()
 if(recording?.state==='recording')recording.stop()
 stream?.getTracks().forEach(t=>t.stop());recording=null
 if(page==='listen')render()
}
function listen(m,n,l=0){
 stop();discard();timer=null;line=l;mode=m;id=n>=24&&m!==1?(n-24)*4:n
 shown=m===2;translated=false;round=0;page='listen'
 if(m===1){db.last=id;save()}
 render(true)
}
main.oninput=e=>{
 if(page==='quiz'){answer=e.target.value;$('[data-do=check]').disabled=!answer.trim()}
 else if(e.target.type==='range'){
 let d=sound.duration||(id<24?times[id][4]:0)
 if(d){if(!source)play(file(),(single()?times[id][line+1]-times[id][line]:d)*e.target.value/1000);else sound.currentTime=d*e.target.value/1000}
 }
}
function modal(html){dialog.innerHTML=html+button('close','取消','wide');dialog.showModal()}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-do]');if(!b)return
 let [a,v]=b.dataset.do.split(':'),n=Number(v)
 if(recording&&!['record','show','translate','mark'].includes(a)){toast('请先停止录音');return}
 if(page==='listen'&&recordUrl&&['route','vocab','home','review','mode','pick','materials','listen','wait'].includes(a)){
 if(!confirm('离开训练会清除本次录音，继续吗？'))return
 discard()
 }
 if(checked&&page==='quiz'&&['answer','letter','word','undo','check'].includes(a))return
 if(handleLearning(a,v,n))return
 switch(a){
 case 'home':case 'settings':case 'review':case 'catalog':case 'queue':case 'materials':go(a);break
 case 'theme':db.theme=['auto','light','dark'][n];theme();render();break
 case 'reset':if(confirm('清除本机全部课程进度、错题和收藏？')){localStorage.removeItem('guten-v1');location.reload()}break
 case 'start':openWords(n);break
 case 'demo':play(id);break
 case 'clip':play(id+'-'+n);break
 case 'quiz':begin();break
 case 'answer':answer=options[n];render();break
 case 'word':words.push(n);answer=words.map(j=>options[j]).join(' ');render();break
 case 'undo':words.pop();answer=words.map(j=>options[j]).join(' ');render();break
 case 'letter':{let t=$('input');t.setRangeText('äöüß'[n],t.selectionStart,t.selectionEnd,'end');t.focus();t.dispatchEvent(new Event('input',{bubbles:true}));break}
 case 'check':grade();break
 case 'next':
 if(review){go('review');break}
 db.progress[id]=(q+1)%6
 if(q===5){db.done[id]=true;L.index=id+1;L.stage=id===23?2:1;db.lesson=(id+1)%24;save();go('summary')}
 else{save();begin()}break
 case 'redo':begin(v);break
 case 'saved':{let [j,l]=v.split('-').map(Number);listen(0,j,l);shown=true;render();break}
 case 'train':queueReturn=false;listen(0,id);break
 case 'shadow':listen(2,id);break
 case 'listen':if(v===undefined&&page==='listen')break
 if(page==='queue'||page==='materials'){go('listen');break}
 queueReturn=false;listen(n||0,n===1?db.last??list()[0]:db.lesson);break
 case 'mode':if(mode!==n){queueReturn=false;listen(n,id,line)}break
 case 'pick':queueReturn=false;listen(mode,n);break
 case 'show':shown=!shown;render();break
 case 'translate':translated=!translated;render();break
 case 'mark':db.saved=db.saved.includes(code())?db.saved.filter(x=>x!==code()):[...db.saved,code()];save();sync();break
 case 'detail':queueReturn=true;listen(0,id,line);break
 case 'return':queueReturn=false;listen(1,id);break
 case 'loop':loop=loop===1?3:loop===3?Infinity:1;round=0;render();break
 case 'wait':waiting=!waiting;listen(2,id);break
 case 'play':
 if(timer){clearTimeout(timer);timer=null;sync();break}
 if(!sound.paused)sound.pause()
 else if(source===file()&&!sound.ended&&!sound.error){myVoice.pause();sound.play().catch(()=>toast('请重试'))}
 else{round=0;play(file(),mode===1?db.position[id]||0:0)}break
 case 'prev':case 'forward':step(a==='prev'?-1:1);break
 case 'rewind':sound.currentTime=Math.max(0,sound.currentTime-10);break
 case 'rate':db.rates[mode]=({1:0.75,0.75:0.85,0.85:1})[db.rates[mode]];sound.playbackRate=db.rates[mode];save();render();break
 case 'repeat':db.repeat=!db.repeat;save();render();break
 case 'sleep':
 if(until){clearTimeout(sleepTimer);until=null;render()}
 else modal('<h3>定时停止</h3>'+[5,10,20].map(m=>button('minutes:'+m,m+' 分钟','wide')).join(''));break
 case 'minutes':dialog.close();until=true;sleepTimer=setTimeout(()=>{until=null;if(page==='listen'&&mode===1){sound.pause();render()}},n*60000);render();toast(n+' 分钟后停止');break
 case 'close':dialog.close();break
 case 'clear':case 'add':case 'up':case 'remove':
 if(a==='clear')db.queue=[]
 if(a==='add')db.queue.push(n)
 if(a==='up'&&n>0)db.queue.splice(n-1,0,...db.queue.splice(n,1))
 if(a==='remove')db.queue.splice(n,1)
 if(!list().includes(id))id=list()[0]
 db.last=id;save();render();break
 case 'record':record();break
 case 'mine':sound.pause();myVoice.currentTime=0;myVoice.play();break
 case 'original':play();break
 case 'delete':discard();render();break
 }
})
window.addEventListener('pagehide',()=>{save();stop();discard()})
