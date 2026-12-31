let coins = 10
console.log("Addition:", coins + 5);        //15
console.log("Subtraction:", coins - 3);     //7
console.log("Multiplication:", coins * 2);  //20
console.log("Division:", coins / 2);        //5
console.log("Modulus:", coins % 3);         //1

coins += 5;      //15
coins -= 3;      //12
console.log("coins after shortcuts:", coins);

console.log("10>5:", 10 > 5);      //true
console.log("10<5:", 10 < 5);      //false
console.log("18>=18:", 18 >= 18);    //true
console.log("17<=18:", 17 <= 18);    //true
console.log("5==5:", 5 == 5);    //true
console.log("5!=3:", 5 != 3);    //true

const ageInput = prompt("Enter your age:");
const age = Number(ageInput);

if (ageInput === null || ageInput.trim() === "" || Number.isNaN(age)) {
    console.log("Invalid age input. Please enter a valid age.");
} else if (age >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}

const scoreInput = prompt("Enter your score(0-100):");
const score = Number(scoreInput);

if (scoreInput === null || scoreInput.trim() === "" || Number.isNaN(score) || score < 0 || score > 100) {
    console.log("Invalid score input. Please enter a valid score between 0 and 100.");
} else if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else if (score >= 70) {
    console.log("Grade: C");
} else if (score >= 60) {
    console.log("Grade: D");
} else if (score >= 50) {
    console.log("Grade: F");
}

const username = "admin";
const password = "secret";
const isLoggedIn = username === "admin" && password === "secret";
console.log("Is logged in:", isLoggedIn); //true

const day = "Saturday";
const isWeekend = day === "Saturday" || day === "Sunday";
console.log("Is it weekend?", isWeekend); //true

const isBanned = false;
console.log("Not banned?", !isBanned); //true