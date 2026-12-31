(() => {
  'use strict'
  const root = document.getElementById('rewind')
  if (!root) return
  const find = selector => root.querySelector(selector)
  const clock = find('.rw-clock time')
  const hero = find('.rw-hero')
  const reduce = () => document.documentElement.classList.contains('reduced') ||
    document.body.classList.contains('reduced') || matchMedia('(prefers-reduced-motion: reduce)').matches

  // The example in the proposal goes back from the anniversary to debut day.
  function rewindDate() {
    if (reduce()) return
    const from = Date.UTC(2026, 9, 20)
    const to = Date.UTC(2015, 9, 20)
    const start = performance.now()
    hero.classList.add('rw-playing')
    function tick(now) {
      const p = reduce() ? 1 : Math.max(0, Math.min((now - start) / 1390, 1))
      const time = Math.round(to + (from - to) * Math.pow(1 - p, 2.2))
      clock.textContent = new Date(time).toISOString().slice(0, 10).replaceAll('-', '.')
      if (p < 1) requestAnimationFrame(tick)
    }
    tick(start)
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return
      observer.disconnect()
      rewindDate()
    }, {rootMargin:'0px 0px -4% 0px'})
    observer.observe(find('#rewind-title'))
  }

  // These are pitch mock-ups. No submissions, view counts or testimonials.
  const schedule = {
    poll: {
      platform: 'X  /  POLL', subject: '포즈 투표', action: '팬 참여 유도',
      plan: '두 포즈를 모두 프레임에 담고, 팬이 뽑은 포즈로 공개 릴스를 시작합니다. 투표에 참여한 팬이 결과를 확인하러 돌아올 이유를 만듭니다.',
      note: '게시물 시안 · 선택 결과는 저장되지 않습니다.'
    },
    tease: {
      platform: 'INSTAGRAM  /  REELS', subject: '아티스트 옆 빈자리 티저', action: '호기심 형성',
      plan: '팬이 고른 포즈의 절반만 보여줍니다. 팬이 등장하기 직전에 화면을 멈추고, 누가 빈자리를 채울지 묻습니다.',
      note: '릴스 티저 시안 · 반쪽 하트가 선정된 경우', type: 'reel',
      slides: [['empty', '이 하트의 나머지 반쪽은?', '2015.10.20']],
      copy: '한 자리 비워 놨어요. 사흘 뒤 만나요!'
    },
    guide: {
      platform: 'INSTAGRAM  /  FEED', subject: '촬영 포즈 가이드', action: '저장 및 방문 준비',
      plan: '첫 장에는 친구에게 보낼 완성 사진을, 다음 두 장에는 따라 할 포즈와 참여 매장 안내를 담습니다. 팬이 저장해 뒀다가 부스에서 다시 볼 수 있게 합니다.',
      note: '피드 3장 시안 · 기간과 가격은 제안용 가정입니다.', type: 'feed',
      slides: [
        ['album', '입덕은 늦었지만 첫날 사진은 찍고 싶어.', 'REWIND'],
        ['joint', '어깨 높이에서 손끝을 맞춰요.', 'POSE 03 / 04'],
        ['info', '10.20 — 11.02', '14 DAYS ONLY']
      ],
      copy: '같이 갈 친구한테 보내고 두 번째 장은 저장해 둬요.'
    },
    reveal: {
      platform: 'INSTAGRAM REELS  /  TIKTOK', subject: '프레임 공개 릴스', action: '매장 방문 유도',
      plan: '빈자리가 네 컷으로 완성되는 15초 릴스입니다. 5초에 팬이 등장해 손끝을 맞추고, 마지막 2초 동안 참여 매장과 포즈 가이드를 띄웁니다.',
      note: '공개 릴스 시안 · 화살표로 다섯 장면을 넘겨 보세요.', type: 'reel',
      slides: [
        ['empty', '이 하트의 나머지 반쪽은?', '00–02s'],
        ['album', '2015.10.20 → 2026.10.20', '02–05s'],
        ['joint', '11년 뒤에 내가 채움', '05–10s'],
        ['print', '오늘이 우리 첫 네 컷', '10–13s'],
        ['info', '같이 갈 친구한테 보내기', '13–15s']
      ],
      copy: '11년 전 사진에 오늘의 내가 들어갔다.'
    },
    share: {
      platform: 'INSTAGRAM STORIES  /  X', subject: '팬 촬영 인증 콘텐츠', action: '자발적인 공유 유도',
      plan: '입덕한 날과 오늘 찍은 네 컷을 나란히 올릴 스토리 양식을 배포합니다. 공식 계정에는 팬이 공유에 동의한 사진과 사연만 소개합니다.',
      note: '스토리 참여 양식 시안', type: 'story',
      slides: [['print', '나는 언제부터 팬이었지?', 'MY DEBUT STORY']],
      copy: '입덕한 날을 적고 내 네 컷으로 이어 주세요.'
    },
    roundup: {
      platform: 'INSTAGRAM  /  FEED', subject: '인기 포즈 모음', action: '추가 참여 유도',
      plan: '첫 주에 팬들이 많이 찍은 포즈를 모아 손의 위치와 시선을 짚어 줍니다. 이미 촬영한 팬에게는 다음에 해 보고 싶은 포즈를 묻습니다.',
      note: '피드 구성 예시 · 포즈는 공개 후 반응에 따라 선정합니다.', type: 'feed',
      slides: [
        ['joint', '각자 한쪽씩, 손끝으로 하트!', 'POSE / HEART'],
        ['peace', '같은 방향으로 고개를 살짝.', 'POSE / V'],
        ['smile', '마지막 컷은 둘 다 활짝.', 'POSE / SMILE']
      ],
      copy: '다음에는 어떤 포즈로 함께 찍을까요?'
    }
  }

  const art = {
    empty: ['heart.webp', '반쪽 하트를 만드는 가상 아티스트와 빈자리'],
    album: ['with-you.webp', '두 사람의 사진을 붙인 앨범'],
    print: ['poses.jpg', '아티스트와 함께 찍은 네 컷 인화 시안'],
    joint: ['', '맞닿은 두 손으로 하트를 완성한 사진'],
    peace: ['', '나란히 브이 포즈를 한 사진'],
    smile: ['', '함께 웃는 사진']
  }
  const image = key => {
    const [src, alt] = art[key]
    if (!src) return '<div class="rw-pose rw-pose-' + key + '" role="img" aria-label="' + alt + '"></div>'
    return '<img src="assets/' + src + '" alt="' + alt + '" loading="lazy" decoding="async">'
  }

  const avatar = '<span class="rw-avatar" aria-hidden="true">PG</span>'
  const icons = {
    heart: 'M12 21 3.6 12.7C-2.2 6.2 6.4-1.4 12 5.2c5.6-6.6 14.2 1 8.4 7.5Z',
    chat: 'M5 18a9.6 9.6 0 1 1 3.7 2.8L3 22Z',
    share: 'M2 4h20L13.6 22l-3-10L2 4zm8.6 8L22 4',
    bookmark: 'M5 3h14v19l-7-5-7 5Z',
    repost: 'm2 9 4-4 4 4M6 6v10q0 3 3 3h4m9-4-4 4-4-4m4 3V8q0-3-3-3h-4',
    back: 'm15 5-7 7 7 7',
    next: 'm9 5 7 7-7 7'
  }
  function icon(key) {
    return '<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + icons[key] + '"/></svg>'
  }

  const mock = find('#rw-mock')
  const days = [...root.querySelectorAll('[data-rw-day]')]
  let active = schedule.poll
  let index = 0
  function showSlide() {
    const [key, text, tag] = active.slides[index]
    const box = find('.rw-art')
    box.className = 'rw-art rw-art-' + key
    const end = active === schedule.reveal
    const info = end ? '참여 매장 · 포즈 가이드' : '개인 네 컷 7,000원<br>앱에서 참여 매장 찾기'
    box.innerHTML = (key === 'info' ? '<div class="rw-info">PHOTOGRAY<br>REWIND<small>' + info + '</small></div>' : image(key)) +
      '<span class="rw-tag">' + tag + '</span><b>' + text + '</b>'
    const count = find('.rw-count')
    if (count) count.textContent = (index + 1) + ' / ' + active.slides.length
  }
  function showDay(button) {
    active = schedule[button.dataset.rwDay]
    index = 0
    days.forEach(day => day.setAttribute('aria-pressed', String(button === day)))
    for (const key of ['platform', 'subject', 'plan', 'action']) find('#rw-' + key).textContent = active[key]
    find('#rw-mock-note').textContent = active.note
    mock.className = 'rw-' + (active.type || 'poll')
    if (active === schedule.poll) {
      mock.innerHTML = '<div class="rw-profile">' + avatar + '<b>PHOTOGRAY<small>@photogray_kr</small></b><span aria-hidden="true"><svg width="23" height="23" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.65"><path d="M3 3h5l13 18h-5L3 3Zm18 0-7.7 8.2M3 21l7.7-8.2"/></svg></span></div>' +
        '<p>최애 데뷔 첫날로 딱 한 번 돌아간다면?<br>릴스 첫 장면에 담을 포즈를 골라 주세요.</p>' +
        '<div class="rw-pair">' + image('joint') + image('peace') + '</div>' +
        '<div class="rw-options" role="group" aria-label="예시 투표">' +
        '<button type="button" aria-pressed="false">반쪽 하트</button><button type="button" aria-pressed="false">나란히 브이</button></div>' +
        '<div class="rw-tools">' + ['chat', 'repost', 'heart', 'bookmark', 'share'].map(icon).join('') + '</div>'
    } else {
      const story = active.type === 'story'
      const reel = active.type === 'reel'
      const controls = active.slides.length > 1 ?
        '<div class="rw-switch"><button type="button" aria-label="이전 장면" data-step="-1">' + icon('back') + '</button>' +
        '<span class="rw-count" aria-live="polite"></span><button type="button" aria-label="다음 장면" data-step="1">' + icon('next') + '</button></div>' : ''
      const tools = '<div class="rw-tools">' + ['heart', 'chat', 'share', 'bookmark'].map(icon).join('') + '</div>'
      mock.innerHTML = '<div class="rw-profile">' + avatar + '<b>photogray</b><span>' + (reel ? 'Reels' : '···') + '</span></div>' +
        '<div class="rw-art" aria-live="polite"></div>' + (story ? '<span class="rw-fill">나의 입덕일 &nbsp; ____ . __ . __</span>' : tools) +
        '<p>' + active.copy + '</p>' + controls
      showSlide()
    }
  }
  days.forEach(day => day.addEventListener('click', () => showDay(day)))
  mock.addEventListener('click', e => {
    const option = e.target.closest('.rw-options button')
    if (option) mock.querySelectorAll('button').forEach(el => el.setAttribute('aria-pressed', String(el === option)))
    const step = e.target.closest('[data-step]')
    if (step) {
      const n = active.slides.length
      index = (index + Number(step.dataset.step) + n) % n
      showSlide()
    }
  })
  showDay(days[0])
})()
