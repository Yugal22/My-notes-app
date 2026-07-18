let notesContainer = document.querySelector('.notes-container');
let addNoteButton = document.querySelector('.btn');
let notes = document.querySelectorAll('.inputbox');

function showNotes() {
    notesContainer.innerHTML = localStorage.getItem("notes");
}

showNotes();


function updateStorage() {
    localStorage.setItem('notes', notesContainer.innerHTML);
}
addNoteButton.addEventListener('click',() => {
    let inputBox = document.createElement('p');
    let img = document.createElement("img");
    inputBox.className = 'inputbox';
    inputBox.setAttribute('contenteditable', 'true');
    img.src = "https://th.bing.com/th/id/OIP.iR8xRX_MXI9p0XHIMSgvmgHaIA?w=155&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3";
    notesContainer.appendChild(inputBox).appendChild(img);


})

notesContainer.addEventListener('click', (e) => {
    if(e.target.tagName === 'IMG') {
        e.target.parentElement.remove();
        updateStorage();
    }
    else if(e.target.tagName === 'P') {
        notes = document.querySelectorAll('.inputbox');
        notes.forEach( nt => {
            nt.onkeyup = function() {
                updateStorage();
            }
        })
    }
})