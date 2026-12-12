"use strict";


function isAnagram(wordA, wordB) {
    // change both words to lowercase so capital letters don't matter
    let newWordA = wordA.toLowerCase();
    let newWordB = wordB.toLowerCase();

    // split both words into individual letters
    let lettersA = newWordA.split("");
    let lettersB = newWordB.split("");

    // arrange the letters in alphabetical order
    let sortedA = lettersA.sort();
    let sortedB = lettersB.sort();

    // join the letters back together
    let resultA = sortedA.join("");
    let resultB = sortedB.join("");

    // check if both words contain exactly the same letters
    return resultA === resultB;
}

// test lines
console.log(isAnagram("listen", "silent"));       // expected true
console.log(isAnagram("reel", "leer"));           // expected true
console.log(isAnagram("reel", "real"));           // expected false
console.log(isAnagram("Listen", "Silent"));       // expected true
console.log(isAnagram("reel", "reels"));           // expected false
