/* ASHEN THRONE — Final Presentation (v4) · V3 엔진 기반
   → / PageDown 다음 · ← / PageUp 이전 · N 발표 대본 · M 챕터 · F 전체 화면 · S 사운드 · Esc 타이틀 */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const pad = n => String(n).padStart(2, '0');

const S = [
  { id: 's-title', name: 'TITLE', ko: '타이틀', nav: 'TITLE', bars: false },
  { id: 's-agenda', name: 'CONTENTS', ko: '발표 순서', nav: '00' },
  { id: 's-topic', name: '01 주제', ko: '주제', nav: '01', card: ['01', 'MY TOPIC', '주제'] },
  { id: 's-trailer', name: '01 주제', ko: '공식 트레일러', nav: '01' },
  { id: 's-player', name: '01 주제', ko: '플레이어 모델', nav: '01' },
  { id: 's-boss', name: '01 주제', ko: '보스 모델', nav: '01' },
  { id: 's-why', name: '02 선정 이유', ko: '선정 이유', nav: '02', card: ['02', 'WHY THIS', '선정 이유'] },
  { id: 's-refs', name: '03 유사 작업', ko: '유사 작업 조사', nav: '03', card: ['03', 'REFERENCES', '유사 작업 조사'] },
  { id: 's-direction', name: '04 디렉션', ko: '게임 방향 — 디렉션', nav: '04', card: ['04', 'DIRECTION', '게임 방향 — 디렉션'] },
  { id: 's-detail', name: '05 디테일', ko: '게임 방향 — 디테일', nav: '05', card: ['05', 'DETAIL', '게임 방향 — 디테일'] },
  { id: 's-proto', name: '06 프로토타입', ko: '중간평가 개발 내용', nav: '06', card: ['06', 'PROTOTYPE', '프로토타입 개발 내용'] },
  { id: 's-loading', name: 'LOADING', ko: '중간평가 → 현재', nav: '07', bars: false },
  { id: 's-progress', name: '07 발전 내용', ko: '전체', nav: '07', card: ['07', 'PROGRESS', '프로토타입 이후, 발전된 내용'] },
  { id: 's-a', name: '07 발전 · A', ko: '보스 리뉴얼', nav: '07' },
  { id: 's-patterns', name: '07 발전 · A', ko: '보스 12패턴', nav: '07' },
  { id: 's-b', name: '07 발전 · B', ko: '2페이즈 각성 컷신', nav: '07' },
  { id: 's-c', name: '07 발전 · C', ko: '그로기 · 처형', nav: '07' },
  { id: 's-d', name: '07 발전 · D', ko: '화톳불 — 쉬고 저장', nav: '07' },
  { id: 's-d2', name: '07 발전 · D', ko: '엔딩 — 다음 보스에게로', nav: '07' },
  { id: 's-e', name: '07 발전 · E', ko: 'UI 시스템', nav: '07' },
  { id: 's-f', name: '07 발전 · F', ko: '사운드', nav: '07' },
  { id: 's-rules', name: '08 나만의 철칙', ko: '나만의 철칙', nav: '08', card: ['08', 'MY RULES', '나만의 철칙'] },
  { id: 's-ending', name: 'END', ko: '마무리', nav: 'END' }
];
const NAVKO = { '00': '목차', '01': '주제', '02': '선정 이유', '03': '유사 작업', '04': '디렉션', '05': '디테일', '06': '프로토타입', '07': '발전 내용', '08': '철칙', END: '마무리' };

