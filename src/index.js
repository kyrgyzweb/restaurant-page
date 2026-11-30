import "./style.css";
import plov from "./images/plov.png";

const dishes = {
    plov,
};

const content = document.querySelector("#content");
// Create main
const main = document.createElement("main");

// Create left and right sections
const leftSide = document.createElement("div");
const rightSide = document.createElement("div");

// Add classes
leftSide.classList.add("left-side");
rightSide.classList.add("right-side");

// Append sections to main
main.appendChild(leftSide);
main.appendChild(rightSide);

// Append main to content
content.appendChild(main);

const homeDish = document.createElement("img");
homeDish.src = dishes.plov;

// Create first paragraph
const heading = document.createElement("h1");
const paragraphOne = document.createElement("p");
const paragraphTwo = document.createElement("p");

// Add text into them
heading.textContent = "Don’t Wait!";
paragraphOne.textContent = "Are you Hungry?";
paragraphTwo.textContent = "Let’s start order food now";

// Append 2 ps and 1 heading into left section
leftSide.append(paragraphOne, heading, paragraphTwo);

// Append image to right side
rightSide.appendChild(homeDish);
