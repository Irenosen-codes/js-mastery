"uses strict";


function capitalise(sentence) {
    // split the sentence into individual words
    let words = sentence.split(" ");

    // create an empty list to hold the new words
    let newWords = [];

    // go through each word in the list
    for (let word of words) {

        // check if the word is not empty
        if (word !== "") {

            // get the first letter of the word
            let firstLetter = word[0];

            // change the first letter to uppercase
            let capitalLetter = firstLetter.toUpperCase();

            // get the remaining letters of the word
            let remainingLetters = word.slice(1);

            // join the capital letter with the remaining letters
            let newWord = capitalLetter + remainingLetters;

            // push the new word into the new list
            newWords.push(newWord);
        }
    }

    // join all the words together with spaces
    return newWords.join(" ");
}

// test lines
console.log(capitalise("edit the reel"));  // expected Edit The Reel
console.log(capitalise("reel"));           // expected Reel
console.log(capitalise(""));               // expected an empty line (no crash)
console.log(capitalise("wedding REEL"));   // expected Wedding REEL
