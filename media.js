const archive={
34:[['麻辣烫 · TMI_LOG EP.16 金道荣 × 苏庭焕｜盒首中字','BV1tP4y187km',16],['Weverse 官方正片','https://weverse.io/treasure/media/2-83361346']],
1:[['跆拳道表演 · P25','BV1mT4y1c77B',25],['童星时期 · 电视剧片段 1','BV1mT4y1c77B',23],['童星时期 · 电视剧片段 2','BV1mT4y1c77B',24],['K-TIGERS 官方应援帖','https://x.com/ktigers_ent/status/1082146410621878274']],
2:[['房间合奏 · 中字 P11','BV1rE411K7Aa',11]],
4:[['I LOVE YOU · 200920 庭焕直拍','BV1jZ4y1N7FX',16],['200926 MBC 庭焕直拍','gtQZUIhsfDM'],['I LOVE YOU · 官方 MV','BV1jZ4y1N7FX',1]],
5:[['BLACKPINK · How You Like That｜周偶 EP.479 团体翻跳','BV1NA411J7g6',1],['2020 舞蹈串烧 · 片尾全员跳 How You Like That','XTVeJS_Tnr8'],['BLACKPINK · Kill This Love｜埼玉 Fan Concert 翻跳','XmuS01oKdtk'],['BLACKPINK · Kill This Love｜四人版现场音源','_Yd3E_yPcws'],['与 BABYMONSTER 的 Chiquita 合跳 LOW 挑战','7nTThuoL2A4']],
7:[['MMM · 201115 庭焕直拍 P19','BV12p4y1k7uA',19],['MMM · 201108 庭焕直拍 P6','BV12p4y1k7uA',6]],
28:[['童年照 · IDN Times 第 5 项','https://www.idntimes.com/hype/entertainment/12-potret-masa-kecil-member-treasure-bikin-gemas-01-qwkqj-r592tf'],['儿童节童年照合集 · KProfiles 论坛','https://kprofiles.com/forums/threads/treasure-drop-cute-childhood-images-for-the-childrens-day.21523/'],['跆拳道与童星时期 · 图文回顾（日文）','https://kkkk-pop.com/treasure-junghwan-profile/']],
31:[['EBS《모여라 딩동댕》企鹅装出演介绍（日文）','https://kkkk-pop.com/treasure-junghwan-profile/'],['小时候拍的广告 · 中字','BV1Sb411v7vv',1],['水蜜桃广告 · P26','BV1mT4y1c77B',26]]
}
function mediaRows(n){

const links=[]
const clips=(archive[n]||[]).map(([name,id,p],i)=>{
if(!p){
const url=id.startsWith('https://')?id:'https://www.youtube.com/watch?v='+id
links.push('<div class="clip"><a target="_blank" rel="noopener" href="'+url+'">'+name+' ↗</a></div>')
return ''
}
return '<div class="clip"><button type="button" aria-expanded="false" data-clip="'+n+'-'+i+'">▷ '+name+'</button> <a target="_blank" rel="noopener" href="https://www.bilibili.com/video/'+id+'/?p='+p+'">B站 ↗</a></div>'
}).join('')
return clips+(links.length?'<details><summary style="cursor:pointer;color:#597797;font-size:12px">'+(n===28?'童年照片 · ':'')+'海外来源（可选）</summary>'+links.join('')+'</details>':'')
}
function stopClip(){
document.querySelectorAll('.clip iframe').forEach(f=>{
f.parentElement.querySelector('button').setAttribute('aria-expanded','false')
f.remove()
})
}
document.addEventListener('click',e=>{
const b=e.target.closest('[data-clip]')
if(!b)return
const playing=b.getAttribute('aria-expanded')==='true'
stopClip()
if(playing)return
const [n,i]=b.dataset.clip.split('-')
const [name,id,p]=archive[n][i]
const frame=document.createElement('iframe')
frame.title=name
frame.allow='autoplay; fullscreen; picture-in-picture'
frame.src='https://player.bilibili.com/player.html?bvid='+id+(n==='34'?'&cid=760992358':'')+'&page='+p+'&p='+p+'&danmaku=0&autoplay=1'
b.setAttribute('aria-expanded','true')
b.parentElement.append(frame)
})
document.addEventListener('toggle',e=>{
if(e.target.matches('details:not([open])')&&e.target.querySelector('.clip iframe'))stopClip()
},true)




