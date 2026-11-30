'use strict';

const TOTAL_QUESTIONS = 132;
const ACCEPTED_PASSWORDS = ['Myfriendsare10', 'ceoveride'];
const STORAGE_SETTINGS = 'phy_board_settings_js_v1';
const STORAGE_SHEET = 'phy_board_sheet_js_v1';
const STORAGE_COMPLETED = 'phy_board_completed_js_v1';

const pad2 = (n) => String(n).padStart(2, '0');
const range = (start, end) => Array.from({ length: end - start + 1 }, (_, i) => start + i);

const makeSheet = (sheetNumber, part, partLabel, ref, title, questionNumbers, height) => ({
  sheetNumber,
  imageUrl: `./questions_${pad2(sheetNumber)}.png`,
  part,
  partLabel,
  ref,
  title,
  questionNumbers,
  height,
  isLong: height >= 800,
});

const QUESTION_SHEETS = [
  makeSheet(1, 'Part A', 'In-text questions', '12.1 Q1', 'Electric circuit', [1], 344),
  makeSheet(2, 'Part A', 'In-text questions', '12.1 Q2', 'Unit of current', [2], 344),
  makeSheet(3, 'Part A', 'In-text questions', '12.1 Q3', 'Electrons in one coulomb', range(3, 4), 574),
  makeSheet(4, 'Part A', 'In-text questions', '12.2 Q1', 'Maintaining a potential difference', [5], 344),
  makeSheet(5, 'Part A', 'In-text questions', '12.2 Q2', 'Meaning of 1 volt', [6], 344),
  makeSheet(6, 'Part A', 'In-text questions', '12.2 Q3', 'Energy given by a 6 V battery', range(7, 8), 574),
  makeSheet(7, 'Part A', 'In-text questions', '12.5 Q1', 'Factors affecting resistance', [9], 344),
  makeSheet(8, 'Part A', 'In-text questions', '12.5 Q2', 'Thick wire or thin wire', [10], 344),
  makeSheet(9, 'Part A', 'In-text questions', '12.5 Q3', 'Halving the potential difference', [11], 378),
  makeSheet(10, 'Part A', 'In-text questions', '12.5 Q4', 'Alloys in heating devices', [12], 344),
  makeSheet(11, 'Part A', 'In-text questions', '12.5 Q5', 'Using the table of resistivity', range(13, 14), 574),
  makeSheet(12, 'Part A', 'In-text questions', '12.6.1 Q1', 'Battery of three cells', [15], 344),
  makeSheet(13, 'Part A', 'In-text questions', '12.6.1 Q2', 'Three resistors in series', range(16, 20), 1094),
  makeSheet(14, 'Part A', 'In-text questions', '12.6.2 Q1', 'Judging parallel resistance', range(21, 22), 506),
  makeSheet(15, 'Part A', 'In-text questions', '12.6.2 Q2', 'Lamp, toaster, water filter and iron', range(23, 25), 736),
  makeSheet(16, 'Part A', 'In-text questions', '12.6.2 Q3', 'Advantage of parallel connection', [26], 344),
  makeSheet(17, 'Part A', 'In-text questions', '12.6.2 Q4', 'Making 4 ohm and 1 ohm from 2, 3 and 6 ohm', range(27, 29), 668),
  makeSheet(18, 'Part A', 'In-text questions', '12.6.2 Q5', 'Highest and lowest resistance', range(30, 31), 540),
  makeSheet(19, 'Part A', 'In-text questions', '12.7 Q1', 'Heater cord and element', [32], 376),
  makeSheet(20, 'Part A', 'In-text questions', '12.7 Q2', 'Heat from 96000 C through 50 V', range(33, 34), 574),
  makeSheet(21, 'Part A', 'In-text questions', '12.7 Q3', 'Heat in an electric iron', range(35, 36), 574),
  makeSheet(22, 'Part A', 'In-text questions', '12.8 Q1', 'Rate of delivery of energy', [37], 344),
  makeSheet(23, 'Part A', 'In-text questions', '12.8 Q2', 'Electric motor', range(38, 40), 702),
  makeSheet(24, 'Part B', 'Chapter exercises', 'Exercise 1', 'Wire cut into four equal parts', range(41, 43), 736),
  makeSheet(25, 'Part C', 'Extension questions (beyond the book)', 'Extension 1', 'Wire cut in the ratio 2 : 3', range(44, 46), 736),
  makeSheet(26, 'Part B', 'Chapter exercises', 'Exercise 2', 'Which is not a power?', range(47, 50), 830),
  makeSheet(27, 'Part B', 'Chapter exercises', 'Exercise 3', 'Bulb used on a lower voltage', range(51, 54), 898),
  makeSheet(28, 'Part B', 'Chapter exercises', 'Exercise 4', 'Heat in series and in parallel', range(55, 57), 736),
  makeSheet(29, 'Part B', 'Chapter exercises', 'Exercise 5', 'Ammeter and voltmeter connections', range(58, 60), 700),
  makeSheet(30, 'Part B', 'Chapter exercises', 'Exercise 6', 'Length of a copper wire', range(61, 65), 1060),
  makeSheet(31, 'Part B', 'Chapter exercises', 'Exercise 7', 'Graph of V against I', range(66, 70), 1060),
  makeSheet(32, 'Part B', 'Chapter exercises', 'Exercise 8', 'Unknown resistor in milliampere', range(71, 73), 702),
  makeSheet(33, 'Part B', 'Chapter exercises', 'Exercise 9', 'Resistors in series with a battery', range(74, 76), 736),
  makeSheet(34, 'Part B', 'Chapter exercises', 'Exercise 10', 'Resistors in parallel to carry a current', range(77, 79), 736),
  makeSheet(35, 'Part B', 'Chapter exercises', 'Exercise 11', 'Three equal resistors, two required totals', range(80, 83), 864),
  makeSheet(36, 'Part B', 'Chapter exercises', 'Exercise 12', 'Lamps in parallel on a supply line', range(84, 87), 898),
  makeSheet(37, 'Part B', 'Chapter exercises', 'Exercise 13', 'Oven hot plate with two coils', range(88, 91), 898),
  makeSheet(38, 'Part B', 'Chapter exercises', 'Exercise 14', 'Power in a resistor in two circuits', range(92, 96), 1060),
  makeSheet(39, 'Part B', 'Chapter exercises', 'Exercise 15', 'Two lamps in parallel', range(97, 99), 736),
  makeSheet(40, 'Part B', 'Chapter exercises', 'Exercise 16', 'Which uses more energy?', range(100, 104), 1026),
  makeSheet(41, 'Part B', 'Chapter exercises', 'Exercise 17', 'Rate of heat in a heater', range(105, 107), 702),
  makeSheet(42, 'Part B', 'Chapter exercises', 'Exercise 18(a)', 'Tungsten for lamp filaments', [108], 344),
  makeSheet(43, 'Part B', 'Chapter exercises', 'Exercise 18(b)', 'Alloys in toasters and irons', [109], 378),
  makeSheet(44, 'Part B', 'Chapter exercises', 'Exercise 18(c)', 'Series arrangement at home', [110], 344),
  makeSheet(45, 'Part B', 'Chapter exercises', 'Exercise 18(d)', 'Resistance and area of cross-section', [111], 344),
  makeSheet(46, 'Part B', 'Chapter exercises', 'Exercise 18(e)', 'Copper and aluminium for transmission', [112], 344),
  makeSheet(47, 'Part C', 'Extension questions (beyond the book)', 'Extension 2', 'Current in milliampere for nanoseconds', range(113, 117), 1128),
  makeSheet(48, 'Part C', 'Extension questions (beyond the book)', 'Extension 3', 'Work and charge with microcoulomb, millivolt and microjoule', range(118, 122), 1094),
  makeSheet(49, 'Part C', 'Extension questions (beyond the book)', 'Extension 4', "Ohm's law with kilo-ohm and milliampere", range(123, 127), 1026),
  makeSheet(50, 'Part C', 'Extension questions (beyond the book)', 'Extension 5', 'Resistor in millivolt and milliampere', range(128, 132), 1060),
];

