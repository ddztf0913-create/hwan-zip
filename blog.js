const pages={home:'首页',about:'资料',diary:'日记',photos:'相册',videos:'视频'}
const box=(name,body)=>'<section><h2>'+name+'</h2><div class="pad">'+body+'</div></section>'
let entries=[]
const urls=[]
let latestOpen=true
function setupLatest(){
 const panel=feed.querySelector('#list').parentElement
 const heading=panel.previousElementSibling
 panel.id='latestEntries'
 const toggle=document.createElement('button')
 toggle.type='button'
 toggle.setAttribute('aria-controls',panel.id)
 toggle.style.cssText='display:flex;align-items:center;justify-content:space-between;width:100%;margin:0;padding:7px 11px;font:inherit;color:inherit;cursor:pointer;background:transparent;border:0;box-shadow:none'
 toggle.textContent=heading.textContent
 const icon=document.createElement('span')
 icon.setAttribute('aria-hidden','true')
 icon.style.color='#5984b3'
 toggle.append(icon)
 heading.classList.add('latestHeading')
 const style=document.createElement('style')
 style.textContent='h2.latestHeading{padding:0}h2.latestHeading:after{content:none}#latestEntries[hidden]{display:none}'
 heading.replaceChildren(style,toggle)
 function sync(){
   panel.hidden=!latestOpen
   toggle.setAttribute('aria-expanded',String(latestOpen))
   icon.textContent=latestOpen?'− □':'+ □'
 }
 toggle.onclick=()=>{latestOpen=!latestOpen;sync()}
 sync()
}
function render(){
urls.splice(0).forEach(u=>URL.revokeObjectURL(u))
const key=Object.hasOwn(pages,location.hash.slice(1))?location.hash.slice(1):'home'
const savedDesk=document.querySelector(".desktop")
nav.innerHTML=Object.keys(pages).map(k=>'<a href="#'+k+'" class="'+(key===k?'on':'')+'">'+k+'</a>').join('')
feed.innerHTML=(key==='home'?box('✉ welcome !','<b>欢迎来到庭焕的小站 ♡</b><p>把喜欢的瞬间，存进这个小小的文件夹里。</p><button onclick="add()">＋ 写日记 / 加照片或视频</button>'):'')+(key==='about'?box('♡ about me / 个人档案',`
<b style="font-size:20px">苏庭焕　소정환</b><br><small>SO JUNG HWAN　/　TREASURE</small>
${Object.entries({'出生日期':'2005 年 2 月 18 日','出生地':'韩国全北益山市','国籍':'韩国','星座 / 生肖':'水瓶座 · 鸡','血型':'B 型','所属公司':'YG Entertainment','组合':'TREASURE · 忙内','出道日期':'2020 年 8 月 7 日','队内担当':'声乐、舞蹈','MBTI':'ISTJ（原博记录）','就读学校':'益山金马小学 → 新水中学 → 首尔表演艺术高中'}).map(([k,v])=>'<div style="display:grid;grid-template-columns:6em auto;border-bottom:1px dashed #bad0ea;padding:6px 0"><span style="color:#597797">'+k+'</span>'+v+'</div>').join('')}
<p style="margin-top:15px">出道前，庭焕曾是跆拳道表演团 K-TIGERS 的一员。2024 年 2 月 7 日，他参加了首尔艺高的毕业典礼。</p>
<a href="#diary" data-school>翻开日记 · 首尔艺高的苏庭焕 →</a>
<p style="margin-top:20px">资料来源　<a href="https://ygfamily.com/en/artists/treasure/profile" target="_blank" rel="noopener">YG 官网</a> · <a href="https://kprofiles.com/junghwan-treasure-profile/" target="_blank" rel="noopener">KProfiles</a> · <a href="https://enews.imbc.com/News/ViewAmp/408311" target="_blank" rel="noopener">iMBC</a><br>延伸阅读　<a href="https://en.namu.wiki/w/%EC%86%8C%EC%A0%95%ED%99%98" target="_blank" rel="noopener">Namu Wiki · 소정환 ↗</a></p>`):box(key==='home'?'✎ latest entries':key+' / '+pages[key],(key==='home'?'':'<button onclick="add()">＋ 添加内容</button>')+'<div id="list"></div>'))
if(key==='about'){feed.insertAdjacentHTML('beforeend',monaProfile());return}
const rows=entries.filter(e=>key==='home'||e.kind===key)
if(['home','diary'].includes(key))rows.push({candyStory:true},{school:true},{kind:'diary',title:'第一篇　为什么叫 HWAN.zip？',body:'想象一下，如果庭焕有一个 2005 年风格的个人博客……\n这里会放一些我觉得有趣并且值得记录的事情！（没有说不放进来的就不有趣的意思嗯对·······）',date:'站长手记'})
if(key==='videos'||key==='photos')list.innerHTML=(key==='photos'?filmAlbums(true)+uniformPhotos():stageShelf()+allSongs()+birthdayLive())+(key==='photos'?[28]:['stew','snacks','dex','button','sopa','iksan','reels','mv',1,5,31,34]).map(n=>'<article>'+mediaRows(n)+'</article>').join('');else if(!rows.length)list.innerHTML='<p>还没有收藏，来添加第一份吧。</p>'
rows.forEach(show)
if(key==='home'){setupLatest();if(savedDesk)feed.firstElementChild.after(savedDesk);else addDesk();addTravelMap()}
}
function show(e){
if(e.candyStory){
 const entry=document.createElement('article')
 entry.style.whiteSpace='normal'
 entry.id='candy-story'
 const hip='https://www.hip-kr.com/original_interview/?bmode=view&idx=172429356'
 entry.innerHTML='<small>2025 — 2026　/　dear Candy ♡</small><h3>家里多了一朵棉花糖</h3>'+
 '<p>庭焕妈妈为 Candy 开的 Instagram　'+hwanRef('https://www.instagram.com/socandy0310/','@socandy0310')+'</p>'+
 '<div class="candy-intro"><figure><a href="together.jpg" target="_blank" rel="noopener"><img src="together.jpg" loading="lazy" alt="庭焕把 Candy 举到脸前，露出一头金发"></a><figcaption>庭焕和 Candy ♡</figcaption></figure><figure><a href="nap.jpg" target="_blank" rel="noopener"><img loading="lazy" src="nap.jpg" alt="Candy 蜷在毯子里睡觉，露出一只小爪子"></a><figcaption>2025.07.18　'+hwanRef('https://weverse.io/treasure/artist/3-204414902','道荣 · Weverse')+'</figcaption></figure>'+
 '<div><b>小狗的名字</b><p>2025 年，庭焕家多了一只小狗。按粉丝的记录，她那身蓬松的毛让庭焕想到了棉花糖，于是就叫她 Candy。</p>'+hwanRef('5191210969077064','名字的由来 · 微博')+
 '</div></div>'+
 '<div class="hwan-pages"><div><b>如果 Candy 会说话……</b><p>她开口的第一句话会是什么？庭焕猜是「같이 놀자！」（一起玩吧！）。他一回家，Candy 就会叼着玩偶跑过来，前身趴低，尾巴翘得高高的。原来她早就这样邀请过他好多次了。</p>'+
 '<b>再陪我一会儿</b><p>庭焕说，隔了好久再回家，Candy 迎接他的劲头比以前还足。可等他要出门，她又一路跟在身后，像在挽留他。每次不得不走，他都觉得抱歉，也舍不得。</p>'+hwanRef(hip,'HIP · 庭焕采访原文')+'</div>'+
 '<div><b>小主人也会吃醋</b><p>要是 Candy 和别人玩得太亲，庭焕看了也会有点委屈。</p>'+hwanRef('5212488800668487','庭焕和 Candy · 微博')+'</div></div>'+
 '<details class="candy-clips"><summary>▷ Candy 小放映室 · YouTube 粉丝剪辑</summary>'+hwanRef('https://www.youtube.com/watch?v=qsw6WI3zKnA','和庭焕长得好像的 Candy')+'<br>'+hwanRef('https://www.youtube.com/watch?v=ALST8Spi0Cs','小天使 Candy · 庭焕生日剪辑')+'</details>'
 list.append(entry)
 return
}
if(e.school){
const post=document.createElement('article')
post.style.whiteSpace='normal'
post.id='school-story'
const gallery=(id,files)=>'<div style="display:flex;gap:6px;margin-bottom:14px">'+files.map((ext,i)=>{
const src=''+id+'-'+(i+1)+'.'+ext
return '<a style="flex:1;max-width:300px" href="'+src+'" target="_blank" rel="noopener"><img loading="lazy" style="height:auto;object-fit:contain" src="'+src+'" alt="苏庭焕 · 原帖配图 '+(i+1)+'"></a>'
}).join('')+'</div>'
post.innerHTML=`<small>2021 — 2024　/　school days ♡</small>
<h3 style="margin:5px 0 12px">首尔艺高的苏庭焕</h3>
${gallery(355584136,["gif"])}<b>2021.06.28　看完实技视频之后</b>
<p>有位粉丝翻了好些视频找庭焕。终于看到他出镜，先感叹他好上镜，又说镜头里的他比想象中还高。写到最后，已经开始想自己也去读实用舞蹈科了……</p>
<b>2024.02.06　毕业照先到了</b>
<p>毕业典礼前一天，有人晒出了庭焕的毕业照。配文短得可爱，意译过来就是「果然是爱豆啊……拍得真好。」</p>
${gallery(371993399,["png","jpg","jpg"])}<b>2024.02.07　穿校服的最后一天？</b>
<p>✂✂　<a href="https://weverse.io/treasure/moment/1039951610d967c54d192136760abf97/post/4-150437517" target="_blank" rel="noopener">庭焕 · 毕业日 Weverse Moment ↗</a></p><p>「我们庭焕，毕业快乐🥳」<br><a href="https://weverse.io/treasure/artist/4-150447432" target="_blank" rel="noopener">道荣 · Weverse 2024.02.07 10:01 ↗</a></p><blockquote style="margin:14px 0;padding:10px 14px;border-left:3px solid #98bfe9;background:#eff7ff">谢谢大家祝我毕业快乐！这场毕业典礼过得太幸福了，幸福到觉得自己收到的爱多得都快承受不起了。以后我会成为更帅气的大人庭焕，再来和大家见面。请多多期待，祝大家今天也过得开心～⭐️💛<br><a href="https://x.com/treasuremembers/status/1755078246251864295" target="_blank" rel="noopener">庭焕 · 2024.02.07 毕业感言（中译）｜X 原文 ↗</a></blockquote><p>庭焕上台时，哥哥们在台下举着横幅喊他的名字。有人想起他从出道起就一边上学一边跑行程，给他留了一句「这四年辛苦啦，毕业快乐」。</p>
${gallery(372003543,["jpg","jpg","jpg"])}<p>另一位粉丝惦记的却是他的头发。之前怎么念叨都不剪，怎么一毕业就剪了呀？笑完又补了一句，剪短了配校服还真好看。ㅋㅋ</p>
${uniformPhotos()}
<div style="margin:16px 0"><b>校服上的第二颗纽扣</b>
${mediaRows('button')}</div>
<div style="margin:14px 0"><b>毕业日的留言板</b>
<p>「庭焕啊，毕业快乐👍」<br><a target="_blank" rel="noopener" href="https://weverse.io/treasure/moment/820062cd7551b46f9bffeaae46d0e443/post/3-150470405">HARUTO · 02.07 Moment ↗</a></p>
<p>「我们可爱的庭焕，毕业快乐！！」<br><a target="_blank" rel="noopener" href="https://weverse.io/treasure/moment/26963a52cbae05c6562affe0f74fe51b/post/1-134917148">朴炡禹 · 02.07 Moment ↗</a>　<a target="_blank" rel="noopener" href="https://weverse.io/treasure/artist/1-134985189">02.08 帖子 ↗</a></p>
${mediaRows('reels')}</div>
${birthdayLive()}<b>2024.03.13　宝石家的小儿子，苏庭焕的毕业</b>
${mediaRows('sopa')}
<details><summary style="cursor:pointer;color:#255ea3">来源 · Nate Pann 原帖与毕业报道 ↗</summary><p>粉丝帖中文摘述，日期为原帖发布日期。<br><a href="https://www.koreaboo.com/news/treasure-junghwan-reaction-members-behavior-sopa-graduation/" target="_blank" rel="noopener">Koreaboo · 庭焕毕业礼现场 ↗</a><br><a href="https://theqoo.net/treasure/3126450022" target="_blank" rel="noopener">TheQoo · 2 月成员动态索引 ↗</a></p>`+
[['355584136','2020.11.22　入学前的介绍'],['360774599','2021.06.28　实技视频观后感'],['371993399','2024.02.06　毕业照'],['372003543','2024.02.07　毕业祝福'],['372003842','2024.02.07　短发与校服']].map(([id,t])=>'<a target="_blank" rel="noopener" href="https://pann.nate.com/talk/'+id+'">'+t+' ↗</a><br>').join('')+'<a target="_blank" rel="noopener" href="https://enews.imbc.com/News/ViewAmp/408311">iMBC　毕业典礼现场报道 ↗</a></details>'
list.append(post)
return
}
const el=document.createElement('article')
el.innerHTML='<small></small><br><b></b><div></div>'
el.firstChild.textContent=e.date+'  /  '+e.kind
el.querySelector('b').textContent=e.title
el.lastChild.textContent=e.body
if(e.file){
const media=document.createElement(e.kind==='photos'?'img':'video')
media.src=URL.createObjectURL(e.file)
urls.push(media.src)
media.controls=true
media.preload='metadata'
el.append(media)
}
if(e.id){
const del=document.createElement('button')
del.textContent='删除'
del.onclick=()=>{if(confirm('确定删除这条收藏？'))change(store=>store.delete(e.id))}
el.append(del)
}
list.append(el)
}
render()
onhashchange=render

