import "./style.css";
import createHomePage from "./home.js";
import createMenuPage from "./menu.js";

const content = document.querySelector("#content");

const homeButton = document.querySelector("#home-btn")
homeButton.addEventListener("click", () => {
    content.innerHTML = "";
    createHomePage(content);
});

createHomePage(content);

const menuButton = document.querySelector("#menu-btn");
menuButton.addEventListener("click", () => {
    content.innerHTML = "";
    createMenuPage(content);
});



