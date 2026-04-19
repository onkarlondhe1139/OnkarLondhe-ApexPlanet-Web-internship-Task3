const quizData = [
  {
    question: "What does HTML stand for?",
    answers: ["Hyper Text Markup Language", "High Tech Language", "Hyperlinks Text", "None"],
    correct: 0
  },
  {
    question: "Which language is used for styling?",
    answers: ["HTML", "CSS", "Java", "Python"],
    correct: 1
  },
  {
    question: "Which is a JavaScript framework?",
    answers: ["React", "Django", "Laravel", "Flask"],
    correct: 0
  }
];

let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const scoreEl = document.getElementById("score");

function loadQuestion() {
  const q = quizData[current];
  questionEl.innerText = q.question;
  answersEl.innerHTML = "";

  q.answers.forEach((ans, index) => {
    const btn = document.createElement("button");
    btn.innerText = ans;
    btn.onclick = () => selectAnswer(index);
    answersEl.appendChild(btn);
  });
}

function selectAnswer(index) {
  if (index === quizData[current].correct) {
    score++;
    alert("Correct!");
  } else {
    alert("Wrong!");
  }
}

document.getElementById("nextBtn").addEventListener("click", () => {
  current++;
  if (current < quizData.length) {
    loadQuestion();
  } else {
    questionEl.innerText = "Quiz Completed!";
    answersEl.innerHTML = "";
    scoreEl.innerText = `Your Score: ${score}/${quizData.length}`;
  }
});

loadQuestion();

// API Integration
const jokeBtn = document.getElementById("jokeBtn");
const jokeEl = document.getElementById("joke");

jokeBtn.addEventListener("click", async () => {
  jokeEl.innerText = "Loading...";
  try {
    const res = await fetch("https://official-joke-api.appspot.com/random_joke");
    const data = await res.json();
    jokeEl.innerText = `${data.setup} - ${data.punchline}`;
  } catch {
    jokeEl.innerText = "Failed to load joke";
  }
});
