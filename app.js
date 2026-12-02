// BCA FY Office Administration — Interactive App Logic

const STORAGE_KEY = 'bca_fy_office_admin_v1';

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {
    theme: 'light',
    learnedExercises: [],
    checkedItems: [],
    bestQuizScore: null
  };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
  updateProgressUI();
}

/* ---------------- THEME & NAV ---------------- */
function initTheme() {
  document.documentElement.setAttribute('data-theme', state.theme || 'light');
  document.getElementById('theme-icon').textContent = state.theme === 'dark' ? '☀️' : '🌙';
}

document.getElementById('theme-toggle').addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  initTheme();
  saveState();
});

document.getElementById('mobile-menu-btn').addEventListener('click', () => {
  document.getElementById('mobile-nav').classList.toggle('hidden');
});

document.querySelectorAll('#mobile-nav a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('mobile-nav').classList.add('hidden'));
});

document.getElementById('reset-progress-btn').addEventListener('click', () => {
  if (confirm('Reset all learned exercises, checklists, and best quiz score?')) {
    state.learnedExercises = [];
    state.checkedItems = [];
    state.bestQuizScore = null;
    saveState();
    renderExercises();
    renderChecklists();
  }
});

function updateProgressUI() {
  const totalEx = EXERCISES.length;
  const doneEx = state.learnedExercises.length;
  const totalChk = CHECKLIST_DATA.cia.length + CHECKLIST_DATA.ese.length;
  const doneChk = state.checkedItems.length;

  document.getElementById('stat-exercises').textContent = `${doneEx} / ${totalEx}`;
  document.getElementById('stat-checklist').textContent = `${doneChk} / ${totalChk}`;
  document.getElementById('stat-quiz-best').textContent = state.bestQuizScore !== null ? `${state.bestQuizScore}%` : '—';

  const pct = Math.round(((doneEx + doneChk) / (totalEx + totalChk)) * 100);
  document.getElementById('global-progress-text').textContent = `${pct}% Mastered`;
}

/* ---------------- RIBBON EXPLORER ---------------- */
let activeRibbonTab = 'home';

function renderRibbon() {
  const tabsEl = document.querySelector('.ribbon-tabs');
  tabsEl.innerHTML = RIBBON_TABS.map(tab => {
    const cls = [
      'ribbon-tab-btn',
      tab.id === activeRibbonTab ? 'active' : '',
      tab.offSyllabus ? 'off-syllabus' : '',
      tab.contextual ? 'contextual' : ''
    ].join(' ').trim();
    return `<button class="${cls}" data-tab="${tab.id}">${tab.name}</button>`;
  }).join('');

  tabsEl.querySelectorAll('.ribbon-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeRibbonTab = btn.dataset.tab;
      renderRibbon();
      const tabObj = RIBBON_TABS.find(t => t.id === activeRibbonTab);
      document.getElementById('ribbon-inspector').innerHTML = `
        <strong>${tabObj.name}</strong> <span class="badge ${tabObj.offSyllabus ? 'badge-skip' : 'badge-all'}">${tabObj.status}</span>
        <div style="margin-top:6px; color:var(--text-muted);">Click any tool chip above to view its exact exam path and shortcut.</div>
      `;
    });
  });

  const currentTab = RIBBON_TABS.find(t => t.id === activeRibbonTab);
  const bodyEl = document.getElementById('ribbon-groups-container');
  bodyEl.innerHTML = currentTab.groups.map(group => `
    <div class="ribbon-group">
      <div class="ribbon-tools">
        ${group.tools.map((tool, idx) => `
          <button class="ribbon-tool-chip" data-group="${group.name}" data-idx="${idx}">${tool.name}</button>
        `).join('')}
      </div>
      <div class="ribbon-group-name">${group.name}</div>
    </div>
  `).join('');

  bodyEl.querySelectorAll('.ribbon-tool-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      bodyEl.querySelectorAll('.ribbon-tool-chip').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      const grp = currentTab.groups.find(g => g.name === chip.dataset.group);
      const tool = grp.tools[Number(chip.dataset.idx)];
      document.getElementById('ribbon-inspector').innerHTML = `
        <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin-bottom:6px;">
          <strong>${tool.name}</strong>
          <code>${tool.path}</code>
          <span class="badge badge-neutral">Shortcut / Fact: ${tool.shortcut}</span>
        </div>
        <div>${tool.tip}</div>
      `;
    });
  });
}

