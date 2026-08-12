📝 To-Do List

A simple and responsive To-Do List web application built using HTML, CSS, and JavaScript.
The app allows users to add tasks, mark tasks as completed, delete tasks, and automatically save tasks in the browser using Local Storage.
</br>
</br>
🚀 Features
</br>
➕ Add new tasks
</br>
✅ Mark tasks as completed
</br>
❌ Delete tasks
</br>
💾 Save tasks using browser localStorage
</br>
🔄 Restore saved tasks when the page is reloaded
</br>
⌨️ Simple and user-friendly interface
</br>
🎨 Custom styling with CSS
</br>
📱 Responsive layout
</br>
🛠️ Technologies Used
</br>
</br>
HTML5 – Structure of the application
</br>
CSS3 – Styling and layout
</br>
JavaScript – Task management and functionality
</br>
Local Storage API – Persistent task storage
</br>
📂 Project Structure
</br>
To-Do-List/
</br>
│
</br>
├── index.html
</br>
├── style.css
</br>
├── script.js
</br>
│
</br>
└── image/
</br>
    ├── checklist.png
    </br>
    ├── undone.png
    </br>
    └── done.png
    </br>
    </br>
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
