const stages=[
[2026,'SHOCK',[archive.focus[1]]],
[2026,'I WANT YOUR LOVE',[['KCON LA · SERO CAM','VXbXyKQSaHM']]],
[2026,'IF I',[['06.06 音乐中心','BV1627D6REGA',1],['06.07 人气歌谣','BV1VeE96sECN',1],archive.focus[2]]],
[2025,'PARADISE',[['09.04 M COUNTDOWN','BV1nRaSzrEne',1],['09.06 音乐中心','BV1xLYTzwE2f',1],['09.21 人气歌谣','BV1henwz8EDL',1],['09.06 MBC','zllO6zWDDLQ']]],
[2025,'YELLOW',[archive.focus[0],['03.15 MBC','ECGAnH8t5cY']]],
[2024,'LAST NIGHT',[['12.15 音乐中心','BV1cik7YhE72',1],['12.15 人气歌谣','BV1N4k7YqErZ',1],['12.15 MBC','MNcnhGqMm2M']]],
[2024,'KING KONG',[['05.30 M COUNTDOWN 横版','BV1Li421U7vw',1],['06.16 人气歌谣 竖版','BV1x6421Z7R9',1],['05.30 M COUNTDOWN','pMdiCcNhe2k']]],
[2023,'BONA BONA',[['08.05 音乐中心 竖版','BV1z44y1w7S5',1],['08.13 人气歌谣 横版','BV1SF411y7L8',1],['SUMMER SONIC 音乐节','BV1E84y1Z7Te',1],['08.06 SBS','vr9mVWN41Oc']]],
[2023,'MOVE · T5',[['舞台镜面版','BV1Xp4y177U9',1],['07.13 M COUNTDOWN','MUNRPAOhjD0']]],
[2022,'HELLO',[['庭焕直拍合集','BV1hG4y1H7SM',1],['4K 直拍合集','BV13R4y1R7ic',1],['10.13 M COUNTDOWN','f5ZW8oDuJaw']]],
[2022,'JIKJIN',[['03.13 SBS 近景','p0KGTGmRgvA'],['加映 · M COUNTDOWN 法国场','6AeC80bfh6Q']]],
[2021,'MY TREASURE',[['01.31 SBS 人气歌谣','Pusk1q7dWJI']]],
[2020,'MMM',archive[7]],
[2020,'I LOVE YOU',archive[4].slice(0,2)],
[2020,'BOY',[...archive.boy,['08.16 SBS','hhex4YM8Nng']]]
]
function stageShelf(){
return '<div class="music"><b>个人直拍 · 按舞台年份</b>'+[...new Set(stages.map(s=>s[0]))].map(year=>{
const group=stages.filter(s=>s[0]===year)
return '<details '+(year===2026?'open':'')+'><summary>'+year+'　'+group.map(s=>s[1]).join(' / ')+'</summary>'+group.map(([y,song,rows])=>{
const key='stage'+stages.findIndex(s=>s[1]===song)
archive[key]=rows.map(([name,id,p])=>[p?name:'YouTube · '+name,id,p])
return '<div class="track"><b>'+song+'</b>'+mediaRows(key)+(rows.some(r=>r[2])?'':'<a target="_blank" rel="noopener" href="https://search.bilibili.com/all?keyword='+encodeURIComponent('苏庭焕 '+song+' 直拍')+'">在 B 站搜索 ↗</a>')+'</div>'
}).join('')+'</details>'
}).join('')+'</div>'
}
function coverPlaylist(){
const extras={2:archive.fullsong[1],5:archive.fullsong[2],10:archive.bieber[0],14:archive.bieber[1],15:archive.fullsong[0]}
const tracks=[...covers,[10,'Confident · Justin Bieber'],[14,'Go Baby · Justin Bieber']].sort((a,b)=>b[0]-a[0])
return tracks.map(([p,name,tweet])=>({p,name,tweet,rows:[...[extras[p]].filter(Boolean),['合集 P'+p,'BV13N3261Epr',p]]}))
}
function allSongs(){
const tracks=coverPlaylist()
return '<div class="music"><b>翻唱精选 · 15 首个人与合作翻唱</b>'+tracks.map(({p,name,tweet,rows})=>{
const key='sing'+p
archive[key]=rows
const url=tweet?'https://x.com/treasuremembers/status/'+tweet:p===15?'https://weverse.io/treasure/artist/1-170140648':''
return '<details><summary>'+name+'</summary>'+mediaRows(key)+(url?'<a target="_blank" rel="noopener" href="'+url+'">'+(tweet?'X':'Weverse')+' 原帖 ↗</a>':'')+'</details>'
}).join('')+'<details><summary>特别收录 · WHISTLE 房间合奏</summary>'+mediaRows(2)+'</details></div>'
}
