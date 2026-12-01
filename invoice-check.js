"use strict";

let jobs = [
  { title: "Logo", client: "Ada", fee: 300, paid: true },
  { title: "Flyer", client: "Bo", fee: 500, paid: false },
  { title: "Banner", client: "Cy", fee: 900, paid: false },
  { title: "Poster", client: "Ada", fee: 200, paid: true }
];

jobs.push({title: "Menu", client: "Bo", fee: 400, paid: false});
console.log("Jobs: " + jobs.length);


let unpaid = jobs.filter((job) => job.paid === false );
let unpaidjobs = unpaid.map((job) => job.title);

console.log("Unpaid jobs: " + unpaidjobs.join(", "));
 
let owed = unpaid.reduce((total, unpaid) => total + unpaid.fee , 0);
console.log("Owed: " + owed);

let fees = jobs.map((list) => list.fee);
let sortedFee = [...fees];
sortedFee.sort((a, b) => b - a);



console.log("Fees biggest first: " + sortedFee.join(", "));
console.log("Fees in job order: " + fees.join(", "));

// We create a new object to avoid changing the original job's paid status.
function markPaid(job){
    let newjob = structuredClone(job);
    newjob.paid = true;
    return newjob;
    
}
let paidFlyer =markPaid(jobs[1]);
console.log("Flyer paid now: " + paidFlyer.paid);
console.log("Original Flyer paid: " + jobs[1].paid);

