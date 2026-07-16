import "./styles.css";
import {homeUI,divContent} from "./home-page.js";
import { contactUI} from "./contact.js";
import { menuUI } from "./menue.js";

homeUI()
switchTab()

function switchTab() {
    let homePage = document.querySelector(".homePage");
    let contact = document.querySelector(".contact");
    let menu = document.querySelector(".menu")

    homePage.addEventListener("click",() => {
        divContent.textContent = "";
        homeUI()
    })

    contact.addEventListener("click",() => {
        divContent.textContent = "";
        contactUI()
    })

    menu.addEventListener("click",() => {
        divContent.textContent = "";
        menuUI()
    })
}

