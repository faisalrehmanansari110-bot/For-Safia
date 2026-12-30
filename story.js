const render=show
let tasks=[],step=0
function resetStory(){clearTimeout(timer);tasks.forEach(clearTimeout);tasks=[];stop();page.querySelectorAll('audio,video').forEach(m=>{m.onended=null;m.pause()})}
function later(fn,delay){tasks.push(setTimeout(fn,delay))}
book.addEventListener('close',resetStory)
el('home').disabled=true
el('home').style.opacity=1
el('menu').disabled=true
el('open').onclick=()=>{wished=false;startIntro(0)}
function startIntro(n){
resetStory()
if(n===3)return show(0)
shell('intro','<div id="scene"><div class="dedication">FOR SAFIA</div><p>'+opening[n]+'</p><div class="intro-nav"><button id="introPrev">'+(n?'Previous':'Back to cover')+'</button><button class="primary" id="go">Next</button></div></div>')
el('introPrev').onclick=()=>n?startIntro(n-1):book.close()
el('go').onclick=()=>startIntro(n+1)
later(()=>startIntro(n+1),4900)
}
show=function(i){
resetStory()
if(i<0)i=0
step=0
render(i)
const box=el('inside'),next=el('next')
const prev=el('prev')
prev.textContent=i===0?'Back to cover':'Previous'
prev.onclick=()=>i===0?book.close():show(i-1)
function advance(){if(i===11){book.close();return}show(i+1)}
next.textContent=i===11?'Replay':'Next'
next.onclick=i===11?()=>el('open').click():advance
if(i===0&&!wished){
const wish=()=>el('wish').click()
later(wish,4200)
next.onclick=wish
}
if([2,9,10].includes(i)){
let count=i===2?notes.length:4
next.onclick=()=>{if(++step>=count)return advance();el('flip').click();page.scrollTop=0}
}
if(i===4){
const count=data.photos.length||3
function playMemory(){const m=box.querySelector('video');if(m)m.play().catch(()=>{})}
playMemory()
next.onclick=()=>{if(++step>=count)return advance();box.querySelector('video')?.pause();el('newer').click();playMemory();page.scrollTop=0}
}
if(i===5){
next.onclick=()=>{if(el('more')){el('more').click();page.scrollTop=0}else advance()}
}
if(i===6){
const tracks=Array.from(box.querySelectorAll('audio'))
if(tracks.length){
if(data.tracks[0]==='faisal.mp3')followRecording(box)
let index=0
function playTrack(){let m=tracks[index];tracks.forEach(t=>t.hidden=t!==m);box.querySelectorAll('p').forEach((p,k)=>p.hidden=k!==index);m.play().catch(()=>{});m.onended=()=>{if(index+1<tracks.length){index++;playTrack()}}}
playTrack()
}else if(el('listen'))el('listen').click()
}
if(i===7)box.querySelector('video').play().catch(()=>{})
if(i===8){
const envelope=box.querySelector('.seal');envelope.tabIndex=-1
later(()=>envelope.click(),500)
}
}
