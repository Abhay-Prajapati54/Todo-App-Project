📝 To-Do List

A simple and responsive To-Do List web application built using HTML, CSS, and JavaScript.
The app allows users to add tasks, mark tasks as completed, delete tasks, and automatically save tasks in the browser using Local Storage.

🚀 Features
➕ Add new tasks
✅ Mark tasks as completed
❌ Delete tasks
💾 Save tasks using browser localStorage
🔄 Restore saved tasks when the page is reloaded
⌨️ Simple and user-friendly interface
🎨 Custom styling with CSS
📱 Responsive layout
🛠️ Technologies Used
HTML5 – Structure of the application
CSS3 – Styling and layout
JavaScript – Task management and functionality
Local Storage API – Persistent task storage
📂 Project Structure
To-Do-List/
│
├── index.html
├── style.css
├── script.js
│
└── image/
    ├── checklist.png
    ├── undone.png
    └── done.png
⚙️ How It Works
1. Add a Task

Enter a task in the input field and click Add Task.

The JavaScript creates a new <li> element and adds it to the task list.

2. Complete a Task

Click on a task to mark it as completed.

The checked class is added or removed using JavaScript, which changes the task's appearance and icon.

3. Delete a Task

Click the × button next to a task to remove it from the list.

4. Save Tasks

Tasks are stored in the browser's Local Storage using:

localStorage.setItem("Task", task.innerHTML);

When the page loads, the saved tasks are retrieved and displayed again.