/* 발표 대본 — N 키, 장면마다 한 줄 */
const NOTES = {
  's-title': '안녕하십니까, 김영빈입니다. 졸업작품 ASHEN THRONE의 최종 발표를 시작하겠습니다.',
  's-agenda': '발표는 주제부터 철칙까지, 이 여덟 항목 순서대로 진행하겠습니다.',
  's-trailer': '먼저 게임 안에서 직접 녹화해 만든 공식 트레일러부터 보시겠습니다.',
  's-player': '플레이어는 대검을 든 철갑 기사로, 직접 모델링하고 PBR 텍스처를 입혔습니다.',
  's-boss': '최종 보스 심연의 기사입니다. 전용 모델과 전용 대검 Shadowfang을 새로 만들어 넣었습니다.',
  's-patterns': '보스는 12가지 패턴을 쓰고, 체력 70·50·30%에서 새 패턴이 열립니다.',
  's-topic': '첫 번째, 주제입니다. 제 주제는 무너진 왕국에서 보스와 벌이는 단 한 번의 1:1 대검 결투, 다크 판타지 소울라이크입니다.',
  's-why': '두 번째, 선정 이유입니다. 좋아하는 장르이면서, 혼자서도 끝까지 완성할 수 있는 크기라 보스 결투 하나에 집중했습니다.',
  's-refs': '세 번째, 유사 작업 조사입니다. 다크소울·세키로·엘든 링·P의 거짓에서 규칙을 배우고, 연출은 제 방식으로 바꿨습니다.',
  's-direction': '네 번째, 게임 방향의 디렉션입니다. 디렉션은 무게감, 읽히는 보스, 끊김 없는 한 판 — 이 세 가지입니다.',
  's-detail': '다섯 번째, 디테일입니다. 이 방향을 스태미나 100, 보스 체력 2,000과 12패턴, 전조·판정·후딜 구조로 수치화했습니다.',
  's-proto': '여섯 번째, 프로토타입입니다. 중간평가 때는 핵심 스크립트 7개를 의존성 순서대로 5단계로 나눠 결투 자체를 먼저 완성했습니다.',
  's-loading': '그리고 중간평가 이후 7주 동안, 프로토타입을 한 판의 게임으로 키웠습니다.',
  's-progress': '일곱 번째, 중간평가 이후 발전된 내용입니다. 전체적으로는 싸우기만 하던 프로토타입을, 오프닝부터 엔딩까지 이어지는 한 판으로 만들었습니다.',
  's-a': '첫째, 임시 외형이던 보스를 전용 모델과 전용 대검으로 바꾸고, 2페이즈에는 갑옷에 잿불이 번지게 했습니다.',
  's-b': '둘째, 체력 50%에서 2페이즈 각성 컷신이 나오고, 끝나면 암전 없이 바로 전투로 돌아옵니다.',
  's-c': '셋째, 보스의 체간이 무너지면 무릎을 꿇고, 그 순간 치명 일격으로 찌르고 뽑아냅니다.',
  's-d': '넷째, 보스를 쓰러뜨리면 성문 앞 잿불에서 쉬며 체력과 성배병을 회복하고 저장합니다.'
  ,'s-d2': '그리고 열린 성문 안으로 걸어 들어가며, 여정은 다음 보스를 향해 이어집니다.',
  's-e': '다섯째, 직접 만든 UI 아트 시트로 HUD를 다시 만들었습니다. 왼쪽이 실제 게임 화면, 오른쪽이 아트 시트입니다.',
  's-f': '마지막으로 사운드입니다. 갑옷 발소리 10종과 타격음, 보스 대검음을 실제 게임 녹음 그대로 들려드리겠습니다.',
  's-rules': '마지막 여덟 번째, 제가 지킨 철칙입니다. 작업 내내 지킨 원칙은 기준은 하나, 원본은 남기고, 눈으로 확인한다는 것이었습니다.',
  's-ending': '끝까지 들어주셔서 감사합니다.'
};

const slides = S.map(s => document.getElementById(s.id));
let cur = -1, lock = false;

