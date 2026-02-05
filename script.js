const startBtn = document.getElementById("startBtn");
const reactionBox = document.getElementById("reactionBox");
const result = document.getElementById("result");
const retryBtn = document.getElementById("retryBtn");

let startTime = 0;
let waiting = false;
let canClick = false;

startBtn.addEventListener("click", startGame);
reactionBox.addEventListener("click", handleClick);
retryBtn.addEventListener("click", resetGame);

function startGame() {
  result.textContent = "";
  startBtn.classList.add("hidden");
  retryBtn.classList.add("hidden");

  reactionBox.textContent = "ESPERA...";
  reactionBox.style.background = "#444";
  reactionBox.style.boxShadow = "0 0 15px #444";

  waiting = true;
  canClick = false;

  const delay = Math.random() * 3000 + 2000;

  setTimeout(() => {
    reactionBox.textContent = "¡AHORA!";
    reactionBox.style.background = "#00ff6a";
    reactionBox.style.boxShadow = "0 0 20px #00ff6a";
    startTime = Date.now();
    canClick = true;
  }, delay);
}

function handleClick() {
  if (!waiting) return;

  if (!canClick) {
    result.textContent = "⛔ Demasiado pronto...";
    result.style.color = "#ff1744";
    endGame();
    return;
  }

  const reactionTime = Date.now() - startTime;
  showResult(reactionTime);
  endGame();
}

function showResult(time) {
  let message = "";
  let color = "";

  if (time < 250) {
    message = "🔥 Nivel pro";
    color = "#00ff6a";
  } else if (time < 500) {
    message = "🙂 Puedes dar más";
    color = "#ffee58";
  } else {
    message = "😬 ¿No te da pena ser tan lento?";
    color = "#ff1744";
  }

  result.textContent = `${message} — ${time} ms`;
  result.style.color = color;
}

function endGame() {
  waiting = false;
  canClick = false;
  retryBtn.classList.remove("hidden");
}

function resetGame() {
  startBtn.classList.remove("hidden");
  result.textContent = "";
  reactionBox.textContent = "ESPERA...";
  reactionBox.style.background = "#333";
  reactionBox.style.boxShadow = "0 0 15px #444";
}

