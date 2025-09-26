//answer no 1
let studentNames = [];


studentNames.push("Ali");
studentNames.push("nabiha");



console.log("Student Names:", studentNames);

//answer no 2


let studentName = new Array();


studentNames.push("Ali");
studentNames.push("nabiha");


console.log("Student Names:", studentNames);

//answer 3


let fruits = ["Apple", "Banana", "Mango", "Orange"];


console.log(fruits);

//answer no 4


let numbers = [10, 20, 30, 40, 50];


console.log("Numbers array:", numbers);

//answer no 5


let flags = [true, false, true, false];


console.log("Boolean array:", flags);

//answer no 6


let mixedArray = ["Ali", 25, true, null, 3.14];


console.log("Mixed array:", mixedArray);

//answer no 7

let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

document.write("<h2>Qualifications:</h2>");
document.write("<ul>");

for(let i = 0; i < qualifications.length; i++) {
  document.write("<li>" + qualifications[i] + "</li>");
}

document.write("</ul>");


//answer no 8

let students = ["Ali","nabiha"];
let scores = [450, 449, ];
let totalMarks = 500;

document.write("<h2>Student Scores & Percentages</h2>");
document.write("<ul>");

for (let i = 0; i < students.length; i++) {
  let percentage = (scores[i] / totalMarks) * 100;
  document.write(
    "<li>Student: " + students[i] + ", Score: " + scores[i] + ", Percentage: " + percentage.toFixed(2) + "%</li>"
  );
}

document.write("</ul>");

//answer no 9


let colors = ["Red", "Green", "Blue", "Yellow"];


function displayColors(message) {
  document.write("<h3>" + message + "</h3>");
  document.write(colors.join(", ") + "<br><br>");
}


displayColors("Initial array:");


let colorToAddBeginning = prompt("Enter a color to add to the BEGINNING:");
colors.unshift(colorToAddBeginning);
displayColors("After adding color to the beginning:");


let colorToAddEnd = prompt("Enter a color to add to the END:");
colors.push(colorToAddEnd);
displayColors("After adding color to the end:");


colors.unshift("Purple", "Orange");
displayColors("After adding two more colors to the beginning:");


colors.shift();
displayColors("After deleting the first color:");


colors.pop();
displayColors("After deleting the last color:");


let indexToAdd = parseInt(prompt("At which index do you want to add a color? (0-based)"));
let colorToAddAtIndex = prompt("Which color do you want to add?");
if (indexToAdd >= 0 && indexToAdd <= colors.length) {
  colors.splice(indexToAdd, 0, colorToAddAtIndex);
  displayColors(`After adding color at index ${indexToAdd}:`);
} else {
  document.write("<p>Invalid index for adding color.</p>");
}


let indexToDelete = parseInt(prompt("At which index do you want to delete color(s)? (0-based)"));
let numberOfColorsToDelete = parseInt(prompt("How many colors do you want to delete?"));
if (indexToDelete >= 0 && indexToDelete < colors.length && numberOfColorsToDelete > 0) {
  colors.splice(indexToDelete, numberOfColorsToDelete);
  displayColors(`After deleting ${numberOfColorsToDelete} color(s) from index ${indexToDelete}:`);
} else {
  document.write("<p>Invalid input for deleting colors.</p>");
}

//answer no 10

let score = [320, 230, 480, 120, 400];


scores.sort(function(a, b) {
  return a - b;
});

console.log("Sorted scores in ascending order:");
console.log(scores);

//answer no 11


let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

let selectedCities = cities.slice(1, 4); 

console.log("Selected Cities:");
console.log(selectedCities);

//answer no 12

let arr = ["This ", " is ", " my ", " cat"];


let result = arr.join("");

console.log(result);

//answer no 13

let queue = [];


queue.push("First");
queue.push("Second");
queue.push("Third");


console.log(queue.shift()); 
console.log(queue.shift()); 
console.log(queue.shift()); 

//answer no 14

let stack = [];


stack.push("First");
stack.push("Second");
stack.push("Third");

console.log(stack.pop()); 
console.log(stack.pop()); 
console.log(stack.pop()); 

//answer no 15

let manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

document.write("<select>");  

for (let i = 0; i < manufacturers.length; i++) {
  document.write("<option>" + manufacturers[i] + "</option>");
}

document.write("</select>");  
