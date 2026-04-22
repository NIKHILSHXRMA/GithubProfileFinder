# 📱 Mobile Shop Management System (JavaScript OOP)

A simple **Mobile Shop Management System** built using **JavaScript (Object-Oriented Programming)**.
This project simulates how a mobile shop manages products, stock, and sales status.

---

## 🚀 Features

* 📦 Add multiple mobiles
* 📱 Display all mobiles
* 🟢 Show Available / 🔴 Sold status
* 📊 Manage stock
* 🧠 Built using OOP concepts

---

## 🛠️ Technologies Used

* JavaScript (ES6)
* OOP Concepts (Classes, Objects, Methods)

---

## 📂 Project Structure

```id="h2x9ps"
📁 Mobile-Shop-Management-System
 ┣ 📄 index.js
 ┗ 📄 README.md
```

---

## ⚙️ How It Works

1. Create a `Shop` instance
2. Create multiple `Mobile` objects
3. Add mobiles to the shop
4. Sell mobiles (reduce stock)
5. Display all mobiles with status

---

## 💻 Example Code

```js id="5p1k2d"
let shop = new Shop()

let m1 = new Mobile("Galaxy S23", "Samsung", 70000, 2)
let m2 = new Mobile("iPhone 14", "Apple", 80000, 1)
let m3 = new Mobile("Nothing Phone 2", "Nothing", 45000, 3)

shop.addmobiles([m1, m2, m3])

m1.sellMobile()
m1.sellMobile()

shop.listallmobiles()
```

---

## 📌 Output

```id="9k3p2s"
🔴 Sold | Samsung Galaxy S23 | ₹70000 | Stock: 0
🟢 Available | Apple iPhone 14 | ₹80000 | Stock: 1
🟢 Available | Nothing Phone 2 | ₹45000 | Stock: 3
```

---

## 🔥 Future Improvements

* 🔍 Search mobile by brand
* ❌ Remove mobile
* 📊 Calculate total stock
* 💰 Calculate total shop value
* 🌐 Add UI using HTML/CSS
* 💾 Store data using Local Storage

---

## 🙌 Author

**Nikhil Sharma**
Aspiring Java Developer & Full Stack Developer

---

## ⭐ Show Your Support

If you like this project, give it a ⭐ on GitHub!
