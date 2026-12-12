"use strict";


function reverseWords(sentence) {
    // name words to hold sentence
    let words = sentence.split(" ");

    // name newWords to hold words in reverse order
    let newWords = words.reverse();

    // return newWords joined together with space
    return newWords.join(" ");
}

console.log(reverseWords("edit the reel"));
console.log(reverseWords("colour grade"));
console.log(reverseWords("reel"));
console.log(reverseWords(""));
