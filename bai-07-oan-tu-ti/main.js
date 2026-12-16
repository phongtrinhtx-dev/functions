// Bài 7 – Trò chơi Oẳn tù tì
const CHOICE_NAMES = ["Búa", "Bao", "Kéo"];    // chỉ số 0, 1, 2
const WIN_TARGET = 3;                         // ai thắng 3 ván trước là thắng trận
const HISTORY_SIZE = 5;                       // chỉ hiển thị 5 ván gần nhất

const rockButton = document.getElementById("btn-rock");
const paperButton = document.getElementById("btn-paper");
const scissorsButton = document.getElementById("btn-scissors");
const resetButton = document.getElementById("btn-reset");
const resultElement = document.getElementById("result");

let playerWins = 0;
let computerWins = 0;
let draws = 0;
let rounds = [];                              // lịch sử các ván

// Hàm không có tham số: máy chọn ngẫu nhiên 0, 1 hoặc 2
function getComputerChoice() {
    return Math.floor(Math.random() * 3);
}

// 1: người thắng, -1: máy thắng, 0: hoà
function decideWinner(player, computer) {
    if (player === computer) {
        return 0;
    }
    if ((player === 0 && computer === 2) ||      // Búa thắng Kéo
        (player === 1 && computer === 0) ||      // Bao thắng Búa
        (player === 2 && computer === 1)) {      // Kéo thắng Bao
        return 1;
    }
    return -1;
}

function getOutcomeText(outcome) {
    if (outcome === 1) {
        return "Bạn thắng ván này!";
    }
    if (outcome === -1) {
        return "Máy thắng ván này.";
    }
    return "Hoà.";
}

function updateScore(outcome) {
    if (outcome === 1) {
        playerWins++;
    } else if (outcome === -1) {
        computerWins++;
    } else {
        draws++;
    }
}

function isGameOver() {
    return playerWins === WIN_TARGET || computerWins === WIN_TARGET;
}

function getRecentRounds() {
    let text = "";
    const from = Math.max(0, rounds.length - HISTORY_SIZE);
    for (let i = from; i < rounds.length; i++) {
        text += "\n  Ván " + (i + 1) + ": " + rounds[i];
    }
    return text;
}

function showBoard(message) {
    let text = message + "\n\nTỉ số – Bạn " + playerWins + " : " + computerWins + " Máy (hoà " + draws + ")";
    if (rounds.length > 0) {
        text += "\nCác ván gần nhất:" + getRecentRounds();
    }
    if (isGameOver()) {
        text += "\n\n" + (playerWins === WIN_TARGET ? "BẠN THẮNG CẢ TRẬN!" : "MÁY THẮNG CẢ TRẬN!") +
            " Nhấn \"Chơi lại\" để bắt đầu trận mới.";
    }
    resultElement.textContent = text;
}

// Một ván chơi: gọi lần lượt các hàm nhỏ
function playRound(playerChoice) {
    if (isGameOver()) {
        showBoard("Trận đã kết thúc.");
        return;                                   // dừng hàm, không chơi thêm
    }
    const computerChoice = getComputerChoice();
    const outcome = decideWinner(playerChoice, computerChoice);
    updateScore(outcome);
    rounds.push(CHOICE_NAMES[playerChoice] + " – " + CHOICE_NAMES[computerChoice] + " → " + getOutcomeText(outcome));
    showBoard("Bạn: " + CHOICE_NAMES[playerChoice] + " | Máy: " + CHOICE_NAMES[computerChoice] + "\n" +
        getOutcomeText(outcome));
}

function resetGame() {
    playerWins = 0;
    computerWins = 0;
    draws = 0;
    rounds = [];
    showBoard("Trận mới bắt đầu. Chọn Búa, Bao hoặc Kéo.");
}

rockButton.addEventListener("click", function () {
    playRound(0);
});
paperButton.addEventListener("click", function () {
    playRound(1);
});
scissorsButton.addEventListener("click", function () {
    playRound(2);
});
resetButton.addEventListener("click", resetGame);   // truyền tên hàm, KHÔNG có ()

resetGame();
