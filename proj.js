// script.js

// Step 1: Create an array of quotes
const quotes = [
  {
    quote: "Be yourself; everyone else is already taken.",
    author: "Oscar Wilde"
  },
  {
    quote: "A room without books is like a body without a soul.",
    author: "Marcus Tullius Cicero"
  },
  {
    quote: "In the middle of every difficulty lies opportunity.",
    author: "Albert Einstein"
  },
  {
    quote: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  },
  {
    quote: "Life is what happens when you're busy making other plans.",
    author: "John Lennon"
  }
];

// Step 2: Select elements from the DOM
const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const generateButton = document.getElementById("generate");

// Step 3: Add event listener to the button
generateButton.addEventListener("click", () => {
  // Step 4: Generate a random index
  const randomIndex = Math.floor(Math.random() * quotes.length);

  // Step 5: Display the quote and author
  quoteElement.textContent = quotes[randomIndex].quote;
  authorElement.textContent = `— ${quotes[randomIndex].author}`;
});