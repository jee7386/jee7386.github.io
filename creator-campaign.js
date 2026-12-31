// User-confirmed campaign and screenshot figures. Brand and creator names are omitted.
(() => {
const data={creators:50,views:10364,desktop:8710,mobile:1654,reportedAverage:207,reportDate:'2026.08.18'};
window.BODY_MIST_CAMPAIGN=data;
Object.assign(window.PORTFOLIO_ASSETS,{"body-mist-posts-edited":{"width":1774,"height":887,"retinaWidth":1774,"extension":"png"},"body-mist-search-edited":{"width":1076,"height":1462,"retinaWidth":1076,"extension":"png"},"body-mist-report-edited":{"width":1942,"height":809,"retinaWidth":1942,"extension":"png"}});
window.PORTFOLIO_ASSETS['body-mist-report']={width:1000,height:207,retinaWidth:1000,extension:'png'};
const evidenceNote='<p class="case-note">당시 작성한 가이드의 핵심 요구사항입니다.</p>';
window.renderCreatorCampaignPlan=({table,photo})=>`
<section class="creator-case-intro"><div><span class="eyebrow">체험단 선정과 촬영 가이드</span><h3>야외에서 미스트를 뿌리는 장면을 먼저</h3><p>블로그의 분위기와 검색 노출, 방문자와 댓글을 살펴 참여자를 골랐습니다. 러닝과 골프 등 야외활동 중 팔과 다리에 직접 분사하는 장면으로 자외선 차단 기능을 보여달라고 요청했습니다.</p></div><div class="creator-brief-map" aria-label="가이드 메시지 설계"><span class="creator-brief-label">내가 정한 메시지의 순서</span><strong>바디 선케어</strong><p>제품을 사용하는 목적을 먼저</p><div><span>사용 장면</span><b>팔, 어깨, 다리에<br>직접 분사</b></div><div><span>일상의 맥락</span><b>러닝, 골프,<br>여행과 야외활동</b></div><small>쿨링감은 보조 설명으로</small></div></section>
<details class="creator-archive"><summary>촬영 가이드 원칙과 블로거 선정 기준</summary><section class="creator-guide-section"><div class="evidence-section-title"><span class="eyebrow">MY CREATOR BRIEF</span><h3>무엇을 말할지,<br>무엇을 보여줄지 나눴습니다.</h3><p>제품 정보를 정확히 전달하는 기준과, 크리에이터가 자신의 일상에 담을 수 있는 사용 장면을 함께 정리했습니다.</p></div>
${table('직접 작성한 가이드의 핵심',['설계한 기준','가이드에 담은 내용','기획 의도'],[
 ['표기의 정확성','SPF40 PA+++를 정확히 언급, 바디 전용 제품임을 명시','기능과 사용 부위를 명확하게 전달'],
 ['메시지 우선순위','자외선 차단을 주된 기능으로, 쿨링감은 보조 설명','여러 특징 가운데 제품을 쓸 핵심 이유부터 제시'],
 ['필수 촬영 장면','팔, 어깨와 다리 등에 직접 분사하는 장면을 가까이 촬영','제품의 안개분사 특성과 사용 방식을 장면으로 전달'],
 ['실사용 맥락','골프, 러닝, 야외활동과 여행 상황에 자연스럽게 연결','제품 정보와 독자가 겪는 상황을 연결'],
 ['읽은 뒤의 행동','제품 소개 후 브랜드와 구매처 링크 안내','관심을 가진 독자가 다음 정보를 찾을 수 있도록 구성']
])}${evidenceNote}</section>
<section class="creator-selection"><div class="evidence-section-title"><span class="eyebrow">HOW I CHOSE THE CREATORS</span><h3>브랜드 톤과 검색 노출을 먼저,<br>실제 콘텐츠 반응까지.</h3></div><div class="creator-selection-grid">${[
 ['우선 확인','브랜드 톤과 검색 노출','브랜드의 분위기에 맞는 콘텐츠를 만들면서 검색 노출을 잘 확보하는 블로거를 우선했습니다.'],
 ['추가 확인','일일 방문자 수','블로그의 일일 방문자 수를 확인해 콘텐츠가 독자에게 닿을 수 있는 범위를 살폈습니다.'],
 ['교차 확인','기존 게시물과 독자 반응','평소 게시물의 구성과 사진, 댓글과 공감 수를 함께 확인해 실제 콘텐츠의 반응을 살폈습니다.']
].map(([order,title,text])=>`<article><span>${order}</span><h4>${title}</h4><p>${text}</p></article>`).join('')}</div></section>
</details><section class="creator-timeline-section"><div class="evidence-section-title"><h3>체험단 모집부터 게시물 확인까지</h3></div><dl class="creator-timeline">${[
 ['07.20–07.22','인플루언서 모집'],['07.23','인플루언서 선정'],['07.24','선정 결과 발표'],['07.25–08.13','콘텐츠 등록'],['08.18','보고서 확인']
].map(([date,label])=>`<div><dt>${label}</dt><dd>${date}</dd></div>`).join('')}</dl><p class="case-note">2026년 캠페인 일정. 콘텐츠 등록 기간과 보고서 확인일을 구분했습니다.</p>
<div class="creator-followup"><h4>검색 노출이 낮으면 키워드와 이미지를 재점검</h4><p>검색에서 잘 보이지 않는 글은 블로거에게 수정을 요청했습니다. 수정 후 순위나 조회수 변화는 성과에 포함하지 않았습니다.</p></div></section>
<section class="creator-post-section"><div class="evidence-section-title"><h3>사용 장면이 드러나는 블로그 제목 두 가지</h3></div><div class="creator-edited-posts">${photo('body-mist-posts-edited','실제 블로그 게시물의 핵심 제목과 좋아요, 댓글을 강조하고 식별정보를 가린 편집 이미지')}</div><details class="creator-archive"><summary>두 게시물의 제목과 독자 반응</summary><div class="creator-post-grid">${[
 ['기능 중심의 제목','선미스트 추천, 자외선 차단과 바디 미스트를 한 번에','자외선 차단과 바디 케어를 함께 소개하는 방향이 제목에 드러났습니다.','2026.08.12',43,24],
 ['고민에서 시작한 제목','선크림 바르기 귀찮을 때, 자외선차단미스트 추천','가이드의 추천 대상인 바디 선케어가 번거로운 독자의 상황에서 출발했습니다.','2026.08.10',500,24]
].map(([label,title,text,date,likes,comments])=>`<article><span class="creator-post-label">${label}</span><h4>${title}</h4><p>${text}</p></article>`).join('')}</div><p class="case-note">두 게시물은 서로 다른 제목으로 같은 제품을 설명했습니다. 표시된 좋아요와 댓글은 각 게시물의 반응입니다.</p></details></section>
<details class="creator-archive"><summary>다른 체험단 운영 경험</summary><section class="creator-scope"><h4>여러 업종의 체험단을 운영하며 쌓은 기본기</h4>${table('전사 체험단 담당 범위',['운영 범위','직접 담당한 내용'],[
 ['전사 물량 전체','월 15건 이상 협업 콘텐츠 관리, 브랜드별 가이드와 블로거 선정, 섭외 및 일정 관리'],
 ['방문형','주로 요식업의 방문 체험단 운영'],
 ['배송형','화장품, 핸드크림과 의료기기인 압박붕대 등 다양한 품목 운영'],
 ['광고주 범위','광고주 50곳 이상은 회사 전체 기준이며, 이 바디 미스트 캠페인의 체험단 50팀과 다른 집계']
])}</section></details>`;

window.renderCreatorCampaignData=({stats,table,photo})=>`
<section class="evidence-section-title"><h3>블로그 체험단 50팀의 조회수와 검색 노출</h3><p class="case-note">2026년 8월 18일 캠페인 보고서 기준</p></section>
<div class="creator-report-image">${photo('body-mist-report-edited','실제 보고서의 누적 조회수와 평균을 보존해 재배치한 편집 이미지')}</div>
<div class="creator-device-results"><div><h4>조회수의 약 84%는 PC에서 발생</h4><p>전체 조회수를 기기별로 나눠 봤습니다. 고유 이용자 수와 구매 전환율은 집계 범위에서 제외했습니다.</p></div><div><div class="creator-device-bar" role="img" aria-label="PC 조회 8,710회, 약 84퍼센트. 모바일 조회 1,654회, 약 16퍼센트"><span class="creator-desktop-bar" style="--share:${data.desktop/data.views*100}%"></span><span class="creator-mobile-bar" style="--share:${data.mobile/data.views*100}%"></span></div><dl class="creator-device-legend"><div><dt>PC 조회</dt><dd>8,710<small>회</small></dd><span>약 84%</span></div><div><dt>모바일 조회</dt><dd>1,654<small>회</small></dd><span>약 16%</span></div></dl></div></div>

<details class="creator-archive"><summary>검색 노출 화면과 운영 회고</summary><section class="creator-search-proof"><div class="evidence-section-title"><span class="eyebrow">SEARCH VISIBILITY</span><h3>키워드별 검색 노출도<br>따로 확인했습니다.</h3></div><div class="creator-search-terms"><span>선미스트</span><span>자외선차단미스트</span></div><div class="creator-search-image">${photo('body-mist-search-edited','선미스트와 자외선차단미스트 검색 화면의 식별정보를 가리고 핵심 영역을 재배치한 편집 이미지')}</div><p>조회 결과와 함께 검색 화면 및 키워드 보고서를 살피며 캠페인 게시물의 노출 여부를 확인했습니다. 신생 브랜드를 알리는 목적에 맞게 제품명뿐 아니라 소비자가 사용하는 일반 키워드에서도 접점을 확인했습니다.</p><p class="case-note">검색 노출은 확인 시점의 화면 기준이며, 고정 순위나 유지 기간, 구매 성과로 환산하지 않았습니다.</p></section>
${table('이 사례에서 얻은 운영 기준',['확인한 경험','배운 기준'],[
 ['신생 브랜드의 노출 목표','제품의 모든 특징을 나열하기보다 핵심 기능과 사용 상황의 우선순위를 먼저 정하기'],
 ['브랜드 톤과 검색 노출을 함께 본 선정','검색 노출 가능성과 일일 방문자 수, 기존 콘텐츠의 반응을 함께 확인하기'],
 ['조회와 검색 노출의 서로 다른 의미','콘텐츠 조회수, 유입 키워드와 검색 화면의 노출을 구분해 결과를 설명하기'],
 ['노출이 낮은 게시물의 후속 관리','보완을 요청한 내용과, 이후 실제로 확인한 결과를 구분해 기록하기']
])}</details>`;
})();
