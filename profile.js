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
