function profileDay(date){
const y=date.getUTCFullYear(),today=Date.UTC(y,date.getUTCMonth(),date.getUTCDate())
let b=Date.UTC(y,1,18)
if(b<today)b=Date.UTC(y+1,1,18)
return {today,days:(today-Date.UTC(2020,7,7))/86400000+1,left:(b-today)/86400000}
}
function paintProfile(){
const {today,days,left}=profileDay(new Date(Date.now()+9*3600000))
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
 ["2022-01-01","新年第一天 · TREASURE 公开回归海报","https://www.newsis.com/view/NISX20220101_0001709684"],
 ["2024-01-02","巡演公告 · REBOOT 埼玉首场开放官方转票","https://ygex.jp/treasure/news/detail.php?id=1113286"],
 ["2023-01-03","HELLO 日本巡演 · 埼玉首日","https://ygex.jp/treasure/live/tour.php?id=1002122"],
 ["2021-01-04","首张正规专辑 · 12 首歌的曲目单公开","https://www.soompi.com/article/1445701wpp/treasure-announces-comeback-date-drops-teaser-for-1st-full-length-album"],
 ["2021-01-05","庭焕的 MY TREASURE 歌词海报","https://www.soompi.com/article/1445701wpp/treasure-announces-comeback-date-drops-teaser-for-1st-full-length-album"],
 ["2024-01-06","REBOOT 日本巡演 · 福冈巨蛋开场","https://ygex.jp/en/treasure/live/tour.php?id=1002370"],
 ["2023-01-07","第 37 届金唱片 · BOY、JIKJIN 串烧","https://www.youtube.com/watch?v=ygVk-aP9Ehw"],
 ["2024-01-08","YG 报道 · 回看福冈巨蛋的演出","https://ygfamily.com/en/news/report/5705"],
 ["2021-01-09","MY TREASURE · MV 预告","https://www.youtube.com/watch?v=nPAfTb_ipzU"],
 ["2026-01-10","PULSE ON 日本巡演 · 横滨 K Arena","https://ygex.jp/en/treasure/live/tour.php?id=1002804"],
 ["2021-01-10","首张正规专辑 · 倒计时一天海报","https://www.soompi.com/article/1445701wpp/treasure-announces-comeback-date-drops-teaser-for-1st-full-length-album"],
 ["2021-01-11","MY TREASURE · 官方 MV","https://www.youtube.com/watch?v=p9LLoijPQfg"],
 ["2021-01-12","MY TREASURE · MV 幕后","https://www.youtube.com/watch?v=mmK322cds6A"],
 ["2021-01-13","T.M.I 17 · 跟着成员看 MV 片场","https://www.youtube.com/watch?v=rWJUQ_4MGOU"],
 ["2021-01-14","MY TREASURE · M COUNTDOWN 回归舞台","https://www.youtube.com/watch?v=NA0TcNgFFHg"],
 ["2021-01-15","TREASURE MAP 第二季预告","https://www.youtube.com/watch?v=XA6C6igdOtI"],
 ["2020-01-16","TREASURE MAP 01 · 288 人份吃播（YouTube 日期）","https://www.youtube.com/watch?v=VSLZc7FAL-s"],
 ["2021-01-17","MY TREASURE · 人气歌谣舞台","https://www.youtube.com/watch?v=ALTD9IMdsGY"],
 ["2019-01-18","《YG 宝石盒》决赛 · 庭焕入选出道组","https://www.soompi.com/article/1298113wpp/yg-announces-final-member-upcoming-group-yg-"],
 ["2021-01-19","MY TREASURE · 练习室版","https://www.youtube.com/watch?v=x0tW4mqmLyU"],
 ["2022-01-20","庭焕的 THE SECOND STEP 概念照","https://www.soompi.com/article/1507792wpp/watch-treasure-unveils-long-awaited-comeback-date-for-1st-mini-album-the-second-step-chapter-one"],
 ["2021-01-21","MY TREASURE · M COUNTDOWN","https://www.youtube.com/watch?v=sbRgAfOow5I"],
 ["2021-01-22","TREASURE MAP 30 · 参观 YG 新大楼","https://www.youtube.com/watch?v=VLHgd4XAfSY"],
 ["2022-01-23","庭焕个人概念短片 · THE SECOND STEP","https://www.youtube.com/watch?v=IUGTOxdYuEw"],
 ["2021-01-24","MY TREASURE · 人气歌谣现场","https://www.youtube.com/watch?v=cXdhTSy_NS0"],
 ["2019-01-25","《YG 宝石盒》· 庭焕的感谢视频","https://www.youtube.com/watch?v=iJx4hTbRB4M"],
 ["2022-01-26","JIKJIN · 团体视觉短片","https://www.youtube.com/watch?v=Vdo0hSKkcOc"],
 ["2022-01-27","庭焕的 JIKJIN 歌词海报","https://www.soompi.com/article/1507792wpp/watch-treasure-unveils-long-awaited-comeback-date-for-1st-mini-album-the-second-step-chapter-one"],
 ["2023-01-28","HELLO · 大阪京瓷巨蛋首场","https://ygex.jp/treasure/live/tour.php?id=1002234"],
 ["2023-01-29","HELLO · 大阪京瓷巨蛋收官场","https://ygex.jp/treasure/live/tour.php?id=1002234"],
 ["2021-01-29","TREASURE MAP 31 · 追击战","https://www.youtube.com/watch?v=A5VFnqPE_9s"],
 ["2022-01-30","JIKJIN · 庭焕个人视觉短片合集页","https://www.soompi.com/article/1507792wpp/watch-treasure-unveils-long-awaited-comeback-date-for-1st-mini-album-the-second-step-chapter-one"],
 ["2021-01-31","庭焕个人直拍 · MY TREASURE 人气歌谣","https://www.youtube.com/watch?v=Pusk1q7dWJI"],
 ["2023-12-01","TREASURE MAP 73 · 穿搭检查","https://www.youtube.com/watch?v=4nPMgGoT_BM"],
 ["2021-12-02","《男高怪谈》第 4 集预告","https://www.youtube.com/watch?v=C7r70dtCah8"],
 ["2021-12-03","《男高怪谈》第 4 集","https://www.youtube.com/watch?v=lF1acM33e9E"],
 ["2024-12-04","YG 中文报道 · LAST NIGHT 预告","https://ygfamily.com/cn/news/report/6548"],
 ["2024-12-05","LAST NIGHT · 官方 MV","https://www.youtube.com/watch?v=eBrvBlnhR9c"],
 ["2020-12-06","MAMA · BOY + I LOVE YOU","https://www.youtube.com/watch?v=5UkQFqqSbXI"],
 ["2020-12-06","MAMA · MMM","https://www.youtube.com/watch?v=OhHuNI8lX7A"],
 ["2023-12-07","TREASURE MAP 74 · 先导片","https://www.youtube.com/watch?v=LpNIcGs-Zuw"],
 ["2023-12-08","TREASURE MAP 74 · 干不完的农活","https://www.youtube.com/watch?v=2MLHid80Ktw"],
 ["2021-12-09","《男高怪谈》第 5 集预告","https://www.youtube.com/watch?v=n_Mx9V4Hoxw"],
 ["2021-12-10","《男高怪谈》第 5 集","https://www.youtube.com/watch?v=I1BukJmCQWA"],
 ["2024-12-11","LAST NIGHT · 录音花絮","https://www.youtube.com/watch?v=xsYSgWw0bAI"],
 ["2024-12-12","LAST NIGHT · 舞蹈版发布","https://www.youtube.com/watch?v=1662wSi7nes"],
 ["2024-12-13","TREASURE 的绅士指南","https://www.youtube.com/watch?v=jKKfbYRos3g"],
 ["2023-12-14","TREASURE MAP 75 · 巴黎篇","https://www.youtube.com/watch?v=PTEu9QnZISc"],
 ["2023-12-15","MAMA · 庭焕 MOVE 直拍发布","https://www.youtube.com/watch?v=4meiU1y2_N4"],
 ["2024-12-15","LAST NIGHT · 人气歌谣舞台","https://www.youtube.com/watch?v=wcRuBqN85co"],
 ["2024-12-16","人气歌谣 · 庭焕 LAST NIGHT 直拍发布","https://www.youtube.com/watch?v=k4CU2Qd2-bo"],
 ["2021-12-17","《男高怪谈》第 6 集","https://www.youtube.com/watch?v=qWU3HOH8Z7s"],
 ["2024-12-18","Re:all TREASURE 13 · 大阪美食之旅","https://www.youtube.com/watch?v=VtjMPZgy4yU"],
 ["2024-12-20","LAST NIGHT · MV 幕后","https://www.youtube.com/watch?v=dH6N_btN3rg"],
 ["2024-12-21","Cultwo Show · LAST NIGHT 现场","https://www.youtube.com/watch?v=O7K5P69J5z8"],
 ["2022-12-22","圣诞特辑 · SANTA COMPANY","https://www.youtube.com/watch?v=v1KAICL-TQg"],
 ["2021-12-23","《男高怪谈》第 7 集预告","https://www.youtube.com/watch?v=l-j2jp8MyP0"],
 ["2021-12-24","《男高怪谈》第 7 集","https://www.youtube.com/watch?v=9dMLgaedyfA"],
 ["2024-12-24","TREASURE 圣诞特别直播","https://weverse.io/treasure/live/0-153856098"],
 ["2024-12-25","SBS 歌谣大战 · LAST NIGHT 全景舞台","https://www.youtube.com/watch?v=jbbCXSuRvoE"],
 ["2020-12-26","SBS 歌谣大战 · 舞台练习室","https://www.youtube.com/watch?v=xU9ZA4apPaU"],
 ["2021-12-27","庭焕的镜头 · TMI_LOG 11","https://www.youtube.com/watch?v=AGRGLXtJM1E"],
 ["2024-12-27","Re:all TREASURE 15 · MAMA 幕后","https://www.youtube.com/watch?v=suH3omfZv6Q"],
 ["2022-12-29","TREASURE 年末派对","https://www.youtube.com/watch?v=wofqbYdjzsY"],
 ["2021-12-30","《男高怪谈》第 8 集预告","https://www.youtube.com/watch?v=sdPY04o6GsE"],
 ["2021-12-31","《男高怪谈》大结局","https://www.youtube.com/watch?v=kiJDaYKqteo"],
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
 const picker=document.createElement('select')
 picker.setAttribute('aria-label','选择回顾日期或返回今天')
 picker.style.cssText='width:100%;margin-top:8px;padding:5px;color:#255ea3;background:#f5faff;border:1px solid #8db5e5;font:inherit'
 picker.add(new Option('今天 · 翻看其他日期',''))
 for(const month of ['01','12']){
   const group=document.createElement('optgroup')
   group.label=Number(month)+' 月'
   for(let n=1;n<=31;n++)group.append(new Option(group.label+' '+n+' 日',month+'-'+String(n).padStart(2,'0')))
   picker.add(group)
 }
 next.after(picker)
 let last
 picker.onchange=()=>{last=null;refresh()}
 function refresh(date=new Date()){
   const day=profileDay(date).today/86400000
   if(day===last)return
   if(last!=null)picker.value=""
   last=day
   const key=new Date(day*86400000).toISOString().slice(0,10)
   const past=events.filter(([d])=>d<key)
   box.hidden=!past.length
   if(!past.length)return
   const selected=picker.value||key.slice(5)
   const same=past.filter(([d])=>d.slice(5)===selected)
   const dateLabel=selected.replace('-','.')
   if(!same.length){
     panel.textContent=dateLabel+' · 暂无往年同日记录'
     next.hidden=true
     next.onclick=null
     return
   }
   const personal=item=>Number(/庭焕|翻唱/.test(item[1]))
   const list=same.sort((a,b)=>personal(b)-personal(a)||b[0].localeCompare(a[0]))
   let i=0
   function show(){
     const [d,title,target]=list[i]
     const photo=/\.(jpg|png)$/.test(target)
     const url=target.startsWith('BV')?'https://www.bilibili.com/video/'+target:target
     panel.innerHTML='<small>'+(picker.value?'往年回顾':'同日回顾')+' · '+d.replaceAll('-','.')+'</small><a style="display:block;margin:8px 0 12px" href="'+url+'" target="_blank" rel="noopener">'+(photo?'<img style="display:block;width:100%;max-height:230px;object-fit:contain;margin-bottom:8px" alt="'+title+'" src="'+url+'">':'▷ ')+title+' ↗</a>'
   }
   next.hidden=list.length<2
   next.onclick=()=>{i=(i+1)%list.length;show()}
   show()
 }
 refresh()
 setInterval(()=>refresh(),30000)
 document.addEventListener('visibilitychange',()=>refresh())
})()
