let balance = 1000;                  // global

function pay(amount) {
  balance = balance - amount;        // inside the function, no let
}

pay(200);                            // outside, runs after
pay(300);

console.log("Balance: " + balance);
