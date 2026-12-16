// Bài 4 – Hoá đơn bán hàng ("chia để trị")
const FREE_SHIPPING_FROM = 500000;
const SHIPPING_FEE = 30000;

const priceInput = document.getElementById("price");
const quantityInput = document.getElementById("quantity");
const memberSelect = document.getElementById("member");
const invoiceButton = document.getElementById("btn-invoice");
const resultElement = document.getElementById("result");

function calculateSubtotal(price, quantity) {
    return price * quantity;
}

function getDiscountRate(memberType) {
    switch (memberType) {
        case "silver":
            return 0.05;
        case "gold":
            return 0.1;
        default:
            return 0;
    }
}

function calculateShipping(amount) {
    if (amount >= FREE_SHIPPING_FROM) {
        return 0;
    }
    return SHIPPING_FEE;
}

function formatMoney(amount) {
    return amount.toLocaleString("vi-VN") + " đ";
}

// Trả về NHIỀU giá trị bằng cách gói vào một mảng
function calculateInvoice(price, quantity, memberType) {
    const subtotal = calculateSubtotal(price, quantity);
    const discount = Math.round(subtotal * getDiscountRate(memberType));
    const afterDiscount = subtotal - discount;
    const shipping = calculateShipping(afterDiscount);
    const total = afterDiscount + shipping;
    return [subtotal, discount, shipping, total];
}

invoiceButton.addEventListener("click", function () {
    const price = Number(priceInput.value);
    const quantity = Number(quantityInput.value);

    if (priceInput.value === "" || !Number.isInteger(price) || price <= 0) {
        resultElement.textContent = "Đơn giá phải là số nguyên dương.";
    } else if (quantityInput.value === "" || !Number.isInteger(quantity) || quantity <= 0) {
        resultElement.textContent = "Số lượng phải là số nguyên dương.";
    } else {
        const invoice = calculateInvoice(price, quantity, memberSelect.value);
        resultElement.textContent =
            "Thành tiền:  " + formatMoney(invoice[0]) + "\n" +
            "Giảm giá:    " + formatMoney(invoice[1]) + " (" + getDiscountRate(memberSelect.value) * 100 + "%)\n" +
            "Phí giao:    " + formatMoney(invoice[2]) + "\n" +
            "Thanh toán:  " + formatMoney(invoice[3]);
    }
});
