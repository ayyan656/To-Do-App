const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const taskComplete = document.getElementsByClassName("taskCompleted");
const clodBtn = document.getElementsByClassName("close-button");

addBtn.addEventListener("click", () => {
  if (input.value === "") {
    alert("Please enter value");
  } else {
    let data = document.createElement("li");
    data.textContent = input.value;
    let closeBtn = document.createElement("span");
    closeBtn.innerHTML = "&#10006;";
    closeBtn.classList.add("close-button");
    data.appendChild(closeBtn);
    list.appendChild(data);
    input.value = "";
  }
});

list.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("taskCompleted");
    addTask();
  } else if (e.target.classList.contains("close-button")) {
    e.target.parentElement.remove();
    addTask();
  }
});

function addTask() {
  localStorage.setItem("Data", list.innerHTML);
}

function showTask() {
  list.innerHTML = localStorage.getItem("Data");
}

showTask();
