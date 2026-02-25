document.addEventListener("DOMContentLoaded", function () {

    const taskInput = document.getElementById("taskInput");
    const addTaskBtn = document.getElementById("addTaskBtn");
    const taskList = document.getElementById("taskList");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const taskCount = document.getElementById("taskCount");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let currentFilter = "all";

    // Save to localStorage
    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    // Render Tasks
    function renderTasks() {
        taskList.innerHTML = "";

        let filteredTasks = tasks.filter(task => {
            if (currentFilter === "completed") return task.completed;
            if (currentFilter === "pending") return !task.completed;
            return true;
        });

        filteredTasks.forEach((task, index) => {

            const li = document.createElement("li");
            if (task.completed) li.classList.add("completed");

            li.innerHTML = `
                <div style="display:flex; align-items:center; gap:10px;">
                    <input type="checkbox" class="complete-checkbox" ${task.completed ? "checked" : ""}>
                    <span class="task-text">${task.text}</span>
                </div>
                <div class="task-actions">
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn">Delete</button>
                </div>
            `;

            // Checkbox Complete Toggle
            li.querySelector(".complete-checkbox").addEventListener("change", (e) => {
                task.completed = e.target.checked;
                saveTasks();
                renderTasks();
            });

            // Delete Task
            li.querySelector(".delete-btn").addEventListener("click", () => {
                tasks.splice(index, 1);
                saveTasks();
                renderTasks();
            });

            // Edit Task
            li.querySelector(".edit-btn").addEventListener("click", () => {
                const newText = prompt("Edit task:", task.text);
                if (newText && newText.trim() !== "") {
                    task.text = newText.trim();
                    saveTasks();
                    renderTasks();
                }
            });

            taskList.appendChild(li);
        });

        taskCount.textContent = tasks.length;
    }

    // Add Task
    addTaskBtn.addEventListener("click", function () {
        const text = taskInput.value.trim();
        if (text === "") return;

        tasks.push({
            text: text,
            completed: false
        });

        taskInput.value = "";
        saveTasks();
        renderTasks();
    });

    // Filter Buttons
    filterButtons.forEach(button => {
        button.addEventListener("click", function () {
            document.querySelector(".filter-btn.active").classList.remove("active");
            button.classList.add("active");
            currentFilter = button.dataset.filter;
            renderTasks();
        });
    });

    renderTasks();
});
