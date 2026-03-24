// Random JavaScript Code

// Generate random number between min and max
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Array of fun facts
const facts = [
  "JavaScript was created in 1995",
  "There are over 1 million npm packages",
  "Node.js lets you run JS on servers",
  "Arrow functions were introduced in ES6",
  "Async/await makes promises easier"
];

// Get a random fact
function getRandomFact() {
  const randomIndex = getRandomNumber(0, facts.length - 1);
  return facts[randomIndex];
}

// Object representing a user
const user = {
  name: "Alice",
  age: 30,
  email: "alice@example.com",
  isActive: true,
  skills: ["JavaScript", "Python", "React"]
};

// Function to greet user
function greetUser(userData) {
  return `Hello ${userData.name}! You are ${userData.age} years old.`;
}

// Event handler for button click
function handleClick(event) {
  console.log("Button clicked!", event);
}

// Fetch data from API (dummy example)
async function fetchData(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

// Print a random fact when script loads
console.log(getRandomFact());
console.log(greetUser(user));
