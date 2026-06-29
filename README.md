# 🚀 GitHub Repo Finder

A simple and interactive web application that helps users discover popular GitHub repositories based on programming languages.

Users can select a language, and the application fetches a random trending repository using the GitHub Search API.

---

## 📸 Preview

![alt text](image.png)
---

## ✨ Features

* 🎯 Search repositories by programming language.
* 🎲 Displays a random repository from the top results.
* ⭐ Shows repository stars.
* 🍴 Displays forks count.
* 🚨 Shows open issues count.
* 🔗 Explore button to visit the repository.
* ⚡ Real-time updates on language selection.
* 📱 Responsive card-based UI.

---

## 🛠️ Built With

* HTML5
* CSS3
* JavaScript (ES6)
* GitHub REST API

---

## 📂 Project Structure

```text
GitHub-Repo-Finder/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## 📡 API Used

```text
https://api.github.com/search/repositories
```

Example request:

```text
https://api.github.com/search/repositories?q=language:javascript&sort=stars&order=desc&per_page=20
```

---

## 🚀 How It Works

1. Select a programming language.
2. The app fetches the top repositories from GitHub.
3. A random repository is selected.
4. Repository information is displayed:

   * Repository name
   * Description
   * Stars
   * Forks
   * Open issues
5. Click **Explore** to visit the repository.

---

## 🌐 Supported Languages

* JavaScript
* Python
* Java
* C++
* Ruby

---

## 📷 Repository Information Displayed

* Repository Name
* Description
* Stars ⭐
* Forks 🍴
* Open Issues 🚨
* Repository Link 🔗

---

## 💻 Installation

Clone the repository:

```bash
git clone https://github.com/your-username/github-repo-finder.git
```

Move into the project folder:

```bash
cd github-repo-finder
```

Open `index.html` in your browser.

---

## 🔮 Future Improvements

* Add repository owner avatar.
* Add dark mode.
* Add loading animation.
* Add multiple repository cards.
* Add search by repository name.
* Add favorites/bookmarks.
* Add repository topics and tags.

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository.
2. Create your feature branch.
3. Commit your changes.
4. Push to the branch.
5. Open a Pull Request.

---

## 👨‍💻 Author

Developed by Pavitr Ashlia

If you like this project, consider giving it a ⭐ on GitHub.


[text](https://roadmap.sh/projects/github-random-repo)