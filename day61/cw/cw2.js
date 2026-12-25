let firstName = prompt("შეიყვანეთ სახელი:");
let lastName = prompt("შეიყვანეთ გვარი:");
let age = prompt("შეიყვანეთ ასაკი:");

let sentence1 = "გამარჯობა, მე ვარ " + firstName + " " + lastName + " და ვარ " + age + " წლის.";

console.log(sentence1);

let sentence2 = `გამარჯობა, მე ვარ ${firstName} ${lastName} და ვარ ${age} წლის.`;

console.log(sentence2);

let city = prompt("რომელი ქალაქიდან ხართ?");

let sentence3 = firstName + " " + lastName + " არის ქალაქ " + city + "-დან.";

console.log(sentence3);;