const QUIZ_KEY = "quizState:" + location.pathname;
const HIGH_KEY = "highScore:" + location.pathname;
/* ===== Data Acquisition System (DAS) Level 1 Assessment (20 Questions) ===== */
const questions = [
  {
    question: "What is the main job of a Data Acquisition System (DAS) during well testing?",
    options: [
      "To control the choke manifold",
      "To collect and record real-time production data from the well and test equipment",
      "To pump chemicals into the well",
      "To replace the test separator"
    ],
    correctIndex: 1,
    explanation: "The DAS continuously monitors and records parameters such as wellhead pressure, temperatures, annulus pressure, flow rates, and differential pressure during the test."
  },
  {
    question: "Which of these parameter sets is monitored by the DAS?",
    options: [
      "Mud weight, hook load, and torque",
      "Wellhead pressure, flowing temperature, annulus pressure, oil and water flow rates, gas static and differential pressure",
      "Bit depth and ROP only",
      "Casing grade and cement bond"
    ],
    correctIndex: 1,
    explanation: "The course lists WHSIP, WHFP, WHSIT, WHFT, annulus and re-injection pressures, oil and water flow rates, gas static pressure, differential pressure, and flowing temperature."
  },
  {
    question: "The abbreviation WHSIP stands for:",
    options: [
      "Well Head Shut-In Pressure",
      "Well Head Safety Isolation Point",
      "Water Holding System Inlet Pressure",
      "Wireless Hub Signal Input Port"
    ],
    correctIndex: 0,
    explanation: "WHSIP is the Well Head Shut-In Pressure, one of the key parameters recorded by the DAS."
  },
  {
    question: "Annulus pressure is the pressure:",
    options: [
      "Inside the flowline after the choke",
      "Between the tubing and the casing",
      "At the separator gas outlet",
      "Of the instrument air supply"
    ],
    correctIndex: 1,
    explanation: "The annulus pressure transmitter measures the pressure in the space between the tubing and the casing."
  },
  {
    question: "Why is the protective cap of each sensor inspected before installation?",
    options: [
      "For cosmetic reasons only",
      "A cracked or cut cap can let dirt or moisture enter the sensor and affect its performance",
      "To check the sensor color",
      "To verify the battery type"
    ],
    correctIndex: 1,
    explanation: "Cracks, cuts, stains, or scratches on the cap can allow contamination inside the sensor, which affects measurement performance."
  },
  {
    question: "Why must the serial number and equipment ID tag be verified before a job?",
    options: [
      "To confirm the correct instrument is used and keep proper traceability",
      "To calculate the gas rate",
      "To set the MODBUS address",
      "To price the equipment"
    ],
    correctIndex: 0,
    explanation: "Visible serial numbers and ID tags confirm the right instrument is deployed and keep calibration and maintenance records traceable."
  },
  {
    question: "How is the Data Logger switched ON?",
    options: [
      "By plugging in the USB cable",
      "By pressing both buttons simultaneously for about 5 seconds",
      "By shaking the unit twice",
      "By connecting the antenna"
    ],
    correctIndex: 1,
    explanation: "The logger powers on by pressing both buttons together for approximately 5 seconds."
  },
  {
    question: "Which communication protocol carries live data from the logger to the monitoring computer?",
    options: [
      "MODBUS",
      "Bluetooth",
      "HART-IP",
      "GPS"
    ],
    correctIndex: 0,
    explanation: "The logger-to-computer communication is verified over the MODBUS protocol before the test can start."
  },
  {
    question: "During the wireless Link Test with sensors close to the logger, a five-star signal indicates:",
    options: [
      "A weak connection that needs a repeater",
      "Excellent communication quality",
      "A low battery",
      "An expired certificate"
    ],
    correctIndex: 1,
    explanation: "Five stars on the link test mean the sensor-to-logger wireless communication is excellent."
  },
  {
    question: "Who is permitted to install, remove, or maintain DAS equipment?",
    options: [
      "Any crew member available",
      "Only authorized personnel such as a DAS Engineer, DAS Technician, or an approved DAS Operator",
      "The company man only",
      "The crane operator"
    ],
    correctIndex: 1,
    explanation: "Installation and maintenance are restricted to authorized DAS personnel or approved operators."
  },
  {
    question: "Where should the Data Logger be installed on location?",
    options: [
      "On top of the choke manifold",
      "Inside the Well Test Safety Caravan, protected from weather and field hazards",
      "Next to the burner boom",
      "Inside the diesel tank farm"
    ],
    correctIndex: 1,
    explanation: "The logger goes inside the safety caravan so it is protected while receiving all field sensor data."
  },
  {
    question: "The differential pressure transmitter for gas measurement is installed:",
    options: [
      "Across the Senior Daniel Gas Meter to calculate gas flow",
      "On the annulus line",
      "On the water disposal line",
      "Inside the logger case"
    ],
    correctIndex: 0,
    explanation: "The DP transmitter sits across the Daniel orifice gas meter, where its reading drives the gas flow calculation."
  },
  {
    question: "How are the external surfaces of sensors and the logger cleaned before installation?",
    options: [
      "With a pressure washer",
      "With a soft brush and a damp cloth",
      "With diesel and a wire brush",
      "With sand blasting"
    ],
    correctIndex: 1,
    explanation: "A soft brush and damp cloth remove dust, mud, and grease without damaging the equipment."
  },
  {
    question: "What is used to flush the inside of a sensor and remove moisture or corrosion?",
    options: [
      "Fresh water",
      "WD-40",
      "Glycol",
      "Nitrogen only"
    ],
    correctIndex: 1,
    explanation: "Flushing the sensor with WD-40 removes moisture, corrosion, and contaminants from the sensing area."
  },
  {
    question: "How are NPT or Autoclave process threads checked for acceptable wear?",
    options: [
      "By visual guess only",
      "With a thread gauge",
      "With a hammer test",
      "With a magnet"
    ],
    correctIndex: 1,
    explanation: "A thread gauge verifies that threaded connections are within acceptable wear limits, alongside checking for cracks, corrosion, and damage."
  },
  {
    question: "A pressure sensor's annual calibration tests it at a minimum of how many pressure points across its range?",
    options: [
      "Two points",
      "Five points",
      "Eight points",
      "Twenty-two points"
    ],
    correctIndex: 2,
    explanation: "The annual calibration checks the sensor at a minimum of eight pressure points across its measuring range."
  },
  {
    question: "When must a sensor be removed from service and recalibrated?",
    options: [
      "If its certificate expired or its accuracy is outside +/-1% of full scale",
      "If the paint is scratched",
      "If the battery is new",
      "Once every ten years"
    ],
    correctIndex: 0,
    explanation: "Any sensor with an expired certificate or accuracy beyond +/-1% of full scale is pulled from service until recalibrated."
  },
  {
    question: "Pressure sensor recalibration in the workshop is performed using:",
    options: [
      "A certified Master Dead Weight Tester with the manufacturer's Data Port Manager software",
      "A hand pump and a field gauge",
      "The wellhead pressure itself",
      "A multimeter only"
    ],
    correctIndex: 0,
    explanation: "Pressure sensors are tested against a certified Master Dead Weight Tester using the manufacturer's calibration software, then re-stamped and re-certified."
  },
  {
    question: "The Data Logger communicates with all wireless field units using which network layout?",
    options: [
      "A ring network",
      "A star network, with every sensor sending directly to the logger",
      "A mesh network with no hub",
      "A wired daisy chain"
    ],
    correctIndex: 1,
    explanation: "In the star network each wireless field unit talks directly to the logger, which acts as the communication hub of the whole DAS."
  },
  {
    question: "Which statement about field unit batteries is correct?",
    options: [
      "Batteries are changed on the rig floor during the test",
      "Only the approved TADIRAN TL-2200/S 3.6V lithium battery is used, and replacement is done indoors, never in a hazardous area",
      "Any AA batteries will work",
      "A LOW BAT warning can be ignored for a year"
    ],
    correctIndex: 1,
    explanation: "Replacement uses only the approved TADIRAN lithium C-size battery, must be done indoors, within one month of the LOW BAT warning, with correct polarity (red wire positive) and care for the ribbon cable."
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
