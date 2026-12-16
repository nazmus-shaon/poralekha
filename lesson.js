if (new URLSearchParams(location.search).get('palette') === 'pink')
  document.documentElement.dataset.palette = 'pink';
const EDU_WORDS = {
  en: {howMany: 'How many?', check: 'Check', next: 'Next', again: 'Play again',
       full: 'Fullscreen', leaveFull: 'Leave fullscreen', notSaved: 'Not saved',
       goodJob: 'Good job!'},
  bn: {howMany: 'কয়টা?', check: 'দেখো', next: 'পরেরটা', again: 'আবার খেলো',
       full: 'পুরো পর্দা', leaveFull: 'ছোট পর্দা', notSaved: 'সংরক্ষণ হয়নি',
       goodJob: 'খুব ভালো!'},
  de: {howMany: 'Wie viele?', check: 'Prüfen', next: 'Weiter', again: 'Nochmal spielen',
       full: 'Vollbild', leaveFull: 'Vollbild beenden', notSaved: 'Nicht gespeichert',
       goodJob: 'Gut gemacht!'},
};
const EDU_LEVELS = {
  high:   {tries: Infinity, countAlong: true,  faces: 'all',   score: false},
  medium: {tries: 3,        countAlong: false, faces: 'first', score: false},
  low:    {tries: 1,        countAlong: false, faces: 'first', score: true},
};
const EDU_ROUNDS = 5;
const EDU_RANGES = {30: {cell: 68, step: 350}, 50: {cell: 56, step: 210}, 100: {cell: 44, step: 120}};
const EDU_FACE = 123, EDU_END_FACE = 72;
const EDU_MARKUP = `
  <button id="full" aria-label="Fullscreen" title="Fullscreen"></button>
  <div class="dots" id="dots"></div>
  <section id="play" class="end">
    <div class="ask"><span id="ask-word"></span></div>
    <div class="stage">
      <div class="mascot" id="mascot" aria-hidden="true"></div>
      <div class="board" id="board-card"><canvas id="board"></canvas>
        <div class="choices" id="choices" hidden></div></div>
    </div>
    <div class="answer" id="answer-row">
      <span id="equals" hidden>
        <svg viewBox="0 0 52 34" fill="none" stroke="currentColor" stroke-width="12"
             stroke-linecap="round"><path d="M6 6h40M6 28h40"/></svg>
      </span>
      <input id="answer" inputmode="numeric" autocomplete="off" maxlength="3">
      <button id="check">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"
             stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 9a3.5 3.5 0 1 1 5 3.2c-1 .5-1.5 1.2-1.5 2.3v.5"/><path d="M12 19h.01"/></svg>
      </button>
      <button id="next" hidden>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"
             stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>
      </button>
    </div>
    <div class="feedback"><canvas id="face"></canvas></div>
  </section>
  <section id="done" class="end" hidden>
    <div class="end-bear-wrap">
      <div class="end-bear" id="end-bear" aria-hidden="true"></div>
      <p class="bubble" id="bubble"></p>
    </div>
    <div class="faces" id="faces"></div>
    <div class="score" id="score" hidden></div>
    <button id="again">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
           stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.1-5.4L20 8M20 3v5h-5"/></svg>
      <span id="again-text"></span>
    </button>
    <p class="saved" id="saved" hidden></p>
  </section>`;
const EDU_SYMBOLS = {'<': 'M18 6 6 12l12 6', '=': 'M6 9h12M6 15h12', '>': 'M6 6l12 6-12 6'};
const EDU_FULL_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"'
  + ' stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'
  + '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
const EDU_FULL_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"'
  + ' stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'
  + '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
