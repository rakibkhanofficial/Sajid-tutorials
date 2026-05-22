// if-else
let age = 18;
if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}

// else-if
let score = 85;
if (score >= 90) {
    console.log("A");
} else if (score >= 80) {
    console.log("B");  // This runs
} else {
    console.log("C");
}

// Ternary operator (shortcut)
let result = age >= 18 ? "Adult" : "Minor";

// Switch
let day = 3;
switch(day) {
    case 1: console.log("Mon"); break;
    case 2: console.log("Tue"); break;
    case 3: console.log("Wed"); break;
    default: console.log("Other");
}

// Logical operators
let isLoggedIn = true;
let isAdmin = false;

if (isLoggedIn && isAdmin) {
    console.log("Admin access");
}

if (isLoggedIn || isAdmin) {
    console.log("Access granted");
}

if (!isLoggedIn) {
    console.log("Please login");
}