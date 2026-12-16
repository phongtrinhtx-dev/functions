// Tự luyện 3 – Chuyển đổi số La Mã
const MIN_NUMBER = 1;
const MAX_NUMBER = 3999;
const VALUES = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
const SYMBOLS = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];

const arabicInput = document.getElementById("arabic");
const romanInput = document.getElementById("roman");
const toRomanButton = document.getElementById("btn-to-roman");
const fromRomanButton = document.getElementById("btn-from-roman");
const resultElement = document.getElementById("result");

function toRoman(n) {
    let result = "";
    let rest = n;
    for (let i = 0; i < VALUES.length; i++) {
        while (rest >= VALUES[i]) {
            result += SYMBOLS[i];
            rest -= VALUES[i];
        }
    }
    return result;
}

// Giá trị của một ký tự La Mã; ký tự lạ trả về 0
function getSymbolValue(symbol) {
    switch (symbol) {
        case "I": return 1;
        case "V": return 5;
        case "X": return 10;
        case "L": return 50;
        case "C": return 100;
        case "D": return 500;
        case "M": return 1000;
        default: return 0;
    }
}

// Trả về số, hoặc null nếu chuỗi có ký tự lạ
function fromRoman(text) {
    let total = 0;
    for (let i = 0; i < text.length; i++) {
        const current = getSymbolValue(text[i]);
        if (current === 0) {
            return null;
        }
        const next = i + 1 < text.length ? getSymbolValue(text[i + 1]) : 0;
        if (current < next) {
            total -= current;          // ví dụ IV: I đứng trước V → trừ
        } else {
            total += current;
        }
    }
    return total;
}

// Chuỗi hợp lệ khi đổi ra số rồi đổi ngược lại vẫn được đúng chuỗi đó
function isValidRoman(text) {
    const value = fromRoman(text);
    return value !== null && value >= MIN_NUMBER && value <= MAX_NUMBER && toRoman(value) === text;
}

toRomanButton.addEventListener("click", function () {
    const n = Number(arabicInput.value);
    if (arabicInput.value === "" || !Number.isInteger(n) || n < MIN_NUMBER || n > MAX_NUMBER) {
        resultElement.textContent = "Vui lòng nhập số nguyên từ " + MIN_NUMBER + " đến " + MAX_NUMBER + ".";
    } else {
        resultElement.textContent = n + " = " + toRoman(n);
    }
});

fromRomanButton.addEventListener("click", function () {
    const text = romanInput.value.trim().toUpperCase();
    if (text === "" || !isValidRoman(text)) {
        resultElement.textContent = "\"" + romanInput.value + "\" không phải số La Mã hợp lệ (từ I đến MMMCMXCIX).";
    } else {
        resultElement.textContent = text + " = " + fromRoman(text);
    }
});