// Fallback map matching /answers.txt; live fetch('./answers.txt') also updates this on load.
const ANSWERS = {
  1: 'A', 2: 'C', 3: 'C', 4: 'A', 5: 'B', 6: 'C', 7: 'D', 8: 'A', 9: 'C', 10: 'C',
  11: 'D', 12: 'A', 13: 'D', 14: 'B', 15: 'C', 16: 'B', 17: 'D', 18: 'A', 19: 'A', 20: 'A',
  21: 'C', 22: 'D', 23: 'C', 24: 'D', 25: 'C', 26: 'B', 27: 'D', 28: 'B', 29: 'D', 30: 'A',
  31: 'D', 32: 'C', 33: 'B', 34: 'A', 35: 'A', 36: 'B', 37: 'C', 38: 'C', 39: 'C', 40: 'A',
  41: 'D', 42: 'D', 43: 'A', 44: 'D', 45: 'D', 46: 'A', 47: 'A', 48: 'A', 49: 'A', 50: 'A',
  51: 'D', 52: 'D', 53: 'D', 54: 'A', 55: 'B', 56: 'A', 57: 'C', 58: 'A', 59: 'B', 60: 'C',
  61: 'A', 62: 'B', 63: 'B', 64: 'A', 65: 'C', 66: 'D', 67: 'D', 68: 'A', 69: 'D', 70: 'C',
  71: 'C', 72: 'A', 73: 'A', 74: 'B', 75: 'C', 76: 'D', 77: 'A', 78: 'A', 79: 'D', 80: 'A',
  81: 'B', 82: 'C', 83: 'A', 84: 'C', 85: 'A', 86: 'D', 87: 'D', 88: 'D', 89: 'B', 90: 'C',
  91: 'A', 92: 'D', 93: 'D', 94: 'B', 95: 'A', 96: 'A', 97: 'C', 98: 'A', 99: 'B', 100: 'D',
  101: 'A', 102: 'B', 103: 'A', 104: 'C', 105: 'B', 106: 'B', 107: 'A', 108: 'C', 109: 'D', 110: 'C',
  111: 'C', 112: 'C', 113: 'A', 114: 'B', 115: 'D', 116: 'B', 117: 'B', 118: 'A', 119: 'C', 120: 'B',
  121: 'B', 122: 'D', 123: 'D', 124: 'A', 125: 'C', 126: 'D', 127: 'D', 128: 'B', 129: 'D', 130: 'B',
  131: 'A', 132: 'D',
};

function toHHMM(date) {
  return `${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}

function defaultSettings() {
  const now = new Date();
  const end = new Date(now.getTime() + 3 * 60 * 60 * 1000);
  return {
    autoForward: true,
    standardMinutes: 3.5,
    longMinutes: 4.5,
    startTime: toHHMM(now),
    endTime: toHHMM(end),
    endTimeAutoLock: true,
    lockSlideNavToAdmin: false,
  };
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_SETTINGS);
    return raw ? { ...defaultSettings(), ...JSON.parse(raw) } : defaultSettings();
  } catch {
    return defaultSettings();
  }
}

function loadSheetNum() {
  try {
    const n = Number(localStorage.getItem(STORAGE_SHEET));
    return n >= 1 && n <= QUESTION_SHEETS.length ? n : 1;
  } catch {
    return 1;
  }
}

function loadCompleted() {
  try {
    const raw = localStorage.getItem(STORAGE_COMPLETED);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function parseMinutes(hhmm) {
  const [hStr, mStr] = String(hhmm).split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
}

function formatTime12(hhmm) {
  const [hStr, mStr] = String(hhmm).split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${pad2(m)} ${period}`;
}

