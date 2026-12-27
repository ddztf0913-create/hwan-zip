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
const form=document.querySelector('#guestForm'),list=document.querySelector('#guestList'),field=form.querySelector('textarea')
const read=()=>JSON.parse(localStorage.getItem('hwan.guest')||'[]')
function update(rows){
 try{localStorage.setItem('hwan.guest',JSON.stringify(rows));draw();return true}catch{alert('无法保存，请检查浏览器存储权限。')}
}
function draw(){
 list.replaceChildren()
 for(const row of read()){
 const entry=document.createElement('article'),del=document.createElement('button'),date=document.createElement('small')
 date.textContent=new Date(row.id).toLocaleDateString()
 del.textContent='×';del.setAttribute('aria-label','删除留言')
 del.onclick=()=>{if(confirm('删除这条留言吗？'))update(read().filter(r=>r.id!==row.id))}
 entry.append(del,date,document.createElement('br'),row.text);list.append(entry)
 }
}
form.onsubmit=e=>{e.preventDefault();const text=field.value.trim();if(text&&update([{text,id:Date.now()},...read()]))field.value=''}
try{draw()}catch{form.hidden=true;list.textContent='请开启浏览器本地存储。'}
})()
