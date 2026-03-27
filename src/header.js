import pizzaIllustration from "./pizza-illustration.png";

export default function makeHeader() {
    const div = document.createElement("div");
    div.id = "header-text";

    const img = document.createElement("img");
    img.src = pizzaIllustration;

    const h1 = document.createElement("h1");
    h1.textContent = "PIZZA PARLOR";

    div.appendChild(img);
    div.appendChild(h1);

    const content = document.querySelector("#content");
    content.appendChild(div);
}