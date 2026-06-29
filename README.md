# Basic API - Notes App

A simple Notes Application built using Node.js and Express.js. This project demonstrates how to create and use REST APIs to add and retrieve notes.

## Features

* Add new notes
* View all saved notes
* Frontend built with HTML, CSS, and JavaScript
* Backend built with Express.js
* Uses GET and POST APIs

## Technologies Used

* Node.js
* Express.js
* HTML
* CSS
* JavaScript

## Project Structure

```
Basic_API/
│
├── server.js
├── package.json
├── package-lock.json
└── public/
    ├── index.html
    ├── script.js
    └── style.css
```

## API Endpoints

### GET /notes

Returns all notes.

### POST /notes

Adds a new note.

Example request body:

```json
{
  "title": "Learn APIs",
  "content": "API is the bridge between client and server"
}
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/BhavyaArdeshana01/Basic_API.git
```

2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
node server.js
```

4. Open the browser and visit:

```
http://localhost:3000
```

## Author

Bhavya Ardeshana
