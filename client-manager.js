"use strict";

const clients = [
  {
    name: "Ada Films",
    email: "ada@adafilms.ng",
    projects: [
      { title: "Wedding promo", fee: 150000, status: "done", deadline: "2026-12-05" },
      { title: "Logo reveal", fee: 60000, status: "active", deadline: "2026-12-18" },
    ],
  },
  {
    name: "Tunde Music",
    email: "tunde@music.ng",
    projects: [
      { title: "Lyric video", fee: 90000, status: "active", deadline: "2026-12-12" },
    ],
  },
  {
    name: "Ngozi Bakes",
    email: "ngozi@bakes.ng",
    projects: [
      { title: "Menu reel", fee: 45000, status: "done", deadline: "2026-11-30" },
      { title: "Shop opening ad", fee: 120000, status: "active", deadline: "2026-12-14" },
    ],
  },
];
const today = "2026-12-14";

console.log("Clients loaded: " + clients.length);

function searchClients(list, text) {
  // Convert the search text to lowercase
  let searchText = text.toLowerCase();

  // Create an empty array to store matching client names
  let matchingClients = [];

  // Go through each client in the list
  for (let client of list) {

    // Convert the client name to lowercase
    let clientName = client.name.toLowerCase();

    // Check if the client name contains the search text
    if (clientName.includes(searchText)) {

      // Add the matching client name to the array
      matchingClients.push(client.name);
    }
  }

  // Return the list of matching client names
  return matchingClients;
}

// Test the function
console.log(searchClients(clients, "MUSIC")); // ['Tunde Music']
console.log(searchClients(clients, "s"));     // ['Ada Films', 'Tunde Music', 'Ngozi Bakes']
console.log(searchClients(clients, "xyz"));   // []


function addClient(list, name, email) {
  // Create a new client object
  let newClient = {
    name: name,
    email: email,
    projects: []
  };

  // Add the new client to a copy of the original list
  let updatedList = [...list, newClient];

  // Return the new list
  return updatedList;
}

function removeClient(list, name) {
  // Keep every client except the one whose name matches
  let updatedList = list.filter(client => client.name !== name);

  // Return the new list
  return updatedList;
}

const more = addClient(clients, "Bola Prints", "bola@prints.ng");

console.log(more.length, clients.length); // 4 3
console.log(more[3]); // { name: 'Bola Prints', email: 'bola@prints.ng', projects: [] }

console.log(removeClient(clients, "Tunde Music").length); // 2
console.log(removeClient(clients, "Nobody").length); // 3
console.log(clients.length); // 3


function projectsByStatus(list, status) {
  // Create an empty array to store matching projects
  let results = [];

  // Go through every client in the list
  for (let client of list) {

    // Go through every project belonging to that client
    for (let project of client.projects) {

      // Check if the project's status matches the requested status
      if (project.status === status) {

        // Add the client name and project title to the results
        results.push(client.name + ": " + project.title);
      }
    }
  }

  // Return the matching projects
  return results;
}


// Test projectsByStatus
console.log(projectsByStatus(clients, "active"));
// ['Ada Films: Logo reveal', 'Tunde Music: Lyric video', 'Ngozi Bakes: Shop opening ad']

console.log(projectsByStatus(clients, "done"));
// ['Ada Films: Wedding promo', 'Ngozi Bakes: Menu reel']

console.log(projectsByStatus(clients, "paused"));
// []


// Create a formatter that displays amounts in Nigerian Naira
const naira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN"
});

function clientEarnings(client) {
  // Get the client's completed projects
  let completedProjects = client.projects.filter(project => project.status === "done");

  // Add together the fees from completed projects
  let total = completedProjects.reduce((total, project) => total + project.fee, 0);

  // Return the total earnings
  return total;
}

function formatNaira(amount) {
  // Format the amount as Nigerian Naira
  return naira.format(amount);
}

console.log(clientEarnings(clients[0])); // 150000
console.log(clientEarnings(clients[1])); // 0
console.log(clientEarnings(clients[2])); // 45000

console.log(formatNaira(150000)); // ₦150,000.00
console.log(formatNaira(0));      // ₦0.00

function daysLeft(deadline, today) {
  // Convert both date strings into Date objects
  let deadlineDate = new Date(deadline);
  let todayDate = new Date(today);

  // Calculate the difference between the dates in milliseconds
  let difference = deadlineDate - todayDate;

  // Convert milliseconds into days and round the result
  let days = Math.round(difference / (1000 * 60 * 60 * 24));

  // Return the number of days
  return days;
}

function deadlineLabel(days) {
  // Check if the deadline is today
  if (days === 0) {
    return "DUE TODAY";
  }

  // Check if the deadline has passed
  if (days < 0) {
    return "OVERDUE by " + -days + " days";
  }

  // If the deadline is in the future
  return days + " days left";
}

// Test daysLeft
console.log(daysLeft("2026-12-18", today)); // 4
console.log(daysLeft("2026-12-12", today)); // -2
console.log(daysLeft("2026-12-14", today)); // 0
console.log(daysLeft("2027-01-03", today)); // 20

// Test deadlineLabel
console.log(deadlineLabel(4));  // 4 days left
console.log(deadlineLabel(0));  // DUE TODAY
console.log(deadlineLabel(-2)); // OVERDUE by 2 days

function saveData(list) {
  // Convert the list into JSON text
  let text = JSON.stringify(list);

  // Return the JSON text
  return text;
}

function loadData(text) {
  // Convert the JSON text back into a JavaScript list
  let list = JSON.parse(text);

  // Return the list
  return list;
}

// Test saveData
const saved = saveData(clients);
console.log(typeof saved); // string

// Test loadData
const loaded = loadData(saved);
console.log(loaded.length); // 3

// Change the first client's name in the loaded list
loaded[0].name = "Changed";

console.log(clients[0].name); // Ada Films

function printReport(list) {
  // Print the report heading
  console.log("=== Client report ===");

  // Go through every client in the list
  for (let client of list) {

    // Calculate and format the client's completed project earnings
    let earnings = formatNaira(clientEarnings(client));

    // Print the client's name and earnings
    console.log(client.name + ": earned " + earnings);

    // Go through each project belonging to the client
    for (let project of client.projects) {

      // Check for active projects because only active projects need deadline labels
      if (project.status === "active") {

        // Calculate how many days are left until the deadline
        let days = daysLeft(project.deadline, today);

        // Convert the number of days into a deadline label
        let label = deadlineLabel(days);

        // Print the project title and its deadline label with two spaces
        console.log("  " + project.title + ": " + label);
      }
    }
  }

  // Add all client earnings because the report needs one combined total
  let total = list.reduce((sum, client) => sum + clientEarnings(client), 0);

  // Print the total earnings in Naira
  console.log("Total earned: " + formatNaira(total));
}


// Test A
printReport(clients);

// Test B
let listB = addClient(clients, "Bola Prints", "bola@prints.ng");
listB = removeClient(listB, "Tunde Music");
printReport(listB);

// Test C
printReport(loadData(saveData(clients)));