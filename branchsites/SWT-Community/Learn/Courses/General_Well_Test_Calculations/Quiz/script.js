const QUIZ_KEY = "quizState:v2:" + location.pathname;
const HIGH_KEY = "highScore:v2:" + location.pathname;
/* ===== General Well Test Calculations Assessment (20 Questions: 10 applied, 10 symbols) ===== */
const questions = [
  {
    "question": "12 MMscf/d of gas goes through a 4-inch line and Bg = 0.0143 ft3/scf. Using V = 2122 x Bg x Q / d^2, what is the velocity?",
    "options": [
      "About 5.7 ft/s",
      "About 22.7 ft/s",
      "About 90.9 ft/s",
      "About 227 ft/s"
    ],
    "correctIndex": 1,
    "explanation": "2122 x 0.0143 x 12 / 16 = 22.7 ft/s. Inside the comfortable band for a gas line."
  },
  {
    "question": "The same 12 MMscf/d now goes through a 2-inch line. What happens to the velocity?",
    "options": [
      "It stays the same",
      "It doubles, about 45 ft/s",
      "It goes up about 4 times, about 91 ft/s",
      "It drops to half"
    ],
    "correctIndex": 2,
    "explanation": "Velocity goes with 1/d^2. Halving the diameter quarters the area, so the velocity is 4 x 22.7 = about 91 ft/s, well above the erosion limit."
  },
  {
    "question": "A spreadsheet feeds 50 mscf/d into V = 2122 x Bg x Q / d^2 and the velocity comes out tiny. What is wrong?",
    "options": [
      "Bg must be in scf/ft3",
      "The 2122 constant expects Q in MMscf/d, so mscf/d makes the answer 1,000 times too small",
      "The diameter must be in inches squared",
      "Nothing, 50 mscf/d is a normal rate"
    ],
    "correctIndex": 1,
    "explanation": "2122 is built for MMscf/d. 50 mscf/d is 0.05 MMscf/d, so the result is 1,000 times smaller than the real velocity."
  },
  {
    "question": "Bg is calculated with Z in the numerator. A colleague enters 1/Z instead. At Z = 0.9, how far off is the velocity?",
    "options": [
      "No difference",
      "About 10% too high",
      "About 23% too high",
      "About 23% too low"
    ],
    "correctIndex": 2,
    "explanation": "The error is 1/Z^2. At Z = 0.9 that is 1/0.81 = 1.23, so the velocity reads about 23% high."
  },
  {
    "question": "Twin chokes of 16/64 and 24/64 are fitted. What single choke are they equivalent to?",
    "options": [
      "About 40/64",
      "About 8/64",
      "About 20/64",
      "About 29/64"
    ],
    "correctIndex": 3,
    "explanation": "The areas add, so the diameters combine as sqrt(16^2 + 24^2) = sqrt(832) = 28.8, about 29/64."
  },
  {
    "question": "1,000 psia upstream of a 32/64 choke. Using Q = P x (d64/64)^2 x 24, what is Q?",
    "options": [
      "600",
      "2,400",
      "6,000",
      "12,000"
    ],
    "correctIndex": 2,
    "explanation": "1,000 x (32/64)^2 x 24 = 1,000 x 0.25 x 24 = 6,000."
  },
  {
    "question": "The DPU reads 60. The chart range is 100 and the DPU range is 150. What is the chart reading?",
    "options": [
      "90",
      "60",
      "40",
      "25"
    ],
    "correctIndex": 2,
    "explanation": "60 x 100 / 150 = 40. Scale the reading by chart range over DPU range."
  },
  {
    "question": "GOR doubles from 500 to 1,000 and the choke and pressure stay the same. What does the Gilbert oil rate do?",
    "options": [
      "Stays the same",
      "About 32% lower",
      "About 50% lower",
      "About twice as high"
    ],
    "correctIndex": 1,
    "explanation": "GOR sits under a 0.546 power in the denominator. 2^0.546 = 1.46, so the rate falls to about 68% of what it was, roughly 32% lower."
  },
  {
    "question": "Meter change 120 bbl, MF 1.02, shrinkage 0.95, BSW 20%. What is the net oil volume?",
    "options": [
      "120 bbl",
      "122 bbl",
      "93 bbl",
      "75 bbl"
    ],
    "correctIndex": 2,
    "explanation": "120 x 1.02 x 0.95 x (1 - 0.20) = 93 bbl of net oil."
  },
  {
    "question": "That 93 bbl was produced over a 720-minute interval. What is the daily oil rate?",
    "options": [
      "93 bopd",
      "186 bopd",
      "279 bopd",
      "1,116 bopd"
    ],
    "correctIndex": 1,
    "explanation": "93 x (1440 / 720) = 93 x 2 = 186 bopd."
  },
  {
    "question": "What is the equivalent twin choke size formula?",
    "options": [
      "Deq = d1 + d2",
      "Deq = sqrt(d1^2 + d2^2)",
      "Deq = d1 x d2",
      "Deq = d1 / d2"
    ],
    "correctIndex": 1,
    "explanation": "The areas add, so the diameters combine as a square root of the sum of squares."
  },
  {
    "question": "What is the choke / pressure-based gas volume formula?",
    "options": [
      "Q = P x (d64/64)^2 x 24",
      "Q = P / d64",
      "Q = d64 x 24",
      "Q = P x 64"
    ],
    "correctIndex": 0,
    "explanation": "Pressure in psia, the choke size in 64ths squared, and 24."
  },
  {
    "question": "What does the constant 2122 belong to?",
    "options": [
      "The shrinkage factor",
      "The twin choke",
      "The gas velocity and gas volume formulas, with Q in MMscf/d",
      "The DPU chart"
    ],
    "correctIndex": 2,
    "explanation": "It appears in V = 2122 x Bg x Q / d^2, where Q is in MMscf/d and d is in inches."
  },
  {
    "question": "What does Bg mean?",
    "options": [
      "Gas formation volume factor, ft3/scf",
      "Gas gravity",
      "Barrels of gas",
      "Back pressure gauge"
    ],
    "correctIndex": 0,
    "explanation": "Bg converts a volume at the flowing pressure to standard conditions."
  },
  {
    "question": "Which equation does the oil rate from the choke use?",
    "options": [
      "Katz table",
      "Standing correlation",
      "Darcy equation",
      "Gilbert: P x D^1.89 / [435 x (GOR/1000)^0.546]"
    ],
    "correctIndex": 3,
    "explanation": "The oil flow formula is the Gilbert form."
  },
  {
    "question": "What is API gravity at 60 F from the specific gravity at 60 F?",
    "options": [
      "141.5 / SG - 131.5",
      "141.5 x SG",
      "SG / 131.5",
      "131.5 / SG"
    ],
    "correctIndex": 0,
    "explanation": "The standard API conversion from specific gravity."
  },
  {
    "question": "How is shrinkage obtained?",
    "options": [
      "Shrinkage = Bo x 60",
      "Shrinkage = API / 100",
      "Shrinkage = 1 / Bo",
      "Shrinkage = 1 - GOR"
    ],
    "correctIndex": 2,
    "explanation": "Bo = 0.9759 + 0.00012 x F^1.2, and shrinkage is 1 / Bo."
  },
  {
    "question": "What does the advanced test calculator's net oil volume include?",
    "options": [
      "Meter change only",
      "Meter change x MF x shrinkage x (1 - BSW)",
      "Meter change / MF",
      "GOR x meter change"
    ],
    "correctIndex": 1,
    "explanation": "V net = (Meter curr - Meter prev) x MF x Sh x (1 - BSW)."
  },
  {
    "question": "How does the advanced calculator scale the net volume to a daily rate?",
    "options": [
      "It multiplies by 24",
      "It divides by BSW",
      "It multiplies by the API",
      "It multiplies by 1440 / interval (min)"
    ],
    "correctIndex": 3,
    "explanation": "Qo = Vnet x (1440 / Interval) x Ctl."
  },
  {
    "question": "What is Ctl in the advanced calculator?",
    "options": [
      "The choke temperature limit",
      "The cable tension load",
      "The chart time length",
      "The volume correction factor for temperature based on API gravity"
    ],
    "correctIndex": 3,
    "explanation": "Ctl corrects the measured volume to the standard temperature using the API gravity."
  }
];


/* ===== State ===== */
let state = {
  currentIndex: 0,
  answers: Array(questions.length).fill(null),
  timeLeft: 480, // 8 minutes for 20 questions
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
    state.timeLeft = 480;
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
