// js/app.js
// Main Application Logic (Firebase compat SDK)

let questionsUnsubscribe = null;
let answersUnsubscribe = null;
let allQuestionsCache = [];

// ====== Auth State Handler for Navbar ======
function syncNavAuth(user) {
  const profileNav = document.getElementById('profileNavLink');
  const loginNav = document.getElementById('loginNavLink');
  const logoutBtn = document.getElementById('logoutNavBtn');
  const mobileProfile = document.getElementById('mobileProfileLink');
  const mobileLogin = document.getElementById('mobileLoginLink');
  const mobileLogout = document.getElementById('mobileLogoutBtn');

  if (user) {
    if (profileNav) profileNav.style.display = 'inline-block';
    if (loginNav) loginNav.style.display = 'none';
    if (logoutBtn) logoutBtn.style.display = 'inline-block';
    if (mobileProfile) mobileProfile.style.display = 'block';
    if (mobileLogin) mobileLogin.style.display = 'none';
    if (mobileLogout) mobileLogout.style.display = 'block';
  } else {
    if (profileNav) profileNav.style.display = 'none';
    if (loginNav) loginNav.style.display = 'inline-block';
    if (logoutBtn) logoutBtn.style.display = 'none';
    if (mobileProfile) mobileProfile.style.display = 'none';
    if (mobileLogin) mobileLogin.style.display = 'block';
    if (mobileLogout) mobileLogout.style.display = 'none';
  }
}

function initAuthNav() {
  if (typeof auth !== 'undefined' && auth.onAuthStateChanged) {
    auth.onAuthStateChanged(syncNavAuth);
  } else {
    syncNavAuth(null);
  }

  const logoutBtn = document.getElementById('logoutNavBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      if (typeof logout === 'function') {
        await logout();
      } else if (typeof auth !== 'undefined') {
        await auth.signOut();
        window.location.href = 'login.html';
      }
    });
  }

  const mobileLogout = document.getElementById('mobileLogoutBtn');
  if (mobileLogout) {
    mobileLogout.addEventListener('click', async () => {
      if (typeof logout === 'function') {
        await logout();
      } else if (typeof auth !== 'undefined') {
        await auth.signOut();
        window.location.href = 'login.html';
      }
    });
  }
}

// ====== Initialize Page ======
document.addEventListener('DOMContentLoaded', () => {
  initAuthNav();

  const path = window.location.pathname;
  const page = path.substring(path.lastIndexOf('/') + 1).toLowerCase();

  switch (page) {
    case 'index.html':
    case 'index.html':
    case '':
      initHomePage();
      break;
    case 'ask.html':
      initAskPage();
      break;
    case 'question.html':
      initQuestionPage();
      break;
    case 'profile.html':
      initProfilePage();
      break;
  }
});

