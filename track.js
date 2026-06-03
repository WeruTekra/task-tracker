console.log("Hey Wambui")

// create variables for the ids
const input = document.querySelector("#task-input");
const addBtn = document.querySelector("#add-btn");
const taskList = document.querySelector("#task-list");

const totalDisplay = document.querySelector("#total");
const completedDisplay = document.querySelector("#completed");


let totalTasks = 0;
let completedTasks = 0;



// Create the addTask Function
// function addTask () {
//     const taskText = input.value;

//     if (taskText === "") return;

//     const li = document.createElement("li");
//     li.textContent = taskText;

//     taskList.appendChild(li);

//     totalTasks++;
//     totalDisplay.textContent = totalTasks;

//     input.value = "";

// }


// addBtn.addEventListener("click", addTask);

// // Function to addTask
// function addTask () {
    
//     const taskText = input.value;

//     if (taskText === "") return;

//     const li = document.createElement("button");
//     li.textContent = taskText;


//     // Delete button
//     const deleteBtn = document.createElement("button");
//     deleteBtn.textContent = "Delete";

//     deleteBtn.addEventListener("click", () => {
//         li.remove();
//         totalTasks--;
//         totalDisplay.textContent = totalTasks;
//     });


//     // Completed Task
//     const completeBtn = document.createElement("button");
//     completeBtn.textContent = "Complete";

//     completeBtn.addEventListener("click", () => {
//         li.style.textDecoration = "line-through";
//         completedTasks++;
//         completedDisplay.textContent = completedTasks;
//     });

//     li.appendChild(deleteBtn);
//     li.appendChild(completeBtn);

//     taskList.appendChild(li);

//     totalTasks++;
//     totalDispaly.textContent = totalTasks;

//     input.value = "";

// }


// Function to addTask 
function addTask () {

    const taskText = input.value;

    if (taskText === "") return;

    const li = document.createElement("li");
    li.textContent = taskText;


    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
        li.remove();
        totalTasks--;
        totalDisplay.textContent = totalTasks;
    });


    // Completed task 
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";

    completeBtn.addEventListener("click", () => {
        li.style.textDecoration = "line-through";
        completedTasks++;
        completedDisplay.textContent = completedTasks;
    });


    li.appendChild(deleteBtn);
    li.appendChild(completeBtn);
    
    taskList.appendChild(li);

    totalTasks++;
    totalDisplay.textContent = totalTasks;

    input.value = "";
}




