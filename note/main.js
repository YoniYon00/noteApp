const data = [];
const showFormBtn = document.querySelector("#showFormBtn");
const overlay = document.querySelector(".overlay");
const form = document.querySelector(".form");
const addNoteBtn = document.getElementById("addNoteBtn");
const textarea = document.querySelector("textarea");
const notesContainer = document.querySelector(".notes-container");
const input = document.querySelector(".search_input");

showFormBtn.addEventListener("click", () => {
  overlay.classList.add("showOverlay");
  form.style.bottom = "0%";
});

overlay.addEventListener("click", () => {
  overlay.classList.remove("showOverlay");
  form.style.bottom = "-100%";
});

function addNewNote(text) {
  if (text.trim() === "") return;

  const newNote = {
    text: text.trim(),
    createdAt: new Date().toLocaleString(),
    status: "pending",
  };

  data.push(newNote);
  addNotes(data);
  updateButtons(data);
}


addNoteBtn.addEventListener("click", () => {
  const text = textarea.value;
  addNewNote(text);
  textarea.value = "";
  overlay.classList.remove("showOverlay");
  form.style.bottom = "-100%";
});

function addNotes(dataToShow) {
  notesContainer.innerHTML = "";
  dataToShow.forEach((note, index) => {
    const noteHTML = `
      <div class="note note-${note.status}">
        <p>${note.text}</p>
        <div class="note-actions">
          <button class="status-btn" title="Changer le statut">
            ${note.status === "done" ? "✅" : "🕒"}
          </button>
          <button class="delete-btn" title="Supprimer">🗑️</button>
        </div>
        <span>${note.createdAt}</span>
      </div>
    `;
    notesContainer.innerHTML += noteHTML;
  });


  const statusButtons = document.querySelectorAll(".status-btn");
  statusButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      data[index].status =
        data[index].status === "pending" ? "done" : "pending";
      addNotes(data);
      updateButtons(data);
    });
  });

  const deleteButtons = document.querySelectorAll(".delete-btn");
  deleteButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      data.splice(index, 1);
      addNotes(data);
      updateButtons(data);
    });
  });
}


function updateButtons(notes) {
  const allNotesSpan = document.querySelector(".btn.btn-gray span:first-child");
  const doneSpans = document.querySelector(".btn.btn-green span:first-child");
  const pendingSpans = document.querySelector(
    ".btn.btn-yellow span:first-child"
  );

  allNotesSpan.textContent = notes.length;
  doneSpans.textContent = notes.filter((n) => n.status === "done").length;
  pendingSpans.textContent = notes.filter((n) => n.status === "pending").length;
}


input.addEventListener("input", () => {
  const text = input.value;
  const searchedData = data.filter((note) =>
    note.text.toLowerCase().includes(text.toLowerCase())
  );
  addNotes(searchedData);
  updateButtons(data); 
});
