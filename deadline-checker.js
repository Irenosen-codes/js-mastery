"use strict";

let msPerDay = 1000 * 60 * 60 * 24;
let naira = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" });
let longDate = { day: "numeric", month: "long", year: "numeric" };
let today = new Date(2026, 10, 28);   // 28 November 2026

let jobs = [
  { client: "Ada", title: "Logo", fee: 150000, start: new Date(2026, 10, 20), days: 5 },
  { client: "Tobi", title: "Reel", fee: 90000, start: new Date(2026, 10, 25), days: 3 },
  { client: "Kemi", title: "Poster", fee: 45000, start: new Date(2026, 10, 26), days: 7 },
  { client: "Musa", title: "Intro", fee: 60000, start: new Date(2026, 9, 30), days: 31 },
];

function getDueDate(job){
    //a copy is made so the original is not affected
    let due = new Date(job.start);
    due.setDate(due.getDate() + job.days);
    return due;
}

function getStatus(due){
    let daysLeft = Math.round((due - today) / msPerDay);
    if (daysLeft < 0){
        let daysLate = Math.round((today - due) / msPerDay);
        return "OVERDUE by " + daysLate + " days";
    }else if(daysLeft === 0){
         return "DUE TODAY";
    }else{
        return daysLeft + " days left"
    }

}
 function printJob(job){
    console.log(job.title + " (" + job.client + ") " + "| " + naira.format(job.fee) + " | " + "due " + job.due.toLocaleDateString("en-GB", longDate) + " | " + getStatus(job.due));
 }

 console.log("Deadline check for " + today.toLocaleDateString("en-GB", longDate));

 for(let job of jobs){
    job.due = getDueDate(job);
    printJob(job);
 }

 let saved = JSON.stringify(jobs);
 let loaded = JSON.parse(saved);

 console.log("After loading from JSON:");

 for(let job of loaded){
    // date ramains text because  stringify converts everything to a string, so give a new date 
    job.due = new Date(job.due);
    printJob(job);
 }