const littleFacts=[
'庭焕会把薯片加进拉面里，还给这吃法取了个名字，叫「라카칩」！',
'和道荣拍 Vlog 时，那顿麻辣烫吃了 28,000 韩元~',
'哥哥们一逗他，他就笑得眼睛弯弯的，有时还会像小海豹一样拍手~',
'拍照时，庭焕常常嘟起嘴，或者偷偷露出一点舌尖~',
'问庭焕有没有秘密，他说自己连拥有秘密的时间都没有~',
'明明自己是忙内，被问到谁最像忙内时，庭焕选了 HARUTO~',
'小时候的庭焕想成为跆拳道运动员，后来还加入了 K-TIGERS 表演团~',
'据经纪人说，庭焕经常做着造型就打起了瞌睡~',
'庭焕和朴炡禹都是益山人，还没进 YG 当练习生时就认识了~',
'庭焕曾经自己掏钱买了 BLACKPINK 的《SQUARE UP》~'
]
const weiboFacts=[
'给小狗取名时，庭焕看着那一身蓬松的毛，想到了棉花糖~于是，家里有了 Candy~',
'小时候就猜到圣诞老人是爸爸妈妈了~每到圣诞节，庭焕还是会配合地装作不知道~',
'小小的「恐龙博士」庭焕，居然说自己还没去过家乡益山的恐龙博物馆~',
'练习生时期想跟哥哥们混熟，庭焕的办法是找个问题，过去搭句话~',
'在学校遇到同学分软糖，庭焕通常不用拿~打开他的书包，里面每天都有自己带的零食~',
'以前庭焕拍照有一套自己的分工~给饭菜拍人像，给自己自拍却用美食相机~',
'有一阵子，大家一起点饮料，哥哥们点咖啡，庭焕那杯是草莓拿铁~',
'他吃饭有多讲究效率？这一勺才刚送进嘴里，下一勺已经开始准备了~',
'庭焕饿的时候，曾经特意找来一段据说能让人不那么想吃东西的音乐~',
'一周追完《星球大战》系列，庭焕身边就陆续出现了星战玩具、背包和 T 恤~',
'有段时间庭焕很爱收集耳机~到了出道四周年，他说这回收到的是最后一副了~',
'喜欢看漫画的庭焕，听到有人夸自己像漫画里走出来的人，会特别开心~',
'新配的眼镜才戴了几天，就跟庭焕玩起了捉迷藏~',
'庭焕有个写字的小爱好，喜欢画那种能往笔画里面填颜色的空心字~',
'小时候还上过击剑课~学校里有击剑社，庭焕就这样学了起来~',
'庭焕也会为了 Candy 吃醋~看到自家小狗跟别人更亲，他还有点委屈~',
'签售的时候，庭焕常会伸手转一转风扇，让对面的粉丝也能吹到风~',
'还没成年的时候，庭焕想过长大后要做什么~其中一件就是去买张彩票~'
]
const factPool=weiboFacts.concat(littleFacts)
let littleIndex=Math.floor(Math.random()*weiboFacts.length)
const littleCard=document.querySelector('#fact')
const changeFact=document.querySelector('#next')
function showFact(){
 littleCard.textContent=factPool[littleIndex]
}
showFact()
changeFact.onclick=()=>{
 littleIndex=(littleIndex+1)%factPool.length
 showFact()
}
const modal=document.createElement('dialog')
modal.innerHTML='<form><h2>＋ 新收藏</h2><label>分类<select name="kind"><option value="diary">日记 / 趣事</option><option value="photos">照片</option><option value="videos">视频</option></select></label><label>标题<input required maxlength="90" name="heading" pattern=".*\\S.*"></label><label>正文 / 出处<textarea rows="5" name="body"></textarea></label><input type="file" name="asset"><p>仅保存在当前浏览器，请保留原文件。</p><button>保存</button> <button type="button" onclick="this.closest(\'dialog\').close()">取消</button></form>'
document.body.append(modal)
const form=modal.querySelector('form'),fields=form.elements
function sync(){
const kind=fields.kind.value
fields.asset.value=''
fields.asset.hidden=kind==='diary'
fields.asset.required=!fields.asset.hidden
fields.asset.accept=kind==='photos'?'image/*':'video/*'
}
fields.kind.onchange=sync
function add(){
form.reset()
fields.kind.value=['#videos','#photos'].includes(location.hash)?location.hash.slice(1):'diary'
sync()
modal.showModal()
}
let db
const req=indexedDB.open('hwan-blog',1)
req.onupgradeneeded=()=>req.result.createObjectStore('posts',{keyPath:'id',autoIncrement:true})
req.onsuccess=()=>{db=req.result;refresh()}
req.onerror=()=>alert('浏览器未允许本地存储。')
function refresh(){
const all=db.transaction('posts').objectStore('posts').getAll()
all.onsuccess=()=>{entries=all.result.reverse();render()}
}
function change(action,target){
if(!db)return alert('本地存储尚未就绪')
const tx=db.transaction('posts','readwrite')
tx.onabort=()=>alert('保存失败，请检查浏览器存储空间。')
tx.oncomplete=()=>{
modal.close()
if(target&&location.hash&&location.hash!=='#home')location.hash=target
refresh()
}
action(tx.objectStore('posts'))
}
form.onsubmit=event=>{
event.preventDefault()
const kind=fields.kind.value,file=fields.asset.files[0]
if(file&&!file.type.startsWith(kind==='photos'?'image/':'video/'))return alert('请选择对应类型的文件')
change(store=>store.add({kind,file,title:fields.heading.value.trim(),body:fields.body.value,date:new Date().toLocaleDateString('zh-CN')}),kind)
}






