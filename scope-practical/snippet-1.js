const studio = "Lade Studio";        // global

function header(title) {
  return studio + ": " + title;      // inside the function
}

console.log(header("Reel"));         // outside, runs after
