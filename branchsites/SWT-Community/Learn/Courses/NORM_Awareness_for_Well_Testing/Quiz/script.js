const QUIZ_KEY = "quizState:" + location.pathname;
const HIGH_KEY = "highScore:" + location.pathname;
/* ===== NORM Awareness for Well Testing Assessment (25 Questions) ===== */
const questions = [
  {
    "question": "What does NORM stand for?",
    "options": [
      "Naturally Occurring Radioactive Material",
      "New Oil Reservoir Measurement",
      "Natural Oil Rock Mud",
      "Nuclear Operations Risk Management"
    ],
    "correctIndex": 0,
    "explanation": "It is natural material with radioactivity."
  },
  {
    "question": "Where does NORM come from?",
    "options": [
      "A nuclear reactor",
      "Rocks and soil, brought up with production",
      "Drilling fluid additives",
      "Weather"
    ],
    "correctIndex": 1,
    "explanation": "It is natural, not man-made."
  },
  {
    "question": "Which senses can detect NORM?",
    "options": [
      "Sight",
      "Smell",
      "Touch",
      "None of them, only instruments"
    ],
    "correctIndex": 3,
    "explanation": "Use instruments."
  },
  {
    "question": "Which radium property makes it a problem in equipment?",
    "options": [
      "It evaporates quickly",
      "It can deposit as hard scale and sludge",
      "It is always liquid",
      "It floats on oil"
    ],
    "correctIndex": 1,
    "explanation": "It settles and builds up inside equipment."
  },
  {
    "question": "Where does NORM commonly collect?",
    "options": [
      "Only in the cabin",
      "Separator bottoms, chokes, tanks, filters",
      "Only in the sky",
      "Only in drinking water"
    ],
    "correctIndex": 1,
    "explanation": "Narrow, quiet places collect it."
  },
  {
    "question": "What are the two common forms of NORM deposits?",
    "options": [
      "Gas and steam",
      "Sludge and scale",
      "Oil and wax only",
      "Sand and glass"
    ],
    "correctIndex": 1,
    "explanation": "Sludge is soft, scale is hard."
  },
  {
    "question": "Which radiation is the most penetrating?",
    "options": [
      "Alpha",
      "Beta",
      "Gamma",
      "All equal"
    ],
    "correctIndex": 2,
    "explanation": "Control gamma with time, distance and shielding."
  },
  {
    "question": "Why is alpha a concern in well testing?",
    "options": [
      "It passes through steel",
      "It is harmful if dust carrying it is inhaled or swallowed",
      "It is visible",
      "It is hot"
    ],
    "correctIndex": 1,
    "explanation": "It harms from inside the body."
  },
  {
    "question": "Which is NOT a route into the body?",
    "options": [
      "Breathing dust",
      "Swallowing",
      "External exposure",
      "Reading a manual"
    ],
    "correctIndex": 3,
    "explanation": "The three routes are inhale, swallow, external."
  },
  {
    "question": "Which action most helps close the breathing route?",
    "options": [
      "A suitable respirator and avoiding dust",
      "Drinking water",
      "Wearing a cap",
      "Working faster"
    ],
    "correctIndex": 0,
    "explanation": "Keep dust out of the lungs."
  },
  {
    "question": "What does a contamination monitor check?",
    "options": [
      "Surfaces of hands, clothes and equipment",
      "Oil flow rate",
      "Wind speed",
      "Battery level"
    ],
    "correctIndex": 0,
    "explanation": "It checks for contamination on surfaces."
  },
  {
    "question": "Why take a background reading first?",
    "options": [
      "To compare the work area with a clean place",
      "To warm the instrument",
      "To set the date",
      "It is not needed"
    ],
    "correctIndex": 0,
    "explanation": "Comparison needs a baseline."
  },
  {
    "question": "What does ALARA suggest?",
    "options": [
      "More time, less distance",
      "Less time, more distance, add shielding",
      "Only wear gloves",
      "Ignore small readings"
    ],
    "correctIndex": 1,
    "explanation": "Reduce exposure by time, distance and shielding."
  },
  {
    "question": "How should PPE be removed?",
    "options": [
      "Quickly, any order",
      "Dirtiest to cleanest, without touching your face",
      "Throw it on the floor",
      "Wear it home"
    ],
    "correctIndex": 1,
    "explanation": "Then bag it and wash hands and face."
  },
  {
    "question": "What should you never use to clean NORM-contaminated equipment?",
    "options": [
      "Wet methods",
      "Compressed air",
      "Approved procedure",
      "Waste bags"
    ],
    "correctIndex": 1,
    "explanation": "Compressed air throws dust into the air."
  },
  {
    "question": "Where should NORM waste go?",
    "options": [
      "Normal rubbish",
      "Any pit",
      "Labelled bags and the designated storage, via the approved route",
      "The desert"
    ],
    "correctIndex": 2,
    "explanation": "Follow the site waste procedure."
  },
  {
    "question": "Which is a typical well testing NORM scenario?",
    "options": [
      "Opening a separator after flowback",
      "Reading a menu",
      "Parking a car",
      "Charging a phone"
    ],
    "correctIndex": 0,
    "explanation": "Sludge can build up in separators."
  },
  {
    "question": "What should you do if you think you were exposed?",
    "options": [
      "Say nothing",
      "Leave the dusty area, report to supervisor and HSE, get checked",
      "Wait a month",
      "Wash only your boots"
    ],
    "correctIndex": 1,
    "explanation": "Report early."
  },
  {
    "question": "Which belongs on the pocket card?",
    "options": [
      "Measure before you touch",
      "Skip PPE if short of time",
      "Eat near the equipment",
      "Keep problems quiet"
    ],
    "correctIndex": 0,
    "explanation": "Measure first, then work."
  },
  {
    "question": "Can NORM be passed from person to person like an infection?",
    "options": [
      "Yes, always",
      "No, but contaminated sludge or dust can be carried on clothes and hands",
      "Only at night",
      "Only by phone"
    ],
    "correctIndex": 1,
    "explanation": "Contamination, not the person, moves."
  },
  {
    "question": "Does any food or drink protect against radiation?",
    "options": [
      "Milk",
      "Garlic",
      "No, PPE and good habits protect you",
      "Tea"
    ],
    "correctIndex": 2,
    "explanation": "There is no protective food."
  },
  {
    "question": "Who decides how to continue work when NORM is found?",
    "options": [
      "The site procedure, with the supervisor and HSE",
      "Nobody",
      "The newest worker",
      "A guess"
    ],
    "correctIndex": 0,
    "explanation": "Follow the procedure."
  },
  {
    "question": "Who should you ask about health checks and pregnancy rules?",
    "options": [
      "Your HSE or occupational health team",
      "A stranger online",
      "Nobody",
      "A friend"
    ],
    "correctIndex": 0,
    "explanation": "They know the rules that apply."
  },
  {
    "question": "Is NORM controllable?",
    "options": [
      "No, never",
      "Yes, with understanding, measurement and protection",
      "Only with luck",
      "Only on Sundays"
    ],
    "correctIndex": 1,
    "explanation": "Understand it, measure it, protect yourself."
  },
  {
    "question": "What is the best attitude toward NORM?",
    "options": [
      "Panic",
      "Ignore it",
      "Respect it and apply the rules",
      "Joke about it"
    ],
    "correctIndex": 2,
    "explanation": "Calm, informed and careful."
  }
];


