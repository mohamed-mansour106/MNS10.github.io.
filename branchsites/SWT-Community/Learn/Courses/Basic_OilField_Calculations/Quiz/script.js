const QUIZ_KEY = "quizState:" + location.pathname;
const HIGH_KEY = "highScore:" + location.pathname;
/* ===== Professional Tank Safety Assessment (20 Questions) ===== */
const questions = [
  {
    question: "What is the main purpose of using a standard measurement system?",
    options: [
      "To eliminate all field calculations",
      "To provide an accepted reference for measuring quantities",
      "To increase fluid pressure",
      "To reduce equipment size"
    ],
    correctIndex: 1,
    explanation: "A standard provides an exact, agreed-upon quantity for comparison to ensure consistent measurement results."
  },
  {
    question: "Which of the following is commonly used as an oilfield pressure unit?",
    options: [
      "psi",
      "kg/m³",
      "°C",
      "bbl"
    ],
    correctIndex: 0,
    explanation: "Pounds per square inch (psi) is a standard unit for measuring pressure in oilfield operations."
  },
  {
    question: "What does accuracy describe in measurement?",
    options: [
      "How consistently measurements are repeated",
      "How close a measurement is to the true or accepted value",
      "How quickly the measurement is taken",
      "The size of the measuring instrument"
    ],
    correctIndex: 1,
    explanation: "Accuracy refers to how close a given measurement is to the true or accepted target value."
  },
  {
    question: "What does precision describe in measurement?",
    options: [
      "How close a measurement is to the true value",
      "How consistently repeated measurements agree with each other",
      "The maximum pressure of the equipment",
      "The volume of the fluid"
    ],
    correctIndex: 1,
    explanation: "Precision describes the reproducibility or how closely repeated measurements agree with one another."
  },
  {
    question: "Which equation is used to calculate the volume of a cylinder?",
    options: [
      "V = L × W × H",
      "V = πr²h",
      "V = πr²h / 3",
      "V = F / A"
    ],
    correctIndex: 1,
    explanation: "The volume of a standard cylinder is calculated using the geometric formula V = πr²h."
  },
  {
    question: "Which equation is used to calculate the volume of a cuboid?",
    options: [
      "V = πr²h",
      "V = πd²h / 4",
      "V = L × W × H",
      "V = MW × 0.052 × TVD"
    ],
    correctIndex: 2,
    explanation: "Cuboid volume is found by multiplying its Length, Width, and Height (V = L × W × H)."
  },
  {
    question: "If the diameter of a cylinder is known, which equation can be used to calculate its volume?",
    options: [
      "V = πd²h / 4",
      "V = πdh",
      "V = d² / h",
      "V = πd² / 4h"
    ],
    correctIndex: 0,
    explanation: "When utilizing diameter instead of radius, the cylinder volume formula becomes V = πd²h / 4."
  },
  {
    question: "Which equation converts Celsius temperature to Fahrenheit?",
    options: [
      "°F = 32 + (9/5)°C",
      "°F = °C + 273",
      "°F = °C − 32",
      "°F = °C × 5/9"
    ],
    correctIndex: 0,
    explanation: "Fahrenheit is calculated from Celsius using the relation °F = 32 + (9/5)°C (or °F = 1.8°C + 32)."
  },
  {
    question: "What is the temperature above which a substance can no longer be liquefied by increasing pressure?",
    options: [
      "Bubble point",
      "Dew point",
      "Critical temperature",
      "Flash point"
    ],
    correctIndex: 2,
    explanation: "Critical temperature is the threshold above which a gas cannot be liquefied regardless of how much pressure is applied."
  },
  {
    question: "What does Specific Gravity represent?",
    options: [
      "The pressure of a fluid",
      "The ratio of the density of a substance to the density of a reference substance",
      "The temperature of crude oil",
      "The volume of a substance"
    ],
    correctIndex: 1,
    explanation: "Specific gravity is a dimensionless ratio comparing a substance's density against a standard reference (like water)."
  },
  {
    question: "At what reference temperature is API Gravity used to classify crude oil in the BOC material?",
    options: [
      "32°F",
      "60°F",
      "100°F",
      "212°F"
    ],
    correctIndex: 1,
    explanation: "API gravity standardizes crude oil weight classifications at a baseline reference temperature of 60°F."
  },
  {
    question: "What is the relationship between API Gravity and Specific Gravity?",
    options: [
      "API = 131.5 − 141.5/SG",
      "API = 141.5/SG − 131.5",
      "API = SG × 141.5",
      "API = SG + 131.5"
    ],
    correctIndex: 1,
    explanation: "The standard API formula is derived as API = (141.5 / SG) − 131.5."
  },
  {
    question: "A fluid with a pH less than 7 is classified as:",
    options: [
      "Basic",
      "Neutral",
      "Acidic",
      "Compressible"
    ],
    correctIndex: 2,
    explanation: "On the pH scale, values below 7 indicate acidic solutions, while values above 7 are basic."
  },
  {
    question: "What is pressure?",
    options: [
      "Mass per unit volume",
      "Force per unit area",
      "Volume per unit time",
      "Temperature per unit volume"
    ],
    correctIndex: 1,
    explanation: "Pressure is physically defined as the amount of force exerted per unit area (P = F / A)."
  },
  {
    question: "Which equation is used to calculate absolute pressure from gauge pressure?",
    options: [
      "Pabs = Pgauge − Patm",
      "Pabs = Pgauge × Patm",
      "Pabs = Patm + Pgauge",
      "Pabs = Patm / Pgauge"
    ],
    correctIndex: 2,
    explanation: "Absolute pressure accounts for total pressure by adding atmospheric pressure to gauge pressure."
  },
  {
    question: "Which depth should be used in the hydrostatic pressure equation?",
    options: [
      "MD",
      "TVD",
      "Horizontal displacement",
      "Pipe length only"
    ],
    correctIndex: 1,
    explanation: "True Vertical Depth (TVD) must always be used for hydrostatic pressure calculations, not Measured Depth (MD)."
  },
  {
    question: "What is the hydrostatic pressure of a 9.2 ppg fluid at 8,200 ft TVD?",
    options: [
      "820 psi",
      "392.29 psi",
      "3,922.88 psi",
      "4,095 psi"
    ],
    correctIndex: 2,
    explanation: "Calculated using HP = 0.052 × MW × TVD -> 0.052 × 9.2 × 8200 = 3,922.88 psi."
  },
  {
    question: "What is the pressure gradient of a 13.5 ppg fluid?",
    options: [
      "0.052 psi/ft",
      "0.351 psi/ft",
      "0.702 psi/ft",
      "13.5 psi/ft"
    ],
    correctIndex: 2,
    explanation: "Pressure gradient is Mud Weight × 0.052. For 13.5 ppg, 13.5 × 0.052 = 0.702 psi/ft."
  },
  {
    question: "Which equation represents dynamic Bottom Hole Pressure (BHP) according to the BOC material?",
    options: [
      "BHP = HP − SP",
      "BHP = HP + SP",
      "BHP = HP + SP + Frictional Pressure",
      "BHP = SP − Frictional Pressure"
    ],
    correctIndex: 2,
    explanation: "Dynamic bottom hole pressure includes hydrostatic pressure, surface pressure, and added frictional pressure losses."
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
