

import plovPicture from "./images/plovPicture.jpeg";
import beshbarmakPicture from "./images/beshbarmakPicture.jpeg";
import lagmanPicture from "./images/lagmanPicture.jpeg";

function createMenuPage(content) {

    const menuContainer = document.createElement("div");
    menuContainer.classList.add("menu-container");

    const dishes = [
        { name: "Plov", description: "Traditional rice dish...", image: plovPicture, price: 600},
        { name: "Beshbarmak", description: "Traditional noodle dish...", image: beshbarmakPicture, price: 700},
        { name: "Lagman", description: "Hand-pulled noodles...", image: lagmanPicture, price: 650}
    ];

    dishes.forEach(dish => {
        const menuItem = document.createElement("div");
        menuItem.classList.add("menu-item");

        const title = document.createElement("h2");
        title.textContent = dish.name;

        const description = document.createElement("p");
        description.textContent = dish.description;

        const dishImage = document.createElement("img");
        dishImage.src = dish.image;
        dishImage.alt = dish.name;
        dishImage.classList.add("dish-image");

        const price = document.createElement("p");
        price.textContent = `Price: ${dish.price} сом`;
        price.classList.add("dish-price");


        menuItem.append(title, description, dishImage, price);
        menuContainer.appendChild(menuItem);
    });

    content.appendChild(menuContainer);

}

export default createMenuPage;