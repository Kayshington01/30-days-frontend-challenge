// creete a function to greet
function greet(name = 'Moyin') {
    return `Hello, ${name}!`;
}

console.log(greet());         // Output: Hello, Moyin!
console.log(greet('Alice'));     // Output: Hello, Alice!
console.log(greet('Bob')); // Output: Hello, Bob!

// call the function with different names
console.log(greet('Charlie')); // Output: Hello, Charlie!
console.log(greet('David')); // Output: Hello, David!

//create a function that adds two numbers
const add = (a, b) => a + b;

//store the result of the addition in a variable
const sum = add(5, 10);

// display the result in the console
console.log(`The sum of 5 and 10 is: ${sum}`); // Output: The sum of 5 and 10 is: 15

//create a discount calculator
function calculateDiscount(price, percentage) {
    return price - (price * percentage) / 100;
}

// Example usage:
const originalPrice = 5000;
const discountPercentage = 10;
const finalPrice = originalPrice - calculateDiscount(originalPrice, discountPercentage);
console.log(`The final price after a ${discountPercentage}% discount is: $#{finalPrice}`); // Output: The final price after a 10% discount is: #4500


// Display the result of the discount calculation in the console
console.log(`The discounted price is: $#{calculateDiscount(originalPrice, discountPercentage)}`); // Output: The discounted price is: #20
console.log(`The final price after a ${discountPercentage}% discount is: $#{finalPrice}`); // Output: The final price after a 10% discount is: #4500
console.log(calculateDiscount(originalPrice, discountPercentage)); // Output: 20


//Check if someone is an adult
function isAdult(age) {
    return age >= 18 ? 'You are an adult.' : 'You are not an adult.';
}

//Check the result using an if statement
if (isAdult(20)) {
    console.log('You are an adult.');
} else {
    console.log('You are not an adult.');
}

if (isAdult(15)) {
    console.log('false.');  // Output: false.
}

function myMessage() {
    console.log('This is my message.');
}