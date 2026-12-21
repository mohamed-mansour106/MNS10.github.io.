const QUIZ_KEY = "quizState:" + location.pathname;
const HIGH_KEY = "highScore:" + location.pathname;
/* ===== Quiz Data ===== */
const questions = [
  {"id": "p01", "kind": "practice", "lesson": "Pre-start compressor checks", "options": ["Stop and report it before starting", "Run the engine to see whether it worsens", "Only record it after the shift", "Assume it is coolant and continue"], "field": true, "question": "During the walk-around you notice a fresh oil leak under the unit. What is the safest next decision?", "correctIndex": 0, "explanation": "The pre-start lesson treats a fresh leak as a reason to stop and report."},
  {"id": "p02", "kind": "practice", "lesson": "Pre-start compressor checks", "options": ["The connection is not ready, even with the restraint", "The restraint makes the connection ready", "The connection is ready if the engine is off", "Only the condition of the restraint matters"], "field": true, "question": "A hose restraint is installed, but the air coupling looks poorly seated. What does the check show?", "correctIndex": 0, "explanation": "The lesson distinguishes a secure connection from the restraint fitted to it."},
  {"id": "p03", "kind": "practice", "lesson": "Atlas Copco compressor", "options": ["As an alarm to record and handle under the approved fault response", "As proof the compressor can safely be loaded", "As normal permission to restart", "As proof that the battery is disconnected"], "field": true, "question": "A simulated Atlas Copco panel displays a fault instead of a ready message. How should you interpret it?", "correctIndex": 0, "explanation": "The Atlas Copco lesson says an alarm is a clue, not permission to reset and restart."},
  {"id": "p04", "kind": "practice", "lesson": "Start-up and shutdown", "options": ["Whether energy is still stored in the line", "Whether the engine has stopped", "Whether an alarm was logged yesterday", "The brand of the compressor"], "field": true, "question": "The compressor engine has stopped, but the downstream air line has not been checked. What remains unverified?", "correctIndex": 0, "explanation": "A stopped engine does not prove the line is depressurized. The course requires site isolation and zero-energy verification before work."},
  {"id": "p05", "kind": "practice", "lesson": "Ingersoll Rand compressor", "options": ["Starting and loading are separate steps", "The Service Air control starts the engine", "An illuminated panel means the compressor is loaded", "Loading is only checked at shutdown"], "question": "The keyed Ingersoll Rand example has just started. A trainee says the unit must already be ready to supply air. What did they miss?", "correctIndex": 0, "explanation": "The course separates engine start and warm-up from applying load with Service Air."},
  {"id": "p06", "kind": "practice", "lesson": "Pre-start compressor checks", "options": ["Opening it while it is hot and pressurized", "Reviewing the manufacturer’s check points", "Checking readings without opening it", "Reporting an abnormal reading"], "question": "During a training check, someone suggests opening the cap of a hot, pressurized coolant system. What has the lesson ruled out?", "correctIndex": 0, "explanation": "The pre-start transcript states that a hot, pressurized coolant system must not be opened."},
  {"id": "p07", "kind": "practice", "lesson": "Air compressor summary", "options": ["Unit identity, load status, readings and anything still open", "Only “the compressor is on”", "Only the time the engine started", "Only the model name"], "question": "The next operator asks for a handover. Which note best describes the compressor’s current state?", "correctIndex": 0, "explanation": "The summary gives these four details so the next operator can place the unit in the sequence."},
  {"id": "p08", "kind": "practice", "lesson": "Atlas Copco compressor", "options": ["The final stopped state", "That a stop was requested", "That a countdown is visible", "The meaning of the words “cool-down”"], "question": "A normal stop has been requested on the Atlas Copco example and a cool-down countdown is visible. What has not yet been verified?", "correctIndex": 0, "explanation": "The Atlas Copco transcript says to verify the final stopped state rather than assume a button press stops everything."},
  {"id": "p09", "kind": "practice", "lesson": "Pre-start compressor checks", "options": ["The pre-start hose check is incomplete", "The sound fitting makes the missing clip irrelevant", "Only the coolant check is affected", "The clip is checked only after operation"], "question": "The fittings look sound, but one required hose safety clip is missing. What should be recorded?", "correctIndex": 0, "explanation": "The lesson covers both coupling condition and the specified clips or restraints."},
  {"id": "p10", "kind": "practice", "lesson": "Mind map and recap", "options": ["The manual and approved procedures for the actual unit", "The labels from the other unit", "A remembered sequence for a different brand", "A generic operating video"], "question": "Two units look alike, but their start controls are labeled differently. Which source takes priority?", "correctIndex": 0, "explanation": "The recap warns that similar-looking units can behave differently."},
  {"id": "p11", "kind": "practice", "lesson": "Start-up and shutdown", "options": ["Stop and report the abnormal reading", "Continue because the engine still runs", "Treat any higher reading as approved", "Change the job limit to match the gauge"], "question": "During a simulated loading stage the pressure moves outside the job’s approved range. What decision matches the lesson?", "correctIndex": 0, "explanation": "The start-up transcript calls for stopping and reporting readings outside the approved range."},
  {"id": "p12", "kind": "practice", "lesson": "Pre-start compressor checks", "options": ["Leave it incomplete and report the missing guard", "Mark it complete if the oil check passes", "Move the guard check to the end of the job", "Mark it complete if the panel is ready"], "question": "Before start-up, a guard is visibly missing. What should happen to the “mechanical condition” check?", "correctIndex": 0, "explanation": "The walk-around includes guards, visible damage, leaks and fittings. Controls or fluids do not clear a mechanical finding."},
  {"id": "e01", "kind": "exam", "lesson": "Mind map and recap", "options": ["Fluids and cooling, mechanical condition, controls, and hose safety", "Loading, rate testing, sampling, and reporting", "Controller versions, set points, charts, and notes", "Fuel, weather, shift length, and paperwork"], "question": "Which four groups organize the course’s before-start checks?", "correctIndex": 0, "explanation": "The pre-start lesson and the recap group the walk-around in these four areas."},
  {"id": "e02", "kind": "exam", "lesson": "Pre-start compressor checks", "options": ["Fluids and cooling", "Hose safety", "Control status", "Enclosure condition"], "question": "Which pre-start group covers fuel and compressor oil levels?", "correctIndex": 0, "explanation": "Fuel and compressor oil are part of the fluids and cooling group."},
  {"id": "e03", "kind": "exam", "lesson": "Pre-start compressor checks", "options": ["The battery, isolator, and status of controls and warnings", "The shift schedule and job number", "Only the discharge hose couplings", "Only the engine oil and coolant levels"], "question": "Which items are part of the control-condition check before start-up?", "correctIndex": 0, "explanation": "The course discusses the battery, isolator, controls and warning states together."},
  {"id": "e04", "kind": "exam", "lesson": "Pre-start compressor checks", "options": ["The separator tank sight glass", "The control panel buzzer", "The radiator cap", "The air discharge valve"], "question": "What physical feature is used to visually check compressor oil in the course example?", "correctIndex": 0, "explanation": "The Pre-start module identifies the separator tank sight glass in this example."},
  {"id": "e05", "kind": "exam", "lesson": "Pre-start compressor checks", "options": ["It sits securely in the approved position", "It is always at the highest point on site", "It is as close to a flare as possible", "It is aligned with the delivery vehicle"], "question": "What is checked about the unit’s position during the walk-around?", "correctIndex": 0, "explanation": "The course includes confirming that the machine is securely positioned."},
  {"id": "e06", "kind": "exam", "lesson": "Pre-start compressor checks", "options": ["From the compressor outlet to the equipment it supplies", "From the fuel tank to the engine", "From the battery to the control panel", "From the radiator to the coolant tank"], "question": "Which part of the air path does the pre-start hose check follow?", "correctIndex": 0, "explanation": "The pre-start lesson traces the air path from the outlet to the supplied equipment."},
  {"id": "e07", "kind": "exam", "lesson": "Ingersoll Rand compressor", "options": ["A keyed panel", "An Atlas Copco F1-only panel", "A remote timer with no panel", "A manual air-line flow switch"], "question": "What type of starting interface is shown for Ingersoll Rand in this course?", "correctIndex": 0, "explanation": "The Ingersoll Rand course example uses a keyed panel."},
  {"id": "e08", "kind": "exam", "lesson": "Ingersoll Rand compressor", "options": ["Load the compressor after warm-up", "Prime the fuel tank", "Power the panel for the first time", "Disconnect the battery"], "question": "What is the function of Service Air on the keyed example?", "correctIndex": 0, "explanation": "The example uses Service Air to make compressed air available after warm-up."},
  {"id": "e09", "kind": "exam", "lesson": "Ingersoll Rand compressor", "options": ["Gauges and warnings", "Only the shift clock", "Only the serial number", "Only the fuel delivery receipt"], "question": "What does the course tell you to observe during the keyed unit’s warm-up?", "correctIndex": 0, "explanation": "The warm-up transcript calls for observing gauges and any warnings."},
  {"id": "e10", "kind": "exam", "lesson": "Atlas Copco compressor", "options": ["A display-led controller", "The Ingersoll Rand keyed switch", "A remote timer with no status display", "A manual air-line shutoff only"], "question": "What type of starting interface is shown for Atlas Copco in this course?", "correctIndex": 0, "explanation": "The Atlas Copco course example uses a display-led controller."},
  {"id": "e11", "kind": "exam", "lesson": "Atlas Copco compressor", "options": ["READY TO START", "UNCONTROLLED STOP", "STOPPING", "LOADING"], "question": "Which Atlas Copco panel message in the course means ready to begin the starting sequence?", "correctIndex": 0, "explanation": "In the displayed example, READY TO START identifies readiness for the starting sequence, not readiness to supply air."},
  {"id": "e12", "kind": "exam", "lesson": "Atlas Copco compressor", "options": ["A cool-down countdown", "A new warm-up countdown", "A load command", "A new start command"], "question": "What does a normal stop request begin in the Atlas Copco course example?", "correctIndex": 0, "explanation": "The course example shows a cool-down countdown after a normal stop request."},
  {"id": "e13", "kind": "exam", "lesson": "Start-up and shutdown", "options": ["Unload, cool down, then stop", "Stop, load, then cool down", "Cool down, start, then load", "Load, stop, then warm up"], "question": "Which order does the course use for normal shutdown?", "correctIndex": 0, "explanation": "The start-up and shutdown transcript sets out the unload, cool-down and stop sequence with model-specific instructions."},
  {"id": "e14", "kind": "exam", "lesson": "Air compressor summary", "options": ["Starting the engine and putting air into service", "Turning on the panel and reading its display", "Checking the model and reading its manual", "Opening a course and checking its index"], "question": "Which two transitions are distinct in both compressor examples?", "correctIndex": 0, "explanation": "Both course examples separate engine start from actual air delivery."},
  {"id": "e15", "kind": "exam", "lesson": "Air compressor summary", "options": ["These are model and site values, not values to transfer", "They are the same if the compressor enclosures look similar", "Copying is allowed if both units use diesel", "Only button labels are model-specific"], "question": "What does the lesson say about copying a pressure, timing, or temperature from one model to another?", "correctIndex": 0, "explanation": "The summary says that limits, timings, temperatures, and controls depend on the actual equipment and site."},
  {"id": "e16", "kind": "exam", "lesson": "Mind map and recap", "options": ["Help review concepts and find the right lesson", "Replace the approved field checklist", "Set operating limits for any unit", "Certify a unit for use"], "question": "What is the purpose of the Air Compressor mind map?", "correctIndex": 0, "explanation": "The recap describes the mind map as a study tool, not a field checklist."},
  {"id": "e17", "kind": "exam", "lesson": "Start-up and shutdown", "options": ["As the air supply is brought into service", "Only during a video replay", "Only after the unit is already stopped", "Only when identifying the brand"], "question": "When does the course discuss monitoring the approved pressure range?", "correctIndex": 0, "explanation": "The transcript ties pressure monitoring to bringing air into service."},
  {"id": "e18", "kind": "exam", "lesson": "Mind map and recap", "options": ["That the equipment is isolated and safe to work on", "That this control was activated", "That a normal shutdown is different from an emergency", "That an emergency control can appear on the panel"], "question": "What does pressing an emergency stop fail to establish by itself?", "correctIndex": 0, "explanation": "The course warns that an emergency stop is not a substitute for energy isolation."},
  {"id": "e19", "kind": "exam", "lesson": "Pre-start compressor checks", "options": ["Before running the compressor", "Only after a shift is complete", "Only after a fault is reset", "Only when unloading into service"], "question": "Where does the course place verification of guards and enclosure doors?", "correctIndex": 0, "explanation": "The pre-start lesson calls for securing guards and enclosure doors as required before running."},
  {"id": "e20", "kind": "exam", "lesson": "Air compressor summary", "options": ["Ingersoll Rand and Atlas Copco", "Atlas Copco and a three-phase separator", "Ingersoll Rand and a choke manifold", "A surge tank and a transfer pump"], "question": "Which two examples are directly compared in the Air Compressor summary?", "correctIndex": 0, "explanation": "The summary compares the keyed Ingersoll Rand example with the display-led Atlas Copco example."}
];
const ATTEMPT_LENGTH = 20;
const MIX_VERSION = 1;
const QUESTION_IDS = new Set(questions.map(q => q.id));

