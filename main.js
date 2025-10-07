const tasks = JSON.parse(localStorage.getItem("tasks")) ?? [];
const taskList = document.querySelector("#task-list");
const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
// Lưu dữ liệu vào localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
// Kiểm tra trùng lặp tên
function isDuplicateTask(newTitle, excludeIndex = -1) {
  const isDuplicate = tasks.some(
    (task, index) =>
      task.title.toLowerCase() === newTitle.toLowerCase() &&
      excludeIndex !== index
  );
  return isDuplicate;
}
// Sử lý các hành động của nút bấm
function handleTaskActions(e) {
  const taskItem = e.target.closest(".task-item");
  if (!taskItem) return;
  const taskIndex = +taskItem.getAttribute("data-index");
  const task = tasks[taskIndex];

  // Sử lý khi bấm nút edit
  if (e.target.closest(".edit")) {
    let newTitle = prompt("Edit the task and press Enter to save", task.title);
    // Trường hợp nhấn huỷ
    if (newTitle === null) return;

    // Trường hợp không nhập gì hoặc chỉ nhập khoảng trắng
    newTitle = newTitle.trim();
    if (!newTitle) {
      alert("You must enter a task name!");
      return;
    }

    // Kiểm tra thêm mới có trùng với dữ liệu đã có hay không
    if (isDuplicateTask(newTitle, taskIndex)) {
      alert(`You have already added Task A. "${newTitle}" `);
      return;
    }

    task.title = newTitle;
    renderTasks();
    saveTasks();
    return;
  }
  // Sử lý khi bấm nút done
  if (e.target.closest(".done")) {
    task.completed = !task.completed;
    renderTasks();
    saveTasks();
    return;
  }

  // Sử lý khi bấm nút delete
  if (e.target.closest(".delete")) {
    if (confirm(`Do you really want to remove Task"${task.title}" ?`)) {
      tasks.splice(taskIndex, 1);
      renderTasks();
      saveTasks();
    }
    return;
  }
}
// Hạn chế XSS
function escapeHTML(html) {
  const div = document.createElement("div");
  div.innerText = html;
  return div.innerHTML;
}
// Lắng Nghe sự kiện khi submit
function addTask(e) {
  e.preventDefault();
  const value = todoInput.value.trim();
  if (!value) {
    return alert("Hãy nhập công việc");
  }
  // Kiểm tra trùng lặp tên
  if (isDuplicateTask(value)) {
    alert(`Công việc "${value}" đã được thêm vào trước đó`);
    return;
  }

  //   Thêm công việc mới vào list
  tasks.push({
    title: value,
    completed: false,
  });

  renderTasks();
  saveTasks();
  todoInput.value = "";
}
// Chạy code
function renderTasks() {
  if (!tasks.length) {
    taskList.innerHTML =
      '<li class = "empty-message">No tasks yet. Add one to get started!</li>';
    return;
  }
  const html = tasks
    .map(
      (task, index) => ` <li class="task-item ${
        task.completed ? "completed" : ""
      } "data-index = ${index}>
        <span class="task-title">${escapeHTML(task.title)}</span>
        <div class="task-action">
          <button class="task-btn edit">Edit</button>
          <button class="task-btn done">${
            task.completed ? `Completed` : `Incomplete`
          }</button>
          <button class="task-btn delete">Delete</button>
        </div>
      </li>`
    )
    .join("");

  taskList.innerHTML = html;
}
todoForm.addEventListener("submit", addTask);
taskList.addEventListener("click", handleTaskActions);
renderTasks();
