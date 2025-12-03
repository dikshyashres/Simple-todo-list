let tasks = [];

function showTasks() {
  let list = document.getElementById("list");
  list.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    let li = document.createElement("li");
    li.textContent = tasks[i];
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