// ====== Home Page ======
function initHomePage() {
  const loadingIndicator = document.getElementById('loadingIndicator');
  const questionsContainer = document.getElementById('questionsContainer');
  const emptyState = document.getElementById('emptyState');
  const searchInput = document.getElementById('searchInput');
  const filterSelect = document.getElementById('filterSelect');

  if (!questionsContainer || !loadingIndicator || !emptyState) return;

  questionsUnsubscribe = getQuestionsRealtime((questions) => {
    allQuestionsCache = questions || [];
    displayQuestions(questions || []);
  });

  function displayQuestions(questions) {
    loadingIndicator.style.display = 'none';

    if (!questions.length) {
      questionsContainer.style.display = 'none';
      emptyState.style.display = 'block';
      return;
    }

    emptyState.style.display = 'none';
    questionsContainer.style.display = 'block';
    renderQuestions(questions);
  }

  function renderQuestions(questions) {
    questionsContainer.innerHTML = questions.map(q => `
      <div class="question-card">
        <h3 class="question-card-title">
          <a href="question.html?id=${q.id}">${escapeHtml(q.title)}</a>
        </h3>
        <p class="question-card-description">${escapeHtml(q.description)}</p>
        <div class="question-card-footer">
          <div class="question-meta">
            <span class="meta-item">Asked by <strong>${escapeHtml(q.authorName)}</strong></span>
            <span class="meta-item">${formatDate(q.createdAt)}</span>
          </div>
          <div class="ofu-question-share-actions">
            <span class="answers-badge">${q.answerCount || 0} ${(q.answerCount || 0) === 1 ? 'answer' : 'answers'}</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  function applyFilter(questions) {
    const filterValue = filterSelect ? filterSelect.value : 'newest';
    let sorted = [...questions];

    if (filterValue === 'newest') {
      sorted.sort((a, b) => {
        const timeA = a.createdAt?.seconds || 0;
        const timeB = b.createdAt?.seconds || 0;
        return timeB - timeA;
      });
    } else if (filterValue === 'most-answered') {
      sorted.sort((a, b) => (b.answerCount || 0) - (a.answerCount || 0));
    }

    displayQuestions(sorted);
  }

  if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        const term = e.target.value.trim().toLowerCase();
        if (term) {
          const filtered = allQuestionsCache.filter(q =>
            (q.title || '').toLowerCase().includes(term) ||
            (q.description || '').toLowerCase().includes(term)
          );
          applyFilter(filtered);
        } else {
          applyFilter(allQuestionsCache);
        }
      }, 300);
    });
  }

  if (filterSelect) {
    filterSelect.addEventListener('change', () => {
      const term = searchInput ? searchInput.value.trim().toLowerCase() : '';
      let filtered = [...allQuestionsCache];
      if (term) {
        filtered = filtered.filter(q =>
          (q.title || '').toLowerCase().includes(term) ||
          (q.description || '').toLowerCase().includes(term)
        );
      }
      applyFilter(filtered);
    });
  }
}

// ====== Ask Page ======
function initAskPage() {
  const authWarning = document.getElementById('authWarning');
  const askForm = document.getElementById('askQuestionForm');

  if (typeof auth !== 'undefined' && auth.onAuthStateChanged) {
    auth.onAuthStateChanged((user) => {
      if (authWarning) authWarning.style.display = user ? 'none' : 'block';
      if (askForm) askForm.style.display = user ? 'block' : 'none';
    });
  }

  if (!askForm) return;

  askForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (typeof isAuthenticated === 'function' && !isAuthenticated()) {
      alert('Please log in to ask a question');
      window.location.href = 'login.html';
      return;
    }

    const title = document.getElementById('questionTitle')?.value.trim();
    const description = document.getElementById('questionDescription')?.value.trim();
    const submitBtn = document.getElementById('submitQuestionBtn');
    const submitBtnText = document.getElementById('submitBtnText');
    const submitBtnSpinner = document.getElementById('submitBtnSpinner');
    const askError = document.getElementById('askError');
    const askSuccess = document.getElementById('askSuccess');

    if (!title || !description) {
      if (askError) {
        askError.textContent = 'Please fill all fields.';
        askError.style.display = 'block';
      }
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (submitBtnText) submitBtnText.style.display = 'none';
    if (submitBtnSpinner) submitBtnSpinner.style.display = 'inline-block';
    if (askError) askError.style.display = 'none';
    if (askSuccess) askSuccess.style.display = 'none';

    const result = await createQuestion(title, description);

    if (result.success) {
      if (askSuccess) {
        askSuccess.textContent = 'Question posted successfully! Redirecting...';
        askSuccess.style.display = 'block';
      }
      setTimeout(() => {
        window.location.href = `question.html?id=${result.questionId}`;
      }, 1200);
    } else {
      if (askError) {
        askError.textContent = result.error || 'Something went wrong.';
        askError.style.display = 'block';
      }
      if (submitBtn) submitBtn.disabled = false;
      if (submitBtnText) submitBtnText.style.display = 'inline';
      if (submitBtnSpinner) submitBtnSpinner.style.display = 'none';
    }
  });
}

// ====== Question Detail Page ======
function initQuestionPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const questionId = urlParams.get('id');

  if (!questionId) {
    alert('Question not found');
    window.location.href = 'index.html';
    return;
  }

  const questionLoadingIndicator = document.getElementById('questionLoadingIndicator');
  const questionContent = document.getElementById('questionContent');
  const answerAuthWarning = document.getElementById('answerAuthWarning');
  const answerForm = document.getElementById('answerForm');

  if (typeof auth !== 'undefined' && auth.onAuthStateChanged) {
    auth.onAuthStateChanged((user) => {
      if (answerAuthWarning) answerAuthWarning.style.display = user ? 'none' : 'block';
      if (answerForm) answerForm.style.display = user ? 'block' : 'none';
    });
  }

  loadQuestion(questionId);
  loadAnswers(questionId);

  if (answerForm) {
    answerForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (typeof isAuthenticated === 'function' && !isAuthenticated()) {
        alert('Please log in to post an answer');
        window.location.href = 'login.html';
        return;
      }

      const content = document.getElementById('answerContent')?.value.trim();
      const submitBtn = document.getElementById('submitAnswerBtn');
      const answerBtnText = document.getElementById('answerBtnText');
      const answerBtnSpinner = document.getElementById('answerBtnSpinner');
      const answerError = document.getElementById('answerError');

      if (!content) {
        if (answerError) {
          answerError.textContent = 'Please enter an answer.';
          answerError.style.display = 'block';
        }
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (answerBtnText) answerBtnText.style.display = 'none';
      if (answerBtnSpinner) answerBtnSpinner.style.display = 'inline-block';
      if (answerError) answerError.style.display = 'none';

      const result = await createAnswer(questionId, content);

      if (result.success) {
        const answerField = document.getElementById('answerContent');
        if (answerField) answerField.value = '';
        if (submitBtn) submitBtn.disabled = false;
        if (answerBtnText) answerBtnText.style.display = 'inline';
        if (answerBtnSpinner) answerBtnSpinner.style.display = 'none';
      } else if (answerError) {
        answerError.textContent = result.error || 'Something went wrong.';
        answerError.style.display = 'block';
        if (submitBtn) submitBtn.disabled = false;
        if (answerBtnText) answerBtnText.style.display = 'inline';
        if (answerBtnSpinner) answerBtnSpinner.style.display = 'none';
      }
    });
  }

  async function loadQuestion(qId) {
    const result = await getQuestionById(qId);

    if (questionLoadingIndicator) questionLoadingIndicator.style.display = 'none';

    if (result.success) {
      if (questionContent) questionContent.style.display = 'block';
      const question = result.question;

      const title = document.getElementById('questionDetailTitle');
      const author = document.getElementById('questionAuthor');
      const date = document.getElementById('questionDate');
      const body = document.getElementById('questionDetailBody');
      if (title) title.textContent = question.title || '';
      if (author) author.textContent = question.authorName || '';
      if (date) date.textContent = formatDate(question.createdAt);
      if (body) body.textContent = question.description || '';

      const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
      const deleteBtn = document.getElementById('deleteQuestionBtn');
      if (deleteBtn && currentUser && question.authorId === currentUser.uid) {
        deleteBtn.style.display = 'block';
        deleteBtn.addEventListener('click', async () => {
          if (confirm('Are you sure you want to delete this question?')) {
            const deleteResult = await deleteQuestion(qId);
            if (deleteResult.success) {
              alert('Question deleted successfully');
              window.location.href = 'index.html';
            } else {
              alert('Error deleting question: ' + (deleteResult.error || 'Unknown error'));
            }
          }
        });
      }

      document.title = `${question.title || 'Question'} - Well Testing Community`;
    } else if (questionContent) {
      questionContent.innerHTML = '<div class="empty-state"><h3>Question not found</h3><a href="index.html" class="btn btn-primary">Back to Home</a></div>';
      questionContent.style.display = 'block';
    }
  }

  function loadAnswers(qId) {
    answersUnsubscribe = getAnswersRealtime(qId, (answers) => {
      const answersContainer = document.getElementById('answersContainer');
      const answersCount = document.getElementById('answersCount');
      const noAnswers = document.getElementById('noAnswers');

      if (answersCount) answersCount.textContent = String(answers.length);

      if (!answers.length) {
        if (answersContainer) answersContainer.innerHTML = '';
        if (noAnswers) noAnswers.style.display = 'block';
        return;
      }

      if (noAnswers) noAnswers.style.display = 'none';
      renderAnswers(answers, qId);
    });
  }

  function renderAnswers(answers, qId) {
    const answersContainer = document.getElementById('answersContainer');
    const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : null;

    if (!answersContainer) return;

    answersContainer.innerHTML = answers.map((answer) => {
      const hasLiked = currentUser && (answer.likedBy || []).includes(currentUser.uid);
      const canDelete = currentUser && answer.authorId === currentUser.uid;

      return `
        <div class="answer-card">
          <div class="answer-header">
            <div class="question-meta">
              <span class="meta-item">Answered by <strong>${escapeHtml(answer.authorName)}</strong></span>
              <span class="meta-item">${formatDate(answer.createdAt)}</span>
            </div>
            <div class="answer-actions">
              ${currentUser ? `
                <button class="like-btn ${hasLiked ? 'liked' : ''}" onclick="handleLikeAnswer('${answer.id}')">
                  ${hasLiked ? 'Liked' : 'Like'} ${answer.likes || 0}
                </button>
              ` : `
                <span class="like-btn">Like ${answer.likes || 0}</span>
              `}
              ${canDelete ? `
                <button class="btn btn-sm btn-danger" onclick="handleDeleteAnswer('${answer.id}', '${qId}')">Delete</button>
              ` : ''}
            </div>
          </div>
          <div class="answer-content">${escapeHtml(answer.content)}</div>
        </div>
      `;
    }).join('');
  }
}

// ====== Profile Page ======
function initProfilePage() {
  const profileLoadingIndicator = document.getElementById('profileLoadingIndicator');
  const profileContent = document.getElementById('profileContent');

  if (typeof auth === 'undefined' || !auth.onAuthStateChanged) return;

  auth.onAuthStateChanged(async (user) => {
    if (!user) {
      window.location.href = 'login.html';
      return;
    }

    if (profileLoadingIndicator) profileLoadingIndicator.style.display = 'none';
    if (profileContent) profileContent.style.display = 'block';

    const initial = (user.displayName || user.email || 'U').charAt(0).toUpperCase();
    const profileInitial = document.getElementById('profileInitial');
    const profileName = document.getElementById('profileName');
    const profileEmail = document.getElementById('profileEmail');
    if (profileInitial) profileInitial.textContent = initial;
    if (profileName) profileName.textContent = user.displayName || user.email || '';
    if (profileEmail) profileEmail.textContent = user.email || '';

    const userDataResult = await getUserData(user.uid);
    if (userDataResult.success) {
      const userData = userDataResult.userData;
      const role = document.getElementById('profileRole');
      const memberSince = document.getElementById('memberSince');
      if (role) role.textContent = userData.role === 'admin' ? 'Admin' : 'User';
      if (memberSince) memberSince.textContent = formatSimpleDate(userData.createdAt);
    }

    loadUserQuestions(user.uid);
    loadUserAnswers(user.uid);
  });

  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      tabBtns.forEach((b) => b.classList.remove('active'));
      tabContents.forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById(`${targetTab}Tab`);
      if (target) target.classList.add('active');
    });
  });

  async function loadUserQuestions(userId) {
    const container = document.getElementById('userQuestionsContainer');
    const loading = document.getElementById('userQuestionsLoading');
    const noQuestions = document.getElementById('noQuestions');
    const questionsCount = document.getElementById('questionsCount');

    if (loading) loading.style.display = 'block';

    try {
      const snap = await firebase.firestore()
        .collection('questions')
        .where('authorId', '==', userId)
        .get();

      const questions = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      if (questionsCount) questionsCount.textContent = String(questions.length);

      if (loading) loading.style.display = 'none';
      if (!questions.length) {
        if (container) container.style.display = 'none';
        if (noQuestions) noQuestions.style.display = 'block';
        return;
      }

      if (noQuestions) noQuestions.style.display = 'none';
      if (container) {
        container.style.display = 'block';
        container.innerHTML = questions.map(q => `
          <div class="profile-item">
            <a href="question.html?id=${q.id}" class="profile-item-title">${escapeHtml(q.title)}</a>
            <div class="profile-item-meta">${formatDate(q.createdAt)}</div>
          </div>
        `).join('');
      }
    } catch (err) {
      if (loading) loading.style.display = 'none';
      if (container) container.style.display = 'none';
      if (noQuestions) noQuestions.style.display = 'block';
    }
  }

  async function loadUserAnswers(userId) {
    const container = document.getElementById('userAnswersContainer');
    const loading = document.getElementById('userAnswersLoading');
    const noAnswers = document.getElementById('noAnswers');
    const answersCount = document.getElementById('answersCount');

    if (loading) loading.style.display = 'block';

    try {
      const snap = await firebase.firestore()
        .collection('answers')
        .where('authorId', '==', userId)
        .get();

      const answers = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      if (answersCount) answersCount.textContent = String(answers.length);

      if (loading) loading.style.display = 'none';
      if (!answers.length) {
        if (container) container.style.display = 'none';
        if (noAnswers) noAnswers.style.display = 'block';
        return;
      }

      if (noAnswers) noAnswers.style.display = 'none';
      if (container) {
        container.style.display = 'block';
        container.innerHTML = answers.map(a => `
          <div class="profile-item">
            <div class="profile-item-title">${escapeHtml(a.content)}</div>
            <div class="profile-item-meta">${formatDate(a.createdAt)}</div>
          </div>
        `).join('');
      }
    } catch (err) {
      if (loading) loading.style.display = 'none';
      if (container) container.style.display = 'none';
      if (noAnswers) noAnswers.style.display = 'block';
    }
  }
}

// ====== Global Actions ======
window.handleLikeAnswer = async (answerId) => {
  await toggleLikeAnswer(answerId);
};

window.handleDeleteAnswer = async (answerId, questionId) => {
  if (!confirm('Are you sure you want to delete this answer?')) return;
  const result = await deleteAnswer(answerId, questionId);
  if (!result.success) {
    alert(result.error || 'Could not delete answer');
  }
};

// ====== Helpers ======
function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatDate(timestamp) {
  if (!timestamp) return '';
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp.seconds * 1000);
  return `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
}

function formatSimpleDate(timestamp) {
  if (!timestamp) return '';
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp.seconds * 1000);
  return date.toLocaleDateString();
}

// ===== Cleanup ======
window.addEventListener('beforeunload', () => {
  if (questionsUnsubscribe) questionsUnsubscribe();
  if (answersUnsubscribe) answersUnsubscribe();
});

/* OFU public item links: native sharing, then clipboard, then manual copy. */
(()=>{'use strict';
 const root=new URL('/MNS10.github.io./',location.origin), swt=root.pathname+'branchsites/SWT-Community/';
 if(!location.pathname.startsWith(swt))return;
 const p=location.pathname.slice(swt.length), community=p===''||p==='index.html', course=/^Learn\/Courses\/[\w./%-]+\.html$/i.test(p), learn=/^Learn\/learn\.html$/i.test(p), library=p==='WTAcademy/Library/library.html', blog=p==='WTAcademy/Blog.html', dictionary=p==='WTAcademy/Dictionary.html', equations=p==='WTAcademy/Equations/Equations.html', tools=p==='WTAcademy/interactiveTools.html';
 if(!community&&!course&&!learn&&!library&&!blog&&!dictionary&&!equations&&!tools)return;
 const allow=new Set(/* Verified public destinations */["Learn/Courses/Compressor/Compressor.html","Learn/Courses/chokemanifold/chokemanifold.html","Learn/Courses/burnerboom/burnerboom.html","Learn/Courses/diverter-manifold/diverter-manifold.html","Learn/Courses/ESD/ESD.html","Learn/Courses/Basic_OilField_Calculations/Basic_OilField_Calculations.html","Learn/Courses/flowhead/flowhead.html","Learn/Courses/Field_Specialist_L1/Field_Specialist_L1.html","Learn/Courses/separator/separator.html","Learn/Courses/tanks/tanks.html","Learn/Courses/Transfer-pump/Transfer-pump.html","Learn/Courses/Well_Testing_crash_course/Well_Testing_crash_course.html","Learn/Courses/Multistage_pump/Multistage_pump.html","Learn/Courses/High_Press_Strainer/High_Press_Strainer.html","Learn/Courses/Heater/Heater.html","Learn/Courses/Gas_Oil_Ratio/Gas_Oil_Ratio.html","Learn/Courses/Oil_and_Gas_Rates_from_GOR/Oil_and_Gas_Rates_from_GOR.html","Learn/Courses/BSW_and_Water_Cut/BSW_and_Water_Cut.html","Learn/Courses/Choke_Sizing_and_Flow/Choke_Sizing_and_Flow.html","Learn/Courses/Gas_Rate_Through_Chokes/Gas_Rate_Through_Chokes.html","Learn/Courses/Unit_Conversions/Unit_Conversions.html","Learn/Courses/API_Gravity_and_Specific_Gravity/API_Gravity_and_Specific_Gravity.html","Learn/Courses/Shrinkage_Factor_and_Stock_Tank_Oil/Shrinkage_Factor_and_Stock_Tank_Oil.html","Learn/Courses/Oil_Rate_Estimation/Oil_Rate_Estimation.html","Learn/Courses/Orifice_Meter_and_Gas_Measurement/Orifice_Meter_and_Gas_Measurement.html","Learn/Courses/Liquid_Meter_Calibration_and_Meter_Factor/Liquid_Meter_Calibration_and_Meter_Factor.html","Learn/Courses/Pressure_and_Hydrostatics/Pressure_and_Hydrostatics.html","Learn/Courses/Pressure_Testing_and_Ratings/Pressure_Testing_and_Ratings.html","Learn/Courses/Pipe_and_Vessel_Wall_Thickness/Pipe_and_Vessel_Wall_Thickness.html","Learn/Courses/Separator_and_Vessel_Sizing/Separator_and_Vessel_Sizing.html","Learn/Courses/Pressure_Drop_and_Velocity/Pressure_Drop_and_Velocity.html","Learn/Courses/Tanks_and_Flow_Returns/Tanks_and_Flow_Returns.html","Learn/Courses/General_Well_Test_Calculations/General_Well_Test_Calculations.html","Learn/Courses/Chemicals_and_Pumps/Chemicals_and_Pumps.html","Learn/Courses/Electrical_and_Instrumentation/Electrical_and_Instrumentation.html","Learn/Courses/Valve_Types_Gate_Needle_Ball_Plug/Valve_Types_Gate_Needle_Ball_Plug.html","Learn/Courses/Butterfly_Globe_and_Check_Valves/Butterfly_Globe_and_Check_Valves.html","Learn/Courses/Relief_and_Control_Valves/Relief_and_Control_Valves.html","Learn/Courses/Valve_Operation_Safety/Valve_Operation_Safety.html","Learn/Courses/Sand_Production_and_Its_Effects/Sand_Production_and_Its_Effects.html","Learn/Courses/Sand_Control_Equipment/Sand_Control_Equipment.html","Learn/Courses/Well_Test_Layout/Well_Test_Layout.html","Learn/Courses/Hazardous_Areas_and_Safe_Distances/Hazardous_Areas_and_Safe_Distances.html","Learn/Courses/H2S_Heat_Radiation_and_Noise_Safety/H2S_Heat_Radiation_and_Noise_Safety.html","Learn/Courses/Steam_Exchanger/Steam_Exchanger.html","Learn/Courses/Well_Test_Burners/Well_Test_Burners.html","Learn/Courses/Separator_Controls_PCV_LCV_Sight_Glass/Separator_Controls_PCV_LCV_Sight_Glass.html","Learn/Courses/Foaming_Hydrates_and_Emulsion/Foaming_Hydrates_and_Emulsion.html","Learn/Courses/Hi_Lo_Pilots_and_the_POM_Rule/Hi_Lo_Pilots_and_the_POM_Rule.html","Learn/Courses/NPSH_and_Cavitation/NPSH_and_Cavitation.html","Learn/Courses/Gauge_and_Surge_Tank_Operation/Gauge_and_Surge_Tank_Operation.html","Learn/Courses/Safe_Rig_Up_Rig_Down_and_Pressure_Testing/Safe_Rig_Up_Rig_Down_and_Pressure_Testing.html","Learn/Courses/Wellhead_Components_and_Their_Job/Wellhead_Components_and_Their_Job.html","Learn/Courses/Piping_and_Fittings/Piping_and_Fittings.html","Learn/Courses/Well_Test_Sequences/Well_Test_Sequences.html","Learn/Courses/Skin_Factor_Explained/Skin_Factor_Explained.html","Learn/Courses/Manual_Handling_and_Back_Safety/Manual_Handling_and_Back_Safety.html","Learn/Courses/Water_Salinity_and_Chloride_Titration/Water_Salinity_and_Chloride_Titration.html","Learn/Courses/Well_Test_Planning/Well_Test_Planning.html","Learn/Courses/Pressure_Gauges/Pressure_Gauges.html","Learn/Courses/Triplex_and_Reinjection_Pumps/Triplex_and_Reinjection_Pumps.html","Learn/Courses/Debris_Catcher_and_Strainer_Basics/Debris_Catcher_and_Strainer_Basics.html","Learn/Courses/Turbine_Flow_Meter/Turbine_Flow_Meter.html","Learn/Courses/Separator_Types_and_Capacity/Separator_Types_and_Capacity.html","Learn/Courses/Water_Filtration_Basics/Water_Filtration_Basics.html","Learn/Courses/Subsea_Tree_and_BOP_Basics/Subsea_Tree_and_BOP_Basics.html","Learn/Courses/Artificial_Lift_Methods_Overview/Artificial_Lift_Methods_Overview.html","Learn/Courses/Christmas_Tree_Valves_and_Their_Roles/Christmas_Tree_Valves_and_Their_Roles.html","Learn/Courses/Wellhead_Equipment_Ratings_and_Quality_Levels/Wellhead_Equipment_Ratings_and_Quality_Levels.html","Learn/Courses/Flow_Meter_Types_Overview/Flow_Meter_Types_Overview.html","Learn/Courses/Flanges_Basics/Flanges_Basics.html","Learn/Courses/Control_Valve_Basics/Control_Valve_Basics.html","Learn/Courses/Leak_Off_Test_Basics/Leak_Off_Test_Basics.html","Learn/Courses/Drillstem_Testing_Basics/Drillstem_Testing_Basics.html","Learn/Courses/Pressure_Buildup_Test_Basics/Pressure_Buildup_Test_Basics.html","Learn/Courses/Hydrates_Safety_Basics/Hydrates_Safety_Basics.html","Learn/Courses/Reservoir_Types_and_Fluids/Reservoir_Types_and_Fluids.html","Learn/Courses/Water_Hammer_Basics/Water_Hammer_Basics.html","Learn/Courses/Pressure_Transmitter_Basics/Pressure_Transmitter_Basics.html","Learn/Courses/Multiphase_Metering_Basics/Multiphase_Metering_Basics.html","Learn/Courses/Flow_Regimes_in_Well_Testing/Flow_Regimes_in_Well_Testing.html","Learn/Courses/SCADA_and_HMI_Basics/SCADA_and_HMI_Basics.html","Learn/Courses/Flare_System_Basics/Flare_System_Basics.html","Learn/Courses/Crude_Oil_Properties_Basics/Crude_Oil_Properties_Basics.html","Learn/Courses/Drilling_Rig_Components_Overview/Drilling_Rig_Components_Overview.html","Learn/Courses/Reservoir_Rock_Properties_Basics/Reservoir_Rock_Properties_Basics.html","Learn/Courses/Scale_Wax_and_Asphaltene_Basics/Scale_Wax_and_Asphaltene_Basics.html","Learn/Courses/Seals_and_Elastomers_Basics/Seals_and_Elastomers_Basics.html","Learn/Courses/Well_Barriers_and_Integrity_Basics/Well_Barriers_and_Integrity_Basics.html","Learn/Courses/Gas_Specific_Gravity_Basics/Gas_Specific_Gravity_Basics.html","Learn/Courses/Corrosion_and_Erosion_Basics/Corrosion_and_Erosion_Basics.html","Learn/Courses/Level_Measurement_Basics/Level_Measurement_Basics.html","Learn/Courses/Temperature_Measurement_Basics/Temperature_Measurement_Basics.html","Learn/Courses/Drawdown_Test_Basics/Drawdown_Test_Basics.html","Learn/Courses/PVT_Analysis_Basics/PVT_Analysis_Basics.html","Learn/Courses/Productivity_Index_and_IPR_Basics/Productivity_Index_and_IPR_Basics.html","Learn/Courses/Gas_Well_Deliverability_Testing_Basics/Gas_Well_Deliverability_Testing_Basics.html","Learn/Courses/Well_Test_Objectives_and_Design_Basics/Well_Test_Objectives_and_Design_Basics.html","Learn/Courses/Wellbore_Storage_Basics/Wellbore_Storage_Basics.html","Learn/Courses/Pressure_Derivative_and_Diagnostic_Plots/Pressure_Derivative_and_Diagnostic_Plots.html","Learn/Courses/Reservoir_Boundaries_in_Well_Tests/Reservoir_Boundaries_in_Well_Tests.html","Learn/Courses/Downhole_Gauges_and_Memory_Recorders_Basics/Downhole_Gauges_and_Memory_Recorders_Basics.html","Learn/Courses/Rupture_Discs_and_Relief_Basics/Rupture_Discs_and_Relief_Basics.html","Learn/Courses/Rock_Types_and_Petroleum_Geology_Basics/Rock_Types_and_Petroleum_Geology_Basics.html","Learn/Courses/Volumetric_Oil_in_Place_Basics/Volumetric_Oil_in_Place_Basics.html","Learn/Courses/Well_Control_Basics/Well_Control_Basics.html","Learn/Courses/Well_Test_Fluid_Sampling_Basics/Well_Test_Fluid_Sampling_Basics.html","Learn/Courses/Instrument_Air_Basics/Instrument_Air_Basics.html","Learn/Courses/Heat_Exchanger_Basics/Heat_Exchanger_Basics.html","Learn/Courses/Material_Balance_Basics/Material_Balance_Basics.html","Learn/Courses/Well_Test_Reporting_Basics/Well_Test_Reporting_Basics.html","Learn/Courses/Pigging_Basics/Pigging_Basics.html","Learn/Courses/Perforation_Basics/Perforation_Basics.html","Learn/Courses/Acidizing_Basics/Acidizing_Basics.html","Learn/Courses/Hydraulic_Fracturing_Basics/Hydraulic_Fracturing_Basics.html","Learn/Courses/Superposition_Principle_Basics/Superposition_Principle_Basics.html","Learn/Courses/Casing_and_Well_Construction_Basics/Casing_and_Well_Construction_Basics.html","Learn/Courses/Completion_Components_Basics/Completion_Components_Basics.html","Learn/Courses/Separator_Troubleshooting_Basics/Separator_Troubleshooting_Basics.html","Learn/Courses/PD_5500_Basics/PD_5500_Basics.html","Learn/Courses/Instrument_Tubing_Valves_Fittings/Instrument_Tubing_Valves_Fittings.html","Learn/Courses/Hydrogen_Colors_Basics/Hydrogen_Colors_Basics.html","Learn/Courses/Glycol_Dehydration_Basics/Glycol_Dehydration_Basics.html","Learn/Courses/Gas_Lift_Basics/Gas_Lift_Basics.html","Learn/Courses/Choke_Types_Basics/Choke_Types_Basics.html","Learn/Courses/Nodal_Analysis_Basics/Nodal_Analysis_Basics.html","Learn/Courses/Well_Test_Equipment_Selection_Basics/Well_Test_Equipment_Selection_Basics.html","Learn/Courses/Environmentally_Friendly_Well_Testing_Basics/Environmentally_Friendly_Well_Testing_Basics.html","Learn/Courses/Rigless_Well_Testing_Basics/Rigless_Well_Testing_Basics.html","Learn/Courses/Barton_Recorder_Basics/Barton_Recorder_Basics.html","Learn/Courses/Surface_Test_Tree_Components_Basics/Surface_Test_Tree_Components_Basics.html","Learn/Courses/Surface_Safety_Valve_Basics/Surface_Safety_Valve_Basics.html","Learn/Courses/Ignition_Sources_and_Static_Electricity_Basics/Ignition_Sources_and_Static_Electricity_Basics.html","Learn/Courses/Well_Test_Types_Overview/Well_Test_Types_Overview.html","Learn/Courses/Steady_Pseudo_Steady_and_Transient_Flow_Basics/Steady_Pseudo_Steady_and_Transient_Flow_Basics.html","Learn/Courses/Non_Darcy_Turbulence_in_Gas_Wells_Basics/Non_Darcy_Turbulence_in_Gas_Wells_Basics.html","Learn/Courses/Radius_of_Investigation_and_Drainage_Radius_Basics/Radius_of_Investigation_and_Drainage_Radius_Basics.html","Learn/Courses/Skin_Types_Partial_Penetration_and_Perforation_Basics/Skin_Types_Partial_Penetration_and_Perforation_Basics.html","Learn/Courses/Type_Curve_Matching_Basics/Type_Curve_Matching_Basics.html","Learn/Courses/Decline_Curve_Analysis_Basics/Decline_Curve_Analysis_Basics.html","Learn/Courses/Real_Gas_Pseudopressure_Concept_Basics/Real_Gas_Pseudopressure_Concept_Basics.html","Learn/Courses/Flowing_Bottomhole_Pressure_from_Wellhead_Concept_Basics/Flowing_Bottomhole_Pressure_from_Wellhead_Concept_Basics.html","Learn/Courses/H2S_sweetening_unit/H2S_sweetening_unit.html","Learn/Courses/Eruption_Manifold/Eruption_Manifold.html","Learn/Courses/Diesel_Tank/Diesel_Tank.html","Learn/Courses/Corlios_Gas_Meter/Corlios_Gas_Meter.html","Learn/Courses/Centrifugal_Pump/Centrifugal_Pump.html","Learn/Courses/Estimate_of_Shrinkage_Factor/Course_Estimate_of_Shrinkage_Factor.html","Learn/Courses/DAS_Course_Level1/DAS_Course_Level1.html","Learn/Courses/API_K-Factor_Correction/Course_API_K-Factor_Correction.html","Learn/Courses/Refractometer_Water_Salinity_Basics/Refractometer_Water_Salinity_Basics.html","Learn/Courses/NORM_Awareness_for_Well_Testing/NORM_Awareness_for_Well_Testing.html","Learn/Courses/H2S_Awareness/H2S_Awareness.html","Learn/Courses/H2S_Night_Manifold_Safety/H2S_Night_Manifold_Safety.html","index.html","Learn/community-courses.html","WTAcademy/Equations/Equations.html","WTAcademy/interactiveTools.html","WTAcademy/Troubleshooting.html","WTAcademy/Library/library.html","/branchsites/College/OFU/petro/SWT/numbers/Data-acquisition/fieldnotes_lite_offline/index.html","WTAcademy/Blog.html","WTAcademy/WhoAreWe.html","simulator/index.html","News/News.html","Learn/learn.html","WTAcademy/TalkEnglish.html","WTAcademy/Dictionary.html","Bank/Bank.html","WTAcademy/3D_Models/3D_Models.html","WTAcademy/Virtual_WellTesting/mainhall.html","Learn/Courses/DAQ_FieldNotes_Pro/DAQ_FieldNotes_Pro.html","Learn/Courses/DAQ_Live_Trends/DAQ_Live_Trends.html","Learn/Courses/DAS_Channel_Quality/DAS_Channel_Quality.html","Learn/Courses/KAPPA_Saphir_Buildup/KAPPA_Saphir_Buildup.html","Learn/Courses/Fekete_FAST_FieldNotes/Fekete_FAST_FieldNotes.html","Learn/Courses/SCADA_OFU_Simulator/SCADA_OFU_Simulator.html"].map(path=>path.startsWith('/')?path.slice(1):'branchsites/SWT-Community/'+path));
 const here=(id='')=>{const u=new URL(location.pathname,location.origin);u.hash=id;return u.href;};
 const label=t=>t?.textContent.replace(/\s+/g,' ').trim()||'';
 const slug=t=>t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,68);
 function claimed(url){try{const u=new URL(url,location.href);return u.origin===location.origin&&!u.search&&allow.has(u.pathname.slice(root.pathname.length))?new URL(u.pathname,location.origin).href:null}catch{return null}}
 function toast(text){let n=document.querySelector('.ofu-share-toast');if(!n){n=document.createElement('div');n.className='ofu-share-toast';n.setAttribute('role','status');document.body.append(n);}n.textContent=text;n.hidden=false;clearTimeout(n.ofuTimer);n.ofuTimer=setTimeout(()=>n.hidden=true,2400);}
 async function copy(url){try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);return true}}catch{}const i=document.createElement('textarea');i.value=url;i.setAttribute('readonly','');Object.assign(i.style,{position:'fixed',left:'0',top:'0',opacity:'0'});const prev=document.activeElement;document.body.append(i);i.select();i.setSelectionRange(0,i.value.length);let ok=false;try{ok=document.execCommand('copy')}catch{}i.remove();prev?.focus?.();return ok;}
 async function share(title,url,text){if(typeof navigator.share==='function')try{await navigator.share({title,text,url});return}catch(e){if(e?.name==='AbortError')return;}
  if(await copy(url))toast('Link copied');else window.prompt('Copy this link:',url);}
 function button(container,title,url,text,after=false){if(!container||!title||!url||container.dataset.ofuShareAdded)return;container.dataset.ofuShareAdded='1';const b=document.createElement('button');b.className='ofu-share-btn';b.type='button';b.setAttribute('aria-label','Share '+title);b.innerHTML='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M8 6l4-4 4 4m-4-4v13"/></svg>'+(course?'Share this course':'Share');b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();share(title,url,text);});if(after==='card'){const wrap=document.createElement('div');wrap.className='ofu-share-card-wrap';container.before(wrap);wrap.append(container,b);}else if(after)container.after(b);else container.append(b);}
 function anchor(e,prefix,title){if(e.id)return e.id;const base=prefix+slug(title);let id=base,i=2;while(document.getElementById(id))id=base+'-'+i++;e.id=id;return id;}
 function questionLink(a){
  if(!a)return null;
  const u=new URL(a.href);
  if(u.origin!==location.origin||u.pathname!==swt+'question.html'||u.hash||[...u.searchParams].length!==1||!u.searchParams.get('id'))return null;
  return u.href;
 }
 function all(){
  if(community)for(const card of document.querySelectorAll('#questionsContainer .question-card')){
   const link=card.querySelector('.question-card-title a[href]');
   button(card.querySelector('.ofu-question-share-actions'),label(link),questionLink(link),'Well Testing Community question');
  }
  if(course){const h=document.querySelector('main h1,h1');button(h,label(h),here(),'Free course on the Well Testing Academy',true);}
  if(learn)for(const c of document.querySelectorAll('.library-card')){const h=c.querySelector('h4,h3');const a=c.querySelector('a[href]');button(c.querySelector('.text-div')||c,label(h),a&&claimed(a.href),'Free course on the Well Testing Academy');}
  if(learn)for(const card of document.querySelectorAll('#wt-course-grid :is(#fekete-fieldnotes,#scada-ofu-simulator)')){
   const actions=card.querySelector('.wt-course-actions');
   if(!actions||actions.querySelector('.ofu-share-btn'))continue;
   const link=actions.querySelector('.wt-open[href]');
   button(actions,label(card.querySelector('h3')),link&&claimed(link.href),'Free course on the Well Testing Academy');
  }
  if(blog)for(const c of document.querySelectorAll('article.note-card[id]'))button(c,label(c.querySelector('h3')),here(c.id),'OilField University note');
  if(library){for(const a of document.querySelectorAll('a.card-panel[download]')){const t=label(a.querySelector('h3'));button(a,t,here(anchor(a,'brief-',a.getAttribute('download').replace(/\.pdf$/i,''))),'Digital Library, Well Testing Academy','card');}
   for(const c of document.querySelectorAll('#modules-grid .module-card')){const m=c.getAttribute('onclick')?.match(/openModuleModal\('(mod-\d+)'/);const t=label(c.querySelector('h3'));if(m&&t)button(c,t,here('library-'+m[1]),'Digital Library module on the Well Testing Academy');}}
  if(dictionary)for(const s of document.querySelectorAll('section.tab-content[id]')){if(!/^tab\d+$/.test(s.id)||s.id==='tab37')continue;for(const c of s.querySelectorAll('article.card')){const title=label(c.querySelector('h3,h4'))||(s.id==='tab39'&&c.querySelector('p')?'Water Salinity and Refractometer':'');if(!title||/^new$|^soon$|^untitled$/i.test(title)||/^(coming soon|soon)$/i.test(label(c.querySelector('.card-text,p'))))continue;button(c.querySelector('.card-content')||c,title,here(anchor(c,s.id+'-card-',title)),'OilField University Dictionary');}}
  if(equations||tools)for(const c of document.querySelectorAll(equations?'.library-card,.tool-card':'.tool-card')){const t=label(c.querySelector('h4,h3,.tool-head'));if(t)button(c,t,here(anchor(c,equations?'equation-':'tool-',t)),'OilField University calculator');}
 }
 function reveal(){const k=location.hash.slice(1);if(!k)return;if(library&&/^library-mod-\d+$/.test(k)){const id=k.slice(8);if(typeof openModuleModal==='function'&&typeof ACADEMY_MODULES!=='undefined'&&ACADEMY_MODULES.some(x=>x.id===id))openModuleModal(id,0);return;}
  const el=document.getElementById(k);if(!el)return;if(dictionary){const s=el.closest('section.tab-content[id]');const action=[...document.querySelectorAll('#mobileMenuOverlay .note-item')].find(e=>e.getAttribute('onclick')?.includes("'"+s?.id+"'"));if(s&&action&&!s.classList.contains('active'))action.click();}
  if(el.dataset.ofuShareAdded||el.querySelector('.ofu-share-btn')||el.classList.contains('tool-card'))el.scrollIntoView({block:'start'});
 }
 function start(){const style=document.createElement('style');style.textContent='.ofu-share-btn{display:inline-flex;align-items:center;align-self:flex-start;width:fit-content;gap:.35rem;min-height:40px;max-width:100%;margin:.45rem .1rem .2rem;padding:.25rem .58rem;color:#a7e5ff;background:#1b2739;border:1px solid #5e7896;border-radius:.5rem;cursor:pointer;font:inherit;font-size:.78rem;line-height:1.2}.ofu-question-share-actions{display:flex;align-items:center;flex-wrap:wrap;gap:.55rem;min-width:0}.ofu-question-share-actions>.ofu-share-btn{align-self:center;margin:0}.ofu-share-btn:hover,.ofu-share-btn:focus-visible{background:#263d56;outline:2px solid #a7e5ff;outline-offset:2px}.module-card>.ofu-share-btn{align-self:flex-start}.ofu-share-card-wrap{display:flex;flex-direction:column;align-items:flex-start;min-width:0}.ofu-share-card-wrap>a{width:100%;flex:1}.ofu-share-card-wrap>a>.feature-card{height:100%;box-sizing:border-box}.ofu-share-toast{position:fixed;bottom:66px;left:50%;transform:translateX(-50%);background:#0d1a2d;color:#fff;border:1px solid #7a91aa;border-radius:.6rem;padding:.6rem 1rem;z-index:2147483000;font:inherit;pointer-events:none}.ofu-share-toast[hidden]{display:none!important}[id^="brief-"],[id^="tab"][id*="-card-"],[id^="equation-"],[id^="tool-"]{scroll-margin-top:90px}';document.head.append(style);all();
 const dynamic=document.querySelector(community?'#questionsContainer':library?'#modules-grid':learn?'main':'#does-not-exist');if(dynamic)new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>n.nodeType===1&&!n.classList.contains('ofu-share-btn'))))all();}).observe(dynamic,{childList:true,subtree:true});requestAnimationFrame(reveal);window.addEventListener('hashchange',reveal);}
 if(document.readyState==='loading')window.addEventListener('DOMContentLoaded',start,{once:true});else start();})();

