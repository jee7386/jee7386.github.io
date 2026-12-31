(() => {
  const $=s=>document.querySelector(s)
  const root=document.documentElement, intro=$('#intro'), stage=$('.stage'), title=$('.title')
  const lens=$('.lens'), shot=$('.shot'), film=$('.shot video'), mast=$('.mast'), monitor=$('.monitor')
  const play=$('.play'), scrub=$('.player input'), counter=$('#frame'), total=$('#duration')
  const setting=$('#motion'), cover=$('#cover')
  // A non-interactive print of the live page fills the physical display.
  // The real section stays in place for anchor links, selection and focus.
  const logo=$('.monitor-brand'), page=$('.screen-page'), print=cover.cloneNode(true)
  const detail=$('.kiosk-detail')
  const hand=$('.tap-hand'), key=$('.start-key'), ring=$('.contact-ring')
  print.removeAttribute('id')
  print.removeAttribute('tabindex')
  print.removeAttribute('aria-labelledby')
  print.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'))
  print.querySelectorAll('a').forEach(a=>a.removeAttribute('href'))
  print.querySelectorAll('img').forEach(img=>{img.loading='eager';img.fetchPriority='low'})
  page.append(print)
  const narrow=matchMedia('(max-aspect-ratio:11/10)'), osMotion=matchMedia('(prefers-reduced-motion: reduce)')
  const clamp=(n,min=0,max=1)=>Math.max(min,Math.min(max,n))
  const mix=(a,b,t)=>a+(b-a)*t, ease=t=>(t=clamp(t),t*t*(3-2*t))
  const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
  const greeting=159/60, walkDuration=348/60
  const duration=()=>Number.isFinite(film.duration)&&film.duration>0?film.duration:greeting+walkDuration
  // Start the push while the camera is still settling, then continue beyond
  // the last film frame. Both the scrollbar and player use this same clock.
  const overlap=.34, extension=2.52
  const liftAt=.16, touchAt=.43, releaseAt=.493, clearAt=.68
  const length=()=>duration()+extension
  let w,h,finish,portrait,photoW,photoH,origin
  let tick=0,last=0,playing=false,exitStart=0,exitFrom=0,progress=0,destination=0
  let ready=false,failed=false,instant=false,run=0
  let reduced=osMotion.matches
  try{reduced ||= localStorage.getItem('pg-motion')==='reduce'}catch{}
  film.muted=true
  // The host may return the whole video for byte-range requests. A local
  // object URL lets the decoder seek to any frame in either direction.
  let bufferTask=null,localFilm='',sourceURL='',opening=false
  function prepareFilm(){
    if(bufferTask)return bufferTask
    const sources=[...film.querySelectorAll('source')]
    const chosen=sources.find(src=>film.canPlayType(src.type))||sources[0]
    sourceURL=chosen.src
    bufferTask=(async()=>{
      try{
        const response=await fetch(sourceURL,{priority:'high'})
        if(!response.ok)throw Error('Video request failed')
        const bytes=await response.arrayBuffer()
        localFilm=URL.createObjectURL(new Blob([bytes],{type:chosen.type}))
      }catch{}
      film.preload='auto'
      film.src=localFilm||sourceURL
      film.load()
    })()
    return bufferTask
  }
  function roll(id){
    if(id!==run||!playing)return
    if(film.readyState>=1&&Math.abs(film.currentTime-progress*length())>.025)film.currentTime=progress*length()
    opening=false
    intro.classList.remove('loading')
    film.play().catch(()=>{if(id===run&&playing&&!opening)goCover()})
    queue()
  }

  function measure(){
    w=stage.clientWidth; h=stage.clientHeight; portrait=narrow.matches
    finish=cover.offsetTop
    photoW=Math.max(w*(portrait?1:1.24),h*(portrait?.707:1)*1.79)
    photoH=photoW/1.79
    origin=clamp(portrait?w*.50-photoW*.740:w*.535-photoW*.630,w-photoW,0)
    shot.style.width=photoW+'px';shot.style.height=photoH+'px'
  }
  // Resolve the fingertip against the moving screen on every frame. The
  // reach, button response and release also work when scrubbing backwards.
  function pressStart(u,l,a,sw,sh){
    const press=ease((u-touchAt)/.025)
    const held=press*(1-ease((u-releaseAt)/.036))
    key.style.transform='scale('+(1-.056*held)+')'
    key.style.setProperty('--tap',press)
    key.style.setProperty('--button',Math.round(255-226*press))
    const pulse=clamp((u-touchAt)/.132)
    ring.setAttribute('r',3+17*(1-(1-pulse)**2))
    ring.setAttribute('opacity',.75*press*(1-pulse)**2)
    if(u<=liftAt||u>=clearAt)return

    // Raise the wrist, hover for a beat, then bring the finger pad to
    // the lower right of the label so that START stays legible.
    const lift=1-ease((u-liftAt)/(.38-liftAt))
    const hover=1-ease((u-.373)/(touchAt-.373))
    const pull=clamp((u-releaseAt)/(clearAt-releaseAt))
    const away=.37*ease(pull)+.63*pull*pull
    const x=l+sw*104/194+h*(.20*lift**1.45+.018*hover+.235*away)
    const y=a+sh*85.5/117+h*(.56*lift+.023*hover+.61*away)
    const z=h*(.11*lift+.035*hover+.13*away)
    const size=clamp(sw*.68,h*.392,h*.53)/512
    const roll=-6-13*lift-3*hover-2*held-14*pull
    const tilt=12-8*lift+3*held-10*pull
    hand.style.transform=`translate3d(${x-141}px,${y-38}px,0) perspective(${h*1.75}px) translateZ(${z}px) rotateZ(${roll}deg) rotateX(${tilt}deg) rotateY(-4deg) scale(${size})`
  }
  function pushIn(x,y,width,height,base,u){
    // The LCD on the original 1440 × 802 frame spans (625,272)–(819,389).
    // Centre-crop exactly as the video element does, including on phones.
    const unit=Math.max(width/1440,height/802)
    const cx=x+width/2+2.2*unit, cy=y+height/2-70.3*unit
    // Ease the camera past the hand, slowing briefly at contact.
    const t=.425*ease(u/.51)+.11*ease(u/.97)+.465*ease((u-.465)/.505)
    const end=Math.max(w/(192*unit),h/(115*unit))
    const scale=Math.pow(end,t)
    const mx=mix(cx,w/2,t), my=mix(cy,h/2,t)
    const left=mx-(cx-x)*scale, top=my-(cy-y)*scale
    shot.style.transform='translate3d('+left+'px,'+top+'px,0) scale('+base*scale+')'

    const sw=192*unit*scale, sh=115*unit*scale
    const l=mx-sw/2, r=w-mx-sw/2, a=my-sh/2, b=h-my-sh/2
    monitor.style.clipPath='inset('+[a,r,b,l].map(n=>Math.max(0,n)+'px').join(' ')+')'
    monitor.style.opacity=ease((u-.12)/.048)
    // Repaint the two vector surfaces at the projected size. This avoids
    // stretching one rasterized copy of the labels through the whole zoom.
    if(u>.12 && u<.95){
      const px=unit*scale
      detail.style.width=300*px+'px'
      detail.style.height=370*px+'px'
      detail.style.transform='translate3d('+(mx-152.2*px)+'px,'+(my-150.7*px)+'px,0)'
      detail.style.opacity=ease((u-.12)/.09)
    }
    logo.style.width=sw+'px'
    logo.style.height=sh+'px'
    logo.style.transform='translate3d('+l+'px,'+a+'px,0)'
    pressStart(u,l,a,sw,sh)
    logo.style.opacity=1-ease((u-.531)/.057)
    page.style.opacity=ease((u-.588)/.108)
    // Start with the cover inside the bezel. Retain its real aspect ratio
    // and open out to the exact type size and position of the document.
    const fit=Math.min(sw/w,sh/h,1)
    const factor=fit**(1-.24*clamp(Math.log((sw*h)/(sh*w))))
    const px=clamp(mx-w*factor/2,0,w*(1-factor))
    const py=clamp(a,0,h*(1-factor))
    print.style.transform='translate3d('+px+'px,'+py+'px,0) scale('+factor+')'
  }
  function paint(progress){
    const time=progress*length(), sec=Math.min(time,duration()), p=clamp(sec/walkDuration)
    const walk=Math.max(0,sec-greeting)
    const u=reduced?0:clamp((time-duration()+overlap)/(extension+overlap))
    const arrived=scrollY>=finish-.5
    intro.classList.toggle('arrived',arrived)
    // Use the film's own arrival frame, including skip and direct #cover visits.
    // Re-arm the fall once the cover has scrolled fully off screen.
    cover.classList.toggle('show-badge',arrived && !reduced && scrollY < finish + cover.offsetHeight)
    mast.classList.toggle('reading',arrived||u>.95||(reduced&&scrollY>.2*h))
    mast.classList.toggle('dark',!reduced&&p>.128)
    if(arrived){
      stage.classList.remove('zooming','landing','reaching')
      return
    }
    stage.classList.toggle('zooming',u>0)
    stage.classList.toggle('reaching',u>liftAt&&u<clearAt)
    stage.classList.toggle('landing',u>.74)
    stage.style.setProperty('--controls',1-ease((u-.595)/.155))
    monitor.style.visibility=u>.12?'inherit':'hidden'
    // Centre on the greeting first. Pan down just enough to include the
    // clasped hands on a short screen, then follow the original walk.
    const follow=ease((walk-.15)/1.68), enter=ease((walk-3.38)/1.55)
    const bow=ease((sec-.045)/.72)*(1-ease((sec-1.92)/1.02))
    const reach=ease((walk-2.34)/.97)*(1-ease((walk-3.46)/1.4))
    const initialHeight=Math.max(photoH,Math.min(h,462*w/334))
    const height=portrait
      ? mix(mix(photoH,initialHeight,follow),Math.max(h,photoH),enter)
      : mix(photoH,Math.max(w/1.79,h)*1.025,enter)
    const zoom=height/photoH, width=photoW*zoom
    const focus=portrait ? (415-20*ease((walk-1)/.9)*(1-ease((walk-2.18)/.7))+76*reach)/830 : .5
    const startX=portrait?mix(origin,w*.50-photoW*.632,ease(sec/.68)):origin-w*.034*bow
    const x=clamp(mix(startX,w*.5-width*focus,follow),w-width,0)
    const y=portrait ? (h-height)*.49*mix(ease(sec/.72),1,follow)
      : -(height-h)*mix(mix(.12,.36,enter),.935,bow)
    if(portrait){
      lens.style.setProperty('--ceiling',(y/h*100-9*(1-ease(sec/.72)))+'%')
      lens.style.setProperty('--floor',((height+y)/h*100-.23)+'%')
    }else{
      lens.style.removeProperty('--floor')
      lens.style.removeProperty('--ceiling')
    }
    lens.style.setProperty('--shade',ease((sec-.5)/.7)*.69)
    if(u>0)pushIn(x,y,width,height,zoom,u)
    else shot.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+zoom+')'
    shot.style.setProperty('--film',ease(p/.013))
    shot.classList.toggle('running',!reduced&&!failed&&ready&&p>.001)
    // Show the exact final frame even when a fast seek outruns decoding.
    shot.classList.toggle('at-screen',u>.12)
    detail.hidden=u<=.12 || u>=.95
    const hide=ease(p/.143)
    title.style.opacity=1-hide
    title.style.transform='translate3d('+(-hide*15)+'%,'+(portrait?0:-50)+'%,0)'
    title.inert=hide>.95
    if(!reduced&&p>.128&&!mast.classList.contains('menu-open')&&mast.contains(document.activeElement)&&u<=.95)document.activeElement.blur()
    if(counter.textContent!==clock(time))counter.textContent=clock(time)
    scrub.value=Math.round(progress*1000)
    scrub.style.setProperty('--pos',(progress*100)+'%')
    scrub.setAttribute('aria-valuetext',time.toFixed(1)+'초 / '+length().toFixed(1)+'초')
  }
  function queue(){if(!tick)tick=requestAnimationFrame(update)}
  const scrollProgress=()=>!reduced&&finish>0?clamp(scrollY/finish):0

  // At most one in-flight seek, even for a long touch or trackpad gesture.
  function seek(p){
    if(reduced||failed||film.readyState<1||film.seeking||!film.seekable.length||film.seekable.end(film.seekable.length-1)<duration()-.08)return
    const time=Math.min(p*length(),duration()-1/120)
    if(Math.abs(film.currentTime-time)>.008)film.currentTime=time
  }
  function update(now){
    tick=0
    const elapsed=last && now-last<110?clamp(now-last,1,36):16
    last=now
    if(playing&&opening)return
    if(playing){
      // Let the native decoder advance the clock at the film's own cadence.
      if(film.ended||exitStart){
        if(!exitStart){exitStart=now;exitFrom=duration()}
        progress=clamp((exitFrom+(now-exitStart)/1000)/length())
        if(progress===1){goCover();return}
      }else{
        progress=clamp(film.currentTime/length())
      }
      window.scrollTo(0,finish*progress)
      queue()
    }else{
      destination=scrollProgress()
      const delta=destination-progress
      if(instant||Math.abs(delta)<.001||scrollY>=finish||scrollY<=0||reduced)progress=destination
      else{
        // Soften discrete wheel steps without slowing continuous input.
        const ms=Math.abs(delta)>.18?56:88
        progress+=delta*(1-Math.exp(-elapsed/ms))
        queue()
      }
      instant=false
      if(scrollY<finish+h)seek(progress)
    }
    paint(progress)
  }
  function stop(){
    if(!playing)return
    ++run; playing=false;opening=false;exitStart=0
    film.pause()
    intro.classList.remove('playing','loading')
    play.setAttribute('aria-label','입장 장면 재생')
    instant=true;queue()
  }
  function goCover(){
    stop()
    window.scrollTo(0,finish)
    progress=reduced?0:1
    paint(progress)
    cover.focus({preventScroll:true})
    if(location.hash&&location.hash!=='#cover')history.replaceState(null,'','#cover')
  }
  function start(){
    if(playing){stop();return}
    if(reduced||failed){goCover();return}
    if(document.activeElement?.closest('.title'))play.focus({preventScroll:true})
    const id=++run
    playing=true
    intro.classList.add('playing')
    play.setAttribute('aria-label','일시 정지')
    if(progress*length()>=duration()){
      exitStart=performance.now();exitFrom=progress*length()
    }else{
      if(film.readyState>=1)roll(id)
      else{opening=true;intro.classList.add('loading');prepareFilm()}
    }
    queue()
  }
  function reset(){
    stop()
    root.classList.toggle('motion',!reduced)
    root.classList.toggle('reduced',reduced)
    setting.setAttribute('aria-pressed',String(reduced))
    setting.textContent=reduced?'모션 켜기':'모션 줄이기'
    if(!reduced)prepareFilm()
    measure();instant=true;queue()
  }
  for(const btn of [$('.enter'),$('.scroll-label')])btn.onclick=e=>{e.preventDefault();if(!playing)start()}
  stage.addEventListener('click',e=>{
    if(!playing&&stage.classList.contains('zooming')&&!e.target.closest('.transport,.title'))start()
  })
  $('#replay').onclick=()=>{
    stop()
    history.replaceState(null,'','#intro')
    window.scrollTo({top:0,behavior:'instant'})
    progress=0;instant=true
    paint(0)
    if(reduced){$('.enter').focus({preventScroll:true});return}
    play.focus({preventScroll:true});start()
  }
  play.onclick=start
  scrub.addEventListener('input',()=>{stop();instant=true;window.scrollTo(0,finish*Number(scrub.value)/1000);queue()})
  film.addEventListener('loadedmetadata',()=>{if(opening&&playing)roll(run)})
  function loaded(){ready=film.readyState>=2||ready;total.textContent=clock(length());queue()}
  for(const evt of ['loadedmetadata','loadeddata','seeked','playing','ended'])film.addEventListener(evt,loaded)
  film.addEventListener('error',()=>{
    if(localFilm){
      URL.revokeObjectURL(localFilm)
      localFilm='';ready=false;opening=playing
      film.src=sourceURL;film.load()
      return
    }
    failed=true;if(playing)goCover();queue()
  })
  film.addEventListener('canplaythrough',queue)
  if(film.readyState)loaded()
  addEventListener('scroll',queue,{passive:true})
  addEventListener('wheel',stop,{passive:true})
  addEventListener('touchstart',e=>{if(!play.contains(e.target))stop()},{passive:true})
  document.addEventListener('click',e=>{if(e.target.closest('a:not(.enter,.scroll-label),#menu'))stop()})
  addEventListener('keydown',e=>{
    if(['Escape','Home','End','PageUp','PageDown','Tab','ArrowUp','ArrowDown'].includes(e.key))stop()
    if(e.code==='Space'&&e.target===document.body&&scrollY<finish&&!reduced){e.preventDefault();start()}
  })
  addEventListener('resize',()=>{if(w!==stage.clientWidth||h!==stage.clientHeight||portrait!==narrow.matches){measure();instant=true;queue()}})
  addEventListener('pageshow',queue)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
  osMotion.addEventListener('change',e=>{reduced=e.matches;reset()})
  setting.onclick=()=>{
    const pos=setting.getBoundingClientRect().top
    reduced=!reduced
    try{localStorage.setItem('pg-motion',reduced?'reduce':'play')}catch{}
    reset()
    window.scrollBy(0,setting.getBoundingClientRect().top-pos)
  }
  reset()
  // Restore the anchor after the scroll-driven film takes up its full height.
  // Otherwise a reload can add the film's extra height to the saved scroll.
  if(location.hash==='#cover') cover.scrollIntoView({block:'start',behavior:'instant'})
})()
