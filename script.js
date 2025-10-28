// let myInput = document.querySelector("#inputValue");
// let myBtn = document.querySelector(".btn");
// let myUl = document.querySelector("ol");
// let closeBtn = document.querySelector(".close-btn");
// let mylist = document.querySelector("#myList");
// myBtn.addEventListener("click", () => {
//   let value = myInput.value;
//   myInput.value = "";
//   const data = document.createElement("li");
//   data.textContent = value;
//   data.style.paddingBottom = "10px";
//   myUl.appendChild(data);
//   saveData();
// });

// mylist.addEventListener("click", () => {
//   mylist.firstElementChild.classList.toggle("checked");
// });

// function saveData() {
//   localStorage.setItem("Data", mylist.innerHTML);
// }

// function showData() {
//   mylist.innerHTML = localStorage.getItem("Data");
// }

// showData();

// addBtn.addEventListener("click", () => {
//   if (input.value === "") {
//     alert("Please enter your task");
//   } else {
//     let data = document.createElement("li");
//     data.innerHTML = input.value;
//     input.value = "";
//     list.appendChild(data);
//     addTask();
//   }
// });

// list.addEventListener("click", (e) => {
//   e.target.classList.toggle("taskCompleted");
//   addTask();
// });

// list.addEventListener("click", (e) => {
//   if (e.target.tagName === "LI") {
//     if (e.target.classList.contains("taskCompleted")) {
//       e.target.remove();
//     } else {
//       e.target.classList.add("taskCompleted");
//     }
//     addTask();
//   }
// });

// function addTask() {
//   localStorage.setItem("Data", list.innerHTML);
// }

// function showTask() {
//   list.innerHTML = localStorage.getItem("Data");
// }

// showTask();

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
