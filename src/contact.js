function contactUI() {

    const divContent = document.querySelector('#content');

    let headLine = document.createElement("h1");
    headLine.innerText = "Contact";

    let content = document.createElement("p");
    content.innerText = "Phone.No : +91 6281126623 \n Email : restaurant@gmail.com"

    divContent.append(headLine,content)
}

export {contactUI}