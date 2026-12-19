const QUIZ_KEY = "quizState:" + location.pathname;
const HIGH_KEY = "highScore:" + location.pathname;
/* ===== Well Testing Crash Course Assessment (20 Questions) ===== */
const questions = [
  {
    question: "What is Well Testing?",
    options: [
      "Drilling a new well to total depth",
      "The process of measuring and evaluating a well's production under controlled operating conditions",
      "Cementing the casing in place",
      "Abandoning a dry well"
    ],
    correctIndex: 1,
    explanation: "Well testing measures how a well behaves while producing or after being shut in, to understand the reservoir and predict future production."
  },
  {
    question: "Which three operating parameters are recorded during a well test?",
    options: [
      "Depth, weight on bit, and torque",
      "Pressure, Temperature, and Flow Rate/Volume",
      "Mud weight, viscosity, and pH",
      "Casing size, grade, and length"
    ],
    correctIndex: 1,
    explanation: "Engineers monitor oil, gas, and water production while recording Pressure (P), Temperature (T), and Flow Rate/Volume (V)."
  },
  {
    question: "Every well test begins by creating a pressure disturbance, which means:",
    options: [
      "Damaging the reservoir on purpose",
      "Intentionally changing the reservoir pressure by starting, stopping, or changing the production rate",
      "Injecting gas into the annulus",
      "Opening every valve on location at once"
    ],
    correctIndex: 1,
    explanation: "A pressure disturbance is a deliberate change in reservoir pressure, created by opening, shutting, or changing the rate of the well, and the pressure response is then recorded."
  },
  {
    question: "In a Drawdown test:",
    options: [
      "A long shut-in well is opened and the reservoir pressure decreases as fluids flow",
      "A flowing well is shut and the pressure recovers",
      "Gas is injected to lift the oil",
      "The choke is never touched"
    ],
    correctIndex: 0,
    explanation: "Drawdown starts production on a shut-in well; the pressure drops as fluids flow, and the response shows how easily fluids move through the reservoir."
  },
  {
    question: "In a Build-Up test:",
    options: [
      "The well is opened to full production",
      "A well that has been producing is shut in and the reservoir pressure gradually builds back toward its original value",
      "The reservoir is fractured",
      "The separator pressure is increased"
    ],
    correctIndex: 1,
    explanation: "Build-up shuts in a producing well so the pressure recovers; these tests are widely used because they give highly accurate reservoir pressure data."
  },
  {
    question: "Why do engineers also change the production rate while a well is flowing?",
    options: [
      "To create a pressure response under different production conditions",
      "To clean the flowline",
      "To empty the surge tank",
      "To test the generator"
    ],
    correctIndex: 0,
    explanation: "Increasing or reducing the rate is another way to disturb the reservoir pressure and measure the well's response under different conditions."
  },
  {
    question: "Why is regular well testing compared to checking on a person over time?",
    options: [
      "Because wells never change",
      "Because reservoirs continuously change: pressure declines, water production may rise, gas-oil ratio shifts, and productivity falls",
      "Because wells need medicine",
      "Because tests are cheap"
    ],
    correctIndex: 1,
    explanation: "Wells are like people: they change over time, and repeated testing lets engineers follow those changes and make the right production decisions."
  },
  {
    question: "Which of these is one of the main objectives of well testing?",
    options: [
      "Determine reservoir characteristics such as pressure, permeability, skin factor, and productivity index",
      "Pick the color of the Christmas tree",
      "Count the number of crew on location",
      "Measure the rig's fuel use"
    ],
    correctIndex: 0,
    explanation: "Key objectives include reservoir pressure, temperature, permeability, thickness, skin factor, boundaries, productivity index, gas deliverability, and AOFP."
  },
  {
    question: "The skin factor obtained from a well test indicates:",
    options: [
      "The roughness of the flowline",
      "Formation damage around the wellbore",
      "The thickness of the separator wall",
      "The API gravity of the oil"
    ],
    correctIndex: 1,
    explanation: "Skin factor quantifies formation damage near the wellbore, one of the reservoir properties a test reveals."
  },
  {
    question: "AOFP stands for:",
    options: [
      "Absolute Open Flow Potential",
      "Actual Oil Flowing Pressure",
      "Annual Operational Field Plan",
      "Adjusted Orifice Flow Point"
    ],
    correctIndex: 0,
    explanation: "AOFP (Absolute Open Flow Potential) is part of the gas deliverability evaluation made possible by well testing."
  },
  {
    question: "Why are fluid samples collected during a well test?",
    options: [
      "For souvenir bottles",
      "They are sent to the laboratory for PVT analysis to determine the physical properties of the reservoir fluids",
      "To check the color only",
      "To fill the sample catcher for disposal"
    ],
    correctIndex: 1,
    explanation: "Representative samples go to PVT analysis, which defines the physical behavior of the reservoir oil, gas, and water."
  },
  {
    question: "Repeated well tests over the life of a field support:",
    options: [
      "Nothing, one test is enough",
      "Reservoir management: optimizing production, monitoring performance, and improving recovery",
      "Faster drilling only",
      "Pipeline painting schedules"
    ],
    correctIndex: 1,
    explanation: "Good well testing leads to better reservoir management, higher oil recovery, safer operations, and more accurate production forecasting."
  },
  {
    question: "Gas hydrates form when:",
    options: [
      "Water vapor is present, pressure drops suddenly, and gas temperature decreases rapidly",
      "The oil is too hot",
      "The separator is too large",
      "The gas contains no water at all"
    ],
    correctIndex: 0,
    explanation: "Hydrates are ice-like crystals that form when a wet gas stream sees a sudden pressure drop and rapid temperature drop, and they can plug chokes, flowlines, and separators."
  },
  {
    question: "How does an indirect fired heater prevent hydrate formation?",
    options: [
      "By cooling the gas further",
      "By raising the gas temperature before the pressure reduction point",
      "By removing all water with a filter",
      "By increasing the pressure drop"
    ],
    correctIndex: 1,
    explanation: "Heating the gas upstream of the choke keeps its temperature above the hydrate formation zone after the pressure drops."
  },
  {
    question: "Heating crude oil during cold weather operations helps because it:",
    options: [
      "Dissolves wax deposits, prevents new wax, reduces viscosity, and improves flow",
      "Increases the wax appearance temperature",
      "Makes the oil heavier",
      "Has no effect on flow"
    ],
    correctIndex: 0,
    explanation: "Below the wax appearance temperature, wax deposits in pipelines; heating dissolves wax and lowers viscosity so the crude moves more easily."
  },
  {
    question: "Why does heating help with stable oil-water emulsions?",
    options: [
      "It makes the emulsion stronger",
      "It reduces viscosity and weakens the emulsion so oil and water separate more easily",
      "It turns the water into gas",
      "It increases the water cut"
    ],
    correctIndex: 1,
    explanation: "Heat lowers the fluid viscosity and breaks down the emulsion, improving oil-water separation, especially from high water cut wells."
  },
  {
    question: "How does heating improve three-phase separator performance with foaming crudes?",
    options: [
      "It increases foam stability",
      "It reduces foam stability and improves gas-liquid and oil-water separation",
      "It plugs the foam breaker",
      "It has no effect on foam"
    ],
    correctIndex: 1,
    explanation: "Heating weakens foam, which improves gas-liquid and oil-water separation and raises overall separator efficiency."
  },
  {
    question: "Indirect fired heaters are supplied as:",
    options: [
      "Skid-mounted, self-contained units needing minimal site installation",
      "Permanent concrete structures",
      "Subsea-only equipment",
      "Truck engines"
    ],
    correctIndex: 0,
    explanation: "The heater arrives as a skid-mounted package; typical site work is erecting the chimney, connecting fuel, and filling the water/glycol heating medium."
  },
  {
    question: "After installation, how are the heater process coil and instrument piping pressure tested?",
    options: [
      "No testing is required",
      "The coil gets a hydrostatic test and the instrument piping is normally air tested at 125 psi",
      "Both are tested with produced gas",
      "Only the chimney is tested"
    ],
    correctIndex: 1,
    explanation: "A hydrostatic test verifies the process coil integrity, while the instrument piping is normally air tested at 125 psi for tightness."
  },
  {
    question: "During heater installation, the chimney stack must be:",
    options: [
      "Left in its horizontal shipping cradle",
      "Raised to the vertical position with a bolted flange connection and a high-temperature gasket",
      "Removed completely",
      "Installed inside the heater shell"
    ],
    correctIndex: 1,
    explanation: "The chimney ships horizontally, is lifted vertical, and bolted with a high-temperature gasket so combustion gases are directed safely away from personnel and equipment."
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