function formatCountdown(secs) {
  const s = Math.max(0, Math.ceil(secs));
  return `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`;
}

function clampMinutes(val) {
  if (Number.isNaN(val)) return 0.5;
  return Math.min(30, Math.max(0.5, Math.round(val * 2) / 2));
}

const state = {
  settings: loadSettings(),
  currentSheetNum: loadSheetNum(),
  completedSheets: loadCompleted(),
  now: new Date(),
  viewMode: 'questions',
  answersUnlocked: false,
  adminUnlocked: false,
  manualLockActive: false,
  bypassedEndTime: null,
  isPaused: false,
  remainingSeconds: 210,
  questionZoom: 100,
  answersTab: 'by-sheet',
  answersZoom: 110,
  previewSheet: null,
  previewZoom: 120,
  showSettings: false,
  showJumpGrid: false,
  pendingAuth: null,
};

const els = {
  headerMeta: document.getElementById('header-slide-meta'),
  metaSheet: document.getElementById('meta-sheet'),
  metaPart: document.getElementById('meta-part'),
  metaTitle: document.getElementById('meta-title'),
  liveTime: document.getElementById('live-time'),
  startTimeDisplay: document.getElementById('start-time-display'),
  endTimeDisplay: document.getElementById('end-time-display'),
  btnAdmin: document.getElementById('btn-admin'),
  labelAdmin: document.getElementById('label-admin'),
  btnSettings: document.getElementById('btn-settings'),
  btnFullscreen: document.getElementById('btn-fullscreen'),
  iconFsEnter: document.getElementById('icon-fs-enter'),
  iconFsExit: document.getElementById('icon-fs-exit'),
  questionsView: document.getElementById('questions-view'),
  questionStage: document.getElementById('question-stage'),
  questionZoomBar: document.getElementById('question-zoom-bar'),
  btnQZoomOut: document.getElementById('btn-q-zoom-out'),
  btnQZoomReset: document.getElementById('btn-q-zoom-reset'),
  btnQZoomIn: document.getElementById('btn-q-zoom-in'),
  questionImg: document.getElementById('question-img'),
  questionImgError: document.getElementById('question-img-error'),
  imgErrorTitle: document.getElementById('img-error-title'),
  imgErrorSub: document.getElementById('img-error-sub'),
  btnRetryImg: document.getElementById('btn-retry-img'),
  btnPrev: document.getElementById('btn-prev'),
  btnNext: document.getElementById('btn-next'),
  labelNext: document.getElementById('label-next'),
  iconNextArrow: document.getElementById('icon-next-arrow'),
  iconNextLock: document.getElementById('icon-next-lock'),
  timerRing: document.getElementById('timer-ring'),
  timerText: document.getElementById('timer-text'),
  dockSheetTitle: document.getElementById('dock-sheet-title'),
  dockSheetSub: document.getElementById('dock-sheet-sub'),
  btnPause: document.getElementById('btn-pause'),
  iconPause: document.getElementById('icon-pause'),
  iconPlay: document.getElementById('icon-play'),
  btnJumpGrid: document.getElementById('btn-jump-grid'),
  progressStrip: document.getElementById('progress-strip'),
  answersView: document.getElementById('answers-view'),
  btnBackQuestions: document.getElementById('btn-back-questions'),
  tabBySheet: document.getElementById('tab-by-sheet'),
  tabFullKey: document.getElementById('tab-full-key'),
  btnAnsZoomOut: document.getElementById('btn-ans-zoom-out'),
  ansZoomReadout: document.getElementById('ans-zoom-readout'),
  btnAnsZoomIn: document.getElementById('btn-ans-zoom-in'),
  btnAnsZoomReset: document.getElementById('btn-ans-zoom-reset'),
  btnRelockAnswers: document.getElementById('btn-relock-answers'),
  answersZoomCanvas: document.getElementById('answers-zoom-canvas'),
  previewModal: document.getElementById('preview-modal'),
  previewMeta: document.getElementById('preview-meta'),
  previewTitle: document.getElementById('preview-title'),
  btnPrevZoomOut: document.getElementById('btn-prev-zoom-out'),
  prevZoomReadout: document.getElementById('prev-zoom-readout'),
  btnPrevZoomIn: document.getElementById('btn-prev-zoom-in'),
  btnClosePreview: document.getElementById('btn-close-preview'),
  previewImg: document.getElementById('preview-img'),
  previewAnswersBar: document.getElementById('preview-answers-bar'),
  jumpModal: document.getElementById('jump-modal'),
  jumpGridBody: document.getElementById('jump-grid-body'),
  btnJumpOpenAnswers: document.getElementById('btn-jump-open-answers'),
  btnCloseJump: document.getElementById('btn-close-jump'),
  settingsModal: document.getElementById('settings-modal'),
  btnCloseSettings: document.getElementById('btn-close-settings'),
  toggleAutoForward: document.getElementById('toggle-autoforward'),
  btnStdMinus: document.getElementById('btn-std-minus'),
  valStdMin: document.getElementById('val-std-min'),
  btnStdPlus: document.getElementById('btn-std-plus'),
  btnLongMinus: document.getElementById('btn-long-minus'),
  valLongMin: document.getElementById('val-long-min'),
  btnLongPlus: document.getElementById('btn-long-plus'),
  toggleEndLock: document.getElementById('toggle-endlock'),
  inputStartTime: document.getElementById('input-start-time'),
  inputEndTime: document.getElementById('input-end-time'),
  toggleNavLock: document.getElementById('toggle-navlock'),
  btnRestartTest: document.getElementById('btn-restart-test'),
  btnLockNow: document.getElementById('btn-lock-now'),
  btnSettingsDone: document.getElementById('btn-settings-done'),
  passwordModal: document.getElementById('password-modal'),
  pwTitle: document.getElementById('pw-title'),
  pwDesc: document.getElementById('pw-desc'),
  btnClosePw: document.getElementById('btn-close-pw'),
  btnCancelPw: document.getElementById('btn-cancel-pw'),
  pwForm: document.getElementById('pw-form'),
  pwInput: document.getElementById('pw-input'),
  btnTogglePwVis: document.getElementById('btn-toggle-pw-vis'),
  pwError: document.getElementById('pw-error'),
  pwKeepUnlocked: document.getElementById('pw-keep-unlocked'),
};

