// Project 2: Shopping Cart Calculator (#12)
// Calculates subtotal, discount, VAT and grand total for a shopping cart.
// Uses objects, an array, arithmetic operators and toFixed().

// products
const product1 = {
    name: "Samsung Galaxy ZFold 8 Ultra",
    price: 126_665.83,
    quantity: 1
};

const product2 = {
    name: "Samsung Galaxy Buds 4 Pro",
    price: 8_499.90,
    quantity: 2
};

const product3 = {
    name: "Phone Case",
    price: 749.50,
    quantity: 3
};

// cart
const cart = [product1, product2, product3];

// rates
const discountRate = 10/100;
const vatRate = 20/100;

// price x quantity
const product1Total = cart[0].price * cart[0].quantity;
const product2Total = cart[1].price * cart[1].quantity;
const product3Total = cart[2].price * cart[2].quantity;

// subtotal
const subtotal = product1Total + product2Total + product3Total;

// discount
const discountAmount = subtotal * discountRate;
const afterDiscount = subtotal - discountAmount;

// vat
const vatAmount = afterDiscount * vatRate;

// grand total
const grandTotal = afterDiscount + vatAmount;

console.log(
    "------------ SHOPPING CART -------------\n" +
    cart[0].name + " x" + cart[0].quantity + ": " + product1Total.toFixed(2) + " TL\n" +
    cart[1].name + " x" + cart[1].quantity + ": " + product2Total.toFixed(2) + " TL\n" +
    cart[2].name + " x" + cart[2].quantity + ": " + product3Total.toFixed(2) + " TL\n" +
    "----------------------------------------\n" +
    "Subtotal: " + subtotal.toFixed(2) + " TL\n" +
    "Discount (" + discountRate * 100 + "%): -" + discountAmount.toFixed(2) + " TL\n" +
    "After Discount: " + afterDiscount.toFixed(2) + " TL\n" +
    "VAT (" + vatRate * 100 + "%): " + vatAmount.toFixed(2) + " TL\n" +
    "Grand Total: " + grandTotal.toFixed(2) + " TL\n" +
    "----------------------------------------"
);