/* ---------------- EXERCISES (1-11) ---------------- */
let exFilter = 'all';
let exSearch = '';

function renderExercises() {
  const container = document.getElementById('exercises-grid');
  const q = exSearch.trim().toLowerCase();

  const filtered = EXERCISES.filter(ex => {
    const matchExam = exFilter === 'all' || ex.exam === exFilter;
    const textBlob = [ex.title, ex.summary, ...ex.paths, ...ex.shortcuts, ...ex.details, ...ex.likelyQs].join(' ').toLowerCase();
    const matchQuery = !q || textBlob.includes(q);
    return matchExam && matchQuery;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="card" style="padding:20px; text-align:center; color:var(--text-muted);">No exercises match "${exSearch}".</div>`;
    return;
  }

  container.innerHTML = filtered.map(ex => {
    const isLearned = state.learnedExercises.includes(ex.num);
    return `
      <article class="ex-card ${isLearned ? 'learned' : ''} ${ex.num === 1 && !q ? 'open' : ''}" data-ex="${ex.num}">
        <div class="ex-header">
          <div class="ex-title-wrap">
            <span class="ex-num">Ex ${ex.num}</span>
            <span class="badge ${ex.exam === 'CIA' ? 'badge-cia' : 'badge-ese'}">${ex.exam}</span>
            <h3 class="ex-title">${ex.title}</h3>
          </div>
          <div class="ex-header-right">
            ${isLearned ? '<span class="badge badge-done">✓ Learned</span>' : ''}
            <span aria-hidden="true">▾</span>
          </div>
        </div>
        <div class="ex-body">
          <p style="margin:12px 0 8px;">${ex.summary}</p>
          <div>
            ${ex.paths.map(p => `<span class="ex-path-pill">${p}</span>`).join('')}
          </div>
          <div class="ex-grid">
            <div class="ex-box">
              <h4>Key Concepts &amp; Objective Facts</h4>
              <ul>
                ${ex.details.map(d => `<li>${d}</li>`).join('')}
                ${ex.shortcuts.map(s => `<li><strong>Shortcut/Fact:</strong> <code>${s}</code></li>`).join('')}
              </ul>
            </div>
            <div class="ex-box">
              <h4>Likely Exam Questions</h4>
              <ul>
                ${ex.likelyQs.map(lq => `<li>${lq}</li>`).join('')}
              </ul>
            </div>
          </div>
          <div class="ex-actions">
            <button class="btn btn-sm ${isLearned ? 'btn-secondary' : 'btn-primary'} toggle-learned-btn" data-ex="${ex.num}">
              ${isLearned ? '✓ Marked as Learned (Undo)' : 'Mark Exercise as Learned'}
            </button>
            <a href="#quiz" class="btn btn-sm btn-ghost">Test Yourself on ${ex.exam} →</a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  container.querySelectorAll('.ex-header').forEach(hdr => {
    hdr.addEventListener('click', () => {
      hdr.parentElement.classList.toggle('open');
    });
  });

  container.querySelectorAll('.toggle-learned-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const num = Number(btn.dataset.ex);
      if (state.learnedExercises.includes(num)) {
        state.learnedExercises = state.learnedExercises.filter(n => n !== num);
      } else {
        state.learnedExercises.push(num);
      }
      saveState();
      renderExercises();
    });
  });
}

document.querySelectorAll('[data-ex-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-ex-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    exFilter = btn.dataset.exFilter;
    renderExercises();
  });
});

document.getElementById('exercise-search').addEventListener('input', (e) => {
  exSearch = e.target.value;
  renderExercises();
});

/* ---------------- INTERACTIVE LABS ---------------- */
document.querySelectorAll('.lab-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.lab-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.lab-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.lab).classList.add('active');
  });
});

// Lab 1: Font, Paragraph & Lists
const simContent = document.getElementById('sim-doc-content');
const simList = document.getElementById('sim-list-preview');
const fontReadout = document.getElementById('font-lab-path');
let simIndent = 0;

