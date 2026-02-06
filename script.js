const MSSV = "181A010175";
const STORAGE_KEY = "tasks_" + MSSV;

// Load dữ liệu khi F5
window.onload = loadTasks;

function addTask() {
    const name = document.getElementById("taskName").value.trim();
    const priority = document.getElementById("priority").value;

    if (name === "") return;

    const task = { name, priority };
    renderTask(task);
    saveTask(task);

    document.getElementById("taskName").value = "";
}

function renderTask(task, index) {
    const div = document.createElement("div");
    div.className = "task";

    const span = document.createElement("span");
    span.textContent = task.name;

    // Logic chống AI
    if (task.name.length > 10) {
        const lastDigit = parseInt(MSSV[MSSV.length - 1]);
        span.style.color = (lastDigit % 2 === 0) ? "red" : "blue";
    }

    const btn = document.createElement("button");
    btn.textContent = "X";
    btn.onclick = () => deleteTask(index);

    div.appendChild(span);
    div.appendChild(btn);

    document.getElementById("p" + task.priority).appendChild(div);
}

function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    tasks.push(task);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function deleteTask(index) {
    let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    tasks.splice(index, 1);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    location.reload(); // tải lại để render lại danh sách
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    tasks.forEach((task, index) => renderTask(task, index));
}