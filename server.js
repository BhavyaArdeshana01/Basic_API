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

// DELETE API
app.delete("/notes/:id", (req, res) => {
    const id = parseInt(req.params.id);

    notes = notes.filter(note => note.id !== id);

    res.json({
        message: "Note deleted successfully"
    });
});

// UPDATE API
app.put("/notes/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const note = notes.find(note => note.id === id);

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    note.title = req.body.title;
    note.content = req.body.content;

    res.json(note);
});

app.put("/notes/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const note = notes.find(note => note.id === id);

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    note.title = req.body.title;
    note.content = req.body.content;

    res.json(note);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
