(() => {
 const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
 const mast=$('.mast'), menu=$('#menu'), reader=$('#detail'), content=$('#detail-content')
 const lightbox=$('#lightbox'), enlarged=$('#enlarged'), zoom=$('#zoom')
 function expand(open){
   mast.classList.toggle('menu-open',open)
   menu.setAttribute('aria-expanded',open)
   menu.firstChild.textContent=open?'Close':'Menu'
 }
 menu.onclick=()=>expand(!mast.classList.contains('menu-open'))
 document.addEventListener('click',e=>{if(!e.target.closest('#menu'))expand(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mast.classList.contains('menu-open')){expand(false);menu.focus()}})
 const nav=all('#nav a[href^="#"]').map(a=>[a,$(a.hash)])
 function highlight(){
   const line=innerHeight*.4
   const selected=innerHeight+scrollY>=document.documentElement.scrollHeight-6?nav.at(-1):nav.findLast(([,section])=>section.getBoundingClientRect().top<=line)
   nav.forEach(pair=>{if(pair===selected)pair[0].setAttribute('aria-current','location');else pair[0].removeAttribute('aria-current')})
 }
 window.addEventListener('scroll',highlight,{passive:true});highlight()
 const roles=[
   ['creator','콘텐츠 기획','Korea Now','매주 이슈를 골라 영문 피드 2건을 발행합니다. EDC KOREA는 홍중의 DJ 무대로, 서울광장 스케이트장은 1,000원으로 새해를 맞는 방법으로 소개했습니다.','koreanow'],
   ['manager-plan','프로젝트 운영','먹스타파티','예산과 일정을 정하고 크리에이터마다 다른 장면을 찍을 수 있도록 체험 프로그램을 구성했습니다. 현장 진행과 게시물 확인도 맡았습니다.','management'],
   ['connector','해외 협업','익스트림모션','해외 크리에이터의 기존 영상과 촬영 환경을 살펴보고, 각자의 일상에서 선케어를 사용하는 장면을 영문 가이드로 전달했습니다.','beauty'],
   ['analyst','성과 분석','EDC KOREA','매일 클릭률과 클릭당 비용을 국문과 영문으로 공유했습니다. 광고비를 늘린 뒤 클릭률이 떨어진 구간을 찾아 새 소재 테스트를 제안했습니다.','edc'],
   ['explorer','현지 경험','미국 · 캐나다','패션 쇼룸과 카페에서 일하며 영어로 고객을 응대했습니다. 캐나다에서는 매장 계정에 올릴 콘텐츠를 만들고 현지 크리에이터와 촬영 방향을 조율했습니다.','past']
 ]
 const job=$('#job-pic'), viewer=$('.profile-image')
 const photos={
   'present-panel':[
     ['event-field.webp','먹스타파티 현장 촬영','field'],
     ['korea-now-profile.png','Korea Now 인스타그램 프로필'],
     ['beauty-kit.webp','익스트림모션 선케어 시딩 키트'],
     ['edc-event-poster.png','EDC KOREA 포스터']
   ],
   'past-panel':[
     ['la-life.jpg','미국 ODDI 의류 쇼룸에서 일하는 김민지','cover'],
     ['la-life-02.jpg','미국 의류 전시','cover'],
     ['la-life-04.jpg','미국 MAGIC 패션 행사'],
     ['vancouver-moodbe-cafe.jpg','캐나다 MOODBE CAFÉ 운영 자료'],
     ['cafe-collaboration.jpg','캐나다 인플루언서 협업 자료'],
     ['cafe-poster.jpg','캐나다 매장 오픈 이벤트 포스터'],
     ['cafe-story.jpg','캐나다 매장 공식 계정 스토리'],
     ['vancouver-7091.jpg','캐나다에서 찍은 단체 사진']
   ]
 }
 const periods=all('.period-tabs [role=tab]')
 let gallery,photo
 function picture(move=0){
   photo=(photo+move+gallery.length)%gallery.length
   const [file,caption,fit='contain']=gallery[photo]
   job.src='assets/'+file
   job.alt=caption
   $('#pic-caption').textContent=caption
   job.dataset.fit=fit
   const city=gallery===photos['present-panel']?'seoul':photo>=3?'vancouver':'la'
   all('[data-city]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.city===city))
   viewer.setAttribute('aria-label',caption+' 크게 보기')
   $('#pic-count').textContent=(photo+1)+' / '+gallery.length
 }
 function showPeriod(tab,index=0){
   for(const b of periods){
     const active=b===tab
     b.setAttribute('aria-selected',String(active))
     b.tabIndex=active?0:-1
     document.getElementById(b.getAttribute('aria-controls')).hidden=!active
   }
   gallery=photos[tab.getAttribute('aria-controls')]
   photo=index
   picture()
 }
 periods.forEach((tab,i)=>{
   tab.onclick=()=>showPeriod(tab)
   tab.onkeydown=e=>{
     const to={ArrowRight:(i+1)%periods.length,ArrowLeft:(i+periods.length-1)%periods.length,Home:0,End:periods.length-1}[e.key]
     if(to===undefined)return
     e.preventDefault()
     showPeriod(periods[to])
     periods[to].focus({preventScroll:true})
   }
 })
 $('#prev-pic').onclick=()=>picture(-1)
 $('#next-pic').onclick=()=>picture(1)
 all('[data-city]').forEach(b=>b.onclick=()=>{
   const city=b.dataset.city
   showPeriod(periods[city==='seoul'?0:1],city==='vancouver'?3:0)
 })
 showPeriod(periods[0])
 $('.role-list').innerHTML=roles.map(([img,title],i)=>'<button data-job="'+i+'"><img loading="lazy" alt="" src="assets/'+img+'.jpg">'+title+'</button>').join('')
 function role(i){
   all('[data-job]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
   const [,,title,copy,key]=roles[i]
   const button=key==='past'?'<button id="past-link">과거 경험 보기</button>':'<button data-project="'+key+'">관련 사례 보기</button>'
   $('#role-note').innerHTML='<h3>'+title+'</h3><p>'+copy+'</p>'+button
   if($('#past-link'))$('#past-link').onclick=()=>{
     showPeriod($('#past-tab'))
     $('#past-tab').focus({preventScroll:true})
     location.hash='about'
     $('#about').scrollIntoView({block:'start'})
   }
 }
 all('[data-job]').forEach((b,i)=>b.onclick=()=>role(i))
 role(0)
 const samples={
   'heart':['반쪽 하트를 만드는 가상 아티스트 옆에 비어 있는 자리','비어 있는 자리에 서서 최애와 손끝을 맞춰요.'],
   'with-you':['CD 위에 놓인 아티스트와 팬의 네 컷 인화지','데뷔 시절의 최애와 오늘의 내가 처음으로 함께 찍은 네 컷.'],
   'debut':['아홉 명의 멤버 사이에서 팬이 완성한 단체 사진','앞줄 한가운데에 서면 오늘은 내가 열 번째 멤버.']
 }
 const sample=$('#sample')
 all('[data-format]').forEach(b=>b.onclick=()=>{
   const key=b.dataset.format
   all('[data-format]').forEach(s=>s.setAttribute('aria-pressed',b===s))
   sample.src='assets/'+key+(key==='with-you'?'.webp':'.jpg')
   sample.alt=samples[key][0]
   $('#sample-text').textContent=samples[key][1]
 })
 function enlarge(img){
   enlarged.src=img.currentSrc||img.src; enlarged.alt=img.alt
   zoom.textContent='원본 크기';lightbox.classList.remove('full')
   lightbox.showModal();$('.big-pic').scrollTo(0,0)
 }
 zoom.onclick=()=>zoom.textContent=lightbox.classList.toggle('full')?'화면에 맞추기':'원본 크기'
 $('#close-image').onclick=()=>lightbox.close()
 lightbox.onclick=e=>{if(e.target===lightbox||e.target.classList.contains('big-pic'))lightbox.close()}
 viewer.onclick=()=>enlarge(job)
 $('#frame-preview').onclick=()=>enlarge(sample)
 let opener=null, originY=null
 function render(id,proof=''){
   const project=window.PORTFOLIO.projects.find(p=>p.id===id)
   if(!project)return
   content.innerHTML=window.caseTemplate(project,proof)
   const close=$('#close-detail')
   close.firstChild.textContent=proof?'제안으로 돌아가기 ':'닫기 '
   reader.querySelector('.reader-head .caption').textContent=proof?project.title:'SELECTED WORK'
   reader.classList.toggle('from-rewind',Boolean(proof))
   if(!reader.open)reader.showModal()
   reader.scrollTop=0
   close.focus({preventScroll:true})
   window.refreshPortfolioCharts()
   if(proof){
     const tabs=content.querySelector('.case-tabs')
     const focusSection=id==='beauty'?content.querySelector('[data-sample="sun"]'):null
     const head=reader.querySelector('.reader-head').offsetHeight
     const offset=focusSection ? focusSection.getBoundingClientRect().top-tabs.offsetHeight-18 : tabs.getBoundingClientRect().top
     reader.scrollTop=Math.max(0,offset-head)
   }
 }
 function closeReader(){
   if(lightbox.open)lightbox.close()
   if(reader.open)reader.close()
   if(opener?.isConnected)opener.focus({preventScroll:true})
   opener=null
   if(originY!==null&&scrollY!==originY)window.scrollTo({top:originY,behavior:"instant"})
   originY=null
 }
 function dispatch(){
   const hash=location.hash
   if(hash.startsWith('#project-')){
     const state=history.state
     if(originY===null&&Number.isFinite(state?.originY))originY=state.originY
     render(hash.slice(9),state?.proof||'')
   }else{
     if(reader.open)closeReader()
     const legacy={'#proposal':'rewind','#strategy':'rewind','#action':'rewind','#career-journey':'about','#impact':'works'}
     if(legacy[hash])document.getElementById(legacy[hash]).scrollIntoView()
   }
 }
 document.addEventListener('click',event=>{
   const b=event.target.closest('[data-project]')
   if(b){
     if(!reader.open){opener=b;originY=window.scrollY}
     const nested=reader.open
     const state={fromList:nested?!!history.state?.fromList:true,proof:b.dataset.proof||'',originY}
     history[nested?'replaceState':'pushState'](state,'','#project-'+b.dataset.project)
     render(b.dataset.project,state.proof)
   }
   const media=event.target.closest('[data-asset]')
   if(media)enlarge(media.querySelector('img'))
   if(event.target.closest('[data-to-insight]')){
     closeReader();history.replaceState({},'','#insight');$('#insight').scrollIntoView()
   }
 })

 function back(){
   if(history.state?.fromList)history.back()
   else{closeReader();history.replaceState({},'','#works');$('#works').scrollIntoView()}
 }
 $('#close-detail').onclick=back
 reader.addEventListener('cancel',e=>{e.preventDefault();back()})
 window.addEventListener('hashchange',dispatch)
 window.addEventListener('popstate',()=>{if(reader.open&&!location.hash.startsWith('#project-'))closeReader()})
 dispatch()
})()
