const stages=['Pronunciation','A1 · Everyday basics','A2 · Daily life','B1 · Express yourself','B2 · Campus German','C1 · Academic German','TestDaF · Four skills']
const wordsFor=n=>(n<24?baseWords[n]:advanced[n-24][1]).split(' ').map(t=>t.replaceAll('_',' ').split(':'))
const nameAt=n=>n<24?lessons[n].name:advanced[n-24][0]
const levels=[0,24,32,40,48,56]
const dictionary=w=>'<a class="link" target="_blank" rel="noopener noreferrer" href="https://dictionary.cambridge.org/dictionary/german-english/'+encodeURIComponent(w.replace(/^(der|die|das|sich) /,'').replace(/[!?]/g,''))+'">Dictionary ↗</a>'
db.learn??={phone:[],passed:[],book:[],drafts:{},checks:{},known:[],index:0,stage:0}
const L=db.learn
L.schedule??={}
let repeatKeys=[]
const dueWords=()=>keys(L.schedule).filter(k=>L.schedule[k].date<=today())
let section=0,pi=0,wi=L.index,taskIndex=0,sample=0,verdict='',testIndex=0,part=0,clockEnd=0,studio,studioUrl,studioStream,studioToken=0
const passed=n=>n<24?db.done[n]:L.passed.includes(n)
function banner(a,label,title,sub,count,max){
 return '<section class="hero"><div class="post"><b>'+label+'</b><h2>'+title+'</h2><span>'+sub+'</span></div><div class="foot"><div class="flex"><small>'+icon('book-open')+' Completed</small><b>'+count+' / '+max+'</b></div><progress value="'+count+'" max="'+max+'"></progress>'+button(a,count>=max?'Try again':count?'Resume':'Start'+icon('arrow-right'),'primary')+'</div></section>'
}
function dashboard(){
 let p=L.phone.length,done=Array.from({length:56},(_,n)=>passed(n)).filter(Boolean).length
 let n=L.index,focus=L.stage===0&&p<25,exam=L.stage===6
 let next=Array.from({length:25},(_,i)=>i).find(i=>!L.phone.includes(i))
 return '<header><strong><em></em>Guten Tag</strong>'+button('settings',icon('settings'),'plain','Settings')+'</header><div class="flex intro"><h1>'+(focus?'Start with sounds':exam?'TestDaF practice':'What shall we learn today?')+'</h1>'+button('route','All courses '+icon('chevron-right'),'link')+'</div>'+
 (focus?banner(next?'phone:'+(next-1):'abc','Basics　/　Pronunciation',next?phon[next-1][0]:'The German alphabet',next?'Sound practice':'Letters and sounds',p,25):exam?banner('prep','TestDaF　/　Practice','Academic German','Exam practice',keys(L.checks).length,16):banner('words:'+n,stages[levels.findIndex(k=>k>n)],nameAt(n),'Vocabulary',done,56))+
 '<div class="flex title"><h3>Study tools</h3>'+button('prep','TestDaF prep '+icon('chevron-right'),'link')+'</div><article>'+
 row('stage:0','volume-2','Pronunciation','Letters · Articulation · Listen and repeat')+row('vocab','languages','Vocabulary',L.known.length+' practiced · '+L.book.length+' saved')+row('listen:2','audio-lines','Shadowing','Repeat each line · Record and listen')+'</article>'+(due().length?row('review','rotate-ccw',due().length+' mistakes to review'):'')
}
function route(){
 return '<h1>All courses</h1><p>Start with sounds and move on to words, or jump to any level.</p><article>'+stages.map((t,i)=>{
 let total=i===0?25:i===6?16:levels[i]-levels[i-1]
 let d=i===0?L.phone.length:i===6?keys(L.checks).length:Array.from({length:total},(_,j)=>passed(j+levels[i-1])).filter(Boolean).length
 return row(i===6?'prep':'stage:'+i,['volume-2','messages-square','house','languages','book-open','pencil-line','clock'][i],t,d+' / '+total+(i===6?' exercises':' lessons'))
 }).join('')+'</article>'
}
function stage(){
 return heading(stages[section],'route')+(section?'<a href="https://www.goethe.de/prj/dfd/de/home.cfm" class="link" target="_blank" rel="noopener">Goethe-Institut · Extra practice ↗</a>':'')+'<article>'+(!section?row('abc',L.phone.includes(0)?'circle-check':'volume-2','01　Alphabet','26 letters plus Ä Ö Ü ß')+phon.map((r,i)=>row('phone:'+i,L.phone.includes(i+1)?'circle-check':'volume-2',pad(i+2)+'　'+r[0],r[1])).join(''):
 Array.from({length:levels[section]-levels[section-1]},(_,i)=>{
 let n=i+levels[section-1]
 return row('words:'+n,passed(n)?'circle-check':'book-open',pad(i+1)+'　'+nameAt(n),n<24?units[Math.floor(n/4)]:advanced[n-24][4])
 }).join(''))+'</article>'
}
function alphabet(){
 return heading('The German alphabet','stage:0')+'<h2>A to Z</h2><p>Tap a letter and repeat its name twice. Brackets show pronunciation. ː  marks a long sound. Letters can sound different in words.</p><div class="letters">'+letters.map((x,i)=>button('say:a'+i,x+'<small>['+names[i]+']</small>')).join('')+'</div><p>Ä, Ö, Ü  are umlauts. ß  is called  Eszett and sounds like an unvoiced  [s].</p>'+button('finishPhone:0','Practice long and short vowels','primary')
}
const feedback=()=>verdict?'<article class="feedback">'+verdict+'</article>':''
function phone(){
 let [title,ipa,tip,...pairs]=phon[pi]
 return heading('Pronunciation '+(pi+1)+' / 24','stage:0')+'<h1>'+title+'　<small class="ipa">[ '+ipa+' ]</small></h1><p>'+tip+'</p><article>'+pairs.map((t,i)=>{
 let [w,m]=t.split(':')
 return row('say:p'+pi+'-'+i,'volume-2',w,m,'<small>0.8×</small>')
 }).join('')+'</article>'+studioBox('Record yourself')+'<h3>Sound check</h3>'+button('say:p'+pi+'-'+sample,icon('ear')+'Listen and choose the word','wide')+pairs.map((t,i)=>button('earCheck:'+i,t.split(':')[0],'option')).join('')+feedback()+(verdict.startsWith('✓')?button('finishPhone:'+(pi+1),pi===23?'Start A1 vocabulary':'Next','primary'):'')
}

