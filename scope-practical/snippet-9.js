var count = 10;                      // global

function reset() {
  var count = 0;                     // inside the function, with var
}

reset();                             // outside, runs after

for (var step = 0; step < 5; step++) {
  // empty body
}

console.log(count, step);
// // Why: the loop stops when step < 5 is false, so step holds 5