/* ===== State ===== */
let state = {
  currentIndex: 0,
  answers: Array(ATTEMPT_LENGTH).fill(null),
  timeLeft: 300, // 5 minutes
  shuffled: []
};

let timerInterval = null;
let soundEnabled = true;
let darkMode = false;
const CERTIFICATE_PASS_PERCENT = 50;
let finalScorePercent = 0;
let passedCurrentQuiz = false;
let quizAttempt = 0;
let signedInUser = null;
let authChecked = false;
let isQuizFinished = false;

const EMAILJS_CONFIG = {
  publicKey: "di944TOUgjjctowQk",
  serviceId: "service_txzx4kc",
  templateId: "template_rctd0z8"
};

/* ===== Elements ===== */
const questionText = document.getElementById("questionText");
const optionsList = document.getElementById("optionsList");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressFill = document.getElementById("progressFill");
const currentIndexEl = document.getElementById("currentIndex");
const totalQuestionsEl = document.getElementById("totalQuestions");
const timerValue = document.getElementById("timerValue");
const quizSection = document.getElementById("quizSection");
const resultSection = document.getElementById("resultSection");
const analysisList = document.getElementById("analysisList");
const scoreValue = document.getElementById("scoreValue");
const highScore = document.getElementById("highScore");
const scoreRing = document.getElementById("scoreRing");
const circleProgress = document.getElementById("circleProgress");
const circleText = document.getElementById("circleText");
const toggleModeBtn = document.getElementById("toggleMode");
const toggleSoundBtn = document.getElementById("toggleSound");
const certNameInput = document.getElementById("certName");
const showCertBtn = document.getElementById("showCertBtn");
const certificateSection = document.getElementById("certificateSection");
const downloadCertBtn = document.getElementById("downloadCertBtn");
const backToResultsBtn = document.getElementById("backToResultsBtn");
const certRecipient = document.getElementById("certRecipient");
const certScore = document.getElementById("certScore");
const certDate = document.getElementById("certDate");
const certId = document.getElementById("certId");
const certCourse = document.getElementById("certCourse");

