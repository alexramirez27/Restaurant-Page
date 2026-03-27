import makeHeader from "./header.js";

export default function goToMenu() {
    const div = document.createElement("div");
    div.id = "menu";

    const h2 = document.createElement("h2");
    h2.textContent = "Menu";

    const seaweed = document.createElement("h4");
    seaweed.textContent = 
        "Seaweed Pizza ...................................................................... twenty coins";
    
    const shrimp = document.createElement("h4");
    shrimp.textContent = 
        "Shrimp Pizza ............................................................................... twenty five coins";
    
    const squid = document.createElement("h4");
    squid.textContent =
        "Squid Pizza ..................................................................................... thirty coins";
    
    div.appendChild(h2);
    div.appendChild(seaweed);
    div.appendChild(shrimp);
    div.appendChild(squid);

    const content = document.querySelector("#content");
    content.replaceChildren();
    makeHeader();
    content.appendChild(div);
}