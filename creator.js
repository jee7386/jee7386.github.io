(() => {
  'use strict'
  const $=s=>document.querySelector(s)
  const grid=$('#post-grid')
  // Static thumbnails from the original capture. The header links to Instagram.
  const descriptions=[
    "눈 내리는 날 · 294회",
    "속마음을 자막으로 · 8,119회",
    "운전석에서 · 2,237회",
    "스무 살을 바라보는 시선 · 2,024회",
    "크리스마스의 한 장면 · 4,940회",
    "크리스마스 데이트 상대 구함 · 약 1.8만 회",
    "겨울의 타이포그래피 · 979회",
    "손끝으로 만든 하트 · 7,349회",
    "일요일 두 번 뒤의 00년생 · 2,820회"
  ]
  descriptions.forEach((description,i)=>{
    const photo=document.createElement('span')
    photo.className='reel-thumb'
    photo.setAttribute('role','img')
    photo.setAttribute('aria-label',description)
    photo.dataset.shot=i
    grid.append(photo)
  })
  document.querySelectorAll('#create [data-shot]').forEach(el=>{
    const i=Number(el.dataset.shot)
    const x=[59,253,448,642,837,1032][i%6], y=i<6?105:407
    el.style.backgroundSize=1298/192*100+'% '+675/252*100+'%'
    el.style.backgroundPosition=x/(1298-192)*100+'% '+y/(675-252)*100+'%'
  })

  // Featured PHOTOGRAY submission appears only when real material is supplied.
  const feature=$('#original-pg')
  function publishFeature(item){
    if(!item?.video||!item.intent)return
    const v=document.createElement('video')
    v.src=item.video;v.controls=true;v.muted=true;v.playsInline=true;v.preload='metadata'
    if(item.poster)v.poster=item.poster
    const info=document.createElement('div')
    info.innerHTML='<p class="micro">FEATURED REEL</p><h3>PHOTOGRAY</h3>'
    for(const [key,label] of [['intent','기획 의도'],['reference','트렌드 레퍼런스'],['storyboard','스토리보드'],['behind','촬영 비하인드'],['result','업로드 후 성과와 분석']]){
      if(!item[key])continue
      const sub=document.createElement('h4'),p=document.createElement('p')
      sub.textContent=label;p.textContent=item[key];info.append(sub,p)
    }
    v.addEventListener('loadedmetadata',()=>{feature.hidden=false},{once:true})
    v.addEventListener('error',()=>{feature.hidden=true})
    feature.replaceChildren(v,info)
    document.querySelector('.creator-top').before(feature)
  }
  publishFeature(window.photograyFeaturedReel)
  const pauseOffscreen=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting||entry.intersectionRatio<.12)entry.target.pause()}),{threshold:[0,.12]})
  document.querySelectorAll('#create video').forEach(v=>pauseOffscreen.observe(v))
  document.addEventListener('play',e=>document.querySelectorAll('#create video').forEach(v=>{if(v!==e.target)v.pause()}),true)
})()
