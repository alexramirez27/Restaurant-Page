import "./styles.css";
import goToHome from "./home.js";
import goToMenu from "./menu.js";
import goToAbout from "./about.js";

goToHome();

const homeBtn = document.querySelector("#homeBtn");
homeBtn.addEventListener("click", goToHome);

const menuBtn = document.querySelector("#menuBtn");
menuBtn.addEventListener("click", goToMenu);

const aboutBtn = document.querySelector("#aboutBtn");
aboutBtn.addEventListener("click", goToAbout);