archive.sopa=[['苏庭焕的毕业 · 盒首中字','BV1tw4m1R78f',1],['Newsen 4K · 拿着毕业证的庭焕','NflqXZmFIP0'],['现场采访 · 毕业后想做什么？','k_z9Lfzww5M']]
archive.button=[
['第二个纽扣要送给最珍贵的人','BV1xH4y1Y7dN',1],
['苏庭焕和他的第二颗纽扣','BV1zH4y1Y7TW',1],
['苏庭焕校服合集','BV1ZH4y1a7Vs',1],
['毕业现场 · @kchartsmaster','https://x.com/kchartsmaster/status/1755062718896250968'],
['成员们和庭焕的毕业短片 · @iksanpjw','https://x.com/iksanpjw/status/1755201336352903442']]
archive.iksan=[['益山组 · 首尔艺高校服剪辑｜Teurejo10','oFpu1D_H8Zg']]
archive.reels=[['Instagram · 忙内毕业快乐 🎓','https://www.instagram.com/reel/C3ClwJnOEQA/'],['Instagram · Beyond proud 🩵','https://www.instagram.com/reel/C3C6ToEJzXO/']]

archive.dex=[['DEX 的冰箱采访 · TREASURE 四人篇｜森林木莉 中字','BV1uqkzYgELZ',1]]
archive.bieber=[['2024.12.21　Confident · 中字','BV1jtk8YsEG2',1],['2025.08.07　Go Baby · 庭焕翻唱','BV1KPtizeEZR',1],['Confident · 合集 P10','BV13N3261Epr',10],['Go Baby · 合集 P14','BV13N3261Epr',14]]
const covers=[
[12,'Misery · Maroon 5','1891503174223110367'],
[8,'Chi-ka · Tabber / DEAN（和道荣）','1846195733827145868'],
[1,'Dazed & Confused · Ruel'],[2,'GROWING UP IS _____ · Ruel'],
[3,'want YOU · Tabber'],[4,'Tommy Lee · Tyla Yaweh / Post Malone'],
[5,'東京フラッシュ · Vaundy'],[6,'Green Thumb · Post Malone'],
[7,'BLEED · The Kid LAROI'],[9,'TASTE · Tabber / Syd（和 HARUTO）'],
[11,'007 · Tabber / Syd'],[13,'Boy For the Weekend · Marc Indigo'],[15,'走在记忆中的时间 · NELL（feat. TWLV）']]
function coverShelf(){
return '<div style="margin:14px 0"><b>♫ 庭焕翻唱集</b><p>有 X 原帖索引的两首 · 点歌名播放 B 站版</p>'+covers.map(([page,name,tweet],i)=>{
const key='song'+page
archive[key]=[[name,'BV13N3261Epr',page]]
return (i===2?'<details><summary style="cursor:pointer;color:#255ea3">继续听 · B 站合集另外 11 首</summary>':'')+mediaRows(key)+(tweet?'<a style="font-size:12px" target="_blank" rel="noopener" href="https://x.com/treasuremembers/status/'+tweet+'">查看 @treasuremembers 原帖 ↗</a>':'')
}).join('')+'</details></div>'
}
archive.boy=[['2020.08.16 · BOY 竖版直拍','BV13t4y1Q7VA',1],['同场横版直拍','BV13t4y1Q7VA',2]]
archive.focus=[['2025.03.15 · YELLOW 音乐中心直拍','BV1nMQSYGEEw',1],['2026.11.14 · SHOCK 音乐中心竖版','BV1NUsV65EuG',1],['2026.06.11 · IF I｜M COUNTDOWN 个人直拍','PYeuiq4-Xkg']]
archive.stew=[['记忆的味道 EP.2 · 辣味部队锅｜官方中字','BV1jnCJzkEkX',1]]
archive.snacks=[['2026.03.28 · Weverse 吃播｜机翻中字','BV1rRXLBLEgW',1],['材赫和庭焕 · 拉面时间','BV1jE411T7Fu',1],['忙内还在长身体 · 粉丝吃播合集','BV1FK411j7h5',1]]
archive.fullsong=[['走在记忆中的时间 · NELL（feat. TWLV）完整版','BV1PXZUBsEQf',1],['GROWING UP IS _____ · ASAHI 编曲｜歌词版','BV17t421T7aK',1],['東京フラッシュ · Vaundy｜单曲版','BV1yNYeeVEG9',1]]
function listeningNote(){
return '<div class="note"><b>♫ 翻唱精选 · 完整版和歌词版</b>'+mediaRows('fullsong')+'<a target="_blank" rel="noopener" href="https://weverse.io/treasure/artist/1-170140648">庭焕的 Weverse 原帖 · 기억을 걷는 시간 ↗</a></div>'
}
function recentClips(){
return '<details open><summary style="cursor:pointer;color:#255ea3">新收录 · 舞台与吃播</summary>'+['boy','focus','stew','snacks'].map(k=>'<article>'+mediaRows(k)+'</article>').join('')+'</details>'
}

archive.mv=[archive[4][2]]
