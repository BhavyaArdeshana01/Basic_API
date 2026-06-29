const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

let notes = [];

// GET API
app.get("/notes", (req, res) => {
    res.json(notes);
});

// POST API
app.post("/notes", (req, res) => {
    const note = {
        id: notes.length + 1,
        title: req.body.title,
        content: req.body.content
    };

    notes.push(note);
    res.status(201).json(note);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});