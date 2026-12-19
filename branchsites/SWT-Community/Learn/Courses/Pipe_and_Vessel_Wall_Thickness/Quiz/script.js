const QUIZ_KEY = "quizState:" + location.pathname;
const HIGH_KEY = "highScore:" + location.pathname;
/* ===== Pipe and Vessel Wall Thickness Assessment (15 Questions) ===== */
const questions = [
  {
    "question": "Which formula does the Pipe Wall Thickness Calculator print?",
    "options": [
      "tm = P / D",
      "tm = P x D / [2 (S x E + P x Y)] + C.A.",
      "tm = S x E / P",
      "tm = D - P"
    ],
    "correctIndex": 1,
    "explanation": "It is the standard minimum wall formula with a corrosion allowance."
  },
  {
    "question": "What does C.A. stand for in the wall thickness formulas?",
    "options": [
      "Casing area",
      "Choke angle",
      "Calibration adjustment",
      "Corrosion allowance"
    ],
    "correctIndex": 3,
    "explanation": "C.A. is the corrosion allowance in inches."
  },
  {
    "question": "What does E stand for in the Pipe Wall Thickness calculator?",
    "options": [
      "Weld quality",
      "Elevation",
      "Expansion",
      "Energy"
    ],
    "correctIndex": 0,
    "explanation": "The input is Weld Quality (E)."
  },
  {
    "question": "How does the calculator convert the wall from inches to mm?",
    "options": [
      "Divides by 25.4",
      "Multiplies by 12",
      "Multiplies by 25.4",
      "Multiplies by 0.3048"
    ],
    "correctIndex": 2,
    "explanation": "There are 25.4 mm in an inch."
  },
  {
    "question": "What happens to the minimum wall when the pressure goes up?",
    "options": [
      "It decreases",
      "It stays the same",
      "It increases",
      "It becomes zero"
    ],
    "correctIndex": 2,
    "explanation": "Pressure is in the numerator, so a higher pressure needs a thicker wall."
  },
  {
    "question": "What is the ID formula on the Pipe ID and Wall Thickness page?",
    "options": [
      "ID = OD - 2 x wall thickness",
      "ID = OD + wall",
      "ID = OD / 2",
      "ID = wall x 2"
    ],
    "correctIndex": 0,
    "explanation": "The wall is on both sides of the pipe."
  },
  {
    "question": "A 4 in pipe has an OD of 4.500 in and a Sch 40 wall of 0.237 in. What is its ID?",
    "options": [
      "4.263 in",
      "4.737 in",
      "3.826 in",
      "4.026 in"
    ],
    "correctIndex": 3,
    "explanation": "4.500 - 2 x 0.237 = 4.026."
  },
  {
    "question": "Which schedule has the thicker wall for the same NPS?",
    "options": [
      "Schedule 40 (Standard)",
      "Schedule 80 (Extra Strong)",
      "They are the same",
      "Neither has a wall"
    ],
    "correctIndex": 1,
    "explanation": "For a 4 in pipe, Sch 80 is 0.337 in and Sch 40 is 0.237 in."
  },
  {
    "question": "What is the OD of a 6 in nominal pipe on the page?",
    "options": [
      "6.625 in",
      "6.000 in",
      "6.500 in",
      "7.000 in"
    ],
    "correctIndex": 0,
    "explanation": "The table lists 6.625 in for NPS 6."
  },
  {
    "question": "Which plates is the ASME vessel tool valid for?",
    "options": [
      "Any plastic",
      "Aluminium only",
      "SA 285 Grade C or ASTM 516 Grade 70",
      "Glass"
    ],
    "correctIndex": 2,
    "explanation": "The page says calculations are valid for these two plates."
  },
  {
    "question": "What allowable stress does the ASME vessel tool use?",
    "options": [
      "1,750 psi",
      "17,500 psi",
      "175,000 psi",
      "60 psi"
    ],
    "correctIndex": 1,
    "explanation": "The constants are S = 17,500 psi, E = 1 and C.A. = 0.125 in."
  },
  {
    "question": "What is the shell formula in the ASME vessel tool?",
    "options": [
      "t = P x D / (2 S E - 0.2 P)",
      "t = S / P",
      "t = R / P",
      "t = P x R / (S x E - 0.6 x P) + C.A."
    ],
    "correctIndex": 3,
    "explanation": "The second option is the head formula."
  },
  {
    "question": "What is the head type in the tool?",
    "options": [
      "Flat",
      "Hemispherical",
      "Conical",
      "2:1 elliptical"
    ],
    "correctIndex": 3,
    "explanation": "The head formula is for a 2:1 elliptical head."
  },
  {
    "question": "Which columns can you change in the ASME vessel tool?",
    "options": [
      "S and E",
      "P (pressure) and R/D (radius or diameter)",
      "C.A. only",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "The page says to modify only the P and R/D columns."
  },
  {
    "question": "A shell has P = 250 psi and R = 30 in with the page constants. About what minimum thickness do you get?",
    "options": [
      "About 0.043 in",
      "About 5.57 in",
      "About 0.557 in",
      "About 0.125 in"
    ],
    "correctIndex": 2,
    "explanation": "250 x 30 / (17,500 - 150) = 0.432, plus 0.125 gives 0.557 in."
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