// OFU Course Index: keep the original equipment tabs and put overview media in its own module.
(() => {
  const numbered = new Set([
    "SWT-Community/Learn/Courses/Compressor/Compressor.html",
    "SWT-Community/Learn/Courses/chokemanifold/chokemanifold.html",
    "SWT-Community/Learn/Courses/burnerboom/burnerboom.html",
    "SWT-Community/Learn/Courses/diverter-manifold/diverter-manifold.html",
    "SWT-Community/Learn/Courses/ESD/ESD.html",
    "SWT-Community/Learn/Courses/flowhead/flowhead.html",
    "SWT-Community/Learn/Courses/separator/separator.html",
    "SWT-Community/Learn/Courses/tanks/tanks.html",
    "SWT-Community/Learn/Courses/Transfer-pump/Transfer-pump.html"
]);
  function mountEquipmentIndex() {
    if (!numbered.has(location.pathname.split('/branchsites/').pop())) return;
    const index = document.querySelector('.tabs-container > #tab0 > .course-index');
    if (!index || typeof window.openTab !== 'function' || document.getElementById('ofu-course-video')) return;
    const layout = index.parentElement;
    const media = Array.from(layout.children).slice(0, Array.from(layout.children).indexOf(index));
    if (!media.some(el => el.querySelector('video,iframe')) || !media.every(el => el.matches('h3,.video-container-modern'))) return;
    const cards = Array.from(index.querySelectorAll(':scope > .index-card'));
    const first = cards[0];
    if (!first || !cards.every(el => el.querySelector('.index-number'))) return;
    const pane = document.createElement('div');
    pane.id = 'ofu-course-video';
    pane.className = 'big-div tab-content';
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'back-to-index';
    back.textContent = 'Back to Course Index';
    const entry = document.createElement('div');
    entry.className = 'index-card';
    entry.tabIndex = 0;
    entry.setAttribute('role', 'button');
    const number = document.createElement('div');
    number.className = 'index-number';
    number.textContent = '01';
    const info = document.createElement('div');
    info.className = 'index-info';
    const title = document.createElement('h4');
    title.textContent = 'Video lesson';
    const arrow = document.createElement('div');
    arrow.className = 'index-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';
    info.append(title);
    entry.append(number, info, arrow);
    const watch = () => { window.openTab(pane.id); back.focus({preventScroll:true}); };
    entry.addEventListener('click', watch);
    entry.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); watch(); }
    });
    back.addEventListener('click', () => {
      pane.querySelectorAll('video').forEach(video => video.pause());
      window.openTab(layout.id);
      entry.focus({preventScroll:true});
    });
    pane.append(back, ...media);
    layout.after(pane);
    cards.forEach((card, i) => { card.querySelector('.index-number').textContent = String(i + 2).padStart(2, '0'); });
    first.before(entry);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountEquipmentIndex, {once:true});
  else mountEquipmentIndex();
})();

