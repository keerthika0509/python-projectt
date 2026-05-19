const API = "http://127.0.0.1:8000/tasks";

async function createTask(){

    const title =
    document.getElementById("taskInput").value;

    await fetch(API + "/",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({title})
    });

    loadTasks();
}

async function loadTasks(){

    const response =
    await fetch(API + "/");

    const tasks =
    await response.json();

    const taskList =
    document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const li =
        document.createElement("li");

        li.innerHTML = `
            ${task.title}
            <button onclick="completeTask(${task.id})">
            Done
            </button>

            <button onclick="deleteTask(${task.id})">
            Delete
            </button>
        `;

        taskList.appendChild(li);
    });
}

async function completeTask(id){

    await fetch(API + `/${id}`,{
        method:"PUT"
    });

    loadTasks();
}

async function deleteTask(id){

    await fetch(API + `/${id}`,{
        method:"DELETE"
    });

    loadTasks();
}

loadTasks();