function currentSheet() {
  return QUESTION_SHEETS[state.currentSheetNum - 1] || QUESTION_SHEETS[0];
}

function durationForSheet(sheet) {
  const mins = sheet.isLong ? state.settings.longMinutes : state.settings.standardMinutes;
  return Math.max(10, Math.round(mins * 60));
}

function isEndTimeReached() {
  if (!state.settings.endTimeAutoLock) return false;
  if (state.bypassedEndTime === state.settings.endTime) return false;
  const nowMin = state.now.getHours() * 60 + state.now.getMinutes();
  const startMin = parseMinutes(state.settings.startTime);
  const endMin = parseMinutes(state.settings.endTime);
  if (endMin >= startMin) return nowMin >= endMin;
  return nowMin >= endMin && nowMin < startMin;
}

function isBoardLocked() {
  return state.manualLockActive || isEndTimeReached();
}

function saveSettings() {
  try {
    localStorage.setItem(STORAGE_SETTINGS, JSON.stringify(state.settings));
  } catch {
    // ignore
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_SHEET, String(state.currentSheetNum));
    localStorage.setItem(STORAGE_COMPLETED, JSON.stringify(state.completedSheets));
  } catch {
    // ignore
  }
}

function goToSheet(num) {
  const clamped = Math.min(QUESTION_SHEETS.length, Math.max(1, num));
  state.currentSheetNum = clamped;
  state.questionZoom = 100;
  state.remainingSeconds = durationForSheet(currentSheet());
  saveProgress();
  renderAll();
}

function handleNext(bypassNavLock = false) {
  if (state.settings.lockSlideNavToAdmin && !state.adminUnlocked && !bypassNavLock) {
    requestAuth('unlock-nav-next');
    return;
  }
  state.completedSheets[state.currentSheetNum] = true;
  saveProgress();

  if (state.currentSheetNum < QUESTION_SHEETS.length) {
    goToSheet(state.currentSheetNum + 1);
  } else if (state.answersUnlocked) {
    state.viewMode = 'answers';
    renderAll();
  } else {
    requestAuth('unlock-answers');
  }
}

function handlePrev(bypassNavLock = false) {
  if (state.settings.lockSlideNavToAdmin && !state.adminUnlocked && !bypassNavLock) {
    requestAuth('unlock-nav-prev');
    return;
  }
  if (state.currentSheetNum > 1) {
    goToSheet(state.currentSheetNum - 1);
  }
}

function requestAuth(action) {
  if (state.adminUnlocked && action !== 'unlock-admin') {
    executeAction(action);
    return;
  }
  state.pendingAuth = action;
  els.pwInput.value = '';
  els.pwInput.type = 'password';
  els.btnTogglePwVis.textContent = 'Show';
  els.pwError.classList.add('hidden');
  renderPasswordModal();
  setTimeout(() => els.pwInput.focus(), 30);
}

function executeAction(action) {
  switch (action) {
    case 'open-settings':
      state.showSettings = true;
      break;
    case 'unlock-answers':
      state.answersUnlocked = true;
      state.viewMode = 'answers';
      break;
    case 'toggle-pause':
      state.isPaused = !state.isPaused;
      break;
    case 'open-jump-grid':
      state.showJumpGrid = true;
      break;
    case 'unlock-nav-prev':
      handlePrev(true);
      return;
    case 'unlock-nav-next':
      handleNext(true);
      return;
    case 'unlock-admin':
      state.adminUnlocked = true;
      break;
    default:
      break;
  }
  renderAll();
}

function renderClockBar() {
  els.liveTime.textContent = state.now.toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  });
  els.startTimeDisplay.textContent = formatTime12(state.settings.startTime);
  els.endTimeDisplay.textContent = formatTime12(state.settings.endTime);
  els.endTimeDisplay.classList.toggle('muted', !state.settings.endTimeAutoLock);
}

function renderTimer() {
  const sheet = currentSheet();
  const total = durationForSheet(sheet);
  const circumference = 2 * Math.PI * 27;
  const progress = Math.min(1, Math.max(0, state.remainingSeconds / total));
  const offset = circumference * (1 - progress);
  const isWarning = state.settings.autoForward && state.remainingSeconds <= 30 && state.remainingSeconds > 0;

  els.timerRing.setAttribute('stroke-dasharray', String(circumference));
  els.timerRing.setAttribute(
    'stroke-dashoffset',
    String(state.settings.autoForward ? offset : 0)
  );

  els.timerRing.classList.remove('warning', 'paused', 'manual');
  els.timerText.parentElement.classList.remove('warning');

  if (!state.settings.autoForward) {
    els.timerRing.classList.add('manual');
    els.timerText.textContent = 'Manual';
  } else if (state.isPaused) {
    els.timerRing.classList.add('paused');
    els.timerText.textContent = formatCountdown(state.remainingSeconds);
  } else {
    if (isWarning) {
      els.timerRing.classList.add('warning');
      els.timerText.parentElement.classList.add('warning');
    }
    els.timerText.textContent = formatCountdown(state.remainingSeconds);
  }

  els.btnPause.classList.toggle('hidden', !state.settings.autoForward);
  els.iconPause.classList.toggle('hidden', state.isPaused);
  els.iconPlay.classList.toggle('hidden', !state.isPaused);
}