/* ─────────── ash & embers (V3) ─────────── */
(function ash() {
  const c = $('#ash'), x = c.getContext('2d'); let W, H;
  const fit = () => { W = c.width = innerWidth; H = c.height = innerHeight; }; fit(); addEventListener('resize', fit);
  const mk = init => { const e = Math.random() < .3; return { x: Math.random() * W, y: init ? Math.random() * H : H + 6, r: e ? Math.random() * 1.3 + .5 : Math.random() * 2 + .4, vx: (Math.random() - .5) * .25, vy: -(Math.random() * .4 + .12) * (e ? 1.6 : 1), a: Math.random() * .4 + .08, e, p: Math.random() * 6.3 }; };
  const P = Array.from({ length: 70 }, () => mk(true));
  (function f(t) {
    x.clearRect(0, 0, W, H);
    for (const p of P) {
      p.x += p.vx + Math.sin(t / 2600 + p.p) * .15; p.y += p.vy;
      if (p.y < -8 || p.x < -8 || p.x > W + 8) Object.assign(p, mk(false));
      x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.283);
      if (p.e) { x.fillStyle = `rgba(228,204,166,${p.a * (.6 + .4 * Math.sin(t / 400 + p.p))})`; x.shadowBlur = 5; x.shadowColor = 'rgba(201,164,108,.5)'; }
      else { x.fillStyle = `rgba(175,182,192,${p.a * .8})`; x.shadowBlur = 0; }
      x.fill();
    }
    requestAnimationFrame(f);
  })(0);
})();

/* ─────────── 마스터 볼륨 (상단 바 슬라이더 · - / + 키 · 0 음소거) ─────────── */
const VOL = { v: .8, muted: false };
try { const s = JSON.parse(localStorage.getItem('at4vol') || 'null'); if (s) Object.assign(VOL, s); } catch (e) {}
const master = () => VOL.muted ? 0 : VOL.v;
function applyVol(toast) {
  const pct = Math.round(VOL.v * 100);
  $('#volRange').value = pct; $('#volRange').style.setProperty('--p', pct + '%'); $('#volTxt').textContent = pct;
  $('.vol').classList.toggle('muted', VOL.muted || pct === 0);
  $$('video.snd-vid').forEach(v => { v.volume = master(); });
  if (window.__snd && !__snd.bgm.paused) __snd.bgm.volume = Math.min(1, .35 * master());
  try { localStorage.setItem('at4vol', JSON.stringify(VOL)); } catch (e) {}
  if (toast) { const t = $('#volToast'); t.textContent = VOL.muted ? 'MUTED' : `VOLUME ${pct}`; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 900); }
}
document.body.insertAdjacentHTML('beforeend', '<div id="volToast"></div>');
$('#volRange').addEventListener('input', e => { VOL.v = e.target.value / 100; VOL.muted = false; applyVol(); });
$('#muteBtn').onclick = () => { VOL.muted = !VOL.muted; applyVol(true); };
// 영상 자체 컨트롤로 볼륨을 바꾸면 그 값이 마스터가 된다
$$('video.snd-vid').forEach(v => v.addEventListener('volumechange', () => { if (v.muted) return; if (Math.abs(v.volume - master()) > .02) { VOL.v = v.volume; VOL.muted = false; applyVol(); } }));
/* ─────────── sound (게임 BGM) ─────────── */
const snd = {
  on: false, bgm: new Audio('../audio/bgm_phase1.mp3'), t: null,
  toggle() { this.on = !this.on; $$('.snd').forEach(e => e.textContent = this.on ? 'ON' : 'OFF'); $('#sndBtn').classList.toggle('on', this.on); if (!this.on) { this.bgm.pause(); this.bgm.volume = 0; } else syncBgm(); },
  fade(to) {
    clearInterval(this.t); const a = this.bgm; a.loop = true;
    if (to > 0 && this.on && a.paused) { a.volume = 0; a.play().catch(() => {}); }
    to = to * master();
    this.t = setInterval(() => { const d = to - a.volume; if (Math.abs(d) < .02) { a.volume = to; clearInterval(this.t); if (!to) a.pause(); } else a.volume = Math.min(1, Math.max(0, a.volume + Math.sign(d) * .02)); }, 60);
  }
};
const SOUNDFUL = ['s-trailer', 's-b'];
function syncBgm() { const id = S[cur]?.id; snd.fade(snd.on && S[cur]?.nav === 'PROGRESS' && !SOUNDFUL.includes(id) && id !== 's-loading' ? .35 : 0); }
window.__snd = snd; applyVol();
$('#sndBtn').onclick = () => snd.toggle();
function toggleFS() { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.().catch(() => {}); }
$('#fsBtn').onclick = toggleFS;
document.addEventListener('fullscreenchange', () => { const on = !!document.fullscreenElement; $('#fsTxt').textContent = on ? 'EXIT FULLSCREEN' : 'FULLSCREEN'; $('#fsBtn').classList.toggle('on', on); });

