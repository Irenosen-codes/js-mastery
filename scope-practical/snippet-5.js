let client = "Kemi";                 // global

function switchClient() {
  let client = "Tunde";              // inside the function, with let
  return client;
}

console.log(switchClient());         // outside, runs after
console.log(client);
