const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");

const todoList = document.getElementById("todoList");
const completedList = document.getElementById("completedList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", e => {
    if (e.key === "Enter") addTask();
});

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") {
        alert("Task cannot be empty");
        return;
    }

    tasks.push({
        text,
        completed: false
    });

    taskInput.value = "";
    saveAndRender();
}

function renderTasks() {
    todoList.innerHTML = "";
    completedList.innerHTML = "";

    let completedCount = 0;

    tasks.forEach((task, index) => {
        if (task.completed) {
            completedCount++;

            const li = document.createElement("li");
            li.classList.add("completed-task");

            li.innerHTML = `
                <span>${task.text}</span>
                <span onclick="deleteTask(${index})">🗑️</span>
            `;

            completedList.appendChild(li);

        } else {
            const li = document.createElement("li");

            li.innerHTML = `
                <div style="display:flex; gap:8px; align-items:center;">
                    <input type="checkbox" onchange="completeTask(${index})">
                    <span>${task.text}</span>
                </div>
                <div class="actions">
                    <span onclick="editTask(${index})">✏️</span>
                    <span onclick="deleteTask(${index})">🗑️</span>
                </div>
            `;

            todoList.appendChild(li);
        }
    });

    totalTasks.textContent = `Total: ${tasks.length}`;
    completedTasks.textContent = `Completed: ${completedCount}`;
}

function completeTask(index) {
    tasks[index].completed = true;
    saveAndRender();
}

function editTask(index) {
    const updated = prompt("Edit task", tasks[index].text);
    if (updated && updated.trim() !== "") {
        tasks[index].text = updated.trim();
        saveAndRender();
    }
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

renderTasks();
