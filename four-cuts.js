(() => {
  const $=s=>document.querySelector(s)
  const root=document.documentElement
  const strip=$('#cut-progress')
  const prints=[...document.querySelectorAll('.print-paper a')]
  const cuts=prints.map(a=>$(a.hash))
  const originals=window.photoboothPrints
  if(Array.isArray(originals)&&originals.length===2){
    const pictures=originals.map((src,i)=>{
      const img=new Image()
      img.alt='포토이즘에서 촬영한 투어스 아티스트 프레임 '+(i+1)
      img.src=src
      return img
    })
    Promise.all(pictures.map(img=>img.decode())).then(()=>{
      const pair=document.createElement('figure')
      pair.className='fan-pair'
      pair.append(...pictures)
      $('.scene-shell').prepend(pair)
      stage.classList.add('has-prints')
      $('.bridge-experience small').textContent='포토이즘 × 투어스 / 타사 아티스트 프레임 이용 경험'
      queue()
    }).catch(()=>{}) // Incomplete pairs keep the labelled booth scene.
  }
  const captions=['콘텐츠 제작','마케팅 실무','소비자 경험','REWIND 제안']
  prints.forEach((a,i)=>{
    const link=a.cloneNode(true)
    link.setAttribute('aria-label','CUT 0'+(i+1)+' '+captions[i])
    link.title=captions[i]
    const counter=document.createElement('span')
    counter.textContent='0'+(i+1)
    link.querySelector('img').alt=''
    link.append(counter)
    strip.append(link)
  })
  const frames=[...strip.children],flash=$('#flash'),outro=$('#outro')
  const bridge=$('#insight'),stage=$('.insight-stage'),mode=$('#bridge-mode')
  let current=-1, scheduled=false, manuallySet=null, base=0, lastPhase=null
  function phase(second){
    if(lastPhase===second)return
    lastPhase=second
    stage.classList.toggle('is-question',second)
    mode.setAttribute('aria-pressed',String(second))
    mode.textContent=second?'촬영 경험 다시 보기':'가설 보기'
  }
  mode.addEventListener('click',()=>{
    manuallySet=!stage.classList.contains('is-question')
    base=scrollY
    phase(manuallySet)
  })
  let flashAnimation=null
  function update(){
    scheduled=false
    const motion=root.classList.contains('motion')
    const gate=innerHeight*.43
    const arrived=outro.getBoundingClientRect().top<innerHeight*.76
    const pos=cuts.findLastIndex(s=>s.getBoundingClientRect().top<=gate)
    const rect=bridge.getBoundingClientRect()
    if(manuallySet!==null && (Math.abs(scrollY-base)>innerHeight*.27||rect.bottom<0||rect.top>innerHeight)) manuallySet=null
    const revealAt=$('.mast').offsetHeight-Math.max(0,rect.height-stage.offsetHeight)*.43
    phase(manuallySet??(rect.top<revealAt))
    strip.hidden=pos<0||arrived
    if($('.print-unit').getBoundingClientRect().top<innerHeight*.8)outro.classList.add('printed')
    if(!motion)flashAnimation?.cancel()
    if(pos!==current || strip.dataset.printed!==String(arrived)){
      if(motion && pos>current && pos>=0 && !arrived && !document.querySelector('dialog[open]')){
        flashAnimation?.cancel()
        flashAnimation=flash.animate?.([{opacity:0},{opacity:0.105,offset:.15},{opacity:0}],{duration:260})
      }
      current=pos
      strip.dataset.printed=String(arrived)
      frames.forEach((f,i)=>{
        f.classList.toggle('filled',i<=pos)
        if(i===pos)f.setAttribute('aria-current','step');else f.removeAttribute('aria-current')
      })
    }
  }
  function queue(){
    if(!scheduled){scheduled=true;requestAnimationFrame(update)}
  }
  const index=[...document.querySelectorAll('.print-key a')]
  function highlight(i,enabled){
    for(const control of [prints[i],index[i]])control.classList.toggle('selected',enabled)
  }
  ;[prints,index].forEach(group=>group.forEach((el,i)=>{
    for(const evt of ['pointerenter','focus'])el.addEventListener(evt,()=>highlight(i,true))
    for(const evt of ['pointerleave','blur'])el.addEventListener(evt,()=>highlight(i,false))
  }))
  $('.print-paper').addEventListener('focusin',()=>outro.classList.add('printed'))
  window.addEventListener('scroll',queue,{passive:true})
  window.addEventListener('resize',queue)
  window.addEventListener('pageshow',queue)
  document.fonts?.ready.then(queue)
  new MutationObserver(queue).observe(root,{attributes:true, attributeFilter:['class']})
  if(window.ResizeObserver)new ResizeObserver(queue).observe(document.querySelector('main'))
  update()
})()
