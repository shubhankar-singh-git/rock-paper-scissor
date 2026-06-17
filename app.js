let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const settings = document.querySelector(".settings");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const resetBtn = document.querySelector("#reset-btn");

const scoreBoard = document.querySelector("#score-board");
const startBtn = document.querySelector("#start-btn");
const maxScoreInput = document.querySelector("#max-score");

// global variables
let winningScore;
let gameOver = false;

scoreBoard.style.display = "none";
resetBtn.style.display = "none";

const genCompChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx]; 
};

startBtn.addEventListener("click", () => {
    winningScore = Number(maxScoreInput.value);

    if(!winningScore || winningScore < 1) {
        msg.innerText = "Enter a valid winning score!";
        return;
    }

    scoreBoard.style.display = "flex";
    settings.style.display = "none";

    msg.innerText = `First one who score ${winningScore} wins!`;
});

const resetGame = () => {
    userScore = 0;
    compScore = 0;
    gameOver = false;
    winningScore = undefined;

    userScorePara.innerText = 0;
    compScorePara.innerText = 0;

    resetBtn.style.display = "none";

    settings.style.display = "block";
    scoreBoard.style.display = "none";

    startBtn.style.display = "inline-block";
    maxScoreInput.disabled = false;

    msg.innerText = "Choose a winning score";
    msg.style.backgroundColor = "#081b31";

    maxScoreInput.value = "";
    resetBtn.innerText = "Reset Game";
};
resetBtn.addEventListener("click", resetGame);

const drawGame = () => {
    msg.innerText = "Draw";
    msg.style.backgroundColor = "#081b31";
};

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You win! ${emojiMap[userChoice]} beats ${emojiMap[compChoice]}`;
        msg.style.backgroundColor = "green";
    }
    else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You lost! ${emojiMap[compChoice]} beats ${emojiMap[userChoice]}`;
        msg.style.backgroundColor = "red";
    }

    // Match end
    if(userScore === winningScore) {
        msg.innerText =  "🎉 You won the match!";
        msg.style.backgroundColor = "green";
        gameOver = true;
        resetBtn.innerText = "🎮 New Match";
    }
    else if(compScore === winningScore) {
        msg.innerText =  "😞 You lost the match!";
        msg.style.backgroundColor = "red";
        gameOver = true;
        resetBtn.innerText = "🎮 New Match";
    }
};

const emojiMap = {
    rock: "🪨",
    paper: "📄",
    scissor: "✂️"
};

const playGame = (userChoice) => {
    if(!winningScore) {
        msg.innerText = "Set a winning score first!";
        return;
    }

    if (gameOver) {
        msg.innerText = "Click 'New Match' to play a new match!";
        msg.style.backgroundColor = "blue";
        return;
    }

    resetBtn.style.display = "inline-block";

    // generating computer's choice
    const compChoice = genCompChoice();

    if(userChoice === compChoice) {drawGame();}
    else {
        let userWin = true;
        if(userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        }
        else if(userChoice === "paper") {
            userWin = compChoice === "scissor" ? false : true;
        }
        else {
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, compChoice);
    }

};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.id;
        playGame(userChoice);
    });
});