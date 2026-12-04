"use strict";

function sumAll(...numbers){
    let total = 0;
    for(let number of numbers){
         total +=number;

    }
    return total;
}

console.log("Sum 1: " + sumAll(10,20));
console.log("Sum 2: " +sumAll(5,5,5,5));
console.log("Sum 3: " +sumAll());

let fees = [300,900,200,100];
// ...spread because it opens out
console.log("Sum of fees: " + sumAll(...fees));


let first = "Logo";
let second = "Reel";

console.log("Before swap: " + first + " / " + second);

[first, second] = [second, first];


console.log("After swap: " + first + " / " + second);

