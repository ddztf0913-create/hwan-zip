function hwanRef(id,label){
 const url=id.startsWith('https:')?id:'https://weibo.com/7325409868/'+id
 return '<a target="_blank" rel="noopener" href="'+url+'">'+label+' ↗</a>'
}
function hwanPages(rows){
 return '<div class="hwan-pages">'+rows.map(([title,body,...refs])=>'<div><b>'+title+'</b><p>'+body+'</p>'+refs.map(([id,label])=>hwanRef(id,label)).join('　')+'</div>').join('')+'</div>'
}
function filmAlbums(full=false){
const files=["01.jpg","02.jpg","03.jpg","04.jpg","05.jpg","06.jpg","07.jpg","08.jpg","09.jpg","10.jpg","11.jpg","12.jpg","13.jpg","14.jpg","15.jpg","16.jpg","17.jpg","18.jpg","19.jpg","20.jpg","21.jpg","22.jpg","23.jpg","24.jpg","25.jpg","26.jpg","27.jpg","28.jpg","29.jpg","30.jpg","31.jpg","32.jpg","33.jpg","34.jpg","35.jpg","36.jpg","37.jpg","38.jpg","39.jpg","40.png","41.png","42.jpg","43.jpg","44.png","45.png","46.png","47.png","48.png","49.jpg","52.png"]
return '<p><a href="film.html" target="_blank" rel="noopener">查看全部 50 张 · 写留言 ↗</a></p><details '+(full?'open':'')+'><summary style="cursor:pointer">胶卷相片 · 01–50</summary><div class="hwan-roll film-grid">'+files.map(file=>{
const num=file==="52.png"?"50":file.slice(0,2),url=''+file
return '<figure><a href="film.html#photo-'+num+'" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="'+url+'" alt="胶卷相片 '+num+'"></a><figcaption>'+num+'　<a href="film.html#photo-'+num+'" target="_blank" rel="noopener">♡ 留言</a></figcaption></figure>'
}).join('')+'</div></details>'
}
function cameraRoll(){
const pictures=[['EvS9B2AUcAQfYNK','ASAHI 的房间'],['EvS9B2BVEAUg8Iu','坐在键盘旁的 ASAHI']]
return '<div class="hwan-roll">'+pictures.map(([id,alt],i)=>`<figure><a href="${id}.jpg" target="_blank" rel="noopener"><img loading="lazy" src="${id}.jpg" alt="${alt}"></a><figcaption>0${i+1} · ${alt}<br>摄影 苏庭焕 · <a href="https://x.com/treasuremembers/status/1365924440110862337" target="_blank" rel="noopener">来源 ASAHI ↗</a></figcaption></figure>`).join('')+'</div>'
}
function addDesk(){
const art=[
'<path d="M8 5V2h6v3h3v2h2v5h2v8h-2v1H3v-1H1v-8h2V7h2V5z"/><path fill="#ff9cb2" d="M4 8h2V6h10v2h2v12H4zM2 13h1v6H2zM19 13h1v6h-1z"/><path fill="white" d="M9 3h4v2H9zM8 8h2v1h2V8h2v2h-1v1h-1v1h-2v-1H9v-1H8z"/><path d="M6 13h10v7H6z"/><path fill="#ffe1db" d="M7 14h8v5H7z"/><path d="M7 15h8v1H7zM13 16h1v2h-1z"/>',
'<path d="M5 1h12v1h1v18h-2v1h-2v-1H8v1H6v-1H4V2h1z"/><path fill="#99e0dc" d="M5 2h12v6H5zM5 9h12v10H5z"/><path fill="#e6ffff" d="M5 2h11v1H5zM5 9h1v9H5z"/><path d="M6 5h1v2H6zM6 10h1v4H6z"/><path fill="#fff" d="M11 4h4v3h-4z"/><path fill="#fb8496" d="M12 3h2v2h-2zM10 13h2v1h1v-1h2v2h-1v1h-1v1h-1v-1h-1v-1h-1z"/>',
'<path d="M1 5h8v1h2v1h9v3h2v3h-1v3h-1v3H1z"/><path fill="#f6b350" d="M2 6h6v1h2v1h9v2H4v4H2z"/><path fill="white" d="M5 9h13v2H5z"/><path fill="#ffe080" d="M5 11h16v1h-1v3h-1v3H3v-2h1v-3h1z"/><path fill="#fff6d0" d="M6 11h14v1H6zM8 14h7v2H8z"/>']
const link=(url,label)=>'<a target="_blank" rel="noopener" href="'+url+'">'+label+' ↗</a>'
const blog=link('https://blog.naver.com/lopptrd/222935617904','모나 的博客')
 const momentNote='2026.07.20 · Weverse Moment（粉丝存档）'
 const recommendations=[
  ['dusk','Sonny Zero','庭焕在 Weverse Moment 分享的歌 ♡','screenshot'],
  ['Chrome Heartbreaker','Post Malone',momentNote,null],
  ['Everything Hallelujah','Justin Bieber',momentNote,null],
  ['Dynamite','BTS',momentNote,null],
  ['Overdrive','Post Malone','2023 年《REBOOT》采访里，成员们各自选了一首给自己加油的歌，庭焕选了这首~',842],
  ['This Is War','MBLAQ','庭焕说小时候特别喜欢这首，还笑着问有谁也听过~',345],
  ['JIKJIN','TREASURE','聊到这首主打歌时，庭焕说它已经是自己心里的第一名了~',345],
  ['U','TREASURE','想换个心情的时候，庭焕推荐听这首。他觉得听完心情会变好~',345]
 ]
 function setupPlaylist(player){
  let index=0
  const screen=player.querySelector('[data-screen]')
  const tracks=player.querySelectorAll('[data-track]')
  function choose(n){
   index=(n+tracks.length)%tracks.length
   const [song,artist,note,source]=recommendations[index]
   tracks.forEach((button,i)=>{
    button.setAttribute('aria-pressed',String(index===i))
    button.style.background=index===i?'#305f96':'#fff'
    button.style.color=index===i?'white':'#245183'
   })
   screen.innerHTML='<small>♫ HWAN.MP3　0'+(index+1)+' / 0'+tracks.length+'</small><br><strong style="font-size:19px">'+song+'</strong><br>'+artist+'<p style="margin:8px 0">'+note+'</p>'+link('https://music.163.com/#/search/m/?s='+encodeURIComponent(artist+' '+song)+'&type=1','网易云搜歌')+'　'+(source==='screenshot'?'':source?link('https://magazine.weverse.io/article/view/'+source+'?lang=en','采访原文'):link('https://x.com/search?q='+encodeURIComponent('from:SOJUNGHWAN_TH 260720 Hallelujah'),'查找存档'))
  }
  tracks.forEach((button,i)=>button.onclick=()=>choose(i))
  player.querySelector('[data-prev]').onclick=()=>choose(index-1)
  player.querySelector('[data-next]').onclick=()=>choose(index+1)
  choose(0)
 }
 const playlist='<div data-playlist style="max-width:460px;margin:0 auto;padding:12px;background:#dcecff;border:1px solid #88add4;box-shadow:2px 2px #acc8e5"><div aria-live="polite" data-screen style="background:#edfffa;border:2px inset #98b8cc;padding:12px;color:#204c60"></div><div style="display:flex;justify-content:space-between;margin:10px 0"><button type="button" data-prev>◀ 上一首</button><button type="button" data-next>下一首 ▶</button></div>'+recommendations.map(([song,artist],i)=>'<button type="button" data-track style="width:100%;display:block;text-align:left;margin:4px 0;white-space:normal">0'+(i+1)+'　'+song+' · '+artist+'</button>').join('')+'</div><details style="margin-top:14px"><summary style="cursor:pointer">♡ 听歌小记 · Justin Bieber</summary><p>据粉丝整理的 2022 年 11 月 26 日直播记录，练习生时期 A 组跳过的一首歌，后来成了庭焕最喜欢的比伯歌曲，坐飞机时也在听。记录里没写歌名~</p>'+link('https://www.reddit.com/r/YGTREASURE/comments/z4huak/','直播翻译整理')+'</details>'
const items=[
['庭焕的书包','my bag',[
['相机','胶卷相册','',filmAlbums()+'<br><b>庭焕镜头下的 ASAHI</b>'+cameraRoll()],
['PODONG','画一只甜甜圈','',hwanPages([['从甜点到小伙伴','喜欢吃甜甜圈的庭焕，给自己画了个甜甜圈伙伴。PODONG 头顶那片白色是婴儿帽，小嘴巴却像个能吸走所有食物的黑洞。',['5161568464279674','设计故事']]])+
'<figure style="margin:16px 0 0"><figcaption><b>破洞全图鉴</b>　<small>点击查看原图 ↗</small></figcaption><a href="podong-guide.jpg" target="_blank" rel="noopener"><img style="display:block;width:100%;height:auto;margin-top:8px" loading="lazy" src="podong-guide.jpg" alt="TRUZ PODONG 周边全图鉴，含玩偶、挂件、文具和限定系列"></a></figure>'],
['身体乳','LOEWE 罗意威身体乳','成员夸庭焕身上好闻，他说自己抹了身体乳。在 DM 里聊起常用的 LOEWE 身体乳，他形容是「番茄、紫苏叶那种香味」。',link('https://x.com/junghwanfeed/status/2085713093942972560','成员聊天 · 粉丝翻译')],
['翻唱精选','','',allSongs()],
['MP3','','',playlist]]],
['庭焕的冰箱','fridge',[
['庭焕套餐','2024.12.19　DEX 的冰箱采访 · 정환 정식','这次和庭焕一起打开冰箱的是崔玹硕、尹材赫和 ASAHI。庭焕第一次在节目里公开了自己的便利店搭配，把拉面、炒年糕和芝士做成「庭焕套餐」。哥哥们吃完还说，要不是在打歌期，能吃下四份！',hwanRef('5113378771043980','练习生时期的庭焕定食')+'<br>'+mediaRows('dex')+link('https://sports.khan.co.kr/article/202412201656003/amp','节目报道 · 体育京乡')],
['饮料柜','今天喝哪杯？','',hwanPages([['草莓拿铁','以前大家一起点咖啡时，庭焕会选草莓拿铁。',['4965261659340951','草莓拿铁']],['芒果奶昔','后来又有了新欢，换成了芒果奶昔。',['5294277811770296','芒果奶昔']]])],
['薯片拉面','라카칩','往拉面里加一把薯片，这就是庭焕的「라카칩」。最让人好奇的是，他会趁脆吃掉，还是等它泡软呢？',blog],
['部队锅','记忆的味道 · 第二集','道荣、炡禹和庭焕凑在一起，今天的菜单是忙内组的辣味部队锅。',mediaRows('stew')],
['吃播','跟庭焕一起吃饭','想找一段下饭视频？这里有一场直播、和材赫一起吃拉面的片段，还有粉丝剪的吃播合集。',mediaRows('snacks')+'<div style="margin-top:14px;padding-top:12px;border-top:1px dashed #bad0ea"><b>28,000 韩元的一餐</b><p>庭焕和道荣出门拍 Vlog，第一站就是麻辣烫店。点开第 16 集，看看他们往碗里装了什么。</p>'+mediaRows(34)+blog+'</div>']]],
['成长档案','files',[
['益山童年','小童星的放映室','',hwanPages([
['演技课上的大嗓门','还没听过小庭焕唱歌？先听听他上表演课时有多响亮。',['5119884557816918','演技课']],
['为什么叫「桃」？','出道初期有粉丝喊他「桃」，这个昵称要追溯到小时候拍的水蜜桃广告。',['https://b23.tv/nv5AoRh','B站 · 广告']],
['Pororo 手机里的台词','手里拿着 Pororo 手机的小演员，嘴里念的却是「欠债就活不下去的男人」。',['https://b23.tv/8zq8uJx','B站 · 片段']],
['电视剧里的小客串','除了广告，庭焕小时候也客串过电视剧。',['https://b23.tv/3rq39Uy','B站 · 客串']],
['第一次想当歌手','在儿童节目里做固定小演员的那段经历，让他萌生了当歌手的念头。',['4985708974705135','节目往事'],['5089888338711107','相关片段']],
['穿上道服','从小练跆拳道的庭焕，后来成了 K-TIGERS 表演团的一员。',['5119895865661439','跆拳道'],['4984368335951196','K-TIGERS']],
['还有两种身份','拍戏之余，他还做过小模特，也学过踢足球。',['4898091234496262','模特与足球']],
['学校的击剑社','小时候学校里有击剑俱乐部，庭焕也被拉去学过击剑。',['5138361186517149','校园回忆']]
])+mediaRows(1)],
['童年广告','童年广告放映室','出道初期的昵称「桃」，就来自这支童年广告。',mediaRows(31)],
['造型手记','2023 — 2026　发色日历','', '<div class="hair-diary">'+[
 ['230708','黑色长发','MOVE'],
 ['240606','浅棕短发','KING KONG'],
 ['250921','白金发','PARADISE'],
 ['260401','深色短发','M COUNTDOWN · 合照']
].map(([date,color,stage])=>{
 const src=''+date+'.jpg',label='20'+date.match(/../g).join('.')+'　'+color
 return `<figure><a href="${src}" target="_blank" rel="noopener"><img loading="lazy" src="${src}" alt="苏庭焕 · ${label} · ${stage}"></a><figcaption><b>${label}</b><small>${stage}</small></figcaption></figure>`
}).join('')+'</div>'],
['出道舞台','2020.08.07　以 TREASURE 成员身份出道','出道那年秋天的《I LOVE YOU》和《MMM》，从明亮的校园故事到有力的舞蹈间奏。',mediaRows('boy')+mediaRows(4)+mediaRows(7)],
['首尔艺高','2021 — 2024','黄色校服、第二颗纽扣，还有哥哥们举着横幅来参加的毕业典礼。','<a href="#diary" data-school>翻开首尔艺高日记 →</a>'+birthdayLive()],
['近年舞台','2020 — 2026 · 镜头里的庭焕','按年份展开，点场次观看。海外来源里可以找到 YouTube 直拍。',stageShelf()]]]]
const desk=document.createElement('section')
desk.className='desktop'
desk.innerHTML='<h2>✧ my desktop</h2><div class="icons">'+items.map(([title,en],i)=>`<button type="button" aria-expanded="false" aria-controls="drawer"><svg aria-hidden="true" viewBox="0 0 22 22" shape-rendering="crispEdges" fill="#294670">${art[i]}</svg>${title}<small>${en}</small></button>`).join('')+'</div><div id="drawer" hidden></div>'
feed.firstElementChild.after(desk)
const buttons=desk.querySelectorAll('.icons button'),panel=desk.querySelector('#drawer')
buttons.forEach((button,i)=>button.onclick=()=>{
const close=button.getAttribute('aria-expanded')==='true'
buttons.forEach(b=>b.setAttribute('aria-expanded','false'))
panel.replaceChildren()
panel.hidden=close
if(close)return
button.setAttribute('aria-expanded','true')
const group=items[i][2]
panel.innerHTML='<div class="picks">'+group.map(([name])=>'<button type="button">'+name+'</button>').join('')+'<button type="button" aria-label="收起">×</button></div><div class="note"></div>'
const choices=panel.querySelectorAll('.picks button')
choices.forEach((choice,j)=>choice.onclick=()=>{
if(j===group.length){button.click();button.focus();return}
choices.forEach(c=>c.setAttribute('aria-pressed',String(c===choice)))
const [,title,body,extra]=group[j]
panel.querySelector('.note').innerHTML=(title?'<b>'+title+'</b>':'')+(body?'<p>'+body+'</p>':'')+extra
const player=panel.querySelector('[data-playlist]')
if(player)setupPlaylist(player)
})
choices[0].click()
})
}
document.addEventListener('click',e=>{
if(e.target.closest('[data-school]'))window.addEventListener('hashchange',()=>requestAnimationFrame(()=>document.getElementById('school-story')?.scrollIntoView()),{once:true})
})