// OFU Course Index for the audited Learn tabbed course pages. Original tabs own progress and navigation.
(() => {
  const routes = new Set([
    "SWT-Community/Learn/Courses/Basic_OilField_Calculations/Basic_OilField_Calculations.html",
    "SWT-Community/Learn/Courses/Well_Testing_crash_course/Well_Testing_crash_course.html",
    "SWT-Community/Learn/Courses/Multistage_pump/Multistage_pump.html",
    "SWT-Community/Learn/Courses/High_Press_Strainer/High_Press_Strainer.html",
    "SWT-Community/Learn/Courses/Heater/Heater.html",
    "SWT-Community/Learn/Courses/Gas_Oil_Ratio/Gas_Oil_Ratio.html",
    "SWT-Community/Learn/Courses/Oil_and_Gas_Rates_from_GOR/Oil_and_Gas_Rates_from_GOR.html",
    "SWT-Community/Learn/Courses/BSW_and_Water_Cut/BSW_and_Water_Cut.html",
    "SWT-Community/Learn/Courses/Choke_Sizing_and_Flow/Choke_Sizing_and_Flow.html",
    "SWT-Community/Learn/Courses/Gas_Rate_Through_Chokes/Gas_Rate_Through_Chokes.html",
    "SWT-Community/Learn/Courses/Unit_Conversions/Unit_Conversions.html",
    "SWT-Community/Learn/Courses/API_Gravity_and_Specific_Gravity/API_Gravity_and_Specific_Gravity.html",
    "SWT-Community/Learn/Courses/Shrinkage_Factor_and_Stock_Tank_Oil/Shrinkage_Factor_and_Stock_Tank_Oil.html",
    "SWT-Community/Learn/Courses/Oil_Rate_Estimation/Oil_Rate_Estimation.html",
    "SWT-Community/Learn/Courses/Orifice_Meter_and_Gas_Measurement/Orifice_Meter_and_Gas_Measurement.html",
    "SWT-Community/Learn/Courses/Liquid_Meter_Calibration_and_Meter_Factor/Liquid_Meter_Calibration_and_Meter_Factor.html",
    "SWT-Community/Learn/Courses/Pressure_and_Hydrostatics/Pressure_and_Hydrostatics.html",
    "SWT-Community/Learn/Courses/Pressure_Testing_and_Ratings/Pressure_Testing_and_Ratings.html",
    "SWT-Community/Learn/Courses/Pipe_and_Vessel_Wall_Thickness/Pipe_and_Vessel_Wall_Thickness.html",
    "SWT-Community/Learn/Courses/Separator_and_Vessel_Sizing/Separator_and_Vessel_Sizing.html",
    "SWT-Community/Learn/Courses/Pressure_Drop_and_Velocity/Pressure_Drop_and_Velocity.html",
    "SWT-Community/Learn/Courses/Tanks_and_Flow_Returns/Tanks_and_Flow_Returns.html",
    "SWT-Community/Learn/Courses/General_Well_Test_Calculations/General_Well_Test_Calculations.html",
    "SWT-Community/Learn/Courses/Chemicals_and_Pumps/Chemicals_and_Pumps.html",
    "SWT-Community/Learn/Courses/Electrical_and_Instrumentation/Electrical_and_Instrumentation.html",
    "SWT-Community/Learn/Courses/Valve_Types_Gate_Needle_Ball_Plug/Valve_Types_Gate_Needle_Ball_Plug.html",
    "SWT-Community/Learn/Courses/Butterfly_Globe_and_Check_Valves/Butterfly_Globe_and_Check_Valves.html",
    "SWT-Community/Learn/Courses/Relief_and_Control_Valves/Relief_and_Control_Valves.html",
    "SWT-Community/Learn/Courses/Valve_Operation_Safety/Valve_Operation_Safety.html",
    "SWT-Community/Learn/Courses/Sand_Production_and_Its_Effects/Sand_Production_and_Its_Effects.html",
    "SWT-Community/Learn/Courses/Sand_Control_Equipment/Sand_Control_Equipment.html",
    "SWT-Community/Learn/Courses/Well_Test_Layout/Well_Test_Layout.html",
    "SWT-Community/Learn/Courses/Hazardous_Areas_and_Safe_Distances/Hazardous_Areas_and_Safe_Distances.html",
    "SWT-Community/Learn/Courses/H2S_Heat_Radiation_and_Noise_Safety/H2S_Heat_Radiation_and_Noise_Safety.html",
    "SWT-Community/Learn/Courses/Steam_Exchanger/Steam_Exchanger.html",
    "SWT-Community/Learn/Courses/Well_Test_Burners/Well_Test_Burners.html",
    "SWT-Community/Learn/Courses/Separator_Controls_PCV_LCV_Sight_Glass/Separator_Controls_PCV_LCV_Sight_Glass.html",
    "SWT-Community/Learn/Courses/Foaming_Hydrates_and_Emulsion/Foaming_Hydrates_and_Emulsion.html",
    "SWT-Community/Learn/Courses/Hi_Lo_Pilots_and_the_POM_Rule/Hi_Lo_Pilots_and_the_POM_Rule.html",
    "SWT-Community/Learn/Courses/NPSH_and_Cavitation/NPSH_and_Cavitation.html",
    "SWT-Community/Learn/Courses/Gauge_and_Surge_Tank_Operation/Gauge_and_Surge_Tank_Operation.html",
    "SWT-Community/Learn/Courses/Safe_Rig_Up_Rig_Down_and_Pressure_Testing/Safe_Rig_Up_Rig_Down_and_Pressure_Testing.html",
    "SWT-Community/Learn/Courses/Wellhead_Components_and_Their_Job/Wellhead_Components_and_Their_Job.html",
    "SWT-Community/Learn/Courses/Piping_and_Fittings/Piping_and_Fittings.html",
    "SWT-Community/Learn/Courses/Well_Test_Sequences/Well_Test_Sequences.html",
    "SWT-Community/Learn/Courses/Skin_Factor_Explained/Skin_Factor_Explained.html",
    "SWT-Community/Learn/Courses/Manual_Handling_and_Back_Safety/Manual_Handling_and_Back_Safety.html",
    "SWT-Community/Learn/Courses/Water_Salinity_and_Chloride_Titration/Water_Salinity_and_Chloride_Titration.html",
    "SWT-Community/Learn/Courses/Well_Test_Planning/Well_Test_Planning.html",
    "SWT-Community/Learn/Courses/Pressure_Gauges/Pressure_Gauges.html",
    "SWT-Community/Learn/Courses/Triplex_and_Reinjection_Pumps/Triplex_and_Reinjection_Pumps.html",
    "SWT-Community/Learn/Courses/Debris_Catcher_and_Strainer_Basics/Debris_Catcher_and_Strainer_Basics.html",
    "SWT-Community/Learn/Courses/Turbine_Flow_Meter/Turbine_Flow_Meter.html",
    "SWT-Community/Learn/Courses/Separator_Types_and_Capacity/Separator_Types_and_Capacity.html",
    "SWT-Community/Learn/Courses/Water_Filtration_Basics/Water_Filtration_Basics.html",
    "SWT-Community/Learn/Courses/Subsea_Tree_and_BOP_Basics/Subsea_Tree_and_BOP_Basics.html",
    "SWT-Community/Learn/Courses/Artificial_Lift_Methods_Overview/Artificial_Lift_Methods_Overview.html",
    "SWT-Community/Learn/Courses/Christmas_Tree_Valves_and_Their_Roles/Christmas_Tree_Valves_and_Their_Roles.html",
    "SWT-Community/Learn/Courses/Wellhead_Equipment_Ratings_and_Quality_Levels/Wellhead_Equipment_Ratings_and_Quality_Levels.html",
    "SWT-Community/Learn/Courses/Flow_Meter_Types_Overview/Flow_Meter_Types_Overview.html",
    "SWT-Community/Learn/Courses/Flanges_Basics/Flanges_Basics.html",
    "SWT-Community/Learn/Courses/Control_Valve_Basics/Control_Valve_Basics.html",
    "SWT-Community/Learn/Courses/Leak_Off_Test_Basics/Leak_Off_Test_Basics.html",
    "SWT-Community/Learn/Courses/Drillstem_Testing_Basics/Drillstem_Testing_Basics.html",
    "SWT-Community/Learn/Courses/Pressure_Buildup_Test_Basics/Pressure_Buildup_Test_Basics.html",
    "SWT-Community/Learn/Courses/Hydrates_Safety_Basics/Hydrates_Safety_Basics.html",
    "SWT-Community/Learn/Courses/Reservoir_Types_and_Fluids/Reservoir_Types_and_Fluids.html",
    "SWT-Community/Learn/Courses/Water_Hammer_Basics/Water_Hammer_Basics.html",
    "SWT-Community/Learn/Courses/Pressure_Transmitter_Basics/Pressure_Transmitter_Basics.html",
    "SWT-Community/Learn/Courses/Multiphase_Metering_Basics/Multiphase_Metering_Basics.html",
    "SWT-Community/Learn/Courses/Flow_Regimes_in_Well_Testing/Flow_Regimes_in_Well_Testing.html",
    "SWT-Community/Learn/Courses/SCADA_and_HMI_Basics/SCADA_and_HMI_Basics.html",
    "SWT-Community/Learn/Courses/Flare_System_Basics/Flare_System_Basics.html",
    "SWT-Community/Learn/Courses/Crude_Oil_Properties_Basics/Crude_Oil_Properties_Basics.html",
    "SWT-Community/Learn/Courses/Drilling_Rig_Components_Overview/Drilling_Rig_Components_Overview.html",
    "SWT-Community/Learn/Courses/Reservoir_Rock_Properties_Basics/Reservoir_Rock_Properties_Basics.html",
    "SWT-Community/Learn/Courses/Scale_Wax_and_Asphaltene_Basics/Scale_Wax_and_Asphaltene_Basics.html",
    "SWT-Community/Learn/Courses/Seals_and_Elastomers_Basics/Seals_and_Elastomers_Basics.html",
    "SWT-Community/Learn/Courses/Well_Barriers_and_Integrity_Basics/Well_Barriers_and_Integrity_Basics.html",
    "SWT-Community/Learn/Courses/Gas_Specific_Gravity_Basics/Gas_Specific_Gravity_Basics.html",
    "SWT-Community/Learn/Courses/Corrosion_and_Erosion_Basics/Corrosion_and_Erosion_Basics.html",
    "SWT-Community/Learn/Courses/Level_Measurement_Basics/Level_Measurement_Basics.html",
    "SWT-Community/Learn/Courses/Temperature_Measurement_Basics/Temperature_Measurement_Basics.html",
    "SWT-Community/Learn/Courses/Drawdown_Test_Basics/Drawdown_Test_Basics.html",
    "SWT-Community/Learn/Courses/PVT_Analysis_Basics/PVT_Analysis_Basics.html",
    "SWT-Community/Learn/Courses/Productivity_Index_and_IPR_Basics/Productivity_Index_and_IPR_Basics.html",
    "SWT-Community/Learn/Courses/Gas_Well_Deliverability_Testing_Basics/Gas_Well_Deliverability_Testing_Basics.html",
    "SWT-Community/Learn/Courses/Well_Test_Objectives_and_Design_Basics/Well_Test_Objectives_and_Design_Basics.html",
    "SWT-Community/Learn/Courses/Wellbore_Storage_Basics/Wellbore_Storage_Basics.html",
    "SWT-Community/Learn/Courses/Pressure_Derivative_and_Diagnostic_Plots/Pressure_Derivative_and_Diagnostic_Plots.html",
    "SWT-Community/Learn/Courses/Reservoir_Boundaries_in_Well_Tests/Reservoir_Boundaries_in_Well_Tests.html",
    "SWT-Community/Learn/Courses/Downhole_Gauges_and_Memory_Recorders_Basics/Downhole_Gauges_and_Memory_Recorders_Basics.html",
    "SWT-Community/Learn/Courses/Rupture_Discs_and_Relief_Basics/Rupture_Discs_and_Relief_Basics.html",
    "SWT-Community/Learn/Courses/Rock_Types_and_Petroleum_Geology_Basics/Rock_Types_and_Petroleum_Geology_Basics.html",
    "SWT-Community/Learn/Courses/Volumetric_Oil_in_Place_Basics/Volumetric_Oil_in_Place_Basics.html",
    "SWT-Community/Learn/Courses/Well_Control_Basics/Well_Control_Basics.html",
    "SWT-Community/Learn/Courses/Well_Test_Fluid_Sampling_Basics/Well_Test_Fluid_Sampling_Basics.html",
    "SWT-Community/Learn/Courses/Instrument_Air_Basics/Instrument_Air_Basics.html",
    "SWT-Community/Learn/Courses/Heat_Exchanger_Basics/Heat_Exchanger_Basics.html",
    "SWT-Community/Learn/Courses/Material_Balance_Basics/Material_Balance_Basics.html",
    "SWT-Community/Learn/Courses/Well_Test_Reporting_Basics/Well_Test_Reporting_Basics.html",
    "SWT-Community/Learn/Courses/Pigging_Basics/Pigging_Basics.html",
    "SWT-Community/Learn/Courses/Perforation_Basics/Perforation_Basics.html",
    "SWT-Community/Learn/Courses/Acidizing_Basics/Acidizing_Basics.html",
    "SWT-Community/Learn/Courses/Hydraulic_Fracturing_Basics/Hydraulic_Fracturing_Basics.html",
    "SWT-Community/Learn/Courses/Superposition_Principle_Basics/Superposition_Principle_Basics.html",
    "SWT-Community/Learn/Courses/Casing_and_Well_Construction_Basics/Casing_and_Well_Construction_Basics.html",
    "SWT-Community/Learn/Courses/Completion_Components_Basics/Completion_Components_Basics.html",
    "SWT-Community/Learn/Courses/Separator_Troubleshooting_Basics/Separator_Troubleshooting_Basics.html",
    "SWT-Community/Learn/Courses/PD_5500_Basics/PD_5500_Basics.html",
    "SWT-Community/Learn/Courses/Instrument_Tubing_Valves_Fittings/Instrument_Tubing_Valves_Fittings.html",
    "SWT-Community/Learn/Courses/Hydrogen_Colors_Basics/Hydrogen_Colors_Basics.html",
    "SWT-Community/Learn/Courses/Glycol_Dehydration_Basics/Glycol_Dehydration_Basics.html",
    "SWT-Community/Learn/Courses/Gas_Lift_Basics/Gas_Lift_Basics.html",
    "SWT-Community/Learn/Courses/Choke_Types_Basics/Choke_Types_Basics.html",
    "SWT-Community/Learn/Courses/Nodal_Analysis_Basics/Nodal_Analysis_Basics.html",
    "SWT-Community/Learn/Courses/Well_Test_Equipment_Selection_Basics/Well_Test_Equipment_Selection_Basics.html",
    "SWT-Community/Learn/Courses/Environmentally_Friendly_Well_Testing_Basics/Environmentally_Friendly_Well_Testing_Basics.html",
    "SWT-Community/Learn/Courses/Rigless_Well_Testing_Basics/Rigless_Well_Testing_Basics.html",
    "SWT-Community/Learn/Courses/Barton_Recorder_Basics/Barton_Recorder_Basics.html",
    "SWT-Community/Learn/Courses/Surface_Test_Tree_Components_Basics/Surface_Test_Tree_Components_Basics.html",
    "SWT-Community/Learn/Courses/Surface_Safety_Valve_Basics/Surface_Safety_Valve_Basics.html",
    "SWT-Community/Learn/Courses/Ignition_Sources_and_Static_Electricity_Basics/Ignition_Sources_and_Static_Electricity_Basics.html",
    "SWT-Community/Learn/Courses/Well_Test_Types_Overview/Well_Test_Types_Overview.html",
    "SWT-Community/Learn/Courses/Steady_Pseudo_Steady_and_Transient_Flow_Basics/Steady_Pseudo_Steady_and_Transient_Flow_Basics.html",
    "SWT-Community/Learn/Courses/Non_Darcy_Turbulence_in_Gas_Wells_Basics/Non_Darcy_Turbulence_in_Gas_Wells_Basics.html",
    "SWT-Community/Learn/Courses/Radius_of_Investigation_and_Drainage_Radius_Basics/Radius_of_Investigation_and_Drainage_Radius_Basics.html",
    "SWT-Community/Learn/Courses/Skin_Types_Partial_Penetration_and_Perforation_Basics/Skin_Types_Partial_Penetration_and_Perforation_Basics.html",
    "SWT-Community/Learn/Courses/Type_Curve_Matching_Basics/Type_Curve_Matching_Basics.html",
    "SWT-Community/Learn/Courses/Decline_Curve_Analysis_Basics/Decline_Curve_Analysis_Basics.html",
    "SWT-Community/Learn/Courses/Real_Gas_Pseudopressure_Concept_Basics/Real_Gas_Pseudopressure_Concept_Basics.html",
    "SWT-Community/Learn/Courses/Flowing_Bottomhole_Pressure_from_Wellhead_Concept_Basics/Flowing_Bottomhole_Pressure_from_Wellhead_Concept_Basics.html",
    "SWT-Community/Learn/Courses/H2S_sweetening_unit/H2S_sweetening_unit.html",
    "SWT-Community/Learn/Courses/Eruption_Manifold/Eruption_Manifold.html",
    "SWT-Community/Learn/Courses/Diesel_Tank/Diesel_Tank.html",
    "SWT-Community/Learn/Courses/Centrifugal_Pump/Centrifugal_Pump.html",
    "SWT-Community/Learn/Courses/Estimate_of_Shrinkage_Factor/Course_Estimate_of_Shrinkage_Factor.html",
    "SWT-Community/Learn/Courses/DAS_Course_Level1/DAS_Course_Level1.html",
    "SWT-Community/Learn/Courses/Refractometer_Water_Salinity_Basics/Refractometer_Water_Salinity_Basics.html",
    "SWT-Community/Learn/Courses/NORM_Awareness_for_Well_Testing/NORM_Awareness_for_Well_Testing.html",
    "SWT-Community/Learn/Courses/H2S_Awareness/H2S_Awareness.html",
    "SWT-Community/Learn/Courses/H2S_Night_Manifold_Safety/H2S_Night_Manifold_Safety.html"
]);
  const css = `
    .ofu-course-index-view[hidden],.ofu-course-tabs-hidden{display:none!important}
    .ofu-course-index-view{max-width:1000px;margin:25px auto;padding:clamp(18px,4vw,30px);box-sizing:border-box;border-radius:18px;border:1px solid #263449;background:#101827;color:#fff;min-width:0}
    .ofu-course-index-view .ofu-index-title{border-left:5px solid #ffcc00;padding-left:14px;color:#ffcc00;font-size:clamp(1.3rem,4vw,1.75rem);margin:0 0 26px;line-height:1.5;text-align:left;overflow-wrap:anywhere}
    .ofu-course-index-view .ofu-modules-title{color:#38bdf8;font-size:1.08rem;margin:0 0 16px;text-align:left}
    .ofu-course-index-view .ofu-module-card{display:grid;grid-template-columns:46px minmax(0,1fr) 24px;align-items:center;width:100%;box-sizing:border-box;text-align:left;gap:12px;color:#f5f7ff;background:#192131;border:1px solid #303c4f;border-radius:14px;padding:14px;margin:0 0 12px;font:inherit;cursor:pointer}
    .ofu-course-index-view .ofu-module-card:hover,.ofu-course-index-view .ofu-module-card:focus-visible{border-color:#38bdf8;background:#203346}
    .ofu-course-index-view .ofu-module-count{display:grid;place-items:center;color:#00e6f6;background:#113458;min-height:44px;border-radius:11px;font-weight:700}
    .ofu-course-index-view .ofu-module-label{font-weight:700;line-height:1.45;overflow-wrap:anywhere}
    .ofu-course-index-view .ofu-module-arrow{color:#00e6f6;text-align:right}
    .tab-content>.ofu-module-back{display:inline-block;background:#102b40;color:#7dd3fc;padding:10px 14px;border:1px solid #326182;border-radius:8px;margin:12px 0 16px;font-weight:700;cursor:pointer}
    .tab-content>.ofu-module-back:hover,.tab-content>.ofu-module-back:focus-visible{border-color:#7dd3fc;background:#153951}
    @media(max-width:420px){.ofu-course-index-view .ofu-module-card{grid-template-columns:40px minmax(0,1fr) 16px;gap:10px;padding:12px}.ofu-course-index-view .ofu-module-count{min-height:40px}}
  `;
  function make(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function mount() {
    if (!routes.has(location.pathname.split('/branchsites/').pop()) || typeof window.openTab !== 'function') return;
    const tabs = document.querySelector('main .tabs-container');
    if (!tabs || tabs.querySelector('.course-index') || document.getElementById('ofu-course-index')) return;
    const panes = Array.from(tabs.querySelectorAll(':scope > .tab-content'));
    if (panes.length < 2 || !panes.every(p => /^tab\d+$/.test(p.id))) return;
    const style = document.createElement('style');
    style.textContent = css;
    document.head.append(style);
    const index = make('section', 'ofu-course-index-view');
    index.id = 'ofu-course-index';
    index.setAttribute('aria-labelledby', 'ofu-course-index-title');
    const header = tabs.closest('main').querySelector('h1');
    const course = header && header.textContent.trim();
    const title = make('h2', 'ofu-index-title', course ? `${course} \u2013 Course Index` : 'Course Index');
    title.id = 'ofu-course-index-title';
    title.tabIndex = -1;
    index.append(title, make('h3', 'ofu-modules-title', 'Course Modules'));
    let last = null;
    const showIndex = (focus) => {
      tabs.querySelectorAll('video').forEach(v => { if (!v.paused) v.pause(); });
      tabs.classList.add('ofu-course-tabs-hidden');
      index.hidden = false;
      if (focus) {
        window.scrollTo(0, 0);
        (last || title).focus({preventScroll:true});
      }
    };
    const showPane = id => {
      index.hidden = true;
      tabs.classList.remove('ofu-course-tabs-hidden');
      window.openTab(id);
    };
    let count = 0;
    panes.forEach(pane => {
      const heading = pane.querySelector('.explain-modern h3,.explain-modern h2,.explain-modern h4') || pane.querySelector('h2,h3,h4');
      const label = heading && heading.textContent.trim().replace(/\s+/g, ' ');
      const back = make('button', 'ofu-module-back', 'Back to Course Index');
      back.type = 'button';
      back.addEventListener('click', () => showIndex(true));
      pane.prepend(back);
      if (!label) return;
      const card = make('button', 'ofu-module-card');
      card.type = 'button';
      card.dataset.ofuTab = pane.id;
      const number = make('span', 'ofu-module-count', String(++count).padStart(2, '0'));
      const arrow = make('span', 'ofu-module-arrow', '\u2192');
      number.setAttribute('aria-hidden', 'true');
      arrow.setAttribute('aria-hidden', 'true');
      card.append(number, make('span', 'ofu-module-label', label), arrow);
      card.addEventListener('click', () => {
        last = card;
        showPane(pane.id);
        back.focus({preventScroll:true});
      });
      index.append(card);
    });
    tabs.before(index);
    function routeFragment() {
      let id;
      try { id = decodeURIComponent(location.hash.slice(1)); } catch (_) { return; }
      if (!id || id === index.id) { showIndex(false); return; }
      const target = document.getElementById(id) || Array.from(document.getElementsByName(id))[0];
      const pane = target && target.closest('.tab-content');
      if (pane && panes.includes(pane)) {
        showPane(pane.id);
        if (target !== pane) requestAnimationFrame(() => target.scrollIntoView());
      } else { index.hidden = true; tabs.classList.remove('ofu-course-tabs-hidden'); }
    }
    routeFragment();
    window.addEventListener('hashchange', routeFragment);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true});
  else mount();
})();