function renderProgressStrip() {
  const sheet = currentSheet();
  const total = durationForSheet(sheet);
  const circ = 2 * Math.PI * 5.5;
  const fragment = document.createDocumentFragment();

  for (const s of QUESTION_SHEETS) {
    const isCurrent = s.sheetNumber === state.currentSheetNum;
    const isDone = Boolean(state.completedSheets[s.sheetNumber]);
    const pct = isCurrent
      ? Math.max(0, Math.min(1, 1 - state.remainingSeconds / total))
      : isDone
        ? 1
        : 0;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `strip-item${isCurrent ? ' current' : ''}`;
    btn.title = `Sheet ${s.sheetNumber}: ${s.title}`;
    btn.addEventListener('click', () => {
      if (state.adminUnlocked) {
        goToSheet(s.sheetNumber);
      } else {
        requestAuth('open-jump-grid');
      }
    });

    const strokeColor = isDone && !isCurrent ? '#059669' : '#0284c7';
    const progressCircle =
      pct > 0
        ? `<circle cx="8" cy="8" r="5.5" fill="none" stroke-width="2.2" stroke-linecap="round" stroke="${strokeColor}" stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - pct)}"></circle>`
        : '';

    btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 16 16" class="strip-svg"><circle cx="8" cy="8" r="5.5" fill="none" stroke-width="2.2" stroke="#e2e8f0"></circle>${progressCircle}</svg>`;
    fragment.appendChild(btn);
  }

  els.progressStrip.replaceChildren(fragment);
}

function renderQuestionsView() {
  const sheet = currentSheet();
  const completedCount = Object.values(state.completedSheets).filter(Boolean).length;

  els.metaSheet.textContent = `Sheet ${pad2(sheet.sheetNumber)}/50`;
  els.metaPart.textContent = sheet.part;
  els.metaTitle.textContent = sheet.title;

  const isZoomed = state.questionZoom > 100;
  els.questionStage.classList.toggle('zoomed', isZoomed);
  els.questionImg.className = `question-img ${isZoomed ? 'zoomed' : 'fit'}`;
  els.questionImg.style.width = isZoomed ? `${state.questionZoom}%` : '';

  if (els.questionImg.getAttribute('src') !== sheet.imageUrl) {
    els.questionImg.classList.remove('hidden');
    els.questionImgError.classList.add('hidden');
    els.questionImg.src = sheet.imageUrl;
    els.questionImg.alt = `Question Sheet ${sheet.sheetNumber}: ${sheet.title}`;
  }

  els.btnQZoomOut.disabled = state.questionZoom <= 100;
  els.btnQZoomIn.disabled = state.questionZoom >= 225;
  els.btnQZoomReset.textContent = state.questionZoom === 100 ? 'Fit' : `${state.questionZoom}%`;

  els.btnPrev.disabled = state.currentSheetNum === 1;
  const isLast = state.currentSheetNum === QUESTION_SHEETS.length;
  els.labelNext.textContent = isLast ? 'Answers' : 'Next';
  els.btnNext.classList.toggle('btn-emerald', isLast);
  els.btnNext.classList.toggle('btn-primary', !isLast);
  els.iconNextArrow.classList.toggle('hidden', isLast);
  els.iconNextLock.classList.toggle('hidden', !isLast);

  els.dockSheetTitle.textContent = `Question Sheet ${sheet.sheetNumber} / 50`;
  const durLabel = state.settings.autoForward
    ? `${sheet.isLong ? state.settings.longMinutes : state.settings.standardMinutes} min ${sheet.isLong ? '(long sheet)' : '(standard)'}`
    : 'Auto-forward off';
  els.dockSheetSub.textContent = `${durLabel} · ${completedCount}/50 done`;

  renderTimer();
  renderProgressStrip();
}

function renderAnswersView() {
  els.tabBySheet.classList.toggle('active', state.answersTab === 'by-sheet');
  els.tabFullKey.classList.toggle('active', state.answersTab === 'full-key');
  els.ansZoomReadout.textContent = `${state.answersZoom}%`;
  els.btnAnsZoomOut.disabled = state.answersZoom <= 80;
  els.btnAnsZoomIn.disabled = state.answersZoom >= 240;

  const scale = state.answersZoom / 100;
  els.answersZoomCanvas.style.transform = `scale(${scale})`;
  els.answersZoomCanvas.style.width = `${100 / scale}%`;

  if (state.answersTab === 'by-sheet') {
    const grid = document.createElement('div');
    grid.className = 'answers-grid-cards';

    for (const sheet of QUESTION_SHEETS) {
      const card = document.createElement('div');
      card.className = 'ans-card';

      const top = document.createElement('div');
      const meta = document.createElement('div');
      meta.className = 'ans-card-meta';
      meta.innerHTML = `<span>Sheet ${pad2(sheet.sheetNumber)} · ${sheet.part} · ${sheet.ref}</span>`;

      const viewBtn = document.createElement('button');
      viewBtn.type = 'button';
      viewBtn.className = 'link-btn';
      viewBtn.textContent = 'View Sheet';
      viewBtn.addEventListener('click', () => {
        state.previewSheet = sheet;
        state.previewZoom = 120;
        renderPreviewModal();
      });
      meta.appendChild(viewBtn);

      const h3 = document.createElement('h3');
      h3.className = 'ans-card-title';
      h3.textContent = sheet.title;

      top.appendChild(meta);
      top.appendChild(h3);

      const chips = document.createElement('div');
      chips.className = 'ans-chips';
      for (const qNum of sheet.questionNumbers) {
        const chip = document.createElement('div');
        chip.className = 'ans-chip mono-num';
        chip.innerHTML = `<span class="q">Q${qNum}:</span><span class="a">${ANSWERS[qNum]}</span>`;
        chips.appendChild(chip);
      }

      card.appendChild(top);
      card.appendChild(chips);
      grid.appendChild(card);
    }

    els.answersZoomCanvas.replaceChildren(grid);
  } else {
    const panel = document.createElement('div');
    panel.className = 'full-key-panel';
    panel.innerHTML = `<div class="full-key-head"><h3>Official Answer Key (answers.txt)</h3><p>Questions 1 through 132 · Tap any question to view its sheet image</p></div>`;

    const grid = document.createElement('div');
    grid.className = 'full-key-grid';
    for (let q = 1; q <= TOTAL_QUESTIONS; q++) {
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'key-cell mono-num';
      cell.innerHTML = `<span>${q}</span><span class="a">${ANSWERS[q]}</span>`;
      cell.addEventListener('click', () => {
        const sheet = QUESTION_SHEETS.find((s) => s.questionNumbers.includes(q));
        if (sheet) {
          state.previewSheet = sheet;
          state.previewZoom = 120;
          renderPreviewModal();
        }
      });
      grid.appendChild(cell);
    }
    panel.appendChild(grid);
    els.answersZoomCanvas.replaceChildren(panel);
  }
}

