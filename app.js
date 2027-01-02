(() => {

  "use strict";

  // ==========================================

  // ELITE IELTS ZONE — MAIN APPLICATION

  // ==========================================

  const STORAGE_KEY = "eiz_quiz_history";

  const QUESTIONS_PER_QUIZ = 7;

  const $ = (id) => document.getElementById(id);

  const escapeHTML = (value) =>

    String(value ?? "").replace(/[&<>"']/g, (char) => ({

      "&": "&amp;",

      "<": "&lt;",

      ">": "&gt;",

      '"': "&quot;",

      "'": "&#039;"

    })[char]);

  const shuffle = (array) =>

    [...array].sort(() => Math.random() - 0.5);

  const getHistory = () => {

    try {

      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

      return Array.isArray(saved) ? saved : [];

    } catch {

      return [];

    }

  };

  const saveHistory = (history) => {

    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));

  };

  // ==========================================

  // VOCABULARY DATABASE

  // ==========================================

  const vocabularySets = Array.isArray(window.VOCAB_SETS)

    ? window.VOCAB_SETS

    : [];

  let activeSetIndex = 0;

  let displayedWords = [];

  let quizQuestions = [];

  let currentQuestion = 0;

  let score = 0;

  let answered = false;

  let quizFinished = false;

  // ==========================================

  // PAGE NAVIGATION

  // ==========================================

  function showPage(pageName) {

    const pageIds = [

      "home",

      "practice",

      "results",

      "vocabulary",

      "listening",

      "reading",

      "writing",

      "speaking"

    ];

    pageIds.forEach((name) => {

      const page = $(name + "Page");

      if (page) {

        page.style.display = name === pageName ? "" : "none";

      }

    });

    document.querySelectorAll("[data-go]").forEach((button) => {

      const active = button.dataset.go === pageName;

      button.classList.toggle("active", active);

      button.setAttribute("aria-current", active ? "page" : "false");

    });

    const breadcrumb = $("currentCrumb");

    if (breadcrumb) {

      breadcrumb.textContent =

        pageName.charAt(0).toUpperCase() + pageName.slice(1);

    }

    closeMobileMenu();

    window.scrollTo({ top: 0, behavior: "smooth" });

  }

  document.querySelectorAll("[data-go]").forEach((button) => {

    button.addEventListener("click", () => {

      showPage(button.dataset.go);

    });

  });

  // ==========================================

  // MOBILE MENU

  // ==========================================

  function closeMobileMenu() {

    $("sidebar")?.classList.remove("open");

    $("mobileOverlay")?.classList.remove("show");

    document.body.classList.remove("menu-open");

  }

  function toggleMobileMenu() {

    $("sidebar")?.classList.toggle("open");

    $("mobileOverlay")?.classList.toggle("show");

    const isOpen = $("sidebar")?.classList.contains("open");

    document.body.classList.toggle("menu-open", Boolean(isOpen));

  }

  $("mobileMenu")?.addEventListener("click", toggleMobileMenu);

  $("mobileOverlay")?.addEventListener("click", closeMobileMenu);

  // ==========================================

  // VOCABULARY SETS

  // ==========================================

  function renderVocabularySets() {

    const list = $("setList");

    if (!list) return;

    list.innerHTML = "";

    vocabularySets.forEach((set, index) => {

      const button = document.createElement("button");

      button.type = "button";

      button.className =

        "set-button" + (index === activeSetIndex ? " active" : "");

      button.textContent = set.title || `Vocabulary Set ${index + 1}`;

      button.addEventListener("click", () => {

        activeSetIndex = index;

        document.querySelectorAll(".set-button").forEach((item, i) => {

          item.classList.toggle("active", i === index);

        });

        renderVocabulary();

      });

      list.appendChild(button);

    });

  }

  // ==========================================

  // VOCABULARY CARDS

  // ==========================================

  function renderVocabulary() {

    const set = vocabularySets[activeSetIndex];

    const wordList = $("wordList");

    if (!set || !wordList) return;

    const words = Array.isArray(set.words) ? set.words : [];

    const eyebrow = $("setEyebrow");

    const title = $("setTitle");

    const count = $("setCount");

    if (eyebrow) eyebrow.textContent = set.level || "IELTS Vocabulary";

    if (title) title.textContent = set.title || "Vocabulary";

    if (count) count.textContent = `${words.length} words`;

    const search = $("vocabSearch")?.value.trim().toLowerCase() || "";

    displayedWords = words.filter((word) => {

      const searchable = [

        word.word,

        word.type,

        word.uz,

        word.ru,

        word.definition,

        word.example

      ].join(" ").toLowerCase();

      return searchable.includes(search);

    });

    if (!displayedWords.length) {

      wordList.innerHTML = `

        <div class="empty-state">

          <h3>No vocabulary found</h3>

          <p>Try searching for another word.</p>

        </div>

      `;

      return;

    }

    wordList.innerHTML = displayedWords.map((word) => `

      <article class="vocab-card">

        <div class="vocab-card-top">

          <h3>${escapeHTML(word.word)}</h3>

          <span class="word-type">${escapeHTML(word.type || "")}</span>

        </div>

        <p class="translation">

          🇺🇿 ${escapeHTML(word.uz || "—")}

          <span> | </span>

          🇷🇺 ${escapeHTML(word.ru || "—")}

        </p>

        <p class="word-definition">

          ${escapeHTML(word.definition || "")}

        </p>

        <div class="word-example">

          <strong>Example:</strong>

          <p>${escapeHTML(word.example || "")}</p>

        </div>

      </article>

    `).join("");

  }

  $("vocabSearch")?.addEventListener("input", renderVocabulary);

  // ==========================================

  // QUIZ GENERATOR

  // ==========================================

  function createQuiz() {

    const set = vocabularySets[activeSetIndex];

    if (!set || !Array.isArray(set.words) || set.words.length < 4) {

      alert("This vocabulary set does not have enough words for a quiz.");

      return;

    }

    const selectedWords = shuffle(set.words).slice(

      0,

      Math.min(QUESTIONS_PER_QUIZ, set.words.length)

    );

    quizQuestions = selectedWords.map((word) => {

      const wrongAnswers = shuffle(

        set.words.filter((item) => item.word !== word.word)

      ).slice(0, 3);

      const options = shuffle([

        {

          definition: word.definition,

          correct: true

        },

        ...wrongAnswers.map((item) => ({

          definition: item.definition,

          correct: false

        }))

      ]);

      return { word, options };

    });

    currentQuestion = 0;

    score = 0;

    answered = false;

    quizFinished = false;

    const panel = $("quizPanel");

    if (panel) {

      panel.style.display = "block";

      panel.scrollIntoView({ behavior: "smooth", block: "start" });

    }

    const quizTitle = $("quizTitle");

    if (quizTitle) {

      quizTitle.textContent = `${set.title} — Vocabulary Quiz`;

    }

    renderQuestion();

  }

  $("startQuiz")?.addEventListener("click", createQuiz);

  // ==========================================

  // DISPLAY QUESTION

  // ==========================================

  function renderQuestion() {

    if (quizFinished) return;

    const question = quizQuestions[currentQuestion];

    if (!question) return;

    answered = false;

    const progress = $("quizProgressBar");

    const questionNumber = $("quizQuestionNo");

    const scoreDisplay = $("quizScore");

    const questionText = $("quizQuestion");

    const optionsContainer = $("quizOptions");

    const feedback = $("quizFeedback");

    const nextButton = $("nextQuestion");

    const percentage =

      (currentQuestion / quizQuestions.length) * 100;

    if (progress) progress.style.width = `${percentage}%`;

    if (questionNumber) {

      questionNumber.textContent =

        `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

    }

    if (scoreDisplay) {

      scoreDisplay.textContent = `Score: ${score}`;

    }

    if (questionText) {

      questionText.textContent =

        `What is the correct meaning of "${question.word.word}"?`;

    }

    if (feedback) {

      feedback.textContent = "";

      feedback.className = "quiz-feedback";

    }

    if (nextButton) {

      nextButton.style.display = "none";

      nextButton.textContent =

        currentQuestion === quizQuestions.length - 1

          ? "See Results"

          : "Next Question";

    }

    if (!optionsContainer) return;

    optionsContainer.innerHTML = "";

    question.options.forEach((option, index) => {

      const button = document.createElement("button");

      button.type = "button";

      button.className = "quiz-option";

      button.textContent = option.definition;

      button.addEventListener("click", () => {

        selectAnswer(index);

      });

      optionsContainer.appendChild(button);

    });

  }

  // ==========================================

  // ANSWER CHECKING

  // ==========================================

  function selectAnswer(selectedIndex) {

    if (answered || quizFinished) return;

    answered = true;

    const question = quizQuestions[currentQuestion];

    const selected = question.options[selectedIndex];

    const correctIndex = question.options.findIndex(

      (option) => option.correct

    );

    const buttons = $("quizOptions")?.querySelectorAll("button");

    buttons?.forEach((button, index) => {

      button.disabled = true;

      if (index === correctIndex) {

        button.classList.add("correct");

      } else if (index === selectedIndex) {

        button.classList.add("incorrect");

      }

    });

    const feedback = $("quizFeedback");

    if (selected.correct) {

      score++;

      if (feedback) {

        feedback.textContent = "Correct! Excellent work.";

        feedback.className = "quiz-feedback correct";

      }

    } else {

      if (feedback) {

        feedback.textContent =

          `Not quite. The correct answer is: ${question.word.definition}`;

        feedback.className = "quiz-feedback incorrect";

      }

    }

    if ($("quizScore")) {

      $("quizScore").textContent = `Score: ${score}`;

    }

    if ($("nextQuestion")) {

      $("nextQuestion").style.display = "inline-flex";

    }

  }

  // ==========================================

  // NEXT QUESTION

  // ==========================================

  $("nextQuestion")?.addEventListener("click", () => {

    if (!answered) return;

    if (currentQuestion < quizQuestions.length - 1) {

      currentQuestion++;

      renderQuestion();

    } else {

      finishQuiz();

    }

  });

  // ==========================================

  // FINISH QUIZ

  // ==========================================

  function finishQuiz() {

    if (quizFinished) return;

    quizFinished = true;

    const total = quizQuestions.length;

    const percentage = Math.round((score / total) * 100);

    const history = getHistory();

    history.push({

      date: new Date().toISOString(),

      set: vocabularySets[activeSetIndex]?.title || "Vocabulary",

      score,

      total,

      percentage

    });

    saveHistory(history);

    if ($("quizProgressBar")) {

      $("quizProgressBar").style.width = "100%";

    }

    if ($("quizQuestionNo")) {

      $("quizQuestionNo").textContent = "Quiz completed";

    }

    if ($("quizScore")) {

      $("quizScore").textContent = `Final score: ${score}/${total}`;

    }

    if ($("quizQuestion")) {

      $("quizQuestion").textContent =

        percentage >= 85

          ? "Outstanding performance!"

          : percentage >= 60

            ? "Good work! Keep practising."

            : "Keep learning. You can improve!";

    }

    if ($("quizOptions")) {

      $("quizOptions").innerHTML = `

        <div class="quiz-result">

          <h2>${percentage}%</h2>

          <p>You answered ${score} out of ${total} questions correctly.</p>

        </div>

      `;

    }

    if ($("quizFeedback")) {

      $("quizFeedback").textContent =

        "Your result has been saved on this device.";

      $("quizFeedback").className = "quiz-feedback correct";

    }

    if ($("nextQuestion")) {

      $("nextQuestion").style.display = "none";

    }

    updateResults();

  }

  // ==========================================

  // CLOSE QUIZ

  // ==========================================

  $("closeQuiz")?.addEventListener("click", () => {

    if ($("quizPanel")) {

      $("quizPanel").style.display = "none";

    }

  });

  // ==========================================

  // RESULTS DASHBOARD

  // ==========================================

  function updateResults() {

    const history = getHistory();

    const totalQuizzes = history.length;

    const average = totalQuizzes

      ? Math.round(

          history.reduce((sum, item) => sum + item.percentage, 0) /

          totalQuizzes

        )

      : 0;

    const best = totalQuizzes

      ? Math.max(...history.map((item) => item.percentage))

      : 0;

    if ($("totalQuizzes")) {

      $("totalQuizzes").textContent = totalQuizzes;

    }

    if ($("averageScore")) {

      $("averageScore").textContent = `${average}%`;

    }

    if ($("bestScore")) {

      $("bestScore").textContent = `${best}%`;

    }

    const rows = $("resultRows");

    if (!rows) return;

    if (!history.length) {

      rows.innerHTML = `

        <tr>

          <td colspan="4">No quiz results yet. Start your first quiz!</td>

        </tr>

      `;

      return;

    }

    rows.innerHTML = [...history].reverse().map((result) => `

      <tr>

        <td>${escapeHTML(result.set)}</td>

        <td>${result.score}/${result.total}</td>

        <td>${result.percentage}%</td>

        <td>${new Date(result.date).toLocaleDateString()}</td>

      </tr>

    `).join("");

  }
// ==========================================
// VOCABULARY LEVEL SELECTION
// ==========================================

function initializeVocabularyLevels() {

  const cards = Array.from(
    document.querySelectorAll("[data-vocab-level]")
  );

  const availableLevels = new Set(
    vocabularySets.map(set => set.level)
  );

  function chooseLevel(level) {

    if (!availableLevels.has(level)) {
      console.error("Vocabulary level not found:", level);
      return;
    }

    activeVocabularyLevel = level;

    const firstSetIndex = vocabularySets.findIndex(
      set => set.level === level
    );

    if (firstSetIndex !== -1) {
      activeSetIndex = firstSetIndex;
    }

    cards.forEach(card => {

      const active = card.dataset.vocabLevel === level;

      card.classList.toggle("active", active);

      card.setAttribute("aria-pressed", String(active));

    });

    if ($("vocabSearch")) {
      $("vocabSearch").value = "";
    }

    if ($("quizPanel")) {
      $("quizPanel").style.display = "none";
    }

    renderVocabularySets();

    renderVocabulary();

  }

  cards.forEach(card => {

    card.addEventListener("click", () => {
      chooseLevel(card.dataset.vocabLevel);
    });

  });

  const selectedCard = cards.find(
    card => card.classList.contains("active")
  );

  chooseLevel(
    selectedCard?.dataset.vocabLevel || "Beginner"
  );

}
  // ==========================================

  // INITIALIZE APPLICATION

  // ==========================================

  function initialize() {

    renderVocabularySets();

    renderVocabulary();

    updateResults();

    // Show homepage when the website opens.

    showPage("home");

    console.log("ELITE IELTS ZONE successfully initialized.");

  }

  initialize();

})();
/* ==========================================

   ELITE IELTS ZONE — DASHBOARD CONNECTION

========================================== */

(() => {

  const HISTORY_KEY = "eiz_quiz_history";

  function getElement(id) {

    return document.getElementById(id);

  }

  function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({

      "&": "&amp;",

      "<": "&lt;",

      ">": "&gt;",

      '"': "&quot;",

      "'": "&#039;"

    })[char]);

  }

  function getHistory() {

    try {

      const data = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");

      return Array.isArray(data) ? data : [];

    } catch {

      return [];

    }

  }

  function getPercentage(result) {

    if (typeof result.percentage === "number") {

      return result.percentage;

    }

    const score = Number(result.score ?? 0);

    const total = Number(result.total ?? result.questions ?? 0);

    return total > 0 ? Math.round((score / total) * 100) : 0;

  }

  function refreshDashboard() {

    const history = getHistory();

    const totalQuizzes = history.length;

    const percentages = history.map(getPercentage);

    const average = totalQuizzes

      ? Math.round(percentages.reduce((sum, value) => sum + value, 0) / totalQuizzes)

      : 0;

    const best = totalQuizzes ? Math.max(...percentages) : 0;

    const totalWords = Array.isArray(window.VOCAB_SETS)

      ? window.VOCAB_SETS.reduce((sum, set) => {

          return sum + (Array.isArray(set.words) ? set.words.length : 0);

        }, 0)

      : 0;

    if (getElement("dashTotalQuizzes")) {

      getElement("dashTotalQuizzes").textContent = totalQuizzes;

    }

    if (getElement("dashAverageScore")) {

      getElement("dashAverageScore").textContent = average + "%";

    }

    if (getElement("dashBestScore")) {

      getElement("dashBestScore").textContent = best + "%";

    }

    if (getElement("dashWordsLearned")) {

      getElement("dashWordsLearned").textContent = totalWords;

    }

    const recentResults = getElement("dashboardRecentResults");

    if (recentResults) {

      const latest = [...history].reverse().slice(0, 5);

      if (latest.length === 0) {

        recentResults.innerHTML = `

          <tr>

            <td colspan="4" class="dashboard-empty">

              Your learning activity will appear here.

            </td>

          </tr>

        `;

      } else {

        recentResults.innerHTML = latest.map(result => {

          const name = result.setName ||

                       result.set ||

                       result.title ||

                       "Vocabulary quiz";

          const score = Number(result.score ?? 0);

          const total = Number(result.total ?? result.questions ?? 0);

          const percentage = getPercentage(result);

          let dateText = "Date unavailable";

          if (result.date || result.timestamp) {

            const date = new Date(result.date || result.timestamp);

            if (!Number.isNaN(date.getTime())) {

              dateText = date.toLocaleDateString();

            }

          }

          return `

            <tr>

              <td>${escapeHTML(name)}</td>

              <td>${escapeHTML(score)}${total ? " / " + escapeHTML(total) : ""}</td>

              <td>${escapeHTML(percentage)}%</td>

              <td>${escapeHTML(dateText)}</td>

            </tr>

          `;

        }).join("");

      }

    }

  }

  function initializeDashboard() {

    const home = getElement("homePage");

    const dashboard = getElement("advancedDashboard");

    // Put the dashboard inside the homepage.

    if (home && dashboard && !home.contains(dashboard)) {

      home.appendChild(dashboard);

    }

    // Display today's date.

    const dateElement = getElement("dashboardDate");

    if (dateElement) {

      dateElement.textContent = new Date().toLocaleDateString(

        "en-GB",

        {

          weekday: "long",

          day: "numeric",

          month: "long",

          year: "numeric"

        }

      );

    }

    refreshDashboard();

  }

  if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", initializeDashboard);

  } else {

    initializeDashboard();

  }

  // Refresh when quiz results change in another tab.

  window.addEventListener("storage", refreshDashboard);

  // Refresh after quiz actions and navigation clicks.

  document.addEventListener("click", event => {

    if (event.target.closest("#nextQuestion, #startQuiz, [data-go]")) {

      setTimeout(refreshDashboard, 100);

    }

  });

})();
/* ==========================================
   VOCABULARY LEVEL SELECTOR
========================================== */

(() => {
  const allSets = Array.isArray(window.VOCAB_SETS)
    ? window.VOCAB_SETS
    : [];

  const levelCards = document.querySelectorAll("[data-vocab-level]");
  const setList = document.getElementById("setList");

  if (!levelCards.length || !setList || !allSets.length) {
    console.warn("Vocabulary level selector could not initialize.");
    return;
  }

  // Give every vocabulary set its correct title.
  allSets.forEach(set => {
    if (!set.title) {
      set.title = set.name || "Vocabulary Set";
    }
  });

  // Update the vocabulary set buttons.
  function updateSetNames() {
    const buttons = setList.querySelectorAll(".set-button");

    buttons.forEach((button, index) => {
      const set = allSets[index];

      if (set) {
        button.textContent = set.name || set.title;
      }
    });
  }

  // Display only the sets belonging to the selected level.
  function selectVocabularyLevel(level) {
    const buttons = setList.querySelectorAll(".set-button");

    let firstMatchingButton = null;

    buttons.forEach((button, index) => {
      const set = allSets[index];
      const matches = set && set.level === level;

      button.style.display = matches ? "" : "none";

      if (matches && !firstMatchingButton) {
        firstMatchingButton = button;
      }
    });

    // Highlight the selected level card.
    levelCards.forEach(card => {
      const isActive = card.dataset.vocabLevel === level;

      card.classList.toggle("active", isActive);
      card.setAttribute("aria-pressed", String(isActive));
    });

    // Open the first set in the selected level.
    if (firstMatchingButton) {
      firstMatchingButton.click();
    } else {
      console.warn("No vocabulary sets found for:", level);
    }

    // Close any quiz when changing levels.
    const quizPanel = document.getElementById("quizPanel");

    if (quizPanel) {
      quizPanel.style.display = "none";
    }

    // Clear the search field.
    const search = document.getElementById("vocabSearch");

    if (search) {
      search.value = "";
      search.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }

  // Connect each card to its level.
  levelCards.forEach(card => {
    card.addEventListener("click", () => {
      selectVocabularyLevel(card.dataset.vocabLevel);
    });
  });

  updateSetNames();

  // Beginner is the default level.
  selectVocabularyLevel("Beginner");

  console.log("EIZ vocabulary levels successfully connected.");
})();
/* VOCABULARY LEVEL DATA CHECK */

document.addEventListener("DOMContentLoaded", function () {

  const sets = window.VOCAB_SETS || [];

  console.log("Vocabulary sets loaded:", sets.length);

  console.log(
    "Beginner:",
    sets.filter(set => set.level === "Beginner").length
  );

  console.log(
    "Pre-Advanced:",
    sets.filter(set => set.level === "Pre-Advanced").length
  );

  console.log(
    "Advanced:",
    sets.filter(set => set.level === "Advanced").length
  );

});