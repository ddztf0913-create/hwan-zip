(()=>{
const avatar=document.querySelector('.avatar')
const cow=avatar.querySelector('svg').cloneNode(true)
cow.setAttribute('xmlns','http://www.w3.org/2000/svg')
cow.setAttribute('width',384)
cow.setAttribute('height',336)
const icons=[
'<path fill="#c5eefa" d="M4 6h16l-2 15H6z"/><path fill="white" d="M3 3h18v4H3z"/><path d="M10 10v7m4-7v7"/>',
'<rect fill="white" x="2" y="3" width="19" height="17"/><path fill="#ffb768" d="M5 17l2-5L18 1l4 4-12 11z"/><path fill="#ff899c" d="M5 17l2-5 4 4z"/>',
'<path fill="white" d="M4 2h16v20H4z"/><path d="M4 6h16M7 10h10M7 14h10M7 18h7"/>',
'<path fill="#ffb450" d="M2 4h8v2h11v14H2z"/><path fill="#ffe37f" d="M2 9h21l-2 11H2z"/><path fill="white" stroke="none" d="M6 11h10v2H6z"/>'
].map(d=>'<svg aria-hidden="true" viewBox="0 0 24 24" stroke="#29466b" stroke-width="1.5" shape-rendering="crispEdges">'+d+'</svg>')
const names=['回收站','画图','记事本','秘密文件夹']
const host=document.createElement('div')
document.body.append(host)
const root=host.attachShadow({mode:'open'})
const $=s=>root.querySelector(s)
root.innerHTML=`<style>
*{box-sizing:border-box}
dialog{width:min(720px,96vw);height:min(530px,92dvh);max-width:none;max-height:none;border:2px solid #6894cf;padding:0;background:#bedcff;color:#213e68;font:15px/1.4 "Microsoft YaHei",sans-serif;box-shadow:5px 6px #18356844;overflow:hidden}
dialog[open]{display:flex;flex-direction:column}
dialog::backdrop{background:#122d5277}
header,footer{display:flex;align-items:center;gap:6px;padding:5px 9px}
header{background:linear-gradient(#edf7ff,#b7d9ff);border-bottom:1px solid #699ada;font:bold 16px monospace}
span{flex:1}
button{cursor:pointer;font:inherit;color:inherit;border:1px solid #699ada;background:#edf6ff;box-shadow:1px 1px #7b99bc;padding:5px 9px;min-height:32px}
button:hover,button[aria-pressed=true]{background:#d3eaff;border-color:#184e97}
button:focus-visible{outline:2px solid #144787;outline-offset:-2px}
main{position:relative;flex:1;min-height:0;background:linear-gradient(#75bcfb,#dff8ff 78%);overflow:hidden}
canvas{image-rendering:pixelated}
#sky{position:absolute;width:100%;height:100%}
nav{position:absolute;display:flex;flex-direction:column;justify-content:space-around;height:100%;padding:4px}
nav button{background:transparent;border:1px solid transparent;box-shadow:none;font-weight:bold;text-shadow:1px 1px white}
svg{display:block;width:50px;height:48px;margin:auto}
#pet{position:absolute;right:10%;bottom:8%}
#pet svg{width:80px;height:70px}
article{position:absolute;top:44%;left:58%;transform:translate(-50%,-50%);width:min(430px,74%);border:2px solid #4274b7;background:white;box-shadow:5px 5px #24569638;max-height:95%;overflow:auto}
article header{position:sticky;top:0}
section{text-align:center;padding:22px 10px;min-height:120px}
section button{margin:4px}
.sheet{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:10px 4px}.sheet .sticker{min-width:0;padding:6px 0;font-size:13px;background:white;border:1px dashed #a1c7ed;box-shadow:none}
.sticker svg{width:min(72px,90%);height:auto}
small{display:block;padding:6px 10px;background:#eaf4ff;border-top:1px solid #aec8e5}
#start{background:#a1e5bc;font-weight:bold}
#task{font-size:14px}
#paint{display:block;margin:0 auto 7px;width:min(218px,100%,40dvh);aspect-ratio:1;touch-action:none;cursor:crosshair;background:conic-gradient(#edf5ff 25%,white 0 50%,#edf5ff 0 75%,white 0) 0 0/12.5% 12.5%;outline:1px solid #94b7df}
article.paint{top:50%}
.paint section{padding:7px}
#palette button{width:29px;height:29px;margin:3px;padding:0;vertical-align:middle}
#palette [aria-pressed=true]{outline:2px solid #275f9b;outline-offset:1px}
@media(max-width:580px){
dialog{height:min(650px,94dvh)}
nav{flex-direction:row;width:100%;height:auto}
nav button{font-size:13px;padding:5px 1px}
nav svg{width:40px}
article,article.paint{top:95px;left:3%;width:94%;transform:none;max-height:calc(100% - 102px)}
#pet svg{width:60px;height:54px}
}
@media(max-height:490px){article,article.paint{top:2%;left:2%;width:96%;max-height:96%;transform:none}nav{flex-direction:row;width:100%;height:auto}}
</style>
<dialog aria-label="2005 年的秘密桌面">
<header><span>▣ HWAN.zip　/　2005</span><button id="exit" aria-label="退出桌面">×</button></header>
<main><canvas id="sky" width="174" height="110"></canvas><div id="pet" aria-hidden="true">${cow.outerHTML}</div>
<nav>${names.map((n,i)=>'<button>'+icons[i]+n+'</button>').join('')}</nav>
<article hidden><header><span></span><button id="min" aria-label="最小化">−</button><button id="close" aria-label="关闭窗口">×</button></header><section></section><small></small></article>
</main><footer><button id="start">开始</button><button id="task" hidden></button><span></span>02:18</footer></dialog>`
const ctx=$('#sky').getContext('2d')
function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
for(const [x,y] of [[25,13],[86,7],[142,22],[5,49],[112,60]]){
 rect(x,y,27,3,'white');rect(x+5,y-3,16,3,'white');rect(x+9,y-6,8,3,'white')
}
for(let x=0;x<174;x++){
 rect(x,74+Math.round(6*Math.sin(x/19)),1,50,'#81c996')
 rect(x,85+Math.round(5*Math.cos(x/22)),1,50,'#b4e596')
}
for(let i=0;i<64;i++){
 const x=Math.random()*174|0,y=92+(Math.random()*18|0)
 rect(x,y,1,2,'#64ae79');rect(x-1,y-1,3,1,['#fff','#ff9ab1','#fff39b'][i%3])
}
const dialog=$('dialog'),win=$('article'),content=$('section'),task=$('#task')
const paint=document.createElement('canvas')
paint.width=paint.height=16
paint.id='paint'
const pen=paint.getContext('2d')
let ink='#243955'
function draw(e){
 const r=paint.getBoundingClientRect()
 const x=Math.floor(16*(e.clientX-r.left)/r.width),y=Math.floor(16*(e.clientY-r.top)/r.height)
 pen.fillStyle=ink
 if(ink)pen.fillRect(x,y,1,1)
 else pen.clearRect(x,y,1,1)
}
paint.onpointerdown=e=>{paint.setPointerCapture(e.pointerId);draw(e)}
paint.onpointermove=e=>{if(paint.hasPointerCapture(e.pointerId))draw(e)}
function save(canvas,name){
 const a=document.createElement('a')
 a.download=name+'.png'
 a.href=canvas.toDataURL()
 a.click()
}
const dot='M8 11h1v2H8z'
const happy='M7 12h1v-1h1v1h1v1H9v-1H8v1H7z'
const sleep='M7 11h1v1h1v-1h1v1H9v1H8v-1H7z'
const heart='M6 10h2v1h1v-1h2v2h-1v1H9v1H8v-1H7v-1H6z'
const stickers=[
 ['小牛贴纸'],
 ['开心',happy,happy],
 ['眨眼',dot,'M7 12h1v-1H7v-1h1v1h2v1H8v1H7z','<path fill="#ff6592" d="M19 2h2v1h1V2h2v2h-1v1h-1v1h-1V5h-1V4h-1z"/>'],
 ['心动',heart,heart,'','#ed4274'],
 ['委屈',dot,dot,'<path fill="#62c8ff" d="M7 13h2v4H7zM15 13h2v4h-2z"/>'],
 ['晚安',sleep,sleep,'<path fill="#4377be" d="M20 0h4v2h-1v1h-1v1h2v1h-4V3h1V2h1V1h-2z"/>']
].map(([name,left,right,extra='',color='#263952'])=>{
 const svg=cow.cloneNode(true)
 if(left){
  const patch=svg.querySelectorAll('path')[2]
  patch.setAttribute('d',patch.getAttribute('d').split('M8 11')[0])
  svg.insertAdjacentHTML('beforeend','<g fill="'+color+'"><path d="'+left+'"/><path transform="translate(24 0) scale(-1 1)" d="'+right+'"/></g>'+extra)
 }
 const img=new Image()
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.outerHTML)
 return {name,svg,img}
})
function openApp(i){
 win.hidden=task.hidden=false
 task.textContent=$('article span').textContent=names[i]
 win.classList.toggle('paint',i===1)
 $('small').textContent=['0 个项目','16 × 16　·　画作只在本页保留，刷新前记得保存','庭焕语录.txt','' + stickers.length + ' 个文件　·　点击保存透明贴纸'][i]
 content.innerHTML=['<p>回收站是空的。</p>','<div id="palette"></div><button id="clear">清空</button><button id="save">保存 PNG</button>','<p>还没有收录语录。</p>',''][i]
 content.classList.toggle('sheet',i===3)
 if(i===3)for(const {name,svg,img} of stickers){
  const button=document.createElement('button')
  button.className='sticker'
  button.append(svg,name+'.png')
  button.onclick=async()=>{
   await img.decode()
   const c=document.createElement('canvas')
   c.width=384;c.height=336
   c.getContext('2d').drawImage(img,0,0)
   save(c,name)
  }
  content.append(button)
 }
 if(i===1){
  content.prepend(paint)
  const colors=['#243955','#ffffff','#ffa9ba','#ffe376','#78c6ff','#80d3ac','']
  colors.forEach((color,k)=>{
   const b=document.createElement('button')
   b.setAttribute('aria-label',['深蓝','白色','粉色','黄色','蓝色','绿色','橡皮擦'][k])
   b.setAttribute('aria-pressed',ink===color)
   if(color)b.style.background=color
   else b.textContent='擦'
   b.onclick=()=>{ink=color;$('#palette [aria-pressed=true]').setAttribute('aria-pressed',false);b.setAttribute('aria-pressed',true)}
   $('#palette').append(b)
  })
  $('#clear').onclick=()=>pen.clearRect(0,0,16,16)
  $('#save').onclick=()=>{
   const c=document.createElement('canvas')
   c.width=c.height=512
   const g=c.getContext('2d')
   g.imageSmoothingEnabled=false
   g.drawImage(paint,0,0,512,512)
   save(c,'HWAN-pixel')
  }
 }
 win.scrollTop=0
}
root.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>openApp(i))
$('#close').onclick=()=>win.hidden=task.hidden=true
$('#min').onclick=()=>win.hidden=true
task.onclick=()=>win.hidden=!win.hidden
$('#start').onclick=()=>openApp(3)
$('#exit').onclick=()=>dialog.close()
avatar.tabIndex=0
avatar.style.cursor='pointer'
avatar.setAttribute('role','button')
avatar.setAttribute('aria-label','小牛 · 打开秘密桌面')
avatar.onclick=()=>{openApp(3);dialog.showModal()}
avatar.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();avatar.click()}}
})()
