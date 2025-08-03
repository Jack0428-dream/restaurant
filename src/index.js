// console.log("Run npx webpack serve");
import "./stylecontact.css";
import { buildFoundation, buildBrand, buildReview, buildQuality } from "./hompage.js";
import { makingboard, makingMenu } from "./menu.js";
import { buildContact } from "./contact.js";

function tabSite() {
    const content = document.querySelector("#content");
    const home = document.querySelector(".home");
    const menu = document.querySelector(".menu");
    const contact = document.querySelector(".contact");

    home.addEventListener("click", () => {
        content.innerHTML = "";
        
        const foundation = buildFoundation();

        buildBrand(foundation, 1, "Freshily made Pancakes and Eggs");
        buildBrand(foundation, 2, "Sweet Hollandaise with Crunch Fries and Tots");
        buildBrand(foundation, 3, "Sparkling Lemonade or Mimosa for treating yo self!");

        buildReview(foundation, 1, `"This place is quite simply the BEST breakfast I have had ...ever!"`);
        buildReview(foundation, 2, `"All of their dishes are prepared fresh and presented by true culinary artists. You won't go wrong (or leave hungry) visiting this place"`);
        buildReview(foundation, 3, `"Art. Amazing. Divine. I can't find any words to describe this experience. I will never forget this breakfast"`);

        buildQuality(foundation, 1, "QUALITY");
        buildQuality(foundation, 2, "SOUL");
        buildQuality(foundation, 3, "AUTHENTICITY");
        buildQuality(foundation, 4, "CONSISTENCY");
    });

    menu.addEventListener("click", () => {
        content.innerHTML = "";

        const mBoard = makingboard();
        makingMenu(mBoard, "America Brekkie : 45$", 1);
        makingMenu(mBoard, "Egg Benedict : 35$", 2);
        makingMenu(mBoard, "Mimosa : 19$", 3);
    });

    contact.addEventListener("click", () => {
        content.innerHTML = "";

        buildContact(1, "Contact Us!", "Call 777) 777-7777");
        buildContact(2, "Don't hesitate to E-mail us!", "Brekkie_time@brekkie.com")
    })    
}

tabSite();