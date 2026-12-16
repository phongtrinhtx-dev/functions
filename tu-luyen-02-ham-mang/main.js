// Tự luyện 2 – Bộ hàm xử lý mảng
const numbersInput = document.getElementById("numbers");
const valueInput = document.getElementById("value");
const analyzeButton = document.getElementById("btn-analyze");
const resultElement = document.getElementById("result");

function parseNumbers(text) {
    const result = [];
    for (const part of text.split(",")) {
        const value = Number(part.trim());
        if (part.trim() !== "" && !Number.isNaN(value)) {
            result.push(value);
        }
    }
    return result;
}

function sumArray(list) {
    let total = 0;
    for (const value of list) {
        total += value;
    }
    return total;
}

function averageArray(list) {
    return sumArray(list) / list.length;
}

function findMin(list) {
    let min = list[0];
    for (const value of list) {
        if (value < min) {
            min = value;
        }
    }
    return min;
}

function findMax(list) {
    let max = list[0];
    for (const value of list) {
        if (value > max) {
            max = value;
        }
    }
    return max;
}

// Trả về mảng MỚI đảo ngược, không sửa mảng gốc
function reverseCopy(list) {
    const result = [];
    for (let i = list.length - 1; i >= 0; i--) {
        result.push(list[i]);
    }
    return result;
}

// Trả về mảng MỚI không còn giá trị x
function removeValue(list, x) {
    const result = [];
    for (const value of list) {
        if (value !== x) {
            result.push(value);
        }
    }
    return result;
}

analyzeButton.addEventListener("click", function () {
    const numbers = parseNumbers(numbersInput.value);
    const x = Number(valueInput.value);

    if (numbers.length === 0) {
        resultElement.textContent = "Vui lòng nhập dãy số, ngăn cách bằng dấu phẩy.";
    } else if (valueInput.value.trim() === "" || Number.isNaN(x)) {
        resultElement.textContent = "Vui lòng nhập số cần xoá.";
    } else {
        const removed = removeValue(numbers, x);
        resultElement.textContent =
            "Dãy số: " + numbers.join(", ") + "\n" +
            "Tổng: " + sumArray(numbers) + " – Trung bình: " + Math.round(averageArray(numbers) * 100) / 100 + "\n" +
            "Nhỏ nhất: " + findMin(numbers) + " – Lớn nhất: " + findMax(numbers) + "\n" +
            "Đảo ngược: " + reverseCopy(numbers).join(", ") + "\n" +
            "Xoá " + x + ": " + (removed.length === 0 ? "(mảng rỗng)" : removed.join(", ")) +
            " (đã xoá " + (numbers.length - removed.length) + " phần tử)\n" +
            "Dãy gốc sau tất cả các hàm: " + numbers.join(", ");
    }
});