/* ===== State ===== */
let state = {
  currentIndex: 0,
  answers: Array(questions.length).fill(null),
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
  publicKey: "coNpckhEjkeGVGXcG",
  serviceId: "service_os8z7kz",
  templateId: "template_rcc2ee3"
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

/* ===== Sounds ===== */
const clickSound = new Audio("https://www.soundjay.com/buttons/sounds/button-16.mp3");
const finishSound = new Audio("https://www.soundjay.com/buttons/sounds/button-09.mp3");

/* ===== Utilities ===== */
function playSound(audio) {
  if (!soundEnabled) return;
  audio.currentTime = 0;
  audio.play();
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
  if (isQuizFinished) return;
  localStorage.setItem(QUIZ_KEY, JSON.stringify(state));
  localStorage.setItem("darkMode", darkMode ? "1" : "0");
  localStorage.setItem("soundEnabled", soundEnabled ? "1" : "0");
}

function loadProgress() {
  const saved = localStorage.getItem(QUIZ_KEY);
  if (saved) return JSON.parse(saved);
  return null;
}

function updateTimerDisplay() {
  const minutes = String(Math.floor(state.timeLeft / 60)).padStart(2, "0");
  const seconds = String(state.timeLeft % 60).padStart(2, "0");
  timerValue.textContent = `${minutes}:${seconds}`;
}

function updateProgress() {
  const progress = ((state.currentIndex + 1) / questions.length) * 100;
  progressFill.style.width = `${progress}%`;
  currentIndexEl.textContent = state.currentIndex + 1;
  totalQuestionsEl.textContent = questions.length;

  // Update animated circle
  const circumference = 2 * Math.PI * 52;
  circleProgress.style.strokeDasharray = circumference;
  circleProgress.style.strokeDashoffset = circumference - (progress / 100) * circumference;
  circleText.textContent = `${Math.round(progress)}%`;
}

function renderQuestion() {
  const q = state.shuffled[state.currentIndex];
  questionText.textContent = q.question;

  optionsList.innerHTML = "";
  q.options.forEach((opt, index) => {
    const btn = document.createElement("div");
    btn.className = "option";
    btn.textContent = opt;
    if (state.answers[state.currentIndex] === index) {
      btn.classList.add("selected");
    }
    btn.addEventListener("click", () => {
      state.answers[state.currentIndex] = index;
      playSound(clickSound);
      renderQuestion();
      saveProgress();
    });
    optionsList.appendChild(btn);
  });

  prevBtn.disabled = state.currentIndex === 0;
  nextBtn.textContent = state.currentIndex === questions.length - 1 ? "Finish" : "Next";

  updateProgress();
  saveProgress();
}

function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    state.timeLeft--;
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

  finalScorePercent = Math.round((correct / questions.length) * 100);
  passedCurrentQuiz = questions.length > 0 && correct * 100 >= questions.length * CERTIFICATE_PASS_PERCENT;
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
    scoreRaw: `${correct}/${questions.length}`,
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
    item.innerHTML = `
      <div class="q">${i + 1}. ${q.question}</div>
      <div class="answer ${userAnswerIndex === q.correctIndex ? "correct" : "wrong"}">
        Your Answer: ${userAnswer}
      </div>
      <div class="answer correct">Correct Answer: ${correctAnswer}</div>
      <div class="explanation">${q.explanation}</div>
    `;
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
  isQuizFinished = false;
  passedCurrentQuiz = false;
  finalScorePercent = 0;
  quizAttempt++;
  failedModal.classList.add("hidden");
  state.shuffled = shuffleArray(questions);

  if (savedState) {
    state = savedState;
  } else {
    state.currentIndex = 0;
    state.answers = Array(questions.length).fill(null);
    state.timeLeft = 300;
    state.shuffled = shuffleArray(questions);
  }

  quizSection.classList.remove("hidden");
  resultSection.classList.add("hidden");
  certificateSection.classList.add("hidden");

  updateTimerDisplay();
  renderQuestion();
  startTimer();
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
  // Sends the result to the OFU Google Apps Script mailer (one email to the owner).
  try {
    fetch("https://script.google.com/macros/s/AKfycbyqeYWre8BPTqTcQskjXSfNjlL4hDOmIHBdy670HHUHnv1En1Mv3HebDNYV08OIoWicXA/exec", {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        name: userName,
        result: `${scoreRaw} (${scorePercent}%)`,
        course: courseName,
        time: new Date().toISOString()
      }),
      keepalive: true
    }).catch(() => {});
  } catch (err) {
    console.error("Result email failed:", err);
  }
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
prevBtn.addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    playSound(clickSound);
    renderQuestion();
  }
});

nextBtn.addEventListener("click", () => {
  if (state.currentIndex < questions.length - 1) {
    state.currentIndex++;
    playSound(clickSound);
    renderQuestion();
  } else {
    finishQuiz();
  }
});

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
  localStorage.removeItem(QUIZ_KEY);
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