function openWords(n){
 wi=L.index=n;L.stage=section=levels.findIndex(x=>x>wi);save();go('words')
}
function wordCard(k){
 let [n,j]=k.split('-').map(Number),[w,m]=wordsFor(n)[j]
 return '<article class="word"><div class="flex">'+button('say:w'+k,icon('volume-2')+'<span lang="de">'+w+'</span>','pron')+(w==='ich'?button('slow:w'+k,'[ɪç] · Slow','link'):'')+button('star:'+k,icon(L.book.includes(k)?'circle-check':'bookmark'),'plain',L.book.includes(k)?'Unsave':'Save')+'</div><div class="flex"><span>'+m+'</span>'+dictionary(w)+'</div></article>'
}
function wordView(){
 return heading(nameAt(wi),'stage:'+levels.findIndex(k=>k>wi))+'<h2>Learn 5 words</h2><p>Tap to listen. Learn nouns with their articles. Bookmark words to review later.</p>'+wordsFor(wi).map((_,j)=>wordCard(wi+'-'+j)).join('')+button('drill','Practice · 5 questions','primary')+button('text','Skip to lesson','wide')
}
function vocab(){
 return '<h1>Vocabulary</h1><p>Practiced '+L.known.length+' / 280 course words</p>'+(dueWords().length?button('repeatWords','Due today '+dueWords().length+' words','primary'):'')+button('words:'+L.index,'Study words · '+nameAt(L.index),'primary')+button('route','Browse by level','wide')+
 '<p>After a correct answer, review in  1, 3, 7, 14, 30  days. Try missed words again tomorrow.</p><input id="search" placeholder="Search German or English" type="search" aria-label="Search"><div id="results"></div><div class="flex title"><h3>Saved · '+L.book.length+'</h3>'+button('export','Export TXT','link')+'</div>'+(L.book.map(wordCard).join('')||'<p>Bookmark words in a lesson to review them here.</p>')
}
let choices=[]
function newWord(){
 choices=[taskIndex,(taskIndex+1)%5,(taskIndex+3)%5].sort(()=>Math.random()-.5)
 verdict='';go('drill')
}
function drill(){
 let ws=wordsFor(wi)
 return (repeatKeys.length?heading('Review · Remaining '+repeatKeys.length+' words','vocab'):heading('Word practice '+(taskIndex+1)+' / 5','words'))+'<h2>'+ws[taskIndex][0]+'</h2>'+button('say:w'+wi+'-'+taskIndex,icon('volume-2')+'Listen','wide')+choices.map(j=>button('pickWord:'+j,ws[j][1],'option')).join('')+feedback()+(verdict.startsWith('✓')?button('nextWord',repeatKeys.length?'Continue review':taskIndex===4?'Open lesson':'Next','primary'):'')
}
function draft(k,prompt){
 return '<h3>Writing practice</h3><p>'+prompt+'</p><textarea data-save="'+k+'" lang="de" placeholder="Answer in German. Saved on this device.">'+esc(L.drafts[k]||'')+'</textarea><small class="wc">'+wc(L.drafts[k]||'')+' words · Saved locally</small>'
}
const wc=s=>s.trim()?s.trim().split(/\s+/).length:0
function reading(){
 let [title,,de,zh,rule,claim,truth,prompt]=advanced[wi-24]
 return heading(title,'words')+'<h3>Read and take notes</h3>'+button('say:r'+(wi-24),icon('volume-2')+'Listen to passage','wide')+'<article class="reading" lang="de">'+de+'</article><details><summary>Translation and grammar</summary><p>'+zh+'</p><b>'+rule+'</b></details><h3>True or false according to the text?</h3>'+claim+'<div class="segments">'+button('judge:1','True')+button('judge:0','False')+'</div>'+feedback()+draft('r'+wi,prompt)+'<h3>Retell from memory</h3>'+studioBox('Record')+button('finishRead','Mark complete · Continue','primary')
}
function prep(){
 return heading('TestDaF prep','route')+'<div class="segments">'+button('format:0','Digital',!L.paper?'active':'')+button('format:1','Paper',L.paper?'active':'')+'</div><p>Official exam times (minutes)</p><article class="reading">Reading '+(L.paper?60:55)+'　Listening 40　Writing 60　Speaking 35</article><h3>Four practice sets</h3><p>Try these short tasks at your own pace. Check reading and listening answers here. Review writing and speaking yourself or with a teacher.</p><article>'+cases.map((c,i)=>row('exam:'+i,'pencil-line',c[0],c[1]+' · '+[0,1,2,3].filter(j=>L.checks[i+'-'+j]).length+'/4')).join('')+'</article><h3>Readiness check</h3><p>Try official samples under exam conditions. Track each skill and ask a teacher to assess writing and speaking against your university’s requirements. Completion here does not predict your TestDaF score.</p><a class="wide" target="_blank" rel="noopener" href="https://www.testdaf.de/de/teilnehmende/'+(L.paper?'der-papierbasierte-testdaf/vorbereitung-auf-den-papierbasierten-testdaf/':'der-digitale-testdaf/vorbereitung-auf-den-digitalen-testdaf/beispielaufgaben-zum-digitalen-testdaf/')+'">Open official '+(L.paper?'paper exam':'digital sample')+' ↗</a>'
}
function exam(){
 let c=cases[testIndex],k=testIndex+'-'+part
 let graph=c[11].split(',').map(x=>{let [l,v]=x.split(':');return '<small>'+l+'　'+v+'%</small><progress max="100" value="'+v+'"></progress>'}).join('')
 return heading(c[0],'prep')+'<div class="segments">'+['Reading','Listening','Writing','Speaking'].map((t,i)=>button('part:'+i,t,i===part?'active':'')).join('')+'</div><div class="flex"><b>'+c[1]+'</b>'+button('time','Start timer','link')+'</div>'+
 [()=>'<article class="reading">'+c[2]+'</article><h3>'+c[3]+'</h3>'+button('judge:1','True','option')+button('judge:0','False','option'),
 ()=>button('say:e'+testIndex,icon('headphones')+'Play audio','wide')+'<h3>'+c[7]+'</h3>'+c.slice(8,11).map((x,i)=>button('judge:'+i,x,'option')).join('')+(verdict?'<details><summary>Show transcript</summary>'+c[6]+'</details>':''),
 ()=>'<p>'+c[2]+'</p><article class="chart">'+c[12]+graph+'</article>'+draft('e'+k+(L.paper?'p':'d'),c[13]+(L.paper?' Handwrite an essay describing the chart and developing an argument. Use this space for notes.':' Write an argument of at least  200  words.'))+(L.paper?'':draft('s'+k,'Then write about  100–150  words objectively summarizing the passage and chart.'))+'<details><summary>Checklist and example</summary>Did you cite the source, compare figures accurately and separate facts from opinions?<p>'+c[15]+'</p></details>',
 ()=>'<h3>'+c[14]+'</h3><p>State your view and support it with reasons and examples. Speak for  90  seconds, then listen back and check each requirement.</p>'+studioBox('Record')+'<details><summary>Show speaking tips</summary>'+c[15]+'</details>'][part]()+feedback()+button('examNext',part===3?'Finish self-assessment':'Finish and continue','primary')
}
function studioBox(label){
 return '<div id="studio">'+button('capture',icon('mic')+(studio?'Stop recording':label),'wide')+(studioUrl?'<audio controls src="'+studioUrl+'"></audio>'+button('forget','Delete recording','link'):'')+'<small>Audio is deleted when you leave this page.</small></div>'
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
 studioUrl=URL.createObjectURL(new Blob(parts,{type:r.mimeType}));$('#studio').outerHTML=studioBox('Record again')
 }
 r.start();$('#studio').outerHTML=studioBox('')
 }catch{clearStudio();toast('Microphone unavailable. You can still practice aloud.')}
}
const learnViews={home:dashboard,route,stage,abc:alphabet,phone,words:wordView,vocab,drill,reading,prep,exam}
function handleLearning(a,v,n){
 if(a==='capture'){capture();return true}
 if(studio){toast('Stop recording first');return true}
 if(a==='say'||a==='slow'){
 $('#studio audio')?.pause()
 // The synthesized isolated ich drops the final fricative in both lessons.
 const clip=(v==='w0-1'||v==='p11-0')?'ich-natural':v
 play('../voice/'+clip)
 sound.playbackRate=a==='slow'?0.75:page==='phone'?0.8:1
 return true
 }
 if(a==='forget'){clearStudio();$('#studio').outerHTML=studioBox('Record');return true}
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
 case 'earCheck':verdict=sample===n?'✓ Correct! Repeat it once more.':'Listen again for the difference.';render();break
 case 'words':openWords(v===undefined?wi:n);break
 case 'star':L.book=L.book.includes(v)?L.book.filter(k=>k!==v):[v,...L.book];save()
 {let query=$('#search')?.value;render();if(query){$('#search').value=query;$('#search').dispatchEvent(new Event('input',{bubbles:true}))}}break
 case 'export':{
 if(!L.book.length){toast('Save some words first');break}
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
 if(n===taskIndex){if(!L.known.includes(k))L.known.push(k);verdict='✓ Correct · '+wordsFor(wi)[taskIndex].join('　')}
 else{verdict='You chose  '+wordsFor(wi)[n][0]+'. Try again.';L.known=L.known.filter(x=>x!==k)}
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
 verdict=(expected===n?'✓ Correct. ':'Try again. ')+(page==='reading'?r[3]:part===0?c[5]:'Look for key words in the text.')
 render();break}
 case 'finishRead':if(!L.passed.includes(wi))L.passed.push(wi);save();if(wi===55){L.stage=6;save();go('prep')}else openWords(wi+1);break
 case 'format':L.paper=n===1;save();render();break
 case 'exam':testIndex=n;part=0;L.stage=6;save();go('exam');break
 case 'part':part=n;go('exam');break
 case 'time':clockEnd=clockEnd?0:Date.now()+[180,120,3600,90][part]*1000;tick();break
 case 'examNext':
 if(part<2&&!$('.feedback')){toast('Answer first');break}
 L.checks[testIndex+'-'+part]=true;save()
 if(part===3)go('prep');else{part++;go('exam')}break
 default:return false
 }
 return true
}
function tick(){
 if(page!=='exam')return
 let t=Math.ceil((clockEnd-Date.now())/1000)
 if(clockEnd&&t<=0){toast('Time is up');clockEnd=0}
 $('[data-do=time]').textContent=clockEnd?pad(Math.floor(t/60))+':'+pad(t%60)+' · Stop':'Start timer'
}
setInterval(tick,500)
main.addEventListener('input',e=>{
 let t=e.target,k=t.dataset.save
 if(k){L.drafts[k]=t.value;save();t.nextElementSibling.textContent=wc(t.value)+' words · Saved locally'}
 if(t.id==='search'){
 let s=t.value.trim().toLowerCase(),matches=[]
 if(s)for(let i=0;i<56;i++)wordsFor(i).forEach((w,j)=>{if(w.join(' ').toLowerCase().includes(s))matches.push(i+'-'+j)})
 $('#results').innerHTML=s?matches.map(wordCard).join('')||dictionary(t.value.trim()):''
 }
})
window.addEventListener('pagehide',clearStudio)
render()
