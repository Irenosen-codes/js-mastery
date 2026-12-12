"use strict";


function chunk(list, size) {
    // create an empty list to hold the smaller lists
    let newList = [];

    // start at index 0 and move through the original list
    for (let i = 0; i < list.length; i = i + size) {

        // use slice to collect items from the current index up to the next size
        let smallList = list.slice(i, i + size);

        // push the smaller list into newList
        newList.push(smallList);
    }

    // return the list containing all the smaller lists
    return newList;
}

// test lines
console.log(chunk([1, 2, 3, 4, 5], 2));       // expected [[1, 2], [3, 4], [5]]
console.log(chunk([1, 2, 3, 4, 5, 6], 3));   // expected [[1, 2, 3], [4, 5, 6]]
console.log(chunk([1, 2], 5));               // expected [[1, 2]]
console.log(chunk([], 2));                  // expected []