function eduLesson(cfg) {
  const query = new URLSearchParams(location.search);
  const chosen = (name, table, fallback) =>
    Object.hasOwn(table, query.get(name) || '') ? query.get(name) : fallback;
  const LANG = chosen('lang', EDU_WORDS, 'en');
  const T = {...EDU_WORDS[LANG], ...cfg.words[LANG]};
  const LEVEL = chosen('level', EDU_LEVELS, 'high');
  const RULES = EDU_LEVELS[LEVEL];
  const KINDS = Object.keys(EDU_OBJECTS);
  const ONLY = KINDS.includes(query.get('object')) ? query.get('object') : null;
  const RANGE = Number(chosen('max', EDU_RANGES, '30'));
  const CELL = EDU_RANGES[RANGE].cell, STEP_MS = EDU_RANGES[RANGE].step;
  const DIGITS = LANG === 'bn' ? '০১২৩৪৫৬৭৮৯' : '0123456789';
  const ANY_DIGIT = /[0-9০-৯]/g;
  const digitValue = d => (d >= '0' && d <= '9') ? d.charCodeAt(0) - 48 : '০১২৩৪৫৬৭৮৯'.indexOf(d);
  const showNumber = n => String(n).replace(/[0-9]/g, d => DIGITS[d]);
  const readNumber = s => Number((s.match(ANY_DIGIT) || []).map(digitValue).join(''));
  const cssColor = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const pick = (lo, hi) => Math.floor(Math.random() * (hi - lo + 1)) + lo;
  const main = document.querySelector('main');
  main.innerHTML = EDU_MARKUP;
  if (cfg.width) main.style.maxWidth = cfg.width;
  if (cfg.equals) document.getElementById('equals').hidden = false;
  const $ = id => document.getElementById(id);
  const input = $('answer'), check = $('check'), next = $('next');
  const CHOICES = cfg.choices || null;
  const buttons = (CHOICES || []).map(({label, value}) => {
    const b = document.createElement('button');
    b.className = 'choice'; b.dataset.value = value; b.dataset.key = label;
    b.setAttribute('aria-label', label);
    if (EDU_SYMBOLS[label]) {
      b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4"'
        + ' stroke-linecap="round" stroke-linejoin="round"><path d="' + EDU_SYMBOLS[label] + '"/></svg>';
    } else b.textContent = label;
    b.addEventListener('click', () => onChoose(b));
    $('choices').appendChild(b);
    return b;
  });
  if (CHOICES) { $('choices').hidden = false; $('answer-row').classList.add('choosing'); }
  const mascot = $('mascot'), stage = mascot.parentElement, card = $('board-card');
  mascot.innerHTML = EDU_MASCOT_SVG;
  $('end-bear').innerHTML = EDU_MASCOT_SVG;
  const GAP = 16, EDGE = 8, MASCOT_MAX = 384;
  const canvas = $('board'), dotsRow = $('dots'), askLine = $('ask-word').parentElement;
  const placeMascot = () => {
    const drawn = parseFloat(canvas.style.width) || canvas.clientWidth;
    card.style.setProperty('--board-scale', drawn ? Math.min(1, canvas.clientWidth / drawn) : 1);
    const winW = document.documentElement.clientWidth;
    const SMALL_H = Math.min(120, 0.28 * winW);
    const cardW = card.offsetWidth, room = (winW - cardW) / 2;
    let h = Math.min(1.2 * card.offsetHeight, MASCOT_MAX), w = h * EDU_MASCOT_RATIO;
    const most = 2 * room - GAP - 2 * EDGE;
    if (w > most) { w = Math.max(most, 0); h = w / EDU_MASCOT_RATIO; }
    const corner = h < SMALL_H;
    stage.classList.toggle('bear-above', corner);
    stage.style.transform = '';
    mascot.style.top = mascot.style.left = '';
    askLine.style.maxWidth = '';
    if (corner) {
      const d = dotsRow.getBoundingClientRect(), a = askLine.getBoundingClientRect();
      h = Math.min(a.top + parseFloat(getComputedStyle(askLine).fontSize) - d.top, SMALL_H);
      w = Math.min(h * EDU_MASCOT_RATIO, d.left - EDGE - GAP);
      h = Math.max(w, 0) / EDU_MASCOT_RATIO;
      askLine.style.maxWidth = (winW - 2 * (EDGE + w + GAP)) + 'px';
      const st = stage.getBoundingClientRect();
      mascot.style.top = (dotsRow.getBoundingClientRect().top - st.top) + 'px';
      mascot.style.left = (EDGE - st.left) + 'px';
    }
    mascot.style.height = h + 'px'; mascot.style.width = w + 'px';
    mascot.hidden = w < 24;
    const shift = corner ? 0 : Math.max(0, w + GAP + EDGE - room);
    stage.style.transform = shift ? `translateX(${shift}px)` : '';
  };
  new ResizeObserver(placeMascot).observe(card);
  window.addEventListener('resize', placeMascot);
  let sadTimer = 0;
  const sad = () => {
    clearTimeout(sadTimer); mascot.classList.remove('waving'); mascot.classList.add('sad');
    sadTimer = setTimeout(() => mascot.classList.remove('sad'), 2000);
  };
  const waveOn = bear => {
    bear.classList.remove('waving'); void bear.offsetWidth;
    bear.classList.add('waving');
  };
  const wave = () => {
    clearTimeout(sadTimer); mascot.classList.remove('sad');
    waveOn(mascot);
  };
  for (const bear of [mascot, $('end-bear')]) {
    bear.addEventListener('animationend', e => {
      if (e.animationName === 'bear-wave') bear.classList.remove('waving');
    });
  }
  document.documentElement.lang = LANG;
  document.title = T.title;
  $('ask-word').textContent = T.ask;
  $('again-text').textContent = T.again;
  $('bubble').textContent = T.goodJob;
  input.setAttribute('aria-label', T.howMany);
  check.setAttribute('aria-label', T.check);
  next.setAttribute('aria-label', T.next);
  const tools = {
    ROUNDS: EDU_ROUNDS, CELL, MAX: RANGE, pick, showNumber, cssColor,
    kind: () => ONLY || KINDS[pick(0, KINDS.length - 1)],
    board: (w, h) => {
      const c = eduCanvas($('board'), w, h);
      $('board').style.height = 'auto';
      return c;
    },
    object(c, kind, x, y, number, size) {
      const C = CELL;
      if (size) { EDU_OBJECTS[kind](c, x, y, size); return; }
      if (number) eduDisc(c, x, y, C / 2 - 2, C / 2 - 2, cssColor('--lit'), false);
      EDU_OBJECTS[kind](c, x, y, C * 0.96);
      if (!number) return;
      const r = Math.max(8, C * 0.16);
      tools.badge(c, x + C / 2 - r - 2, y - C / 2 + r + 2, number, r);
    },
    badge(c, x, y, number, r) {
      const text = showNumber(number);
      c.font = 'bold ' + Math.round(r * 1.18) + 'px -apple-system, sans-serif';
      const half = Math.max(0, c.measureText(text).width / 2 - r + 3);
      c.fillStyle = cssColor('--badge');
      c.beginPath(); c.roundRect(x - r - half, y - r, 2 * (r + half), 2 * r, r); c.fill();
      c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(text, x - half, y);
    },
  };
  let pictures = [], at = 0, busy = false;
  const draw = lit => cfg.draw(tools, pictures[at], lit);
  function newLesson() {
    pictures = cfg.make(tools).map(p => ({...p, answers: [], solved: false}));
    at = 0;
    clearTimeout(sadTimer); mascot.classList.remove('waving', 'sad');
    $('done').hidden = true; $('play').hidden = false;
    showPicture();
  }
  function dots() {
    $('dots').innerHTML = pictures.map((_, i) =>
      '<span class="dot' + (i < at ? ' done' : '') + (i === at ? ' now' : '') + '"></span>').join('');
  }
  function showFace(happy) {
    const c = eduCanvas($('face'), EDU_FACE, EDU_FACE);
    if (happy === null) return;
    drawFace(c, EDU_FACE / 2, EDU_FACE / 2, EDU_FACE, happy, cssColor('--face'));
    $('face').scrollIntoView({block: 'nearest', behavior: 'smooth'});
  }
  function showPicture() {
    busy = false;
    if (window.scrollY) window.scrollTo({top: 0, behavior: 'smooth'});
    $('dots').hidden = false; dots(); draw(0); showFace(null);
    input.classList.remove('shown');
    input.value = ''; input.disabled = false; check.disabled = false;
    for (const b of buttons) { b.disabled = false; b.className = 'choice'; }
    next.hidden = true;
    if (CHOICES) document.activeElement?.blur(); else input.focus();
  }
  function shake(el) {
    el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
  }
  function countTogether() {
    busy = true; input.disabled = true; check.disabled = true;
    let lit = 0;
    const tick = () => {
      lit += 1; draw(lit);
      if (lit < pictures[at].count) { setTimeout(tick, STEP_MS); return; }
      busy = false; input.disabled = false; check.disabled = false;
      input.value = ''; input.focus();
    };
    setTimeout(tick, STEP_MS);
  }
  function openNext() {
    input.disabled = true; check.disabled = true;
    for (const b of buttons) b.disabled = true;
    next.hidden = false; next.focus();
  }
  function showAnswer() {
    const p = pictures[at];
    if (CHOICES) {
      buttons.find(b => Number(b.dataset.value) === p.count).classList.add('shown');
    } else {
      draw(p.count);
      input.value = showNumber(p.count); input.classList.add('shown');
    }
    openNext();
  }
  function judge(answer, shaken, retry) {
    const p = pictures[at];
    p.answers.push(answer);
    const right = answer === p.count;
    showFace(right);
    if (right) { p.solved = true; wave(); openNext(); return true; }
    shake(shaken); sad();
    if (p.answers.length >= RULES.tries) showAnswer();
    else retry();
    return false;
  }
  function onCheck() {
    if (busy || input.disabled) return;
    if (!input.value) { shake(input); input.focus(); return; }
    judge(readNumber(input.value), input, () => {
      if (RULES.countAlong && cfg.countAlong !== false && pictures[at].answers.length >= 2)
        countTogether();
      else input.select();
    });
  }
  function onChoose(b) {
    if (b.disabled) return;
    const right = judge(Number(b.dataset.value), b, () => {
      const p = pictures[at];
      if (RULES.countAlong && p.answers.length >= 2 && !p.hint) { p.hint = true; draw(0); }
    });
    if (right) b.classList.add('right'); else b.blur();
  }
  const firstRight = p => p.answers[0] === p.count;
  async function saveScore() {
    const saved = $('saved');
    saved.hidden = true;
    const score = {lesson: cfg.lesson, level: LEVEL, lang: LANG, object: ONLY,
                   range: query.has('max') ? RANGE : null, pictures};
    try {
      const r = await fetch('../../api/education/score', {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(score)});
      if ([404, 405, 501].includes(r.status)) { saveInBrowser(score); return; }
      if (!r.ok || !(await r.json()).ok) throw new Error(String(r.status));
    } catch (e) {
      saved.textContent = T.notSaved; saved.hidden = false;
    }
  }
  function saveInBrowser(score) {
    const KEY = 'educationScores';
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    const at = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate())
      + 'T' + pad(now.getHours()) + ':' + pad(now.getMinutes());
    let rows;
    try { rows = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { rows = null; }
    if (!Array.isArray(rows)) rows = [];
    rows.push({at, lesson: score.lesson, level: score.level, range: score.range,
               score: score.pictures.filter(firstRight).length, of: score.pictures.length});
    localStorage.setItem(KEY, JSON.stringify(rows));
  }
  function onNext() {
    at += 1;
    if (at < pictures.length) { showPicture(); return; }
    $('dots').hidden = true;
    waveOn($('end-bear'));
    $('play').hidden = true; $('done').hidden = false;
    $('faces').innerHTML = '';
    for (const p of pictures) {
      const cv = document.createElement('canvas');
      $('faces').appendChild(cv);
      const half = EDU_END_FACE / 2;
      drawFace(eduCanvas(cv, EDU_END_FACE, EDU_END_FACE), half, half, EDU_END_FACE,
               RULES.faces === 'all' || firstRight(p), cssColor('--face'));
      cv.style.height = 'auto';
    }
    const score = $('score');
    score.hidden = !RULES.score;
    score.textContent = showNumber(pictures.filter(firstRight).length) + ' / '
      + showNumber(pictures.length);
    saveScore();
    $('again').focus();
  }
  input.addEventListener('input', () => {
    input.value = (input.value.match(ANY_DIGIT) || []).map(d => DIGITS[digitValue(d)]).join('');
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); onCheck(); }
  });
  check.addEventListener('click', onCheck);
  document.addEventListener('keydown', e => {
    const b = buttons.find(x => x.dataset.key === e.key);
    if (b && !$('play').hidden) { e.preventDefault(); onChoose(b); }
  });
  next.addEventListener('click', onNext);
  $('again').addEventListener('click', newLesson);
  const full = $('full');
  const isFull = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  function showFull() {
    full.innerHTML = isFull() ? EDU_FULL_OFF : EDU_FULL_ON;
    full.title = full.ariaLabel = isFull() ? T.leaveFull : T.full;
  }
  full.addEventListener('click', () => {
    const root = document.documentElement;
    if (isFull()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
    if (!input.disabled && !CHOICES) input.focus(); else full.blur();
  });
  document.addEventListener('fullscreenchange', showFull);
  document.addEventListener('webkitfullscreenchange', showFull);
  showFull();
  newLesson();
}
