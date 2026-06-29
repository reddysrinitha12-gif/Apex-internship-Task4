const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask() {

const text = taskInput.value.trim();

if(text === ""){
alert("Please enter a task");
return;
}

tasks.push({
text:text,
completed:false
});

taskInput.value="";

saveTasks();

displayTasks();

}

function displayTasks(){

taskList.innerHTML="";

tasks.forEach((task,index)=>{

const li=document.createElement("li");

if(task.completed){
li.classList.add("completed");
}

li.innerHTML=`

<span>${task.text}</span>

<div class="actions">

<button class="complete" onclick="toggleTask(${index})">
${task.completed ? "Undo":"Done"}
</button>

<button class="delete" onclick="deleteTask(${index})">
Delete
</button>

</div>

`;

taskList.appendChild(li);

});

}

function toggleTask(index){

tasks[index].completed=!tasks[index].completed;

saveTasks();

displayTasks();

}

function deleteTask(index){

tasks.splice(index,1);

saveTasks();

displayTasks();

}

function clearAll(){

if(confirm("Delete all tasks?")){

tasks=[];

saveTasks();

displayTasks();

}

}

function saveTasks(){

localStorage.setItem("tasks",JSON.stringify(tasks));

}