function uniformPhotos(){
const photos=[['408311','从首尔艺高毕业啦'],['408312','闪耀的毕业典礼'],['408326','珍贵的毕业回忆'],['20240207n18160','穿校服出席毕业典礼'],['kl-8','黄校服和剪刀手'],['kl-7','车窗边的毕业自拍']]
return '<div style="margin:16px 0"><b>2024.02.07　校服照相簿</b><div style="margin-top:10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,225px),1fr));gap:16px 10px">'+photos.map(([id,title],i)=>{
const src=''+id+(id.startsWith('kl-')?'.webp':'.jpg')
const source=i>=4?'https://en.kapanlagi.com/korea/officially-graduated-from-high-school-8-photos-of-so-junghwan-the-maknae-of-treasure-who-is-also-a-former-child-model.html':i===3?'https://news.nate.com/view/'+id:'https://enews.imbc.com/News/ViewAmp/'+id
return `<figure style="margin:0"><a href="${src}" target="_blank" rel="noopener"><img style="display:block;max-height:none;height:auto" loading="lazy" src="${src}" alt="苏庭焕 · ${title}"></a><figcaption style="margin-top:5px">${title}<br><a style="font:12px/1.6 sans-serif" href="${source}" target="_blank" rel="noopener">来源 · ${i>=4?'KapanLagi · 毕业图集':i===3?'Xports News · 고아라':'iMBC · 고대현'} ↗</a></figcaption></figure>`
}).join('')+'</div></div>'
}





