if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js')
    .then(() => console.log('Service Worker registered'));
}

const addNoteBtn = document.getElementById('addNoteBtn');
const noteText = document.getElementById('noteText');
const notesContainer = document.getElementById('notesContainer');
const toggleThemeBtn = document.getElementById('toggleTheme');

// Load saved notes
window.onload = () => {
  const savedNotes = JSON.parse(localStorage.getItem('notes')) || [];
  savedNotes.forEach(text => createNote(text));
};

// Add note
addNoteBtn.addEventListener('click', () => {
  const text = noteText.value.trim();
  if (text) {
    createNote(text);
    saveNotes();
    noteText.value = '';
  }
});

// Create note element
function createNote(text) {
  const note = document.createElement('div');
  note.classList.add('note');

  const noteContent = document.createElement('span');
  noteContent.textContent = text;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', () => {
    note.remove();
    saveNotes();
  });

  note.appendChild(noteContent);
  note.appendChild(deleteBtn);
  notesContainer.appendChild(note);
}

// Save notes to localStorage
function saveNotes() {
  const notes = [];
  document.querySelectorAll('.note span').forEach(note => {
    notes.push(note.textContent);
  });
  localStorage.setItem('notes', JSON.stringify(notes));
}

// Dark mode toggle
toggleThemeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});
