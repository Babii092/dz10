import { Modal } from "./modal.js";

class Dish {
    static dishes = [];

    constructor({ name, category, price, weight, ingredients, photo }) {
        this.name = name;
        this.category = category;
        this.price = price;
        this.weight = weight;
        this.ingredients = ingredients;
        this.photo = photo;
    }

    render() {
        const container = document.querySelector("#productContainer");

        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${this.photo}" alt="${this.name}">
            <h3>${this.name}</h3>
            <p><b>Категорія:</b> ${this.category}</p>
            <p><b>Ціна:</b> ${this.price} грн</p>
            <p><b>Вага:</b> ${this.weight}</p>
            <p><b>Склад:</b> ${this.ingredients}</p>
        `;

        container.append(card);
    }

    static addDish(dish) {
        Dish.dishes.push(dish);
    }

    static renderAll() {
        const container = document.querySelector("#productContainer");
        container.innerHTML = "";
        Dish.dishes.forEach(d => d.render());
    }
}

const modal = new Modal();
const form = document.getElementById("dishForm");
const btnCreate = document.getElementById("btnCreate");

btnCreate.addEventListener("click", () => {
    modal.open();
});

document.addEventListener("DOMContentLoaded", () => {
    document.querySelector("#productContainer").innerHTML = `
        <p style="text-align: center; color: #7f8c8d; margin-top: 50px;">
            Страв поки немає... Додайте першу!
        </p>
    `;
});

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    const dish = new Dish({
        name: formData.get("name"),
        category: formData.get("category"),
        price: formData.get("price"),
        weight: formData.get("weight"),
        ingredients: formData.get("ingredients"),
        photo: formData.get("photo")
    });

    Dish.addDish(dish);

    const container = document.querySelector("#productContainer");
    container.innerHTML = ""; 

    Dish.renderAll(); 

    form.reset();    
    modal.close();   
});
