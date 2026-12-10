/* 공통 헤더·메뉴·푸터와 각 페이지 목록을 그립니다. 내용 수정은 data.js에서 하세요. */
{
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const initials = n => n.split(/[\s-]+/).filter(Boolean).map(w => w[0]).join('').slice(0, 3).toUpperCase();

/* 사진을 못 불러오면 이니셜·저널 약어 타일로 바꿈 */
const swap = img => { const d = document.createElement('div'); d.className = 'fb'; d.textContent = img.dataset.fb || ''; img.replaceWith(d); };
document.addEventListener('error', e => { const t = e.target; if (t.tagName === 'IMG' && t.dataset.fb !== undefined) swap(t); }, true);
const pic = (src, alt, fbText) => src
  ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" data-fb="${esc(fbText)}">`
  : `<div class="fb">${esc(fbText)}</div>`;

const MARK = `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4 34 12v16L20 36 6 28V12z" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linejoin="round"/><path d="M20 4v10M34 28l-8.5-5M6 28l8.5-5" stroke="var(--accent)" stroke-width="2" opacity=".35"/><circle cx="34" cy="12" r="4.2" fill="var(--orange)"/></svg>`;
const NAV = [['index.html','Home','home'],['research.html','Research','research'],['people.html','People','people'],['publications.html','Publications','publications'],['gallery.html','Gallery','gallery'],['contact.html','Contact','contact']];
const page = document.body.dataset.page;
const cur = k => k === page ? ' aria-current="page"' : '';

/* ---------- header / overlay / footer ---------- */
$('#hd').outerHTML = `<header class="hd" id="hd">
  <a class="brand" href="index.html">${MARK}<span><b>HGL GROUP</b><small>Seoul National University</small></span></a>
  <nav class="quick" aria-label="Main">${NAV.slice(1).map(([h,l,k]) => `<a href="${h}"${cur(k)}>${l}</a>`).join('')}</nav>
  <button class="mb" id="open" aria-label="Open menu" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg></button>
</header>
<div class="ov" id="ov" role="dialog" aria-label="Menu">
  <button class="mb x" id="close" aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
  ${NAV.map(([h,l,k]) => `<a class="big" href="${h}"${cur(k)}>${l}</a>`).join('')}
  <div class="meta">${esc(LAB.dept)}<br><a href="mailto:${LAB.email}">${LAB.email}</a> · ${LAB.office}</div>
</div>`;
const ov = $('#ov'), openBtn = $('#open');
const setMenu = on => { ov.classList.toggle('open', on); openBtn.setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : ''; if (on) $('#close').focus(); };
openBtn.addEventListener('click', () => setMenu(true));
$('#close').addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
const hd = $('#hd');
const onScroll = () => hd.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

$('#ft').outerHTML = `<footer class="ft"><div class="g">
  <div><a class="brand" href="index.html">${MARK}<span><b>HGL GROUP</b><small>${esc(LAB.sub)}</small></span></a>
    <p style="margin-top:16px">${LAB.address.map(esc).join('<br>')}</p></div>
  <div><h4>Contact</h4><ul><li><a href="mailto:${LAB.email}">${LAB.email}</a></li><li>Office ${LAB.office}</li><li>Lab ${LAB.labPhone}</li></ul></div>
  <div><h4>Explore</h4><ul>${NAV.slice(1).map(([h,l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>
</div><div class="cp"><span>© ${new Date().getFullYear()} ${esc(LAB.name)} · ${esc(LAB.ko)}</span><span>${esc(LAB.dept)}</span></div></footer>`;

/* 휴대폰에서는 히어로 분자 그림을 제목 위로 */
const net = $('.net');
if (net) { const mq = matchMedia('(max-width:700px)');
  const fit = () => { net.setAttribute('viewBox', mq.matches ? '55 185 330 232' : '0 0 1200 760'); net.setAttribute('preserveAspectRatio', mq.matches ? 'xMidYMin meet' : 'xMidYMid slice'); };
  mq.addEventListener('change', fit); fit(); }

/* ---------- shared renderers ---------- */
const jAbbr = j => j.replace(/\./g, '').split(' ').map(w => w[0]).join('').slice(0, 4);
const cite = p => `<i>${esc(p.j)}</i> ${p.y}${p.v ? ', ' + esc(p.v) : ''}`;
const authors = a => esc(a).replace(/Hong Geun Lee\*?/, m => `<b>${m}</b>`);

/* home */
const recent = $('#recent');
if (recent) recent.innerHTML = PUBS.slice(0, 3).map(p => `<article class="pc">
  <div class="toc">${pic(p.img, 'Graphical abstract', jAbbr(p.j))}</div>
  <div class="pb"><p class="ci">${cite(p)}</p><h3>${esc(p.t)}</h3><p class="au">${esc(p.a.split(',')[0].replace(/[‡*]/g, ''))} et al.</p></div>
  <a class="bar" href="${esc(p.url)}" target="_blank" rel="noopener">View article <span aria-hidden="true">↗</span></a></article>`).join('');
const areasMini = $('#areas-mini');
if (areasMini) areasMini.innerHTML = RESEARCH.map(r => `<a href="research.html#${r.id}"><div class="ai">${pic(r.home || r.img, r.title, r.short)}</div><span>${esc(r.short)}</span><small>${PUBS.filter(p => p.area.includes(r.id)).length} papers</small></a>`).join('');
const piHome = $('#pi-photo');
if (piHome) piHome.innerHTML = pic(PI.photo, PI.name, 'HGL');  /* 전신 사진 카드 */

/* research */
const rl = $('#research-list');
if (rl) rl.innerHTML = RESEARCH.map(r => {
  const sel = PUBS.filter(p => p.area.includes(r.id)).slice(0, 3);
  return `<section class="ra" id="${r.id}"><div class="ri">${pic(r.img, r.title, r.short)}</div>
  <div class="rt"><h2>${esc(r.title)}</h2><div class="rule" style="justify-content:flex-start;margin:18px 0 20px"><i></i></div><p class="lead" style="margin:0 0 1.2em">${esc(r.text)}</p>
  ${sel.length ? `<h4>Selected papers</h4><ul>${sel.map(p => `<li><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.t)}</a> <span>${cite(p)}</span></li>`).join('')}</ul>` : ''}</div></section>`;
}).join('');

/* people */
const pi = $('#pi');
if (pi) pi.innerHTML = `<div class="pfull">${pic(PI.photo, PI.name, 'HGL')}</div><div>
  <p class="role">Principal Investigator</p><h2>${esc(PI.name)} <span>${esc(PI.ko)}</span></h2><p class="ttl">${esc(PI.title)}</p>
  <p class="lead" style="margin:0 0 22px">${esc(PI.focus)}</p>
  <div class="cv"><div><h4>Education</h4>${PI.education.map(([y,t]) => `<p><b>${y}</b>${esc(t)}</p>`).join('')}</div>
  <div><h4>Appointments</h4>${PI.career.map(([y,t]) => `<p><b>${y}</b>${esc(t)}</p>`).join('')}</div></div>
  <p class="ct"><a href="mailto:${LAB.email}">${LAB.email}</a> · Office ${LAB.office} (503-620)</p></div>`;
const mem = $('#members');
if (mem) mem.innerHTML = MEMBERS.map(m => `<article class="mc"><div class="ph">${pic(m.photo, m.name, initials(m.name))}</div>
  <h3>${esc(m.name)}</h3>${m.prog ? `<p class="pg">${esc(m.prog)} student</p>` : ''}
  ${m.edu.length ? `<p class="ed">${m.edu.map(esc).join('<br>')}</p>` : ''}
  <a class="em" href="mailto:${esc(m.email)}">${esc(m.email)}</a></article>`).join('');
const al = $('#alumni');
if (al) al.innerHTML = ALUMNI.map(g => `<div class="ag"><h3>${esc(g.group)}</h3><ul>${g.people.map(([n,d,y]) => `<li><b>${esc(n)}</b><span>${esc(d)}</span><time>${esc(y)}</time></li>`).join('')}</ul></div>`).join('');

/* publications */
const pl = $('#pubs');
if (pl) {
  const q = $('#q'), cnt = $('#count');
  const draw = () => {
    const s = (q.value || '').trim().toLowerCase();
    const list = PUBS.map((p, i) => ({...p, n: PUBS.length - i})).filter(p => !s || (p.t + p.a + p.j + p.y).toLowerCase().includes(s));
    cnt.textContent = s ? `${list.length} of ${PUBS.length} papers` : `${PUBS.length} papers`;
    const years = [...new Set(list.map(p => p.y))];
    pl.innerHTML = list.length ? years.map(y => `<section class="yr"><h2>${y}</h2>${list.filter(p => p.y === y).map(p => `<article class="pit">
      <span class="no">${p.n}</span><div class="th"><a href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="Open article">${pic(p.img, 'Graphical abstract', jAbbr(p.j))}</a></div>
      <div><h3><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.t)}</a></h3><p class="au">${authors(p.a)}</p><p class="ci">${cite(p)}</p></div></article>`).join('')}</section>`).join('')
      : `<p class="empty">No papers match “${esc(s)}”.</p>`;
  };
  q.addEventListener('input', draw); draw();
}

