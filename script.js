const holes = document.querySelectorAll(".hole");
const scoreDisplay = document.querySelector("#score");
const bestDisplay = document.querySelector("#best");
const timeDisplay = document.querySelector("#time");
const startButton = document.querySelector("#start");
const pauseButton = document.querySelector("#pause");
const restartButton = document.querySelector("#restart");
const gameOverDisplay = document.querySelector("#game-over");
const finalScoreDisplay = document.querySelector("#final-score");
const moleImage = "https://image.emojipng.com/436/16322436.png";

let score = 0;
let bestScore = Number(localStorage.getItem("moleGameBestScore")) || 0;
let timeLeft = 30000;
let moleInterval;
let clockInterval;
let gameIsRunning = false;
let gameIsPaused = false;

bestDisplay.textContent = bestScore;

function updateTimeDisplay() {
  timeDisplay.textContent = (timeLeft / 1000).toFixed(1);
}

function showMole() {
  holes.forEach((hole) => {
    hole.replaceChildren();
  });

  const randomHole = holes[Math.floor(Math.random() * holes.length)];
  const image = document.createElement("img");
  image.className = "mole-image";
  image.src = moleImage;
  image.alt = "Mole";
  randomHole.append(image);
}

function finishGame() {
  gameIsRunning = false;
  gameIsPaused = false;
  clearInterval(moleInterval);
  clearInterval(clockInterval);
  holes.forEach((hole) => {
    hole.replaceChildren();
  });

  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem("moleGameBestScore", bestScore);
    bestDisplay.textContent = bestScore;
  }

  finalScoreDisplay.textContent = score;
  gameOverDisplay.hidden = false;
  startButton.disabled = false;
  startButton.textContent = "Play Again";
  pauseButton.disabled = true;
  pauseButton.textContent = "Pause";
  restartButton.disabled = true;
}

function startTimers() {
  moleInterval = setInterval(showMole, 800);
  clockInterval = setInterval(() => {
    timeLeft -= 100;
    if (timeLeft < 0) timeLeft = 0;
    updateTimeDisplay();

    if (timeLeft === 0) {
      finishGame();
    }
  }, 100);
}

function startGame() {
  if (gameIsRunning) return;

  score = 0;
  timeLeft = 30000;
  gameIsRunning = true;
  gameIsPaused = false;
  scoreDisplay.textContent = score;
  updateTimeDisplay();
  gameOverDisplay.hidden = true;
  startButton.disabled = true;
  pauseButton.disabled = false;
  restartButton.disabled = false;
  pauseButton.textContent = "Pause";

  showMole();
  startTimers();
}

function togglePause() {
  if (!gameIsRunning) return;

  if (gameIsPaused) {
    gameIsPaused = false;
    pauseButton.textContent = "Pause";
    showMole();
    startTimers();
  } else {
    gameIsPaused = true;
    pauseButton.textContent = "Resume";
    clearInterval(moleInterval);
    clearInterval(clockInterval);
    holes.forEach((hole) => {
      hole.replaceChildren();
    });
  }
}

holes.forEach((hole) => {
  hole.addEventListener("click", () => {
    if (gameIsRunning && !gameIsPaused && hole.querySelector(".mole-image")) {
      score++;
      timeLeft += 800;
      scoreDisplay.textContent = score;
      updateTimeDisplay();
      hole.replaceChildren();
    }
  });
});

startButton.addEventListener("click", startGame);
pauseButton.addEventListener("click", togglePause);
restartButton.addEventListener("click", () => {
  gameIsRunning = false;
  clearInterval(moleInterval);
  clearInterval(clockInterval);
  startGame();
});
