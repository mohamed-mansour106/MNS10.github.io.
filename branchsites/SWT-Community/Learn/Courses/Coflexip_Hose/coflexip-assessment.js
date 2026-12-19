(() => {
  const passPercent = 70;
  const completedLessons = new Set();
  const byId = (id) => document.getElementById(id);
  const selectionClass = 'ring-2';
  const selectionColor = 'ring-blue-500';
  const scrollTo = (element) => element.scrollIntoView({ behavior: 'smooth' });

  function scrollToCourse() {
    scrollTo(byId('course'));
  }

  function scrollToAssessment() {
    const assessment = byId('assessment');
    assessment.classList.remove('hidden');
    scrollTo(assessment);
  }

  function markComplete(lessonNumber, button) {
    completedLessons.add(lessonNumber);
    button.innerText = '✓ Completed';
    button.className = 'bg-slate-800 text-slate-400 font-semibold px-5 py-2 rounded-xl cursor-not-allowed';
    button.disabled = true;

    const nextLesson = byId(`lesson${lessonNumber + 1}`);
    if (nextLesson) nextLesson.classList.remove('hidden');
    else byId('assessment').classList.remove('hidden');

    const lessonCount = byId('course').querySelectorAll('section[id^="lesson"]').length;
    const percent = lessonCount ? Math.round(completedLessons.size * 100 / lessonCount) : 0;
    byId('progressBar').style.width = `${percent}%`;
    byId('progressText').innerText = `${percent}%`;
  }

  function checkAnswer(button, isCorrect) {
    const options = button.parentElement.querySelectorAll('.quiz-option');
    if (button.closest('#assessment')) {
      // Mark one answer per question without giving away the answer during the exam.
      options.forEach((option) => {
        option.dataset.selected = 'false';
        option.setAttribute('aria-pressed', 'false');
        option.classList.remove(selectionClass, selectionColor);
      });
      button.dataset.selected = 'true';
      button.dataset.correct = String(isCorrect);
      button.setAttribute('aria-pressed', 'true');
      button.classList.add(selectionClass, selectionColor);
      byId('examResult').classList.add('hidden');
      byId('certificate').classList.add('hidden');
      return;
    }

    // Keep immediate feedback for the lesson practice questions.
    options.forEach((option) => {
      option.classList.remove('border-green-500', 'bg-green-950/40', 'text-green-300', 'border-red-500', 'bg-red-950/40', 'text-red-300');
      option.disabled = true;
    });
    if (isCorrect) {
      button.classList.add('border-green-500', 'bg-green-950/40', 'text-green-300');
    } else {
      button.classList.add('border-red-500', 'bg-red-950/40', 'text-red-300');
      options.forEach((option) => {
        if ((option.getAttribute('onclick') || '').includes('true')) {
          option.classList.add('border-green-500', 'bg-green-950/40', 'text-green-300');
        }
      });
    }
  }

  function calculateFieldMBR() {
    const diameter = Number(byId('hoseIdInput').value);
    if (!Number.isFinite(diameter) || diameter <= 0) return;
    const inches = 12 * diameter;
    byId('mbrInches').innerText = `${inches.toFixed(1)} Inches`;
    byId('mbrMetric').innerText = `${(inches / 12).toFixed(1)} ft (${(inches * 0.0254).toFixed(2)} m) radius`;
  }

  function submitFinalExam() {
    const assessment = byId('assessment');
    const questions = assessment.querySelectorAll('.space-y-10 > div');
    const result = byId('examResult');
    const certificate = byId('certificate');
    certificate.classList.add('hidden');
    result.classList.remove('hidden', 'border-green-500', 'border-red-500', 'bg-green-950', 'bg-red-950');

    let answered = 0;
    let score = 0;
    questions.forEach((question) => {
      const selected = question.querySelector('.quiz-option[data-selected="true"]');
      if (!selected) return;
      answered++;
      if (selected.dataset.correct === 'true') score++;
    });

    if (!questions.length || answered !== questions.length) {
      result.classList.add('border-red-500', 'bg-red-950');
      result.textContent = questions.length ? `Incomplete exam. You answered ${answered} of ${questions.length} questions.` : 'The final exam could not be loaded.';
      scrollTo(result);
      return;
    }

    const percent = Math.round(score * 100 / questions.length);
    const passed = score * 100 >= questions.length * passPercent;
    result.classList.add(passed ? 'border-green-500' : 'border-red-500', passed ? 'bg-green-950' : 'bg-red-950');
    const nextStep = passed ? 'Your certificate is ready below.' : 'You need 70% to pass. Review the lessons and try again.';
    result.textContent = `${passed ? 'Passed' : 'Review needed'}. Your score: ${score}/${questions.length} (${percent}%). ${nextStep}`;
    if (passed) certificate.classList.remove('hidden');
    scrollTo(result);
  }

  Object.assign(window, { scrollToCourse, scrollToAssessment, markComplete, checkAnswer, calculateFieldMBR, submitFinalExam });
})();
