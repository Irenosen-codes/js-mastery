"use strict";

function minMax(numbers) {
    // get the first number and use it as the starting minimum
    let min = numbers[0];

    // get the first number and use it as the starting maximum
    let max = numbers[0];

    // go through each number in the list
    for (let number of numbers) {

        // check if the current number is smaller than min
        if (number < min) {
            // update min with the smaller number
            min = number;
        }

        // check if the current number is bigger than max
        if (number > max) {
            // update max with the bigger number
            max = number;
        }
    }

    // return an object containing the smallest and biggest numbers
    return { min, max };
}
// test lines
console.log(minMax([300, 50, 700, 20]));  // expected { min: 20, max: 700 }
console.log(minMax([300]));               // expected { min: 300, max: 300 }
console.log(minMax([-5, -2, -9]));         // expected { min: -9, max: -2 }
