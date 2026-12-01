"use strict";


// Helper: keeps checking the clock until ms milliseconds have passed.
function wait(ms) {
  let begin = Date.now();
  while (Date.now() - begin < ms) {
    // do nothing, just check the clock again
  }
}

let stopwatch = {
    startTime : 0,
    endTime : 0,
    start(){
        // this is the object on the left of the dot in the call line.
        this.startTime = Date.now();
    },
    stop(){
        // this is the object on the left of the dot in the call line. (stopwatch)
        this.endTime = Date.now();
    },
    elapsed(){
        // this is the object on the left of the dot in the call line. Refers to the stopwatch object.
        let seconds = Math.round((this.endTime - this.startTime)/1000); 
        return seconds;
    },
    reset(){
         // this is the object on the left of the dot in the call line. (stopwatch)
        this.startTime = 0;
        this.endTime = 0;
    },
}

stopwatch.start();
wait(1000);
stopwatch.stop();
console.log("Run 1: " + stopwatch.elapsed() + " sec");
stopwatch.reset();

stopwatch.start();
wait(2000);
stopwatch.stop();
console.log("Run 2: " + stopwatch.elapsed() + " sec");
stopwatch.reset();

stopwatch.start();
wait(3000);
stopwatch.stop();
console.log("Run 3: " + stopwatch.elapsed() + " sec");
stopwatch.reset();

console.log("After reset: " + stopwatch.elapsed() + " sec");