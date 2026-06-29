const form = document.getElementById("noteForm");
const noteList = document.getElementById("noteList");

async function fetchNotes() {
    const response = await fetch("/notes");
    const notes = await response.json();

    noteList.innerHTML = "";

    notes.forEach(note => {
        noteList.innerHTML += `
            <li>
                <strong>${note.title}</strong><br>
                ${note.content}
            </li>
        `;
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    await fetch("/notes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title, content })
    });

    form.reset();
    fetchNotes();
});

fetchNotes();