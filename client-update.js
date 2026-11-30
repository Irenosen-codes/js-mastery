"use strict";

let client = {
  name: "Ada",
  rate: 5000,
  contacts: { email: "ada@mail.com", phone: "080" }
};

function makeDraft(original) {
// { ...original } this is only a shallow copy it doesnt copy nested objects, while 'structuredClone()..'this allows the nested object to be copied also
  let draft = structuredClone(original); // this allows the nested object to be copied also
  draft.contacts.email = "draft@mail.com";
  return draft;
}

let draft = makeDraft(client);

console.log("Original email: " + client.contacts.email);
console.log("Draft email: " + draft.contacts.email);

function updateClient(client, newRate, newEmail){
   let newClient = structuredClone(client);
   newClient.rate = newRate;
   newClient.contacts.email = newEmail;
   return newClient;
}

let newClient = updateClient(client, 6000, "new@mail.com");
console.log("Original rate: " + client.rate);
console.log("Original email: " + client.contacts.email);
console.log("Updated rate: " + newClient.rate);
console.log("Updated email: " + newClient.contacts.email);

