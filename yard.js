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
$('#petLine').insertAdjacentHTML('beforebegin','<details id="routine"><summary></summary>'+routine.map(([h,n])=>'<div>'+String(h).padStart(2,'0')+':00　'+n+'</div>').join('')+'</details>')
sky.insertAdjacentHTML('afterend','<div id="forecast"><span></span><a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo ↗</a></div>')
sky.insertAdjacentHTML('afterbegin','<span id="drops" aria-hidden="true"></span>')
document.head.insertAdjacentHTML('beforeend',`<style>
#forecast{display:flex;justify-content:space-between;align-items:center;padding:5px 3%;font:13px/1.6 monospace;background:#eaf5ff;color:#234774;flex-wrap:wrap}
#forecast a{font-size:11px;color:inherit}
[data-light=night] #forecast{background:#243855;color:#e9f6ff}
#routine{margin:7px 0;font-size:14px}
#routine summary{cursor:pointer;font-weight:bold;padding:5px 0}
#routine div{padding:5px;border-bottom:1px dashed #97b6d6}
#routine .now{background:#305c92;color:white}
#prop{position:absolute;bottom:19px;left:calc(50% + 40px);font:bold 22px monospace;color:white;pointer-events:none}
#yard[data-act] #prop{display:none}
#drops{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1}
#drops b{position:absolute;top:-8px;width:2px;height:7px;background:#fff9;animation:seoulDrop 1.4s linear infinite}
[data-weather=snow] #drops b{width:5px;height:5px;background:white;animation-duration:5s}
@keyframes seoulDrop{to{transform:translate(-14px,170px)}}
header[data-weather] .sunMoon{opacity:.25}
header[data-weather=rain] .speech{translate:0 -22px}header[data-weather] .calf{overflow:visible!important}header[data-weather] .calf:before{animation:none!important;opacity:1;bottom:auto}header[data-weather=rain] .calf:before{content:"";position:absolute;width:60px;height:28px;left:0;top:-38px!important;left:50%!important;transform:translateX(-50%)!important;background:linear-gradient(90deg,#ff7395 30%,#fff1ee 30% 70%,#ff7395 70%);clip-path:polygon(0 85%,0 48%,12% 48%,12% 28%,30% 28%,30% 10%,70% 10%,70% 28%,88% 28%,88% 48%,100% 48%,100% 85%,52% 85%,52% 100%,48% 100%,48% 85%)}
header[data-weather=snow] .calf:before{content:"";position:absolute;left:50%;top:55%;width:15px;height:5px;background:#ff526d;z-index:2}
@media(prefers-reduced-motion:reduce){#drops b{animation:none;top:var(--y)}}
</style>`)
let weatherText='',nextFetch=0,loading=false
function showWeather(){
 $('#forecast span').textContent='首尔 '+korean().toISOString().slice(11,16)+'　'+weatherText
}
async function forecast(){
 showWeather()
 if(loading||Date.now()<nextFetch)return
 loading=true
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),9000)
 try{
  const response=await fetch('https://api.open-meteo.com/v1/forecast?latitude=37.5665&longitude=126.978&current=temperature_2m,weather_code&timezone=Asia%2FSeoul',{signal:controller.signal,referrerPolicy:'no-referrer'})
  const {temperature_2m:t,weather_code:c}= (await response.json()).current
  if(!Number.isFinite(t)||!Number.isFinite(c))throw Error()
  const snow=[71,73,75,77,85,86].includes(c)
  const type=snow?'snow':c>=51?'rain':c>=3?'cloud':''
  const name=c>=95?'雷雨':snow?'下雪':c>=80?'阵雨':c>=51?'下雨':c>=45?'有雾':c===3?'阴天':c>0?'多云':'晴天'
  weatherText=name+' '+Math.round(t)+'°C'+(type==='rain'?' · 记得带伞~':snow?' · 注意保暖~':'')
  if(type)sky.dataset.weather=type
  else delete sky.dataset.weather
  $('#drops').innerHTML=['rain','snow'].includes(type)?Array.from({length:54},()=>'<b style="left:'+Math.random()*100+'%;--y:'+Math.random()*100+'%;animation-delay:-'+Math.random()*5+'s"></b>').join(''):''
  nextFetch=Date.now()+900000
 }catch{
  delete sky.dataset.weather
  $('#drops').replaceChildren()
  weatherText='天气暂不可用'
  nextFetch=Date.now()+120000
 }finally{clearTimeout(timeout);loading=false;showWeather()}
}
function updateRoutine(hour){
 const i=hour<6?7:routine.filter(([h])=>hour>=h).length-1
 const nap=i!==7&&pet?.sleeping
 $('#routine summary').textContent='小牛的一天 · '+(nap?'小睡中':routine[i][1])
 $('#prop').textContent=nap?'💤':routine[i][2]
 $('#routine').querySelectorAll('div').forEach((el,k)=>el.classList.toggle('now',k===i))
 if(!pet)yard.classList.toggle('dozing',i===7)
}
function clock(){
 const date=korean(),hour=date.getUTCHours()
 birthdayParty(date)
 document.body.dataset.light=hour<5||hour>=19?'night':hour<8?'dawn':hour<17?'day':'sunset'
 updateRoutine(hour);forecast()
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
})()