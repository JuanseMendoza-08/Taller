let min = 1;
let max = 100;

let secretNumber = getRandomNumber(min, max);
let attempts = 0;

startGame();

function startGame() {
  alert("Welcome to the Guess Game. You must guess a number between " + min + " and " + max + ".");
  play();
}

function play() {
  while (true) {
    const input = prompt("Enter your guess (" + min + " to " + max + "):");

    if (input === null) {
      alert("Game ended.");
      return;
    }

    const guess = parseInt(input, 10);

    if (isNaN(guess)) {
      alert("Please enter a valid number.");
      continue;
    }

    if (guess < min || guess > max) {
      alert("The number must be between " + min + " and " + max + ".");
      continue;
    }

    attempts++;

    if (guess === secretNumber) {
      alert("Correct. You guessed the number in " + attempts + " attempts.");
      return;
    }

    alert(getHint(guess, secretNumber));
  }
}

function getHint(guess, secretNumber) {
  const difference = Math.abs(guess - secretNumber);

  if (difference <= 5) return "Very hot";
  if (difference <= 15) return "Hot";
  if (difference <= 30) return "Warm";
  return "Cold";
}

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
