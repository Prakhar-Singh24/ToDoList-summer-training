const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {

    if (taskInput.value.trim() === "") {
        alert("Please enter a task.");
        return;
    }

    if (priority.value === "") {
        alert("Please select a priority.");
        return;
    }

    const li = document.createElement("li");
    li.className = "task";

    li.innerHTML = `
    <div class="task-info">
        <small class="priority-text">
            Priority: ${priority.value}
        </small>

        <span class="task-text">
            ${taskInput.value}
        </span>
    </div>

    <button class="complete-btn">Complete</button>

    <button class="delete-btn">Delete</button>
`;

    taskList.appendChild(li);

    const priorityText = li.querySelector(".priority-text");

    if (priority.value === "High") {
        priorityText.style.color = "red";
    }
    else if (priority.value === "Medium") {
        priorityText.style.color = "orange";
    }
    else {
        priorityText.style.color = "green";
    }


    // Complete Button
    const completeBtn = li.querySelector(".complete-btn");

    completeBtn.addEventListener("click", function () {

        li.classList.toggle("completed");

        if (completeBtn.textContent === "Complete") {
            completeBtn.textContent = "Undo";
        } else {
            completeBtn.textContent = "Complete";
        }

    });


    // Delete Button
    const deleteBtn = li.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", function () {

        const taskName = li.querySelector(".task-text").textContent;

        let choice = confirm(`Delete "${taskName}" ?`);

        if (choice) {
            li.remove();
        }

    });

    taskInput.value = "";
    priority.value = "";

}

taskInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        addTask();
    }

});