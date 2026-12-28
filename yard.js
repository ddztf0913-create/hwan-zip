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
<section id="visits"><h2>✧ visitors</h2><div class="yardPad">
${['TODAY','TOTAL','BEST'].map(t=>'<div>'+t+'<b>-----</b></div>').join('')}
<details><summary>访客统计说明</summary>按韩国日期，同一浏览器每天计一次。TOTAL 为上线以来的累计人次，BEST 为单日最高。使用每日随机编号，清理缓存或更换设备会重复计数。</details></div></section>`)
const yard=$('#yard'),line=$('#petLine'),friends=$('#friends')
let offset=0,visited='',busy=false,pet,reply,until=0,memory={}
const korean=()=>new Date(Date.now()+offset+9*3600000)
function clock(){
 const date=korean(),hour=date.getUTCHours()
 document.body.dataset.light=hour<5||hour>=19?'night':hour<8?'dawn':hour<17?'day':'sunset'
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
 document.querySelectorAll('#visits b').forEach((b,i)=>b.textContent=String(data[['today','total','peak'][i]]).padStart(5,'0'))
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