import parlorTables from "./pizza-parlor-tables.jpg";
import makeHeader from "./header.js";

export default function goToHome() {
    const div = document.createElement("div");
    div.id = "home";

    const h2 = document.createElement("h2");
    h2.textContent = "Home";

    const img = document.createElement("img");
    img.src = parlorTables;
    img.alt = "Pizza parlor tables";

    const p = document.createElement("p");
    p.textContent = "Lovely tables for our customers";

    div.appendChild(h2);
    div.appendChild(img);
    div.appendChild(p);

    const content = document.querySelector("#content");
    content.replaceChildren();
    makeHeader();
    content.appendChild(div);
}