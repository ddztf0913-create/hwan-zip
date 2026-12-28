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
wall.innerHTML=`<h2>✎ 便利贴墙 <button type="button" aria-label="关闭留言墙">×</button></h2>
<div class="wallBody"><form id="guestForm">
<strong>留一张便利贴 ♡</strong>
<div id="paper"><textarea aria-label="留言内容" required maxlength="200" rows="3" placeholder="写给庭焕，或路过这里的你…"></textarea>
<input aria-label="署名" maxlength="16" placeholder="署名（可匿名）"></div>
<div class="inks">${['奶黄','樱粉','薄荷','天蓝'].map((name,i)=>'<input type="radio" name="ink" aria-label="'+name+'" value="'+i+'" style="background:'+colors[i]+'" '+(i?'':'checked')+'>').join('')}<small id="remaining">0 / 200</small></div>
<small>所有人都能看到。请勿填写联系方式或链接，贴出后无法自行撤回。</small>
<button type="submit">公开贴上 ♡</button><div role="status"></div></form>
<div id="notes"></div></div><div class="pages"><button>上一页</button><span></span><button>下一页</button></div>`
document.body.append(wall)
const get=s=>wall.querySelector(s),form=get('form'),message=get('textarea'),nick=get('#paper input'),send=get('[type=submit]'),status=get('[role=status]')
guest.innerHTML='<div id="peek">正在打开留言墙…</div><button>查看留言墙 / 写一张</button>'
const peek=guest.firstChild,prev=get('.pages button'),next=get('.pages button:last-child')
let page=0,request=0
function note(row){
 const el=document.createElement('div'),footer=document.createElement('small')
 el.className='sticky'
 el.style.background=colors[row.color]
 footer.textContent=(row.nickname||'匿名')+' · '+new Date(row.created_at).toLocaleDateString('zh-CN')
 el.append(row.body,footer)
 return el
}
async function loadPage(n){
 const call=++request
 try{
 const response=await fetch(api+'?select=nickname,body,color,created_at&order=created_at.desc,id.desc&limit=13&offset='+n*12,{headers,cache:'no-store',signal:AbortSignal.timeout(12000)})
 if(!response.ok)throw Error()
 const rows=await response.json()
 if(call!==request)return
 page=n
 const board=get('#notes')
 board.replaceChildren(...rows.slice(0,12).map(note))
 if(!rows.length)board.textContent='墙上还空着，来贴第一张吧 ♡'
 if(!n)peek.replaceChildren(rows.length?note(rows[0]):'还没有留言，来贴第一张吧 ♡')
 prev.disabled=!n;next.disabled=rows.length<=12
 get('.pages span').textContent='第 '+(n+1)+' 页'
 }catch{
 if(call!==request)return
 if(!peek.querySelector('.sticky'))peek.textContent='暂时读不到留言'
 const retry=document.createElement('button')
 retry.textContent='加载失败，点此重试'
 retry.onclick=()=>loadPage(n)
 get('#notes').replaceChildren(retry)
 }
}
guest.querySelector('button').onclick=()=>{wall.showModal();loadPage(0)}
get('h2 button').onclick=()=>wall.close()
prev.onclick=()=>loadPage(page-1)
next.onclick=()=>loadPage(page+1)
form.onchange=()=>get('#paper').style.background=colors[form.elements.ink.value]
message.oninput=()=>get('#remaining').textContent=message.value.length+' / 200'
form.onsubmit=async e=>{
 e.preventDefault()
 const body=message.value.trim(),nickname=nick.value.trim(),color=Number(form.elements.ink.value)
 if(!body||/https?:\/\/|www\./i.test(body+nickname)){status.textContent='请填写不含链接的留言';return}
 send.disabled=message.disabled=nick.disabled=true
 status.textContent='正在贴上…'
 try{
 const res=await fetch(api,{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({body,nickname,color}),signal:AbortSignal.timeout(15000)})
 if(!res.ok){const err=await res.json();throw Error(err.message)}
 message.value='';message.oninput();status.textContent='已贴上 ♡'
 await loadPage(0)
 }catch(err){status.textContent=err.message==='slow_down'?'请勿重复留言，或稍后再试':'暂时无法确认发布，请刷新留言墙查看。'}
 finally{send.disabled=message.disabled=nick.disabled=false}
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
loadPage(0)
})()
