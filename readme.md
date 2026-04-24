# 🔍 GitHub Profile Finder

A clean and modern web application that allows users to search for any GitHub profile and view detailed information instantly.

---

## 🚀 Features

* 🔎 Search any GitHub username
* 👤 Display user profile details:

  * Avatar
  * Name & Username
  * Bio

  * Public Repositories
  * Followers
  * Following
* 🔗 Direct link to GitHub profile
* ⚡ Fast and responsive UI
* ❌ Error handling for invalid users
* ⌨️ Enter key support for quick search

---

## 🛠️ Tech Stack

* **HTML5**
* **Tailwind CSS**
* **JavaScript (Vanilla JS)**
* **GitHub REST API**

---

## 📸 Preview

> Search a username and instantly get their GitHub profile details in a clean card layout.

---

## ⚙️ How It Works

1. User enters a GitHub username
2. App sends a request to GitHub API:

   ```
   https://api.github.com/users/{username}
   ```
3. Receives JSON data
4. Dynamically updates UI with user details

---

## 🧪 Example API Usage

```js
fetch(`https://api.github.com/users/USERNAME`)
  .then(res => res.json())
  .then(data => console.log(data))
```

---

## ❗ Error Handling

* Shows error message if:

  * Username is empty
  * User not found
  * API request fails

---

## 📂 Project Structure

```
📁 GitHub-Finder
 ├── index.html
 ├── style (Tailwind CDN)
 └── script.js
```

---

## ⚠️ Limitations

* GitHub API rate limit:

  * 60 requests/hour (unauthenticated)
* No backend (API key not used)

---

## 🔮 Future Improvements

* 📁 Show user repositories
* 🌙 Dark/Light mode toggle
* 🕓 Search history
* ⭐ Favorite profiles
* 📱 Fully responsive improvements

---

## 🧑‍💻 Author

**Nikhil Sharma**

* BCA Student
* Aspiring Full Stack Developer

---

## ⭐ Conclusion

This project demonstrates:

* API integration
* DOM manipulation
* Async JavaScript (Promises)
* Clean UI design with Tailwind CSS

---

> 💡 A great beginner-friendly project to understand real-world API usage and frontend development.
