// Bài 5 – Cộng điểm: truyền giá trị và truyền mảng vào hàm
const MAX_SCORE = 10;

const scoresInput = document.getElementById("scores");
const bonusInput = document.getElementById("bonus");
const loadButton = document.getElementById("btn-load");
const copyButton = document.getElementById("btn-copy");
const changeButton = document.getElementById("btn-change");
const resetButton = document.getElementById("btn-reset");
const resultElement = document.getElementById("result");

let scores = [];   // biến toàn cục: dãy điểm đang làm việc

// Đổi chuỗi "7, 8, 9" thành mảng số; bỏ qua phần không phải số
function parseScores(text) {
    const result = [];
    for (const part of text.split(",")) {
        const value = Number(part.trim());
        if (part.trim() !== "" && !Number.isNaN(value)) {
            result.push(value);
        }
    }
    return result;
}

// Hàm nhận một số: tham số là bản sao, không ảnh hưởng biến bên ngoài
function addOne(score) {
    score = Math.min(score + 1, MAX_SCORE);
    return score;
}

// (1) SỬA phần tử của mảng được truyền vào → mảng gốc thay đổi
function addBonus(list, bonus) {
    for (let i = 0; i < list.length; i++) {
        list[i] = Math.min(list[i] + bonus, MAX_SCORE);
    }
}

// (2) Làm trên BẢN SAO rồi trả về mảng mới → mảng gốc giữ nguyên
function addBonusCopy(list, bonus) {
    const result = list.concat();
    for (let i = 0; i < result.length; i++) {
        result[i] = Math.min(result[i] + bonus, MAX_SCORE);
    }
    return result;
}

// (3) GÁN LẠI tham số → chỉ tham số trỏ sang mảng mới, mảng gốc không đổi
function resetScores(list) {
    list = [0, 0, 0];
    return list;
}

function readBonus() {
    const bonus = Number(bonusInput.value);
    if (bonusInput.value === "" || Number.isNaN(bonus) || bonus <= 0) {
        return null;
    }
    return bonus;
}

loadButton.addEventListener("click", function () {
    scores = parseScores(scoresInput.value);
    if (scores.length === 0) {
        resultElement.textContent = "Vui lòng nhập dãy điểm, ngăn cách bằng dấu phẩy.";
    } else {
        const first = scores[0];
        const firstPlusOne = addOne(first);
        resultElement.textContent = "Đã nạp: " + scores.join(", ") +
            "\naddOne(" + first + ") trả về " + firstPlusOne + "; scores[0] vẫn là " + scores[0];
    }
});

copyButton.addEventListener("click", function () {
    const bonus = readBonus();
    if (scores.length === 0) {
        resultElement.textContent = "Hãy nạp dãy điểm trước.";
    } else if (bonus === null) {
        resultElement.textContent = "Điểm cộng phải là số dương.";
    } else {
        const newScores = addBonusCopy(scores, bonus);
        resultElement.textContent = "addBonusCopy (+" + bonus + ")\nMảng mới:  " + newScores.join(", ") +
            "\nMảng gốc:  " + scores.join(", ") + "  (không đổi)";
    }
});

changeButton.addEventListener("click", function () {
    const bonus = readBonus();
    if (scores.length === 0) {
        resultElement.textContent = "Hãy nạp dãy điểm trước.";
    } else if (bonus === null) {
        resultElement.textContent = "Điểm cộng phải là số dương.";
    } else {
        addBonus(scores, bonus);
        resultElement.textContent = "addBonus (+" + bonus + ")\nMảng gốc:  " + scores.join(", ") +
            "  (đã bị sửa)";
    }
});

resetButton.addEventListener("click", function () {
    if (scores.length === 0) {
        resultElement.textContent = "Hãy nạp dãy điểm trước.";
    } else {
        const inside = resetScores(scores);
        resultElement.textContent = "resetScores\nTrong hàm:  " + inside.join(", ") +
            "\nMảng gốc:   " + scores.join(", ") + "  (không đổi)";
    }
});