const failedModal = document.getElementById("failedModal");
const failedCloseBtn = document.getElementById("failedCloseBtn");
const linkedinBtn = document.getElementById("linkedinBtn");
const resumeModal = document.getElementById("resumeModal");
const continueBtn = document.getElementById("continueBtn");
const startOverBtn = document.getElementById("startOverBtn");
const restartBtn = document.getElementById("restartBtn");
const air = Object.fromEntries(["Exam", "Heading", "Title", "MixLabels", "MixBar", "Legacy", "MapBtn", "Flag", "Finish", "Answered", "Map", "Field", "FinishDialog", "FinishNote", "KeepGoing", "Submit"].map(id => [id, document.getElementById(`air${id}`)]));

/* ===== Sounds ===== */
const clickSound = new Audio("https://www.soundjay.com/buttons/sounds/button-16.mp3");
const finishSound = new Audio("https://www.soundjay.com/buttons/sounds/button-09.mp3");

/* ===== Utilities ===== */
function playSound(audio) {
  if (!soundEnabled) return;
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function saveProgress() {
  if (authChecked && !isQuizFinished && state.shuffled.length) {
    localStorage.setItem(QUIZ_KEY, JSON.stringify(state));
  }
  localStorage.setItem("darkMode", darkMode ? "1" : "0");
  localStorage.setItem("soundEnabled", soundEnabled ? "1" : "0");
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(QUIZ_KEY));
    if (!saved || !Array.isArray(saved.shuffled) || saved.shuffled.length !== ATTEMPT_LENGTH ||
        !Array.isArray(saved.answers) || saved.answers.length !== saved.shuffled.length ||
        !Number.isInteger(saved.currentIndex) || saved.currentIndex < 0 || saved.currentIndex >= saved.shuffled.length ||
        !Number.isInteger(saved.timeLeft) || saved.timeLeft < 0 || saved.timeLeft > 300 ||
        !saved.shuffled.every((q, i) => q && typeof q.question === "string" && Array.isArray(q.options) &&
          q.options.length === 4 && q.options.every(x => typeof x === "string") &&
          Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < q.options.length &&
          (saved.answers[i] === null || (Number.isInteger(saved.answers[i]) && saved.answers[i] >= 0 && saved.answers[i] < q.options.length)))) return null;
    // Keep legacy attempts intact; their position-dependent answers cannot be moved to a new set.
    saved.flags = Array.isArray(saved.flags) ? [...new Set(saved.flags.filter(i => Number.isInteger(i) && i >= 0 && i < saved.shuffled.length))] : [];
    return saved;
  } catch { return null; }
}