document.getElementById('sim-font-family').addEventListener('change', (e) => {
  simContent.style.fontFamily = e.target.value;
  fontReadout.textContent = `Home → Font → Font Family: ${e.target.options[e.target.selectedIndex].text}`;
});
document.getElementById('sim-font-size').addEventListener('change', (e) => {
  simContent.style.fontSize = e.target.value;
  fontReadout.textContent = `Home → Font → Font Size: ${e.target.value} (Max in Word: 1638 pt)`;
});

function toggleStyleBtn(id, prop, valOn, valOff, label) {
  const btn = document.getElementById(id);
  btn.addEventListener('click', () => {
    const active = btn.classList.toggle('active');
    simContent.style[prop] = active ? valOn : valOff;
    fontReadout.textContent = `Home → Font → ${label}`;
  });
}
toggleStyleBtn('sim-bold', 'fontWeight', '700', '400', 'Bold (Ctrl+B)');
toggleStyleBtn('sim-italic', 'fontStyle', 'italic', 'normal', 'Italic (Ctrl+I)');
toggleStyleBtn('sim-underline', 'textDecoration', 'underline', 'none', 'Underline (Ctrl+U)');
toggleStyleBtn('sim-strike', 'textDecoration', 'line-through', 'none', 'Strikethrough');
toggleStyleBtn('sim-highlight', 'backgroundColor', '#fef08a', 'transparent', 'Text Highlight Color');

document.querySelectorAll('[data-align]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-align]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    simContent.style.textAlign = btn.dataset.align;
    fontReadout.textContent = `Home → Paragraph → Align ${btn.dataset.align.toUpperCase()}`;
  });
});

document.getElementById('sim-line-height').addEventListener('change', (e) => {
  simContent.style.lineHeight = e.target.value;
  fontReadout.textContent = `Home → Paragraph → Line and Paragraph Spacing (${e.target.value})`;
});

document.getElementById('sim-indent-inc').addEventListener('click', () => {
  simIndent = Math.min(simIndent + 24, 96);
  simContent.style.paddingLeft = `${simIndent}px`;
  fontReadout.textContent = 'Home → Paragraph → Increase Indent';
});
document.getElementById('sim-indent-dec').addEventListener('click', () => {
  simIndent = Math.max(simIndent - 24, 0);
  simContent.style.paddingLeft = `${simIndent}px`;
  fontReadout.textContent = 'Home → Paragraph → Decrease Indent';
});

document.querySelectorAll('[data-list]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-list]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const mode = btn.dataset.list;
    if (mode === 'none') {
      simList.classList.add('hidden');
      fontReadout.textContent = 'Normal Paragraph Text';
    } else {
      simList.classList.remove('hidden');
      simList.style.listStyleType = mode === 'bullets' ? 'disc' : mode === 'numbers' ? 'decimal' : 'upper-roman';
      fontReadout.textContent = `Home → Paragraph → ${mode === 'bullets' ? 'Bullets (Ctrl+Shift+L)' : 'Numbering'}`;
    }
  });
});

// Lab 2: Watermark, Border & Header/Footer
const pageCanvas = document.getElementById('sim-page-canvas');
const wmLayer = document.getElementById('sim-wm-layer');
const pageReadout = document.getElementById('page-lab-path');

document.querySelectorAll('[data-wm]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-wm]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const wm = btn.dataset.wm;
    wmLayer.textContent = wm === 'NONE' ? '' : wm;
    pageReadout.textContent = `Design → Page Background → Watermark (${wm})`;
  });
});

document.querySelectorAll('[data-border]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-border]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    pageCanvas.classList.remove('border-solid', 'border-double', 'border-dashed');
    if (btn.dataset.border !== 'none') pageCanvas.classList.add(`border-${btn.dataset.border}`);
    pageReadout.textContent = `Design → Page Background → Page Borders (${btn.dataset.border})`;
  });
});

