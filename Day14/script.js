const CHOICES = {
    rock: { label: "Rock", emoji: "🪨", beats: "scissors", verb: "crushes" },
    paper: { label: "Paper", emoji: "📄", beats: "rock", verb: "covers" },
    scissors: { label: "Scissors", emoji: "✂️", beats: "paper", verb: "cuts" }
};

const CHOICE_KEYS = Object.keys(CHOICES);

let userScore = 0;
let computerScore = 0;

const userScoreEl = document.getElementById("user-score");
const computerScoreEl = document.getElementById("computer-score");
const userChoiceEl = document.getElementById("user-choice");
const computerChoiceEl = document.getElementById("computer-choice");
const resultBannerEl = document.getElementById("result-banner");
const resultStatusEl = document.getElementById("result-status");
const resultMessageEl = document.getElementById("result-message");
const choiceButtons = document.querySelectorAll(".choice-btn");
const restartBtn = document.getElementById("restart-btn");

/** Return a random choice key ("rock", "paper", or "scissors"). */
function getComputerChoice() {
    const index = Math.floor(Math.random() * CHOICE_KEYS.length);
    return CHOICE_KEYS[index];
}

/** Decide round outcome ("win", "lose", or "draw") and explanatory message. */
function evaluateRound(userChoice, computerChoice) {
    if (userChoice === computerChoice) {
        return {
            outcome: "draw",
            status: "Draw",
            message: `Both chose ${CHOICES[userChoice].label}. Try again!`
        };
    }

    const userMove = CHOICES[userChoice];
    const computerMove = CHOICES[computerChoice];

    if (userMove.beats === computerChoice) {
        return {
            outcome: "win",
            status: "Win",
            message: `You win this round! ${userMove.label} ${userMove.verb} ${computerMove.label}.`
        };
    }

    return {
        outcome: "lose",
        status: "Lose",
        message: `Computer wins this round! ${computerMove.label} ${computerMove.verb} ${userMove.label}.`
    };
}

/** Format a move key with its emoji and display name. */
function formatChoice(choiceKey) {
    const move = CHOICES[choiceKey];
    return `${move.emoji} ${move.label}`;
}

/** Play one round using the user's selected choice. */
function playRound(userChoice) {
    const computerChoice = getComputerChoice();
    const result = evaluateRound(userChoice, computerChoice);

    if (result.outcome === "win") {
        userScore += 1;
    } else if (result.outcome === "lose") {
        computerScore += 1;
    }

    userScoreEl.textContent = userScore;
    computerScoreEl.textContent = computerScore;
    userChoiceEl.textContent = formatChoice(userChoice);
    computerChoiceEl.textContent = formatChoice(computerChoice);

    resultBannerEl.className = `result-banner ${result.outcome}`;
    resultStatusEl.textContent = result.status;
    resultMessageEl.textContent = result.message;
}

/** Reset scores, selections, and status banner to initial state. */
function restartGame() {
    userScore = 0;
    computerScore = 0;

    userScoreEl.textContent = "0";
    computerScoreEl.textContent = "0";
    userChoiceEl.textContent = "—";
    computerChoiceEl.textContent = "—";

    resultBannerEl.className = "result-banner";
    resultStatusEl.textContent = "Make your move!";
    resultMessageEl.textContent = "Pick Rock, Paper, or Scissors to start playing.";
}

choiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
        playRound(button.dataset.choice);
    });
});

restartBtn.addEventListener("click", restartGame);