function previousKey() {
  return signedInUser?.uid ? `${QUIZ_KEY}:mix:${signedInUser.uid}` : null;
}

function priorIds() {
  const current = state.shuffled.map(q => q.id).filter(id => QUESTION_IDS.has(id));
  if (current.length) return current;
  const resumed = loadProgress()?.shuffled.map(q => q.id).filter(id => QUESTION_IDS.has(id));
  if (resumed?.length) return resumed;
  const key = previousKey();
  if (!key) return [];
  try {
    const previous = JSON.parse(localStorage.getItem(key));
    return Array.isArray(previous) ? previous.filter(id => QUESTION_IDS.has(id)) : [];
  } catch { return []; }
}

function drawMixedQuestions(previous) {
  const old = new Set(previous);
  const choose = (items, count) => [...shuffleArray(items.filter(q => !old.has(q.id))), ...shuffleArray(items.filter(q => old.has(q.id)))].slice(0, count);
  const fieldCount = Math.random() < 0.5 ? 1 : 2;
  const field = choose(questions.filter(q => q.kind === "practice" && q.field), fieldCount);
  const applied = choose(questions.filter(q => q.kind === "practice" && !q.field), 7 - fieldCount);
  const academic = choose(questions.filter(q => q.kind === "exam"), 13);
  if (field.length !== fieldCount || applied.length !== 7 - fieldCount || academic.length !== 13) throw new Error("Not enough Air Compressor questions for the mixed exam.");
  return shuffleArray([...field, ...applied, ...academic]).map(q => {
    const options = shuffleArray(q.options.map((text, index) => ({ text, index })));
    return { ...q, options: options.map(x => x.text), correctIndex: options.findIndex(x => x.index === q.correctIndex) };
  });
}

