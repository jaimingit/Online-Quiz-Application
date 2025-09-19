const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "London", "Paris", "Madrid"],
    answer: 2
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    answer: 1
  },
  {
    question: "Who wrote 'To Kill a Mockingbird'?",
    options: ["Harper Lee", "Mark Twain", "J.K. Rowling", "Jane Austen"],
    answer: 0
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: 3
  },
  {
    question: "What is 7 x 8?",
    options: ["54", "56", "64", "58"],
    answer: 1
  }
];

let current = 0;
let score = 0;
let timer = 15;
let timerInterval;

const questionBox = document.getElementById('question');
const optionsBox = document.getElementById('options');
const timerBox = document.getElementById('timer');
const nextBtn = document.getElementById('next-btn');
const resultBox = document.getElementById('result-box');
const quizBox = document.getElementById('quiz-box');
const scoreBox = document.getElementById('score');
const restartBtn = document.getElementById('restart-btn');

function showQuestion() {
  clearInterval(timerInterval);
  timer = 15;
  timerBox.textContent = `Time left: ${timer}s`;
  timerInterval = setInterval(() => {
    timer--;
    timerBox.textContent = `Time left: ${timer}s`;
    if (timer === 0) {
      clearInterval(timerInterval);
      lockOptions();
      nextBtn.disabled = false;
    }
  }, 1000);
  const q = questions[current];
  questionBox.textContent = q.question;
  optionsBox.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const li = document.createElement('li');
    li.textContent = opt;
    li.onclick = () => selectOption(idx);
    optionsBox.appendChild(li);
  });
  nextBtn.disabled = true;
}

function selectOption(idx) {
  lockOptions();
  const q = questions[current];
  const lis = optionsBox.querySelectorAll('li');
  lis[idx].classList.add(idx === q.answer ? 'correct' : 'incorrect');
  if (idx === q.answer) score++;
  nextBtn.disabled = false;
}

function lockOptions() {
  const q = questions[current];
  const lis = optionsBox.querySelectorAll('li');
  lis.forEach((li, idx) => {
    li.onclick = null;
    if (idx === q.answer) li.classList.add('correct');
  });
}

nextBtn.onclick = () => {
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  quizBox.classList.add('hidden');
  resultBox.classList.remove('hidden');
  scoreBox.textContent = `You scored ${score} out of ${questions.length}!`;
}

restartBtn.onclick = () => {
  current = 0;
  score = 0;
  quizBox.classList.remove('hidden');
  resultBox.classList.add('hidden');
  showQuestion();
};

document.addEventListener('DOMContentLoaded', showQuestion);
