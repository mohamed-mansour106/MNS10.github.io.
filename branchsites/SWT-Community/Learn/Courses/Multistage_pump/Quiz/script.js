const QUIZ_KEY = "quizState:" + location.pathname;
const HIGH_KEY = "highScore:" + location.pathname;
/* ===== Multistage Pump Operations Assessment (20 Questions) ===== */
const questions = [
  {
    question: "Why are multi-stage pumps used in surface well testing operations?",
    options: [
      "To drill the well faster",
      "To re-inject produced fluids such as oil and dissolved gas back into the production line or the sea line",
      "To separate gas from oil",
      "To heat the crude before the separator"
    ],
    correctIndex: 1,
    explanation: "The pumps re-inject produced hydrocarbons back into the production or sea line, supporting the Zero Flaring and Zero Dumping environmental philosophy."
  },
  {
    question: "The operating philosophy behind re-injection is:",
    options: [
      "Maximum flaring",
      "Zero Flaring and Zero Dumping, with no gas burned and no fluids disposed to the environment",
      "Dump to the nearest pit",
      "Vent gas to atmosphere"
    ],
    correctIndex: 1,
    explanation: "Zero Flaring and Zero Dumping means nothing is burned and nothing is dumped, reducing pollution of air, sea, and land."
  },
  {
    question: "Where is the center of gravity of a multi-stage pump skid during lifting?",
    options: [
      "Exactly in the middle of the skid",
      "Closer to the motor end of the skid",
      "At the suction flange",
      "At the discharge flange"
    ],
    correctIndex: 1,
    explanation: "The center of gravity sits closer to the motor end, not the middle; ignoring this can tilt or drop the pump during lifting."
  },
  {
    question: "Which lifting practice is allowed for the pump?",
    options: [
      "Chains wrapped directly on the pump body",
      "Lifting by the motor eyebolts",
      "Using the proper lifting lugs or designed cross members only",
      "Straps over the motor"
    ],
    correctIndex: 2,
    explanation: "Only the designed lifting lugs or cross members may be used; chains on the body, straps over the motor, and motor eyebolts are all forbidden, and pump-motor alignment must never be disturbed."
  },
  {
    question: "If the pump must be stored long-term, the correct preparation is:",
    options: [
      "Leave it full of produced water",
      "Fill the pump with a proper solvent and seal the inlet and outlet",
      "Drain it and leave the ports open",
      "Paint it and store it outdoors open"
    ],
    correctIndex: 1,
    explanation: "For long-term storage the pump is filled with a suitable solvent and the inlet/outlet are sealed to protect it."
  },
  {
    question: "How is adequate NPSH maintained when positioning the pump?",
    options: [
      "Place the pump far from the fluid source",
      "Place the pump close to the fluid source with sufficient liquid head",
      "Raise the pump above the tank",
      "Use a smaller suction line"
    ],
    correctIndex: 1,
    explanation: "Siting the pump close to the source with enough liquid head keeps NPSH healthy; poor NPSH leads to cavitation, vibration, and pump damage."
  },
  {
    question: "Piping connected to the pump must be installed according to:",
    options: [
      "Hydraulic Institute Standards",
      "Any convenient site practice",
      "The drilling contractor's taste",
      "No standard at all"
    ],
    correctIndex: 0,
    explanation: "Following Hydraulic Institute Standards ensures safe operation without vibration or flow problems, with piping properly supported on steel or wood supports."
  },
  {
    question: "The suction line should be kept as short as possible because:",
    options: [
      "Long suction lines look untidy",
      "A longer line means higher friction losses, pressure drop, and a higher risk of cavitation",
      "Short lines are cheaper only",
      "The course does not say why"
    ],
    correctIndex: 1,
    explanation: "The suction line directly affects pump performance and NPSH; keeping it short minimizes friction losses and cavitation risk."
  },
  {
    question: "What is the purpose of a flexible hose or expansion joint in the pump piping?",
    options: [
      "To make the line look professional",
      "To absorb thermal expansion, vibration, and pipe movement",
      "To increase the flow rate",
      "To filter the fluid"
    ],
    correctIndex: 1,
    explanation: "The flexible connection absorbs thermal expansion, vibration, and movement; without it, misalignment, leakage, and even pump failure can follow."
  },
  {
    question: "The discharge line must be rated to handle:",
    options: [
      "Only the normal operating pressure",
      "A pressure higher than the pump shut-off pressure at no-flow condition",
      "Exactly atmospheric pressure",
      "Half the suction pressure"
    ],
    correctIndex: 1,
    explanation: "The discharge line must withstand more than the pump shut-off (no-flow) pressure and suit the operating duty point."
  },
  {
    question: "Where is the relief valve discharge routed, and what must it handle?",
    options: [
      "To the flare; the full pump flow",
      "Back to the suction tank; at least the minimum flow of the pump",
      "To an open drain; the maximum gas rate",
      "To the annulus; the shut-in pressure"
    ],
    correctIndex: 1,
    explanation: "The relief valve protects the system from overpressure and returns to the suction tank, sized to handle at least the pump's minimum flow."
  },
  {
    question: "Why is a check valve installed on the discharge line?",
    options: [
      "To increase the discharge pressure",
      "To prevent backflow of fluid when the pump stops",
      "To measure the flow rate",
      "To cool the pump"
    ],
    correctIndex: 1,
    explanation: "The check valve stops fluid from flowing backward through the discharge line when the pump is off."
  },
  {
    question: "Why is an adjustable choke or VSD used at pump startup?",
    options: [
      "To make startup louder",
      "Because the pump can start at low pressure, and the auto-choke avoids running it in an unsafe upper thrust condition",
      "To save diesel only",
      "It is optional decoration"
    ],
    correctIndex: 1,
    explanation: "At startup the pump may run at low pressure, so the choke or VSD controls flow and pressure to keep the pump out of the unsafe upper thrust condition."
  },
  {
    question: "The seal pot is pressurized with nitrogen at approximately:",
    options: [
      "25 psi above the pump intake pressure",
      "500 psi above discharge pressure",
      "Exactly atmospheric pressure",
      "25 psi below intake pressure"
    ],
    correctIndex: 0,
    explanation: "Charging the seal pot about 25 psi above intake pressure keeps process fluid out of the seal system and protects the mechanical seal."
  },
  {
    question: "To keep sufficient NPSH during operation, the surge tank liquid level is kept:",
    options: [
      "At least 500 mm above the pump centerline",
      "Below the pump centerline",
      "Exactly at the suction valve",
      "It does not matter"
    ],
    correctIndex: 0,
    explanation: "Holding the surge tank level at least 500 mm above the pump centerline provides the NPSH needed to prevent vapor formation inside the pump."
  },
  {
    question: "At startup the adjustable choke is initially set at approximately:",
    options: [
      "Fully open",
      "20 percent open",
      "Fully closed",
      "90 percent open"
    ],
    correctIndex: 1,
    explanation: "Starting with the choke about 20 percent open gives a controlled startup and a gradual flow increase."
  },
  {
    question: "During operation, the pump discharge pressure is kept above the sea line or production line pressure by:",
    options: [
      "5 to 10 psig",
      "50 to 100 psig",
      "1,000 psig minimum",
      "No differential is needed"
    ],
    correctIndex: 1,
    explanation: "A differential pressure of 50-100 psig keeps flow moving through the system without overloading the pump."
  },
  {
    question: "What is the minimum allowed choke opening during operation, and why?",
    options: [
      "24/64 inch; closing below it causes excessive backpressure and equipment damage",
      "Fully closed is fine at any time",
      "1 inch; to save power",
      "There is no minimum"
    ],
    correctIndex: 0,
    explanation: "If the differential runs too low, the choke is closed gradually but never below 24/64 inch, because smaller openings create damaging backpressure."
  },
  {
    question: "After about 15 minutes of operation, what is recorded with a temperature gun?",
    options: [
      "Only the ambient temperature",
      "Pump body, motor housing, thrust chamber, and seal housing temperatures",
      "The exhaust gas only",
      "The diesel tank temperature"
    ],
    correctIndex: 1,
    explanation: "Recording pump body, motor housing, thrust chamber, and seal housing temperatures spots lubrication, cooling, or overload problems early; pressures are logged every hour."
  },
  {
    question: "Which of these is one of the key safety points for pump operation?",
    options: [
      "Start the pump with suction valves closed",
      "Never start the pump with suction valves closed and always keep a dedicated operator supervising pump and generator",
      "Reduce the choke below the minimum at night",
      "Skip temperature monitoring to save time"
    ],
    correctIndex: 1,
    explanation: "Key safety points: never start with suction valves closed, maintain NPSH, keep seal pot pressure above intake, watch temperatures, hold 50-100 psig differential, never go below the 24/64 inch choke minimum, and keep a dedicated operator on watch."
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