function updateTimerDisplay() {
  const minutes = String(Math.floor(state.timeLeft / 60)).padStart(2, "0");
  const seconds = String(state.timeLeft % 60).padStart(2, "0");
  timerValue.textContent = `${minutes}:${seconds}`;
}

function updateProgress() {
  const progress = ((state.currentIndex + 1) / state.shuffled.length) * 100;
  progressFill.style.width = `${progress}%`;
  currentIndexEl.textContent = state.currentIndex + 1;
  totalQuestionsEl.textContent = state.shuffled.length;

  // Update animated circle
  const circumference = 2 * Math.PI * 52;
  circleProgress.style.strokeDasharray = circumference;
  circleProgress.style.strokeDashoffset = circumference - (progress / 100) * circumference;
  circleText.textContent = `${Math.round(progress)}%`;
}

function updateQuestionMap() {
  const answered = state.answers.filter(value => value !== null).length;
  air.Answered.textContent = `${answered}/${state.shuffled.length} answered`;
  air.Flag.setAttribute("aria-pressed", String(state.flags.includes(state.currentIndex)));
  air.Flag.textContent = state.flags.includes(state.currentIndex) ? "Flagged" : "Flag";
  if (air.Map.hidden) return;
  air.Map.replaceChildren();
  state.shuffled.forEach((q, index) => {
    const button = document.createElement("button");
    const flagged = state.flags.includes(index);
    const answered = state.answers[index] !== null;
    button.type = "button";
    button.className = `btn ghost${answered ? " air-answered" : ""}`;
    button.textContent = `${index + 1}${flagged ? " •" : ""}`;
    button.setAttribute("aria-label", `Question ${index + 1}, ${answered ? "answered" : "unanswered"}${flagged ? ", flagged" : ""}`);
    if (index === state.currentIndex) button.setAttribute("aria-current", "step");
    button.onclick = () => goToQuestion(index);
    air.Map.appendChild(button);
  });
}

