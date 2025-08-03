const content = document.querySelector("#content");

const h1 = document.createElement("h1");

content.appendChild(h1);

function buildContact(number, phrase1, phrase2) {
    const contactBox = document.createElement("div");
    const contactDiv = document.createElement("div");
    const contactP = document.createElement("p");

    contactBox.classList.add("contact"+number);

    content.appendChild(contactBox);
    contactBox.appendChild(contactP);
    contactBox.appendChild(contactDiv);
    
    contactP.textContent = phrase1;
    contactBox.textContent = phrase2;
}
 
// const contact1 = buildContact(1, "Contact Us!", "Call 777) 777-7777");
// const contact2 = buildContact(2, "Don't hesitate to email us!", "brekkie_time@brekkie.com");

export { buildContact };