/* ─────────── chrome ─────────── */
const navs = [...new Set(S.map(s => s.nav))].filter(n => n !== 'TITLE');
$('#chapters').innerHTML = navs.map(n => `<li><button data-n="${n}">${/^\d/.test(n) ? `<em>${n}</em> ` : ''}${NAVKO[n] || n}</button></li>`).join('');
$$('#chapters button').forEach(b => b.onclick = () => go(S.findIndex(s => s.nav === b.dataset.n), { noCard: true }));
$$('[data-goto]').forEach(b => b.onclick = () => go(+b.dataset.goto));
$$('[data-goto-id]').forEach(b => b.onclick = () => go(S.findIndex(s => s.id === b.dataset.gotoId)));
$('#chapGrid').innerHTML = S.map((s, i) => s.id === 's-loading' ? '' : `<button data-i="${i}"><i>${pad(i + 1)}</i><b>${s.name}</b><span>${s.ko}</span></button>`).join('');
$$('#chapGrid button').forEach(b => b.onclick = () => { closeOv(); go(+b.dataset.i, { noCard: true }); });
$$('[data-nav]').forEach(b => b.onclick = () => b.dataset.nav === 'next' ? next() : prev());
$$('[data-ov]').forEach(b => b.onclick = () => openOv(b.dataset.ov));
function chrome() {
  const s = S[cur];
  document.body.classList.toggle('bars-hidden', s.bars === false && !(s.id === 's-title' && slides[cur].classList.contains('open')));
  $$('#chapters button').forEach(b => b.classList.toggle('on', b.dataset.n === s.nav));
  $$('#chapGrid button').forEach((b, i) => b.classList.toggle('on', i === cur));
  $('#deckCount').innerHTML = `<b>${pad(cur + 1)}</b> / ${S.length}`;
  $('#progFill').style.width = ((cur + 1) / S.length * 100) + '%';
  $('#sceneName').textContent = `${s.name} · ${s.ko}`;
}

/* ─────────── scene change (V3 챕터 카드 포함) ─────────── */
const hooks = {};
function go(i, opt = {}) {
  if (i < 0 || i >= S.length || i === cur || lock) return;
  lock = true; setTimeout(() => lock = false, 500);
  const prevI = cur, forward = i > prevI;
  const swap = () => {
    if (prevI >= 0) { slides[prevI].classList.remove('active', 'play'); $$('video', slides[prevI]).forEach(v => v.pause()); hooks[S[prevI].id]?.leave?.(); }
    cur = i; const sl = slides[i];
    sl.classList.add('active'); void sl.offsetWidth; sl.classList.add('play');
    $$('video', sl).forEach(v => {
      v.currentTime = 0;
      if (v.classList.contains('snd-vid')) { v.muted = false; v.volume = master(); v.play().catch(() => { v.muted = true; v.play().catch(() => {}); }); }
      else { v.muted = true; v.play().catch(() => {}); }
    });
    hooks[S[i].id]?.enter?.(prevI);
    chrome(); syncBgm(); renderNote();
    try { sessionStorage.setItem('at4', i); } catch (e) {}
  };
  const card = S[i].card;
  if (card && forward && prevI >= 0 && !opt.noCard) {
    const cc = $('#chapterCard'); $('#ccNum').textContent = card[0]; $('#ccName').textContent = card[1]; $('#ccKo').textContent = card[2];
    cc.classList.remove('show'); void cc.offsetWidth; cc.classList.add('show');
    setTimeout(swap, 380);
  } else swap();
}
function skipCard() { $('#chapterCard').classList.remove('show'); }
const next = () => { skipCard(); if (S[cur].id === 's-title') { if (!slides[cur].classList.contains('open')) return openTitle(); } go(cur + 1); };
const prev = () => { skipCard(); let t = cur - 1; if (S[t]?.id === 's-loading') t--; go(t, { noCard: true }); };

