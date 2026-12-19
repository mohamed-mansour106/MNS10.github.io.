const QUIZ_KEY = "quizState:" + location.pathname;
const HIGH_KEY = "highScore:" + location.pathname;
/* ===== H2S Awareness Assessment (28 Questions) ===== */
const questions = [
  {
    "question": "What is H2S?",
    "options": [
      "Hydrogen sulfide, a toxic gas with two hydrogen atoms and one sulfur atom",
      "A type of oil",
      "A cooling fluid",
      "A pump part"
    ],
    "correctIndex": 0,
    "explanation": "Its formula is H2S."
  },
  {
    "question": "Can you see H2S?",
    "options": [
      "No, it is colorless",
      "Yes, it is yellow",
      "Yes, it is black smoke",
      "Only at night"
    ],
    "correctIndex": 0,
    "explanation": "The air can look normal while the gas is present."
  },
  {
    "question": "Why must you never rely on your nose to detect H2S?",
    "options": [
      "At high concentration it dulls the sense of smell, so the smell seems to disappear",
      "It has no smell at all",
      "It smells of flowers",
      "The nose is more accurate than a detector"
    ],
    "correctIndex": 0,
    "explanation": "If the smell suddenly stops, the danger may be higher, not lower."
  },
  {
    "question": "Compared with air, H2S is:",
    "options": [
      "Slightly heavier, so it collects in low places",
      "Much lighter, so it rises",
      "The same weight",
      "Always mixed evenly"
    ],
    "correctIndex": 0,
    "explanation": "Pits, cellars, tank bottoms and low areas can hold gas."
  },
  {
    "question": "What is the main danger of H2S?",
    "options": [
      "It is toxic and harms the body quickly",
      "It makes equipment hot",
      "It lowers pressure",
      "It makes noise"
    ],
    "correctIndex": 0,
    "explanation": "It is also flammable, but poisoning is the main danger."
  },
  {
    "question": "Where does H2S in a well come from?",
    "options": [
      "The reservoir, and sometimes bacteria in water and closed systems",
      "Only from the air",
      "Only from the choke",
      "From the generator"
    ],
    "correctIndex": 0,
    "explanation": "Some wells are sour (contain H2S) and some are sweet."
  },
  {
    "question": "A well was clean on earlier jobs. What should you assume now?",
    "options": [
      "Measure it every time, because H2S can appear later",
      "It is still safe, no need to check",
      "Only check once a year",
      "Ask the neighbour well"
    ],
    "correctIndex": 0,
    "explanation": "Conditions can change with production and water entry."
  },
  {
    "question": "Which equipment can hold trapped H2S?",
    "options": [
      "Separators, tanks, cellars, pits, lines and hoses",
      "Only the gauge",
      "Only the generator",
      "Only the office"
    ],
    "correctIndex": 0,
    "explanation": "Gas can be released when you open, disconnect or clean."
  },
  {
    "question": "How does H2S harm the body?",
    "options": [
      "It stops cells from using oxygen",
      "It only makes you thirsty",
      "It lowers your temperature",
      "It only dries the skin"
    ],
    "correctIndex": 0,
    "explanation": "You may be breathing but the body cannot use the oxygen."
  },
  {
    "question": "Which symptoms mean you should leave the area at once?",
    "options": [
      "Burning eyes, headache, dizziness or breathing difficulty",
      "Only hunger",
      "Only a cold hand",
      "Nothing"
    ],
    "correctIndex": 0,
    "explanation": "Do not wait. Move away from the gas, warn others and raise the alarm."
  },
  {
    "question": "A colleague collapses in a gas area. What is the right first action?",
    "options": [
      "Raise the alarm and let trained people with breathing apparatus rescue him",
      "Run in without protection",
      "Wait and watch",
      "Take off your mask"
    ],
    "correctIndex": 0,
    "explanation": "Rescuers who enter without protection can become victims too."
  },
  {
    "question": "What does ppm mean?",
    "options": [
      "Parts per million",
      "Pounds per minute",
      "Pressure per meter",
      "Pumps per mile"
    ],
    "correctIndex": 0,
    "explanation": "It is the unit used on H2S detectors."
  },
  {
    "question": "A detector alarm starts. What should you do?",
    "options": [
      "Treat it as real, leave as per the plan and report",
      "Switch it off",
      "Ignore it",
      "Move the detector to your pocket"
    ],
    "correctIndex": 0,
    "explanation": "A detector alarms because it senses gas, even if you cannot smell it."
  },
  {
    "question": "Where should a personal H2S detector be worn?",
    "options": [
      "On the chest, near the breathing zone",
      "On the ground",
      "In the cabin",
      "In a bag"
    ],
    "correctIndex": 0,
    "explanation": "It should sense the air you breathe."
  },
  {
    "question": "What is a fixed H2S monitor for?",
    "options": [
      "Watching an area such as the separator, tank or cellar and alarming everyone",
      "Measuring oil volume",
      "Heating the line",
      "Storing data"
    ],
    "correctIndex": 0,
    "explanation": "It covers the place, while personal detectors cover each person."
  },
  {
    "question": "Which breathing protection is suitable for working in H2S?",
    "options": [
      "SCBA supplied with clean air",
      "An ordinary dust mask",
      "A cloth over the mouth",
      "A cap"
    ],
    "correctIndex": 0,
    "explanation": "Ordinary filter or dust masks do not protect against H2S."
  },
  {
    "question": "What does SCBA stand for?",
    "options": [
      "Self Contained Breathing Apparatus",
      "Safe Chemical Boiler Area",
      "Standard Clean Barrel Air",
      "Surface Choke Barrier Assembly"
    ],
    "correctIndex": 0,
    "explanation": "It supplies air from a cylinder on your back."
  },
  {
    "question": "What should you check before wearing SCBA?",
    "options": [
      "Cylinder pressure, mask fit and no leaks",
      "Only the colour",
      "Only the weight",
      "Nothing"
    ],
    "correctIndex": 0,
    "explanation": "Also know how long your air lasts and leave before it runs low."
  },
  {
    "question": "Is it acceptable to remove the SCBA mask in a gas area because you feel hot?",
    "options": [
      "No, never",
      "Yes, for a short time",
      "Yes, if the wind is strong",
      "Yes, if you are experienced"
    ],
    "correctIndex": 0,
    "explanation": "One breath of high H2S can be fatal."
  },
  {
    "question": "Where should you stand when H2S may be released?",
    "options": [
      "Upwind of the source",
      "Downwind of the source",
      "Inside a pit",
      "Next to the leak"
    ],
    "correctIndex": 0,
    "explanation": "Gas moves with the wind."
  },
  {
    "question": "What shows the wind direction on a site?",
    "options": [
      "A windsock",
      "A gauge",
      "A choke",
      "A tank table"
    ],
    "correctIndex": 0,
    "explanation": "Check it before starting work and during work."
  },
  {
    "question": "In an H2S release, where should people go?",
    "options": [
      "Upwind or crosswind, to the muster point",
      "Downwind",
      "Into a low pit",
      "Into a closed cabin downwind"
    ],
    "correctIndex": 0,
    "explanation": "Use the plan agreed before the job."
  },
  {
    "question": "Why is going into a pit or cellar without measurement dangerous?",
    "options": [
      "Heavy gas collects there and does not clear easily",
      "It is too bright",
      "It has too much wind",
      "It is warm"
    ],
    "correctIndex": 0,
    "explanation": "Entry needs measurement, permit, protection and a person watching from outside."
  },
  {
    "question": "Which is a common fatal mistake with H2S?",
    "options": [
      "Turning off the detector alarm",
      "Checking the detector before work",
      "Standing upwind",
      "Wearing SCBA"
    ],
    "correctIndex": 0,
    "explanation": "The alarm is a last warning."
  },
  {
    "question": "Which sequence of actions matches the Part 7 escape advice?",
    "options": [
      "Know the wind, the escape route and the muster point before work",
      "Choose the route after a leak",
      "Ignore the wind",
      "Wait in the cabin"
    ],
    "correctIndex": 0,
    "explanation": "Ask these three questions before every job."
  },
  {
    "question": "Hydrogen sulfide is also:",
    "options": [
      "Flammable",
      "Non-flammable always",
      "A liquid at normal conditions",
      "A solid"
    ],
    "correctIndex": 0,
    "explanation": "Poisoning is still the bigger danger."
  },
  {
    "question": "A well that contains H2S is called:",
    "options": [
      "Sour",
      "Sweet",
      "Dry",
      "Neutral"
    ],
    "correctIndex": 0,
    "explanation": "A well without H2S is called sweet."
  },
  {
    "question": "Which tank is suitable for testing a well with H2S?",
    "options": [
      "A closed surge tank whose gas goes through a separate line away from the crew",
      "An open gauge tank",
      "An open pit",
      "A drum"
    ],
    "correctIndex": 0,
    "explanation": "A gauge tank is atmospheric and vents gas to the air."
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
