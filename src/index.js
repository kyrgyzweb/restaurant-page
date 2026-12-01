import "./style.css";
import createHomePage from "./home.js";
import createMenuPage from "./menu.js";
import createContactPage from "./contact.js";

const content = document.querySelector("#content");

function showPage(func) {
    content.innerHTML = "";
    func(content);
};


const homeButton = document.querySelector("#home-btn")
homeButton.addEventListener("click", () => {
    showPage(createHomePage);
});

createHomePage(content);

const menuButton = document.querySelector("#menu-btn");
menuButton.addEventListener("click", () => {
    showPage(createMenuPage);
});

const contactButton = document.querySelector("#contact-btn");
contactButton.addEventListener("click", () => {
    showPage(createContactPage)
});