/* ─────────── overlays ─────────── */
function openOv(id) { $('#' + id).classList.add('on'); }
function closeOv() { $$('.overlay.on').forEach(o => o.classList.remove('on')); $('#viewer').innerHTML = ''; }
$$('.overlay').forEach(o => o.addEventListener('click', e => { if (e.target === o || o.id === 'viewer' || e.target.closest('[data-close]')) closeOv(); }));

/* ─────────── presenter script (N) ─────────── */
function renderNote() { $('#noteL1').textContent = NOTES[S[cur]?.id] || ''; $('#noteTag').textContent = `${pad(cur + 1)} · ${S[cur].name} · ${S[cur].ko}`; }
function toggleNotes() { document.body.classList.toggle('notes-on'); $('#noteBtn').classList.toggle('on', document.body.classList.contains('notes-on')); renderNote(); }
$('#noteBtn').onclick = toggleNotes;

/* ─────────── keyboard ─────────── */
function menuOf() { const s = slides[cur]; if (S[cur].id === 's-title' && !s.classList.contains('open')) return null; return $('.menu', s); }
function menuMove(d) { const m = menuOf(); if (!m) return false; const it = $$('.mi', m); let k = it.findIndex(x => x.classList.contains('sel')); k = (k + d + it.length) % it.length; it.forEach((x, j) => x.classList.toggle('sel', j === k)); return true; }
$$('.menu').forEach(m => $$('.mi', m).forEach(b => b.addEventListener('mouseenter', () => $$('.mi', m).forEach(x => x.classList.toggle('sel', x === b)))));
window.addEventListener('keydown', e => {
  if (e.target && e.target.tagName === 'VIDEO' && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) { e.preventDefault(); e.target.blur(); }
}, true);
document.addEventListener('keydown', e => {
  if (!$('#boot').classList.contains('done')) return;
  if (e.target && e.target.id === 'volRange' && /^Arrow/.test(e.key)) e.target.blur();
  if (e.key === '-' || e.key === '_') { VOL.v = Math.max(0, Math.round((VOL.v - .1) * 10) / 10); VOL.muted = false; applyVol(true); return; }
  if (e.key === '+' || e.key === '=') { VOL.v = Math.min(1, Math.round((VOL.v + .1) * 10) / 10); VOL.muted = false; applyVol(true); return; }
  if (e.key === '0') { VOL.muted = !VOL.muted; applyVol(true); return; }
  if (/^[kK]$/.test(e.key)) { const v = $('video[controls]', slides[cur]); if (v) { v.paused ? v.play() : v.pause(); } return; }
  const k = e.key, ov = $('.overlay.on');
  if (/^[nN]$/.test(k)) { toggleNotes(); return; }
  if (/^[fF]$/.test(k)) { toggleFS(); return; }
  if (S[cur].id === 's-title' && !slides[cur].classList.contains('open') && !ov) { openTitle(); e.preventDefault(); return; }
  if (k === 'Escape') { ov ? closeOv() : go(0, { noCard: true }); return; }
  if (ov && !/^[mM]$/.test(k)) return;
  if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') { e.preventDefault(); next(); }
  else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); prev(); }
  else if (k === 'ArrowDown' || k === 'ArrowUp') { if (menuMove(k === 'ArrowDown' ? 1 : -1)) e.preventDefault(); }
  else if (k === 'Enter') { const m = menuOf(); const s = m && $('.sel', m); if (s) { e.preventDefault(); s.click(); } else next(); }
  else if (/^[mM]$/.test(k)) { $('#chapterOv').classList.contains('on') ? closeOv() : openOv('chapterOv'); }
  else if (/^[sS]$/.test(k)) snd.toggle();
});

