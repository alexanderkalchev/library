const myLibrary = [];
const book_container = document.querySelector(".book-container");

function Book(name, author, read){
    this.id = crypto.randomUUID();
    this.name = name;
    this.author = author;
    this.read = read;
}

function addBookToLibrary(name, author, read){
    myLibrary.push(new Book(name, author, read));
}  

function displayBooks(){
    for (const book of myLibrary) {
        const div = document.createElement("div");
        div.classList.add("book");
        const left = document.createElement("div");
        const right = document.createElement("div");
        left.classList.add("left");
        right.classList.add("right");
        const h2 = document.createElement("h2");
        const p = document.createElement("p");
        h2.innerText = book.name;
        p.innerText = book.author;
        const button_delete = document.createElement("button");
        const button_read = document.createElement("button");
        button_delete.classList.add("button");
        button_read.classList.add("button");
        button_delete.innerText = "Delete"
        button_read.innerText = "Read"

        left.appendChild(h2);
        left.appendChild(p);
        right.appendChild(button_delete);
        right.appendChild(button_read);
        div.appendChild(left);
        div.appendChild(right);

        book_container.appendChild(div);
    }
}

addBookToLibrary("Book1", "test", false);
addBookToLibrary("Book2", "test", false);

displayBooks();