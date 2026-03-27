import makeHeader from "./header.js";

export default function goToAbout() {
    const div = document.createElement("div");
    div.id = "about";

    const h2 = document.createElement("h2");
    h2.textContent = "About";

    const p1 = document.createElement("p");
    p1.textContent = "The Pizza Parlor is a room located in the Plaza";

    const p2 = document.createElement("p");
    p2.textContent = "It is a pizzeria where penguins can order or serve pizza";

    const p3 = document.createElement("p");
    p3.textContent = "Penguins can play the game Pizzatron if they walk to the kitchen";

    const p4 = document.createElement("p");
    p4.textContent = "beside the cash register and Pizza Oven if they walk to the oven";

    div.appendChild(h2);
    div.appendChild(p1);
    div.appendChild(p2);
    div.appendChild(p3);
    div.appendChild(p4);

    const content = document.querySelector("#content");
    content.replaceChildren();
    makeHeader();
    content.appendChild(div);
}