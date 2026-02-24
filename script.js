// ===============================
// Task Class
// ===============================
class Task {
    constructor(id, name, description, assignedTo, dueDate, status) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.assignedTo = assignedTo;
        this.dueDate = dueDate;
        this.status = status;
    }
}

// ===============================
// TaskManager Class
// ===============================
class TaskManager {
    constructor() {
        this.tasks = [];      // Store tasks
        this.currentId = 1;   // Unique ID counter
    }

    // Generate Unique ID
    generateUniqueId() {
        return this.currentId++;
    }

    // Add Task
    addTask(name, description, assignedTo, dueDate, status) {

        const id = this.generateUniqueId();

        const newTask = new Task(
            id,
            name,
            description,
            assignedTo,
            dueDate,
            status
        );

        this.tasks.push(newTask);
        this.render();
    }

    // Delete Task Using ID
    deleteTask(taskId) {
        this.tasks = this.tasks.filter(task => task.id !== taskId);
        this.render();
    }

    // Render Tasks
    render() {
        const container = document.getElementById("tasksList");
        container.innerHTML = "";

        this.tasks.forEach(task => {

            const card = document.createElement("div");
            card.className = "task-card";

            card.innerHTML = `
                <h3>${task.name}</h3>
                <p><strong>Description:</strong> ${task.description}</p>
                <p><strong>Assigned To:</strong> ${task.assignedTo}</p>
                <p><strong>Due Date:</strong> ${task.dueDate}</p>
                <p><strong>Status:</strong> ${task.status}</p>
                <button class="delete-btn" data-id="${task.id}">
                    Delete
                </button>
            `;

            container.appendChild(card);
        });

        // Attach delete event
        document.querySelectorAll(".delete-btn").forEach(button => {
            button.addEventListener("click", (event) => {
                const id = parseInt(event.target.getAttribute("data-id"));
                this.deleteTask(id);
            });
        });
    }
}

// Initialize TaskManager
const taskManager = new TaskManager();

// Add Task Button Event
document.getElementById("addTaskBtn").addEventListener("click", function () {

    const name = document.getElementById("name").value.trim();
    const description = document.getElementById("description").value.trim();
    const assignedTo = document.getElementById("assignedTo").value.trim();
    const dueDate = document.getElementById("dueDate").value;
    const status = document.getElementById("status").value;

    if (name === "" || description === "" || assignedTo === "" || dueDate === "") {
        alert("Please fill all fields!");
        return;
    }

    taskManager.addTask(name, description, assignedTo, dueDate, status);

    // Clear form
    document.getElementById("name").value = "";
    document.getElementById("description").value = "";
    document.getElementById("assignedTo").value = "";
    document.getElementById("dueDate").value = "";
});