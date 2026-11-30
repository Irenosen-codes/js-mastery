"use strict";

//data containing information about Tola studio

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

function printSummary (client){
    console.log("Client: " + client.name);

/* ? is needed because contacts hasn't been created for client2, 
so a contact.email for client2 would crash */

    let email = client.contacts?.email ?? "none";
    console.log("Email: " + email);

    let phone = client.contacts?.phone ?? "none";
    console.log("Phone: " + phone);

    console.log("Projects: " + client.projects.length);

    let total = 0;
    let unpaid = 0;

    for(let project of client.projects){
        total +=project.fee;
        let status = "paid";
        if(project.paid == true){
            console.log("- " + project.title + ": " + project.fee + " (" + status + ")");
        }
        else{
            unpaid +=project.fee;
            console.log("- " + project.title + ": " + project.fee + " " + "(unpaid)");
        }

    }

    /* for (let project of client.projects) {
  total += project.fee;

  let status = "";
  if (project.paid) {
    status = "paid";
  } else {
    status = "unpaid";
    unpaid += project.fee;
  }

  console.log("- " + project.title + ": " + project.fee + " (" + status + ")");
}*/

    console.log("Total: " + total);
    console.log("Unpaid: " + unpaid);


}
printSummary(client1);
console.log("---");
printSummary(client2);