document.getElementById('sim-header-toggle').addEventListener('change', (e) => {
  document.getElementById('sim-header-bar').classList.toggle('hidden', !e.target.checked);
  pageReadout.textContent = e.target.checked ? 'Insert → Header' : 'Insert → Header → Remove Header';
});
document.getElementById('sim-footer-toggle').addEventListener('change', (e) => {
  document.getElementById('sim-footer-bar').classList.toggle('hidden', !e.target.checked);
  pageReadout.textContent = e.target.checked ? 'Insert → Footer / Page Number' : 'Insert → Footer → Remove Footer';
});
document.getElementById('sim-firstpage-toggle').addEventListener('change', (e) => {
  const hide = e.target.checked;
  document.getElementById('sim-header-bar').style.opacity = hide ? '0.2' : '1';
  document.getElementById('sim-footer-bar').style.opacity = hide ? '0.2' : '1';
  pageReadout.textContent = 'Header & Footer Tools → Different First Page';
});

// Lab 3: Table Styles
const simTable = document.getElementById('sim-table-el');
document.getElementById('tbl-header-row').addEventListener('change', e => simTable.classList.toggle('has-header', e.target.checked));
document.getElementById('tbl-banded-rows').addEventListener('change', e => simTable.classList.toggle('has-banded', e.target.checked));
document.getElementById('tbl-total-row').addEventListener('change', e => simTable.classList.toggle('has-total', e.target.checked));
document.getElementById('tbl-first-col').addEventListener('change', e => simTable.classList.toggle('has-first-col', e.target.checked));

document.querySelectorAll('[data-tbl-theme]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-tbl-theme]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    simTable.classList.remove('theme-blue', 'theme-green', 'theme-grid');
    simTable.classList.add(`theme-${btn.dataset.tblTheme}`);
  });
});

// Lab 4: Mail Merge Simulator
const mmRecords = [
  { FirstName: 'Aarav', LastName: 'Patel', Event: 'BCA Annual Tech Fest', Venue: 'Main Auditorium', Date: '15 Dec 2026' },
  { FirstName: 'Diya', LastName: 'Sharma', Event: 'Office Admin Workshop', Venue: 'Computer Lab 2', Date: '18 Dec 2026' },
  { FirstName: 'Rohan', LastName: 'Verma', Event: 'CIA Practical Viva', Venue: 'Seminar Hall B', Date: '22 Dec 2026' }
];
let mmIdx = 0;
let mmPreview = true;

function renderMailMerge() {
  const rec = mmRecords[mmIdx];
  document.getElementById('mm-rec-indicator').textContent = `Record ${mmIdx + 1} of ${mmRecords.length}`;
  document.querySelectorAll('.mm-field').forEach(el => {
    const key = el.dataset.field;
    el.textContent = mmPreview ? rec[key] : `«${key}»`;
  });
  const tbody = document.querySelector('#mm-data-table tbody');
  tbody.innerHTML = mmRecords.map((r, i) => `
    <tr class="${i === mmIdx ? 'active-rec' : ''}">
      <td>${i + 1}</td><td>${r.FirstName}</td><td>${r.LastName}</td><td>${r.Event}</td>
    </tr>
  `).join('');
}

document.getElementById('mm-toggle-preview').addEventListener('click', (e) => {
  mmPreview = !mmPreview;
  e.target.classList.toggle('active', mmPreview);
  e.target.textContent = mmPreview ? '👁️ Preview Results: ON' : '👁️ Preview Results: OFF (Field Codes)';
  renderMailMerge();
});
document.getElementById('mm-prev-rec').addEventListener('click', () => {
  mmIdx = (mmIdx - 1 + mmRecords.length) % mmRecords.length;
  renderMailMerge();
});
document.getElementById('mm-next-rec').addEventListener('click', () => {
  mmIdx = (mmIdx + 1) % mmRecords.length;
  renderMailMerge();
});

/* ---------------- VIDEO GUIDE ---------------- */
function renderVideoGuide() {
  document.getElementById('video-guide-grid').innerHTML = VIDEO_GUIDE.map(v => `
    <div class="video-card ${v.skip ? 'skip-card' : ''}">
      <span class="badge ${v.skip ? 'badge-skip' : 'badge-done'}">${v.status}</span>
      <h4>${v.range}: ${v.topic}</h4>
      <p>Covers: <strong>${v.ex}</strong></p>
    </div>
  `).join('');
}

