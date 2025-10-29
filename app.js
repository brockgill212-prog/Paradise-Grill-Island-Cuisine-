
async function loadJSON(path){ const r = await fetch(path + "?v=" + Date.now()); return r.json(); }

async function hydrateSite(){
  const site = await loadJSON('content/site.json');
  document.querySelectorAll('.brand span').forEach(el => el.textContent = site.businessName || 'Paradise Grill');
  const tagEl = document.querySelector('.hero .tag'); if(tagEl) tagEl.textContent = site.tagline || '';
  const heroImg = document.querySelector('.hero-img'); if(heroImg && site.heroBackground) heroImg.src = site.heroBackground;
  document.querySelectorAll('a[href^="tel:"]').forEach(a => { a.href = 'tel:' + (site.phoneRaw||'12705197008'); a.textContent = site.phone||'(270) 519-7008'; });
  document.querySelectorAll('.address').forEach(el => el.textContent = site.address||'');
  document.querySelectorAll('.facebook-link').forEach(a => a.href = site.facebook||'#');
}

async function hydrateHours(){
  const h = await loadJSON('content/hours.json');
  const box = document.querySelector('[data-hours]'); if(!box) return;
  box.innerHTML = `
    <div>Mon <strong>${h.monday}</strong></div>
    <div>Tue <strong>${h.tuesday}</strong></div>
    <div>Wed <strong>${h.wednesday}</strong></div>
    <div>Thu <strong>${h.thursday}</strong></div>
    <div>Fri <strong>${h.friday}</strong></div>
    <div>Sat <strong>${h.saturday}</strong></div>
    <div>Sun <strong>${h.sunday}</strong></div>
    ${h.note?`<p class="tag" style="color:var(--muted)">${h.note}</p>`:''}
  `;
}

async function hydrateMenu(){
  const sections = await loadJSON('content/menu.json');
  const wrap = document.querySelector('[data-menu]'); if(!wrap) return;
  wrap.innerHTML = sections.map(sec => {
    const items = (sec.items||[]).map(it => `<div class="item"><span>${it.name}</span><span>${it.price}</span></div>`).join('');
    const note = sec.note ? `<p class="tag" style="margin-top:10px;color:var(--muted)">${sec.note}</p>` : '';
    return `<div class="card"><h3>${sec.section}</h3>${items}${note}</div>`;
  }).join('');
}

async function hydrateReviews(){
  const list = await loadJSON('content/reviews.json');
  const wrap = document.querySelector('[data-reviews]'); if(!wrap) return;
  wrap.innerHTML = list.map(r => `<div class="card"><h3>${'★'.repeat(r.rating||5)}</h3><p>${r.text}</p></div>`).join('');
}

function toggleMenu(){ var p=document.querySelector('.mobile-panel'); if(p) p.classList.toggle('open'); }

window.addEventListener('DOMContentLoaded', async () => {
  await hydrateSite(); await hydrateHours(); await hydrateMenu(); await hydrateReviews();
});