function renderPreviewModal() {
  const sheet = state.previewSheet;
  els.previewModal.classList.toggle('hidden', !sheet);
  if (!sheet) return;

  els.previewMeta.textContent = `Sheet ${sheet.sheetNumber} · ${sheet.part} · ${sheet.ref}`;
  els.previewTitle.textContent = sheet.title;
  els.prevZoomReadout.textContent = `${state.previewZoom}%`;
  els.previewImg.src = sheet.imageUrl;
  els.previewImg.alt = `Sheet ${sheet.sheetNumber}: ${sheet.title}`;
  els.previewImg.style.width = `${state.previewZoom}%`;

  const pills = document.createDocumentFragment();
  const lbl = document.createElement('span');
  lbl.style.fontSize = '12px';
  lbl.style.fontWeight = '600';
  lbl.textContent = 'Answers:';
  pills.appendChild(lbl);

  for (const qNum of sheet.questionNumbers) {
    const span = document.createElement('span');
    span.className = 'preview-ans-pill mono-num';
    span.textContent = `Q${qNum} → ${ANSWERS[qNum]}`;
    pills.appendChild(span);
  }
  els.previewAnswersBar.replaceChildren(pills);
}

function renderJumpModal() {
  els.jumpModal.classList.toggle('hidden', !state.showJumpGrid);
  if (!state.showJumpGrid) return;

  const frag = document.createDocumentFragment();
  for (const s of QUESTION_SHEETS) {
    const isCurrent = s.sheetNumber === state.currentSheetNum;
    const isDone = Boolean(state.completedSheets[s.sheetNumber]);
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = `jump-cell${isCurrent ? ' current' : ''}`;
    cell.innerHTML = `
      <div class="jump-cell-top mono-num">
        <span>#${pad2(s.sheetNumber)}</span>
        <span style="color:${isDone ? '#059669' : '#64748b'}">${isDone ? '✓' : `${s.isLong ? state.settings.longMinutes : state.settings.standardMinutes}m`}</span>
      </div>
      <div class="jump-cell-title">${s.title}</div>
    `;
    cell.addEventListener('click', () => {
      state.showJumpGrid = false;
      goToSheet(s.sheetNumber);
    });
    frag.appendChild(cell);
  }
  els.jumpGridBody.replaceChildren(frag);
}

function renderSettingsModal() {
  els.settingsModal.classList.toggle('hidden', !state.showSettings);
  if (!state.showSettings) return;

  els.toggleAutoForward.classList.toggle('on', state.settings.autoForward);
  els.toggleAutoForward.setAttribute('aria-checked', String(state.settings.autoForward));

  els.valStdMin.textContent = state.settings.standardMinutes.toFixed(1);
  els.valLongMin.textContent = state.settings.longMinutes.toFixed(1);

  els.toggleEndLock.classList.toggle('on', state.settings.endTimeAutoLock);
  els.toggleEndLock.setAttribute('aria-checked', String(state.settings.endTimeAutoLock));

  els.inputStartTime.value = state.settings.startTime;
  els.inputEndTime.value = state.settings.endTime;

  els.toggleNavLock.classList.toggle('on', state.settings.lockSlideNavToAdmin);
  els.toggleNavLock.setAttribute('aria-checked', String(state.settings.lockSlideNavToAdmin));
}

function renderPasswordModal() {
  const locked = isBoardLocked();
  const visible = locked || state.pendingAuth !== null;
  els.passwordModal.classList.toggle('hidden', !visible);
  if (!visible) return;

  els.passwordModal.classList.toggle('lock-backdrop', locked);
  els.btnClosePw.classList.toggle('hidden', locked);
  els.btnCancelPw.classList.toggle('hidden', locked);

  if (locked) {
    if (isEndTimeReached()) {
      els.pwTitle.textContent = 'Test Time Ended — Locked';
      els.pwDesc.textContent = `Scheduled ending time (${formatTime12(state.settings.endTime)}) reached. Enter password to unlock.`;
    } else {
      els.pwTitle.textContent = 'Smart Board Locked';
      els.pwDesc.textContent = 'Enter presenter password to unlock the smart board.';
    }
  } else {
    const meta = {
      'unlock-answers': ['Unlock Answer Key', 'Enter presenter password to view zoomable answers from answers.txt.'],
      'open-settings': ['Presenter Settings', 'Enter password to configure timers, start time, and end-time lock.'],
      'open-jump-grid': ['Slide Navigator', 'Enter password to jump directly between the 50 question sheets.'],
      'toggle-pause': ['Timer Control', 'Enter password to pause or resume the slide countdown.'],
    }[state.pendingAuth] || ['Presenter Access Required', 'Enter password to control the smart board.'];
    els.pwTitle.textContent = meta[0];
    els.pwDesc.textContent = meta[1];
  }
}

