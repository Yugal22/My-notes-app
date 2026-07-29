const notesContainer = document.getElementById('notesContainer');
const addNoteBtn = document.getElementById('addNoteBtn');

// Load notes from localStorage on page load
function loadNotes() {
    const savedNotes = JSON.parse(localStorage.getItem('myNotes')) || [];
    
    if (savedNotes.length === 0) {
        showEmptyState();
        return;
    }

    savedNotes.forEach(note => {
        createNoteCard(note.title, note.content, note.id);
    });
}

// Save all notes to localStorage
function saveNotes() {
    const noteCards = document.querySelectorAll('.note-card');
    const notes = [];

    noteCards.forEach(card => {
        const title = card.querySelector('.note-title').value;
        const content = card.querySelector('.note-content').innerText;
        const id = card.dataset.id;
        notes.push({ id, title, content });
    });

    localStorage.setItem('myNotes', JSON.stringify(notes));

    // Remove empty state if notes exist
    const emptyState = document.querySelector('.empty-state');
    if (emptyState) emptyState.remove();
}

// Show empty state message
function showEmptyState() {
    const existing = document.querySelector('.empty-state');
    if (!existing) {
        const empty = document.createElement('p');
        empty.className = 'empty-state';
        empty.textContent = '📭 No notes yet. Click + Create Note to get started!';
        notesContainer.appendChild(empty);
    }
}

// Create a note card
function createNoteCard(title = '', content = '', id = Date.now()) {
    // Remove empty state
    const emptyState = document.querySelector('.empty-state');
    if (emptyState) emptyState.remove();

    // Create card
    const card = document.createElement('div');
    card.className = 'note-card';
    card.dataset.id = id;

    // Title input
    const titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.className = 'note-title';
    titleInput.placeholder = 'Note Title...';
    titleInput.value = title;

    // Content area
    const contentDiv = document.createElement('div');
    contentDiv.className = 'note-content';
    contentDiv.setAttribute('contenteditable', 'true');
    contentDiv.innerText = content;

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '🗑️';
    deleteBtn.title = 'Delete Note';

    // Event listeners
    titleInput.addEventListener('keyup', saveNotes);
    contentDiv.addEventListener('keyup', saveNotes);

    deleteBtn.addEventListener('click', () => {
        card.remove();
        saveNotes();
        // Show empty state if no notes left
        if (document.querySelectorAll('.note-card').length === 0) {
            showEmptyState();
        }
    });

    // Assemble card
    card.appendChild(titleInput);
    card.appendChild(contentDiv);
    card.appendChild(deleteBtn);
    notesContainer.appendChild(card);
}

// Add note button
addNoteBtn.addEventListener('click', () => {
    createNoteCard();
    saveNotes();
});

// Load on start
loadNotes();
