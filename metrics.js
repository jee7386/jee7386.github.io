(() => {
function chart(key){const ad=document.querySelector('#ad-chart');if(!ad)return;const ctr=key==='ctr';const ranges=ctr?[[3.5,4.8],[2.5,2.9]]:[[91,128],[142,175]];const max=ctr?5:200;const range=(i)=>`<div class="range-axis"><i style="left:${ranges[i][0]/max*100}%;width:${(ranges[i][1]-ranges[i][0])/max*100}%"></i></div>`;ad.innerHTML=`<div class="range-row"><span>증액 전</span><strong>${ctr?'3.5–4.8%':'91–128원'}</strong>${range(0)}</div><div class="range-row"><span>증액 후</span><strong>${ctr?'2.5–2.9%':'142–175원'}</strong>${range(1)}</div><p class="range-caption">${ctr?'제한된 집행 기간의 클릭률 구간 비교':'제한된 집행 기간의 클릭 비용 구간 비교'}</p>`;document.querySelectorAll('[data-ad]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ad===key));}chart('ctr');
document.addEventListener('click',e=>{const b=e.target.closest('[data-ad]');if(b)chart(b.dataset.ad);});
window.refreshPortfolioCharts=()=>chart(document.querySelector('[data-ad][aria-pressed=true]')?.dataset.ad||'ctr')
})();
