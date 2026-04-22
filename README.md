# 📚 Library Management System (JavaScript)

A simple **Library Management System** built using **JavaScript (OOP concepts)**.
This project allows you to manage books, track reading status, and display book details.

---

## 🚀 Features

* ➕ Add multiple books
* 📖 Display all books
* 🔄 Change read/unread status
* 🧠 Built using Object-Oriented Programming (Classes)

---

## 🛠️ Technologies Used

* JavaScript (ES6)
* OOP Concepts (Classes, Objects, Methods)

---

## 📂 Project Structure

```
📁 Library-Management-System
 ┣ 📄 index.js
 ┗ 📄 README.md
```

---

## ⚙️ How It Works

1. Create a `Library` instance
2. Create multiple `Book` objects
3. Add books to the library
4. Change reading status (optional)
5. Display all books

---

## 💻 Example Code

```js
let library = new Library()

let book1 = new Book("Eat That Frog", "Brian Tracy", "545432356", 300)
let book2 = new Book("Atomic Habits", "James Clear", "9780735211292", 550)

library.addBooks([book1, book2])

book2.changeReadStatus()

library.listAllBooks()
```

---

## 📌 Output

```
❌ Book Name: Eat That Frog, Author: Brian Tracy, ISBN: 545432356, Price: ₹300, Status: Not Read It
✅ Book Name: Atomic Habits, Author: James Clear, ISBN: 9780735211292, Price: ₹550, Status: Read It
```

---

## 🔥 Future Improvements

* 🔍 Search book by ISBN
* ❌ Remove book
* 📊 Count total books
* 🌐 Add UI using HTML/CSS
* 💾 Store data using Local Storage

---

## 🙌 Author

**Nikhil Sharma**
Aspiring Java Developer & Full Stack Developer

---

## ⭐ Show Your Support

If you like this project, give it a ⭐ on GitHub!
