let myLibrary = [];
const book_container = document.querySelector(".book-container");
const add_button = document.querySelector(".add-button");
const name_input = document.querySelector("input#name");
const author_input = document.querySelector("input#author");
const read_input = document.querySelector("input#read");
const not_read_input = document.querySelector("input#not-read");
const dialog = document.querySelector("#my-dialog");
const show_dialog_button = document.querySelector(".show-dialog");

// function Book(name, author, read){
//     this.id = crypto.randomUUID();
//     this.name = name;
//     this.author = author;
//     this.read = read;
// }

class Book{
    constructor(name, author, read){
        this.name = name;
        this.author = author;
        this.read = read;
        this.id = crypto.randomUUID();
    }
}

function addBookToLibrary(name, author, read){
    if(read){
        myLibrary.push(new Book(name, author, read));
    }
    else{
        myLibrary.unshift(new Book(name, author, read));
    }
}  

function displayBooks(){
    book_container.innerHTML = "";
    for (const book of myLibrary) {
        const div = document.createElement("div");
        div.classList.add("book");
        if(book.read) div.classList.add("read");
        div.setAttribute("id", book.id);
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
        button_delete.classList.add("delete-button");
        button_read.classList.add("read-button");
        button_delete.innerText = "Delete";
        button_read.innerText = "Read";
        if(book.read){
            div.classList.add("read")
            button_read.disabled = true;
        };

        left.appendChild(h2);
        left.appendChild(p);
        right.appendChild(button_delete);
        right.appendChild(button_read);
        div.appendChild(left);
        div.appendChild(right);

        book_container.appendChild(div);
    }
}

add_button.addEventListener("click", (e) => {
    author_input.setCustomValidity("");
    if(name_input.validity.valid && author_input.validity.valid && read_input.validity.valid){
        addBookToLibrary(name_input.value, author_input.value, read_input.checked);
        displayBooks();
        name_input.value = "";
        author_input.value = "";
        read_input.checked = false;
        not_read_input.checked = false;
        dialog.close();
    }
    else if(author_input.validity.valueMissing){
        author_input.setCustomValidity("The author name must be filled!");
    }
    author_input.reportValidity();
    e.preventDefault();
});

book_container.addEventListener("click", (e) => {
    if(e.target.classList.contains("delete-button")){
        myLibrary = myLibrary.filter(book => book.id !== e.target.parentElement.parentElement.getAttribute("id"));
        
    }
    else if(e.target.classList.contains("read-button")){
        let index = myLibrary.findIndex(book => book.id === e.target.parentElement.parentElement.getAttribute("id"))
        myLibrary[index].read = true;
        console.log(e.target);
    }
    displayBooks();
});

show_dialog_button.addEventListener("click",(e) => {
    dialog.showModal();
});


//Sample books
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", true);
addBookToLibrary("1984", "George Orwell", true);
addBookToLibrary("The Great Gatsby", "F. Scott Fitzgerald", false);
addBookToLibrary("Atomic Habits", "James Clear", true);
addBookToLibrary("Dune", "Frank Herbert", false);
addBookToLibrary("To Kill a Mockingbird", "Harper Lee", true);
addBookToLibrary("The Silent Patient", "Alex Michaelides", false);
addBookToLibrary("Project Hail Mary", "Andy Weir", true);
addBookToLibrary("Circe", "Madeline Miller", false);
addBookToLibrary("Brave New World", "Aldous Huxley", false);

displayBooks();