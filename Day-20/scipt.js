//---------------Console Practice---------------------------------
console.log("Hello. Javascript");

//---------------Variable Practice--------------------------------
const name = "Kayshington";
let age = 45;

//---------------Declaration of Variables-------------------------
const carName = "Toyota";
const purchaseYear = "2025";
const isItNew = true;

//---------------Checking the Data type of Variables--------------
console.log(typeof carName);
console.log(typeof purchaseYear);
console.log(typeof true);

//---------------Joining of Variables-----------------------------
console.log('The name of the car is ${carName}.');

//---------------Birth Year calculation---------------------------
const currentYear = 2026;
let myAge = 40;
const birthYear = currentYear - myAge;

console.log('My birth year is certaainly ${birthYear}.');
//---------------Future year calculation --------------------------
const ageInfiveYear = myAge + 5;

console.log('In five years time, I will be ${ageInFiveYear}years.');

//---------------Further calculation-------------------------------
const oneYearInDays = 365;
const oneYearInHours = oneYearInDays * 24;
const oneYearInMinutes = oneYearInHours * 60;

const yearSpentInMinutes = oneYearInMinutes * 40;
console.log('The time I have spaent on earth from the cradle is ${yearSpentInMinutes}minutes.');

//---------------Sharing of items ---------------------------------
const totalOranges = 120;
let numberOfBoys = 19;
let shareOfEachboy = Math.floor(totalOranges / numberOfBoys);
console.log(shareOfEachboy+"oranges.");

//---------------Amount of Items left------------------------------

const orangesLeft = totalOranges % numberOfBoys;
console.log('The number of oranges left is/are ${orangesLeft}oranges.')