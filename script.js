// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "(noun) a sudden and complete failure; a fiasco",
    answers: [
      { text: "stop", correct: false },
      { text: "problem", correct: false },
      { text: "debacle", correct: true },
      { text: "crass", correct: false },
    ],
  },
  {
    question: "(adjective) characteristic of or relating to a class or group of things; not specific",
    answers: [
      { text: "spectator", correct: false },
      { text: "generic", correct: true },
      { text: "typically", correct: false },
      { text: "common", correct: false },
    ],
  },
  {
    question: "(noun) a person who watches at a show, game, or other event",
    answers: [
      { text: "spectate", correct: false },
      { text: "player", correct: false },
      { text: "playing", correct: false },
      { text: "spectator", correct: true },
    ],
  },
  {
    question: "(verb) give all or a large part of one's time or resources to (a person, activity, or cause)",
    answers: [
      { text: "spend", correct: false },
      { text: "devote", correct: true },
      { text: "give", correct: false },
      { text: "spectate", correct: false },
    ],
  },
  {
    question: "(verb) assert or confirm as a result of one's own experience that something is true or accurately so described",
    answers: [
      { text: "nice", correct: false },
      { text: "dilapidated", correct: false },
      { text: "devote", correct: false },
      { text: "vouch", correct: true },
    ],
  },
  {
    question: "(adjective) (of a building or object) in a state of disrepair or ruin as a result of age or neglect",
    answers: [
      { text: "generic", correct: false },
      { text: "dilapidated", correct: true },
      { text: "devote", correct: false },
      { text: "accomodate", correct: false },
    ],
  },
    {
    question: "(noun) an array of resources available for a certain purpose",
    answers: [
      { text: "inventory", correct: false },
      { text: "arsenal", correct: true },
      { text: "arena", correct: false },
      { text: "self", correct: false },
    ],
  },
  {
    question: "(verb) authoritatively or urgently call on (someone) to be present, especially as a defendant or witness in a law court.",
    answers: [
      { text: "summon", correct: true },
      { text: "call", correct: false },
      { text: "ask", correct: false },
      { text: "text", correct: false },
    ],
  },
  {
    question: "(adjective) (especially of a change or distinction) so delicate or precise as to be difficult to analyze or describe.",
    answers: [
      { text: "gently", correct: false },
      { text: "slow", correct: false },
      { text: "gentle", correct: false },
      { text: "subtle", correct: true },
    ],
  },
  {
    question: "(adjective) (of a speech sound) produced in the throat; harsh-sounding",
    answers: [
      { text: "low", correct: false },
      { text: "croak", correct: false },
      { text: "gutteral", correct: true },
      { text: "devote", correct: false },
    ],
  },
   {
    question: "(verb) stand or wait around idly or without apparent purpose",
    answers: [
      { text: "disobey", correct: false },
      { text: "gutteral", correct: false },
      { text: "lioter", correct: true },
      { text: "arsenal", correct: false },
    ],
  },
     {
    question: "(adjective) lacking sensitivity, refinement, or intelligence",
    answers: [
      { text: "crass", correct: true },
      { text: "annoying", correct: false },
      { text: "generic", correct: false },
      { text: "debacle", correct: false },
    ],
  },
];

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  // reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  // reset state
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // what is dataset? it's a property of the button element that allows you to store custom data
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // optimization check
  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // Here Array.from() is used to convert the NodeList returned by answersContainer.children into an array, this is because the NodeList is not an array and we need to use the forEach method
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    // check if there are more questions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}