const form = document.getElementById("noteForm");
const noteList = document.getElementById("noteList");

// Fetch all notes
async function fetchNotes() {
    const response = await fetch("/notes");
    const notes = await response.json();

    noteList.innerHTML = "";

    notes.forEach(note => {
        noteList.innerHTML += `
            <li>
                <strong>${note.title}</strong><br>
                ${note.content}
                <br><br>

                <button class="edit-btn"
                    onclick="editNote(${note.id}, '${note.title}', '${note.content}')">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteNote(${note.id})">
                    Delete
                </button>
            </li>
        `;
    });
}

// Add new note
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    await fetch("/notes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title,
            content
        })
    });

    form.reset();
    fetchNotes();
});

// Delete note
async function deleteNote(id) {

    const confirmDelete = confirm("Are you sure you want to delete this note?");

    if (!confirmDelete) return;

    await fetch(`/notes/${id}`, {
        method: "DELETE"
    });

    fetchNotes();
}

// Edit note
async function editNote(id, oldTitle, oldContent) {

    const title = prompt("Enter new title:", oldTitle);

    if (title === null) return;

    const content = prompt("Enter new content:", oldContent);

    if (content === null) return;

    await fetch(`/notes/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title,
            content
        })
    });

    fetchNotes();
}

// Load notes when page opens
fetchNotes();
