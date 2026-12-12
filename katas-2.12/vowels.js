"use strict";


function countVowels(text) {
    // change text to lowercase so capital vowels are also counted
    let newText = text.toLowerCase();

    // create a variable to store the number of vowels
    let count = 0;

    // go through each letter in the text
    for (let letter of newText) {

        // check if the letter is inside the list of vowels
        if ("aeiou".includes(letter)) {

            // add 1 to count whenever a vowel is found
            count = count + 1;
        }
    }

    // return the total number of vowels
    return count;
}

// test lines
console.log(countVowels("wedding reel"));  // expected 4
console.log(countVowels("AEIOU"));         // expected 5
console.log(countVowels("rhythm"));        // expected 0
console.log(countVowels(""));              // expected 0
