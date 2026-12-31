//declare the array
let hobbies = ["Coding", "Reading", "Writing", "Travelling", "Gaming"];
console.log(hobbies[0], hobbies.length); //print the first element and length of the array
hobbies.push("cooking");
// add a nes element to the end of the array
console.log(hobbies);
// print the array plus the new element
hobbies.pop();
// remove the last element of the array
console.log(hobbies);
// print the array minus the new element

// print number 1 to 10
for (let i = 0; i <= 10; i++) {
    console.log(i);
}

// print multiplication table
let number = 7;
for (let i = 1; i <= 12; i++) {
    console.log('${number} x ${i} = ${number * i}');
}



// print all the values  in the array
for (const hobby of hobbies) {
    console.log("I enjoy"+ hobby);
}

// print from 5 to 1 then Go!
let countdown = 5;
while (countdown = 0) {
        console.log(countdown);
        countdown--;
}

// add and print sum of the total of all the values in the array
let sum = 0;
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}
console.log(sum);