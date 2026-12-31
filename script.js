const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#reset-btn");
const resetScoresBtn = document.querySelector("#reset-scores-btn");
const newGameBtn = document.querySelector("#new-btn");
const msgContainer = document.querySelector(".msg-container");
const msg = document.querySelector("#msg");

const scoreXEl = document.querySelector("#score-x");
const scoreOEl = document.querySelector("#score-o");
const turnIndicator = document.querySelector("#turn-pill");
const hudX = document.querySelector("#hud-x");
const hudO = document.querySelector("#hud-o");

let startingTurnO = true; // Round 1 starts with O; alternates every round
let turnO = startingTurnO; // true -> O, false -> X
let moveCount = 0;
let scores = { X: 0, O: 0 };

const WIN_TARGET = 5;
let matchWinner = null;

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

const syncHud = (isGameOver = false) => {
    const activePlayer = turnO ? "O" : "X";

    if (scoreXEl) scoreXEl.innerText = scores.X;
    if (scoreOEl) scoreOEl.innerText = scores.O;
    if (turnIndicator) {
        turnIndicator.innerText = matchWinner
            ? `WINNER: ${matchWinner}`
            : `TURN: ${activePlayer}`;
    }

    hudX?.classList.toggle("is-active", !isGameOver && activePlayer === "X");
    hudO?.classList.toggle("is-active", !isGameOver && activePlayer === "O");
};

const clearWinHighlight = () => {
    boxes.forEach((box) => box.classList.remove("win-cell"));
};

const disabledBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    });
};

const enabledBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
        box.style.color = "#b0413e";
        box.classList.remove("win-cell");
    });
};

const resetGame = () => {
    if (matchWinner) {
        msg.innerText = "Match over! Hit Reset Scores for a new 5-win series";
        msg.style.backgroundColor = "#facc15";
        msg.style.color = "#111";
        return;
    }

    startingTurnO = !startingTurnO;
    turnO = startingTurnO;
    moveCount = 0;
    clearWinHighlight();
    enabledBoxes();
    syncHud(false);

    msg.innerText = "Play your move";
    msg.style.backgroundColor = "#facc15";
    msg.style.color = "#111";
    if (msgContainer) msgContainer.classList.add("hide");
};

const resetScores = () => {
    scores.X = 0;
    scores.O = 0;
    matchWinner = null;
    startingTurnO = false; // resetGame() flips it back to true (O)
    resetGame();
};

const showWinner = (winner, pattern) => {
    scores[winner]++;
    pattern.forEach((idx) => boxes[idx].classList.add("win-cell"));
    disabledBoxes();

    if (scores[winner] >= WIN_TARGET) {
        matchWinner = winner;
        syncHud(true);
        msg.innerText = `🏆 Match Winner: ${winner} (${scores.X} - ${scores.O})`;
        msg.style.backgroundColor = "#4ade80";
        msg.style.color = "#111";
        return;
    }

    syncHud(true);
    msg.innerText = `Congratulations 🎉, Winner is ${winner}`;
    msg.style.backgroundColor = "#4ade80";
    msg.style.color = "#111";
};

const drawGame = () => {
    syncHud(true);
    msg.innerText = "Match Draw! Hit Reset Game";
    msg.style.backgroundColor = "#facc15";
    msg.style.color = "#111";
    if (msgContainer) msgContainer.classList.remove("hide");
    disabledBoxes();
};

const checkWinner = () => {
    for (const pattern of winPatterns) {
        const [a, b, c] = pattern;
        const val1 = boxes[a].innerText;
        const val2 = boxes[b].innerText;
        const val3 = boxes[c].innerText;

        if (val1 !== "" && val1 === val2 && val2 === val3) {
            showWinner(val1, pattern);
            return true;
        }
    }
    return false;
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (matchWinner) return;

        if (turnO) {
            box.innerText = "O";
            box.style.color = "#081b31";
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.color = "#b0413e";
            turnO = true;
        }

        box.disabled = true;
        moveCount++;

        const hasWinner = checkWinner();
        if (!hasWinner && moveCount === boxes.length) {
            drawGame();
        } else if (!hasWinner) {
            syncHud(false);
        }
    });
});

if (newGameBtn) newGameBtn.addEventListener("click", resetGame);
if (resetBtn) resetBtn.addEventListener("click", resetGame);
if (resetScoresBtn) resetScoresBtn.addEventListener("click", resetScores);

syncHud(false);