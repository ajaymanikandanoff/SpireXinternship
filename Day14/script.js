let userScore = 0;
let computerScore = 0;

function getEmoji(choice) {
    if (choice === "Rock") {
        return "🪨 Rock";
    } else if (choice === "Paper") {
        return "📄 Paper";
    } else {
        return "✂️ Scissors";
    }
}

function playGame(userChoice) {
    let options = ["Rock", "Paper", "Scissors"];
    let randomIndex = Math.floor(Math.random() * 3);
    let computerChoice = options[randomIndex];

    document.getElementById("user-choice").textContent =
        "Your Choice: " + getEmoji(userChoice);

    document.getElementById("computer-choice").textContent =
        "Computer Choice: " + getEmoji(computerChoice);

    let resultEl = document.getElementById("result");

    if (userChoice === computerChoice) {
        resultEl.textContent = "Draw! Both chose " + userChoice + ".";
        resultEl.style.color = "orange";
    } else if (
        (userChoice === "Rock" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Rock") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ) {
        userScore++;
        resultEl.textContent = "You Win! " + userChoice + " beats " + computerChoice + ".";
        resultEl.style.color = "green";
    } else {
        computerScore++;
        resultEl.textContent = "You Lose! " + computerChoice + " beats " + userChoice + ".";
        resultEl.style.color = "red";
    }

    document.getElementById("user-score").textContent = userScore;
    document.getElementById("computer-score").textContent = computerScore;
}

function restartGame() {
    userScore = 0;
    computerScore = 0;

    document.getElementById("user-score").textContent = "0";
    document.getElementById("computer-score").textContent = "0";
    document.getElementById("user-choice").textContent = "Your Choice: -";
    document.getElementById("computer-choice").textContent = "Computer Choice: -";

    let resultEl = document.getElementById("result");
    resultEl.textContent = "Pick any option to start!";
    resultEl.style.color = "#444";
}
