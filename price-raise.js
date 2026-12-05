"use strict";

let prices = { logo: 300, reel: 900, poster: 500, intro: 1200 };
let clients = [
  { name: "Ada", contacts: { email: "ada@mail.com", phone: "0801" } },
  { name: "Kemi" },
  { name: "Tobi", contacts: { phone: "0803" } }
];

// Object.entries makes a new list, so prices remains untouched
let pricePairs = Object.entries(prices);
let raisedPairs = pricePairs.map(([item, price]) => [item, price + price * 15 / 100]);

let newPrices = Object.fromEntries(raisedPairs);
console.log("New prices:");

for (let [item, price] of Object.entries(newPrices)){
    console.log(item + ": " + price);

}

console.log("Original prices:");

console.log(prices);

console.log("Emails:");

for(let client of clients){

// (?. optional chaining) so that when 'contacts' is undefined it tell js to stop there
    let email = client.contacts?.email?? "no email";
    console.log(client.name + ": " + email);

}