/* ---------------- CHECKLISTS & REVISION ---------------- */
function renderChecklists() {
  const renderList = (items, prefix, targetId) => {
    const el = document.getElementById(targetId);
    el.innerHTML = items.map((text, i) => {
      const id = `${prefix}-${i}`;
      const checked = state.checkedItems.includes(id);
      return `
        <label class="check-item ${checked ? 'checked' : ''}">
          <input type="checkbox" data-chk="${id}" ${checked ? 'checked' : ''} />
          <span>${text}</span>
        </label>
      `;
    }).join('');
  };

  renderList(CHECKLIST_DATA.cia, 'cia', 'cia-checklist');
  renderList(CHECKLIST_DATA.ese, 'ese', 'ese-checklist');

  document.querySelectorAll('[data-chk]').forEach(inp => {
    inp.addEventListener('change', () => {
      const id = inp.dataset.chk;
      if (inp.checked) {
        if (!state.checkedItems.includes(id)) state.checkedItems.push(id);
      } else {
        state.checkedItems = state.checkedItems.filter(x => x !== id);
      }
      saveState();
      renderChecklists();
    });
  });
}

function renderRevisionTable(filter = '') {
  const q = filter.trim().toLowerCase();
  const rows = REVISION_PATHS.filter(r =>
    !q || r.feature.toLowerCase().includes(q) || r.path.toLowerCase().includes(q) || r.fact.toLowerCase().includes(q)
  );
  document.getElementById('revision-tbody').innerHTML = rows.map(r => `
    <tr>
      <td><strong>${r.feature}</strong></td>
      <td><code>${r.path}</code></td>
      <td>${r.fact}</td>
    </tr>
  `).join('');
}

document.getElementById('revision-search').addEventListener('input', (e) => renderRevisionTable(e.target.value));

/* ---------------- QUIZ ENGINE ---------------- */
let quizQuestions = [];
let quizIdx = 0;
let quizScore = 0;
let quizHistory = [];

function startQuiz(mode) {
  let pool = mode === 'ALL' ? [...QUIZ_BANK] : QUIZ_BANK.filter(q => q.exam === mode);
  pool = pool.sort(() => Math.random() - 0.5);
  if (mode === 'ALL') pool = pool.slice(0, 20);

  quizQuestions = pool;
  quizIdx = 0;
  quizScore = 0;
  quizHistory = [];

  document.getElementById('quiz-setup').classList.add('hidden');
  document.getElementById('quiz-results').classList.add('hidden');
  document.getElementById('quiz-active').classList.remove('hidden');
  renderQuestion();
}

function renderQuestion() {
  const q = quizQuestions[quizIdx];
  document.getElementById('quiz-progress-label').textContent = `Question ${quizIdx + 1} of ${quizQuestions.length}`;
  document.getElementById('quiz-score-label').textContent = `Score: ${quizScore}`;
  document.getElementById('quiz-progress-fill').style.width = `${((quizIdx) / quizQuestions.length) * 100}%`;

  const typeLabel = q.type === 'mcq' ? 'MCQ' : q.type === 'tf' ? 'True / False' : 'Fill in the Blank';
  document.getElementById('q-type-badge').textContent = typeLabel;
  document.getElementById('q-type-badge').className = `badge ${q.exam === 'CIA' ? 'badge-cia' : 'badge-ese'}`;
  document.getElementById('q-topic-badge').textContent = `${q.exam} • ${q.topic}`;
  document.getElementById('q-text').textContent = q.q;

  const optsEl = document.getElementById('q-options');
  const fillWrap = document.getElementById('q-fill-wrap');
  const feedbackEl = document.getElementById('q-feedback');
  const nextBtn = document.getElementById('q-next-btn');

  feedbackEl.classList.add('hidden');
  nextBtn.classList.add('hidden');

  if (q.type === 'fill') {
    optsEl.innerHTML = '';
    fillWrap.classList.remove('hidden');
    const inp = document.getElementById('q-fill-input');
    inp.value = '';
    inp.disabled = false;
    document.getElementById('q-fill-submit').disabled = false;
    inp.focus();
  } else {
    fillWrap.classList.add('hidden');
    optsEl.innerHTML = q.options.map((opt, i) => `
      <button class="q-option-btn" data-opt="${i}">${opt}</button>
    `).join('');
    optsEl.querySelectorAll('.q-option-btn').forEach(btn => {
      btn.addEventListener('click', () => handleMcqAnswer(Number(btn.dataset.opt)));
    });
  }
}

