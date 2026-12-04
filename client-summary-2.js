"use strict";


const client1 = {
    name : "Tola Studios",
    contacts : {
        email : "hello@tolastudios.com", phone : "0803 555 1234"
    },
    projects : [
        {title : "Logo", fee : 300, paid : true},
        {title : "Reel", fee : 900, paid : false},
        {title : "Poster", fee : 200, paid : true},
        {title : "Flyer", fee : 100, paid : false}
    ]
}



const client2 = {
    name : "Kemi",
    projects : [
        {title : "Banner", fee : 150, paid : false}
    ]
}

//unpacks name, contact, projects i.e client 1 and client 2 so that it can be used in this function

function printSummary ({name, contacts, projects}){
    console.log("Client: " + name);


    let email = contacts?.email ?? "none";
    console.log("Email: " + email);

    let phone = contacts?.phone ?? "none";
    console.log("Phone: " + phone);

    console.log("Projects: " + projects.length);

    let total = 0;
    let unpaid = 0;

    for(let project of projects){
        let {title, fee, paid} = project;
        total +=fee;
        let status = "paid";
        if(paid == true){
            console.log("- " + title + ": " + fee + " (" + status + ")");
        }
        else{
            unpaid +=fee;
            console.log("- " + title + ": " + fee + " " + "(unpaid)");
        }

    }


    console.log("Total: " + total);
    console.log("Unpaid: " + unpaid);


}
printSummary(client1);
console.log("---");
printSummary(client2);
