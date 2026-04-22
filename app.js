class Library {
    constructor() {
        this.books = []
    }

    addBooks(books) {
        this.books.push(...books)
    }

    listAllBooks() {
        this.books.forEach((book) => {
            book.printinfo()
        })
    }
}

class Book {
    constructor(name, author, isbn, price) {
        this.name = name
        this.author = author
        this.isbn = isbn
        this.price = price
        this.isReadStatus = false
    }

    printinfo() {
        console.log(`${this.isReadStatus ? "✅" : "❌"} Book Name: ${this.name}, Author: ${this.author}, ISBN: ${this.isbn}, Price: ₹${this.price}, Status: ${this.isReadStatus ? "Read It" : "Not Read It"}`)
    }

    changeReadStatus() {
        this.isReadStatus = !this.isReadStatus
    }
}


let library = new Library()

let book1 = new Book("Eat That Frog", "Brian Tracy", "545432356", 300)
let book2 = new Book("Atomic Habits", "James Clear", "9780735211292", 550)
let book3 = new Book("Rich Dad Poor Dad", "Robert Kiyosaki", "9781612680194", 400)
let book4 = new Book("The Alchemist", "Paulo Coelho", "9780061122415", 350)


library.addBooks([book1, book2, book3, book4])

book2.changeReadStatus()
book4.changeReadStatus()


library.listAllBooks()