function renderAll() {
  const showingAnswers = state.viewMode === 'answers' && state.answersUnlocked;
  els.headerMeta.classList.toggle('hidden', showingAnswers);
  els.questionsView.classList.toggle('hidden', showingAnswers);
  els.answersView.classList.toggle('hidden', !showingAnswers);

  els.btnAdmin.className = `btn ${state.adminUnlocked ? 'btn-admin-on' : 'btn-outline'}`;
  els.labelAdmin.textContent = state.adminUnlocked ? 'Admin On · Lock' : 'Presenter';

  renderClockBar();
  if (showingAnswers) {
    renderAnswersView();
  } else {
    renderQuestionsView();
  }
  renderPreviewModal();
  renderJumpModal();
  renderSettingsModal();
  renderPasswordModal();
}

// Event Listeners
els.btnAdmin.addEventListener('click', () => {
  if (state.adminUnlocked) {
    state.adminUnlocked = false;
    renderAll();
  } else {
    requestAuth('unlock-admin');
  }
});

els.btnSettings.addEventListener('click', () => requestAuth('open-settings'));

els.btnFullscreen.addEventListener('click', async () => {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch {
    // ignore if blocked in iframe
  }
});

document.addEventListener('fullscreenchange', () => {
  const fs = Boolean(document.fullscreenElement);
  els.iconFsEnter.classList.toggle('hidden', fs);
  els.iconFsExit.classList.toggle('hidden', !fs);
});

els.btnQZoomOut.addEventListener('click', () => {
  state.questionZoom = Math.max(100, state.questionZoom - 25);
  renderQuestionsView();
});

els.btnQZoomIn.addEventListener('click', () => {
  state.questionZoom = Math.min(225, state.questionZoom + 25);
  renderQuestionsView();
});

els.btnQZoomReset.addEventListener('click', () => {
  state.questionZoom = 100;
  renderQuestionsView();
});

els.questionImg.addEventListener('error', () => {
  const sheet = currentSheet();
  els.questionImg.classList.add('hidden');
  els.questionImgError.classList.remove('hidden');
  els.imgErrorTitle.textContent = `Unable to load Sheet ${sheet.sheetNumber}`;
  els.imgErrorSub.textContent = sheet.title;
});

els.btnRetryImg.addEventListener('click', () => {
  els.questionImg.classList.remove('hidden');
  els.questionImgError.classList.add('hidden');
  els.questionImg.src = `${currentSheet().imageUrl}?t=${Date.now()}`;
});

els.btnPrev.addEventListener('click', () => handlePrev());
els.btnNext.addEventListener('click', () => handleNext());
els.btnPause.addEventListener('click', () => requestAuth('toggle-pause'));
els.btnJumpGrid.addEventListener('click', () => requestAuth('open-jump-grid'));

// Touch Swipe on Stage
let touchStartX = null;
let touchStartY = null;
els.questionStage.addEventListener('touchstart', (e) => {
  if (e.touches.length !== 1 || state.questionZoom > 100) return;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
});
els.questionStage.addEventListener('touchend', (e) => {
  if (touchStartX === null || touchStartY === null) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  touchStartX = null;
  touchStartY = null;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    if (dx < 0) handleNext();
    else handlePrev();
  }
});

// Answers View Controls
els.btnBackQuestions.addEventListener('click', () => {
  state.viewMode = 'questions';
  renderAll();
});

els.btnRelockAnswers.addEventListener('click', () => {
  state.answersUnlocked = false;
  state.viewMode = 'questions';
  renderAll();
});

els.tabBySheet.addEventListener('click', () => {
  state.answersTab = 'by-sheet';
  renderAnswersView();
});

els.tabFullKey.addEventListener('click', () => {
  state.answersTab = 'full-key';
  renderAnswersView();
});

els.btnAnsZoomOut.addEventListener('click', () => {
  state.answersZoom = Math.max(80, state.answersZoom - 20);
  renderAnswersView();
});

els.btnAnsZoomIn.addEventListener('click', () => {
  state.answersZoom = Math.min(240, state.answersZoom + 20);
  renderAnswersView();
});

els.btnAnsZoomReset.addEventListener('click', () => {
  state.answersZoom = 100;
  renderAnswersView();
});

// Preview Modal
els.btnPrevZoomOut.addEventListener('click', () => {
  state.previewZoom = Math.max(75, state.previewZoom - 25);
  renderPreviewModal();
});
els.btnPrevZoomIn.addEventListener('click', () => {
  state.previewZoom = Math.min(250, state.previewZoom + 25);
  renderPreviewModal();
});
els.btnClosePreview.addEventListener('click', () => {
  state.previewSheet = null;
  renderPreviewModal();
});
els.previewModal.addEventListener('click', (e) => {
  if (e.target === els.previewModal) {
    state.previewSheet = null;
    renderPreviewModal();
  }
});

// Jump Modal
els.btnCloseJump.addEventListener('click', () => {
  state.showJumpGrid = false;
  renderJumpModal();
});
els.btnJumpOpenAnswers.addEventListener('click', () => {
  state.showJumpGrid = false;
  state.answersUnlocked = true;
  state.viewMode = 'answers';
  renderAll();
});
els.jumpModal.addEventListener('click', (e) => {
  if (e.target === els.jumpModal) {
    state.showJumpGrid = false;
    renderJumpModal();
  }
});

// Settings Modal
els.btnCloseSettings.addEventListener('click', () => {
  state.showSettings = false;
  renderSettingsModal();
});
els.btnSettingsDone.addEventListener('click', () => {
  state.showSettings = false;
  renderSettingsModal();
});
els.settingsModal.addEventListener('click', (e) => {
  if (e.target === els.settingsModal) {
    state.showSettings = false;
    renderSettingsModal();
  }
});

