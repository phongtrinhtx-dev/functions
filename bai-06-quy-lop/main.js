// Bài 6 – Quỹ lớp: phạm vi của biến
const MAX_AMOUNT = 10000000;                 // hằng toàn cục

const amountInput = document.getElementById("amount");
const noteInput = document.getElementById("note");
const depositButton = document.getElementById("btn-deposit");
const withdrawButton = document.getElementById("btn-withdraw");
const historyButton = document.getElementById("btn-history");
const resultElement = document.getElementById("result");

let balance = 0;                             // biến toàn cục: số dư
const history = [];                          // biến toàn cục: lịch sử giao dịch

function formatMoney(amount) {
    return amount.toLocaleString("vi-VN") + " đ";
}

// Trả về số tiền hợp lệ, hoặc null nếu không hợp lệ
function readAmount() {
    const amount = Number(amountInput.value);      // amount: biến cục bộ của readAmount
    if (amountInput.value === "" || !Number.isInteger(amount) || amount <= 0 || amount > MAX_AMOUNT) {
        return null;
    }
    return amount;
}

function readNote(defaultNote) {
    const note = noteInput.value.trim();
    return note === "" ? defaultNote : note;
}

// Thu tiền: đổi biến toàn cục balance và history
function deposit(amount, note) {
    balance += amount;
    history.push("+ " + formatMoney(amount) + "  " + note);
    return "Đã thu " + formatMoney(amount) + " (" + note + ").";
}

// Chi tiền: trả về thông báo; không đủ tiền thì không đổi gì
function withdraw(amount, note) {
    if (amount > balance) {
        return "Số dư không đủ: cần " + formatMoney(amount) + ", chỉ còn " + formatMoney(balance) + ".";
    }
    balance -= amount;
    history.push("- " + formatMoney(amount) + "  " + note);
    return "Đã chi " + formatMoney(amount) + " (" + note + ").";
}

function getHistoryText() {
    if (history.length === 0) {
        return "Chưa có giao dịch nào.";
    }
    let text = "Lịch sử giao dịch:";                // text: biến cục bộ của getHistoryText
    for (let i = 0; i < history.length; i++) {      // i: chỉ tồn tại trong vòng for
        text += "\n" + (i + 1) + ". " + history[i];
    }
    return text;
}

function showStatus(message) {
    resultElement.textContent = message + "\nSố dư hiện tại: " + formatMoney(balance);
}

depositButton.addEventListener("click", function () {
    const amount = readAmount();
    if (amount === null) {
        showStatus("Số tiền phải là số nguyên từ 1 đến " + formatMoney(MAX_AMOUNT) + ".");
    } else {
        showStatus(deposit(amount, readNote("Thu quỹ")));
    }
});

withdrawButton.addEventListener("click", function () {
    const amount = readAmount();
    if (amount === null) {
        showStatus("Số tiền phải là số nguyên từ 1 đến " + formatMoney(MAX_AMOUNT) + ".");
    } else {
        showStatus(withdraw(amount, readNote("Chi quỹ")));
    }
});

historyButton.addEventListener("click", function () {
    showStatus(getHistoryText());
});

showStatus("Quỹ lớp đã sẵn sàng.");