/* gallery: 앨범 그리드 + 크게 보기(lightbox) */
const gal = $('#gallery');
if (gal) {
  const src = f => 'images/gallery/' + f;
  const total = GALLERY.reduce((n, a) => n + a.p.length, 0);
  $('#gcount').textContent = `${GALLERY.length} albums · ${total} photos`;
  gal.innerHTML = GALLERY.map((a, i) => `<button class="al" data-i="${i}" aria-label="${esc(a.t)} 열기">
    <div class="cv0">${pic(src(a.p[0]), a.t, a.t)}${a.p.length > 1 ? `<span class="n">${a.p.length}</span>` : ''}</div>
    <span class="at">${esc(a.t)}</span>${a.d ? `<time>${esc(a.d)}</time>` : ''}</button>`).join('');
  const lb = $('#lb'), stage = $('#lbimg'), cap = $('#lbcap'), pos = $('#lbpos');
  let A = 0, P = 0;
  const show = () => { const a = GALLERY[A];
    stage.innerHTML = pic(src(a.p[P]), a.t, a.t);
    cap.textContent = a.d ? `${a.t} · ${a.d}` : a.t;
    pos.textContent = a.p.length > 1 ? `${P + 1} / ${a.p.length}` : '';
    lb.classList.toggle('one', a.p.length < 2); };
  const step = d => { const n = GALLERY[A].p.length; P = (P + d + n) % n; show(); };
  const open = i => { A = i; P = 0; show(); lb.classList.add('open'); document.body.style.overflow = 'hidden'; $('#lbx').focus(); };
  const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; gal.querySelector(`[data-i="${A}"]`)?.focus(); };
  gal.addEventListener('click', e => { const b = e.target.closest('.al'); if (b) open(+b.dataset.i); });
  $('#lbx').addEventListener('click', close);
  $('#lbp').addEventListener('click', () => step(-1));
  $('#lbn').addEventListener('click', () => step(1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => { if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
  let x0 = null;
  stage.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); x0 = null; });
}
}
