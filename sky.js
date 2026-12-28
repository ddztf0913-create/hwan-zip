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
const x=cow.getBoundingClientRect().left-header.getBoundingClientRect().left+cow.offsetWidth/2
speech.style.left=Math.max(6,Math.min(header.clientWidth-speech.offsetWidth-6,x-speech.offsetWidth/2))+'px'
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const actions={eat:'냠냠!',sleep:'Z z z…',dash:'跑啦！',love:'给你 ♡',peek:'探头…'}
const eye=document.createElementNS('http://www.w3.org/2000/svg','path')
eye.setAttribute('d','M20 7h3v2h-3zM20 8h3v1h-3z')
eye.setAttribute('fill','white')
eye.setAttribute('class','shut')
cow.querySelector('svg').append(eye)
const lid=eye.cloneNode()
lid.setAttribute('d','M20 8h3v1h-3z')
lid.setAttribute('fill','#25385a')
eye.after(lid)
const effect=document.createElement('span')
effect.setAttribute('aria-hidden','true')
effect.className='calfMagic'
cow.append(effect)
function pixel(rows,dark,light){
 return rows.flatMap((row,y)=>[...row].map((c,x)=>c===' '?'':(x*2)+'px '+(y*2)+'px '+(c==='#'?dark:light))).filter(Boolean).join(',')
}
let bag=[],previous,finish
cow.setAttribute('aria-label','点小牛，看看它会做什么')
cow.title='点点我 ♡'
speech.removeAttribute('aria-hidden')
speech.setAttribute('aria-live','polite')
cow.onclick=()=>{
 clearTimeout(timer);clearTimeout(reset);clearTimeout(finish)
 if(!bag.length)bag=Object.keys(actions)
 const choices=bag.filter(a=>a!==previous)
 const action=choices[Math.floor(Math.random()*choices.length)]
 bag.splice(bag.indexOf(action),1);previous=action
 const walk=cow.getAnimations().find(a=>a.animationName==='crossSky')
 const width=header.clientWidth,w=cow.offsetWidth
 if(walk&&walk.playState!=='paused'){
 walk.pause()
 const x=Math.min(width-w-36,Math.max(16,cow.offsetLeft))
 const timing=walk.effect.getTiming()
 walk.currentTime=timing.delay+timing.duration*(x+58)/(width+58)
 }
 const distance=cow.offsetLeft>width/2?-Math.min(170,cow.offsetLeft-10):Math.min(170,width-cow.offsetLeft-w-10)
 cow.style.setProperty('--trip',distance+'px')
 cow.style.setProperty('--dir',distance<0?-1:1)
 cow.getAnimations().filter(a=>a.id==='sprint').forEach(a=>a.cancel())
 cow.removeAttribute('data-trick')
 effect.replaceChildren()
 void cow.offsetWidth
 cow.dataset.trick=action
 if(action==='dash'&&!reduced.matches)cow.animate([{translate:'0'},{translate:distance+'px'},{translate:'0'}],{id:'sprint',duration:1900})
 if(action==='eat'||action==='love'){
 for(let i=0;i<(action==='eat'?1:3);i++){
 const p=document.createElement('i')
 p.style.boxShadow=action==='eat'?pixel(food[0][2],food[0][0],food[0][1]):pixel([' ## ## ','#######','#.#####',' ##### ','  ###  ','   #   '],'#ff6b98','#fff')
 p.style.setProperty('--dx',(i-1)*21+'px')
 p.style.animationDelay=i*190+'ms'
 effect.append(p)
 }}
 speech.hidden=false;speech.textContent=actions[action]
 if(++clicks>=5){cow.classList.add('king');clicks=0;speech.textContent='BOKU~~~'}
 place()
 reset=setTimeout(()=>{clicks=0;cow.classList.remove('king')},3500)
 finish=setTimeout(()=>{
 cow.removeAttribute('data-trick');effect.replaceChildren();speech.hidden=true
 if(walk&&walk.playState==='paused'&&!reduced.matches)walk.play()
 },action==='sleep'?2650:1950)
}
speech.hidden=true
let lap=-1
function tick(){
if(cow.dataset.trick){place();return}
const anim=cow.getAnimations().find(a=>a.animationName==='crossSky')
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
