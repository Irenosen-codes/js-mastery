const early = [];                    // global
const later = [];                    // global

for (let day = 1; day <= 3; day++) { // Why: with let, each pass of the loop gets its own value
  early.push(() => "Day " + day);    // arrow gives back the text
}

for (let week = 1; week <= 3; week++) {
  later.push(() => "Week " + week);  // arrow gives back the text
}

console.log(early[0]());             // run slot 0, print what it gives back
console.log(later[0]());