/* ═════════ TITLE ═════════ */
function openTitle() { const s = $('#s-title'); if (s.classList.contains('open')) return; s.classList.add('open'); document.body.classList.remove('bars-hidden'); }
$('#s-title').addEventListener('click', e => { if (!e.target.closest('.mi')) openTitle(); });
$$('#titleMenu .mi').forEach(b => b.onclick = e => {
  e.stopPropagation(); const a = b.dataset.act;
  if (a === 'new') go(1); else if (a === 'chapters') openOv('chapterOv'); else if (a === 'fullscreen') toggleFS(); else snd.toggle();
});
hooks['s-title'] = { enter() { $('#s-title').classList.remove('open'); document.body.classList.add('bars-hidden'); } };

/* ═════════ TRAILER ═════════ */
const tv = $('#trailerVid');
tv.addEventListener('play', () => $('#s-trailer').classList.add('playing'));
tv.addEventListener('pause', () => $('#s-trailer').classList.remove('playing'));

/* ═════════ 12 PATTERNS — 클릭하면 크게 ═════════ */
$$('.pt').forEach(f => f.addEventListener('click', () => {
  $('#viewer').innerHTML = `<video src="${f.dataset.big}" autoplay loop muted playsinline></video><div class="vcap">${f.querySelector('figcaption').innerHTML.replace(/<em>.*<\/em>/, '')}</div>`;
  openOv('viewer');
}));

/* ═════════ LOADING (중간평가 → 현재) ═════════ */
const tips = [
  ['Twenty-nine scripts became fifty-five.', '게임 스크립트 29개 → 55개'],
  ['Four cutscenes now tell the story.', '컷신 0개 → 4개 · 오프닝 · 2페이즈 · 성문 · 엔딩'],
  ['From the first step to the final gate.', '타이틀부터 엔딩까지, 끊김 없는 한 판']
];
let lt = null;
hooks['s-loading'] = {
  enter() {
    let p = 0, ti = -1; const bar = $('#loadBar'), pc = $('#loadPct');
    const tip = i => { if (i === ti) return; ti = i; $('#tipEn').style.opacity = $('#tipKo').style.opacity = 0; setTimeout(() => { $('#tipEn').textContent = tips[i][0]; $('#tipKo').textContent = tips[i][1]; $('#tipEn').style.opacity = $('#tipKo').style.opacity = 1; }, i ? 350 : 0); };
    tip(0); bar.style.width = '0';
    clearInterval(lt); lt = setInterval(() => {
      p = Math.min(100, p + (100 / 330) * (.8 + Math.random() * .6)); bar.style.width = p + '%'; pc.textContent = Math.floor(p) + '%'; tip(Math.min(2, Math.floor(p / 34)));
      if (p >= 100) { clearInterval(lt); setTimeout(() => { if (S[cur].id === 's-loading') go(cur + 1); }, 900); }
    }, 20);
  },
  leave() { clearInterval(lt); }
};
$('#s-loading').addEventListener('click', () => go(cur + 1));

/* ═════════ ENDING ═════════ */
$$('#endMenu .mi').forEach(b => b.onclick = () => go(b.dataset.act === 'replay' ? 1 : 0, { noCard: true }));

/* ─────────── boot (공식 홈페이지 프리로더 리듬) ─────────── */
addEventListener('load', () => {
  let p = 0, resume = 0; try { resume = +sessionStorage.getItem('at4') || 0; } catch (e) {}
  if (S[resume]?.id === 's-loading') resume--;
  const iv = setInterval(() => {
    p = Math.min(100, p + (100 / 90) * (.8 + Math.random() * .6)); $('#bootBar').style.width = p + '%'; $('#bootPct').textContent = Math.floor(p) + '%';
    if (p >= 100) { clearInterval(iv); setTimeout(() => { $('#boot').classList.add('done'); go(resume, { noCard: true }); }, 300); }
  }, 20);
});
window.ATgo = go;
