function menuUI() {

    const divContent = document.querySelector("#content");

    let headLine = document.createElement("h1");
    headLine.innerText = "Menu";

    let unorderedList = document.createElement("ul");
    let menuItem = ["Burger \n","Sandwich \n","Pizza \n","Momos \n","Milk Shake \n","Ice Cream \n","Noodles \n","Pancakes \n","French Fries \n","Pasta \n","Sweet Corn \n","Popcorn \n"];

    menuItem.forEach((item) => {
        let createList = document.createElement("li");
        createList.innerText = item;

        unorderedList.append(createList)
    })

    divContent.append(headLine,unorderedList);
}

export {menuUI};