"use strict";


function dedupe(list) {
    // create an empty list to hold items without repeats
    let newList = [];

    // go through each item in the original list
    for (let item of list) {

        // check if the item is not already inside newList
        if (newList.includes(item) === false) {

            // push the item into newList if it has not appeared before
            newList.push(item);
        }
    }

    // return the new list without repeated items
    return newList;
}

// test lines
console.log(dedupe([3, 1, 3, 2, 1]));             // expected [3, 1, 2]
console.log(dedupe(["reel", "edit", "reel"]));    // expected ["reel", "edit"]
console.log(dedupe([]));                          // expected []
console.log(dedupe(["Reel", "reel"]));            // expected ["Reel", "reel"]
