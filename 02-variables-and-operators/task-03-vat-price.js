// Task 2.3: Price with VAT (#8)
// Calculates the VAT amount and the VAT-included price of a product.
// Uses an object, arithmetic operators and toFixed().

const product = {
    name: "Samsung Galaxy ZFold 8 Ultra",
    price: 126_665.83,
    vatRate: 20 / 100
};

const vatAmount = product.price * product.vatRate;
const totalPrice = vatAmount + product.price;

console.log("-------------------------------------------------------");
console.log("Name: " + product.name);
console.log("Price: " + product.price.toFixed(2) + " TL");
console.log("VAT (" + product.vatRate * 100 + "%): " + vatAmount.toFixed(2) + " TL");
console.log("Total (VAT included): " + totalPrice.toFixed(2) + " TL");
console.log(product.vatRate * 100 + "% VAT is applied to this product.");
console.log("-------------------------------------------------------");