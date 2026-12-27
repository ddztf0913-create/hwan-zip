function photoNotes(figure){
  const key='hwan.film.'+(figure.dataset.original?'photo-'+figure.dataset.original:figure.id)
  const oldId={'photo-06':'50','photo-07':'51'}[figure.id]
  if(oldId)try{
    const oldKey='hwan.film.photo-'+oldId
    const raw=localStorage.getItem(oldKey)
    if(raw){
      const merged=read().concat(JSON.parse(raw)).sort((a,b)=>b.time-a.time)
      localStorage.setItem(key,JSON.stringify([...new Map(merged.map(row=>[row.time,row])).values()]))
      localStorage.removeItem(oldKey)
    }
  }catch{}
  const toggle=document.createElement('button')
  figure.querySelector('figcaption').append(toggle)
  const box=document.createElement('div')
  box.id=figure.id+'-notes'
  box.hidden=true
  toggle.setAttribute('aria-controls',box.id)
  toggle.setAttribute('aria-haspopup','dialog')
  box.innerHTML='<div class="messages"></div><form><input name="nickname" aria-label="昵称（选填）" placeholder="昵称（选填）" maxlength="24"><textarea name="message" aria-label="留言" required maxlength="500" rows="3" placeholder="想对这张照片说点什么？"></textarea><button>保存留言</button></form><div role="status"></div>'
  figure.append(box)
  const form=box.querySelector('form'),list=box.firstElementChild,status=box.lastElementChild
  function read(){return JSON.parse(localStorage.getItem(key)||'[]')}
  function render(){
    toggle.textContent='♡ 留言'
    try{
      const entries=read()
      list.replaceChildren()
      if(entries.length)toggle.textContent+=' ('+entries.length+')'
      for(const entry of entries){
        const item=document.createElement('article')
        item.innerHTML='<button>删除</button><b></b><br><small></small><p></p>'
        item.querySelector('b').textContent=entry.name
        item.querySelector('small').textContent=new Date(entry.time).toLocaleString('zh-CN')
        item.querySelector('p').textContent=entry.text
        item.querySelector('button').onclick=()=>{
          if(confirm('删除这条留言吗？'))save(rows=>rows.filter(row=>row.time!==entry.time),'留言已删除')
        }
        list.append(item)
      }
    }catch{status.textContent='当前浏览器无法读取本地留言。'}
  }
  function save(change,notice){
    try{
      localStorage.setItem(key,JSON.stringify(change(read())))
      status.textContent=notice
      render()
      return true
    }catch{status.textContent='保存失败，请检查浏览器的本地存储权限和空间。'}
  }
  form.onsubmit=e=>{
    e.preventDefault()
    const field=form.elements.message,text=field.value.trim()
    if(!text){status.textContent='请先写点内容。';return}
    const entry={name:form.elements.nickname.value.trim()||'匿名',text,time:Date.now()}
    if(save(rows=>[entry,...rows],'已保存在本浏览器'))field.value=''
  }
  render()
  window.addEventListener('storage',e=>{if(e.key===key)render()})
  return {box,toggle,render}
}
const embedded=window!==parent
if(embedded)document.body.classList.add('embedded')
const photos=Array.from(document.querySelectorAll('figure'))
const viewer=document.createElement('dialog')
viewer.setAttribute('aria-labelledby','imageTitle')
viewer.innerHTML='<header><strong id="imageTitle"></strong><button aria-label="关闭">×</button></header><div class="spread"><div class="stage"><a target="_blank" rel="noopener"><img></a><nav><button>← 上一张</button><small>点击看原图</small><button>下一张 →</button></nav></div><aside><b>♡ 留言板</b><p>仅保存在当前浏览器</p></aside></div>'
document.body.append(viewer)
const side=viewer.querySelector('aside'),big=viewer.querySelector('img')
const notes=photos.map(photoNotes)
let index=-1
function show(i){
  if(index>=0)notes[index].box.hidden=true
  index=(i+photos.length)%photos.length
  const thumb=photos[index].querySelector('img'),note=notes[index]
  big.src=big.parentNode.href=thumb.src
  big.alt=thumb.alt
  viewer.querySelector('strong').textContent='♡ HWAN.zip　/　'+String(index+1).padStart(2,'0')+' of '+photos.length
  side.append(note.box)
  note.box.hidden=false
  note.render()
  if(!viewer.open)viewer.showModal()
  side.scrollTop=viewer.scrollTop=0
}
photos.forEach((f,i)=>{
  f.querySelector('a').onclick=e=>{e.preventDefault();show(i)}
  notes[i].toggle.onclick=()=>show(i)
})
viewer.querySelector('header button').onclick=()=>viewer.close()
viewer.querySelector('nav button').onclick=()=>show(index-1)
viewer.querySelector('nav button:last-child').onclick=()=>show(index+1)
viewer.onkeydown=e=>{
  if(e.target.matches('input,textarea'))return
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1))}
}
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
viewer.onclose=()=>{
  if(embedded)parent.postMessage('close-film','*')
  else if(location.hash.startsWith('#photo-'))history.replaceState(null,'',location.href.split('#')[0])
}
const first=photos.findIndex(f=>'#'+f.id===location.hash.replace('#photo-52','#photo-50'))
if(first>=0){const target=photos[first];target.id="active-"+target.id;show(first)}