function handleMcqAnswer(selectedIdx) {
  const q = quizQuestions[quizIdx];
  const isCorrect = selectedIdx === q.answer;
  const btns = document.querySelectorAll('.q-option-btn');
  btns.forEach((b, i) => {
    b.disabled = true;
    if (i === q.answer) b.classList.add('correct');
    else if (i === selectedIdx && !isCorrect) b.classList.add('wrong');
  });
  recordAnswer(isCorrect, q.options[selectedIdx], q.options[q.answer]);
}

function handleFillAnswer() {
  const q = quizQuestions[quizIdx];
  const inp = document.getElementById('q-fill-input');
  const val = inp.value.trim().toLowerCase();
  if (!val) return;
  inp.disabled = true;
  document.getElementById('q-fill-submit').disabled = true;
  const isCorrect = q.accepted.includes(val);
  recordAnswer(isCorrect, inp.value.trim(), q.displayAnswer);
}

document.getElementById('q-fill-submit').addEventListener('click', handleFillAnswer);
document.getElementById('q-fill-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleFillAnswer();
});

function recordAnswer(isCorrect, userAns, correctAns) {
  const q = quizQuestions[quizIdx];
  if (isCorrect) quizScore++;
  quizHistory.push({ q: q.q, isCorrect, userAns, correctAns, exp: q.exp });

  const fb = document.getElementById('q-feedback');
  fb.classList.remove('hidden', 'ok', 'bad');
  fb.classList.add(isCorrect ? 'ok' : 'bad');
  fb.innerHTML = `<strong>${isCorrect ? '✓ Correct!' : `✕ Incorrect (Answer: ${correctAns})`}</strong> — ${q.exp}`;

  document.getElementById('quiz-score-label').textContent = `Score: ${quizScore}`;
  const nextBtn = document.getElementById('q-next-btn');
  nextBtn.textContent = quizIdx === quizQuestions.length - 1 ? 'View Results →' : 'Next Question →';
  nextBtn.classList.remove('hidden');
}

document.getElementById('q-next-btn').addEventListener('click', () => {
  quizIdx++;
  if (quizIdx < quizQuestions.length) {
    renderQuestion();
  } else {
    showQuizResults();
  }
});

document.getElementById('quiz-quit-btn').addEventListener('click', () => {
  document.getElementById('quiz-active').classList.add('hidden');
  document.getElementById('quiz-setup').classList.remove('hidden');
});

document.getElementById('quiz-retry-btn').addEventListener('click', () => {
  document.getElementById('quiz-results').classList.add('hidden');
  document.getElementById('quiz-setup').classList.remove('hidden');
});

function showQuizResults() {
  document.getElementById('quiz-active').classList.add('hidden');
  document.getElementById('quiz-results').classList.remove('hidden');
  const pct = Math.round((quizScore / quizQuestions.length) * 100);
  if (state.bestQuizScore === null || pct > state.bestQuizScore) {
    state.bestQuizScore = pct;
    saveState();
  }

  document.getElementById('results-score-circle').textContent = `${pct}%`;
  document.getElementById('results-title').textContent = pct >= 80 ? 'Exam Ready!' : pct >= 50 ? 'Good Effort!' : 'Keep Practicing!';
  document.getElementById('results-subtitle').textContent = `You answered ${quizScore} out of ${quizQuestions.length} questions correctly.`;

  document.getElementById('results-review').innerHTML = quizHistory.map((item, i) => `
    <div class="review-item ${item.isCorrect ? 'ok' : 'bad'}">
      <div><strong>Q${i + 1}:</strong> ${item.q}</div>
      <div style="margin-top:4px;">Your answer: <strong>${item.userAns}</strong> ${item.isCorrect ? '✓' : `| Correct: <strong>${item.correctAns}</strong>`}</div>
      <div style="color:var(--text-muted); font-size:0.84rem; margin-top:2px;">${item.exp}</div>
    </div>
  `).join('');
}

document.querySelectorAll('[data-quiz-mode]').forEach(btn => {
  btn.addEventListener('click', () => startQuiz(btn.dataset.quizMode));
});

/* ---------------- INIT ---------------- */
initTheme();
renderRibbon();
renderExercises();
renderMailMerge();
renderVideoGuide();
renderChecklists();
renderRevisionTable();
updateProgressUI();
