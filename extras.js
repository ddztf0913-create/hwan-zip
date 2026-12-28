(()=>{
const win=document.createElement('dialog')
win.id='filmWindow'
win.setAttribute('aria-label','胶卷照片与留言')
document.body.append(win)
let frame
document.addEventListener('click',e=>{
 const a=e.target.closest('.film-grid a')
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return
 e.preventDefault()
 frame=document.createElement('iframe')
 frame.title='照片与留言'
 frame.src=a.href
 win.replaceChildren(frame)
 win.showModal()
 frame.focus()
})
window.addEventListener('message',e=>{
 if(frame&&e.source===frame.contentWindow&&e.data==='close-film')win.close()
})
win.onclose=()=>{win.replaceChildren();frame=null}
const play=document.querySelector('#playTune'),picker=document.querySelector('#coverSong')
const screenBox=document.querySelector('#tuneScreen'),link=document.querySelector('#tuneLink')
const playlist=coverPlaylist()
playlist.forEach(({name,p})=>picker.add(new Option(name,p)))
picker.value='14'
function choose(start){
 const {name,rows}=playlist[picker.selectedIndex]
 const [,id,page]=rows[0]
 link.href='https://www.bilibili.com/video/'+id+'/?p='+page
 picker.title=name
 screenBox.replaceChildren()
 play.textContent=start?'■ 停止':'▶ 播放'
 if(!start)return
 const player=document.createElement('iframe')
 player.title='苏庭焕翻唱 · '+name
 player.allow='autoplay; fullscreen'
 player.src='https://player.bilibili.com/player.html?bvid='+id+'&page='+page+'&p='+page+'&danmaku=0&autoplay=1&muted=0'
 screenBox.append(player)
}
choose(false)
play.onclick=()=>choose(!screenBox.firstChild)
picker.onchange=()=>choose(!!screenBox.firstChild)
document.querySelector('#skipTune').onclick=()=>{
 picker.selectedIndex=(picker.selectedIndex+1)%playlist.length
 choose(!!screenBox.firstChild)
}
const api="https://rzlywtntvxxifobdcyxl.supabase.co/rest/v1/hwan_stickies"
const headers={apikey:"sb_publishable_4ExQliFJT4XznmguVkDT3Q_JH2V8g3g"}
const guest=document.querySelector('.guest .pad')
const wall=document.createElement('dialog')
wall.id='stickyWall'
wall.setAttribute('aria-label','公开便利贴墙')
const colors=['#fff1ad','#ffddea','#d7f5e6','#dceaff']
wall.innerHTML=`<h2>✎ 便利贴墙 ♡ <button type="button" aria-label="关闭留言墙">×</button></h2>
<div class="bar"><button id="writeNote">＋ 贴一张</button><button id="recent">最新留言</button><button id="fitWall">全览</button><small id="hint" role="status">点空白处贴留言，滑动看整面墙</small></div>
<div id="pan"><div id="sheet"><div id="notes"></div></div></div>`
document.body.append(wall)
const get=s=>wall.querySelector(s),board=get('#notes'),pan=get('#pan'),hint=get('#hint')
guest.innerHTML='<div id="peek">正在打开留言墙…</div><button>打开整面留言墙 ↗</button>'
const peek=guest.firstChild
const cow=document.querySelector('.avatar svg').cloneNode(true)
cow.setAttribute('aria-hidden','true');get('h2').prepend(cow)
let request=0,rows=[],slots=[],draft=null,busy=false,ready=false
function note(row){
 const el=document.createElement('div'),footer=document.createElement('small')
 el.className='sticky'
 el.style.background=colors[row.color]
 footer.textContent=(row.nickname||'匿名')+' · '+new Date(row.created_at).toLocaleDateString('zh-CN')
 const content=document.createElement('div');content.className='noteText';content.textContent=row.body;el.append(content,footer)
 return el
}
function place(el,x,y,i){
 const seed=(i*37+19)%101
 x=Math.round(Math.min(784,Math.max(22,x??(28+i%4*242+seed%31))))
 y=Math.round(Math.max(28,y??(38+Math.floor(i/4)*208+seed%53)))
 const fits=(a,b)=>!slots.some(s=>Math.abs(s.x-a)<213&&Math.abs(s.y-b)<180)
 if(!fits(x,y)){
 let best=Infinity,point
 for(let b=34;b<=Math.max(y,slots.reduce((m,s)=>Math.max(m,s.y),0))+400;b+=194){
 for(let a=25;a<=780;a+=242){
 const ax=a+(seed+b)%28,by=b+(a+seed)%11,d=(ax-x)**2+(by-y)**2
 if(d<best&&fits(ax,by)){best=d;point=[ax,by]}
 }}
 ;[x,y]=point
 }
 el.style.left=x+'px';el.style.top=y+'px'
 el.style.setProperty('--tilt',((seed%9)-4)+'deg')
 el.classList.toggle('pin',i%3===1)
 board.style.height=Math.max(board.offsetHeight,y+375)+'px'
 return {x,y,el}
}

const narrow=matchMedia('(max-width:700px)')
let compact=true
function mobileView(){
 const active=narrow.matches&&compact
 wall.classList.toggle('compact',active)
 if(active){
 get('#fitWall').hidden=!!draft
 get('#fitWall').textContent='自由墙'
 if(!draft)hint.textContent='共 '+rows.length+' 张 · 点纸条展开，向下滑动查看更多'
 }
 return active
}
let overview=false
function viewBoard(fit){
 if(mobileView()){overview=false;return}
 overview=fit
 const scale=fit?Math.min(1,pan.clientWidth/1000):1
 board.style.transform='scale('+scale+')'
 const sheet=get('#sheet')
 sheet.style.width=(1000*scale)+'px'
 sheet.style.height=Math.ceil(Math.max(board.offsetHeight,pan.clientHeight/scale)*scale)+'px'
 board.style.minHeight=Math.ceil(pan.clientHeight/scale)+'px'
 sheet.style.height=Math.ceil(board.offsetHeight*scale)+'px'
 get('#fitWall').textContent=narrow.matches?'双列':fit?'放大':'全览'
 get('#fitWall').hidden=pan.clientWidth>=1000||!!draft
 if(fit)pan.scrollTo(0,0)
}
get('#fitWall').onclick=()=>{if(narrow.matches){compact=!compact;viewBoard(true);pan.scrollTop=0;return}viewBoard(!overview);if(!overview)focusNote(slots.at(-1)?.el)}
window.addEventListener('resize',()=>{if(wall.open)viewBoard(overview&&!draft)})
function focusNote(el){
 viewBoard(false)
 if(!el)return
 if(wall.classList.contains('compact')){pan.scrollTop=el.offsetTop-20;return}
 pan.scrollTo({left:el.offsetLeft-30,top:el.offsetTop-40,behavior:'instant'})
}
function draw(){
 board.replaceChildren();board.style.height='';slots=[]
 for(const row of rows){
 const el=note(row);el.tabIndex=0
 board.append(el)
 slots.push(place(el,row.pos_x,row.pos_y,slots.length))
 }
 if(!rows.length)board.innerHTML='<div class="emptyWall">♡ 在这里贴下第一张留言吧</div>'
}
async function loadWall(full=true,latest=false){
 const id=++request
 try{
 let data=[]
 do{
 const response=await fetch(api+'?select=nickname,body,color,created_at,pos_x,pos_y&order=created_at.'+(full?'asc,id.asc':'desc,id.desc')+'&limit='+(full?100:1)+'&offset='+data.length,{headers,cache:'no-store',signal:AbortSignal.timeout(12000)})
 if(!response.ok)throw Error()
 const batch=await response.json()
 if(id!==request)return
 data.push(...batch)
 if(!full||batch.length<100)break
 }while(true)
 peek.replaceChildren(data.length?note(data.at(-1)):'还没有留言，来贴第一张吧 ♡')
 if(full){rows=data;ready=true;draw();hint.textContent='共 '+rows.length+' 张 · 点纸条放大，点空白处贴留言'
 if(!latest&&pan.clientWidth<1000){viewBoard(true);pan.scrollTop=0}else if(slots.length)focusNote(slots.at(-1).el);else viewBoard(false)}
 }catch{
 if(id!==request)return
 if(!peek.querySelector('.sticky'))peek.textContent='暂时读不到留言'
 if(full)hint.textContent='加载失败，请点「最新留言」重试'
 }
}
function openWall(){compact=true;wall.showModal();mobileView();if(!draft&&!busy){ready=false;loadWall()}}
guest.querySelector('button').onclick=openWall
peek.onclick=openWall
get('h2 button').onclick=()=>wall.close()
wall.onclose=()=>{if(location.hash==='#wall')history.replaceState(null,'','#home')}
window.addEventListener('hashchange',()=>{if(location.hash==='#wall'&&!wall.open)openWall()})
get('#recent').onclick=()=>{if(!busy&&!draft){ready=false;hint.textContent='点空白处贴留言，滑动看整面墙';loadWall(true,true)}}
function write(x,y){
 if(!ready||busy)return
 if(!draft){
 const el=document.createElement('form')
 el.id='guestForm';el.className='sticky'
 const color=Math.floor(Math.random()*4)
 el.style.background=colors[color]
 el.innerHTML='<textarea required maxlength="200" aria-label="留言内容" placeholder="写给庭焕，或路过的你…"></textarea><input aria-label="署名" maxlength="16" placeholder="署名（可匿名）"><div><button type="button">取消</button> <button>公开贴上 ♡</button></div>'
 board.append(el);draft={el,color}
 el.querySelector('button').onclick=()=>{if(!busy){el.remove();draft=null;viewBoard(pan.clientWidth<1000);hint.textContent='点空白处贴留言，滑动看整面墙'}}
 el.onsubmit=publish
 }
 Object.assign(draft,place(draft.el,x,y,slots.length))
 hint.textContent='点别处可移动 · 发布后所有人可见，不能自行撤回'
 focusNote(draft.el)
 draft.el.querySelector('textarea').focus({preventScroll:true})
}
get('#writeNote').onclick=()=>draft?focusNote(draft.el):write(pan.scrollLeft+48,pan.scrollTop+55)
board.onclick=e=>{
 if(wall.classList.contains('compact')){
 const card=e.target.closest('.sticky')
 if(card&&card!==draft?.el){card.classList.toggle('wide');return}
 if(e.target===board)write(e.offsetX*1000/board.clientWidth-95,e.offsetY-75)
 return
 }
 if(overview&&e.target.closest('.sticky')){focusNote(e.target.closest('.sticky'));return}if(e.target===board)write(e.offsetX-95,e.offsetY-75)}
async function publish(e){
 e.preventDefault()
 if(busy)return
 const {el,color,x:pos_x,y:pos_y}=draft
 const body=el.querySelector('textarea').value.trim(),nickname=el.querySelector('input').value.trim()
 if(!body||/https?:\/\/|www\./i.test(body+nickname)){hint.textContent='请填写不含链接的留言';return}
 busy=true;el.inert=true;hint.textContent='正在贴上…'
 try{
 const res=await fetch(api,{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({body,nickname,color,pos_x,pos_y}),signal:AbortSignal.timeout(15000)})
 if(!res.ok)throw Error((await res.json()).message)
 draft=null;el.remove();hint.textContent='已贴上 ♡'
 await loadWall(true,true)
 }catch(err){hint.textContent=err.message==='slow_down'?'请勿重复留言，或稍后再试':'暂时无法确认发布，请稍后刷新查看'}
 finally{busy=false;el.inert=false}
}
try{
 const old=JSON.parse(localStorage.getItem('hwan.guest')||'[]')
 if(old.length){
 const d=document.createElement('details')
 d.innerHTML='<summary>旧留言 · 仅自己可见</summary>'
 old.forEach(r=>{const a=note({body:r.text,created_at:r.id,color:3}),b=document.createElement('button')
 b.textContent='删除';b.onclick=()=>{if(confirm('删除本机这条旧留言？')){localStorage.setItem('hwan.guest',JSON.stringify(JSON.parse(localStorage.getItem('hwan.guest')).filter(x=>x.id!==r.id)));a.remove()}}
 a.append(b);d.append(a)})
 guest.append(d)
 }
}catch{}
if(location.hash==='#wall')openWall();else loadWall(false)
})()
