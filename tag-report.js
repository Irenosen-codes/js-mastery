"use strict";

let videos = [
  { title: "Lagos day in my life", tag: "vlog" },
  { title: "Jollof rice taste test", tag: "food" },
  { title: "Afrobeats mix vol 1", tag: "music" },
  { title: "Phone camera tricks", tag: "tech" },
  { title: "Weekend in Abuja", tag: "travel" },
  { title: "Studio session", tag: "music" },
  { title: "Morning routine", tag: "vlog" },
  { title: "Calabar road trip", tag: "travel" },
  { title: "Suya street tour", tag: "food" },
  { title: "Afrobeats mix vol 2", tag: "music" },
  { title: "Moving house", tag: "vlog" },
  { title: "Best budget mics", tag: "tech" },
  { title: "Live at the Shrine", tag: "music" },
  { title: "Beach day at Elegushi", tag: "travel" },
  { title: "Market run", tag: "vlog" },
  { title: "Puff-puff recipe", tag: "food" },
  { title: "Guitar cover", tag: "music" },
  { title: "Obudu ranch trip", tag: "travel" },
  { title: "Birthday vlog", tag: "vlog" },
  { title: "Afrobeats mix vol 3", tag: "music" }
];

let uniqueTags = new Set();

for(let video of videos){
    uniqueTags.add(video.tag);
}

console.log("Unique tags: " + uniqueTags.size);
let taglist = [...uniqueTags];
console.log(taglist.join(", "));

// because for...of work on it directly
let tagCounts = new Map();
for(let video of videos){

//because tagcounts starts of empty so this ' ?? 0 'creates a fallback
    let oldcount = tagCounts.get(video.tag)?? 0;
    tagCounts.set(video.tag, oldcount + 1);


}
console.log("Tag counts:");

for(let [tag, count] of tagCounts){
    console.log(tag + ": " + count);
}

let pairs = [...tagCounts];
pairs.sort((pairA, pairB) => pairB[1] - pairA[1]);

let top3 = pairs.slice(0, 3);
console.log("Top 3:");

for(let [tag, count] of top3){
    console.log(tag + ": " + count);
}