els.toggleAutoForward.addEventListener('click', () => {
  state.settings.autoForward = !state.settings.autoForward;
  saveSettings();
  renderSettingsModal();
  renderQuestionsView();
});

els.btnStdMinus.addEventListener('click', () => {
  state.settings.standardMinutes = clampMinutes(state.settings.standardMinutes - 0.5);
  state.remainingSeconds = durationForSheet(currentSheet());
  saveSettings();
  renderSettingsModal();
  renderQuestionsView();
});

els.btnStdPlus.addEventListener('click', () => {
  state.settings.standardMinutes = clampMinutes(state.settings.standardMinutes + 0.5);
  state.remainingSeconds = durationForSheet(currentSheet());
  saveSettings();
  renderSettingsModal();
  renderQuestionsView();
});

els.btnLongMinus.addEventListener('click', () => {
  state.settings.longMinutes = clampMinutes(state.settings.longMinutes - 0.5);
  state.remainingSeconds = durationForSheet(currentSheet());
  saveSettings();
  renderSettingsModal();
  renderQuestionsView();
});

els.btnLongPlus.addEventListener('click', () => {
  state.settings.longMinutes = clampMinutes(state.settings.longMinutes + 0.5);
  state.remainingSeconds = durationForSheet(currentSheet());
  saveSettings();
  renderSettingsModal();
  renderQuestionsView();
});

els.toggleEndLock.addEventListener('click', () => {
  state.settings.endTimeAutoLock = !state.settings.endTimeAutoLock;
  saveSettings();
  renderAll();
});

els.inputStartTime.addEventListener('change', (e) => {
  state.settings.startTime = e.target.value;
  saveSettings();
  renderAll();
});

els.inputEndTime.addEventListener('change', (e) => {
  state.settings.endTime = e.target.value;
  state.bypassedEndTime = null;
  saveSettings();
  renderAll();
});

els.toggleNavLock.addEventListener('click', () => {
  state.settings.lockSlideNavToAdmin = !state.settings.lockSlideNavToAdmin;
  saveSettings();
  renderSettingsModal();
});

els.btnRestartTest.addEventListener('click', () => {
  state.completedSheets = {};
  state.currentSheetNum = 1;
  state.isPaused = false;
  state.viewMode = 'questions';
  state.questionZoom = 100;
  state.remainingSeconds = durationForSheet(QUESTION_SHEETS[0]);
  state.showSettings = false;
  saveProgress();
  renderAll();
});

els.btnLockNow.addEventListener('click', () => {
  state.showSettings = false;
  state.adminUnlocked = false;
  state.manualLockActive = true;
  renderAll();
});

// Password Modal
els.btnTogglePwVis.addEventListener('click', () => {
  const show = els.pwInput.type === 'password';
  els.pwInput.type = show ? 'text' : 'password';
  els.btnTogglePwVis.textContent = show ? 'Hide' : 'Show';
});

const closePasswordDialog = () => {
  if (isBoardLocked()) return;
  state.pendingAuth = null;
  renderPasswordModal();
};

els.btnClosePw.addEventListener('click', closePasswordDialog);
els.btnCancelPw.addEventListener('click', closePasswordDialog);
els.passwordModal.addEventListener('click', (e) => {
  if (e.target === els.passwordModal) closePasswordDialog();
});

els.pwForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!ACCEPTED_PASSWORDS.includes(els.pwInput.value.trim())) {
    els.pwError.classList.remove('hidden');
    return;
  }

  els.pwError.classList.add('hidden');
  if (els.pwKeepUnlocked.checked) {
    state.adminUnlocked = true;
  }
  if (isEndTimeReached()) {
    state.bypassedEndTime = state.settings.endTime;
  }
  if (state.manualLockActive) {
    state.manualLockActive = false;
  }
  const action = state.pendingAuth;
  state.pendingAuth = null;
  if (action) {
    executeAction(action);
  } else {
    renderAll();
  }
});

// Keyboard Shortcuts
window.addEventListener('keydown', (e) => {
  if (isBoardLocked() || state.pendingAuth || state.showSettings || state.showJumpGrid || state.previewSheet) {
    if (e.key === 'Escape') {
      state.showJumpGrid = false;
      state.previewSheet = null;
      renderAll();
    }
    return;
  }
  if (state.viewMode === 'questions') {
    if (e.key === 'ArrowRight') handleNext();
    if (e.key === 'ArrowLeft') handlePrev();
  }
});

// Fetch live answers.txt from the root if available
fetch('./answers.txt')
  .then((r) => (r.ok ? r.text() : ''))
  .then((text) => {
    if (!text) return;
    for (const line of text.split(/\r?\n/)) {
      const m = line.match(/^\s*(\d+)\s*=>\s*([A-D])\s*$/i);
      if (m) ANSWERS[Number(m[1])] = m[2].toUpperCase();
    }
  })
  .catch(() => {
    // fallback ANSWERS map already populated
  });

// Main 1-second loop for Live Clock, Auto-Lock, and Auto-Forward Countdown
state.remainingSeconds = durationForSheet(currentSheet());
renderAll();

window.setInterval(() => {
  const wasLocked = isBoardLocked();
  state.now = new Date();
  renderClockBar();

  const lockedNow = isBoardLocked();
  if (lockedNow && !wasLocked) {
    els.pwInput.value = '';
    els.pwError.classList.add('hidden');
    renderPasswordModal();
    return;
  }

  if (
    state.viewMode === 'questions' &&
    state.settings.autoForward &&
    !state.isPaused &&
    !lockedNow &&
    !state.showSettings &&
    state.pendingAuth === null
  ) {
    if (state.remainingSeconds <= 1) {
      state.remainingSeconds = 0;
      handleNext(true);
    } else {
      state.remainingSeconds -= 1;
      renderTimer();
      renderProgressStrip();
    }
  }
}, 1000);
