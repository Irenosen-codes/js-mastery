"use strict";

let jobs = [
  { title: "Logo", client: "Ada", fee: 300, tag: "design" },
  { title: "Reel", client: "Bo", fee: 900, tag: "video" },
  { title: "Flyer", client: "Ada", fee: 200, tag: "design" },
  { title: "Promo", client: "Cy", fee: 600, tag: "video" }
];

let studio = {
    name: "Lade Studio",
    describe(){
        return "Studio: " + this.name
    },
}
console.log(studio.describe());

let rushReel = {...jobs[1], fee: 1100};

console.log("Reel fee: " + jobs[1].fee + " / " + "Rush fee: " + rushReel.fee);

let clientList = [jobs[0].client, jobs[1].client, jobs[2].client, jobs[3].client];
let clients = [...new Set(clientList)];
console.log("Clients: " + clients.join(", "));

let msPerDay = 1000 * 60 * 60 * 24;
let start = new Date(2026, 10, 25);
let due = new Date(start);
due.setDate(due.getDate() + 10);
let longDate = { day: "numeric", month: "long", year: "numeric" };
let today = new Date(2026, 11, 9);
console.log("Due: " + due.toLocaleDateString("en-GB", longDate));

let daysLeft = (due - today) / msPerDay;
console.log("Days left: " + daysLeft);

function applyDiscount(job){
    job.fee -= 100;
}
applyDiscount(jobs[3]);
console.log("Promo fee: " + jobs[3].fee);

function feeWithTax(job){
    return job.fee + (job.fee * 10) / 100;


}
console.log("Logo with tax: " + feeWithTax(jobs[0]));

let saved = JSON.stringify(jobs[0]);
console.log("Saved: " + saved);
