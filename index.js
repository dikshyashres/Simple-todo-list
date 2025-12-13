let tasks = [];

function showTasks() {
  let list = document.getElementById("list");
  list.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = tasks[i];
    li.appendChild(span);

    //edit button
    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.style.marginLeft = "10px";
    editBtn.addEventListener("click", function () {
      let newText = prompt("Edit task:", tasks[i]);
      if (newText !== null && newText.trim() !== "") {
        tasks[i] = newText; // update text
        showTasks(); // refresh list
      }
    });
    li.appendChild(editBtn);

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.style.marginLeft = "5px";
    deleteBtn.addEventListener("click", function () {
      tasks.splice(i, 1); // remove item
      showTasks(); // refresh list
    });
    li.appendChild(deleteBtn);

    list.appendChild(li);
  }
}

document.getElementById("addBtn").addEventListener("click", function () {
  let text = document.getElementById("itemInput").value;

  if (text.trim() === "") return;

  tasks.push(text);
  document.getElementById("itemInput").value = "";
  showTasks();
});
