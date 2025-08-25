
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-content").forEach(sec => sec.classList.add("hidden"));
    document.getElementById(btn.dataset.tab).classList.remove("hidden");
  });
});


function addAnime(level) {
  const input = document.getElementById(level + "Input");
  const list = document.getElementById(level + "List");
  
  if (input.value.trim() !== "") {
    const li = document.createElement("li");

    
    const imgURL = prompt("Enter image URL for " + input.value);
    if (imgURL) {
      const img = document.createElement("img");
      img.src = imgURL;
      img.alt = input.value;
      img.width = 50;
      li.appendChild(img);
    }

    li.appendChild(document.createTextNode(" " + input.value + " "));
    
    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.onclick = () => li.remove();
    li.appendChild(delBtn);
    
    list.appendChild(li);
    input.value = "";
  }
}

// Notes
const noteInput = document.getElementById("noteInput");
const saveNoteBtn = document.getElementById("saveNoteBtn");
const noteList = document.getElementById("noteList");

saveNoteBtn.addEventListener("click", () => {
  if (noteInput.value.trim() !== "") {
    const li = document.createElement("li");
    li.textContent = noteInput.value;
    noteList.appendChild(li);
    noteInput.value = "";
  }
});

// Contact Form
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thanks for contacting me! 🖤");
});
