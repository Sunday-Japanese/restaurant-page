import srcImage from "../restaurant.jpg";
let divContent = document.querySelector("#content");

function homeUI() {
    let createImage = document.createElement("img");
    createImage.src = srcImage

    let headLine = document.createElement("h1");
    let para = document.createElement("p");

    headLine.innerText = "Everest 8895"
    para.innerText = "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam unde maiores odio aspernatur harum sint. Sunt, laborum necessitatibus, cum aspernatur impedit obcaecati alias dolorem veritatis at earum debitis, expedita soluta!";

    divContent.append(headLine,para,createImage)
};

export {homeUI,divContent};


