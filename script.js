const startScreen = document.getElementById("start-screen");
const playBtn = document.getElementById("play-btn");
const medalsBtn = document.getElementById("medals-btn");
const exitBtn = document.getElementById("exit-btn");

const lessonScreen = document.getElementById("lesson-screen");
const playScreen = document.getElementById("play-screen");
const startBtn = document.getElementById("start-game");
const medalsScreen = document.getElementById("medals-screen");
const backBtn = document.getElementById("back-btn");

const character = document.getElementById("character");
const door = document.getElementById("door");
const questionBox = document.getElementById("question-box");
const questionText = document.getElementById("question");
const answerInput = document.getElementById("answer");
const submitBtn = document.getElementById("submit");
const feedback = document.getElementById("feedback");
const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const levelEl = document.getElementById("level");
const highscoreEl = document.getElementById("highscore");
const progressFill = document.getElementById("progress-fill");
const lessonTitle = document.getElementById("lesson-title");
const lessonText = document.getElementById("lesson-text");
const achievements = document.getElementById("achievements");
const medalsList = document.getElementById("medals-list");

let score = 0;
let lives = 3;
let level = 1;
let currentQuestion = {};
let progress = 0;
let highscore = localStorage.getItem("highscore") || 0;
let savedMedals = JSON.parse(localStorage.getItem("medals")) || [];

highscoreEl.textContent = highscore;

// --- Banco de preguntas ---
const levels = {
  1: {
    name: "Triángulos",
    formula: "A = (base × altura) / 2",
    questions: [
      { q: "Base 10, altura 4. Área?", a: 20 },
      { q: "Base 12, altura 5. Área?", a: 30 },
      { q: "Base 8, altura 7. Área?", a: 28 }
    ]
  },
  2: {
    name: "Rectángulos",
    formula: "A = base × altura",
    questions: [
      { q: "Base 6, altura 4. Área?", a: 24 },
      { q: "Base 10, altura 3. Área?", a: 30 }
    ]
  },
  3: {
    name: "Círculos",
    formula: "A = π × r² (π≈3.14)",
    questions: [
      { q: "Radio 7. Área?", a: 154 },
      { q: "Radio 5. Área?", a: 78 }
    ]
  },
  4: {
    name: "Trapecios",
    formula: "A = (B + b) × h / 2",
    questions: [
      { q: "B=10, b=6, h=4. Área?", a: 32 },
      { q: "B=8, b=4, h=5. Área?", a: 30 }
    ]
  }
};

// --- Pantalla de Inicio ---
playBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  lessonScreen.classList.remove("hidden");
  loadLesson();
});

medalsBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  medalsScreen.classList.remove("hidden");
  showMedals();
});

exitBtn.addEventListener("click", () => {
  location.reload();
});

backBtn.addEventListener("click", () => {
  medalsScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
});

// --- Lección ---
function loadLesson() {
  const lvl = levels[level];
  lessonTitle.textContent = `Nivel ${level}: ${lvl.name}`;
  lessonText.textContent = `Fórmula: ${lvl.formula}`;
}

startBtn.addEventListener("click", () => {
  lessonScreen.classList.add("hidden");
  playScreen.classList.remove("hidden");
});

// --- Juego ---
function showQuestion() {
  const lvl = levels[level];
  currentQuestion = lvl.questions[Math.floor(Math.random() * lvl.questions.length)];
  questionText.textContent = currentQuestion.q;
  questionBox.classList.remove("hidden");
}

door.addEventListener("click", () => {
  showQuestion();
});

submitBtn.addEventListener("click", () => {
  const userAnswer = parseInt(answerInput.value);
  if (userAnswer === currentQuestion.a) {
    feedback.textContent = "✅ ¡Correcto!";
    score += 10;
    scoreEl.textContent = score;

    // Avance rápido
    character.style.left = "600px";

    setTimeout(() => {
      nextLevel();
    }, 500);

  } else {
    feedback.textContent = "❌ Incorrecto.";
    lives--;
    livesEl.textContent = lives;
    if (lives <= 0) {
      alert("¡Juego terminado! Puntaje: " + score);
      if (score > highscore) {
        localStorage.setItem("highscore", score);
      }
      location.reload();
    }
  }
  answerInput.value = "";
});

// --- Pasar nivel ---
function nextLevel() {
  progress += 25;
  progressFill.style.width = progress + "%";

  confetti();

  const medal = `🏅 Nivel ${level}`;
  savedMedals.push(medal);
  localStorage.setItem("medals", JSON.stringify(savedMedals));

  const medalEl = document.createElement("div");
  medalEl.classList.add("medal");
  medalEl.textContent = medal;
  achievements.appendChild(medalEl);

  if (level < Object.keys(levels).length) {
    level++;
    levelEl.textContent = level;
    character.style.left = "20px";
    door.style.display = "block";
    loadLesson();
    lessonScreen.classList.remove("hidden");
    playScreen.classList.add("hidden");
  } else {
    alert("🎉 ¡Felicidades! Completaste todos los niveles.");
    if (score > highscore) {
      localStorage.setItem("highscore", score);
    }
    location.reload();
  }
}

// --- Mostrar medallas ---
function showMedals() {
  medalsList.innerHTML = "";
  if (savedMedals.length === 0) {
    medalsList.innerHTML = "<p>Aún no tienes medallas.</p>";
  } else {
    savedMedals.forEach(m => {
      const el = document.createElement("div");
      el.classList.add("medal");
      el.textContent = m;
      medalsList.appendChild(el);
    });
  }
}
