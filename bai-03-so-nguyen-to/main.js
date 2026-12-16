// Bài 3 – Số nguyên tố
const MAX_LIMIT = 1000;

const numberInput = document.getElementById("number");
const limitInput = document.getElementById("limit");
const checkButton = document.getElementById("btn-check");
const listButton = document.getElementById("btn-list");
const resultElement = document.getElementById("result");

function isPrime(n) {
    if (n < 2) {
        return false;
    }
    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) {
            return false;          // tìm thấy ước → kết thúc hàm ngay
        }
    }
    return true;
}

// Ước nhỏ nhất lớn hơn 1 của n (n ≥ 2)
function findSmallestDivisor(n) {
    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) {
            return i;
        }
    }
    return n;
}

// Số nguyên tố nhỏ nhất lớn hơn n
function findNextPrime(n) {
    let candidate = n + 1;
    while (!isPrime(candidate)) {
        candidate++;
    }
    return candidate;
}

// Trả về MẢNG các số nguyên tố nhỏ hơn limit
function listPrimes(limit) {
    const primes = [];
    for (let k = 2; k < limit; k++) {
        if (isPrime(k)) {
            primes.push(k);
        }
    }
    return primes;
}

checkButton.addEventListener("click", function () {
    const n = Number(numberInput.value);

    if (numberInput.value === "" || !Number.isInteger(n) || n < 0) {
        resultElement.textContent = "Vui lòng nhập một số nguyên không âm.";
    } else if (isPrime(n)) {
        resultElement.textContent = n + " là số nguyên tố.\nSố nguyên tố tiếp theo: " + findNextPrime(n);
    } else if (n < 2) {
        resultElement.textContent = n + " không phải số nguyên tố (số nguyên tố phải từ 2 trở lên).";
    } else {
        resultElement.textContent = n + " không phải số nguyên tố, vì chia hết cho " +
            findSmallestDivisor(n) + ".\nSố nguyên tố tiếp theo: " + findNextPrime(n);
    }
});

listButton.addEventListener("click", function () {
    const limit = Number(limitInput.value);

    if (limitInput.value === "" || !Number.isInteger(limit) || limit < 3 || limit > MAX_LIMIT) {
        resultElement.textContent = "Vui lòng nhập giới hạn là số nguyên từ 3 đến " + MAX_LIMIT + ".";
    } else {
        const primes = listPrimes(limit);
        resultElement.textContent = "Có " + primes.length + " số nguyên tố nhỏ hơn " + limit + ":\n" +
            primes.join(", ");
    }
});
