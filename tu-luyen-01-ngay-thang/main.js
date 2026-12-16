// Tự luyện 1 – Ngày trong năm
const dayInput = document.getElementById("day");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");
const checkButton = document.getElementById("btn-check");
const resultElement = document.getElementById("result");

function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function getDaysInMonth(month, year) {
    switch (month) {
        case 2:
            return isLeapYear(year) ? 29 : 28;
        case 4:
        case 6:
        case 9:
        case 11:
            return 30;
        default:
            return 31;
    }
}

function isValidDate(day, month, year) {
    if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
        return false;
    }
    if (year < 1 || month < 1 || month > 12) {
        return false;
    }
    return day >= 1 && day <= getDaysInMonth(month, year);
}

function getDayOfYear(day, month, year) {
    let total = day;
    for (let m = 1; m < month; m++) {
        total += getDaysInMonth(m, year);
    }
    return total;
}

function getDaysInYear(year) {
    return isLeapYear(year) ? 366 : 365;
}

checkButton.addEventListener("click", function () {
    const day = Number(dayInput.value);
    const month = Number(monthInput.value);
    const year = Number(yearInput.value);

    if (dayInput.value === "" || monthInput.value === "" || yearInput.value === "" ||
        !isValidDate(day, month, year)) {
        resultElement.textContent = "Ngày không hợp lệ.";
    } else {
        const dayOfYear = getDayOfYear(day, month, year);
        resultElement.textContent =
            day + "/" + month + "/" + year + " là ngày thứ " + dayOfYear + " của năm.\n" +
            "Năm " + year + (isLeapYear(year) ? " là" : " không phải") + " năm nhuận (" + getDaysInYear(year) + " ngày).\n" +
            "Tháng " + month + " có " + getDaysInMonth(month, year) + " ngày.\n" +
            "Còn " + (getDaysInYear(year) - dayOfYear) + " ngày nữa là hết năm.";
    }
});
