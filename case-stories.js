(() => {

const asset=n=>'assets/'+n+'.'+(window.PORTFOLIO_ASSETS[n]?.extension || 'webp');
const photo=(name,alt,caption='')=>{const m=window.PORTFOLIO_ASSETS[name];return `<figure class="story-photo" style="--photo-width:${m.retinaWidth}px"><button data-asset="${name}" aria-label="${alt} 이미지 보기"><img src="${asset(name)}" width="${m.width}" height="${m.height}" alt="${alt}" loading="lazy"></button>${caption?`<figcaption>${caption}</figcaption>`:''}</figure>`;};
const table=(caption,heads,rows)=>{
  const stacked = heads.length > 2 && rows.some(row=>row.some(cell=>cell.length>14));
  const format=stacked?'stack-rows':heads.length===2?'two-fields':'short-fields';
  return `<div class="case-table ${format}"><table>
    <caption>${caption}</caption>
    <thead><tr>${heads.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row=>`<tr>${row.map((cell,i)=>i===0
      ?`<th scope="row">${cell}</th>`
      :`<td>${stacked?`<span class="table-key" aria-hidden="true">${heads[i]}</span>`:''}${cell}</td>`
    ).join('')}</tr>`).join('')}</tbody>
  </table></div>`;
};
const extra=(label,body)=>`<details class="case-more"><summary>${label}</summary>${body}</details>`;
const stats=rows=>`<div class="case-stats">${rows.map(([n,l,note])=>`<div><strong>${n}</strong><span>${l}</span>${note?`<small>${note}</small>`:''}</div>`).join('')}</div>`;
const steps=[['sun-unbox','언박싱','제품과 첫인상',false],['sun-apply','선케어 바르기','발림과 톤업을 직접',true],['sun-outdoor','일상, 야외','내 일상에서 쓸 이유',false],['sun-remove','클렌징','워터프루프를 지우는 장면',true],['sun-review','솔직 후기','내 언어로 마무리',false]];
const filmstrip=(home=false)=>`<div class="sun-filmstrip ${home?'home-filmstrip':''}" aria-label="영문 가이드가 실제 콘텐츠로 나온 다섯 단계">${steps.map(([im,title,desc,must])=>`<figure>${photo(im,title+' 실제 크리에이터 영상 캡처')}<figcaption><b>${title}</b>${must?'<span class="must-show">필수</span>':''}<small>${desc}</small></figcaption></figure>`).join('')}</div>`;

const sunChart=()=>`<div class="sun-chart-panel"><div class="sun-chart-switch" role="group" aria-label="크리에이터 반응 비교"><button data-sun-metric="engagement" aria-pressed="true">참여율</button><button data-sun-metric="views" aria-pressed="false">팔로워 대비 조회</button></div><h4 class="sun-chart-title">팔로워 규모별 참여율 중앙값</h4><div class="bar-chart sun-chart-bars">${[['5천 미만',2.4,'16명'],['5천–2만',1.9,'9명'],['2만 이상',.8,'6명']].map(([l,v,n])=>`<div class="bar-row"><span>${l}</span><div class="bar-track"><i style="--bar:${v/2.4*100}%"></i></div><b>${v}%</b><small>${n}</small></div>`).join('')}</div><p class="case-note sun-chart-note">참여율 = (좋아요 + 댓글) ÷ 팔로워 수 × 100. 좋아요 수가 비공개인 6명을 제외한 31명 기준입니다. 2026.07.16 기준.</p></div>`;
const sunPlan=()=>`
<div class="case-split product-direction"><div>${photo('sun-kit','실제 구성한 선케어, 클렌징 제품 키트','제품 5개 구성, 제품 배분, 촬영 장면, 영문 가이드 직접 기획')}</div><div><span class="eyebrow">촬영 기획</span><h3>운동할 때 언제 선케어가 필요할까?</h3><p>운동을 자주 하는 20~50대와 자외선이 강한 지역의 해외 소비자를 떠올렸습니다. 여러 번 덧발라야 하는 불편과 땀에 흘러내리는 문제를 기준으로 제품별 장면을 골랐습니다.</p>${table('제품을 장면으로 바꾼 기획',['제품 특징','가이드에 넣은 사용 장면'],[['스틱 톤업','BB처럼 쓱, 바로 덧바르기'],['워터프루프','물에 들어가기 전에 바르는 순간'],['클렌징 오일','밤에 녹여 지우는 루틴, 세트로 쓸 이유']])}</div></div>
<div class="usp-scenes">${[['sun-tone','빠르게 덧바르기','스틱 톤업'],['sun-water','물에 들어가기 전','워터프루프'],['sun-cleanse','하루의 끝에 지우기','클렌징']].map(([im,t,sub])=>`<div>${photo(im,t+' 실제 콘텐츠')}<span>${sub}</span><h4>${t}</h4></div>`).join('')}</div>
<section class="brief-sheet"><div><span class="eyebrow">영문 촬영 가이드</span><h3>“Wear it like a BB stick,<br>melt it off at night.”</h3><p>말투는 크리에이터답게.<br>꼭 보여줄 제품과 장면은 명확하게.</p></div><div><span class="brief-label">YOUR VOICE</span><p>Your usual style, natural.<br>Introduce the features in your own voice.</p><span class="brief-label">MUST SHOW</span><div class="brief-flow"><b>Face Stick</b><span>일상, 야외</span><b>Cleansing Oil</b><span>Quick review</span></div><small>직접 제작한 가이드의 핵심 문구, 구조를 읽기 쉬운 웹 텍스트로 옮겼습니다.</small></div></section>
<div class="case-section-heading"><span class="eyebrow">실제 릴스</span><h3>다섯 장면으로 본 사용 과정</h3><p>다섯 장면 중 바르는 모습과 지우는 모습은 꼭 담도록 요청했습니다.</p></div>${filmstrip()}
<details class="case-more sun-operations"><summary>국내외 크리에이터 운영과 검수 범위</summary>${table('크리에이터 운영에서 직접 챙긴 과정',['과정','담당한 내용'],[['모집','기존 모집 풀을 활용한 참여자 모집과 캠페인 참여 안내'],['선정','계정 분위기와 기존 콘텐츠 품질을 검토해 브랜드와 캠페인 적합성 확인'],['영문 가이드','핵심 소구점, 필수 촬영 장면, 해시태그와 태그, 일정과 제출 방법, 제작 유의사항 안내'],['일정 관리','크리에이터별 제작 진행 상황과 업로드 일정 확인'],['사전 검수','업로드 전 가이드 준수 여부를 확인하고 필요한 수정 피드백 전달']])}
${table('내가 맡은 실행 범위',['구분','내 역할'],[['해외 20여 개국','40명 중 37명 게시. 크리에이터 운영과 영문 소통에 참여'],['국내 4명','모집부터 업로드까지 직접 운영'],['국내 콘텐츠 3건','Meta 광고 소재로 활용, 연령대별 반응에 따른 예산 재배분']])}</details>`;
const sunData=()=>`
<div class="case-section-heading"><span class="eyebrow">집계 범위</span><h3>해외 릴스와 국내 광고 성과</h3></div><div class="result-scope"><div><span>해외 릴스 · 크리에이터 37명</span>${stats([['309,093회','콘텐츠 누적 조회'],['7,787건','좋아요']])}<p class="case-note">댓글 762건 · 해외 캠페인 팀 전체 실적</p></div><div><span>국내 Meta 광고 · 약 3주간 3건 집행</span>${stats([['79,186회','광고 노출'],['2,467회','랜딩페이지 조회']])}</div></div><p class="case-note">국내 광고 수치는 전체 집행 기간 기준입니다. 구매 전환과 예산 변경에 따른 효과는 별도로 확인하지 못했습니다.</p>
<div class="case-split">${sunChart()}<div class="small-creator-insight"><span class="eyebrow">크리에이터 선정</span><h3>팔로워가 적어도 반응이 컸던 계정</h3>${table('실제 크리에이터 비교',['팔로워','조회','참여율'],[['2,330명','68,112회','25.3%'],['110,598명','13,179회','0.6%']])}<p>이후 선발 때는 일상에서 제품을 설명하는 방식과 이전 게시물의 참여율을 함께 살폈습니다.</p></div></div>
<div class="case-split"><div><span class="eyebrow">광고 운영</span><h3>연령대별로 예산 조정</h3><p>국내 영상 3편을 광고로 집행하고, 반응이 좋은 연령대에 예산을 더 배정했습니다.</p></div><div><h4>채널별 동시 게시</h4><div class="crosspost-bars">${[['Instagram',37],['TikTok',26],['YouTube Shorts',12]].map(([name,count])=>`<div><span>${name}</span><i style="width:${count/37*100}%"></i><b>${count}</b></div>`).join('')}</div><p class="case-note">인스타그램에 게시한 37명 중 다른 채널에도 올린 인원입니다. 중복을 포함합니다.</p></div></div>
${table('다음 캠페인에서 바꿀 점',['확인한 내용','다음 실험과 운영 계획'],[['댓글이 톤업, 물속 지속력을 언급','첫 3초를 두 사용 장면으로 테스트'],['한 제품 조회수의 약 78%가 소규모 계정 한 곳에 집중','팔로워 수보다 과거 반응률로 선발'],['영상 3편을 같은 광고 세트에서 운영','영상별로 나눠 A/B 비교'],['콘텐츠의 광고 재사용에는 별도 동의 필요','컨택과 계약 단계에서 사용 범위 먼저 협의'],['랜딩 뒤 구매는 확인 불가','크리에이터별 링크, 코드로 추적 구매 확인']])}`;
// Each work sample owns its caption. Choosing a sample updates only the live detail.
const choice = (key, index, label, body = label, selected = 0) =>
  `<button type="button" data-story-choice="${index}" aria-pressed="${index===selected}" aria-controls="${key}-selection" aria-label="${label}">${body}</button>`;
const selection = (key, content) =>
  `<div id="${key}-selection" class="story-selection" aria-live="polite" aria-atomic="true">${content}</div>`;

const nowPosts = [
  {
    image:'korea-temple', format:'REEL', date:'2026.12.29', title:'재물운을 빌고 코엑스까지, 봉은사 산책 코스',
    hook:'Manifesting a little money luck in Seoul?',
    intent:'새해를 앞두고 소원을 비는 문화를 서울 여행 일정에 넣어볼 수 있도록, 강남에서 가볍게 들를 수 있는 봉은사를 소개했습니다.',
    process:'재물운을 묻는 한 문장으로 시작했습니다. 소원을 빌고 기념품점을 거쳐 코엑스로 이어지는 동선에 지하철 출구와 사찰 예절을 덧붙였습니다.',
    link:'https://www.instagram.com/koreanow_story/reel/Dhh4Y-APhxU/'
  },
  {
    image:'korea-jamsil', format:'CAROUSEL', date:'2026.12.23', title:'잠실에서 연말 모임을 한다면?',
    hook:'A Year-End K-BBQ Feast in Jamsil',
    intent:'연말에 여럿이 갈 식당을 찾는 해외 독자를 떠올렸습니다. 담은갈비의 메뉴와 함께 단체로 방문할 때 확인할 정보를 골랐습니다.',
    process:'상차림 사진 위에 지역과 모임 목적을 적었습니다. 72시간 숙성한 갈비와 함께 먹을 냉면을 소개하고, 별관 예약 방법과 주소를 안내했습니다.',
    link:'https://www.instagram.com/koreanow_story/p/DhSPO6Kj-rA/'
  },
  {
    image:'korea-rink', format:'CAROUSEL', date:'2026.12.17', title:'서울에서 1,000원으로 새해를 맞는 법',
    hook:'Ring in 2027 on Skates',
    intent:'연말 서울에서 무엇을 할지 고민하는 여행자가 친구에게 바로 보낼 수 있는 서울광장 스케이트장 이용 가이드를 만들었습니다.',
    process:'첫 장에 이용료 1,000원과 심야 운영 시간을 크게 넣었습니다. 스케이트와 헬멧은 포함되지만 장갑은 따로 필요하다는 점과 예매 방법도 짚었습니다.',
    link:'https://www.instagram.com/koreanow_story/p/DhFBIfAj4Wl/'
  },
  {
    image:'korea-hongjoong', format:'POST', title:'에이티즈 팬에게 EDC KOREA를 알리는 법',
    hook:'WAIT… A K-POP IDOL IS DJING?!',
    intent:'EDC KOREA 2026을 홍보하기 위해 에이티즈 팬덤 ‘에이티니’에 주목했습니다. 팬들이 궁금해할 홍중의 DJ 무대를 첫 장에 담았습니다.',
    process:'DJ 장비 앞에 선 홍중의 사진에 “K팝 아이돌이 디제잉을?”이라는 질문을 영어로 넣었습니다. 팬이 사진 한 장만 공유해도 공연 정보가 전해지도록 홍중의 이름과 행사명을 함께 적었습니다.',
    note:'사진 출처 · 홍중 인스타그램'
  },
  {
    image:'korea-edc', format:'REEL', title:'EDC KOREA의 열기를 한 편에',
    intent:'공연을 처음 접하는 해외 독자도 현장 분위기를 바로 느낄 수 있게 하고 싶었습니다.',
    process:'기존 공연 영상에서 무대의 에너지가 드러나는 장면을 골라 짧은 릴스로 재편집했습니다.',
    note:'공연 영상 재편집 릴스 · 약 1만 회 조회'
  },
  {
    image:'korea-shopping', format:'REEL', title:'한국 블랙프라이데이 일정표',
    intent:'여행 일정에 맞춰 쇼핑할 수 있도록 브랜드마다 다른 행사 기간을 모았습니다.',
    process:'날짜와 브랜드명, 행사명을 한 표에 정리해 릴스를 멈추기만 해도 비교할 수 있게 구성했습니다.',
    note:'약 5천 회 조회'
  },
  {
    image:'korea-daiso', format:'CAROUSEL', date:'2026.12.02', title:'여행 중 담아둘 다이소 쇼핑 목록',
    intent:'예산과 여행 일정이 한정된 독자가 한국에서 살 만한 제품을 빠르게 고르도록 했습니다.',
    process:'가격대와 제품 수를 앞에 두고 스킨케어부터 생활용품까지 분류했습니다. 매장별 재고 차이를 안내하고 저장과 댓글을 유도했습니다.',
    link:'https://www.instagram.com/koreanow_story/p/DgcFyyAD9Y5/'
  },
  {
    image:'korea-kimjang', format:'CAROUSEL', date:'2026.11.26', title:'김치는 알아도, 김장은 처음이라면',
    intent:'해외 독자에게 익숙한 김치를 출발점으로, 김장철에 가족이 모이는 이유를 소개했습니다.',
    process:'첫 장에 “What is Kimjang?”이라는 질문을 두고, 겨울에 먹을 김치를 함께 담그는 문화를 영문 카드뉴스로 풀었습니다.',
    link:'https://www.instagram.com/koreanow_story/p/DgNQmhGD02d/'
  },
  {
    image:'korea-food', format:'CAROUSEL', title:'서울 짜장면 맛집 다섯 곳',
    intent:'처음 한국을 방문한 독자에게 짜장면을 어디서 맛볼 수 있는지 알려주고 싶었습니다.',
    process:'첫 유료 제휴 매장을 포함해 서울의 다섯 곳을 영문 카드뉴스로 엮었습니다. 짜장면 사진과 장소, 매장 수를 첫 장에 담았습니다.'
  }
];
const featuredPost = nowPosts.findIndex(post=>post.image==='korea-hongjoong');
function showPost(index) {
  const post = nowPosts[index];
  const category = index===featuredPost ? 'EDC KOREA 2026' : post.date||'KOREA NOW'
  return `<div class="story-index">${category}　/　${post.format}</div>
    <h3>${post.title}</h3>
    ${post.hook?`<blockquote class="now-line" lang="en">“${post.hook}”</blockquote>`:''}
    <dl class="sample-caption">
      <dt>기획 의도</dt><dd>${post.intent}</dd>
      <dt>제작 과정</dt><dd>${post.process}</dd>
    </dl>
    <div class="sample-foot">
      <button type="button" data-asset="${post.image}"><img hidden src="${asset(post.image)}" alt="${post.title}" loading="lazy">이미지 확대 ↗</button>
      ${post.link?`<a href="${post.link}" rel="noopener noreferrer" target="_blank">원본 ${post.format==='REEL'?'릴스':'게시물'} ↗</a>`:post.note||''}
    </div>`;
}
const nowPlan = () => `<section class="now-feed" data-sample="now">
  <div>
    <div class="now-handle">
      <span aria-hidden="true"></span>
      <a href="https://www.instagram.com/koreanow_story/" target="_blank" rel="noopener noreferrer">koreanow_story ↗</a>
      <small>공식 인스타그램</small>
    </div>
    <div class="now-grid" role="group" aria-label="Korea Now 게시물 선택">
      ${nowPosts.map(({image,title,format,date},i)=>choice('now',i,(date?date+' ':'')+title+' 기획과 제작 과정',
        `<img loading="lazy" decoding="async" src="${asset(image)}" alt="${title}">`+
        (format==='REEL'&&i>=3?'<span aria-hidden="true">▶</span>':''),featuredPost)).join('')}
    </div>
    <p class="case-note">첫 줄은 12월에 발행한 세 편입니다. 게시물을 선택하면 기획 의도와 제작 과정을 볼 수 있습니다.</p>
  </div>
  ${selection('now', showPost(featuredPost))}
</section>
${table('채널 운영 방식',['과정','실행'],[['주제 선정','매주 공연·맛집·쇼핑 이슈를 살펴보고 외국인 여행자가 일정에 넣을 만한 소재를 선택'],['제작과 발행','소재에 맞춰 영문 카드뉴스나 릴스로 주 2건 발행. 디자인과 편집에는 망고보드·Canva와 AI 도구 활용'],['댓글 응대','게시물에 댓글을 남긴 독자에게 자동 DM으로 관련 링크 전달']])}
${window.renderKoreaServiceEvidence({table})}${extra('영문 카피와 실제 게시물 3건',window.renderKoreaEditorialEvidence())}`;

const channels = [
  {
    label:'네이버 카페', image:'edc-event-poster', caption:'EDC KOREA 2026 행사 포스터',
    audience:'자동차 동호회 · 인천 지역 주민',
    title:'같은 축제도 카페마다 갈 이유가 달랐습니다.',
    angle:'카페 79곳을 관심사별로 분류하고 원고 가이드 30건을 직접 썼습니다. 자동차 카페에는 VIP 가격을 고민하는 독자를 위해 전용 게이트와 편의시설을, 인천 지역 카페에는 주말 나들이 코스와 접근성을 소개했습니다.',
    content:'“EDC KOREA VIP 가격 보고 잠깐 멈칫했는데 또 끌리네요ㅋㅋ”',
    source:'자동차 커뮤니티에 게시한 원고 · 조회 575회',
    second:'“인천 가볼만한곳 찾다가 이런 축제까지 발견했네요ㅋㅋ”',
    secondSource:'인천 지역 카페에 게시한 원고 · 조회 387회'
  },
  {
    label:'네이버 블로그', image:'edc-blog', caption:'8월 15일에 발행한 블로그 게시물',
    audience:'가을에 갈 곳을 검색하는 사람',
    title:'행사명을 몰라도 검색할 수 있게',
    angle:'네이버 기자단 20명을 운영했습니다. 제목에는 ‘10월’, ‘가을’, ‘EDM 페스티벌’처럼 독자가 검색할 단어를 행사명과 함께 넣도록 했습니다. 본문에는 날짜별 라인업, 장소와 지도, 예매 링크를 담고 발행 전 협찬 표기를 확인했습니다.',
    content:'“10월 가을 오면 EDM 페스티벌 EDC KOREA 2026 가봐요”',
    source:'실제 블로그 게시물 제목 · 기자단 콘텐츠 누적 조회수 18,215회'
  },
  {
    label:'X', image:'edc-official-poster', caption:'EDC KOREA 2026 공식 라인업 포스터',
    audience:'출연 소식을 빠르게 공유하는 팬',
    title:'친구에게 보내고 싶은 라인업 한 줄',
    angle:'팀에서는 X와 스레드에서도 공연 소식을 알렸습니다. X에서는 일정과 출연진을 한눈에 보면서, 함께 가고 싶은 친구에게 말을 걸 수 있는 질문을 붙이는 방식으로 풀어봤습니다.',
    content:'“10월 3일과 4일, 인천에서 딱 한 팀의 무대만 볼 수 있다면?”',
    source:'팀 운영 채널 · 공식 라인업을 바탕으로 재구성한 카피 예시'
  },
  {
    label:'인스타그램', image:'korea-hongjoong', caption:'Korea Now에 발행한 에이티즈 홍중 홍보 게시물',
    audience:'에이티즈 팬 · 공연 현장의 관객',
    title:'에이티즈 팬의 관심을 EDC KOREA로',
    angle:'제가 맡은 Korea Now에서는 에이티즈 팬들이 궁금해할 홍중의 DJ 무대로 축제를 소개했습니다. 행사 당일에는 미국 본사가 보내온 영문 스토리 문구를 국내 관객이 현장에서 바로 이해할 수 있는 한국어로 옮겼습니다.',
    content:'“WAIT… A K-POP IDOL IS DJING?!”',
    source:'Korea Now 실제 표지 문구 · 공연 영상 재편집 릴스는 별도 제작'
  }
];
function showChannel(index) {
  const item = channels[index];
  return `<div class="case-channel-pair">
    ${photo(item.image,item.caption,item.caption)}
    <div><span class="story-index">${item.audience}</span><h3>${item.title}</h3><p>${item.angle}</p>
      <blockquote>${item.content}</blockquote><p class="case-note">${item.source}</p>
      ${item.second?`<blockquote>${item.second}</blockquote><p class="case-note">${item.secondSource}</p>`:""}
    </div>
  </div>`;
}
const channelSwitch = () => `<section data-sample="edc">
  <div class="case-channel-options" role="group" aria-label="EDC 홍보 채널 선택">
    ${channels.map(({label},i)=>choice('edc',i,label)).join('')}
  </div>
  ${selection('edc',showChannel(0))}
</section>`;


const commentTopics = [
  {
    image:'sun-water', scene:'물에 들어가기 전 선케어를 바르는 장면',
    topic:'물에 들어가도 피부에 남아 있을까?',
    insight:'소비자가 궁금해한 건 내수성이었습니다. 기존 영상에는 물에 들어가기 전만 담겨 있었습니다.',
    plan:'첫 3초에 입수 전후의 피부를 나란히 보여주자고 제안했습니다.',
    scope:'개선안 제안 · 실행 및 성과 측정 전'
  },
  {
    image:'sun-tone', scene:'스틱으로 톤업하는 장면',
    topic:'바른 뒤 피부 톤은 어떻게 달라질까?',
    insight:'톤업을 언급한 댓글을 보고 피부 톤이 얼마나 달라지는지 비교할 장면이 필요하다고 봤습니다.',
    plan:'같은 조명 아래 얼굴 한쪽에만 스틱을 발라 전후 차이를 한눈에 보여줍니다.',
    scope:'후속 테스트 아이디어 · 미실행'
  }
];
function showComment(index) {
  const sample = commentTopics[index];
  return `<div class="case-comment-result">
    <div><span class="story-index">03　인사이트</span><p>${sample.insight}</p></div>
    <div><span class="story-index">04　개선 콘텐츠 제안</span><h4>${sample.plan}</h4><p class="case-note">${sample.scope}</p></div>
  </div>`;
}
const commentFlow = () => `<section data-sample="sun" class="case-comments">
  <div class="case-comment-source">
    <span class="story-index">01　기존 콘텐츠</span>
    ${commentTopics.map(({image,scene},i)=>`<div data-source-scene="${i}" ${i?'hidden':''}>${photo(image,scene,scene)}</div>`).join('')}
  </div>
  <div class="case-comment-body">
    <span class="story-index">02　소비자 댓글 요지</span>
    <div role="group" aria-label="댓글 요지별 개선 아이디어 선택">
      ${commentTopics.map(({topic},i)=>choice('sun',i,topic)).join('')}
    </div>
    ${selection('sun',showComment(0))}
  </div>
</section>`;

const sampleRenderers = { now:showPost, edc:showChannel, sun:showComment };
document.addEventListener('click', event => {
  const button = event.target.closest('[data-story-choice]');
  if (!button || button.getAttribute('aria-pressed')==='true') return;
  const section = button.closest('[data-sample]');
  const index = Number(button.dataset.storyChoice);
  section.querySelectorAll('[data-story-choice]').forEach(b => b.setAttribute('aria-pressed', b===button));
  section.querySelectorAll('[data-source-scene]').forEach(el => el.hidden = Number(el.dataset.sourceScene)!==index);
  section.querySelector('.story-selection').innerHTML = sampleRenderers[section.dataset.sample](index);
});
const edcPlan=()=>`
<section class="edc-lead">
  <h3>EDM을 몰라도 가고 싶게,<br>관객마다 다른 이유를 찾았습니다.</h3>
  <p>팀은 관객을 <strong>라인업을 기다리는 팬</strong>과 <strong>주말에 갈 곳을 찾는 사람</strong>으로 나눠 접근했습니다. 네이버 카페·블로그, X(트위터), 인스타그램, 스레드에서 각기 다른 소재로 관심을 모으고, 광고와 티켓 프로모션 일정도 맞췄습니다.</p>
</section>
${channelSwitch()}
${extra('커뮤니티 선정 이유와 한·영 업무 기록 보기',window.renderEdcWorkEvidence({table}))}
<section class="edc-operation">
  <span class="eyebrow">미국 본사와 국내 운영팀 사이에서</span>
  <h3>프로모션 일정부터 광고 반응까지 공유했습니다.</h3>
  <div class="edc-lines">
    <div><b>매주 본사 미팅</b><p>미국 본사와 매주 목요일 화상 회의에 참여했습니다. 행사 관계자와 Meta·Google 광고 운영팀 사이에서 티켓 프로모션 일정을 조율했습니다.</p></div>
    <div><b>매일 한·영 보고</b><p>Meta 광고의 클릭률과 클릭당 비용을 국문과 영문으로 정리했습니다. 예산을 늘린 뒤 클릭률이 낮아진 구간을 찾아 광고 소재 교체를 제안했습니다.</p></div>
  </div>
</section>`;

const edcPartners=()=>`
<section class="edc-deal">
  <div>
    <span class="eyebrow">인플루언서 섭외　/　티켓 협찬 사례</span>
    <h3>티켓만으로 릴스 협업을 이끈 방법</h3>
    <p>출연진과 현장 분위기를 직접 담고 싶은 크리에이터에게는 티켓 자체가 촬영 기회였습니다. 저는 어떤 장면을 찍을 수 있는지 먼저 설명하고, 제작 부담에 맞춰 티켓 종류와 업로드 일정을 조율했습니다.</p>
    <p>이렇게 <strong>티켓만 제공한 협업</strong>에서도 조회수가 높게 나온 릴스가 있었습니다.</p>
  </div>
  <div class="edc-agreement">
    <span class="eyebrow">실제 협의 예시</span>
    <div><b>처음 제안한 조건</b><strong>일반 입장권 2매</strong><p>행사 전 소개 영상 1편과 방문 후 후기 1편</p></div>
    <div><b>일정을 고려해 조정한 조건</b><strong>VIP 입장권</strong><p>사전 영상은 생략하고 현장에서 직접 즐기는 모습을 담은 릴스 1편에 집중</p></div>
  </div>
</section>
<figure class="edc-stills">
    <div>${[['27','공연장 전경'],['29','관객의 반응'],['3','무대와 불꽃']].map(([num,label])=>`<button type="button" data-asset="edc-festival-${num}" aria-label="${label} 확대"><img loading="lazy" src="${asset('edc-festival-'+num)}" alt="${label}"></button>`).join('')}</div>
    <figcaption>EDC KOREA 홍보 영상 발췌　/　공연장 전경, 관객의 반응, 무대와 불꽃</figcaption>
  </figure>
<section class="edc-operation">
  <span class="eyebrow">가이드 제작과 검수</span>
  <h3>꼭 필요한 정보와 자유롭게 찍을 장면을 나눴습니다.</h3>
  <div class="edc-lines">
    <div><b>섭외할 때</b><p>제공하는 티켓과 요청하는 영상 수, 발행 기한을 함께 안내했습니다. 사전 홍보가 어려운 경우에는 현장 후기 중심으로 협의했습니다.</p></div>
    <div><b>촬영할 때</b><p>릴스는 15초 이상, 1080p 이상으로 요청했습니다. 홍중의 DJ 무대와 불꽃, 포토존 등 현장에서 담을 수 있는 장면을 제안하고, 말투와 편집 방식은 각 계정의 스타일에 맡겼습니다.</p></div>
    <div><b>발행 전후</b><p>협찬 표기와 예매 링크, 필수 이미지가 빠지지 않았는지 확인하고 수정 사항을 조율했습니다. 채널별로 게시 일정과 발행 상태, 게시물 링크를 기록했습니다.</p></div>
  </div>
  <div class="edc-guide">${photo('edc-guide','블로그 체험단 키워드와 필수 자료 체크리스트','체험단 가이드 요약본 · 이미지 확대 ↗')}<div><span class="eyebrow">네이버 기자단 가이드</span><h4>홍중의 이름으로 검색해도 예매처까지 찾을 수 있도록</h4><p>제목에는 아티스트와 행사 관련 키워드를 함께 넣고, 본문에는 지도와 예매 링크를 담도록 했습니다. 발행 전에는 사진 8장 이상과 15초 이상 세로 영상이 들어갔는지도 확인했습니다.</p></div></div>
</section>`;

const edcData=()=>`
<section class="edc-outcome">
  <span class="eyebrow">팀 캠페인 집계</span>
  <h3>행사 전 콘텐츠 조회수 약 313만 회</h3>
  ${stats([['3,130,990회','행사 전 콘텐츠 조회'],['145만 회','최다 조회 릴스'],['18,215회','네이버 기자단 20명 콘텐츠 조회']])}
  <p class="case-note">팀 전체 기준입니다. 집계 범위가 겹칠 수 있어 조회수는 합산하지 않았습니다.</p>
  <div class="edc-sales"><b>티켓 판매 목표는 어떻게 됐나요?</b><p>현장에서 체감한 관객 수는 지난해보다 많았습니다. 다만 미국 본사에서 최종 티켓 판매량을 공유받지 못해 전년 대비 판매 증가 여부와 채널별 구매 기여도는 확인할 수 없었습니다.</p></div>
</section>
<div class="case-split">
  <div><span class="eyebrow">개인 담당　/　Meta 광고 분석</span>
    <h3>예산을 늘린 뒤 클릭률이 떨어졌습니다.</h3>
    <p>일별 보고서에서 클릭률은 낮아지고 클릭당 비용은 높아진 구간을 찾았습니다. 같은 소재에 예산을 더 쓰기 전에 광고 소재를 바꿔 반응을 비교하자고 제안했습니다.</p>
    <p>이후 광고 집행이 중단돼 소재 교체 효과는 검증하지 못했습니다.</p>
  </div>
  <div class="chart-panel">
    <div class="chart-switch" role="group" aria-label="EDC 광고 지표 선택"><button data-ad="ctr" aria-pressed="true">클릭률 CTR</button><button data-ad="cpc" aria-pressed="false">클릭당 비용 CPC</button></div>
    <div id="ad-chart" aria-live="polite"></div>
    <p class="case-note">9월 2~18일 보고서에서 증액 전후 일부 구간을 비교했습니다.</p>
  </div>
</div>
${extra('다음 캠페인의 측정 계획',table('사전에 합의할 항목',['확인할 질문','측정 방법'],[['어느 채널에서 왔을까?','채널별로 예매 링크를 구분해 클릭과 구매를 연결'],['어떤 소재가 효과적일까?','타깃과 예산을 일정하게 두고 첫 장면만 바꿔 클릭률과 클릭당 비용 비교'],['실제 판매가 늘었을까?','본사와 판매 데이터 공유 범위와 집계 기간을 미리 정해 전년 동기와 비교']]))}`;


const partyPlanEarlier=()=>`
<div class="case-split">
 <div>${photo('event-cover','먹스타파티 참여자 명의 기부 프로그램 현장','10.5 나누다 회차, 이전 행사 현장')}</div>
 <div>
  <h3>인플루언서 섭외부터 현장 운영까지</h3>
  <p>메인 PM으로 인플루언서를 직접 섭외했습니다. 회차별 콘셉트를 정하고, 모집 홍보와 참가자 선발, 프로그램 구성, 당일 진행부터 행사 후 콘텐츠 확인과 기사 작성까지 맡았습니다.</p>
  <p>원고료가 제한적인 상황에서 참가자가 현장에서 얻어갈 것을 먼저 생각했습니다. 다른 인플루언서와 교류하고, 콘텐츠에 담을 장면과 이야기를 가져갈 수 있도록 회차별 프로그램을 구성했습니다.</p>
 </div>
</div>
${table('참여할 이유를 만든 프로그램',['기획','직접 한 일'],[
 ['복고 콘셉트와 드레스코드','행사장의 분위기에 맞춰 복고 드레스코드를 제안했습니다. 베스트 드레서를 선정해 상품권을 주는 순서도 마련했습니다. 참가자가 옷차림을 준비하는 단계부터 행사에 참여하고, 현장에서 스타일을 보여줄 기회를 만들고 싶었습니다.'],
 ['10.5 나누다 회차','기부, 공연, Q&A, 익명 사연 토크를 구성했습니다. 서로 이야기를 나누고, 행사 후 각자의 콘텐츠에 담을 만한 순간을 만들려고 했습니다.']
])}
<div class="ownership-flow">${[
 ['섭외, 모집','인플루언서 직접 섭외, 회차별 포스터 제작'],
 ['광고','예고편 기획, Meta 모집 광고 운영'],
 ['선발','구글폼 신청 내용과 Instagram 계정 검토'],
 ['현장','MC, 음향 섭외, 큐시트 작성 및 진행'],
 ['행사 이후','게시 콘텐츠 확인, 기사 원고 작성']
].map(([label,description])=>`<div><b>${label}</b><p>${description}</p></div>`).join('')}</div>
<div class="case-split">
 ${photo('event-field','먹스타파티 MC와 참여자 현장 모습','MC, 음향 섭외와 현장 진행')}
 <article class="copy-evidence">
  <h4>모집 포스터와 행사 기사</h4>
  <p>제28회 RETRO를 비롯해 회차별 포스터를 직접 제작했습니다. ‘나누다’ 회차의 기부 프로그램은 기사로 정리했고, 원고는 10월 21일 데일리경제에 게재됐습니다.</p>
 </article>
</div>`;
const partyDataEarlier=()=>`${stats([['5회 이상','기획 및 운영'],['최대 약 50팀','회당 참여 규모'],['611회','모집 랜딩 조회']])}<p class="case-note">모집 광고는 10.5 회차, 2026.09.18–27, 10일 집계입니다.</p><div class="ugc-story"><div><span class="eyebrow">FROM AN EVENT TO CONTENT</span><h3>현장이 끝나도,<br>참여자의 이야기는 남았습니다.</h3><p>업로드 가이드를 전달하고 실제 게시 영상을 확인했습니다. 아래 두 영상은 개별 관측이며 전체 캠페인 합산 수치가 아닙니다.</p></div><div class="ugc-pair">${photo('event-ugc-a','참여자가 게시한 먹스타파티 영상','직접 확인한 참여자 영상, 19만 회')}${photo('event-ugc-b','참여자가 게시한 또 다른 먹스타파티 영상','직접 확인한 참여자 영상, 8.5만 회')}</div></div>${table('운영 회고와 개선',['행사에서 확인한 아쉬움','다음 운영 기준'],[['참여도, 네트워킹 부족','우수 참가자 관리, 대화가 시작되는 프로그램 강화'],['공간 협소','참가자 리스트, 규모, 공간 동선 함께 점검'],['회차별 관계 관리 필요','참여자별 반응을 정리해 다음 회차, 협업으로 연결']])}`;
const partyPlan=()=>window.renderPartyEvidencePlan({table,photo})+`<details class="evidence-earlier"><summary>이전 회차의 프로그램과 현장 기록</summary>${partyPlanEarlier()}</details>`;
const partyData=()=>window.renderPartyEvidenceData({stats,table})+`<details class="evidence-earlier"><summary>이전 회차의 광고 결과와 운영 회고</summary>${partyDataEarlier()}</details>`;
const nowData=()=>`${stats([['약 1만 회','공연 릴스 조회'],['약 5천 회','쇼핑 릴스 조회'],['62개','계정 게시물','2026.11 기록 시점']])}<div class="case-split"><div><h3>공연은 영상으로, 쇼핑 일정은 한 장의 표로</h3><p>공연은 무대의 열기를 짧게 담았습니다. 쇼핑 릴스는 화면을 멈추면 날짜를 한눈에 비교할 수 있게 편집했습니다.</p></div>${table('주제별 편집 방식',['주제','형식','기대한 행동'],[['현장의 분위기','짧은 릴스','행사 정보 확인'],['브랜드별 일정','일정 비교표','방문일 선택'],['맛집 리스트','영문 목록','저장·링크 확인']])}</div>`;
const perfPlanEarlier=()=>`<div class="case-section-heading"><span class="eyebrow">READ THE SIGNAL, CHANGE THE ACTION</span><h3>각 사업의 목적에 맞게,<br>반응을 나눠 봤습니다.</h3><p>Meta 광고와 블로그 체험단, 네이버 검색광고, 플레이스 운영을 통해 다음에 바꿀 타깃, 문구, 키워드를 찾았습니다.</p></div>${table('운영과 나의 역할',['영역','담당 범위'],[['블로그 체험단','브랜드별 가이드, 크리에이터, 일정, 검수, 리포트'],['운영 규모','전사 체험단 물량 전부 담당, 월 15건 이상 협업 콘텐츠 관리. 광고주 50곳 이상은 회사 전체 기준'],['방문형 체험단','주로 요식업, 매장별 방문 일정과 콘텐츠 가이드 운영'],['배송형 체험단','화장품, 핸드크림, 의료기기인 압박붕대 등 다양한 품목 운영'],['검색광고','세부 키워드, 문구 기획, 반응 집중 구간 확인'],['Meta, 플레이스','목표에 맞는 지표 확인, 소재, 타깃별 다음 방향 제안']])}<div class="keyword-focus"><div><span class="eyebrow">SERACONCRETE, SEARCH ADS</span><h3>클릭의 <em>71%</em>가<br>한 키워드에 모였습니다.</h3><p>보강토블록의 세부 키워드를 추가 기획하고, CTR 1.24%의 옹벽블록은 문구와 키워드를 정비했습니다.</p></div><div class="keyword-bar" role="img" aria-label="보강토블록이 클릭의 71퍼센트 차지"><i></i><span><b>71%</b>보강토블록</span></div></div>`;
const perfDataEarlier=()=>`${stats([['4,910회','검색광고 노출'],['121회','검색광고 클릭'],['2.46%','검색광고 CTR']])}<p class="case-note">세라콘크리트, 2026.10.12–11.10, 30일 집계.</p><div class="ranking-journey"><div><span>종로맛집 플레이스 순위</span><strong>274위</strong><small>2026.10.24</small></div><div class="ranking-link" aria-hidden="true"></div><div><span>동일 키워드의 다음 확인</span><strong>24위</strong><small>2026.11.10</small></div></div><p class="case-note">순위는 낮은 숫자가 상위입니다. 검색광고, 플레이스 사례는 서로 다른 사업으로 합산하지 않았습니다.</p>${table('다른 사례는 별도 집계',['사례','확인한 수치','측정 범위'],[['강남역 막창 플레이스','유입 22,923회','2026.09.01–10.01'],['반포 중식 블로그 체험단','5명 콘텐츠 조회 12,284회','해당 사례의 PC 유입 비중 77%']])}`;
const perfOtherPlan=()=>{const legacy=perfPlanEarlier();return legacy.slice(legacy.indexOf('<div class="keyword-focus">'));};
const perfPlan=()=>window.renderCreatorCampaignPlan({table,photo})+`<details class="creator-archive"><summary>다른 광고와 검색 운영 경험</summary><div>${perfOtherPlan()}</div></details>`;
const perfData=()=>window.renderCreatorCampaignData({stats,table,photo})+`<details class="creator-archive"><summary>다른 프로젝트의 성과 자료</summary><div>${perfDataEarlier()}</div></details>`;
const caseInfo = {
  koreanow:{
    role:['주제 선정','영문 카피 작성','카드뉴스 제작','릴스 편집·발행','댓글 응대'],
    stats:[['주 2건','이슈별 피드 발행'],['약 1만 회','EDC 공연 릴스 조회'],['약 5천 회','쇼핑 일정 릴스 조회']],
    plan:nowPlan, data:nowData
  },
  edc:{
    role:['국내 마케팅 보조 PM','커뮤니티 기획','인플루언서 섭외·검수','미국 본사 소통','광고 분석'],
    stats:[['30건','원고 가이드','개인 작성'],['95명','인플루언서 협업 확정','팀 전체'],['395건','홍보 콘텐츠 발행','팀 전체']],
    plan:edcPlan, partners:edcPartners, data:edcData
  },
  beauty:{
    role:['국문·영문 가이드 제작','크리에이터 선정','사전 검수','국내 Meta 광고 운영'],
    stats:[['37명','해외 릴스 게시','수령자 40명 중'],['92.5%','해외 게시율'],['309,093회','누적 조회','해외 캠페인 전체']],
    plan:()=>commentFlow()+sunPlan(), data:sunData
  },
  management:{
    role:['메인 PM','참여자 선정·협찬사 소통','예산 관리','촬영 가이드 제작','현장 진행·게시 확인'],
    stats:[['5회 이상','행사 기획·운영'],['21건','조회수 공개','제28회 총 27건 중'],['약 22.7만 회','21건 누적 조회','2026.12.22 기준']],
    plan:partyPlan, data:partyData
  },
  performance:{
    role:['촬영 가이드 제작','블로거 선정','일정 관리','검색 노출 확인'],
    stats:[['50팀','블로그 체험단'],['10,364회','콘텐츠 누적 조회','2026.08.18 보고서 기준']],
    plan:perfPlan, data:perfData
  }
};
window.caseTemplate=(p,proof='')=>{
 const c=caseInfo[p.id], index=window.PORTFOLIO.projects.findIndex(x=>x.id===p.id), next=window.PORTFOLIO.projects[index+1];
 const panels=c.partners ? [['plan','채널 전략'],['partners','인플루언서 협업'],['data','성과 분석']] : [['plan','기획과 콘텐츠'],['data','성과 분석']];
 const active=panels.some(([name])=>name===proof)?proof:'plan';
 return `<article class="case-narrative" data-case-id="${p.id}">
    <div class="narrative-heading">
      <span class="eyebrow"><b>PROJECT 0${index+1}</b>${p.category}<span>${p.period}</span></span>
      <h2 id="detail-title">${p.title}</h2>
      ${p.goal?`<p class="edc-goal"><b>캠페인 목표</b><strong>${p.goal}</strong></p>`:''}
      <p>${p.description}</p>${p.ownership?`<p class="now-ownership">${p.ownership}</p>`:''}
      <div class="role-chips"><b>담당 업무</b><div>${c.role.map(t=>`<span>${t}</span>`).join('')}</div></div>
    </div>
    ${stats(c.stats)}
    <div class="case-tabs" role="tablist" aria-label="프로젝트 읽기">${panels.map(([key,label])=>
      `<button role="tab" id="case-tab-${key}" aria-controls="case-panel-${key}" aria-selected="${active===key}" tabindex="${active===key?0:-1}" data-case-tab="${key}">${label}</button>`).join('')}</div>
    ${panels.map(([key],i)=>`<div role="tabpanel" id="case-panel-${key}" aria-labelledby="case-tab-${key}" data-case-panel="${key}" ${active===key?'':'hidden'}>
      ${c[key]()}
      ${c.partners&&panels[i+1]?`<button type="button" class="edc-forward" data-read-panel="${panels[i+1][0]}">${i?'캠페인 성과와 광고 분석':'티켓 협찬으로 릴스를 만든 과정'} <span aria-hidden="true">→</span></button>`:''}
    </div>`).join('')}
    <div class="case-end-actions">
      <button class="case-button" data-close-case>${proof?'읽던 REWIND 제안으로 돌아가기':'사례 목록으로 돌아가기'}</button>
      ${proof?'':next?`<button class="case-button next-case" data-project="${next.id}">다음 사례 · ${next.title}</button>`:'<button class="case-button next-case" data-to-insight>다음 컷 · 소비자 경험</button>'}
    </div>
  </article>`;
};
function selectCase(tab){
 const tabs=tab.parentElement, reader=tabs.closest('dialog');
 const pos=tabs.offsetTop;
 const stuck=tabs.getBoundingClientRect().top <= reader.querySelector('.reader-head').getBoundingClientRect().bottom+1;
 tabs.querySelectorAll('[data-case-tab]').forEach(b=>{b.setAttribute('aria-selected',b===tab);b.tabIndex=b===tab?0:-1;});
 reader.querySelectorAll('[data-case-panel]').forEach(p=>p.hidden=p.dataset.casePanel!==tab.dataset.caseTab);
 if(stuck||pos<reader.scrollTop) {
    const height=reader.querySelector('.reader-head').offsetHeight;
    const header=reader.querySelector('.case-narrative>.case-stats');
    reader.scrollTop+=header.getBoundingClientRect().bottom+parseFloat(getComputedStyle(header).marginBottom)-height;
 }
 window.refreshPortfolioCharts?.();
}
document.addEventListener('click',event=>{
 const next=event.target.closest('[data-read-panel]');
 if(!next)return;
 const tab=document.querySelector('[data-case-tab="'+next.dataset.readPanel+'"]');
 selectCase(tab);
 tab.focus({preventScroll:true});
});


document.addEventListener('click',e=>{const tab=e.target.closest('[data-case-tab]');if(tab)selectCase(tab);if(e.target.closest('[data-close-case]'))document.querySelector('#close-detail').click();const metric=e.target.closest('[data-sun-metric]');if(metric){const engagement=metric.dataset.sunMetric==='engagement',values=engagement?[2.4,1.9,.8]:[.52,.17,.12],max=values[0],panel=metric.closest('.sun-chart-panel');panel.querySelectorAll('[data-sun-metric]').forEach(b=>b.setAttribute('aria-pressed',b===metric));panel.querySelector('.sun-chart-title').textContent=engagement?'팔로워 규모별 참여율 중앙값':'팔로워 대비 조회 중앙값';panel.querySelectorAll('.bar-row').forEach((row,i)=>{row.querySelector('i').style.setProperty('--bar',values[i]/max*100+'%');row.querySelector('b').textContent=values[i]+(engagement?'%':'배');row.querySelector('small').textContent=(engagement?[16,9,6]:[19,11,7])[i]+'명';});panel.querySelector('.sun-chart-note').textContent=engagement?'참여율 = (좋아요 + 댓글) ÷ 팔로워 수 × 100. 좋아요 수가 비공개인 6명을 제외한 31명 기준입니다. 2026.07.16 기준.':'조회 ÷ 팔로워 수의 그룹별 중앙값입니다. 전체 협업 크리에이터 37명을 기준으로 분석했습니다. 2026.07.16 보고 기준.';}});
document.addEventListener('keydown',e=>{const tab=e.target.closest('[data-case-tab]');if(!tab||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const tabs=[...document.querySelectorAll('[data-case-tab]')],index=tabs.indexOf(tab),next=tabs[e.key==='Home'?0:e.key==='End'?tabs.length-1:(index+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length];selectCase(next);next.focus();});
})();
