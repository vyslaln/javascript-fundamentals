// Task 2.6: Data types and type conversion (#11)
// Simulates form input (always strings) and converts it to the correct types.
// Uses typeof, Number(), parseInt(), parseFloat(), String() and Boolean().

const formData = {
    name: "Veysel",
    age: "21",
    height: "178 cm",
    price: "149.90 TL",
    isSubscribed: "true"
};

// formData & typeof(formData)
console.log(formData);
console.log(typeof(formData));

// formData.name & typeof(formData.name)
console.log(formData.name);
console.log(typeof(formData.name));

// formData.age & typeof(formData.age) & conversion with Number()
console.log(formData.age);
console.log(typeof(formData.age));
const age = Number(formData.age);
console.log(age);
console.log(typeof(age));

// formData.height & typeof(formData.height) & conversion with parseInt()
console.log(formData.height);
console.log(typeof(formData.height));
const height = parseInt(formData.height);
console.log(height);
console.log(typeof(height));

// formData.price & typeof(formData.price) & conversion with parseFloat()
// Number() returns NaN here because of " TL", parseFloat() stops at the first letter.
console.log(formData.price);
console.log(typeof(formData.price));
console.log(Number(formData.price));
const price = parseFloat(formData.price);
console.log(price);
console.log(typeof(price));

// Boolean() trap: any non-empty string is true, even "false".
console.log(Boolean("true"));
console.log(Boolean("false"));
console.log(Boolean(""));

// formData.isSubscribed: Boolean() is not safe here, so we compare with ===
const isSubscribed = formData.isSubscribed === "true";
console.log(isSubscribed);
console.log(typeof(isSubscribed));

// Conversion back to string with String()
const ageText = String(age);
console.log(ageText);
console.log(typeof(ageText));