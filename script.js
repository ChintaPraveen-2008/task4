let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {

    const taskInput = document.getElementById("taskInput");
    const taskDate = document.getElementById("taskDate");
    const taskTime = document.getElementById("taskTime");

    if (taskInput.value.trim() === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: taskInput.value,
        date: taskDate.value,
        time: taskTime.value,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
}

function renderTasks() {

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `
            <div class="task-info">
                <h3>${task.text}</h3>
                <p>Date: ${task.date || "Not Set"}</p>
                <p>Time: ${task.time || "Not Set"}</p>
            </div>

            <div class="task-buttons">
                <button class="complete-btn" onclick="toggleComplete(${index})">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button class="edit-btn" onclick="editTask(${index})">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function toggleComplete(index){
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function editTask(index){

    const newTask = prompt("Edit Task", tasks[index].text);

    if(newTask !== null && newTask.trim() !== ""){
        tasks[index].text = newTask;
        saveTasks();
        renderTasks();
    }
}

function deleteTask(index){

    if(confirm("Delete this task?")){
        tasks.splice(index,1);
        saveTasks();
        renderTasks();
    }
}

renderTasks();