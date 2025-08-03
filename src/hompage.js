import "./style.css";

// header build
const header = document.querySelector("header");
const bicon = document.createElement("div");
const nav = document.querySelector("nav");
const tel = document.createElement("div");
const bispan = document.createElement("span");
const telspan = document.createElement("span");

bicon.classList.add("bicon");
tel.classList.add("tel");
bispan.classList.add("bispan");
telspan.classList.add("telspan");
header.appendChild(bicon);
header.appendChild(nav, bicon);
header.appendChild(tel);
bicon.appendChild(bispan);
tel.appendChild(telspan);

bispan.textContent = "Brekkie time"
telspan.textContent = "Brekkie call"


// content build

function buildFoundation() {
    const content = document.querySelector("#content");
    const bexp = document.createElement("div");
    const rvbox = document.createElement("div");
    const qbox = document.createElement("div");

    bexp.classList.add("bexp");
    rvbox.classList.add("rvbox");
    qbox.classList.add("qbox");

    content.appendChild(bexp);
    content.appendChild(rvbox);
    content.appendChild(qbox);

    return { content, bexp, rvbox, qbox };
}

const foundation = buildFoundation(); 

function buildBrand(object, number, brandpr) {
    const broot = object.bexp;

    const bExp = document.createElement("div");
    broot.appendChild(bExp);

    const bimg = document.createElement("div");
    bExp.appendChild(bimg);

    const bp = document.createElement("p");
    bExp.appendChild(bp);

    bExp.classList.add("bExp"+number);
    bimg.classList.add("bimg"+number);
    bp.textContent = brandpr;
}

buildBrand(foundation, 1, "Freshily made Pancakes and Eggs");
buildBrand(foundation, 2, "Sweet Hollandaise with Crunch Fries and Tots");
buildBrand(foundation, 3, "Sparkling Lemonade or Mimosa for treating yo self!")

function buildReview(object, number, review) {
    const rvroot = object.rvbox; 

    const rv = document.createElement("div");
    rvroot.appendChild(rv);
    rv.classList.add(`rv${number}`);

    const rvdiv = document.createElement("div");
    const rvspan = document.createElement("span");
    rv.appendChild(rvdiv);
    rv.appendChild(rvspan);
    rvdiv.classList.add("rvdiv"+number);
    rvspan.classList.add("rvspan"+number);
    
    rvdiv.textContent = review;
    rvspan.textContent = "-Brekkie Customer-"
}

buildReview(foundation, 1, `"This place is quite simply the BEST breakfast I have had ...ever!"`);
buildReview(foundation, 2, `"All of their dishes are prepared fresh and presented by true culinary artists. You won't go wrong (or leave hungry) visiting this place"`);
buildReview(foundation, 3, `"Art. Amazing. Divine. I can't find any words to describe this experience. I will never forget this breakfast"`);

function buildQuality(object, number, quality) {
    const qroot = object.qbox;

    const qdiv = document.createElement("div");
    qdiv.classList.add("qdiv"+number);
    const qp = document.createElement("p");
    qp.classList.add("qp"+number);

    qroot.appendChild(qdiv);
    qdiv.append(qp);

    qp.textContent = quality
}

buildQuality(foundation, 1, "QUALITY");
buildQuality(foundation, 2, "SOUL");
buildQuality(foundation, 3, "AUTHENTICITY");
buildQuality(foundation, 4, "CONSISTENCY");

export { buildFoundation, buildBrand, buildReview, buildQuality };