function goToQuestion(index) {
  if (!state.shuffled[index] || isQuizFinished) return;
  state.currentIndex = index;
  playSound(clickSound);
  renderQuestion();
  questionText.focus();
}

function renderQuestion() {
  const q = state.shuffled[state.currentIndex];
  questionText.textContent = q.question;
  air.Field.hidden = !q.field;
  optionsList.replaceChildren();
  q.options.forEach((opt, index) => {
    const button = document.createElement("button");
    const letter = document.createElement("span");
    const label = document.createElement("span");
    button.className = "option";
    button.type = "button";
    letter.className = "air-option-letter";
    letter.setAttribute("aria-hidden", "true");
    letter.textContent = "ABCD"[index];
    label.textContent = opt;
    button.append(letter, label);
    const selected = state.answers[state.currentIndex] === index;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
    button.addEventListener("click", () => {
      if (isQuizFinished) return;
      state.answers[state.currentIndex] = index;
      Array.from(optionsList.children).forEach((child, n) => {
        child.classList.toggle("selected", n === index);
        child.setAttribute("aria-pressed", String(n === index));
      });
      playSound(clickSound);
      updateQuestionMap();
      saveProgress();
    });
    optionsList.appendChild(button);
  });
  prevBtn.disabled = state.currentIndex === 0;
  nextBtn.textContent = state.currentIndex === state.shuffled.length - 1 ? "Finish" : "Next";
  updateProgress();
  updateQuestionMap();
  saveProgress();
}

function askToFinish() {
  if (isQuizFinished || !state.shuffled.length || air.FinishDialog.open) return;
  const count = state.answers.filter(x => x !== null).length;
  air.FinishNote.textContent = `${count}/${state.shuffled.length} answered. Unanswered questions count as incorrect.`;
  air.FinishDialog.showModal();
}

function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    state.timeLeft = Math.max(0, state.timeLeft - 1);
    updateTimerDisplay();
    saveProgress();

    if (state.timeLeft <= 0) {
      clearInterval(timerInterval);
      finishQuiz();
    }
  }, 1000);
}

/* ===== Result ===== */
function finishQuiz() {
  if (isQuizFinished) return;
  isQuizFinished = true;
  if (air.FinishDialog.open) air.FinishDialog.close();
  air.Heading.hidden = true;
  if (timerInterval) clearInterval(timerInterval);

  playSound(finishSound);
  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
  certificateSection.classList.add("hidden");
  localStorage.removeItem(QUIZ_KEY);

  let correct = 0;
  state.shuffled.forEach((q, i) => {
    if (state.answers[i] === q.correctIndex) correct++;
  });

  const count = state.shuffled.length;
  finalScorePercent = Math.round((correct / count) * 100);
  passedCurrentQuiz = count > 0 && correct * 100 >= count * CERTIFICATE_PASS_PERCENT;
  showCertBtn.classList.toggle("hidden", !passedCurrentQuiz);
  if (!passedCurrentQuiz) {
    failedModal.classList.remove("hidden");
    failedCloseBtn.focus();
  }
  scoreValue.textContent = `${finalScorePercent}%`;

  // High score
  const best = Math.max(finalScorePercent, Number(localStorage.getItem(HIGH_KEY) || 0));
  localStorage.setItem(HIGH_KEY, best);
  highScore.textContent = `${best}%`;

  // Animated score ring
  const circumference = 2 * Math.PI * 68;
  scoreRing.style.strokeDasharray = circumference;
  scoreRing.style.strokeDashoffset = circumference - (finalScorePercent / 100) * circumference;

  renderAnalysis();
  sendQuizResultEmail({
    userName: getSignedInUserName(),
    userEmail: (signedInUser?.email || "").trim(),
    scorePercent: finalScorePercent,
    scoreRaw: `${correct}/${count}`,
    courseName: document.querySelector(".title")?.textContent || "Skill Exam"
  });
}

function renderAnalysis() {
  analysisList.innerHTML = "";

  state.shuffled.forEach((q, i) => {
    const userAnswerIndex = state.answers[i];
    const userAnswer = userAnswerIndex !== null ? q.options[userAnswerIndex] : "No Answer";
    const correctAnswer = q.options[q.correctIndex];

    const item = document.createElement("div");
    item.className = "analysis-item";
    const parts = [
      ["q", `${i + 1}. ${q.question}`],
      [`answer ${userAnswerIndex === q.correctIndex ? "correct" : "wrong"}`, `Your Answer: ${userAnswer}`],
      ["answer correct", `Correct Answer: ${correctAnswer}`],
      ["explanation", q.explanation || ""],
      ...(q.lesson ? [["air-lesson", q.lesson]] : [])
    ];
    for (const [cls, text] of parts) {
      const div = document.createElement("div");
      div.className = cls;
      div.textContent = text;
      item.appendChild(div);
    }
    analysisList.appendChild(item);
  });
}

