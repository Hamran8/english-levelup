// ============================================================
// ENGLISH LEVEL-UP: Main Application Logic (Multi-Level + Auth)
// ============================================================

(function() {
  'use strict';

  // ========== API CONFIG ==========
  const API = '/.netlify/functions';

  // ========== AUTH STATE ==========
  let currentUser = null;

  function getSession() {
    try { return JSON.parse(localStorage.getItem('elu_session') || 'null'); } catch { return null; }
  }
  function setSession(username) { localStorage.setItem('elu_session', JSON.stringify(username)); }
  function clearSession() { localStorage.removeItem('elu_session'); currentUser = null; }

  async function apiCall(fn, body, method = 'POST') {
    try {
      const opts = { method, headers: { 'Content-Type': 'application/json' } };
      if (body && method === 'POST') opts.body = JSON.stringify(body);
      const url = method === 'GET' && body ? `${API}/${fn}?${new URLSearchParams(body)}` : `${API}/${fn}`;
      const res = await fetch(url, opts);
      return await res.json();
    } catch (e) { console.error('API error:', e); return { error: 'Network error. Please try again.' }; }
  }

  // ========== GLOBAL STATE ==========
  const GLOBAL_KEY = 'englishLevelUp_global';
  let globalState = loadGlobal();
  let state = {};
  let currentDataLoaded = false;

  function defaultGlobal() { return { studentName: '', selectedStage: '', selectedLevel: '', hasProfile: false }; }
  function loadGlobal() { try { const s = localStorage.getItem(GLOBAL_KEY); return s ? { ...defaultGlobal(), ...JSON.parse(s) } : defaultGlobal(); } catch(e) { return defaultGlobal(); } }
  function saveGlobal() { try { localStorage.setItem(GLOBAL_KEY, JSON.stringify(globalState)); } catch(e) {} syncToServer(); }

  // ========== LEVEL STATE ==========
  function stateKey() { return `elu_${globalState.selectedStage}_${globalState.selectedLevel}`; }
  function defaultState() {
    return { started: false, baselineDone: false, baselineScores: { reading: 0, grammar: 0, vocabulary: 0, total: 0 },
      finalDone: false, finalScores: { reading: 0, grammar: 0, vocabulary: 0, total: 0 },
      xp: 0, streak: 0, lastActiveDate: null, daysCompleted: {}, badges: [], currentDay: 1 };
  }
  function loadState() { try { const s = localStorage.getItem(stateKey()); return s ? { ...defaultState(), ...JSON.parse(s) } : defaultState(); } catch(e) { return defaultState(); } }
  function saveState() { try { localStorage.setItem(stateKey(), JSON.stringify(state)); } catch(e) {} syncToServer(); }

  // ========== SERVER SYNC ==========
  let syncTimer = null;
  function syncToServer() {
    if (!currentUser) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(async () => {
      const levelStates = {};
      const key = stateKey();
      if (key && key.length > 5) levelStates[key] = state;
      await apiCall('saveProgress', { username: currentUser.username, globalState, levelStates });
    }, 2000);
  }

  async function restoreFromServer(username) {
    const res = await apiCall('getProgress', { username }, 'GET');
    if (res.success && res.user) {
      currentUser = res.user;
      if (res.user.globalState && res.user.globalState.studentName) {
        globalState = { ...defaultGlobal(), ...res.user.globalState };
        try { localStorage.setItem(GLOBAL_KEY, JSON.stringify(globalState)); } catch(e) {}
      }
      if (res.user.levelStates) {
        Object.entries(res.user.levelStates).forEach(([k, v]) => {
          try { localStorage.setItem(k, JSON.stringify(v)); } catch(e) {}
        });
      }
      return true;
    }
    return false;
  }

  // ========== DOM HELPERS ==========
  const $ = (sel, p) => (p || document).querySelector(sel);
  const $$ = (sel, p) => [...(p || document).querySelectorAll(sel)];

  function buildFeedbackHTML(isCorrect, question, chosenText, correctLabel) {
    const correctAns = correctLabel || (question.options ? question.options[question.answer] : question.answer);
    const explanation = question.explanation || '';
    if (isCorrect) {
      let h = '<div class="feedback-box correct"><div class="fb-title">✓ Correct!</div>';
      if (explanation) h += `<div class="fb-explain">${explanation}</div>`;
      return h + '</div>';
    } else {
      let h = '<div class="feedback-box wrong"><div class="fb-title">✗ Not quite.</div>';
      h += `<div class="fb-correct-answer">The correct answer is: <strong>${correctAns}</strong></div>`;
      if (explanation) h += `<div class="fb-explain">${explanation}</div>`;
      return h + '</div>';
    }
  }

  function showScreen(id) {
    $$('.screen').forEach(s => s.classList.remove('active'));
    const screen = $(`#${id}`);
    if (screen) screen.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showToast(msg, type, dur) {
    const c = $('#toast-container'); const t = document.createElement('div');
    t.className = `toast ${type || 'info'}`; t.textContent = msg; c.appendChild(t);
    setTimeout(() => t.classList.add('show'), 10);
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, dur || 3000);
  }

  function showModal(html) { $('#modal-content').innerHTML = html; $('#modal-overlay').classList.add('active'); }
  function hideModal() { $('#modal-overlay').classList.remove('active'); }
  function applyTheme(stageId) { document.body.dataset.theme = stageId || 'prep'; }

  // ========== AUTH UI ==========
  function initAuth() {
    const loginUser = $('#login-username'), loginPass = $('#login-password'), btnLogin = $('#btn-login');
    function checkLoginValid() { btnLogin.disabled = !(loginUser.value.trim() && loginPass.value); }
    loginUser.addEventListener('input', checkLoginValid);
    loginPass.addEventListener('input', checkLoginValid);
    loginPass.addEventListener('keypress', e => { if (e.key === 'Enter' && !btnLogin.disabled) btnLogin.click(); });

    btnLogin.addEventListener('click', async () => {
      btnLogin.disabled = true; btnLogin.textContent = 'Logging in...';
      const errEl = $('#login-error'); errEl.style.display = 'none';
      const res = await apiCall('login', { username: loginUser.value.trim().toLowerCase(), password: loginPass.value });
      if (res.success) {
        currentUser = res.user; setSession(res.user.username);
        await restoreFromServer(res.user.username); enterApp();
      } else {
        errEl.textContent = res.error || 'Login failed.'; errEl.style.display = 'block';
        btnLogin.disabled = false; btnLogin.innerHTML = 'Log In <span class="btn-arrow">→</span>';
      }
    });

    const sUser = $('#signup-username'), sPass = $('#signup-password'), sName = $('#signup-name'), btnSignup = $('#btn-signup');
    function checkSignupValid() { btnSignup.disabled = !(sUser.value.trim() && sPass.value && sName.value.trim()); }
    sUser.addEventListener('input', checkSignupValid); sPass.addEventListener('input', checkSignupValid); sName.addEventListener('input', checkSignupValid);

    btnSignup.addEventListener('click', async () => {
      btnSignup.disabled = true; btnSignup.textContent = 'Creating account...';
      const errEl = $('#signup-error'); errEl.style.display = 'none';
      const res = await apiCall('register', {
        username: sUser.value.trim().toLowerCase(), password: sPass.value, name: sName.value.trim(),
        grade: $('#signup-grade').value.trim(), age: $('#signup-age').value ? parseInt($('#signup-age').value) : ''
      });
      if (res.success) {
        currentUser = res.user; setSession(res.user.username);
        globalState = defaultGlobal(); globalState.studentName = res.user.name; saveGlobal(); enterApp();
      } else {
        errEl.textContent = res.error || 'Signup failed.'; errEl.style.display = 'block';
        btnSignup.disabled = false; btnSignup.innerHTML = 'Create Account <span class="btn-arrow">→</span>';
      }
    });

    $('#btn-go-signup').addEventListener('click', () => showScreen('signup-screen'));
    $('#btn-go-login').addEventListener('click', () => showScreen('login-screen'));
  }

  function enterApp() {
    if (globalState.hasProfile && globalState.selectedLevel) {
      applyTheme(globalState.selectedStage);
      loadLevelData(globalState.selectedLevel, () => { state = loadState(); initDashboard(); showScreen('dashboard-screen'); });
    } else {
      showScreen('welcome-screen');
      const nameInput = $('#student-name');
      nameInput.value = globalState.studentName || (currentUser ? currentUser.name : '');
    }
  }

  function logout() {
    clearSession(); globalState = defaultGlobal(); state = defaultState(); currentDataLoaded = false;
    try { localStorage.removeItem(GLOBAL_KEY); } catch(e) {}
    showScreen('login-screen');
    $('#login-username').value = ''; $('#login-password').value = '';
    $('#login-error').style.display = 'none'; $('#btn-login').disabled = true;
    $('#btn-login').innerHTML = 'Log In <span class="btn-arrow">→</span>';
  }

  // ========== DYNAMIC DATA LOADING ==========
  function loadLevelData(levelId, callback) {
    if (currentDataLoaded === levelId) { callback(); return; }
    const level = LEVELS[levelId]; if (!level) return;
    const existing = $(`script[data-level-src]`); if (existing) existing.remove();
    const s = document.createElement('script'); s.src = `data/${level.file}`; s.dataset.levelSrc = levelId;
    s.onload = () => { currentDataLoaded = levelId; state = loadState(); callback(); };
    s.onerror = () => { showToast('Failed to load level data.', 'error'); };
    document.body.appendChild(s);
  }

  // ========== WELCOME / STAGE / LEVEL SELECTION ==========
  function initWelcome() {
    const nameInput = $('#student-name'), startBtn = $('#btn-start-journey'), contBtn = $('#btn-continue-journey'), changeLvl = $('#btn-change-level');
    nameInput.addEventListener('input', () => { startBtn.disabled = !nameInput.value.trim(); });
    if (globalState.hasProfile && globalState.selectedLevel) {
      contBtn.style.display = 'inline-flex'; changeLvl.style.display = 'inline-flex'; nameInput.value = globalState.studentName;
    }
    startBtn.addEventListener('click', () => { globalState.studentName = nameInput.value.trim(); globalState.hasProfile = true; saveGlobal(); showScreen('stage-screen'); });
    contBtn.addEventListener('click', () => {
      applyTheme(globalState.selectedStage);
      loadLevelData(globalState.selectedLevel, () => {
        state = loadState();
        if (!state.baselineDone) { initBaselineTest(); showScreen('baseline-screen'); }
        else { initDashboard(); showScreen('dashboard-screen'); }
      });
    });
    changeLvl.addEventListener('click', () => showScreen('stage-screen'));
  }

  function initStageSelection() {
    $$('.stage-card').forEach(card => {
      card.addEventListener('click', () => {
        const stageId = card.dataset.stage; globalState.selectedStage = stageId; saveGlobal();
        applyTheme(stageId); showScreen('level-screen'); renderLevelCards(stageId);
      });
    });
    $('#btn-back-to-welcome').addEventListener('click', () => showScreen('welcome-screen'));
  }

  function initLevelSelection() { $('#btn-back-to-stage').addEventListener('click', () => showScreen('stage-screen')); }

  function renderLevelCards(stageId) {
    const container = $('#level-cards'); const stage = STAGES[stageId]; if (!stage) return;
    let html = '';
    stage.levels.forEach(levelId => {
      const lv = LEVELS[levelId]; if (!lv) return;
      const isCurrent = (globalState.selectedLevel === lv.id && globalState.selectedStage === stageId);
      html += `<div class="level-card${isCurrent ? ' current' : ''}" data-level="${lv.id}">
        <div class="level-card-badge" style="background:${lv.color};color:white;">${lv.cefr}</div>
        <div class="level-card-info"><h4>${lv.label}</h4><p>${lv.desc}</p></div>
        ${isCurrent ? '<span class="current-tag">CURRENT</span>' : ''}
      </div>`;
    });
    container.innerHTML = html;
    $$('.level-card', container).forEach(card => {
      card.addEventListener('click', () => {
        const levelId = card.dataset.level; globalState.selectedLevel = levelId; globalState.hasProfile = true; saveGlobal();
        loadLevelData(levelId, () => {
          state = loadState();
          if (!state.baselineDone) { initBaselineTest(); showScreen('baseline-screen'); }
          else { initDashboard(); showScreen('dashboard-screen'); }
        });
      });
    });
  }

  // ========== PLACEMENT TEST ==========
  (function() {
    let answers = [], currentQ = 0;
    function renderPQ() {
      if (typeof PLACEMENT_TEST === 'undefined') return;
      const q = PLACEMENT_TEST[currentQ], t = PLACEMENT_TEST.length;
      $('#placement-progress').style.width = `${((currentQ + 1) / t) * 100}%`;
      $('#placement-step-label').textContent = `Question ${currentQ + 1} of ${t}`;
      let html = `<div class="question-block"><p class="question-text"><span class="question-number">${currentQ + 1}.</span> ${q.q}</p><div class="options-list">`;
      q.options.forEach((opt, i) => { html += `<button class="option-btn" data-oi="${i}"><span class="option-letter">${String.fromCharCode(65 + i)}</span>${opt}</button>`; });
      html += '</div></div>';
      $('#placement-content').innerHTML = html;
      $$('.option-btn', $('#placement-content')).forEach(btn => {
        btn.addEventListener('click', () => {
          $$('.option-btn', $('#placement-content')).forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected'); $('#placement-next').disabled = false;
        });
      });
      $('#placement-next').disabled = true;
    }
    $('#btn-take-placement').addEventListener('click', () => { answers = []; currentQ = 0; showScreen('placement-screen'); renderPQ(); });
    $('#placement-next').onclick = () => {
      const sel = $('.option-btn.selected', $('#placement-content'));
      if (sel) answers.push(parseInt(sel.dataset.oi));
      currentQ++;
      if (currentQ < PLACEMENT_TEST.length) { renderPQ(); } else {
        let score = 0; answers.forEach((a, i) => { if (a === PLACEMENT_TEST[i].answer) score++; });
        const pct = Math.round((score / PLACEMENT_TEST.length) * 100);
        const recommended = pct >= 80 ? 'secondary-c1' : pct >= 65 ? 'secondary-b2' : pct >= 50 ? 'prep-b1' : pct >= 35 ? 'prep-a2b1' : pct >= 20 ? 'primary-a2' : pct >= 10 ? 'primary-a1' : 'primary-prea1';
        const recLevel = LEVELS[recommended], recStage = recLevel ? recLevel.stage : 'prep';
        showModal(`<h2>Results</h2><p>You scored <strong>${pct}%</strong></p>
          <p style="font-size:1.2rem;margin:16px 0;">We recommend: <strong style="color:${recLevel?recLevel.color:'#6366f1'};">${recLevel?recLevel.cefr+' '+recLevel.label:recommended}</strong></p>
          <button class="btn btn-primary btn-lg" id="btn-accept-placement">Start This Program →</button>
          <button class="btn btn-ghost" id="btn-reject-placement" style="margin-top:8px;">Choose a Different Level</button>`);
        $('#btn-accept-placement').addEventListener('click', () => {
          hideModal(); globalState.selectedStage = recStage; globalState.selectedLevel = recommended; globalState.hasProfile = true; saveGlobal(); applyTheme(recStage);
          loadLevelData(recommended, () => { state = loadState(); if (!state.baselineDone) { initBaselineTest(); showScreen('baseline-screen'); } else { initDashboard(); showScreen('dashboard-screen'); } });
        });
        $('#btn-reject-placement').addEventListener('click', () => { hideModal(); showScreen('level-screen'); });
      }
    };
  })();

  // ========== BASELINE & FINAL TESTS ==========
  function initBaselineTest() { initTest('baseline', BASELINE_TEST, onBaselineComplete); }
  function initFinalTest() { initTest('final', FINAL_TEST, onFinalComplete); }

  function initTest(prefix, testData, onComplete) {
    let currentPart = 0, answers = { reading: [], grammar: [], vocabulary: [] };
    const parts = ['reading', 'grammar', 'vocabulary'];
    const partLabels = ['Reading Comprehension', 'Grammar', 'Vocabulary'];

    function getPartQCount() { return currentPart === 0 ? testData.reading.questions.length : testData[parts[currentPart]].length; }

    function checkAllAnswered() {
      const part = parts[currentPart], total = getPartQCount();
      const ans = answers[part].filter(a => a !== undefined && a !== null).length;
      const nb = $(`#${prefix}-next`); if (nb) nb.disabled = (ans < total);
    }

    function render() {
      $(`#${prefix}-progress`).style.width = `${((currentPart + 1) / 3) * 100}%`;
      $(`#${prefix}-step-label`).textContent = `Part ${currentPart + 1} of 3: ${partLabels[currentPart]}`;
      $(`#${prefix}-prev`).style.display = currentPart > 0 ? 'inline-flex' : 'none';
      $(`#${prefix}-next`).textContent = currentPart === 2 ? 'Finish Assessment' : 'Next →';
      let html = '';
      if (currentPart === 0) {
        html += `<div class="test-passage">${testData.reading.passage}</div><h3 style="margin-bottom:16px;font-size:1rem;">Answer the questions:</h3>`;
        testData.reading.questions.forEach((q, i) => { html += renderTestQ(q, i, 'reading', answers.reading[i]); });
      } else {
        testData[parts[currentPart]].forEach((q, i) => { html += renderTestQ(q, i, parts[currentPart], answers[parts[currentPart]][i]); });
      }
      $(`#${prefix}-content`).innerHTML = html;
      $$('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const qi = parseInt(btn.dataset.qi), oi = parseInt(btn.dataset.oi), p = btn.dataset.part;
          answers[p][qi] = oi;
          $$(`[data-part="${p}"][data-qi="${qi}"]`).forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected'); checkAllAnswered();
        });
      });
      checkAllAnswered();
      const container = $(`#${prefix}-content`);
      if (container) setTimeout(() => container.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    }

    function renderTestQ(q, idx, part, sel) {
      let h = `<div class="question-block"><p class="question-text"><span class="question-number">${idx + 1}.</span> ${q.q}</p><div class="options-list">`;
      q.options.forEach((opt, oi) => { h += `<button class="option-btn${sel === oi ? ' selected' : ''}" data-part="${part}" data-qi="${idx}" data-oi="${oi}"><span class="option-letter">${String.fromCharCode(65 + oi)}</span>${opt}</button>`; });
      return h + '</div></div>';
    }

    render();
    $(`#${prefix}-next`).onclick = () => { if (currentPart < 2) { currentPart++; render(); } else { onComplete(answers, testData); } };
    $(`#${prefix}-prev`).onclick = () => { if (currentPart > 0) { currentPart--; render(); } };
  }

  function calcTestScore(answers, testData) {
    let r = 0, g = 0, v = 0;
    if (answers.reading) answers.reading.forEach((a, i) => { if (testData.reading.questions[i] && a === testData.reading.questions[i].answer) r++; });
    if (answers.grammar) answers.grammar.forEach((a, i) => { if (testData.grammar[i] && a === testData.grammar[i].answer) g++; });
    if (answers.vocabulary) answers.vocabulary.forEach((a, i) => { if (testData.vocabulary[i] && a === testData.vocabulary[i].answer) v++; });
    const rt = testData.reading.questions.length || 1, gt = testData.grammar.length || 1, vt = testData.vocabulary.length || 1;
    return { reading: Math.round((r/rt)*100), grammar: Math.round((g/gt)*100), vocabulary: Math.round((v/vt)*100), total: Math.round(((r+g+v)/(rt+gt+vt))*100) };
  }

  function onBaselineComplete(answers, testData) {
    state.baselineScores = calcTestScore(answers, testData); state.baselineDone = true; state.started = true; state.xp += 50; saveState();
    const s = state.baselineScores;
    showModal(`<h2>Assessment Complete!</h2><p>Here are your starting scores:</p>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:20px 0;">
        <div style="text-align:center;"><div style="font-size:1.5rem;font-weight:800;color:var(--accent-1);">${s.reading}%</div><div style="font-size:0.75rem;color:var(--text-muted);">READING</div></div>
        <div style="text-align:center;"><div style="font-size:1.5rem;font-weight:800;color:var(--accent-3);">${s.grammar}%</div><div style="font-size:0.75rem;color:var(--text-muted);">GRAMMAR</div></div>
        <div style="text-align:center;"><div style="font-size:1.5rem;font-weight:800;color:var(--accent-5);">${s.vocabulary}%</div><div style="font-size:0.75rem;color:var(--text-muted);">VOCABULARY</div></div>
      </div><button class="btn btn-primary btn-lg" onclick="document.getElementById('modal-overlay').classList.remove('active');window._goToDashboard();">Go to Dashboard →</button>`);
  }

  window._goToDashboard = function() { initDashboard(); showScreen('dashboard-screen'); };

  function onFinalComplete(answers, testData) {
    state.finalScores = calcTestScore(answers, testData); state.finalDone = true; state.xp += 200; checkBadges(); saveState();
    showScreen('dashboard-screen'); initDashboard(); showToast('🎉 Final Assessment Complete!', 'success', 5000);
    setTimeout(() => showReportScreen(), 500);
  }

  // ========== DASHBOARD ==========
  function initDashboard() { updateStreak(); renderDashboard(); setupDashboardEvents(); }

  function updateStreak() {
    const today = new Date().toDateString();
    if (state.lastActiveDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      state.streak = (state.lastActiveDate === yesterday) ? state.streak + 1 : 1;
      state.lastActiveDate = today; saveState();
    }
  }

  function renderDashboard() {
    const cc = Object.keys(state.daysCompleted).length, td = DAYS_DATA.length, avg = calcAvgAccuracy();
    const level = LEVELS[globalState.selectedLevel];
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    $('#dashboard-greeting').innerHTML = `<h2>${greeting}, ${globalState.studentName}!</h2><p>${getMotivation(cc)} <span class="nav-level-badge" style="background:${level?level.color:'#6366f1'};color:white;padding:2px 10px;border-radius:999px;font-size:0.75rem;font-weight:700;margin-left:8px;">${level?level.cefr+' '+level.label:''}</span></p>`;
    $('#nav-level-badge').textContent = level ? level.cefr : ''; $('#nav-level-badge').style.background = level ? level.color : '';
    $('#nav-streak').textContent = state.streak; $('#nav-xp').textContent = `${state.xp} XP`; $('#nav-username').textContent = globalState.studentName;
    $('#stat-days-done').textContent = cc; $('#stat-accuracy').textContent = `${avg}%`; $('#stat-total-xp').textContent = state.xp; $('#stat-streak').textContent = state.streak;
    const pct = Math.round((cc / td) * 100);
    $('#overall-progress-fill').style.width = `${pct}%`; $('#overall-progress-label').textContent = `${pct}% Complete — ${cc} of ${td} days`;
    renderRoadmap('all'); renderBadges();
  }

  function getMotivation(d) {
    if (d === 0) return "Ready to begin?"; if (d < 7) return "Great start! Keep going."; if (d < 14) return "One week done! Brilliant!";
    if (d < 21) return "Halfway there!"; if (d < 28) return "Almost done! Keep it up!"; if (d < 30) return "Final stretch!"; return "Program complete! 🎉";
  }

  function calcAvgAccuracy() {
    const e = Object.values(state.daysCompleted); if (!e.length) return 0;
    return Math.round(e.reduce((a, x) => a + Math.round((x.score / x.total) * 100), 0) / e.length);
  }

  function renderRoadmap(wf) {
    let html = '';
    DAYS_DATA.forEach(day => {
      if (wf !== 'all' && day.week !== parseInt(wf)) return;
      const done = state.daysCompleted[day.day], isCurr = !done && day.day === getNextDay();
      const isRev = [7,14,21].includes(day.day), isFin = day.day === 30;
      let cls = 'day-card'; if (done) cls += ' completed'; if (isCurr) cls += ' current'; if (isRev) cls += ' review-day'; if (isFin) cls += ' final-day';
      let score = done ? `<div class="day-card-score">${Math.round((done.score/done.total)*100)}%</div>` : '';
      html += `<div class="${cls}" data-day="${day.day}"><div class="day-card-week">Week ${day.week}</div><div class="day-card-number">Day ${day.day}</div><div class="day-card-title">${day.title}</div>${score}</div>`;
    });
    $('#roadmap-grid').innerHTML = html;
  }

  function getNextDay() { for (let i = 1; i <= 30; i++) { if (!state.daysCompleted[i]) return i; } return 30; }

  function renderBadges() {
    const badges = [
      { name: 'First Step', icon: '🌟', test: () => Object.keys(state.daysCompleted).length >= 1 },
      { name: 'Week 1', icon: '🏅', test: () => checkWeek(1) }, { name: 'Week 2', icon: '🏅', test: () => checkWeek(2) },
      { name: 'Week 3', icon: '🏅', test: () => checkWeek(3) }, { name: 'Week 4', icon: '🏅', test: () => checkWeek(4) },
      { name: '3-Day Streak', icon: '🔥', test: () => state.streak >= 3 }, { name: '7-Day Streak', icon: '🔥', test: () => state.streak >= 7 },
      { name: '500 XP', icon: '⚡', test: () => state.xp >= 500 },
      { name: 'Perfect Score', icon: '💎', test: () => Object.values(state.daysCompleted).some(d => d.score === d.total) },
      { name: 'Halfway', icon: '🎯', test: () => Object.keys(state.daysCompleted).length >= 15 },
      { name: 'Graduate', icon: '🎓', test: () => Object.keys(state.daysCompleted).length >= 30 },
    ];
    let html = '';
    badges.forEach(b => { const e = b.test(); html += `<div class="badge-card${e?' earned':' locked'}"><span class="badge-icon">${b.icon}</span><span class="badge-name">${b.name}</span></div>`; });
    $('#badges-grid').innerHTML = html;
  }

  function checkWeek(w) { return DAYS_DATA.filter(d => d.week === w).every(d => state.daysCompleted[d.day]); }
  function checkBadges() {
    const c = Object.keys(state.daysCompleted).length;
    if (c === 1 && !state.badges.includes('first_day')) { state.badges.push('first_day'); showToast('🌟 Badge: First Step!', 'badge'); }
    if (c >= 15 && !state.badges.includes('halfway')) { state.badges.push('halfway'); showToast('🎯 Badge: Halfway!', 'badge'); }
    if (state.streak >= 3 && !state.badges.includes('streak3')) { state.badges.push('streak3'); showToast('🔥 Badge: 3-Day Streak!', 'badge'); }
    if (state.xp >= 500 && !state.badges.includes('xp500')) { state.badges.push('xp500'); showToast('⚡ Badge: 500 XP!', 'badge'); }
  }

  function setupDashboardEvents() {
    $('#roadmap-grid').addEventListener('click', e => { const card = e.target.closest('.day-card'); if (!card) return; initLesson(parseInt(card.dataset.day)); });
    $$('.week-tab').forEach(t => { t.addEventListener('click', () => { $$('.week-tab').forEach(x => x.classList.remove('active')); t.classList.add('active'); renderRoadmap(t.dataset.week); }); });
    $$('.bottom-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.bottom-nav-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active');
        const v = btn.dataset.view;
        if (v === 'dashboard') { showScreen('dashboard-screen'); initDashboard(); }
        else if (v === 'progress') showProgressScreen();
        else if (v === 'report') showReportScreen();
      });
    });
  }

  // ========== LESSON ==========
  function initLesson(dayNum) {
    const dayData = DAYS_DATA.find(d => d.day === dayNum); if (!dayData) return;
    const isFinalDay = dayNum === 30;
    showScreen('lesson-screen');
    $('#lesson-day-label').textContent = `Day ${dayNum}`; $('#lesson-title-label').textContent = dayData.title;
    $('#lesson-xp-earned').textContent = '0 XP'; $('#lesson-progress-fill').style.width = '0%';

    const steps = ['objective','reading','comprehension','grammar','vocabulary','quiz','summary'];
    let currentStep = 0, lessonXP = 0;
    let scores = { comprehension:0, compTotal:0, grammar:0, gramTotal:0, quiz:0, quizTotal:0 };
    let answered = {};

    function renderStep() {
      const contentEl = $('#lesson-content');
      $('#lesson-progress-fill').style.width = `${((currentStep+1)/steps.length)*100}%`;
      let html = ''; const step = steps[currentStep];

      if (step === 'objective') {
        html = `<div class="objective-banner"><span class="obj-icon">🎯</span><div class="obj-text"><strong>Today's Goal:</strong> ${dayData.objective}</div></div>
          <div class="activity-section"><div class="activity-header"><div class="activity-icon reading">📅</div><div class="activity-header-text"><h3>Day ${dayNum}: ${dayData.title}</h3><p>Grammar: ${dayData.grammarFocus}</p></div></div>
          <button class="btn btn-primary" id="btn-start-lesson">Let's Begin →</button></div>`;
      } else if (step === 'reading') {
        html = `<div class="activity-section"><div class="activity-header"><div class="activity-icon reading">📖</div><div class="activity-header-text"><h3>Reading: ${dayData.reading.topic}</h3><p>Read carefully</p></div></div>
          <div class="reading-passage">${dayData.reading.text}</div><div class="activity-nav"><div></div><button class="btn btn-primary" id="btn-next-step">Continue →</button></div></div>`;
      } else if (step === 'comprehension') {
        scores.compTotal = dayData.comprehension.length;
        html = `<div class="activity-section"><div class="activity-header"><div class="activity-icon comprehension">🧠</div><div class="activity-header-text"><h3>Comprehension</h3><p>Answer questions about the reading</p></div></div>`;
        // Reading passage toggle panel
        html += `<div class="reading-passage-panel"><button class="reading-toggle-btn" id="btn-toggle-reading"><span>📖 Show Reading Passage</span><span class="toggle-icon">▼</span></button><div class="reading-toggle-content" id="reading-toggle-content"><div class="reading-passage">${dayData.reading.text}</div></div></div>`;
        dayData.comprehension.forEach((q, i) => { html += renderLQ(q, i, 'comp'); });
        html += `<div class="activity-nav"><div></div><button class="btn btn-primary" id="btn-next-step" disabled>Check & Continue →</button></div></div>`;
      } else if (step === 'grammar') {
        scores.gramTotal = dayData.grammar.exercises.length;
        html = `<div class="activity-section"><div class="activity-header"><div class="activity-icon grammar">✏️</div><div class="activity-header-text"><h3>Grammar: ${dayData.grammarFocus}</h3></div></div>
          <div class="grammar-box">${dayData.grammar.explanation}</div><h4 style="margin-bottom:16px;">Practice:</h4>`;
        dayData.grammar.exercises.forEach((q, i) => { html += renderEQ(q, i, 'gram'); });
        html += `<div class="activity-nav"><div></div><button class="btn btn-primary" id="btn-next-step" disabled>Check & Continue →</button></div></div>`;
      } else if (step === 'vocabulary') {
        html = `<div class="activity-section"><div class="activity-header"><div class="activity-icon vocab">💬</div><div class="activity-header-text"><h3>Vocabulary</h3></div></div><div class="vocab-cards">`;
        dayData.vocabulary.forEach(v => { html += `<div class="vocab-card"><div class="vocab-word">${v.word}</div><div class="vocab-meaning">${v.meaning}</div><div class="vocab-synonym">Synonym: ${v.synonym}</div><div class="vocab-example">"${v.example}"</div></div>`; });
        html += `</div><div class="activity-nav"><div></div><button class="btn btn-primary" id="btn-next-step">Continue to Quiz →</button></div></div>`;
      } else if (step === 'quiz') {
        scores.quizTotal = dayData.quiz.length;
        html = `<div class="activity-section"><div class="activity-header"><div class="activity-icon quiz">⚡</div><div class="activity-header-text"><h3>Quick Quiz</h3></div></div>`;
        dayData.quiz.forEach((q, i) => { html += renderEQ(q, i, 'quiz'); });
        html += `<div class="activity-nav"><div></div><button class="btn btn-primary" id="btn-next-step" disabled>See Results →</button></div></div>`;
      } else if (step === 'summary') {
        const ts = scores.comprehension+scores.grammar+scores.quiz, tp = scores.compTotal+scores.gramTotal+scores.quizTotal;
        const pct = tp > 0 ? Math.round((ts/tp)*100) : 0;
        lessonXP = 20 + Math.round(pct * 0.8);
        const r = pct >= 80 ? 'excellent' : pct >= 50 ? 'good' : 'needs-work';
        const msgs = { excellent:'Outstanding work!', good:'Strong improvement!', 'needs-work':'Good effort! Keep practicing.' };
        html = `<div class="score-summary"><div class="score-circle ${r}"><span class="score-value">${pct}%</span><span class="score-label">Score</span></div>
          <div class="score-message">${msgs[r]}</div><div class="score-breakdown">
            <div class="score-breakdown-item"><span>${scores.compTotal?Math.round((scores.comprehension/scores.compTotal)*100):0}%</span><span>Reading</span></div>
            <div class="score-breakdown-item"><span>${scores.gramTotal?Math.round((scores.grammar/scores.gramTotal)*100):0}%</span><span>Grammar</span></div>
            <div class="score-breakdown-item"><span>${scores.quizTotal?Math.round((scores.quiz/scores.quizTotal)*100):0}%</span><span>Quiz</span></div>
          </div><p style="color:var(--accent-5);font-weight:700;">+${lessonXP} XP earned!</p>
          <button class="btn btn-primary btn-lg" id="btn-finish-lesson">Complete Day ${dayNum} ✓</button>
          ${isFinalDay && !state.finalDone ? '<button class="btn btn-ghost" id="btn-go-final" style="margin-top:12px;">Take Final Assessment →</button>' : ''}</div>`;
      }
      contentEl.innerHTML = html;
      attachStepListeners(step);
      // Auto-scroll
      setTimeout(() => contentEl.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    }

    function renderLQ(q, idx, prefix) {
      let h = `<div class="question-block"><p class="question-text"><span class="question-number">${idx+1}.</span> ${q.q}</p>`;
      if (q.type === 'tf') {
        h += `<div class="tf-options"><button class="tf-btn" data-prefix="${prefix}" data-qi="${idx}" data-val="true">True</button><button class="tf-btn" data-prefix="${prefix}" data-qi="${idx}" data-val="false">False</button></div>`;
      } else {
        h += '<div class="options-list">';
        q.options.forEach((opt, oi) => { h += `<button class="option-btn" data-prefix="${prefix}" data-qi="${idx}" data-oi="${oi}"><span class="option-letter">${String.fromCharCode(65+oi)}</span>${opt}</button>`; });
        h += '</div>';
      }
      return h + `<div class="feedback-slot" id="fb-${prefix}-${idx}"></div></div>`;
    }

    function renderEQ(q, idx, prefix) {
      let h = `<div class="question-block"><p class="question-text"><span class="question-number">${idx+1}.</span> ${q.q}</p><div class="options-list">`;
      q.options.forEach((opt, oi) => { h += `<button class="option-btn" data-prefix="${prefix}" data-qi="${idx}" data-oi="${oi}"><span class="option-letter">${String.fromCharCode(65+oi)}</span>${opt}</button>`; });
      return h + `</div><div class="feedback-slot" id="fb-${prefix}-${idx}"></div></div>`;
    }

    function attachStepListeners(step) {
      const startBtn = $('#btn-start-lesson'); if (startBtn) startBtn.onclick = () => { currentStep++; renderStep(); };
      const nextBtn = $('#btn-next-step'); if (nextBtn) nextBtn.onclick = () => { currentStep++; renderStep(); };
      // Reading toggle
      const toggleBtn = $('#btn-toggle-reading');
      if (toggleBtn) toggleBtn.addEventListener('click', () => {
        const content = $('#reading-toggle-content'), isOpen = content.classList.contains('open');
        content.classList.toggle('open'); toggleBtn.classList.toggle('open');
        toggleBtn.querySelector('span:first-child').textContent = isOpen ? '📖 Show Reading Passage' : '📖 Hide Reading Passage';
      });
      if (step === 'comprehension') attachQListeners('comp', dayData.comprehension, scores, 'comprehension');
      else if (step === 'grammar') attachQListeners('gram', dayData.grammar.exercises, scores, 'grammar');
      else if (step === 'quiz') attachQListeners('quiz', dayData.quiz, scores, 'quiz');
      const finBtn = $('#btn-finish-lesson');
      if (finBtn) finBtn.onclick = () => {
        const ts = scores.comprehension+scores.grammar+scores.quiz, tp = scores.compTotal+scores.gramTotal+scores.quizTotal;
        state.daysCompleted[dayNum] = { score:ts, total:tp, xp:lessonXP, readingScore:scores.comprehension, readingTotal:scores.compTotal, grammarScore:scores.grammar, grammarTotal:scores.gramTotal, quizScore:scores.quiz, quizTotal:scores.quizTotal, timestamp:Date.now() };
        state.xp += lessonXP; checkBadges(); saveState();
        showToast(`+${lessonXP} XP! Day ${dayNum} complete.`, 'xp'); initDashboard(); showScreen('dashboard-screen');
      };
      const goFinal = $('#btn-go-final');
      if (goFinal) goFinal.onclick = () => { initFinalTest(); showScreen('final-test-screen'); };
    }

    function attachQListeners(prefix, questions, scores, scoreKey) {
      const total = questions.length; let count = 0;
      $$(`[data-prefix="${prefix}"].option-btn`).forEach(btn => {
        btn.addEventListener('click', () => {
          const qi = parseInt(btn.dataset.qi), oi = parseInt(btn.dataset.oi);
          if (answered[`${prefix}-${qi}`]) return; answered[`${prefix}-${qi}`] = true;
          const q = questions[qi], correct = oi === q.answer; if (correct) scores[scoreKey]++;
          $$(`[data-prefix="${prefix}"][data-qi="${qi}"]`).forEach(b => {
            b.classList.add('disabled');
            if (parseInt(b.dataset.oi) === q.answer) b.classList.add('correct');
            else if (parseInt(b.dataset.oi) === oi && !correct) b.classList.add('wrong');
          });
          const fb = $(`#fb-${prefix}-${qi}`); if (fb) fb.innerHTML = buildFeedbackHTML(correct, q, q.options[oi]);
          count++; if (count >= total) { const nb = $('#btn-next-step'); if (nb) nb.disabled = false; }
        });
      });
      $$(`[data-prefix="${prefix}"].tf-btn`).forEach(btn => {
        btn.addEventListener('click', () => {
          const qi = parseInt(btn.dataset.qi), val = btn.dataset.val;
          if (answered[`${prefix}-${qi}`]) return; answered[`${prefix}-${qi}`] = true;
          const q = questions[qi], correct = val === q.answer; if (correct) scores[scoreKey]++;
          $$(`[data-prefix="${prefix}"][data-qi="${qi}"].tf-btn`).forEach(b => {
            if (b.dataset.val === q.answer) b.classList.add('correct');
            else if (b === btn && !correct) b.classList.add('wrong');
          });
          const fb = $(`#fb-${prefix}-${qi}`); const cLabel = q.answer.charAt(0).toUpperCase() + q.answer.slice(1);
          if (fb) fb.innerHTML = buildFeedbackHTML(correct, q, val, cLabel);
          count++; if (count >= total) { const nb = $('#btn-next-step'); if (nb) nb.disabled = false; }
        });
      });
    }

    $('#btn-back-dashboard').onclick = () => { initDashboard(); showScreen('dashboard-screen'); };
    renderStep();
  }

  // ========== PROGRESS & REPORT ==========
  function showProgressScreen() {
    showScreen('progress-screen');
    const entries = Object.entries(state.daysCompleted).sort((a,b) => parseInt(a[0]) - parseInt(b[0]));
    let rP=[],gP=[],qP=[];
    entries.forEach(([_,d]) => { if(d.readingTotal) rP.push(Math.round((d.readingScore/d.readingTotal)*100)); if(d.grammarTotal) gP.push(Math.round((d.grammarScore/d.grammarTotal)*100)); if(d.quizTotal) qP.push(Math.round((d.quizScore/d.quizTotal)*100)); });
    const avg = a => a.length ? Math.round(a.reduce((s,v)=>s+v,0)/a.length) : 0;
    let html = `<div class="skills-grid" style="margin-bottom:20px;padding:24px;">
      <div class="skill-card"><h4>📖 Reading</h4><div class="skill-bar"><div class="skill-bar-fill reading" style="width:${avg(rP)}%"></div></div><span class="skill-percentage">${avg(rP)}%</span></div>
      <div class="skill-card"><h4>✏️ Grammar</h4><div class="skill-bar"><div class="skill-bar-fill grammar" style="width:${avg(gP)}%"></div></div><span class="skill-percentage">${avg(gP)}%</span></div>
      <div class="skill-card"><h4>💬 Quiz</h4><div class="skill-bar"><div class="skill-bar-fill vocabulary" style="width:${avg(qP)}%"></div></div><span class="skill-percentage">${avg(qP)}%</span></div>
      <div class="skill-card"><h4>🎯 Overall</h4><div class="skill-bar"><div class="skill-bar-fill comprehension" style="width:${calcAvgAccuracy()}%"></div></div><span class="skill-percentage">${calcAvgAccuracy()}%</span></div></div>`;
    if (entries.length) {
      html += '<div class="progress-chart-card" style="margin:0 24px 20px;"><h3>Daily Scores</h3><div class="mini-chart">';
      entries.forEach(([day,d]) => { const p = Math.round((d.score/d.total)*100); html += `<div class="mini-chart-bar" style="height:${Math.max(4,p)}%" data-value="Day ${day}: ${p}%"></div>`; });
      html += '</div></div>';
    }
    $('#progress-content').innerHTML = html;
  }

  function showReportScreen() {
    showScreen('report-screen');
    const cc = Object.keys(state.daysCompleted).length, level = LEVELS[globalState.selectedLevel];
    let html = `<div class="report-card" style="margin:24px;"><div style="font-size:3rem;margin-bottom:12px;">📋</div><h2>Progress Report</h2><p>Student: <strong>${globalState.studentName}</strong></p><p style="font-size:0.8rem;color:var(--text-muted);">Level: ${level?level.cefr+' '+level.label:'N/A'} | ${cc}/30 days | ${state.xp} XP</p></div>`;
    if (state.baselineDone) {
      html += `<div class="report-card" style="margin:0 24px 20px;"><h3>Baseline Scores</h3><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:12px;">
        <div style="text-align:center;"><div style="font-size:1.5rem;font-weight:800;">${state.baselineScores.reading}%</div><div style="font-size:0.75rem;color:var(--text-muted);">Reading</div></div>
        <div style="text-align:center;"><div style="font-size:1.5rem;font-weight:800;">${state.baselineScores.grammar}%</div><div style="font-size:0.75rem;color:var(--text-muted);">Grammar</div></div>
        <div style="text-align:center;"><div style="font-size:1.5rem;font-weight:800;">${state.baselineScores.vocabulary}%</div><div style="font-size:0.75rem;color:var(--text-muted);">Vocabulary</div></div></div>`;
      if (state.finalDone) {
        const imp = state.finalScores.total - state.baselineScores.total;
        html += `<div style="margin-top:24px;"><h3>Final vs Baseline</h3><div class="report-comparison"><div class="report-score-box"><span class="score-big before">${state.baselineScores.total}%</span><span>Before</span></div><span class="report-arrow">→</span><div class="report-score-box"><span class="score-big after">${state.finalScores.total}%</span><span>After</span></div></div><div class="improvement-tag">+${imp > 0 ? imp : 0}% Improvement</div></div>`;
      }
      html += '</div>';
    }
    html += `<div style="text-align:center;margin:20px;"><button class="btn btn-secondary" onclick="window.print();">🖨️ Print Report</button></div>`;
    $('#report-content').innerHTML = html;
  }

  // ========== BACK BUTTONS ==========
  $('#btn-back-from-progress').addEventListener('click', () => { showScreen('dashboard-screen'); initDashboard(); $$('.bottom-nav-btn').forEach(b => b.classList.remove('active')); $$('.bottom-nav-btn')[0].classList.add('active'); });
  $('#btn-back-from-report').addEventListener('click', () => { showScreen('dashboard-screen'); initDashboard(); $$('.bottom-nav-btn').forEach(b => b.classList.remove('active')); $$('.bottom-nav-btn')[0].classList.add('active'); });
  $('#modal-overlay').addEventListener('click', e => { if (e.target === $('#modal-overlay')) hideModal(); });
  $('#btn-back-from-baseline').addEventListener('click', () => { showScreen('level-screen'); renderLevelCards(globalState.selectedStage); });
  function goToChangeLevel() { showScreen('stage-screen'); }
  $('#btn-change-level-dash').addEventListener('click', goToChangeLevel);
  $('#nav-level-badge').addEventListener('click', goToChangeLevel);
  $('#btn-logout').addEventListener('click', () => { if (confirm('Are you sure you want to log out?')) logout(); });

  // ========== INIT ==========
  async function init() {
    initAuth(); initWelcome(); initStageSelection(); initLevelSelection();
    const session = getSession();
    if (session) {
      const restored = await restoreFromServer(session);
      if (restored) { enterApp(); return; }
    }
    showScreen('login-screen');
  }

  init();
})();
