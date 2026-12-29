(()=>{
const $=s=>document.querySelector(s)
const sky=$('header')
sky.insertAdjacentHTML('afterbegin','<i class="sunMoon" aria-hidden="true"></i><i class="starlight" aria-hidden="true"></i><i class="meteor" aria-hidden="true"></i>')
const animal=$('header .calf svg').cloneNode(true)
animal.querySelectorAll('.shut,.crown').forEach(n=>n.remove())
animal.querySelectorAll('path').forEach(n=>n.removeAttribute('class'))
const pixels=(pattern,palette)=>'<svg viewBox="0 0 '+pattern[0].length+' '+pattern.length+'" shape-rendering="crispEdges" aria-hidden="true">'+pattern.map((line,y)=>[...line].map((c,x)=>c===' '?'':'<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+palette[c]+'"/>').join('')).join('')+'</svg>'
const candy=pixels(['  bb   bb  ',' bwwbbbwwb ','bwwwwwwwwwb','bwwbwwwbwwb','bppwwbwwppb',' bwwwwwwwb ','  brrrrrb  ',' bwwwwwwwb ',' bwwbbbwwb '],{b:'#70554f',p:'#ffbcab',r:'#ff778e',w:'#fff7e4'})
const heart=pixels([' pp pp ','ppppppp','ppppppp',' ppppp ','  ppp  ','   p   '],{p:'#ff557f'})
const bread=pixels([' bbbbbb ','bwwwwwwb','bwyyyywb',' bwyywb ',' bwyywb ',' bwwwwb ',' bbbbbb '],{b:'#b8652f',w:'#ffedab',y:'#ffce74'})
$('#daily').closest('section').insertAdjacentHTML('afterend',`
<section id="yard"><h2>♡ 大家的小牛</h2><div class="yardPad">
<div class="pasture"><small id="kst"></small><span class="pup">${candy}</span>
<button id="pat" aria-label="摸摸小牛的头">${animal.outerHTML}</button>
<span class="blanket"></span><span class="toy"></span><span class="yay">${heart}</span></div>
<div id="petLine" role="status">正在找小牛…</div>
${['饱腹','心情','活力'].map((s,i)=>'<label class="gauge">'+s+'<meter min="0" max="100" value="0"></meter><b>–</b></label>').join('')}
<div id="care"><button data-do="feed">喂食</button><button data-do="play">玩耍</button><button data-do="sleep">小睡</button></div>
<small id="friends">点小牛可以摸摸头 ♡</small>
<details><summary>饲养日记 ♡</summary>大家照顾的是同一只小牛。点它可以摸头，每次互动后休息 15 秒。小睡 3 分钟，韩国时间 22:00 至次日 06:00 睡觉。睡着也可以轻轻摸头。偶尔 Candy 会来玩～</details>
</div></section>
`)
const yard=$('#yard'),line=$('#petLine'),friends=$('#friends')
let offset=0,visited='',busy=false,pet,reply,until=0,memory={}
const korean=()=>new Date(Date.now()+offset+9*3600000)
function birthdayParty(date){
 const active=date.getUTCMonth()===1&&date.getUTCDate()===18
 const old=$('#party218')
 if(!active&&new URLSearchParams(location.search).get('birthday')!=='preview'){
  old?.remove()
  return
 }
 if(old)return
 const party=document.createElement('details')
 party.id='party218'
 party.open=true
 const cake=pixels([
 '     f    f    f     ',
 '    fyf  fyf  fyf    ',
 '     y    y    y     ',
 '     b    p    b     ',
 '  g  w  g w g  w  g  ',
 ' rrr b rrrprrr b rrr ',
 ' rwr   rwr rwr   rwr ',
 'dwrwwwwwrwwwrwwwwwrwd',
 'dwwwwwwwwwwwwwwwwwwwd',
 'dppwwwpppwwwpppwwwppd',
 'dyyypyyyyypyyyyypyyyd',
 'dpppppppppppppppppppd',
 'dwwwwwwwwwwwwwwwwwwwd',
 ' ddddddddddddddddddd ',
 'bbbbbbbbbbbbbbbbbbbbb'
 ],{f:'#ff883b',y:'#ffe199',d:'#9e5262',p:'#ff98b0',b:'#5897ca',g:'#55ad77',r:'#ed365c',w:'#fffdf7'})
 party.innerHTML=`<style>
 #party218{margin:14px 0;border:1px solid #80a8dc;background:#fff6fa;color:#263952;box-shadow:3px 3px #7092bf44;overflow:hidden;position:relative}
 #party218 summary{padding:7px 12px;background:linear-gradient(#fff2f6,#ffd3e3);color:#713950;font:bold 15px/1.6 monospace;cursor:pointer}
 #party218 .partyBody{text-align:center;padding:28px 4px 14px}
 #party218 .flags{position:absolute;left:0;right:0;height:15px;background:repeating-linear-gradient(90deg,#fb97b2 0 24px,#80bbef 24px 48px,#ffd367 48px 72px);mask:conic-gradient(from 135deg at top,#000 90deg,transparent 0) 0 0/24px 12px no-repeat;mask-repeat:repeat-x}
 #party218 strong{font-size:clamp(18px,5vw,24px);letter-spacing:2px;color:inherit}
 #party218 .friends218{display:flex;align-items:end;justify-content:center;gap:4%;margin:12px auto}
 #party218 svg{width:min(17%,70px);height:auto}
 #party218 svg:nth-child(2){width:min(36%,147px)}
 #party218 .out rect[y="0"],#party218 .out rect[y="1"],#party218 .out rect[y="2"]{visibility:hidden}
 #party218 button{font-size:14px;margin:4px;padding:7px 10px}
 #party218 .balloon{display:inline-block;width:16px;height:20px;background:#fa83a9;box-shadow:inset 4px 4px #ffffff66;clip-path:polygon(20% 0,80% 0,80% 15%,100% 15%,100% 75%,75% 75%,75% 90%,60% 90%,60% 100%,40% 100%,40% 90%,25% 90%,25% 75%,0 75%,0 15%,20% 15%);margin:0 10px}
 #party218 .balloon:last-child{background:#79bdf3}
 body[data-light=night] #party218{background:#342e51;color:#ffedf7}
 </style><summary>♡ 02.18　HAPPY JUNG HWAN DAY</summary><div class="flags"></div>
 <div class="partyBody"><strong><i class="balloon"></i>庭焕，生日快乐！<i class="balloon"></i></strong>
 <div class="friends218" aria-hidden="true">${animal.outerHTML}${cake}${candy}</div>
 <div aria-live="polite">和小牛、Candy 一起许个愿吧~</div>
 <button>吹蜡烛</button><button>去留言墙写祝福 ↗</button></div>`
 $('main').before(party)
 const [blow,wish]=party.querySelectorAll('button')
 wish.onclick=()=>$('.guest .pad>button').click()
 blow.onclick=()=>{
  const out=party.querySelector('svg:nth-child(2)').classList.toggle('out')
  blow.textContent=out?'重新点亮':'吹蜡烛'
  party.querySelector('[aria-live]').textContent=out?'愿庭焕的每个愿望都成真 ♡':'和小牛、Candy 一起许个愿吧~'
  if(!out||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  for(let i=0;i<42;i++){
   const bit=document.createElement('i')
   bit.style.cssText='position:absolute;pointer-events:none;top:0;width:6px;height:9px;left:'+Math.random()*100+'%;background:'+['#fe86ae','#ffd052','#69c3f5','#76ddaf'][i%4]
   party.append(bit)
   bit.animate([{transform:'translateY(-12px)'},{transform:'translateY(350px) rotate(480deg)'}],{duration:900+Math.random()*800}).onfinish=()=>bit.remove()
  }
 }
}
const routine=[[6,'起床洗漱','🪥'],[8,'吃早餐','🍞'],[10,'伸懒腰','🌱'],[12,'吃午饭','🍱'],[14,'草地散步','🌼'],[18,'吃晚饭','🍲'],[20,'看电视','📺'],[22,'盖好被子睡觉','Z z']]
$('.pasture').insertAdjacentHTML('beforeend','<span id="prop"></span>')
sky.insertAdjacentHTML('afterbegin','<span id="drops" aria-hidden="true"></span>')
document.head.insertAdjacentHTML('beforeend',`<style>
#prop{position:absolute;bottom:19px;left:calc(50% + 40px);font:bold 22px monospace;color:white;pointer-events:none}
#yard[data-act] #prop{display:none}
@media(prefers-reduced-motion:no-preference){
#yard:not([data-act]):is([data-phase="1"],[data-phase="3"],[data-phase="5"]) #pat svg{animation:munch 2s infinite;transform-origin:center bottom}
#yard[data-phase="2"]:not([data-act]) #pat svg{animation:stretchCalf 4s infinite}
#yard[data-phase="4"]:not([data-act]) #pat{animation:walkCalf 6s ease-in-out infinite}
#yard[data-phase="0"] #prop{animation:brush .6s infinite alternate}
#yard[data-phase="6"] #prop{animation:glowTV 2s infinite alternate}
@keyframes munch{30%,65%{rotate:10deg}45%,80%{rotate:0deg}}
@keyframes stretchCalf{50%{scale:1.12 .87}}
@keyframes walkCalf{0%,100%{left:42%}50%{left:53%}}
@keyframes brush{to{translate:-9px -5px}}
@keyframes glowTV{to{filter:drop-shadow(0 0 6px #85e9ff)}}
}
#drops{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1}
#drops b{position:absolute;top:-8px;width:2px;height:7px;background:#fff9;animation:seoulDrop 1.4s linear infinite}
[data-weather=snow] #drops b{width:5px;height:5px;background:white;animation-duration:5s}
@keyframes seoulDrop{to{transform:translate(-14px,170px)}}
header[data-weather] .sunMoon{opacity:.25}
header[data-weather=rain] .speech{translate:0 -22px}header[data-weather] .calf{overflow:visible!important}header[data-weather] .calf:before{animation:none!important;opacity:1;bottom:auto}header[data-weather=rain] .calf:before{content:"";position:absolute;width:60px;height:28px;left:0;top:-38px!important;left:50%!important;transform:translateX(-50%)!important;background:linear-gradient(90deg,#ff7395 30%,#fff1ee 30% 70%,#ff7395 70%);clip-path:polygon(0 85%,0 48%,12% 48%,12% 28%,30% 28%,30% 10%,70% 10%,70% 28%,88% 28%,88% 48%,100% 48%,100% 85%,52% 85%,52% 100%,48% 100%,48% 85%)}
header[data-weather=snow] .calf:before{content:"";position:absolute;left:50%;top:55%;width:15px;height:5px;background:#ff526d;z-index:2}
@media(prefers-reduced-motion:reduce){#drops b{animation:none;top:var(--y)}}
</style>`)
let lastDay
function dailySky(date){
 const day=Math.floor(date.getTime()/86400000)
 if(lastDay===day)return
 lastDay=day
 // One shared sequence of events, spaced 3–6 days apart.
 let event=19723,seed=218
 while(event<day){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  event+=3+(seed>>>30)
 }
 const winter=[11,0,1].includes(date.getUTCMonth())
 const type=event!==day?'':winter&&(seed&1024)?'snow':'rain'
 if(type)sky.dataset.weather=type
 else delete sky.dataset.weather
  $('#drops').innerHTML=['rain','snow'].includes(type)?Array.from({length:54},()=>'<b style="left:'+Math.random()*100+'%;--y:'+Math.random()*100+'%;animation-delay:-'+Math.random()*5+'s"></b>').join(''):''
}
function updateRoutine(hour){
 const i=hour<6?7:routine.filter(([h])=>hour>=h).length-1
 const nap=i!==7&&pet?.sleeping
 yard.dataset.phase=nap?7:i
 $('#prop').textContent=nap?'💤':routine[i][2]
 if(!pet)yard.classList.toggle('dozing',i===7)
}
function clock(){
 const date=korean(),hour=date.getUTCHours()
 birthdayParty(date)
 document.body.dataset.light=hour<5||hour>=19?'night':hour<8?'dawn':hour<17?'day':'sunset'
 updateRoutine(hour);dailySky(date)
 $('#kst').textContent='KST '+date.toISOString().slice(11,16)
}
function token(day){
 const key='hwan.daily.id'
 try{memory=JSON.parse(localStorage.getItem(key)||'null')||memory}catch{}
 if(memory.day!==day){
 memory={day,id:crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const n=crypto.getRandomValues(new Uint8Array(1))[0]&15;return (c==='x'?n:8|(n&3)).toString(16)})}
 try{localStorage.setItem(key,JSON.stringify(memory))}catch{}
 }
 return memory.id
}
function render(data){
 pet=data
 offset=Date.parse(data.time)-Date.now()
 clock()
 yard.classList.toggle('dozing',data.sleeping)
 yard.querySelectorAll('meter').forEach((m,i)=>{m.value=data[['fed','joy','energy'][i]];m.nextElementSibling.textContent=m.value})
 friends.textContent='今天有 '+data.helpers+' 位朋友照顾了小牛 ♡'
 const words={feed:'面包真好吃！냠냠～',pat:data.sleeping?'轻轻摸一下，晚安 ♡':'再摸摸头嘛 ♡',play:'和你玩好开心！',sleep:'让我眯三分钟…',asleep:'嘘，小牛正在睡觉～',wait:'休息一下再来吧～'}
 if(words[data.result]){
 until=Date.now()+3800
 line.textContent=words[data.result]
 if(!['wait','asleep'].includes(data.result)){
 yard.dataset.act=data.result
 $('.toy').innerHTML=data.result==='feed'?bread:''
 clearTimeout(reply);reply=setTimeout(()=>{delete yard.dataset.act;$('.toy').replaceChildren();line.textContent=idle()},3800)
 }
 }else if(Date.now()>until)line.textContent=idle()
}
function idle(){return pet.sleeping?'呼噜… Z z z':pet.fed<40?'肚子咕噜咕噜…':pet.energy<35?'想睡一小会儿～':pet.joy<50?'陪我玩一会儿吧！':'点点我，摸摸头 ♡'}
async function sync(action){
 if(busy)return
 const day=korean().toISOString().slice(0,10)
 const activity=action||(visited===day?'read':'visit')
 busy=true
 try{
 const response=await fetch('https://rzlywtntvxxifobdcyxl.supabase.co/rest/v1/rpc/hwan_yard_state',{method:'POST',headers:{'Content-Type':'application/json',apikey:'sb_publishable_4ExQliFJT4XznmguVkDT3Q_JH2V8g3g'},body:JSON.stringify({activity,visitor:activity==='read'?null:token(day)}),signal:AbortSignal.timeout(12000)})
 if(!response.ok)throw Error()
 render(await response.json())
 if(activity!=='read')visited=day
 }catch{line.textContent='连接中断，点这里重试';line.onclick=()=>{line.onclick=null;sync()}}
 finally{busy=false}
}
$('#pat').onclick=()=>sync('pat')
$('#care').onclick=e=>{if(e.target.dataset.do)sync(e.target.dataset.do)}
function refresh(){if(!document.hidden){clock();sync();yard.classList.toggle('company',Math.random()<.2)}}
refresh()
setInterval(refresh,30000)
document.addEventListener('visibilitychange',refresh)
// Idle landscape. Keep the page and its scroll position underneath.
function installSaver(){
 const host=document.createElement('div')
 document.body.append(host)
 const root=host.attachShadow({mode:'open'})
 root.innerHTML=`<style>
 dialog{position:fixed;inset:0;margin:0;width:100%;height:100%;max-width:none;max-height:none;padding:0;border:none;overflow:hidden;background:linear-gradient(var(--colors));color:white;cursor:pointer;touch-action:none;user-select:none;font-family:monospace;text-align:center;outline:none}
 dialog::backdrop{background:#263952}
 canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated}
 time,small,span{position:absolute;left:0;width:100%;text-shadow:0 2px 4px #15285088}
 time{top:18%;font:bold clamp(40px,11vmin,110px)/1 monospace;letter-spacing:.08em}
 small{top:calc(18% + clamp(40px,11vmin,110px) + 10px);letter-spacing:.18em;font-size:clamp(12px,2.7vmin,24px)}
 span{bottom:max(5%,env(safe-area-inset-bottom));font:14px system-ui}
 div{position:absolute;bottom:18%;width:clamp(76px,23vmin,230px);left:50%;transform:translateX(-50%)}
 svg{display:block;width:100%;height:auto}
 div>svg{animation:bob .65s steps(3) infinite alternate}
 i{position:absolute;width:48%;right:116%;bottom:0;animation:bob .38s steps(3) infinite alternate}
 b{position:absolute;bottom:97%;left:-18%;width:19%;animation:love 3s steps(8) infinite}
 @keyframes bob{to{translate:0 -5px}}
 @keyframes love{0%,100%{opacity:0}40%,75%{opacity:1}100%{transform:translateY(-80%)}}
 @media(prefers-reduced-motion:reduce){div>svg,i,b{animation:none}}
 </style><dialog aria-label="小牛屏保，轻触返回"><canvas></canvas><time></time><small>SEOUL · HWAN.zip</small><div>${animal.outerHTML}<i>${candy}</i><b>${heart}</b></div><span>轻触屏幕，回到小站</span></dialog>`
 const get=s=>root.querySelector(s),screen=get('dialog'),canvas=get('canvas'),walk=get('div')
 const still=matchMedia('(prefers-reduced-motion: reduce)')
 let timer,ticker,phase,trip
 function paint(){
  const w=canvas.width=Math.max(1,Math.round(screen.clientWidth/3)),h=canvas.height=Math.max(1,Math.round(screen.clientHeight/3))
  const g=canvas.getContext('2d')
  const rect=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),a,b)}
  const dark=phase==='night'||phase==='sunset'
  const [sky,far,near]={
   night:['#101c48,#304781 45%,#826ea0 72%','#393968','#202d55'],
   sunset:['#394e91,#c48fc5 34%,#ffc493 64%','#786da1','#424e78'],
   dawn:['#738aca,#ffc7c3 46%,#ffecb3 70%','#9297b6','#526e87'],
   day:['#528ee0,#acddff 48%,#e6faff 72%','#70bb9b','#40826a']
  }[phase]
  screen.style.setProperty('--colors',sky)
  let seed=218
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  if(dark)for(let j=0;j<w*h/470;j++){
   const x=rand()*w,y=rand()*h*.62
   rect(x,y,1,1,'#ffffffbd')
   if(j%11===0){rect(x-1,y,3,1,'white');rect(x,y-1,1,3,'white')}
  }
  else for(const x of [.02,.42,.82]){
   const y=h*(.39+.16*rand())
   rect(x*w,y,30,3,'#ffffffaa');rect(x*w+4,y-4,19,4,'#ffffffaa');rect(x*w+9,y-6,9,2,'#ffffffaa')
  }
  const r=Math.max(5,Math.round(Math.min(w,h)*.068))
  for(let k=-r;k<=r;k++){
   const half=Math.round(Math.sqrt(r*r-k*k))
   rect(.13*w-half,.14*h+k,2*half,1,dark?'#fff4bd':'#ffec92')
  }
  for(let x=0;x<w;x++){
   rect(x,h*(.65+.045*Math.sin(12*x/w)+.018*Math.cos(19*x/w)),1,h,far)
   rect(x,h*(.746+.036*Math.cos(11*x/w)),1,h,near)
  }
  for(let j=0;j<w*h/195;j++){
   const x=rand()*w,y=h*(.82+rand()*.17)
   if(y>h*.9&&Math.abs(x-w/2)<38)continue
   rect(x,y,1,2,'#74ac9a')
   rect(x-1,y,3,1,['#fff3a2','#ffacc4','#b8ddff'][j%3])
  }
 }
 function update(){
  const d=korean(),h=d.getUTCHours()
  get('time').textContent=d.toISOString().slice(11,16)
  const next=h<5||h>=20?'night':h<8?'dawn':h<17?'day':'sunset'
  if(phase!==next){phase=next;paint()}
 }
 function startWalk(){
  trip?.cancel()
  if(still.matches)return
  trip=walk.animate([{left:'-13%'},{left:'calc(112% + 20vmin)'}],{duration:32000,iterations:Infinity,iterationStart:.46})
  let lap=0

  const check=()=>{
   const n=trip.effect.getComputedTiming().currentIteration
   if(n!==lap){get('i').hidden=Math.random()>.45;lap=n}
  }
  return check
 }
 function reset(){clearTimeout(timer);if(!document.hidden&&!screen.open)timer=setTimeout(show,120000)}
 function show(preview=false){
  if(document.hidden||screen.open)return
  if(document.fullscreenElement||document.querySelector('dialog[open],:focus:is(input,textarea,[contenteditable]),iframe:focus')||
   [...document.querySelectorAll('video,audio')].some(m=>!m.paused&&!m.ended)||
   [...document.querySelectorAll('iframe')].some(f=>f.offsetWidth&&f.offsetHeight&&/player|embed/.test(f.src))){reset();return}
  screen.showModal()
  phase=null;update()
  get('i').hidden=!preview&&Math.random()>.55
  const check=startWalk()
  ticker=setInterval(()=>{update();check?.()},1000)
 }
 function exit(){
  if(screen.open){screen.close();trip?.cancel();clearInterval(ticker)}
  reset()
 }
 screen.onclick=exit
 window.addEventListener("pageshow",reset)
 screen.oncancel=e=>{e.preventDefault();exit()}
 document.addEventListener('keydown',e=>{if(screen.open){e.preventDefault();e.stopImmediatePropagation()}exit()},true)
 for(const event of ['pointermove','wheel'])document.addEventListener(event,e=>{if(event==='wheel'||e.pointerType==='mouse'&&(e.movementX||e.movementY))exit()},{passive:true})
 for(const event of ['pointerdown','scroll','input','touchstart'])document.addEventListener(event,reset,{passive:true,capture:true})
 document.addEventListener('visibilitychange',exit)
 window.addEventListener('resize',()=>{if(screen.open)paint()})
 reset()
 if(new URLSearchParams(location.search).get('saver')==='preview')show(true)
}
installSaver()
})()
