"use strict";


function isPalindrome(word) {
    // name newWord to hold word in lowercase
    let newWord = word.toLowerCase();

    // name letters to hold each letter separately
    let letters = newWord.split("");

    // name reverseWord to hold letters in reverse order
    let reverseWord = letters.reverse();

    // join the reversed letters together
    let result = reverseWord.join("");

    // check if the original word is the same as the reversed word
    return newWord === result;
}

// test lines
console.log(isPalindrome("level"));  // expected true
console.log(isPalindrome("reel"));   // expected false
console.log(isPalindrome("Level"));  // expected true
console.log(isPalindrome("a"));      // expected true
