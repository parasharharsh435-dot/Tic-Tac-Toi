let player = "X";
let gameOver = false;
let mode = "friend";
let xScore = 0;
let oScore = 0;
let draws = 0;
let timer;

const cells = document.querySelectorAll("#box div");

const winningCombinations = [
    ["c1", "c2", "c3"],
    ["c4", "c5", "c6"],
    ["c7", "c8", "c9"],
    ["c1", "c4", "c7"],
    ["c2", "c5", "c8"],
    ["c3", "c6", "c9"],
    ["c1", "c5", "c9"],
    ["c3", "c5", "c7"]
];

function setMode(newMode) {
    mode = newMode;
    xScore = 0;
    oScore = 0;
    draws = 0;

    document.getElementById("friendBtn").classList.toggle("selected", mode === "friend");
    document.getElementById("computerBtn").classList.toggle("selected", mode === "computer");

    restartGame();
}

function playerclick(cellid) {

    if (gameOver) {
        return;
    }

    if (mode === "computer" && player === "O") {
        return;
    }

    makeMove(cellid);
}

function makeMove(cellid) {

    let cell = document.getElementById(cellid);

    if (cell.textContent !== "") {
        return;
    }

    cell.textContent = player;

    if (checkwinner()) {
        return;
    }

    if (checkdraw()) {
        return;
    }

    player = player === "X" ? "O" : "X";

    if (mode === "computer" && player === "O") {
        timer = setTimeout(computerMove, 500);
    }
}

function computerMove() {

    if (gameOver || player !== "O") {
        return;
    }

    let id = "";

    if (Math.random() < 0.25) {
        id = findWinningCell("O");
    }

    if (id === "") {
        let emptyCells = [...cells].filter(cell => cell.textContent === "");
        let randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        id = randomCell.id;
    }

    makeMove(id);
}

function findWinningCell(who) {

    for (let combination of winningCombinations) {

        let mine = combination.filter(id => document.getElementById(id).textContent === who);
        let empty = combination.filter(id => document.getElementById(id).textContent === "");

        if (mine.length === 2 && empty.length === 1) {
            return empty[0];
        }
    }

    return "";
}

function checkwinner() {

    for (let combination of winningCombinations) {

        let [a, b, c] = combination;

        let cell1 = document.getElementById(a).textContent;
        let cell2 = document.getElementById(b).textContent;
        let cell3 = document.getElementById(c).textContent;

        if (cell1 !== "" && cell1 === player && cell2 === player && cell3 === player) {

            let message = player + " wins!";

            if (mode === "computer") {
                message = player === "X" ? "You win!" : "Computer wins this one!";
            }

            document.getElementById("result").textContent = message;

            if (player === "X") {
                xScore++;
            } else {
                oScore++;
            }

            showScore();
            gameOver = true;

            return true;
        }
    }

    return false;
}

function checkdraw() {

    let allFilled = [...cells].every(cell => cell.textContent !== "");

    if (allFilled) {
        document.getElementById("result").textContent = "It’s a draw!";
        draws++;
        showScore();
        gameOver = true;
        return true;
    }

    return false;
}

function showScore() {

    let xName = mode === "computer" ? "You (X)" : "X";
    let oName = mode === "computer" ? "Computer (O)" : "O";

    document.getElementById("score").textContent =
        xName + ": " + xScore + "  |  Draws: " + draws + "  |  " + oName + ": " + oScore;
}

function restartGame() {

    clearTimeout(timer);

    cells.forEach(cell => {
        cell.textContent = "";
    });

    player = "X";
    gameOver = false;

    document.getElementById("result").textContent = "";
    showScore();
}

setMode("friend");