/* ===== Theme & Sound ===== */
function applyTheme() {
  document.body.classList.toggle("dark", darkMode);
  toggleModeBtn.textContent = darkMode ? "Light Mode" : "Dark Mode";
}

function applySound() {
  toggleSoundBtn.textContent = soundEnabled ? "Sound: On" : "Sound: Off";
}

/* ===== Initialization ===== */
function initQuiz(savedState = null) {
  if (timerInterval) clearInterval(timerInterval);
  if (air.FinishDialog.open) air.FinishDialog.close();
  isQuizFinished = false;
  passedCurrentQuiz = false;
  finalScorePercent = 0;
  quizAttempt++;
  failedModal.classList.add("hidden");
  if (savedState) {
    state = savedState;
  } else {
    const shuffled = drawMixedQuestions(priorIds());
    state = { currentIndex: 0, answers: Array(shuffled.length).fill(null), timeLeft: 300, shuffled, flags: [], mixVersion: MIX_VERSION };
  }
  const mixed = state.mixVersion === MIX_VERSION;
  const key = previousKey();
  if (mixed && key) localStorage.setItem(key, JSON.stringify(state.shuffled.map(q => q.id)));
  air.Exam.hidden = false;
  air.Heading.hidden = false;
  air.Title.textContent = mixed ? "Mixed Exam" : "Air Compressor Exam";
  air.MixLabels.hidden = !mixed;
  air.MixBar.hidden = !mixed;
  air.Legacy.hidden = mixed;
  air.Map.hidden = true;
  air.MapBtn.setAttribute("aria-expanded", "false");
  quizSection.classList.remove("hidden");
  resultSection.classList.add("hidden");
  certificateSection.classList.add("hidden");
  updateTimerDisplay();
  renderQuestion();
  if (state.timeLeft === 0) finishQuiz();
  else startTimer();
}

function formatDate(date) {
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

function canIssueCertificate() {
  return isQuizFinished && passedCurrentQuiz;
}

function showCertificate() {
  if (!canIssueCertificate()) return false;
  const name = getSignedInUserName();
  certRecipient.textContent = name;
  certScore.textContent = `${finalScorePercent}%`;
  certCourse.textContent = document.querySelector(".title")?.textContent || "Skill Exam";
  certDate.textContent = formatDate(new Date());
  certId.textContent = `QA-${Date.now().toString(36).toUpperCase()}`;

  resultSection.classList.add("hidden");
  certificateSection.classList.remove("hidden");
  return true;
}

function getSignedInUserName() {
  const displayName = (signedInUser?.displayName || "").trim();
  if (displayName) return displayName;

  const typedName = (certNameInput.value || "").trim();
  if (typedName) return typedName;

  const email = (signedInUser?.email || "").trim();
  if (email.includes("@")) return email.split("@")[0];

  return "Student";
}

function buildLoginRedirectUrl() {
  const loginUrl = new URL("../../../../login.html", window.location.href);
  const currentPath = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  loginUrl.searchParams.set("redirect", currentPath);
  return loginUrl.toString();
}

function startAfterAuth() {
  if (authChecked) return;
  authChecked = true;

  const saved = loadProgress();
  if (saved) {
    resumeModal.classList.remove("hidden");
  } else {
    initQuiz();
  }

  const best = localStorage.getItem(HIGH_KEY) || 0;
  highScore.textContent = `${best}%`;
}

function sendQuizResultEmail({ userName, userEmail, scorePercent, scoreRaw, courseName }) {
  if (!window.emailjs || !emailjs.init || !emailjs.send) {
    console.warn("EmailJS is not loaded. Skipping result email.");
    return;
  }

  try {
    emailjs.init(EMAILJS_CONFIG.publicKey);
  } catch (err) {
    console.error("EmailJS init failed:", err);
    return;
  }

  const templateParams = {
    name: userName,
    result: `${scoreRaw} (${scorePercent}%)`
  };

  emailjs
    .send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, templateParams)
    .then(() => {
      console.log("Quiz result email sent.");
    })
    .catch((error) => {
      console.error("Failed to send quiz result email:", error);
    });
}

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(script);
  });
}

