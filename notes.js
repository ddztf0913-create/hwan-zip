const embedded=window!==parent
if(embedded)document.body.classList.add('embedded')
const photos=Array.from(document.querySelectorAll('figure'))
const viewer=document.createElement('dialog')
viewer.setAttribute('aria-labelledby','imageTitle')
viewer.innerHTML='<header><strong id="imageTitle"></strong><button aria-label="关闭">×</button></header><div class="photo-view"><div class="stage"><a target="_blank" rel="noopener"><img></a><nav><button>← 上一张</button><small>点击看原图</small><button>下一张 →</button></nav></div></div>'
document.body.append(viewer)
const big=viewer.querySelector('img')

let index=-1
function show(i){

  index=(i+photos.length)%photos.length
  const thumb=photos[index].querySelector('img')
  big.src=big.parentNode.href=thumb.src
  big.alt=thumb.alt
  viewer.querySelector('strong').textContent='♡ HWAN.zip　/　'+String(index+1).padStart(2,'0')+' of '+photos.length



  if(!viewer.open)viewer.showModal()
  viewer.scrollTop=0
}
photos.forEach((f,i)=>{
  f.querySelector('a').onclick=e=>{e.preventDefault();show(i)}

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



