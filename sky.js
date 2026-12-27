(()=>{
const header=document.querySelector('header'),cow=header.querySelector('.calf')
const food=[
['#d68a45','#ffedb6',['  ######  ',' ######## ','##......##','##......##',' #......# ',' #......# ',' #......# ',' #......# ',' ######## ']],
['#974e37','#ffc96d',['   ####   ',' ##....## ',' #..#...# ','#......#.#','#.#......#','#....#...#',' #.....#. ',' ##....## ','   ####   ']],
['#3863a5','#fba4ae',['  #  #    ','   #  #   ','  #  #    ','..........','##########',' #......# ','  #....#  ','   ####   ','   ####   ']]]
const treats=[.21,.51,.81].map(pos=>{
const el=document.createElement('span')
el.className='snack'
el.style.left=pos*100+'%'
el.setAttribute('aria-hidden','true')
header.append(el)
return {el,pos}
})
const speech=document.createElement('span')
speech.className='speech'
speech.setAttribute('aria-hidden','true')
header.append(speech)
const lines=['BOKU~~~','냠냠!','맛있다~','+1 ♡','배고파...','라면 먹고 싶다']
let first=true,last=-1,timer,clicks=0,reset
function say(){
let n=first?0:Math.floor(Math.random()*lines.length)
if(n===last)n=(n+1)%lines.length
first=false;last=n
speech.textContent=lines[n]
speech.hidden=false
place()
clearTimeout(timer)
timer=setTimeout(()=>speech.hidden=true,1450)
}
function place(){
const x=cow.offsetLeft+ cow.offsetWidth/2
speech.style.left=Math.max(6,Math.min(header.clientWidth-speech.offsetWidth-6,x-speech.offsetWidth/2))+'px'
}
cow.onclick=()=>{
say()
clearTimeout(reset)
if(++clicks>=5){cow.classList.add('king');clicks=0;speech.textContent='BOKU~~~';place()}
reset=setTimeout(()=>{clicks=0;cow.classList.remove('king')},3500)
}
speech.hidden=true
let lap=-1
function tick(){
const anim=cow.getAnimations()[0]
if(!anim){treats.forEach(t=>t.el.hidden=true);return}
const {currentIteration,progress}=anim.effect.getComputedTiming()
if(currentIteration!==lap){
lap=currentIteration
const offset=Math.floor(Math.random()*3)
treats.forEach(({el},i)=>{
const [dark,light,rows]=food[(offset+i)%3]
el.style.boxShadow=rows.flatMap((row,y)=>[...row].map((c,x)=>c===' '?'':(x*2)+'px '+(y*2)+'px '+(c==='#'?dark:light))).filter(Boolean).join(',')
el.hidden=false
})
}
const nose=progress*(header.clientWidth+58)-58+cow.offsetWidth
for(const {el,pos} of treats)if(!el.hidden&&nose>=pos*header.clientWidth){el.hidden=true;say()}
if(!speech.hidden)place()
}
setInterval(()=>{if(!document.hidden)tick()},50)
tick()
})()
