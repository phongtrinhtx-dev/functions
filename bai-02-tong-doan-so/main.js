// Bài 2 – Tổng các số trong một đoạn (tái sử dụng hàm)
const startInput = document.getElementById("start");
const endInput = document.getElementById("end");
const calculateButton = document.getElementById("btn-calculate");
const exampleButton = document.getElementById("btn-example");
const resultElement = document.getElementById("result");

// Tính tổng các số nguyên từ start đến end
function sumRange(start, end) {
    let total = 0;
    for (let i = start; i <= end; i++) {
        total += i;
    }
    return total;
}

// Hàm gọi hàm khác: trung bình = tổng / số lượng
function averageRange(start, end) {
    const count = end - start + 1;
    return sumRange(start, end) / count;
}

// Hàm trả về boolean: đoạn có hợp lệ không
function isValidRange(start, end) {
    return Number.isInteger(start) && Number.isInteger(end) && start <= end;
}

// Hàm trả về chuỗi mô tả kết quả của một đoạn
function describeRange(start, end) {
    return "Tổng từ " + start + " đến " + end + " là " + sumRange(start, end) +
        " (trung bình " + averageRange(start, end) + ")";
}

calculateButton.addEventListener("click", function () {
    const start = Number(startInput.value);
    const end = Number(endInput.value);

    if (startInput.value === "" || endInput.value === "" || !isValidRange(start, end)) {
        resultElement.textContent = "Vui lòng nhập hai số nguyên, số bắt đầu không lớn hơn số kết thúc.";
    } else {
        resultElement.textContent = describeRange(start, end);
    }
});

exampleButton.addEventListener("click", function () {
    resultElement.textContent =
        describeRange(1, 10) + "\n" +
        describeRange(20, 37) + "\n" +
        describeRange(35, 49);
});
