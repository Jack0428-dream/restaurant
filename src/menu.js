import "./stylemenu.css";

function makingboard() {
    const content = document.querySelector("#content");
    const board = document.createElement("div");

    const h1 = document.createElement("h1");
    content.appendChild(board);
    board.appendChild(h1);
    h1.classList.add("head");

    h1.textContent = "Brekki Menu";

    return { board };
}

function makingMenu(object, mname, number) {
    const menuboard = object.board;
    const menu = document.createElement("div");
    const img = document.createElement("div");
    const name = document.createElement("p");

    menuboard.appendChild(menu);
    menu.appendChild(img);
    menu.appendChild(name);

    menuboard.classList.add("board")
    img.classList.add("img"+number);
    name.classList.add("name"+number);

    name.textContent = mname;
}

// const menu1 = makingMenu("America Brekki", 1);
// const menu2 = makingMenu("Egg Benedict", 2);
// const menu3 = makingMenu("Mimosa", 3);
export { makingboard, makingMenu };