async function ensurePdfLibs() {
  if (!window.html2canvas) {
    await loadScriptOnce("https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js");
  }
  if (!window.jspdf) {
    await loadScriptOnce("https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js");
  }
}

/* ===== Events ===== */
prevBtn.addEventListener("click", () => goToQuestion(state.currentIndex - 1));
nextBtn.addEventListener("click", () => {
  if (state.currentIndex < state.shuffled.length - 1) goToQuestion(state.currentIndex + 1);
  else askToFinish();
});
air.MapBtn.addEventListener("click", () => {
  air.Map.hidden = !air.Map.hidden;
  air.MapBtn.setAttribute("aria-expanded", String(!air.Map.hidden));
  updateQuestionMap();
});
air.Flag.addEventListener("click", () => {
  const index = state.currentIndex;
  state.flags = state.flags.includes(index) ? state.flags.filter(i => i !== index) : [...state.flags, index];
  updateQuestionMap();
  saveProgress();
});
air.Finish.addEventListener("click", askToFinish);
air.KeepGoing.addEventListener("click", () => air.FinishDialog.close());
air.Submit.addEventListener("click", () => finishQuiz());

toggleModeBtn.addEventListener("click", () => {
  darkMode = !darkMode;
  applyTheme();
  saveProgress();
});

toggleSoundBtn.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  applySound();
  saveProgress();
});

continueBtn.addEventListener("click", () => {
  resumeModal.classList.add("hidden");
  initQuiz(loadProgress());
});

startOverBtn.addEventListener("click", () => {
  resumeModal.classList.add("hidden");
  // Keep the saved draw available as the exclusion set until the new draw replaces it.
  initQuiz();
});

restartBtn.addEventListener("click", () => {
  initQuiz();
});

failedCloseBtn.addEventListener("click", () => {
  failedModal.classList.add("hidden");
  restartBtn.focus();
});

// The page also installs a LinkedIn handler. Block it before it runs if the attempt has not passed.
linkedinBtn.addEventListener("click", (event) => {
  if (!canIssueCertificate() || certificateSection.classList.contains("hidden")) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}, true);

showCertBtn.addEventListener("click", () => {
  showCertificate();
});

downloadCertBtn.addEventListener("click", async () => {
  if (!showCertificate()) return;
  const attempt = quizAttempt;
  try {
    await ensurePdfLibs();
    await new Promise(requestAnimationFrame);
    await new Promise(requestAnimationFrame);

    if (!canIssueCertificate() || attempt !== quizAttempt) return;
    const { jsPDF } = window.jspdf;
    const certEl = document.getElementById("certificateCard");
    const canvas = await html2canvas(certEl, {
      scale: 2,
      backgroundColor: "#ffffff"
    });
    if (!canIssueCertificate() || attempt !== quizAttempt) return;
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("landscape", "pt", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const imgRatio = canvas.width / canvas.height;
    const pdfRatio = pdfWidth / pdfHeight;
    let renderWidth = pdfWidth;
    let renderHeight = pdfHeight;
    if (imgRatio > pdfRatio) {
      renderHeight = pdfWidth / imgRatio;
    } else {
      renderWidth = pdfHeight * imgRatio;
    }
    const x = (pdfWidth - renderWidth) / 2;
    const y = (pdfHeight - renderHeight) / 2;

    pdf.addImage(imgData, "PNG", x, y, renderWidth, renderHeight);
    pdf.save("certificate.pdf");
  } catch (err) {
    alert("PDF download failed. Make sure you are online or open the app via a local server.");
  }
});

backToResultsBtn.addEventListener("click", () => {
  certificateSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
});

/* ===== Load ===== */
window.addEventListener("load", () => {
  darkMode = localStorage.getItem("darkMode") === "1";
  soundEnabled = localStorage.getItem("soundEnabled") !== "0";
  applyTheme();
  applySound();

  if (!window.firebase || !firebase.auth) {
    alert("Authentication is not available. Please check Firebase setup.");
    return;
  }

  firebase.auth().onAuthStateChanged((user) => {
    if (!user) {
      window.location.href = buildLoginRedirectUrl();
      return;
    }

    signedInUser = user;
    certNameInput.value = getSignedInUserName();
    startAfterAuth();
  });
});