function birthdayLive(){
return '<div style="margin:16px 0"><b>2024.02.10　毕业兼生日直播 🥳</b><br><a target="_blank" rel="noopener" href="https://weverse.io/treasure/live/3-150995680">庭焕 · 졸업겸 My birthday🥳 ｜Weverse 回放 ↗</a></div>'
}











function addTravelMap(){
 const jp=id=>'https://ygex.jp/treasure/live/tour.php?id='+id
 const yg=id=>'https://ygfamily.com/en/news/report/'+id
 const notice=id=>'https://www.ygfamily.com/ko/news/notice/'+id
 const trips=[
 ['特别舞台','TEU-DAY',notice(5222),'首尔:2021.10.02'],
 ['演唱会','TRACE',notice(5311),'首尔:2022.04.09–10'],
 ['演唱会','HELLO',notice(5427),'首尔:2022.11.12–13'],
 ['演唱会','HELLO',jp(1002122),'札幌:2022.11.26–27 福井:2022.12.03 名古屋:2022.12.06–07 福冈:2022.12.17–18 神户:2022.12.21–22 神户:2022.12.24–25 东京:2022.12.31 埼玉:2023.01.03–04'],
 ['演唱会','HELLO · 京瓷巨蛋',jp(1002234),'大阪:2023.01.28–29'],
 ['演唱会','HELLO','https://yg-life.com/archives/180344?lang=en','台北:2023.03.04 吉隆坡:2023.03.11 雅加达:2023.03.18–19 新加坡:2023.04.08 澳门:2023.04.22'],
 ['演唱会','HELLO','https://yg-life.com/archives/181667?lang=en','曼谷:2023.03.31–04.02 马尼拉:2023.04.14–15'],
 ['演唱会','HELLO','https://cms.yg-life.com/archives/182560?lang=en','香港:2023.05.20'],
 ['FM','HELLO AGAIN',jp(1002266),'福冈:2023.09.02–03 神户:2023.09.08–10 横滨:2023.09.16–18 常滑:2023.09.23–24 东京:2023.09.30–10.01'],
 ['FM','HELLO AGAIN · 东京巨蛋',jp(1002348),'东京:2023.11.12'],
 ['演唱会','REBOOT',notice(5711),'首尔:2023.12.15–17'],
 ['演唱会','REBOOT',jp(1002370),'福冈:2024.01.06 埼玉:2024.01.12–14 常滑:2024.01.20–21 大阪:2024.02.03–04 福井:2024.02.10–11 名古屋:2024.02.14–15 广岛:2024.02.22–23 横滨:2024.03.02–03'],
 ['演唱会','REBOOT',yg(5872),'马尼拉:2024.05.04 香港:2024.05.18 曼谷:2024.05.23–26 吉隆坡:2024.06.22 雅加达:2024.06.29–30'],
 ['FM','WONDERLAND',jp(1002437),'横滨:2024.07.06–07 广岛:2024.07.13–14 神户:2024.07.18–20 名古屋:2024.07.24–25 东京:2024.08.03–04 福冈:2024.08.10–11'],
 ['演唱会','REBOOT · FINAL',notice(5802),'首尔:2024.08.15'],
 ['粉丝演唱会','SPECIAL MOMENT',yg(6816),'首尔:2025.03.28–30'],
 ['粉丝演唱会','SPECIAL MOMENT',yg(6703),'纽约:2025.04.06 华盛顿:2025.04.08 奥克兰（美国）:2025.04.10 洛杉矶:2025.04.13'],
 ['粉丝演唱会','SPECIAL MOMENT',jp(1002706),'神户:2025.04.23–24 常滑:2025.05.02–03 北九州:2025.05.05–06 埼玉:2025.05.17–18'],
 ['演唱会','PULSE ON','https://artist.ygfamily.com/ARTISTS/TREASURE/concert/PULSE-ON/index.html','首尔:2025.10.10–12'],
 ['演唱会','PULSE ON',jp(1002804),'东京:2025.10.25–26 名古屋:2025.11.07–09 福冈:2025.11.14–16 横滨:2025.11.22–24 横滨:2026.01.10–11 大阪:2026.02.10–11'],
 ['演唱会','PULSE ON',yg(7218),'澳门:2026.03.06 台北:2026.03.28 马尼拉:2026.04.18 雅加达:2026.04.25–26 新加坡:2026.05.03 香港:2026.05.09 吉隆坡:2026.05.30'],
 ['演唱会','PULSE ON','https://ygfamily.com/ko/artists/treasure/notice/193','曼谷:2026.05.16'],
 ['粉丝演唱会','THE STAGE · NEW WAV : LIVE','https://artist.ygfamily.com/ARTISTS/TREASURE/concert/2026fanconcert/index.html','首尔:2026.06.19–21 大阪:2026.07.08–09 横滨:2026.07.18–20 神户:2026.07.25–26 名古屋:2026.08.01–02 福井:2026.08.08–09 福冈:2026.08.22–23 东京:2026.09.05–06'],
 ['粉丝演唱会','THE STAGE · NEW WAV : LIVE',yg(7511),'香港:2026.09.12 高雄:2026.09.26']
 ].flatMap(([kind,name,url,dates])=>dates.split(' ').map(pair=>{
   const [city,date]=pair.split(':')
   return {kind,name,url,city,date}
 })).sort((a,b)=>b.date.localeCompare(a.date))

 const japan='https://ygex.jp/treasure/live/tour.php?id=1002122'
 const stops=[
 ['首尔','SEOUL',22,29,'iDcDsVHYuxg','REBOOT · BONA BONA 现场','2023.12.15–17 · 首尔演唱会','https://www.ygfamily.com/ko/news/notice/5711'],
 ['福冈','FUKUOKA',32,78,'TLAkAUXQamg','WORLD MAP 03 · 福冈篇','2024.01.06 · 福冈巨蛋','https://ygfamily.com/en/news/report/5705'],
 ['神户','KOBE',48,48,'Hq4TnKQ1FpM','WORLD MAP 04 · 神户篇（上）','2022.12.24–25 · 神户圣诞场',japan],
 ['大阪','OSAKA',61,73,'VtjMPZgy4yU','大阪美食之旅','2023.01.28–29 · 大阪京瓷巨蛋','https://ygex.jp/treasure/live/tour.php?id=1002234'],
 ['埼玉','SAITAMA',76,24,'oXDdXarZBUE','WORLD MAP 20 · 埼玉篇','2024.01.12–14 · 埼玉超级竞技场','https://ygex.jp/en/treasure/live/tour.php?id=1002370'],
 ['东京','TOKYO',84,47,'_3wrxMMDhoM','WORLD MAP 06 · 东京篇','2022.12.31 · 东京体育馆',japan],
 ['曼谷','BANGKOK',0,0,'eczlPIfuImY','WORLD MAP 12 · 曼谷篇'],
 ['巴黎','PARIS',0,0,'PTEu9QnZISc','TREASURE MAP 75 · 在巴黎做瑜伽']
 ]
 const map=document.createElement('section')
 map.className='trip'
 const pin=([city,en,x,y],i)=>'<button type="button" data-stop="'+i+'" style="left:'+x+'%;top:'+y+'%">'+(x?'':'✈ ')+city+(x?'':' · '+en)+'</button>'
 map.innerHTML=`<h2>✈ 跟着小牛去旅行</h2><style>
 .trip .pad{position:relative}
 .trip .flight{position:absolute;left:0;top:0;width:clamp(34px,8%,50px);aspect-ratio:32/18;pointer-events:none;z-index:3;visibility:hidden}
 .trip .flight svg{display:block;width:100%;height:100%;filter:drop-shadow(1px 3px 0 #518bc34d)}
 .trip.flying .flight{visibility:visible}
 .trip.flying .sea button[aria-pressed=true]:before{display:none}
 .trip .sea button{z-index:1}
 .trip .routes{margin-top:12px;border-top:1px dashed #94b7de;padding-top:10px}
 .trip .filters{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
 .trip select{font:inherit;color:#21538b;background:white;border:1px solid #91b4d9;padding:4px;max-width:100%}
 .trip .datesList{max-height:245px;overflow:auto;margin-top:6px}
 .trip .datesList a{display:flex;gap:4px 10px;flex-wrap:wrap;align-items:baseline;padding:8px 2px;border-top:1px dashed #bfd6ee;font-size:13px}
 .trip .datesList small{font:12px monospace;color:#496d96}
 .trip .datesList b{color:#214e86}
 .trip .sea{position:relative;aspect-ratio:2/1;min-height:180px;overflow:hidden;border:1px solid #80a9d3;background:#cceaff}
 .trip svg{display:block;width:100%;height:100%;position:absolute}
 .trip button{font: bold 13px/1.5 "Microsoft YaHei",sans-serif;color:#214f80;background:#fff;border:1px solid #5887b4;box-shadow:2px 2px #4879a54d;white-space:nowrap;padding:4px 7px}
 .trip .sea button{position:absolute;transform:translate(-50%,-50%)}
 .trip .sea button[aria-pressed=true]:before{content:"";position:absolute;top:-22px;left:calc(50% - 12px);width:24px;height:21px;background:var(--cow) center/contain no-repeat}
 .trip .sea button:after{content:"";position:absolute;left:calc(50% - 4px);bottom:-11px;width:6px;height:6px;border:1px solid #284b70;background:#fff}
 .trip button[aria-pressed=true]{background:#284f89;color:white}
 .trip .sea button[aria-pressed=true]:after{background:#ff87a6;box-shadow:0 0 0 2px white}
 .trip .stamps{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
 .trip .stamps button{border-style:dashed;font-size:12px;position:static}
 .trip .postcard{display:flex;align-items:center;gap:12px;padding:10px;background:#f3f9ff;border:1px dashed #97bbe5;flex-wrap:wrap}
 .trip .postcard img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border:3px solid white;box-shadow:1px 1px 3px #9cb9d8}
 .trip .postcard a{display:block;margin-top:4px}
 </style><div class="pad"><div class="sea" role="group" aria-label="日韩城市示意图">
 <svg viewBox="0 0 100 50" preserveAspectRatio="none" shape-rendering="crispEdges" aria-hidden="true">
 <defs><pattern id="ripples" width="13" height="9" patternUnits="userSpaceOnUse"><path fill="#a5d6fb" d="M1 3h3v1H1zM9 7h2v1H9z"/></pattern>
 <path id="islands" d="M0 0H39V4H34V7H28V11H25V15H28V19H31V25H29V28H26V31H22V28H19V24H21V21H17V18H19V14H13V11H9V15H4V20H0Z M21 34h4v2h-4z M32 36h8v3h2v4h-3v4h-5v-3h-2v-4h-2v-2h2z M39 32h6v-3h9v2h5v-4h6v-3h4v-4h6v-5h4v-5h3v-6h5V0h7v7h-3v7h-3v6h-2v7h-4v3h-3v-3h-3v3h-5v3h-8v4h-5v-4H47v2h-8z M46 37h5v-2h5v4h-4v2h-6z"/></defs>
 <path fill="url(#ripples)" d="M0 0h100v50H0z"/><use href="#islands" y="1.2" fill="#6eb49c"/><use href="#islands" fill="#b5dfa6"/>
 <path fill="#89c58e" d="M1 0h24v3H13v3H7v4H1zM24 22h4v4h-4zM63 29h7v2h-7zM82 13h4v5h-4z"/>
 <path fill="white" d="M44 9h3V7h5v2h3v2H44zM6 39h3v-2h6v2h2v2H6zM84 41h3v-2h5v2h4v2H84z"/>
 <path fill="#ff87a6" d="M60 12h2v1h1v-1h2v3h-1v1h-1v1h-1v-1h-1v-1h-1z"/>
 </svg><div class="flight" aria-hidden="true"><svg viewBox="0 0 32 18" shape-rendering="crispEdges">
 <g transform="rotate(-10 16 9)"><path fill="#24518b" d="M3 4h4v2h2v1h5L10 1h5l7 6h5v1h2v1h2v3h-2v1h-9l-6 5H9l4-5H6v-1H4z"/>
 <path fill="#fff" d="M5 6h2v2h10l-5-6h2l7 6h5v1h2v1h2v1h-2v1H19l-6 5h-2l5-5H7v-1H6z"/>
 <path fill="#ff7699" d="M4 5h3v2H4zM12 2h3v2h-2zM11 15h4v1h-4z"/>
 <path fill="#3777b6" d="M10 9h2v2h-2zM14 9h2v2h-2zM18 9h2v2h-2zM23 8h3v2h-3z"/></g></svg></div>${stops.slice(0,6).map(pin).join('')}</div>
 <div class="stamps">${stops.slice(6).map((s,i)=>pin(s,i+6)).join('')}</div>
 <div class="postcard" aria-live="polite"></div><div class="routes"><div class="filters"><b>演出足迹</b><select aria-label="演出城市"><option value="">全部城市</option></select><select aria-label="演出类型"><option value="">全部类型</option><option>演唱会</option><option value="FM">FM 见面会</option><option>粉丝演唱会</option><option>特别舞台</option></select></div><div class="datesList" aria-live="polite"></div></div></div>`
 const cow=document.querySelector('.avatar svg').cloneNode(true)
 cow.setAttribute('xmlns','http://www.w3.org/2000/svg')
 map.style.setProperty('--cow','url("data:image/svg+xml,'+encodeURIComponent(cow.outerHTML)+'")')
 const buttons=map.querySelectorAll('button')
 const [where,what]=map.querySelectorAll('.filters select')
 const list=map.querySelector('.datesList')
 for(const city of [...new Set([...trips.map(t=>t.city),...stops.map(s=>s[0])])].sort((a,b)=>a.localeCompare(b,'zh-CN')))where.add(new Option(city,city))
 function showDates(){
   const rows=trips.filter(t=>(!where.value||t.city===where.value)&&(!what.value||t.kind===what.value))
   list.innerHTML=rows.map(t=>'<a target="_blank" rel="noopener" href="'+t.url+'"><small>'+t.date+'</small><b>'+t.city+' · '+t.kind+'</b><span>'+t.name+' ↗</span></a>').join('')||(where.value==='巴黎'?'巴黎目前只收录了旅行视频~':'这个组合暂时没有收录~')
   list.scrollTop=0
 }
 where.onchange=what.onchange=showDates
 function select(i){
  const [city,en,,,video,title,date,link]=stops[i]
  where.value=city
  what.value=''
  showDates()
  buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))
  const watch='https://www.youtube.com/watch?v='+video
  const photo=i?'https://i.ytimg.com/vi/'+video+'/hqdefault.jpg':'408311.jpg'
  const card=map.querySelector('.postcard')
  card.innerHTML=`<a style="width:32%;max-width:155px;margin:0" href="${i?watch:photo}" target="_blank" rel="noopener"><img loading="lazy" src="${photo}" alt="${i?title+'视频封面':'庭焕的首尔艺高毕业照'}"></a>
  <div style="flex:1 1 145px"><strong>${city} · ${en}</strong>
  <a href="${watch}" target="_blank" rel="noopener">▷ ${title} ↗</a>
  ${date?'<a target="_blank" rel="noopener" href="'+link+'">'+date+' ↗</a>':''}
  ${i===0?'<a href="408311.jpg" target="_blank" rel="noopener">首尔艺高 · 毕业照 ↗</a>':''}
  ${i===3?'<a href="https://www.youtube.com/watch?v=sGNVI6fFS68" target="_blank" rel="noopener">▷ WORLD MAP 01 · 大阪篇 ↗</a>':''}</div>`
  card.querySelector('img').onerror=e=>e.target.parentElement.hidden=true
 }
 const plane=map.querySelector('.flight')
 const pad=map.querySelector('.pad')
 pad.append(plane)
 let current=0, pending=0, flying=false
 function travel(to){
   pending=to
   if(flying||to===current)return
   const origin=buttons[current].getBoundingClientRect()
   const dest=buttons[to].getBoundingClientRect()
   const frame=pad.getBoundingClientRect()
   const x=origin.left+origin.width/2-frame.left
   const y=origin.top+origin.height/2-frame.top
   const dx=dest.left+dest.width/2-frame.left-x
   const dy=dest.top+dest.height/2-frame.top-y
   const distance=Math.hypot(dx,dy)
   function land(){
     current=to
     flying=false
     map.classList.remove('flying')
     select(current)
     if(pending!==current)travel(pending)
   }
   if(!distance||!plane.animate||matchMedia('(prefers-reduced-motion: reduce)').matches){
     land()
     return
   }
   flying=true
   map.classList.add('flying')
   const lift=Math.min(64,distance*.28,Math.max(0,Math.min(y,y+dy)-15))
   const direction=dx<0?-1:1
   const frames=Array.from({length:41},(_,k)=>{
     const t=k/40
     const angle=Math.atan2(dy-4*lift*(1-2*t),Math.abs(dx))*180/Math.PI+10
     return {transform:'translate('+(x+dx*t)+'px,'+(y+dy*t-4*lift*t*(1-t))+'px) translate(-50%,-50%) scaleX('+direction+') rotate('+angle+'deg)',opacity:Math.min(1,t*8,(1-t)*8)}
   })
   const flight=plane.animate(frames,{duration:Math.min(1650,850+distance*1.8),easing:'ease-in-out',iterations:1})
   flight.onfinish=land
   flight.oncancel=land
 }
 buttons.forEach((b,i)=>b.onclick=()=>travel(i))
 select(0)
 where.value=""
 showDates()
 feed.querySelector('.desktop').after(map)
}
