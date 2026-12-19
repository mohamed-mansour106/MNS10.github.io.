const QUIZ_KEY = "quizState:" + location.pathname;
const HIGH_KEY = "highScore:" + location.pathname;
/* ===== API Gravity & K-Factor Correction Assessment (20 Questions) ===== */
const questions = [
  {
    question: "What does API gravity describe about a crude oil?",
    options: [
      "Its reservoir pressure at discovery depth",
      "How heavy or light the oil is compared to water",
      "The amount of dissolved gas in the oil",
      "The water salinity of the produced fluid"
    ],
    correctIndex: 1,
    explanation: "API gravity compares the density of crude oil to water: higher API means lighter oil, lower API means heavier crude."
  },
  {
    question: "A crude oil with a high API gravity number is generally:",
    options: [
      "Lighter, lower density, and easier to flow",
      "Heavier, higher density, and harder to flow",
      "Unrelated to density completely",
      "Always heavier than water"
    ],
    correctIndex: 0,
    explanation: "The API scale is inverse to density: the higher the API, the lighter and less dense the oil, with better flow behavior and refinery value."
  },
  {
    question: "Which equation converts Specific Gravity (SG) to API gravity?",
    options: [
      "API = 131.5 / SG - 141.5",
      "API = SG x 141.5 - 131.5",
      "API = 141.5 / SG - 131.5",
      "API = 141.5 - SG x 131.5"
    ],
    correctIndex: 2,
    explanation: "API = 141.5/SG - 131.5: divide 141.5 by the specific gravity, then subtract 131.5."
  },
  {
    question: "A crude oil has a Specific Gravity of 0.85. Its API gravity is approximately:",
    options: [
      "25.0 deg API",
      "35.0 deg API",
      "45.0 deg API",
      "55.0 deg API"
    ],
    correctIndex: 1,
    explanation: "141.5 / 0.85 = 166.47, minus 131.5 gives about 35.0 deg API, a light crude."
  },
  {
    question: "Why does the petroleum industry use 60F as the reference temperature for oil measurements?",
    options: [
      "Because all tanks are kept at 60F",
      "To standardize measurements so volumes and gravities can be compared without temperature bias",
      "To raise the API number of heavy crudes",
      "To reduce tank pressure during summer"
    ],
    correctIndex: 1,
    explanation: "Using one reference temperature removes temperature bias, so operations, labs, allocation, and custody transfer all compare the same fluid at the same condition."
  },
  {
    question: "When the temperature of an oil sample increases, what happens to the sample?",
    options: [
      "It contracts and its density increases",
      "Its density stays exactly constant",
      "It expands, its density decreases, and the observed API reading rises",
      "It expands and the observed API reading falls"
    ],
    correctIndex: 2,
    explanation: "Heated oil expands: the same mass occupies more volume, density drops, and the hydrometer reads a higher observed API."
  },
  {
    question: "A sample pulled on a cold morning reads an observed API of 38.5 at 42F. The corrected API at 60F will be:",
    options: [
      "Lower than 38.5",
      "Higher than 38.5",
      "Exactly 38.5",
      "Impossible to estimate"
    ],
    correctIndex: 1,
    explanation: "Cold oil is contracted and denser, so the observed API is lower than at standard conditions. Correcting to 60F warms the oil mathematically, it expands, and the API comes out higher."
  },
  {
    question: "A tank holds exactly 1000 barrels at 60F. During the day the oil warms to 120F and the gauge shows about 1018 barrels. Why?",
    options: [
      "Extra oil entered the tank from the flowline",
      "Thermal expansion increased the volume; no extra oil was added",
      "The tank walls shrank in the heat",
      "Water evaporated from the oil"
    ],
    correctIndex: 1,
    explanation: "Heat makes the oil expand in volume only. This is why API and VCF corrections are critical in custody transfer, tank calibration, and fiscal metering."
  },
  {
    question: "What is the purpose of the Volume Correction Factor (VCF / K-Factor)?",
    options: [
      "To correct separator pressure to standard conditions",
      "To convert an oil volume measured at operating temperature back to standard conditions at 60F",
      "To measure the gas-oil ratio of the sample",
      "To increase the measured volume for sales"
    ],
    correctIndex: 1,
    explanation: "The VCF (K-Factor) converts volumes measured at line temperature back to standard 60F conditions so hot and cold readings can be compared fairly."
  },
  {
    question: "In the VCF equation, what does the coefficient alpha represent?",
    options: [
      "The thermal expansion coefficient of the crude oil",
      "The API gravity of the oil",
      "The tank diameter correction",
      "The atmospheric pressure constant"
    ],
    correctIndex: 0,
    explanation: "Alpha is the thermal expansion coefficient of the crude; delta T is the temperature difference from the 60F standard."
  },
  {
    question: "In correction calculations, delta T means:",
    options: [
      "The difference between observed temperature and the 60F standard",
      "The time the sample spent in the lab",
      "The tank holding time in days",
      "The pressure drop across the choke"
    ],
    correctIndex: 0,
    explanation: "Delta T is how far the observed temperature sits from the standard 60F condition used for correction."
  },
  {
    question: "In which field operations are API and VCF corrections most critical?",
    options: [
      "Only in classroom training examples",
      "Custody transfer, tank calibration, and fiscal metering",
      "Drilling mud mixing",
      "Pipeline coating inspection"
    ],
    correctIndex: 1,
    explanation: "The course highlights custody transfer, tank calibration, and fiscal metering, where uncorrected volumes would create real financial disputes."
  },
  {
    question: "Which set of details must be recorded together with an observed API reading in the field?",
    options: [
      "Only the tank name",
      "Observed sample temperature, instrument correction, sample condition, and reading time",
      "Only the hydrometer serial number",
      "The color of the oil"
    ],
    correctIndex: 1,
    explanation: "Accurate field notes (sample condition, instrument readings and corrections, temperature, and time) make the 60F correction reliable and auditable."
  },
  {
    question: "Why is a glass correction factor applied to the hydrometer at high sample temperatures?",
    options: [
      "The glass contracts and traps the oil",
      "Heat expands the glass hydrometer, making it more buoyant and giving an artificially high API reading",
      "The glass becomes more dense when hot",
      "It is only needed below 32F"
    ],
    correctIndex: 1,
    explanation: "At high temperature the soda-lime glass expands, the instrument displaces more volume than it was calibrated for, and without the correction the reading comes out artificially high."
  },
  {
    question: "Two samples are both at 60F. Sample A reads 42 API and Sample B reads 32 API. Which has the higher Specific Gravity?",
    options: [
      "Sample A",
      "Sample B",
      "Both are equal",
      "Specific gravity cannot be compared at 60F"
    ],
    correctIndex: 1,
    explanation: "The API scale is inverse: lower API means higher density and specific gravity, so 32 API Sample B is heavier."
  },
  {
    question: "A lab report lists an oil's Specific Gravity as 0.8251 at 60F. The API gravity is about:",
    options: [
      "30 deg API",
      "35 deg API",
      "40 deg API",
      "50 deg API"
    ],
    correctIndex: 2,
    explanation: "141.5 / 0.8251 = 171.5, minus 131.5 gives about 40 deg API."
  },
  {
    question: "Why is the API corrected to 60F before the K-Factor is calculated?",
    options: [
      "K-Factor does not use temperature at all",
      "The K-Factor calculation depends on the corrected oil properties together with the line temperature",
      "Correction doubles the accuracy of the hydrometer",
      "It is done only to fill the report"
    ],
    correctIndex: 1,
    explanation: "The K-Factor workflow feeds on the corrected oil properties (API at 60F) and the actual line temperature, so the correction must come first."
  },
  {
    question: "Where are corrected API and K-Factor values actually used in well testing work?",
    options: [
      "Well test reports, tank gauging reconciliation, allocation, and custody transfer",
      "Only for naming crude samples",
      "Only in refinery design",
      "They are never used in the field"
    ],
    correctIndex: 0,
    explanation: "Corrected values let engineers report stable oil rates, compare test periods, reconcile tank volumes, and support auditable allocation and sales measurements."
  },
  {
    question: "What does correcting a reading to 60F NOT do?",
    options: [
      "Remove temperature bias from the field reading",
      "Let different measurements be compared fairly",
      "Change the actual quality of the oil in the tank",
      "Support custody transfer records"
    ],
    correctIndex: 2,
    explanation: "Correction is a mathematical normalization of the measurement. It never changes the physical oil in the tank."
  },
  {
    question: "A hydrometer floats in a fresh separator sample at 98F. Without applying the glass correction, the observed API will read:",
    options: [
      "Artificially high",
      "Artificially low",
      "Exactly correct",
      "Zero"
    ],
    correctIndex: 0,
    explanation: "The hot oil expands the hydrometer glass, the instrument floats higher, and the uncorrected reading comes out artificially high."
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
