(() => {
  const cover = document.querySelector('#cover')
  const create = document.querySelector('#create')
  const mast = document.querySelector('.mast')
  const layer = document.querySelector('.swipe')
  const hand = layer.querySelector('img')
  const touch = layer.querySelector('.swipe-touch')
  const clamp = n => Math.max(0, Math.min(1, n))
  const smooth = n => (n=clamp(n), n*n*(3-2*n))
  const hasMotion = () => document.documentElement.classList.contains('motion')
  let lastY = scrollY, armed = true
  let source = '', fromIntro = false, lastInput = -Infinity
  let action = null, frame = 0

  function stop() {
    if (!action) return
    cancelAnimationFrame(frame)
    layer.hidden = true
    action = null
    lastY = scrollY
  }

  function animate(now) {
    if (!action) return
    const {start, end, edge, height, since} = action
    const ms = Math.max(0, now - since)
    if (!hasMotion() || document.hidden || scrollY < start - 1 ||
        scrollY > end + height*.22) return stop()

    // Only the fingertip is animated. The reader controls all page movement.
    if (ms >= 1200) return stop()
    const push = clamp((ms - 270) / 925)
    const travel = smooth(push)
    const rise = 1 - smooth(ms/255)
    const pull = smooth((ms - 680)/310)
    const lift = smooth((ms - 665)/220)
    const tracking = Math.min(travel, smooth(.43))
    const drift = 1 - (1 - clamp((push-.43)/.145))**3
    const moved = Math.min(scrollY-start, (end-start)*tracking)
    // Keep the knuckles outside the right edge, even at peak reach.
    const size = Math.max(.58, Math.min(edge/570, height/945, 1.08))
    const x = edge - size*(56 + 14*tracking - 96*rise - 112*pull)
    const y = height*(.79 + .052*rise - .038*drift + .053*pull) - moved
    const z = height*(.10*rise + .13*lift)
    const roll = -56 - 5*rise - 8*tracking + 4*lift
    const tilt = 12 - 7*rise + 5*tracking - 11*lift
    hand.style.transform = `translate3d(${x-141}px,${y-38}px,0) perspective(${height*1.8}px) translateZ(${z}px) rotateZ(${roll}deg) rotateX(${tilt}deg) rotateY(-4deg) scale(${size})`
    const pulse = clamp((ms-245)/295)
    touch.style.opacity = .68*smooth(pulse*6)*(1-pulse)**2
    touch.style.transform = `translate3d(${x-21}px,${y-21}px,0) scale(${.5+1.5*pulse})`
    frame = requestAnimationFrame(animate)
  }

  // Only a new gesture on the cover can reveal the fingertip. The wheel
  // burst or touch that finished the film may still have momentum.
  function scroll() {
    const before = lastY
    lastY = scrollY
    if (action) {
      if (scrollY < before-1 || scrollY > action.end + action.height*.22) stop()
      return
    }
    const top = cover.offsetTop
    const now = performance.now()
    const recent = now - lastInput < 900
    // A mobile fling continues producing scroll events after touchend.
    if (recent && source === 'touch' && scrollY > before) lastInput = now
    if (!hasMotion() || scrollY < top - .5) { armed = true; return }
    if (recent && (fromIntro || before < top - .5)) {
      fromIntro = true
      armed = true
      return
    }
    const height = innerHeight
    const start = Math.max(top, create.offsetTop-height)
    const end = create.offsetTop - mast.offsetHeight
    if (scrollY <= start+3) armed = true
    if (!armed || before >= scrollY || scrollY < start + Math.min(44,height*.055) ||
        before > start + .25*height || scrollY > end + .2*height || end-start < .45*height ||
        !recent || mast.classList.contains('menu-open') ||
        document.querySelector('dialog[open]')) return
    armed = false
    action = {start:Math.max(start,before),end,width:innerWidth,edge:document.documentElement.clientWidth,height,since:now}
    layer.hidden = false
    animate(now)
  }

  function forward(device, fresh) {
    if (fresh || source !== device) fromIntro = scrollY < cover.offsetTop - .5
    source = device
    lastInput = performance.now()
  }
  function cancel() {
    source = ''
    fromIntro = false
    lastInput = -Infinity
    stop()
  }
  addEventListener('scroll', scroll, {passive:true})
  addEventListener('wheel', e => {
    if (e.ctrlKey || e.metaKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
    if (e.deltaY < 0) cancel()
    else forward('wheel', performance.now() - lastInput > 160)
  }, {passive:true})
  addEventListener('touchstart', e => {
    cancel()
    if (e.touches.length === 1) forward('touch', true)
  }, {passive:true})
  addEventListener('touchmove', e => {
    if (e.touches.length === 1) forward('touch', false)
  }, {passive:true})
  addEventListener('keydown', e => {
    if (['PageDown','ArrowDown',' '].includes(e.key) && !e.shiftKey && !e.defaultPrevented) forward('key', !e.repeat)
    else cancel()
  })
  addEventListener('pointerdown',cancel,{passive:true})
  addEventListener('click',cancel)
  addEventListener('hashchange',cancel)
  addEventListener('resize',()=>{if (action && innerWidth!==action.width) cancel()})
  document.addEventListener('visibilitychange',cancel)
})()
