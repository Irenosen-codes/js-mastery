const deadline = "Friday";           // global

function plan() {
  console.log(deadline);             // inside the function, line 1
  const deadline = "Monday";         // inside the function, line 2
}

plan();                              // outside, runs after
