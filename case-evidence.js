// Verified public evidence and user-confirmed operating figures. No private rosters are included.
(() => {
const link=(url,label,cls='evidence-link')=>`<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const reelIds=['DgttuQqB9iR','Dg4ZpZHPHMy','DhH_8FgCIYx','DgpDwU0BAYH','Dguuk3-JAOY','Dg6IXyAu2re','Dg-eXA-BZVW','Dg-NQ_Cz35K','DguSXnQucAS','Dg-Jka9Ruif','DhBCe8Tz82k','DhIXAQaBiSQ','DhHI4NMs25j','DhBykEMT4Ov','DhCrmzYzUQp','DhLIlD2h4kY','DgwlkcAT5Sq','Dg6D7tbzb7k','DgwyBiyxZzA','DgnsSEPsqBZ','DgxO_3dS8_6'];
const postIds=['Dgt4ehumMGb','Dgr5qfCoLnJ','Dgo76pGE2q3','DgmiqNZmHIt','Dgrq1YzGOFw','DgmqmT6ICFB'];
const originals=[...reelIds.map(id=>'https://www.instagram.com/reel/'+id+'/'),...postIds.map(id=>'https://www.instagram.com/p/'+id+'/')];
const observedViews=[
 [3,'1.6만',16000],[5,'1.4만',14000],[6,'1.3만',13000],[7,'1.3만',13000],
 [10,'5,387',5387],[11,'1.1만',11000],[12,'1.1만',11000],[13,'1.1만',11000],
 [14,'1만',10000],[15,'1만',10000],[16,'1만',10000],[18,'6,431',6431],[20,'1,969',1969],[21,'1,402',1402]
];
const budget={expensesPercent:58,balancePercent:42};
window.CASE_EVIDENCE={budget,originals,observedViews};

window.renderPartyEvidencePlan=({table,photo})=>`
<section class="event-trail" aria-label="오프라인 행사에서 게시물까지">
  <div><span class="story-index">01　모집</span>${photo('event-posters','먹스타파티 복고 콘셉트 모집 포스터','제28회 · 회차별로 직접 제작한 포스터')}</div>
  <div><span class="story-index">02　현장</span>${photo('event-field','MC와 참여자가 촬영 중인 모습','이전 회차 · MC 섭외와 촬영 현장')}</div>
  <div><span class="story-index">03　업로드</span>${photo('event-ugc','행사 참여자가 게시한 릴스 두 편','이전 회차 · 참여자가 직접 게시한 영상')}</div>
</section>
<section class="evidence-feature">
 <span class="eyebrow">제28회 먹스타파티　/　2026.12.06 선릉</span>
 <h3>복고 드레스코드부터 기부까지</h3>
 <p>참가자들이 자신의 옷차림과 현장 분위기를 릴스에 담을 수 있도록 베스트 드레서를 뽑았습니다. 1·2위 수상자의 이름으로 기부하는 프로그램도 기획했습니다.</p>
</section>
<div class="ownership-flow">${[
 ['기획','브랜드 특성과 공간을 읽고 복고 콘셉트, 프로그램과 예산 구성'],
 ['섭외','협찬사와 세부 사항 협의, 참가자 모집과 선발'],
 ['콘텐츠','크리에이터에게 촬영과 업로드 가이드 전달'],
 ['현장','큐시트, 진행과 음향, 프로그램 운영 총괄'],
 ['후속','게시물과 반응 확인, 기부 자료 확인과 기사 원고 정리']
].map(([label,description])=>`<div><b>${label}</b><p>${description}</p></div>`).join('')}</div>
<div class="evidence-section-title"><h3>참가자가 직접 찍은 릴스 세 편</h3></div>
<div class="evidence-card-grid party-originals">${[
 [8,'행사의 분위기를 하나의 이야기로','복고 의상, 현장 프로그램과 기부를 함께 소개한 참여자 릴스'],
 [3,'체험의 디테일을 콘텐츠로','제품의 특징과 현장에서 경험한 장면을 설명한 릴스'],
 [19,'참여할 이유가 남는 후기','새로운 사람들과의 교류와 기부 경험을 이야기한 릴스']
].map(([number,title,description])=>`<article><h4>${title}</h4><p>${description}</p>${link(originals[number-1],'릴스 원본 보기 ↗')}</article>`).join('')}</div>

<details class="case-more"><summary>프로그램별 촬영 가이드와 참여자별 기획 목적</summary>
${table('행사 경험을 콘텐츠로 연결한 기획',['기획 장치','크리에이터가 담을 이야기'],[
 ['복고 콘셉트와 드레스코드','공간과 참가자의 스타일이 하나의 행사 분위기로 보이도록 구성'],
 ['체험과 교류','제품의 특징과 현장의 즐거움을 각자의 말투와 촬영 방식으로 전달'],
 ['베스트 드레서와 기부','1위와 2위의 참여에 기부의 의미를 연결하고, 행사 후에도 이야기할 이유 마련'],
 ['콘텐츠 가이드','참가자가 같은 행사에 와도 각자의 시선으로 내용을 완성할 수 있도록 촬영 방향 정리']
])}
<div class="evidence-card-grid shared-value">${[
 ['브랜드','여러 크리에이터의 시선으로 제품과 공간을 소개하는 콘텐츠를 확보하고, 소비자와 만날 접점을 넓힙니다.'],
 ['크리에이터','콘텐츠에 담을 체험과 새로운 동료와의 교류, 참여의 의미를 함께 얻을 수 있도록 구성했습니다.'],
 ['운영사','정해진 예산 안에서 프로그램, 콘텐츠 가이드와 현장 운영을 연결해 다음 회차로 이어갈 기반을 만듭니다.']
].map(([title,text])=>`<article><h4>${title}</h4><p>${text}</p></article>`).join('')}</div>
<p class="case-note">측정 범위는 행사 집행, 게시 콘텐츠, 공개 조회와 후원 실행입니다. 브랜드 매출에 미친 영향은 별도 확인이 필요합니다.</p></details>`;

window.renderPartyEvidenceData=({stats,table})=>`
<section class="evidence-section-title"><h3>제28회 게시물과 기부 내역</h3></section>
${stats([['27건','게시물 원본 확인','2026.12.06 행사'],['약 22.7만 회','공개 조회 가능 게시물 21건','2026.12.22 기준'],['50만원','실제 후원','기부증서 기준']])}
<div class="evidence-budget">
 <div><h4>실비 약 58%, 운영 잔액 약 42%</h4><p>행사 예산에서 프로그램 기획과 촬영 가이드 제작, 현장 준비에 든 실비를 뺀 금액을 운영 잔액으로 계산했습니다.</p></div>
 <div><div class="budget-track" role="img" aria-label="받은 금액을 100퍼센트로 볼 때 실비 집행 약 58퍼센트, 실비 차감 후 운영 잔액 약 42퍼센트"><span style="--share:58%" class="budget-spent"></span><span style="--share:42%" class="budget-balance"></span></div><div class="budget-legend"><span>실비 집행 약 58%</span><span>운영 잔액 확보 약 42%</span></div>
 ${table('받은 금액 대비 운영 결과',['구분','비중'],[['실비 집행','약 58%'],['실비 차감 후 운영 잔액','약 42%']])}</div>
</div>
<p class="case-note">받은 금액을 100%로 본 비율입니다. 운영 인건비, 간접비와 세금까지 반영한 순이익률과는 구분합니다.</p>
<details class="evidence-earlier"><summary>별도 기록 · 개별 조회수를 확인한 릴스 14편</summary>
<div class="evidence-section-title"><span class="eyebrow">PUBLIC VIEW COUNTS</span><h3>14편 중 10편이 1만 회 이상</h3><p>12월 22일 집계한 게시물 21건 중 일부 릴스의 개별 기록입니다. 이 조회수는 위 누적 수치에 더하지 않습니다.</p></div>
<div class="observed-view-grid" role="list" aria-label="공개 조회수가 확인된 릴스 14편">${observedViews.map(([number,display,views])=>`<a role="listitem" class="observed-view ${views>=10000?'above-ten':''}" href="${originals[number-1]}" target="_blank" rel="noopener noreferrer"><span>영상 ${String(number).padStart(2,'0')}</span><strong>${display}<small>회</small></strong><span>${views>=10000?'1만 회 이상':'공개 조회'}</span></a>`).join('')}</div>
<p class="case-note">2026년 12월 공개 화면 확인 기준이며 일부 값은 플랫폼의 반올림 표시입니다. 이후 조회수는 달라질 수 있습니다. 조회수 미확인 콘텐츠와 사진 게시물은 이 비교에서 제외했습니다.</p></details>
<div class="case-split proof-records">
 <article class="copy-evidence"><h4>후원금 50만 원의 기부증서</h4><p>기부일 2026년 12월 11일, 기부금 500,000원. 12월 18일 발급된 회사 명의 증서를 확인했습니다.</p><p>기획 단계에서는 수상자 두 명의 이름으로 기부할 예정이었고, 실제 증서에는 회사명이 기재됐습니다.</p></article>
 <article class="copy-evidence"><h4>행사와 기부를 소개한 기사</h4><p>12월 18일 기사에는 복고 콘셉트, 베스트 드레서 선정과 두 사람 이름으로 진행할 후원 계획이 소개됐습니다. 저는 행사 기획과 집행에 이어 기사 원고와 배포 과정까지 챙겼습니다.</p>${link('https://www.gokorea.kr/news/articleView.html?idxno=889692','관련 기사 확인')}</article>
</div>`;

window.renderKoreaEditorialEvidence=()=>`
<section class="evidence-section-title"><h3>여행자가 궁금해할 정보를 영문 첫 문장에 담았습니다.</h3></section>
<div class="evidence-card-grid editorial-proof">${[
 ['SHOPPING HOOK','45 Daiso Korea finds, all ₩500–₩5,000','제품 수와 가격 범위를 먼저 보여줬습니다. 스킨케어부터 생활용품까지 카테고리로 묶고, 여행 중 참고할 수 있도록 저장과 댓글을 유도했습니다. 매장별 가격과 재고 변동 안내도 붙였습니다.','https://www.instagram.com/koreanow_story/p/DgcFyyAD9Y5/'],
 ['READER CONTEXT','New to Seoul?','서울에 처음 온 사람이 겪을 지도, 이동, 배달과 번역의 필요를 출발점으로 삼았습니다. 앱 이름만 나열하지 않고 사용 상황과 언어, 현지 전화번호 같은 이용 조건을 함께 정리했습니다.','https://www.instagram.com/koreanow_story/p/DgfAVQ0kjKJ/'],
 ['VALUE FIRST','What if your New Year’s Eve plan in Seoul cost just ₩1,000?','가격과 연말 계획을 질문으로 연결했습니다. 이후 장소, 포함 항목과 준비물, 예약 정보를 순서대로 안내하고 함께 갈 사람에게 공유하도록 마무리했습니다.','https://www.instagram.com/koreanow_story/p/DhFBIfAj4Wl/']
].map(([label,quote,analysis,url])=>`<article><span class="evidence-kicker">${label}</span><blockquote lang="en">${quote}</blockquote><p>${analysis}</p>${link(url,'실제 게시물 보기')}</article>`).join('')}</div>
<p class="case-note">실제 게시물의 문구와 구성에 대한 분석입니다. 저장수와 구매 전환은 별도 측정 범위입니다.</p>`;

window.renderKoreaServiceEvidence=({table})=>`
<section class="evidence-feature service-story"><span class="eyebrow">채널 운영　/　신규 서비스</span><h3>외부 업체의 소식을 유료 포스팅으로</h3>
 <p>회사 내부 자료에 한정됐던 소재를 넓히기 위해 영업팀에 유료 포스팅 상품을 제안했습니다. 첫 제휴 매장은 서울 짜장면 맛집 다섯 곳을 소개하는 카드뉴스에 담았습니다.</p>
 <p class="case-note">시작 단가는 건당 약 5만 원입니다. 계약마다 조건이 달라 실제 매출액과는 구분했습니다.</p>
</section>`;

window.renderEdcWorkEvidence=({table})=>`
<section class="evidence-feature edc-work-evidence"><h3>접근성을 강조한 자동차 커뮤니티 원고</h3><p>제가 맡은 업무 시트에서 선정 이유와 게시 기록을 발췌했습니다. 개인정보는 제외했습니다.</p>
 ${table('직접 담당한 카페 콘텐츠 기획 기록',['판단 과정','업무 시트에서 확인한 내용'],[['타깃의 관심','자동차뿐 아니라 드라이브와 여행, 주말 여가에 관심이 있는 커뮤니티'],['콘텐츠 방향','인천 접근성과 친구 동행을 살린 주말 나들이 콘텐츠'],['읽을 이유','VIP 가격이 망설여지는 관객에게 전용 게이트와 편의시설의 가치를 설명'],['운영 확인','원고와 영문 설명, 게시 완료 상태, 결과와 전환 확인의 한계를 함께 기록']])}
 <div class="evidence-bilingual"><div><span class="evidence-kicker">내가 작성한 선정 이유, 원문 발췌</span><blockquote>“주말 나들이 및 페스티벌 콘텐츠로 소개하기 적합.”</blockquote></div><div><span class="evidence-kicker">같은 기록의 영문 설명</span><blockquote lang="en">“a weekend festival and road-trip destination that is easily accessible by car”</blockquote></div></div>
 <p class="case-note">실제 업무 시트의 본인 담당 기록에서 발췌했습니다. 협업 95명과 PR 395건은 팀 실적입니다.</p>
</section>`;
})();
