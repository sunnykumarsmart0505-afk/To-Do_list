const API_URL = "http://localhost:5000/tasks";

async function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("⚠️ Please enter a task!");
    return;
  }

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: taskText })
  });
  const task = await res.json();
  alert("✅ Task added successfully!");
  loadTasks();
}

async function loadTasks() {
  const res = await fetch(API_URL);
  const tasks = await res.json();

  pendingList.innerHTML = "";
  completedList.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task.text;

    if (task.status === "completed") {
      li.classList.add("completed");
      completedList.appendChild(li);
    } else {
      const btnDiv = document.createElement("div");
      btnDiv.classList.add("task-buttons");

      const completeBtn = document.createElement("button");
      completeBtn.textContent = "Complete";
      completeBtn.onclick = () => completeTask(task._id);

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.onclick = () => deleteTask(task._id);

      btnDiv.appendChild(completeBtn);
      btnDiv.appendChild(deleteBtn);
      li.appendChild(btnDiv);

      pendingList.appendChild(li);
    }
  });
}

async function completeTask(id) {
  await fetch(`${API_URL}/${id}`, { method: "PUT" });
  alert("🎉 Task marked as completed!");
  loadTasks();
}

async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  alert("🗑️ Task deleted!");
  loadTasks();
}

// Load tasks on page start
loadTasks();
