# 📝 Basic API - Notes CRUD App

A simple **Notes CRUD Application** built using **Node.js** and **Express.js**. This project demonstrates the implementation of RESTful APIs to create, read, update, and delete notes. The frontend is built using **HTML, CSS, and JavaScript**, while the backend is powered by **Express.js**.

---

## 🚀 Features

- ➕ Add new notes
- 📖 View all saved notes
- ✏️ Update existing notes
- 🗑️ Delete notes
- 🌐 RESTful API implementation
- 🎨 Responsive frontend using HTML, CSS, and JavaScript
- ⚡ Backend powered by Express.js
- 📦 Uses in-memory storage (no database required)

---

## 🛠️ Technologies Used

- Node.js
- Express.js
- HTML5
- CSS3
- JavaScript (ES6)
- Fetch API

---

## 📂 Project Structure

```text
Basic_API/
│
├── node_modules/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

---

## 📡 API Endpoints

### 1. Get All Notes

**GET** `/notes`

Returns all saved notes.

---

### 2. Add a Note

**POST** `/notes`

#### Request Body

```json
{
  "title": "Learn Express",
  "content": "Build REST APIs using Express.js"
}
```

---

### 3. Update a Note

**PUT** `/notes/:id`

Updates an existing note.

#### Request Body

```json
{
  "title": "Updated Title",
  "content": "Updated Content"
}
```

---

### 4. Delete a Note

**DELETE** `/notes/:id`

Deletes the note with the specified ID.

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/BhavyaArdeshana01/Basic_API.git
```

### 2. Navigate to the project folder

```bash
cd Basic_API
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the server

```bash
node server.js
```

### 5. Open your browser

Visit:

```text
http://localhost:3000
```

---

## 📸 Application Preview

- Add Notes
- View Notes
- Edit Notes
- Delete Notes

*(You can add screenshots of your application here.)*

---

## 📚 Learning Outcomes

This project helped in understanding:

- Express.js fundamentals
- REST API development
- HTTP methods (GET, POST, PUT, DELETE)
- JSON request and response handling
- Fetch API
- Client-server communication
- CRUD operations
- Dynamic DOM manipulation

---

## 🔮 Future Improvements

- Store notes in MongoDB/MySQL
- Add user authentication
- Search and filter notes
- Sort notes by date
- Add timestamps
- Improve UI with Bootstrap or Tailwind CSS

---

## 👨‍💻 Author

**Bhavya Ardeshana**

- GitHub: https://github.com/BhavyaArdeshana01
- LinkedIn: *(Add your LinkedIn profile link here)*

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub!
