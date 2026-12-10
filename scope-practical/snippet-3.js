const fees = [200, 300];             // global
let sum = 0;                         // global

for (let fee of fees) {
  sum = sum + fee;                   // inside the loop's { }
}

console.log(sum);                    // outside, after the loop
console.log(fee);
