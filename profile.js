function profileDay(date){
const y=date.getFullYear(),today=Date.UTC(y,date.getMonth(),date.getDate())
let b=Date.UTC(y,1,18)
if(b<today)b=Date.UTC(y+1,1,18)
return {today,days:(today-Date.UTC(2020,7,7))/86400000+1,left:(b-today)/86400000}
}
function paintProfile(){
const {today,days,left}=profileDay(new Date())
const badge=document.getElementById('daily')
if(badge.dataset.day===String(today))return
badge.dataset.day=today
document.querySelector('header').classList.toggle('birthday',!left)
badge.innerHTML='<div class="dates"><span>出道第 <b>'+days+'</b> 天</span><span>'+(left?'距离生日 <b>'+left+'</b> 天':'🎂 庭焕生日快乐！')+'</span></div>'
}
paintProfile()
setInterval(paintProfile,30000)
document.addEventListener('visibilitychange',paintProfile)

// 那年今日
;(() => {
 const events = [
 ['2018-12-28','《YG 宝石盒》第 7 集 · 双人组对决','https://www.youtube.com/watch?v=TsTTNIURufE'],
 ['2025-12-27','团综 · TREASURE 跟津田学「ゴイゴイスー」','https://www.youtube.com/watch?v=RrtBFyKto1Q'],
 ['2020-08-16','BOY · 出道初期的竖版直拍','BV13t4y1Q7VA'],
 ['2020-09-20','I LOVE YOU · 庭焕直拍','BV1jZ4y1N7FX?p=16'],
 ['2020-09-26','音乐中心 · 庭焕直拍','https://www.youtube.com/watch?v=gtQZUIhsfDM'],
 ['2020-11-08','MMM · 庭焕直拍','BV12p4y1k7uA?p=6'],
 ['2020-11-15','MMM · 庭焕直拍','BV12p4y1k7uA?p=19'],
 ['2023-07-08','MOVE · 黑色长发','230708.jpg'],
 ['2024-02-06','首尔艺高的毕业照','371993399-1.png'],
 ['2024-02-07','穿着校服参加毕业典礼','408311.jpg'],
 ['2024-02-10','毕业和生日一起庆祝的直播','https://weverse.io/treasure/live/3-150995680'],
 ['2024-06-06','KING KONG · 浅棕短发','240606.jpg'],
 ['2024-12-19','在 DEX 的冰箱采访里公开「庭焕套餐」','BV1uqkzYgELZ'],
 ['2024-12-21','翻唱 Confident · 中字','BV1jtk8YsEG2'],
 ['2025-03-15','YELLOW · 音乐中心直拍','BV1nMQSYGEEw'],
 ['2025-08-07','庭焕翻唱 Go Baby','BV1KPtizeEZR'],
 ['2025-09-21','PARADISE · 白金发','250921.jpg'],
 ['2026-03-28','Weverse · 庭焕吃播','BV1rRXLBLEgW'],
 ['2026-04-01','M COUNTDOWN · 深色短发合照','260401.jpg'],
 ['2026-06-11','IF I · M COUNTDOWN 个人直拍','https://www.youtube.com/watch?v=PYeuiq4-Xkg'],
 ['2026-11-14','SHOCK · 音乐中心竖版','BV1NUsV65EuG']
 ]
 const box=document.createElement('section')
 box.innerHTML='<h2>▦ 那年今日</h2><div class="pad"><div aria-live="polite"></div><button type="button">下一条 ›</button></div>'
 document.getElementById('daily').closest('section').after(box)
 const panel=box.querySelector('[aria-live]'),next=box.querySelector('button')
 let last
 function refresh(date=new Date()){
   const day=profileDay(date).today/86400000
   if(day===last)return
   last=day
   const key=new Date(day*86400000).toISOString().slice(0,10)
   const past=events.filter(([d])=>d<key)
   box.hidden=!past.length
   if(!past.length)return
   const same=past.filter(([d])=>d.slice(5)===key.slice(5))
   const dateLabel=key.slice(5).replace('-','.')
   if(!same.length){
     panel.textContent=dateLabel+' · 暂无往年同日记录'
     next.hidden=true
     next.onclick=null
     return
   }
   const list=same.sort((a,b)=>b[0].localeCompare(a[0]))
   let i=0
   function show(){
     const [d,title,target]=list[i]
     const photo=/\.(jpg|png)$/.test(target)
     const url=target.startsWith('BV')?'https://www.bilibili.com/video/'+target:target
     panel.innerHTML='<small>'+'同日回顾'+' · '+d.replaceAll('-','.')+'</small><a style="display:block;margin:8px 0 12px" href="'+url+'" target="_blank" rel="noopener">'+(photo?'<img style="display:block;width:100%;max-height:230px;object-fit:contain;margin-bottom:8px" alt="'+title+'" src="'+url+'">':'▷ ')+title+' ↗</a>'
   }
   next.hidden=list.length<2
   next.onclick=()=>{i=(i+1)%list.length;show()}
   show()
 }
 refresh()
 setInterval(()=>refresh(),30000)
 document.addEventListener('visibilitychange',()=>refresh())
})()
