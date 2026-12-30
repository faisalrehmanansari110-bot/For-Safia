const originalShow=show, art=el('art'), data=window.gift||{photos:[],tracks:['faisal.mp3'],film:'movie.mp4'},files=new Map()
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function shell(type,html){
stop();page.querySelectorAll('audio,video').forEach(a=>a.pause());book.className=type;el('back').style.visibility='hidden';page.innerHTML=html;if(!book.open)book.showModal();page.scrollTop=0
}
let timer
book.addEventListener('close',()=>{clearTimeout(timer);page.querySelectorAll('audio,video').forEach(a=>a.pause())})
const opening=['Of all the things I could have asked you for, I asked for a like.','Then you asked me one question, and here we are.','Before you open this, Safia, make a little room for us.']
function intro(n=0){
clearTimeout(timer);shell('intro','<div id="scene"><div class="dedication">FOR SAFIA</div><p>'+opening[n]+'</p><button class="primary" id="advance">'+(n===2?'Enter our world':'Next')+'</button><button id="skip">Skip to chapters</button></div>')
el('skip').onclick=()=>show(-1);el('advance').onclick=()=>n===2?show(-1):intro(n+1)
if(n<2&&!paused)timer=setTimeout(()=>intro(n+1),4800)
}
el('open').onclick=()=>intro()
show=function(i){
clearTimeout(timer);book.className='';page.querySelectorAll('audio,video').forEach(a=>a.pause())
if(i<0){
shell('index','<h2>Our chapters</h2><div id="tiles">'+titles.map((t,j)=>'<button><img alt="" src="a'+j+'.webp"><span>'+t+'</span></button>').join('')+'</div>')
el('tiles').querySelectorAll('button').forEach((b,j)=>b.onclick=()=>show(j));return}
originalShow(i);page.scrollTop=0;el('back').style.visibility='visible';art.style.backgroundImage='url(a'+i+'.webp)'
if(!paused)page.animate([{transform:'perspective(1100px) rotateY(-26deg)',transformOrigin:'left',opacity:.2},{transform:'perspective(1100px) rotateY(0)',transformOrigin:'left',opacity:1}],{duration:550,easing:'ease-out'})
const box=el('inside')
if(i===0){el('prev').textContent='Cover';el('prev').onclick=()=>book.close();if(wished){art.style.backgroundImage='url(a11.webp)';if(!paused)for(let j=0;j<35;j++){let f=document.createElement('span');f.textContent='✦';f.style.cssText='position:absolute;top:52%;left:50%;color:#e9a83e;pointer-events:none';book.append(f);f.animate([{transform:'scale(.3)'},{transform:'translate('+((Math.random()-.5)*520)+'px,'+((Math.random()-.5)*470)+'px) rotate(200deg)',opacity:0}],{duration:1350}).onfinish=()=>f.remove()}}}
if(i===4){
let pics=data.photos.length?data.photos:[{src:'a1.webp',caption:'The girl in the reels'},{src:'a4.webp',caption:'Us, five minutes into a conversation'},{src:'a5.webp',caption:'Us, five minutes after an argument'}]
function gallery(n){let p=pics[n];box.innerHTML='<div class="frame">'+(p.video?'<video controls playsinline src="'+p.src+'"></video>':'<img alt="Memory '+(n+1)+'" src="'+p.src+'">')+'<small>'+esc(p.caption)+'</small></div>'+(data.photos.length?'':'<p>'+['A college day for you. The beginning of something for me.','“Do you ask everyone to do this?” I still laugh at how quickly you saw through me.','Somehow, we always find our way back to the conversation.'][n]+'</p>')+(pics.length>1?'<button id="older">Previous</button> '+(n+1)+' / '+pics.length+' <button id="newer">Next</button>':'')
if(pics.length>1){el('older').onclick=()=>gallery((n+pics.length-1)%pics.length);el('newer').onclick=()=>gallery((n+1)%pics.length)}}gallery(0)}
if(i===6){
if(data.tracks.length){box.innerHTML=data.tracks.map((t,j)=>'<p>Voice note '+(j+1)+'</p><audio controls preload="metadata" src="'+t+'"></audio>').join('');box.querySelectorAll('audio').forEach(a=>a.onplay=()=>box.querySelectorAll('audio').forEach(b=>{if(b!==a)b.pause()}))}
let wave=document.createElement('div');wave.className='barline';wave.innerHTML=Array.from({length:43},(_,j)=>'<b style="height:'+(6+Math.abs(Math.sin(j*4)*Math.sin(j*.23))*48)+'px;animation-delay:-'+(j*.13)+'s"></b>').join('');box.prepend(wave);box.addEventListener('playing',()=>wave.classList.add('talk'),true);box.addEventListener('pause',()=>wave.classList.remove('talk'),true)}
if(i===7)box.querySelector('video').src=data.film
if(i===8){
let letter=box.innerHTML
if(data.letter)letter='<div class="letter">'+data.letter.split(/\n+/).map(p=>'<p>'+esc(p)+'</p>').join('')+'</div>'
box.innerHTML='<button class="seal" aria-label="Open love letter"><span>♡</span></button><button class="primary" id="read">Read my letter</button>'
function read(){box.querySelector('.seal').classList.add('unfold');setTimeout(()=>{box.innerHTML=letter;page.scrollTop=0},paused?0:650)}
box.querySelector('.seal').onclick=el('read').onclick=read}
}
