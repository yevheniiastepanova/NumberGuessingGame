// ---------- Setup Variables ----------
const secretNumber = Math.floor(Math.random() * 20) + 1; // число от 1 до 20
let attempts = 5;

const input = document.getElementById("guessInput");
const btn = document.getElementById("guessBtn");
const output = document.getElementById("output");

// ---------- Game Logic ----------
btn.addEventListener("click", checkGuess);
input.addEventListener("keydown", function(e) {
  if (e.key === "Enter") checkGuess();
});

function checkGuess() {
  let guess = input.value.trim().toLowerCase();

  if (!guess) return;

  // Special commands
  if (guess === "quit") {
    output.textContent = `You gave up! Game over. The secret number was ${secretNumber}.`;
    btn.disabled = true;
    input.disabled = true;
    return;
  }

  if (guess === "skip") {
    output.textContent = `You skipped this turn. ${attempts} attempts left.`;
    input.value = "";
    return;
  }

  // Convert input to number
  guess = Number(guess);
  if (isNaN(guess) || guess < 1 || guess > 20) {
    output.textContent = "Enter a valid number between 1 and 20.";
    input.value = "";
    return;
  }

  // Check guess
  if (guess === secretNumber) {
    output.textContent = `🎉 Correct! You win! The number was ${secretNumber}.`;
    btn.disabled = true;
    input.disabled = true;
  } else {
    attempts--;
    if (attempts === 0) {
      output.textContent = `Game over! The secret number was ${secretNumber}.`;
      btn.disabled = true;
      input.disabled = true;
    } else if (guess > secretNumber) {
      output.textContent = `Too high! ${attempts} attempts left.`;
    } else {
      output.textContent = `Too low! ${attempts} attempts left.`;
    }
  }

  input.value = "";
  input.focus();
}
