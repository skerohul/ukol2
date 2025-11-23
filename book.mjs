class Book {
    constructor(title, pages, copies) {
        this.title = title;
        this.pages = pages;
        this.copies = copies;
    }

    describeBook() {
        console.log("Title: " + this.title + ", Pages: " + this.pages + ", Copies: " + this.copies);
    }

    changeCopies(newAmount) {
        this.copies = newAmount;
        console.log("New number of copies for " + this.title + " is " + this.copies);
    }
}

function totalPages() {
    const sum = book1.pages + book2.pages + book3.pages;
    console.log("Total number of pages: " + sum);
}

const book1 = new Book("Harry Potter", 320, 5);
const book2 = new Book("Hobit", 280, 3);
const book3 = new Book("1984", 260, 4);

book1.describeBook();

book2.changeCopies(6);

totalPages();