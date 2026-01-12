let taskBar = document.querySelector("#taskBar");
let taskBtn = document.querySelector("#addTask");
function core() {
  let taskName = taskBar.value;
  if (taskName == "") {
    alert("Enter a task!!");
    return;
  }
  let taskDiv = document.createElement("div");
  let checkBox = document.createElement("input");
  checkBox.type = "checkbox";
  checkBox.id = "checkBox";
  checkBox.classList.add("checkBox");
  let label = document.createElement("label");
  label.htmlFor = "checkBox";
  label.innerHTML = taskName;
  label.classList.add("innerLabel");
  let deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = "delete";
  deleteBtn.classList.add("deleteBtn");
  //   append all these elements one by one to the taskdiv
  taskDiv.appendChild(checkBox);
  taskDiv.appendChild(label);
  taskDiv.appendChild(deleteBtn);
  taskDiv.classList.add("taskDiv");
  //   append this taskDiv to the pending list container
  let pendingList = document.getElementById("pendingList");
  pendingList.appendChild(taskDiv);
  deleteBtn.addEventListener("click", function () {
    taskDiv.remove();
  });
  function addToComplete() {
    labelName = label.htmlFor;
    taskDiv.remove();
    let completedDiv = document.createElement("div");
    let removeBtn = document.createElement("button");
    removeBtn.innerHTML = "remove";
    removeBtn.classList.add("deleteBtn");
    let taskCompleted = document.createElement("label");
    taskCompleted.innerHTML = taskName;
    taskCompleted.classList.add("completedLabel");
    completedDiv.appendChild(taskCompleted);
    completedDiv.appendChild(removeBtn);
    completedDiv.classList.add("completedDiv");
    let completedList = document.getElementById("completedList");
    completedList.appendChild(completedDiv);
    removeBtn.addEventListener("click", function () {
      completedDiv.remove();
    });
  }
  checkBox.addEventListener("click", addToComplete);
  label.addEventListener("click", addToComplete);
  taskBar.value = ""; //once task is added then removes the cuurent text displaying in task bar
}
taskBtn.addEventListener("click", core);
taskBar.addEventListener("keydown", function (event) {
  if (event.key == "Enter") {
    core();
  }
});
